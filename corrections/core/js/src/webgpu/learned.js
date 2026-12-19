// Frozen MindMap Fast stroke model. Weights are bias-first per output unit.
// Only these six target classes were present in the Mindboggle training trials.
import model from './learned-model.json' with { type: 'json' }
import universal from './universal-model.json' with { type: 'json' }
export const universalModel = universal
export const learnedLabels = Object.freeze([1, 2, 3, 8, 9, 14])
export const learnedModel = model

// Packed input rows. The model sees image intensity normalized within this patch,
// relative distances in mm, classifier margins and original local label geometry.
export function learnedShader(model, channels = 16, classes = 18, agnostic = false) {
  if (channels % 2 || !Number.isInteger(classes)) throw Error('Unsupported classifier dimensions')
  const pairs = channels / 2,
    width = agnostic ? 28 : 40
  const identity = agnostic
    ? ''
    : `,
   flag(dst==1),flag(dst==2),flag(dst==3),flag(dst==8),flag(dst==9),flag(dst==14),
   flag(src==1),flag(src==2),flag(src==3),flag(src==8),flag(src==9),flag(src==14)`
  return `
@group(0) @binding(0) var<storage,read> f:array<u32>;
@group(0) @binding(1) var<storage,read> w:array<f32>;
@group(0) @binding(2) var<storage,read> graph:array<u32>;
@group(0) @binding(3) var<storage,read> xyz:array<vec4f>;
@group(0) @binding(4) var<storage,read_write> scores:array<vec4f>;
@group(0) @binding(5) var<storage,read_write> outData:array<f32>;
@group(0) @binding(6) var<uniform> args:vec4u;
fn pair(i:u32,ch:u32)->vec2f{return unpack2x16float(f[i*${pairs}+ch]);}
fn label(i:u32)->u32{return graph[i*8+6]>>8;}
fn flag(b:bool)->f32{return select(0.0,1.0,b);}
@compute @workgroup_size(64)
fn score(@builtin(global_invocation_id) id:vec3u){
 let i=id.x;
 if(i>=args.x){return;}
 var norm=0.0;
 for(var j=0u;j<${pairs};j++){let v=pair(i,j);norm+=dot(v,v);}
 var first=-1e30;var second=-1e30;var chosen=0.0;var old=0.0;
 for(var k=0u;k<${classes};k++){
   let b=k*${channels + 1};
   var logit=w[b];
   for(var j=0u;j<${pairs};j++){
     let t=b+1+j*2;
     logit+=dot(pair(i,j),vec2f(w[t],w[t+1]));
   }
   if(k==args.z){chosen=logit;}
   if(k==label(i)){old=logit;}
   second=max(second,min(first,logit));first=max(first,logit);
 }
 scores[i]=vec4f(first-chosen,first-second,old-chosen,inverseSqrt(max(norm,1e-10)));
}
@compute @workgroup_size(64)
fn evaluate(@builtin(global_invocation_id) id:vec3u){
 let i=id.x;
 if(i>=args.x){return;}
 let s=scores[i];
 let a=xyz[i];
 let src=label(i);
 let dst=args.z;
 let d=sqrt(bitcast<f32>(graph[i*8+7]));
 var nearest=1e10; var closeSim=0.0;var maxSim=0.0;var avgSim=0.0;
 var closeGap=0.0;var simGap=0.0;var meanGap=0.0;
 var matchCount=0.0;var avgI=0.0;var closestI=0.0;var minDI=1e10;
 var gapVar=0.0; var meanD=0.0;var peak=0.0;var closeLabel=0.0;
 let m=f32(args.y);
 for(var k=0u;k<args.y;k++){
    let p=xyz[k];
    let r=distance(a.xyz,p.xyz);
    let c=scores[k];
    var dotp=0.0;
    for(var j=0u;j<${pairs};j++){dotp+=dot(pair(i,j),pair(k,j));}
    let sim=clamp(dotp*s.w*c.w,-1.0,1.0);
    if(r<nearest){nearest=r;closeGap=c.x;closeSim=sim;closestI=p.w;closeLabel=flag(src==label(k));}
    if(sim>maxSim){maxSim=sim;simGap=c.x;}
    peak=max(peak,(c.x+0.25)*exp((sim-1.0)/0.0256));
    avgSim+=sim;meanGap+=c.x;avgI+=p.w;gapVar+=c.x*c.x;meanD+=r;
    matchCount+=flag(src==label(k));minDI=min(minDI,abs(a.w-p.w));
 }
 meanGap/=m;avgI/=m;
 var support=0.0;var same=0.0;var meanLocal=0.0;var low=1e10;
 var localI=0.0;var grad=0.0;var inside=0.0;var pen=0.0;
 for(var j=0u;j<6;j++){
   let v=graph[8*i+j];
   if(v>=args.x){continue;}
   inside+=1.0;support+=flag(label(v)==dst);same+=flag(label(v)==src);
   meanLocal+=scores[v].x;
   low=min(low,scores[v].x);pen+=flag(v<args.y);
   localI+=xyz[v].w;grad+=abs(xyz[v].w-a.w);
 }
 inside=max(inside,1.0);
 var x=array<f32,${width}>(
   d, d*d, meanD/m, m, matchCount/m, closeLabel, support/inside,same/inside,
   s.x,s.y,s.z, meanLocal/inside,min(low,50.0),closeGap,meanGap,simGap,
   sqrt(max(0.0,gapVar/m-meanGap*meanGap)),maxSim,closeSim,avgSim/m,
   log((peak+0.01)/(s.x+0.25)),a.w, a.w-avgI, a.w-closestI,
   minDI,localI/inside-a.w,grad/inside,pen${identity}
 );
 ${
   model
     ? network(model, width, (channels + 1) * classes)
     : `for(var j=0u;j<${width};j++){outData[${width}*i+j]=x[j];}`
 }
}`
}

function network(model, width, offset) {
  // Input normalization is folded into layer 1 at export.
  let code = '',
    base = offset,
    prev = 'x'
  for (const [k, [din, dout]] of [
    [width, 32],
    [32, 16],
    [16, 3],
  ].entries()) {
    code += `var h${k}:array<f32,${dout}>;
    for(var a1=0u;a1<${dout};a1++){
      let b=${base}u+a1*${din + 1}u;
      var val=w[b];
      for(var a2=0u;a2<${din};a2++){val+=w[b+1+a2]*${prev}[a2];}
      h${k}[a1]=${k === 2 ? 'val' : 'max(0.0,val)'};
    }\n`
    prev = 'h' + k
    base += dout * (din + 1)
  }
  if (model.weights.length !== base - offset) throw Error('Incorrect voxel weights')
  // Three outcomes: newly wrong, fixed, and still wrong. Half-cost on the third.
  return (
    code +
    `let high=max(max(h2[0],h2[1]),h2[2]);
 let prob=exp(vec3f(h2[0],h2[1],h2[2])-vec3f(high));
 outData[i]=(prob.y-prob.x-0.5*prob.z)/(prob.x+prob.y+prob.z);`
  )
}

// Universal predicts a signed utility. At the midpoint use the fitted cutoff
// exactly. At zero no unmarked voxel can pass the strict score > 1 test.
export function universalCutoff(aggression = 50) {
  if (!Number.isFinite(aggression) || aggression < 0 || aggression > 100)
    throw new RangeError('Universal aggression must be between 0 and 100')
  return universalModel.cutoff + (1 - universalModel.cutoff) * ((50 - aggression) / 50)
}

// Retain candidates reachable from a mark through six face neighbors. Existing
// target voxels may bridge an edit. A pinned competing class blocks the path.
export function connected(indices, graph, marks, score, cutoff) {
  const n = indices.length,
    visited = new Uint8Array(n),
    queue = []
  for (let i = 0; i < marks.length; i++) {
    visited[i] = 1
    queue.push(i)
  }
  for (let k = 0; k < queue.length; k++) {
    const i = queue[k]
    if (!(graph[i * 8 + 6] & 4)) continue
    for (let j = 0; j < 6; j++) {
      const v = graph[i * 8 + j]
      if (v >= n || visited[v]) continue
      visited[v] = 1
      const flags = graph[v * 8 + 6]
      if (flags & 4 && (flags & 1 || (!(flags & 2) && score[v] > cutoff))) queue.push(v)
    }
  }
  return queue.map((i) => indices[i])
}
