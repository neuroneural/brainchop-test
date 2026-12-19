var Vo={},Ho;function rl(){if(Ho)return Vo;Ho=1;var ze=class extends Error{code;log;constructor(e,t,n){super(t),this.name="BrainchopError",this.code=e,this.log=n}};function pn(e){return e==="16chan18cls"?"mindmap-fast":e}var ss={mindgrab:16,"mindmap-fast":16,"16chan18cls":16,mindmap:24,mindsnap:24},fr=128*1024*1024,jn=1e4,os=1e4;function mr(e,t,n,r){if(!(t>0)||!Number.isFinite(t))return e;let s,o=!1;const i=Promise.resolve(e).then(c=>{if(o&&r)try{r(c)}catch{}return c});i.catch(()=>{});const a=new Promise((c,l)=>{s=setTimeout(()=>{o=!0,l(n())},t)});return Promise.race([i,a]).finally(()=>{s!==void 0&&clearTimeout(s)})}function Xo(e="mindmap-fast"){const t=ss[e]??16;return 256*256*(t/2)*80*4}function pr(e){return 256*256*256*ss[e]*2}pr("16chan18cls");var dn=e=>`${Math.round(e/(1024*1024))} MiB`,as=/SwiftShader|llvmpipe|lavapipe|softpipe|Software|Basic Render/i;async function is(e="mindmap-fast",t){if(typeof navigator>"u"||!navigator.gpu)return{supported:!1,reasons:["navigator.gpu is undefined: either this browser has no WebGPU, or the page is not a secure context. about:blank and file:// are NOT secure contexts and look exactly like a browser without WebGPU; serve over https or localhost."]};const n=t?.timeoutMs??jn;let r;try{r=await mr(navigator.gpu.requestAdapter({powerPreference:"high-performance"}),n,()=>new ze("no-adapter",`requestAdapter timed out after ${n} ms`))}catch(f){const d=f instanceof Error?f.message:String(f),v=/timed out/i.test(d);return{supported:!1,timedOut:v,reasons:[v?d:`requestAdapter failed: ${d}`]}}if(!r)return{supported:!1,reasons:["requestAdapter returned null"]};const s=[],o=r.features.has("shader-f16"),i=r.features.has("subgroups"),{maxBufferSize:a,maxStorageBufferBindingSize:c}=r.limits,l=fr;c<l&&s.push(`maxStorageBufferBindingSize is ${dn(c)}, but WebGPU V4 requires at least ${dn(l)}`),a<l&&s.push(`maxBufferSize is ${dn(a)}, but WebGPU V4 requires at least ${dn(l)}`);const u=Math.min(a,c)<Xo(e),p=r.info,m=!!(p?.isFallbackAdapter??r.isFallbackAdapter)||as.test(`${p?.vendor} ${p?.architecture} ${p?.description}`);return{supported:s.length===0,reasons:s,maxBufferSize:a,maxStorageBufferBindingSize:c,hasShaderF16:o,hasSubgroups:i,lowMemoryRequired:u,software:m}}async function ls(e="mindmap-fast",t){if(typeof navigator>"u"||!navigator.gpu)throw new ze("no-webgpu","navigator.gpu is undefined: either this browser has no WebGPU, or the page is not a secure context (https or localhost)");const n=t?.timeoutMs??jn,r=t?.timeoutMs??os;let s;try{s=await mr(navigator.gpu.requestAdapter({powerPreference:"high-performance"}),n,()=>new ze("no-adapter",`requestAdapter timed out after ${n} ms; the GPU process may be unresponsive`))}catch(d){throw d instanceof ze?d:new ze("no-adapter",`requestAdapter failed: ${d instanceof Error?d.message:String(d)}`)}if(!s)throw new ze("no-adapter","requestAdapter returned null");const{maxBufferSize:o,maxStorageBufferBindingSize:i}=s.limits,a=fr;if(i<a||o<a)throw new ze("device-too-small",`this device allows ${dn(i)} per storage binding and ${dn(o)} per buffer, but WebGPU V4 needs at least ${dn(a)}`);const c=[];s.features.has("shader-f16")&&c.push("shader-f16"),s.features.has("subgroups")&&c.push("subgroups");const l=["maxBufferSize","maxStorageBufferBindingSize","maxStorageBuffersPerShaderStage","maxUniformBufferBindingSize","maxComputeInvocationsPerWorkgroup","maxComputeWorkgroupSizeX","maxComputeWorkgroupSizeY","maxComputeWorkgroupSizeZ","maxComputeWorkgroupStorageSize","maxComputeWorkgroupsPerDimension"],u={},p=s.limits;for(const d of l){const v=p[d];typeof v=="number"&&Number.isFinite(v)&&(u[d]=v)}let m;try{m=await mr(s.requestDevice({requiredFeatures:c,requiredLimits:u}),r,()=>new ze("initialization-failed",`requestDevice timed out after ${r} ms; the GPU process may be unresponsive`),d=>{d&&typeof d.destroy=="function"&&d.destroy()})}catch(d){throw d instanceof ze?d:new ze("initialization-failed",`requestDevice failed: ${d instanceof Error?d.message:String(d)}`)}if(!m)throw new ze("initialization-failed","requestDevice returned null");const f=m;return f.__adapterInfo=s.info??null,f.__isLost=!1,m.lost&&typeof m.lost.then=="function"&&m.lost.then(()=>{f.__isLost=!0}).catch(()=>{}),m}function cs(e){return pr(e)*2}cs("16chan18cls");var jt=256,us=jt*jt*jt*4*2,En=2048,fs=e=>`${Math.round(e/(1024*1024))} MiB`;function ms(){const e=typeof OffscreenCanvas<"u"&&typeof document>"u"?new OffscreenCanvas(1,1):typeof document<"u"?document.createElement("canvas"):null;return e?e.getContext("webgl2",{alpha:!1,depth:!1,stencil:!1,antialias:!1,preserveDrawingBuffer:!1,powerPreference:"high-performance"}):null}function Yo(e="16chan18cls"){const t=ms();if(!t)return{supported:!1,reasons:["a webgl2 context could not be created; this browser is either too old or has WebGL disabled or blocklisted"]};const n=[],r=t.getExtension("WEBGL_debug_renderer_info"),s=r?t.getParameter(r.UNMASKED_RENDERER_WEBGL):t.getParameter(t.RENDERER),o=as.test(s)||(r?!1:void 0),i=t.getExtension("EXT_color_buffer_float");i||n.push("this device lacks EXT_color_buffer_float, which the kernels require in order to render into float textures");const a=t.getParameter(t.MAX_3D_TEXTURE_SIZE),c=t.getParameter(t.MAX_DRAW_BUFFERS),l=t.getParameter(t.MAX_COLOR_ATTACHMENTS),u=t.getParameter(t.MAX_TEXTURE_SIZE),p=t.getParameter(t.MAX_VIEWPORT_DIMS);a<jt&&n.push(`MAX_3D_TEXTURE_SIZE is ${a}, but the model needs ${jt}`);const m=pr(e)/us;(c<m||l<m)&&n.push(`this device allows ${c} draw buffers and ${l} colour attachments, but ${e} writes ${m} at once`),(u<En||p[0]<En||p[1]<En)&&n.push(`MAX_TEXTURE_SIZE is ${u} and MAX_VIEWPORT_DIMS ${p[0]}x${p[1]}, but the label texture is ${En}x${En}`);let f;if(i&&a>=jt){for(;t.getError()!==t.NO_ERROR;);const d=t.createTexture();t.bindTexture(t.TEXTURE_3D,d),t.texStorage3D(t.TEXTURE_3D,1,t.RGBA16F,jt,jt,jt),f=t.getError()===t.NO_ERROR&&!t.isContextLost(),t.deleteTexture(d),f||n.push(`this device could not allocate even one ${fs(us)} activation plane; a ${e} run needs ${fs(cs(e))} of them`)}return t.getExtension("WEBGL_lose_context")?.loseContext(),{supported:n.length===0,reasons:n,renderer:s,software:o,max3dTextureSize:a,maxDrawBuffers:c,maxColorAttachments:l,maxTextureSize:u,allocates:f}}function Zo(e){e.getExtension("WEBGL_lose_context")?.loseContext()}function dr(){const e=ms();if(!e)throw new ze("no-webgpu","a webgl2 context could not be created; this browser is either too old or has WebGL disabled or blocklisted");if(!e.getExtension("EXT_color_buffer_float"))throw new ze("no-f16","this device lacks EXT_color_buffer_float, which the segmentation kernels require in order to render into float textures");const t=e.getParameter(e.MAX_3D_TEXTURE_SIZE);if(t<jt)throw new ze("device-too-small",`this device allows 3D textures up to ${t}, but the model needs ${jt}`);return e}var Ko=/GL context was lost|WebGL2 context was lost|GL error 0x0507|GL error 0x9242|GL_CONTEXT_LOST|CONTEXT_LOST/i,ps=/webgl2:|WebGL2 context was lost|GL context was lost|GL error|GL_CONTEXT_LOST|0x0507|0x9242|CONTEXT_LOST/i;function jo(e){return(e??[]).some(t=>Ko.test(t))}function ds(e){if(!e||typeof e!="object")return!0;const t=e;return t.code==="bad-input"||t.code==="unsupported-option"?!1:t.code==="initialization-failed"||typeof t.message=="string"&&ps.test(t.message)||Array.isArray(t.log)&&t.log.some(n=>ps.test(n))?!0:typeof t.code!="string"}var gs=/found no brain|segmentation is empty|excessively fragmented|tissue prior contains non-finite|tissue prior is empty|failed to load .* weights|fetching weights for/i,_s=/device(?:\s+was|\s+is)?\s+lost|device-lost|device\s+destroyed|gpu\s+reset|engine\s+reset|\btdr\b|instance\s+dropped|could\s+not\s+acquire\s+fresh\s+gpudevice|safe-mode\s+retry\s+aborted|map\s*async\s+was\s+not\s+successful|out[- ]of[- ]memory|\boom\b|allocation\s+failed|failed\s+to\s+allocate|exceeds\s+device\s+limit|maxbuffersize|maxstoragebufferbinding|requestadapter|requestdevice|webgpu\s+inference\s+did\s+not\s+finish|gpu\s+device\s+may\s+have\s+been\s+lost|webgpu\s+micro-probe/i;function hs(e){if(!e||typeof e!="object")return!1;const t=e;if(t.code==="bad-input"||t.code==="unsupported-option")return!1;const n=typeof t.message=="string"?t.message:"",r=Array.isArray(t.log)?t.log:[];return gs.test(n)||r.some(s=>gs.test(s))?!1:!!(t.oomError||t.webgpuFailureKind||t.code==="no-webgpu"||t.code==="no-adapter"||t.code==="device-too-small"||t.code==="initialization-failed"||_s.test(n)||r.some(s=>_s.test(s)))}var On=!1,Rn=!1,gr=null;function _r(){return{webgpuUnhealthy:On,webgl2Unhealthy:Rn}}function zn(e,t=!0){const n=On,r=Rn;e.webgpuUnhealthy!==void 0&&(On=e.webgpuUnhealthy),e.webgl2Unhealthy!==void 0&&(Rn=e.webgl2Unhealthy),t&&gr&&(n!==On||r!==Rn)&&gr({webgpuUnhealthy:On,webgl2Unhealthy:Rn})}function Qo(e){gr=e}var ws=[31,139];function Jo(e){return e.length>=2&&e[0]===ws[0]&&e[1]===ws[1]}async function ys(e,t){const n=new Uint8Array(e),r=new Blob([n]).stream().pipeThrough(t);return new Uint8Array(await new Response(r).arrayBuffer())}async function ea(e){if(typeof DecompressionStream>"u")throw new ze("bad-input","the input is gzipped but this environment has no DecompressionStream; decompress it before calling, or pass an uncompressed NIfTI");return ys(e,new DecompressionStream("gzip"))}async function ta(e){if(typeof CompressionStream>"u")throw new ze("bad-input","gzip output was requested but this environment has no CompressionStream");return ys(e,new CompressionStream("gzip"))}var Qn={mindgrab:()=>new URL(""+new URL("mindgrab-CH7iqY8a.bin",import.meta.url).href,import.meta.url).href,"mindmap-fast":()=>new URL(""+new URL("mindmap-fast-BoQ5RloN.bin",import.meta.url).href,import.meta.url).href,"16chan18cls":()=>new URL(""+new URL("mindmap-fast-BoQ5RloN.bin",import.meta.url).href,import.meta.url).href,mindmap:()=>new URL(""+new URL("mindmap-CKWMhBiE.bin",import.meta.url).href,import.meta.url).href,mindsnap:()=>new URL(""+new URL("mindsnap-BOzPdqmr.bin",import.meta.url).href,import.meta.url).href},bs={webgl2:{mindgrab:()=>import("./brainchop-mindgrab-gl-CKToINWx.js"),"mindmap-fast":()=>import("./brainchop-mindmap-fast-gl-BoIGkF3X.js"),"16chan18cls":()=>import("./brainchop-mindmap-fast-gl-BoIGkF3X.js"),mindmap:()=>import("./brainchop-mindmap-gl-BBj2j3ub.js"),mindsnap:()=>import("./brainchop-mindsnap-gl-CqoKd1ja.js")},cpu:{mindgrab:()=>import("./brainchop-mindgrab-DYuWBllk.js"),"mindmap-fast":()=>import("./brainchop-mindmap-fast-D4QnzSux.js"),"16chan18cls":()=>import("./brainchop-mindmap-fast-D4QnzSux.js"),mindmap:()=>import("./brainchop-mindmap-C3Xxk0Sv.js"),mindsnap:()=>import("./brainchop-mindsnap-CWlU_OEo.js")}},na=12e4,ra=12e4,vs=9e5,sa={webgl2:"-gl",cpu:""},Sn=new Map;function Nn(e,t){const n=t.endsWith("/")?t:`${t}/`,r=typeof location<"u"?location.href:"file:///",s=new URL(`${n}${e.replace("./","")}`,r);if(typeof location<"u"){if(location.origin==="null")throw new ze("unsupported-option","assetPath cannot be used from an opaque origin (file:// or a sandboxed iframe); serve the page over http(s)");if(s.origin!==location.origin)throw new ze("unsupported-option",`assetPath must be same-origin; ${s.origin} is not ${location.origin}`)}return s.href}function oa(e,t,n){const r=pn(t),s=n?Nn(`brainchop-${r}${sa[e]}.js`,n):`${e}/${r}`;let o=Sn.get(s);if(!o){const i=bs[e][t]??bs[e][r];o=(n?import(s):i()).then(a=>a.default),Sn.set(s,o),o.catch(()=>{Sn.get(s)===o&&Sn.delete(s)})}return[s,o]}async function aa(e){const t=[],n=y=>{t.push(y),e.onLog?.(y)};let r;const s=new Promise(y=>{r=y});let o;const i={noInitialRun:!0,thisProgram:`brainchop-${pn(e.model)}`,print:n,printErr:n,onExit:y=>r(y)};e.backend==="webgl2"&&(i.preinitializedWebGLContext=e.glContext);const a=e.timeoutMs??(e.backend==="cpu"?vs:na),c=Math.min(a,ra),[l,u]=oa(e.backend,e.model,e.assetPath);let p=!1;const m=await Promise.race([u.then(y=>y(i)),new Promise((y,M)=>{o=setTimeout(()=>{p=!0,M(new ze("initialization-failed",`the ${e.model} module did not finish initialising within ${c} ms`,t))},c)})]).finally(()=>{clearTimeout(o),p&&Sn.get(l)===u&&Sn.delete(l)});if(e.backend==="webgl2"){if(!m.specialHTMLTargets)throw new ze("inference-failed","this WebGL2 module was built without specialHTMLTargets exported; rebuild it with the flags in src/Makefile",t);m.specialHTMLTargets["#brainchop-webgl2"]=e.glContext.canvas}m.FS.writeFile("/in.nii",e.input);const f=performance.now();try{m.callMain([...e.args,"-backend",e.backend,"-o","/out.nii","/in.nii"])}catch(y){y&&typeof y.status=="number"?r(y.status):(n(`threw: ${y instanceof Error?y.stack??y.message:String(y)}`),r(-1))}const d=e.backend==="webgl2"?await s:await Promise.race([s,new Promise((y,M)=>{o=setTimeout(()=>M(new ze("inference-failed",`the ${e.model} module did not finish within ${a} ms; `+(e.backend==="cpu"?"this machine may simply be slower than the limit allows":"the GPU device may have been lost"),t)),a)})]).finally(()=>clearTimeout(o)),v=performance.now()-f;if(e.backend==="webgl2"&&(e.glContext?.isContextLost()||jo(t)))throw new ze("inference-failed",`the WebGL2 context was lost while running ${e.model}; the GPU or its driver reset. Any output from this run is meaningless.`,t);if(d!==0)throw new ze("inference-failed",`the ${e.model} module exited with status ${d}`,t);const $=e.primaryOutput??"/out.nii";if(!m.FS.analyzePath($).exists)throw new ze("inference-failed",`the ${e.model} module exited cleanly but wrote no output`,t);const b=new Map;for(const y of e.extraOutputs??[])m.FS.analyzePath(y).exists&&b.set(y,m.FS.readFile(y));return{image:m.FS.readFile($),extras:b,elapsedMs:v}}var ia={R:[0,255],G:[0,255],B:[0,255],labels:["background","brain mask"]},xs={R:[0,245,205,120,196,220,230,0,122,236,12,204,42,119,220,103,255,165],G:[0,245,62,18,58,248,148,118,186,13,48,182,204,159,216,255,165,42],B:[0,245,78,134,250,164,34,14,220,176,255,142,164,176,20,255,0,42],labels:["Unknown","Cerebral-White-Matter","Cerebral-Cortex","Lateral-Ventricle","Inferior-Lateral-Ventricle","Cerebellum-White-Matter","Cerebellum-Cortex","Thalamus","Caudate","Putamen","Pallidum","3rd-Ventricle","4th-Ventricle","Brain-Stem","Hippocampus","Amygdala","Accumbens-area","VentralDC"]},la={R:[0,245,205,120,196,220,230,0,122,236,12,204,42,119,220,103,255,165],G:[0,245,62,18,58,248,148,118,186,13,48,182,204,159,216,255,165,42],B:[0,245,78,134,250,164,34,14,220,176,255,142,164,176,20,255,0,42],labels:["Unknown","Cerebral-White-Matter","Cerebral-Cortex","Lateral-Ventricle","Inferior-Lateral-Ventricle","Cerebellum-White-Matter","Cerebellum-Cortex","Thalamus","Caudate","Putamen","Pallidum","3rd-Ventricle","4th-Ventricle","Brain-Stem","Hippocampus","Amygdala","Accumbens-area","VentralDC"]},ca={R:[0,25,125,100,220,220,180,220,180,140,20,35,225,200,160,20,60,220,20,220,120,220,220,60,160,80,75,20,20,140,80,100,70,150,255,25,125,100,220,220,180,220,180,140,20,35,225,200,160,20,60,220,20,220,120,220,220,60,160,80,75,20,20,140,80,100,70,150,255,0,0,122,122,236,236,12,13,220,220,103,103,255,255,165,165,245,245,120,196,120,196,204,42,60,119,220,220,230,230,0,0,0,0,0],G:[0,100,100,25,20,20,220,60,40,20,30,75,140,35,100,220,220,180,100,60,100,20,180,20,140,20,50,220,180,220,160,0,70,150,192,100,100,25,20,20,220,60,40,20,30,75,140,35,100,220,220,180,100,60,100,20,180,20,140,20,50,220,180,220,160,0,70,150,192,118,118,186,186,13,13,48,48,216,216,255,255,165,165,42,42,245,245,18,58,18,58,182,204,60,159,248,248,148,148,0,0,0,0,0],B:[0,40,160,0,100,10,140,220,120,140,140,50,140,75,50,60,60,140,50,20,60,20,220,220,180,140,125,160,140,220,20,100,70,200,32,40,160,0,100,10,140,220,120,140,140,50,140,75,50,60,60,140,50,20,60,20,220,220,180,140,125,160,140,220,20,100,70,200,32,14,14,220,220,176,176,255,255,20,20,255,255,0,0,42,42,245,245,134,250,134,250,142,164,60,176,164,164,34,34,64,112,160,208,255],labels:["BG","ctx-lh-bankssts","ctx-lh-caudalanteriorcingulate","ctx-lh-caudalmiddlefrontal","ctx-lh-cuneus","ctx-lh-entorhinal","ctx-lh-fusiform","ctx-lh-inferiorparietal","ctx-lh-inferiortemporal","ctx-lh-isthmuscingulate","ctx-lh-lateraloccipital","ctx-lh-lateralorbitofrontal","ctx-lh-lingual","ctx-lh-medialorbitofrontal","ctx-lh-middletemporal","ctx-lh-parahippocampal","ctx-lh-paracentral","ctx-lh-parsopercularis","ctx-lh-parsorbitalis","ctx-lh-parstriangularis","ctx-lh-pericalcarine","ctx-lh-postcentral","ctx-lh-posteriorcingulate","ctx-lh-precentral","ctx-lh-precuneus","ctx-lh-rostralanteriorcingulate","ctx-lh-rostralmiddlefrontal","ctx-lh-superiorfrontal","ctx-lh-superiorparietal","ctx-lh-superiortemporal","ctx-lh-supramarginal","ctx-lh-frontalpole","ctx-lh-temporalpole","ctx-lh-transversetemporal","ctx-lh-insula","ctx-rh-bankssts","ctx-rh-caudalanteriorcingulate","ctx-rh-caudalmiddlefrontal","ctx-rh-cuneus","ctx-rh-entorhinal","ctx-rh-fusiform","ctx-rh-inferiorparietal","ctx-rh-inferiortemporal","ctx-rh-isthmuscingulate","ctx-rh-lateraloccipital","ctx-rh-lateralorbitofrontal","ctx-rh-lingual","ctx-rh-medialorbitofrontal","ctx-rh-middletemporal","ctx-rh-parahippocampal","ctx-rh-paracentral","ctx-rh-parsopercularis","ctx-rh-parsorbitalis","ctx-rh-parstriangularis","ctx-rh-pericalcarine","ctx-rh-postcentral","ctx-rh-posteriorcingulate","ctx-rh-precentral","ctx-rh-precuneus","ctx-rh-rostralanteriorcingulate","ctx-rh-rostralmiddlefrontal","ctx-rh-superiorfrontal","ctx-rh-superiorparietal","ctx-rh-superiortemporal","ctx-rh-supramarginal","ctx-rh-frontalpole","ctx-rh-temporalpole","ctx-rh-transversetemporal","ctx-rh-insula","Left-Thalamus-Proper*","Right-Thalamus-Proper*","Left-Caudate","Right-Caudate","Left-Putamen","Right-Putamen","Left-Pallidum","Right-Pallidum","Left-Hippocampus","Right-Hippocampus","Left-Amygdala","Right-Amygdala","Left-Accumbens-area","Right-Accumbens-area","Left-VentralDC","Right-VentralDC","Left-Cerebral-White-Matter","Right-Cerebral-White-Matter","Left-Lateral-Ventricle","Left-Inf-Lat-Vent","Right-Lateral-Ventricle","Right-Inf-Lat-Vent","3rd-Ventricle","4th-Ventricle","CSF","Brain-Stem","Left-Cerebellum-White-Matter","Right-Cerebellum-White-Matter","Left-Cerebellum-Cortex","Right-Cerebellum-Cortex","CC_Posterior","CC_Mid_Posterior","CC_Central","CC_Mid_Anterior","CC_Anterior"]},Gn={mindgrab:ia,"mindmap-fast":xs,"16chan18cls":xs,mindmap:la,mindsnap:ca},gn=348,sn=352,hr=0,wr=1002,We={UINT8:2,INT16:4,INT32:8,FLOAT32:16,FLOAT64:64,INT8:256,UINT16:512,UINT32:768,INT64:1024,UINT64:1280};function $s(e){switch(e){case We.UINT8:case We.INT8:return 1;case We.INT16:case We.UINT16:return 2;case We.INT32:case We.UINT32:case We.FLOAT32:return 4;case We.FLOAT64:case We.INT64:case We.UINT64:return 8;default:return 0}}function Jn(e){if(!e||e.length<16)return!1;for(let n=0;n<16;n++)if(!Number.isFinite(e[n]))return!1;const t=e[0]*(e[5]*e[10]-e[6]*e[9])-e[1]*(e[4]*e[10]-e[6]*e[8])+e[2]*(e[4]*e[9]-e[5]*e[8]);return Number.isFinite(t)&&Math.abs(t)>=1e-6}function ua(e,t,n,r,s,o,i,a,c,l){let u=e,p=t,m=n,f=1-(u*u+p*p+m*m);if(f<1e-7){const b=Math.sqrt(u*u+p*p+m*m);if(b>0){const y=1/b;u*=y,p*=y,m*=y}f=0}else f=Math.sqrt(f);const d=i>0?i:1,v=a>0?a:1;let $=c>0?c:1;return l<0&&($=-$),[(f*f+u*u-p*p-m*m)*d,2*(u*p-f*m)*v,2*(u*m+f*p)*$,r,2*(u*p+f*m)*d,(f*f+p*p-u*u-m*m)*v,2*(p*m-f*u)*$,s,2*(u*m-f*p)*d,2*(p*m+f*u)*v,(f*f+m*m-p*p-u*u)*$,o,0,0,0,1]}function yr(e){let t=0;for(let n=0;n<3;n++){const r=Math.abs(e[n])+Math.abs(e[3+n])+Math.abs(e[6+n]);r>t&&(t=r)}return t}function br(e){let t=0;for(let n=0;n<3;n++){const r=n*3,s=Math.abs(e[r])+Math.abs(e[r+1])+Math.abs(e[r+2]);s>t&&(t=s)}return t}function fa(e){const t=e[4]*e[8]-e[5]*e[7],n=-(e[3]*e[8]-e[5]*e[6]),r=e[3]*e[7]-e[4]*e[6],s=e[0]*t+e[1]*n+e[2]*r;if(!Number.isFinite(s)||Math.abs(s)<1e-18)return null;const o=1/s;return[t*o,-(e[1]*e[8]-e[2]*e[7])*o,(e[1]*e[5]-e[2]*e[4])*o,n*o,(e[0]*e[8]-e[2]*e[6])*o,-(e[0]*e[5]-e[2]*e[3])*o,r*o,-(e[0]*e[7]-e[1]*e[6])*o,(e[0]*e[4]-e[1]*e[3])*o]}function ma(e){let t=e.slice(),n=yr(t);if(n===0)return t;let r=br(t);for(let s=0;s<64;s++){const o=fa(t);if(!o)break;const i=yr(o),a=br(o),c=Math.sqrt(Math.sqrt(i*a/(n*r))),l=.5*c,u=.5/c;let p=0;const m=new Array(9);for(let f=0;f<3;f++)for(let d=0;d<3;d++){const v=f*3+d,$=l*t[v]+u*o[d*3+f];p+=Math.abs($-t[v]),m[v]=$}if(t=m,p<1e-12)break;n=yr(t),r=br(t)}return t}function pa(e){const t=e[3],n=e[7],r=e[11];let s=e[0],o=e[1],i=e[2],a=e[4],c=e[5],l=e[6],u=e[8],p=e[9],m=e[10],f=Math.sqrt(s*s+a*a+u*u),d=Math.sqrt(o*o+c*c+p*p),v=Math.sqrt(i*i+l*l+m*m);f===0&&(s=1,a=0,u=0,f=1),d===0&&(c=1,o=0,p=0,d=1),v===0&&(m=1,i=0,l=0,v=1);const $=f,b=d,y=v;s/=f,a/=f,u/=f,o/=d,c/=d,p/=d,i/=v,l/=v,m/=v;const M=ma([s,o,i,a,c,l,u,p,m]);s=M[0],o=M[1],i=M[2],a=M[3],c=M[4],l=M[5],u=M[6],p=M[7],m=M[8];const _=s*c*m-s*p*l-a*o*m+a*p*i+u*o*l-u*c*i;let w=1;_<=0&&(w=-1,i=-i,l=-l,m=-m);let h=s+c+m+1,g,x,z;if(h>.5)h=.5*Math.sqrt(h),g=.25*(p-l)/h,x=.25*(i-u)/h,z=.25*(a-o)/h;else{const S=1+s-(c+m),k=1+c-(s+m),B=1+m-(s+c);S>1?(g=.5*Math.sqrt(S),x=.25*(o+a)/g,z=.25*(i+u)/g,h=.25*(p-l)/g):k>1?(x=.5*Math.sqrt(k),g=.25*(o+a)/x,z=.25*(l+p)/x,h=.25*(i-u)/x):(z=.5*Math.sqrt(B),g=.25*(i+u)/z,x=.25*(l+p)/z,h=.25*(a-o)/z),h<0&&(g=-g,x=-x,z=-z)}return{quaternB:g,quaternC:x,quaternD:z,qoffsetX:t,qoffsetY:n,qoffsetZ:r,dx:$,dy:b,dz:y,qfac:w}}function da(e,t,n,r,s){const o=$s(r);if(!o)throw new Error(`Unsupported NIfTI-1 datatype code: ${r}`);const i=n*o;if(t+i>e.byteLength)throw new Error(`NIfTI-1 data truncated: need ${t+i} bytes, got ${e.byteLength}`);if(s){const c=(e.byteOffset+t&o-1)===0,l=c?e.buffer:e.slice(t,t+i).buffer,u=c?e.byteOffset+t:0;switch(r){case We.UINT8:return new Uint8Array(l,u,n);case We.INT8:return new Int8Array(l,u,n);case We.INT16:return new Int16Array(l,u,n);case We.UINT16:return new Uint16Array(l,u,n);case We.INT32:return new Int32Array(l,u,n);case We.UINT32:return new Uint32Array(l,u,n);case We.FLOAT32:return new Float32Array(l,u,n);case We.FLOAT64:return new Float64Array(l,u,n);case We.INT64:return new BigInt64Array(l,u,n);case We.UINT64:return new BigUint64Array(l,u,n)}}const a=new DataView(e.buffer,e.byteOffset+t,i);switch(r){case We.UINT8:return e.subarray(t,t+n);case We.INT8:return new Int8Array(e.slice(t,t+n).buffer);case We.INT16:{const c=new Int16Array(n);for(let l=0;l<n;l++)c[l]=a.getInt16(l*2,!1);return c}case We.UINT16:{const c=new Uint16Array(n);for(let l=0;l<n;l++)c[l]=a.getUint16(l*2,!1);return c}case We.INT32:{const c=new Int32Array(n);for(let l=0;l<n;l++)c[l]=a.getInt32(l*4,!1);return c}case We.UINT32:{const c=new Uint32Array(n);for(let l=0;l<n;l++)c[l]=a.getUint32(l*4,!1);return c}case We.FLOAT32:{const c=new Float32Array(n);for(let l=0;l<n;l++)c[l]=a.getFloat32(l*4,!1);return c}case We.FLOAT64:{const c=new Float64Array(n);for(let l=0;l<n;l++)c[l]=a.getFloat64(l*8,!1);return c}case We.INT64:{const c=new BigInt64Array(n);for(let l=0;l<n;l++)c[l]=a.getBigInt64(l*8,!1);return c}case We.UINT64:{const c=new BigUint64Array(n);for(let l=0;l<n;l++)c[l]=a.getBigUint64(l*8,!1);return c}default:throw new Error(`Unsupported NIfTI-1 datatype code: ${r}`)}}function Ms(e){const t=e instanceof Uint8Array?e:new Uint8Array(e);if(t.byteLength<sn)throw new Error(`Invalid NIfTI-1 input: expected at least ${sn} bytes, got ${t.byteLength}`);const n=new DataView(t.buffer,t.byteOffset,t.byteLength),r=n.getInt32(0,!0),s=n.getInt32(0,!1);let o;if(r===gn)o=!0;else if(s===gn)o=!1;else throw new Error(`Invalid NIfTI-1 header: sizeof_hdr is ${r} (expected ${gn})`);const i=String.fromCharCode(t[344],t[345],t[346],t[347]);if(i!=="n+1\0")throw new Error(`Unsupported NIfTI-1 magic '${i.replace(/\0/g,"\\0")}'; expected single-file 'n+1\\0'`);const a=new Array(8);for(let D=0;D<8;D++)a[D]=n.getInt16(40+D*2,o);const c=a[1],l=a[2],u=a[3],p=a[0]>=4&&a[4]>0?a[4]:1;if(c<1||l<1||u<1||p!==1)throw new Error(`NIfTI-1 input must be a scalar 3D image; got dims=[${a.slice(0,5).join(", ")}]`);const m=n.getInt16(68,o),f=n.getInt16(70,o),d=n.getInt16(72,o),v=new Array(8);for(let D=0;D<8;D++)v[D]=n.getFloat32(76+D*4,o);const $=Math.floor(n.getFloat32(108,o)),b=$>=sn?$:sn,y=n.getFloat32(112,o),M=n.getFloat32(116,o),_=n.getFloat32(124,o),w=n.getFloat32(128,o),h=n.getInt16(252,o),g=n.getInt16(254,o),x=n.getFloat32(256,o),z=n.getFloat32(260,o),S=n.getFloat32(264,o),k=n.getFloat32(268,o),B=n.getFloat32(272,o),A=n.getFloat32(276,o),W=[n.getFloat32(280,o),n.getFloat32(284,o),n.getFloat32(288,o),n.getFloat32(292,o)],K=[n.getFloat32(296,o),n.getFloat32(300,o),n.getFloat32(304,o),n.getFloat32(308,o)],G=[n.getFloat32(312,o),n.getFloat32(316,o),n.getFloat32(320,o),n.getFloat32(324,o)],P=Math.abs(v[1])||1,O=Math.abs(v[2])||1,F=Math.abs(v[3])||1,U=[P,0,0,0,0,O,0,0,0,0,F,0,0,0,0,1],E=v[0]<0?-1:1,L=h>0?ua(x,z,S,k,B,A,P,O,F,E):U.slice(),C=g>0?[...W,...K,...G,0,0,0,1]:L.slice(),I=h>g?L:C,j=h>g?C:L,Y=Jn(I)?I.slice():j.slice(),R=c*l*u,oe=da(t,b,R,f,o),H=new Uint8Array(sn);return H.set(t.subarray(0,gn),0),{header:{dims:a,pixDims:v,datatypeCode:f,numBitsPerVoxel:d,voxOffset:b,sclSlope:y,sclInter:M,calMin:w,calMax:_,intentCode:m,qformCode:h,sformCode:g,quaternB:x,quaternC:z,quaternD:S,qoffsetX:k,qoffsetY:B,qoffsetZ:A,qtoXyz:L,stoXyz:C,affine:Y,littleEndian:o,rawHeader:H},data:oe}}function ga(e){switch(e){case We.UINT8:case We.INT8:case We.UINT16:case We.INT16:case We.UINT32:case We.INT32:case We.INT64:case We.UINT64:return!0;default:return!1}}function _a(e,t,n){const r=e.length,s=new Float32Array(r),o=Number.isFinite(t)&&t!==0,i=o?t:1,a=o&&Number.isFinite(n)?n:0,c=e instanceof BigInt64Array||e instanceof BigUint64Array;let l=0;for(let u=0;u<r;u++){const p=c?Number(e[u]):e[u],m=Math.fround(p*i+a);Number.isFinite(m)?(s[u]=m,l++):s[u]=0}if(l===0)throw new Error("Input volume has no finite voxels");return s}function ha(e,t,n,r,s){if(ga(t)){const a=Number.isFinite(n)&&n!==0,c=a&&n<0,l=a?n:1,u=a&&Number.isFinite(r)?r:0;if(e instanceof BigInt64Array||e instanceof BigUint64Array){const m=e instanceof BigInt64Array?new BigInt64Array(e):new BigUint64Array(e);if(m.length>0){let f=m[0];if(c)for(let d=1;d<m.length;d++)m[d]>f&&(f=m[d]);else for(let d=1;d<m.length;d++)m[d]<f&&(f=m[d]);for(let d=0;d<m.length;d++)s[d]===0&&(m[d]=f)}return{data:m,sclSlope:l,sclInter:u}}const p=e.slice();if(p.length>0){let m=p[0];if(c)for(let f=1;f<p.length;f++)p[f]>m&&(m=p[f]);else for(let f=1;f<p.length;f++)p[f]<m&&(m=p[f]);for(let f=0;f<p.length;f++)s[f]===0&&(p[f]=m)}return{data:p,sclSlope:l,sclInter:u}}const o=_a(e,n,r);let i=1/0;for(let a=0;a<o.length;a++)o[a]<i&&(i=o[a]);for(let a=0;a<o.length;a++)s[a]===0&&(o[a]=i);return{data:wa(o,t),sclSlope:1,sclInter:0}}function Pn(e,t,n){return e>=t?e<=n?Math.round(e):n:t}function wa(e,t){const n=e.length;switch(t){case We.UINT8:{const r=new Uint8Array(n);for(let s=0;s<n;s++)r[s]=Pn(e[s],0,255);return r}case We.INT8:{const r=new Int8Array(n);for(let s=0;s<n;s++)r[s]=Pn(e[s],-128,127);return r}case We.INT16:{const r=new Int16Array(n);for(let s=0;s<n;s++)r[s]=Pn(e[s],-32768,32767);return r}case We.UINT16:{const r=new Uint16Array(n);for(let s=0;s<n;s++)r[s]=Pn(e[s],0,65535);return r}case We.INT32:{const r=new Int32Array(n);for(let s=0;s<n;s++)r[s]=Pn(e[s],-2147483648,2147483647);return r}case We.UINT32:{const r=new Uint32Array(n);for(let s=0;s<n;s++)r[s]=Pn(e[s],0,4294967295);return r}case We.FLOAT32:return e;case We.FLOAT64:{const r=new Float64Array(n);for(let s=0;s<n;s++)r[s]=e[s];return r}case We.INT64:{const r=new BigInt64Array(n);for(let s=0;s<n;s++){const o=e[s];r[s]=o>=-9223372036854776e3?o<9223372036854776e3?BigInt(Math.round(o)):9223372036854775807n:-9223372036854775808n}return r}case We.UINT64:{const r=new BigUint64Array(n);for(let s=0;s<n;s++){const o=e[s];r[s]=o>0?o<18446744073709552e3?BigInt(Math.round(o)):18446744073709551615n:0n}return r}default:throw new Error(`Unsupported output NIfTI datatype code: ${t}`)}}function An(e,t,n={}){const r=n.datatypeCode??e?.datatypeCode??We.UINT8,s=$s(r);if(!s)throw new Error(`Unsupported NIfTI-1 datatype code: ${r}`);const o=new Uint8Array(t.buffer,t.byteOffset,t.byteLength),i=new Uint8Array(sn+o.byteLength);e&&e.littleEndian&&e.rawHeader.byteLength>=gn&&i.set(e.rawHeader.subarray(0,gn),0);const a=new DataView(i.buffer);a.setInt32(0,gn,!0);const c=n.dims?[3,n.dims[0],n.dims[1],n.dims[2],1,1,1,1]:e?[3,e.dims[1],e.dims[2],e.dims[3],1,1,1,1]:[3,1,1,1,1,1,1,1];for(let m=0;m<8;m++)a.setInt16(40+m*2,c[m],!0);const l=n.intentCode??e?.intentCode??hr;a.setFloat32(56,0,!0),a.setFloat32(60,0,!0),a.setFloat32(64,0,!0),a.setInt16(68,l,!0),a.setInt16(70,r,!0),a.setInt16(72,s*8,!0);const u=e?e.pixDims.slice():[1,1,1,1,1,0,0,0];n.pixDims&&(u[1]=n.pixDims[0],u[2]=n.pixDims[1],u[3]=n.pixDims[2]);for(let m=0;m<8;m++)a.setFloat32(76+m*4,u[m]??0,!0);if(a.setFloat32(108,sn,!0),a.setFloat32(112,n.sclSlope??e?.sclSlope??1,!0),a.setFloat32(116,n.sclInter??e?.sclInter??0,!0),a.setFloat32(124,n.calMax??e?.calMax??0,!0),a.setFloat32(128,n.calMin??e?.calMin??0,!0),i.fill(0,328,344),n.descrip!==void 0){i.fill(0,148,228);for(let m=0;m<Math.min(80,n.descrip.length);m++)i[148+m]=n.descrip.charCodeAt(m)&127}const p=n.affine??(e&&!e.littleEndian?e.stoXyz:null);if(p){const m=n.sformCode??n.qformCode??Math.max(e?.qformCode??0,e?.sformCode??0,1);a.setInt16(252,n.qformCode??m,!0),a.setInt16(254,n.sformCode??m,!0);const f=pa(p);a.setFloat32(76,f.qfac,!0),a.setFloat32(80,n.preservePixDims?n.preservePixDims[0]:f.dx,!0),a.setFloat32(84,n.preservePixDims?n.preservePixDims[1]:f.dy,!0),a.setFloat32(88,n.preservePixDims?n.preservePixDims[2]:f.dz,!0),a.setFloat32(256,f.quaternB,!0),a.setFloat32(260,f.quaternC,!0),a.setFloat32(264,f.quaternD,!0),a.setFloat32(268,f.qoffsetX,!0),a.setFloat32(272,f.qoffsetY,!0),a.setFloat32(276,f.qoffsetZ,!0);for(let d=0;d<4;d++)a.setFloat32(280+d*4,p[d],!0);for(let d=0;d<4;d++)a.setFloat32(296+d*4,p[4+d],!0);for(let d=0;d<4;d++)a.setFloat32(312+d*4,p[8+d],!0)}else if(e&&!e.littleEndian){a.setInt16(252,e.qformCode,!0),a.setInt16(254,e.sformCode,!0),a.setFloat32(256,e.quaternB,!0),a.setFloat32(260,e.quaternC,!0),a.setFloat32(264,e.quaternD,!0),a.setFloat32(268,e.qoffsetX,!0),a.setFloat32(272,e.qoffsetY,!0),a.setFloat32(276,e.qoffsetZ,!0);for(let m=0;m<4;m++)a.setFloat32(280+m*4,e.stoXyz[m],!0);for(let m=0;m<4;m++)a.setFloat32(296+m*4,e.stoXyz[4+m],!0);for(let m=0;m<4;m++)a.setFloat32(312+m*4,e.stoXyz[8+m],!0)}return i[344]=110,i[345]=43,i[346]=49,i[347]=0,i[348]=0,i[349]=0,i[350]=0,i[351]=0,i.set(o,sn),i}var ks=new WeakMap;async function zs(e){const t=ks.get(e);if(t!==void 0)return t;const n=new Uint8Array(e.byteLength);n.set(e);const r=await globalThis.crypto.subtle.digest("SHA-256",n.buffer),s=new Uint8Array(r,0,4),o=Array.from(s,i=>i.toString(16).padStart(2,"0")).join("");return ks.set(e,o),o}var ot=256,_n=ot*ot*ot,Ss=.999,Ps=.98;function ya(e){for(let o=0;o<e.length;o++){const i=e[o],a=(i>-1e3?i:-1e3)- -1e3,c=a-900,l=c<=0?0:c>=200?200:c;e[o]=Math.fround(a+l*9)}}function ba(e){const t=e.length;if(t===0)return;let n=1/0,r=0;for(let s=0;s<t;s++){let o=e[s];Number.isFinite(o)||(o=0,e[s]=0),o<n&&(n=o),o<0&&r++}n<0&&100*r/t<2&&(n=0);for(let s=0;s<t;s++){const o=e[s]-n;e[s]=o<=0?0:o>=255?255:Math.fround(o)}}function va(e,t){if(!(e instanceof ArrayBuffer))return e;switch(t){case 2:return new Uint8Array(e);case 4:return new Int16Array(e);case 8:return new Int32Array(e);case 16:return new Float32Array(e);case 64:return new Float64Array(e);case 256:return new Int8Array(e);case 512:return new Uint16Array(e);case 768:return new Uint32Array(e);case 1024:return new BigInt64Array(e);case 1280:return new BigUint64Array(e);default:return new Float32Array(e)}}function xa(e){return e[0]*(e[5]*e[10]-e[6]*e[9])-e[1]*(e[4]*e[10]-e[6]*e[8])+e[2]*(e[4]*e[9]-e[5]*e[8])}function $a(e){if(!e||e.length<16)return!1;for(let t=0;t<16;t++)if(!Number.isFinite(e[t]))return!1;return Math.abs(xa(e))>=1e-6}function As(e){const t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],i=e[5],a=e[6],c=e[7],l=e[8],u=e[9],p=e[10],m=e[11],f=i*p-a*u,d=-(o*p-a*l),v=o*u-i*l,$=t*f+n*d+r*v;if(!Number.isFinite($)||Math.abs($)<1e-12)throw new Error("Cannot conform volume: singular affine transform.");const b=1/$,y=f*b,M=-(n*p-r*u)*b,_=(n*a-r*i)*b,w=d*b,h=(t*p-r*l)*b,g=-(t*a-r*o)*b,x=v*b,z=-(t*u-n*l)*b,S=(t*i-n*o)*b,k=-(y*s+M*c+_*m),B=-(w*s+h*c+g*m),A=-(x*s+z*c+S*m);return[y,M,_,k,w,h,g,B,x,z,S,A,0,0,0,1]}function Cs(e,t){const n=new Array(16);for(let r=0;r<3;r++){const s=r*4,o=e[s],i=e[s+1],a=e[s+2],c=e[s+3];n[s]=o*t[0]+i*t[4]+a*t[8],n[s+1]=o*t[1]+i*t[5]+a*t[9],n[s+2]=o*t[2]+i*t[6]+a*t[10],n[s+3]=o*t[3]+i*t[7]+a*t[11]+c}return n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function Fs(e,t,n,r,s=!1){const o=e*.5,i=t*.5,a=n*.5,c=r[0]*o+r[1]*i+r[2]*a+r[3],l=r[4]*o+r[5]*i+r[6]*a+r[7],u=r[8]*o+r[9]*i+r[10]*a+r[11],p=ot*.5;return s?[1,0,0,c-p,0,1,0,l-p,0,0,1,u-p,0,0,0,1]:[-1,0,0,c+p,0,0,1,l-p,0,-1,0,u+p,0,0,0,1]}function At(e,t,n){const r=n*(e-t);return r<=0?0:r>=255?255:Math.fround(r)}function Ma(e){const t=e.length;if(t===0)return{n:0,rawMin:0,rawMax:0,srcMin:0,nz:0,flooredNegative:!1,binSize:0,hist:null};let n=1/0,r=-1/0,s=0,o=0;for(let u=0;u<t;u++){let p=e[u];Number.isFinite(p)||(p=0,e[u]=0),p<n&&(n=p),p>r&&(r=p),(p>=1e-15||p<=-1e-15)&&s++,p<0&&o++}let i=n,a=!1;i<0&&100*o/t<2&&(i=0,a=!0);const c=Math.fround((r-i)/1e3);if(!(c>0))return{n:t,rawMin:n,rawMax:r,srcMin:i,nz:s,flooredNegative:a,binSize:0,hist:null};const l=new Uint32Array(1e3);for(let u=0;u<t;u++){const p=Math.fround((e[u]-i)/c),m=p<=0?0:p>=999?999:Math.trunc(p);l[m]++}return{n:t,rawMin:n,rawMax:r,srcMin:i,nz:s,flooredNegative:a,binSize:c,hist:l}}function Bs(e,t=Ss){if(!e.hist||!(e.binSize>0))return{srcMin:e.srcMin,srcMax:e.rawMax,scale:1,flooredNegative:e.flooredNegative,degenerate:!0};const n=Math.max(0,Math.min(1,1-t)),r=e.n-Math.floor(n*e.nz);let s=0,o=0;for(;o<999&&(s+=e.hist[o],!(s+e.hist[o+1]>=r));o++);const i=Math.fround(o*e.binSize+e.srcMin),a=e.srcMin!==i?Math.fround(255/(i-e.srcMin)):1;return{srcMin:e.srcMin,srcMax:i,scale:a,flooredNegative:e.flooredNegative,degenerate:!1}}function ka(e,t){const n=e.length;if(t.degenerate){for(let o=0;o<n;o++){const i=e[o];e[o]=i<=0?0:i>=255?255:i}return}const{srcMin:r,scale:s}=t;for(let o=0;o<n;o++){const i=s*(e[o]-r);e[o]=i<=0?0:i>=255?255:i}}function Us({img:e,datatypeCode:t,dims:n,affine:r,sclSlope:s=1,sclInter:o=0,toRAS:i=!1,isLinear:a=!0,asFloat32:c=!1,fHigh:l=Ss,inferenceFHigh:u=null,ct:p=!1,comply:m=!1,rejectConstant:f=!1}){let d=n[1]|0,v=n[2]|0,$=n[3]|0;if(d<1||v<1||$<1)throw new Error(`Invalid input volume dimensions: [${d}, ${v}, ${$}]`);let b=Array.isArray(r[0])?r.flat():Array.from(r);if(!$a(b))throw new Error("Cannot conform volume: invalid or singular affine matrix.");const y=va(e,t),M=d*v*$;if(!y||y.length<M)throw new Error(`Input buffer length (${y?y.length:0}) is smaller than ${d}x${v}x${$}`);const _=Number.isFinite(s)&&s!==0,w=_?s:1,h=_&&Number.isFinite(o)?o:0;let g=new Float32Array(M);const x=y instanceof BigInt64Array||y instanceof BigUint64Array;let z=0,S=1/0,k=-1/0;if(x)for(let C=0;C<M;C++){const I=Number(y[C]),j=I*w+h;Number.isFinite(j)?(g[C]=j,z++,I<S&&(S=I),I>k&&(k=I)):g[C]=0}else if(w===1&&h===0)for(let C=0;C<M;C++){const I=y[C];Number.isFinite(I)?(g[C]=I,z++,I<S&&(S=I),I>k&&(k=I)):g[C]=0}else for(let C=0;C<M;C++){const I=y[C],j=I*w+h;Number.isFinite(j)?(g[C]=j,z++,I<S&&(S=I),I>k&&(k=I)):g[C]=0}if(z===0)throw new Error(f?"brainchop-core: input has no finite voxels":"Input volume contains no finite voxel values.");if(f&&S===k)throw new Error(`brainchop-core: input image is constant (all ${z} finite voxels equal ${S}; zero contrast)`);if(p&&ya(g),m){ba(g);const C=Fs(d,v,$,b,!0),I=Cs(As(b),C);let j=d===ot&&v===ot&&$===ot;for(let Y=0;Y<3&&j;Y++){const R=Y*4;let oe=Math.abs(I[R+3]);for(let H=0;H<3;H++)oe+=Math.abs(I[R+H]-(Y===H?1:0))*(ot-1);j=oe<.001}if(!j){const Y=new Float32Array(_n);let R=g[0];for(let ne=1;ne<g.length;ne++)g[ne]<R&&(R=g[ne]);R!==0&&Y.fill(R);const oe=I[0],H=I[1],ce=I[2],D=I[3],te=I[4],V=I[5],ie=I[6],le=I[7],ee=I[8],X=I[9],se=I[10],T=I[11],q=d*v,J=d-1,Z=v-1,Q=$-1;let ue=0;for(let ne=0;ne<ot;ne++){const ge=ne*ce+D,_e=ne*ie+le,xe=ne*se+T;for(let fe=0;fe<ot;fe++){const re=fe*H+ge,me=fe*V+_e,Ae=fe*X+xe;for(let pe=0;pe<ot;pe++,ue++){const Se=pe*oe+re,Qe=pe*te+me,st=pe*ee+Ae,ct=Math.floor(Se),pt=Math.floor(Qe),je=Math.floor(st);if(ct<0||pt<0||je<0||ct>=J||pt>=Z||je>=Q)continue;const Ye=Se-ct,Je=Qe-pt,vt=st-je,Ze=1-Ye,Ct=1-Je,qt=1-vt,dt=ct+pt*d+je*q,Et=g[dt]*Ze+g[dt+1]*Ye,xt=g[dt+d]*Ze+g[dt+d+1]*Ye,gt=g[dt+q]*Ze+g[dt+q+1]*Ye,Ut=g[dt+d+q]*Ze+g[dt+d+q+1]*Ye;Y[ue]=(Et*Ct+xt*Je)*qt+(gt*Ct+Ut*Je)*vt}}}g=Y}d=ot,v=ot,$=ot,b=C}const B=Ma(g),A=Bs(B,l),W=u!=null&&!c?Bs(B,u):null,K=!!(W&&!A.degenerate&&W.scale!==A.scale),G=Fs(d,v,$,b,i),P=As(b),O=Cs(P,G);let F=d===ot&&v===ot&&$===ot;for(let C=0;C<3&&F;C++){const I=C*4;let j=Math.abs(O[I+3]);for(let Y=0;Y<3;Y++)j+=Math.abs(O[I+Y]-(C===Y?1:0))*(ot-1);F=j<.001}const U=c?new Float32Array(_n):new Uint8Array(_n);let E=null;if(K){E=new Uint8Array(_n);const C=A.srcMin,I=A.scale,j=W.scale;if(F)for(let Y=0;Y<_n;Y++){const R=g[Y],oe=At(R,C,I);U[Y]=oe<=0?0:oe>=255?255:Math.round(oe);const H=At(R,C,j);E[Y]=H<=0?0:H>=255?255:Math.round(H)}else{const Y=At(B.rawMin,C,I);Y!==0&&U.fill(Math.min(255,Math.max(0,Math.round(Y))));const R=At(B.rawMin,C,j);R!==0&&E.fill(Math.min(255,Math.max(0,Math.round(R))));const oe=O[0],H=O[1],ce=O[2],D=O[3],te=O[4],V=O[5],ie=O[6],le=O[7],ee=O[8],X=O[9],se=O[10],T=O[11],q=d*v,J=d-1,Z=v-1,Q=$-1;let ue=0;if(a)for(let ne=0;ne<ot;ne++){const ge=ne*ce+D,_e=ne*ie+le,xe=ne*se+T;for(let fe=0;fe<ot;fe++){const re=fe*H+ge,me=fe*V+_e,Ae=fe*X+xe;for(let pe=0;pe<ot;pe++,ue++){const Se=pe*oe+re,Qe=pe*te+me,st=pe*ee+Ae,ct=Math.floor(Se),pt=Math.floor(Qe),je=Math.floor(st);if(ct<0||pt<0||je<0||ct>=J||pt>=Z||je>=Q)continue;const Ye=ct+pt*d+je*q,Je=g[Ye],vt=g[Ye+1],Ze=g[Ye+d],Ct=g[Ye+d+1],qt=g[Ye+q],dt=g[Ye+q+1],Et=g[Ye+d+q],xt=g[Ye+d+q+1];if(Je<=C&&vt<=C&&Ze<=C&&Ct<=C&&qt<=C&&dt<=C&&Et<=C&&xt<=C){U[ue]=0,E[ue]=0;continue}const gt=Se-ct,Ut=Qe-pt,Ft=st-je,et=1-gt,yt=1-Ut,tt=1-Ft,ht=At(Je,C,I)*et+At(vt,C,I)*gt,Ge=At(Ze,C,I)*et+At(Ct,C,I)*gt,$t=At(qt,C,I)*et+At(dt,C,I)*gt,zt=At(Et,C,I)*et+At(xt,C,I)*gt,De=Math.fround((ht*yt+Ge*Ut)*tt+($t*yt+zt*Ut)*Ft);U[ue]=De<=0?0:De>=255?255:Math.floor(De+.5);const qe=At(Je,C,j)*et+At(vt,C,j)*gt,$e=At(Ze,C,j)*et+At(Ct,C,j)*gt,Ee=At(qt,C,j)*et+At(dt,C,j)*gt,we=At(Et,C,j)*et+At(xt,C,j)*gt,it=Math.fround((qe*yt+$e*Ut)*tt+(Ee*yt+we*Ut)*Ft);E[ue]=it<=0?0:it>=255?255:Math.floor(it+.5)}}}else for(let ne=0;ne<ot;ne++){const ge=ne*ce+D,_e=ne*ie+le,xe=ne*se+T;for(let fe=0;fe<ot;fe++){const re=fe*H+ge,me=fe*V+_e,Ae=fe*X+xe;for(let pe=0;pe<ot;pe++,ue++){const Se=Math.round(pe*oe+re),Qe=Math.round(pe*te+me),st=Math.round(pe*ee+Ae);if(Se<0||Qe<0||st<0||Se>=d||Qe>=v||st>=$)continue;const ct=g[Se+Qe*d+st*q],pt=At(ct,C,I);U[ue]=pt<=0?0:pt>=255?255:Math.floor(pt+.5);const je=At(ct,C,j);E[ue]=je<=0?0:je>=255?255:Math.floor(je+.5)}}}}}else if(ka(g,A),F)if(c)for(let C=0;C<_n;C++)U[C]=g[C]*(1/255);else for(let C=0;C<_n;C++){const I=g[C];U[C]=I<=0?0:I>=255?255:Math.round(I)}else{let C=g[0];for(let Z=1;Z<g.length;Z++)g[Z]<C&&(C=g[Z]);C!==0&&U.fill(c?C*(1/255):Math.min(255,Math.max(0,Math.round(C))));const I=O[0],j=O[1],Y=O[2],R=O[3],oe=O[4],H=O[5],ce=O[6],D=O[7],te=O[8],V=O[9],ie=O[10],le=O[11],ee=d*v,X=d-1,se=v-1,T=$-1,q=1/255;let J=0;if(a)for(let Z=0;Z<ot;Z++){const Q=Z*Y+R,ue=Z*ce+D,ne=Z*ie+le;for(let ge=0;ge<ot;ge++){const _e=ge*j+Q,xe=ge*H+ue,fe=ge*V+ne;for(let re=0;re<ot;re++,J++){const me=re*I+_e,Ae=re*oe+xe,pe=re*te+fe,Se=Math.floor(me),Qe=Math.floor(Ae),st=Math.floor(pe);if(Se<0||Qe<0||st<0||Se>=X||Qe>=se||st>=T)continue;const ct=me-Se,pt=Ae-Qe,je=pe-st,Ye=1-ct,Je=1-pt,vt=1-je,Ze=Se+Qe*d+st*ee,Ct=g[Ze]*Ye+g[Ze+1]*ct,qt=g[Ze+d]*Ye+g[Ze+d+1]*ct,dt=g[Ze+ee]*Ye+g[Ze+ee+1]*ct,Et=g[Ze+d+ee]*Ye+g[Ze+d+ee+1]*ct,xt=(Ct*Je+qt*pt)*vt+(dt*Je+Et*pt)*je;if(c)U[J]=xt<=0?0:xt>=255?1:xt*q;else{const gt=Math.fround(xt);U[J]=gt<=0?0:gt>=255?255:Math.floor(gt+.5)}}}}else for(let Z=0;Z<ot;Z++){const Q=Z*Y+R,ue=Z*ce+D,ne=Z*ie+le;for(let ge=0;ge<ot;ge++){const _e=ge*j+Q,xe=ge*H+ue,fe=ge*V+ne;for(let re=0;re<ot;re++,J++){const me=Math.round(re*I+_e),Ae=Math.round(re*oe+xe),pe=Math.round(re*te+fe);if(me<0||Ae<0||pe<0||me>=d||Ae>=v||pe>=$)continue;const Se=g[me+Ae*d+pe*ee];c?U[J]=Se<=0?0:Se>=255?1:Se*q:U[J]=Se<=0?0:Se>=255?255:Math.floor(Se+.5)}}}}const L={img:U,dims:[3,ot,ot,ot,1,1,1,1],pixDims:[1,1,1,1,1,0,0,0],affine:G,datatypeCode:c?16:2,bitsPerVoxel:c?32:8,sclSlope:1,sclInter:0,calMin:0,calMax:0};return u!=null&&(L.inferenceImg=E),L}function vr(e){const t=Array.isArray(e[0])?[e[0][0],e[0][1],e[0][2],e[0][3],e[1][0],e[1][1],e[1][2],e[1][3],e[2][0],e[2][1],e[2][2],e[2][3],0,0,0,1]:e,n=t[0],r=t[1],s=t[2],o=t[3],i=t[4],a=t[5],c=t[6],l=t[7],u=t[8],p=t[9],m=t[10],f=t[11],d=a*m-c*p,v=-(i*m-c*u),$=i*p-a*u,b=n*d+r*v+s*$;if(!Number.isFinite(b)||Math.abs(b)<1e-12)return null;const y=1/b,M=d*y,_=-(r*m-s*p)*y,w=(r*c-s*a)*y,h=v*y,g=(n*m-s*u)*y,x=-(n*c-s*i)*y,z=$*y,S=-(n*p-r*u)*y,k=(n*a-r*i)*y;return[M,_,w,-(M*o+_*l+w*f),h,g,x,-(h*o+g*l+x*f),z,S,k,-(z*o+S*l+k*f),0,0,0,1]}function Ls(e,t){const n=Array.isArray(e[0])?e.flat():e,r=Array.isArray(t[0])?t.flat():t,s=new Array(16);for(let o=0;o<3;o++){const i=o*4,a=n[i],c=n[i+1],l=n[i+2],u=n[i+3];s[i]=a*r[0]+c*r[4]+l*r[8],s[i+1]=a*r[1]+c*r[5]+l*r[9],s[i+2]=a*r[2]+c*r[6]+l*r[10],s[i+3]=a*r[3]+c*r[7]+l*r[11]+u}return s[12]=0,s[13]=0,s[14]=0,s[15]=1,s}var za={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function xr({srcImg:e,srcDims:t,srcAffine:n,dstDims:r,dstAffine:s,isLabel:o,isProbability:i=!1,dstTypedArrayKind:a="Uint8Array",labelOutputType:c="int16",labelLut:l=null}){const[u,p,m]=r,[f,d,v]=t,$=Array.isArray(s[0])?s:[s.slice(0,4),s.slice(4,8),s.slice(8,12),[0,0,0,1]],b=(F,U)=>[F[0][0]*U[0]+F[0][1]*U[1]+F[0][2]*U[2]+F[0][3],F[1][0]*U[0]+F[1][1]*U[1]+F[1][2]*U[2]+F[1][3],F[2][0]*U[0]+F[2][1]*U[1]+F[2][2]*U[2]+F[2][3]],y=vr(n);if(!y)throw new Error("Segmentation affine is not invertible");const M=(F,U)=>[F[0]*U[0]+F[1]*U[1]+F[2]*U[2]+F[3],F[4]*U[0]+F[5]*U[1]+F[6]*U[2]+F[7],F[8]*U[0]+F[9]*U[1]+F[10]*U[2]+F[11]],_=F=>M(y,b($,F)),w=_([0,0,0]),h=_([1,0,0]).map((F,U)=>F-w[U]),g=_([0,1,0]).map((F,U)=>F-w[U]),x=_([0,0,1]).map((F,U)=>F-w[U]),z=u*p*m,S=f*d,k=(F,U,E)=>F>=0&&F<f&&U>=0&&U<d&&E>=0&&E<v?e[F+U*f+E*S]:0;if(o){const F=H=>{const ce=Math.sqrt(H[0]*H[0]+H[1]*H[1]+H[2]*H[2]);if(ce<=1.5001)return[0];const D=ce<=3.5001?4:ce<=5.5001?6:8,te=new Array(D);for(let V=0;V<D/2;V++){const ie=(V+.5)/D;te[2*V]=-ie,te[2*V+1]=ie}return te},U=F(h),E=F(g),L=F(x),C=[];for(const H of U)for(const ce of E)for(const D of L)C.push([H*h[0]+ce*g[0]+D*x[0],H*h[1]+ce*g[1]+D*x[1],H*h[2]+ce*g[2]+D*x[2]]);const I=c==="uint8"?new Uint8Array(z):new Int16Array(z),j=l?l.length:0;let Y=0;const R=C.length;let oe=0;if(R===1){const H=l&&j>0?l[0]:0;H!==0&&(I.fill(H),H>Y&&(Y=H));let ce=f,D=-1,te=d,V=-1,ie=v,le=-1;if((e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&(e.byteOffset&3)===0&&(f&3)===0){const ee=new Uint32Array(e.buffer,e.byteOffset,f*d*v>>>2),X=f>>>2,se=X*d;for(let T=0;T<v;T++){let q=!1;const J=T*se;for(let Z=0;Z<d;Z++){let Q=!1;const ue=J+Z*X;for(let ne=0;ne<X;ne++)if(ee[ue+ne]!==0){Q=!0;const ge=ne<<2;ge<ce&&(ce=ge),ge+3>D&&(D=ge+3)}Q&&(q=!0,Z<te&&(te=Z),Z>V&&(V=Z))}q&&(T<ie&&(ie=T),T>le&&(le=T))}D>=f&&(D=f-1)}else for(let ee=0;ee<v;ee++){let X=!1;const se=ee*S;for(let T=0;T<d;T++){let q=!1;const J=se+T*f;for(let Z=0;Z<f;Z++)e[J+Z]!==0&&(q=!0,Z<ce&&(ce=Z),Z>D&&(D=Z));q&&(X=!0,T<te&&(te=T),T>V&&(V=T))}X&&(ee<ie&&(ie=ee),ee>le&&(le=ee))}if(D>=ce){const X=ce-1,se=D+1,T=te-1,q=V+1,J=ie-1,Z=le+1,Q=f-1,ue=d-1,ne=v-1,ge=h[0],_e=h[1],xe=h[2],fe=g[0],re=g[1],me=g[2],Ae=x[0],pe=x[1],Se=x[2],Qe=w[0],st=w[1],ct=w[2],pt=u*p,je=new Float64Array(8),Ye=new Float64Array(8),Je=new Float64Array(8),vt=new Float64Array(8);for(let Ze=0;Ze<m;Ze++){const Ct=Ze*pt,qt=Qe+Ze*Ae,dt=st+Ze*pe,Et=ct+Ze*Se;for(let xt=0;xt<p;xt++){const gt=qt+xt*fe,Ut=dt+xt*re,Ft=Et+xt*me;let et=0,yt=u-1;if(Math.abs(ge)<1e-12){if(gt<X||gt>se)continue}else{let ht=(X-gt)/ge,Ge=(se-gt)/ge;if(ht>Ge){const De=ht;ht=Ge,Ge=De}const $t=Math.ceil(ht),zt=Math.floor(Ge);if($t>et&&(et=$t),zt<yt&&(yt=zt),et>yt)continue}if(Math.abs(_e)<1e-12){if(Ut<T||Ut>q)continue}else{let ht=(T-Ut)/_e,Ge=(q-Ut)/_e;if(ht>Ge){const De=ht;ht=Ge,Ge=De}const $t=Math.ceil(ht),zt=Math.floor(Ge);if($t>et&&(et=$t),zt<yt&&(yt=zt),et>yt)continue}if(Math.abs(xe)<1e-12){if(Ft<J||Ft>Z)continue}else{let ht=(J-Ft)/xe,Ge=(Z-Ft)/xe;if(ht>Ge){const De=ht;ht=Ge,Ge=De}const $t=Math.ceil(ht),zt=Math.floor(Ge);if($t>et&&(et=$t),zt<yt&&(yt=zt),et>yt)continue}let tt=Ct+xt*u+et;for(let ht=et;ht<=yt;ht++,tt++){const Ge=gt+ht*ge,$t=Ut+ht*_e,zt=Ft+ht*xe,De=Math.floor(Ge),qe=Math.floor($t),$e=Math.floor(zt);if(De<-1||qe<-1||$e<-1||De>=f||qe>=d||$e>=v)continue;let Ee,we,it,be,ut,Be,Me,Le;if(De>=0&&De<Q&&qe>=0&&qe<ue&&$e>=0&&$e<ne){const ft=De+qe*f+$e*S;Ee=e[ft],we=e[ft+1],it=e[ft+f],be=e[ft+f+1],ut=e[ft+S],Be=e[ft+S+1],Me=e[ft+S+f],Le=e[ft+S+f+1]}else Ee=k(De,qe,$e),we=k(De+1,qe,$e),it=k(De,qe+1,$e),be=k(De+1,qe+1,$e),ut=k(De,qe,$e+1),Be=k(De+1,qe,$e+1),Me=k(De,qe+1,$e+1),Le=k(De+1,qe+1,$e+1);let He;if(Ee===we&&Ee===it&&Ee===be&&Ee===ut&&Ee===Be&&Ee===Me&&Ee===Le)He=Ee;else{const ft=Ge-De,It=$t-qe,mt=zt-$e;let Ne=Math.floor(ft*16384+.5),Xe=Math.floor(It*16384+.5),Pe=Math.floor(mt*16384+.5);if(Ne<0?Ne=0:Ne>16384&&(Ne=16384),Xe<0?Xe=0:Xe>16384&&(Xe=16384),Pe<0?Pe=0:Pe>16384&&(Pe=16384),(Ne|Xe|Pe)===0)He=Ee;else{const Ue=16384-Ne,Te=16384-Xe,ve=16384-Pe,Oe=Ue*Te,Bt=Ne*Te,St=Ue*Xe,Ke=Ne*Xe;je[0]=Ee,je[1]=we,je[2]=it,je[3]=be,je[4]=ut,je[5]=Be,je[6]=Me,je[7]=Le,Ye[0]=Oe*ve,Ye[1]=Bt*ve,Ye[2]=St*ve,Ye[3]=Ke*ve,Ye[4]=Oe*Pe,Ye[5]=Bt*Pe,Ye[6]=St*Pe,Ye[7]=Ke*Pe;const ke=(ft>=.5?1:0)|(It>=.5?2:0)|(mt>=.5?4:0);Je[0]=je[ke],vt[0]=Ye[ke];let de=1;for(let rt=0;rt<8;rt++){if(rt===ke)continue;const Ve=Ye[rt];if(Ve===0)continue;const nt=je[rt];let Fe=0;for(;Fe<de&&Je[Fe]!==nt;)Fe++;Fe===de?(Je[de]=nt,vt[de]=Ve,de++):vt[Fe]+=Ve}let ae=0,Ce=vt[0];for(let rt=1;rt<de;rt++)vt[rt]>Ce&&(Ce=vt[rt],ae=rt);He=Je[ae]}}l&&He>=0&&He<j&&(He=l[He]),He>Y&&(Y=He),I[tt]=He}}}}}else{const H=new Int32Array(R),ce=new Int32Array(R);for(let D=0;D<m;D++)for(let te=0;te<p;te++){let V=w[0]+te*g[0]+D*x[0],ie=w[1]+te*g[1]+D*x[1],le=w[2]+te*g[2]+D*x[2];for(let ee=0;ee<u;ee++){let X=0;for(let q=0;q<R;q++){const J=C[q],Z=k(Math.floor(V+J[0]+.5),Math.floor(ie+J[1]+.5),Math.floor(le+J[2]+.5));let Q=-1;for(let ue=0;ue<X;ue++)if(H[ue]===Z){Q=ue;break}Q<0?(H[X]=Z,ce[X]=1,X++):ce[Q]++}let se=H[0],T=ce[0];for(let q=1;q<X;q++)ce[q]>T&&(T=ce[q],se=H[q]);l&&se>=0&&se<j&&(se=l[se]),se>Y&&(Y=se),I[oe++]=se,V+=h[0],ie+=h[1],le+=h[2]}}}return{img:I,hdrPatch:{datatypeCode:c==="uint8"?2:4,numBitsPerVoxel:c==="uint8"?8:16,scl_slope:1,scl_inter:0,cal_min:0,cal_max:c==="uint8"?0:Y,intent_code:1002}}}const B=za[a]||Uint8Array,A=i?255:1,W=i?new Uint8Array(z):new B(z),K=(F,U,E)=>{const L=Math.floor(F),C=Math.floor(U),I=Math.floor(E),j=F-L,Y=U-C,R=E-I,oe=k(L,C,I),H=k(L+1,C,I),ce=k(L,C+1,I),D=k(L+1,C+1,I),te=k(L,C,I+1),V=k(L+1,C,I+1),ie=k(L,C+1,I+1),le=k(L+1,C+1,I+1),ee=oe+j*(H-oe),X=ce+j*(D-ce),se=te+j*(V-te),T=ie+j*(le-ie),q=ee+Y*(X-ee),J=se+Y*(T-se);return q+R*(J-q)},G=i?K:(F,U,E)=>k(Math.round(F),Math.round(U),Math.round(E));let P=0;if(i)for(let F=0;F<m;F++)for(let U=0;U<p;U++){let E=w[0]+U*g[0]+F*x[0],L=w[1]+U*g[1]+F*x[1],C=w[2]+U*g[2]+F*x[2];for(let I=0;I<u;I++){let j=K(E,L,C);j>0?j>1&&(j=1):j=0,W[P++]=Math.floor(j*255+.5),E+=h[0],L+=h[1],C+=h[2]}}else for(let F=0;F<m;F++)for(let U=0;U<p;U++){let E=w[0]+U*g[0]+F*x[0],L=w[1]+U*g[1]+F*x[1],C=w[2]+U*g[2]+F*x[2];for(let I=0;I<u;I++)W[P++]=G(E,L,C),E+=h[0],L+=h[1],C+=h[2]}const O=i?{datatypeCode:2,numBitsPerVoxel:8,cal_min:0,cal_max:1,scl_slope:1/A,scl_inter:0}:{scl_slope:1,scl_inter:0};return{img:W,hdrPatch:O}}var hn=new WeakMap,Is=class{getLabelMeta(e){return hn.get(e)||null}idx(e,t,n,r){return n*r[0]*r[1]+t*r[0]+e}check_previous_slice(e,t,n,r,s,o,i,a,c,l){let u=0;if(!s)return 0;const p=e[this.idx(n,r,s,o)];if(i>=6){const m=this.idx(n,r,s-1,o);p===e[m]&&(c[u++]=t[m])}if(i>=18){if(n){const m=this.idx(n-1,r,s-1,o);p===e[m]&&(c[u++]=t[m])}if(r){const m=this.idx(n,r-1,s-1,o);p===e[m]&&(c[u++]=t[m])}if(n<o[0]-1){const m=this.idx(n+1,r,s-1,o);p===e[m]&&(c[u++]=t[m])}if(r<o[1]-1){const m=this.idx(n,r+1,s-1,o);p===e[m]&&(c[u++]=t[m])}}if(i===26){if(n&&r){const m=this.idx(n-1,r-1,s-1,o);p===e[m]&&(c[u++]=t[m])}if(n<o[0]-1&&r){const m=this.idx(n+1,r-1,s-1,o);p===e[m]&&(c[u++]=t[m])}if(n&&r<o[1]-1){const m=this.idx(n-1,r+1,s-1,o);p===e[m]&&(c[u++]=t[m])}if(n<o[0]-1&&r<o[1]-1){const m=this.idx(n+1,r+1,s-1,o);p===e[m]&&(c[u++]=t[m])}}return u?(this.fill_tratab(a,c,u,l),c[0]):0}do_initial_labelling(e,t,n,r=null){const s=t[0]|0,o=t[1]|0,i=t[2]|0,a=s*o,c=a*i;let l=1;const u=8192;let p=n===6&&r&&r.tt&&r.tt.length>=u?r.tt:new Uint32Array(u),m=p.length,f;if(n===6&&r&&r.il&&r.il.length===c){if(f=r.il,r.dirty)f.fill(0);else if(r.runs&&r.runLen>0){const b=r.runs,y=r.runLen;for(let M=0;M<y;M+=2)f.fill(0,b[M],b[M+1])}}else f=new Uint32Array(c),n===6&&r&&(r.il=f,r.runs=null,r.runLen=0,r.dirty=!1);if(n===6){r&&(r.dirty=!0);const b=(e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&(e.byteOffset&3)===0&&(s&3)===0&&e.length>=c?new Uint32Array(e.buffer,e.byteOffset,c>>2):null;let y=r&&r.runs?r.runs:new Uint32Array(8192),M=y.length,_=0,w=0,h=0,g=0,x=-1,z=-1,S=i,k=-1;for(let B=0;B<i;B++){const A=B*a;for(let W=0;W<o;W++){const K=A+W*s;let G=0;if(b){const O=K+s>>2;let F=K>>2;for(;F<O&&b[F]===0;)F++;if(F===O)continue;G=(F<<2)-K}let P=!1;for(;G<s;G++){const O=K+G;if(b&&!P&&(G&3)===0&&b[O>>2]===0){G+=3;continue}const F=e[O];if(F===0){P&&(y[_++]=O,P=!1);continue}if(!P){if(_+2>M){M<<=1;const E=new Uint32Array(M);E.set(y),y=E}y[_++]=O,P=!0}x<0&&(x=O,S=B),z=O,k=B;let U=0;if(B>0&&e[O-a]===F&&(w=f[O-a],U=1),G>0&&e[O-1]===F){const E=f[O-1];U===0?w=E:U===1?h=E:g=E,U++}if(W>0&&e[O-s]===F){const E=f[O-s];U===0?w=E:U===1?h=E:g=E,U++}if(U===0){if(f[O]=l,l>=m){m+=u;const E=new Uint32Array(m);E.set(p),p=E}p[l-1]=l,l++}else if(f[O]=w,U===2&&h!==w){let E=w;for(;p[E-1]!==E;)E=p[E-1];let L=h;for(;p[L-1]!==L;)L=p[L-1];const C=E<L?E:L;p[E-1]=C,p[L-1]=C}else if(U===3&&(h!==w||g!==w)){let E=w;for(;p[E-1]!==E;)E=p[E-1];let L=h;for(;p[L-1]!==L;)L=p[L-1];let C=g;for(;p[C-1]!==C;)C=p[C-1];let I=E<L?E:L;C<I&&(I=C),p[E-1]=I,p[L-1]=I,p[C-1]=I}}P&&(y[_++]=K+s)}}for(let B=0;B<l-1;B++){let A=B;for(;p[A]!==A+1;)A=p[A]-1;p[B]=A+1}return r&&(r.tt=p,r.runs=y,r.runLen=_,r.dirty=!1),this._lastInitialRange={conn:6,fgStart:x,fgEnd:z,minSl:S,maxSl:k,runs:y,runLen:_},[l-1,p,f]}const d=new Uint32Array(32),v=new Uint32Array(32),$=new Uint32Array(27);for(let b=0;b<i;b++)for(let y=0;y<o;y++)for(let M=0;M<s;M++){let _=0;const w=e[this.idx(M,y,b,t)];if(w!==0){if($[0]=this.check_previous_slice(e,f,M,y,b,t,n,p,d,v),$[0]&&(_+=1),n>=6){if(M){const h=this.idx(M-1,y,b,t);w===e[h]&&($[_++]=f[h])}if(y){const h=this.idx(M,y-1,b,t);w===e[h]&&($[_++]=f[h])}}if(n>=18){if(y&&M){const h=this.idx(M-1,y-1,b,t);w===e[h]&&($[_++]=f[h])}if(y&&M<s-1){const h=this.idx(M+1,y-1,b,t);w===e[h]&&($[_++]=f[h])}}if(_)f[this.idx(M,y,b,t)]=$[0],this.fill_tratab(p,$,_,v);else{if(f[this.idx(M,y,b,t)]=l,l>=m){m+=u;const h=new Uint32Array(m);h.set(p),p=h}p[l-1]=l,l++}}}for(let b=0;b<l-1;b++){let y=b;for(;p[y]!==y+1;)y=p[y]-1;p[b]=y+1}return this._lastInitialRange=null,[l-1,p,f]}fill_tratab(e,t,n,r){let o=2147483647;for(let i=0;i<n;i++){let a=t[i];for(;e[a-1]!==a;)a=e[a-1];r[i]=a,o=Math.min(o,a)}for(let i=0;i<n;i++)e[r[i]-1]=o}translate_labels(e,t,n,r,s=null,o=null){const i=t[0]*t[1]*t[2];if(o&&(r===0||o.fgStart<0))return s&&(this._lastMeta={conn:o.conn,cl:0,fgStart:0,fgEnd:-1,minSl:0,maxSl:-1,ls2bw:new Uint32Array(1),sumls:new Uint32Array(1),distinctFgClasses:0,bw:s}),[0,e];let a=0;for(let d=0;d<r;d++)n[d]>a&&(a=n[d]);const c=new Uint32Array(a+1),l=s&&o?new Uint32Array(r+1):null,u=s&&o?new Uint32Array(r+1):null,p=o?o.fgStart:0,m=o?o.fgEnd:i-1;let f=0;if(o&&o.runs){const d=o.runs,v=o.runLen;for(let $=0;$<v;$+=2){const b=d[$],y=d[$+1];for(let M=b;M<y;M++){const _=n[e[M]-1];let w=c[_];w||(f+=1,w=f,c[_]=w,l&&(l[w]=s[M])),e[M]=w,u&&u[w]++}}}else for(let d=p;d<=m;d++){const v=e[d];if(v){const $=n[v-1];let b=c[$];b||(f+=1,b=f,c[$]=b,l&&(l[b]=s[d])),e[d]=b,u&&u[b]++}}if(s&&o){const d=l.slice(0,f+1),v=u.slice(0,f+1);let $=0;if(f>0){const b=d[1];$=1;for(let y=2;y<=f;y++)if(d[y]!==b){$=2;break}}this._lastMeta={conn:o.conn,cl:f,fgStart:o.fgStart,fgEnd:o.fgEnd,minSl:o.minSl,maxSl:o.maxSl,runs:o.runs,runLen:o.runLen,ls2bw:d,sumls:v,distinctFgClasses:$,bw:s}}return[f,e]}neighbor_winners(e,t,n,r,s=null,o=null){const i=t[0],a=t[1],c=t[2],l=i*a,u=!!(o&&s);let p=!1;for(let M=1;M<=r;M++)if(!n[M]){p=!0;break}if(!p)return u&&console.log("[relabel] 0/0 suppressed components resolved within their own class family (0 fell back to the unrestricted neighbour vote)"),new Uint32Array(r+1);const m=u?new Int32Array(r+1).fill(-1):null,f=new Map,d=(M,_)=>{let w=f.get(M);w||(w=new Map,f.set(M,w)),w.set(_,(w.get(_)||0)+1)},v=hn.get(e),$=v&&v.cl===r&&e.length===l*c;if($&&v.runs){const M=v.runs,_=v.runLen;for(let w=0;w<_;w+=2){const h=M[w],g=M[w+1],x=h/l|0,z=h-x*l,S=z/i|0;let k=z-S*i;for(let B=h;B<g;B++,k++){const A=e[B];if(n[A])continue;u&&m[A]<0&&(m[A]=o(s[B]));let W;k>0&&(W=n[e[B-1]])&&d(A,W),k<i-1&&(W=n[e[B+1]])&&d(A,W),S>0&&(W=n[e[B-i]])&&d(A,W),S<a-1&&(W=n[e[B+i]])&&d(A,W),x>0&&(W=n[e[B-l]])&&d(A,W),x<c-1&&(W=n[e[B+l]])&&d(A,W)}}}else{const M=$?v.minSl:0,_=$?v.maxSl:c-1;let w=M*l;for(let h=M;h<=_;h++)for(let g=0;g<a;g++)for(let x=0;x<i;x++,w++){const z=e[w];if(z===0||n[z])continue;u&&m[z]<0&&(m[z]=o(s[w]));let S;x>0&&(S=n[e[w-1]])&&d(z,S),x<i-1&&(S=n[e[w+1]])&&d(z,S),g>0&&(S=n[e[w-i]])&&d(z,S),g<a-1&&(S=n[e[w+i]])&&d(z,S),h>0&&(S=n[e[w-l]])&&d(z,S),h<c-1&&(S=n[e[w+l]])&&d(z,S)}}const b=new Uint32Array(r+1).fill(0);let y=0;for(const[M,_]of f){const w=u?m[M]:0;let h=0,g=0;if(w>0){for(const[x,z]of _)o(x)===w&&(z>g||z===g&&(h===0||x<h))&&(g=z,h=x);h&&y++}if(!h)for(const[x,z]of _)(z>g||z===g&&(h===0||x<h))&&(g=z,h=x);b[M]=h}return u&&console.log(`[relabel] ${y}/${f.size} suppressed components resolved within their own class family (${f.size-y} fell back to the unrestricted neighbour vote)`),b}finalize_volume(e,t,n,r,s,o=null,i=null,a=!1){const c=e.length,l=s?this.neighbor_winners(e,t,n,r,o,i):null,u=l?new Uint32Array(r+1):n;let p=0;for(let b=1;b<=r;b++){let y=n[b];l&&(y||(y=l[b]),u[b]=y),y>p&&(p=y)}const m=hn.get(e),f=m&&m.cl===r&&m.ls2bw.length===r+1&&m.fgEnd<c;let d=0;if(f&&m.runs){const b=m.runs,y=m.runLen;for(let w=1;w<=r;w++)m.sumls[w]>0&&u[w]>d&&(d=u[w]);if(m.bw===o&&o instanceof Uint8Array&&p<=255){const w=new Uint8Array(r+1);let h=!1;for(let x=1;x<=r;x++)m.sumls[x]>0&&u[x]!==m.ls2bw[x]&&(w[x]=1,h=!0);const g=a?o:o.slice();if(h)for(let x=0;x<y;x+=2){const z=b[x],S=b[x+1];for(let k=z;k<S;k++){const B=e[k];w[B]&&(g[k]=u[B])}}return[d,g]}const _=o instanceof Uint8Array&&p<=255?new Uint8Array(c):new Uint32Array(c);for(let w=0;w<y;w+=2){const h=b[w],g=b[w+1];for(let x=h;x<g;x++){const z=u[e[x]];z&&(_[x]=z)}}return[d,_]}const $=o instanceof Uint8Array&&p<=255?new Uint8Array(c):new Uint32Array(c);if(f){if(m.fgStart>=0&&m.fgEnd>=m.fgStart)for(let b=m.fgStart;b<=m.fgEnd;b++){const y=e[b];if(y!==0){const M=u[y];M&&($[b]=M,M>d&&(d=M))}}}else for(let b=0;b<c;b++){const y=e[b];if(y!==0){const M=u[y];M&&($[b]=M,M>d&&(d=M))}}return[d,$]}diagnose_components(e,t,n,r,s={}){const o=s.topN??50,i=s.minSize??1,a=s.label??"diag",c=r[0],l=r[1],u=r[2],p=c*l,m=new Uint32Array(t+1),f=new Uint32Array(t+1);for(let x=0;x<e.length;x++){const z=n[x];z&&(m[z]=e[x],f[z]++)}const d=new Map,v=new Uint32Array(t+1),$=new Uint32Array(t+1),b=(x,z)=>{let S=d.get(x);S||(S=new Map,d.set(x,S)),S.set(z,(S.get(z)||0)+1)};for(let x=0;x<u;x++)for(let z=0;z<l;z++)for(let S=0;S<c;S++){const k=x*p+z*c+S,B=n[k];if(!B)continue;const A=m[B],W=K=>{const G=n[K];if(G===B)return;$[B]++;const P=G?m[G]:0;P===0?v[B]++:P!==A&&b(B,P)};S>0&&W(k-1),S<c-1&&W(k+1),z>0&&W(k-c),z<l-1&&W(k+c),x>0&&W(k-p),x<u-1&&W(k+p)}const y=new Map,M=new Map;for(let x=1;x<=t;x++){const z=m[x];y.set(z,(y.get(z)||0)+1),(!M.has(z)||f[x]>M.get(z))&&M.set(z,f[x])}const _=[];for(let x=1;x<=t;x++){if(f[x]<i)continue;const z=m[x],S=d.get(x);let k=0,B=0,A=0;if(S)for(const[K,G]of S)A+=G,G>B&&(B=G,k=K);const W=$[x]||1;_.push({comp:x,class:z,size:f[x],largestOfClass:f[x]===M.get(z)?"Y":"n",compsInClass:y.get(z),domNeighbor:k,domFracForeign:A?+(B/A).toFixed(2):0,domFracBoundary:+(B/W).toFixed(2),bgFrac:+(v[x]/W).toFixed(2)})}_.sort((x,z)=>z.domFracForeign-x.domFracForeign||z.size-x.size);const w=(x,z)=>{const S=z.map(B=>Math.max(B.h.length,...x.map(A=>String(A[B.k]).length))),k=B=>B.map((A,W)=>String(A).padStart(S[W])).join("  ");return[k(z.map(B=>B.h)),...x.map(B=>k(z.map(A=>B[A.k])))].join(`
`)},h=[{k:"comp",h:"comp"},{k:"class",h:"class"},{k:"size",h:"size"},{k:"largestOfClass",h:"lrg"},{k:"compsInClass",h:"nComp"},{k:"domNeighbor",h:"domNbr"},{k:"domFracForeign",h:"encF"},{k:"domFracBoundary",h:"encB"},{k:"bgFrac",h:"bgF"}];console.log(`[${a}] total components=${t}, distinct classes=${y.size}
[${a}] island candidates (encF≈1 + small size + lrg=n ⇒ swallowed island):
`+w(_.slice(0,o),h));const g=[...y.entries()].map(([x,z])=>({class:x,components:z,maxCompSize:M.get(x)})).sort((x,z)=>z.components-x.components);return console.log(`[${a}] per-class component counts (components=1 ⇒ fully connected):
`+w(g.slice(0,30),[{k:"class",h:"class"},{k:"components",h:"comps"},{k:"maxCompSize",h:"maxSize"}])),_}_collectComponentStats(e,t,n){const r=hn.get(n);if(r&&r.cl===t&&r.bw===e&&n.length===e.length)return[r.ls2bw,r.sumls];const s=e.length,o=new Uint32Array(t+1),i=new Uint32Array(t+1);for(let a=0;a<s;a++){const c=n[a];c>0&&(o[c]=e[a],i[c]++)}return[o,i]}_buildKeptMap(e,t,n,r,s){const o=new Uint32Array(n+1);let i=0;for(let c=1;c<=n;c++)e[c]>i&&(i=e[c]);const a=r==="all";if(i<=65535){const c=new Uint32Array(i+1),l=new Uint32Array(i+1);for(let u=1;u<=n;u++){const p=e[u];if(p!==0)if(a||r&&r.has&&r.has(p)){const m=t[u];(!l[p]||(s?m>=c[p]:m>c[p]))&&(c[p]=m,l[p]=u)}else o[u]=p}for(let u=1;u<=i;u++){const p=l[u];p>0&&(o[p]=u)}}else{const c=new Map;for(let l=1;l<=n;l++){const u=e[l];if(u!==0)if(a||r&&r.has&&r.has(u)){const p=t[l],m=c.get(u);(!m||(s?p>=m.sz:p>m.sz))&&c.set(u,{c:l,sz:p})}else o[l]=u}for(const[l,{c:u}]of c)o[u]=l}return o}largest_original_cluster_labels(e,t,n,r=null,s=!1,o=null,i=!1){const[a,c]=this._collectComponentStats(e,t,n),l=this._buildKeptMap(a,c,t,"all",!0);return this.finalize_volume(n,r,l,t,s,e,o,i)}filter_clusters(e,t,n,r,s=null,o=!1,i=null,a=!1){const[c,l]=this._collectComponentStats(e,t,n),u=this._buildKeptMap(c,l,t,r,!1);return this.finalize_volume(n,s,u,t,o,e,i,a)}filter_clusters_by_ratio(e,t,n,r,s=null,o=!1,i=null){const a=e.length,c=new Uint32Array(t+1).fill(0),l=new Uint32Array(t+1).fill(0);for(let f=0;f<a;f++){const d=n[f];d>0&&(c[d]===0&&(c[d]=e[f]),l[d]++)}const u=new Map;for(let f=1;f<=t;f++){const d=c[f],v=l[f];(!u.has(d)||v>u.get(d))&&u.set(d,v)}const p=new Uint8Array(t+1).fill(0);for(let f=1;f<=t;f++){const d=c[f],v=l[f],$=u.get(d)||0;v>=$*r&&(p[f]=1)}const m=new Uint32Array(t+1).fill(0);for(let f=1;f<=t;f++)p[f]&&(m[f]=c[f]);return this.finalize_volume(n,s,m,t,o,e,i)}_binaryComponentsFromLabels(e,t,n,r,s=!1){const o=r[0]|0,i=r[1]|0,a=r[2]|0,c=o*i,l=hn.get(n),u=l&&l.cl===t&&n.length===c*a&&(!s||l.bw===e);if(u&&l.conn===6&&l.distinctFgClasses<=1){const b=new Uint32Array(t+1);let y=0,M=0;for(let _=1;_<=t;_++){b[_]=_;const w=l.sumls[_];w>0&&w>=M&&(M=w,y=_)}return{parent:b,compSize:l.sumls,compClass:s?l.ls2bw:null,bestRoot:y}}const p=u?l.sumls:new Uint32Array(t+1),m=u?s?l.ls2bw:null:s?new Uint32Array(t+1):null,f=new Uint32Array(t+1);for(let b=1;b<=t;b++)f[b]=b;if(u&&l.conn===6&&l.runs&&l.bw===e){const b=(_,w)=>{for(;f[_]!==_;)f[_]=f[f[_]],_=f[_];for(;f[w]!==w;)f[w]=f[f[w]],w=f[w];_!==w&&(_<w?f[w]=_:f[_]=w)},y=l.runs,M=l.runLen;for(let _=0;_<M;_+=2){const w=y[_],h=y[_+1],g=w/c|0,x=w-g*c,z=x/o|0;let S=x-z*o;for(let k=w;k<h;k++,S++){const B=e[k];let A=0;if(g>0){const W=e[k-c];W!==0&&W!==B&&(A=n[k],b(A,n[k-c]))}if(z>0){const W=e[k-o];W!==0&&W!==B&&(A||(A=n[k]),b(A,n[k-o]))}if(S>0){const W=e[k-1];W!==0&&W!==B&&(A||(A=n[k]),b(A,n[k-1]))}}}}else{const b=u?l.minSl:0,y=u?l.maxSl:a-1;let M=b*c;for(let _=b;_<=y;_++)for(let w=0;w<i;w++)for(let h=0;h<o;h++,M++){const g=n[M];if(g===0)continue;u||(p[g]++,m&&m[g]===0&&(m[g]=e[M]));let x=g;for(;f[x]!==x;)f[x]=f[f[x]],x=f[x];if(_>0){const z=n[M-c];if(z!==0&&z!==g){let S=z;for(;f[S]!==S;)f[S]=f[f[S]],S=f[S];x!==S&&(x<S?f[S]=x:(f[x]=S,x=S))}}if(w>0){const z=n[M-o];if(z!==0&&z!==g){let S=z;for(;f[S]!==S;)f[S]=f[f[S]],S=f[S];x!==S&&(x<S?f[S]=x:(f[x]=S,x=S))}}if(h>0){const z=n[M-1];if(z!==0&&z!==g){let S=z;for(;f[S]!==S;)f[S]=f[f[S]],S=f[S];x!==S&&(x<S?f[S]=x:f[x]=S)}}}}const d=new Uint32Array(t+1);for(let b=1;b<=t;b++){let y=b;for(;f[y]!==y;)y=f[y];f[b]=y,d[y]+=p[b]}let v=0,$=0;for(let b=1;b<=t;b++){const y=d[b];y>0&&y>=$&&($=y,v=b)}return{parent:f,compSize:p,compClass:m,bestRoot:v}}applyLargestBinaryMaskInPlace(e,t,n,r){const s=e.length;if(t===0)return e.fill(0),e;const o=hn.get(n),i=o&&o.cl===t&&n.length===s;if(i&&o.conn===6&&o.distinctFgClasses<=1){let l=0,u=0;for(let p=1;p<=t;p++){const m=o.sumls[p];m>0&&m>=u&&(u=m,l=p)}if(o.runs&&o.bw===e){if(t>1){const p=o.runs,m=o.runLen;for(let f=0;f<m;f+=2){const d=p[f],v=p[f+1];for(let $=d;$<v;$++)n[$]!==l&&(e[$]=0)}}return e}if(o.fgStart>0&&e.fill(0,0,o.fgStart),o.fgEnd>=o.fgStart){for(let p=o.fgStart;p<=o.fgEnd;p++)n[p]!==l&&(e[p]=0);o.fgEnd+1<s&&e.fill(0,o.fgEnd+1)}else e.fill(0);return e}const{parent:a,bestRoot:c}=this._binaryComponentsFromLabels(e,t,n,r,!1);if(i&&o.runs&&o.bw===e){const l=o.runs,u=o.runLen;for(let p=0;p<u;p+=2){const m=l[p],f=l[p+1];for(let d=m;d<f;d++)a[n[d]]!==c&&(e[d]=0)}return e}if(i&&o.fgEnd>=o.fgStart){o.fgStart>0&&e.fill(0,0,o.fgStart);for(let l=o.fgStart;l<=o.fgEnd;l++){const u=n[l];(u===0||a[u]!==c)&&(e[l]=0)}o.fgEnd+1<s&&e.fill(0,o.fgEnd+1)}else for(let l=0;l<s;l++){const u=n[l];(u===0||a[u]!==c)&&(e[l]=0)}return e}filterHierarchicalFromLabels(e,t,n,r,s="all",o=!0,i=!1,a=null,c=!1){if(t===0)return[0,e instanceof Uint8Array?c?e:new Uint8Array(e.length):new Uint32Array(e.length)];const{parent:l,compSize:u,compClass:p,bestRoot:m}=this._binaryComponentsFromLabels(e,t,n,r,!0),f=new Uint32Array(t+1);for(let v=1;v<=t;v++)l[v]===m&&(f[v]=p[v]);const d=this._buildKeptMap(f,u,t,s,o);return this.finalize_volume(n,r,d,t,i,e,a,c)}filter18ClassFromLabels(e,t,n,r,s,o=!1,i=null,a=!1){return this.filterHierarchicalFromLabels(e,t,n,r,s,!1,o,i,a)}bwlabel(e,t,n=26,r=!1,s=!1,o=null){const i=Date.now(),a=t[0]*t[1]*t[2];if(![6,18,26].includes(n))return console.log("bwlabel: conn must be 6, 18 or 26."),[0,new Uint32Array(a)];if(t[0]<2||t[1]<2||t[2]<1)return console.log("bwlabel: img must be 2 or 3-dimensional"),[0,new Uint32Array(a)];let c;if(r){c=new Uint8Array(a);for(let d=0;d<a;d++)e[d]!==0&&(c[d]=1)}else e instanceof Uint8Array||e instanceof Uint8ClampedArray||e instanceof Uint16Array||e instanceof Uint32Array||e instanceof Int8Array||e instanceof Int16Array||e instanceof Int32Array?e.length===a?c=e:(c=new Uint32Array(a),c.set(e.subarray(0,a))):(c=new Uint32Array(a),c.set(e));this._lastInitialRange=null,this._lastMeta=null;let[l,u,p]=this.do_initial_labelling(c,t,n,o);u===void 0&&(u=new Uint32Array(0));const[m,f]=this.translate_labels(p,t,u,l,c,this._lastInitialRange);if(this._lastMeta&&hn.set(f,this._lastMeta),console.log(n+" neighbor clustering into "+m+" regions in "+(Date.now()-i)+"ms"),s){const[d,v]=this.largest_original_cluster_labels(c,m,f);return[d,v]}return[m,f]}filter_clusters_by_rank(e,t,n,r,s=0,o=null,i=!1,a=null,c=!1,l=null){const u=e.length,p=new Uint32Array(t+1).fill(0),m=new Uint32Array(t+1).fill(0),f=a!=null&&Array.isArray(o)&&o.length===3,d=f?o[0]:0,v=f?o[1]:0,$=f?new Int32Array(t+1).fill(2147483647):null,b=f?new Int32Array(t+1).fill(-1):null,y=f?new Int32Array(t+1).fill(2147483647):null,M=f?new Int32Array(t+1).fill(-1):null,_=f?new Int32Array(t+1).fill(2147483647):null,w=f?new Int32Array(t+1).fill(-1):null;for(let k=0;k<u;k++){const B=n[k];if(B>0&&(p[B]===0&&(p[B]=e[k]),m[B]++,f)){const A=k%d,W=k/d|0,K=W%v,G=W/v|0;A<$[B]&&($[B]=A),A>b[B]&&(b[B]=A),K<y[B]&&(y[B]=K),K>M[B]&&(M[B]=K),G<_[B]&&(_[B]=G),G>w[B]&&(w[B]=G)}}let h=null,g=0;if(f){let k=-1;for(let P=1;P<=t;P++)m[P]>k&&(k=m[P],g=P);const B=Math.max(2,Math.ceil(a)+4),A=d*v,W=new Int16Array(u).fill(-1);let K=[];for(let P=0;P<u;P++)n[P]===g&&(W[P]=0,K.push(P));for(let P=1;P<=B&&K.length;P++){const O=[];for(let F=0;F<K.length;F++){const U=K[F],E=U%d,C=(U/d|0)%v;E>0&&W[U-1]===-1&&(W[U-1]=P,O.push(U-1)),E<d-1&&W[U+1]===-1&&(W[U+1]=P,O.push(U+1)),C>0&&W[U-d]===-1&&(W[U-d]=P,O.push(U-d)),C<v-1&&W[U+d]===-1&&(W[U+d]=P,O.push(U+d)),U-A>=0&&W[U-A]===-1&&(W[U-A]=P,O.push(U-A)),U+A<u&&W[U+A]===-1&&(W[U+A]=P,O.push(U+A))}K=O}const G=B+1;h=new Float64Array(t+1).fill(G);for(let P=0;P<u;P++){const O=n[P];if(O>0&&O!==g){const F=W[P]>=0?W[P]:G;F<h[O]&&(h[O]=F)}}c&&console.log(`[rank-filter] brain comp=${g} size=${k} bbox A[${$[g]},${b[g]}] B[${y[g]},${M[g]}] C[${_[g]},${w[g]}] | maxGap=${a} scan=${B}`)}const x=new Map;for(let k=1;k<=t;k++){const B=p[k],A=m[k];x.has(B)||x.set(B,[]),x.get(B).push({i:k,size:A})}const z=new Uint8Array(t+1).fill(0);for(const[k,B]of x.entries()){B.sort((G,P)=>P.size-G.size);const A=B.length?B[0].size:0,W=s>0?A*s:0,K=Math.min(B.length,r);for(let G=0;G<K;G++){const P=B[G];if(P.size<W){c&&G>0&&console.log(`[rank-filter] class ${k} #${G}: size=${P.size} DROP (below ${(s*100).toFixed(0)}% floor)`);break}if(G>0&&f){const O=h[P.i],F=O<=a;if(c&&console.log(`[rank-filter] class ${k} #${G}: size=${P.size} surfDist=${O} -> ${F?"KEEP":"DROP (too far)"}`),!F)continue}z[P.i]=1}}const S=new Uint32Array(t+1).fill(0);for(let k=1;k<=t;k++)z[k]&&(S[k]=p[k]);return this.finalize_volume(n,o,S,t,i,e,l)}},Cn={visited:null,queue:null};function Sa(){Cn.visited=null,Cn.queue=null}function Ws(e,t,n=!1){const r=t[0]|0,s=t[1]|0,o=t[2]|0,i=r*s,a=i*o;if(a<1||e.length<a)return e;let c=0;for(let $=0;$<a;$++)e[$]>0&&c++;if(c===0)return e;let l=Cn.visited;(!l||l.length!==a)&&(l=new Uint8Array(a),Cn.visited=l);let u=Cn.queue;(!u||u.length<c)&&(u=new Uint32Array(Math.max(c,1<<20)),Cn.queue=u);const p=r===256&&s===256;let m=0,f=0,d=0,v=0;for(let $=0;$<a;$++){if(e[$]<=0||l[$]!==0)continue;const b=m;let y=b;for(u[m++]=$,l[$]=1;y<m;){const _=u[y++];let w,h,g;if(p)g=_>>>16,h=_>>>8&255,w=_&255;else{g=_/i|0;const W=_-g*i;h=W/r|0,w=W-h*r}const x=g>0?-1:0,z=g+1<o?1:0,S=h>0?-1:0,k=h+1<s?1:0,B=w>0?-1:0,A=w+1<r?1:0;for(let W=x;W<=z;W++){const K=(g+W)*i;for(let G=S;G<=k;G++){const P=K+(h+G)*r;for(let O=B;O<=A;O++){if(O===0&&G===0&&W===0)continue;const F=P+(w+O);e[F]>0&&l[F]===0&&(l[F]=1,u[m++]=F)}}}}const M=m-b;M>v&&(v=M,f=b,d=m)}for(let $=0;$<f;$++){const b=u[$];l[b]=0,e[b]=0}if(n)for(let $=f;$<d;$++){const b=u[$];l[b]=0,e[b]=1}else for(let $=f;$<d;$++)l[u[$]]=0;for(let $=d;$<m;$++){const b=u[$];l[b]=0,e[b]=0}return e}function Ts(e,t,n){if(t===n)return 1/0;const r=(e[n]+n*n-(e[t]+t*t))/(2*n-2*t);return Number.isNaN(r)?1/0:r}function $r(e,t,n,r,s,o){const i=n>0?n:1;if(i!==1){const l=1/(i*i);for(let u=0;u<t;u++)e[u]*=l}let a=0;o[0]=0,s[0]=-1/0,s[1]=1/0;for(let l=1;l<t;l++){let u=Ts(e,o[a],l);for(;a>0&&u<=s[a];)a--,u=Ts(e,o[a],l);a++,o[a]=l,s[a]=u,s[a+1]=1/0}a=0;for(let l=0;l<t;l++){for(;s[a+1]<l;)a++;const u=l-o[a];r[l]=u*u+e[o[a]]}const c=i*i;for(let l=0;l<t;l++)e[l]=r[l]*c}function Pa(e,t,n,r,s,o){const i=t[0]|0,a=t[1]|0,c=t[2]|0;if(!(o>0)||i<2||a<2||c<1)return e;const l=i*a,u=l*c,p=new Float32Array(u),m=Math.max(i,a,c),f=new Float32Array(m),d=new Float32Array(m+2),v=new Float32Array(m+2),$=new Int32Array(m+2);for(let _=0;_<u;_++)p[_]=e[_]>0?0:1/0;const b=Math.abs(n)||1,y=Math.abs(r)||1,M=Math.abs(s)||1;for(let _=0;_<c;_++)for(let w=0;w<a;w++){const h=_*l+w*i;for(let g=0;g<i;g++)f[g]=p[h+g];$r(f,i,b,d,v,$);for(let g=0;g<i;g++)p[h+g]=f[g]}for(let _=0;_<c;_++){const w=_*l;for(let h=0;h<i;h++){for(let g=0;g<a;g++)f[g]=p[w+g*i+h];$r(f,a,y,d,v,$);for(let g=0;g<a;g++)p[w+g*i+h]=f[g]}}for(let _=0;_<a;_++){const w=_*i;for(let h=0;h<i;h++){const g=w+h;for(let x=0;x<c;x++)f[x]=p[x*l+g];$r(f,c,M,d,v,$);for(let x=0;x<c;x++)p[x*l+g]=f[x]}}for(let _=0;_<u;_++)e[_]=e[_]>0||Math.sqrt(p[_])<o?1:0;return e}function Aa(e){if(!e?.length)throw new Error("Segmentation volume is empty.");let t=0;if((e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&(e.byteOffset&3)===0&&e.length>=4){const n=e.length>>2,r=new Uint32Array(e.buffer,e.byteOffset,n);for(let s=0;s<n;s++){const o=r[s];o!==0&&(o&255&&t++,o&65280&&t++,o&16711680&&t++,o&4278190080&&t++)}for(let s=n<<2;s<e.length;s++)e[s]!==0&&t++}else if(e instanceof Uint8Array||e instanceof Uint8ClampedArray||e instanceof Uint16Array||e instanceof Uint32Array)for(let n=0;n<e.length;n++)e[n]!==0&&t++;else for(let n=0;n<e.length;n++){const r=e[n];if(!Number.isFinite(r)||r<0)throw new Error(`Segmentation contains an invalid label at voxel ${n}: ${r}.`);r!==0&&t++}if(t===0)throw new Error("Segmentation volume contains no foreground labels.");if(t>e.length*.95)throw new Error(`Segmentation fills ${(100*t/e.length).toFixed(1)}% of the volume; GPU output is unusable.`)}function qs(e,t=.05,n=.95){const r=e.length;if(r===0)return{qmin:0,qmax:0};if(e instanceof Uint8Array||e instanceof Uint8ClampedArray){const c=new Uint32Array(256);for(let m=0;m<r;m++)c[e[m]]++;const l=(m,f)=>{const d=Math.max(0,Math.min(f-1,Math.floor(f*t))),v=Math.max(0,Math.min(f-1,Math.ceil(f*n)-1));let $=0,b=0,y=0,M=!1,_=!1;for(let w=m;w<256;w++){const h=c[w];if(h!==0&&($+=h,!M&&$>d&&(b=w,M=!0),!_&&$>v&&(y=w,_=!0),M&&_))break}return{qmin:b,qmax:y}};let{qmin:u,qmax:p}=l(0,r);return p<=u&&c[0]<r&&({qmin:u,qmax:p}=l(1,r-c[0]),p<=u&&p>0&&(u=0)),{qmin:u,qmax:p}}const s=Math.min(1e5,r),o=Math.max(0,Math.min(s-1,Math.floor(s*t))),i=Math.max(0,Math.min(s-1,Math.ceil(s*n)-1)),a=new Float64Array(s);if(s>=r)a.set(e);else{const c=.6180339887498949;let l=.5;for(let u=0;u<s;u++)l+=c,l>=1&&(l-=1),a[u]=e[Math.floor(l*r)]}return a.sort(),{qmin:a[o],qmax:a[i]}}function Ca(e,t=.02,n=.98){const r=e.length;if(r===0)return{qmin:0,qmax:0};const s=new Uint32Array(256);for(let u=0;u<r;u++)s[e[u]]++;const o=new Float64Array(256);let i=0;for(let u=0;u<256;u++)i+=s[u],o[u]=i;const a=(u,p,m)=>{const f=m*(p-1),d=Math.floor(f),v=f-d;let $=0;for(;$<255&&u[$]<=d;)$++;let b=$;for(;b<255&&u[b]<=d+1;)b++;return v<.5?$+(b-$)*v:b-(b-$)*(1-v)};let c=a(o,r,t),l=a(o,r,n);if(l<=c&&s[0]<r){const u=new Float64Array(256),p=s[0];for(let f=1;f<256;f++)u[f]=o[f]-p;const m=r-p;c=a(u,m,t),l=a(u,m,n),l<=c&&l>0&&(c=0)}return{qmin:c,qmax:l}}function Fa(e,t,n){const r=e.length,s=new Float32Array(r);if(e instanceof Uint8Array||e instanceof Uint8ClampedArray){const o=new Float32Array(256);for(let i=0;i<256;i++)o[i]=(i-t)/n;for(let i=0;i<r;i++)s[i]=o[e[i]];return s}for(let o=0;o<r;o++)s[o]=(e[o]-t)/n;return s}function Ba(e,t,n,r){const s=t[0]|0,o=t[1]|0,i=t[2]|0,a=s*o*i,c=new r(a);if(n[0]===2&&n[1]===1&&n[2]===0&&a===e.length){const $=o*i,b=o*s,y=16;for(let M=0;M<o;M++){const _=M*i,w=M*s;for(let h=0;h<s;h+=y){const g=Math.min(h+y,s);for(let x=0;x<i;x+=y){const z=Math.min(x+y,i);for(let S=h;S<g;S++){let k=S*$+_+x,B=x*b+w+S;for(let A=x;A<z;A++,k++,B+=b)c[B]=e[k]}}}}return c}const l=[s,o,i],u=[l[n[0]],l[n[1]],l[n[2]]],p=[o*i,i,1],m=p[n[0]],f=p[n[1]],d=p[n[2]];let v=0;for(let $=0;$<u[0];$++){const b=$*m;for(let y=0;y<u[1];y++){const M=b+y*f;for(let _=0;_<u[2];_++,v++)c[v]=e[M+_*d]}}return c}function Es(e,t=[256,256,256],n=[2,1,0]){return Ba(e,t,n,Float32Array)}var Rt=1e-8,Fn=.55;function nn(e,t,n){return Math.max(t,Math.min(n,e))}function Ua(e,t,n){const[r,s,o]=e,i=r.length,a=new Uint8Array(i);let c=0;for(let _=0;_<i;_++)Math.max(0,r[_])+Math.max(0,s[_])+Math.max(0,o[_])>=n&&(a[_]=1,c++);const[l,u,p]=t;if(l<2||u<2||p<1)return{componentCount:0,removedVoxels:0,supportMask:a};const m=l===256&&u===256,f=new Uint32Array(c),d=l*u;let v=0,$=0,b=0,y=0;for(let _=0;_<i;_++){if(a[_]!==1)continue;y++;const w=v;f[v++]=_,a[_]=2;for(let h=w;h<v;h++){const g=f[h],x=m?g&255:g%l,z=m?g>>>8&255:Math.floor(g/l)%u;x>0&&a[g-1]===1&&(a[g-1]=2,f[v++]=g-1),x+1<l&&a[g+1]===1&&(a[g+1]=2,f[v++]=g+1),z>0&&a[g-l]===1&&(a[g-l]=2,f[v++]=g-l),z+1<u&&a[g+l]===1&&(a[g+l]=2,f[v++]=g+l),g>=d&&a[g-d]===1&&(a[g-d]=2,f[v++]=g-d),g+d<i&&a[g+d]===1&&(a[g+d]=2,f[v++]=g+d)}v-w>=b-$&&($=w,b=v)}let M=0;if(y>1)for(let _=0;_<v;_++){if(_>=$&&_<b)continue;const w=f[_];r[w]=0,s[w]=0,o[w]=0,a[w]=0,M++}return{componentCount:y,removedVoxels:M,supportMask:a}}function La([e,t,n],r,{minSupport:s,priorPower:o},i=null){const a=!!(i&&s>0&&s<=1);let c=0;for(let v=0;v<r.length;v++){if(a&&i[v]!==2)continue;const $=Math.max(0,e[v])+Math.max(0,t[v])+Math.max(0,n[v]);Math.min($,1)>=s&&Number.isFinite(r[v])&&c++}const l=new Uint32Array(c),u=new Float64Array(c),p=c*36<=192*2**20?c:0,m=new Float64Array(p),f=new Float64Array(p),d=new Float64Array(p);for(let v=0,$=0;v<r.length;v++){if(a&&i[v]!==2)continue;const b=Math.max(0,e[v]),y=Math.max(0,t[v]),M=Math.max(0,n[v]),_=b+y+M,w=Math.min(_,1);if(!(!(w>=s)||!Number.isFinite(r[v]))){if(l[$]=v,u[$]=r[v]-0,p){const h=M/_,g=b/_,x=y/_;m[$]=h>Fn?w*Math.pow(h,o):0,f[$]=g>Fn?w*Math.pow(g,o):0,d[$]=x>Fn?w*Math.pow(x,o):0}$++}}return{indices:l,values:u,weightCsf:m,weightGm:f,weightWm:d,volumes:[e,t,n]}}function Os([e,t,n],r,s,o){const i=Math.max(0,e[r]),a=Math.max(0,t[r]),c=Math.max(0,n[r]),l=i+a+c,u=Math.min(l,1),p=c/l,m=i/l,f=a/l;o[0]=p>Fn?u*Math.pow(p,s):0,o[1]=m>Fn?u*Math.pow(m,s):0,o[2]=f>Fn?u*Math.pow(f,s):0}function Rs({indices:e,values:t,weightCsf:n,weightGm:r,weightWm:s,volumes:o},{minSeparation:i,sigmaFloor:a,priorPower:c},l=!1){const u=n.length===0?new Float64Array(3):null,p=new Float64Array(3),m=new Float64Array(3);for(let $=0;$<t.length;$++){const b=t[$];u&&Os(o,e[$],c,u);const y=u?u[0]:n[$],M=u?u[1]:r[$],_=u?u[2]:s[$];p[0]+=y*b,m[0]+=y,p[1]+=M*b,m[1]+=M,p[2]+=_*b,m[2]+=_}if(m.some($=>$<100))return{applied:!1,reason:"too few high-confidence tissue voxels"};const f=Array.from(p,($,b)=>$/m[b]);if(!(f[0]+i<f[1]&&f[1]+i<f[2]))return{applied:!1,reason:`implausible T1 tissue ordering (${f.map($=>$.toFixed(3)).join(", ")})`};if(l)return{applied:!0,means:f};const d=new Float64Array(3);for(let $=0;$<t.length;$++){const b=t[$];u&&Os(o,e[$],c,u);const y=u?u[0]:n[$],M=u?u[1]:r[$],_=u?u[2]:s[$],w=b-f[0],h=b-f[1],g=b-f[2];d[0]+=y*w*w,d[1]+=M*h*h,d[2]+=_*g*g}const v=Array.from(d,($,b)=>Math.sqrt(Math.max(a*a,$/m[b])));return{applied:!0,means:f,sigmas:v}}function Ia(e,t,n,r,{minSupport:s,block:o,smoothingPasses:i},a=null){const[c,l,u]=e,[p,m,f]=n,d=!!(a&&s>0&&s<=1),v=Math.ceil(p/o),$=Math.ceil(m/o),b=Math.ceil(f/o),y=v*$*b,M=new Float64Array(y),_=new Float64Array(y),[w,h,g]=r,x=p*m;for(let G=0;G<f;G++){const P=Math.floor(G/o);for(let O=0;O<m;O++){const F=Math.floor(O/o);let U=G*x+O*p;const E=(P*$+F)*v;for(let L=0;L<p;L++,U++){if(d&&a[U]!==2)continue;const C=Math.max(0,c[U]),I=Math.max(0,l[U]),j=Math.max(0,u[U]),Y=C+I+j,R=Math.min(Y,1);if(!(R>=s)||!Number.isFinite(t[U]))continue;const oe=C/Y,H=I/Y,ce=j/Y,D=ce*w+oe*h+H*g,te=R*(ce*ce+oe*oe+H*H),V=E+Math.floor(L/o);M[V]+=te*(t[U]-D),_[V]+=te}}}let z=new Float32Array(y),S=new Uint8Array(y);for(let G=0;G<y;G++)_[G]>1&&(z[G]=M[G]/_[G],S[G]=1);for(let G=0;G<i;G++){const P=new Float32Array(y),O=new Uint8Array(y);for(let F=0;F<b;F++)for(let U=0;U<$;U++)for(let E=0;E<v;E++){let L=0,C=0;for(let j=-1;j<=1;j++){const Y=F+j;if(!(Y<0||Y>=b))for(let R=-1;R<=1;R++){const oe=U+R;if(!(oe<0||oe>=$))for(let H=-1;H<=1;H++){const ce=E+H;if(ce<0||ce>=v)continue;const D=(Y*$+oe)*v+ce;S[D]&&(L+=z[D],C++)}}}const I=(F*$+U)*v+E;C>0&&(P[I]=L/C,O[I]=1)}z=P,S=O}const k=(G,P)=>{const O=new Int32Array(G),F=new Int32Array(G),U=new Float32Array(G);for(let E=0;E<G;E++){const L=nn((E+.5)/o-.5,0,P-1);O[E]=Math.floor(L),F[E]=Math.min(O[E]+1,P-1),U[E]=L-O[E]}return{low:O,high:F,t:U}},B=k(p,v),A=k(m,$),W=k(f,b),K=p===256&&m===256;return G=>{let P,O,F;if(K)F=G>>>16,O=G>>>8&255,P=G&255;else{F=Math.floor(G/x);const ie=G-F*x;O=Math.floor(ie/p),P=ie-O*p}const U=B.low[P],E=B.high[P],L=B.t[P],C=(W.low[F]*$+A.low[O])*v,I=(W.low[F]*$+A.high[O])*v,j=(W.high[F]*$+A.low[O])*v,Y=(W.high[F]*$+A.high[O])*v,R=z[C+U]+(z[C+E]-z[C+U])*L,oe=z[I+U]+(z[I+E]-z[I+U])*L,H=z[j+U]+(z[j+E]-z[j+U])*L,ce=z[Y+U]+(z[Y+E]-z[Y+U])*L,D=A.t[O],te=R+(oe-R)*D,V=H+(ce-H)*D;return te+(V-te)*W.t[F]}}function Bn(e,t,n,r){const s=(e-t)/n;return-.5*s*s-r}function Wa(e,t,n,r={}){const{catLiteMinSupport:s=.03,catLitePurePriorPower:o=3,catLiteMinMeanSeparation:i=.035,catLiteSigmaFloor:a=.025,catLiteBiasBlockSize:c=16,catLiteBiasSmoothPasses:l=3,catLitePriorStrength:u=.8,catLiteIntensityStrength:p=.75,catLiteMixelPrior:m=.35,catLiteCsfWmMixelPrior:f=6,catLiteSpatialWeight:d=.25}=r,v={priorPower:o,minSupport:s,minSeparation:i,sigmaFloor:a},[$,b,y]=n,M=s>0&&s<=1,{componentCount:_,removedVoxels:w,supportMask:h}=Ua(e,n,s),g={componentCount:_,removedVoxels:w},x=La(e,t,v,h),z=Rs(x,v,!0);if(!z.applied)return{tissues:e,stats:z};const S=Ia(e,t,n,z.means,{minSupport:s,block:c,smoothingPasses:l},h);for(let ee=0;ee<x.indices.length;ee++){const X=x.indices[ee];x.values[ee]=t[X]-S(X)}const k=Rs(x,v);if(!k.applied)return{tissues:e,stats:k};x.indices=x.weightCsf=x.weightGm=x.weightWm=null;const[B,A,W]=k.means,[K,G,P]=k.sigmas,[O,F,U]=e,E=$*b,L=[[new Float32Array(E),new Float32Array(E),new Float32Array(E)],[new Float32Array(E),new Float32Array(E),new Float32Array(E)]],C=.5*(B+A),I=.5*(A+W),j=.5*(B+W),Y=Math.sqrt((A-B)**2/12+.5*(K**2+G**2)),R=Math.sqrt((W-A)**2/12+.5*(G**2+P**2)),oe=Math.sqrt((W-B)**2/12+.5*(K**2+P**2)),H=Math.log(K),ce=Math.log(G),D=Math.log(P),te=Math.log(Y),V=Math.log(R),ie=Math.log(oe);let le=0;for(let ee=0;ee<y;ee++){const X=L[ee&1],se=X[0],T=X[1],q=X[2];se.fill(0),T.fill(0),q.fill(0);for(let J=0;J<b;J++){let Z=J*$,Q=ee*E+Z;for(let ue=0;ue<$;ue++,Q++,Z++){if(M&&h[Q]!==2)continue;const ne=Math.max(0,O[Q]),ge=Math.max(0,F[Q]),_e=Math.max(0,U[Q]),xe=ne+ge+_e,fe=Math.min(xe,1);if(!(fe>=s)||!Number.isFinite(t[Q]))continue;let re=ne/xe,me=ge/xe,Ae=_e/xe;if(d>0){let De=0,qe=0,$e=0,Ee=0;if(ue>0){const we=Q-1,it=Math.max(0,O[we]),be=Math.max(0,F[we]),ut=Math.max(0,U[we]),Be=it+be+ut;Be>Rt&&(De+=it/Be,qe+=be/Be,$e+=ut/Be,Ee++)}if(ue+1<$){const we=Q+1,it=Math.max(0,O[we]),be=Math.max(0,F[we]),ut=Math.max(0,U[we]),Be=it+be+ut;Be>Rt&&(De+=it/Be,qe+=be/Be,$e+=ut/Be,Ee++)}if(J>0){const we=Q-$,it=Math.max(0,O[we]),be=Math.max(0,F[we]),ut=Math.max(0,U[we]),Be=it+be+ut;Be>Rt&&(De+=it/Be,qe+=be/Be,$e+=ut/Be,Ee++)}if(J+1<b){const we=Q+$,it=Math.max(0,O[we]),be=Math.max(0,F[we]),ut=Math.max(0,U[we]),Be=it+be+ut;Be>Rt&&(De+=it/Be,qe+=be/Be,$e+=ut/Be,Ee++)}if(ee>0){const we=Q-E,it=Math.max(0,O[we]),be=Math.max(0,F[we]),ut=Math.max(0,U[we]),Be=it+be+ut;Be>Rt&&(De+=it/Be,qe+=be/Be,$e+=ut/Be,Ee++)}if(ee+1<y){const we=Q+E,it=Math.max(0,O[we]),be=Math.max(0,F[we]),ut=Math.max(0,U[we]),Be=it+be+ut;Be>Rt&&(De+=it/Be,qe+=be/Be,$e+=ut/Be,Ee++)}if(Ee){const we=1-d;re=we*re+d*De/Ee,me=we*me+d*qe/Ee,Ae=we*Ae+d*$e/Ee}}const pe=x.values[le++],Se=u*Math.log(Ae+Rt)+p*Bn(pe,B,K,H),Qe=u*Math.log(re+Rt)+p*Bn(pe,A,G,ce),st=u*Math.log(me+Rt)+p*Bn(pe,W,P,D),ct=u*Math.log(m*2*Math.sqrt(Ae*re)+Rt)+p*Bn(pe,C,Y,te),pt=u*Math.log(m*2*Math.sqrt(re*me)+Rt)+p*Bn(pe,I,R,V),je=u*Math.log(f*2*Math.sqrt(Ae*me)*(1-re)**2+Rt)+p*Bn(pe,j,oe,ie),Ye=Math.max(Se,Qe,st,ct,pt,je),Je=Math.exp(Se-Ye),vt=Math.exp(Qe-Ye),Ze=Math.exp(st-Ye),Ct=Math.exp(ct-Ye),qt=Math.exp(pt-Ye),dt=Math.exp(je-Ye),Et=Je+vt+Ze+Ct+qt+dt,xt=nn((pe-B)/(A-B),0,1),gt=nn((W-pe)/(W-A),0,1),Ut=nn((pe-B)/(W-B),0,1),Ft=(vt+Ct*xt+qt*gt)/Et,et=(Ze+qt*(1-gt)+dt*Ut)/Et,yt=(Je+Ct*(1-xt)+dt*(1-Ut))/Et,tt=Math.min(Ae,me),ht=nn((tt-re)/(tt+Rt),0,1),$t=(1-nn(4*Ae*me,0,1)*ht)**2;se[Z]=nn(Ft*fe*$t,0,1);const zt=(1-Ft*$t)/Math.max(et+yt,Rt);T[Z]=nn(et*zt*fe,0,1),q[Z]=nn(yt*zt*fe,0,1)}}if(ee>0){const J=L[ee-1&1],Z=(ee-1)*E;O.set(J[0],Z),F.set(J[1],Z),U.set(J[2],Z)}}if(y>0){const ee=L[y-1&1],X=(y-1)*E;O.set(ee[0],X),F.set(ee[1],X),U.set(ee[2],X)}return{tissues:e,stats:{applied:!0,tissueMeans:{csf:B,gray:A,white:W},tissueSigmas:{csf:K,gray:G,white:P},supportCleanup:g}}}var Mr="v1",er="brainchop:webgpu-v4-profile:",Ta=720*60*60*1e3,wn=256*64,Qt=4,Ns=2,Gs=Qt*64*Ns,Ds=16,qa=120,Ea=140,kr=220,zr=550,Oa=450,Un=64,Sr=8,tr=Un+2*Sr,Pr=24,Vt=12,Ln=6,Ar=9*Pr*3*Ln,Cr=Ar/2,yn=new Map,Vs=new WeakMap,Fr=new WeakMap,on=null,Dn=null,Ra=1e4,Na=1e4,Hs=2e3,Ga=/\b(?:nvidia|geforce|rtx|gtx|quadro|tesla|amd|radeon|ryzen|intel|arc|uhd|iris|apple|qualcomm|adreno|arm|mali|immortalis|powervr|microsoft|swiftshader|llvmpipe|mesa)\b/i;function Da(e=null){on=e&&typeof e=="object"?{...e}:null}function Va(e=null){Dn=typeof e=="function"?e:null}function Xs(e){return e?.navigator??globalThis.navigator}function Ys(e){return!!(e&&("userAgent"in e||"platform"in e||"navigator"in e))}function Ha(e,t){return e&&"maxTouchPoints"in e?Number(e.maxTouchPoints)||0:e?.navigator&&"maxTouchPoints"in e.navigator?Number(e.navigator.maxTouchPoints)||0:Ys(e)?0:typeof t?.maxTouchPoints=="number"?t.maxTouchPoints:typeof on?.maxTouchPoints=="number"?on.maxTouchPoints:0}function Xa(e){return e&&"isIOS"in e?!!e.isIOS:Ys(e)?!1:on&&"isIOS"in on?!!on.isIOS:!1}function Vn(e){if(e&&"storage"in e)return e.storage;try{if(typeof window>"u"&&typeof process<"u"&&process?.versions?.node){const t=Object.getOwnPropertyDescriptor(globalThis,"localStorage");if(!t||typeof t.get=="function")return null}return globalThis.localStorage??null}catch{return null}}function Zs(e){if(e&&typeof e.search=="string")return e.search;try{const t=globalThis.location?.search||"";if(t)return t}catch{}return typeof on?.search=="string"?on.search:""}function nr(e,t,n,r=null){if(!(t>0)||!Number.isFinite(t))return e;let s,o=!1;const i=Promise.resolve(e).then(c=>{if(o&&typeof r=="function")try{r(c)}catch{}return c});i.catch(()=>{});const a=new Promise((c,l)=>{s=setTimeout(()=>{o=!0,l(n())},t)});return Promise.race([i,a]).finally(()=>{clearTimeout(s)})}function rr(e){return typeof e?.now=="function"?e.now():typeof globalThis.performance?.now=="function"?globalThis.performance.now():Date.now()}function sr(e){return typeof e?.wallNow=="function"?e.wallNow():Date.now()}function Ks(e,t=void 0){const n=String(t??globalThis.navigator?.userAgentData?.platform??globalThis.navigator?.platform??""),r=String(e||"");return/Linux/i.test(n)&&!/Android/i.test(n)&&/\bMesa\b/i.test(r)&&/\bIntel\b/i.test(r)&&/\b(?:WHL|KBL|CFL|SKL|CML)\b/i.test(r)}function Br(e){const t=String(e||"").trim().toLowerCase();return t==="single"||t==="pipelined"||t==="paced"||t==="calibrate"?t:t==="chunked"?"paced":""}function js(e=void 0){let t=e;if(t===void 0)try{t=globalThis.location?.search||""}catch{t=""}const n={mode:"",exec:"",disableSubgroups:!1};if(!t)return n;try{const r=new URLSearchParams(t),s=(r.get("webgpuMode")||"").trim().toLowerCase();s==="low-memory"||s==="lowmem"||s==="low_memory"||s==="128m"?n.mode="low-memory":s==="standard"||s==="std"?n.mode="standard":s==="recalibrate"||s==="reset"?n.mode="recalibrate":s==="probe"&&(n.mode="probe"),n.exec=Br(r.get("webgpuExec"));const o=(r.get("disableSubgroups")||"").trim().toLowerCase();n.disableSubgroups=o==="1"||o==="true"||o==="yes"}catch{}return n}function Ya(e,t=null){if(!e)return"";if(typeof e.__glRenderer=="string")return e.__glRenderer;let n="";try{const r=Xs(t),s=!!(r&&/Firefox/i.test(r.userAgent||"")),i=(typeof globalThis.OffscreenCanvas<"u"?new globalThis.OffscreenCanvas(1,1):typeof globalThis.document<"u"?globalThis.document.createElement("canvas"):null)?.getContext?.("webgl2",{powerPreference:"high-performance"});if(i){if(s)n=String(i.getParameter(i.RENDERER)||"");else{const a=i.getExtension("WEBGL_debug_renderer_info");n=String((a?i.getParameter(a.UNMASKED_RENDERER_WEBGL):i.getParameter(i.RENDERER))||"")}i.getExtension("WEBGL_lose_context")?.loseContext()}}catch{}return e.__glRenderer=n,n}function Hn(e,t=null){const n=e?.__adapterInfo||e?.adapterInfo||{},r=String(n.vendor||"").trim().toLowerCase(),s=String(n.architecture||"").trim().toLowerCase(),o=Xs(t),i=String(t?.userAgent??o?.userAgent??""),a=String(t?.platform??o?.userAgentData?.platform??o?.platform??""),c=Ha(t,o),l=/Android/i.test(i)||/Android/i.test(a),u=!l&&(Xa(t)||/^iOS$/i.test(a.trim())||/iPhone|iPad|iPod|\b(?:CriOS|FxiOS|EdgiOS|OPiOS)\b/i.test(`${a} ${i}`)||/Macintosh|MacIntel/i.test(`${a} ${i}`)&&c>1),p=!l&&!u&&(r==="apple"||/Mac/i.test(`${a} ${i}`)&&!["intel","amd","nvidia","microsoft"].includes(r)),m=!p&&!u&&!l&&(/Win/i.test(a)||/Windows/i.test(i)),f=!p&&!u&&!m&&!l&&(/Linux/i.test(a)||/Linux/i.test(i)),d=typeof e?.__glRenderer=="string"?e.__glRenderer:!p&&!u&&!r&&!t?.skipGlProbe?Ya(e,t):"",v=`${n.device||""} ${n.description||""} ${d}`.trim(),$=r||(/\bintel\b/i.test(d)?"intel":/\bmicrosoft\b|\bbasic render\b/i.test(d)?"microsoft":/\bnvidia\b/i.test(d)?"nvidia":/\bamd\b|\bradeon\b/i.test(d)?"amd":""),b=m&&($==="microsoft"||$==="intel"&&!/\bArc\b/i.test(v)&&(/^gen-(9|11|12lp)/i.test(s)||/(?:UHD|HD)\s+Graphics|Iris(?:\(R\))?\s*(?:Plus|Xe)|Pentium|Celeron/i.test(v))),y=f&&(r==="intel"&&/^gen-9/i.test(s)||Ks(d,a||"Linux")||Ks(n.description||"",a||"Linux")||$==="intel"&&/\b(?:WHL|KBL|CFL|SKL|CML|UHD\s+Graphics\s+6[0-3]0|HD\s+Graphics\s+(?:5[0-3]0|6[0-3]0))\b/i.test(v)),M=`${r} ${s} ${n.device||""} ${n.description||""} ${d}`.trim(),_=!p&&!u&&(M===""||/^(?:brave|unknown|generic|webgl|webgpu|default|\s)+$/i.test(M)||/,\s*or similar\b/i.test(M)||!Ga.test(M)&&!/^gen-\d/i.test(s));return{os:u?"ios":p?"apple":m?"windows":l?"android":f?"linux":"other",vendor:$,arch:s,desc:v,glRenderer:d,isIOS:u,isApple:p,isWindows:m,isLinux:f,isAndroid:l,isWindowsSharedIgpu:b,isLinuxIntelGen9:y,isMaskedGpu:_}}function Ur(e,t=null,n=null){const r=t||Hn(e,n),s=e?.limits||{},o=e?.__adapterInfo||e?.adapterInfo||{},i=Number(s.maxStorageBufferBindingSize||0),a=Number(s.maxBufferSize||0),c=e?.features?.has?.("shader-f16")?1:0,u=!!e?.features?.has?.("subgroups")?`${o.subgroupMinSize|0}-${o.subgroupMaxSize|0}`:"none",m=([o.vendor||"",o.architecture||"",o.device||"",o.description||"",r.glRenderer||""].map(f=>String(f).trim().toLowerCase().replace(/\s+/g," ")).filter(Boolean).join("/")||"masked").slice(0,96);return[Mr,r.os,`sb=${i}`,`mb=${a}`,`f16=${c}`,`sg=${u}`,m].join("|")}function Lr(e){return`${er}${e}`}function Qs(e){return e?(e.__v4Calib instanceof Map||(e.__v4Calib=new Map),e.__v4Calib):null}function an(e,t){return!e||typeof e!="object"||e.version!==Mr||typeof e.ts!="number"||!Number.isFinite(e.ts)?!1:t-e.ts<=Ta}function Js(e,t,n=null){const r=sr(n),s=Qs(e),o=s?.get(t);if(an(o,r))return o;const i=Vn(n);let a=!1;if(i&&typeof i.getItem=="function")try{const c=i.getItem(t);if(a=!0,c){const l=JSON.parse(c);if(an(l,r))return s?.set(t,l),l}}catch{}if(!a){const c=yn.get(t);if(an(c,r))return s?.set(t,c),c}return null}function eo(e,t,n,r=null){const s={version:Mr,ts:sr(r),...n};Qs(e)?.set(t,s);const o=Vn(r);let i=!1;if(o&&typeof o.setItem=="function")try{o.setItem(t,JSON.stringify(s)),i=!0}catch{}if(i||yn.set(t,s),Dn&&!(r&&"storage"in r))try{Dn({action:"write",storageKey:t,payload:s})}catch{}return s}function to(e,t=null,n=null){const r=t||(e?Lr(Ur(e,null,n)):null);if(e&&(e.__v4Calib instanceof Map&&(r?e.__v4Calib.delete(r):e.__v4Calib.clear()),delete e.__v4WinCalibrated,delete e.__v4WinFast,delete e.__v4MsPerStrip,delete e.__v4Recalibrated,delete e.__v4ProbeDone),r){yn.delete(r);const s=Vn(n);if(s&&typeof s.removeItem=="function")try{s.removeItem(r)}catch{}}else yn.clear();if(Dn&&!(n&&"storage"in n))try{Dn({action:"clear",storageKey:r})}catch{}}function Za(e=null){const t=sr(e),n={},r=Vn(e);let s=!1;if(r&&typeof r.length=="number"&&typeof r.key=="function"&&typeof r.getItem=="function")try{const o=r.length;s=!0;for(let i=0;i<o;i++){const a=r.key(i);if(!(typeof a!="string"||!a.startsWith(er)))try{const c=r.getItem(a);if(!c)continue;const l=JSON.parse(c);an(l,t)&&(n[a]=l)}catch{}}}catch{}if(!s)for(const[o,i]of yn.entries())o.startsWith(er)&&an(i,t)&&(n[o]=i);return n}function no(e,t=null){if(!e||typeof e!="object")return 0;const n=sr(t),r=Vn(t);let s=0;for(const[o,i]of Object.entries(e)){if(typeof o!="string"||!o.startsWith(er)||!an(i,n))continue;let a=!1;if(r&&typeof r.getItem=="function"&&typeof r.setItem=="function")try{let c=null;const l=r.getItem(o);if(l)try{c=JSON.parse(l)}catch{c=null}(!an(c,n)||i.ts>=c.ts)&&r.setItem(o,JSON.stringify(i)),a=!0}catch{}if(!a){const c=yn.get(o);(!an(c,n)||i.ts>=c.ts)&&yn.set(o,i)}s++}return s}function Ka(e,t="device-lost",n=null){if(!e)return null;const r=Hn(e,n),s=Ur(e,r,n),o=Lr(s),i=Js(e,o,n)||{};return eo(e,o,{...i,safeMode:"low-memory-paced",safeModeReason:t},n)}function ro(e){return!Number.isFinite(e)||e>=zr?"very-slow":e>=kr?"moderate":"fast"}function ja(e){const t=Vt*tr,n=Vt*Un,r=(o,i)=>Array.from({length:o},(a,c)=>i(c)).join("");if(e){const o=()=>{let a="";for(let c=0;c<Ln;c+=2){const l=c*4,u=c/2;a+=`      {
        let wp0 = w_eff_u[wbu + ${u}u];
        let wp1 = w_eff_u[wbu + ${3+u}u];
        let wp2 = w_eff_u[wbu + ${6+u}u];
        let w0a = u4_lo(wp0);
        let w0b = u4_hi(wp0);
        let w1a = u4_lo(wp1);
        let w1b = u4_hi(wp1);
        let w2a = u4_lo(wp2);
        let w2b = u4_hi(wp2);
        a_${l}     = fma(vn, vec4<f16>(w0a.x), fma(vc, vec4<f16>(w1a.x), fma(vp, vec4<f16>(w2a.x), a_${l})));
        a_${l+1} = fma(vn, vec4<f16>(w0a.y), fma(vc, vec4<f16>(w1a.y), fma(vp, vec4<f16>(w2a.y), a_${l+1})));
        a_${l+2} = fma(vn, vec4<f16>(w0a.z), fma(vc, vec4<f16>(w1a.z), fma(vp, vec4<f16>(w2a.z), a_${l+2})));
        a_${l+3} = fma(vn, vec4<f16>(w0a.w), fma(vc, vec4<f16>(w1a.w), fma(vp, vec4<f16>(w2a.w), a_${l+3})));
        a_${l+4} = fma(vn, vec4<f16>(w0b.x), fma(vc, vec4<f16>(w1b.x), fma(vp, vec4<f16>(w2b.x), a_${l+4})));
        a_${l+5} = fma(vn, vec4<f16>(w0b.y), fma(vc, vec4<f16>(w1b.y), fma(vp, vec4<f16>(w2b.y), a_${l+5})));
        a_${l+6} = fma(vn, vec4<f16>(w0b.z), fma(vc, vec4<f16>(w1b.z), fma(vp, vec4<f16>(w2b.z), a_${l+6})));
        a_${l+7} = fma(vn, vec4<f16>(w0b.w), fma(vc, vec4<f16>(w1b.w), fma(vp, vec4<f16>(w2b.w), a_${l+7})));
      }
`}return a},i=(a,c)=>`    for (var ic : u32 = 0u; ic < ${Vt}u; ic = ic + 1u) {
      let base = row_off + ic * ${tr}u;
      let uL = ${a}[base - 2u];
      let uN = ${a}[base - 1u];
      let uC = ${a}[base];
      let uP = ${a}[base + 1u];
      let uR = ${a}[base + 2u];
      let u_neg = (uL >> 24u) | (uN << 8u);
      let u_pos = (uP >> 8u) | (uR << 24u);
      let vn = vec4<f16>(vec2<f16>(unpack2x16float(((u_neg & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((u_neg >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let vc = vec4<f16>(vec2<f16>(unpack2x16float(((uC & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((uC >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let vp = vec4<f16>(vec2<f16>(unpack2x16float(((u_pos & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((u_pos >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let wbu = wbu_tap + (${c}u + ic) * 9u;
${o()}    }
`;return`enable f16;
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(4) var<uniform> w_eff_u : array<vec4<u32>, ${Cr}>;

fn u4_lo(p : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(p.x)), vec2<f16>(unpack2x16float(p.y)));
}
fn u4_hi(p : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(p.z)), vec2<f16>(unpack2x16float(p.w)));
}

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let x_pad = x4 + ${Sr}u;
  let y = (wid.y * 4u + lid.y) & 255u;
  let z = wid.z & ${Qt-1}u;
${r(Pr,a=>`  var a_${a} = vec4<f16>(0.0h);
`)}
  for (var tap_yz : u32 = 0u; tap_yz < 9u; tap_yz = tap_yz + 1u) {
    let dz = tap_yz / 3u;
    let dy = tap_yz - dz * 3u;
    let z_src = (z + dz + ${Qt-1}u) & ${Qt-1}u;
    let y_src = (y + dy * 5u + 251u) & 255u;
    let row_off = (z_src * 256u + y_src) * ${t}u + x_pad;
    let wbu_tap = tap_yz * 216u;
${i("act8_0",0)}${i("act8_1",Vt)}  }

  let y_base = (z * 256u + y) * ${n}u + x4;
${r(Vt,a=>`  y8_0[y_base + ${a*Un}u] = pack4x8unorm(vec4<f32>(a_${a}) * 0.5 + vec4<f32>(0.5));
`)}${r(Vt,a=>`  y8_1[y_base + ${a*Un}u] = pack4x8unorm(vec4<f32>(a_${a+Vt}) * 0.5 + vec4<f32>(0.5));
`)}
}`}const s=(o,i,a)=>{const c=i*4,l=()=>r(3,p=>{const m=i+p,f=c+p*4;return`      {
        let w0 = w_eff[wb + ${m}u];
        let w1 = w_eff[wb + ${Ln+m}u];
        let w2 = w_eff[wb + ${2*Ln+m}u];
        a_${f}     = fma(vn, vec4<f32>(w0.x), fma(vc, vec4<f32>(w1.x), fma(vp, vec4<f32>(w2.x), a_${f})));
        a_${f+1} = fma(vn, vec4<f32>(w0.y), fma(vc, vec4<f32>(w1.y), fma(vp, vec4<f32>(w2.y), a_${f+1})));
        a_${f+2} = fma(vn, vec4<f32>(w0.z), fma(vc, vec4<f32>(w1.z), fma(vp, vec4<f32>(w2.z), a_${f+2})));
        a_${f+3} = fma(vn, vec4<f32>(w0.w), fma(vc, vec4<f32>(w1.w), fma(vp, vec4<f32>(w2.w), a_${f+3})));
      }
`}),u=(p,m)=>`    for (var ic : u32 = 0u; ic < ${Vt}u; ic = ic + 1u) {
      let base = row_off + ic * ${tr}u;
      let uL = ${p}[base - 2u];
      let uN = ${p}[base - 1u];
      let uC = ${p}[base];
      let uP = ${p}[base + 1u];
      let uR = ${p}[base + 2u];
      let u_neg = (uL >> 24u) | (uN << 8u);
      let u_pos = (uP >> 8u) | (uR << 24u);
      let vn = unpack4x8unorm(u_neg) - vec4<f32>(0.02745098);
      let vc = unpack4x8unorm(uC) - vec4<f32>(0.02745098);
      let vp = unpack4x8unorm(u_pos) - vec4<f32>(0.02745098);
      let wb = wb_tap + (${m}u + ic) * ${3*Ln}u;
${l()}    }
`;return`@compute @workgroup_size(64, 4, 1)
fn ${o}(@builtin(local_invocation_id) lid : vec3<u32>,
                @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let x_pad = x4 + ${Sr}u;
  let y = (wid.y * 4u + lid.y) & 255u;
  let z = wid.z & ${Qt-1}u;
${r(Vt,p=>`  var a_${c+p} = vec4<f32>(0.0);
`)}
  for (var tap_yz : u32 = 0u; tap_yz < 9u; tap_yz = tap_yz + 1u) {
    let dz = tap_yz / 3u;
    let dy = tap_yz - dz * 3u;
    let z_src = (z + dz + ${Qt-1}u) & ${Qt-1}u;
    let y_src = (y + dy * 5u + 251u) & 255u;
    let row_off = (z_src * 256u + y_src) * ${t}u + x_pad;
    let wb_tap = tap_yz * ${Pr*3*Ln}u;
${u("act8_0",0)}${u("act8_1",Vt)}  }

  let y_base = (z * 256u + y) * ${n}u + x4;
${r(Vt,p=>`  ${a}[y_base + ${p*Un}u] = pack4x8unorm(a_${c+p} * 0.5 + vec4<f32>(0.5));
`)}
}`};return`@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(4) var<storage, read> w_eff : array<vec4<f32>>;

${s("main_lo",0,"y8_0")}

${s("main_hi",3,"y8_1")}`}async function Qa(e,t){let n=Vs.get(e);n||(n=new Map,Vs.set(e,n));const r=t?"f16":"f32";let s=n.get(r);return s||(s=(async()=>{const o=ja(t),i=e.createShaderModule({code:o});if(t){const p=await e.createComputePipelineAsync({layout:"auto",compute:{module:i,entryPoint:"main"}});return{main:p,bgl:p.getBindGroupLayout(0)}}const a=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}]}),c=e.createPipelineLayout({bindGroupLayouts:[a]}),[l,u]=await Promise.all([e.createComputePipelineAsync({layout:c,compute:{module:i,entryPoint:"main_lo"}}),e.createComputePipelineAsync({layout:c,compute:{module:i,entryPoint:"main_hi"}})]);return{lo:l,hi:u,bgl:a}})().catch(o=>{throw n.delete(r),o}),n.set(r,s)),s}async function Ja(e,t={}){const n=t?.env||null;if(typeof t?.runProbe=="function"){const o=await t.runProbe(e),i=Math.max(.1,Number(o?.probeMs??o)||.1),a=Number.isFinite(o?.estFullLayerMs)?o.estFullLayerMs:i*(wn/Gs),c=o?.tier||ro(a);return{probeMs:i,warmupMs:Number(o?.warmupMs??0),estFullLayerMs:a,msPerStrip24:a/wn,tier:c,abortedEarly:!!o?.abortedEarly}}const r=Fr.get(e);if(r)return r;const s=(async()=>{const o=t.hasF16!==void 0?!!t.hasF16:!!e?.features?.has?.("shader-f16"),i=GPUBufferUsage.STORAGE,a=GPUBufferUsage.COPY_DST,c=GPUBufferUsage.UNIFORM,l=Qt*256*Vt*tr*4,u=Qt*256*Vt*Un*4,p=o?Cr*16:Ar*16,m=[],f=typeof e.pushErrorScope=="function"&&typeof e.popErrorScope=="function";let d=!1;f&&(e.pushErrorScope("out-of-memory"),d=!0);try{const v=await Qa(e,o),$=(K,G)=>{const P=e.createBuffer({size:K,usage:G});return m.push(P),P},b=$(l,i),y=$(l,i),M=$(u,i),_=$(u,i),w=$(p,(o?c:i)|a);if(o){const K=new Uint32Array(Cr*4);K.fill(2703171871),e.queue.writeBuffer(w,0,K)}else{const K=new Float32Array(Ar*4);for(let G=0;G<K.length;G++)K[G]=G&1?-.01:.01;e.queue.writeBuffer(w,0,K)}const h=e.createBindGroup({layout:v.bgl,entries:[{binding:0,resource:{buffer:b}},{binding:1,resource:{buffer:y}},{binding:2,resource:{buffer:M}},{binding:3,resource:{buffer:_}},{binding:4,resource:{buffer:w}}]}),g=(K,G,P,O)=>{for(let F=0;F<O;F++)if(o){const U=K.beginComputePass();U.setPipeline(v.main),U.setBindGroup(0,h),U.dispatchWorkgroups(1,G,P),U.end()}else{const U=K.beginComputePass();U.setPipeline(v.lo),U.setBindGroup(0,h),U.dispatchWorkgroups(1,G,P),U.end();const E=K.beginComputePass();E.setPipeline(v.hi),E.setBindGroup(0,h),E.dispatchWorkgroups(1,G,P),E.end()}},x=n?.probeTimeoutMs??Na,z=n?.errorScopeTimeoutMs??Hs,S=()=>nr(e.queue.onSubmittedWorkDone(),x,()=>new Error(`WebGPU micro-probe timed out after ${x} ms`)),k=e.createCommandEncoder();g(k,Ds,1,1);const B=rr(n);e.queue.submit([k.finish()]),await S();const A=Math.max(.1,rr(n)-B);let W;if(A>=qa){const K=A*(wn/Ds);W={probeMs:A,warmupMs:A,estFullLayerMs:K,msPerStrip24:K/wn,tier:"very-slow",abortedEarly:!0}}else{const K=async()=>{const E=e.createCommandEncoder();g(E,64,Qt,Ns);const L=rr(n);return e.queue.submit([E.finish()]),await S(),Math.max(.1,rr(n)-L)},G=await K(),P=G>=Ea?G:await K(),O=Math.min(G,P),F=O*(wn/Gs),U=ro(F);W={probeMs:O,warmupMs:A,estFullLayerMs:F,msPerStrip24:F/wn,tier:U,abortedEarly:!1}}if(d){d=!1;const K=await nr(e.popErrorScope(),z,()=>new Error("WebGPU popErrorScope timed out")).catch(()=>null);if(K){const G=new Error(`WebGPU micro-probe out of memory: ${K.message||"allocation failed"}`);throw G.oomError=K,G}}return W}finally{for(const v of m)try{v.destroy()}catch{}if(d&&(d=!1,!e.__isLost))try{await nr(e.popErrorScope(),n?.errorScopeTimeoutMs??Hs,()=>new Error("WebGPU popErrorScope timed out"))}catch{}}})().finally(()=>{Fr.delete(e)});return Fr.set(e,s),s}function bn(e){const t=Math.floor(e/1048576);return t<=128?"limit<=128M":`limit<=${t}M`}function Ir(e,t){const n=Math.max(8,Number(t)||24)/24,r=Math.max(.35,Math.min(1,n*n));return Math.max(.005,Math.min(2,e*r))}function Wr(e){return e.chan===15||Array.isArray(e.dilations)&&e.dilations.length>=25}async function ei(e,t,n=null,r={}){const s=r?.env||null,o=Hn(e,s),i=Ur(e,o,s),a=Lr(i),c=e?.limits||{},l=Math.min(c.maxStorageBufferBindingSize??1/0,c.maxBufferSize??1/0),u=t.cs>=8&&t.cs%4===0,p=Number(r.actBytes??0),m=Number(r.outBufBytes??0),f=(p>l||m>l)&&u,d=js(Zs(s)),v=Br(n?.webgpuExecMode)||d.exec,$=n?.forceLowMem128===!0?!0:n?.forceLowMem128===!1?!1:d.mode==="low-memory"?!0:d.mode==="standard"?!1:null,b=!!(d.mode==="low-memory"||d.mode==="standard"||d.exec||n?.__v4PlanReasonOverride==="url-override"),y=n?.forceProbe===!0||d.mode==="probe"&&!e?.__v4ProbeDone;(d.mode==="recalibrate"||d.mode==="probe"||n?.recalibrate===!0)&&!e?.__v4Recalibrated&&(to(e,a,s),e&&(e.__v4Recalibrated=!0));const _=({layout:A,execMode:W,reason:K,tier:G=null,probeMs:P=null,estFullLayerMs:O=null,msPerStrip:F=null,fromCache:U=!1,safeMode:E=!1})=>{const L=f||A==="LowMem128"&&u?"LowMem128":"std",C=L==="std"&&(W==="paced"||W==="calibrate");return e&&Number.isFinite(F)&&(e.__v4MsPerStrip=F),{layout:L,execMode:W,chunkableStd:C,reason:K,tier:G,probeMs:P,estFullLayerMs:O,msPerStrip:F,fromCache:U,safeMode:E,fingerprint:i,storageKey:a,platform:o}};if(n?.__v4PlanReasonOverride==="safe-mode-retry")return _({layout:u?"LowMem128":"std",execMode:"paced",reason:"safe-mode-retry",safeMode:!0});const w=y?null:Js(e,a,s);if(!y&&($!==null||v!=="")){let A="std",W="";f?(A="LowMem128",W=bn(l)):$===!0?A=u?"LowMem128":"std":$===!1?A="std":o.isIOS&&u?(A="LowMem128",W="ios"):o.isWindowsSharedIgpu&&t.cs>=24&&u?(A="LowMem128",W="hint:win-igpu"):o.isLinuxIntelGen9&&Wr(t)&&u?(A="LowMem128",W="hint:intel-gen9"):w?.safeMode==="low-memory-paced"&&u?(A="LowMem128",W="cached-safe-mode"):w?.tier==="very-slow"&&u&&(A="LowMem128",W="cached-probe");let K=v;K||($===!0?K="paced":o.isApple?K="single":o.isIOS||o.isWindowsSharedIgpu||o.isLinuxIntelGen9?K="paced":K="pipelined");const G=f&&$===!1?bn(l):b?"url-override":W||"override";return _({layout:A,execMode:K,reason:G,tier:w?.tier??null,probeMs:w?.probeMs??null,estFullLayerMs:w?.estFullLayerMs??null,msPerStrip:w?.msPerStrip24?Ir(w.msPerStrip24,t.cs):null,fromCache:!!w,safeMode:w?.safeMode==="low-memory-paced"})}if(o.isApple&&!y)return w?.safeMode==="low-memory-paced"?_({layout:u?"LowMem128":"std",execMode:"paced",reason:"cached-safe-mode",fromCache:!0,safeMode:!0}):_({layout:f?"LowMem128":"std",execMode:"single",reason:f?bn(l):"apple"});if(o.isIOS&&!y)return w?.safeMode==="low-memory-paced"?_({layout:u?"LowMem128":"std",execMode:"paced",reason:"cached-safe-mode",fromCache:!0,safeMode:!0}):_({layout:u?"LowMem128":"std",execMode:"paced",reason:f?`ios:${bn(l)}`:"ios"});if(!y&&w?.safeMode==="low-memory-paced")return o.isWindows&&e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!1),_({layout:u?"LowMem128":"std",execMode:"paced",reason:"cached-safe-mode",tier:w.tier??"very-slow",probeMs:w.probeMs??null,estFullLayerMs:w.estFullLayerMs??null,msPerStrip:w.msPerStrip24?Ir(w.msPerStrip24,t.cs):null,fromCache:!0,safeMode:!0});if(!y&&o.isLinuxIntelGen9){const A=f||Wr(t)&&u;return _({layout:A?"LowMem128":"std",execMode:"paced",reason:f?bn(l):"hint:intel-gen9"})}if(!y&&o.isWindowsSharedIgpu){e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!1);const A=f||t.cs>=24&&u;return _({layout:A?"LowMem128":"std",execMode:"paced",reason:f?bn(l):"hint:win-igpu"})}let h=!y&&w&&w.tier&&Number.isFinite(w.estFullLayerMs)?w:null,g=!!h;if(!h)try{const A=await Ja(e,{hasF16:r.hasF16,runProbe:r.runProbe,env:s});h=eo(e,a,{tier:A.tier,probeMs:Number(A.probeMs.toFixed(2)),estFullLayerMs:Number(A.estFullLayerMs.toFixed(1)),msPerStrip24:A.msPerStrip24,safeMode:null,safeModeReason:null},s),e&&(e.__v4ProbeDone=!0),g=!1}catch(A){const W=oo(A,e,!!e?.__isLost);if(W==="device-lost")throw A;const K=W==="oom"?"very-slow":"moderate";h={tier:K,probeMs:null,estFullLayerMs:K==="very-slow"?zr:kr,msPerStrip24:(K==="very-slow"?zr:kr)/wn},g=!1}o.isWindows&&e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=h.tier==="fast");const x=Number(h.estFullLayerMs),z=!!(o.isMaskedGpu&&h.tier==="moderate"&&x>=Oa&&(t.cs>=24||Wr(t))),S=f||u&&(h.tier==="very-slow"||z),k=v||(h.tier==="fast"?"pipelined":"paced");let B;return f?B=bn(l):g?B="cached-probe":Number.isFinite(h.probeMs)?B=`probe:${Number(h.probeMs).toFixed(1)}ms`:B="probe:fallback",_({layout:S?"LowMem128":"std",execMode:k,reason:B,tier:h.tier,probeMs:h.probeMs??null,estFullLayerMs:Number.isFinite(x)?x:null,msPerStrip:Number.isFinite(h.msPerStrip24)?Ir(h.msPerStrip24,t.cs):null,fromCache:g,safeMode:!1})}function so(e,t=null){const n=t?` | ${t.chan}ch(cs=${t.cs})/${t.dilations?.length??"?"}L`:"",r=e?.subgroupMode?` sg=${e.subgroupMode}${e.subgroupRange&&e.subgroupRange!=="none"?`(${e.subgroupRange})`:""}`:"",s=Number.isFinite(e?.estFullLayerMs)?` | est24ch=${Math.round(e.estFullLayerMs)}ms(${e.tier})`:"";return`[WebGPU-V4] layout=${e.layout} exec=${e.execMode} reason=${e.reason}${r}${s}${n}`}async function ti(e,t=50){if(!e)return!1;if(e.__isLost)return!0;if(!e.lost||typeof e.lost.then!="function")return!1;let n;return Promise.race([e.lost.then(r=>(e.__isLost=!0,r?.reason!=="destroyed")).catch(()=>!!e.__isLost),new Promise(r=>{n=setTimeout(()=>r(!!e.__isLost),t)})]).finally(()=>{clearTimeout(n)})}function oo(e,t=null,n=!1){if(n||t?.__isLost)return"device-lost";if(e?.oomError)return"oom";const r=String(e?.message||e||"");return/\bdevice(?:\s+was|\s+is)?\s+lost\b|gpu\s+reset|engine\s+reset|\btdr\b|instance\s+dropped|device\s+destroyed|map\s*async\s+was\s+not\s+successful|could\s+not\s+acquire\s+fresh\s+gpudevice|request(?:adapter|device)\s+timed\s+out|gpu\s+device\s+may\s+have\s+been\s+lost|webgpu\s+micro-probe\s+timed\s+out/i.test(r)?"device-lost":/out[- ]of[- ]memory|\boom\b|allocation\s+failed|failed\s+to\s+allocate|exceeds\s+device\s+limit|binding\s+size|maxbuffersize|maxstoragebufferbinding/i.test(r)?"oom":null}async function ni({device:e,modelEntry:t,runAttempt:n,requestFreshDevice:r,onRetry:s=null,freshDeviceTimeoutMs:o=void 0,env:i=null}){try{return await n(e,t,{isRetry:!1})}catch(a){const c=!!t?.quantize8Bit,l=await ti(e,i?.lostWaitMs??50),u=oo(a,e,l),p=e?.__v4LastPlan||null,m=p?.layout==="LowMem128"&&p?.execMode==="paced"||t?.forceLowMem128===!0&&Br(t?.webgpuExecMode)==="paced",d=js(Zs(i)).mode==="standard"||t?.forceLowMem128===!1;if(!c||!u||m||d||typeof r!="function")throw a;Ka(e,u,i);const v=o??i?.freshDeviceTimeoutMs??Ra;let $=null,b=null;try{$=await nr(Promise.resolve().then(()=>r({failedDevice:e,failureKind:u,error:a})),v,()=>new Error(`requestFreshDevice timed out after ${v} ms`),M=>{M&&typeof M.destroy=="function"&&M.destroy()})}catch(M){b=M}if(!$||$.__isLost){const M=b?`${b instanceof Error?b.message:String(b)}; original: ${a?.message||a}`:`${a?.message||a}`,_=new Error(`WebGPU safe-mode retry aborted: could not acquire fresh GPUDevice after ${u} (${M})`);throw _.priorWebGpuError=a,_.webgpuFailureKind=u,_}const y={...t,forceLowMem128:!0,webgpuExecMode:"paced",__v4PlanReasonOverride:"safe-mode-retry"};s?.({failureKind:u,error:a,retryEntry:y,freshDevice:$});try{return await n($,y,{isRetry:!0})}catch(M){throw M&&typeof M=="object"&&(M.priorWebGpuError=a,"webgpuFailureKind"in M||(M.webgpuFailureKind=u)),M}}}function ri(e,t){const n=new Int32Array(196608),r=new Uint8Array(65536);if(t)for(const a of t){const c=(a&65280)+4*(a&255);r.fill(1,c,c+4)}else r.fill(1);let s=new Int32Array(65536).fill(256),o=new Int32Array(65536);for(let a=0;a<e.length;a++){if(!e[a])continue;const c=(a&255)<<8|a>>8&255,l=a>>16;s[c]=Math.min(s[c],l),o[c]=l+1}for(const a of[1,256]){const c=s.slice(),l=o.slice();for(let u=0;u<65536;u++){const p=u/a&255;for(let m=-Math.min(p,5);m<=Math.min(255-p,5);m++)c[u]=Math.min(c[u],s[u+m*a]),l[u]=Math.max(l[u],o[u+m*a])}s=c,o=l}let i=0;for(let a=0;a<r.length;a++){if(!r[a]||!o[a])continue;const c=Math.max(0,s[a]-5),l=Math.min(256,o[a]+5);n[a*3]=c,n[a*3+1]=l,n[a*3+2]=i,i+=l-c}return{spans:n,count:i}}function si(e,t,n){const r=e/4;return`
${t}
@group(0) @binding(0) var<storage, read> rows: array<vec4<u32>>;
@group(0) @binding(1) var<storage, read_write> dst: array<u32>;
@group(0) @binding(2) var<storage, read> a: array<u32>;
@group(0) @binding(3) var<storage, read> b: array<u32>;
@group(0) @binding(4) var<storage, read> moments: array<vec4<f32>>;
${n?`
@group(0) @binding(5) var<storage, read> d: array<u32>;
@group(0) @binding(6) var<storage, read> e: array<u32>;
@group(0) @binding(7) var<storage, read> stage: array<u32>;`:`
@group(0) @binding(5) var<storage, read> stats: array<vec4<f32>>;`}
fn feature(row:u32, x:u32, ch:u32) -> f32 {
  let halfRow = row*2 + (x >> 7);
  ${n?`
  let st = moments[ch*2+1];
  let rm = moments[${2*e+4}u + halfRow*${e}u+ch];
  var word:u32;
  if (row >= 49152u) {
    word = stage[((row&16383u)*${e}u + ch)*64 + x/4];
  } else {
    let i = (row*${r}u + ch%${r}u)*80 + 8 + x/4;
    switch ch/${r}u {
      case 0u: { word=a[i]; }
      case 1u: { word=b[i]; }
      case 2u: { word=d[i]; }
      default: { word=e[i]; }
    }
  }`:`
  let st = stats[ch*2+1];
  let rm = moments[halfRow*${e}u+ch];
  let i = (row*${e/2}u + ch%${e/2}u)*64 + x/4;
  let word = select(a[i],b[i],ch>=${e/2}u);`}
  let v = unpack4x8unorm(word)[x%4] * rm.w + rm.z;
  return act(v*st.x + st.y);
}
@compute @workgroup_size(128)
fn main(@builtin(workgroup_id) group: vec3u, @builtin(local_invocation_index) thread: u32) {
  let r=rows[group.x];
  for(var i=thread; i<r.z*${e/2}u; i+=128u) {
    let x = r.y + i/${e/2}u;
    let ch = (i%${e/2}u)*2;
    dst[r.w*${e/2}u+i]=pack2x16float(vec2f(feature(r.x,x,ch),feature(r.x,x,ch+1)));
  }
}`}async function oi(e,t){const n=performance.now(),{device:r,channels:s,inputs:o,weights:i,bias:a,scratch:[c,l,u]}=t,{spans:p,count:m}=ri(e,t.strips);if(!m||m*s*2>192*2**20)return;const f=r.createShaderModule({code:si(s,t.activation,o.length===6)}),d=await r.createComputePipelineAsync({layout:"auto",compute:{module:f,entryPoint:"main"}}),v=r.createBindGroup({layout:d.getBindGroupLayout(0),entries:[c,l,...o].map((g,x)=>({binding:x,resource:{buffer:g}}))}),$=new Uint16Array(m*s),b=new Uint32Array(65536*4);let y=0,M=0,_=0;async function w(){if(!M)return;r.queue.writeBuffer(c,0,b,0,4*M);const g=r.createCommandEncoder(),x=g.beginComputePass();x.setPipeline(d),x.setBindGroup(0,v),x.dispatchWorkgroups(M),x.end();const z=_*s*2;g.copyBufferToBuffer(l,0,u,0,z),r.queue.submit([g.finish()]),await u.mapAsync(GPUMapMode.READ,0,z);try{$.set(new Uint16Array(u.getMappedRange(0,z)),y*s)}finally{u.unmap()}y+=_,M=_=0}for(let g=0;g<65536;g++){const x=p[g*3],z=p[g*3+1]-x;z&&(((z+_)*s*2>u.size||M>=65535)&&await w(),b.set([g,x,z,_],4*M++),_+=z)}await w();const h=new Float32Array(i.length+i.length/s);for(let g=0;g<i.length/s;g++)h[g*(s+1)]=a?.[g]??0,h.set(i.subarray(g*s,(g+1)*s),g*(s+1)+1);return{features:$,spans:p,channels:s,classifier:h,captureMs:performance.now()-n,inferenceBytes:t.inferenceBytes}}function ai(e){const t=e&32768?-1:1,n=(e&31744)>>10,r=e&1023;return n===0?t*Math.pow(2,-14)*(r/1024):n===31?r?NaN:t*(1/0):t*Math.pow(2,n-15)*(1+r/1024)}function ii(e){const t=new DataView(e),n=Number(t.getBigUint64(0,!0)),r=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n))),s=8+n,o={};for(const[i,a]of Object.entries(r)){if(i==="__metadata__"){o.__metadata__=a;continue}const[c,l]=a.data_offsets,u=a.shape.reduce((m,f)=>m*f,1);let p;if(a.dtype==="F32")p=new Float32Array(e.slice(s+c,s+l));else if(a.dtype==="F16"){const m=new Uint16Array(e.slice(s+c,s+l));p=new Float32Array(u);for(let f=0;f<u;f++)p[f]=ai(m[f])}else if(a.dtype==="BF16"){const m=new Uint16Array(e.slice(s+c,s+l));p=new Float32Array(u);const f=new Uint32Array(1),d=new Float32Array(f.buffer);for(let v=0;v<u;v++)f[0]=m[v]<<16,p[v]=d[0]}else throw new Error(`safetensors: unsupported dtype ${a.dtype} for tensor '${i}'`);if(p.length!==u)throw new Error(`safetensors: tensor '${i}' has ${p.length} values, shape says ${u}`);o[i]={dtype:a.dtype,shape:a.shape,data:p}}return o}var Tr={mindgrab:{chan:15,nhidden:25,nclass:2,hasAffine:!1,weightFloats:146237},"mindmap-fast":{chan:16,nhidden:13,nclass:18,hasAffine:!0,weightFloats:87218},mindmap:{chan:24,nhidden:13,nclass:18,hasAffine:!0,weightFloats:195522},mindsnap:{chan:24,nhidden:13,nclass:104,hasAffine:!0,weightFloats:197672}};function li(e){return e==="16chan18cls"||e==="model16chan18cls"?"mindmap-fast":e}function ci(e,t){const n=li(t),r=Object.hasOwn(Tr,n)?Tr[n]:null;if(!r)throw new Error(`parseModelBin: unknown model '${t}'; expected one of ${Object.keys(Tr).join(", ")}`);let s;if(e instanceof ArrayBuffer)s=new Uint8Array(e);else if(ArrayBuffer.isView(e))s=new Uint8Array(e.buffer,e.byteOffset,e.byteLength);else throw new Error("parseModelBin: expected an ArrayBuffer or ArrayBufferView");const o=r.weightFloats*4;if(s.byteLength!==o)throw new Error(`parseModelBin(${n}): expected ${o} bytes (${r.weightFloats} floats), got ${s.byteLength}`);const i=(s.byteOffset&3)===0?new Float32Array(s.buffer,s.byteOffset,r.weightFloats):new Float32Array(s.slice().buffer),a={};let c=0;for(let f=0;f<r.nhidden;f++){const d=f===0?1:r.chan,v=r.chan,$=27*d*v,b=new Float32Array($);for(let y=0;y<v;y++)for(let M=0;M<d;M++){const _=(y*d+M)*27;for(let w=0;w<27;w++)b[_+w]=i[c+(w*d+M)*v+y]}if(c+=$,a[`m.model.${f*3}.weight`]={dtype:"F32",shape:[v,d,3,3,3],data:b},r.hasAffine){const y=new Float32Array(v);for(let _=0;_<v;_++)for(let w=0;w<v;w++){const h=i[c+_*v+w];if(_===w)y[w]=h;else if(h!==0)throw new Error(`parseModelBin(${n}): non-diagonal affine weight at layer ${f} [${_},${w}] = ${h}`)}c+=v*v;const M=new Float32Array(v);for(let _=0;_<v;_++)M[_]=i[c+_];c+=v,a[`m.model.${f*3+1}.weight`]={dtype:"F32",shape:[v],data:y},a[`m.model.${f*3+1}.bias`]={dtype:"F32",shape:[v],data:M}}}const l=r.nhidden*3,u=r.chan*r.nclass,p=new Float32Array(u);for(let f=0;f<r.nclass;f++)for(let d=0;d<r.chan;d++)p[f*r.chan+d]=i[c+d*r.nclass+f];c+=u;const m=new Float32Array(r.nclass);for(let f=0;f<r.nclass;f++)m[f]=i[c+f];if(c+=r.nclass,c!==r.weightFloats)throw new Error(`parseModelBin(${n}): parsed ${c} floats, expected ${r.weightFloats}`);return a[`m.model.${l}.weight`]={dtype:"F32",shape:[r.nclass,r.chan,1,1,1],data:p},a[`m.model.${l}.bias`]={dtype:"F32",shape:[r.nclass],data:m},a}function ui(e){const t=[],n=[],r=[];for(const[o,i]of Object.entries(e)){if(o==="__metadata__")continue;const a=o.match(/^m\.model\.(\d+)\.(weight|bias)$/);if(!a)continue;const c=Number(a[1]),l=a[2]==="weight";if(i.shape.length===5){const[u,p,m,f,d]=i.shape,$={idx:c,outC:u,inC:p,kd:m,kh:f,kw:d,is1x1:m===1&&f===1&&d===1,w:i.data,bias:null},b=t.find(y=>y.idx===c);b?Object.assign(b,$):t.push($)}else i.shape.length===1&&r.push({idx:c,isW:l,data:i.data,len:i.shape[0]})}t.sort((o,i)=>o.idx-i.idx);for(const o of r){const i=t.find(c=>c.idx===o.idx);if(i&&!o.isW){i.bias=o.data;continue}if(i&&o.isW)continue;let a=n.find(c=>c.idx===o.idx);a||(a={idx:o.idx,scale:null,bias:null},n.push(a)),o.isW?a.scale=o.data:a.bias=o.data}n.sort((o,i)=>o.idx-i.idx);let s=null;return t.length&&t[t.length-1].is1x1&&(s=t.pop()),{convs:t,affines:n,classifier:s}}function fi(e,t={}){const{convs:n,affines:r,classifier:s}=e,o=n[0].outC,i=Math.ceil(o/4)*4,a=n.some(l=>l.bias),c={chan:o,cs:i,planes:i/4,nclass:s?s.outC:0,nhidden:n.length-1,norm:r.length?"gn":a?"none":"gn",affine:r.length>0,convBias:a,classifierBias:!!(s&&s.bias),centeredVariance:!1,eps:1e-5,...t};if(c.nclass>256)throw new Error(`classifier has ${c.nclass} classes; the RGBA8 label texture holds at most 256`);if(!c.activation)throw new Error("descriptor needs an explicit `activation`");if(!c.dilations)throw new Error("descriptor needs an explicit `dilations` array");if(c.dilations.length!==n.length)throw new Error(`descriptor has ${c.dilations.length} dilations for ${n.length} convs`);return c}var Zt=[1,3,5,7,13,19,31,19,13,7,5,3,1],mi=[16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1],qr={"mindmap-fast":{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},"16chan18cls":{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},mindmap:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},mindsnap:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},model16chan18cls:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},model24chan18cls_gdice_prio:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},model6chan3cls:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},model24chan104cls_synth:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},model24chan104cls_infant_refit_synth:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},model24chan104cls_v3_repbn:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},model24chan50cls:{dilations:Zt,activation:"gelu_tanh",fullVolume:!0},model32chan18cls:{dilations:Zt,activation:"gelu_tanh",fullVolume:!1},mindgrab:{dilations:mi,activation:"gelu_tanh",fullVolume:!0},model5_gw_ae:{dilations:[1,2,4,8,16,8,4,2,1],activation:"relu",fullVolume:!0},model11_gw_ae:{dilations:[1,2,4,8,4,2,2,1],activation:"relu",noSafetensors:!0,fullVolume:!0},model30chan18cls:{dilations:[1,2,4,8,16,8,4,2,1],activation:"elu",fullVolume:!0},model30chan50cls:{dilations:[1,2,4,8,16,8,4,2,1],activation:"elu",fullVolume:!0}};function pi(e){if(e?.modelBinModel&&Object.hasOwn(qr,e.modelBinModel))return e.modelBinModel;if(e?.model&&Object.hasOwn(qr,e.model))return e.model;const t=String(e?.path||"").match(/\/models\/([^/]+)\//);return t?t[1]:null}function di(e){const t=pi(e);if(!t)return null;const n=qr[t];return!n||n.noSafetensors?null:{name:t,...n}}var gi={grayMatter:[2,6,8,9,14,15,16],whiteMatter:[1,5,13],mixedGrayWhite:[7,10,17],csf:[3,4,11,12]};function In(e,t,n,r,s){const o=Number(e[t]??n);if(!Number.isFinite(o)||o<r||o>s)throw new Error(`${t} must be between ${r} and ${s}, got ${e[t]}`);return o}function or(e,t,n){let r=0;for(const s of e||[]){if(!Number.isInteger(s)||s<0||s>=t||s>=32)throw new Error(`Invalid ${n} tissue label ${s} for ${t} classes`);r=(r|1<<s)>>>0}return r}function _i(e,t){if(!Number.isInteger(t)||t<2||t>32)throw new Error(`Native WebGL2 grouped probabilities require 2..32 classes, got ${t}`);const n={...gi,...e.probabilityGroups||{}};return{temperature:In(e,"softmaxTemperature",1,1e-6,1e6),supportTemperature:In(e,"brainSupportTemperature",1,1e-6,1e6),supportPower:In(e,"brainSupportPower",1,1e-6,1e6),sigma:In(e,"partialVolumeSigma",0,0,2),grayMask:or(n.grayMatter,t,"gray-matter"),whiteMask:or(n.whiteMatter,t,"white-matter"),mixedGrayWhiteMask:or(n.mixedGrayWhite,t,"mixed-gray-white"),csfMask:or(n.csf,t,"CSF")}}function Er(e,t,n,r,s,o){const[i,a,c]=n,l=i*a,u=s.length-1>>1;for(let p=0;p<c;p++)for(let m=0;m<a;m++)for(let f=0;f<i;f++){const d=p*l+m*i+f,v=r===1?f:r===i?m:p,$=r===1?i:r===i?a:c;let b=0;for(let y=-u;y<=u;y++){const M=v+y;M<0||M>=$||(b+=s[y+u]*e[d+y*r])}t[d]=b/o}}function hi(e,t,n,r){const[s,o,i]=n,a=s*o*i;if(!Array.isArray(e)||e.length!==3||e.some(f=>f.length!==a)||t.length!==a)throw new Error("Native WebGL2 tissue-prior dimensions do not match");const c=In(r,"partialVolumeSigma",0,0,2),l=In(r,"brainSupportPower",1,1e-6,1e6);let u=null,p=null,m=1;if(c>0){const f=Math.max(1,Math.round(3*c));p=new Float32Array(f*2+1),m=0;for(let d=-f;d<=f;d++){const v=Math.exp(-.5*d*d/(c*c));p[d+f]=v,m+=v}u=new Float32Array(a)}for(const f of e){let d=f;p&&(Er(f,u,n,1,p,m),Er(u,f,n,s,p,m),Er(f,u,n,s*o,p,m),d=u);for(let v=0;v<a;v++){const $=Math.pow(Math.max(0,Math.min(1,t[v])),l);f[v]=Math.max(0,Math.min(1,d[v]*$))}}return e}var N=256,kt=64,Ht=8,wt=kt+2*Ht,ln=wt*4,Re=N*64,Xn=N*N*2,ar=9216,ao=ar*8,wi=[1,3,5,7,13,19,31,19,13,7,5,3,1],at=(e,t)=>Array.from({length:e},(n,r)=>t(r)).join(""),io=280,lo=150,yi=55,Or=112;function Rr(e,t){const n=Math.floor(e/4),r=e%4,s=r===0?n:n+1,o=n,i=r*8,a=r===0?0:32-i;return(e&63|(s&15)<<6|(o&15)<<10|(i&31)<<14|(a&31)<<19|(t?1:0)<<24)>>>0}function bi(e,t){if(!e?.features?.has?.("subgroups")||t?.disableSubgroups)return"none";if(t?.forceSubgroupMode)return t.forceSubgroupMode;const n=e.__adapterInfo||e.adapterInfo||{},r=n.subgroupMinSize|0,s=n.subgroupMaxSize|0;return r===32&&s===32?"sg32":r===64&&s===64?"sg64":r>=32&&s<=64?"sg32_64":r>=8&&s<=32?"sg_small":"none"}function Nr(e){switch(e){case"sg32":return"subgroups32";case"sg64":return"subgroups64-bf";case"sg32_64":return"subgroups32-64";case"sg_small":return"subgroups8-32";default:return"shared-8KiB"}}function co(){return typeof requestAnimationFrame!="function"?new Promise(e=>setTimeout(e,0)):new Promise(e=>{let t=!1;const n=()=>{t||(t=!0,e())},r=setTimeout(n,16);requestAnimationFrame(()=>{clearTimeout(r),setTimeout(n,0)})})}function uo(e,t,n){let r=t,s=null,o=null,i=performance.now(),a=performance.now();async function c(u,p,m,{forceUiYield:f=!1,emitTick:d=!0}={}){s&&(await s,s=null);const v=performance.now();e.queue.submit([u.finish()]);const $=e.createCommandEncoder(),b=e.queue.onSubmittedWorkDone().then(()=>{const M=performance.now(),_=Math.max(v,i),w=Math.max(0,M-_);M>i&&(i=M),p>=256&&w>.2&&(r=Math.max(.005,Math.min(2,.7*r+.3*(w/p))),e.__v4MsPerStrip=r)});s=o,o=b,d&&n&&n(m);const y=performance.now();return(f||y-a>=yi)&&(await co(),a=performance.now()),$}async function l(){s&&(await s,s=null)}return{submitChunk:c,waitBeforeFinalSubmit:l,getMsPerStrip:()=>r,setMsPerStrip:u=>{r=Math.max(.005,Math.min(2,u)),e.__v4MsPerStrip=r,i=performance.now()}}}function Gr(e,t,n){const r=e.isFull?Re:e.mainStrips.length,s=e.isFull||!e.extStrips?0:e.extStrips.length,o=t+1<n?e.isFull?Re:e.normStrips?e.normStrips.length:0:0,i=Math.max(16,Math.round(o*.12));return t===0?{convWork:Math.max(64,Math.round(r*.12)),normWork:i}:{convWork:r+s,normWork:i}}function fo(e,t){let n=0;for(let s=0;s<t;s++){const o=Gr(e.layers[s],s,t);n+=o.convWork+o.normWork}const r=e.clsSkipped?e.clsStrips.length:Re;return n+=Math.max(64,Math.round(r*.2)),Math.max(1,n)}var mo=new Float32Array(1),vi=new Uint32Array(mo.buffer);function Dr(e){mo[0]=e;const t=vi[0],n=t>>>16&32768,r=t>>>23&255;let s=t&8388607;if(r===255)return n|31744|(s?512:0);let o=r-127+15;return o<=0?o<-10?n:(s=(s|8388608)>>>1-o,n|s+4096>>>13):o>=31?n|31744:n|Math.min(31744,(o<<10)+(s+4096>>>13))}function xi(e){const t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=Dr(e[n]);return t}var cn=new Map,$i=12,po=new WeakMap,go=new WeakMap,Mi=new WeakMap;function ki(e){let t=2166136261,n=2654435769;const r=e.byteLength>>>2;if((e.byteOffset&3)===0){const s=new Uint32Array(e.buffer,e.byteOffset,r);for(let o=0;o<s.length;o++){const i=s[o];t=Math.imul(t^i,16777619)>>>0,n=Math.imul(n^(i<<13|i>>>19),2246822507)>>>0}}else for(let s=0;s<r*4;s+=4){const o=e[s]|e[s+1]<<8|e[s+2]<<16|e[s+3]<<24;t=Math.imul(t^o,16777619)>>>0,n=Math.imul(n^(o<<13|o>>>19),2246822507)>>>0}for(let s=r*4;s<e.byteLength;s++)t=Math.imul(t^e[s],16777619)>>>0;return`${e.byteLength}_${t.toString(16)}_${n.toString(16)}`}function zi(e,t,n,r){const s=r?.classifierBias?JSON.stringify(r.classifierBias):"",o=`${ki(e)}|${n.chan}|${n.cs}|${n.nclass}|${n.norm}|${n.eps}|${s}`;if(cn.has(o)){const a=cn.get(o);return cn.delete(o),cn.set(o,a),a}const i=Ui(t,n);if(cn.size>=$i){const a=cn.keys().next().value;cn.delete(a)}return cn.set(o,i),i}function Vr(e,t){let n=e.get(t);return n||(n=new Map,e.set(t,n)),n}function Xt(e,t,n){let r=e.get(t);return r||(r=n().catch(s=>{throw e.delete(t),s}),e.set(t,r)),r}function ir(e,t){let n=0;return{alloc:(s,o)=>{const i=Math.max(16,Math.ceil(s/16)*16),a=e.createBuffer({size:i,usage:o});return t.push(a),n+=i,a},getBytes:()=>n,resetBytes:()=>{n=0}}}var rn=new WeakMap;function Yn(e){const t=e?rn.get(e):null;if(t){rn.delete(e),t.inUse=!1;for(const n of t.buffers)n.destroy();t.buffers.length=0}}function _o(e,t,n){const r=rn.get(e);if(r){if(r.key===t&&!r.inUse)return r.inUse=!0,r;if(r.inUse){const i=n();return{key:t,...i,inUse:!0,pooled:!1}}rn.delete(e);for(const i of r.buffers)i.destroy();r.buffers.length=0}const s=n(),o={key:t,...s,inUse:!0,pooled:!0};return rn.set(e,o),o}function Nt(e,t,n){return e.createShaderModule({label:t,code:n})}async function Hr(e,t,n,r,s){const o=e.createBindGroupLayout({entries:s.map((i,a)=>typeof i=="string"?{binding:a,visibility:GPUShaderStage.COMPUTE,buffer:{type:i}}:{binding:a,visibility:GPUShaderStage.COMPUTE,buffer:i})});try{const i=await e.createComputePipelineAsync({label:t,layout:e.createPipelineLayout({bindGroupLayouts:[o]}),compute:{module:n,entryPoint:r}});return{bgl:o,pipe:i}}catch(i){if(n?.getCompilationInfo){const a=await n.getCompilationInfo().catch(()=>null),c=a?a.messages.filter(l=>l.type==="error"):[];if(c.length)throw new Error(`meshnet_fast_v4 [${t}] WGSL error: `+c.map(l=>`L${l.lineNum}:${l.linePos} ${l.message}`).join(" | "))}throw i}}function ho(e,t){const n=t?`enable f16;
`:"",r=t?"f16":"f32",s=`vec4<${r}>`;return e?`${n}
@group(0) @binding(0) var<storage, read> raw_u32 : array<u32>;
@group(0) @binding(1) var<storage, read_write> inp_4 : array<${s}>;
@group(0) @binding(2) var<uniform> lut : array<vec4<f32>, 64>;

var<workgroup> sh : array<f32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let z4 = t & 7u;
  let xOff = t >> 3u;
  let zBase = z4 * 4u;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let xLoc = s * 8u + xOff;
    let w = raw_u32[((X0 + xLoc) * 256u + Y) * 64u + wid.z * 8u + z4];
    let b0 = w & 0xffu;
    let b1 = (w >> 8u) & 0xffu;
    let b2 = (w >> 16u) & 0xffu;
    let b3 = (w >> 24u) & 0xffu;
    sh[(zBase + 0u) * 33u + xLoc] = lut[b0 >> 2u][b0 & 3u];
    sh[(zBase + 1u) * 33u + xLoc] = lut[b1 >> 2u][b1 & 3u];
    sh[(zBase + 2u) * 33u + xLoc] = lut[b2 >> 2u][b2 & 3u];
    sh[(zBase + 3u) * 33u + xLoc] = lut[b3 >> 2u][b3 & 3u];
  }
  workgroupBarrier();

  let x4Loc = t & 7u;
  let zOff = t >> 3u;
  let xBase = x4Loc * 4u;
  let dstX4 = ${Ht}u + wid.x * 8u + x4Loc;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zLoc = s * 8u + zOff;
    let r = zLoc * 33u + xBase;
    inp_4[((Z0 + zLoc) * 256u + Y) * ${wt}u + dstX4] =
      ${s}(${r}(sh[r]), ${r}(sh[r + 1u]), ${r}(sh[r + 2u]), ${r}(sh[r + 3u]));
  }
}`:`${n}
@group(0) @binding(0) var<storage, read> raw_f32 : array<f32>;
@group(0) @binding(1) var<storage, read_write> inp_4 : array<${s}>;
@group(0) @binding(2) var<uniform> params : vec4<f32>;

var<workgroup> sh : array<f32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let zLoc = t & 31u;
  let xOff = t >> 5u;
  for (var s : u32 = 0u; s < 16u; s = s + 1u) {
    let xLoc = s * 2u + xOff;
    let v = raw_f32[((X0 + xLoc) * 256u + Y) * 256u + (Z0 + zLoc)];
    sh[zLoc * 33u + xLoc] = select((v - params.x) / params.y, 0.0, v == params.x);
  }
  workgroupBarrier();

  let x4Loc = t & 7u;
  let zOff = t >> 3u;
  let xBase = x4Loc * 4u;
  let dstX4 = ${Ht}u + wid.x * 8u + x4Loc;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zl = s * 8u + zOff;
    let r = zl * 33u + xBase;
    inp_4[((Z0 + zl) * 256u + Y) * ${wt}u + dstX4] =
      ${s}(${r}(sh[r]), ${r}(sh[r + 1u]), ${r}(sh[r + 2u]), ${r}(sh[r + 3u]));
  }
}`}function Si(){return`
@group(0) @binding(0) var<storage, read> src_u32 : array<u32>;
@group(0) @binding(1) var<storage, read_write> dst_u32 : array<u32>;

var<workgroup> sh : array<u32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let x4Loc = t & 7u;
  let zOff = t >> 3u;
  let xBase = x4Loc * 4u;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zLoc = s * 8u + zOff;
    let w = src_u32[((Z0 + zLoc) * 256u + Y) * 64u + wid.x * 8u + x4Loc];
    let r = zLoc * 33u + xBase;
    sh[r + 0u] = w & 0xffu;
    sh[r + 1u] = (w >> 8u) & 0xffu;
    sh[r + 2u] = (w >> 16u) & 0xffu;
    sh[r + 3u] = (w >> 24u) & 0xffu;
  }
  workgroupBarrier();

  let z4Loc = t & 7u;
  let xOff = t >> 3u;
  let zBase = z4Loc * 4u;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let xLoc = s * 8u + xOff;
    let b0 = sh[(zBase + 0u) * 33u + xLoc];
    let b1 = sh[(zBase + 1u) * 33u + xLoc];
    let b2 = sh[(zBase + 2u) * 33u + xLoc];
    let b3 = sh[(zBase + 3u) * 33u + xLoc];
    dst_u32[((X0 + xLoc) * 256u + Y) * 64u + wid.z * 8u + z4Loc] =
      b0 | (b1 << 8u) | (b2 << 16u) | (b3 << 24u);
  }
}`}function Pi(){return`
@group(0) @binding(0) var<storage, read> src_f32 : array<f32>;
@group(0) @binding(1) var<storage, read_write> dst_f32 : array<f32>;

var<workgroup> sh : array<f32, 32u * 33u>;

@compute @workgroup_size(8, 8, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let t = lid.y * 8u + lid.x;
  let X0 = wid.x * 32u;
  let Y = wid.y;
  let Z0 = wid.z * 32u;

  let xLoc = t & 31u;
  let zOff = t >> 5u;
  for (var s : u32 = 0u; s < 16u; s = s + 1u) {
    let zLoc = s * 2u + zOff;
    sh[zLoc * 33u + xLoc] = src_f32[((Z0 + zLoc) * 256u + Y) * 256u + (X0 + xLoc)];
  }
  workgroupBarrier();

  let zLoc = t & 31u;
  let xOff = t >> 5u;
  for (var s : u32 = 0u; s < 16u; s = s + 1u) {
    let xl = s * 2u + xOff;
    dst_f32[((X0 + xl) * 256u + Y) * 256u + (Z0 + zLoc)] = sh[zLoc * 33u + xl];
  }
}`}function Ai(){return`
@group(0) @binding(0) var<storage, read> packedSrc : array<u32>;
@group(0) @binding(1) var<storage, read_write> outA : array<f32>;
@group(0) @binding(2) var<storage, read_write> outB : array<f32>;

@compute @workgroup_size(256, 1, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let idx = wid.y * 65536u + wid.x * 256u + lid.x;
  let w = packedSrc[idx];
  let inv = 1.0 / 65535.0;
  outA[idx] = f32(w & 0xffffu) * inv;
  outB[idx] = f32(w >> 16u) * inv;
}`}function wo(){return`
struct BlurParams {
  axis : u32,
  radius : u32,
  weightSum : f32,
  supPow : f32,
  k : array<vec4<f32>, 8>,
};
@group(0) @binding(0) var<storage, read> src : array<f32>;
@group(0) @binding(1) var<storage, read_write> dst : array<f32>;
@group(0) @binding(2) var<storage, read> sup : array<f32>;
@group(0) @binding(3) var<uniform> p : BlurParams;

fn blurSample(idx : u32, x : u32, y : u32, z : u32) -> f32 {
  var coord : i32 = i32(x);
  var stride : i32 = 1;
  if (p.axis == 1u) {
    coord = i32(y);
    stride = 256;
  } else if (p.axis == 2u) {
    coord = i32(z);
    stride = 65536;
  }
  let rad = i32(p.radius);
  var sum : f32 = 0.0;
  for (var o : i32 = -rad; o <= rad; o = o + 1) {
    let c = coord + o;
    if (c >= 0 && c < 256) {
      let kIdx = u32(o + rad);
      let w = p.k[kIdx >> 2u][kIdx & 3u];
      sum = sum + src[u32(i32(idx) + o * stride)] * w;
    }
  }
  return sum / p.weightSum;
}

@compute @workgroup_size(64, 4, 1)
fn blur_axis(@builtin(local_invocation_id) lid : vec3<u32>,
             @builtin(workgroup_id) wid : vec3<u32>) {
  let x = wid.x * 64u + lid.x;
  let y = wid.y * 4u + lid.y;
  let z = wid.z;
  let idx = (z * 256u + y) * 256u + x;
  dst[idx] = blurSample(idx, x, y, z);
}

@compute @workgroup_size(64, 4, 1)
fn blur_z_gate(@builtin(local_invocation_id) lid : vec3<u32>,
               @builtin(workgroup_id) wid : vec3<u32>) {
  let x = wid.x * 64u + lid.x;
  let y = wid.y * 4u + lid.y;
  let z = wid.z;
  let idx = (z * 256u + y) * 256u + x;
  let blurred = blurSample(idx, x, y, z);
  let sv = clamp(sup[idx], 0.0, 1.0);
  var gate : f32 = 0.0;
  if (sv > 0.0) {
    gate = select(pow(sv, p.supPow), sv, p.supPow == 1.0);
  }
  dst[idx] = clamp(blurred * gate, 0.0, 1.0);
}`}async function vn(e,t,n,r,s){const o=Vr(Mi,e);let i=o.get(t);return i||(i=(async()=>{const a=Nt(e,t,n());return Hr(e,t,a,r,s)})().catch(a=>{throw o.delete(t),a}),o.set(t,i)),i}function yo(e,t,n,r,s){t.fill(0);const o=N*N*N;if(!(s&&e[0]===r&&e[o-1]===r))return{hasBgSkip:!1};if(n.fill(0),(e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&(e.byteOffset&3)===0&&Number.isInteger(r)&&r>=0&&r<=255){const c=new Uint32Array(e.buffer,e.byteOffset,o>>>2),l=new Uint32Array(n.buffer,n.byteOffset,N*N>>>2),u=(r&255)*16843009>>>0;let p=0;for(let m=0;m<N;m++)for(let f=0;f<16384;f++)l[f]|=c[p++]^u}else{let c=0;const l=N*N;for(let u=0;u<N;u++)for(let p=0;p<l;p++,c++)e[c]!==r&&(n[p]=1)}let a=0;for(let c=0;c<N;c++){const l=c*N;for(let u=0;u<N;u++)n[l+u]!==0&&(t[u*N+c]=1,a++)}return a===0||a>=6e4?{hasBgSkip:!1}:{hasBgSkip:!0}}function bo(e){return e?`${e.grayMask}_${e.whiteMask}_${e.mixedGrayWhiteMask??0}_${e.csfMask}_${e.temperature}_${e.supportTemperature}`:"seg"}async function Ci(e,t,n,r,s,o,i,{includeCls:a=!0,sequential:c=!1,shouldAbort:l=null}={}){const u=Vr(go,e),p=r?1:0,m=s||"none",f=i.useUniformWeff?1:0,d=(R,oe,H,ce)=>Hr(e,R,oe,H,ce),v=["storage","storage","storage","storage"],$=["read-only-storage","storage","storage","storage","storage","storage","read-only-storage","storage","uniform","uniform","uniform"],b=["read-only-storage","read-only-storage","storage","storage","read-only-storage","uniform"],y=["storage","storage","storage","storage","read-only-storage","read-only-storage",{type:"uniform",hasDynamicOffset:!0,minBindingSize:32}],M=["storage","storage","storage","storage","read-only-storage","read-only-storage","read-only-storage","uniform"],_=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","storage",i.useUniformWeff?"uniform":"read-only-storage","read-only-storage",{type:"uniform",hasDynamicOffset:!0,minBindingSize:32}],w=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","uniform","uniform","uniform"],h=`128|init|${t.cs}|${t.activation}|${p}`,g=`128|conv0|${t.cs}|${t.dilations[0]}|${t.norm}|${p}|${m}`,x=`128|prep|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${p}`,z=`128|flush|${t.cs}|${p}`,S=`128|norm|${t.cs}|${t.activation}|${t.norm}|${p}`,k=`128|conv|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${f}|${p}|${m}`,B=`128|cls|${t.chan}|${t.cs}|${t.nclass}|${n?.clsK4??0}|${i.numConvs}|${t.activation}|${t.norm}|${p}|${bo(o)}`,A=()=>Xt(u,h,()=>{const R=Nt(e,"init_act8_128",i.initActWgsl());return d("init_act8_128",R,"main",v)}),W=()=>Xt(u,g,async()=>{const R=Nt(e,"conv0_128",i.conv0Wgsl()),oe=await Promise.all(i.halfPass0?[d("conv0_128_lo",R,"main_lo",$),d("conv0_128_hi",R,"main_hi",$),d("conv0_128_bg_lo",R,"main_bg_lo",$),d("conv0_128_bg_hi",R,"main_bg_hi",$)]:[d("conv0_128",R,"main",$),d("conv0_128_bg",R,"main_bg",$)]);return i.halfPass0?{lo:oe[0],hi:oe[1],bgLo:oe[2],bgHi:oe[3]}:{main:oe[0],bg:oe[1]}}),K=()=>Xt(u,x,async()=>{const R=Nt(e,"prep_128",i.prepWgsl()),[oe,H]=await Promise.all([d("moments_finish_128",R,"moments_finish",b),d("prep_weff_128",R,"prep_weff",b)]);return{pMomFin:oe,pPrepW:H}}),G=()=>Xt(u,z,()=>{const R=Nt(e,"flush_128",i.flushWgsl());return d("flush_stage_128",R,"main",y)}),P=()=>Xt(u,S,async()=>{const R=Nt(e,"norm_128",i.normWgsl()),[oe,H]=await Promise.all([d("norm_quant8_128",R,"main",M),d("norm_halo_fill_128",R,"norm_halo_fill",M)]);return{pNorm:oe,pNormHalo:H}}),O=()=>a?Xt(u,B,()=>{const R=Nt(e,"cls_128",i.clsWgsl());return d("classify_v4_128",R,"main",w)}):Promise.resolve(null),F=()=>Xt(u,k,async()=>{const R=Nt(e,"conv_128",i.convWgsl());if(i.halfPassConv){const[D,te,V,ie,le,ee]=await Promise.all([d("conv_128_lo",R,"main_lo",_),d("conv_128_hi",R,"main_hi",_),d("conv_128_ext_lo",R,"main_ext_lo",_),d("conv_128_ext_hi",R,"main_ext_hi",_),d("conv_128_bg_lo",R,"main_bg_lo",_),d("conv_128_bg_hi",R,"main_bg_hi",_)]);return{lo:D,hi:te,extLo:V,extHi:ie,bgLo:le,bgHi:ee}}const[oe,H,ce]=await Promise.all([d("conv_128",R,"main",_),d("conv_128_ext",R,"main_ext",_),d("conv_128_bg",R,"main_bg",_)]);return{main:oe,ext:H,bg:ce}});if(c){for(const R of[A,K,G,P,W,F,O]){if(l?.())return null;await R()}return null}const[U,E,L,C,I,j,Y]=await Promise.all([A(),W(),K(),G(),P(),O(),F()]);return{pInit:U,pMomFin:L.pMomFin,pPrepW:L.pPrepW,pFlush:C,pNorm:I.pNorm,pNormHalo:I.pNormHalo,pCls:j,pConv0:E,pConv:Y}}async function Fi(e,t,n,r,s,o,i,a,{includeCls:c=!0,sequential:l=!1,shouldAbort:u=null}={}){const p=Vr(go,e),m=r?1:0,f=s||"none",d=o?1:0,v=a.useUniformWeff?1:0,$=a.chunkableStd?1:0,b=(Y,R,oe,H)=>Hr(e,Y,R,oe,H),y=["storage","storage"],M=["read-only-storage","storage","storage","read-only-storage","read-only-storage","storage","storage","read-only-storage","uniform"],_=["read-only-storage","read-only-storage","storage","storage","storage","storage","read-only-storage","uniform"],w=["storage","storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","uniform"],h=["read-only-storage","read-only-storage","storage","storage","storage","storage",a.useUniformWeff?"uniform":"read-only-storage","read-only-storage",a.chunkableStd?{type:"uniform",hasDynamicOffset:!0,minBindingSize:32}:"uniform"],g=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","read-only-storage","uniform"],x=`std|init|${t.cs}|${t.activation}|${m}|${d}`,z=`std|conv0|${t.cs}|${t.dilations[0]}|${t.norm}|${m}|${f}|${d}`,S=`std|prep|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${m}|${d}`,k=`std|norm|${t.cs}|${t.activation}|${t.norm}|${m}|${d}`,B=`std|conv|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${v}|${m}|${f}|${d}${$?"|chk1":""}`,A=`std|cls|${t.chan}|${t.cs}|${t.nclass}|${n?.clsK4??0}|${t.activation}|${t.norm}|${m}|${d}|${bo(i)}`,W=()=>Xt(p,x,()=>{const Y=Nt(e,"init_act8",a.initActWgsl());return b("init_act8",Y,"main",y)}),K=()=>Xt(p,z,async()=>{const Y=Nt(e,"conv0",a.conv0Wgsl()),R=await Promise.all(a.halfPass0?[b("conv0_lo",Y,"main_lo",M),b("conv0_hi",Y,"main_hi",M),b("conv0_bg_lo",Y,"main_bg_lo",M),b("conv0_bg_hi",Y,"main_bg_hi",M)]:[b("conv0",Y,"main",M),b("conv0_bg",Y,"main_bg",M)]);return a.halfPass0?{lo:R[0],hi:R[1],bgLo:R[2],bgHi:R[3]}:{main:R[0],bg:R[1]}}),G=()=>Xt(p,S,async()=>{const Y=Nt(e,"prep",a.prepWgsl()),[R,oe]=await Promise.all([b("moments_finish",Y,"moments_finish",_),b("prep_weff",Y,"prep_weff",_)]);return{pMomFin:R,pPrepW:oe}}),P=()=>Xt(p,k,async()=>{const Y=Nt(e,"norm",a.normWgsl()),[R,oe]=await Promise.all([b("norm_quant8",Y,"main",w),b("norm_halo_fill",Y,"norm_halo_fill",w)]);return{pNorm:R,pNormHalo:oe}}),O=()=>c?Xt(p,A,()=>{const Y=Nt(e,"cls",a.clsWgsl());return b("classify_v4",Y,"main",g)}):Promise.resolve(null),F=()=>Xt(p,B,async()=>{const Y=Nt(e,"conv",a.convWgsl());if(a.halfPassConv){const[H,ce,D,te]=await Promise.all([b("conv_lo",Y,"main_lo",h),b("conv_hi",Y,"main_hi",h),b("conv_ext_lo",Y,"main_ext_lo",h),b("conv_ext_hi",Y,"main_ext_hi",h)]);return{lo:H,hi:ce,extLo:D,extHi:te}}const[R,oe]=await Promise.all([b("conv",Y,"main",h),b("conv_ext",Y,"main_ext",h)]);return{main:R,ext:oe}});if(l){for(const Y of[W,G,P,K,F,O]){if(u?.())return null;await Y()}return null}const[U,E,L,C,I,j]=await Promise.all([W(),K(),G(),P(),O(),F()]);return{pInit:U,pMomFin:L.pMomFin,pPrepW:L.pPrepW,pNorm:C.pNorm,pNormHalo:C.pNormHalo,pCls:I,pConv0:E,pConv:j}}function vo(e,t,n,r,s){n.fill(0);const o=s&&e[0]===0&&e[e.length-1]===0;let i=0,a=0;if(!o){if(r)for(let c=0;c<N;c++){const l=c*N*ln;for(let u=0;u<N;u++){let p=l+u*ln+32;for(let m=0;m<N;m++,a++,p++){const f=e[a];t[p]=f===0?0:Dr(f)}}}else for(let c=0;c<N;c++){const l=c*N*ln;for(let u=0;u<N;u++){const p=c*N*N+u*N;t.set(e.subarray(p,p+N),l+u*ln+32)}}return{hasBgSkip:!1}}for(let c=0;c<N;c++){const l=c*N*ln;for(let u=0;u<N;u++){let p=!1,m=l+u*ln+32;for(let f=0;f<N;f++,a++,m++){const d=e[a];d!==0?(t[m]=r?Dr(d):d,p=!0):t[m]=0}p&&(n[c*N+u]=1,i++)}}return i===0||i>=6e4?{hasBgSkip:!1}:{hasBgSkip:!0}}function Zn(e,t){const n=new Uint8Array(N*N);for(let r=0;r<N;r++){const s=r*N,o=r-t,i=r+t;for(let a=0;a<N;a++){if(!e[s+a])continue;const c=a-t,l=a+t;if(o>=0){const u=o*N;c>=0&&(n[u+c]=1),n[u+a]=1,l<N&&(n[u+l]=1)}if(c>=0&&(n[s+c]=1),n[s+a]=1,l<N&&(n[s+l]=1),i>=0&&i<N){const u=i*N;c>=0&&(n[u+c]=1),n[u+a]=1,l<N&&(n[u+l]=1)}}}return n}function Bi(e,t){const n=new Uint8Array(N*N),r=new Uint8Array(N*N),s=new Int32Array(N+1);for(let o=0;o<N;o++){const i=o*N;for(let a=0;a<N;a++)s[a+1]=s[a]+e[i+a];for(let a=0;a<N;a++)s[Math.min(N-1,a+t)+1]-s[Math.max(0,a-t)]>0&&(n[i+a]=1)}for(let o=0;o<N;o++){for(let i=0;i<N;i++)s[i+1]=s[i]+n[i*N+o];for(let i=0;i<N;i++)s[Math.min(N-1,i+t)+1]-s[Math.max(0,i-t)]>0&&(r[i*N+o]=1)}return r}function Xr(e){const t=new Uint8Array(Re);for(let n=0;n<N;n++){const r=n*N,s=n*64;for(let o=0;o<64;o++){const i=r+(o<<2);e[i]|e[i+1]|e[i+2]|e[i+3]&&(t[s+o]=1)}}return t}function lr(e){const t=new Uint8Array(N*N);for(let n=0;n<N;n++){const r=n*N,s=n*64;for(let o=0;o<64;o++)if(e[s+o]){const i=r+(o<<2);t[i]=1,t[i+1]=1,t[i+2]=1,t[i+3]=1}}return t}function cr(e){let t=0;for(let s=0;s<Re;s++)t+=e[s];const n=new Uint32Array(t);let r=0;for(let s=0;s<N;s++){const o=s*64;for(let i=0;i<64;i++)e[o+i]&&(n[r++]=s<<8|i)}return n}function un(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n];return t}function xo(e){const t=new Uint8Array(Re);if(e===1024)for(let n=0;n<32;n++)for(let r=0;r<32;r++){const s=n*8+(n*3+r*5&7),o=r*2+(n+r&1);t[s*64+o]=1}else if(e===512)for(let n=0;n<32;n++)for(let r=0;r<16;r++){const s=n*8+(n*3+r*5&7),o=r*4+(n+r*3&3);t[s*64+o]=1}else for(let n=0;n<16;n++)for(let r=0;r<16;r++){const s=n*16+(n*7+r*3&15),o=r*4+(n+r*3&3);t[s*64+o]=1}return t}function $o(e,t,n,r){const s=n.length,o=()=>({isFull:!0,mode:"full",writtenMask:null,computedMask:null,mainStrips:null,extStrips:null,nMomExt:0,normStrips:null,haloRows:null,bgStrip:null,extWeight:0});if(!r||!t.hasBgSkip)return{clsSkipped:!1,clsStrips:null,layers:Array.from({length:s},o)};const i=Xr(Bi(e,3)),a=un(i)<15800,c=a?cr(i):null,l=new Array(s);let u=null;for(let y=0;y<s;y++){const M=n[y],_=Zn(y===0?e:u,M);if(y>0)for(let h=0;h<N;h++){const g=h<M||h>=N-M,x=h*N;for(let z=0;z<N;z++)(g||z<M||z>=N-M)&&(_[x+z]=1)}u=_;const w=new Uint8Array(Re);for(let h=0;h<N;h++){const g=h*N,x=h*64;for(let z=0;z<64;z++){const S=g+(z<<2);_[S]|_[S+1]|_[S+2]|_[S+3]||(w[x+z]=1)}}l[y]=w}const p=new Array(s);p[s-1]=i;for(let y=s-2;y>=0;y--)p[y]=Xr(Zn(lr(p[y+1]),n[y+1]));const m=a&&s>=4&&n[s-1]<=2&&n[s-2]<=4&&n[s-3]<=6,f=Math.max(1,s-3),d=new Array(s).fill(null),v=new Array(s).fill(null),$=new Array(s).fill(null);if(m){const M=(Re-un(p[s-1]))/Re>=.52?256:512,_=1024,w=xo(M),h=xo(_),g=p[s-1],x=new Uint8Array(Re);let z=0;for(let S=0;S<Re;S++)w[S]&&!g[S]&&(x[S]=1,z++);if(z>0&&z<=ar&&un(g)+z<=15360){d[s-1]=x,v[s-1]=new Uint8Array(Re),$[s-1]=w;for(let S=s-2;S>=f;S--){const k=new Uint8Array(Re),B=p[S+1],A=d[S+1];for(let E=0;E<Re;E++)k[E]=B[E]|A[E];const W=Xr(Zn(lr(k),n[S+1])),K=new Uint8Array(Re),G=p[S];for(let E=0;E<Re;E++)W[E]&&!G[E]&&(K[E]=1);const P=S===f?h:w,O=new Uint8Array(Re);let F=0,U=0;for(let E=0;E<Re;E++)(K[E]||P[E])&&!G[E]&&(O[E]=1,F++,P[E]&&U++);if(U===0||F>ar||un(G)+F>15360){const E=S+1,L=p[E],C=v[E],I=new Uint8Array(Re);let j=0;for(let Y=0;Y<Re;Y++)(C[Y]||h[Y])&&!L[Y]&&(I[Y]=1,j++);j<=ar&&un(L)+j<=15360&&(d[E]=I,$[E]=h);break}v[S]=K,d[S]=O,$[S]=P}}}const b=new Array(s);for(let y=0;y<s;y++){const M=un(l[y]),_=Re-M,w=d[y]!==null,h=w?un(p[y])+un(d[y]):1/0;if(M>=512&&_<=h){const g=new Uint8Array(Re);let x=-1;for(let B=0;B<Re;B++)l[y][B]?x<0&&(x=B):g[B]=1;const z=g.slice();z[x]=1;const S={z:x>>>6,yWg:x&63,packed:x>>>6<<8|x&63},k=cr(g);b[y]={isFull:!1,mode:"rpure",writtenMask:g,computedMask:z,mainStrips:k,extStrips:y===0?null:new Uint32Array([S.packed]),nMomExt:y===0?0:1,normStrips:k,haloRows:null,bgStrip:S,extWeight:M}}else if(w&&h<=15360){const g=p[y],x=d[y],z=v[y],S=$[y],k=cr(g),B=[],A=[];for(let O=0;O<N;O++){const F=O*64;for(let U=0;U<64;U++){const E=F+U;if(!x[E])continue;const L=O<<8|U;S[E]?B.push(L):A.push(L)}}const W=B.length;if(W===0){b[y]=o();continue}const K=new Uint32Array(B.length+A.length);K.set(B,0),K.set(A,B.length);const G=new Uint8Array(Re),P=new Uint8Array(Re);for(let O=0;O<Re;O++)G[O]=g[O]|z[O],P[O]=g[O]|x[O];b[y]={isFull:!1,mode:"bwd",writtenMask:G,computedMask:P,mainStrips:k,extStrips:K,nMomExt:W,normStrips:y+1<s?cr(G):null,haloRows:null,bgStrip:null,extWeight:(Re-k.length)/W}}else b[y]=o()}for(let y=s-2;y>=0;y--)b[y].mode==="bwd"&&b[y+1].mode!=="bwd"&&(b[y]=o());for(let y=0;y<s-1;y++){const M=b[y];if(M.mode!=="rpure")continue;const _=b[y+1],w=_.isFull?new Uint8Array(N*N).fill(1):Zn(lr(_.computedMask),n[y+1]),h=lr(M.writtenMask),g=[];for(let x=0;x<N;x++){const z=x*N;for(let S=0;S<N;S++)w[z+S]&&!h[z+S]&&g.push(x<<8|S)}g.length>0&&(M.haloRows=new Uint32Array(g))}return{clsSkipped:a,clsStrips:c,layers:b}}function Ui(e,t){const n=t.chan,r=t.cs,s=r/4,o=t.nclass,i=Math.ceil(o/4),{convs:a,affines:c,classifier:l}=e,u=a.length,p=27*s,m=9*r*3*s,f=r*i,d=(p+(u-1)*m+f)*4,v=new Float32Array(d),$=4*r,b=u*$,y=new Float32Array(b+i*4),M=(h,g,x)=>{if(t.norm!=="gn"||g>=n)return 1;const z=a[h],S=x*27,k=g*S;let B=0;for(let A=0;A<S;A++)B+=Math.abs(z.w[k+A]);return Math.max(B/16,1e-6)};for(let h=0;h<a[0].outC;h++){const g=M(0,h,a[0].inC),x=1/g;for(let z=0;z<27;z++)v[z*r+h]=a[0].w[h*27+z]*x;y[2*r+h]=t.eps/(g*g),a[0].bias&&(y[3*r+h]=a[0].bias[h])}for(let h=a[0].outC;h<r;h++)y[2*r+h]=t.eps;for(let h=1;h<u;h++){const g=a[h],x=(p+(h-1)*m)*4,z=h*$;for(let S=0;S<g.outC;S++){const k=M(h,S,g.inC),B=1/k,A=S>>>2,W=S&3;for(let K=0;K<9;K++)for(let G=0;G<g.inC;G++)for(let P=0;P<3;P++){const O=K*3+P,F=x+(((K*r+G)*3+P)*s+A)*4+W;v[F]=g.w[(S*g.inC+G)*27+O]*B}y[z+2*r+S]=t.eps/(k*k),g.bias&&(y[z+3*r+S]=g.bias[S])}for(let S=g.outC;S<r;S++)y[z+2*r+S]=t.eps}for(let h=0;h<u;h++){const g=h*$,x=c[h];for(let z=0;z<n;z++)t.norm==="gn"?(y[g+z]=x?.scale?x.scale[z]:1,y[g+r+z]=x?.bias?x.bias[z]:0):(y[g+z]=1,y[g+r+z]=0)}const _=p+(u-1)*m,w=_*4;for(let h=0;h<n;h++)for(let g=0;g<o;g++)v[w+h*i*4+g]=l.w[g*l.inC+h];for(let h=0;h<i*4;h++)y[b+h]=h<o?l.bias?l.bias[h]:0:-1e30;return{wF32:v,wF16:xi(v),qmetaF32:y,w0Vec4s:p,hiddenVec4PerLayer:m,clsVec4Off:_,clsBiasOff:b,metaStride:$,clsK4:i}}function fn(e){if(e==="gelu_tanh")return`fn act(x : f32) -> f32 {
  let u = clamp(0.7978845608028654 * (x + 0.044715 * x * x * x), -9.0, 9.0);
  return 0.5 * x * (1.0 + tanh(u));
}`;if(e==="relu")return"fn act(x : f32) -> f32 { return max(x, 0.0); }";if(e==="elu")return"fn act(x : f32) -> f32 { return select(exp(clamp(x, -20.0, 0.0)) - 1.0, x, x >= 0.0); }";throw new Error(`meshnet_fast_v4: unsupported activation '${e}'`)}function Mo(e){return e==="gelu_tanh"?{uZeroInt:7,uZeroFloat:7/255,uZeroWord:117901063,sterbenzSub:"1.02734375h",zeroBin:7}:e==="relu"?{uZeroInt:0,uZeroFloat:0,uZeroWord:0,sterbenzSub:"1.0h",zeroBin:0}:{uZeroInt:32,uZeroFloat:32/255,uZeroWord:538976288,sterbenzSub:"1.125h",zeroBin:32}}function ko({chan:e,clsK4:t,nclass:n,V4:r,suf:s,readBiasStmt:o,biasExpr:i,probCfg:a}){const c=`    var acc0 = ${r}(0.0${s});
    var acc1 = ${r}(0.0${s});
    var acc2 = ${r}(0.0${s});
    var acc3 = ${r}(0.0${s});
    for (var c : u32 = 0u; c < ${e}u; c = c + 1u) {
      let wv = w16_4[w_cls + c * ${t}u + k4];
      let f = feat[c];
      acc0 = fma(f, ${r}(wv.x), acc0);
      acc1 = fma(f, ${r}(wv.y), acc1);
      acc2 = fma(f, ${r}(wv.z), acc2);
      acc3 = fma(f, ${r}(wv.w), acc3);
    }
    let k_base = k4 * 4u;
${o}`;if(!a)return`  var best_v = vec4<f32>(-1.0e29);
  var best_k = vec4<u32>(0u);

  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${c}
${at(4,m=>`    let l${m} = vec4<f32>(acc${m}) + vec4<f32>(${i(m)});
    let m${m} = l${m} > best_v;
    best_v = select(best_v, l${m}, m${m});
    best_k = select(best_k, vec4<u32>(k_base + ${m}u), m${m});
`)}  }

  labels8[row_idx * ${kt}u + x4] = best_k.x | (best_k.y << 8u) | (best_k.z << 16u) | (best_k.w << 24u);`;const l=`f32(${(1/Math.max(a.temperature,1e-6)).toExponential(8)})`,u=`f32(${(1/Math.max(a.supportTemperature,1e-6)).toExponential(8)})`,p=a.temperature===a.supportTemperature;return`  var max_v = vec4<f32>(-1.0e29);
  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${c}
${at(4,m=>`    if (k_base + ${m}u < ${n}u) {
      max_v = max(max_v, vec4<f32>(acc${m}) + vec4<f32>(${i(m)}));
    }
`)}  }

  var denom = vec4<f32>(0.0);
  var sup_denom = vec4<f32>(0.0);
  var bg_w = vec4<f32>(0.0);
  var gm_num = vec4<f32>(0.0);
  var wm_num = vec4<f32>(0.0);
  var csf_num = vec4<f32>(0.0);
  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${c}
${at(4,m=>`    let k${m} = k_base + ${m}u;
    if (k${m} < ${n}u) {
      let l${m} = vec4<f32>(acc${m}) + vec4<f32>(${i(m)});
      let v${m} = exp(clamp((l${m} - max_v) * ${l}, vec4<f32>(-80.0), vec4<f32>(0.0)));
      let s${m} = ${p?`v${m}`:`exp(clamp((l${m} - max_v) * ${u}, vec4<f32>(-80.0), vec4<f32>(0.0)))`};
      denom = denom + v${m};
      sup_denom = sup_denom + s${m};
      if (k${m} == 0u) { bg_w = s${m}; }
      let bit${m} = 1u << k${m};
      if ((${a.grayMask}u & bit${m}) != 0u) { gm_num = gm_num + v${m}; }
      if ((${a.whiteMask}u & bit${m}) != 0u) { wm_num = wm_num + v${m}; }
      if ((${a.mixedGrayWhiteMask??0}u & bit${m}) != 0u) { let hv${m} = v${m} * 0.5; gm_num = gm_num + hv${m}; wm_num = wm_num + hv${m}; }
      if ((${a.csfMask}u & bit${m}) != 0u) { csf_num = csf_num + v${m}; }
    }
`)}  }

  let inv_den = vec4<f32>(1.0) / max(denom, vec4<f32>(1.0e-20));
  let gm = clamp(gm_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let wm = clamp(wm_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let csf = clamp(csf_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let sup = clamp(vec4<f32>(1.0) - bg_w / max(sup_denom, vec4<f32>(1.0e-20)), vec4<f32>(0.0), vec4<f32>(1.0));
  let vox_base = row_idx * ${N}u + x4 * 4u;
  if (cp.pad0 == 0u) {
    labels8[vox_base]      = pack2x16unorm(vec2<f32>(gm.x, wm.x));
    labels8[vox_base + 1u] = pack2x16unorm(vec2<f32>(gm.y, wm.y));
    labels8[vox_base + 2u] = pack2x16unorm(vec2<f32>(gm.z, wm.z));
    labels8[vox_base + 3u] = pack2x16unorm(vec2<f32>(gm.w, wm.w));
  } else {
    labels8[vox_base]      = pack2x16unorm(vec2<f32>(csf.x, sup.x));
    labels8[vox_base + 1u] = pack2x16unorm(vec2<f32>(csf.y, sup.y));
    labels8[vox_base + 2u] = pack2x16unorm(vec2<f32>(csf.z, sup.z));
    labels8[vox_base + 3u] = pack2x16unorm(vec2<f32>(csf.w, sup.w));
  }`}function zo({device:e,hasF16:t,nvox:n,outBufBytes:r,inpBuf:s,act8_0:o,labels8Buf:i,readbackBuf:a,pInit:c,bgInit:l,pCls:u,bgCls:p,clsUbo:m,packed:f,modelEntry:d,probCfg:v,canGpuProb:$,probSlots:b,ownedBuffers:y,mkBuf:M}){let _=!1,w=!1,h=!1,g=!1;const x=new Uint8Array(N*N);let z=null,S=null,k=null,B=null;const A=(L,C)=>e.createBindGroup({layout:L,entries:C.map((I,j)=>({binding:j,resource:I&&I.buffer?I:{buffer:I}}))});function W(){if(!z){const L=t?"prep_in_u8_f16":"prep_in_u8_f32";z=(async()=>{const{bgl:C,pipe:I}=await vn(e,L,()=>ho(!0,t),"main",["read-only-storage","storage","uniform"]);if(g)return null;const j=M(256*4,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),Y=new Float32Array(256),R=A(C,[{buffer:i,offset:0,size:n},s,j]);return{pipe:I,ubo:j,lutF32:Y,bg:R}})().catch(C=>{throw z=null,C})}return z}function K(){if(!S){const L=t?"prep_in_f32_f16":"prep_in_f32_f32";S=(async()=>{const{bgl:C,pipe:I}=await vn(e,L,()=>ho(!1,t),"main",["read-only-storage","storage","uniform"]);if(g)return null;const j=M(16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),Y=new Float32Array(4),R=r>=n*4?A(C,[{buffer:i,offset:0,size:n*4},s,j]):null,oe=o.size>=n*4?A(C,[{buffer:o,offset:0,size:n*4},s,j]):null;return{pipe:I,ubo:j,f32Tmp:Y,bgLabels:R,bgAct0:oe}})().catch(C=>{throw S=null,C})}return S}function G(){return k||(k=(async()=>{const{bgl:L,pipe:C}=await vn(e,"transpose_u8_v4",Si,"main",["read-only-storage","storage"]);if(g)return null;const I=A(L,[{buffer:i,offset:0,size:n},{buffer:s,offset:0,size:n}]);return{pipe:C,bg:I}})().catch(L=>{throw k=null,L})),k}function P(){return B||(B=(async()=>{const[L,C,I,j]=await Promise.all([vn(e,"prob_unpack_two",Ai,"main",["read-only-storage","storage","storage"]),vn(e,"prob_blur_axis",wo,"blur_axis",["read-only-storage","storage","read-only-storage","uniform"]),vn(e,"prob_blur_z_gate",wo,"blur_z_gate",["read-only-storage","storage","read-only-storage","uniform"]),vn(e,"transpose_f32",Pi,"main",["read-only-storage","storage"])]);if(g)return null;const Y=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,R=144,oe=M(R,Y),H=M(R,Y),ce=M(R,Y),D=le=>({buffer:le,offset:0,size:r}),te=A(L.bgl,[D(b.pass0HoldBuf),D(b.y0),D(b.y1)]),V=A(L.bgl,[D(i),D(b.b),D(b.sup)]),ie=[b.y0,b.y1,b.b].map(le=>({buf:le,bgBlurX:A(C.bgl,[D(le),D(i),D(b.sup),oe]),bgBlurY:A(C.bgl,[D(i),D(le),D(b.sup),H]),bgBlurZ:A(I.bgl,[D(le),D(i),D(b.sup),ce]),bgTranspose:A(j.bgl,[D(i),D(le)])}));return{pUnpack:L.pipe,pBlurAxis:C.pipe,pBlurZGate:I.pipe,pTransposeF32:j.pipe,bgUnpack0:te,bgUnpack1:V,tissues:ie,uboX:oe,uboY:H,uboZ:ce,uboScratch:new ArrayBuffer(R),lastBlurKey:null}})().catch(L=>{throw B=null,L})),B}function O(){v?$&&P().catch(()=>{}):(W().catch(()=>{}),G().catch(()=>{}))}function F(){g=!0}async function U({volume:L,ioOpts:C,useCone:I,padInputHost:j,headRowHost:Y,hasF16Flag:R}){if(C?.gpuNativeInput){const H=C.normOffset??0,ce=C.normRange||1,D=L instanceof Uint8Array||L instanceof Uint8ClampedArray,te=r>=n*4||o.size>=n*4;if(D){const ee=yo(L,Y,x,H,I),X=await W(),se=!!C.normClamp;for(let T=0;T<256;T++){let q=T===H?0:(T-H)/ce;se&&(q>0?q>1&&(q=1):q=0),X.lutF32[T]=q}return e.queue.writeBuffer(X.ubo,0,X.lutF32),e.queue.writeBuffer(i,0,L,0,n),{info:ee,runPrePasses(T,q){(!w||h)&&(T.clearBuffer(s),w=!0,h=!1);const J=T.beginComputePass();if(J.setPipeline(X.pipe),J.setBindGroup(0,X.bg),J.dispatchWorkgroups(8,N,8),J.end(),q.push("preprocess"),_){const Z=T.beginComputePass();Z.setPipeline(c.pipe),Z.setBindGroup(0,l),Z.dispatchWorkgroups(1,N,N),Z.end(),q.push("preprocess"),_=!1}}}}if(te){const ee=yo(L,Y,x,H,I),X=await K(),se=!(r>=n*4),T=se?o:i,q=se?X.bgAct0:X.bgLabels,J=L instanceof Float32Array?L:Float32Array.from(L);return X.f32Tmp[0]=H,X.f32Tmp[1]=ce,X.f32Tmp[2]=0,X.f32Tmp[3]=0,e.queue.writeBuffer(X.ubo,0,X.f32Tmp),e.queue.writeBuffer(T,0,J,0,n),{info:ee,runPrePasses(Z,Q){(!w||h)&&(Z.clearBuffer(s),w=!0,h=!1);const ue=Z.beginComputePass();if(ue.setPipeline(X.pipe),ue.setBindGroup(0,q),ue.dispatchWorkgroups(8,N,8),ue.end(),Q.push("preprocess"),_||se){const ne=Z.beginComputePass();ne.setPipeline(c.pipe),ne.setBindGroup(0,l),ne.dispatchWorkgroups(1,N,N),ne.end(),Q.push("preprocess"),_=!1}}}}const V=new Float32Array(n);for(let ee=0;ee<n;ee++){const X=L[ee];V[ee]=X===H?0:(X-H)/ce}const ie=Es(V,[N,N,N],[2,1,0]),le=vo(ie,j,Y,R,I);return e.queue.writeBuffer(s,0,j),w=!0,h=!1,{info:le,runPrePasses(ee,X){if(_){const se=ee.beginComputePass();se.setPipeline(c.pipe),se.setBindGroup(0,l),se.dispatchWorkgroups(1,N,N),se.end(),X.push("preprocess"),_=!1}}}}const oe=vo(L,j,Y,R,I);return e.queue.writeBuffer(s,0,j),w=!0,h=!1,{info:oe,runPrePasses(H,ce){if(_){const D=H.beginComputePass();D.setPipeline(c.pipe),D.setBindGroup(0,l),D.dispatchWorkgroups(1,N,N),D.end(),ce.push("preprocess"),_=!1}}}}async function E({enc:L,schedule:C,passCategories:I,u4Tmp:j,ioOpts:Y,paced:R=!1,onProgress:oe=null}){const H=C.clsSkipped?C.clsStrips.length:N;if(!v){j[0]=f.clsVec4Off,j[1]=f.clsBiasOff,j[2]=C.clsSkipped?0:1,j[3]=0,e.queue.writeBuffer(m,0,j);{const Z=L.beginComputePass();Z.setPipeline(u.pipe),Z.setBindGroup(0,p),H>0&&Z.dispatchWorkgroups(1,C.clsSkipped?1:64,H),Z.end(),I.push("classify")}if(Y?.gpuNativeOutput){const Z=await G(),Q=L.beginComputePass();Q.setPipeline(Z.pipe),Q.setBindGroup(0,Z.bg),Q.dispatchWorkgroups(8,N,8),Q.end(),I.push("postprocess"),h=!0,L.copyBufferToBuffer(s,0,a,0,n),e.queue.submit([L.finish()]),await a.mapAsync(GPUMapMode.READ);const ue=new Uint8Array(a.getMappedRange()).slice();return a.unmap(),R&&oe&&oe(1,""),[ue]}L.copyBufferToBuffer(i,0,a,0,r),e.queue.submit([L.finish()]),await a.mapAsync(GPUMapMode.READ);const q=new Uint8Array(a.getMappedRange()),J=new Float32Array(n);for(let Z=0;Z<n;Z++)J[Z]=q[Z];return a.unmap(),R&&oe&&oe(1,""),[J]}if($){const q=await P();j[0]=f.clsVec4Off,j[1]=f.clsBiasOff,j[2]=C.clsSkipped?0:1,j[3]=0,e.queue.writeBuffer(m,0,j),j[3]=1,e.queue.writeBuffer(b.clsUbo1,0,j);{const re=L.beginComputePass();re.setPipeline(u.pipe),re.setBindGroup(0,p),H>0&&re.dispatchWorkgroups(1,C.clsSkipped?1:64,H),re.end(),I.push("classify")}L.copyBufferToBuffer(i,0,b.pass0HoldBuf,0,r),C.clsSkipped&&L.clearBuffer(i,0,r);{const re=L.beginComputePass();re.setPipeline(u.pipe),re.setBindGroup(0,b.bgCls1),H>0&&re.dispatchWorkgroups(1,C.clsSkipped?1:64,H),re.end(),I.push("classify")}_=!0;const J=`${v.sigma}|${v.supportPower}`,Z=v.sigma>0,Q=Z?Math.max(1,Math.round(3*v.sigma)):0;if(q.lastBlurKey!==J){const re=new Uint32Array(q.uboScratch),me=new Float32Array(q.uboScratch);me.fill(0);let Ae=1;if(Z){Ae=0;for(let pe=-Q;pe<=Q;pe++){const Se=Math.exp(-.5*pe*pe/(v.sigma*v.sigma));me[4+pe+Q]=Se,Ae+=Se}}else me[4]=1;re[1]=Q,me[2]=Ae,re[0]=0,me[3]=1,e.queue.writeBuffer(q.uboX,0,q.uboScratch),re[0]=1,e.queue.writeBuffer(q.uboY,0,q.uboScratch),re[0]=2,me[3]=v.supportPower,e.queue.writeBuffer(q.uboZ,0,q.uboScratch),q.lastBlurKey=J}{const re=L.beginComputePass();re.setPipeline(q.pUnpack),re.setBindGroup(0,q.bgUnpack0),re.dispatchWorkgroups(256,256,1),re.end(),I.push("postprocess");const me=L.beginComputePass();me.setPipeline(q.pUnpack),me.setBindGroup(0,q.bgUnpack1),me.dispatchWorkgroups(256,256,1),me.end(),I.push("postprocess")}R&&(e.queue.submit([L.finish()]),await e.queue.onSubmittedWorkDone(),oe&&oe(.992,""),await co(),L=e.createCommandEncoder());const ue=!!Y?.gpuNativeOutput;for(let re=0;re<3;re++){const me=q.tissues[re];if(Z){const pe=L.beginComputePass();pe.setPipeline(q.pBlurAxis),pe.setBindGroup(0,me.bgBlurX),pe.dispatchWorkgroups(4,64,N),pe.end(),I.push("postprocess");const Se=L.beginComputePass();Se.setPipeline(q.pBlurAxis),Se.setBindGroup(0,me.bgBlurY),Se.dispatchWorkgroups(4,64,N),Se.end(),I.push("postprocess")}const Ae=L.beginComputePass();if(Ae.setPipeline(q.pBlurZGate),Ae.setBindGroup(0,me.bgBlurZ),Ae.dispatchWorkgroups(4,64,N),Ae.end(),I.push("postprocess"),ue){const pe=L.beginComputePass();pe.setPipeline(q.pTransposeF32),pe.setBindGroup(0,me.bgTranspose),pe.dispatchWorkgroups(8,N,8),pe.end(),I.push("postprocess")}else re<2&&L.copyBufferToBuffer(i,0,me.buf,0,r)}const ne=ue?[b.y0,b.y1,b.b]:[b.y0,b.y1,i];L.copyBufferToBuffer(ne[0],0,a,0,r),e.queue.submit([L.finish()]),await a.mapAsync(GPUMapMode.READ);const ge=new Float32Array(a.getMappedRange()).slice();a.unmap();const _e=async re=>{const me=e.createCommandEncoder();me.copyBufferToBuffer(re,0,a,0,r),e.queue.submit([me.finish()]),await a.mapAsync(GPUMapMode.READ);const Ae=new Float32Array(a.getMappedRange()).slice();return a.unmap(),Ae},xe=await _e(ne[1]),fe=await _e(ne[2]);return R&&oe&&oe(1,""),[ge,xe,fe]}j[0]=f.clsVec4Off,j[1]=f.clsBiasOff,j[2]=C.clsSkipped?0:1,j[3]=0,e.queue.writeBuffer(m,0,j);{const q=L.beginComputePass();q.setPipeline(u.pipe),q.setBindGroup(0,p),H>0&&q.dispatchWorkgroups(1,C.clsSkipped?1:64,H),q.end(),I.push("classify"),L.copyBufferToBuffer(i,0,a,0,r)}e.queue.submit([L.finish()]),await a.mapAsync(GPUMapMode.READ);const ce=1/65535,D=new Uint16Array(a.getMappedRange()),te=new Float32Array(n),V=new Float32Array(n);for(let q=0;q<n;q++)te[q]=D[q*2]*ce,V[q]=D[q*2+1]*ce;a.unmap(),j[3]=1,e.queue.writeBuffer(m,0,j);const ie=e.createCommandEncoder();C.clsSkipped&&ie.clearBuffer(i,0,r);const le=ie.beginComputePass();le.setPipeline(u.pipe),le.setBindGroup(0,p),H>0&&le.dispatchWorkgroups(1,C.clsSkipped?1:64,H),le.end(),I.push("classify"),ie.copyBufferToBuffer(i,0,a,0,r),e.queue.submit([ie.finish()]),await a.mapAsync(GPUMapMode.READ);const ee=new Uint16Array(a.getMappedRange()),X=new Float32Array(n),se=new Float32Array(n);for(let q=0;q<n;q++)X[q]=ee[q*2]*ce,se[q]=ee[q*2+1]*ce;a.unmap();const T=hi([te,V,X],se,[N,N,N],d);return Y?.gpuNativeOutput?T.map(q=>Es(q,[N,N,N],[2,1,0])):T}return{prepareInput:U,finishAndReadback:E,warmupIoPipelines:O,dispose:F}}function So(e,t){if(e==="sg32")return{decls:"",entryArgs:"",add:s=>`subgroupAdd(${s})`,min:s=>`subgroupMin(${s})`,max:s=>`subgroupMax(${s})`};const n=(s,o)=>{const i=c=>s==="+"?`  x = x + subgroupShuffleXor(x, ${c}u);`:`  x = ${s}(x, subgroupShuffleXor(x, ${c}u));`;return e==="sg64"?`fn ${o}(v : f32) -> f32 {
  var x = v;
${i(16)}
${i(8)}
${i(4)}
${i(2)}
${i(1)}
  return x;
}
`:`fn ${o}(v : f32, sg_size : u32) -> f32 {
  if (sg_size == 32u) { return ${s==="+"?"subgroupAdd":s==="min"?"subgroupMin":"subgroupMax"}(v); }
  var x = v;
${i(16)}
${i(8)}
${i(4)}
${i(2)}
${i(1)}
  return x;
}
`},r=(t==="none"?"":n("+","sg32_add"))+n("min","sg32_min")+n("max","sg32_max");return e==="sg64"?{decls:r,entryArgs:"",add:s=>`sg32_add(${s})`,min:s=>`sg32_min(${s})`,max:s=>`sg32_max(${s})`}:{decls:r,entryArgs:`,
             @builtin(subgroup_size) sg_size : u32`,add:s=>`sg32_add(${s}, sg_size)`,min:s=>`sg32_min(${s}, sg_size)`,max:s=>`sg32_max(${s}, sg_size)`}}function Po({V4:e,sw:t,norm:n,writeMomFn:r,momParams:s,momArgs:o}){const i=n==="none",a=i?"vec2<f32>":"vec4<f32>",c=i?`struct Sg32PackOut {
  q : u32,
  mv : vec4<f32>,
};
fn sg32_pack1(a : ${e}) -> Sg32PackOut {
  let f = vec4<f32>(a${t});
  let mn = subgroupMin(min(min(f.x, f.y), min(f.z, f.w)));
  let mx = subgroupMax(max(max(f.x, f.y), max(f.z, f.w)));
  let sp = mx - mn;
  return Sg32PackOut(
    pack4x8unorm((f - vec4<f32>(mn)) * select(0.0, 1.0 / sp, sp > 1e-7)),
    vec4<f32>(0.0, 0.0, mn, sp)
  );
}
`:`struct Sg32PackOut {
  q : u32,
  mv : vec4<f32>,
};
fn sg32_pack1(a : ${e}) -> Sg32PackOut {
  let f = vec4<f32>(a${t});
  let s = subgroupAdd(f.x + f.y + f.z + f.w);
  let q = subgroupAdd(dot(f, f));
  let mn = subgroupMin(min(min(f.x, f.y), min(f.z, f.w)));
  let mx = subgroupMax(max(max(f.x, f.y), max(f.z, f.w)));
  let sp = mx - mn;
  return Sg32PackOut(
    pack4x8unorm((f - vec4<f32>(mn)) * select(0.0, 1.0 / sp, sp > 1e-7)),
    vec4<f32>(s, q, mn, sp)
  );
}
`,l=i?`fn sg_sub_reduce(a : ${e}) -> vec2<f32> {
  let f = vec4<f32>(a${t});
  let mn = subgroupMin(min(min(f.x, f.y), min(f.z, f.w)));
  let mx = subgroupMax(max(max(f.x, f.y), max(f.z, f.w)));
  return vec2<f32>(mn, mx);
}
`:`fn sg_sub_reduce(a : ${e}) -> vec4<f32> {
  let f = vec4<f32>(a${t});
  let s = subgroupAdd(f.x + f.y + f.z + f.w);
  let q = subgroupAdd(dot(f, f));
  let mn = subgroupMin(min(min(f.x, f.y), min(f.z, f.w)));
  let mx = subgroupMax(max(max(f.x, f.y), max(f.z, f.w)));
  return vec4<f32>(s, q, mn, mx);
}
`,u=i?`      let p0 = sh_sg[rb];
      let p1 = sh_sg[rb + 1u];
      var rmn = min(p0.x, p1.x);
      var rmx = max(p0.y, p1.y);
      if (sg_size == 8u) {
        let p2 = sh_sg[rb + 2u];
        let p3 = sh_sg[rb + 3u];
        rmn = min(rmn, min(p2.x, p3.x));
        rmx = max(rmx, max(p2.y, p3.y));
      }
      let sp = rmx - rmn;
      sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
      write_mom(c_base + slane, vec4<f32>(0.0, 0.0, rmn, sp), ${o});`:`      let p0 = sh_sg[rb];
      let p1 = sh_sg[rb + 1u];
      var rs = p0.x + p1.x;
      var rq = p0.y + p1.y;
      var rmn = min(p0.z, p1.z);
      var rmx = max(p0.w, p1.w);
      if (sg_size == 8u) {
        let p2 = sh_sg[rb + 2u];
        let p3 = sh_sg[rb + 3u];
        rs += p2.x + p3.x;
        rq += p2.y + p3.y;
        rmn = min(rmn, min(p2.z, p3.z));
        rmx = max(rmx, max(p2.w, p3.w));
      }
      let sp = rmx - rmn;
      sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
      write_mom(c_base + slane, vec4<f32>(rs, rq, rmn, sp), ${o});`;return`var<workgroup> sh_sg  : array<${a}, 128>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
${r}${c}${l}fn reduce_pack4_sg(
  a0 : ${e}, a1 : ${e}, a2 : ${e}, a3 : ${e},
  h : u32, slane : u32, sg_size : u32, sg_id : u32,
  c_base : u32, c_lane : u32, ep_mv : ptr<function, vec4<f32>>, ${s}
) -> vec4<u32> {
  var out_q : vec4<u32>;
  if (sg_size == 32u) {
    let p0 = sg32_pack1(a0);
    let p1 = sg32_pack1(a1);
    let p2 = sg32_pack1(a2);
    let p3 = sg32_pack1(a3);
    var mv = *ep_mv;
    mv = select(mv, p0.mv, slane == c_lane + 0u);
    mv = select(mv, p1.mv, slane == c_lane + 1u);
    mv = select(mv, p2.mv, slane == c_lane + 2u);
    mv = select(mv, p3.mv, slane == c_lane + 3u);
    *ep_mv = mv;
    out_q = vec4<u32>(p0.q, p1.q, p2.q, p3.q);
  } else {
    let b0 = (h * 4u) * 4u + (slane / sg_size);
    let s0 = sg_sub_reduce(a0);
    let s1 = sg_sub_reduce(a1);
    let s2 = sg_sub_reduce(a2);
    let s3 = sg_sub_reduce(a3);
    if (sg_id == 0u) {
      sh_sg[b0 + 0u] = s0;
      sh_sg[b0 + 4u] = s1;
      sh_sg[b0 + 8u] = s2;
      sh_sg[b0 + 12u] = s3;
    }
    workgroupBarrier();
    if (slane < 4u) {
      let rb = (h * 4u + slane) * 4u;
${u}
    }
    workgroupBarrier();
    let r0 = sh_res[h * 4u + 0u];
    let r1 = sh_res[h * 4u + 1u];
    let r2 = sh_res[h * 4u + 2u];
    let r3 = sh_res[h * 4u + 3u];
    out_q = vec4<u32>(
      pack4x8unorm((vec4<f32>(a0${t}) - vec4<f32>(r0.x)) * r0.y),
      pack4x8unorm((vec4<f32>(a1${t}) - vec4<f32>(r1.x)) * r1.y),
      pack4x8unorm((vec4<f32>(a2${t}) - vec4<f32>(r2.x)) * r2.y),
      pack4x8unorm((vec4<f32>(a3${t}) - vec4<f32>(r3.x)) * r3.y)
    );
  }
  return out_q;
}
`}function Li(e){const{cs:t,chan:n,nclass:r,clsK4:s,dilations:o,activation:i,norm:a,hasF16:c,subgroupMode:l="none",splitHalves:u,probCfg:p,chunkableStd:m=!1}=e,f=t/4,d=u?t/2:t,v=d*wt,$=d*kt,b=9*t*3*f,y=b,M=b+f,_=c&&f%2===0&&M*8<=65536,w=Mo(i),h=c?`enable f16;
`:"",g=c&&l!=="none",x=g?`enable subgroups;
`:"",z=c?"f16":"f32",S=c?"h":"f",k=`vec4<${z}>`,B=c?256:255,A=E=>{const L=E?".xzyw":"",C=(R,oe,H)=>u&&oe>=d?`y8_1[${R} + ${(oe-d)*kt}u] = ${H};`:`y8_0[${R} + ${oe*kt}u] = ${H};`;if(g&&(l==="sg32"||l==="sg64"||l==="sg32_64")){const R=So(l,a);return{decls:R.decls,entryArgs:R.entryArgs,localHeader:"",emit:({accVar:oe,cStart:H,cEnd:ce,hrExpr:D,yRowExpr:te,momMode:V,writeY8Expr:ie="true"})=>{const le=ce-H,ee=Math.ceil(le/32),X=ie==="true";let se=at(ee,T=>`  var ep_mv_${T} = vec4<f32>(0.0);
`);X||(se+=`  let ep_write_y8 = ${ie};
`),se+=at(le,T=>{const q=H+T,J=Math.floor(T/32),Z=T&31,Q=C(te,q,"pack4x8unorm((f - vec4<f32>(lmn)) * inv)"),ue=X?`    ${Q}`:`    if (ep_write_y8) {
      ${Q}
    }`;return a==="none"?`  {
    let f = vec4<f32>(${oe}.v_${T}${L});
    let lmn = ${R.min("min(min(f.x, f.y), min(f.z, f.w))")};
    let lmx = ${R.max("max(max(f.x, f.y), max(f.z, f.w))")};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${ue}
    ep_mv_${J} = select(ep_mv_${J}, vec4<f32>(0.0, 0.0, lmn, sp), slane == ${Z}u);
  }
`:`  {
    let f = vec4<f32>(${oe}.v_${T}${L});
    let ls = ${R.add("f.x + f.y + f.z + f.w")};
    let lq = ${R.add("dot(f, f)")};
    let lmn = ${R.min("min(min(f.x, f.y), min(f.z, f.w))")};
    let lmx = ${R.max("max(max(f.x, f.y), max(f.z, f.w))")};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${ue}
    ep_mv_${J} = select(ep_mv_${J}, vec4<f32>(ls, lq, lmn, sp), slane == ${Z}u);
  }
`});for(let T=0;T<ee;T++){const q=H+T*32,J=Math.min(32,le-T*32),Z=V==="ext_and_main"?`mom_ext[(${D}) * ${t}u + ep_c] = ep_mv_${T};
    mom_main[(row_idx * 2u + sg) * ${t}u + ep_c] = ep_mv_${T};`:V==="ext_only"?`mom_ext[(${D}) * ${t}u + ep_c] = ep_mv_${T};`:`mom_main[(${D}) * ${t}u + ep_c] = ep_mv_${T};`;se+=`  if (slane < ${J}u) {
    let ep_c = ${q}u + slane;
    ${Z}
  }
`}return se}}}if(g&&l==="sg_small")return{decls:Po({V4:k,sw:L,norm:a,writeMomFn:`fn write_mom(c_out : u32, mv : vec4<f32>, ext_off : u32, main_off : u32, mom_mode : u32) {
  if (mom_mode == 0u) {
    mom_main[main_off + c_out] = mv;
  } else if (mom_mode == 1u) {
    mom_ext[ext_off + c_out] = mv;
    mom_main[main_off + c_out] = mv;
  } else {
    mom_ext[ext_off + c_out] = mv;
  }
}
`,momParams:"ext_off : u32, main_off : u32, mom_mode : u32",momArgs:"ext_off, main_off, mom_mode"}),entryArgs:`,
             @builtin(subgroup_size) sg_size : u32,
             @builtin(subgroup_invocation_id) sg_id : u32`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:H,cStart:ce,cEnd:D,hrExpr:te,yRowExpr:V,momMode:ie,writeY8Expr:le="true"})=>{const ee=D-ce,X=Math.ceil(ee/32),se=le==="true",T=ie==="ext_and_main"?"1u":ie==="ext_only"?"2u":"0u",q=ie==="main"?"0u":`(${te}) * ${t}u`,J=ie==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let Z=`  let ep_ext_off = ${q};
  let ep_main_off = ${J};
`;Z+=at(X,Q=>`  var ep_mv_${Q} = vec4<f32>(0.0);
`),se||(Z+=`  let ep_write_y8 = ${le};
`);for(let Q=0;Q<ee;Q+=4){const ue=ce+Q,ne=Math.floor(Q/32),ge=Q&31,_e=`      ${C(V,ue,"qw.x")}
      ${C(V,ue+1,"qw.y")}
      ${C(V,ue+2,"qw.z")}
      ${C(V,ue+3,"qw.w")}`,xe=se?_e.replace(/^ {6}/gm,"    "):`    if (ep_write_y8) {
${_e}
    }`;Z+=`  {
    let qw = reduce_pack4_sg(${H}.v_${Q}, ${H}.v_${Q+1}, ${H}.v_${Q+2}, ${H}.v_${Q+3}, h, slane, sg_size, sg_id, ${ue}u, ${ge}u, &ep_mv_${ne}, ep_ext_off, ep_main_off, ${T});
${xe}
  }
`}for(let Q=0;Q<X;Q++){const ue=ce+Q*32,ne=Math.min(32,ee-Q*32);Z+=`  if (sg_size == 32u && slane < ${ne}u) {
    write_mom(${ue}u + slane, ep_mv_${Q}, ep_ext_off, ep_main_off, ${T});
  }
`}return Z}};const I=`    let c_out = c_base + slane;
    if (mom_mode == 0u) {
      mom_main[main_off + c_out] = mv;
    } else if (mom_mode == 1u) {
      mom_ext[ext_off + c_out] = mv;
      mom_main[main_off + c_out] = mv;
    } else {
      mom_ext[ext_off + c_out] = mv;
    }`;if(a==="none"&&c){const R=at(31,H=>`    {
      let m = sh_mm[rb + ${H+1}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${k}, a1 : ${k}, a2 : ${k}, a3 : ${k},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec4<u32> {
  let b0 = (h * 4u) * 32u + slane;
  sh_mm[b0]       = vec_mm16(a0);
  sh_mm[b0 + 32u] = vec_mm16(a1);
  sh_mm[b0 + 64u] = vec_mm16(a2);
  sh_mm[b0 + 96u] = vec_mm16(a3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    let m0 = sh_mm[rb];
    var rmn : f16 = m0.x;
    var rmx : f16 = m0.y;
${R}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, fmn, sp);
${I}
  }
  workgroupBarrier();
  let f0 = vec4<f32>(a0${L});
  let f1 = vec4<f32>(a1${L});
  let f2 = vec4<f32>(a2${L});
  let f3 = vec4<f32>(a3${L});
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:H,cStart:ce,cEnd:D,hrExpr:te,yRowExpr:V,momMode:ie,writeY8Expr:le="true"})=>{const ee=ie==="ext_and_main"?"1u":ie==="ext_only"?"2u":"0u",X=ie==="main"?"0u":`(${te}) * ${t}u`,se=ie==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let T=`  let ep_ext_off = ${X};
  let ep_main_off = ${se};
`;for(let q=0;q<D-ce;q+=4){const J=ce+q;T+=`  {
    let qw = reduce_pack4(${H}.v_${q}, ${H}.v_${q+1}, ${H}.v_${q+2}, ${H}.v_${q+3}, h, slane, ${J}u, ep_ext_off, ep_main_off, ${ee});
    if (${le}) {
      ${C(V,J,"qw.x")}
      ${C(V,J+1,"qw.y")}
      ${C(V,J+2,"qw.z")}
      ${C(V,J+3,"qw.w")}
    }
  }
`}return T}}}if(a==="none"){const R=at(32,H=>`    {
      let m = sh_mm[rb + ${H}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f32>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack4(
  a0 : ${k}, a1 : ${k}, a2 : ${k}, a3 : ${k},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${L});
  let f1 = vec4<f32>(a1${L});
  let f2 = vec4<f32>(a2${L});
  let f3 = vec4<f32>(a3${L});
  let b0 = (h * 4u) * 32u + slane;
  sh_mm[b0]       = vec_mm(f0);
  sh_mm[b0 + 32u] = vec_mm(f1);
  sh_mm[b0 + 64u] = vec_mm(f2);
  sh_mm[b0 + 96u] = vec_mm(f3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    var rmn : f32 = 3.0e38;
    var rmx : f32 = -3.0e38;
${R}    let sp = rmx - rmn;
    sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, rmn, sp);
${I}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:H,cStart:ce,cEnd:D,hrExpr:te,yRowExpr:V,momMode:ie,writeY8Expr:le="true"})=>{const ee=ie==="ext_and_main"?"1u":ie==="ext_only"?"2u":"0u",X=ie==="main"?"0u":`(${te}) * ${t}u`,se=ie==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let T=`  let ep_ext_off = ${X};
  let ep_main_off = ${se};
`;for(let q=0;q<D-ce;q+=4){const J=ce+q;T+=`  {
    let qw = reduce_pack4(${H}.v_${q}, ${H}.v_${q+1}, ${H}.v_${q+2}, ${H}.v_${q+3}, h, slane, ${J}u, ep_ext_off, ep_main_off, ${ee});
    if (${le}) {
      ${C(V,J,"qw.x")}
      ${C(V,J+1,"qw.y")}
      ${C(V,J+2,"qw.z")}
      ${C(V,J+3,"qw.w")}
    }
  }
`}return T}}}if(c){const R=at(31,H=>{const ce=H+1;return`    {
      let s = sh_sq[rb + ${ce}u];
      let m = sh_mm[rb + ${ce}u];
      rs += s.x;
      rq += s.y;
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`});return{decls:`var<workgroup> sh_sq  : array<vec2<f32>, 1024>;
var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${k}, a1 : ${k}, a2 : ${k}, a3 : ${k},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${L});
  let f1 = vec4<f32>(a1${L});
  let f2 = vec4<f32>(a2${L});
  let f3 = vec4<f32>(a3${L});
  let b0 = (h * 4u) * 32u + slane;
  sh_sq[b0]       = vec2<f32>(f0.x + f0.y + f0.z + f0.w, dot(f0, f0));
  sh_sq[b0 + 32u] = vec2<f32>(f1.x + f1.y + f1.z + f1.w, dot(f1, f1));
  sh_sq[b0 + 64u] = vec2<f32>(f2.x + f2.y + f2.z + f2.w, dot(f2, f2));
  sh_sq[b0 + 96u] = vec2<f32>(f3.x + f3.y + f3.z + f3.w, dot(f3, f3));
  sh_mm[b0]       = vec_mm16(a0);
  sh_mm[b0 + 32u] = vec_mm16(a1);
  sh_mm[b0 + 64u] = vec_mm16(a2);
  sh_mm[b0 + 96u] = vec_mm16(a3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    let s0 = sh_sq[rb];
    let m0 = sh_mm[rb];
    var rs : f32 = s0.x;
    var rq : f32 = s0.y;
    var rmn : f16 = m0.x;
    var rmx : f16 = m0.y;
${R}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, fmn, sp);
${I}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:H,cStart:ce,cEnd:D,hrExpr:te,yRowExpr:V,momMode:ie,writeY8Expr:le="true"})=>{const ee=ie==="ext_and_main"?"1u":ie==="ext_only"?"2u":"0u",X=ie==="main"?"0u":`(${te}) * ${t}u`,se=ie==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let T=`  let ep_ext_off = ${X};
  let ep_main_off = ${se};
`;for(let q=0;q<D-ce;q+=4){const J=ce+q;T+=`  {
    let qw = reduce_pack4(${H}.v_${q}, ${H}.v_${q+1}, ${H}.v_${q+2}, ${H}.v_${q+3}, h, slane, ${J}u, ep_ext_off, ep_main_off, ${ee});
    if (${le}) {
      ${C(V,J,"qw.x")}
      ${C(V,J+1,"qw.y")}
      ${C(V,J+2,"qw.z")}
      ${C(V,J+3,"qw.w")}
    }
  }
`}return T}}}const j=at(32,R=>`    {
      let s = sh_sq[rb + ${R}u];
      let m = sh_mm[rb + ${R}u];
      rs += s.x;
      rq += s.y;
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_sq  : array<vec2<f32>, 512>;
var<workgroup> sh_mm  : array<vec2<f32>, 512>;
var<workgroup> sh_res : array<vec2<f32>, 16>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack2(
  a0 : ${k}, a1 : ${k},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec2<u32> {
  let f0 = vec4<f32>(a0${L});
  let f1 = vec4<f32>(a1${L});
  let b0 = (h * 2u) * 32u + slane;
  sh_sq[b0]       = vec2<f32>(f0.x + f0.y + f0.z + f0.w, dot(f0, f0));
  sh_sq[b0 + 32u] = vec2<f32>(f1.x + f1.y + f1.z + f1.w, dot(f1, f1));
  sh_mm[b0]       = vec_mm(f0);
  sh_mm[b0 + 32u] = vec_mm(f1);
  workgroupBarrier();
  if (slane < 2u) {
    let rb = (h * 2u + slane) * 32u;
    var rs : f32 = 0.0;
    var rq : f32 = 0.0;
    var rmn : f32 = 3.0e38;
    var rmx : f32 = -3.0e38;
${j}    let sp = rmx - rmn;
    sh_res[h * 2u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, rmn, sp);
${I}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 2u + 0u];
  let r1 = sh_res[h * 2u + 1u];
  return vec2<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:R,cStart:oe,cEnd:H,hrExpr:ce,yRowExpr:D,momMode:te,writeY8Expr:V="true"})=>{const ie=te==="ext_and_main"?"1u":te==="ext_only"?"2u":"0u",le=te==="main"?"0u":`(${ce}) * ${t}u`,ee=te==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let X=`  let ep_ext_off = ${le};
  let ep_main_off = ${ee};
`;for(let se=0;se<H-oe;se+=2){const T=oe+se;X+=`  {
    let qw = reduce_pack2(${R}.v_${se}, ${R}.v_${se+1}, h, slane, ${T}u, ep_ext_off, ep_main_off, ${ie});
    if (${V}) {
      ${C(D,T,"qw.x")}
      ${C(D,T+1,"qw.y")}
    }
  }
`}return X}}},W=()=>`
@group(0) @binding(0) var<storage, read_write> act0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act1 : array<u32>;
@compute @workgroup_size(${wt}, 1, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let row_base = (wid.z * 256u + wid.y) * ${v}u + lid.x;
  let val = ${w.uZeroWord}u;
  for (var c : u32 = 0u; c < ${d}u; c = c + 1u) {
    let idx = row_base + c * ${wt}u;
    act0[idx] = val;
    ${u?"act1[idx] = val;":""}
  }
}`,K=o[0];return{initActWgsl:W,conv0Wgsl:()=>{const E=!c&&u,L=A(!1),C=(ce,D)=>{const te=ce/4,V=D/4;return at(V-te,ie=>{const le=te+ie,ee=le*4;return`          {
            let w0 = w16_4[wb + ${le}u];
            let w1 = w16_4[wb + ${f+le}u];
            let w2 = w16_4[wb + ${2*f+le}u];
            a_${ee}     = fma(vn, ${k}(w0.x), fma(vc, ${k}(w1.x), fma(vp, ${k}(w2.x), a_${ee})));
            a_${ee+1} = fma(vn, ${k}(w0.y), fma(vc, ${k}(w1.y), fma(vp, ${k}(w2.y), a_${ee+1})));
            a_${ee+2} = fma(vn, ${k}(w0.z), fma(vc, ${k}(w1.z), fma(vp, ${k}(w2.z), a_${ee+2})));
            a_${ee+3} = fma(vn, ${k}(w0.w), fma(vc, ${k}(w1.w), fma(vp, ${k}(w2.w), a_${ee+3})));
          }
`})},I=Math.floor(K/4),j=K%4;let Y="";j===0?Y=`
        let vn = inp_4[base - ${I}u];
        let vc = inp_4[base];
        let vp = inp_4[base + ${I}u];`:I===0&&j===1?Y=`
        let vL = inp_4[base - 1u];
        let vc = inp_4[base];
        let vR = inp_4[base + 1u];
        let vn = ${k}(vL.w, vc.xyz);
        let vp = ${k}(vc.yzw, vR.x);`:j===1?Y=`
        let vL = inp_4[base - ${I+1}u];
        let vN = inp_4[base - ${I}u];
        let vc = inp_4[base];
        let vP = inp_4[base + ${I}u];
        let vR = inp_4[base + ${I+1}u];
        let vn = ${k}(vL.w, vN.xyz);
        let vp = ${k}(vP.yzw, vR.x);`:j===2?Y=`
        let vL = inp_4[base - ${I+1}u];
        let vN = ${I===0?"inp_4[base]":`inp_4[base - ${I}u]`};
        let vc = ${I===0?"vN":"inp_4[base]"};
        let vP = ${I===0?"vN":`inp_4[base + ${I}u]`};
        let vR = inp_4[base + ${I+1}u];
        let vn = ${k}(vL.zw, vN.xy);
        let vp = ${k}(vP.zw, vR.xy);`:Y=`
        let vL = inp_4[base - ${I+1}u];
        let vN = ${I===0?"inp_4[base]":`inp_4[base - ${I}u]`};
        let vc = ${I===0?"vN":"inp_4[base]"};
        let vP = ${I===0?"vN":`inp_4[base + ${I}u]`};
        let vR = inp_4[base + ${I+1}u];
        let vn = ${k}(vL.yzw, vN.x);
        let vp = ${k}(vP.w, vR.xyz);`;const R=(ce,D,te,V)=>{const ie=V-te,le=at(ie,se=>`  v_${se} : ${k},
`),ee=at(ie,se=>{const T=te+se;return a==="none"?`  var a_${T} = ${k}(${z}(qmeta[${3*t+T}u]));
`:`  var a_${T} = ${k}(0.0${S});
`}),X=Array.from({length:ie},(se,T)=>`a_${te+T}`).join(", ");return`struct ${D} {
${le}};
fn ${ce}(y : i32, z : i32, x_pad : u32) -> ${D} {
${ee}  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * ${K};
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * ${K};
      if ((u32(sz) | u32(sy)) < 256u) {
        let base = (u32(sz) * 256u + u32(sy)) * ${wt}u + x_pad;
${Y}
        let wb = tap_yz * ${3*f}u;
${C(te,V)}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${D}(${X});
}
`},oe=(ce,D,te,V,ie)=>{const le=ie?`  let y = i32(p0.bg_y0 + lid.y);
  let z = i32(p0.bg_z0);`:`  var y : i32;
  var z : i32;
  if (p0.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(wid.z);
  } else {
    let pk = strips0[wid.z];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`,ee=ie?"lid.y * 2u + sg":"row_idx * 2u + sg";return`
@compute @workgroup_size(256, 1, 1)
fn ${ce}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${L.entryArgs||""}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let sg = lid.x >> 5u;
  let slane = lid.x & 31u;
${L.localHeader}  let x_pad = lid.x + ${Ht}u;
${le}
  let acc = ${D}(y, z, x_pad);
  let row_idx = u32(z) * 256u + u32(y);
  let y_row_base = row_idx * ${$}u + lid.x;
${L.emit({accVar:"acc",cStart:te,cEnd:V,hrExpr:ee,yRowExpr:"y_row_base",momMode:ie?"ext_only":"main"})}}`},H=E?R("run_conv0_lo","Conv0AccLo",0,d)+R("run_conv0_hi","Conv0AccHi",d,t)+oe("main_lo","run_conv0_lo",0,d,!1)+oe("main_hi","run_conv0_hi",d,t,!1)+oe("main_bg_lo","run_conv0_lo",0,d,!0)+oe("main_bg_hi","run_conv0_hi",d,t,!0):R("run_conv0","Conv0Acc",0,t)+oe("main","run_conv0",0,t,!1)+oe("main_bg","run_conv0",0,t,!0);return`${h}${x}
struct Params0 {
  is_full : u32,
  bg_y0 : u32,
  bg_z0 : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> inp_4 : array<${k}>;
@group(0) @binding(1) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(3) var<storage, read> w16_4 : array<${k}>;
@group(0) @binding(4) var<storage, read> qmeta : array<f32>;
@group(0) @binding(5) var<storage, read_write> mom_main : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read_write> mom_ext : array<vec4<f32>>;
@group(0) @binding(7) var<storage, read> strips0 : array<u32>;
@group(0) @binding(8) var<uniform> p0 : Params0;
${L.decls}${H}`},prepWgsl:()=>`${h}
${fn(i)}
struct PrepParams {
  meta_off : u32,
  next_w_vec4_off : u32,
  next_meta_off : u32,
  has_next : u32,
  is_first : u32,
  is_full : u32,
  n_main_strips : u32,
  n_ext_hr : u32,
  ext_weight : f32,
  pad0 : u32,
  pad1 : u32,
  pad2 : u32,
};
@group(0) @binding(0) var<storage, read> w16_4 : array<${k}>;
@group(0) @binding(1) var<storage, read> qmeta : array<f32>;
@group(0) @binding(2) var<storage, read_write> mom_main : array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> mom_ext : array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> mom_stats : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read_write> w_eff : array<${k}>;
@group(0) @binding(6) var<storage, read> main_strips : array<u32>;
@group(0) @binding(7) var<uniform> pp : PrepParams;

${a==="gn"?`var<workgroup> fin_s  : array<f32, 256>;
var<workgroup> fin_q  : array<f32, 256>;
var<workgroup> fin_es : array<f32, 256>;
var<workgroup> fin_eq : array<f32, 256>;
`:""}var<workgroup> fin_mn : array<f32, 256>;
var<workgroup> fin_mx : array<f32, 256>;

@compute @workgroup_size(256, 1, 1)
fn moments_finish(@builtin(local_invocation_index) lid : u32,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let c = wid.x;
${a==="gn"?`  var s : f32 = 0.0;
  var q : f32 = 0.0;
  var es : f32 = 0.0;
  var eq : f32 = 0.0;
`:""}  var mn : f32 = 3.0e38;
  var mx : f32 = -3.0e38;
  if (pp.is_full != 0u) {
    for (var hr : u32 = lid; hr < ${Xn}u; hr = hr + 256u) {
      let v = mom_main[hr * ${t}u + c];
${a==="gn"?`      s  += v.x;
      q  += v.y;
`:""}      mn  = min(mn, v.z);
      mx  = max(mx, v.z + v.w);
    }
  } else {
    for (var si : u32 = lid; si < pp.n_main_strips; si = si + 256u) {
      let pk = main_strips[si];
      let base_hr = ((pk >> 8u) * 256u + (pk & 255u) * 4u) * 2u;
      for (var h : u32 = 0u; h < 8u; h = h + 1u) {
        let v = mom_main[(base_hr + h) * ${t}u + c];
${a==="gn"?`        s  += v.x;
        q  += v.y;
`:""}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
    if (pp.is_first != 0u) {
      mn = min(mn, 0.0);
      mx = max(mx, 0.0);
    } else if (pp.n_ext_hr > 0u) {
      for (var e : u32 = lid; e < pp.n_ext_hr; e = e + 256u) {
        let v = mom_ext[e * ${t}u + c];
${a==="gn"?`        es += v.x;
        eq += v.y;
`:""}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
  }
${a==="gn"?`  fin_s[lid]  = s;
  fin_q[lid]  = q;
  fin_es[lid] = es;
  fin_eq[lid] = eq;
`:""}  fin_mn[lid] = mn;
  fin_mx[lid] = mx;
  workgroupBarrier();
  for (var stride : u32 = 128u; stride > 0u; stride = stride >> 1u) {
    if (lid < stride) {
${a==="gn"?`      fin_s[lid]  += fin_s[lid + stride];
      fin_q[lid]  += fin_q[lid + stride];
      fin_es[lid] += fin_es[lid + stride];
      fin_eq[lid] += fin_eq[lid + stride];
`:""}      fin_mn[lid]  = min(fin_mn[lid], fin_mn[lid + stride]);
      fin_mx[lid]  = max(fin_mx[lid], fin_mx[lid + stride]);
    }
    workgroupBarrier();
  }
  if (lid == 0u) {
    let mbase = pp.meta_off;
    let gamma = qmeta[mbase + c];
    let beta  = qmeta[mbase + ${t}u + c];
    let eps_base = qmeta[mbase + ${2*t}u + c];
    let q_prev = select(mom_stats[${t*2}u].x, 1.0, pp.is_first != 0u);
    let eff_eps = eps_base / (q_prev * q_prev);
${a==="gn"?`    let total_s = fin_s[0] + pp.ext_weight * fin_es[0];
    let total_q = fin_q[0] + pp.ext_weight * fin_eq[0];
    let mean = total_s / 16777216.0;
    let varr = max(total_q / 16777216.0 - mean * mean, 0.0);
    let inv_std = inverseSqrt(varr + eff_eps);
`:`    let mean : f32 = 0.0;
    let inv_std : f32 = 1.0;
`}    let scale = inv_std * gamma;
    let shift = beta - mean * scale;
    let u_lo = fin_mn[0] * scale + shift;
    let u_hi = fin_mx[0] * scale + shift;
    let vmax = max(0.25, max(act(u_lo), act(u_hi)));
    ${i==="gelu_tanh"?`
    let qs = select(max(vmax / 248.0, 0.1705 / 7.0), 1.0, c >= ${n}u);
    `:i==="relu"?`
    let qs = select(max(vmax / 255.0, 1e-6), 1.0, c >= ${n}u);
    `:`
    let qs = select(max(vmax / 223.0, 1.0 / 32.0), 1.0, c >= ${n}u);
    `}
    let sb = c * 2u;
    mom_stats[sb]      = vec4<f32>(mean, inv_std, qs, 1.0 / qs);
    mom_stats[sb + 1u] = vec4<f32>(scale, shift, 0.0, 0.0);
  }
}

@compute @workgroup_size(256, 1, 1)
fn prep_weff(@builtin(local_invocation_index) lid : u32) {
  if (pp.has_next == 0u) { return; }
  var q_ref : f32 = 1e-6;
  for (var ic : u32 = 0u; ic < ${n}u; ic = ic + 1u) {
    let qs = mom_stats[ic * 2u].z;
    q_ref = max(q_ref, ${B.toFixed(1)} * qs);
  }
  ${a==="none"?"q_ref = 1.0;":""}
  if (lid == 0u) {
    mom_stats[${t*2}u] = vec4<f32>(q_ref, 0.0, 0.0, 0.0);
  }
  let scale_num = ${B.toFixed(1)} / q_ref;
  for (var idx : u32 = lid; idx < ${b}u; idx = idx + 256u) {
    let ic = (idx / ${3*f}u) % ${t}u;
    let qs = mom_stats[ic * 2u].z;
    w_eff[idx] = w16_4[pp.next_w_vec4_off + idx] * ${z}(qs * scale_num);
  }
  if (lid < ${f}u) {
    ${a==="none"?`
    let mb = pp.next_meta_off + ${3*t}u + lid * 4u;
    w_eff[${y}u + lid] = ${k}(${z}(qmeta[mb]), ${z}(qmeta[mb + 1u]), ${z}(qmeta[mb + 2u]), ${z}(qmeta[mb + 3u]));
    `:`
    w_eff[${y}u + lid] = ${k}(0.0${S});
    `}
  }
}`,normWgsl:()=>`${fn(i)}
struct NormParams {
  is_full : u32,
  bg_row : u32,
  halo_off : u32,
  n_halo : u32,
};
@group(0) @binding(0) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read> y8_1 : array<u32>;
@group(0) @binding(4) var<storage, read> mom_main : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read> mom_ext : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read> mom_stats : array<vec4<f32>>;
@group(0) @binding(7) var<storage, read> norm_aux : array<u32>;
@group(0) @binding(8) var<uniform> np : NormParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${Ht}u;
  var y : u32;
  var z : u32;
  if (np.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = wid.z;
  } else {
    let pk = norm_aux[wid.z];
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let row_idx = z * 256u + y;
  let hr = row_idx * 2u + sg;
  let y_base = row_idx * ${$}u + x4;
  let a_base = row_idx * ${v}u + x_pad;
  let mom_base = hr * ${t}u;

  for (var c : u32 = 0u; c < ${d}u; c = c + 1u) {
    let inv_qs = mom_stats[c * 2u].w;
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_main[mom_base + c];
    let yv = unpack4x8unorm(y8_0[y_base + c * ${kt}u]) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_0[a_base + c * ${wt}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${w.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }
  ${u?`
  for (var c : u32 = 0u; c < ${d}u; c = c + 1u) {
    let cg = ${d}u + c;
    let inv_qs = mom_stats[cg * 2u].w;
    let st = mom_stats[cg * 2u + 1u];
    let rm = mom_main[mom_base + cg];
    let yv = unpack4x8unorm(y8_1[y_base + c * ${kt}u]) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_1[a_base + c * ${wt}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${w.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }`:""}
}

@compute @workgroup_size(64, 4, 1)
fn norm_halo_fill(@builtin(local_invocation_id) lid : vec3<u32>,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let idx = wid.y * 4u + lid.y;
  if (idx >= np.n_halo) { return; }
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${Ht}u;
  let y_base = np.bg_row * ${$}u + x4;
  let mom_base = sg * ${t}u;
  let dst_row = norm_aux[np.halo_off + idx];
  let a_base = dst_row * ${v}u + x_pad;

  for (var c : u32 = 0u; c < ${d}u; c = c + 1u) {
    let inv_qs = mom_stats[c * 2u].w;
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_ext[mom_base + c];
    let yv = unpack4x8unorm(y8_0[y_base + c * ${kt}u]) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_0[a_base + c * ${wt}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${w.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }
  ${u?`
  for (var c : u32 = 0u; c < ${d}u; c = c + 1u) {
    let cg = ${d}u + c;
    let inv_qs = mom_stats[cg * 2u].w;
    let st = mom_stats[cg * 2u + 1u];
    let rm = mom_ext[mom_base + cg];
    let yv = unpack4x8unorm(y8_1[y_base + c * ${kt}u]) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_1[a_base + c * ${wt}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${w.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }`:""}
}`,convWgsl:()=>{const E=!c&&u,L=A(c),C=(D,te)=>c?`
          let ${D} = vec4<f16>(vec2<f16>(unpack2x16float(((${te} & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((${te} >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(${w.sterbenzSub});`:`
          let ${D} = unpack4x8unorm(${te}) - vec4<f32>(${w.uZeroFloat});`,I=D=>`
          let uL = ${D}[base - off0];
          let uN = ${D}[base - off1];
          let uC = ${D}[base];
          let uP = ${D}[base + off1];
          let uR = ${D}[base + off0];
          let u_neg = (uL >> sh_l) | (uN << sh_r);
          let u_pos = (uP >> sh_r) | (uR << sh_l);`+C("vn","u_neg")+C("vc","uC")+C("vp","u_pos"),j=(D,te)=>{const V=D/4,ie=te/4;if(_){const le=f/2,ee=f;let X="";for(let se=V;se<ie;se+=2){const T=se*4,q=se/2;X+=`          {
            let wp0 = w_eff_u[wbu + ${q}u];
            let wp1 = w_eff_u[wbu + ${le+q}u];
            let wp2 = w_eff_u[wbu + ${ee+q}u];
            let w0a = u4_lo(wp0);
            let w0b = u4_hi(wp0);
            let w1a = u4_lo(wp1);
            let w1b = u4_hi(wp1);
            let w2a = u4_lo(wp2);
            let w2b = u4_hi(wp2);
            a_${T}     = fma(vn, vec4<f16>(w0a.x), fma(vc, vec4<f16>(w1a.x), fma(vp, vec4<f16>(w2a.x), a_${T})));
            a_${T+1} = fma(vn, vec4<f16>(w0a.y), fma(vc, vec4<f16>(w1a.y), fma(vp, vec4<f16>(w2a.y), a_${T+1})));
            a_${T+2} = fma(vn, vec4<f16>(w0a.z), fma(vc, vec4<f16>(w1a.z), fma(vp, vec4<f16>(w2a.z), a_${T+2})));
            a_${T+3} = fma(vn, vec4<f16>(w0a.w), fma(vc, vec4<f16>(w1a.w), fma(vp, vec4<f16>(w2a.w), a_${T+3})));
            a_${T+4} = fma(vn, vec4<f16>(w0b.x), fma(vc, vec4<f16>(w1b.x), fma(vp, vec4<f16>(w2b.x), a_${T+4})));
            a_${T+5} = fma(vn, vec4<f16>(w0b.y), fma(vc, vec4<f16>(w1b.y), fma(vp, vec4<f16>(w2b.y), a_${T+5})));
            a_${T+6} = fma(vn, vec4<f16>(w0b.z), fma(vc, vec4<f16>(w1b.z), fma(vp, vec4<f16>(w2b.z), a_${T+6})));
            a_${T+7} = fma(vn, vec4<f16>(w0b.w), fma(vc, vec4<f16>(w1b.w), fma(vp, vec4<f16>(w2b.w), a_${T+7})));
          }
`}return X}return at(ie-V,le=>{const ee=V+le,X=ee*4;return`          {
            let w0 = w_eff[wb + ${ee}u];
            let w1 = w_eff[wb + ${f+ee}u];
            let w2 = w_eff[wb + ${2*f+ee}u];
            a_${X}     = fma(vn, ${k}(w0.x), fma(vc, ${k}(w1.x), fma(vp, ${k}(w2.x), a_${X})));
            a_${X+1} = fma(vn, ${k}(w0.y), fma(vc, ${k}(w1.y), fma(vp, ${k}(w2.y), a_${X+1})));
            a_${X+2} = fma(vn, ${k}(w0.z), fma(vc, ${k}(w1.z), fma(vp, ${k}(w2.z), a_${X+2})));
            a_${X+3} = fma(vn, ${k}(w0.w), fma(vc, ${k}(w1.w), fma(vp, ${k}(w2.w), a_${X+3})));
          }
`})},Y=(D,te,V,ie)=>{const le=ie-V,ee=at(le,Z=>`  v_${Z} : ${k},
`),X=at(le,Z=>{const Q=V+Z;if(a==="none"){const ue=Q>>>2,ne=["x","y","z","w"][Q&3];if(_){const ge=y+ue>>>1,_e=y+ue&1?"u4_hi":"u4_lo";return`  var a_${Q} = ${k}(${_e}(w_eff_u[${ge}u]).${ne});
`}return`  var a_${Q} = ${k}(w_eff[${y+ue}u].${ne});
`}return`  var a_${Q} = ${k}(0.0${S});
`}),se=d<=8?`(${d}u + cp.pad0)`:`${d}u`,T=_?`        let wbu_tap = tap_yz * ${t*3*f/2}u;
        for (var ic : u32 = 0u; ic < ${se}; ic = ic + 1u) {
          let base = row_off + ic * ${wt}u;
${I("act8_0")}
          let wbu = wbu_tap + ic * ${3*f/2}u;
${j(V,ie)}
        }`:`        let wb_tap = tap_yz * ${t*3*f}u;
        for (var ic : u32 = 0u; ic < ${se}; ic = ic + 1u) {
          let base = row_off + ic * ${wt}u;
${I("act8_0")}
          let wb = wb_tap + ic * ${3*f}u;
${j(V,ie)}
        }`,q=_?`        for (var ic : u32 = 0u; ic < ${se}; ic = ic + 1u) {
          let base = row_off + ic * ${wt}u;
${I("act8_1")}
          let wbu = wbu_tap + (${d}u + ic) * ${3*f/2}u;
${j(V,ie)}
        }`:`        for (var ic : u32 = 0u; ic < ${se}; ic = ic + 1u) {
          let base = row_off + ic * ${wt}u;
${I("act8_1")}
          let wb = wb_tap + (${d}u + ic) * ${3*f}u;
${j(V,ie)}
        }`,J=Array.from({length:le},(Z,Q)=>`a_${V+Q}`).join(", ");return`struct ${te} {
${ee}};
fn ${D}(y : i32, z : i32, x_pad : u32, dp : u32) -> ${te} {
${X}  let d_step = i32(dp & 63u);
  let off0 = (dp >> 6u) & 15u;
  let off1 = (dp >> 10u) & 15u;
  let sh_r = (dp >> 14u) & 31u;
  let sh_l = (dp >> 19u) & 31u;
  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * d_step;
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * d_step;
      if ((u32(sz) | u32(sy)) < 256u) {
        let row_off = (u32(sz) * 256u + u32(sy)) * ${v}u + x_pad;
${T}
        ${u?q:""}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${te}(${J});
}
`},R=(D,te,V,ie,le)=>{const ee=le?m?`
  let ext_i = cp.ext_base + wid.z;
  let pk = strips[cp.ext_off + ext_i];
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:`
  let pk = strips[cp.ext_off + wid.z];
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:m?`
  var y : i32;
  var z : i32;
  if (cp.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(cp.main_off + wid.z);
  } else {
    let pk = strips[cp.main_off + wid.z];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`:`
  var y : i32;
  var z : i32;
  if (cp.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(wid.z);
  } else {
    let pk = strips[wid.z];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`,X=le?m?"ext_i * 8u + lid.y * 2u + sg":"wid.z * 8u + lid.y * 2u + sg":"row_idx * 2u + sg",se=le?"(((dp >> 24u) & 1u) != 0u)":"true";return`
@compute @workgroup_size(256, 1, 1)
fn ${D}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${L.entryArgs||""}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let slane = x4 & 31u;
${L.localHeader}  let x_pad = x4 + ${Ht}u;
${ee}
  let dp = cp.d_pack;
  let acc = ${te}(y, z, x_pad, dp);
  let row_idx = u32(z) * 256u + u32(y);
  let y_row_base = row_idx * ${$}u + x4;
${L.emit({accVar:"acc",cStart:V,cEnd:ie,hrExpr:X,yRowExpr:"y_row_base",momMode:le?"ext_and_main":"main",writeY8Expr:se})}}`},oe=E?Y("run_conv_lo","ConvAccLo",0,d)+Y("run_conv_hi","ConvAccHi",d,t)+R("main_lo","run_conv_lo",0,d,!1)+R("main_hi","run_conv_hi",d,t,!1)+R("main_ext_lo","run_conv_lo",0,d,!0)+R("main_ext_hi","run_conv_hi",d,t,!0):Y("run_conv","ConvAcc",0,t)+R("main","run_conv",0,t,!1)+R("main_ext","run_conv",0,t,!0),H=_?`fn u4_lo(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.x)), vec2<f16>(unpack2x16float(u.y)));
}
fn u4_hi(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.z)), vec2<f16>(unpack2x16float(u.w)));
}
@group(0) @binding(6) var<uniform> w_eff_u : array<vec4<u32>, ${Math.ceil(M/2)}>;`:`@group(0) @binding(6) var<storage, read> w_eff : array<${k}>;`;return`${h}${x}
${m?`struct ConvParams {
  is_full : u32,
  ext_off : u32,
  d_pack : u32,
  pad0 : u32,
  main_off : u32,
  ext_base : u32,
  pad1 : u32,
  pad2 : u32,
};`:`struct ConvParams {
  is_full : u32,
  ext_off : u32,
  d_pack : u32,
  pad0 : u32,
};`}
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(4) var<storage, read_write> mom_main : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read_write> mom_ext : array<vec4<f32>>;
${H}
@group(0) @binding(7) var<storage, read> strips : array<u32>;
@group(0) @binding(8) var<uniform> cp : ConvParams;
${L.decls}${oe}`},clsWgsl:()=>`${h}
${fn(i)}
struct ClsParams {
  w_vec4_off : u32,
  bias_off : u32,
  is_full : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> y8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> y8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> w16_4 : array<${k}>;
@group(0) @binding(3) var<storage, read> qmeta : array<f32>;
@group(0) @binding(4) var<storage, read> mom_main : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read> mom_stats : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read_write> labels8 : array<u32>;
@group(0) @binding(7) var<storage, read> cls_strips : array<u32>;
@group(0) @binding(8) var<uniform> cp : ClsParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  var y : u32;
  var z : u32;
  if (cp.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = wid.z;
  } else {
    let pk = cls_strips[wid.z];
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let row_idx = z * 256u + y;
  let hr = row_idx * 2u + sg;
  let y_base = row_idx * ${$}u + x4;
  let mom_base = hr * ${t}u;

  var feat : array<${k}, ${n}>;
  for (var c : u32 = 0u; c < ${n}u; c = c + 1u) {
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_main[mom_base + c];
    ${u?`
    let in_hi = c >= ${d}u;
    let c_loc = select(c, c - ${d}u, in_hi);
    let idx4 = y_base + c_loc * ${kt}u;
    let q_word = select(y8_0[idx4], y8_1[idx4], in_hi);
    `:`
    let q_word = y8_0[y_base + c * ${kt}u];
    `}
    let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
    let fv = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    feat[c] = ${k}(fv);
  }

  let w_cls = cp.w_vec4_off;
  let m_cls = cp.bias_off;
${ko({chan:n,clsK4:s,nclass:r,V4:k,suf:S,readBiasStmt:"",biasExpr:E=>`qmeta[m_cls + k_base + ${E}u]`,probCfg:p})}
}`,totalWEffVec4s:M,useUniformWeff:_,csHalf:d,chunkableStd:m,halfPass0:!c&&u,halfPassConv:!c&&u}}function Ii(e){const{cs:t,chan:n,nclass:r,clsK4:s,dilations:o,activation:i,norm:a,hasF16:c,subgroupMode:l="none",numConvs:u,probCfg:p}=e,m=t/4,f=t/2,d=t/4,v=m*wt,$=16384,b=t*kt,M=t*2+4,_=M+Xn*t,w=4*t,h=(u*w+s*4)/4,g=9*t*3*d,x=g,z=g+d,S=c&&d%2===0&&z*8<=65536,k=Mo(i),B=c?`enable f16;
`:"",A=c&&l!=="none",W=A?`enable subgroups;
`:"",K=c?"f16":"f32",G=c?"h":"f",P=`vec4<${K}>`,O=c?256:255,F=D=>{const te=D?".xzyw":"",V=(X,se,T)=>{if(X==="stage_bg")return`stage[s_bg_base + ${se*kt}u] = ${T};`;if(X==="stage")return`stage[s_row_base + ${se*kt}u] = ${T};`;const q=Math.floor(se/m),J=se%m;return`if (use_act) { act8_${q}[a_row_base + ${J*wt}u] = ${T}; } else { stage[s_row_base + ${se*kt}u] = ${T}; }`};if(A&&(l==="sg32"||l==="sg64"||l==="sg32_64")){const X=So(l,a);return{decls:X.decls,entryArgs:X.entryArgs,localHeader:"",emit:({accVar:se,cStart:T,cEnd:q,hrExpr:J,storeMode:Z,momOffExpr:Q,alsoWriteMomMain:ue=!1,writeY8Expr:ne="true"})=>{const ge=q-T,_e=Math.ceil(ge/32),xe=ne==="true";let fe=at(_e,re=>`  var ep_mv_${re} = vec4<f32>(0.0);
`);xe||(fe+=`  let ep_write_y8 = ${ne};
`),fe+=at(ge,re=>{const me=T+re,Ae=Math.floor(re/32),pe=re&31,Se=V(Z,me,"pack4x8unorm((f - vec4<f32>(lmn)) * inv)"),Qe=xe?`    ${Se}`:`    if (ep_write_y8) {
      ${Se}
    }`;return a==="none"?`  {
    let f = vec4<f32>(${se}.v_${re}${te});
    let lmn = ${X.min("min(min(f.x, f.y), min(f.z, f.w))")};
    let lmx = ${X.max("max(max(f.x, f.y), max(f.z, f.w))")};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${Qe}
    ep_mv_${Ae} = select(ep_mv_${Ae}, vec4<f32>(0.0, 0.0, lmn, sp), slane == ${pe}u);
  }
`:`  {
    let f = vec4<f32>(${se}.v_${re}${te});
    let ls = ${X.add("f.x + f.y + f.z + f.w")};
    let lq = ${X.add("dot(f, f)")};
    let lmn = ${X.min("min(min(f.x, f.y), min(f.z, f.w))")};
    let lmx = ${X.max("max(max(f.x, f.y), max(f.z, f.w))")};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${Qe}
    ep_mv_${Ae} = select(ep_mv_${Ae}, vec4<f32>(ls, lq, lmn, sp), slane == ${pe}u);
  }
`});for(let re=0;re<_e;re++){const me=T+re*32,Ae=Math.min(32,ge-re*32);fe+=`  if (slane < ${Ae}u) {
    let ep_c = ${me}u + slane;
    mom[${Q} + (${J}) * ${t}u + ep_c] = ep_mv_${re};
    ${ue?`mom[${M}u + (row_idx * 2u + sg) * ${t}u + ep_c] = ep_mv_${re};`:""}
  }
`}return fe}}}if(A&&l==="sg_small")return{decls:Po({V4:P,sw:te,norm:a,writeMomFn:`fn write_mom(c_out : u32, mv : vec4<f32>, mom_off : u32, main_off : u32, also_main : bool) {
  mom[mom_off + c_out] = mv;
  if (also_main) {
    mom[main_off + c_out] = mv;
  }
}
`,momParams:"mom_off : u32, main_off : u32, also_main : bool",momArgs:"mom_off, main_off, also_main"}),entryArgs:`,
             @builtin(subgroup_size) sg_size : u32,
             @builtin(subgroup_invocation_id) sg_id : u32`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:T,cStart:q,cEnd:J,hrExpr:Z,storeMode:Q,momOffExpr:ue,alsoWriteMomMain:ne=!1,writeY8Expr:ge="true"})=>{const _e=J-q,xe=Math.ceil(_e/32),fe=ge==="true",re=`${ue} + (${Z}) * ${t}u`,me=ne?`${M}u + (row_idx * 2u + sg) * ${t}u`:"0u";let Ae=`  let ep_mom_off = ${re};
  let ep_main_off = ${me};
`;Ae+=at(xe,pe=>`  var ep_mv_${pe} = vec4<f32>(0.0);
`),fe||(Ae+=`  let ep_write_y8 = ${ge};
`);for(let pe=0;pe<_e;pe+=4){const Se=q+pe,Qe=Math.floor(pe/32),st=pe&31,ct=`      ${V(Q,Se,"qw.x")}
      ${V(Q,Se+1,"qw.y")}
      ${V(Q,Se+2,"qw.z")}
      ${V(Q,Se+3,"qw.w")}`,pt=fe?ct.replace(/^ {6}/gm,"    "):`    if (ep_write_y8) {
${ct}
    }`;Ae+=`  {
    let qw = reduce_pack4_sg(${T}.v_${pe}, ${T}.v_${pe+1}, ${T}.v_${pe+2}, ${T}.v_${pe+3}, h, slane, sg_size, sg_id, ${Se}u, ${st}u, &ep_mv_${Qe}, ep_mom_off, ep_main_off, ${ne});
${pt}
  }
`}for(let pe=0;pe<xe;pe++){const Se=q+pe*32,Qe=Math.min(32,_e-pe*32);Ae+=`  if (sg_size == 32u && slane < ${Qe}u) {
    write_mom(${Se}u + slane, ep_mv_${pe}, ep_mom_off, ep_main_off, ${ne});
  }
`}return Ae}};const ie=`    let c_out = c_base + slane;
    mom[mom_off + c_out] = mv;
    if (also_main) {
      mom[main_off + c_out] = mv;
    }`;if(a==="none"&&c){const X=at(31,T=>`    {
      let m = sh_mm[rb + ${T+1}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${P}, a1 : ${P}, a2 : ${P}, a3 : ${P},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec4<u32> {
  let b0 = (h * 4u) * 32u + slane;
  sh_mm[b0]       = vec_mm16(a0);
  sh_mm[b0 + 32u] = vec_mm16(a1);
  sh_mm[b0 + 64u] = vec_mm16(a2);
  sh_mm[b0 + 96u] = vec_mm16(a3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    let m0 = sh_mm[rb];
    var rmn : f16 = m0.x;
    var rmx : f16 = m0.y;
${X}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, fmn, sp);
${ie}
  }
  workgroupBarrier();
  let f0 = vec4<f32>(a0${te});
  let f1 = vec4<f32>(a1${te});
  let f2 = vec4<f32>(a2${te});
  let f3 = vec4<f32>(a3${te});
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:T,cStart:q,cEnd:J,hrExpr:Z,storeMode:Q,momOffExpr:ue,alsoWriteMomMain:ne=!1,writeY8Expr:ge="true"})=>{const _e=`${ue} + (${Z}) * ${t}u`,xe=ne?`${M}u + (row_idx * 2u + sg) * ${t}u`:"0u";let fe=`  let ep_mom_off = ${_e};
  let ep_main_off = ${xe};
`;for(let re=0;re<J-q;re+=4){const me=q+re;fe+=`  {
    let qw = reduce_pack4(${T}.v_${re}, ${T}.v_${re+1}, ${T}.v_${re+2}, ${T}.v_${re+3}, h, slane, ${me}u, ep_mom_off, ep_main_off, ${ne});
    if (${ge}) {
      ${V(Q,me,"qw.x")}
      ${V(Q,me+1,"qw.y")}
      ${V(Q,me+2,"qw.z")}
      ${V(Q,me+3,"qw.w")}
    }
  }
`}return fe}}}if(a==="none"){const X=at(32,T=>`    {
      let m = sh_mm[rb + ${T}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f32>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack4(
  a0 : ${P}, a1 : ${P}, a2 : ${P}, a3 : ${P},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${te});
  let f1 = vec4<f32>(a1${te});
  let f2 = vec4<f32>(a2${te});
  let f3 = vec4<f32>(a3${te});
  let b0 = (h * 4u) * 32u + slane;
  sh_mm[b0]       = vec_mm(f0);
  sh_mm[b0 + 32u] = vec_mm(f1);
  sh_mm[b0 + 64u] = vec_mm(f2);
  sh_mm[b0 + 96u] = vec_mm(f3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    var rmn : f32 = 3.0e38;
    var rmx : f32 = -3.0e38;
${X}    let sp = rmx - rmn;
    sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, rmn, sp);
${ie}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:T,cStart:q,cEnd:J,hrExpr:Z,storeMode:Q,momOffExpr:ue,alsoWriteMomMain:ne=!1,writeY8Expr:ge="true"})=>{const _e=`${ue} + (${Z}) * ${t}u`,xe=ne?`${M}u + (row_idx * 2u + sg) * ${t}u`:"0u";let fe=`  let ep_mom_off = ${_e};
  let ep_main_off = ${xe};
`;for(let re=0;re<J-q;re+=4){const me=q+re;fe+=`  {
    let qw = reduce_pack4(${T}.v_${re}, ${T}.v_${re+1}, ${T}.v_${re+2}, ${T}.v_${re+3}, h, slane, ${me}u, ep_mom_off, ep_main_off, ${ne});
    if (${ge}) {
      ${V(Q,me,"qw.x")}
      ${V(Q,me+1,"qw.y")}
      ${V(Q,me+2,"qw.z")}
      ${V(Q,me+3,"qw.w")}
    }
  }
`}return fe}}}if(c){const X=at(31,T=>{const q=T+1;return`    {
      let s = sh_sq[rb + ${q}u];
      let m = sh_mm[rb + ${q}u];
      rs += s.x;
      rq += s.y;
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`});return{decls:`var<workgroup> sh_sq  : array<vec2<f32>, 1024>;
var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${P}, a1 : ${P}, a2 : ${P}, a3 : ${P},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${te});
  let f1 = vec4<f32>(a1${te});
  let f2 = vec4<f32>(a2${te});
  let f3 = vec4<f32>(a3${te});
  let b0 = (h * 4u) * 32u + slane;
  sh_sq[b0]       = vec2<f32>(f0.x + f0.y + f0.z + f0.w, dot(f0, f0));
  sh_sq[b0 + 32u] = vec2<f32>(f1.x + f1.y + f1.z + f1.w, dot(f1, f1));
  sh_sq[b0 + 64u] = vec2<f32>(f2.x + f2.y + f2.z + f2.w, dot(f2, f2));
  sh_sq[b0 + 96u] = vec2<f32>(f3.x + f3.y + f3.z + f3.w, dot(f3, f3));
  sh_mm[b0]       = vec_mm16(a0);
  sh_mm[b0 + 32u] = vec_mm16(a1);
  sh_mm[b0 + 64u] = vec_mm16(a2);
  sh_mm[b0 + 96u] = vec_mm16(a3);
  workgroupBarrier();
  if (slane < 4u) {
    let rb = (h * 4u + slane) * 32u;
    let s0 = sh_sq[rb];
    let m0 = sh_mm[rb];
    var rs : f32 = s0.x;
    var rq : f32 = s0.y;
    var rmn : f16 = m0.x;
    var rmx : f16 = m0.y;
${X}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, fmn, sp);
${ie}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 4u + 0u];
  let r1 = sh_res[h * 4u + 1u];
  let r2 = sh_res[h * 4u + 2u];
  let r3 = sh_res[h * 4u + 3u];
  return vec4<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y),
    pack4x8unorm((f2 - vec4<f32>(r2.x)) * r2.y),
    pack4x8unorm((f3 - vec4<f32>(r3.x)) * r3.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:T,cStart:q,cEnd:J,hrExpr:Z,storeMode:Q,momOffExpr:ue,alsoWriteMomMain:ne=!1,writeY8Expr:ge="true"})=>{const _e=`${ue} + (${Z}) * ${t}u`,xe=ne?`${M}u + (row_idx * 2u + sg) * ${t}u`:"0u";let fe=`  let ep_mom_off = ${_e};
  let ep_main_off = ${xe};
`;for(let re=0;re<J-q;re+=4){const me=q+re;fe+=`  {
    let qw = reduce_pack4(${T}.v_${re}, ${T}.v_${re+1}, ${T}.v_${re+2}, ${T}.v_${re+3}, h, slane, ${me}u, ep_mom_off, ep_main_off, ${ne});
    if (${ge}) {
      ${V(Q,me,"qw.x")}
      ${V(Q,me+1,"qw.y")}
      ${V(Q,me+2,"qw.z")}
      ${V(Q,me+3,"qw.w")}
    }
  }
`}return fe}}}const le=at(32,X=>`    {
      let s = sh_sq[rb + ${X}u];
      let m = sh_mm[rb + ${X}u];
      rs += s.x;
      rq += s.y;
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_sq  : array<vec2<f32>, 512>;
var<workgroup> sh_mm  : array<vec2<f32>, 512>;
var<workgroup> sh_res : array<vec2<f32>, 16>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack2(
  a0 : ${P}, a1 : ${P},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec2<u32> {
  let f0 = vec4<f32>(a0${te});
  let f1 = vec4<f32>(a1${te});
  let b0 = (h * 2u) * 32u + slane;
  sh_sq[b0]       = vec2<f32>(f0.x + f0.y + f0.z + f0.w, dot(f0, f0));
  sh_sq[b0 + 32u] = vec2<f32>(f1.x + f1.y + f1.z + f1.w, dot(f1, f1));
  sh_mm[b0]       = vec_mm(f0);
  sh_mm[b0 + 32u] = vec_mm(f1);
  workgroupBarrier();
  if (slane < 2u) {
    let rb = (h * 2u + slane) * 32u;
    var rs : f32 = 0.0;
    var rq : f32 = 0.0;
    var rmn : f32 = 3.0e38;
    var rmx : f32 = -3.0e38;
${le}    let sp = rmx - rmn;
    sh_res[h * 2u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, rmn, sp);
${ie}
  }
  workgroupBarrier();
  let r0 = sh_res[h * 2u + 0u];
  let r1 = sh_res[h * 2u + 1u];
  return vec2<u32>(
    pack4x8unorm((f0 - vec4<f32>(r0.x)) * r0.y),
    pack4x8unorm((f1 - vec4<f32>(r1.x)) * r1.y)
  );
}
`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:X,cStart:se,cEnd:T,hrExpr:q,storeMode:J,momOffExpr:Z,alsoWriteMomMain:Q=!1,writeY8Expr:ue="true"})=>{const ne=`${Z} + (${q}) * ${t}u`,ge=Q?`${M}u + (row_idx * 2u + sg) * ${t}u`:"0u";let _e=`  let ep_mom_off = ${ne};
  let ep_main_off = ${ge};
`;for(let xe=0;xe<T-se;xe+=2){const fe=se+xe;_e+=`  {
    let qw = reduce_pack2(${X}.v_${xe}, ${X}.v_${xe+1}, h, slane, ${fe}u, ep_mom_off, ep_main_off, ${Q});
    if (${ue}) {
      ${V(J,fe,"qw.x")}
      ${V(J,fe+1,"qw.y")}
    }
  }
`}return _e}}},U=()=>`
@group(0) @binding(0) var<storage, read_write> act0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act2 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act3 : array<u32>;
@compute @workgroup_size(${wt}, 1, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let row_base = (wid.z * 256u + wid.y) * ${v}u + lid.x;
  let val = ${k.uZeroWord}u;
  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let idx = row_base + c * ${wt}u;
    act0[idx] = val;
    act1[idx] = val;
    act2[idx] = val;
    act3[idx] = val;
  }
}`,E=o[0],L=!c&&t>=16,C=()=>{const D=F(!1),te=(T,q)=>{const J=T/4,Z=q/4;return at(Z-J,Q=>{const ue=J+Q,ne=ue*4;return`          {
            let w0 = w16_4[wb + ${ue}u];
            let w1 = w16_4[wb + ${d+ue}u];
            let w2 = w16_4[wb + ${2*d+ue}u];
            a_${ne}     = fma(vn, ${P}(w0.x), fma(vc, ${P}(w1.x), fma(vp, ${P}(w2.x), a_${ne})));
            a_${ne+1} = fma(vn, ${P}(w0.y), fma(vc, ${P}(w1.y), fma(vp, ${P}(w2.y), a_${ne+1})));
            a_${ne+2} = fma(vn, ${P}(w0.z), fma(vc, ${P}(w1.z), fma(vp, ${P}(w2.z), a_${ne+2})));
            a_${ne+3} = fma(vn, ${P}(w0.w), fma(vc, ${P}(w1.w), fma(vp, ${P}(w2.w), a_${ne+3})));
          }
`})},V=Math.floor(E/4),ie=E%4;let le="";ie===0?le=`
        let vn = inp_4[base - ${V}u];
        let vc = inp_4[base];
        let vp = inp_4[base + ${V}u];`:V===0&&ie===1?le=`
        let vL = inp_4[base - 1u];
        let vc = inp_4[base];
        let vR = inp_4[base + 1u];
        let vn = ${P}(vL.w, vc.xyz);
        let vp = ${P}(vc.yzw, vR.x);`:ie===1?le=`
        let vL = inp_4[base - ${V+1}u];
        let vN = inp_4[base - ${V}u];
        let vc = inp_4[base];
        let vP = inp_4[base + ${V}u];
        let vR = inp_4[base + ${V+1}u];
        let vn = ${P}(vL.w, vN.xyz);
        let vp = ${P}(vP.yzw, vR.x);`:ie===2?le=`
        let vL = inp_4[base - ${V+1}u];
        let vN = ${V===0?"inp_4[base]":`inp_4[base - ${V}u]`};
        let vc = ${V===0?"vN":"inp_4[base]"};
        let vP = ${V===0?"vN":`inp_4[base + ${V}u]`};
        let vR = inp_4[base + ${V+1}u];
        let vn = ${P}(vL.zw, vN.xy);
        let vp = ${P}(vP.zw, vR.xy);`:le=`
        let vL = inp_4[base - ${V+1}u];
        let vN = ${V===0?"inp_4[base]":`inp_4[base - ${V}u]`};
        let vc = ${V===0?"vN":"inp_4[base]"};
        let vP = ${V===0?"vN":`inp_4[base + ${V}u]`};
        let vR = inp_4[base + ${V+1}u];
        let vn = ${P}(vL.yzw, vN.x);
        let vp = ${P}(vP.w, vR.xyz);`;const ee=(T,q,J,Z)=>{const Q=Z-J,ue=at(Q,_e=>`  v_${_e} : ${P},
`),ne=at(Q,_e=>{const xe=J+_e;if(a==="none"){const fe=3*t+xe;return`  var a_${xe} = ${P}(${K}(qmeta_u[${fe>>>2}u][${fe&3}u]));
`}return`  var a_${xe} = ${P}(0.0${G});
`}),ge=Array.from({length:Q},(_e,xe)=>`a_${J+xe}`).join(", ");return`struct ${q} {
${ue}};
fn ${T}(y : i32, z : i32, x_pad : u32) -> ${q} {
${ne}  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * ${E};
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * ${E};
      if ((u32(sz) | u32(sy)) < 256u) {
        let base = (u32(sz) * 256u + u32(sy)) * ${wt}u + x_pad;
${le}
        let wb = tap_yz * ${3*d}u;
${te(J,Z)}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${q}(${ge});
}
`},X=(T,q,J,Z,Q)=>{const ue=Q?`  let y = i32(p0.bg_y0 + lid.y);
  let z = i32(p0.bg_z0);`:`  var y : i32;
  var z : i32;
  if (p0.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(wid.z);
  } else {
    let pk = strips0_u[wid.z >> 2u][wid.z & 3u];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`,ne=Q?"lid.y * 2u + sg":"row_idx * 2u + sg",ge=Q?`${_}u`:`${M}u`,_e=Q?`  let s_bg_base = (${$}u + lid.y) * ${b}u + lid.x;`:`  let row_idx = u32(z) * 256u + u32(y);
  let use_act = u32(z) < 192u;
  let a_row_base = row_idx * ${v}u + x_pad;
  let s_row_base = ((u32(z) & 63u) * 256u + u32(y)) * ${b}u + lid.x;`;return`
@compute @workgroup_size(256, 1, 1)
fn ${T}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${D.entryArgs||""}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let sg = lid.x >> 5u;
  let slane = lid.x & 31u;
${D.localHeader}  let x_pad = lid.x + ${Ht}u;
${ue}
  let acc = ${q}(y, z, x_pad);
${_e}
${D.emit({accVar:"acc",cStart:J,cEnd:Z,hrExpr:ne,storeMode:Q?"stage_bg":"conv0_split",momOffExpr:ge})}}`},se=L?ee("run_conv0_lo","Conv0AccLo",0,f)+ee("run_conv0_hi","Conv0AccHi",f,t)+X("main_lo","run_conv0_lo",0,f,!1)+X("main_hi","run_conv0_hi",f,t,!1)+X("main_bg_lo","run_conv0_lo",0,f,!0)+X("main_bg_hi","run_conv0_hi",f,t,!0):ee("run_conv0","Conv0Acc",0,t)+X("main","run_conv0",0,t,!1)+X("main_bg","run_conv0",0,t,!0);return`${B}${W}
struct Params0 {
  is_full : u32,
  bg_y0 : u32,
  bg_z0 : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> inp_4 : array<${P}>;
@group(0) @binding(1) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act8_2 : array<u32>;
@group(0) @binding(4) var<storage, read_write> act8_3 : array<u32>;
@group(0) @binding(5) var<storage, read_write> stage : array<u32>;
@group(0) @binding(6) var<storage, read> w16_4 : array<${P}>;
@group(0) @binding(7) var<storage, read_write> mom : array<vec4<f32>>;
@group(0) @binding(8) var<uniform> qmeta_u : array<vec4<f32>, ${t}>;
@group(0) @binding(9) var<uniform> strips0_u : array<vec4<u32>, 4096>;
@group(0) @binding(10) var<uniform> p0 : Params0;
${D.decls}${se}`},I=()=>`${B}
${fn(i)}
struct PrepParams {
  meta_off : u32,
  next_w_vec4_off : u32,
  next_meta_off : u32,
  has_next : u32,
  is_first : u32,
  is_full : u32,
  n_main_strips : u32,
  n_ext_hr : u32,
  ext_weight : f32,
  pad0 : u32,
  pad1 : u32,
  pad2 : u32,
};
@group(0) @binding(0) var<storage, read> w16_4 : array<${P}>;
@group(0) @binding(1) var<storage, read> qmeta : array<f32>;
@group(0) @binding(2) var<storage, read_write> mom : array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> w_eff : array<${P}>;
@group(0) @binding(4) var<storage, read> main_strips : array<u32>;
@group(0) @binding(5) var<uniform> pp : PrepParams;

${a==="gn"?`var<workgroup> fin_s  : array<f32, 256>;
var<workgroup> fin_q  : array<f32, 256>;
var<workgroup> fin_es : array<f32, 256>;
var<workgroup> fin_eq : array<f32, 256>;
`:""}var<workgroup> fin_mn : array<f32, 256>;
var<workgroup> fin_mx : array<f32, 256>;

@compute @workgroup_size(256, 1, 1)
fn moments_finish(@builtin(local_invocation_index) lid : u32,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let c = wid.x;
${a==="gn"?`  var s : f32 = 0.0;
  var q : f32 = 0.0;
  var es : f32 = 0.0;
  var eq : f32 = 0.0;
`:""}  var mn : f32 = 3.0e38;
  var mx : f32 = -3.0e38;
  if (pp.is_full != 0u) {
    for (var hr : u32 = lid; hr < ${Xn}u; hr = hr + 256u) {
      let v = mom[${M}u + hr * ${t}u + c];
${a==="gn"?`      s  += v.x;
      q  += v.y;
`:""}      mn  = min(mn, v.z);
      mx  = max(mx, v.z + v.w);
    }
  } else {
    for (var si : u32 = lid; si < pp.n_main_strips; si = si + 256u) {
      let pk = main_strips[si];
      let base_hr = ((pk >> 8u) * 256u + (pk & 255u) * 4u) * 2u;
      for (var h : u32 = 0u; h < 8u; h = h + 1u) {
        let v = mom[${M}u + (base_hr + h) * ${t}u + c];
${a==="gn"?`        s  += v.x;
        q  += v.y;
`:""}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
    if (pp.is_first != 0u) {
      mn = min(mn, 0.0);
      mx = max(mx, 0.0);
    } else if (pp.n_ext_hr > 0u) {
      for (var e : u32 = lid; e < pp.n_ext_hr; e = e + 256u) {
        let v = mom[${_}u + e * ${t}u + c];
${a==="gn"?`        es += v.x;
        eq += v.y;
`:""}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
  }
${a==="gn"?`  fin_s[lid]  = s;
  fin_q[lid]  = q;
  fin_es[lid] = es;
  fin_eq[lid] = eq;
`:""}  fin_mn[lid] = mn;
  fin_mx[lid] = mx;
  workgroupBarrier();
  for (var stride : u32 = 128u; stride > 0u; stride = stride >> 1u) {
    if (lid < stride) {
${a==="gn"?`      fin_s[lid]  += fin_s[lid + stride];
      fin_q[lid]  += fin_q[lid + stride];
      fin_es[lid] += fin_es[lid + stride];
      fin_eq[lid] += fin_eq[lid + stride];
`:""}      fin_mn[lid]  = min(fin_mn[lid], fin_mn[lid + stride]);
      fin_mx[lid]  = max(fin_mx[lid], fin_mx[lid + stride]);
    }
    workgroupBarrier();
  }
  if (lid == 0u) {
    let mbase = pp.meta_off;
    let gamma = qmeta[mbase + c];
    let beta  = qmeta[mbase + ${t}u + c];
    let eps_base = qmeta[mbase + ${2*t}u + c];
    let q_prev = select(mom[${t*2}u].x, 1.0, pp.is_first != 0u);
    let eff_eps = eps_base / (q_prev * q_prev);
${a==="gn"?`    let total_s = fin_s[0] + pp.ext_weight * fin_es[0];
    let total_q = fin_q[0] + pp.ext_weight * fin_eq[0];
    let mean = total_s / 16777216.0;
    let varr = max(total_q / 16777216.0 - mean * mean, 0.0);
    let inv_std = inverseSqrt(varr + eff_eps);
`:`    let mean : f32 = 0.0;
    let inv_std : f32 = 1.0;
`}    let scale = inv_std * gamma;
    let shift = beta - mean * scale;
    let u_lo = fin_mn[0] * scale + shift;
    let u_hi = fin_mx[0] * scale + shift;
    let vmax = max(0.25, max(act(u_lo), act(u_hi)));
    ${i==="gelu_tanh"?`
    let qs = select(max(vmax / 248.0, 0.1705 / 7.0), 1.0, c >= ${n}u);
    `:i==="relu"?`
    let qs = select(max(vmax / 255.0, 1e-6), 1.0, c >= ${n}u);
    `:`
    let qs = select(max(vmax / 223.0, 1.0 / 32.0), 1.0, c >= ${n}u);
    `}
    let sb = c * 2u;
    mom[sb]      = vec4<f32>(mean, inv_std, qs, 1.0 / qs);
    mom[sb + 1u] = vec4<f32>(scale, shift, 0.0, 0.0);
  }
}

@compute @workgroup_size(256, 1, 1)
fn prep_weff(@builtin(local_invocation_index) lid : u32) {
  if (pp.has_next == 0u) { return; }
  var q_ref : f32 = 1e-6;
  for (var ic : u32 = 0u; ic < ${n}u; ic = ic + 1u) {
    let qs = mom[ic * 2u].z;
    q_ref = max(q_ref, ${O.toFixed(1)} * qs);
  }
  ${a==="none"?"q_ref = 1.0;":""}
  if (lid == 0u) {
    mom[${t*2}u] = vec4<f32>(q_ref, 0.0, 0.0, 0.0);
  }
  let scale_num = ${O.toFixed(1)} / q_ref;
  for (var idx : u32 = lid; idx < ${g}u; idx = idx + 256u) {
    let ic = (idx / ${3*d}u) % ${t}u;
    let qs = mom[ic * 2u].z;
    w_eff[idx] = w16_4[pp.next_w_vec4_off + idx] * ${K}(qs * scale_num);
  }
  if (lid < ${d}u) {
    ${a==="none"?`
    let mb = pp.next_meta_off + ${3*t}u + lid * 4u;
    w_eff[${x}u + lid] = ${P}(${K}(qmeta[mb]), ${K}(qmeta[mb + 1u]), ${K}(qmeta[mb + 2u]), ${K}(qmeta[mb + 3u]));
    `:`
    w_eff[${x}u + lid] = ${P}(0.0${G});
    `}
  }
}`,j=()=>`
struct BandFlushParams {
  is_full : u32,
  z_start : u32,
  strip_off : u32,
  pad0 : u32,
  pad1 : u32,
  pad2 : u32,
  pad3 : u32,
  pad4 : u32,
};
@group(0) @binding(0) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act8_2 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act8_3 : array<u32>;
@group(0) @binding(4) var<storage, read> stage : array<u32>;
@group(0) @binding(5) var<storage, read> strips : array<u32>;
@group(0) @binding(6) var<uniform> fp : BandFlushParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let x_pad = x4 + ${Ht}u;
  var y : u32;
  var z : u32;
  if (fp.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = fp.z_start + wid.z;
  } else {
    let pk = strips[fp.strip_off + wid.z] & 0xFFFFu;
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let a_base = (z * 256u + y) * ${v}u + x_pad;
  let s_base = ((z & 63u) * 256u + y) * ${b}u + x4;
  for (var c : u32 = 0u; c < ${m}u; c = c + 1u) {
    let a_off = a_base + c * ${wt}u;
    act8_0[a_off] = stage[s_base + c * ${kt}u];
    act8_1[a_off] = stage[s_base + (${m}u + c) * ${kt}u];
    act8_2[a_off] = stage[s_base + (${2*m}u + c) * ${kt}u];
    act8_3[a_off] = stage[s_base + (${3*m}u + c) * ${kt}u];
  }
}`,Y=(D,te)=>{const V=D*m;return`
  for (var cl : u32 = 0u; cl < ${m}u; cl = cl + 1u) {
    let c = ${V}u + cl;
    let inv_qs = mom[c * 2u].w;
    let st = mom[c * 2u + 1u];
    let rm = mom[mom_base + c];
    let q_word = ${te?`stage[s_bg_base + c * ${kt}u]`:`select(stage[s_base + c * ${kt}u], act8_${D}[a_base + cl * ${wt}u], use_act)`};
    let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_${D}[a_base + cl * ${wt}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${k.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }`},R=()=>`${fn(i)}
struct NormParams {
  is_full : u32,
  bg_row : u32,
  halo_off : u32,
  n_halo : u32,
};
@group(0) @binding(0) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act8_2 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act8_3 : array<u32>;
@group(0) @binding(4) var<storage, read> stage : array<u32>;
@group(0) @binding(5) var<storage, read> mom : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read> norm_aux : array<u32>;
@group(0) @binding(7) var<uniform> np : NormParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${Ht}u;
  var y : u32;
  var z : u32;
  if (np.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = wid.z;
  } else {
    let pk = norm_aux[wid.z];
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let row_idx = z * 256u + y;
  let use_act = z < 192u;
  let a_base = row_idx * ${v}u + x_pad;
  let s_base = ((z & 63u) * 256u + y) * ${b}u + x4;
  let mom_base = ${M}u + (row_idx * 2u + sg) * ${t}u;
${at(4,D=>Y(D,!1))}
}

@compute @workgroup_size(64, 4, 1)
fn norm_halo_fill(@builtin(local_invocation_id) lid : vec3<u32>,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let idx = wid.y * 4u + lid.y;
  if (idx >= np.n_halo) { return; }
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${Ht}u;
  let s_bg_base = ${$}u * ${b}u + x4;
  let mom_base = ${_}u + sg * ${t}u;
  let dst_row = norm_aux[np.halo_off + idx];
  let a_base = dst_row * ${v}u + x_pad;
${at(4,D=>Y(D,!0))}
}`,oe=()=>{const D=!c&&t>=16,te=F(c),V=(J,Z)=>c?`
          let ${J} = vec4<f16>(vec2<f16>(unpack2x16float(((${Z} & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((${Z} >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(${k.sterbenzSub});`:`
          let ${J} = unpack4x8unorm(${Z}) - vec4<f32>(${k.uZeroFloat});`,ie=J=>`
          let uL = ${J}[base - off0];
          let uN = ${J}[base - off1];
          let uC = ${J}[base];
          let uP = ${J}[base + off1];
          let uR = ${J}[base + off0];
          let u_neg = (uL >> sh_l) | (uN << sh_r);
          let u_pos = (uP >> sh_r) | (uR << sh_l);`+V("vn","u_neg")+V("vc","uC")+V("vp","u_pos"),le=(J,Z)=>{const Q=J/4,ue=Z/4;if(S){const ne=d/2,ge=d;let _e="";for(let xe=Q;xe<ue;xe+=2){const fe=xe*4,re=xe/2;_e+=`          {
            let wp0 = w_eff_u[wbu + ${re}u];
            let wp1 = w_eff_u[wbu + ${ne+re}u];
            let wp2 = w_eff_u[wbu + ${ge+re}u];
            let w0a = u4_lo(wp0);
            let w0b = u4_hi(wp0);
            let w1a = u4_lo(wp1);
            let w1b = u4_hi(wp1);
            let w2a = u4_lo(wp2);
            let w2b = u4_hi(wp2);
            a_${fe}     = fma(vn, vec4<f16>(w0a.x), fma(vc, vec4<f16>(w1a.x), fma(vp, vec4<f16>(w2a.x), a_${fe})));
            a_${fe+1} = fma(vn, vec4<f16>(w0a.y), fma(vc, vec4<f16>(w1a.y), fma(vp, vec4<f16>(w2a.y), a_${fe+1})));
            a_${fe+2} = fma(vn, vec4<f16>(w0a.z), fma(vc, vec4<f16>(w1a.z), fma(vp, vec4<f16>(w2a.z), a_${fe+2})));
            a_${fe+3} = fma(vn, vec4<f16>(w0a.w), fma(vc, vec4<f16>(w1a.w), fma(vp, vec4<f16>(w2a.w), a_${fe+3})));
            a_${fe+4} = fma(vn, vec4<f16>(w0b.x), fma(vc, vec4<f16>(w1b.x), fma(vp, vec4<f16>(w2b.x), a_${fe+4})));
            a_${fe+5} = fma(vn, vec4<f16>(w0b.y), fma(vc, vec4<f16>(w1b.y), fma(vp, vec4<f16>(w2b.y), a_${fe+5})));
            a_${fe+6} = fma(vn, vec4<f16>(w0b.z), fma(vc, vec4<f16>(w1b.z), fma(vp, vec4<f16>(w2b.z), a_${fe+6})));
            a_${fe+7} = fma(vn, vec4<f16>(w0b.w), fma(vc, vec4<f16>(w1b.w), fma(vp, vec4<f16>(w2b.w), a_${fe+7})));
          }
`}return _e}return at(ue-Q,ne=>{const ge=Q+ne,_e=ge*4;return`          {
            let w0 = w_eff[wb + ${ge}u];
            let w1 = w_eff[wb + ${d+ge}u];
            let w2 = w_eff[wb + ${2*d+ge}u];
            a_${_e}     = fma(vn, ${P}(w0.x), fma(vc, ${P}(w1.x), fma(vp, ${P}(w2.x), a_${_e})));
            a_${_e+1} = fma(vn, ${P}(w0.y), fma(vc, ${P}(w1.y), fma(vp, ${P}(w2.y), a_${_e+1})));
            a_${_e+2} = fma(vn, ${P}(w0.z), fma(vc, ${P}(w1.z), fma(vp, ${P}(w2.z), a_${_e+2})));
            a_${_e+3} = fma(vn, ${P}(w0.w), fma(vc, ${P}(w1.w), fma(vp, ${P}(w2.w), a_${_e+3})));
          }
`})},ee=(J,Z,Q)=>{const ue=J*m,ne=`(${m}u + cp.pad0)`;return S?`        for (var ic : u32 = 0u; ic < ${ne}; ic = ic + 1u) {
          let base = row_off + ic * ${wt}u;
${ie(`act8_${J}`)}
          let wbu = wbu_tap + ${ue?`(${ue}u + ic)`:"ic"} * ${3*d/2}u;
${le(Z,Q)}
        }
`:`        for (var ic : u32 = 0u; ic < ${ne}; ic = ic + 1u) {
          let base = row_off + ic * ${wt}u;
${ie(`act8_${J}`)}
          let wb = wb_tap + ${ue?`(${ue}u + ic)`:"ic"} * ${3*d}u;
${le(Z,Q)}
        }
`},X=(J,Z,Q,ue)=>{const ne=ue-Q,ge=at(ne,re=>`  v_${re} : ${P},
`),_e=at(ne,re=>{const me=Q+re;if(a==="none"){const Ae=me>>>2,pe=["x","y","z","w"][me&3];if(S){const Se=x+Ae>>>1,Qe=x+Ae&1?"u4_hi":"u4_lo";return`  var a_${me} = ${P}(${Qe}(w_eff_u[${Se}u]).${pe});
`}return`  var a_${me} = ${P}(w_eff[${x+Ae}u].${pe});
`}return`  var a_${me} = ${P}(0.0${G});
`}),xe=S?`        let wbu_tap = tap_yz * ${t*3*d/2}u;
`:`        let wb_tap = tap_yz * ${t*3*d}u;
`,fe=Array.from({length:ne},(re,me)=>`a_${Q+me}`).join(", ");return`struct ${Z} {
${ge}};
fn ${J}(y : i32, z : i32, x_pad : u32, dp : u32) -> ${Z} {
${_e}  let d_step = i32(dp & 63u);
  let off0 = (dp >> 6u) & 15u;
  let off1 = (dp >> 10u) & 15u;
  let sh_r = (dp >> 14u) & 31u;
  let sh_l = (dp >> 19u) & 31u;
  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * d_step;
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * d_step;
      if ((u32(sz) | u32(sy)) < 256u) {
        let row_off = (u32(sz) * 256u + u32(sy)) * ${v}u + x_pad;
${xe}${at(4,re=>ee(re,Q,ue))}      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${Z}(${fe});
}
`},se=(J,Z,Q,ue,ne)=>{let ge="";ne==="bg"?ge=`
  let y = i32(cp.bg_y0 + lid.y);
  let z = i32(cp.bg_z0);`:ne==="ext"?ge=`
  let pk_full = strips[cp.ext_off + wid.z];
  let ext_orig = pk_full >> 16u;
  let pk = pk_full & 0xFFFFu;
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:ge=`
  var y : i32;
  var z : i32;
  if (cp.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(cp.z_start + wid.z);
  } else {
    let pk = strips[cp.strip_off + wid.z] & 0xFFFFu;
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`;const _e=ne==="bg"?"lid.y * 2u + sg":ne==="ext"?"ext_orig * 8u + lid.y * 2u + sg":"row_idx * 2u + sg",xe=ne==="main"?`${M}u`:`${_}u`,fe=ne==="bg"?"stage_bg":"stage",re=ne==="main"?"true":"(((dp >> 24u) & 1u) != 0u)",me=ne==="bg"?`  let row_idx = u32(z) * 256u + u32(y);
  let s_bg_base = (${$}u + lid.y) * ${b}u + x4;`:`  let row_idx = u32(z) * 256u + u32(y);
  let s_row_base = ((u32(z) & 63u) * 256u + u32(y)) * ${b}u + x4;`;return`
@compute @workgroup_size(256, 1, 1)
fn ${J}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${te.entryArgs||""}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let slane = x4 & 31u;
${te.localHeader}  let x_pad = x4 + ${Ht}u;
${ge}
  let dp = cp.d_pack;
  let acc = ${Z}(y, z, x_pad, dp);
${me}
${te.emit({accVar:"acc",cStart:Q,cEnd:ue,hrExpr:_e,storeMode:fe,momOffExpr:xe,alsoWriteMomMain:ne!=="main",writeY8Expr:re})}}`},T=D?X("run_conv_lo","ConvAccLo",0,f)+X("run_conv_hi","ConvAccHi",f,t)+se("main_lo","run_conv_lo",0,f,"main")+se("main_hi","run_conv_hi",f,t,"main")+se("main_ext_lo","run_conv_lo",0,f,"ext")+se("main_ext_hi","run_conv_hi",f,t,"ext")+se("main_bg_lo","run_conv_lo",0,f,"bg")+se("main_bg_hi","run_conv_hi",f,t,"bg"):X("run_conv","ConvAcc",0,t)+se("main","run_conv",0,t,"main")+se("main_ext","run_conv",0,t,"ext")+se("main_bg","run_conv",0,t,"bg"),q=S?`fn u4_lo(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.x)), vec2<f16>(unpack2x16float(u.y)));
}
fn u4_hi(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.z)), vec2<f16>(unpack2x16float(u.w)));
}
@group(0) @binding(6) var<uniform> w_eff_u : array<vec4<u32>, ${Math.ceil(z/2)}>;`:`@group(0) @binding(6) var<storage, read> w_eff : array<${P}>;`;return`${B}${W}
struct BandConvParams {
  is_full : u32,
  z_start : u32,
  strip_off : u32,
  ext_off : u32,
  d_pack : u32,
  bg_y0 : u32,
  bg_z0 : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> act8_2 : array<u32>;
@group(0) @binding(3) var<storage, read> act8_3 : array<u32>;
@group(0) @binding(4) var<storage, read_write> stage : array<u32>;
@group(0) @binding(5) var<storage, read_write> mom : array<vec4<f32>>;
${q}
@group(0) @binding(7) var<storage, read> strips : array<u32>;
@group(0) @binding(8) var<uniform> cp : BandConvParams;
${te.decls}${T}`},H=D=>{const te=D*m;return`
  for (var cl : u32 = 0u; cl < ${m}u; cl = cl + 1u) {
    let c = ${te}u + cl;
    if (c < ${n}u) {
      let st = mom[c * 2u + 1u];
      let rm = mom[mom_base + c];
      let q_word = select(stage[s_base + c * ${kt}u], act8_${D}[a_base + cl * ${wt}u], use_act);
      let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
      let fv = vec4<f32>(
        act(yv.x * st.x + st.y),
        act(yv.y * st.x + st.y),
        act(yv.z * st.x + st.y),
        act(yv.w * st.x + st.y)
      );
      feat[c] = ${P}(fv);
    }
  }`};return{initActWgsl:U,conv0Wgsl:C,prepWgsl:I,flushWgsl:j,normWgsl:R,convWgsl:oe,clsWgsl:()=>`${B}
${fn(i)}
struct ClsParams {
  w_vec4_off : u32,
  bias_off : u32,
  is_full : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> act8_2 : array<u32>;
@group(0) @binding(3) var<storage, read> act8_3 : array<u32>;
@group(0) @binding(4) var<storage, read> stage : array<u32>;
@group(0) @binding(5) var<storage, read> w16_4 : array<${P}>;
@group(0) @binding(6) var<storage, read> mom : array<vec4<f32>>;
@group(0) @binding(7) var<storage, read_write> labels8 : array<u32>;
@group(0) @binding(8) var<uniform> qmeta_u : array<vec4<f32>, ${h}>;
@group(0) @binding(9) var<uniform> cls_strips_u : array<vec4<u32>, 4096>;
@group(0) @binding(10) var<uniform> cp : ClsParams;

@compute @workgroup_size(64, 4, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let sg = x4 >> 5u;
  var y : u32;
  var z : u32;
  if (cp.is_full != 0u) {
    y = wid.y * 4u + lid.y;
    z = wid.z;
  } else {
    let pk = cls_strips_u[wid.z >> 2u][wid.z & 3u];
    y = (pk & 255u) * 4u + lid.y;
    z = pk >> 8u;
  }
  let row_idx = z * 256u + y;
  let use_act = z < 192u;
  let a_base = row_idx * ${v}u + x4 + ${Ht}u;
  let s_base = ((z & 63u) * 256u + y) * ${b}u + x4;
  let mom_base = ${M}u + (row_idx * 2u + sg) * ${t}u;

  var feat : array<${P}, ${n}>;
${at(4,D=>H(D))}

  let w_cls = cp.w_vec4_off;
  let b_vec4 = cp.bias_off >> 2u;
${ko({chan:n,clsK4:s,nclass:r,V4:P,suf:G,readBiasStmt:"    let bv = qmeta_u[b_vec4 + k4];",biasExpr:D=>`bv.${["x","y","z","w"][D]}`,probCfg:p})}
}`,qmetaVec4Len:h,numConvs:u,totalWEffVec4s:z,useUniformWeff:S,csQ:m,halfPass0:L,halfPassConv:!c&&t>=16}}async function Wi(e,t,n,r,s,o,i,a,c){const l=N*N*N,u=i?l*4:l,p=t.dilations.length,m=t.cs/4,f=N*N*m*wt*4,v=(64*N+4)*t.cs*kt*4,b=(t.cs*2+4+(Xn+ao)*t.cs)*16,y=e.limits||{},M=Math.min(y.maxStorageBufferBindingSize??1/0,y.maxBufferSize??1/0);if(f>M||v>M||b>M||u>M){const qe=Math.ceil(Math.max(f,v,b,u)/1048576);throw new Error(`meshnet_fast_v4: LowMem128 max buffer (${qe} MiB) exceeds device limit (${M>>>20} MiB)`)}const _=Ii({cs:t.cs,chan:t.chan,nclass:t.nclass,clsK4:n.clsK4,dilations:t.dilations,activation:t.activation,norm:t.norm,hasF16:r,subgroupMode:s,numConvs:p,probCfg:i});console.log(`[WebGPU-V4-128M] ${t.chan}ch(cs=${t.cs})/${t.nclass}cls (${p} convs, ${t.activation}, norm=${t.norm}${i?", prob=3":""}) | ${r?"f16+sterbenz":"f32"} | ${Nr(s)} | ZYCX-4Q+64slice | maxBuf=${(Math.max(f,v,b,u)/1048576).toFixed(1)} MiB`);const w=GPUBufferUsage.STORAGE,h=GPUBufferUsage.UNIFORM,g=GPUBufferUsage.COPY_DST,x=GPUBufferUsage.COPY_SRC,z=N*N*ln,S=z*(r?2:4),k=r?Math.ceil(_.totalWEffVec4s/2)*16:_.totalWEffVec4s*16,B=!!(i&&f>=u),A=`128|${t.cs}|${r?1:0}|${u}|${B?1:0}`,W=_o(e,A,()=>{const qe=[],$e=ir(e,qe),Ee=$e.alloc,we={inpBuf:Ee(S,w|g|x),act8_0:Ee(f,w|g|x),act8_1:Ee(f,w|g|x),act8_2:Ee(f,w|g|x),act8_3:Ee(f,w|g|x),stageBuf:Ee(v,w),momBuf:Ee(b,w),labels8Buf:Ee(u,w|g|x),readbackBuf:Ee(u,GPUBufferUsage.MAP_READ|g),probPackTmpBuf:B?Ee(u,w|g|x):null};return{buffers:qe,named:we,bytes:$e.getBytes()}}),{inpBuf:K,act8_0:G,act8_1:P,act8_2:O,act8_3:F,stageBuf:U,momBuf:E,labels8Buf:L,readbackBuf:C,probPackTmpBuf:I}=W.named,j=[],Y=ir(e,j),R=Y.alloc,oe=R(r?n.wF16.byteLength:n.wF32.byteLength,w|g),H=R(n.qmetaF32.byteLength,w|h|g),ce=R(k,_.useUniformWeff?w|h:w),D=t.norm==="gn"&&!o?.disableConeSkip,te=R(Re*4,h|g),V=R(Re*4,h|g),ie=Array.from({length:p},()=>R(D?Re*4:16,w|g)),le=Array.from({length:p-1},()=>R(D?(Re+N*N)*4:16,w|g)),ee=R(16,h|g),X=R(16,h|g),se=Array.from({length:p},()=>R(48,h|g)),T=Array.from({length:p-1},()=>R(16,h|g)),q=Math.max(256,y.minUniformBufferOffsetAlignment||256),J=q>>>2,Z=20,Q=Math.max(1,(p-1)*Z),ue=R(Q*q,h|g),ne=new Uint32Array(Q*J);e.queue.writeBuffer(oe,0,r?n.wF16:n.wF32),e.queue.writeBuffer(H,0,n.qmetaF32);let ge;try{ge=await Ci(e,t,n,r,s,i,_)}catch(qe){for(const $e of j)$e.destroy();if(j.length=0,W.pooled)rn.get(e)===W&&Yn(e);else{for(const $e of W.buffers)$e.destroy();W.buffers.length=0}throw qe}const{pInit:_e,pMomFin:xe,pPrepW:fe,pFlush:re,pNorm:me,pNormHalo:Ae,pCls:pe,pConv0:Se,pConv:Qe}=ge,st=(qe,$e)=>e.createBindGroup({layout:qe,entries:$e.map((Ee,we)=>({binding:we,resource:Ee&&Ee.buffer?Ee:{buffer:Ee}}))}),ct=st(_e.bgl,[G,P,O,F]);{const qe=e.createCommandEncoder(),$e=qe.beginComputePass();$e.setPipeline(_e.pipe),$e.setBindGroup(0,ct),$e.dispatchWorkgroups(1,N,N),$e.end(),e.queue.submit([qe.finish()])}const pt=(_.halfPass0?Se.lo:Se.main).bgl,je=st(pt,[K,G,P,O,F,U,oe,E,{buffer:H,offset:0,size:t.cs*16},te,ee]),Ye=st(pe.bgl,[G,P,O,F,U,oe,E,L,H,V,X]),Je=B?R(16,h|g):null,vt=B?st(pe.bgl,[G,P,O,F,U,oe,E,L,H,V,Je]):null,Ze=zo({device:e,hasF16:r,nvox:l,outBufBytes:u,inpBuf:K,act8_0:G,labels8Buf:L,readbackBuf:C,pInit:_e,bgInit:ct,pCls:pe,bgCls:Ye,clsUbo:X,packed:n,modelEntry:o,probCfg:i,canGpuProb:B,probSlots:B?{clsUbo1:Je,bgCls1:vt,pass0HoldBuf:I,y0:G,y1:P,b:O,sup:F}:null,ownedBuffers:j,mkBuf:R}),Ct=se.map((qe,$e)=>st(xe.bgl,[oe,H,E,ce,ie[$e],qe])),qt=T.map((qe,$e)=>st(me.bgl,[G,P,O,F,U,E,le[$e],qe])),dt={buffer:ue,offset:0,size:32},Et=Array.from({length:p},(qe,$e)=>$e===0?null:st(re.bgl,[G,P,O,F,U,ie[$e],dt])),xt=_.halfPassConv?Qe.lo:Qe.main,gt=Array.from({length:p},(qe,$e)=>$e===0?null:st(xt.bgl,[G,P,O,F,U,E,ce,ie[$e],dt])),Ut=r?new Uint16Array(z):new Float32Array(z),Ft=new Uint8Array(N*N),et=new Uint32Array(Re),yt=new Uint32Array(Re+N*N),tt=new Uint32Array(12),ht=new Float32Array(tt.buffer),Ge=new Uint32Array(4),$t=(qe,$e,Ee,we,it,be,ut,Be)=>{const Me=qe*J;ne[Me]=$e?1:0,ne[Me+1]=Ee,ne[Me+2]=we,ne[Me+3]=it,ne[Me+4]=be,ne[Me+5]=ut,ne[Me+6]=Be,ne[Me+7]=0};let zt;async function De(qe,$e){if(qe.length!==l)throw new Error(`meshnet_fast_v4 expected ${l} voxels, got ${qe.length}`);const Ee=t.norm==="gn"&&!o?.disableConeSkip,we=await Ze.prepareInput({volume:qe,ioOpts:$e,useCone:Ee,padInputHost:Ut,headRowHost:Ft,hasF16Flag:r}),it=we.info,be=$o(Ft,it,t.dilations,Ee);zt=be.clsStrips??void 0;const ut=new Array(p);for(let Ue=0;Ue<p;Ue++){const Te=be.layers[Ue],ve=Te.isFull?Re:Te.mainStrips.length,Oe=Te.isFull||!Te.extStrips?0:Te.extStrips.length,Bt=Te.haloRows?Te.haloRows.length:0;if(Ue===0){!Te.isFull&&ve>0&&(et.set(Te.mainStrips,0),e.queue.writeBuffer(te,0,et.subarray(0,ve)),e.queue.writeBuffer(ie[0],0,et.subarray(0,ve))),ut[0]={L:Te,nMain:ve,nExt:Oe,nHalo:Bt};continue}const St=new Uint32Array(8),Ke=new Uint32Array(8),ke=new Uint32Array(8),de=new Uint32Array(8);if(!Te.isFull){if(ve>0){et.set(Te.mainStrips,0);for(let Wt=0;Wt<ve;Wt++)Ke[Te.mainStrips[Wt]>>>13]++;let Fe=0;for(let Wt=0;Wt<8;Wt++)St[Wt]=Fe,Fe+=Ke[Wt]}if(Te.mode==="bwd"&&Oe>0){const Fe=Array.from({length:8},()=>[]);for(let he=0;he<Oe;he++){const ye=Te.extStrips[he];Fe[ye>>>13].push((he&65535)<<16|ye)}let Wt=ve;for(let he=0;he<8;he++){ke[he]=Wt;const ye=Fe[he];de[he]=ye.length;for(let Mt=0;Mt<ye.length;Mt++)et[Wt++]=ye[Mt]}e.queue.writeBuffer(ie[Ue],0,et.subarray(0,ve+Oe))}else ve>0&&e.queue.writeBuffer(ie[Ue],0,et.subarray(0,ve))}const ae=Te.mode==="rpure"&&Bt>0||Te.mode==="bwd"&&Ue+1<p,Ce=Rr(t.dilations[Ue],ae),rt=(Ue-1)*Z,Ve=Te.bgStrip?Te.bgStrip.yWg*4:0,nt=Te.bgStrip?Te.bgStrip.z:0;for(let Fe=0;Fe<8;Fe++)$t(rt+Fe,Te.isFull,Fe*32,St[Fe],ke[Fe],Ce,Ve,nt);for(let Fe=0;Fe<6;Fe++)$t(rt+8+Fe,Te.isFull,Fe*32,St[Fe],0,0,0,0),$t(rt+14+Fe,!1,Fe*32,ke[Fe],0,0,0,0);ut[Ue]={L:Te,nMain:ve,nExt:Oe,nHalo:Bt,mainCount:Ke,extCount:de,layerBaseSlot:rt}}p>1&&e.queue.writeBuffer(ue,0,ne);let Be=a.execMode==="calibrate"&&e.__v4WinCalibrated?e.__v4WinFast?"pipelined":"paced":a.execMode;const Me=[];if(Be==="single"){const Ue=e.createCommandEncoder();we.runPrePasses(Ue,Me),be.clsSkipped&&(Ue.clearBuffer(L,0,u),be.clsStrips.length>0&&e.queue.writeBuffer(V,0,be.clsStrips));for(let Te=0;Te<p;Te++){const ve=ut[Te],{L:Oe,nMain:Bt,nHalo:St}=ve,Ke=Oe.nMomExt||0,ke=Oe.isFull?Re:Oe.normStrips?Oe.normStrips.length:0;if(Te===0){const ae=Oe.isFull?64:1,Ce=Oe.isFull?N:Bt,rt=!!(Oe.bgStrip&&St>0);if(Ge[0]=Oe.isFull?1:0,Ge[1]=Oe.bgStrip?Oe.bgStrip.yWg*4:0,Ge[2]=Oe.bgStrip?Oe.bgStrip.z:0,Ge[3]=0,e.queue.writeBuffer(ee,0,Ge),_.halfPass0)for(const[Ve,nt]of[[Se.lo,Se.bgLo],[Se.hi,Se.bgHi]]){const Fe=Ue.beginComputePass();Fe.setBindGroup(0,je),Ce>0&&(Fe.setPipeline(Ve.pipe),Fe.dispatchWorkgroups(1,ae,Ce)),rt&&(Fe.setPipeline(nt.pipe),Fe.dispatchWorkgroups(1,1,1)),Fe.end(),Me.push("conv0")}else{const Ve=Ue.beginComputePass();Ve.setBindGroup(0,je),Ce>0&&(Ve.setPipeline(Se.main.pipe),Ve.dispatchWorkgroups(1,ae,Ce)),rt&&(Ve.setPipeline(Se.bg.pipe),Ve.dispatchWorkgroups(1,1,1)),Ve.end(),Me.push("conv0")}}else{const ae=Qe,Ce=gt[Te],rt=Et[Te],{mainCount:Ve,extCount:nt,layerBaseSlot:Fe}=ve,Wt=Oe.mode==="rpure"&&!!Oe.bgStrip;for(let he=0;he<8;he++){if(he>=2){const _t=he-2,lt=Oe.isFull||Ve[_t]>0,Kt=!Oe.isFull&&Oe.mode==="bwd"&&nt[_t]>0;if(lt||Kt){const bt=Ue.beginComputePass();bt.setPipeline(re.pipe),lt&&(bt.setBindGroup(0,rt,[(Fe+8+_t)*q]),bt.dispatchWorkgroups(1,Oe.isFull?64:1,Oe.isFull?32:Ve[_t])),Kt&&(bt.setBindGroup(0,rt,[(Fe+14+_t)*q]),bt.dispatchWorkgroups(1,1,nt[_t])),bt.end(),Me.push("flushStage")}}const ye=Oe.isFull||Ve[he]>0,Mt=!Oe.isFull&&Oe.mode==="bwd"&&nt[he]>0,Ie=he===0&&Wt;if(!ye&&!Mt&&!Ie)continue;const en=[(Fe+he)*q],Lt=Oe.isFull?64:1,Pt=Oe.isFull?32:Ve[he];if(_.halfPassConv)for(const[_t,lt,Kt]of[[ae.lo,ae.extLo,ae.bgLo],[ae.hi,ae.extHi,ae.bgHi]]){const bt=Ue.beginComputePass();bt.setBindGroup(0,Ce,en),ye&&(bt.setPipeline(_t.pipe),bt.dispatchWorkgroups(1,Lt,Pt)),Mt&&(bt.setPipeline(lt.pipe),bt.dispatchWorkgroups(1,1,nt[he])),Ie&&(bt.setPipeline(Kt.pipe),bt.dispatchWorkgroups(1,1,1)),bt.end(),Me.push("convHidden")}else{const _t=Ue.beginComputePass();_t.setBindGroup(0,Ce,en),ye&&(_t.setPipeline(ae.main.pipe),_t.dispatchWorkgroups(1,Lt,Pt)),Mt&&(_t.setPipeline(ae.ext.pipe),_t.dispatchWorkgroups(1,1,nt[he])),Ie&&(_t.setPipeline(ae.bg.pipe),_t.dispatchWorkgroups(1,1,1)),_t.end(),Me.push("convHidden")}}}const de=Te+1<p?n.w0Vec4s+Te*n.hiddenVec4PerLayer:0;tt[0]=Te*n.metaStride,tt[1]=de,tt[2]=(Te+1)*n.metaStride,tt[3]=Te+1<p?1:0,tt[4]=Te===0?1:0,tt[5]=Oe.isFull?1:0,tt[6]=Bt,tt[7]=Ke*8,ht[8]=Oe.extWeight||0,tt[9]=0,tt[10]=0,tt[11]=0,e.queue.writeBuffer(se[Te],0,tt);{const ae=Ue.beginComputePass();ae.setBindGroup(0,Ct[Te]),ae.setPipeline(xe.pipe),ae.dispatchWorkgroups(t.cs,1,1),ae.end(),Me.push("momentsPrep")}if(Te+1<p){{const Ce=Ue.beginComputePass();Ce.setBindGroup(0,Ct[Te]),Ce.setPipeline(fe.pipe),Ce.dispatchWorkgroups(1,1,1),Ce.end(),Me.push("momentsPrep")}const ae=Oe.isFull?0:ke;if((ae>0||St>0)&&(ae>0&&yt.set(Oe.normStrips,0),St>0&&yt.set(Oe.haloRows,ae),e.queue.writeBuffer(le[Te],0,yt.subarray(0,ae+St))),Ge[0]=Oe.isFull?1:0,Ge[1]=Oe.bgStrip?Oe.bgStrip.z*N+Oe.bgStrip.yWg*4:0,Ge[2]=ae,Ge[3]=St,e.queue.writeBuffer(T[Te],0,Ge),Oe.isFull||ke>0||St>0){const Ce=Ue.beginComputePass();Ce.setBindGroup(0,qt[Te]),(Oe.isFull||ke>0)&&(Ce.setPipeline(me.pipe),Ce.dispatchWorkgroups(1,Oe.isFull?64:1,Oe.isFull?N:ke)),St>0&&(Ce.setPipeline(Ae.pipe),Ce.dispatchWorkgroups(1,Math.ceil(St/4),1)),Ce.end(),Me.push("normHalo")}}}return De.__passCategories=Me,Ze.finishAndReadback({enc:Ue,schedule:be,passCategories:Me,u4Tmp:Ge,ioOpts:$e})}const Le=Hn(e),He=typeof $e?.onProgress=="function"?$e.onProgress:null,ft=fo(be,p);let It=0,mt=-1;const Ne=Ue=>{if(!He)return;const Te=Math.min(.99,It/ft);let ve="";Ue>=0&&Ue!==mt&&(mt=Ue,ve=`Layer ${Ue+1}/${p}`),He(Te,ve)},Xe=uo(e,a.msPerStrip||e.__v4MsPerStrip||.12,Ne);let Pe=e.createCommandEncoder();we.runPrePasses(Pe,Me),be.clsSkipped&&(Pe.clearBuffer(L,0,u),be.clsStrips.length>0&&e.queue.writeBuffer(V,0,be.clsStrips));for(let Ue=0;Ue<p;Ue++){const Te=ut[Ue],{L:ve,nMain:Oe,nHalo:Bt}=Te,St=ve.nMomExt||0,Ke=ve.isFull?Re:ve.normStrips?ve.normStrips.length:0,ke=Gr(ve,Ue,p);if(Ue===0){const ae=ve.isFull?64:1,Ce=ve.isFull?N:Oe,rt=!!(ve.bgStrip&&Bt>0);if(Ge[0]=ve.isFull?1:0,Ge[1]=ve.bgStrip?ve.bgStrip.yWg*4:0,Ge[2]=ve.bgStrip?ve.bgStrip.z:0,Ge[3]=0,e.queue.writeBuffer(ee,0,Ge),_.halfPass0)for(const[Ve,nt]of[[Se.lo,Se.bgLo],[Se.hi,Se.bgHi]]){const Fe=Pe.beginComputePass();Fe.setBindGroup(0,je),Ce>0&&(Fe.setPipeline(Ve.pipe),Fe.dispatchWorkgroups(1,ae,Ce)),rt&&(Fe.setPipeline(nt.pipe),Fe.dispatchWorkgroups(1,1,1)),Fe.end(),Me.push("conv0")}else{const Ve=Pe.beginComputePass();Ve.setBindGroup(0,je),Ce>0&&(Ve.setPipeline(Se.main.pipe),Ve.dispatchWorkgroups(1,ae,Ce)),rt&&(Ve.setPipeline(Se.bg.pipe),Ve.dispatchWorkgroups(1,1,1)),Ve.end(),Me.push("conv0")}Be==="calibrate"?(e.queue.submit([Pe.finish()]),Pe=e.createCommandEncoder()):Be==="paced"&&(It+=ke.convWork,Pe=await Xe.submitChunk(Pe,ke.convWork,0,{forceUiYield:!0}))}else{const ae=Qe,Ce=gt[Ue],rt=Et[Ue],{mainCount:Ve,extCount:nt,layerBaseSlot:Fe}=Te,Wt=ve.mode==="rpure"&&!!ve.bgStrip;let he=0;for(let ye=0;ye<8;ye++){if(ye>=2){const Lt=ye-2,Pt=ve.isFull||Ve[Lt]>0,_t=!ve.isFull&&ve.mode==="bwd"&&nt[Lt]>0;if(Pt||_t){const lt=Pe.beginComputePass();lt.setPipeline(re.pipe),Pt&&(lt.setBindGroup(0,rt,[(Fe+8+Lt)*q]),lt.dispatchWorkgroups(1,ve.isFull?64:1,ve.isFull?32:Ve[Lt])),_t&&(lt.setBindGroup(0,rt,[(Fe+14+Lt)*q]),lt.dispatchWorkgroups(1,1,nt[Lt])),lt.end(),Me.push("flushStage")}}const Mt=ve.isFull||Ve[ye]>0,Ie=!ve.isFull&&ve.mode==="bwd"&&nt[ye]>0,en=ye===0&&Wt;if(Mt||Ie||en){const Lt=[(Fe+ye)*q],Pt=ve.isFull?64:1,_t=ve.isFull?32:Ve[ye];if(_.halfPassConv)for(const[lt,Kt,bt]of[[ae.lo,ae.extLo,ae.bgLo],[ae.hi,ae.extHi,ae.bgHi]]){const Tt=Pe.beginComputePass();Tt.setBindGroup(0,Ce,Lt),Mt&&(Tt.setPipeline(lt.pipe),Tt.dispatchWorkgroups(1,Pt,_t)),Ie&&(Tt.setPipeline(Kt.pipe),Tt.dispatchWorkgroups(1,1,nt[ye])),en&&(Tt.setPipeline(bt.pipe),Tt.dispatchWorkgroups(1,1,1)),Tt.end(),Me.push("convHidden")}else{const lt=Pe.beginComputePass();lt.setBindGroup(0,Ce,Lt),Mt&&(lt.setPipeline(ae.main.pipe),lt.dispatchWorkgroups(1,Pt,_t)),Ie&&(lt.setPipeline(ae.ext.pipe),lt.dispatchWorkgroups(1,1,nt[ye])),en&&(lt.setPipeline(ae.bg.pipe),lt.dispatchWorkgroups(1,1,1)),lt.end(),Me.push("convHidden")}he+=(Mt?ve.isFull?2048:Ve[ye]:0)+(Ie?nt[ye]:0)}if(Be==="calibrate"&&(he>=512||ye===7&&he>0)){const Lt=performance.now();e.queue.submit([Pe.finish()]),await e.queue.onSubmittedWorkDone();const Pt=performance.now()-Lt;if(Pe=e.createCommandEncoder(),It+=he,he>=512){const _t=Pt/he,lt=_t*Re;e.__v4WinCalibrated=!0,Xe.setMsPerStrip(_t),!Le.isWindowsSharedIgpu&&lt<io?(e.__v4WinFast=!0,Be="pipelined",console.log(`[WebGPU-V4-128M] Windows GPU calibration: estFullLayer=${lt.toFixed(1)}ms -> unthrottled pipelined mode`)):(e.__v4WinFast=!1,Be="paced",console.log(`[WebGPU-V4-128M] Windows GPU calibration: estFullLayer=${lt.toFixed(1)}ms -> TDR-safe 2-in-flight paced mode`),Ne(Ue))}he=0}else Be==="paced"&&he>0&&(he*Xe.getMsPerStrip()>=lo*.75||ye===7)&&(It+=he,Pe=await Xe.submitChunk(Pe,he,Ue),he=0)}}const de=Ue+1<p?n.w0Vec4s+Ue*n.hiddenVec4PerLayer:0;tt[0]=Ue*n.metaStride,tt[1]=de,tt[2]=(Ue+1)*n.metaStride,tt[3]=Ue+1<p?1:0,tt[4]=Ue===0?1:0,tt[5]=ve.isFull?1:0,tt[6]=Oe,tt[7]=St*8,ht[8]=ve.extWeight||0,tt[9]=0,tt[10]=0,tt[11]=0,e.queue.writeBuffer(se[Ue],0,tt);{const ae=Pe.beginComputePass();ae.setBindGroup(0,Ct[Ue]),ae.setPipeline(xe.pipe),ae.dispatchWorkgroups(t.cs,1,1),ae.end(),Me.push("momentsPrep")}if(Ue+1<p){{const Ce=Pe.beginComputePass();Ce.setBindGroup(0,Ct[Ue]),Ce.setPipeline(fe.pipe),Ce.dispatchWorkgroups(1,1,1),Ce.end(),Me.push("momentsPrep")}const ae=ve.isFull?0:Ke;if((ae>0||Bt>0)&&(ae>0&&yt.set(ve.normStrips,0),Bt>0&&yt.set(ve.haloRows,ae),e.queue.writeBuffer(le[Ue],0,yt.subarray(0,ae+Bt))),Ge[0]=ve.isFull?1:0,Ge[1]=ve.bgStrip?ve.bgStrip.z*N+ve.bgStrip.yWg*4:0,Ge[2]=ae,Ge[3]=Bt,e.queue.writeBuffer(T[Ue],0,Ge),ve.isFull||Ke>0||Bt>0){const Ce=Pe.beginComputePass();Ce.setBindGroup(0,qt[Ue]),(ve.isFull||Ke>0)&&(Ce.setPipeline(me.pipe),Ce.dispatchWorkgroups(1,ve.isFull?64:1,ve.isFull?N:Ke)),Bt>0&&(Ce.setPipeline(Ae.pipe),Ce.dispatchWorkgroups(1,Math.ceil(Bt/4),1)),Ce.end(),Me.push("normHalo")}}Be==="pipelined"?(e.queue.submit([Pe.finish()]),Pe=e.createCommandEncoder()):Be==="calibrate"?(e.queue.submit([Pe.finish()]),await e.queue.onSubmittedWorkDone(),Pe=e.createCommandEncoder(),It+=(Ue===0?ke.convWork:0)+ke.normWork,Ue===p-1&&!e.__v4WinCalibrated&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!Le.isWindowsSharedIgpu)):(It+=ke.normWork,Pe=await Xe.submitChunk(Pe,ke.normWork,Ue))}return Be==="paced"&&await Xe.waitBeforeFinalSubmit(),De.__passCategories=Me,Ze.finishAndReadback({enc:Pe,schedule:be,passCategories:Me,u4Tmp:Ge,ioOpts:$e,paced:Be==="paced",onProgress:He})}return Ze.warmupIoPipelines(),De.dispose=({keepSharedWorkspace:qe=!1}={})=>{Ze.dispose();for(const $e of j)$e.destroy();if(j.length=0,Y.resetBytes(),W.pooled)qe?W.inUse=!1:rn.get(e)===W&&Yn(e);else{for(const $e of W.buffers)$e.destroy();W.buffers.length=0}},De.gpuBytes=()=>W.bytes+Y.getBytes(),De.__passCategories=[],De.editSource=()=>({device:e,channels:t.chan,weights:c.w,bias:c.bias,activation:fn(t.activation),strips:zt,inputs:[G,P,E,O,F,U],scratch:[K,L,C],inferenceBytes:De.gpuBytes()}),De.__coneInfo=()=>({paddedVox:z,actMiB:f/1048576,mode:"LowMem128"}),De.__v4Plan=()=>a,De.kernels="v4-int8",De}async function Ti(e,t,n,r={}){return await qi(e,t,n,r)}async function qi(e,t,n,r={}){const s=t instanceof Uint8Array?t:new Uint8Array(t),o=`${r?.modelBinModel??""}|${r?.activation??""}|${r?.dilations?r.dilations.join(","):""}|${r?.classifierBias?JSON.stringify(r.classifierBias):""}`;let i=po.get(s),a=i?.get(o);if(!a){const Me=r?.modelBinModel?ci(s,r.modelBinModel):ii(s.buffer.slice(s.byteOffset,s.byteOffset+s.byteLength)),Le=ui(Me);r?.classifierBias&&Le.classifier&&(Le.classifier.bias=Float32Array.from(r.classifierBias));const He=di(r),ft=r?.dilations||He?.dilations||(Le.convs.length===25?[16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1]:Le.convs.length===9?[1,2,4,8,16,8,4,2,1]:wi),It=r?.activation||He?.activation||(Le.affines.length||Le.convs.length>=13?"gelu_tanh":"relu"),mt=Le.convs[0].outC,Ne=mt>8?Math.ceil(mt/8)*8:Math.ceil(mt/4)*4,Xe=fi(Le,{nx:N,ny:N,nz:N,cs:Ne,activation:It,dilations:ft}),Pe=zi(s,Le,Xe,r);a={desc:Le,d:Xe,packed:Pe},i||(i=new Map,po.set(s,i)),i.set(o,a)}const{d:c,packed:l}=a,{classifier:u}=a.desc,p=r?.outputType==="probability"?_i(r,c.nclass):null,m=!!e.features?.has?.("shader-f16")&&!r?.disableF16,f=bi(e,r),d=N*N*N,v=p?d*4:d,$=c.cs>=16,b=$?c.cs/2:c.cs,y=N*N*b*wt*4,M=N*N*b*kt*4,_=e.limits||{},w=Math.min(_.maxStorageBufferBindingSize??1/0,_.maxBufferSize??1/0),h=await ei(e,c,r,{actBytes:y,outBufBytes:v,hasF16:m}),g=e.__adapterInfo||e.adapterInfo||{},x=g.subgroupMinSize|0,z=g.subgroupMaxSize|0;if(h.subgroupMode=Nr(m?f:"none"),h.subgroupRange=e.features?.has?.("subgroups")&&x>0&&z>0?`${x}-${z}`:"none",e.__v4LastPlan=h,console.info(so(h,c)),h.layout==="LowMem128"&&c.cs>=8&&c.cs%4===0)return Wi(e,c,l,m,f,r,p,h,u);if(y>w||v>w){const Me=Math.max(y,v)>>>20;throw new Error(`meshnet_fast_v4: buffer (${Me} MiB) exceeds device limit (${w>>>20} MiB)`)}const S=h.chunkableStd,k=Li({cs:c.cs,chan:c.chan,nclass:c.nclass,clsK4:l.clsK4,dilations:c.dilations,activation:c.activation,norm:c.norm,hasF16:m,subgroupMode:f,splitHalves:$,probCfg:p,chunkableStd:S});console.log(`[WebGPU-V4] ${c.chan}ch(cs=${c.cs})/${c.nclass}cls (${c.dilations.length} convs, ${c.activation}, norm=${c.norm}${p?", prob=3":""}) | ${m?"f16+sterbenz":"f32"} | ${Nr(f)} | ZYCX-pad80 | maxBuf=${(Math.max(y,v)/1048576).toFixed(1)} MiB`);const B=GPUBufferUsage.STORAGE,A=GPUBufferUsage.COPY_DST,W=GPUBufferUsage.COPY_SRC,K=N*N*ln,G=K*(m?2:4),P=Xn*c.cs*16,O=ao*c.cs*16,F=(c.cs*2+4)*16,U=m?Math.ceil(k.totalWEffVec4s/2)*16:k.totalWEffVec4s*16,E=`std|${c.cs}|${$?1:0}|${m?1:0}|${v}`,L=_o(e,E,()=>{const Me=[],Le=ir(e,Me),He=Le.alloc,ft={inpBuf:He(G,B|A|W),act8_0:He(y,B|A|W),act8_1:He($?y:16,B|A|W),y8_0:He(M,B|A|W),y8_1:He($?M:16,B|A|W),momMainBuf:He(P,B),momExtBuf:He(O,B),momStatsBuf:He(F,B),labels8Buf:He(v,B|A|W),readbackBuf:He(v,GPUBufferUsage.MAP_READ|A)};return{buffers:Me,named:ft,bytes:Le.getBytes()}}),{inpBuf:C,act8_0:I,act8_1:j,y8_0:Y,y8_1:R,momMainBuf:oe,momExtBuf:H,momStatsBuf:ce,labels8Buf:D,readbackBuf:te}=L.named,V=[],ie=ir(e,V),le=ie.alloc,ee=le(m?l.wF16.byteLength:l.wF32.byteLength,B|A),X=le(l.qmetaF32.byteLength,B|A),se=le(U,k.useUniformWeff?B|GPUBufferUsage.UNIFORM:B),T=c.dilations.length,q=c.norm==="gn"&&!r?.disableConeSkip,J=Array.from({length:T},()=>le(q?Re*4:16,B|A)),Z=Array.from({length:T-1},()=>le(q?(Re+N*N)*4:16,B|A)),Q=le(q?Re*4:16,B|A),ue=le(16,GPUBufferUsage.UNIFORM|A),ne=le(16,GPUBufferUsage.UNIFORM|A),ge=Array.from({length:T},()=>le(48,GPUBufferUsage.UNIFORM|A)),_e=Array.from({length:T-1},()=>le(16,GPUBufferUsage.UNIFORM|A)),xe=Math.max(256,_.minUniformBufferOffsetAlignment||256),fe=xe>>>2,re=k.chunkableStd?Math.max(1,(T-1)*Or):0,me=k.chunkableStd?le(re*xe,GPUBufferUsage.UNIFORM|A):null,Ae=k.chunkableStd?new Uint32Array(re*fe):null,pe=k.chunkableStd?null:Array.from({length:T},()=>le(16,GPUBufferUsage.UNIFORM|A));e.queue.writeBuffer(ee,0,m?l.wF16:l.wF32),e.queue.writeBuffer(X,0,l.qmetaF32);let Se;try{Se=await Fi(e,c,l,m,f,$,p,k)}catch(Me){for(const Le of V)Le.destroy();if(V.length=0,L.pooled)rn.get(e)===L&&Yn(e);else{for(const Le of L.buffers)Le.destroy();L.buffers.length=0}throw Me}const{pInit:Qe,pMomFin:st,pPrepW:ct,pNorm:pt,pNormHalo:je,pCls:Ye,pConv0:Je,pConv:vt}=Se,Ze=(Me,Le)=>e.createBindGroup({layout:Me,entries:Le.map((He,ft)=>({binding:ft,resource:He&&He.buffer?He:{buffer:He}}))}),Ct=Ze(Qe.bgl,[I,j]);{const Me=e.createCommandEncoder(),Le=Me.beginComputePass();Le.setPipeline(Qe.pipe),Le.setBindGroup(0,Ct),Le.dispatchWorkgroups(1,N,N),Le.end(),e.queue.submit([Me.finish()])}const qt=(k.halfPass0?Je.lo:Je.main).bgl,dt=Ze(qt,[C,Y,R,ee,X,oe,H,J[0],ue]),Et=Ze(Ye.bgl,[Y,R,ee,X,oe,ce,D,Q,ne]),xt=!!(p&&$&&y>=v&&M>=v),gt=xt?le(16,GPUBufferUsage.UNIFORM|A):null,Ut=xt?Ze(Ye.bgl,[Y,R,ee,X,oe,ce,D,Q,gt]):null,Ft=zo({device:e,hasF16:m,nvox:d,outBufBytes:v,inpBuf:C,act8_0:I,labels8Buf:D,readbackBuf:te,pInit:Qe,bgInit:Ct,pCls:Ye,bgCls:Et,clsUbo:ne,packed:l,modelEntry:r,probCfg:p,canGpuProb:xt,probSlots:xt?{clsUbo1:gt,bgCls1:Ut,pass0HoldBuf:I,y0:Y,y1:R,b:j,sup:I}:null,ownedBuffers:V,mkBuf:le}),et=ge.map((Me,Le)=>Ze(st.bgl,[ee,X,oe,H,ce,se,J[Le],Me])),yt=_e.map((Me,Le)=>Ze(pt.bgl,[I,j,Y,R,oe,H,ce,Z[Le],Me])),tt=k.chunkableStd?{buffer:me,offset:0,size:32}:null,ht=k.halfPassConv?vt.lo:vt.main,Ge=Array.from({length:T},(Me,Le)=>Le===0?null:Ze(ht.bgl,[I,j,Y,R,oe,H,se,J[Le],k.chunkableStd?tt:pe[Le]])),$t=(Me,Le,He,ft,It,mt)=>{const Ne=Me*fe;Ae[Ne]=Le?1:0,Ae[Ne+1]=He,Ae[Ne+2]=ft,Ae[Ne+3]=0,Ae[Ne+4]=It,Ae[Ne+5]=mt,Ae[Ne+6]=0,Ae[Ne+7]=0},zt=(Me,Le,He,ft,It,mt,Ne,Xe)=>{if(!(mt<=0&&Ne<=0))if(k.halfPassConv){{const Pe=Me.beginComputePass();ft?Pe.setBindGroup(0,He,ft):Pe.setBindGroup(0,He),mt>0&&(Pe.setPipeline(Le.lo.pipe),Pe.dispatchWorkgroups(1,It,mt)),Ne>0&&(Pe.setPipeline(Le.extLo.pipe),Pe.dispatchWorkgroups(1,1,Ne)),Pe.end(),Xe.push("convHidden")}{const Pe=Me.beginComputePass();ft?Pe.setBindGroup(0,He,ft):Pe.setBindGroup(0,He),mt>0&&(Pe.setPipeline(Le.hi.pipe),Pe.dispatchWorkgroups(1,It,mt)),Ne>0&&(Pe.setPipeline(Le.extHi.pipe),Pe.dispatchWorkgroups(1,1,Ne)),Pe.end(),Xe.push("convHidden")}}else{const Pe=Me.beginComputePass();ft?Pe.setBindGroup(0,He,ft):Pe.setBindGroup(0,He),mt>0&&(Pe.setPipeline(Le.main.pipe),Pe.dispatchWorkgroups(1,It,mt)),Ne>0&&(Pe.setPipeline(Le.ext.pipe),Pe.dispatchWorkgroups(1,1,Ne)),Pe.end(),Xe.push("convHidden")}},De=m?new Uint16Array(K):new Float32Array(K),qe=new Uint8Array(N*N),$e=new Uint32Array(Re),Ee=new Uint32Array(Re+N*N),we=new Uint32Array(12),it=new Float32Array(we.buffer),be=new Uint32Array(4);let ut;async function Be(Me,Le){if(Me.length!==d)throw new Error(`meshnet_fast_v4 expected ${d} voxels, got ${Me.length}`);const He=c.norm==="gn"&&!r?.disableConeSkip,ft=await Ft.prepareInput({volume:Me,ioOpts:Le,useCone:He,padInputHost:De,headRowHost:qe,hasF16Flag:m}),It=ft.info,mt=$o(qe,It,c.dilations,He);ut=mt.clsStrips??void 0;let Ne=h.execMode==="calibrate"&&e.__v4WinCalibrated?e.__v4WinFast?"pipelined":"paced":h.execMode;const Xe=[];if(Ne==="single"&&!k.chunkableStd){const ke=e.createCommandEncoder();ft.runPrePasses(ke,Xe),mt.clsSkipped&&(ke.clearBuffer(D,0,v),mt.clsStrips.length>0&&e.queue.writeBuffer(Q,0,mt.clsStrips));for(let de=0;de<T;de++){const ae=mt.layers[de],Ce=ae.isFull?Re:ae.mainStrips.length,rt=ae.isFull||!ae.extStrips?0:ae.extStrips.length,Ve=ae.nMomExt||0,nt=ae.haloRows?ae.haloRows.length:0,Fe=ae.isFull?Re:ae.normStrips?ae.normStrips.length:0;if(!ae.isFull&&(Ce>0||rt>0)&&(Ce>0&&$e.set(ae.mainStrips,0),rt>0&&$e.set(ae.extStrips,Ce),e.queue.writeBuffer(J[de],0,$e.subarray(0,Ce+rt))),de===0){const he=ae.isFull?64:1,ye=ae.isFull?N:Ce,Mt=!!(ae.bgStrip&&nt>0);if(be[0]=ae.isFull?1:0,be[1]=ae.bgStrip?ae.bgStrip.yWg*4:0,be[2]=ae.bgStrip?ae.bgStrip.z:0,be[3]=0,e.queue.writeBuffer(ue,0,be),k.halfPass0){{const Ie=ke.beginComputePass();Ie.setBindGroup(0,dt),ye>0&&(Ie.setPipeline(Je.lo.pipe),Ie.dispatchWorkgroups(1,he,ye)),Mt&&(Ie.setPipeline(Je.bgLo.pipe),Ie.dispatchWorkgroups(1,1,1)),Ie.end(),Xe.push("conv0")}{const Ie=ke.beginComputePass();Ie.setBindGroup(0,dt),ye>0&&(Ie.setPipeline(Je.hi.pipe),Ie.dispatchWorkgroups(1,he,ye)),Mt&&(Ie.setPipeline(Je.bgHi.pipe),Ie.dispatchWorkgroups(1,1,1)),Ie.end(),Xe.push("conv0")}}else{const Ie=ke.beginComputePass();Ie.setBindGroup(0,dt),ye>0&&(Ie.setPipeline(Je.main.pipe),Ie.dispatchWorkgroups(1,he,ye)),Mt&&(Ie.setPipeline(Je.bg.pipe),Ie.dispatchWorkgroups(1,1,1)),Ie.end(),Xe.push("conv0")}}else{const he=c.dilations[de],ye=Ge[de],Mt=ae.isFull?64:1,Ie=ae.isFull?N:Ce,en=ae.mode==="rpure"&&nt>0||ae.mode==="bwd"&&de+1<T;be[0]=ae.isFull?1:0,be[1]=Ce,be[2]=Rr(he,en),be[3]=0,e.queue.writeBuffer(pe[de],0,be),zt(ke,vt,ye,null,Mt,Ie,rt,Xe)}const Wt=de+1<T?l.w0Vec4s+de*l.hiddenVec4PerLayer:0;we[0]=de*l.metaStride,we[1]=Wt,we[2]=(de+1)*l.metaStride,we[3]=de+1<T?1:0,we[4]=de===0?1:0,we[5]=ae.isFull?1:0,we[6]=Ce,we[7]=Ve*8,it[8]=ae.extWeight||0,we[9]=0,we[10]=0,we[11]=0,e.queue.writeBuffer(ge[de],0,we);{const he=ke.beginComputePass();he.setBindGroup(0,et[de]),he.setPipeline(st.pipe),he.dispatchWorkgroups(c.cs,1,1),he.end(),Xe.push("momentsPrep")}if(de+1<T){{const ye=ke.beginComputePass();ye.setBindGroup(0,et[de]),ye.setPipeline(ct.pipe),ye.dispatchWorkgroups(1,1,1),ye.end(),Xe.push("momentsPrep")}const he=ae.isFull?0:Fe;if((he>0||nt>0)&&(he>0&&Ee.set(ae.normStrips,0),nt>0&&Ee.set(ae.haloRows,he),e.queue.writeBuffer(Z[de],0,Ee.subarray(0,he+nt))),be[0]=ae.isFull?1:0,be[1]=ae.bgStrip?ae.bgStrip.z*N+ae.bgStrip.yWg*4:0,be[2]=he,be[3]=nt,e.queue.writeBuffer(_e[de],0,be),ae.isFull||Fe>0||nt>0){const ye=ke.beginComputePass();ye.setBindGroup(0,yt[de]),(ae.isFull||Fe>0)&&(ye.setPipeline(pt.pipe),ye.dispatchWorkgroups(1,ae.isFull?64:1,ae.isFull?N:Fe)),nt>0&&(ye.setPipeline(je.pipe),ye.dispatchWorkgroups(1,Math.ceil(nt/4),1)),ye.end(),Xe.push("normHalo")}}}return Be.__passCategories=Xe,Ft.finishAndReadback({enc:ke,schedule:mt,passCategories:Xe,u4Tmp:be,ioOpts:Le})}const Pe=Hn(e),Ue=typeof Le?.onProgress=="function"?Le.onProgress:null,Te=fo(mt,T);let ve=0,Oe=-1;const Bt=ke=>{if(!Ue)return;const de=Math.min(.99,ve/Te);let ae="";ke>=0&&ke!==Oe&&(Oe=ke,ae=`Layer ${ke+1}/${T}`),Ue(de,ae)},St=uo(e,h.msPerStrip||e.__v4MsPerStrip||.12,Bt);let Ke=e.createCommandEncoder();ft.runPrePasses(Ke,Xe),mt.clsSkipped&&(Ke.clearBuffer(D,0,v),mt.clsStrips.length>0&&e.queue.writeBuffer(Q,0,mt.clsStrips));for(let ke=0;ke<T;ke++){const de=mt.layers[ke],ae=de.isFull?Re:de.mainStrips.length,Ce=de.isFull||!de.extStrips?0:de.extStrips.length,rt=de.nMomExt||0,Ve=de.haloRows?de.haloRows.length:0,nt=de.isFull?Re:de.normStrips?de.normStrips.length:0,Fe=Gr(de,ke,T);if(!de.isFull&&(ae>0||Ce>0)&&(ae>0&&$e.set(de.mainStrips,0),Ce>0&&$e.set(de.extStrips,ae),e.queue.writeBuffer(J[ke],0,$e.subarray(0,ae+Ce))),ke===0){const he=de.isFull?64:1,ye=de.isFull?N:ae,Mt=!!(de.bgStrip&&Ve>0);if(be[0]=de.isFull?1:0,be[1]=de.bgStrip?de.bgStrip.yWg*4:0,be[2]=de.bgStrip?de.bgStrip.z:0,be[3]=0,e.queue.writeBuffer(ue,0,be),k.halfPass0){{const Ie=Ke.beginComputePass();Ie.setBindGroup(0,dt),ye>0&&(Ie.setPipeline(Je.lo.pipe),Ie.dispatchWorkgroups(1,he,ye)),Mt&&(Ie.setPipeline(Je.bgLo.pipe),Ie.dispatchWorkgroups(1,1,1)),Ie.end(),Xe.push("conv0")}{const Ie=Ke.beginComputePass();Ie.setBindGroup(0,dt),ye>0&&(Ie.setPipeline(Je.hi.pipe),Ie.dispatchWorkgroups(1,he,ye)),Mt&&(Ie.setPipeline(Je.bgHi.pipe),Ie.dispatchWorkgroups(1,1,1)),Ie.end(),Xe.push("conv0")}}else{const Ie=Ke.beginComputePass();Ie.setBindGroup(0,dt),ye>0&&(Ie.setPipeline(Je.main.pipe),Ie.dispatchWorkgroups(1,he,ye)),Mt&&(Ie.setPipeline(Je.bg.pipe),Ie.dispatchWorkgroups(1,1,1)),Ie.end(),Xe.push("conv0")}Ne==="calibrate"?(e.queue.submit([Ke.finish()]),Ke=e.createCommandEncoder()):Ne==="paced"&&(ve+=Fe.convWork,Ke=await St.submitChunk(Ke,Fe.convWork,0,{forceUiYield:!0}))}else{const he=c.dilations[ke],ye=Ge[ke],Mt=de.isFull?64:1,Ie=de.isFull?N:ae,en=de.mode==="rpure"&&Ve>0||de.mode==="bwd"&&ke+1<T,Lt=Rr(he,en);if(!k.chunkableStd)be[0]=de.isFull?1:0,be[1]=ae,be[2]=Lt,be[3]=0,e.queue.writeBuffer(pe[ke],0,be),zt(Ke,vt,ye,null,Mt,Ie,Ce,Xe);else if(Ne==="pipelined"||Ne==="single"){const Pt=(ke-1)*Or;$t(Pt,de.isFull,ae,Lt,0,0),e.queue.writeBuffer(me,Pt*xe,Ae.subarray(Pt*fe,(Pt+1)*fe)),zt(Ke,vt,ye,[Pt*xe],Mt,Ie,Ce,Xe)}else{const Pt=(ke-1)*Or,_t=Ne==="calibrate"?1024:Math.max(256,Math.min(4096,Math.round(lo/Math.max(.005,St.getMsPerStrip())))),lt=[];let Kt=0;if(de.isFull){const Tt=Math.max(4,Math.min(64,Math.round(_t/64)));for(let Yt=0;Yt<N;Yt+=Tt){const Dt=Math.min(Tt,N-Yt),tn=Pt+Kt++;$t(tn,!0,ae,Lt,Yt,0),lt.push({slotIdx:tn,mainY:64,mainCountZ:Dt,extCountZ:0,strips:Dt*64})}}else{const Tt=Math.max(256,_t);for(let Dt=0;Dt<ae;Dt+=Tt){const tn=Math.min(Tt,ae-Dt),kn=Pt+Kt++;$t(kn,!1,ae,Lt,Dt,0),lt.push({slotIdx:kn,mainY:1,mainCountZ:tn,extCountZ:0,strips:tn})}const Yt=Math.max(256,_t);for(let Dt=0;Dt<Ce;Dt+=Yt){const tn=Math.min(Yt,Ce-Dt),kn=Pt+Kt++;$t(kn,!1,ae,Lt,0,Dt),lt.push({slotIdx:kn,mainY:1,mainCountZ:0,extCountZ:tn,strips:tn})}}Kt>0&&e.queue.writeBuffer(me,Pt*xe,Ae.subarray(Pt*fe,(Pt+Kt)*fe));let bt=0;for(let Tt=0;Tt<lt.length;Tt++){const Yt=lt[Tt];if(zt(Ke,vt,ye,[Yt.slotIdx*xe],Yt.mainY,Yt.mainCountZ,Yt.extCountZ,Xe),Ne==="pipelined")continue;bt+=Yt.strips;const Dt=Tt===lt.length-1;if(Ne==="calibrate"&&(bt>=512||Dt&&bt>0)){const tn=performance.now();e.queue.submit([Ke.finish()]),await e.queue.onSubmittedWorkDone();const kn=performance.now()-tn;if(Ke=e.createCommandEncoder(),ve+=bt,bt>=512){const Do=kn/bt,rs=Do*Re;e.__v4WinCalibrated=!0,St.setMsPerStrip(Do),!Pe.isWindowsSharedIgpu&&rs<io?(e.__v4WinFast=!0,Ne="pipelined",console.log(`[WebGPU-V4] Windows GPU calibration: estFullLayer=${rs.toFixed(1)}ms -> unthrottled pipelined mode`)):(e.__v4WinFast=!1,Ne="paced",console.log(`[WebGPU-V4] Windows GPU calibration: estFullLayer=${rs.toFixed(1)}ms -> TDR-safe 2-in-flight paced mode`),Bt(ke))}bt=0}else Ne==="paced"&&(ve+=bt,Ke=await St.submitChunk(Ke,bt,ke),bt=0)}}}const Wt=ke+1<T?l.w0Vec4s+ke*l.hiddenVec4PerLayer:0;we[0]=ke*l.metaStride,we[1]=Wt,we[2]=(ke+1)*l.metaStride,we[3]=ke+1<T?1:0,we[4]=ke===0?1:0,we[5]=de.isFull?1:0,we[6]=ae,we[7]=rt*8,it[8]=de.extWeight||0,we[9]=0,we[10]=0,we[11]=0,e.queue.writeBuffer(ge[ke],0,we);{const he=Ke.beginComputePass();he.setBindGroup(0,et[ke]),he.setPipeline(st.pipe),he.dispatchWorkgroups(c.cs,1,1),he.end(),Xe.push("momentsPrep")}if(ke+1<T){{const ye=Ke.beginComputePass();ye.setBindGroup(0,et[ke]),ye.setPipeline(ct.pipe),ye.dispatchWorkgroups(1,1,1),ye.end(),Xe.push("momentsPrep")}const he=de.isFull?0:nt;if((he>0||Ve>0)&&(he>0&&Ee.set(de.normStrips,0),Ve>0&&Ee.set(de.haloRows,he),e.queue.writeBuffer(Z[ke],0,Ee.subarray(0,he+Ve))),be[0]=de.isFull?1:0,be[1]=de.bgStrip?de.bgStrip.z*N+de.bgStrip.yWg*4:0,be[2]=he,be[3]=Ve,e.queue.writeBuffer(_e[ke],0,be),de.isFull||nt>0||Ve>0){const ye=Ke.beginComputePass();ye.setBindGroup(0,yt[ke]),(de.isFull||nt>0)&&(ye.setPipeline(pt.pipe),ye.dispatchWorkgroups(1,de.isFull?64:1,de.isFull?N:nt)),Ve>0&&(ye.setPipeline(je.pipe),ye.dispatchWorkgroups(1,Math.ceil(Ve/4),1)),ye.end(),Xe.push("normHalo")}}if(Ne==="pipelined")e.queue.submit([Ke.finish()]),Ke=e.createCommandEncoder();else if(Ne==="calibrate")e.queue.submit([Ke.finish()]),await e.queue.onSubmittedWorkDone(),Ke=e.createCommandEncoder(),ve+=(ke===0||!k.chunkableStd?Fe.convWork:0)+Fe.normWork,ke===T-1&&!e.__v4WinCalibrated&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!Pe.isWindowsSharedIgpu);else if(Ne!=="single"){const he=(!k.chunkableStd&&ke>0?Fe.convWork:0)+Fe.normWork;ve+=he,Ke=await St.submitChunk(Ke,he,ke)}}return Ne==="paced"&&await St.waitBeforeFinalSubmit(),Be.__passCategories=Xe,Ft.finishAndReadback({enc:Ke,schedule:mt,passCategories:Xe,u4Tmp:be,ioOpts:Le,paced:Ne==="paced",onProgress:Ue})}return Ft.warmupIoPipelines(),Be.dispose=({keepSharedWorkspace:Me=!1}={})=>{Ft.dispose();for(const Le of V)Le.destroy();if(V.length=0,ie.resetBytes(),L.pooled)Me?L.inUse=!1:rn.get(e)===L&&Yn(e);else{for(const Le of L.buffers)Le.destroy();L.buffers.length=0}},Be.gpuBytes=()=>L.bytes+ie.getBytes(),Be.__passCategories=[],Be.editSource=()=>({device:e,channels:c.chan,weights:u.w,bias:u.bias,activation:fn(c.activation),strips:ut,inputs:[Y,R,oe,ce],scratch:[C,D,te],inferenceBytes:Be.gpuBytes()}),Be.__coneInfo=()=>({paddedVox:K,actMiB:y/1048576}),Be.__v4Plan=()=>h,Be.kernels="v4-int8",Be}var Ao="1.1.7",Wn=256,Ot=[Wn,Wn,Wn],xn=Wn*Wn*Wn,Co=12e4,Fo=12e4,Bo=2e3,Ei=new Set([1,2,5,6,13]),Oi=e=>e>=1&&e<=34?1:e>=35&&e<=68?2:0,Ri={outputType:"probability",softmaxTemperature:2,brainSupportTemperature:1,brainSupportPower:1,partialVolumeSigma:.65,probabilityGroups:{grayMatter:[2,6,8,9,14,15,16],whiteMatter:[1,5,13],mixedGrayWhite:[7,10,17],csf:[3,4,11,12]}},Ni={catLitePurePriorPower:3,catLitePriorStrength:.8,catLiteIntensityStrength:.75,catLiteMixelPrior:.35,catLiteCsfWmMixelPrior:6,catLiteSpatialWeight:.25,catLiteMinSupport:.03,catLiteSigmaFloor:.025,catLiteBiasBlockSize:16,catLiteBiasSmoothPasses:3},Gi=4,$n=new Map,Yr=new Map,Di=6e4,Gt=null,Zr=new WeakMap,Uo=new WeakSet,Kr=new Set,Mn={il:null,tt:null,runs:null,runLen:0,dirty:!1};function jr(e){const t=Zr.get(e);t!==void 0&&(clearTimeout(t),Zr.delete(e))}function mn(e){if(e){jr(e),Kr.delete(e);try{Yn(e)}catch{}}}function Vi(e){jr(e),Kr.add(e),!Uo.has(e)&&e.lost&&typeof e.lost.then=="function"&&(Uo.add(e),e.lost.then(()=>{mn(e),Gt===e&&(Gt=null)}).catch(()=>{}));const t=setTimeout(()=>{mn(e)},Di);typeof t.unref=="function"&&t.unref(),Zr.set(e,t)}function Lo(){for(const e of Array.from(Kr))mn(e);Gt&&ur(Gt),Mn.il=null,Mn.tt=null,Mn.runs=null,Mn.runLen=0,Mn.dirty=!1,Sa()}async function Io(e,t){if(e.__isLost||typeof e.popErrorScope!="function")return null;let n;const r=Promise.resolve().then(()=>e.popErrorScope());r.catch(()=>{});try{return await Promise.race([r,new Promise(s=>{n=setTimeout(()=>s(null),Math.max(1,t))})])}catch{return null}finally{n!==void 0&&clearTimeout(n)}}async function Wo(e,t){if(Gt&&!Gt.__isLost)return Gt;Gt=null;const n=await ls(e,t!==void 0?{timeoutMs:t}:void 0);return Gt=n,n}function ur(e){if(e){if(mn(e),!e.__isLost)try{e.destroy()}catch{}Gt===e&&(Gt=null)}}function Hi(e,t){const n=pn(e);if(t)return Nn(`models/${n}.bin`,t);const r=Qn[e]??Qn[n];if(!r)throw new ze("unsupported-option",`${e} is not in this entry point; import '@brainchop/core' or '@brainchop/core/${e}'`);return r()}async function To(e,t,n,r){const s=Hi(e,t),o=$n.get(s);if(o)return $n.delete(s),$n.set(s,o),o;let i=Yr.get(s);i||(i=(async()=>{const c=await fetch(s);if(!c.ok)throw new Error(`HTTP ${c.status}: ${c.statusText}`);const l=new Uint8Array(await c.arrayBuffer());for($n.set(s,l);$n.size>Gi;){const u=$n.keys().next().value;u!==void 0&&$n.delete(u)}return l})().finally(()=>{Yr.delete(s)}),Yr.set(s,i));let a;try{return await Promise.race([i,new Promise((c,l)=>{a=setTimeout(()=>{l(new ze("initialization-failed",`fetching weights for ${e} (${s}) timed out after ${n} ms`,r))},n)})])}catch(c){throw c instanceof ze?c:new ze("initialization-failed",`failed to load ${e} weights from ${s}: ${c instanceof Error?c.message:String(c)}`,r)}finally{clearTimeout(a)}}function Tn(e){return[[e[0],e[1],e[2],e[3]],[e[4],e[5],e[6],e[7]],[e[8],e[9],e[10],e[11]],[0,0,0,1]]}function Qr(e,t,n,r){if(e[0]!==n[0]||e[1]!==n[1]||e[2]!==n[2])return!1;const s=vr(t);if(!s)return!1;const o=Ls(s,r);for(let i=0;i<3;i++){const a=i*4;let c=Math.abs(o[a+3]);for(let l=0;l<3;l++)c+=Math.abs(o[a+l]-(i===l?1:0))*(n[l]-1);if(c>=.001)return!1}return!0}function Xi(e,t,n,r){const s={model:e,modelBinModel:e,quantize8Bit:!0,enableTranspose:!0,...r?Ri:{}};return n&&(s.disableSubgroups=!0),t==="low-memory"?(s.forceLowMem128=!0,s.webgpuExecMode="paced",s.__v4PlanReasonOverride="override"):t==="standard"?(s.forceLowMem128=!1,s.__v4PlanReasonOverride="override"):t==="recalibrate"&&(s.recalibrate=!0),s}function qo(e){let t=0;return(n,r,s)=>{if(!e)return;const o=Math.max(0,Math.min(1,Number.isFinite(r)?r:0)),i=Math.max(t,o);t=i;const a={stage:n,progress:i};s?.layer!==void 0&&(a.layer=s.layer),s?.totalLayers!==void 0&&(a.totalLayers=s.totalLayers),s?.message!==void 0&&(a.message=s.message),e(a)}}async function Eo(e){const{canonical:t,model:n,weightBytes:r,conformedImg:s,normOffset:o,normRange:i,normClamp:a,tissueMode:c,device:l,webgpuMode:u,disableSubgroups:p,timeoutMs:m,log:f,record:d,reportProgress:v}=e,$=!l,b=Math.min(os,Math.max(50,Math.floor(m/3))),y=l??await Wo(n,b),M=Xi(t,u,p,c),_=t==="mindgrab"?25:13,w=async(h,g)=>{jr(h);const x=h,z=typeof h.pushErrorScope=="function"&&typeof h.popErrorScope=="function";let S=!1,k=null,B,A,W=!1,K=!1,G=!1;z&&(h.pushErrorScope("out-of-memory"),S=!0);try{const P=(async()=>{v("load",.12,{message:`Setting up WebGPU V4 for ${t}`}),k=await Ti(h,r,void 0,g);const U=typeof k.__v4Plan=="function"?k.__v4Plan():null;U&&d(so(U)),v("inference",.3,{layer:0,totalLayers:_,message:c?"Estimating tissue priors":`Running ${t} inference`});const E=await k(s,{gpuNativeInput:!0,gpuNativeOutput:!0,normOffset:o,normRange:i,normClamp:a,onProgress:(L,C)=>{const I=Math.max(0,Math.min(1,Number(L)||0)),j=typeof C=="string"?/^Layer (\d+)\/(\d+)$/.exec(C):null;v("inference",.3+.55*I,{layer:j?Number(j[1]):void 0,totalLayers:j?Number(j[2]):_,message:C||void 0})}});if(e.editable&&E[0]instanceof Uint8Array)try{A=await oi(E[0],k.editSource()),A||d("[WebGPU] Skipping oversized or empty edit cache")}catch(L){d("[WebGPU] Feature capture unavailable: "+String(L))}return v("inference",.85,{layer:_,totalLayers:_,message:"Inference complete"}),E})();P.catch(()=>{});const O=[P,new Promise((U,E)=>{B=setTimeout(()=>{K=!0,E(new ze("inference-failed",`the ${n} WebGPU inference did not finish within ${m} ms; the GPU device may have been lost`,f))},m)})];h.lost&&typeof h.lost.then=="function"&&O.push(new Promise((U,E)=>{h.lost.then(L=>{x.__isLost=!0,G||E(new Error(`GPU device was lost during ${t} inference (${L?.message||L?.reason||"unknown"})`))}).catch(()=>{})}));const F=await Promise.race(O);if(G=!0,S){S=!1;const U=await Io(h,Math.min(Bo,m));if(U){const E=new Error(`WebGPU out of memory (${U.message||"allocation failed"})`);throw E.oomError=U,E}}return W=!0,{outputs:F,device:h,editCache:A}}catch(P){if(G=!0,S&&(S=!1,!K&&!x.__isLost)){const O=await Io(h,Math.min(Bo,m));O&&P&&typeof P=="object"&&!("oomError"in P)&&(P.oomError=O)}throw P}finally{G=!0,clearTimeout(B),K&&(x.__isLost=!0);const P=W&&!c&&!e.editable,O=k;if(O)try{O.dispose({keepSharedWorkspace:P})}catch{}P?Vi(h):mn(h)}};try{return await ni({device:y,modelEntry:M,freshDeviceTimeoutMs:b,runAttempt:(h,g)=>w(h,g),requestFreshDevice:$?async({failedDevice:h})=>{ur(h);try{return await Wo(n,b)}catch{return null}}:null,onRetry:({failureKind:h,error:g})=>{const x=`[WebGPU-V4] ${h} during inference (${g instanceof Error?g.message:String(g)}); retrying once in LowMem128 + paced`;d(x),v("load",.14,{message:"Retrying in low-memory WebGPU mode"})}})}catch(h){if($&&(Gt&&ur(Gt),y!==Gt&&ur(y)),h instanceof ze)throw h;const g=h instanceof Error?h.message:String(h);throw d(`brainchop-core: webgpu inference error: ${g}`),new ze("inference-failed",g,f)}}function Oo(e){const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){let r=e[n];r>0?r>1&&(r=1):r=0,t[n]=Math.floor(r*255+.5)}return t}function Jr(e,t,n,r){let s=0;for(let o=0;o<e.length;o++){const i=e[o];if(!Number.isFinite(i)){const a=`brainchop-core: ${t} tissue prior contains non-finite value at voxel ${o}`;throw r(a),new ze("inference-failed",a,n)}s+=i}if(!(s>0)){const o=`brainchop-core: ${t} tissue prior is empty (all zeros)`;throw r(o),new ze("inference-failed",o,n)}}async function Yi(e){const t=performance.now(),n=[],r=_=>{n.push(_),e.onLog?.(_)},s=qo(e.onProgress),o=pn(e.model),i=e.timeoutMs??Co,a=Math.min(i,Fo);s("load",0,{message:`Loading ${o} weights`}),e.noTurbo&&r(`[WebGPU-V4] running pure-JS V4 engine for ${o}`);const c=To(e.model,e.assetPath,a,n);let l;try{l=Ms(e.input)}catch(_){throw await c.catch(()=>{}),new ze("bad-input",_ instanceof Error?_.message:String(_),n)}s("conform",.15,{message:"Conforming volume to 256^3"});let u;try{u=Us({img:l.data,datatypeCode:l.header.datatypeCode,dims:l.header.dims,affine:l.header.affine,sclSlope:l.header.sclSlope,sclInter:l.header.sclInter,toRAS:!1,isLinear:!0,asFloat32:!1,fHigh:Ps,ct:!!e.ct,comply:!!e.comply,rejectConstant:!0})}catch(_){throw await c.catch(()=>{}),new ze("bad-input",_ instanceof Error?_.message:String(_),n)}const p=u.img;s("conform",.25),s("preprocess",.25,{message:"Computing intensity quantiles"});let m,f,d;if(o==="mindgrab"){const{qmin:_,qmax:w}=Ca(p,.02,.98);m=_;const h=w-_+.001;f=h>0?h:1,d=!0}else{const{qmin:_,qmax:w}=qs(p,.05,.95);m=_;const h=w-_;f=h>0?h:1,d=!1}s("preprocess",.3);const v=await c,$=`brainchop ${Ao} ${o}/${await zs(v)} webgpu`,{outputs:b,device:y,editCache:M}=await Eo({editable:e.editable&&o!=="mindgrab",canonical:o,model:e.model,weightBytes:v,conformedImg:p,normOffset:m,normRange:f,normClamp:d,tissueMode:!1,device:e.device,webgpuMode:e.webgpuMode,disableSubgroups:e.disableSubgroups,timeoutMs:i,log:n,record:r,reportProgress:s});try{const _=b[0];if(!_||_.length!==xn){const A=`brainchop-core: unexpected WebGPU output length (${_?.length??0})`;throw r(A),new ze("inference-failed",A,n)}const w=_ instanceof Uint8Array?_:new Uint8Array(_);s("postprocess",.85,{message:"Post-processing segmentation"});const h=[l.header.dims[1],l.header.dims[2],l.header.dims[3]];if(o==="mindgrab"){let A=!1;for(let F=0;F<xn;F++)if(w[F]>0){A=!0;break}if(!A){const F="mindgrab: the network found no brain; check the input contrast";throw r(F),new ze("inference-failed",F,n)}if(Ws(w,Ot,!0),e.borderMm&&e.borderMm>0&&Pa(w,Ot,1,1,1,e.borderMm),s("reslice",.93,{message:"Applying brain mask in native space"}),!Jn(l.header.stoXyz)){const F="brainchop-core: cannot reslice to the input grid; its sform is not a usable spatial transform";throw r(F),new ze("bad-input",F,n)}let W;Qr(Ot,u.affine,h,l.header.stoXyz)?W=w:W=xr({srcImg:w,srcDims:Ot,srcAffine:Tn(u.affine),dstDims:h,dstAffine:Tn(l.header.stoXyz),isLabel:!1,isProbability:!1,dstTypedArrayKind:"Uint8Array"}).img;let K;if(e.mask||e.borderMm!==void 0){const F=new Uint8Array(W.length);for(let U=0;U<W.length;U++)F[U]=W[U]>0?1:0;K=An(l.header,F,{datatypeCode:We.UINT8,sclSlope:1,sclInter:0,calMin:0,calMax:0,intentCode:wr,descrip:$})}const G=ha(l.data,l.header.datatypeCode,l.header.sclSlope,l.header.sclInter,W),P=An(l.header,G.data,{datatypeCode:l.header.datatypeCode,sclSlope:G.sclSlope,sclInter:G.sclInter,descrip:$}),O=performance.now()-t;return s("complete",1,{message:"Done"}),{image:P,mask:K,elapsedMs:O}}let g=0;for(let A=0;A<xn;A++)w[A]!==0&&g++;if(g===0){const A=`brainchop-core: categorical foreground is 0/${xn} voxels; segmentation is empty`;throw r(A),new ze("inference-failed",A,n)}try{Aa(w)}catch(A){const W=A instanceof Error?A.message:String(A);throw r(`brainchop-core: ${W}`),new ze("inference-failed",W,n)}let x;if(e.legacyCleanup){const A=new Is,[W]=A.bwlabel(w,Ot,6,!1,!1,Mn),K=Math.max(1e5,Math.floor(xn*.01));if(W>K){const G=`brainchop-core: categorical segmentation is excessively fragmented (${W} six-connected regions, cap ${K})`;throw r(G),new ze("inference-failed",G,n)}x=Ws(w,Ot,!1)}else{const A=new Is,[W,K]=A.bwlabel(w,Ot,6,!1,!1,Mn),G=Math.max(1e5,Math.floor(xn*.01));if(W>G){const P=`brainchop-core: categorical segmentation is excessively fragmented (${W} six-connected regions, cap ${G})`;throw r(P),new ze("inference-failed",P,n)}if(o==="mindsnap"){const[,P]=A.filterHierarchicalFromLabels(w,W,K,Ot,"all",!0,!0,Oi,!0);x=P instanceof Uint8Array?P:new Uint8Array(P)}else{const[,P]=A.filter18ClassFromLabels(w,W,K,Ot,Ei,!0,null,!0);x=P instanceof Uint8Array?P:new Uint8Array(P)}}s("reslice",.93,{message:e.saveConform?"Encoding conformed NIfTI":"Reslicing labels to native space"});let z;if(e.saveConform)z=An(l.header,x,{dims:Ot,pixDims:[1,1,1],affine:u.affine,datatypeCode:We.UINT8,sclSlope:1,sclInter:0,calMin:0,calMax:0,intentCode:wr,descrip:$});else{if(!Jn(l.header.stoXyz)){const W="brainchop-core: cannot reslice to the input grid; its sform is not a usable spatial transform";throw r(W),new ze("bad-input",W,n)}let A;Qr(Ot,u.affine,h,l.header.stoXyz)?A=x:A=xr({srcImg:x,srcDims:Ot,srcAffine:Tn(u.affine),dstDims:h,dstAffine:Tn(l.header.stoXyz),isLabel:!0,labelOutputType:"uint8"}).img,z=An(l.header,A,{dims:h,affine:l.header.stoXyz,preservePixDims:[l.header.pixDims[1],l.header.pixDims[2],l.header.pixDims[3]],datatypeCode:We.UINT8,sclSlope:1,sclInter:0,calMin:0,calMax:0,intentCode:wr,descrip:$})}const S=performance.now()-t;s("complete",1,{message:"Done"});const k=M&&vr(u.affine),B=e.saveConform?u.affine:l.header.stoXyz;return{image:z,elapsedMs:S,editCache:M&&k?{...M,model:o,dims:e.saveConform?[256,256,256]:h,transform:Ls(k,B)}:void 0}}catch(_){throw mn(y),_}}async function Zi(e){const t=performance.now(),n=[],r=_=>{n.push(_),e.onLog?.(_)},s=qo(e.onProgress),o=pn(e.model),i=e.timeoutMs??Co,a=Math.min(i,Fo);s("load",0,{message:`Loading ${o} weights`});const c=To(e.model,e.assetPath,a,n);let l;try{l=Ms(e.input)}catch(_){throw await c.catch(()=>{}),new ze("bad-input",_ instanceof Error?_.message:String(_),n)}s("conform",.15,{message:"Conforming volume to 256^3"});let u,p;try{const _=Us({img:l.data,datatypeCode:l.header.datatypeCode,dims:l.header.dims,affine:l.header.affine,sclSlope:l.header.sclSlope,sclInter:l.header.sclInter,toRAS:!1,isLinear:!0,asFloat32:!1,fHigh:Ps,ct:!!e.ct,comply:!!e.comply,rejectConstant:!0});u=_.affine,p=_.img}catch(_){throw await c.catch(()=>{}),new ze("bad-input",_ instanceof Error?_.message:String(_),n)}s("conform",.25),s("preprocess",.25,{message:"Computing intensity quantiles"});const{qmin:m,qmax:f}=qs(p,.05,.95),d=m,v=f-m>0?f-m:1;s("preprocess",.3);const $=await c,b=`brainchop ${Ao} ${o}/${await zs($)} webgpu pve`,{outputs:y,device:M}=await Eo({canonical:o,model:e.model,weightBytes:$,conformedImg:p,normOffset:d,normRange:v,normClamp:!1,tissueMode:!0,device:e.device,webgpuMode:e.webgpuMode,disableSubgroups:e.disableSubgroups,timeoutMs:i,log:n,record:r,reportProgress:s});mn(M);try{if(y.length!==3){const F=`brainchop-core: PVE expected 3 tissue priors, got ${y.length}`;throw r(F),new ze("inference-failed",F,n)}const _=y.map(F=>F instanceof Float32Array?F:Float32Array.from(F));y.length=0,Jr(_[0],"GM",n,r),Jr(_[1],"WM",n,r),Jr(_[2],"CSF",n,r),s("postprocess",.85,{message:"Fitting partial-volume tissues"});let w=Fa(p,d,v);p=null;const{tissues:h,stats:g}=Wa(_,w,Ot,Ni);w=null,g.applied&&g.tissueMeans&&g.tissueSigmas?r(`[PVE] means CSF=${g.tissueMeans.csf.toFixed(3)} GM=${g.tissueMeans.gray.toFixed(3)} WM=${g.tissueMeans.white.toFixed(3)}; sigmas CSF=${g.tissueSigmas.csf.toFixed(3)} GM=${g.tissueSigmas.gray.toFixed(3)} WM=${g.tissueSigmas.white.toFixed(3)}`):g.applied||r(`[PVE] skipped: ${g.reason??"unknown"}`);let x=h[0],z=h[1],S=h[2];h.length=0,_.length=0,s("reslice",.93,{message:e.saveConform?"Encoding conformed tissue maps":"Reslicing tissue maps to native space"});const k=[l.header.dims[1],l.header.dims[2],l.header.dims[3]];if(!e.saveConform&&!Jn(l.header.stoXyz)){const F="brainchop-core: cannot reslice to the input grid; its sform is not a usable spatial transform";throw r(F),new ze("bad-input",F,n)}const B=!e.saveConform&&Qr(Ot,u,k,l.header.stoXyz),A=F=>{if(e.saveConform)return An(l.header,Oo(F),{dims:Ot,pixDims:[1,1,1],affine:u,datatypeCode:We.UINT8,sclSlope:1/255,sclInter:0,calMin:0,calMax:1,intentCode:hr,descrip:b});const U=B?Oo(F):xr({srcImg:F,srcDims:Ot,srcAffine:Tn(u),dstDims:k,dstAffine:Tn(l.header.stoXyz),isLabel:!1,isProbability:!0}).img;return An(l.header,U,{dims:k,affine:l.header.stoXyz,preservePixDims:[l.header.pixDims[1],l.header.pixDims[2],l.header.pixDims[3]],datatypeCode:We.UINT8,sclSlope:1/255,sclInter:0,calMin:0,calMax:1,intentCode:hr,descrip:b})},W=A(S);S=null;const K=A(x),G=A(z);for(let F=0;F<xn;F++)x[F]=x[F]+z[F];z=null;const P=A(x);x=null;const O=performance.now()-t;return s("complete",1,{message:"Done"}),{gm:K,wm:G,csf:W,brain:P,elapsedMs:O}}catch(_){throw mn(M),_}}var es={mindgrab:{name:"mindgrab",colormap:Gn.mindgrab,description:"skull stripping in any modality",outputKind:"mask",capabilities:{ct:!0,comply:!0,saveConform:!1,mask:!0,border:!0}},"mindmap-fast":{name:"mindmap-fast",colormap:Gn["mindmap-fast"],description:"fast lightweight 18-class cortical and subcortical segmentation",outputKind:"labels",capabilities:{ct:!0,comply:!0,saveConform:!0,mask:!1,border:!1}},"16chan18cls":{name:"16chan18cls",colormap:Gn["16chan18cls"],description:"fast lightweight 18-class segmentation (alias for mindmap-fast)",outputKind:"labels",capabilities:{ct:!0,comply:!0,saveConform:!0,mask:!1,border:!1}},mindmap:{name:"mindmap",colormap:Gn.mindmap,description:"18-class cortical and subcortical segmentation",outputKind:"labels",capabilities:{ct:!0,comply:!0,saveConform:!0,mask:!1,border:!1}},mindsnap:{name:"mindsnap",colormap:Gn.mindsnap,description:"104-class Desikan-Killiany parcellation",outputKind:"labels",capabilities:{ct:!0,comply:!0,saveConform:!0,mask:!1,border:!1}}};function Kn(e,t,n){throw new ze("unsupported-option",`${e} does not support \`${t}\`: ${n}`)}function Ki(e){const t=Object.hasOwn(es,e.model)?es[e.model]:void 0;if(!t)throw new ze("unsupported-option",`unknown model '${e.model}'; expected one of ${Object.keys(es).join(", ")}`);const n=pn(e.model);if(!e.assetPath&&!Object.hasOwn(Qn,e.model)&&!Object.hasOwn(Qn,n))throw new ze("unsupported-option",`${e.model} is not in this entry point; import '@brainchop/core' or '@brainchop/core/${e.model}'`);const r=[];e.ct&&r.push("--ct"),e.comply&&r.push("--comply"),e.legacyCleanup&&(t.outputKind!=="labels"&&Kn(e.model,"legacyCleanup","this compatibility option is only for label models"),r.push("--legacy-cleanup")),e.saveConform&&(t.capabilities.saveConform||Kn(e.model,"saveConform","its output is the input image with non-brain voxels floored, so it is inherently in the input space"),r.push("--save-conform")),e.borderMm!==void 0&&!t.capabilities.border&&Kn(e.model,"borderMm","a mask border is only meaningful for a mask model"),e.mask&&!t.capabilities.mask&&Kn(e.model,"mask","a brain mask is only meaningful for a mask model");let s;if((e.mask||e.borderMm!==void 0)&&(s="/mask.nii",r.push("--mask",s)),e.borderMm!==void 0){if(!Number.isFinite(e.borderMm)||e.borderMm<0)throw new ze("unsupported-option",`borderMm must be a non-negative number, got ${e.borderMm}`);r.push("--border",String(e.borderMm))}return{args:r,maskPath:s}}var ji=12e4,Jt=null,Ro=Promise.resolve();function ts(){const e=Jt;if(Jt=null,!!e){e.idleTimer!==null&&clearTimeout(e.idleTimer),e.worker.onmessage=null,e.worker.onerror=null,e.worker.onmessageerror=null;try{e.worker.terminate()}catch{}}}function Qi(e){e.idleTimer!==null&&clearTimeout(e.idleTimer);const t=setTimeout(()=>{Jt===e&&ts()},ji);typeof t.unref=="function"&&t.unref(),e.idleTimer=t}async function Ji(e,t,n=!1){if(typeof Worker>"u")throw new ze("unsupported-option","this environment has no Worker; run with worker: false");const r=t.assetPath?`custom:${Nn("./worker.js",t.assetPath)}`:"bundled",s=async()=>{if(Jt&&Jt.key!==r&&ts(),!Jt){const $=t.assetPath?new Worker(Nn("./worker.js",t.assetPath),{type:"module"}):new Worker(self.location.href,{type:"module"});Jt={key:r,worker:$,idleTimer:null}}const i=Jt;i.idleTimer!==null&&(clearTimeout(i.idleTimer),i.idleTimer=null);const{worker:a}=i,{device:c,glContext:l,onLog:u,onProgress:p,worker:m,...f}=t;f.assetPath!==void 0&&(f.assetPath=Nn("",f.assetPath));let d,v=!1;try{return await new Promise(($,b)=>{a.onmessage=h=>{const g=h.data;if(g.type==="log"){u?.(g.line);return}if(g.type==="progress"){p?.(g.event);return}if(g.type==="profile-cache"){g.action==="write"&&g.storageKey&&g.payload?no({[g.storageKey]:g.payload}):g.action==="clear"&&to(null,g.storageKey??null);return}if(g.type==="backend-health"){zn({webgpuUnhealthy:!!g.webgpuUnhealthy,webgl2Unhealthy:!!g.webgl2Unhealthy},!1);return}if(g.type==="done"){$({image:g.image,mask:g.mask,editCache:g.editCache,tissues:g.tissues,elapsedMs:g.elapsedMs,backend:g.backend});return}g.resetWorker&&(v=!0),b(new ze(g.code,g.message,g.log))},a.onerror=h=>{v=!0,b(new ze("inference-failed",`the segmentation worker failed to start or threw: ${h.message??"unknown"}`))},a.onmessageerror=()=>{v=!0,b(new ze("inference-failed","the segmentation worker sent a message that could not be deserialized"))};const y=t.backend&&t.backend!=="auto"?t.backend:null,M=t.timeoutMs??(y&&y!=="cpu"?125e3:vs);d=setTimeout(()=>{v=!0,b(new ze("inference-failed",`the segmentation did not finish within ${M} ms`))},M);const _=_r(),w={maxTouchPoints:typeof navigator<"u"&&typeof navigator.maxTouchPoints=="number"?navigator.maxTouchPoints:void 0,search:typeof location<"u"&&location.search||"",profileCache:Za(),webgpuUnhealthy:_.webgpuUnhealthy,webgl2Unhealthy:_.webgl2Unhealthy};a.postMessage({input:e,options:f,tissueMode:n,hostContext:w})})}finally{if(clearTimeout(d),v)if(Jt===i)ts();else try{a.terminate()}catch{}else Jt===i&&(a.onmessage=null,a.onerror=null,a.onmessageerror=null,Qi(i))}},o=Ro.then(s,s);return Ro=o.then(()=>{},()=>{}),o}function No(e){const t=ns(),{webgl2Unhealthy:n}=_r(),r=n&&t.supported?null:Yo(e.model);if(r&&r.supported&&r.software===!1)try{return{acquired:{backend:"webgl2",glContext:dr(),ownsContext:!0},gl:r,cpu:t}}catch(s){if(t.supported)return zn({webgl2Unhealthy:!0}),{acquired:{backend:"cpu",ownsContext:!1},gl:r,cpu:t};throw s}if(t.supported)return{acquired:{backend:"cpu",ownsContext:!1},gl:r,cpu:t};if(r&&r.supported&&!r.software)try{return{acquired:{backend:"webgl2",glContext:dr(),ownsContext:!0},gl:r,cpu:t}}catch{return{acquired:null,gl:r,cpu:t}}return{acquired:null,gl:r,cpu:t}}async function el(e){const t=e.backend&&e.backend!=="auto"?e.backend:null;if(e.device&&t&&t!=="webgpu")throw new ze("unsupported-option",`backend: '${t}' was requested but a GPUDevice was supplied; a device selects the webgpu backend. Drop the device, or drop the backend.`);if(e.glContext&&t&&t!=="webgl2")throw new ze("unsupported-option",`backend: '${t}' was requested but a WebGL2RenderingContext was supplied; a context selects the webgl2 backend. Drop the glContext, or drop the backend.`);if(e.device){const l=fr,{maxStorageBufferBindingSize:u,maxBufferSize:p}=e.device.limits;if(u<l||p<l)throw new ze("device-too-small",`the supplied device allows ${Math.round(u/1048576)} MiB per storage binding and ${Math.round(p/1048576)} MiB per buffer, but WebGPU V4 needs at least ${Math.round(l/1048576)} MiB. Acquire one with acquireDevice('${e.model}').`);return{backend:"webgpu",device:e.device,ownsContext:!1}}if(e.glContext)return{backend:"webgl2",glContext:e.glContext,ownsContext:!1};const n=e.timeoutMs!==void 0?Math.min(e.timeoutMs,jn):jn,r=e.backend??"auto";if(r==="webgpu"){const l=await is(e.model,{timeoutMs:n});if(!l.supported){if(l.timedOut)throw new ze("no-adapter",l.reasons[0]??"requestAdapter timed out");await ls(e.model,{timeoutMs:n})}return{backend:"webgpu",ownsContext:!1}}if(r==="webgl2")return{backend:"webgl2",glContext:dr(),ownsContext:!0};if(r==="cpu"){const l=ns();if(!l.supported)throw new ze("no-webgpu",`the cpu backend cannot run here: ${l.reasons.join("; ")}`);return{backend:"cpu",ownsContext:!1}}let s=null;if(!_r().webgpuUnhealthy){if(s=await is(e.model,{timeoutMs:n}),s.supported&&!s.software)return{backend:"webgpu",ownsContext:!1};s.timedOut&&zn({webgpuUnhealthy:!0})}const{acquired:o,gl:i,cpu:a}=No(e);if(o)return o;const c="a software rasteriser, too slow and unreliable to run; make the page cross-origin isolated so the cpu backend can";throw new ze("no-webgpu",`no backend can run here.
  WebGPU: ${s?s.supported?c:s.reasons.join("; "):"previously failed on this device"}
  WebGL2: ${i?i.supported?c:i.reasons.join("; "):"previously failed on this device"}
  CPU:    ${a.reasons.join("; ")}`)}function ns(){const e=[];return typeof SharedArrayBuffer>"u"?e.push("this environment has no SharedArrayBuffer"):globalThis.crossOriginIsolated!==!0&&e.push("this page is not cross-origin isolated; serve it with Cross-Origin-Opener-Policy: same-origin and Cross-Origin-Embedder-Policy: require-corp"),{supported:e.length===0,reasons:e}}async function tl(e,t){return Go(e,t,!1)}async function nl(e,t){const n=await Go(e,t,!0);if(!n.tissues)throw new ze("inference-failed","missing tissue outputs");return{tissues:n.tissues,elapsedMs:n.elapsedMs,backend:n.backend,ranInWorker:n.ranInWorker}}async function Go(e,t,n){const r=e instanceof ArrayBuffer?new Uint8Array(e):new Uint8Array(e.buffer,e.byteOffset,e.byteLength);if(r.byteLength===0)throw new ze("bad-input","the input is empty");const{args:s,maskPath:o}=Ki(t);if(n&&((pn(t.model)!=="mindmap"||t.mask||t.borderMm||t.legacyCleanup)&&Kn(t.model,"tissue fractions","partial-volume tissue fractions are supported only for mindmap without mask or categorical cleanup options"),s.push("--pve")),t.worker&&(t.device||t.glContext))throw new ze("unsupported-option","worker cannot be combined with device or glContext: a GPUDevice and a WebGL2RenderingContext belong to the thread that created them and cannot cross into a worker");if(t.worker){const _=await Ji(r,t,n),w={image:_.image,elapsedMs:_.elapsedMs,backend:_.backend,ranInWorker:!0};return _.editCache&&(w.editCache=_.editCache),_.mask&&(w.mask=_.mask),_.tissues&&(w.tissues=_.tissues),w}const i=Jo(r),a=i?await ea(r):r,c=t.gzipOutput??i,l=!t.device&&!t.glContext&&(!t.backend||t.backend==="auto");let{backend:u,device:p,glContext:m,ownsContext:f}=await el(t);const d=async _=>{const w=c?await ta(_):_;return w.byteOffset===0&&w.byteLength===w.buffer.byteLength&&(typeof SharedArrayBuffer>"u"||!(w.buffer instanceof SharedArrayBuffer))?w.buffer:w.slice().buffer};if(u==="webgpu"){const _={editable:t.editable,model:t.model,input:a,device:p,ct:t.ct,comply:t.comply,saveConform:t.saveConform,legacyCleanup:t.legacyCleanup,noTurbo:t.noTurbo,mask:t.mask,borderMm:t.borderMm,assetPath:t.assetPath,timeoutMs:t.timeoutMs,webgpuMode:t.webgpuMode,disableSubgroups:t.disableSubgroups,onLog:t.onLog,onProgress:t.onProgress};try{if(n){const g=await Zi(_),[x,z,S,k]=await Promise.all([d(g.gm),d(g.wm),d(g.csf),d(g.brain)]);return{image:x,tissues:{gm:x,wm:z,csf:S,brain:k},elapsedMs:g.elapsedMs,backend:"webgpu",ranInWorker:!1}}const w=await Yi(_),h={image:await d(w.image),elapsedMs:w.elapsedMs,backend:"webgpu",ranInWorker:!1};return w.editCache&&(h.editCache=w.editCache),w.mask&&(h.mask=await d(w.mask)),h}catch(w){if(l&&hs(w)){zn({webgpuUnhealthy:!0}),Lo();let h=null;try{h=No(t)}catch{h=null}if(h?.acquired){const g=w instanceof Error?w.message:String(w),x=h.acquired.backend,z=x==="webgl2"?"WebGL2":"threaded CPU";t.onLog?.(`webgpu failed (${g}); falling back to ${z} backend`),t.onProgress?.({stage:"load",progress:0,message:x==="webgl2"?"WebGPU unavailable — switching to WebGL2":"WebGPU unavailable — switching to CPU"}),u=x,p=void 0,m=h.acquired.glContext,f=h.acquired.ownsContext}else throw w}else throw w}}const v=async(_,w,h=!1)=>{t.onProgress?.({stage:"load",progress:0,message:`Loading ${_} module`});let g=!1;try{return await aa({model:t.model,backend:_,glContext:w,input:a,args:t.noTurbo?[...s,"--no-turbo"]:s,primaryOutput:n?"/out_gm.nii":void 0,extraOutputs:n?["/out_wm.nii","/out_csf.nii","/out_brain.nii"]:o?[o]:[],assetPath:t.assetPath,timeoutMs:t.timeoutMs,onLog:x=>{t.onLog?.(x),!g&&/using\s+(cpu|webgl2)\s+backend/i.test(x)&&(g=!0,t.onProgress?.({stage:"inference",progress:.15,message:`Running ${t.model} (${_})`}))}})}finally{h&&w&&Zo(w)}};let $=u,b;try{b=await v(u,m,f)}catch(_){if(l&&u==="webgl2"&&ds(_)&&ns().supported){zn({webgl2Unhealthy:!0});const w=_ instanceof Error?_.message:String(_);t.onLog?.(`webgl2 failed (${w}); falling back to threaded CPU backend`),t.onProgress?.({stage:"load",progress:0,message:"WebGL2 unavailable — switching to CPU"}),$="cpu",b=await v("cpu")}else throw _}t.onProgress?.({stage:"complete",progress:1,message:"Done"});const y={image:await d(b.image),elapsedMs:b.elapsedMs,backend:$,ranInWorker:!1},M=o?b.extras.get(o):void 0;if(M&&(y.mask=await d(M)),n){const _=b.extras.get("/out_wm.nii"),w=b.extras.get("/out_csf.nii"),h=b.extras.get("/out_brain.nii");if(!_||!w||!h)throw new ze("inference-failed","missing WM/CSF/brain output");y.tissues={gm:y.image,wm:await d(_),csf:await d(w),brain:await d(h)}}return y}var qn=(e,t=[])=>self.postMessage(e,t);return Va(({action:e,storageKey:t,payload:n})=>{qn({type:"profile-cache",action:e,storageKey:t,payload:n})}),Qo(({webgpuUnhealthy:e,webgl2Unhealthy:t})=>{qn({type:"backend-health",webgpuUnhealthy:e,webgl2Unhealthy:t})}),self.onmessage=async e=>{try{const t=e.data.hostContext;t&&(Da({maxTouchPoints:t.maxTouchPoints,search:t.search}),t.profileCache&&no(t.profileCache),zn({webgpuUnhealthy:!!t.webgpuUnhealthy,webgl2Unhealthy:!!t.webgl2Unhealthy},!1));const n={...e.data.options,onLog:a=>qn({type:"log",line:a}),onProgress:a=>qn({type:"progress",event:a})},r=e.data.tissueMode?await nl(e.data.input,n):null,s=r?{...r,image:r.tissues.gm,mask:void 0}:await tl(e.data.input,n),o=[s.image],i="editCache"in s?s.editCache:void 0;i&&o.push(i.features.buffer,i.classifier.buffer,i.spans.buffer),s.mask&&o.push(s.mask),r&&o.push(r.tissues.wm,r.tissues.csf,r.tissues.brain),qn({type:"done",editCache:i,image:s.image,mask:s.mask,tissues:r?.tissues,elapsedMs:s.elapsedMs,backend:s.backend},o)}catch(t){const n=t,r=hs(t)||ds(t);if(r)try{Lo()}catch{}qn({type:"error",code:n&&n.code||"inference-failed",message:n&&n.message||String(t),log:n&&n.log,resetWorker:r})}},Vo}rl();var sl=Object.freeze({__proto__:null});export{sl as _};
