var qr=Object.defineProperty,Ir=Object.defineProperties;var Gr=Object.getOwnPropertyDescriptors;var Jn=Object.getOwnPropertySymbols;var go=Object.prototype.hasOwnProperty,_o=Object.prototype.propertyIsEnumerable;var Kt=Math.pow,mo=(e,t,n)=>t in e?qr(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,ut=(e,t)=>{for(var n in t||(t={}))go.call(t,n)&&mo(e,n,t[n]);if(Jn)for(var n of Jn(t))_o.call(t,n)&&mo(e,n,t[n]);return e},Bt=(e,t)=>Ir(e,Gr(t));var bo=(e,t)=>{var n={};for(var s in e)go.call(e,s)&&t.indexOf(s)<0&&(n[s]=e[s]);if(e!=null&&Jn)for(var s of Jn(e))t.indexOf(s)<0&&_o.call(e,s)&&(n[s]=e[s]);return n};var Fe=(e,t,n)=>new Promise((s,o)=>{var a=u=>{try{i(n.next(u))}catch(l){o(l)}},r=u=>{try{i(n.throw(u))}catch(l){o(l)}},i=u=>u.done?s(u.value):Promise.resolve(u.value).then(a,r);i((n=n.apply(e,t)).next())});import{z as jn,$ as Or,t as Nr,L as ho,Y as Tr,_ as jo,M as wo,a as Er}from"./vendor-niivue-Cvdr5q4M.js";import{l as Dr,n as Vr,p as Hr}from"./vendor-math-oqRZD8Fx.js";import"./vendor-FBY2Vxgc.js";(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const a of o)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&s(r)}).observe(document,{childList:!0,subtree:!0});function n(o){const a={};return o.integrity&&(a.integrity=o.integrity),o.referrerPolicy&&(a.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?a.credentials="include":o.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function s(o){if(o.ep)return;o.ep=!0;const a=n(o);fetch(o.href,a)}})();const Xr="modulepreload",jr=function(e,t){return new URL(e,t).href},vo={},vn=function(t,n,s){let o=Promise.resolve();if(n&&n.length>0){let l=function(c){return Promise.all(c.map(m=>Promise.resolve(m).then(d=>({status:"fulfilled",value:d}),d=>({status:"rejected",reason:d}))))};const r=document.getElementsByTagName("link"),i=document.querySelector("meta[property=csp-nonce]"),u=(i==null?void 0:i.nonce)||(i==null?void 0:i.getAttribute("nonce"));o=l(n.map(c=>{if(c=jr(c,s),c in vo)return;vo[c]=!0;const m=c.endsWith(".css"),d=m?'[rel="stylesheet"]':"";if(s)for(let p=r.length-1;p>=0;p--){const g=r[p];if(g.href===c&&(!m||g.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const f=document.createElement("link");if(f.rel=m?"stylesheet":Xr,m||(f.as="script"),f.crossOrigin="",f.href=c,u&&f.setAttribute("nonce",u),document.head.appendChild(f),m)return new Promise((p,g)=>{f.addEventListener("load",p),f.addEventListener("error",()=>g(new Error(`Unable to preload CSS for ${c}`)))})}))}function a(r){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=r,window.dispatchEvent(i),!i.defaultPrevented)throw r}return o.then(r=>{for(const i of r||[])i.status==="rejected"&&a(i.reason);return t().catch(a)})};function Yr(e){return new Worker(""+new URL("conform-worker-B0jILkNd.js",import.meta.url).href,{name:e==null?void 0:e.name})}const xt=256,zn=xt*xt*xt,fs=.999,Kr=.98;function Zr(e){var i,u,l;if(!e||!e.dims||!(e.img instanceof Uint8Array)||e.dims[1]!==xt||e.dims[2]!==xt||e.dims[3]!==xt||e.img.length!==zn)return!1;const t=(i=e.hdr)==null?void 0:i.pixDims;if(!(!t||Math.abs(Math.abs(t[1])-1)<.001&&Math.abs(Math.abs(t[2])-1)<.001&&Math.abs(Math.abs(t[3])-1)<.001))return!1;const s=(u=e.hdr)==null?void 0:u.scl_slope,o=(l=e.hdr)==null?void 0:l.scl_inter;if(!((s===void 0||s===0||Math.abs(s-1)<1e-6)&&(o===void 0||Math.abs(o)<1e-6)))return!1;const r=e.permRAS;return!(!r||r[0]!==-1||r[1]!==3||r[2]!==-2)}function Qr(){let e=null;return{set(t,n){e=t&&n&&n!==t.img?{volume:t,img:n}:null},get(t){return t?e&&e.volume===t?e.img:t.img:null},sync(t){e&&e.volume!==t&&(e=null)},clear(){e=null},hasDistinctBuffer(t){return!!(e&&(!t||e.volume===t))}}}function Jr(e,t){if(!(e instanceof ArrayBuffer))return e;switch(t){case 2:return new Uint8Array(e);case 4:return new Int16Array(e);case 8:return new Int32Array(e);case 16:return new Float32Array(e);case 64:return new Float64Array(e);case 256:return new Int8Array(e);case 512:return new Uint16Array(e);case 768:return new Uint32Array(e);case 1024:return new BigInt64Array(e);case 1280:return new BigUint64Array(e);default:return new Float32Array(e)}}function ea(e){return e[0]*(e[5]*e[10]-e[6]*e[9])-e[1]*(e[4]*e[10]-e[6]*e[8])+e[2]*(e[4]*e[9]-e[5]*e[8])}function ta(e){if(!e||e.length<16)return!1;for(let t=0;t<16;t++)if(!Number.isFinite(e[t]))return!1;return Math.abs(ea(e))>=1e-6}function na(e){const t=e[0],n=e[1],s=e[2],o=e[3],a=e[4],r=e[5],i=e[6],u=e[7],l=e[8],c=e[9],m=e[10],d=e[11],f=r*m-i*c,p=-(a*m-i*l),g=a*c-r*l,v=t*f+n*p+s*g;if(!Number.isFinite(v)||Math.abs(v)<1e-12)throw new Error("Cannot conform volume: singular affine transform.");const k=1/v,_=f*k,b=-(n*m-s*c)*k,S=(n*i-s*r)*k,M=p*k,h=(t*m-s*l)*k,x=-(t*i-s*a)*k,P=g*k,$=-(t*c-n*l)*k,R=(t*r-n*a)*k,C=-(_*o+b*u+S*d),z=-(M*o+h*u+x*d),L=-(P*o+$*u+R*d);return[_,b,S,C,M,h,x,z,P,$,R,L,0,0,0,1]}function sa(e,t){const n=new Array(16);for(let s=0;s<3;s++){const o=s*4,a=e[o],r=e[o+1],i=e[o+2],u=e[o+3];n[o]=a*t[0]+r*t[4]+i*t[8],n[o+1]=a*t[1]+r*t[5]+i*t[9],n[o+2]=a*t[2]+r*t[6]+i*t[10],n[o+3]=a*t[3]+r*t[7]+i*t[11]+u}return n[12]=0,n[13]=0,n[14]=0,n[15]=1,n}function oa(e,t,n,s,o=!1){const a=e*.5,r=t*.5,i=n*.5,u=s[0]*a+s[1]*r+s[2]*i+s[3],l=s[4]*a+s[5]*r+s[6]*i+s[7],c=s[8]*a+s[9]*r+s[10]*i+s[11],m=xt*.5;return o?[1,0,0,u-m,0,1,0,l-m,0,0,1,c-m,0,0,0,1]:[-1,0,0,u+m,0,0,1,l-m,0,-1,0,c+m,0,0,0,1]}function Mt(e,t,n){const s=n*(e-t);return s<=0?0:s>=255?255:Math.fround(s)}function ra(e){const t=e.length;if(t===0)return{n:0,rawMin:0,rawMax:0,srcMin:0,nz:0,flooredNegative:!1,binSize:0,hist:null};let n=1/0,s=-1/0,o=0,a=0;for(let c=0;c<t;c++){let m=e[c];Number.isFinite(m)||(m=0,e[c]=0),m<n&&(n=m),m>s&&(s=m),(m>=1e-15||m<=-1e-15)&&o++,m<0&&a++}let r=n,i=!1;r<0&&100*a/t<2&&(r=0,i=!0);const u=Math.fround((s-r)/1e3);if(!(u>0))return{n:t,rawMin:n,rawMax:s,srcMin:r,nz:o,flooredNegative:i,binSize:0,hist:null};const l=new Uint32Array(1e3);for(let c=0;c<t;c++){const m=Math.fround((e[c]-r)/u),d=m<=0?0:m>=999?999:Math.trunc(m);l[d]++}return{n:t,rawMin:n,rawMax:s,srcMin:r,nz:o,flooredNegative:i,binSize:u,hist:l}}function xo(e,t=fs){if(!e.hist||!(e.binSize>0))return{srcMin:e.srcMin,srcMax:e.rawMax,scale:1,flooredNegative:e.flooredNegative,degenerate:!0};const n=Math.max(0,Math.min(1,1-t)),s=e.n-Math.floor(n*e.nz);let o=0,a=0;for(;a<999&&(o+=e.hist[a],!(o+e.hist[a+1]>=s));a++);const r=Math.fround(a*e.binSize+e.srcMin),i=e.srcMin!==r?Math.fround(255/(r-e.srcMin)):1;return{srcMin:e.srcMin,srcMax:r,scale:i,flooredNegative:e.flooredNegative,degenerate:!1}}function aa(e,t){const n=e.length;if(t.degenerate){for(let a=0;a<n;a++){const r=e[a];e[a]=r<=0?0:r>=255?255:r}return}const{srcMin:s,scale:o}=t;for(let a=0;a<n;a++){const r=o*(e[a]-s);e[a]=r<=0?0:r>=255?255:r}}function ia({img:e,datatypeCode:t,dims:n,affine:s,sclSlope:o=1,sclInter:a=0,toRAS:r=!1,isLinear:i=!0,asFloat32:u=!1,fHigh:l=fs,inferenceFHigh:c=null}){const m=n[1]|0,d=n[2]|0,f=n[3]|0;if(m<1||d<1||f<1)throw new Error(`Invalid input volume dimensions: [${m}, ${d}, ${f}]`);const p=Array.isArray(s[0])?s.flat():Array.from(s);if(!ta(p))throw new Error("Cannot conform volume: invalid or singular affine matrix.");const g=Jr(e,t),v=m*d*f;if(!g||g.length<v)throw new Error(`Input buffer length (${g?g.length:0}) is smaller than ${m}x${d}x${f}`);const k=Number.isFinite(o)&&o!==0?o:1,_=Number.isFinite(a)?a:0,b=new Float32Array(v),S=g instanceof BigInt64Array||g instanceof BigUint64Array;let M=0;if(S)for(let w=0;w<v;w++){const B=Number(g[w])*k+_;Number.isFinite(B)?(b[w]=B,M++):b[w]=0}else if(k===1&&_===0)for(let w=0;w<v;w++){const B=g[w];Number.isFinite(B)?(b[w]=B,M++):b[w]=0}else for(let w=0;w<v;w++){const B=g[w]*k+_;Number.isFinite(B)?(b[w]=B,M++):b[w]=0}if(M===0)throw new Error("Input volume contains no finite voxel values.");const h=ra(b),x=xo(h,l),P=c!=null&&!u?xo(h,c):null,$=!!(P&&!x.degenerate&&P.scale!==x.scale),R=oa(m,d,f,p,r),C=na(p),z=sa(C,R);let L=m===xt&&d===xt&&f===xt;for(let w=0;w<3&&L;w++){const B=w*4;let W=Math.abs(z[B+3]);for(let O=0;O<3;O++)W+=Math.abs(z[B+O]-(w===O?1:0))*(xt-1);L=W<.001}const j=u?new Float32Array(zn):new Uint8Array(zn);let Q=null;if($){Q=new Uint8Array(zn);const w=x.srcMin,B=x.scale,W=P.scale;if(L)for(let O=0;O<zn;O++){const T=b[O],F=Mt(T,w,B);j[O]=F<=0?0:F>=255?255:Math.round(F);const D=Mt(T,w,W);Q[O]=D<=0?0:D>=255?255:Math.round(D)}else{const O=Mt(h.rawMin,w,B);O!==0&&j.fill(Math.min(255,Math.max(0,Math.round(O))));const T=Mt(h.rawMin,w,W);T!==0&&Q.fill(Math.min(255,Math.max(0,Math.round(T))));const F=z[0],D=z[1],J=z[2],te=z[3],H=z[4],ue=z[5],_e=z[6],de=z[7],ce=z[8],Y=z[9],ne=z[10],A=z[11],K=m*d,G=m-1,re=d-1,ie=f-1;let ae=0;if(i)for(let q=0;q<xt;q++){const ee=q*J+te,N=q*_e+de,Ae=q*ne+A;for(let se=0;se<xt;se++){const xe=se*D+ee,he=se*ue+N,Ie=se*Y+Ae;for(let ze=0;ze<xt;ze++,ae++){const qe=ze*F+xe,We=ze*H+he,Le=ze*ce+Ie,Pe=Math.floor(qe),Te=Math.floor(We),Ge=Math.floor(Le);if(Pe<0||Te<0||Ge<0||Pe>=G||Te>=re||Ge>=ie)continue;const Ee=Pe+Te*m+Ge*K,Je=b[Ee],Lt=b[Ee+1],wt=b[Ee+m],ct=b[Ee+m+1],It=b[Ee+K],Gt=b[Ee+K+1],Ot=b[Ee+m+K],yt=b[Ee+m+K+1];if(Je<=w&&Lt<=w&&wt<=w&&ct<=w&&It<=w&&Gt<=w&&Ot<=w&&yt<=w){j[ae]=0,Q[ae]=0;continue}const vt=qe-Pe,$t=We-Te,Et=Le-Ge,kt=1-vt,bt=1-$t,Wt=1-Et,Nt=Mt(Je,w,B)*kt+Mt(Lt,w,B)*vt,tn=Mt(wt,w,B)*kt+Mt(ct,w,B)*vt,Rt=Mt(It,w,B)*kt+Mt(Gt,w,B)*vt,zt=Mt(Ot,w,B)*kt+Mt(yt,w,B)*vt,it=Math.fround((Nt*bt+tn*$t)*Wt+(Rt*bt+zt*$t)*Et);j[ae]=it<=0?0:it>=255?255:Math.floor(it+.5);const Ct=Mt(Je,w,W)*kt+Mt(Lt,w,W)*vt,pt=Mt(wt,w,W)*kt+Mt(ct,w,W)*vt,nn=Mt(It,w,W)*kt+Mt(Gt,w,W)*vt,Z=Mt(Ot,w,W)*kt+Mt(yt,w,W)*vt,Pt=Math.fround((Ct*bt+pt*$t)*Wt+(nn*bt+Z*$t)*Et);Q[ae]=Pt<=0?0:Pt>=255?255:Math.floor(Pt+.5)}}}else for(let q=0;q<xt;q++){const ee=q*J+te,N=q*_e+de,Ae=q*ne+A;for(let se=0;se<xt;se++){const xe=se*D+ee,he=se*ue+N,Ie=se*Y+Ae;for(let ze=0;ze<xt;ze++,ae++){const qe=Math.round(ze*F+xe),We=Math.round(ze*H+he),Le=Math.round(ze*ce+Ie);if(qe<0||We<0||Le<0||qe>=m||We>=d||Le>=f)continue;const Pe=b[qe+We*m+Le*K],Te=Mt(Pe,w,B);j[ae]=Te<=0?0:Te>=255?255:Math.floor(Te+.5);const Ge=Mt(Pe,w,W);Q[ae]=Ge<=0?0:Ge>=255?255:Math.floor(Ge+.5)}}}}}else if(aa(b,x),L)if(u)for(let w=0;w<zn;w++)j[w]=b[w]*(1/255);else for(let w=0;w<zn;w++){const B=b[w];j[w]=B<=0?0:B>=255?255:Math.round(B)}else{let w=b[0];for(let re=1;re<v;re++)b[re]<w&&(w=b[re]);w!==0&&j.fill(u?w*(1/255):Math.min(255,Math.max(0,Math.round(w))));const B=z[0],W=z[1],O=z[2],T=z[3],F=z[4],D=z[5],J=z[6],te=z[7],H=z[8],ue=z[9],_e=z[10],de=z[11],ce=m*d,Y=m-1,ne=d-1,A=f-1,K=1/255;let G=0;if(i)for(let re=0;re<xt;re++){const ie=re*O+T,ae=re*J+te,q=re*_e+de;for(let ee=0;ee<xt;ee++){const N=ee*W+ie,Ae=ee*D+ae,se=ee*ue+q;for(let xe=0;xe<xt;xe++,G++){const he=xe*B+N,Ie=xe*F+Ae,ze=xe*H+se,qe=Math.floor(he),We=Math.floor(Ie),Le=Math.floor(ze);if(qe<0||We<0||Le<0||qe>=Y||We>=ne||Le>=A)continue;const Pe=he-qe,Te=Ie-We,Ge=ze-Le,Ee=1-Pe,Je=1-Te,Lt=1-Ge,wt=qe+We*m+Le*ce,ct=b[wt]*Ee+b[wt+1]*Pe,It=b[wt+m]*Ee+b[wt+m+1]*Pe,Gt=b[wt+ce]*Ee+b[wt+ce+1]*Pe,Ot=b[wt+m+ce]*Ee+b[wt+m+ce+1]*Pe,yt=(ct*Je+It*Te)*Lt+(Gt*Je+Ot*Te)*Ge;if(u)j[G]=yt<=0?0:yt>=255?1:yt*K;else{const vt=Math.fround(yt);j[G]=vt<=0?0:vt>=255?255:Math.floor(vt+.5)}}}}else for(let re=0;re<xt;re++){const ie=re*O+T,ae=re*J+te,q=re*_e+de;for(let ee=0;ee<xt;ee++){const N=ee*W+ie,Ae=ee*D+ae,se=ee*ue+q;for(let xe=0;xe<xt;xe++,G++){const he=Math.round(xe*B+N),Ie=Math.round(xe*F+Ae),ze=Math.round(xe*H+se);if(he<0||Ie<0||ze<0||he>=m||Ie>=d||ze>=f)continue;const qe=b[he+Ie*m+ze*ce];u?j[G]=qe<=0?0:qe>=255?1:qe*K:j[G]=qe<=0?0:qe>=255?255:Math.floor(qe+.5)}}}}const oe={img:j,dims:[3,xt,xt,xt,1,1,1,1],pixDims:[1,1,1,1,1,0,0,0],affine:R,datatypeCode:u?16:2,bitsPerVoxel:u?32:8,sclSlope:1,sclInter:0,calMin:0,calMax:0};return c!=null&&(oe.inferenceImg=Q),oe}let On=null,la=1;const En=new Map;function ua(e){On&&(On.terminate(),On=null);for(const{reject:t}of En.values())t(e);En.clear()}function ca(){if(On)return On;const e=new Yr({});return e.onmessage=t=>{const{id:n,result:s,error:o}=t.data,a=En.get(n);a&&(En.delete(n),o?a.reject(new Error(o)):a.resolve(s))},e.onerror=t=>{const n=(t==null?void 0:t.message)||"Conform worker crashed";ua(new Error(n))},On=e,e}function fa(e){return typeof Worker=="undefined"?Promise.resolve(ia(e)):new Promise((t,n)=>{const s=la++;En.set(s,{resolve:t,reject:n});try{ca().postMessage({id:s,payload:e})}catch(o){En.delete(s),n(o)}})}function pa(e,t){const n=Object.assign(Object.create(Object.getPrototypeOf(e)||Object.prototype),JSON.parse(JSON.stringify(e)));return n.datatypeCode=t.datatypeCode,n.numBitsPerVoxel=t.bitsPerVoxel,n.scl_slope=t.sclSlope,n.scl_inter=t.sclInter,n.cal_min=t.calMin,n.cal_max=t.calMax,n.dims=t.dims,n.pixDims=t.pixDims,n.affine=[[t.affine[0],t.affine[1],t.affine[2],t.affine[3]],[t.affine[4],t.affine[5],t.affine[6],t.affine[7]],[t.affine[8],t.affine[9],t.affine[10],t.affine[11]],[0,0,0,1]],n.sform_code=1,n.qform_code=0,n}const gs={name:"conform",description:"Reslice to 256×256×256 isotropic 1 mm volume with negative-ringing floor and 0–99.9% intensity scaling",options:[{name:"toRAS",type:"checkbox",label:"Output RAS orientation",default:!1},{name:"isLinear",type:"checkbox",label:"Linear interpolation",default:!0},{name:"asFloat32",type:"checkbox",label:"Output as Float32",default:!1}],apply(s,o){return Fe(this,arguments,function*(e,t,n={}){var l,c,m,d,f,p;const a=(l=n.inferenceFHigh)!=null?l:null,r={img:t,datatypeCode:e.datatypeCode,dims:[...e.dims],affine:Array.isArray(e.affine[0])?e.affine.flat():[...e.affine],sclSlope:e.scl_slope||1,sclInter:e.scl_inter||0,toRAS:(c=n.toRAS)!=null?c:!1,isLinear:(m=n.isLinear)!=null?m:!0,asFloat32:(d=n.asFloat32)!=null?d:!1,fHigh:(f=n.fHigh)!=null?f:fs,inferenceFHigh:a},i=yield fa(r),u={hdr:pa(e,i),img:i.img};return a!=null&&(u.inferenceImg=(p=i.inferenceImg)!=null?p:i.img),u})}},Mn=new WeakMap;class ma{getLabelMeta(t){return Mn.get(t)||null}idx(t,n,s,o){return s*o[0]*o[1]+n*o[0]+t}check_previous_slice(t,n,s,o,a,r,i,u,l,c){let m=0;if(!a)return 0;const d=t[this.idx(s,o,a,r)];if(i>=6){const f=this.idx(s,o,a-1,r);d===t[f]&&(l[m++]=n[f])}if(i>=18){if(s){const f=this.idx(s-1,o,a-1,r);d===t[f]&&(l[m++]=n[f])}if(o){const f=this.idx(s,o-1,a-1,r);d===t[f]&&(l[m++]=n[f])}if(s<r[0]-1){const f=this.idx(s+1,o,a-1,r);d===t[f]&&(l[m++]=n[f])}if(o<r[1]-1){const f=this.idx(s,o+1,a-1,r);d===t[f]&&(l[m++]=n[f])}}if(i===26){if(s&&o){const f=this.idx(s-1,o-1,a-1,r);d===t[f]&&(l[m++]=n[f])}if(s<r[0]-1&&o){const f=this.idx(s+1,o-1,a-1,r);d===t[f]&&(l[m++]=n[f])}if(s&&o<r[1]-1){const f=this.idx(s-1,o+1,a-1,r);d===t[f]&&(l[m++]=n[f])}if(s<r[0]-1&&o<r[1]-1){const f=this.idx(s+1,o+1,a-1,r);d===t[f]&&(l[m++]=n[f])}}return m?(this.fill_tratab(u,l,m,c),l[0]):0}do_initial_labelling(t,n,s,o=null){const a=n[0]|0,r=n[1]|0,i=n[2]|0,u=a*r,l=u*i;let c=1;const m=8192;let d=m,f=new Uint32Array(d),p;if(s===6&&o&&o.il&&o.il.length===l){if(p=o.il,o.dirty)p.fill(0);else if(o.runs&&o.runLen>0){const _=o.runs,b=o.runLen;for(let S=0;S<b;S+=2)p.fill(0,_[S],_[S+1])}}else p=new Uint32Array(l),s===6&&o&&(o.il=p,o.runs=null,o.runLen=0,o.dirty=!1);if(s===6){o&&(o.dirty=!0);const _=(t instanceof Uint8Array||t instanceof Uint8ClampedArray)&&(t.byteOffset&3)===0&&(a&3)===0&&t.length>=l?new Uint32Array(t.buffer,t.byteOffset,l>>2):null;let b=o&&o.runs?o.runs:new Uint32Array(8192),S=b.length,M=0,h=0,x=0,P=0,$=-1,R=-1,C=i,z=-1;for(let L=0;L<i;L++){const j=L*u;for(let Q=0;Q<r;Q++){const oe=j+Q*a;let w=0;if(_){const W=oe+a>>2;let O=oe>>2;for(;O<W&&_[O]===0;)O++;if(O===W)continue;w=(O<<2)-oe}let B=!1;for(;w<a;w++){const W=oe+w;if(_&&!B&&(w&3)===0&&_[W>>2]===0){w+=3;continue}const O=t[W];if(O===0){B&&(b[M++]=W,B=!1);continue}if(!B){if(M+2>S){S<<=1;const F=new Uint32Array(S);F.set(b),b=F}b[M++]=W,B=!0}$<0&&($=W,C=L),R=W,z=L;let T=0;if(L>0&&t[W-u]===O&&(h=p[W-u],T=1),w>0&&t[W-1]===O){const F=p[W-1];T===0?h=F:T===1?x=F:P=F,T++}if(Q>0&&t[W-a]===O){const F=p[W-a];T===0?h=F:T===1?x=F:P=F,T++}if(T===0){if(p[W]=c,c>=d){d+=m;const F=new Uint32Array(d);F.set(f),f=F}f[c-1]=c,c++}else if(p[W]=h,T===2&&x!==h){let F=h;for(;f[F-1]!==F;)F=f[F-1];let D=x;for(;f[D-1]!==D;)D=f[D-1];const J=F<D?F:D;f[F-1]=J,f[D-1]=J}else if(T===3&&(x!==h||P!==h)){let F=h;for(;f[F-1]!==F;)F=f[F-1];let D=x;for(;f[D-1]!==D;)D=f[D-1];let J=P;for(;f[J-1]!==J;)J=f[J-1];let te=F<D?F:D;J<te&&(te=J),f[F-1]=te,f[D-1]=te,f[J-1]=te}}B&&(b[M++]=oe+a)}}for(let L=0;L<c-1;L++){let j=L;for(;f[j]!==j+1;)j=f[j]-1;f[L]=j+1}return o&&(o.runs=b,o.runLen=M,o.dirty=!1),this._lastInitialRange={conn:6,fgStart:$,fgEnd:R,minSl:C,maxSl:z,runs:b,runLen:M},[c-1,f,p]}const g=new Uint32Array(32),v=new Uint32Array(32),k=new Uint32Array(27);for(let _=0;_<i;_++)for(let b=0;b<r;b++)for(let S=0;S<a;S++){let M=0;const h=t[this.idx(S,b,_,n)];if(h!==0){if(k[0]=this.check_previous_slice(t,p,S,b,_,n,s,f,g,v),k[0]&&(M+=1),s>=6){if(S){const x=this.idx(S-1,b,_,n);h===t[x]&&(k[M++]=p[x])}if(b){const x=this.idx(S,b-1,_,n);h===t[x]&&(k[M++]=p[x])}}if(s>=18){if(b&&S){const x=this.idx(S-1,b-1,_,n);h===t[x]&&(k[M++]=p[x])}if(b&&S<a-1){const x=this.idx(S+1,b-1,_,n);h===t[x]&&(k[M++]=p[x])}}if(M)p[this.idx(S,b,_,n)]=k[0],this.fill_tratab(f,k,M,v);else{if(p[this.idx(S,b,_,n)]=c,c>=d){d+=m;const x=new Uint32Array(d);x.set(f),f=x}f[c-1]=c,c++}}}for(let _=0;_<c-1;_++){let b=_;for(;f[b]!==b+1;)b=f[b]-1;f[_]=b+1}return this._lastInitialRange=null,[c-1,f,p]}fill_tratab(t,n,s,o){let r=2147483647;for(let i=0;i<s;i++){let u=n[i];for(;t[u-1]!==u;)u=t[u-1];o[i]=u,r=Math.min(r,u)}for(let i=0;i<s;i++)t[o[i]-1]=r}translate_labels(t,n,s,o,a=null,r=null){const i=n[0]*n[1]*n[2];if(r&&(o===0||r.fgStart<0))return a&&(this._lastMeta={conn:r.conn,cl:0,fgStart:0,fgEnd:-1,minSl:0,maxSl:-1,ls2bw:new Uint32Array(1),sumls:new Uint32Array(1),distinctFgClasses:0,bw:a}),[0,t];let u=0;for(let g=0;g<o;g++)s[g]>u&&(u=s[g]);const l=new Uint32Array(u+1),c=a&&r?new Uint32Array(o+1):null,m=a&&r?new Uint32Array(o+1):null,d=r?r.fgStart:0,f=r?r.fgEnd:i-1;let p=0;if(r&&r.runs){const g=r.runs,v=r.runLen;for(let k=0;k<v;k+=2){const _=g[k],b=g[k+1];for(let S=_;S<b;S++){const M=s[t[S]-1];let h=l[M];h||(p+=1,h=p,l[M]=h,c&&(c[h]=a[S])),t[S]=h,m&&m[h]++}}}else for(let g=d;g<=f;g++){const v=t[g];if(v){const k=s[v-1];let _=l[k];_||(p+=1,_=p,l[k]=_,c&&(c[_]=a[g])),t[g]=_,m&&m[_]++}}if(a&&r){const g=c.slice(0,p+1),v=m.slice(0,p+1);let k=0;if(p>0){const _=g[1];k=1;for(let b=2;b<=p;b++)if(g[b]!==_){k=2;break}}this._lastMeta={conn:r.conn,cl:p,fgStart:r.fgStart,fgEnd:r.fgEnd,minSl:r.minSl,maxSl:r.maxSl,runs:r.runs,runLen:r.runLen,ls2bw:g,sumls:v,distinctFgClasses:k,bw:a}}return[p,t]}neighbor_winners(t,n,s,o,a=null,r=null){const i=n[0],u=n[1],l=n[2],c=i*u,m=!!(r&&a);let d=!1;for(let S=1;S<=o;S++)if(!s[S]){d=!0;break}if(!d)return m&&console.log("[relabel] 0/0 suppressed components resolved within their own class family (0 fell back to the unrestricted neighbour vote)"),new Uint32Array(o+1);const f=m?new Int32Array(o+1).fill(-1):null,p=new Map,g=(S,M)=>{let h=p.get(S);h||(h=new Map,p.set(S,h)),h.set(M,(h.get(M)||0)+1)},v=Mn.get(t),k=v&&v.cl===o&&t.length===c*l;if(k&&v.runs){const S=v.runs,M=v.runLen;for(let h=0;h<M;h+=2){const x=S[h],P=S[h+1],$=x/c|0,R=x-$*c,C=R/i|0;let z=R-C*i;for(let L=x;L<P;L++,z++){const j=t[L];if(s[j])continue;m&&f[j]<0&&(f[j]=r(a[L]));let Q;z>0&&(Q=s[t[L-1]])&&g(j,Q),z<i-1&&(Q=s[t[L+1]])&&g(j,Q),C>0&&(Q=s[t[L-i]])&&g(j,Q),C<u-1&&(Q=s[t[L+i]])&&g(j,Q),$>0&&(Q=s[t[L-c]])&&g(j,Q),$<l-1&&(Q=s[t[L+c]])&&g(j,Q)}}}else{const S=k?v.minSl:0,M=k?v.maxSl:l-1;let h=S*c;for(let x=S;x<=M;x++)for(let P=0;P<u;P++)for(let $=0;$<i;$++,h++){const R=t[h];if(R===0||s[R])continue;m&&f[R]<0&&(f[R]=r(a[h]));let C;$>0&&(C=s[t[h-1]])&&g(R,C),$<i-1&&(C=s[t[h+1]])&&g(R,C),P>0&&(C=s[t[h-i]])&&g(R,C),P<u-1&&(C=s[t[h+i]])&&g(R,C),x>0&&(C=s[t[h-c]])&&g(R,C),x<l-1&&(C=s[t[h+c]])&&g(R,C)}}const _=new Uint32Array(o+1).fill(0);let b=0;for(const[S,M]of p){const h=m?f[S]:0;let x=0,P=0;if(h>0){for(const[$,R]of M)r($)===h&&(R>P||R===P&&(x===0||$<x))&&(P=R,x=$);x&&b++}if(!x)for(const[$,R]of M)(R>P||R===P&&(x===0||$<x))&&(P=R,x=$);_[S]=x}return m&&console.log(`[relabel] ${b}/${p.size} suppressed components resolved within their own class family (${p.size-b} fell back to the unrestricted neighbour vote)`),_}finalize_volume(t,n,s,o,a,r=null,i=null,u=!1){const l=t.length,c=a?this.neighbor_winners(t,n,s,o,r,i):null,m=c?new Uint32Array(o+1):s;let d=0;for(let _=1;_<=o;_++){let b=s[_];c&&(b||(b=c[_]),m[_]=b),b>d&&(d=b)}const f=Mn.get(t),p=f&&f.cl===o&&f.ls2bw.length===o+1&&f.fgEnd<l;let g=0;if(p&&f.runs){const _=f.runs,b=f.runLen;for(let h=1;h<=o;h++)f.sumls[h]>0&&m[h]>g&&(g=m[h]);if(f.bw===r&&r instanceof Uint8Array&&d<=255){const h=new Uint8Array(o+1);let x=!1;for(let $=1;$<=o;$++)f.sumls[$]>0&&m[$]!==f.ls2bw[$]&&(h[$]=1,x=!0);const P=u?r:r.slice();if(x)for(let $=0;$<b;$+=2){const R=_[$],C=_[$+1];for(let z=R;z<C;z++){const L=t[z];h[L]&&(P[z]=m[L])}}return[g,P]}const M=r instanceof Uint8Array&&d<=255?new Uint8Array(l):new Uint32Array(l);for(let h=0;h<b;h+=2){const x=_[h],P=_[h+1];for(let $=x;$<P;$++){const R=m[t[$]];R&&(M[$]=R)}}return[g,M]}const k=r instanceof Uint8Array&&d<=255?new Uint8Array(l):new Uint32Array(l);if(p){if(f.fgStart>=0&&f.fgEnd>=f.fgStart)for(let _=f.fgStart;_<=f.fgEnd;_++){const b=t[_];if(b!==0){const S=m[b];S&&(k[_]=S,S>g&&(g=S))}}}else for(let _=0;_<l;_++){const b=t[_];if(b!==0){const S=m[b];S&&(k[_]=S,S>g&&(g=S))}}return[g,k]}diagnose_components(t,n,s,o,a={}){var $,R,C;const r=($=a.topN)!=null?$:50,i=(R=a.minSize)!=null?R:1,u=(C=a.label)!=null?C:"diag",l=o[0],c=o[1],m=o[2],d=l*c,f=new Uint32Array(n+1),p=new Uint32Array(n+1);for(let z=0;z<t.length;z++){const L=s[z];L&&(f[L]=t[z],p[L]++)}const g=new Map,v=new Uint32Array(n+1),k=new Uint32Array(n+1),_=(z,L)=>{let j=g.get(z);j||(j=new Map,g.set(z,j)),j.set(L,(j.get(L)||0)+1)};for(let z=0;z<m;z++)for(let L=0;L<c;L++)for(let j=0;j<l;j++){const Q=z*d+L*l+j,oe=s[Q];if(!oe)continue;const w=f[oe],B=W=>{const O=s[W];if(O===oe)return;k[oe]++;const T=O?f[O]:0;T===0?v[oe]++:T!==w&&_(oe,T)};j>0&&B(Q-1),j<l-1&&B(Q+1),L>0&&B(Q-l),L<c-1&&B(Q+l),z>0&&B(Q-d),z<m-1&&B(Q+d)}const b=new Map,S=new Map;for(let z=1;z<=n;z++){const L=f[z];b.set(L,(b.get(L)||0)+1),(!S.has(L)||p[z]>S.get(L))&&S.set(L,p[z])}const M=[];for(let z=1;z<=n;z++){if(p[z]<i)continue;const L=f[z],j=g.get(z);let Q=0,oe=0,w=0;if(j)for(const[W,O]of j)w+=O,O>oe&&(oe=O,Q=W);const B=k[z]||1;M.push({comp:z,class:L,size:p[z],largestOfClass:p[z]===S.get(L)?"Y":"n",compsInClass:b.get(L),domNeighbor:Q,domFracForeign:w?+(oe/w).toFixed(2):0,domFracBoundary:+(oe/B).toFixed(2),bgFrac:+(v[z]/B).toFixed(2)})}M.sort((z,L)=>L.domFracForeign-z.domFracForeign||L.size-z.size);const h=(z,L)=>{const j=L.map(oe=>Math.max(oe.h.length,...z.map(w=>String(w[oe.k]).length))),Q=oe=>oe.map((w,B)=>String(w).padStart(j[B])).join("  ");return[Q(L.map(oe=>oe.h)),...z.map(oe=>Q(L.map(w=>oe[w.k])))].join(`
`)},x=[{k:"comp",h:"comp"},{k:"class",h:"class"},{k:"size",h:"size"},{k:"largestOfClass",h:"lrg"},{k:"compsInClass",h:"nComp"},{k:"domNeighbor",h:"domNbr"},{k:"domFracForeign",h:"encF"},{k:"domFracBoundary",h:"encB"},{k:"bgFrac",h:"bgF"}];console.log(`[${u}] total components=${n}, distinct classes=${b.size}
[${u}] island candidates (encF≈1 + small size + lrg=n ⇒ swallowed island):
`+h(M.slice(0,r),x));const P=[...b.entries()].map(([z,L])=>({class:z,components:L,maxCompSize:S.get(z)})).sort((z,L)=>L.components-z.components);return console.log(`[${u}] per-class component counts (components=1 ⇒ fully connected):
`+h(P.slice(0,30),[{k:"class",h:"class"},{k:"components",h:"comps"},{k:"maxCompSize",h:"maxSize"}])),M}_collectComponentStats(t,n,s){const o=Mn.get(s);if(o&&o.cl===n&&o.bw===t&&s.length===t.length)return[o.ls2bw,o.sumls];const a=t.length,r=new Uint32Array(n+1),i=new Uint32Array(n+1);for(let u=0;u<a;u++){const l=s[u];l>0&&(r[l]=t[u],i[l]++)}return[r,i]}_buildKeptMap(t,n,s,o,a){const r=new Uint32Array(s+1);let i=0;for(let l=1;l<=s;l++)t[l]>i&&(i=t[l]);const u=o==="all";if(i<=65535){const l=new Uint32Array(i+1),c=new Uint32Array(i+1);for(let m=1;m<=s;m++){const d=t[m];if(d!==0)if(u||o&&o.has&&o.has(d)){const f=n[m];(!c[d]||(a?f>=l[d]:f>l[d]))&&(l[d]=f,c[d]=m)}else r[m]=d}for(let m=1;m<=i;m++){const d=c[m];d>0&&(r[d]=m)}}else{const l=new Map;for(let c=1;c<=s;c++){const m=t[c];if(m!==0)if(u||o&&o.has&&o.has(m)){const d=n[c],f=l.get(m);(!f||(a?d>=f.sz:d>f.sz))&&l.set(m,{c,sz:d})}else r[c]=m}for(const[c,{c:m}]of l)r[m]=c}return r}largest_original_cluster_labels(t,n,s,o=null,a=!1,r=null,i=!1){const[u,l]=this._collectComponentStats(t,n,s),c=this._buildKeptMap(u,l,n,"all",!0);return this.finalize_volume(s,o,c,n,a,t,r,i)}filter_clusters(t,n,s,o,a=null,r=!1,i=null,u=!1){const[l,c]=this._collectComponentStats(t,n,s),m=this._buildKeptMap(l,c,n,o,!1);return this.finalize_volume(s,a,m,n,r,t,i,u)}filter_clusters_by_ratio(t,n,s,o,a=null,r=!1,i=null){const u=t.length,l=new Uint32Array(n+1).fill(0),c=new Uint32Array(n+1).fill(0);for(let p=0;p<u;p++){const g=s[p];g>0&&(l[g]===0&&(l[g]=t[p]),c[g]++)}const m=new Map;for(let p=1;p<=n;p++){const g=l[p],v=c[p];(!m.has(g)||v>m.get(g))&&m.set(g,v)}const d=new Uint8Array(n+1).fill(0);for(let p=1;p<=n;p++){const g=l[p],v=c[p],k=m.get(g)||0;v>=k*o&&(d[p]=1)}const f=new Uint32Array(n+1).fill(0);for(let p=1;p<=n;p++)d[p]&&(f[p]=l[p]);return this.finalize_volume(s,a,f,n,r,t,i)}_binaryComponentsFromLabels(t,n,s,o,a=!1){const r=o[0]|0,i=o[1]|0,u=o[2]|0,l=r*i,c=Mn.get(s),m=c&&c.cl===n&&s.length===l*u&&(!a||c.bw===t);if(m&&c.conn===6&&c.distinctFgClasses<=1){const _=new Uint32Array(n+1);let b=0,S=0;for(let M=1;M<=n;M++){_[M]=M;const h=c.sumls[M];h>0&&h>=S&&(S=h,b=M)}return{parent:_,compSize:c.sumls,compClass:a?c.ls2bw:null,bestRoot:b}}const d=m?c.sumls:new Uint32Array(n+1),f=m?a?c.ls2bw:null:a?new Uint32Array(n+1):null,p=new Uint32Array(n+1);for(let _=1;_<=n;_++)p[_]=_;if(m&&c.conn===6&&c.runs&&c.bw===t){const _=(M,h)=>{for(;p[M]!==M;)p[M]=p[p[M]],M=p[M];for(;p[h]!==h;)p[h]=p[p[h]],h=p[h];M!==h&&(M<h?p[h]=M:p[M]=h)},b=c.runs,S=c.runLen;for(let M=0;M<S;M+=2){const h=b[M],x=b[M+1],P=h/l|0,$=h-P*l,R=$/r|0;let C=$-R*r;for(let z=h;z<x;z++,C++){const L=t[z];let j=0;if(P>0){const Q=t[z-l];Q!==0&&Q!==L&&(j=s[z],_(j,s[z-l]))}if(R>0){const Q=t[z-r];Q!==0&&Q!==L&&(j||(j=s[z]),_(j,s[z-r]))}if(C>0){const Q=t[z-1];Q!==0&&Q!==L&&(j||(j=s[z]),_(j,s[z-1]))}}}}else{const _=m?c.minSl:0,b=m?c.maxSl:u-1;let S=_*l;for(let M=_;M<=b;M++)for(let h=0;h<i;h++)for(let x=0;x<r;x++,S++){const P=s[S];if(P===0)continue;m||(d[P]++,f&&f[P]===0&&(f[P]=t[S]));let $=P;for(;p[$]!==$;)p[$]=p[p[$]],$=p[$];if(M>0){const R=s[S-l];if(R!==0&&R!==P){let C=R;for(;p[C]!==C;)p[C]=p[p[C]],C=p[C];$!==C&&($<C?p[C]=$:(p[$]=C,$=C))}}if(h>0){const R=s[S-r];if(R!==0&&R!==P){let C=R;for(;p[C]!==C;)p[C]=p[p[C]],C=p[C];$!==C&&($<C?p[C]=$:(p[$]=C,$=C))}}if(x>0){const R=s[S-1];if(R!==0&&R!==P){let C=R;for(;p[C]!==C;)p[C]=p[p[C]],C=p[C];$!==C&&($<C?p[C]=$:p[$]=C)}}}}const g=new Uint32Array(n+1);for(let _=1;_<=n;_++){let b=_;for(;p[b]!==b;)b=p[b];p[_]=b,g[b]+=d[_]}let v=0,k=0;for(let _=1;_<=n;_++){const b=g[_];b>0&&b>=k&&(k=b,v=_)}return{parent:p,compSize:d,compClass:f,bestRoot:v}}applyLargestBinaryMaskInPlace(t,n,s,o){const a=t.length;if(n===0)return t.fill(0),t;const r=Mn.get(s),i=r&&r.cl===n&&s.length===a;if(i&&r.conn===6&&r.distinctFgClasses<=1){let c=0,m=0;for(let d=1;d<=n;d++){const f=r.sumls[d];f>0&&f>=m&&(m=f,c=d)}if(r.runs&&r.bw===t){if(n>1){const d=r.runs,f=r.runLen;for(let p=0;p<f;p+=2){const g=d[p],v=d[p+1];for(let k=g;k<v;k++)s[k]!==c&&(t[k]=0)}}return t}if(r.fgStart>0&&t.fill(0,0,r.fgStart),r.fgEnd>=r.fgStart){for(let d=r.fgStart;d<=r.fgEnd;d++)s[d]!==c&&(t[d]=0);r.fgEnd+1<a&&t.fill(0,r.fgEnd+1)}else t.fill(0);return t}const{parent:u,bestRoot:l}=this._binaryComponentsFromLabels(t,n,s,o,!1);if(i&&r.runs&&r.bw===t){const c=r.runs,m=r.runLen;for(let d=0;d<m;d+=2){const f=c[d],p=c[d+1];for(let g=f;g<p;g++)u[s[g]]!==l&&(t[g]=0)}return t}if(i&&r.fgEnd>=r.fgStart){r.fgStart>0&&t.fill(0,0,r.fgStart);for(let c=r.fgStart;c<=r.fgEnd;c++){const m=s[c];(m===0||u[m]!==l)&&(t[c]=0)}r.fgEnd+1<a&&t.fill(0,r.fgEnd+1)}else for(let c=0;c<a;c++){const m=s[c];(m===0||u[m]!==l)&&(t[c]=0)}return t}filterHierarchicalFromLabels(t,n,s,o,a="all",r=!0,i=!1,u=null,l=!1){if(n===0)return[0,t instanceof Uint8Array?l?t:new Uint8Array(t.length):new Uint32Array(t.length)];const{parent:c,compSize:m,compClass:d,bestRoot:f}=this._binaryComponentsFromLabels(t,n,s,o,!0),p=new Uint32Array(n+1);for(let v=1;v<=n;v++)c[v]===f&&(p[v]=d[v]);const g=this._buildKeptMap(p,m,n,a,r);return this.finalize_volume(s,o,g,n,i,t,u,l)}filter18ClassFromLabels(t,n,s,o,a,r=!1,i=null,u=!1){return this.filterHierarchicalFromLabels(t,n,s,o,a,!1,r,i,u)}bwlabel(t,n,s=26,o=!1,a=!1,r=null){const i=Date.now(),u=n[0]*n[1]*n[2];if(![6,18,26].includes(s))return console.log("bwlabel: conn must be 6, 18 or 26."),[0,new Uint32Array(u)];if(n[0]<2||n[1]<2||n[2]<1)return console.log("bwlabel: img must be 2 or 3-dimensional"),[0,new Uint32Array(u)];let l;if(o){l=new Uint8Array(u);for(let g=0;g<u;g++)t[g]!==0&&(l[g]=1)}else t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Uint16Array||t instanceof Uint32Array||t instanceof Int8Array||t instanceof Int16Array||t instanceof Int32Array?t.length===u?l=t:(l=new Uint32Array(u),l.set(t.subarray(0,u))):(l=new Uint32Array(u),l.set(t));this._lastInitialRange=null,this._lastMeta=null;let[c,m,d]=this.do_initial_labelling(l,n,s,r);m===void 0&&(m=new Uint32Array(0));const[f,p]=this.translate_labels(d,n,m,c,l,this._lastInitialRange);if(this._lastMeta&&Mn.set(p,this._lastMeta),console.log(s+" neighbor clustering into "+f+" regions in "+(Date.now()-i)+"ms"),a){const[g,v]=this.largest_original_cluster_labels(l,f,p);return[g,v]}return[f,p]}filter_clusters_by_rank(t,n,s,o,a=0,r=null,i=!1,u=null,l=!1,c=null){const m=t.length,d=new Uint32Array(n+1).fill(0),f=new Uint32Array(n+1).fill(0),p=u!=null&&Array.isArray(r)&&r.length===3,g=p?r[0]:0,v=p?r[1]:0,k=p?new Int32Array(n+1).fill(2147483647):null,_=p?new Int32Array(n+1).fill(-1):null,b=p?new Int32Array(n+1).fill(2147483647):null,S=p?new Int32Array(n+1).fill(-1):null,M=p?new Int32Array(n+1).fill(2147483647):null,h=p?new Int32Array(n+1).fill(-1):null;for(let z=0;z<m;z++){const L=s[z];if(L>0&&(d[L]===0&&(d[L]=t[z]),f[L]++,p)){const j=z%g,Q=z/g|0,oe=Q%v,w=Q/v|0;j<k[L]&&(k[L]=j),j>_[L]&&(_[L]=j),oe<b[L]&&(b[L]=oe),oe>S[L]&&(S[L]=oe),w<M[L]&&(M[L]=w),w>h[L]&&(h[L]=w)}}let x=null,P=0;if(p){let z=-1;for(let B=1;B<=n;B++)f[B]>z&&(z=f[B],P=B);const L=Math.max(2,Math.ceil(u)+4),j=g*v,Q=new Int16Array(m).fill(-1);let oe=[];for(let B=0;B<m;B++)s[B]===P&&(Q[B]=0,oe.push(B));for(let B=1;B<=L&&oe.length;B++){const W=[];for(let O=0;O<oe.length;O++){const T=oe[O],F=T%g,J=(T/g|0)%v;F>0&&Q[T-1]===-1&&(Q[T-1]=B,W.push(T-1)),F<g-1&&Q[T+1]===-1&&(Q[T+1]=B,W.push(T+1)),J>0&&Q[T-g]===-1&&(Q[T-g]=B,W.push(T-g)),J<v-1&&Q[T+g]===-1&&(Q[T+g]=B,W.push(T+g)),T-j>=0&&Q[T-j]===-1&&(Q[T-j]=B,W.push(T-j)),T+j<m&&Q[T+j]===-1&&(Q[T+j]=B,W.push(T+j))}oe=W}const w=L+1;x=new Float64Array(n+1).fill(w);for(let B=0;B<m;B++){const W=s[B];if(W>0&&W!==P){const O=Q[B]>=0?Q[B]:w;O<x[W]&&(x[W]=O)}}l&&console.log(`[rank-filter] brain comp=${P} size=${z} bbox A[${k[P]},${_[P]}] B[${b[P]},${S[P]}] C[${M[P]},${h[P]}] | maxGap=${u} scan=${L}`)}const $=new Map;for(let z=1;z<=n;z++){const L=d[z],j=f[z];$.has(L)||$.set(L,[]),$.get(L).push({i:z,size:j})}const R=new Uint8Array(n+1).fill(0);for(const[z,L]of $.entries()){L.sort((w,B)=>B.size-w.size);const j=L.length?L[0].size:0,Q=a>0?j*a:0,oe=Math.min(L.length,o);for(let w=0;w<oe;w++){const B=L[w];if(B.size<Q){l&&w>0&&console.log(`[rank-filter] class ${z} #${w}: size=${B.size} DROP (below ${(a*100).toFixed(0)}% floor)`);break}if(w>0&&p){const W=x[B.i],O=W<=u;if(l&&console.log(`[rank-filter] class ${z} #${w}: size=${B.size} surfDist=${W} -> ${O?"KEEP":"DROP (too far)"}`),!O)continue}R[B.i]=1}}const C=new Uint32Array(n+1).fill(0);for(let z=1;z<=n;z++)R[z]&&(C[z]=d[z]);return this.finalize_volume(s,r,C,n,i,t,c)}}function da(e){if(!(e!=null&&e.length))throw new Error("Segmentation volume is empty.");let t=0;if((e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&(e.byteOffset&3)===0&&e.length>=4){const n=e.length>>2,s=new Uint32Array(e.buffer,e.byteOffset,n);for(let o=0;o<n;o++){const a=s[o];a!==0&&(a&255&&t++,a&65280&&t++,a&16711680&&t++,a&4278190080&&t++)}for(let o=n<<2;o<e.length;o++)e[o]!==0&&t++}else if(e instanceof Uint8Array||e instanceof Uint8ClampedArray||e instanceof Uint16Array||e instanceof Uint32Array)for(let n=0;n<e.length;n++)e[n]!==0&&t++;else for(let n=0;n<e.length;n++){const s=e[n];if(!Number.isFinite(s)||s<0)throw new Error(`Segmentation contains an invalid label at voxel ${n}: ${s}.`);s!==0&&t++}if(t===0)throw new Error("Segmentation volume contains no foreground labels.");if(t>e.length*.95)throw new Error(`Segmentation fills ${(100*t/e.length).toFixed(1)}% of the volume; GPU output is unusable.`)}const ga={il:null,runs:null,runLen:0,dirty:!1};function _a(e,t=.05,n=.95){const s=e.length;if(s===0)return{qmin:0,qmax:0};if(e instanceof Uint8Array||e instanceof Uint8ClampedArray){const u=Math.max(0,Math.min(s-1,Math.floor(s*t))),l=Math.max(0,Math.min(s-1,Math.ceil(s*n)-1)),c=new Uint32Array(256);for(let v=0;v<s;v++)c[e[v]]++;let m=0,d=0,f=0,p=!1,g=!1;for(let v=0;v<256;v++){const k=c[v];if(k!==0&&(m+=k,!p&&m>u&&(d=v,p=!0),!g&&m>l&&(f=v,g=!0),p&&g))break}return{qmin:d,qmax:f}}const o=Math.min(1e5,s),a=Math.max(0,Math.min(o-1,Math.floor(o*t))),r=Math.max(0,Math.min(o-1,Math.ceil(o*n)-1)),i=new Float64Array(o);if(o>=s)i.set(e);else{const u=.6180339887498949;let l=.5;for(let c=0;c<o;c++)l+=u,l>=1&&(l-=1),i[c]=e[Math.floor(l*s)]}return i.sort(),{qmin:i[a],qmax:i[r]}}function ba(e){const t=e.length;if(t===0)return{min:0,max:0};let n=e[0],s=e[0];if(e instanceof Uint8Array||e instanceof Uint8ClampedArray){for(let o=1;o<t;o++){const a=e[o];if(a<n?n=a:a>s&&(s=a),n===0&&s===255)break}return{min:n,max:s}}for(let o=1;o<t;o++){const a=e[o];a<n&&(n=a),a>s&&(s=a)}return{min:n,max:s}}function yo(e,t,n){const s=e.length,o=new Float32Array(s);if(e instanceof Uint8Array||e instanceof Uint8ClampedArray){const a=new Float32Array(256);for(let r=0;r<256;r++)a[r]=(r-t)/n;for(let r=0;r<s;r++)o[r]=a[e[r]];return o}for(let a=0;a<s;a++)o[a]=(e[a]-t)/n;return o}function Yo(e,t,n,s){const o=t[0]|0,a=t[1]|0,r=t[2]|0,i=o*a*r,u=new s(i);if(n[0]===2&&n[1]===1&&n[2]===0&&i===e.length){const v=a*r,k=a*o,_=16;for(let b=0;b<a;b++){const S=b*r,M=b*o;for(let h=0;h<o;h+=_){const x=Math.min(h+_,o);for(let P=0;P<r;P+=_){const $=Math.min(P+_,r);for(let R=h;R<x;R++){let C=R*v+S+P,z=P*k+M+R;for(let L=P;L<$;L++,C++,z+=k)u[z]=e[C]}}}}return u}const l=[o,a,r],c=[l[n[0]],l[n[1]],l[n[2]]],m=[a*r,r,1],d=m[n[0]],f=m[n[1]],p=m[n[2]];let g=0;for(let v=0;v<c[0];v++){const k=v*d;for(let _=0;_<c[1];_++){const b=k+_*f;for(let S=0;S<c[2];S++,g++)u[g]=e[b+S*p]}}return u}function qn(e,t=[256,256,256],n=[2,1,0]){return Yo(e,t,n,Float32Array)}function ha(e,t=[256,256,256],n=[2,1,0]){return Yo(e,t,n,Uint8Array)}function Fs(e){const t=new Uint32Array(256);for(let n=0;n<e.length;n++)t[e[n]]++;return t}function wa(e){const t=Fs(e);let n=0;for(let s=0;s<256;s++)t[s]>0&&n++;return n}function $o(e,t=!1,n="output"){let s=0,o=1/0,a=-1/0;if(!t&&(e instanceof Uint8Array||e instanceof Uint8ClampedArray)){if(e.length>0){let r=255,i=0,u=0;if((e.byteOffset&3)===0&&e.length>=4){const l=e.length>>2,c=new Uint32Array(e.buffer,e.byteOffset,l);for(let m=0;m<l;m++){const d=c[m];if(d===0){r=0;continue}const f=d&255,p=d>>>8&255,g=d>>>16&255,v=d>>>24;s+=f+p+g+v,f<r&&(r=f),f>i&&(i=f),p<r&&(r=p),p>i&&(i=p),g<r&&(r=g),g>i&&(i=g),v<r&&(r=v),v>i&&(i=v)}u=l<<2}for(let l=u;l<e.length;l++){const c=e[l];s+=c,c<r&&(r=c),c>i&&(i=c)}o=r,a=i}}else for(let r=0;r<e.length;r++){const i=e[r];if(!Number.isFinite(i))throw new Error(`Model ${n} contains NaN or Inf values.`);s+=i,i<o&&(o=i),i>a&&(a=i)}if(console.log(`${t?"Probability":"Segmentation"} volume sum: ${s}`),s===0)throw new Error(t?"Model probability output is all zeros. This may indicate an issue with WebGPU shaders or input data.":"Model produced an empty segmentation (all zeros). This may indicate an issue with WebGPU shaders or input data.");if(t&&(o<-1e-6||a>1+1e-6))throw new Error(`Probability output values out of range [0, 1]: min=${o.toFixed(4)}, max=${a.toFixed(4)}`);return{sum:s,min:o,max:a}}function va(e,t,n,s,o=null,a=null){return Fe(this,null,function*(){const r=!!(e&&typeof e.data=="function");let i,u;r?(console.log("Downloading segmentation data from GPU to CPU..."),i=yield e.data(),u=e.shape||a||[256,256,256],console.log("Data download complete. Starting CPU processing.")):(i=e,u=a||[256,256,256]),da(i);let l,c=!1;if(i instanceof Uint8Array)l=i,c=!r;else{let d=0;for(let f=0;f<i.length;f++)i[f]>d&&(d=i[f]);l=d<=255?new Uint8Array(i):new Uint32Array(i),c=!0}let m=null;if(s.isPostProcessEnable){console.log("Applying CPU-based connected-component labeling...");const d=performance.now(),f=new ma,p=[3,5,8,9,14,15,21,38,58,59,60,218,598,608],g=!!s.fillSuppressedWithNeighborLabel||p.includes(n.id),v=[5,14,15,58,59,60,598,608],k=P=>P>=1&&P<=34?1:P>=35&&P<=68?2:0,_=v.includes(n.id)?k:null,b=u[0]*u[1]*u[2],S=Math.max(1e5,Math.floor(b*.01)),[M,h]=f.bwlabel(l,u,6,!1,!1,ga);if(m=f.getLabelMeta(h),M>S){const P=`Segmentation produced noise: ${M.toLocaleString()} disconnected regions (cap ${S.toLocaleString()}). The model output is unusable, so post-processing was aborted. Try re-running, switching backend (WebGPU/WebGL2), or another model.`;console.error("[postprocess] "+P);const $=new Error(P);throw $.code="SEGMENTATION_NOISE",$}if([1,7].includes(n.id)){const[C,z]=f.filter_clusters_by_rank(l,M,h,2,.02,u,g,8,!1,_);l=z,c=!0}else if([3,8,9,21,38,218].includes(n.id)){const P=new Set([1,2,5,6,13]),[$,R]=f.filter18ClassFromLabels(l,M,h,u,P,g,_,c);l=R,c=!0}else if([5,14,15,58,59,60,598,608].includes(n.id)){s.diagnoseEnclosedComponents&&f.diagnose_components(l,M,h,u,{label:`model${n.id}`,topN:60});const[P,$]=f.filterHierarchicalFromLabels(l,M,h,u,"all",!0,g,_,c);l=$,c=!0}else c||(l=l.slice(),c=!0),f.applyLargestBinaryMaskInPlace(l,M,h,u);const x=((performance.now()-d)/1e3).toFixed(4);console.log(`Connected-component labeling took: ${x} seconds.`)}switch(n.type){case"Brain_Masking":{const d=new Uint8Array(l.length);if(m&&m.runs){const f=m.runs,p=m.runLen;for(let g=0;g<p;g+=2){const v=f[g],k=f[g+1];for(let _=v;_<k;_++)l[_]!==0&&(d[_]=1)}}else for(let f=0;f<l.length;f++)d[f]=l[f]!==0?1:0;return d}case"Brain_Extraction":{const d=new Uint8Array(l.length),f=o?new Uint8Array(l.length):null;if(m&&m.runs){const p=m.runs,g=m.runLen;for(let v=0;v<g;v+=2){const k=p[v],_=p[v+1];for(let b=k;b<_;b++)l[b]!==0&&(d[b]=t[b],f&&(f[b]=1))}}else for(let p=0;p<l.length;p++){const g=l[p]!==0?1:0;d[p]=t[p]*g,f&&(f[p]=g)}return o&&(o.mask=f),d}default:return l instanceof Uint8Array?l:new Uint8Array(l)}})}const xa={WEBGPU:"webgpu"};function ya(e,t){return{startTime:Date.now(),Model_Name:(e==null?void 0:e.modelName)||"Unknown",Execution_Mode:t,TF_Backend:"webgpu",isModelFullVol:null,No_SubVolumes:1,Brainchop_Ver:"FullVolume",Input_Shape:null,Output_Shape:null,Channel_Last:null,Model_Param:null,Model_Layers:null,Actual_Labels:null,Expect_Labels:null,NumLabels_Match:null,Missing_Labels:null,Preprocess_t:null,Setup_t:null,Inference_t:null,Postprocess_t:null,Display_t:null,Status:null,Error_Type:null,Extra_Err_Info:null}}function $a(e,t,n,s=null){e.Expect_Labels=t,e.Actual_Labels=n,e.NumLabels_Match=t===n,s&&s.length>0&&(e.Missing_Labels=s.join(", "))}function Sa(e,t,n,s=null){e.Inference_t=t,e.Postprocess_t=n,s&&(s.Preprocess_t!==void 0&&(e.Preprocess_t=s.Preprocess_t),s.Setup_t!==void 0&&(e.Setup_t=s.Setup_t),s.Display_t!==void 0&&(e.Display_t=s.Display_t)),e.Status="OK"}function Ma(e,t,n=null){e.Inference_t=1/0,e.Postprocess_t=1/0,e.Status="Fail",e.Error_Type=(t==null?void 0:t.message)||String(t),n&&(e.Extra_Err_Info=n)}const Vt=1e-8;function pn(e,t,n){return Math.max(t,Math.min(n,e))}function ka(e){return e.outputType==="probability"&&e.probabilityPostprocess==="cat-lite"}function Pa(e,t,n){const[s,o,a]=e,r=s.length,i=new Uint8Array(r);let u=0;for(let S=0;S<r;S++)Math.max(0,s[S])+Math.max(0,o[S])+Math.max(0,a[S])>=n&&(i[S]=1,u++);const[l,c,m]=t;if(l<2||c<2||m<1)return{componentCount:0,removedVoxels:0,supportMask:i};const d=l===256&&c===256,f=new Uint32Array(u),p=l*c;let g=0,v=0,k=0,_=0;for(let S=0;S<r;S++){if(i[S]!==1)continue;_++;const M=g;f[g++]=S,i[S]=2;for(let h=M;h<g;h++){const x=f[h],P=d?x&255:x%l,$=d?x>>>8&255:Math.floor(x/l)%c;P>0&&i[x-1]===1&&(i[x-1]=2,f[g++]=x-1),P+1<l&&i[x+1]===1&&(i[x+1]=2,f[g++]=x+1),$>0&&i[x-l]===1&&(i[x-l]=2,f[g++]=x-l),$+1<c&&i[x+l]===1&&(i[x+l]=2,f[g++]=x+l),x>=p&&i[x-p]===1&&(i[x-p]=2,f[g++]=x-p),x+p<r&&i[x+p]===1&&(i[x+p]=2,f[g++]=x+p)}g-M>=k-v&&(v=M,k=g)}let b=0;if(_>1)for(let S=0;S<g;S++){if(S>=v&&S<k)continue;const M=f[S];s[M]=0,o[M]=0,a[M]=0,i[M]=0,b++}return{componentCount:_,removedVoxels:b,supportMask:i}}function Aa([e,t,n],s,{minSupport:o,priorPower:a},r=null){const i=!!(r&&o>0&&o<=1);let u=0;for(let g=0;g<s.length;g++){if(i&&r[g]!==2)continue;const v=Math.max(0,e[g])+Math.max(0,t[g])+Math.max(0,n[g]);Math.min(v,1)>=o&&Number.isFinite(s[g])&&u++}const l=new Uint32Array(u),c=new Float64Array(u),m=u*36<=192*Kt(2,20)?u:0,d=new Float64Array(m),f=new Float64Array(m),p=new Float64Array(m);for(let g=0,v=0;g<s.length;g++){if(i&&r[g]!==2)continue;const k=Math.max(0,e[g]),_=Math.max(0,t[g]),b=Math.max(0,n[g]),S=k+_+b,M=Math.min(S,1);!(M>=o)||!Number.isFinite(s[g])||(l[v]=g,c[v]=s[g]-0,m&&(d[v]=M*Math.pow(b/S,a),f[v]=M*Math.pow(k/S,a),p[v]=M*Math.pow(_/S,a)),v++)}return{indices:l,values:c,weightCsf:d,weightGm:f,weightWm:p,volumes:[e,t,n]}}function So([e,t,n],s,o,a){const r=Math.max(0,e[s]),i=Math.max(0,t[s]),u=Math.max(0,n[s]),l=r+i+u,c=Math.min(l,1);a[0]=c*Math.pow(u/l,o),a[1]=c*Math.pow(r/l,o),a[2]=c*Math.pow(i/l,o)}function Mo({indices:e,values:t,weightCsf:n,weightGm:s,weightWm:o,volumes:a},{minSeparation:r,sigmaFloor:i,priorPower:u},l=!1){const c=n.length===0?new Float64Array(3):null,m=new Float64Array(3),d=new Float64Array(3);for(let v=0;v<t.length;v++){const k=t[v];c&&So(a,e[v],u,c);const _=c?c[0]:n[v],b=c?c[1]:s[v],S=c?c[2]:o[v];m[0]+=_*k,d[0]+=_,m[1]+=b*k,d[1]+=b,m[2]+=S*k,d[2]+=S}if(d.some(v=>v<100))return{applied:!1,reason:"too few high-confidence tissue voxels"};const f=Array.from(m,(v,k)=>v/d[k]);if(!(f[0]+r<f[1]&&f[1]+r<f[2]))return{applied:!1,reason:`implausible T1 tissue ordering (${f.map(v=>v.toFixed(3)).join(", ")})`};if(l)return{applied:!0,means:f};const p=new Float64Array(3);for(let v=0;v<t.length;v++){const k=t[v];c&&So(a,e[v],u,c);const _=c?c[0]:n[v],b=c?c[1]:s[v],S=c?c[2]:o[v],M=k-f[0],h=k-f[1],x=k-f[2];p[0]+=_*M*M,p[1]+=b*h*h,p[2]+=S*x*x}const g=Array.from(p,(v,k)=>Math.sqrt(Math.max(i*i,v/d[k])));return{applied:!0,means:f,sigmas:g}}function za(e,t,n,s,{minSupport:o,block:a,smoothingPasses:r},i=null){const[u,l,c]=e,[m,d,f]=n,p=!!(i&&o>0&&o<=1),g=Math.ceil(m/a),v=Math.ceil(d/a),k=Math.ceil(f/a),_=g*v*k,b=new Float64Array(_),S=new Float64Array(_),[M,h,x]=s,P=m*d;for(let oe=0;oe<f;oe++){const w=Math.floor(oe/a);for(let B=0;B<d;B++){const W=Math.floor(B/a);let O=oe*P+B*m;const T=(w*v+W)*g;for(let F=0;F<m;F++,O++){if(p&&i[O]!==2)continue;const D=Math.max(0,u[O]),J=Math.max(0,l[O]),te=Math.max(0,c[O]),H=D+J+te,ue=Math.min(H,1);if(!(ue>=o)||!Number.isFinite(t[O]))continue;const _e=D/H,de=J/H,ce=te/H,Y=ce*M+_e*h+de*x,ne=ue*(ce*ce+_e*_e+de*de),A=T+Math.floor(F/a);b[A]+=ne*(t[O]-Y),S[A]+=ne}}}let $=new Float32Array(_),R=new Uint8Array(_);for(let oe=0;oe<_;oe++)S[oe]>1&&($[oe]=b[oe]/S[oe],R[oe]=1);for(let oe=0;oe<r;oe++){const w=new Float32Array(_),B=new Uint8Array(_);for(let W=0;W<k;W++)for(let O=0;O<v;O++)for(let T=0;T<g;T++){let F=0,D=0;for(let te=-1;te<=1;te++){const H=W+te;if(!(H<0||H>=k))for(let ue=-1;ue<=1;ue++){const _e=O+ue;if(!(_e<0||_e>=v))for(let de=-1;de<=1;de++){const ce=T+de;if(ce<0||ce>=g)continue;const Y=(H*v+_e)*g+ce;R[Y]&&(F+=$[Y],D++)}}}const J=(W*v+O)*g+T;D>0&&(w[J]=F/D,B[J]=1)}$=w,R=B}const C=(oe,w)=>{const B=new Int32Array(oe),W=new Int32Array(oe),O=new Float32Array(oe);for(let T=0;T<oe;T++){const F=pn((T+.5)/a-.5,0,w-1);B[T]=Math.floor(F),W[T]=Math.min(B[T]+1,w-1),O[T]=F-B[T]}return{low:B,high:W,t:O}},z=C(m,g),L=C(d,v),j=C(f,k),Q=m===256&&d===256;return oe=>{let w,B,W;if(Q)W=oe>>>16,B=oe>>>8&255,w=oe&255;else{W=Math.floor(oe/P);const K=oe-W*P;B=Math.floor(K/m),w=K-B*m}const O=z.low[w],T=z.high[w],F=z.t[w],D=(j.low[W]*v+L.low[B])*g,J=(j.low[W]*v+L.high[B])*g,te=(j.high[W]*v+L.low[B])*g,H=(j.high[W]*v+L.high[B])*g,ue=$[D+O]+($[D+T]-$[D+O])*F,_e=$[J+O]+($[J+T]-$[J+O])*F,de=$[te+O]+($[te+T]-$[te+O])*F,ce=$[H+O]+($[H+T]-$[H+O])*F,Y=L.t[B],ne=ue+(_e-ue)*Y,A=de+(ce-de)*Y;return ne+(A-ne)*j.t[W]}}function Ln(e,t,n,s){const o=(e-t)/n;return-.5*o*o-s}function Ca(e,t,n,s={}){const{catLiteMinSupport:o=.03,catLitePurePriorPower:a=3,catLiteMinMeanSeparation:r=.035,catLiteSigmaFloor:i=.025,catLiteBiasBlockSize:u=16,catLiteBiasSmoothPasses:l=3,catLitePriorStrength:c=.8,catLiteIntensityStrength:m=.75,catLiteMixelPrior:d=.35,catLiteCsfWmMixelPrior:f=6,catLiteSpatialWeight:p=.25}=s,g={priorPower:a,minSupport:o,minSeparation:r,sigmaFloor:i},[v,k,_]=n,b=t.length,S=o>0&&o<=1,{componentCount:M,removedVoxels:h,supportMask:x}=Pa(e,n,o),P={componentCount:M,removedVoxels:h},$=Aa(e,t,g,x),R=Mo($,g,!0);if(!R.applied)return{tissues:e,stats:R};const C=za(e,t,n,R.means,{minSupport:o,block:u,smoothingPasses:l},x);for(let q=0;q<$.indices.length;q++){const ee=$.indices[q];$.values[q]=t[ee]-C(ee)}const z=Mo($,g);if(!z.applied)return{tissues:e,stats:z};$.indices=$.weightCsf=$.weightGm=$.weightWm=null;const[L,j,Q]=z.means,[oe,w,B]=z.sigmas,[W,O,T]=e,F=new Float32Array(b),D=new Float32Array(b),J=new Float32Array(b),te=v*k,H=.5*(L+j),ue=.5*(j+Q),_e=.5*(L+Q),de=Math.sqrt(Kt(j-L,2)/12+.5*(Kt(oe,2)+Kt(w,2))),ce=Math.sqrt(Kt(Q-j,2)/12+.5*(Kt(w,2)+Kt(B,2))),Y=Math.sqrt(Kt(Q-L,2)/12+.5*(Kt(oe,2)+Kt(B,2))),ne=Math.log(oe),A=Math.log(w),K=Math.log(B),G=Math.log(de),re=Math.log(ce),ie=Math.log(Y);let ae=0;for(let q=0;q<_;q++)for(let ee=0;ee<k;ee++){let N=q*te+ee*v;for(let Ae=0;Ae<v;Ae++,N++){if(S&&x[N]!==2)continue;const se=Math.max(0,W[N]),xe=Math.max(0,O[N]),he=Math.max(0,T[N]),Ie=se+xe+he,ze=Math.min(Ie,1);if(!(ze>=o)||!Number.isFinite(t[N]))continue;let qe=se/Ie,We=xe/Ie,Le=he/Ie;if(p>0){let Z=0,Pt=0,Tt=0,et=0;if(Ae>0){const Oe=N-1,Ke=Math.max(0,W[Oe]),lt=Math.max(0,O[Oe]),y=Math.max(0,T[Oe]),U=Ke+lt+y;U>Vt&&(Z+=Ke/U,Pt+=lt/U,Tt+=y/U,et++)}if(Ae+1<v){const Oe=N+1,Ke=Math.max(0,W[Oe]),lt=Math.max(0,O[Oe]),y=Math.max(0,T[Oe]),U=Ke+lt+y;U>Vt&&(Z+=Ke/U,Pt+=lt/U,Tt+=y/U,et++)}if(ee>0){const Oe=N-v,Ke=Math.max(0,W[Oe]),lt=Math.max(0,O[Oe]),y=Math.max(0,T[Oe]),U=Ke+lt+y;U>Vt&&(Z+=Ke/U,Pt+=lt/U,Tt+=y/U,et++)}if(ee+1<k){const Oe=N+v,Ke=Math.max(0,W[Oe]),lt=Math.max(0,O[Oe]),y=Math.max(0,T[Oe]),U=Ke+lt+y;U>Vt&&(Z+=Ke/U,Pt+=lt/U,Tt+=y/U,et++)}if(q>0){const Oe=N-te,Ke=Math.max(0,W[Oe]),lt=Math.max(0,O[Oe]),y=Math.max(0,T[Oe]),U=Ke+lt+y;U>Vt&&(Z+=Ke/U,Pt+=lt/U,Tt+=y/U,et++)}if(q+1<_){const Oe=N+te,Ke=Math.max(0,W[Oe]),lt=Math.max(0,O[Oe]),y=Math.max(0,T[Oe]),U=Ke+lt+y;U>Vt&&(Z+=Ke/U,Pt+=lt/U,Tt+=y/U,et++)}if(et){const Oe=1-p;qe=Oe*qe+p*Z/et,We=Oe*We+p*Pt/et,Le=Oe*Le+p*Tt/et}}const Pe=$.values[ae++],Te=c*Math.log(Le+Vt)+m*Ln(Pe,L,oe,ne),Ge=c*Math.log(qe+Vt)+m*Ln(Pe,j,w,A),Ee=c*Math.log(We+Vt)+m*Ln(Pe,Q,B,K),Je=c*Math.log(d*2*Math.sqrt(Le*qe)+Vt)+m*Ln(Pe,H,de,G),Lt=c*Math.log(d*2*Math.sqrt(qe*We)+Vt)+m*Ln(Pe,ue,ce,re),wt=c*Math.log(f*2*Math.sqrt(Le*We)*Kt(1-qe,2)+Vt)+m*Ln(Pe,_e,Y,ie),ct=Math.max(Te,Ge,Ee,Je,Lt,wt),It=Math.exp(Te-ct),Gt=Math.exp(Ge-ct),Ot=Math.exp(Ee-ct),yt=Math.exp(Je-ct),vt=Math.exp(Lt-ct),$t=Math.exp(wt-ct),Et=It+Gt+Ot+yt+vt+$t,kt=pn((Pe-L)/(j-L),0,1),bt=pn((Q-Pe)/(Q-j),0,1),Wt=pn((Pe-L)/(Q-L),0,1),Nt=(Gt+yt*kt+vt*bt)/Et,tn=(Ot+vt*(1-bt)+$t*Wt)/Et,Rt=(It+yt*(1-kt)+$t*(1-Wt))/Et,zt=Math.min(Le,We),it=pn((zt-qe)/(zt+Vt),0,1),Ct=pn(4*Le*We,0,1),pt=Kt(1-Ct*it,2);F[N]=pn(Nt*ze*pt,0,1);const nn=(1-Nt*pt)/Math.max(tn+Rt,Vt);D[N]=pn(tn*nn*ze,0,1),J[N]=pn(Rt*nn*ze,0,1)}}return{tissues:[F,D,J],stats:{applied:!0,tissueMeans:{csf:L,gray:j,white:Q},tissueSigmas:{csf:oe,gray:w,white:B},supportCleanup:P}}}const Ba={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function Fa({srcImg:e,srcDims:t,srcAffine:n,dstDims:s,dstAffine:o,isLabel:a,isProbability:r=!1,dstTypedArrayKind:i="Uint8Array",labelLut:u=null}){const[l,c,m]=s,[d,f,p]=t,g=o,v=(W,O)=>[W[0][0]*O[0]+W[0][1]*O[1]+W[0][2]*O[2]+W[0][3],W[1][0]*O[0]+W[1][1]*O[1]+W[1][2]*O[2]+W[1][3],W[2][0]*O[0]+W[2][1]*O[1]+W[2][2]*O[2]+W[2][3]],k=Dr();if(!Vr(k,Hr(...n[0],...n[1],...n[2],...n[3])))throw new Error("Segmentation affine is not invertible");const _=(W,O)=>[W[0]*O[0]+W[1]*O[1]+W[2]*O[2]+W[3],W[4]*O[0]+W[5]*O[1]+W[6]*O[2]+W[7],W[8]*O[0]+W[9]*O[1]+W[10]*O[2]+W[11]],b=W=>_(k,v(g,W)),S=b([0,0,0]),M=b([1,0,0]).map((W,O)=>W-S[O]),h=b([0,1,0]).map((W,O)=>W-S[O]),x=b([0,0,1]).map((W,O)=>W-S[O]),P=l*c*m,$=d*f,R=(W,O,T)=>W>=0&&W<d&&O>=0&&O<f&&T>=0&&T<p?e[W+O*d+T*$]:0;if(a){const W=de=>{const ce=Math.sqrt(de[0]*de[0]+de[1]*de[1]+de[2]*de[2]);if(ce<=1.5001)return[0];const Y=ce<=3.5001?4:ce<=5.5001?6:8,ne=new Array(Y);for(let A=0;A<Y/2;A++){const K=(A+.5)/Y;ne[2*A]=-K,ne[2*A+1]=K}return ne},O=W(M),T=W(h),F=W(x),D=[];for(const de of O)for(const ce of T)for(const Y of F)D.push([de*M[0]+ce*h[0]+Y*x[0],de*M[1]+ce*h[1]+Y*x[1],de*M[2]+ce*h[2]+Y*x[2]]);const J=new Int16Array(P),te=u?u.length:0;let H=0;const ue=D.length;let _e=0;if(ue===1)for(let de=0;de<m;de++)for(let ce=0;ce<c;ce++){let Y=S[0]+ce*h[0]+de*x[0],ne=S[1]+ce*h[1]+de*x[1],A=S[2]+ce*h[2]+de*x[2];for(let K=0;K<l;K++){let G=R(Math.floor(Y+.5),Math.floor(ne+.5),Math.floor(A+.5));u&&G>=0&&G<te&&(G=u[G]),G>H&&(H=G),J[_e++]=G,Y+=M[0],ne+=M[1],A+=M[2]}}else{const de=new Int32Array(ue),ce=new Int32Array(ue);for(let Y=0;Y<m;Y++)for(let ne=0;ne<c;ne++){let A=S[0]+ne*h[0]+Y*x[0],K=S[1]+ne*h[1]+Y*x[1],G=S[2]+ne*h[2]+Y*x[2];for(let re=0;re<l;re++){let ie=0;for(let ee=0;ee<ue;ee++){const N=D[ee],Ae=R(Math.floor(A+N[0]+.5),Math.floor(K+N[1]+.5),Math.floor(G+N[2]+.5));let se=-1;for(let xe=0;xe<ie;xe++)if(de[xe]===Ae){se=xe;break}se<0?(de[ie]=Ae,ce[ie]=1,ie++):ce[se]++}let ae=de[0],q=ce[0];for(let ee=1;ee<ie;ee++)ce[ee]>q&&(q=ce[ee],ae=de[ee]);u&&ae>=0&&ae<te&&(ae=u[ae]),ae>H&&(H=ae),J[_e++]=ae,A+=M[0],K+=M[1],G+=M[2]}}}return{img:J,hdrPatch:{datatypeCode:4,numBitsPerVoxel:16,scl_slope:1,scl_inter:0,cal_min:0,cal_max:H,intent_code:1002}}}const C=Ba[i]||Uint8Array,z=r?255:1,L=r?.5:0,j=r?new Uint8Array(P):new C(P),oe=r?(W,O,T)=>{const F=Math.floor(W),D=Math.floor(O),J=Math.floor(T),te=W-F,H=O-D,ue=T-J,_e=R(F,D,J),de=R(F+1,D,J),ce=R(F,D+1,J),Y=R(F+1,D+1,J),ne=R(F,D,J+1),A=R(F+1,D,J+1),K=R(F,D+1,J+1),G=R(F+1,D+1,J+1),re=_e+te*(de-_e),ie=ce+te*(Y-ce),ae=ne+te*(A-ne),q=K+te*(G-K),ee=re+H*(ie-re),N=ae+H*(q-ae);return ee+ue*(N-ee)}:(W,O,T)=>R(Math.round(W),Math.round(O),Math.round(T));let w=0;for(let W=0;W<m;W++)for(let O=0;O<c;O++){let T=S[0]+O*h[0]+W*x[0],F=S[1]+O*h[1]+W*x[1],D=S[2]+O*h[2]+W*x[2];for(let J=0;J<l;J++)j[w++]=oe(T,F,D)*z+L,T+=M[0],F+=M[1],D+=M[2]}const B=r?{datatypeCode:2,numBitsPerVoxel:8,cal_min:0,cal_max:1,scl_slope:1/z,scl_inter:0}:{scl_slope:1,scl_inter:0};return{img:j,hdrPatch:B}}function La(e){return new Worker(""+new URL("postprocess-worker-B3M6a4-n.js",import.meta.url).href,{name:e==null?void 0:e.name})}let gn=null,Ua=1;const Dn=new Map;function Wa(e){for(const{reject:t}of Dn.values())t(e);Dn.clear()}function ko(e){if(gn){try{gn.terminate()}catch(t){}gn=null}e&&Wa(e)}function Ra(){return typeof Worker=="undefined"?null:(gn||(gn=new La({}),gn.onmessage=e=>{const{id:t,ok:n,result:s,error:o}=e.data||{},a=Dn.get(t);if(a)if(Dn.delete(t),n)a.resolve(s);else{const r=new Error((o==null?void 0:o.message)||"Postprocessing worker failed");o!=null&&o.code&&(r.code=o.code),a.reject(r)}},gn.onerror=e=>{const t=(e==null?void 0:e.message)||"Postprocessing worker crashed";ko(new Error(t))},gn.onmessageerror=()=>{ko(new Error("Postprocessing worker message deserialization failed"))}),gn)}function Ys(e,t,n=[]){const s=Ra();if(!s)return null;const o=Ua++;return new Promise((a,r)=>{Dn.set(o,{resolve:a,reject:r});try{s.postMessage({id:o,cmd:e,payload:t},n)}catch(i){Dn.delete(o),r(i)}})}function Ko(e){return e&&ArrayBuffer.isView(e)&&e.buffer instanceof ArrayBuffer&&e.byteOffset===0&&e.byteLength===e.buffer.byteLength}function qa(i,u,l,c){return Fe(this,arguments,function*(e,t,n,s,o=null,a=null,{transferLabels:r=!1}={}){if(typeof Worker=="undefined")return va(e,t,n,s,o,a);const m=(n==null?void 0:n.type)==="Brain_Extraction",d={nativeLabels:e,niftiImage:m?t:null,modelEntry:{id:n==null?void 0:n.id,type:n==null?void 0:n.type},opts:{isPostProcessEnable:!!(s!=null&&s.isPostProcessEnable),fillSuppressedWithNeighborLabel:!!(s!=null&&s.fillSuppressedWithNeighborLabel),diagnoseEnclosedComponents:!!(s!=null&&s.diagnoseEnclosedComponents)},wantMask:!!o,shape:a||[256,256,256]},f=r&&Ko(e)?[e.buffer]:[],p=yield Ys("processSegmentation",d,f);return o&&p.mask&&(o.mask=p.mask),p.outImg})}function Ia(e){return Fe(this,null,function*(){return typeof Worker=="undefined"?Fa(e):Ys("resliceToNative",e,[])})}const Po=({csf:e,gray:t,white:n})=>`CSF=${e.toFixed(3)} GM=${t.toFixed(3)} WM=${n.toFixed(3)}`;function Ga(r,i,u,l,c){return Fe(this,arguments,function*(e,t,n,s,o,a=[256,256,256]){var g;const m=[];for(let v=0;v<3;v++)m.push(yield o(e[v],v)),e[v]=null;const d={catLitePurePriorPower:n==null?void 0:n.catLitePurePriorPower,catLitePriorStrength:n==null?void 0:n.catLitePriorStrength,catLiteIntensityStrength:n==null?void 0:n.catLiteIntensityStrength,catLiteMixelPrior:n==null?void 0:n.catLiteMixelPrior,catLiteCsfWmMixelPrior:n==null?void 0:n.catLiteCsfWmMixelPrior,catLiteSpatialWeight:n==null?void 0:n.catLiteSpatialWeight,catLiteMinSupport:n==null?void 0:n.catLiteMinSupport,catLiteSigmaFloor:n==null?void 0:n.catLiteSigmaFloor,catLiteBiasBlockSize:n==null?void 0:n.catLiteBiasBlockSize,catLiteBiasSmoothPasses:n==null?void 0:n.catLiteBiasSmoothPasses,catLiteMinMeanSeparation:n==null?void 0:n.catLiteMinMeanSeparation,catLiteMinPureVoxels:n==null?void 0:n.catLiteMinPureVoxels};let f,p;if(typeof Worker=="undefined")({tissues:f,stats:p}=Ca(m,t,a,d));else{const v=new Set,k=[];for(const _ of[...m,t])Ko(_)&&!v.has(_.buffer)&&(v.add(_.buffer),k.push(_.buffer));({tissues:f,stats:p}=yield Ys("catLite",{priors:m,intensity:t,shape:a,options:d},k))}if(s.Output_Type="Continuous tissue probability",s.Tissue="GM/WM/CSF",s.Softmax_Temperature=(g=n==null?void 0:n.softmaxTemperature)!=null?g:1,p.applied){s.Partial_Volume="CAT-lite mixed-class PVE",s.CAT_Lite_Tissue_Means=Po(p.tissueMeans),s.CAT_Lite_Tissue_Sigmas=Po(p.tissueSigmas);const{componentCount:v,removedVoxels:k}=p.supportCleanup;console.log(`[CAT-lite] means ${s.CAT_Lite_Tissue_Means}; sigmas ${s.CAT_Lite_Tissue_Sigmas}; removed ${k} voxels outside the largest of ${v} support components`)}else s.Partial_Volume=`Skipped: ${p.reason}`,console.warn(`[CAT-lite] skipped: ${p.reason}`);return f})}const bn=[1,3,5,7,13,19,31,19,13,7,5,3,1],Oa=[16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1],Na={model16chan18cls:{dilations:bn,activation:"gelu_tanh",fullVolume:!0},model24chan18cls_gdice_prio:{dilations:bn,activation:"gelu_tanh",fullVolume:!0},model6chan3cls:{dilations:bn,activation:"gelu_tanh",fullVolume:!0},model24chan104cls_synth:{dilations:bn,activation:"gelu_tanh",fullVolume:!0},model24chan104cls_infant_refit_synth:{dilations:bn,activation:"gelu_tanh",fullVolume:!0},model24chan104cls_v3_repbn:{dilations:bn,activation:"gelu_tanh",fullVolume:!0},model24chan50cls:{dilations:bn,activation:"gelu_tanh",fullVolume:!0},model32chan18cls:{dilations:bn,activation:"gelu_tanh",fullVolume:!1},mindgrab:{dilations:Oa,activation:"gelu_tanh",fullVolume:!0},model5_gw_ae:{dilations:[1,2,4,8,16,8,4,2,1],activation:"relu",fullVolume:!0},model11_gw_ae:{dilations:[1,2,4,8,4,2,2,1],activation:"relu",noSafetensors:!0,fullVolume:!0},model30chan18cls:{dilations:[1,2,4,8,16,8,4,2,1],activation:"elu",fullVolume:!0},model30chan50cls:{dilations:[1,2,4,8,16,8,4,2,1],activation:"elu",fullVolume:!0}};function Ta(e){const t=String(e.path||"").match(/\/models\/([^/]+)\//);return t?t[1]:null}function Ks(e){const t=Ta(e);if(!t)return null;const n=Na[t];return!n||n.noSafetensors?null:ut({name:t},n)}function Ea(e){const t=e&32768?-1:1,n=(e&31744)>>10,s=e&1023;return n===0?t*Math.pow(2,-14)*(s/1024):n===31?s?NaN:t*(1/0):t*Math.pow(2,n-15)*(1+s/1024)}function Zo(e){const t=new DataView(e),n=Number(t.getBigUint64(0,!0)),s=JSON.parse(new TextDecoder().decode(new Uint8Array(e,8,n))),o=8+n,a={};for(const[r,i]of Object.entries(s)){if(r==="__metadata__"){a.__metadata__=i;continue}const[u,l]=i.data_offsets,c=i.shape.reduce((d,f)=>d*f,1);let m;if(i.dtype==="F32")m=new Float32Array(e.slice(o+u,o+l));else if(i.dtype==="F16"){const d=new Uint16Array(e.slice(o+u,o+l));m=new Float32Array(c);for(let f=0;f<c;f++)m[f]=Ea(d[f])}else if(i.dtype==="BF16"){const d=new Uint16Array(e.slice(o+u,o+l));m=new Float32Array(c);const f=new Uint32Array(1),p=new Float32Array(f.buffer);for(let g=0;g<c;g++)f[0]=d[g]<<16,m[g]=p[0]}else throw new Error(`safetensors: unsupported dtype ${i.dtype} for tensor '${r}'`);if(m.length!==c)throw new Error(`safetensors: tensor '${r}' has ${m.length} values, shape says ${c}`);a[r]={dtype:i.dtype,shape:i.shape,data:m}}return a}function Qo(e){const t=[],n=[],s=[];for(const[a,r]of Object.entries(e)){if(a==="__metadata__")continue;const i=a.match(/^m\.model\.(\d+)\.(weight|bias)$/);if(!i)continue;const u=Number(i[1]),l=i[2]==="weight";if(r.shape.length===5){const[c,m,d,f,p]=r.shape,v={idx:u,outC:c,inC:m,kd:d,kh:f,kw:p,is1x1:d===1&&f===1&&p===1,w:r.data,bias:null},k=t.find(_=>_.idx===u);k?Object.assign(k,v):t.push(v)}else r.shape.length===1&&s.push({idx:u,isW:l,data:r.data,len:r.shape[0]})}t.sort((a,r)=>a.idx-r.idx);for(const a of s){const r=t.find(u=>u.idx===a.idx);if(r&&!a.isW){r.bias=a.data;continue}if(r&&a.isW)continue;let i=n.find(u=>u.idx===a.idx);i||(i={idx:a.idx,scale:null,bias:null},n.push(i)),a.isW?i.scale=a.data:i.bias=a.data}n.sort((a,r)=>a.idx-r.idx);let o=null;return t.length&&t[t.length-1].is1x1&&(o=t.pop()),{convs:t,affines:n,classifier:o}}function Da(e,t){var n;if(t==null)return e;if(t.length!==((n=e.classifier)==null?void 0:n.outC)||!Array.from(t).every(Number.isFinite))throw new Error("Classifier bias must contain one finite value per exported class");return e.classifier.bias=Float32Array.from(t),e}function Va(e,t){const n=t.cs,s=t.chan,{convs:o,affines:a,classifier:r}=e,i=f=>27*f*n;let u=0;const l=[];o.forEach((f,p)=>{const g=p===0?1:n,v={wq:u/4,inCS:g};u+=i(g),f.bias&&(v.biasQ=u/4,u+=n),l.push(v)}),a.forEach((f,p)=>{l[p]=l[p]||{},l[p].affQ=u/4,u+=n,l[p].affBiasQ=u/4,u+=n});let c=-1,m=-1;r&&(c=u,u+=s*t.nclass,u=Math.ceil(u/4)*4,r.bias&&(m=u,u+=t.nclass),u=Math.ceil(u/4)*4);const d=new Float32Array(u);if(o.forEach((f,p)=>{const g=l[p],v=g.inCS,k=g.wq*4,_=f.kd*f.kh*f.kw;if(f.outC>s||p>0&&f.inC>s)throw new Error(`layer ${p}: shape ${f.outC}x${f.inC} exceeds CHAN ${s}`);for(let b=0;b<f.outC;b++){for(let S=0;S<f.inC;S++)for(let M=0;M<f.kd;M++)for(let h=0;h<f.kh;h++)for(let x=0;x<f.kw;x++){const P=f.kd===3?M*9+h*3+x:0,$=(((b*f.inC+S)*f.kd+M)*f.kh+h)*f.kw+x;d[k+(P*v+S)*n+b]=f.w[$]}f.bias&&(d[g.biasQ*4+b]=f.bias[b])}if(_!==27&&_!==1)throw new Error(`layer ${p}: kernel ${f.kd}x${f.kh}x${f.kw} unsupported`)}),a.forEach((f,p)=>{const g=l[p];for(let v=0;v<s;v++)d[g.affQ*4+v]=f.scale?f.scale[v]:0,d[g.affBiasQ*4+v]=f.bias?f.bias[v]:0}),r)for(let f=0;f<t.nclass;f++){for(let p=0;p<s;p++)d[c+p*t.nclass+f]=r.w[f*r.inC+p];r.bias&&(d[m+f]=r.bias[f])}return{data:d,offsets:{layers:l,clsFloat:c,clsBiasFloat:m}}}function Jo(e,t={}){const{convs:n,affines:s,classifier:o}=e,a=n[0].outC,r=Math.ceil(a/4)*4,i=n.some(l=>l.bias),u=ut({chan:a,cs:r,planes:r/4,nclass:o?o.outC:0,nhidden:n.length-1,norm:s.length?"gn":i?"none":"gn",affine:s.length>0,convBias:i,classifierBias:!!(o&&o.bias),centeredVariance:!1,eps:1e-5},t);if(u.nclass>256)throw new Error(`classifier has ${u.nclass} classes; the RGBA8 label texture holds at most 256`);if(!u.activation)throw new Error("descriptor needs an explicit `activation`");if(!u.dilations)throw new Error("descriptor needs an explicit `dilations` array");if(u.dilations.length!==n.length)throw new Error(`descriptor has ${u.dilations.length} dilations for ${n.length} convs`);return u}const _s=(e,t)=>Array.from({length:e},(n,s)=>t(s)).join(""),Ao=["x","y","z","w"];function Ha(e){const t=`fn act4(x : vec4<f32>) -> vec4<f32> {
  return vec4<f32>(act(x.x), act(x.y), act(x.z), act(x.w));
}
`;switch(e){case"gelu_tanh":return`fn act(x : f32) -> f32 {
  let u = clamp(0.7978845608028654 * (x + 0.044715 * x * x * x), -9.0, 9.0);
  return 0.5 * x * (1.0 + tanh(u));
}
fn act4(x : vec4<f32>) -> vec4<f32> {
  let u = clamp(0.7978845608028654 * (x + 0.044715 * x * x * x), vec4<f32>(-9.0), vec4<f32>(9.0));
  return 0.5 * x * (vec4<f32>(1.0) + tanh(u));
}
`;case"gelu_tanh_approx":return`fn mn_tanh(x_in : f32) -> f32 {
  let x = clamp(x_in, -9.0, 9.0);
  let u = x * x;
  var p = -8.29118133e-14;
  p = p * u + 5.19263868e-11;
  p = p * u - 2.00294448e-08;
  p = p * u + 1.11017944e-05;
  p = p * u + 0.00309865153;
  p = p * u + 0.130791619;
  p = p * u + 0.99999994;
  var q = 0.000253859733;
  q = q * u + 0.024473751;
  q = q * u + 0.464124829;
  q = q * u + 1.0;
  return x * p / q;
}
fn act(x : f32) -> f32 {
  let u = 0.797884583 * (x + 0.044715 * (x * x * x));
  return (0.5 * x) * (1.0 + mn_tanh(u));
}
`+t;case"gelu_exp2_approx":return`fn mn_fast_exp2(x_in : f32) -> f32 {
  var x = x_in;
  if (!(x > -126.0)) { x = -126.0; }
  if (x > 126.0) { x = 126.0; }
  let f = floor(x);
  let r = x - f;
  var p = 0.000216128448;
  p = p * r + 0.00124678648;
  p = p * r + 0.0096754498;
  p = p * r + 0.0554852814;
  p = p * r + 0.240229305;
  p = p * r + 0.693147044;
  p = p * r + 1.0;
  return p * bitcast<f32>(u32((i32(f) + 127) << 23u));
}
fn act(x : f32) -> f32 {
  let u = x + 0.044715 * x * x * x;
  return x / (1.0 + mn_fast_exp2(-2.302208198144325 * u));
}
`+t;case"relu":return`fn act(x : f32) -> f32 { return max(x, 0.0); }
fn act4(x : vec4<f32>) -> vec4<f32> { return max(x, vec4<f32>(0.0)); }
`;case"elu":return`fn act(x : f32) -> f32 { return select(exp(x) - 1.0, x, x > 0.0); }
fn act4(x : vec4<f32>) -> vec4<f32> {
  return select(exp(x) - vec4<f32>(1.0), x, x > vec4<f32>(0.0));
}
`;default:throw new Error(`webgpu-native: unknown activation '${e}'; add it deliberately`)}}function Xa(e,t,n){const s=e.cs/4,o=l=>_s(n,l),a=l=>_s(s,l),r=a(l=>`          let w${l} = vec4<f32>(wts4[wq + ${l}u]);
`),i=l=>`        { let wq = wq0 + ((tap * cin) + ic4 * 4u + ${l}u) * (CS / 4u);
`+r+o(c=>a(m=>`          a${c}${m} = fma(w${m}, vec4<f32>(s${c}.${Ao[l]}), a${c}${m});
`))+`        }
`,u=(e.convBias?a(l=>`  let b${l} = vec4<f32>(wts4[params.bias_off / 4u + ${l}u]);
`)+o(l=>a(c=>`  a${l}${c} = a${l}${c} + b${c};
`)):"")+(e.norm==="none"?o(l=>a(c=>`  a${l}${c} = act4(a${l}${c});
`)):"");return`@compute @workgroup_size(${t}, 1, 1)
fn conv(@builtin(global_invocation_id) gid : vec3<u32>) {
  let y = i32(gid.y);
  let z = i32(gid.z);
  if (y >= NY || z >= NZ) { return; }
  let x0 = i32(gid.x) * ${n};
  let d = params.dilation;
  let cin = params.in_channels;
  let st4 = params.in_stride / 4u;
  let cin4 = cin / 4u;
  let wq0 = params.weight_off / 4u;
`+o(l=>a(c=>`  var a${l}${c} = vec4<f32>(0.0);
`))+o(l=>`  var s${l} = vec4<f32>(0.0);
`)+`  var tap : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
  for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
    let sz = z + dz * d;
    let sy = y + dy * d;
    let okyz = sz >= 0 && sz < NZ && sy >= 0 && sy < NY;
    let plane = (u32(clamp(sz, 0, NZ - 1)) * u32(NY) + u32(clamp(sy, 0, NY - 1))) * u32(NX);
  for (var dx : i32 = -1; dx <= 1; dx = dx + 1) {
    let dxd = dx * d;
    if (okyz) {
      if (cin == 1u) {
        let wq = wq0 + tap * (CS / 4u);
`+r.replace(/^ {10}/gm,"        ")+o(l=>`        { let sx = x0 + ${l} + dxd;
          let sv = f32(src[plane + u32(clamp(sx, 0, NX - 1))]);
          let s = vec4<f32>(select(0.0, sv, sx >= 0 && sx < NX));
`+a(c=>`          a${l}${c} = fma(w${c}, s, a${l}${c});
`)+`        }
`)+`      } else {
      for (var ic4 : u32 = 0u; ic4 < cin4; ic4 = ic4 + 1u) {
`+o(l=>`        { let sx = x0 + ${l} + dxd;
          let q = vec4<f32>(src4[(plane + u32(clamp(sx, 0, NX - 1))) * st4 + ic4]);
          s${l} = select(vec4<f32>(0.0), q, sx >= 0 && sx < NX); }
`)+i(0)+i(1)+i(2)+i(3)+`      }
      }
    }
    tap = tap + 1u;
  }}}
`+u+`  let obase = (u32(z) * u32(NY) + u32(y)) * u32(NX) + u32(x0);
`+o(l=>`  { let o = (obase + ${l}u) * CS;
`+a(c=>_s(4,m=>`    dst[o + ${4*c+m}u] = f16(a${l}${c}.${Ao[m]});
`))+`  }
`)+`}
`}function ja(e){return`var<workgroup> wg_sum : array<f32, ${e} * CS>;
var<workgroup> wg_sq : array<f32, ${e} * CS>;
@compute @workgroup_size(${e}, 1, 1)
fn moments(@builtin(global_invocation_id) gid : vec3<u32>,
           @builtin(local_invocation_index) lid : u32,
           @builtin(workgroup_id) wid : vec3<u32>,
           @builtin(num_workgroups) nwg : vec3<u32>) {
  let slot = lid * CS;
  let base = ((gid.z * u32(NY) + gid.y) * u32(NX) + gid.x) * CS;
  for (var c : u32 = 0u; c < CS; c = c + 1u) {
    let v = f32(dst[base + c]);
    wg_sum[slot + c] = v;
    wg_sq[slot + c] = v * v;
  }
  workgroupBarrier();
  if (lid < CS) {
    var s : f32 = 0.0;
    var q : f32 = 0.0;
    for (var l : u32 = 0u; l < ${e}u; l = l + 1u) {
      s = s + wg_sum[l * CS + lid];
      q = q + wg_sq[l * CS + lid];
    }
    let g = (wid.z * nwg.y + wid.y) * nwg.x + wid.x;
    mom[(g * CS + lid) * 2u] = s;
    mom[(g * CS + lid) * 2u + 1u] = q;
  }
}
const STRIPES : u32 = 256u / CS;
var<workgroup> fs : array<f32, 256>;
var<workgroup> fq : array<f32, 256>;
@compute @workgroup_size(256, 1, 1)
fn moments_finish(@builtin(local_invocation_index) lid : u32) {
  let channel = lid % CS;
  let stripe = lid / CS;
  let groups = params.partial_groups;
  var s : f32 = 0.0;
  var q : f32 = 0.0;
  if (stripe < STRIPES) {
    var g : u32 = stripe;
    loop {
      if (g >= groups) { break; }
      s = s + mom[(g * CS + channel) * 2u];
      q = q + mom[(g * CS + channel) * 2u + 1u];
      g = g + STRIPES;
    }
  }
  fs[lid] = s;
  fq[lid] = q;
  workgroupBarrier();
  if (lid < CS) {
    var ts : f32 = 0.0;
    var tq : f32 = 0.0;
    for (var k : u32 = 0u; k < STRIPES; k = k + 1u) {
      ts = ts + fs[k * CS + lid];
      tq = tq + fq[k * CS + lid];
    }
    let n = f32(NX) * f32(NY) * f32(NZ);
    let mean = ts / n;
    let varr = max(tq / n - mean * mean, 0.0);
    mom[groups * CS * 2u + lid * 2u] = mean;
    mom[groups * CS * 2u + lid * 2u + 1u] = inverseSqrt(varr + EPS);
  }
}
`}function Ya(e){return`@compute @workgroup_size(${e}, 1, 1)
fn norm(@builtin(global_invocation_id) gid : vec3<u32>) {
  let base = ((gid.z * u32(NY) + gid.y) * u32(NX) + gid.x) * CS;
  let mbase = params.partial_groups * CS * 2u;
  for (var c : u32 = 0u; c < CS; c = c + 1u) {
    var v = (f32(dst[base + c]) - mom[mbase + c * 2u]) * mom[mbase + c * 2u + 1u];
    if (HAS_AFFINE) {
      v = v * f32(wts[params.affine_off + c]) + f32(wts[params.bias_off + c]);
    }
    dst[base + c] = f16(act(v));
  }
}
`}function Ka(e){return`@group(0) @binding(5) var<storage, read_write> labels : array<u32>;
@compute @workgroup_size(${e}, 1, 1)
fn classify(@builtin(global_invocation_id) gid : vec3<u32>) {
  let i = (gid.z * u32(NY) + gid.y) * u32(NX) + gid.x;
  let base = i * CS;
  var best : u32 = 0u;
  var best_v : f32 = -3.0e38;
  for (var k : u32 = 0u; k < NCLASS; k = k + 1u) {
    var acc : f32 = 0.0;
    if (CLASSIFIER_BIAS) { acc = f32(wts[params.bias_off + k]); }
    for (var c : u32 = 0u; c < CHAN; c = c + 1u) {
      acc = acc + f32(src[base + c]) * f32(wts[params.weight_off + c * NCLASS + k]);
    }
    if (acc > best_v) { best_v = acc; best = k; }
  }
  labels[i] = best;
}
`}function Za(e,t){var a;const{localX:n,vox:s,momLX:o}=t;if(e.cs%4!==0||e.cs>256)throw new Error(`webgpu-native: channel stride ${e.cs} unsupported`);if(e.nx%(n*s)||e.nx%n||e.nx%o)throw new Error(`webgpu-native: preset ${n}x${s}/${o} does not tile a ${e.nx}-voxel row`);if(o<e.cs)throw new Error(`webgpu-native: moments workgroup ${o} < ${e.cs} channels`);return`enable f16;
const NX : i32 = ${e.nx};
const NY : i32 = ${e.ny};
const NZ : i32 = ${e.nz};
const CS : u32 = ${e.cs}u;
const CHAN : u32 = ${e.chan}u;
const NCLASS : u32 = ${e.nclass}u;
const HAS_AFFINE : bool = ${!!e.affine};
const CLASSIFIER_BIAS : bool = ${!!e.classifierBias};
const EPS : f32 = ${Number((a=e.eps)!=null?a:1e-5).toExponential()};
struct Params {
  dilation : i32,
  weight_off : u32,
  affine_off : u32,
  bias_off : u32,
  in_channels : u32,
  in_stride : u32,
  partial_groups : u32,
  pad : u32,
};
@group(0) @binding(0) var<storage, read> src : array<f16>;
@group(0) @binding(1) var<storage, read_write> dst : array<f16>;
@group(0) @binding(2) var<storage, read> wts : array<f16>;
@group(0) @binding(3) var<uniform> params : Params;
@group(0) @binding(4) var<storage, read_write> mom : array<f32>;
@group(0) @binding(6) var<storage, read> wts4 : array<vec4<f16>>;
@group(0) @binding(7) var<storage, read> src4 : array<vec4<f16>>;
`+Ha(e.activation)+Xa(e,n,s)+(e.norm==="gn"?ja(o)+Ya(n):"")+Ka(n)}const bs={amd:{localX:256,vox:1},apple:{localX:64,vox:2},default:{localX:64,vox:2}};function Qa(){var e;try{const t=new URLSearchParams(((e=globalThis.location)==null?void 0:e.search)||"").get("wgPreset"),n=t&&/^(\d+)x([124])$/.exec(t);return n?{localX:Number(n[1]),vox:Number(n[2]),source:"url"}:null}catch(t){return null}}function Ja(e,t){var i;const n=String(((i=e.adapterInfo)==null?void 0:i.vendor)||"").toLowerCase(),s=e.limits,o=u=>u.localX<=s.maxComputeInvocationsPerWorkgroup&&u.localX<=s.maxComputeWorkgroupSizeX&&t.nx%(u.localX*u.vox)===0;let a=Qa()||Bt(ut({},bs[n]||bs.default),{source:n||"default"});o(a)||(console.warn(`[WebGPU-native] preset ${a.localX}x${a.vox} does not fit this device; using the default`),a=Bt(ut({},bs.default),{source:"fallback"}));let r=0;for(const u of[256,128,64,32])if(u<=a.localX&&u>=t.cs&&t.nx%u===0&&u<=s.maxComputeInvocationsPerWorkgroup&&u*t.cs*8<=s.maxComputeWorkgroupStorageSize){r=u;break}if(!r)throw new Error(`webgpu-native: no moments workgroup fits ${t.cs} channels on this device`);return Bt(ut({},a),{momLX:r,vendor:n||"unknown"})}const Ft=256;function zo(e){if(typeof Float16Array!="undefined")return new Uint16Array(new Float16Array(e).buffer);const t=new Uint16Array(e.length),n=new Float32Array(1),s=new Uint32Array(n.buffer);for(let o=0;o<e.length;o++){n[0]=e[o];const a=s[0],r=a>>>16&32768,i=a>>>23&255,u=a&8388607;if(i===255){t[o]=r|31744|(u?512:0);continue}const l=i-127+15;if(l>=31){t[o]=r|31744;continue}if(l<=0){if(l<-10){t[o]=r;continue}const d=u|8388608,f=14-l;let p=d>>>f;const g=d&(1<<f)-1,v=1<<f-1;(g>v||g===v&&p&1)&&p++,t[o]=r|p;continue}let c=l<<10|u>>>13;const m=u&8191;(m>4096||m===4096&&c&1)&&c++,t[o]=r|c}return t}function ei(e,t){var n;return t.quantize8Bit?"8-bit quantized V4 runner requested":(n=e.features)!=null&&n.has("shader-f16")?t.outputType==="probability"?"probability output (CAT-lite) is not ported yet":t.enableTTA?"test-time augmentation uses the tinygrad TTA runner":t.forceFP32?"model entry forces fp32":t.webgpu_safetensor?Ks(t)?null:"no descriptor in webgl2_runners/descriptors.js":"no safetensors weights":"device lacks shader-f16"}function ti(e,t){const n=e.nx*e.ny*e.nz,s=e.nx/t*e.ny*e.nz;return 2*n*e.cs*2+n*2+2*n*4+(s+1)*e.cs*2*4}const Co=new WeakMap;function ni(e,t,n){return Fe(this,null,function*(){let s=Co.get(e);s||(s=new Map,Co.set(e,s));const o=`${t.chan}|${t.cs}|${t.nclass}|${t.norm}|${t.affine}|${t.convBias}|${t.clsBias}|${t.activation}|${t.eps}|${n.localX}x${n.vox}x${n.momLX}`;let a=s.get(o);return a||(a=Fe(null,null,function*(){const r=e.createShaderModule({code:Za(t,n)}),i=["read-only-storage","storage","read-only-storage","uniform","storage","storage","read-only-storage","read-only-storage"],u=e.createBindGroupLayout({entries:i.map((d,f)=>({binding:f,visibility:GPUShaderStage.COMPUTE,buffer:{type:d}}))}),l=e.createPipelineLayout({bindGroupLayouts:[u]}),c=["conv","classify",...t.norm==="gn"?["moments","moments_finish","norm"]:[]],m=Object.fromEntries(yield Promise.all(c.map(d=>Fe(null,null,function*(){return[d,yield e.createComputePipelineAsync({layout:l,compute:{module:r,entryPoint:d}})]}))));return{bgl:u,pipelines:m}}).catch(r=>{throw s.delete(o),r}),s.set(o,a)),a})}function si(e,t,n,s){return Fe(this,null,function*(){const o=Ks(s);if(!o)throw new Error(`webgpu-native: no descriptor for ${s.path}`);const a=t instanceof Uint8Array?t:new Uint8Array(t),r=Da(Qo(Zo(a.buffer.slice(a.byteOffset,a.byteOffset+a.byteLength))),s.classifierBias),i=Jo(r,{nx:Ft,ny:Ft,nz:Ft,activation:o.activation,dilations:o.dilations});if(!i.nclass)throw new Error("webgpu-native: model has no classifier");if(i.convBias&&i.affine)throw new Error("webgpu-native: conv bias together with a GroupNorm affine is not supported");const u=Ja(e,i),l=Ft*Ft*Ft,c=l*i.cs*2,m=e.limits;if(c>m.maxStorageBufferBindingSize||c>m.maxBufferSize)throw new Error(`webgpu-native: a ${c>>>20} MiB activation exceeds this device's buffer limits`);console.log(`[WebGPU-native] ${o.name}: ${i.chan}ch (stride ${i.cs}) ${i.nclass}cls norm=${i.norm} affine=${i.affine} act=${i.activation} | preset ${u.localX}x${u.vox} (moments ${u.momLX}, ${u.source}) | ~${Math.round(ti(i,u.momLX)/1048576)} MiB`);const d=Va(r,i),{layers:f,clsFloat:p,clsBiasFloat:g}=d.offsets;e.pushErrorScope("validation"),e.pushErrorScope("out-of-memory");let v=2;try{const{bgl:k,pipelines:_}=yield ni(e,i,u),b=(te,H)=>e.createBuffer({size:te,usage:H}),S=GPUBufferUsage.STORAGE,M=Ft/u.momLX*Ft*Ft,h=zo(d.data),x=b(l*2,S|GPUBufferUsage.COPY_DST),P=b(c,S),$=b(c,S),R=b(Math.ceil(h.byteLength/16)*16,S|GPUBufferUsage.COPY_DST),C=b((M+1)*i.cs*2*4,S),z=b(l*4,S|GPUBufferUsage.COPY_SRC),L=b(l*4,GPUBufferUsage.MAP_READ|GPUBufferUsage.COPY_DST);e.queue.writeBuffer(R,0,h);const j=(te,H,ue)=>{const _e=b(32,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST);return e.queue.writeBuffer(_e,0,ue),e.createBindGroup({layout:k,entries:[{binding:0,resource:{buffer:te}},{binding:1,resource:{buffer:H}},{binding:2,resource:{buffer:R}},{binding:3,resource:{buffer:_e}},{binding:4,resource:{buffer:C}},{binding:5,resource:{buffer:z}},{binding:6,resource:{buffer:R}},{binding:7,resource:{buffer:te}}]})},Q=te=>{const H=new Uint32Array(8);return H[0]=te.dilation|0,H[1]=te.weightOff>>>0,H[2]=te.affineOff>>>0,H[3]=te.biasOff>>>0,H[4]=te.inChannels>>>0,H[5]=te.inStride>>>0,H[6]=M,H},oe=[];let w=x,B=P;f.forEach((te,H)=>{const ue=H===0;oe.push(j(w,B,Q({dilation:i.dilations[H],weightOff:te.wq*4,affineOff:te.affQ!==void 0?te.affQ*4:0,biasOff:te.biasQ!==void 0?te.biasQ*4:te.affBiasQ!==void 0?te.affBiasQ*4:0,inChannels:ue?1:i.cs,inStride:ue?1:i.cs}))),w=B,B=B===P?$:P});const W=j(w,B,Q({weightOff:p,biasOff:g>=0?g:0}));v=0;const O=yield e.popErrorScope(),T=yield e.popErrorScope();if(O||T)throw new Error(`webgpu-native setup failed: ${(O||T).message}`);const F=Ft/(u.localX*u.vox),D=Ft/u.localX,J=Ft/u.momLX;return function(H){return Fe(this,null,function*(){if(H.length!==l)throw new Error(`webgpu-native: input has ${H.length} voxels, expected ${l}`);e.pushErrorScope("validation"),e.queue.writeBuffer(x,0,zo(H));for(const Y of oe){const ne=e.createCommandEncoder(),A=ne.beginComputePass();A.setBindGroup(0,Y),A.setPipeline(_.conv),A.dispatchWorkgroups(F,Ft,Ft),i.norm==="gn"&&(A.setPipeline(_.moments),A.dispatchWorkgroups(J,Ft,Ft),A.setPipeline(_.moments_finish),A.dispatchWorkgroups(1,1,1),A.setPipeline(_.norm),A.dispatchWorkgroups(D,Ft,Ft)),A.end(),e.queue.submit([ne.finish()])}const ue=e.createCommandEncoder(),_e=ue.beginComputePass();_e.setBindGroup(0,W),_e.setPipeline(_.classify),_e.dispatchWorkgroups(D,Ft,Ft),_e.end(),ue.copyBufferToBuffer(z,0,L,0,l*4),e.queue.submit([ue.finish()]),yield L.mapAsync(GPUMapMode.READ);const de=new Float32Array(new Uint32Array(L.getMappedRange()));L.unmap();const ce=yield e.popErrorScope();if(ce)throw new Error(`webgpu-native inference failed: ${ce.message}`);return[de]})}}finally{for(;v-- >0;)yield e.popErrorScope().catch(()=>{})}})}const Zs="v1",oi="brainchop:webgpu-v4-profile:",ri=720*60*60*1e3,Cn=256*64,cn=4,er=2,Bo=cn*64*er,Fo=16,ai=120,ii=140,Ls=220,Us=550,li=450,In=64,Ws=8,is=In+2*Ws,Rs=24,Qt=12,Rn=6,qs=9*Rs*3*Rn,Is=qs/2,us=new Map,Lo=new WeakMap,hs=new WeakMap,ui=/\b(?:nvidia|geforce|rtx|gtx|quadro|tesla|amd|radeon|ryzen|intel|arc|uhd|iris|apple|qualcomm|adreno|arm|mali|immortalis|powervr|microsoft|swiftshader|llvmpipe|mesa)\b/i;function tr(e){var t;return(t=e==null?void 0:e.navigator)!=null?t:globalThis.navigator}function Qs(e){var t;if(e&&"storage"in e)return e.storage;try{return(t=globalThis.localStorage)!=null?t:null}catch(n){return null}}function nr(e){var t;if(e&&typeof e.search=="string")return e.search;try{return((t=globalThis.location)==null?void 0:t.search)||""}catch(n){return""}}function es(e){var t;return typeof(e==null?void 0:e.now)=="function"?e.now():typeof((t=globalThis.performance)==null?void 0:t.now)=="function"?globalThis.performance.now():Date.now()}function sr(e){return typeof(e==null?void 0:e.wallNow)=="function"?e.wallNow():Date.now()}function Uo(e,t=void 0){var o,a,r,i,u;const n=String((u=(i=t!=null?t:(a=(o=globalThis.navigator)==null?void 0:o.userAgentData)==null?void 0:a.platform)!=null?i:(r=globalThis.navigator)==null?void 0:r.platform)!=null?u:""),s=String(e||"");return/Linux/i.test(n)&&!/Android/i.test(n)&&/\bMesa\b/i.test(s)&&/\bIntel\b/i.test(s)&&/\b(?:WHL|KBL|CFL|SKL|CML)\b/i.test(s)}function Js(e){const t=String(e||"").trim().toLowerCase();return t==="single"||t==="pipelined"||t==="paced"||t==="calibrate"?t:t==="chunked"?"paced":""}function eo(e=void 0){var s;let t=e;if(t===void 0)try{t=((s=globalThis.location)==null?void 0:s.search)||""}catch(o){t=""}const n={mode:"",exec:"",disableSubgroups:!1};if(!t)return n;try{const o=new URLSearchParams(t),a=(o.get("webgpuMode")||"").trim().toLowerCase();a==="low-memory"||a==="lowmem"||a==="low_memory"||a==="128m"?n.mode="low-memory":a==="standard"||a==="std"?n.mode="standard":a==="recalibrate"||a==="reset"?n.mode="recalibrate":a==="probe"&&(n.mode="probe"),n.exec=Js(o.get("webgpuExec"));const r=(o.get("disableSubgroups")||"").trim().toLowerCase();n.disableSubgroups=r==="1"||r==="true"||r==="yes"}catch(o){}return n}function ci(e,t=void 0){if(!e||!e.quantize8Bit)return e;const n=eo(t);if(!n.mode&&!n.exec&&!n.disableSubgroups)return e;const s=ut({},e);return n.disableSubgroups&&(s.disableSubgroups=!0),n.mode==="low-memory"?(s.forceLowMem128=!0,s.webgpuExecMode=n.exec||"paced",s.__v4PlanReasonOverride="url-override"):n.mode==="standard"?(s.forceLowMem128=!1,n.exec&&(s.webgpuExecMode=n.exec),s.__v4PlanReasonOverride="url-override"):n.mode==="recalibrate"?(s.recalibrate=!0,n.exec&&(s.webgpuExecMode=n.exec)):n.mode==="probe"?(s.recalibrate=!0,s.forceProbe=!0,n.exec&&(s.webgpuExecMode=n.exec)):n.exec&&(s.webgpuExecMode=n.exec,s.__v4PlanReasonOverride="url-override"),s}function fi(e,t=null){var s,o;if(!e)return"";if(typeof e.__glRenderer=="string")return e.__glRenderer;let n="";try{const a=tr(t),r=!!(a&&/Firefox/i.test(a.userAgent||"")),i=typeof globalThis.OffscreenCanvas!="undefined"?new globalThis.OffscreenCanvas(1,1):typeof globalThis.document!="undefined"?globalThis.document.createElement("canvas"):null,u=(s=i==null?void 0:i.getContext)==null?void 0:s.call(i,"webgl2",{powerPreference:"high-performance"});if(u){if(r)n=String(u.getParameter(u.RENDERER)||"");else{const l=u.getExtension("WEBGL_debug_renderer_info");n=String((l?u.getParameter(l.UNMASKED_RENDERER_WEBGL):u.getParameter(u.RENDERER))||"")}(o=u.getExtension("WEBGL_lose_context"))==null||o.loseContext()}}catch(a){}return e.__glRenderer=n,n}function Qn(e,t=null){var S,M,h,x,P,$;const n=(e==null?void 0:e.__adapterInfo)||(e==null?void 0:e.adapterInfo)||{},s=String(n.vendor||"").trim().toLowerCase(),o=String(n.architecture||"").trim().toLowerCase(),a=tr(t),r=String((M=(S=t==null?void 0:t.userAgent)!=null?S:a==null?void 0:a.userAgent)!=null?M:""),i=String(($=(P=(x=t==null?void 0:t.platform)!=null?x:(h=a==null?void 0:a.userAgentData)==null?void 0:h.platform)!=null?P:a==null?void 0:a.platform)!=null?$:""),u=/Android/i.test(r)||/Android/i.test(i),l=!u&&(s==="apple"||/Mac|iPhone|iPad|iPod/i.test(`${i} ${r}`)&&!["intel","amd","nvidia","microsoft"].includes(s)),c=!l&&!u&&(/Win/i.test(i)||/Windows/i.test(r)),m=!l&&!c&&!u&&(/Linux/i.test(i)||/Linux/i.test(r)),d=typeof(e==null?void 0:e.__glRenderer)=="string"?e.__glRenderer:!l&&!s&&!(t!=null&&t.skipGlProbe)?fi(e,t):"",f=`${n.device||""} ${n.description||""} ${d}`.trim(),p=s||(/\bintel\b/i.test(d)?"intel":/\bmicrosoft\b|\bbasic render\b/i.test(d)?"microsoft":/\bnvidia\b/i.test(d)?"nvidia":/\bamd\b|\bradeon\b/i.test(d)?"amd":""),g=c&&(p==="microsoft"||p==="intel"&&!/\bArc\b/i.test(f)&&(/^gen-(9|11|12lp)/i.test(o)||/(?:UHD|HD)\s+Graphics|Iris(?:\(R\))?\s*(?:Plus|Xe)|Pentium|Celeron/i.test(f))),v=m&&(s==="intel"&&/^gen-9/i.test(o)||Uo(d,i||"Linux")||Uo(n.description||"",i||"Linux")||p==="intel"&&/\b(?:WHL|KBL|CFL|SKL|CML|UHD\s+Graphics\s+6[0-3]0|HD\s+Graphics\s+(?:5[0-3]0|6[0-3]0))\b/i.test(f)),k=`${s} ${o} ${n.device||""} ${n.description||""} ${d}`.trim(),_=!l&&(k===""||/^(?:brave|unknown|generic|webgl|webgpu|default|\s)+$/i.test(k)||!ui.test(k)&&!/^gen-\d/i.test(o));return{os:l?"apple":c?"windows":u?"android":m?"linux":"other",vendor:p,arch:o,desc:f,glRenderer:d,isApple:l,isWindows:c,isLinux:m,isAndroid:u,isWindowsSharedIgpu:g,isLinuxIntelGen9:v,isMaskedGpu:_}}function to(e,t=null,n=null){var f,p,g,v;const s=t||Qn(e,n),o=(e==null?void 0:e.limits)||{},a=(e==null?void 0:e.__adapterInfo)||(e==null?void 0:e.adapterInfo)||{},r=Number(o.maxStorageBufferBindingSize||0),i=Number(o.maxBufferSize||0),u=(p=(f=e==null?void 0:e.features)==null?void 0:f.has)!=null&&p.call(f,"shader-f16")?1:0,c=!!((v=(g=e==null?void 0:e.features)==null?void 0:g.has)!=null&&v.call(g,"subgroups"))?`${a.subgroupMinSize|0}-${a.subgroupMaxSize|0}`:"none",d=([a.vendor||"",a.architecture||"",a.device||"",a.description||"",s.glRenderer||""].map(k=>String(k).trim().toLowerCase().replace(/\s+/g," ")).filter(Boolean).join("/")||"masked").slice(0,96);return[Zs,s.os,`sb=${r}`,`mb=${i}`,`f16=${u}`,`sg=${c}`,d].join("|")}function no(e){return`${oi}${e}`}function or(e){return e?(e.__v4Calib instanceof Map||(e.__v4Calib=new Map),e.__v4Calib):null}function ws(e,t){return!e||typeof e!="object"||e.version!==Zs||typeof e.ts!="number"||!Number.isFinite(e.ts)?!1:t-e.ts<=ri}function rr(e,t,n=null){const s=sr(n),o=or(e),a=o==null?void 0:o.get(t);if(ws(a,s))return a;const r=Qs(n);let i=!1;if(r&&typeof r.getItem=="function")try{const u=r.getItem(t);if(i=!0,u){const l=JSON.parse(u);if(ws(l,s))return o==null||o.set(t,l),l}}catch(u){}if(!i){const u=us.get(t);if(ws(u,s))return o==null||o.set(t,u),u}return null}function ar(e,t,n,s=null){var i;const o=ut({version:Zs,ts:sr(s)},n);(i=or(e))==null||i.set(t,o);const a=Qs(s);let r=!1;if(a&&typeof a.setItem=="function")try{a.setItem(t,JSON.stringify(o)),r=!0}catch(u){}return r||us.set(t,o),o}function pi(e,t=null,n=null){const s=t||(e?no(to(e,null,n)):null);if(e&&(e.__v4Calib instanceof Map&&(s?e.__v4Calib.delete(s):e.__v4Calib.clear()),delete e.__v4WinCalibrated,delete e.__v4WinFast,delete e.__v4MsPerStrip,delete e.__v4Recalibrated,delete e.__v4ProbeDone),s){us.delete(s);const o=Qs(n);if(o&&typeof o.removeItem=="function")try{o.removeItem(s)}catch(a){}}else us.clear()}function mi(e,t="device-lost",n=null){if(!e)return null;const s=Qn(e,n),o=to(e,s,n),a=no(o),r=rr(e,a,n)||{};return ar(e,a,Bt(ut({},r),{safeMode:"low-memory-paced",safeModeReason:t}),n)}function Wo(e){return!Number.isFinite(e)||e>=Us?"very-slow":e>=Ls?"moderate":"fast"}function di(e){const t=Qt*is,n=Qt*In,s=(a,r)=>Array.from({length:a},(i,u)=>r(u)).join("");if(e){const a=()=>{let i="";for(let u=0;u<Rn;u+=2){const l=u*4,c=u/2;i+=`      {
        let wp0 = w_eff_u[wbu + ${c}u];
        let wp1 = w_eff_u[wbu + ${3+c}u];
        let wp2 = w_eff_u[wbu + ${6+c}u];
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
`}return i},r=(i,u)=>`    for (var ic : u32 = 0u; ic < ${Qt}u; ic = ic + 1u) {
      let base = row_off + ic * ${is}u;
      let uL = ${i}[base - 2u];
      let uN = ${i}[base - 1u];
      let uC = ${i}[base];
      let uP = ${i}[base + 1u];
      let uR = ${i}[base + 2u];
      let u_neg = (uL >> 24u) | (uN << 8u);
      let u_pos = (uP >> 8u) | (uR << 24u);
      let vn = vec4<f16>(vec2<f16>(unpack2x16float(((u_neg & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((u_neg >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let vc = vec4<f16>(vec2<f16>(unpack2x16float(((uC & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((uC >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let vp = vec4<f16>(vec2<f16>(unpack2x16float(((u_pos & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((u_pos >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(1.02734375h);
      let wbu = wbu_tap + (${u}u + ic) * 9u;
${a()}    }
`;return`enable f16;
@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(4) var<uniform> w_eff_u : array<vec4<u32>, ${Is}>;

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
  let x_pad = x4 + ${Ws}u;
  let y = (wid.y * 4u + lid.y) & 255u;
  let z = wid.z & ${cn-1}u;
${s(Rs,i=>`  var a_${i} = vec4<f16>(0.0h);
`)}
  for (var tap_yz : u32 = 0u; tap_yz < 9u; tap_yz = tap_yz + 1u) {
    let dz = tap_yz / 3u;
    let dy = tap_yz - dz * 3u;
    let z_src = (z + dz + ${cn-1}u) & ${cn-1}u;
    let y_src = (y + dy * 5u + 251u) & 255u;
    let row_off = (z_src * 256u + y_src) * ${t}u + x_pad;
    let wbu_tap = tap_yz * 216u;
${r("act8_0",0)}${r("act8_1",Qt)}  }

  let y_base = (z * 256u + y) * ${n}u + x4;
${s(Qt,i=>`  y8_0[y_base + ${i*In}u] = pack4x8unorm(vec4<f32>(a_${i}) * 0.5 + vec4<f32>(0.5));
`)}${s(Qt,i=>`  y8_1[y_base + ${i*In}u] = pack4x8unorm(vec4<f32>(a_${i+Qt}) * 0.5 + vec4<f32>(0.5));
`)}
}`}const o=(a,r,i)=>{const u=r*4,l=()=>s(3,m=>{const d=r+m,f=u+m*4;return`      {
        let w0 = w_eff[wb + ${d}u];
        let w1 = w_eff[wb + ${Rn+d}u];
        let w2 = w_eff[wb + ${2*Rn+d}u];
        a_${f}     = fma(vn, vec4<f32>(w0.x), fma(vc, vec4<f32>(w1.x), fma(vp, vec4<f32>(w2.x), a_${f})));
        a_${f+1} = fma(vn, vec4<f32>(w0.y), fma(vc, vec4<f32>(w1.y), fma(vp, vec4<f32>(w2.y), a_${f+1})));
        a_${f+2} = fma(vn, vec4<f32>(w0.z), fma(vc, vec4<f32>(w1.z), fma(vp, vec4<f32>(w2.z), a_${f+2})));
        a_${f+3} = fma(vn, vec4<f32>(w0.w), fma(vc, vec4<f32>(w1.w), fma(vp, vec4<f32>(w2.w), a_${f+3})));
      }
`}),c=(m,d)=>`    for (var ic : u32 = 0u; ic < ${Qt}u; ic = ic + 1u) {
      let base = row_off + ic * ${is}u;
      let uL = ${m}[base - 2u];
      let uN = ${m}[base - 1u];
      let uC = ${m}[base];
      let uP = ${m}[base + 1u];
      let uR = ${m}[base + 2u];
      let u_neg = (uL >> 24u) | (uN << 8u);
      let u_pos = (uP >> 8u) | (uR << 24u);
      let vn = unpack4x8unorm(u_neg) - vec4<f32>(0.02745098);
      let vc = unpack4x8unorm(uC) - vec4<f32>(0.02745098);
      let vp = unpack4x8unorm(u_pos) - vec4<f32>(0.02745098);
      let wb = wb_tap + (${d}u + ic) * ${3*Rn}u;
${l()}    }
`;return`@compute @workgroup_size(64, 4, 1)
fn ${a}(@builtin(local_invocation_id) lid : vec3<u32>,
                @builtin(workgroup_id) wid : vec3<u32>) {
  let x4 = lid.x;
  let x_pad = x4 + ${Ws}u;
  let y = (wid.y * 4u + lid.y) & 255u;
  let z = wid.z & ${cn-1}u;
${s(Qt,m=>`  var a_${u+m} = vec4<f32>(0.0);
`)}
  for (var tap_yz : u32 = 0u; tap_yz < 9u; tap_yz = tap_yz + 1u) {
    let dz = tap_yz / 3u;
    let dy = tap_yz - dz * 3u;
    let z_src = (z + dz + ${cn-1}u) & ${cn-1}u;
    let y_src = (y + dy * 5u + 251u) & 255u;
    let row_off = (z_src * 256u + y_src) * ${t}u + x_pad;
    let wb_tap = tap_yz * ${Rs*3*Rn}u;
${c("act8_0",0)}${c("act8_1",Qt)}  }

  let y_base = (z * 256u + y) * ${n}u + x4;
${s(Qt,m=>`  ${i}[y_base + ${m*In}u] = pack4x8unorm(a_${u+m} * 0.5 + vec4<f32>(0.5));
`)}
}`};return`@group(0) @binding(0) var<storage, read> act8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> act8_1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(3) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(4) var<storage, read> w_eff : array<vec4<f32>>;

${o("main_lo",0,"y8_0")}

${o("main_hi",3,"y8_1")}`}function gi(e,t){return Fe(this,null,function*(){let n=Lo.get(e);n||(n=new Map,Lo.set(e,n));const s=t?"f16":"f32";let o=n.get(s);return o||(o=Fe(null,null,function*(){const a=di(t),r=e.createShaderModule({code:a});if(t){const m=yield e.createComputePipelineAsync({layout:"auto",compute:{module:r,entryPoint:"main"}});return{main:m,bgl:m.getBindGroupLayout(0)}}const i=e.createBindGroupLayout({entries:[{binding:0,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:1,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}},{binding:2,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:3,visibility:GPUShaderStage.COMPUTE,buffer:{type:"storage"}},{binding:4,visibility:GPUShaderStage.COMPUTE,buffer:{type:"read-only-storage"}}]}),u=e.createPipelineLayout({bindGroupLayouts:[i]}),[l,c]=yield Promise.all([e.createComputePipelineAsync({layout:u,compute:{module:r,entryPoint:"main_lo"}}),e.createComputePipelineAsync({layout:u,compute:{module:r,entryPoint:"main_hi"}})]);return{lo:l,hi:c,bgl:i}}).catch(a=>{throw n.delete(s),a}),n.set(s,o)),o})}function _i(n){return Fe(this,arguments,function*(e,t={}){var r,i;const s=(t==null?void 0:t.env)||null;if(typeof(t==null?void 0:t.runProbe)=="function"){const u=yield t.runProbe(e),l=Math.max(.1,Number((r=u==null?void 0:u.probeMs)!=null?r:u)||.1),c=Number.isFinite(u==null?void 0:u.estFullLayerMs)?u.estFullLayerMs:l*(Cn/Bo),m=(u==null?void 0:u.tier)||Wo(c);return{probeMs:l,warmupMs:Number((i=u==null?void 0:u.warmupMs)!=null?i:0),estFullLayerMs:c,msPerStrip24:c/Cn,tier:m,abortedEarly:!!(u!=null&&u.abortedEarly)}}const o=hs.get(e);if(o)return o;const a=Fe(null,null,function*(){var _,b;const u=t.hasF16!==void 0?!!t.hasF16:!!((b=(_=e==null?void 0:e.features)==null?void 0:_.has)!=null&&b.call(_,"shader-f16")),l=GPUBufferUsage.STORAGE,c=GPUBufferUsage.COPY_DST,m=GPUBufferUsage.UNIFORM,d=cn*256*Qt*is*4,f=cn*256*Qt*In*4,p=u?Is*16:qs*16,g=[],v=typeof e.pushErrorScope=="function"&&typeof e.popErrorScope=="function";let k=!1;v&&(e.pushErrorScope("out-of-memory"),k=!0);try{const S=yield gi(e,u),M=(w,B)=>{const W=e.createBuffer({size:w,usage:B});return g.push(W),W},h=M(d,l),x=M(d,l),P=M(f,l),$=M(f,l),R=M(p,(u?m:l)|c);if(u){const w=new Uint32Array(Is*4);w.fill(2703171871),e.queue.writeBuffer(R,0,w)}else{const w=new Float32Array(qs*4);for(let B=0;B<w.length;B++)w[B]=B&1?-.01:.01;e.queue.writeBuffer(R,0,w)}const C=e.createBindGroup({layout:S.bgl,entries:[{binding:0,resource:{buffer:h}},{binding:1,resource:{buffer:x}},{binding:2,resource:{buffer:P}},{binding:3,resource:{buffer:$}},{binding:4,resource:{buffer:R}}]}),z=(w,B,W,O)=>{for(let T=0;T<O;T++)if(u){const F=w.beginComputePass();F.setPipeline(S.main),F.setBindGroup(0,C),F.dispatchWorkgroups(1,B,W),F.end()}else{const F=w.beginComputePass();F.setPipeline(S.lo),F.setBindGroup(0,C),F.dispatchWorkgroups(1,B,W),F.end();const D=w.beginComputePass();D.setPipeline(S.hi),D.setBindGroup(0,C),D.dispatchWorkgroups(1,B,W),D.end()}},L=e.createCommandEncoder();z(L,Fo,1,1);const j=es(s);e.queue.submit([L.finish()]),yield e.queue.onSubmittedWorkDone();const Q=Math.max(.1,es(s)-j);let oe;if(Q>=ai){const w=Q*(Cn/Fo);oe={probeMs:Q,warmupMs:Q,estFullLayerMs:w,msPerStrip24:w/Cn,tier:"very-slow",abortedEarly:!0}}else{const w=()=>Fe(null,null,function*(){const D=e.createCommandEncoder();z(D,64,cn,er);const J=es(s);return e.queue.submit([D.finish()]),yield e.queue.onSubmittedWorkDone(),Math.max(.1,es(s)-J)}),B=yield w(),W=B>=ii?B:yield w(),O=Math.min(B,W),T=O*(Cn/Bo),F=Wo(T);oe={probeMs:O,warmupMs:Q,estFullLayerMs:T,msPerStrip24:T/Cn,tier:F,abortedEarly:!1}}if(k){k=!1;const w=yield e.popErrorScope();if(w){const B=new Error(`WebGPU micro-probe out of memory: ${w.message||"allocation failed"}`);throw B.oomError=w,B}}return oe}finally{for(const S of g)try{S.destroy()}catch(M){}if(k){k=!1;try{yield e.popErrorScope()}catch(S){}}}}).finally(()=>{hs.delete(e)});return hs.set(e,a),a})}function Un(e){const t=Math.floor(e/1048576);return t<=128?"limit<=128M":`limit<=${t}M`}function vs(e,t){const n=Math.max(8,Number(t)||24)/24,s=Math.max(.35,Math.min(1,n*n));return Math.max(.005,Math.min(2,e*s))}function xs(e){return e.chan===15||Array.isArray(e.dilations)&&e.dilations.length>=25}function ir(o,a){return Fe(this,arguments,function*(e,t,n=null,s={}){var Q,oe,w,B,W,O,T,F,D,J,te;const r=(s==null?void 0:s.env)||null,i=Qn(e,r),u=to(e,i,r),l=no(u),c=(e==null?void 0:e.limits)||{},m=Math.min((Q=c.maxStorageBufferBindingSize)!=null?Q:1/0,(oe=c.maxBufferSize)!=null?oe:1/0),d=t.cs>=8&&t.cs%4===0,f=Number((w=s.actBytes)!=null?w:0),p=Number((B=s.outBufBytes)!=null?B:0),g=(f>m||p>m)&&d,v=eo(nr(r)),k=Js(n==null?void 0:n.webgpuExecMode)||v.exec,_=(n==null?void 0:n.forceLowMem128)===!0?!0:(n==null?void 0:n.forceLowMem128)===!1?!1:v.mode==="low-memory"?!0:v.mode==="standard"?!1:null,b=!!(v.mode==="low-memory"||v.mode==="standard"||v.exec||(n==null?void 0:n.__v4PlanReasonOverride)==="url-override"),S=(n==null?void 0:n.forceProbe)===!0||v.mode==="probe"&&!(e!=null&&e.__v4ProbeDone);(v.mode==="recalibrate"||v.mode==="probe"||(n==null?void 0:n.recalibrate)===!0)&&!(e!=null&&e.__v4Recalibrated)&&(pi(e,l,r),e&&(e.__v4Recalibrated=!0));const h=({layout:H,execMode:ue,reason:_e,tier:de=null,probeMs:ce=null,estFullLayerMs:Y=null,msPerStrip:ne=null,fromCache:A=!1,safeMode:K=!1})=>{const G=g||H==="LowMem128"&&d?"LowMem128":"std",re=G==="std"&&(ue==="paced"||ue==="calibrate");return e&&Number.isFinite(ne)&&(e.__v4MsPerStrip=ne),{layout:G,execMode:ue,chunkableStd:re,reason:_e,tier:de,probeMs:ce,estFullLayerMs:Y,msPerStrip:ne,fromCache:A,safeMode:K,fingerprint:u,storageKey:l,platform:i}};if((n==null?void 0:n.__v4PlanReasonOverride)==="safe-mode-retry")return h({layout:d?"LowMem128":"std",execMode:"paced",reason:"safe-mode-retry",safeMode:!0});const x=S?null:rr(e,l,r);if(!S&&(_!==null||k!=="")){let H="std",ue="";g?(H="LowMem128",ue=Un(m)):_===!0?H=d?"LowMem128":"std":_===!1?H="std":i.isWindowsSharedIgpu&&t.cs>=24&&d?(H="LowMem128",ue="hint:win-igpu"):i.isLinuxIntelGen9&&xs(t)&&d?(H="LowMem128",ue="hint:intel-gen9"):(x==null?void 0:x.safeMode)==="low-memory-paced"&&d?(H="LowMem128",ue="cached-safe-mode"):(x==null?void 0:x.tier)==="very-slow"&&d&&(H="LowMem128",ue="cached-probe");let _e=k;_e||(_===!0?_e="paced":i.isApple?_e="single":i.isWindowsSharedIgpu||i.isLinuxIntelGen9?_e="paced":_e="pipelined");const de=g&&_===!1?Un(m):b?"url-override":ue||"override";return h({layout:H,execMode:_e,reason:de,tier:(W=x==null?void 0:x.tier)!=null?W:null,probeMs:(O=x==null?void 0:x.probeMs)!=null?O:null,estFullLayerMs:(T=x==null?void 0:x.estFullLayerMs)!=null?T:null,msPerStrip:x!=null&&x.msPerStrip24?vs(x.msPerStrip24,t.cs):null,fromCache:!!x,safeMode:(x==null?void 0:x.safeMode)==="low-memory-paced"})}if(i.isApple&&!S)return(x==null?void 0:x.safeMode)==="low-memory-paced"?h({layout:d?"LowMem128":"std",execMode:"paced",reason:"cached-safe-mode",fromCache:!0,safeMode:!0}):h({layout:g?"LowMem128":"std",execMode:"single",reason:g?Un(m):"apple"});if(!S&&(x==null?void 0:x.safeMode)==="low-memory-paced")return i.isWindows&&e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!1),h({layout:d?"LowMem128":"std",execMode:"paced",reason:"cached-safe-mode",tier:(F=x.tier)!=null?F:"very-slow",probeMs:(D=x.probeMs)!=null?D:null,estFullLayerMs:(J=x.estFullLayerMs)!=null?J:null,msPerStrip:x.msPerStrip24?vs(x.msPerStrip24,t.cs):null,fromCache:!0,safeMode:!0});if(!S&&i.isLinuxIntelGen9){const H=g||xs(t)&&d;return h({layout:H?"LowMem128":"std",execMode:"paced",reason:g?Un(m):"hint:intel-gen9"})}if(!S&&i.isWindowsSharedIgpu){e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!1);const H=g||t.cs>=24&&d;return h({layout:H?"LowMem128":"std",execMode:"paced",reason:g?Un(m):"hint:win-igpu"})}let P=!S&&x&&x.tier&&Number.isFinite(x.estFullLayerMs)?x:null,$=!!P;if(!P)try{const H=yield _i(e,{hasF16:s.hasF16,runProbe:s.runProbe,env:r});P=ar(e,l,{tier:H.tier,probeMs:Number(H.probeMs.toFixed(2)),estFullLayerMs:Number(H.estFullLayerMs.toFixed(1)),msPerStrip24:H.msPerStrip24,safeMode:null,safeModeReason:null},r),e&&(e.__v4ProbeDone=!0),$=!1}catch(H){const ue=lr(H,e,!!(e!=null&&e.__isLost));if(ue==="device-lost")throw H;const _e=ue==="oom"?"very-slow":"moderate";P={tier:_e,probeMs:null,estFullLayerMs:_e==="very-slow"?Us:Ls,msPerStrip24:(_e==="very-slow"?Us:Ls)/Cn},$=!1}i.isWindows&&e&&(e.__v4WinCalibrated=!0,e.__v4WinFast=P.tier==="fast");const R=Number(P.estFullLayerMs),C=!!(i.isMaskedGpu&&P.tier==="moderate"&&R>=li&&(t.cs>=24||xs(t))),z=g||d&&(P.tier==="very-slow"||C),L=k||(P.tier==="fast"?"pipelined":"paced");let j;return g?j=Un(m):$?j="cached-probe":Number.isFinite(P.probeMs)?j=`probe:${Number(P.probeMs).toFixed(1)}ms`:j="probe:fallback",h({layout:z?"LowMem128":"std",execMode:L,reason:j,tier:P.tier,probeMs:(te=P.probeMs)!=null?te:null,estFullLayerMs:Number.isFinite(R)?R:null,msPerStrip:Number.isFinite(P.msPerStrip24)?vs(P.msPerStrip24,t.cs):null,fromCache:$,safeMode:!1})})}function bi(e,t=null){var a,r;const n=t?` | ${t.chan}ch(cs=${t.cs})/${(r=(a=t.dilations)==null?void 0:a.length)!=null?r:"?"}L`:"",s=e!=null&&e.subgroupMode?` sg=${e.subgroupMode}${e.subgroupRange&&e.subgroupRange!=="none"?`(${e.subgroupRange})`:""}`:"",o=Number.isFinite(e==null?void 0:e.estFullLayerMs)?` | est24ch=${Math.round(e.estFullLayerMs)}ms(${e.tier})`:"";return`[WebGPU-V4] layout=${e.layout} exec=${e.execMode} reason=${e.reason}${s}${o}${n}`}function hi(e,t=10){return Fe(this,null,function*(){return e?e.__isLost?!0:!e.lost||typeof e.lost.then!="function"?!1:Promise.race([e.lost.then(n=>(e.__isLost=!0,(n==null?void 0:n.reason)!=="destroyed")),new Promise(n=>setTimeout(()=>n(!!e.__isLost),t))]):!1})}function lr(e,t=null,n=!1){if(n||t!=null&&t.__isLost)return"device-lost";if(e!=null&&e.oomError)return"oom";const s=String((e==null?void 0:e.message)||e||"");return/\bdevice(?:\s+was|\s+is)?\s+lost\b|gpu\s+reset|engine\s+reset|\btdr\b|instance\s+dropped|device\s+destroyed/i.test(s)?"device-lost":/out[- ]of[- ]memory|\boom\b|allocation\s+failed|failed\s+to\s+allocate|exceeds\s+device\s+limit|binding\s+size|maxbuffersize|maxstoragebufferbinding/i.test(s)?"oom":null}function wi(r){return Fe(this,arguments,function*({device:e,modelEntry:t,runAttempt:n,requestFreshDevice:s,onRetry:o=null,env:a=null}){var i;try{return yield n(e,t,{isRetry:!1})}catch(u){const l=!!(t!=null&&t.quantize8Bit),c=yield hi(e,(i=a==null?void 0:a.lostWaitMs)!=null?i:10),m=lr(u,e,c),d=(e==null?void 0:e.__v4LastPlan)||null,f=(d==null?void 0:d.layout)==="LowMem128"&&(d==null?void 0:d.execMode)==="paced"||(t==null?void 0:t.forceLowMem128)===!0&&Js(t==null?void 0:t.webgpuExecMode)==="paced",g=eo(nr(a)).mode==="standard"||(t==null?void 0:t.forceLowMem128)===!1;if(!l||!m||f||g||typeof s!="function")throw u;mi(e,m,a);const v=yield s({failedDevice:e,failureKind:m,error:u});if(!v||v.__isLost){const _=new Error(`WebGPU safe-mode retry aborted: could not acquire fresh GPUDevice after ${m} (${(u==null?void 0:u.message)||u})`);throw _.priorWebGpuError=u,_}const k=Bt(ut({},t),{forceLowMem128:!0,webgpuExecMode:"paced",__v4PlanReasonOverride:"safe-mode-retry"});o==null||o({failureKind:m,error:u,retryEntry:k,freshDevice:v});try{return yield n(v,k,{isRetry:!0})}catch(_){throw _&&typeof _=="object"&&(_.priorWebGpuError=u),_}}})}const vi={grayMatter:[2,6,7,8,9,10,14,15,16,17],whiteMatter:[1,5],csf:[3,4,11,12]};function Gn(e,t,n,s,o){var r;const a=Number((r=e[t])!=null?r:n);if(!Number.isFinite(a)||a<s||a>o)throw new Error(`${t} must be between ${s} and ${o}, got ${e[t]}`);return a}function ys(e,t,n){let s=0;for(const o of e||[]){if(!Number.isInteger(o)||o<0||o>=t||o>=32)throw new Error(`Invalid ${n} tissue label ${o} for ${t} classes`);s=(s|1<<o)>>>0}return s}function xi(e,t){if(!Number.isInteger(t)||t<2||t>32)throw new Error(`Native WebGL2 grouped probabilities require 2..32 classes, got ${t}`);const n=ut(ut({},vi),e.probabilityGroups||{});return{temperature:Gn(e,"softmaxTemperature",1,1e-6,1e6),supportTemperature:Gn(e,"brainSupportTemperature",1,1e-6,1e6),supportPower:Gn(e,"brainSupportPower",1,1e-6,1e6),sigma:Gn(e,"partialVolumeSigma",0,0,2),grayMask:ys(n.grayMatter,t,"gray-matter"),whiteMask:ys(n.whiteMatter,t,"white-matter"),csfMask:ys(n.csf,t,"CSF")}}function $s(e,t,n,s,o,a){const[r,i,u]=n,l=r*i,c=o.length-1>>1;for(let m=0;m<u;m++)for(let d=0;d<i;d++)for(let f=0;f<r;f++){const p=m*l+d*r+f,g=s===1?f:s===r?d:m,v=s===1?r:s===r?i:u;let k=0;for(let _=-c;_<=c;_++){const b=g+_;b<0||b>=v||(k+=o[_+c]*e[p+_*s])}t[p]=k/a}}function yi(e,t,n,s){const[o,a,r]=n,i=o*a*r;if(!Array.isArray(e)||e.length!==3||e.some(f=>f.length!==i)||t.length!==i)throw new Error("Native WebGL2 tissue-prior dimensions do not match");const u=Gn(s,"partialVolumeSigma",0,0,2),l=Gn(s,"brainSupportPower",1,1e-6,1e6);let c=null,m=null,d=1;if(u>0){const f=Math.max(1,Math.round(3*u));m=new Float32Array(f*2+1),d=0;for(let p=-f;p<=f;p++){const g=Math.exp(-.5*p*p/(u*u));m[p+f]=g,d+=g}c=new Float32Array(i)}for(const f of e){let p=f;m&&($s(f,c,n,1,m,d),$s(c,f,n,o,m,d),$s(f,c,n,o*a,m,d),p=c);for(let g=0;g<i;g++){const v=Math.pow(Math.max(0,Math.min(1,t[g])),l);f[g]=Math.max(0,Math.min(1,p[g]*v))}}return e}const E=256,St=64,en=8,_t=St+2*en,xn=_t*4,Ze=E*64,Zn=E*E*2,ls=9216,ur=ls*8,Gs=[1,3,5,7,13,19,31,19,13,7,5,3,1],ft=(e,t)=>Array.from({length:e},(n,s)=>t(s)).join(""),cr=280,fr=150,$i=55,Ss=112;let Os=0;function Ns(e,t){const n=Math.floor(e/4),s=e%4,o=s===0?n:n+1,a=n,r=s*8,i=s===0?0:32-r;return(e&63|(o&15)<<6|(a&15)<<10|(r&31)<<14|(i&31)<<19|(t?1:0)<<24)>>>0}function pr(e,t){var a,r;if(!((r=(a=e==null?void 0:e.features)==null?void 0:a.has)!=null&&r.call(a,"subgroups"))||t!=null&&t.disableSubgroups)return"none";if(t!=null&&t.forceSubgroupMode)return t.forceSubgroupMode;const n=e.__adapterInfo||e.adapterInfo||{},s=n.subgroupMinSize|0,o=n.subgroupMaxSize|0;return s===32&&o===32?"sg32":s===64&&o===64?"sg64":s>=32&&o<=64?"sg32_64":s>=8&&o<=32?"sg_small":"none"}function Ts(e){switch(e){case"sg32":return"subgroups32";case"sg64":return"subgroups64-bf";case"sg32_64":return"subgroups32-64";case"sg_small":return"subgroups8-32";default:return"shared-8KiB"}}function mr(){return typeof requestAnimationFrame!="function"?new Promise(e=>setTimeout(e,0)):new Promise(e=>{let t=!1;const n=()=>{t||(t=!0,e())},s=setTimeout(n,16);requestAnimationFrame(()=>{clearTimeout(s),setTimeout(n,0)})})}function dr(e,t,n){let s=t,o=null,a=null,r=performance.now(),i=performance.now();function u(g,v,k){return Fe(this,arguments,function*(c,m,d,{forceUiYield:f=!1,emitTick:p=!0}={}){o&&(yield o,o=null);const _=performance.now();e.queue.submit([c.finish()]);const b=e.createCommandEncoder(),S=e.queue.onSubmittedWorkDone().then(()=>{const h=performance.now(),x=Math.max(_,r),P=Math.max(0,h-x);h>r&&(r=h),m>=256&&P>.2&&(s=Math.max(.005,Math.min(2,.7*s+.3*(P/m))),e.__v4MsPerStrip=s)});o=a,a=S,p&&n&&n(d);const M=performance.now();return(f||M-i>=$i)&&(yield mr(),i=performance.now()),b})}function l(){return Fe(this,null,function*(){o&&(yield o,o=null)})}return{submitChunk:u,waitBeforeFinalSubmit:l,getMsPerStrip:()=>s,setMsPerStrip:c=>{s=Math.max(.005,Math.min(2,c)),e.__v4MsPerStrip=s,r=performance.now()}}}function so(e,t,n){const s=e.isFull?Ze:e.mainStrips.length,o=e.isFull||!e.extStrips?0:e.extStrips.length,a=t+1<n?e.isFull?Ze:e.normStrips?e.normStrips.length:0:0,r=Math.max(16,Math.round(a*.12));return t===0?{convWork:Math.max(64,Math.round(s*.12)),normWork:r}:{convWork:s+o,normWork:r}}function gr(e,t){let n=0;for(let o=0;o<t;o++){const a=so(e.layers[o],o,t);n+=a.convWork+a.normWork}const s=e.clsSkipped?e.clsStrips.length:Ze;return n+=Math.max(64,Math.round(s*.2)),Math.max(1,n)}const _r=new Float32Array(1),Si=new Uint32Array(_r.buffer);function Es(e){_r[0]=e;const t=Si[0],n=t>>>16&32768,s=t>>>23&255;let o=t&8388607;if(s===255)return n|31744|(o?512:0);let a=s-127+15;return a<=0?a<-10?n:(o=(o|8388608)>>>1-a,n|o+4096>>>13):a>=31?n|31744:n|Math.min(31744,(a<<10)+(o+4096>>>13))}function Mi(e){const t=new Uint16Array(e.length);for(let n=0;n<e.length;n++)t[n]=Es(e[n]);return t}const hn=new Map,ki=12,br=new WeakMap,Pi=new WeakMap;function Ai(e){let t=2166136261,n=2654435769;const s=e.byteLength>>>2;if((e.byteOffset&3)===0){const o=new Uint32Array(e.buffer,e.byteOffset,s);for(let a=0;a<o.length;a++){const r=o[a];t=Math.imul(t^r,16777619)>>>0,n=Math.imul(n^(r<<13|r>>>19),2246822507)>>>0}}else for(let o=0;o<s*4;o+=4){const a=e[o]|e[o+1]<<8|e[o+2]<<16|e[o+3]<<24;t=Math.imul(t^a,16777619)>>>0,n=Math.imul(n^(a<<13|a>>>19),2246822507)>>>0}for(let o=s*4;o<e.byteLength;o++)t=Math.imul(t^e[o],16777619)>>>0;return`${e.byteLength}_${t.toString(16)}_${n.toString(16)}`}function zi(e,t,n,s){const o=s!=null&&s.classifierBias?JSON.stringify(s.classifierBias):"",a=`${Ai(e)}|${n.chan}|${n.cs}|${n.nclass}|${n.norm}|${n.eps}|${o}`;if(hn.has(a)){const i=hn.get(a);return hn.delete(a),hn.set(a,i),i}const r=Li(t,n);if(hn.size>=ki){const i=hn.keys().next().value;hn.delete(i)}return hn.set(a,r),r}function oo(e,t){let n=e.get(t);return n||(n=new Map,e.set(t,n)),n}function Jt(e,t,n){let s=e.get(t);return s||(s=n().catch(o=>{throw e.delete(t),o}),e.set(t,s)),s}function cs(e,t){let n=0;return{alloc:(o,a)=>{const r=Math.max(16,Math.ceil(o/16)*16),i=e.createBuffer({size:r,usage:a});return t.push(i),n+=r,i},getBytes:()=>n,resetBytes:()=>{n=0}}}const _n=new WeakMap;function $n(e){const t=e?_n.get(e):null;if(t){_n.delete(e),t.inUse=!1;for(const n of t.buffers)n.destroy();t.buffers.length=0}}function hr(e,t,n){const s=_n.get(e);if(s){if(s.key===t&&!s.inUse)return s.inUse=!0,s;if(s.inUse){const r=n();return Bt(ut({key:t},r),{inUse:!0,pooled:!1})}_n.delete(e);for(const r of s.buffers)r.destroy();s.buffers.length=0}const o=n(),a=Bt(ut({key:t},o),{inUse:!0,pooled:!0});return _n.set(e,a),a}function jt(e,t,n){return e.createShaderModule({label:t,code:n})}function ro(e,t,n,s,o){return Fe(this,null,function*(){const a=e.createBindGroupLayout({entries:o.map((r,i)=>typeof r=="string"?{binding:i,visibility:GPUShaderStage.COMPUTE,buffer:{type:r}}:{binding:i,visibility:GPUShaderStage.COMPUTE,buffer:r})});try{const r=yield e.createComputePipelineAsync({label:t,layout:e.createPipelineLayout({bindGroupLayouts:[a]}),compute:{module:n,entryPoint:s}});return{bgl:a,pipe:r}}catch(r){if(n!=null&&n.getCompilationInfo){const i=yield n.getCompilationInfo().catch(()=>null),u=i?i.messages.filter(l=>l.type==="error"):[];if(u.length)throw new Error(`meshnet_fast_v4 [${t}] WGSL error: `+u.map(l=>`L${l.lineNum}:${l.linePos} ${l.message}`).join(" | "))}throw r}})}function Ds(e,t){const n=t?`enable f16;
`:"",s=t?"f16":"f32",o=`vec4<${s}>`;return e?`${n}
@group(0) @binding(0) var<storage, read> raw_u32 : array<u32>;
@group(0) @binding(1) var<storage, read_write> inp_4 : array<${o}>;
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
  let dstX4 = ${en}u + wid.x * 8u + x4Loc;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zLoc = s * 8u + zOff;
    let r = zLoc * 33u + xBase;
    inp_4[((Z0 + zLoc) * 256u + Y) * ${_t}u + dstX4] =
      ${o}(${s}(sh[r]), ${s}(sh[r + 1u]), ${s}(sh[r + 2u]), ${s}(sh[r + 3u]));
  }
}`:`${n}
@group(0) @binding(0) var<storage, read> raw_f32 : array<f32>;
@group(0) @binding(1) var<storage, read_write> inp_4 : array<${o}>;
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
  let dstX4 = ${en}u + wid.x * 8u + x4Loc;
  for (var s : u32 = 0u; s < 4u; s = s + 1u) {
    let zl = s * 8u + zOff;
    let r = zl * 33u + xBase;
    inp_4[((Z0 + zl) * 256u + Y) * ${_t}u + dstX4] =
      ${o}(${s}(sh[r]), ${s}(sh[r + 1u]), ${s}(sh[r + 2u]), ${s}(sh[r + 3u]));
  }
}`}function wr(){return`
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
}`}function Ci(){return`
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
}`}function Bi(){return`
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
}`}function Ro(){return`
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
}`}function mn(e,t,n,s,o){return Fe(this,null,function*(){const a=oo(Pi,e);let r=a.get(t);return r||(r=Fe(null,null,function*(){const i=jt(e,t,n());return ro(e,t,i,s,o)}).catch(i=>{throw a.delete(t),i}),a.set(t,r)),r})}function qo(e,t,n,s,o){t.fill(0);const a=E*E*E;if(!(o&&e[0]===s&&e[a-1]===s))return{hasBgSkip:!1};if(n.fill(0),(e instanceof Uint8Array||e instanceof Uint8ClampedArray)&&(e.byteOffset&3)===0&&Number.isInteger(s)&&s>=0&&s<=255){const u=new Uint32Array(e.buffer,e.byteOffset,a>>>2),l=new Uint32Array(n.buffer,n.byteOffset,E*E>>>2),c=(s&255)*16843009>>>0;let m=0;for(let d=0;d<E;d++)for(let f=0;f<16384;f++)l[f]|=u[m++]^c}else{let u=0;const l=E*E;for(let c=0;c<E;c++)for(let m=0;m<l;m++,u++)e[u]!==s&&(n[m]=1)}let i=0;for(let u=0;u<E;u++){const l=u*E;for(let c=0;c<E;c++)n[l+c]!==0&&(t[c*E+u]=1,i++)}return i===0||i>=6e4?{hasBgSkip:!1}:{hasBgSkip:!0}}function vr(e){return e?`${e.grayMask}_${e.whiteMask}_${e.csfMask}_${e.temperature}_${e.supportTemperature}`:"seg"}function xr(c,m,d,f,p,g,v){return Fe(this,arguments,function*(e,t,n,s,o,a,r,{includeCls:i=!0,sequential:u=!1,shouldAbort:l=null}={}){var K;const k=oo(br,e),_=s?1:0,b=o||"none",S=r.useUniformWeff?1:0,M=(G,re,ie,ae)=>ro(e,G,re,ie,ae),h=["storage","storage","storage","storage"],x=["read-only-storage","storage","storage","storage","storage","storage","read-only-storage","storage","uniform","uniform","uniform"],P=["read-only-storage","read-only-storage","storage","storage","read-only-storage","uniform"],$=["storage","storage","storage","storage","read-only-storage","read-only-storage",{type:"uniform",hasDynamicOffset:!0,minBindingSize:32}],R=["storage","storage","storage","storage","read-only-storage","read-only-storage","read-only-storage","uniform"],C=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","storage",r.useUniformWeff?"uniform":"read-only-storage","read-only-storage",{type:"uniform",hasDynamicOffset:!0,minBindingSize:32}],z=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","uniform","uniform","uniform"],L=`128|init|${t.cs}|${t.activation}|${_}`,j=`128|conv0|${t.cs}|${t.dilations[0]}|${t.norm}|${_}|${b}`,Q=`128|prep|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${_}`,oe=`128|flush|${t.cs}|${_}`,w=`128|norm|${t.cs}|${t.activation}|${t.norm}|${_}`,B=`128|conv|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${S}|${_}|${b}`,W=`128|cls|${t.chan}|${t.cs}|${t.nclass}|${(K=n==null?void 0:n.clsK4)!=null?K:0}|${r.numConvs}|${t.activation}|${t.norm}|${_}|${vr(a)}`,O=()=>Jt(k,L,()=>{const G=jt(e,"init_act8_128",r.initActWgsl());return M("init_act8_128",G,"main",h)}),T=()=>Jt(k,j,()=>Fe(null,null,function*(){const G=jt(e,"conv0_128",r.conv0Wgsl()),re=yield Promise.all(r.halfPass0?[M("conv0_128_lo",G,"main_lo",x),M("conv0_128_hi",G,"main_hi",x),M("conv0_128_bg_lo",G,"main_bg_lo",x),M("conv0_128_bg_hi",G,"main_bg_hi",x)]:[M("conv0_128",G,"main",x),M("conv0_128_bg",G,"main_bg",x)]);return r.halfPass0?{lo:re[0],hi:re[1],bgLo:re[2],bgHi:re[3]}:{main:re[0],bg:re[1]}})),F=()=>Jt(k,Q,()=>Fe(null,null,function*(){const G=jt(e,"prep_128",r.prepWgsl()),[re,ie]=yield Promise.all([M("moments_finish_128",G,"moments_finish",P),M("prep_weff_128",G,"prep_weff",P)]);return{pMomFin:re,pPrepW:ie}})),D=()=>Jt(k,oe,()=>{const G=jt(e,"flush_128",r.flushWgsl());return M("flush_stage_128",G,"main",$)}),J=()=>Jt(k,w,()=>Fe(null,null,function*(){const G=jt(e,"norm_128",r.normWgsl()),[re,ie]=yield Promise.all([M("norm_quant8_128",G,"main",R),M("norm_halo_fill_128",G,"norm_halo_fill",R)]);return{pNorm:re,pNormHalo:ie}})),te=()=>i?Jt(k,W,()=>{const G=jt(e,"cls_128",r.clsWgsl());return M("classify_v4_128",G,"main",z)}):Promise.resolve(null),H=()=>Jt(k,B,()=>Fe(null,null,function*(){const G=jt(e,"conv_128",r.convWgsl());if(r.halfPassConv){const[q,ee,N,Ae,se,xe]=yield Promise.all([M("conv_128_lo",G,"main_lo",C),M("conv_128_hi",G,"main_hi",C),M("conv_128_ext_lo",G,"main_ext_lo",C),M("conv_128_ext_hi",G,"main_ext_hi",C),M("conv_128_bg_lo",G,"main_bg_lo",C),M("conv_128_bg_hi",G,"main_bg_hi",C)]);return{lo:q,hi:ee,extLo:N,extHi:Ae,bgLo:se,bgHi:xe}}const[re,ie,ae]=yield Promise.all([M("conv_128",G,"main",C),M("conv_128_ext",G,"main_ext",C),M("conv_128_bg",G,"main_bg",C)]);return{main:re,ext:ie,bg:ae}}));if(u){for(const G of[O,F,D,J,T,H,te]){if(l!=null&&l())return null;yield G()}return null}const[ue,_e,de,ce,Y,ne,A]=yield Promise.all([O(),T(),F(),D(),J(),te(),H()]);return{pInit:ue,pMomFin:de.pMomFin,pPrepW:de.pPrepW,pFlush:ce,pNorm:Y.pNorm,pNormHalo:Y.pNormHalo,pCls:ne,pConv0:_e,pConv:A}})}function yr(m,d,f,p,g,v,k,_){return Fe(this,arguments,function*(e,t,n,s,o,a,r,i,{includeCls:u=!0,sequential:l=!1,shouldAbort:c=null}={}){var K;const b=oo(br,e),S=s?1:0,M=o||"none",h=a?1:0,x=i.useUniformWeff?1:0,P=i.chunkableStd?1:0,$=(G,re,ie,ae)=>ro(e,G,re,ie,ae),R=["storage","storage"],C=["read-only-storage","storage","storage","read-only-storage","read-only-storage","storage","storage","read-only-storage","uniform"],z=["read-only-storage","read-only-storage","storage","storage","storage","storage","read-only-storage","uniform"],L=["storage","storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","uniform"],j=["read-only-storage","read-only-storage","storage","storage","storage","storage",i.useUniformWeff?"uniform":"read-only-storage","read-only-storage",i.chunkableStd?{type:"uniform",hasDynamicOffset:!0,minBindingSize:32}:"uniform"],Q=["read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","read-only-storage","storage","read-only-storage","uniform"],oe=`std|init|${t.cs}|${t.activation}|${S}|${h}`,w=`std|conv0|${t.cs}|${t.dilations[0]}|${t.norm}|${S}|${M}|${h}`,B=`std|prep|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${S}|${h}`,W=`std|norm|${t.cs}|${t.activation}|${t.norm}|${S}|${h}`,O=`std|conv|${t.chan}|${t.cs}|${t.activation}|${t.norm}|${x}|${S}|${M}|${h}${P?"|chk1":""}`,T=`std|cls|${t.chan}|${t.cs}|${t.nclass}|${(K=n==null?void 0:n.clsK4)!=null?K:0}|${t.activation}|${t.norm}|${S}|${h}|${vr(r)}`,F=()=>Jt(b,oe,()=>{const G=jt(e,"init_act8",i.initActWgsl());return $("init_act8",G,"main",R)}),D=()=>Jt(b,w,()=>Fe(null,null,function*(){const G=jt(e,"conv0",i.conv0Wgsl()),re=yield Promise.all(i.halfPass0?[$("conv0_lo",G,"main_lo",C),$("conv0_hi",G,"main_hi",C),$("conv0_bg_lo",G,"main_bg_lo",C),$("conv0_bg_hi",G,"main_bg_hi",C)]:[$("conv0",G,"main",C),$("conv0_bg",G,"main_bg",C)]);return i.halfPass0?{lo:re[0],hi:re[1],bgLo:re[2],bgHi:re[3]}:{main:re[0],bg:re[1]}})),J=()=>Jt(b,B,()=>Fe(null,null,function*(){const G=jt(e,"prep",i.prepWgsl()),[re,ie]=yield Promise.all([$("moments_finish",G,"moments_finish",z),$("prep_weff",G,"prep_weff",z)]);return{pMomFin:re,pPrepW:ie}})),te=()=>Jt(b,W,()=>Fe(null,null,function*(){const G=jt(e,"norm",i.normWgsl()),[re,ie]=yield Promise.all([$("norm_quant8",G,"main",L),$("norm_halo_fill",G,"norm_halo_fill",L)]);return{pNorm:re,pNormHalo:ie}})),H=()=>u?Jt(b,T,()=>{const G=jt(e,"cls",i.clsWgsl());return $("classify_v4",G,"main",Q)}):Promise.resolve(null),ue=()=>Jt(b,O,()=>Fe(null,null,function*(){const G=jt(e,"conv",i.convWgsl());if(i.halfPassConv){const[ae,q,ee,N]=yield Promise.all([$("conv_lo",G,"main_lo",j),$("conv_hi",G,"main_hi",j),$("conv_ext_lo",G,"main_ext_lo",j),$("conv_ext_hi",G,"main_ext_hi",j)]);return{lo:ae,hi:q,extLo:ee,extHi:N}}const[re,ie]=yield Promise.all([$("conv",G,"main",j),$("conv_ext",G,"main_ext",j)]);return{main:re,ext:ie}}));if(l){for(const G of[F,J,te,D,ue,H]){if(c!=null&&c())return null;yield G()}return null}const[_e,de,ce,Y,ne,A]=yield Promise.all([F(),D(),J(),te(),H(),ue()]);return{pInit:_e,pMomFin:ce.pMomFin,pPrepW:ce.pPrepW,pNorm:Y.pNorm,pNormHalo:Y.pNormHalo,pCls:ne,pConv0:de,pConv:A}})}function Io(e,t,n,s,o){n.fill(0);const a=o&&e[0]===0&&e[e.length-1]===0;let r=0,i=0;if(!a){if(s)for(let u=0;u<E;u++){const l=u*E*xn;for(let c=0;c<E;c++){let m=l+c*xn+32;for(let d=0;d<E;d++,i++,m++){const f=e[i];t[m]=f===0?0:Es(f)}}}else for(let u=0;u<E;u++){const l=u*E*xn;for(let c=0;c<E;c++){const m=u*E*E+c*E;t.set(e.subarray(m,m+E),l+c*xn+32)}}return{hasBgSkip:!1}}for(let u=0;u<E;u++){const l=u*E*xn;for(let c=0;c<E;c++){let m=!1,d=l+c*xn+32;for(let f=0;f<E;f++,i++,d++){const p=e[i];p!==0?(t[d]=s?Es(p):p,m=!0):t[d]=0}m&&(n[u*E+c]=1,r++)}}return r===0||r>=6e4?{hasBgSkip:!1}:{hasBgSkip:!0}}function Yn(e,t){const n=new Uint8Array(E*E);for(let s=0;s<E;s++){const o=s*E,a=s-t,r=s+t;for(let i=0;i<E;i++){if(!e[o+i])continue;const u=i-t,l=i+t;if(a>=0){const c=a*E;u>=0&&(n[c+u]=1),n[c+i]=1,l<E&&(n[c+l]=1)}if(u>=0&&(n[o+u]=1),n[o+i]=1,l<E&&(n[o+l]=1),r>=0&&r<E){const c=r*E;u>=0&&(n[c+u]=1),n[c+i]=1,l<E&&(n[c+l]=1)}}}return n}function Fi(e,t){const n=new Uint8Array(E*E),s=new Uint8Array(E*E),o=new Int32Array(E+1);for(let a=0;a<E;a++){const r=a*E;for(let i=0;i<E;i++)o[i+1]=o[i]+e[r+i];for(let i=0;i<E;i++)o[Math.min(E-1,i+t)+1]-o[Math.max(0,i-t)]>0&&(n[r+i]=1)}for(let a=0;a<E;a++){for(let r=0;r<E;r++)o[r+1]=o[r]+n[r*E+a];for(let r=0;r<E;r++)o[Math.min(E-1,r+t)+1]-o[Math.max(0,r-t)]>0&&(s[r*E+a]=1)}return s}function Ms(e){const t=new Uint8Array(Ze);for(let n=0;n<E;n++){const s=n*E,o=n*64;for(let a=0;a<64;a++){const r=s+(a<<2);e[r]|e[r+1]|e[r+2]|e[r+3]&&(t[o+a]=1)}}return t}function ts(e){const t=new Uint8Array(E*E);for(let n=0;n<E;n++){const s=n*E,o=n*64;for(let a=0;a<64;a++)if(e[o+a]){const r=s+(a<<2);t[r]=1,t[r+1]=1,t[r+2]=1,t[r+3]=1}}return t}function ns(e){let t=0;for(let o=0;o<Ze;o++)t+=e[o];const n=new Uint32Array(t);let s=0;for(let o=0;o<E;o++){const a=o*64;for(let r=0;r<64;r++)e[a+r]&&(n[s++]=o<<8|r)}return n}function wn(e){let t=0;for(let n=0;n<e.length;n++)t+=e[n];return t}function Go(e){const t=new Uint8Array(Ze);if(e===1024)for(let n=0;n<32;n++)for(let s=0;s<32;s++){const o=n*8+(n*3+s*5&7),a=s*2+(n+s&1);t[o*64+a]=1}else if(e===512)for(let n=0;n<32;n++)for(let s=0;s<16;s++){const o=n*8+(n*3+s*5&7),a=s*4+(n+s*3&3);t[o*64+a]=1}else for(let n=0;n<16;n++)for(let s=0;s<16;s++){const o=n*16+(n*7+s*3&15),a=s*4+(n+s*3&3);t[o*64+a]=1}return t}function $r(e,t,n,s){const o=n.length,a=()=>({isFull:!0,mode:"full",writtenMask:null,computedMask:null,mainStrips:null,extStrips:null,nMomExt:0,normStrips:null,haloRows:null,bgStrip:null,extWeight:0});if(!s||!t.hasBgSkip)return{clsSkipped:!1,clsStrips:null,layers:Array.from({length:o},a)};const r=Ms(Fi(e,3)),i=wn(r)<15800,u=i?ns(r):null,l=new Array(o);let c=null;for(let _=0;_<o;_++){const b=n[_],S=Yn(_===0?e:c,b);if(_>0)for(let h=0;h<E;h++){const x=h<b||h>=E-b,P=h*E;for(let $=0;$<E;$++)(x||$<b||$>=E-b)&&(S[P+$]=1)}c=S;const M=new Uint8Array(Ze);for(let h=0;h<E;h++){const x=h*E,P=h*64;for(let $=0;$<64;$++){const R=x+($<<2);S[R]|S[R+1]|S[R+2]|S[R+3]||(M[P+$]=1)}}l[_]=M}const m=new Array(o);m[o-1]=r;for(let _=o-2;_>=0;_--)m[_]=Ms(Yn(ts(m[_+1]),n[_+1]));const d=i&&o>=4&&n[o-1]<=2&&n[o-2]<=4&&n[o-3]<=6,f=Math.max(1,o-3),p=new Array(o).fill(null),g=new Array(o).fill(null),v=new Array(o).fill(null);if(d){const b=(Ze-wn(m[o-1]))/Ze>=.52?256:512,S=1024,M=Go(b),h=Go(S),x=m[o-1],P=new Uint8Array(Ze);let $=0;for(let R=0;R<Ze;R++)M[R]&&!x[R]&&(P[R]=1,$++);if($>0&&$<=ls&&wn(x)+$<=15360){p[o-1]=P,g[o-1]=new Uint8Array(Ze),v[o-1]=M;for(let R=o-2;R>=f;R--){const C=new Uint8Array(Ze),z=m[R+1],L=p[R+1];for(let T=0;T<Ze;T++)C[T]=z[T]|L[T];const j=Ms(Yn(ts(C),n[R+1])),Q=new Uint8Array(Ze),oe=m[R];for(let T=0;T<Ze;T++)j[T]&&!oe[T]&&(Q[T]=1);const w=R===f?h:M,B=new Uint8Array(Ze);let W=0,O=0;for(let T=0;T<Ze;T++)(Q[T]||w[T])&&!oe[T]&&(B[T]=1,W++,w[T]&&O++);if(O===0||W>ls||wn(oe)+W>15360){const T=R+1,F=m[T],D=g[T],J=new Uint8Array(Ze);let te=0;for(let H=0;H<Ze;H++)(D[H]||h[H])&&!F[H]&&(J[H]=1,te++);te<=ls&&wn(F)+te<=15360&&(p[T]=J,v[T]=h);break}g[R]=Q,p[R]=B,v[R]=w}}}const k=new Array(o);for(let _=0;_<o;_++){const b=wn(l[_]),S=Ze-b,M=p[_]!==null,h=M?wn(m[_])+wn(p[_]):1/0;if(b>=512&&S<=h){const x=new Uint8Array(Ze);let P=-1;for(let z=0;z<Ze;z++)l[_][z]?P<0&&(P=z):x[z]=1;const $=x.slice();$[P]=1;const R={z:P>>>6,yWg:P&63,packed:P>>>6<<8|P&63},C=ns(x);k[_]={isFull:!1,mode:"rpure",writtenMask:x,computedMask:$,mainStrips:C,extStrips:_===0?null:new Uint32Array([R.packed]),nMomExt:_===0?0:1,normStrips:C,haloRows:null,bgStrip:R,extWeight:b}}else if(M&&h<=15360){const x=m[_],P=p[_],$=g[_],R=v[_],C=ns(x),z=[],L=[];for(let B=0;B<E;B++){const W=B*64;for(let O=0;O<64;O++){const T=W+O;if(!P[T])continue;const F=B<<8|O;R[T]?z.push(F):L.push(F)}}const j=z.length;if(j===0){k[_]=a();continue}const Q=new Uint32Array(z.length+L.length);Q.set(z,0),Q.set(L,z.length);const oe=new Uint8Array(Ze),w=new Uint8Array(Ze);for(let B=0;B<Ze;B++)oe[B]=x[B]|$[B],w[B]=x[B]|P[B];k[_]={isFull:!1,mode:"bwd",writtenMask:oe,computedMask:w,mainStrips:C,extStrips:Q,nMomExt:j,normStrips:_+1<o?ns(oe):null,haloRows:null,bgStrip:null,extWeight:(Ze-C.length)/j}}else k[_]=a()}for(let _=o-2;_>=0;_--)k[_].mode==="bwd"&&k[_+1].mode!=="bwd"&&(k[_]=a());for(let _=0;_<o-1;_++){const b=k[_];if(b.mode!=="rpure")continue;const S=k[_+1],M=S.isFull?new Uint8Array(E*E).fill(1):Yn(ts(S.computedMask),n[_+1]),h=ts(b.writtenMask),x=[];for(let P=0;P<E;P++){const $=P*E;for(let R=0;R<E;R++)M[$+R]&&!h[$+R]&&x.push(P<<8|R)}x.length>0&&(b.haloRows=new Uint32Array(x))}return{clsSkipped:i,clsStrips:u,layers:k}}function Li(e,t){const n=t.chan,s=t.cs,o=s/4,a=t.nclass,r=Math.ceil(a/4),{convs:i,affines:u,classifier:l}=e,c=i.length,m=27*o,d=9*s*3*o,f=s*r,p=(m+(c-1)*d+f)*4,g=new Float32Array(p),v=4*s,k=c*v,_=new Float32Array(k+r*4),b=(h,x,P)=>{if(t.norm!=="gn"||x>=n)return 1;const $=i[h],R=P*27,C=x*R;let z=0;for(let L=0;L<R;L++)z+=Math.abs($.w[C+L]);return Math.max(z/16,1e-6)};for(let h=0;h<i[0].outC;h++){const x=b(0,h,i[0].inC),P=1/x;for(let $=0;$<27;$++)g[$*s+h]=i[0].w[h*27+$]*P;_[2*s+h]=t.eps/(x*x),i[0].bias&&(_[3*s+h]=i[0].bias[h])}for(let h=i[0].outC;h<s;h++)_[2*s+h]=t.eps;for(let h=1;h<c;h++){const x=i[h],P=(m+(h-1)*d)*4,$=h*v;for(let R=0;R<x.outC;R++){const C=b(h,R,x.inC),z=1/C,L=R>>>2,j=R&3;for(let Q=0;Q<9;Q++)for(let oe=0;oe<x.inC;oe++)for(let w=0;w<3;w++){const B=Q*3+w,W=P+(((Q*s+oe)*3+w)*o+L)*4+j;g[W]=x.w[(R*x.inC+oe)*27+B]*z}_[$+2*s+R]=t.eps/(C*C),x.bias&&(_[$+3*s+R]=x.bias[R])}for(let R=x.outC;R<s;R++)_[$+2*s+R]=t.eps}for(let h=0;h<c;h++){const x=h*v,P=u[h];for(let $=0;$<n;$++)t.norm==="gn"?(_[x+$]=P!=null&&P.scale?P.scale[$]:1,_[x+s+$]=P!=null&&P.bias?P.bias[$]:0):(_[x+$]=1,_[x+s+$]=0)}const S=m+(c-1)*d,M=S*4;for(let h=0;h<n;h++)for(let x=0;x<a;x++)g[M+h*r*4+x]=l.w[x*l.inC+h];for(let h=0;h<r*4;h++)_[k+h]=h<a?l.bias?l.bias[h]:0:-1e30;return{wF32:g,wF16:Mi(g),qmetaF32:_,w0Vec4s:m,hiddenVec4PerLayer:d,clsVec4Off:S,clsBiasOff:k,metaStride:v,clsK4:r}}function Nn(e){if(e==="gelu_tanh")return`fn act(x : f32) -> f32 {
  let u = clamp(0.7978845608028654 * (x + 0.044715 * x * x * x), -9.0, 9.0);
  return 0.5 * x * (1.0 + tanh(u));
}`;if(e==="relu")return"fn act(x : f32) -> f32 { return max(x, 0.0); }";if(e==="elu")return"fn act(x : f32) -> f32 { return select(exp(clamp(x, -20.0, 0.0)) - 1.0, x, x >= 0.0); }";throw new Error(`meshnet_fast_v4: unsupported activation '${e}'`)}function Sr(e){return e==="gelu_tanh"?{uZeroInt:7,uZeroFloat:7/255,uZeroWord:117901063,sterbenzSub:"1.02734375h",zeroBin:7}:e==="relu"?{uZeroInt:0,uZeroFloat:0,uZeroWord:0,sterbenzSub:"1.0h",zeroBin:0}:{uZeroInt:32,uZeroFloat:32/255,uZeroWord:538976288,sterbenzSub:"1.125h",zeroBin:32}}function Mr({chan:e,clsK4:t,nclass:n,V4:s,suf:o,readBiasStmt:a,biasExpr:r,probCfg:i}){const u=`    var acc0 = ${s}(0.0${o});
    var acc1 = ${s}(0.0${o});
    var acc2 = ${s}(0.0${o});
    var acc3 = ${s}(0.0${o});
    for (var c : u32 = 0u; c < ${e}u; c = c + 1u) {
      let wv = w16_4[w_cls + c * ${t}u + k4];
      let f = feat[c];
      acc0 = fma(f, ${s}(wv.x), acc0);
      acc1 = fma(f, ${s}(wv.y), acc1);
      acc2 = fma(f, ${s}(wv.z), acc2);
      acc3 = fma(f, ${s}(wv.w), acc3);
    }
    let k_base = k4 * 4u;
${a}`;if(!i)return`  var best_v = vec4<f32>(-1.0e29);
  var best_k = vec4<u32>(0u);

  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${u}
${ft(4,d=>`    let l${d} = vec4<f32>(acc${d}) + vec4<f32>(${r(d)});
    let m${d} = l${d} > best_v;
    best_v = select(best_v, l${d}, m${d});
    best_k = select(best_k, vec4<u32>(k_base + ${d}u), m${d});
`)}  }

  labels8[row_idx * ${St}u + x4] = best_k.x | (best_k.y << 8u) | (best_k.z << 16u) | (best_k.w << 24u);`;const l=`f32(${(1/Math.max(i.temperature,1e-6)).toExponential(8)})`,c=`f32(${(1/Math.max(i.supportTemperature,1e-6)).toExponential(8)})`,m=i.temperature===i.supportTemperature;return`  var max_v = vec4<f32>(-1.0e29);
  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${u}
${ft(4,d=>`    if (k_base + ${d}u < ${n}u) {
      max_v = max(max_v, vec4<f32>(acc${d}) + vec4<f32>(${r(d)}));
    }
`)}  }

  var denom = vec4<f32>(0.0);
  var sup_denom = vec4<f32>(0.0);
  var bg_w = vec4<f32>(0.0);
  var gm_num = vec4<f32>(0.0);
  var wm_num = vec4<f32>(0.0);
  var csf_num = vec4<f32>(0.0);
  for (var k4 : u32 = 0u; k4 < ${t}u; k4 = k4 + 1u) {
${u}
${ft(4,d=>`    let k${d} = k_base + ${d}u;
    if (k${d} < ${n}u) {
      let l${d} = vec4<f32>(acc${d}) + vec4<f32>(${r(d)});
      let v${d} = exp(clamp((l${d} - max_v) * ${l}, vec4<f32>(-80.0), vec4<f32>(0.0)));
      let s${d} = ${m?`v${d}`:`exp(clamp((l${d} - max_v) * ${c}, vec4<f32>(-80.0), vec4<f32>(0.0)))`};
      denom = denom + v${d};
      sup_denom = sup_denom + s${d};
      if (k${d} == 0u) { bg_w = s${d}; }
      let bit${d} = 1u << k${d};
      if ((${i.grayMask}u & bit${d}) != 0u) { gm_num = gm_num + v${d}; }
      if ((${i.whiteMask}u & bit${d}) != 0u) { wm_num = wm_num + v${d}; }
      if ((${i.csfMask}u & bit${d}) != 0u) { csf_num = csf_num + v${d}; }
    }
`)}  }

  let inv_den = vec4<f32>(1.0) / max(denom, vec4<f32>(1.0e-20));
  let gm = clamp(gm_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let wm = clamp(wm_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let csf = clamp(csf_num * inv_den, vec4<f32>(0.0), vec4<f32>(1.0));
  let sup = clamp(vec4<f32>(1.0) - bg_w / max(sup_denom, vec4<f32>(1.0e-20)), vec4<f32>(0.0), vec4<f32>(1.0));
  let vox_base = row_idx * ${E}u + x4 * 4u;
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
  }`}function kr({device:e,hasF16:t,nvox:n,outBufBytes:s,inpBuf:o,act8_0:a,labels8Buf:r,readbackBuf:i,pInit:u,bgInit:l,pCls:c,bgCls:m,clsUbo:d,packed:f,modelEntry:p,probCfg:g,canGpuProb:v,probSlots:k,ownedBuffers:_,mkBuf:b}){let S=!1,M=!1,h=!1,x=!1;const P=new Uint8Array(E*E);let $=null,R=null,C=null,z=null;const L=(F,D)=>e.createBindGroup({layout:F,entries:D.map((J,te)=>({binding:te,resource:J&&J.buffer?J:{buffer:J}}))});function j(){if(!$){const F=t?"prep_in_u8_f16":"prep_in_u8_f32";$=Fe(null,null,function*(){const{bgl:D,pipe:J}=yield mn(e,F,()=>Ds(!0,t),"main",["read-only-storage","storage","uniform"]);if(x)return null;const te=b(256*4,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),H=new Float32Array(256),ue=L(D,[{buffer:r,offset:0,size:n},o,te]);return{pipe:J,ubo:te,lutF32:H,bg:ue}}).catch(D=>{throw $=null,D})}return $}function Q(){if(!R){const F=t?"prep_in_f32_f16":"prep_in_f32_f32";R=Fe(null,null,function*(){const{bgl:D,pipe:J}=yield mn(e,F,()=>Ds(!1,t),"main",["read-only-storage","storage","uniform"]);if(x)return null;const te=b(16,GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST),H=new Float32Array(4),ue=s>=n*4?L(D,[{buffer:r,offset:0,size:n*4},o,te]):null,_e=a.size>=n*4?L(D,[{buffer:a,offset:0,size:n*4},o,te]):null;return{pipe:J,ubo:te,f32Tmp:H,bgLabels:ue,bgAct0:_e}}).catch(D=>{throw R=null,D})}return R}function oe(){return C||(C=Fe(null,null,function*(){const{bgl:F,pipe:D}=yield mn(e,"transpose_u8_v4",wr,"main",["read-only-storage","storage"]);if(x)return null;const J=L(F,[{buffer:r,offset:0,size:n},{buffer:o,offset:0,size:n}]);return{pipe:D,bg:J}}).catch(F=>{throw C=null,F})),C}function w(){return z||(z=Fe(null,null,function*(){const[F,D,J,te]=yield Promise.all([mn(e,"prob_unpack_two",Bi,"main",["read-only-storage","storage","storage"]),mn(e,"prob_blur_axis",Ro,"blur_axis",["read-only-storage","storage","read-only-storage","uniform"]),mn(e,"prob_blur_z_gate",Ro,"blur_z_gate",["read-only-storage","storage","read-only-storage","uniform"]),mn(e,"transpose_f32",Ci,"main",["read-only-storage","storage"])]);if(x)return null;const H=GPUBufferUsage.UNIFORM|GPUBufferUsage.COPY_DST,ue=144,_e=b(ue,H),de=b(ue,H),ce=b(ue,H),Y=G=>({buffer:G,offset:0,size:s}),ne=L(F.bgl,[Y(k.pass0HoldBuf),Y(k.y0),Y(k.y1)]),A=L(F.bgl,[Y(r),Y(k.b),Y(k.sup)]),K=[k.y0,k.y1,k.b].map(G=>({buf:G,bgBlurX:L(D.bgl,[Y(G),Y(r),Y(k.sup),_e]),bgBlurY:L(D.bgl,[Y(r),Y(G),Y(k.sup),de]),bgBlurZ:L(J.bgl,[Y(G),Y(r),Y(k.sup),ce]),bgTranspose:L(te.bgl,[Y(r),Y(G)])}));return{pUnpack:F.pipe,pBlurAxis:D.pipe,pBlurZGate:J.pipe,pTransposeF32:te.pipe,bgUnpack0:ne,bgUnpack1:A,tissues:K,uboX:_e,uboY:de,uboZ:ce,uboScratch:new ArrayBuffer(ue),lastBlurKey:null}}).catch(F=>{throw z=null,F})),z}function B(){g?v&&w().catch(()=>{}):(j().catch(()=>{}),oe().catch(()=>{}))}function W(){x=!0}function O(_e){return Fe(this,arguments,function*({volume:F,ioOpts:D,useCone:J,padInputHost:te,headRowHost:H,hasF16Flag:ue}){var ce;if(D!=null&&D.gpuNativeInput){const Y=(ce=D.normOffset)!=null?ce:0,ne=D.normRange||1,A=F instanceof Uint8Array||F instanceof Uint8ClampedArray,K=s>=n*4||a.size>=n*4;if(A){const ae=qo(F,H,P,Y,J),q=yield j();for(let ee=0;ee<256;ee++)q.lutF32[ee]=ee===Y?0:(ee-Y)/ne;return e.queue.writeBuffer(q.ubo,0,q.lutF32),e.queue.writeBuffer(r,0,F,0,n),{info:ae,runPrePasses(ee,N){(!M||h)&&(ee.clearBuffer(o),M=!0,h=!1);const Ae=ee.beginComputePass();if(Ae.setPipeline(q.pipe),Ae.setBindGroup(0,q.bg),Ae.dispatchWorkgroups(8,E,8),Ae.end(),N.push("preprocess"),S){const se=ee.beginComputePass();se.setPipeline(u.pipe),se.setBindGroup(0,l),se.dispatchWorkgroups(1,E,E),se.end(),N.push("preprocess"),S=!1}}}}if(K){const ae=qo(F,H,P,Y,J),q=yield Q(),ee=!(s>=n*4),N=ee?a:r,Ae=ee?q.bgAct0:q.bgLabels,se=F instanceof Float32Array?F:Float32Array.from(F);return q.f32Tmp[0]=Y,q.f32Tmp[1]=ne,q.f32Tmp[2]=0,q.f32Tmp[3]=0,e.queue.writeBuffer(q.ubo,0,q.f32Tmp),e.queue.writeBuffer(N,0,se,0,n),{info:ae,runPrePasses(xe,he){(!M||h)&&(xe.clearBuffer(o),M=!0,h=!1);const Ie=xe.beginComputePass();if(Ie.setPipeline(q.pipe),Ie.setBindGroup(0,Ae),Ie.dispatchWorkgroups(8,E,8),Ie.end(),he.push("preprocess"),S||ee){const ze=xe.beginComputePass();ze.setPipeline(u.pipe),ze.setBindGroup(0,l),ze.dispatchWorkgroups(1,E,E),ze.end(),he.push("preprocess"),S=!1}}}}const G=new Float32Array(n);for(let ae=0;ae<n;ae++){const q=F[ae];G[ae]=q===Y?0:(q-Y)/ne}const re=qn(G,[E,E,E],[2,1,0]),ie=Io(re,te,H,ue,J);return e.queue.writeBuffer(o,0,te),M=!0,h=!1,{info:ie,runPrePasses(ae,q){if(S){const ee=ae.beginComputePass();ee.setPipeline(u.pipe),ee.setBindGroup(0,l),ee.dispatchWorkgroups(1,E,E),ee.end(),q.push("preprocess"),S=!1}}}}const de=Io(F,te,H,ue,J);return e.queue.writeBuffer(o,0,te),M=!0,h=!1,{info:de,runPrePasses(Y,ne){if(S){const A=Y.beginComputePass();A.setPipeline(u.pipe),A.setBindGroup(0,l),A.dispatchWorkgroups(1,E,E),A.end(),ne.push("preprocess"),S=!1}}}})}function T(de){return Fe(this,arguments,function*({enc:F,schedule:D,passCategories:J,u4Tmp:te,ioOpts:H,paced:ue=!1,onProgress:_e=null}){const ce=D.clsSkipped?D.clsStrips.length:E;if(!g){te[0]=f.clsVec4Off,te[1]=f.clsBiasOff,te[2]=D.clsSkipped?0:1,te[3]=0,e.queue.writeBuffer(d,0,te);{const se=F.beginComputePass();se.setPipeline(c.pipe),se.setBindGroup(0,m),ce>0&&se.dispatchWorkgroups(1,D.clsSkipped?1:64,ce),se.end(),J.push("classify")}if(H!=null&&H.gpuNativeOutput){const se=yield oe(),xe=F.beginComputePass();xe.setPipeline(se.pipe),xe.setBindGroup(0,se.bg),xe.dispatchWorkgroups(8,E,8),xe.end(),J.push("postprocess"),h=!0,F.copyBufferToBuffer(o,0,i,0,n),e.queue.submit([F.finish()]),yield i.mapAsync(GPUMapMode.READ);const he=new Uint8Array(i.getMappedRange()).slice();return i.unmap(),ue&&_e&&_e(1,""),[he]}F.copyBufferToBuffer(r,0,i,0,s),e.queue.submit([F.finish()]),yield i.mapAsync(GPUMapMode.READ);const N=new Uint8Array(i.getMappedRange()),Ae=new Float32Array(n);for(let se=0;se<n;se++)Ae[se]=N[se];return i.unmap(),ue&&_e&&_e(1,""),[Ae]}if(v){const N=yield w();te[0]=f.clsVec4Off,te[1]=f.clsBiasOff,te[2]=D.clsSkipped?0:1,te[3]=0,e.queue.writeBuffer(d,0,te),te[3]=1,e.queue.writeBuffer(k.clsUbo1,0,te);{const Pe=F.beginComputePass();Pe.setPipeline(c.pipe),Pe.setBindGroup(0,m),ce>0&&Pe.dispatchWorkgroups(1,D.clsSkipped?1:64,ce),Pe.end(),J.push("classify")}F.copyBufferToBuffer(r,0,k.pass0HoldBuf,0,s),D.clsSkipped&&F.clearBuffer(r,0,s);{const Pe=F.beginComputePass();Pe.setPipeline(c.pipe),Pe.setBindGroup(0,k.bgCls1),ce>0&&Pe.dispatchWorkgroups(1,D.clsSkipped?1:64,ce),Pe.end(),J.push("classify")}S=!0;const Ae=`${g.sigma}|${g.supportPower}`,se=g.sigma>0,xe=se?Math.max(1,Math.round(3*g.sigma)):0;if(N.lastBlurKey!==Ae){const Pe=new Uint32Array(N.uboScratch),Te=new Float32Array(N.uboScratch);Te.fill(0);let Ge=1;if(se){Ge=0;for(let Ee=-xe;Ee<=xe;Ee++){const Je=Math.exp(-.5*Ee*Ee/(g.sigma*g.sigma));Te[4+Ee+xe]=Je,Ge+=Je}}else Te[4]=1;Pe[1]=xe,Te[2]=Ge,Pe[0]=0,Te[3]=1,e.queue.writeBuffer(N.uboX,0,N.uboScratch),Pe[0]=1,e.queue.writeBuffer(N.uboY,0,N.uboScratch),Pe[0]=2,Te[3]=g.supportPower,e.queue.writeBuffer(N.uboZ,0,N.uboScratch),N.lastBlurKey=Ae}{const Pe=F.beginComputePass();Pe.setPipeline(N.pUnpack),Pe.setBindGroup(0,N.bgUnpack0),Pe.dispatchWorkgroups(256,256,1),Pe.end(),J.push("postprocess");const Te=F.beginComputePass();Te.setPipeline(N.pUnpack),Te.setBindGroup(0,N.bgUnpack1),Te.dispatchWorkgroups(256,256,1),Te.end(),J.push("postprocess")}ue&&(e.queue.submit([F.finish()]),yield e.queue.onSubmittedWorkDone(),_e&&_e(.992,""),yield mr(),F=e.createCommandEncoder());const he=!!(H!=null&&H.gpuNativeOutput);for(let Pe=0;Pe<3;Pe++){const Te=N.tissues[Pe];if(se){const Ee=F.beginComputePass();Ee.setPipeline(N.pBlurAxis),Ee.setBindGroup(0,Te.bgBlurX),Ee.dispatchWorkgroups(4,64,E),Ee.end(),J.push("postprocess");const Je=F.beginComputePass();Je.setPipeline(N.pBlurAxis),Je.setBindGroup(0,Te.bgBlurY),Je.dispatchWorkgroups(4,64,E),Je.end(),J.push("postprocess")}const Ge=F.beginComputePass();if(Ge.setPipeline(N.pBlurZGate),Ge.setBindGroup(0,Te.bgBlurZ),Ge.dispatchWorkgroups(4,64,E),Ge.end(),J.push("postprocess"),he){const Ee=F.beginComputePass();Ee.setPipeline(N.pTransposeF32),Ee.setBindGroup(0,Te.bgTranspose),Ee.dispatchWorkgroups(8,E,8),Ee.end(),J.push("postprocess")}else Pe<2&&F.copyBufferToBuffer(r,0,Te.buf,0,s)}const Ie=he?[k.y0,k.y1,k.b]:[k.y0,k.y1,r];F.copyBufferToBuffer(Ie[0],0,i,0,s),e.queue.submit([F.finish()]),yield i.mapAsync(GPUMapMode.READ);const ze=new Float32Array(i.getMappedRange()).slice();i.unmap();const qe=Pe=>Fe(null,null,function*(){const Te=e.createCommandEncoder();Te.copyBufferToBuffer(Pe,0,i,0,s),e.queue.submit([Te.finish()]),yield i.mapAsync(GPUMapMode.READ);const Ge=new Float32Array(i.getMappedRange()).slice();return i.unmap(),Ge}),We=yield qe(Ie[1]),Le=yield qe(Ie[2]);return ue&&_e&&_e(1,""),[ze,We,Le]}te[0]=f.clsVec4Off,te[1]=f.clsBiasOff,te[2]=D.clsSkipped?0:1,te[3]=0,e.queue.writeBuffer(d,0,te);{const N=F.beginComputePass();N.setPipeline(c.pipe),N.setBindGroup(0,m),ce>0&&N.dispatchWorkgroups(1,D.clsSkipped?1:64,ce),N.end(),J.push("classify"),F.copyBufferToBuffer(r,0,i,0,s)}e.queue.submit([F.finish()]),yield i.mapAsync(GPUMapMode.READ);const Y=1/65535,ne=new Uint16Array(i.getMappedRange()),A=new Float32Array(n),K=new Float32Array(n);for(let N=0;N<n;N++)A[N]=ne[N*2]*Y,K[N]=ne[N*2+1]*Y;i.unmap(),te[3]=1,e.queue.writeBuffer(d,0,te);const G=e.createCommandEncoder();D.clsSkipped&&G.clearBuffer(r,0,s);const re=G.beginComputePass();re.setPipeline(c.pipe),re.setBindGroup(0,m),ce>0&&re.dispatchWorkgroups(1,D.clsSkipped?1:64,ce),re.end(),J.push("classify"),G.copyBufferToBuffer(r,0,i,0,s),e.queue.submit([G.finish()]),yield i.mapAsync(GPUMapMode.READ);const ie=new Uint16Array(i.getMappedRange()),ae=new Float32Array(n),q=new Float32Array(n);for(let N=0;N<n;N++)ae[N]=ie[N*2]*Y,q[N]=ie[N*2+1]*Y;i.unmap();const ee=yi([A,K,ae],q,[E,E,E],p);return H!=null&&H.gpuNativeOutput?ee.map(N=>qn(N,[E,E,E],[2,1,0])):ee})}return{prepareInput:O,finishAndReadback:T,warmupIoPipelines:B,dispose:W}}function Pr(e,t){if(e==="sg32")return{decls:"",entryArgs:"",add:o=>`subgroupAdd(${o})`,min:o=>`subgroupMin(${o})`,max:o=>`subgroupMax(${o})`};const n=(o,a)=>{const r=u=>o==="+"?`  x = x + subgroupShuffleXor(x, ${u}u);`:`  x = ${o}(x, subgroupShuffleXor(x, ${u}u));`;return e==="sg64"?`fn ${a}(v : f32) -> f32 {
  var x = v;
${r(16)}
${r(8)}
${r(4)}
${r(2)}
${r(1)}
  return x;
}
`:`fn ${a}(v : f32, sg_size : u32) -> f32 {
  if (sg_size == 32u) { return ${o==="+"?"subgroupAdd":o==="min"?"subgroupMin":"subgroupMax"}(v); }
  var x = v;
${r(16)}
${r(8)}
${r(4)}
${r(2)}
${r(1)}
  return x;
}
`},s=(t==="none"?"":n("+","sg32_add"))+n("min","sg32_min")+n("max","sg32_max");return e==="sg64"?{decls:s,entryArgs:"",add:o=>`sg32_add(${o})`,min:o=>`sg32_min(${o})`,max:o=>`sg32_max(${o})`}:{decls:s,entryArgs:`,
             @builtin(subgroup_size) sg_size : u32`,add:o=>`sg32_add(${o}, sg_size)`,min:o=>`sg32_min(${o}, sg_size)`,max:o=>`sg32_max(${o}, sg_size)`}}function Ar({V4:e,sw:t,norm:n,writeMomFn:s,momParams:o,momArgs:a}){const r=n==="none",i=r?"vec2<f32>":"vec4<f32>",u=r?`struct Sg32PackOut {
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
`,l=r?`fn sg_sub_reduce(a : ${e}) -> vec2<f32> {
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
`,c=r?`      let p0 = sh_sg[rb];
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
      write_mom(c_base + slane, vec4<f32>(0.0, 0.0, rmn, sp), ${a});`:`      let p0 = sh_sg[rb];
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
      write_mom(c_base + slane, vec4<f32>(rs, rq, rmn, sp), ${a});`;return`var<workgroup> sh_sg  : array<${i}, 128>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
${s}${u}${l}fn reduce_pack4_sg(
  a0 : ${e}, a1 : ${e}, a2 : ${e}, a3 : ${e},
  h : u32, slane : u32, sg_size : u32, sg_id : u32,
  c_base : u32, c_lane : u32, ep_mv : ptr<function, vec4<f32>>, ${o}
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
${c}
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
`}function ao(e){const{cs:t,chan:n,nclass:s,clsK4:o,dilations:a,activation:r,norm:i,hasF16:u,subgroupMode:l="none",splitHalves:c,probCfg:m,chunkableStd:d=!1}=e,f=t/4,p=c?t/2:t,g=p*_t,v=p*St,k=9*t*3*f,_=k,b=k+f,S=u&&f%2===0&&b*8<=65536,M=Sr(r),h=u?`enable f16;
`:"",x=u&&l!=="none",P=x?`enable subgroups;
`:"",$=u?"f16":"f32",R=u?"h":"f",C=`vec4<${$}>`,z=u?256:255,L=T=>{const F=T?".xzyw":"",D=(ue,_e,de)=>c&&_e>=p?`y8_1[${ue} + ${(_e-p)*St}u] = ${de};`:`y8_0[${ue} + ${_e*St}u] = ${de};`;if(x&&(l==="sg32"||l==="sg64"||l==="sg32_64")){const ue=Pr(l,i);return{decls:ue.decls,entryArgs:ue.entryArgs,localHeader:"",emit:({accVar:_e,cStart:de,cEnd:ce,hrExpr:Y,yRowExpr:ne,momMode:A,writeY8Expr:K="true"})=>{const G=ce-de,re=Math.ceil(G/32),ie=K==="true";let ae=ft(re,q=>`  var ep_mv_${q} = vec4<f32>(0.0);
`);ie||(ae+=`  let ep_write_y8 = ${K};
`),ae+=ft(G,q=>{const ee=de+q,N=Math.floor(q/32),Ae=q&31,se=D(ne,ee,"pack4x8unorm((f - vec4<f32>(lmn)) * inv)"),xe=ie?`    ${se}`:`    if (ep_write_y8) {
      ${se}
    }`;return i==="none"?`  {
    let f = vec4<f32>(${_e}.v_${q}${F});
    let lmn = ${ue.min("min(min(f.x, f.y), min(f.z, f.w))")};
    let lmx = ${ue.max("max(max(f.x, f.y), max(f.z, f.w))")};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${xe}
    ep_mv_${N} = select(ep_mv_${N}, vec4<f32>(0.0, 0.0, lmn, sp), slane == ${Ae}u);
  }
`:`  {
    let f = vec4<f32>(${_e}.v_${q}${F});
    let ls = ${ue.add("f.x + f.y + f.z + f.w")};
    let lq = ${ue.add("dot(f, f)")};
    let lmn = ${ue.min("min(min(f.x, f.y), min(f.z, f.w))")};
    let lmx = ${ue.max("max(max(f.x, f.y), max(f.z, f.w))")};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${xe}
    ep_mv_${N} = select(ep_mv_${N}, vec4<f32>(ls, lq, lmn, sp), slane == ${Ae}u);
  }
`});for(let q=0;q<re;q++){const ee=de+q*32,N=Math.min(32,G-q*32),Ae=A==="ext_and_main"?`mom_ext[(${Y}) * ${t}u + ep_c] = ep_mv_${q};
    mom_main[(row_idx * 2u + sg) * ${t}u + ep_c] = ep_mv_${q};`:A==="ext_only"?`mom_ext[(${Y}) * ${t}u + ep_c] = ep_mv_${q};`:`mom_main[(${Y}) * ${t}u + ep_c] = ep_mv_${q};`;ae+=`  if (slane < ${N}u) {
    let ep_c = ${ee}u + slane;
    ${Ae}
  }
`}return ae}}}if(x&&l==="sg_small")return{decls:Ar({V4:C,sw:F,norm:i,writeMomFn:`fn write_mom(c_out : u32, mv : vec4<f32>, ext_off : u32, main_off : u32, mom_mode : u32) {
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
`,emit:({accVar:de,cStart:ce,cEnd:Y,hrExpr:ne,yRowExpr:A,momMode:K,writeY8Expr:G="true"})=>{const re=Y-ce,ie=Math.ceil(re/32),ae=G==="true",q=K==="ext_and_main"?"1u":K==="ext_only"?"2u":"0u",ee=K==="main"?"0u":`(${ne}) * ${t}u`,N=K==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let Ae=`  let ep_ext_off = ${ee};
  let ep_main_off = ${N};
`;Ae+=ft(ie,se=>`  var ep_mv_${se} = vec4<f32>(0.0);
`),ae||(Ae+=`  let ep_write_y8 = ${G};
`);for(let se=0;se<re;se+=4){const xe=ce+se,he=Math.floor(se/32),Ie=se&31,ze=`      ${D(A,xe,"qw.x")}
      ${D(A,xe+1,"qw.y")}
      ${D(A,xe+2,"qw.z")}
      ${D(A,xe+3,"qw.w")}`,qe=ae?ze.replace(/^ {6}/gm,"    "):`    if (ep_write_y8) {
${ze}
    }`;Ae+=`  {
    let qw = reduce_pack4_sg(${de}.v_${se}, ${de}.v_${se+1}, ${de}.v_${se+2}, ${de}.v_${se+3}, h, slane, sg_size, sg_id, ${xe}u, ${Ie}u, &ep_mv_${he}, ep_ext_off, ep_main_off, ${q});
${qe}
  }
`}for(let se=0;se<ie;se++){const xe=ce+se*32,he=Math.min(32,re-se*32);Ae+=`  if (sg_size == 32u && slane < ${he}u) {
    write_mom(${xe}u + slane, ep_mv_${se}, ep_ext_off, ep_main_off, ${q});
  }
`}return Ae}};const J=`    let c_out = c_base + slane;
    if (mom_mode == 0u) {
      mom_main[main_off + c_out] = mv;
    } else if (mom_mode == 1u) {
      mom_ext[ext_off + c_out] = mv;
      mom_main[main_off + c_out] = mv;
    } else {
      mom_ext[ext_off + c_out] = mv;
    }`;if(i==="none"&&u){const ue=ft(31,de=>`    {
      let m = sh_mm[rb + ${de+1}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${C}, a1 : ${C}, a2 : ${C}, a3 : ${C},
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
${ue}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, fmn, sp);
${J}
  }
  workgroupBarrier();
  let f0 = vec4<f32>(a0${F});
  let f1 = vec4<f32>(a1${F});
  let f2 = vec4<f32>(a2${F});
  let f3 = vec4<f32>(a3${F});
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
`,emit:({accVar:de,cStart:ce,cEnd:Y,hrExpr:ne,yRowExpr:A,momMode:K,writeY8Expr:G="true"})=>{const re=K==="ext_and_main"?"1u":K==="ext_only"?"2u":"0u",ie=K==="main"?"0u":`(${ne}) * ${t}u`,ae=K==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let q=`  let ep_ext_off = ${ie};
  let ep_main_off = ${ae};
`;for(let ee=0;ee<Y-ce;ee+=4){const N=ce+ee;q+=`  {
    let qw = reduce_pack4(${de}.v_${ee}, ${de}.v_${ee+1}, ${de}.v_${ee+2}, ${de}.v_${ee+3}, h, slane, ${N}u, ep_ext_off, ep_main_off, ${re});
    if (${G}) {
      ${D(A,N,"qw.x")}
      ${D(A,N+1,"qw.y")}
      ${D(A,N+2,"qw.z")}
      ${D(A,N+3,"qw.w")}
    }
  }
`}return q}}}if(i==="none"){const ue=ft(32,de=>`    {
      let m = sh_mm[rb + ${de}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f32>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack4(
  a0 : ${C}, a1 : ${C}, a2 : ${C}, a3 : ${C},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${F});
  let f1 = vec4<f32>(a1${F});
  let f2 = vec4<f32>(a2${F});
  let f3 = vec4<f32>(a3${F});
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
${ue}    let sp = rmx - rmn;
    sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, rmn, sp);
${J}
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
`,emit:({accVar:de,cStart:ce,cEnd:Y,hrExpr:ne,yRowExpr:A,momMode:K,writeY8Expr:G="true"})=>{const re=K==="ext_and_main"?"1u":K==="ext_only"?"2u":"0u",ie=K==="main"?"0u":`(${ne}) * ${t}u`,ae=K==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let q=`  let ep_ext_off = ${ie};
  let ep_main_off = ${ae};
`;for(let ee=0;ee<Y-ce;ee+=4){const N=ce+ee;q+=`  {
    let qw = reduce_pack4(${de}.v_${ee}, ${de}.v_${ee+1}, ${de}.v_${ee+2}, ${de}.v_${ee+3}, h, slane, ${N}u, ep_ext_off, ep_main_off, ${re});
    if (${G}) {
      ${D(A,N,"qw.x")}
      ${D(A,N+1,"qw.y")}
      ${D(A,N+2,"qw.z")}
      ${D(A,N+3,"qw.w")}
    }
  }
`}return q}}}if(u){const ue=ft(31,de=>{const ce=de+1;return`    {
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
  a0 : ${C}, a1 : ${C}, a2 : ${C}, a3 : ${C},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${F});
  let f1 = vec4<f32>(a1${F});
  let f2 = vec4<f32>(a2${F});
  let f3 = vec4<f32>(a3${F});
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
${ue}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, fmn, sp);
${J}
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
`,emit:({accVar:de,cStart:ce,cEnd:Y,hrExpr:ne,yRowExpr:A,momMode:K,writeY8Expr:G="true"})=>{const re=K==="ext_and_main"?"1u":K==="ext_only"?"2u":"0u",ie=K==="main"?"0u":`(${ne}) * ${t}u`,ae=K==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let q=`  let ep_ext_off = ${ie};
  let ep_main_off = ${ae};
`;for(let ee=0;ee<Y-ce;ee+=4){const N=ce+ee;q+=`  {
    let qw = reduce_pack4(${de}.v_${ee}, ${de}.v_${ee+1}, ${de}.v_${ee+2}, ${de}.v_${ee+3}, h, slane, ${N}u, ep_ext_off, ep_main_off, ${re});
    if (${G}) {
      ${D(A,N,"qw.x")}
      ${D(A,N+1,"qw.y")}
      ${D(A,N+2,"qw.z")}
      ${D(A,N+3,"qw.w")}
    }
  }
`}return q}}}const te=ft(32,ue=>`    {
      let s = sh_sq[rb + ${ue}u];
      let m = sh_mm[rb + ${ue}u];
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
  a0 : ${C}, a1 : ${C},
  h : u32, slane : u32, c_base : u32, ext_off : u32, main_off : u32, mom_mode : u32
) -> vec2<u32> {
  let f0 = vec4<f32>(a0${F});
  let f1 = vec4<f32>(a1${F});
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
${te}    let sp = rmx - rmn;
    sh_res[h * 2u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, rmn, sp);
${J}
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
`,emit:({accVar:ue,cStart:_e,cEnd:de,hrExpr:ce,yRowExpr:Y,momMode:ne,writeY8Expr:A="true"})=>{const K=ne==="ext_and_main"?"1u":ne==="ext_only"?"2u":"0u",G=ne==="main"?"0u":`(${ce}) * ${t}u`,re=ne==="ext_only"?"0u":`(row_idx * 2u + sg) * ${t}u`;let ie=`  let ep_ext_off = ${G};
  let ep_main_off = ${re};
`;for(let ae=0;ae<de-_e;ae+=2){const q=_e+ae;ie+=`  {
    let qw = reduce_pack2(${ue}.v_${ae}, ${ue}.v_${ae+1}, h, slane, ${q}u, ep_ext_off, ep_main_off, ${K});
    if (${A}) {
      ${D(Y,q,"qw.x")}
      ${D(Y,q+1,"qw.y")}
    }
  }
`}return ie}}},j=()=>`
@group(0) @binding(0) var<storage, read_write> act0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act1 : array<u32>;
@compute @workgroup_size(${_t}, 1, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let row_base = (wid.z * 256u + wid.y) * ${g}u + lid.x;
  let val = ${M.uZeroWord}u;
  for (var c : u32 = 0u; c < ${p}u; c = c + 1u) {
    let idx = row_base + c * ${_t}u;
    act0[idx] = val;
    ${c?"act1[idx] = val;":""}
  }
}`,Q=a[0];return{initActWgsl:j,conv0Wgsl:()=>{const T=!u&&c,F=L(!1),D=(ce,Y)=>{const ne=ce/4,A=Y/4;return ft(A-ne,K=>{const G=ne+K,re=G*4;return`          {
            let w0 = w16_4[wb + ${G}u];
            let w1 = w16_4[wb + ${f+G}u];
            let w2 = w16_4[wb + ${2*f+G}u];
            a_${re}     = fma(vn, ${C}(w0.x), fma(vc, ${C}(w1.x), fma(vp, ${C}(w2.x), a_${re})));
            a_${re+1} = fma(vn, ${C}(w0.y), fma(vc, ${C}(w1.y), fma(vp, ${C}(w2.y), a_${re+1})));
            a_${re+2} = fma(vn, ${C}(w0.z), fma(vc, ${C}(w1.z), fma(vp, ${C}(w2.z), a_${re+2})));
            a_${re+3} = fma(vn, ${C}(w0.w), fma(vc, ${C}(w1.w), fma(vp, ${C}(w2.w), a_${re+3})));
          }
`})},J=Math.floor(Q/4),te=Q%4;let H="";te===0?H=`
        let vn = inp_4[base - ${J}u];
        let vc = inp_4[base];
        let vp = inp_4[base + ${J}u];`:J===0&&te===1?H=`
        let vL = inp_4[base - 1u];
        let vc = inp_4[base];
        let vR = inp_4[base + 1u];
        let vn = ${C}(vL.w, vc.xyz);
        let vp = ${C}(vc.yzw, vR.x);`:te===1?H=`
        let vL = inp_4[base - ${J+1}u];
        let vN = inp_4[base - ${J}u];
        let vc = inp_4[base];
        let vP = inp_4[base + ${J}u];
        let vR = inp_4[base + ${J+1}u];
        let vn = ${C}(vL.w, vN.xyz);
        let vp = ${C}(vP.yzw, vR.x);`:te===2?H=`
        let vL = inp_4[base - ${J+1}u];
        let vN = ${J===0?"inp_4[base]":`inp_4[base - ${J}u]`};
        let vc = ${J===0?"vN":"inp_4[base]"};
        let vP = ${J===0?"vN":`inp_4[base + ${J}u]`};
        let vR = inp_4[base + ${J+1}u];
        let vn = ${C}(vL.zw, vN.xy);
        let vp = ${C}(vP.zw, vR.xy);`:H=`
        let vL = inp_4[base - ${J+1}u];
        let vN = ${J===0?"inp_4[base]":`inp_4[base - ${J}u]`};
        let vc = ${J===0?"vN":"inp_4[base]"};
        let vP = ${J===0?"vN":`inp_4[base + ${J}u]`};
        let vR = inp_4[base + ${J+1}u];
        let vn = ${C}(vL.yzw, vN.x);
        let vp = ${C}(vP.w, vR.xyz);`;const ue=(ce,Y,ne,A)=>{const K=A-ne,G=ft(K,ae=>`  v_${ae} : ${C},
`),re=ft(K,ae=>{const q=ne+ae;return i==="none"?`  var a_${q} = ${C}(${$}(qmeta[${3*t+q}u]));
`:`  var a_${q} = ${C}(0.0${R});
`}),ie=Array.from({length:K},(ae,q)=>`a_${ne+q}`).join(", ");return`struct ${Y} {
${G}};
fn ${ce}(y : i32, z : i32, x_pad : u32) -> ${Y} {
${re}  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * ${Q};
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * ${Q};
      if ((u32(sz) | u32(sy)) < 256u) {
        let base = (u32(sz) * 256u + u32(sy)) * ${_t}u + x_pad;
${H}
        let wb = tap_yz * ${3*f}u;
${D(ne,A)}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${Y}(${ie});
}
`},_e=(ce,Y,ne,A,K)=>{const G=K?`  let y = i32(p0.bg_y0 + lid.y);
  let z = i32(p0.bg_z0);`:`  var y : i32;
  var z : i32;
  if (p0.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(wid.z);
  } else {
    let pk = strips0[wid.z];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`,re=K?"lid.y * 2u + sg":"row_idx * 2u + sg";return`
@compute @workgroup_size(256, 1, 1)
fn ${ce}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${F.entryArgs||""}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let sg = lid.x >> 5u;
  let slane = lid.x & 31u;
${F.localHeader}  let x_pad = lid.x + ${en}u;
${G}
  let acc = ${Y}(y, z, x_pad);
  let row_idx = u32(z) * 256u + u32(y);
  let y_row_base = row_idx * ${v}u + lid.x;
${F.emit({accVar:"acc",cStart:ne,cEnd:A,hrExpr:re,yRowExpr:"y_row_base",momMode:K?"ext_only":"main"})}}`},de=T?ue("run_conv0_lo","Conv0AccLo",0,p)+ue("run_conv0_hi","Conv0AccHi",p,t)+_e("main_lo","run_conv0_lo",0,p,!1)+_e("main_hi","run_conv0_hi",p,t,!1)+_e("main_bg_lo","run_conv0_lo",0,p,!0)+_e("main_bg_hi","run_conv0_hi",p,t,!0):ue("run_conv0","Conv0Acc",0,t)+_e("main","run_conv0",0,t,!1)+_e("main_bg","run_conv0",0,t,!0);return`${h}${P}
struct Params0 {
  is_full : u32,
  bg_y0 : u32,
  bg_z0 : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> inp_4 : array<${C}>;
@group(0) @binding(1) var<storage, read_write> y8_0 : array<u32>;
@group(0) @binding(2) var<storage, read_write> y8_1 : array<u32>;
@group(0) @binding(3) var<storage, read> w16_4 : array<${C}>;
@group(0) @binding(4) var<storage, read> qmeta : array<f32>;
@group(0) @binding(5) var<storage, read_write> mom_main : array<vec4<f32>>;
@group(0) @binding(6) var<storage, read_write> mom_ext : array<vec4<f32>>;
@group(0) @binding(7) var<storage, read> strips0 : array<u32>;
@group(0) @binding(8) var<uniform> p0 : Params0;
${F.decls}${de}`},prepWgsl:()=>`${h}
${Nn(r)}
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
@group(0) @binding(0) var<storage, read> w16_4 : array<${C}>;
@group(0) @binding(1) var<storage, read> qmeta : array<f32>;
@group(0) @binding(2) var<storage, read_write> mom_main : array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> mom_ext : array<vec4<f32>>;
@group(0) @binding(4) var<storage, read_write> mom_stats : array<vec4<f32>>;
@group(0) @binding(5) var<storage, read_write> w_eff : array<${C}>;
@group(0) @binding(6) var<storage, read> main_strips : array<u32>;
@group(0) @binding(7) var<uniform> pp : PrepParams;

${i==="gn"?`var<workgroup> fin_s  : array<f32, 256>;
var<workgroup> fin_q  : array<f32, 256>;
var<workgroup> fin_es : array<f32, 256>;
var<workgroup> fin_eq : array<f32, 256>;
`:""}var<workgroup> fin_mn : array<f32, 256>;
var<workgroup> fin_mx : array<f32, 256>;

@compute @workgroup_size(256, 1, 1)
fn moments_finish(@builtin(local_invocation_index) lid : u32,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let c = wid.x;
${i==="gn"?`  var s : f32 = 0.0;
  var q : f32 = 0.0;
  var es : f32 = 0.0;
  var eq : f32 = 0.0;
`:""}  var mn : f32 = 3.0e38;
  var mx : f32 = -3.0e38;
  if (pp.is_full != 0u) {
    for (var hr : u32 = lid; hr < ${Zn}u; hr = hr + 256u) {
      let v = mom_main[hr * ${t}u + c];
${i==="gn"?`      s  += v.x;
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
${i==="gn"?`        s  += v.x;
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
${i==="gn"?`        es += v.x;
        eq += v.y;
`:""}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
  }
${i==="gn"?`  fin_s[lid]  = s;
  fin_q[lid]  = q;
  fin_es[lid] = es;
  fin_eq[lid] = eq;
`:""}  fin_mn[lid] = mn;
  fin_mx[lid] = mx;
  workgroupBarrier();
  for (var stride : u32 = 128u; stride > 0u; stride = stride >> 1u) {
    if (lid < stride) {
${i==="gn"?`      fin_s[lid]  += fin_s[lid + stride];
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
${i==="gn"?`    let total_s = fin_s[0] + pp.ext_weight * fin_es[0];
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
    ${r==="gelu_tanh"?`
    let qs = select(max(vmax / 248.0, 0.1705 / 7.0), 1.0, c >= ${n}u);
    `:r==="relu"?`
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
    q_ref = max(q_ref, ${z.toFixed(1)} * qs);
  }
  ${i==="none"?"q_ref = 1.0;":""}
  if (lid == 0u) {
    mom_stats[${t*2}u] = vec4<f32>(q_ref, 0.0, 0.0, 0.0);
  }
  let scale_num = ${z.toFixed(1)} / q_ref;
  for (var idx : u32 = lid; idx < ${k}u; idx = idx + 256u) {
    let ic = (idx / ${3*f}u) % ${t}u;
    let qs = mom_stats[ic * 2u].z;
    w_eff[idx] = w16_4[pp.next_w_vec4_off + idx] * ${$}(qs * scale_num);
  }
  if (lid < ${f}u) {
    ${i==="none"?`
    let mb = pp.next_meta_off + ${3*t}u + lid * 4u;
    w_eff[${_}u + lid] = ${C}(${$}(qmeta[mb]), ${$}(qmeta[mb + 1u]), ${$}(qmeta[mb + 2u]), ${$}(qmeta[mb + 3u]));
    `:`
    w_eff[${_}u + lid] = ${C}(0.0${R});
    `}
  }
}`,normWgsl:()=>`${Nn(r)}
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
  let x_pad = x4 + ${en}u;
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
  let y_base = row_idx * ${v}u + x4;
  let a_base = row_idx * ${g}u + x_pad;
  let mom_base = hr * ${t}u;

  for (var c : u32 = 0u; c < ${p}u; c = c + 1u) {
    let inv_qs = mom_stats[c * 2u].w;
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_main[mom_base + c];
    let yv = unpack4x8unorm(y8_0[y_base + c * ${St}u]) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_0[a_base + c * ${_t}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${M.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }
  ${c?`
  for (var c : u32 = 0u; c < ${p}u; c = c + 1u) {
    let cg = ${p}u + c;
    let inv_qs = mom_stats[cg * 2u].w;
    let st = mom_stats[cg * 2u + 1u];
    let rm = mom_main[mom_base + cg];
    let yv = unpack4x8unorm(y8_1[y_base + c * ${St}u]) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_1[a_base + c * ${_t}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${M.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }`:""}
}

@compute @workgroup_size(64, 4, 1)
fn norm_halo_fill(@builtin(local_invocation_id) lid : vec3<u32>,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let idx = wid.y * 4u + lid.y;
  if (idx >= np.n_halo) { return; }
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${en}u;
  let y_base = np.bg_row * ${v}u + x4;
  let mom_base = sg * ${t}u;
  let dst_row = norm_aux[np.halo_off + idx];
  let a_base = dst_row * ${g}u + x_pad;

  for (var c : u32 = 0u; c < ${p}u; c = c + 1u) {
    let inv_qs = mom_stats[c * 2u].w;
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_ext[mom_base + c];
    let yv = unpack4x8unorm(y8_0[y_base + c * ${St}u]) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_0[a_base + c * ${_t}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${M.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }
  ${c?`
  for (var c : u32 = 0u; c < ${p}u; c = c + 1u) {
    let cg = ${p}u + c;
    let inv_qs = mom_stats[cg * 2u].w;
    let st = mom_stats[cg * 2u + 1u];
    let rm = mom_ext[mom_base + cg];
    let yv = unpack4x8unorm(y8_1[y_base + c * ${St}u]) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_1[a_base + c * ${_t}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${M.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }`:""}
}`,convWgsl:()=>{const T=!u&&c,F=L(u),D=(Y,ne)=>u?`
          let ${Y} = vec4<f16>(vec2<f16>(unpack2x16float(((${ne} & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((${ne} >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(${M.sterbenzSub});`:`
          let ${Y} = unpack4x8unorm(${ne}) - vec4<f32>(${M.uZeroFloat});`,J=Y=>`
          let uL = ${Y}[base - off0];
          let uN = ${Y}[base - off1];
          let uC = ${Y}[base];
          let uP = ${Y}[base + off1];
          let uR = ${Y}[base + off0];
          let u_neg = (uL >> sh_l) | (uN << sh_r);
          let u_pos = (uP >> sh_r) | (uR << sh_l);`+D("vn","u_neg")+D("vc","uC")+D("vp","u_pos"),te=(Y,ne)=>{const A=Y/4,K=ne/4;if(S){const G=f/2,re=f;let ie="";for(let ae=A;ae<K;ae+=2){const q=ae*4,ee=ae/2;ie+=`          {
            let wp0 = w_eff_u[wbu + ${ee}u];
            let wp1 = w_eff_u[wbu + ${G+ee}u];
            let wp2 = w_eff_u[wbu + ${re+ee}u];
            let w0a = u4_lo(wp0);
            let w0b = u4_hi(wp0);
            let w1a = u4_lo(wp1);
            let w1b = u4_hi(wp1);
            let w2a = u4_lo(wp2);
            let w2b = u4_hi(wp2);
            a_${q}     = fma(vn, vec4<f16>(w0a.x), fma(vc, vec4<f16>(w1a.x), fma(vp, vec4<f16>(w2a.x), a_${q})));
            a_${q+1} = fma(vn, vec4<f16>(w0a.y), fma(vc, vec4<f16>(w1a.y), fma(vp, vec4<f16>(w2a.y), a_${q+1})));
            a_${q+2} = fma(vn, vec4<f16>(w0a.z), fma(vc, vec4<f16>(w1a.z), fma(vp, vec4<f16>(w2a.z), a_${q+2})));
            a_${q+3} = fma(vn, vec4<f16>(w0a.w), fma(vc, vec4<f16>(w1a.w), fma(vp, vec4<f16>(w2a.w), a_${q+3})));
            a_${q+4} = fma(vn, vec4<f16>(w0b.x), fma(vc, vec4<f16>(w1b.x), fma(vp, vec4<f16>(w2b.x), a_${q+4})));
            a_${q+5} = fma(vn, vec4<f16>(w0b.y), fma(vc, vec4<f16>(w1b.y), fma(vp, vec4<f16>(w2b.y), a_${q+5})));
            a_${q+6} = fma(vn, vec4<f16>(w0b.z), fma(vc, vec4<f16>(w1b.z), fma(vp, vec4<f16>(w2b.z), a_${q+6})));
            a_${q+7} = fma(vn, vec4<f16>(w0b.w), fma(vc, vec4<f16>(w1b.w), fma(vp, vec4<f16>(w2b.w), a_${q+7})));
          }
`}return ie}return ft(K-A,G=>{const re=A+G,ie=re*4;return`          {
            let w0 = w_eff[wb + ${re}u];
            let w1 = w_eff[wb + ${f+re}u];
            let w2 = w_eff[wb + ${2*f+re}u];
            a_${ie}     = fma(vn, ${C}(w0.x), fma(vc, ${C}(w1.x), fma(vp, ${C}(w2.x), a_${ie})));
            a_${ie+1} = fma(vn, ${C}(w0.y), fma(vc, ${C}(w1.y), fma(vp, ${C}(w2.y), a_${ie+1})));
            a_${ie+2} = fma(vn, ${C}(w0.z), fma(vc, ${C}(w1.z), fma(vp, ${C}(w2.z), a_${ie+2})));
            a_${ie+3} = fma(vn, ${C}(w0.w), fma(vc, ${C}(w1.w), fma(vp, ${C}(w2.w), a_${ie+3})));
          }
`})},H=(Y,ne,A,K)=>{const G=K-A,re=ft(G,Ae=>`  v_${Ae} : ${C},
`),ie=ft(G,Ae=>{const se=A+Ae;if(i==="none"){const xe=se>>>2,he=["x","y","z","w"][se&3];if(S){const Ie=_+xe>>>1,ze=_+xe&1?"u4_hi":"u4_lo";return`  var a_${se} = ${C}(${ze}(w_eff_u[${Ie}u]).${he});
`}return`  var a_${se} = ${C}(w_eff[${_+xe}u].${he});
`}return`  var a_${se} = ${C}(0.0${R});
`}),ae=p<=8?`(${p}u + cp.pad0)`:`${p}u`,q=S?`        let wbu_tap = tap_yz * ${t*3*f/2}u;
        for (var ic : u32 = 0u; ic < ${ae}; ic = ic + 1u) {
          let base = row_off + ic * ${_t}u;
${J("act8_0")}
          let wbu = wbu_tap + ic * ${3*f/2}u;
${te(A,K)}
        }`:`        let wb_tap = tap_yz * ${t*3*f}u;
        for (var ic : u32 = 0u; ic < ${ae}; ic = ic + 1u) {
          let base = row_off + ic * ${_t}u;
${J("act8_0")}
          let wb = wb_tap + ic * ${3*f}u;
${te(A,K)}
        }`,ee=S?`        for (var ic : u32 = 0u; ic < ${ae}; ic = ic + 1u) {
          let base = row_off + ic * ${_t}u;
${J("act8_1")}
          let wbu = wbu_tap + (${p}u + ic) * ${3*f/2}u;
${te(A,K)}
        }`:`        for (var ic : u32 = 0u; ic < ${ae}; ic = ic + 1u) {
          let base = row_off + ic * ${_t}u;
${J("act8_1")}
          let wb = wb_tap + (${p}u + ic) * ${3*f}u;
${te(A,K)}
        }`,N=Array.from({length:G},(Ae,se)=>`a_${A+se}`).join(", ");return`struct ${ne} {
${re}};
fn ${Y}(y : i32, z : i32, x_pad : u32, dp : u32) -> ${ne} {
${ie}  let d_step = i32(dp & 63u);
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
        let row_off = (u32(sz) * 256u + u32(sy)) * ${g}u + x_pad;
${q}
        ${c?ee:""}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${ne}(${N});
}
`},ue=(Y,ne,A,K,G)=>{const re=G?d?`
  let ext_i = cp.ext_base + wid.z;
  let pk = strips[cp.ext_off + ext_i];
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:`
  let pk = strips[cp.ext_off + wid.z];
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:d?`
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
  }`,ie=G?d?"ext_i * 8u + lid.y * 2u + sg":"wid.z * 8u + lid.y * 2u + sg":"row_idx * 2u + sg",ae=G?"(((dp >> 24u) & 1u) != 0u)":"true";return`
@compute @workgroup_size(256, 1, 1)
fn ${Y}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${F.entryArgs||""}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let slane = x4 & 31u;
${F.localHeader}  let x_pad = x4 + ${en}u;
${re}
  let dp = cp.d_pack;
  let acc = ${ne}(y, z, x_pad, dp);
  let row_idx = u32(z) * 256u + u32(y);
  let y_row_base = row_idx * ${v}u + x4;
${F.emit({accVar:"acc",cStart:A,cEnd:K,hrExpr:ie,yRowExpr:"y_row_base",momMode:G?"ext_and_main":"main",writeY8Expr:ae})}}`},_e=T?H("run_conv_lo","ConvAccLo",0,p)+H("run_conv_hi","ConvAccHi",p,t)+ue("main_lo","run_conv_lo",0,p,!1)+ue("main_hi","run_conv_hi",p,t,!1)+ue("main_ext_lo","run_conv_lo",0,p,!0)+ue("main_ext_hi","run_conv_hi",p,t,!0):H("run_conv","ConvAcc",0,t)+ue("main","run_conv",0,t,!1)+ue("main_ext","run_conv",0,t,!0),de=S?`fn u4_lo(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.x)), vec2<f16>(unpack2x16float(u.y)));
}
fn u4_hi(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.z)), vec2<f16>(unpack2x16float(u.w)));
}
@group(0) @binding(6) var<uniform> w_eff_u : array<vec4<u32>, ${Math.ceil(b/2)}>;`:`@group(0) @binding(6) var<storage, read> w_eff : array<${C}>;`;return`${h}${P}
${d?`struct ConvParams {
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
${de}
@group(0) @binding(7) var<storage, read> strips : array<u32>;
@group(0) @binding(8) var<uniform> cp : ConvParams;
${F.decls}${_e}`},clsWgsl:()=>`${h}
${Nn(r)}
struct ClsParams {
  w_vec4_off : u32,
  bias_off : u32,
  is_full : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> y8_0 : array<u32>;
@group(0) @binding(1) var<storage, read> y8_1 : array<u32>;
@group(0) @binding(2) var<storage, read> w16_4 : array<${C}>;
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
  let y_base = row_idx * ${v}u + x4;
  let mom_base = hr * ${t}u;

  var feat : array<${C}, ${n}>;
  for (var c : u32 = 0u; c < ${n}u; c = c + 1u) {
    let st = mom_stats[c * 2u + 1u];
    let rm = mom_main[mom_base + c];
    ${c?`
    let in_hi = c >= ${p}u;
    let c_loc = select(c, c - ${p}u, in_hi);
    let idx4 = y_base + c_loc * ${St}u;
    let q_word = select(y8_0[idx4], y8_1[idx4], in_hi);
    `:`
    let q_word = y8_0[y_base + c * ${St}u];
    `}
    let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
    let fv = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    feat[c] = ${C}(fv);
  }

  let w_cls = cp.w_vec4_off;
  let m_cls = cp.bias_off;
${Mr({chan:n,clsK4:o,nclass:s,V4:C,suf:R,readBiasStmt:"",biasExpr:T=>`qmeta[m_cls + k_base + ${T}u]`,probCfg:m})}
}`,totalWEffVec4s:b,useUniformWeff:S,csHalf:p,chunkableStd:d,halfPass0:!u&&c,halfPassConv:!u&&c}}function io(e){const{cs:t,chan:n,nclass:s,clsK4:o,dilations:a,activation:r,norm:i,hasF16:u,subgroupMode:l="none",numConvs:c,probCfg:m}=e,d=t/4,f=t/2,p=t/4,g=d*_t,v=16384,k=t*St,b=t*2+4,S=b+Zn*t,M=4*t,h=(c*M+o*4)/4,x=9*t*3*p,P=x,$=x+p,R=u&&p%2===0&&$*8<=65536,C=Sr(r),z=u?`enable f16;
`:"",L=u&&l!=="none",j=L?`enable subgroups;
`:"",Q=u?"f16":"f32",oe=u?"h":"f",w=`vec4<${Q}>`,B=u?256:255,W=Y=>{const ne=Y?".xzyw":"",A=(ie,ae,q)=>{if(ie==="stage_bg")return`stage[s_bg_base + ${ae*St}u] = ${q};`;if(ie==="stage")return`stage[s_row_base + ${ae*St}u] = ${q};`;const ee=Math.floor(ae/d),N=ae%d;return`if (use_act) { act8_${ee}[a_row_base + ${N*_t}u] = ${q}; } else { stage[s_row_base + ${ae*St}u] = ${q}; }`};if(L&&(l==="sg32"||l==="sg64"||l==="sg32_64")){const ie=Pr(l,i);return{decls:ie.decls,entryArgs:ie.entryArgs,localHeader:"",emit:({accVar:ae,cStart:q,cEnd:ee,hrExpr:N,storeMode:Ae,momOffExpr:se,alsoWriteMomMain:xe=!1,writeY8Expr:he="true"})=>{const Ie=ee-q,ze=Math.ceil(Ie/32),qe=he==="true";let We=ft(ze,Le=>`  var ep_mv_${Le} = vec4<f32>(0.0);
`);qe||(We+=`  let ep_write_y8 = ${he};
`),We+=ft(Ie,Le=>{const Pe=q+Le,Te=Math.floor(Le/32),Ge=Le&31,Ee=A(Ae,Pe,"pack4x8unorm((f - vec4<f32>(lmn)) * inv)"),Je=qe?`    ${Ee}`:`    if (ep_write_y8) {
      ${Ee}
    }`;return i==="none"?`  {
    let f = vec4<f32>(${ae}.v_${Le}${ne});
    let lmn = ${ie.min("min(min(f.x, f.y), min(f.z, f.w))")};
    let lmx = ${ie.max("max(max(f.x, f.y), max(f.z, f.w))")};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${Je}
    ep_mv_${Te} = select(ep_mv_${Te}, vec4<f32>(0.0, 0.0, lmn, sp), slane == ${Ge}u);
  }
`:`  {
    let f = vec4<f32>(${ae}.v_${Le}${ne});
    let ls = ${ie.add("f.x + f.y + f.z + f.w")};
    let lq = ${ie.add("dot(f, f)")};
    let lmn = ${ie.min("min(min(f.x, f.y), min(f.z, f.w))")};
    let lmx = ${ie.max("max(max(f.x, f.y), max(f.z, f.w))")};
    let sp = lmx - lmn;
    let inv = select(0.0, 1.0 / sp, sp > 1e-7);
${Je}
    ep_mv_${Te} = select(ep_mv_${Te}, vec4<f32>(ls, lq, lmn, sp), slane == ${Ge}u);
  }
`});for(let Le=0;Le<ze;Le++){const Pe=q+Le*32,Te=Math.min(32,Ie-Le*32);We+=`  if (slane < ${Te}u) {
    let ep_c = ${Pe}u + slane;
    mom[${se} + (${N}) * ${t}u + ep_c] = ep_mv_${Le};
    ${xe?`mom[${b}u + (row_idx * 2u + sg) * ${t}u + ep_c] = ep_mv_${Le};`:""}
  }
`}return We}}}if(L&&l==="sg_small")return{decls:Ar({V4:w,sw:ne,norm:i,writeMomFn:`fn write_mom(c_out : u32, mv : vec4<f32>, mom_off : u32, main_off : u32, also_main : bool) {
  mom[mom_off + c_out] = mv;
  if (also_main) {
    mom[main_off + c_out] = mv;
  }
}
`,momParams:"mom_off : u32, main_off : u32, also_main : bool",momArgs:"mom_off, main_off, also_main"}),entryArgs:`,
             @builtin(subgroup_size) sg_size : u32,
             @builtin(subgroup_invocation_id) sg_id : u32`,localHeader:`  let h = lid.y * 2u + sg;
`,emit:({accVar:q,cStart:ee,cEnd:N,hrExpr:Ae,storeMode:se,momOffExpr:xe,alsoWriteMomMain:he=!1,writeY8Expr:Ie="true"})=>{const ze=N-ee,qe=Math.ceil(ze/32),We=Ie==="true",Le=`${xe} + (${Ae}) * ${t}u`,Pe=he?`${b}u + (row_idx * 2u + sg) * ${t}u`:"0u";let Te=`  let ep_mom_off = ${Le};
  let ep_main_off = ${Pe};
`;Te+=ft(qe,Ge=>`  var ep_mv_${Ge} = vec4<f32>(0.0);
`),We||(Te+=`  let ep_write_y8 = ${Ie};
`);for(let Ge=0;Ge<ze;Ge+=4){const Ee=ee+Ge,Je=Math.floor(Ge/32),Lt=Ge&31,wt=`      ${A(se,Ee,"qw.x")}
      ${A(se,Ee+1,"qw.y")}
      ${A(se,Ee+2,"qw.z")}
      ${A(se,Ee+3,"qw.w")}`,ct=We?wt.replace(/^ {6}/gm,"    "):`    if (ep_write_y8) {
${wt}
    }`;Te+=`  {
    let qw = reduce_pack4_sg(${q}.v_${Ge}, ${q}.v_${Ge+1}, ${q}.v_${Ge+2}, ${q}.v_${Ge+3}, h, slane, sg_size, sg_id, ${Ee}u, ${Lt}u, &ep_mv_${Je}, ep_mom_off, ep_main_off, ${he});
${ct}
  }
`}for(let Ge=0;Ge<qe;Ge++){const Ee=ee+Ge*32,Je=Math.min(32,ze-Ge*32);Te+=`  if (sg_size == 32u && slane < ${Je}u) {
    write_mom(${Ee}u + slane, ep_mv_${Ge}, ep_mom_off, ep_main_off, ${he});
  }
`}return Te}};const K=`    let c_out = c_base + slane;
    mom[mom_off + c_out] = mv;
    if (also_main) {
      mom[main_off + c_out] = mv;
    }`;if(i==="none"&&u){const ie=ft(31,q=>`    {
      let m = sh_mm[rb + ${q+1}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f16>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm16(a : vec4<f16>) -> vec2<f16> {
  return vec2<f16>(min(min(a.x, a.y), min(a.z, a.w)), max(max(a.x, a.y), max(a.z, a.w)));
}
fn reduce_pack4(
  a0 : ${w}, a1 : ${w}, a2 : ${w}, a3 : ${w},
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
${ie}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, fmn, sp);
${K}
  }
  workgroupBarrier();
  let f0 = vec4<f32>(a0${ne});
  let f1 = vec4<f32>(a1${ne});
  let f2 = vec4<f32>(a2${ne});
  let f3 = vec4<f32>(a3${ne});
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
`,emit:({accVar:q,cStart:ee,cEnd:N,hrExpr:Ae,storeMode:se,momOffExpr:xe,alsoWriteMomMain:he=!1,writeY8Expr:Ie="true"})=>{const ze=`${xe} + (${Ae}) * ${t}u`,qe=he?`${b}u + (row_idx * 2u + sg) * ${t}u`:"0u";let We=`  let ep_mom_off = ${ze};
  let ep_main_off = ${qe};
`;for(let Le=0;Le<N-ee;Le+=4){const Pe=ee+Le;We+=`  {
    let qw = reduce_pack4(${q}.v_${Le}, ${q}.v_${Le+1}, ${q}.v_${Le+2}, ${q}.v_${Le+3}, h, slane, ${Pe}u, ep_mom_off, ep_main_off, ${he});
    if (${Ie}) {
      ${A(se,Pe,"qw.x")}
      ${A(se,Pe+1,"qw.y")}
      ${A(se,Pe+2,"qw.z")}
      ${A(se,Pe+3,"qw.w")}
    }
  }
`}return We}}}if(i==="none"){const ie=ft(32,q=>`    {
      let m = sh_mm[rb + ${q}u];
      rmn = min(rmn, m.x);
      rmx = max(rmx, m.y);
    }
`);return{decls:`var<workgroup> sh_mm  : array<vec2<f32>, 1024>;
var<workgroup> sh_res : array<vec2<f32>, 32>;
fn vec_mm(f : vec4<f32>) -> vec2<f32> {
  return vec2<f32>(min(min(f.x, f.y), min(f.z, f.w)), max(max(f.x, f.y), max(f.z, f.w)));
}
fn reduce_pack4(
  a0 : ${w}, a1 : ${w}, a2 : ${w}, a3 : ${w},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${ne});
  let f1 = vec4<f32>(a1${ne});
  let f2 = vec4<f32>(a2${ne});
  let f3 = vec4<f32>(a3${ne});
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
${ie}    let sp = rmx - rmn;
    sh_res[h * 4u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(0.0, 0.0, rmn, sp);
${K}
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
`,emit:({accVar:q,cStart:ee,cEnd:N,hrExpr:Ae,storeMode:se,momOffExpr:xe,alsoWriteMomMain:he=!1,writeY8Expr:Ie="true"})=>{const ze=`${xe} + (${Ae}) * ${t}u`,qe=he?`${b}u + (row_idx * 2u + sg) * ${t}u`:"0u";let We=`  let ep_mom_off = ${ze};
  let ep_main_off = ${qe};
`;for(let Le=0;Le<N-ee;Le+=4){const Pe=ee+Le;We+=`  {
    let qw = reduce_pack4(${q}.v_${Le}, ${q}.v_${Le+1}, ${q}.v_${Le+2}, ${q}.v_${Le+3}, h, slane, ${Pe}u, ep_mom_off, ep_main_off, ${he});
    if (${Ie}) {
      ${A(se,Pe,"qw.x")}
      ${A(se,Pe+1,"qw.y")}
      ${A(se,Pe+2,"qw.z")}
      ${A(se,Pe+3,"qw.w")}
    }
  }
`}return We}}}if(u){const ie=ft(31,q=>{const ee=q+1;return`    {
      let s = sh_sq[rb + ${ee}u];
      let m = sh_mm[rb + ${ee}u];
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
  a0 : ${w}, a1 : ${w}, a2 : ${w}, a3 : ${w},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec4<u32> {
  let f0 = vec4<f32>(a0${ne});
  let f1 = vec4<f32>(a1${ne});
  let f2 = vec4<f32>(a2${ne});
  let f3 = vec4<f32>(a3${ne});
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
${ie}    let fmn = f32(rmn);
    let sp = f32(rmx) - fmn;
    sh_res[h * 4u + slane] = vec2<f32>(fmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, fmn, sp);
${K}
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
`,emit:({accVar:q,cStart:ee,cEnd:N,hrExpr:Ae,storeMode:se,momOffExpr:xe,alsoWriteMomMain:he=!1,writeY8Expr:Ie="true"})=>{const ze=`${xe} + (${Ae}) * ${t}u`,qe=he?`${b}u + (row_idx * 2u + sg) * ${t}u`:"0u";let We=`  let ep_mom_off = ${ze};
  let ep_main_off = ${qe};
`;for(let Le=0;Le<N-ee;Le+=4){const Pe=ee+Le;We+=`  {
    let qw = reduce_pack4(${q}.v_${Le}, ${q}.v_${Le+1}, ${q}.v_${Le+2}, ${q}.v_${Le+3}, h, slane, ${Pe}u, ep_mom_off, ep_main_off, ${he});
    if (${Ie}) {
      ${A(se,Pe,"qw.x")}
      ${A(se,Pe+1,"qw.y")}
      ${A(se,Pe+2,"qw.z")}
      ${A(se,Pe+3,"qw.w")}
    }
  }
`}return We}}}const G=ft(32,ie=>`    {
      let s = sh_sq[rb + ${ie}u];
      let m = sh_mm[rb + ${ie}u];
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
  a0 : ${w}, a1 : ${w},
  h : u32, slane : u32, c_base : u32, mom_off : u32, main_off : u32, also_main : bool
) -> vec2<u32> {
  let f0 = vec4<f32>(a0${ne});
  let f1 = vec4<f32>(a1${ne});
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
${G}    let sp = rmx - rmn;
    sh_res[h * 2u + slane] = vec2<f32>(rmn, select(0.0, 1.0 / sp, sp > 1e-7));
    let mv = vec4<f32>(rs, rq, rmn, sp);
${K}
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
`,emit:({accVar:ie,cStart:ae,cEnd:q,hrExpr:ee,storeMode:N,momOffExpr:Ae,alsoWriteMomMain:se=!1,writeY8Expr:xe="true"})=>{const he=`${Ae} + (${ee}) * ${t}u`,Ie=se?`${b}u + (row_idx * 2u + sg) * ${t}u`:"0u";let ze=`  let ep_mom_off = ${he};
  let ep_main_off = ${Ie};
`;for(let qe=0;qe<q-ae;qe+=2){const We=ae+qe;ze+=`  {
    let qw = reduce_pack2(${ie}.v_${qe}, ${ie}.v_${qe+1}, h, slane, ${We}u, ep_mom_off, ep_main_off, ${se});
    if (${xe}) {
      ${A(N,We,"qw.x")}
      ${A(N,We+1,"qw.y")}
    }
  }
`}return ze}}},O=()=>`
@group(0) @binding(0) var<storage, read_write> act0 : array<u32>;
@group(0) @binding(1) var<storage, read_write> act1 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act2 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act3 : array<u32>;
@compute @workgroup_size(${_t}, 1, 1)
fn main(@builtin(local_invocation_id) lid : vec3<u32>,
        @builtin(workgroup_id) wid : vec3<u32>) {
  let row_base = (wid.z * 256u + wid.y) * ${g}u + lid.x;
  let val = ${C.uZeroWord}u;
  for (var c : u32 = 0u; c < ${d}u; c = c + 1u) {
    let idx = row_base + c * ${_t}u;
    act0[idx] = val;
    act1[idx] = val;
    act2[idx] = val;
    act3[idx] = val;
  }
}`,T=a[0],F=!u&&t>=16,D=()=>{const Y=W(!1),ne=(q,ee)=>{const N=q/4,Ae=ee/4;return ft(Ae-N,se=>{const xe=N+se,he=xe*4;return`          {
            let w0 = w16_4[wb + ${xe}u];
            let w1 = w16_4[wb + ${p+xe}u];
            let w2 = w16_4[wb + ${2*p+xe}u];
            a_${he}     = fma(vn, ${w}(w0.x), fma(vc, ${w}(w1.x), fma(vp, ${w}(w2.x), a_${he})));
            a_${he+1} = fma(vn, ${w}(w0.y), fma(vc, ${w}(w1.y), fma(vp, ${w}(w2.y), a_${he+1})));
            a_${he+2} = fma(vn, ${w}(w0.z), fma(vc, ${w}(w1.z), fma(vp, ${w}(w2.z), a_${he+2})));
            a_${he+3} = fma(vn, ${w}(w0.w), fma(vc, ${w}(w1.w), fma(vp, ${w}(w2.w), a_${he+3})));
          }
`})},A=Math.floor(T/4),K=T%4;let G="";K===0?G=`
        let vn = inp_4[base - ${A}u];
        let vc = inp_4[base];
        let vp = inp_4[base + ${A}u];`:A===0&&K===1?G=`
        let vL = inp_4[base - 1u];
        let vc = inp_4[base];
        let vR = inp_4[base + 1u];
        let vn = ${w}(vL.w, vc.xyz);
        let vp = ${w}(vc.yzw, vR.x);`:K===1?G=`
        let vL = inp_4[base - ${A+1}u];
        let vN = inp_4[base - ${A}u];
        let vc = inp_4[base];
        let vP = inp_4[base + ${A}u];
        let vR = inp_4[base + ${A+1}u];
        let vn = ${w}(vL.w, vN.xyz);
        let vp = ${w}(vP.yzw, vR.x);`:K===2?G=`
        let vL = inp_4[base - ${A+1}u];
        let vN = ${A===0?"inp_4[base]":`inp_4[base - ${A}u]`};
        let vc = ${A===0?"vN":"inp_4[base]"};
        let vP = ${A===0?"vN":`inp_4[base + ${A}u]`};
        let vR = inp_4[base + ${A+1}u];
        let vn = ${w}(vL.zw, vN.xy);
        let vp = ${w}(vP.zw, vR.xy);`:G=`
        let vL = inp_4[base - ${A+1}u];
        let vN = ${A===0?"inp_4[base]":`inp_4[base - ${A}u]`};
        let vc = ${A===0?"vN":"inp_4[base]"};
        let vP = ${A===0?"vN":`inp_4[base + ${A}u]`};
        let vR = inp_4[base + ${A+1}u];
        let vn = ${w}(vL.yzw, vN.x);
        let vp = ${w}(vP.w, vR.xyz);`;const re=(q,ee,N,Ae)=>{const se=Ae-N,xe=ft(se,ze=>`  v_${ze} : ${w},
`),he=ft(se,ze=>{const qe=N+ze;if(i==="none"){const We=3*t+qe;return`  var a_${qe} = ${w}(${Q}(qmeta_u[${We>>>2}u][${We&3}u]));
`}return`  var a_${qe} = ${w}(0.0${oe});
`}),Ie=Array.from({length:se},(ze,qe)=>`a_${N+qe}`).join(", ");return`struct ${ee} {
${xe}};
fn ${q}(y : i32, z : i32, x_pad : u32) -> ${ee} {
${he}  var tap_yz : u32 = 0u;
  for (var dz : i32 = -1; dz <= 1; dz = dz + 1) {
    let sz = z + dz * ${T};
    for (var dy : i32 = -1; dy <= 1; dy = dy + 1) {
      let sy = y + dy * ${T};
      if ((u32(sz) | u32(sy)) < 256u) {
        let base = (u32(sz) * 256u + u32(sy)) * ${_t}u + x_pad;
${G}
        let wb = tap_yz * ${3*p}u;
${ne(N,Ae)}
      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${ee}(${Ie});
}
`},ie=(q,ee,N,Ae,se)=>{const xe=se?`  let y = i32(p0.bg_y0 + lid.y);
  let z = i32(p0.bg_z0);`:`  var y : i32;
  var z : i32;
  if (p0.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(wid.z);
  } else {
    let pk = strips0_u[wid.z >> 2u][wid.z & 3u];
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`,he=se?"lid.y * 2u + sg":"row_idx * 2u + sg",Ie=se?`${S}u`:`${b}u`,ze=se?`  let s_bg_base = (${v}u + lid.y) * ${k}u + lid.x;`:`  let row_idx = u32(z) * 256u + u32(y);
  let use_act = u32(z) < 192u;
  let a_row_base = row_idx * ${g}u + x_pad;
  let s_row_base = ((u32(z) & 63u) * 256u + u32(y)) * ${k}u + lid.x;`;return`
@compute @workgroup_size(256, 1, 1)
fn ${q}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${Y.entryArgs||""}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let sg = lid.x >> 5u;
  let slane = lid.x & 31u;
${Y.localHeader}  let x_pad = lid.x + ${en}u;
${xe}
  let acc = ${ee}(y, z, x_pad);
${ze}
${Y.emit({accVar:"acc",cStart:N,cEnd:Ae,hrExpr:he,storeMode:se?"stage_bg":"conv0_split",momOffExpr:Ie})}}`},ae=F?re("run_conv0_lo","Conv0AccLo",0,f)+re("run_conv0_hi","Conv0AccHi",f,t)+ie("main_lo","run_conv0_lo",0,f,!1)+ie("main_hi","run_conv0_hi",f,t,!1)+ie("main_bg_lo","run_conv0_lo",0,f,!0)+ie("main_bg_hi","run_conv0_hi",f,t,!0):re("run_conv0","Conv0Acc",0,t)+ie("main","run_conv0",0,t,!1)+ie("main_bg","run_conv0",0,t,!0);return`${z}${j}
struct Params0 {
  is_full : u32,
  bg_y0 : u32,
  bg_z0 : u32,
  pad0 : u32,
};
@group(0) @binding(0) var<storage, read> inp_4 : array<${w}>;
@group(0) @binding(1) var<storage, read_write> act8_0 : array<u32>;
@group(0) @binding(2) var<storage, read_write> act8_1 : array<u32>;
@group(0) @binding(3) var<storage, read_write> act8_2 : array<u32>;
@group(0) @binding(4) var<storage, read_write> act8_3 : array<u32>;
@group(0) @binding(5) var<storage, read_write> stage : array<u32>;
@group(0) @binding(6) var<storage, read> w16_4 : array<${w}>;
@group(0) @binding(7) var<storage, read_write> mom : array<vec4<f32>>;
@group(0) @binding(8) var<uniform> qmeta_u : array<vec4<f32>, ${t}>;
@group(0) @binding(9) var<uniform> strips0_u : array<vec4<u32>, 4096>;
@group(0) @binding(10) var<uniform> p0 : Params0;
${Y.decls}${ae}`},J=()=>`${z}
${Nn(r)}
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
@group(0) @binding(0) var<storage, read> w16_4 : array<${w}>;
@group(0) @binding(1) var<storage, read> qmeta : array<f32>;
@group(0) @binding(2) var<storage, read_write> mom : array<vec4<f32>>;
@group(0) @binding(3) var<storage, read_write> w_eff : array<${w}>;
@group(0) @binding(4) var<storage, read> main_strips : array<u32>;
@group(0) @binding(5) var<uniform> pp : PrepParams;

${i==="gn"?`var<workgroup> fin_s  : array<f32, 256>;
var<workgroup> fin_q  : array<f32, 256>;
var<workgroup> fin_es : array<f32, 256>;
var<workgroup> fin_eq : array<f32, 256>;
`:""}var<workgroup> fin_mn : array<f32, 256>;
var<workgroup> fin_mx : array<f32, 256>;

@compute @workgroup_size(256, 1, 1)
fn moments_finish(@builtin(local_invocation_index) lid : u32,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let c = wid.x;
${i==="gn"?`  var s : f32 = 0.0;
  var q : f32 = 0.0;
  var es : f32 = 0.0;
  var eq : f32 = 0.0;
`:""}  var mn : f32 = 3.0e38;
  var mx : f32 = -3.0e38;
  if (pp.is_full != 0u) {
    for (var hr : u32 = lid; hr < ${Zn}u; hr = hr + 256u) {
      let v = mom[${b}u + hr * ${t}u + c];
${i==="gn"?`      s  += v.x;
      q  += v.y;
`:""}      mn  = min(mn, v.z);
      mx  = max(mx, v.z + v.w);
    }
  } else {
    for (var si : u32 = lid; si < pp.n_main_strips; si = si + 256u) {
      let pk = main_strips[si];
      let base_hr = ((pk >> 8u) * 256u + (pk & 255u) * 4u) * 2u;
      for (var h : u32 = 0u; h < 8u; h = h + 1u) {
        let v = mom[${b}u + (base_hr + h) * ${t}u + c];
${i==="gn"?`        s  += v.x;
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
        let v = mom[${S}u + e * ${t}u + c];
${i==="gn"?`        es += v.x;
        eq += v.y;
`:""}        mn  = min(mn, v.z);
        mx  = max(mx, v.z + v.w);
      }
    }
  }
${i==="gn"?`  fin_s[lid]  = s;
  fin_q[lid]  = q;
  fin_es[lid] = es;
  fin_eq[lid] = eq;
`:""}  fin_mn[lid] = mn;
  fin_mx[lid] = mx;
  workgroupBarrier();
  for (var stride : u32 = 128u; stride > 0u; stride = stride >> 1u) {
    if (lid < stride) {
${i==="gn"?`      fin_s[lid]  += fin_s[lid + stride];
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
${i==="gn"?`    let total_s = fin_s[0] + pp.ext_weight * fin_es[0];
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
    ${r==="gelu_tanh"?`
    let qs = select(max(vmax / 248.0, 0.1705 / 7.0), 1.0, c >= ${n}u);
    `:r==="relu"?`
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
    q_ref = max(q_ref, ${B.toFixed(1)} * qs);
  }
  ${i==="none"?"q_ref = 1.0;":""}
  if (lid == 0u) {
    mom[${t*2}u] = vec4<f32>(q_ref, 0.0, 0.0, 0.0);
  }
  let scale_num = ${B.toFixed(1)} / q_ref;
  for (var idx : u32 = lid; idx < ${x}u; idx = idx + 256u) {
    let ic = (idx / ${3*p}u) % ${t}u;
    let qs = mom[ic * 2u].z;
    w_eff[idx] = w16_4[pp.next_w_vec4_off + idx] * ${Q}(qs * scale_num);
  }
  if (lid < ${p}u) {
    ${i==="none"?`
    let mb = pp.next_meta_off + ${3*t}u + lid * 4u;
    w_eff[${P}u + lid] = ${w}(${Q}(qmeta[mb]), ${Q}(qmeta[mb + 1u]), ${Q}(qmeta[mb + 2u]), ${Q}(qmeta[mb + 3u]));
    `:`
    w_eff[${P}u + lid] = ${w}(0.0${oe});
    `}
  }
}`,te=()=>`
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
  let x_pad = x4 + ${en}u;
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
  let a_base = (z * 256u + y) * ${g}u + x_pad;
  let s_base = ((z & 63u) * 256u + y) * ${k}u + x4;
  for (var c : u32 = 0u; c < ${d}u; c = c + 1u) {
    let a_off = a_base + c * ${_t}u;
    act8_0[a_off] = stage[s_base + c * ${St}u];
    act8_1[a_off] = stage[s_base + (${d}u + c) * ${St}u];
    act8_2[a_off] = stage[s_base + (${2*d}u + c) * ${St}u];
    act8_3[a_off] = stage[s_base + (${3*d}u + c) * ${St}u];
  }
}`,H=(Y,ne)=>{const A=Y*d;return`
  for (var cl : u32 = 0u; cl < ${d}u; cl = cl + 1u) {
    let c = ${A}u + cl;
    let inv_qs = mom[c * 2u].w;
    let st = mom[c * 2u + 1u];
    let rm = mom[mom_base + c];
    let q_word = ${ne?`stage[s_bg_base + c * ${St}u]`:`select(stage[s_base + c * ${St}u], act8_${Y}[a_base + cl * ${_t}u], use_act)`};
    let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
    let a = vec4<f32>(
      act(yv.x * st.x + st.y),
      act(yv.y * st.x + st.y),
      act(yv.z * st.x + st.y),
      act(yv.w * st.x + st.y)
    );
    act8_${Y}[a_base + cl * ${_t}u] = pack4x8unorm((a * inv_qs + vec4<f32>(${C.zeroBin.toFixed(1)})) * (1.0 / 255.0));
  }`},ue=()=>`${Nn(r)}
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
  let x_pad = x4 + ${en}u;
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
  let a_base = row_idx * ${g}u + x_pad;
  let s_base = ((z & 63u) * 256u + y) * ${k}u + x4;
  let mom_base = ${b}u + (row_idx * 2u + sg) * ${t}u;
${ft(4,Y=>H(Y,!1))}
}

@compute @workgroup_size(64, 4, 1)
fn norm_halo_fill(@builtin(local_invocation_id) lid : vec3<u32>,
                  @builtin(workgroup_id) wid : vec3<u32>) {
  let idx = wid.y * 4u + lid.y;
  if (idx >= np.n_halo) { return; }
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let x_pad = x4 + ${en}u;
  let s_bg_base = ${v}u * ${k}u + x4;
  let mom_base = ${S}u + sg * ${t}u;
  let dst_row = norm_aux[np.halo_off + idx];
  let a_base = dst_row * ${g}u + x_pad;
${ft(4,Y=>H(Y,!0))}
}`,_e=()=>{const Y=!u&&t>=16,ne=W(u),A=(N,Ae)=>u?`
          let ${N} = vec4<f16>(vec2<f16>(unpack2x16float(((${Ae} & 0x00FF00FFu) << 2u) | 0x3C003C00u)), vec2<f16>(unpack2x16float(((${Ae} >> 6u) & 0x03FC03FCu) | 0x3C003C00u))) - vec4<f16>(${C.sterbenzSub});`:`
          let ${N} = unpack4x8unorm(${Ae}) - vec4<f32>(${C.uZeroFloat});`,K=N=>`
          let uL = ${N}[base - off0];
          let uN = ${N}[base - off1];
          let uC = ${N}[base];
          let uP = ${N}[base + off1];
          let uR = ${N}[base + off0];
          let u_neg = (uL >> sh_l) | (uN << sh_r);
          let u_pos = (uP >> sh_r) | (uR << sh_l);`+A("vn","u_neg")+A("vc","uC")+A("vp","u_pos"),G=(N,Ae)=>{const se=N/4,xe=Ae/4;if(R){const he=p/2,Ie=p;let ze="";for(let qe=se;qe<xe;qe+=2){const We=qe*4,Le=qe/2;ze+=`          {
            let wp0 = w_eff_u[wbu + ${Le}u];
            let wp1 = w_eff_u[wbu + ${he+Le}u];
            let wp2 = w_eff_u[wbu + ${Ie+Le}u];
            let w0a = u4_lo(wp0);
            let w0b = u4_hi(wp0);
            let w1a = u4_lo(wp1);
            let w1b = u4_hi(wp1);
            let w2a = u4_lo(wp2);
            let w2b = u4_hi(wp2);
            a_${We}     = fma(vn, vec4<f16>(w0a.x), fma(vc, vec4<f16>(w1a.x), fma(vp, vec4<f16>(w2a.x), a_${We})));
            a_${We+1} = fma(vn, vec4<f16>(w0a.y), fma(vc, vec4<f16>(w1a.y), fma(vp, vec4<f16>(w2a.y), a_${We+1})));
            a_${We+2} = fma(vn, vec4<f16>(w0a.z), fma(vc, vec4<f16>(w1a.z), fma(vp, vec4<f16>(w2a.z), a_${We+2})));
            a_${We+3} = fma(vn, vec4<f16>(w0a.w), fma(vc, vec4<f16>(w1a.w), fma(vp, vec4<f16>(w2a.w), a_${We+3})));
            a_${We+4} = fma(vn, vec4<f16>(w0b.x), fma(vc, vec4<f16>(w1b.x), fma(vp, vec4<f16>(w2b.x), a_${We+4})));
            a_${We+5} = fma(vn, vec4<f16>(w0b.y), fma(vc, vec4<f16>(w1b.y), fma(vp, vec4<f16>(w2b.y), a_${We+5})));
            a_${We+6} = fma(vn, vec4<f16>(w0b.z), fma(vc, vec4<f16>(w1b.z), fma(vp, vec4<f16>(w2b.z), a_${We+6})));
            a_${We+7} = fma(vn, vec4<f16>(w0b.w), fma(vc, vec4<f16>(w1b.w), fma(vp, vec4<f16>(w2b.w), a_${We+7})));
          }
`}return ze}return ft(xe-se,he=>{const Ie=se+he,ze=Ie*4;return`          {
            let w0 = w_eff[wb + ${Ie}u];
            let w1 = w_eff[wb + ${p+Ie}u];
            let w2 = w_eff[wb + ${2*p+Ie}u];
            a_${ze}     = fma(vn, ${w}(w0.x), fma(vc, ${w}(w1.x), fma(vp, ${w}(w2.x), a_${ze})));
            a_${ze+1} = fma(vn, ${w}(w0.y), fma(vc, ${w}(w1.y), fma(vp, ${w}(w2.y), a_${ze+1})));
            a_${ze+2} = fma(vn, ${w}(w0.z), fma(vc, ${w}(w1.z), fma(vp, ${w}(w2.z), a_${ze+2})));
            a_${ze+3} = fma(vn, ${w}(w0.w), fma(vc, ${w}(w1.w), fma(vp, ${w}(w2.w), a_${ze+3})));
          }
`})},re=(N,Ae,se)=>{const xe=N*d,he=`(${d}u + cp.pad0)`;return R?`        for (var ic : u32 = 0u; ic < ${he}; ic = ic + 1u) {
          let base = row_off + ic * ${_t}u;
${K(`act8_${N}`)}
          let wbu = wbu_tap + ${xe?`(${xe}u + ic)`:"ic"} * ${3*p/2}u;
${G(Ae,se)}
        }
`:`        for (var ic : u32 = 0u; ic < ${he}; ic = ic + 1u) {
          let base = row_off + ic * ${_t}u;
${K(`act8_${N}`)}
          let wb = wb_tap + ${xe?`(${xe}u + ic)`:"ic"} * ${3*p}u;
${G(Ae,se)}
        }
`},ie=(N,Ae,se,xe)=>{const he=xe-se,Ie=ft(he,Le=>`  v_${Le} : ${w},
`),ze=ft(he,Le=>{const Pe=se+Le;if(i==="none"){const Te=Pe>>>2,Ge=["x","y","z","w"][Pe&3];if(R){const Ee=P+Te>>>1,Je=P+Te&1?"u4_hi":"u4_lo";return`  var a_${Pe} = ${w}(${Je}(w_eff_u[${Ee}u]).${Ge});
`}return`  var a_${Pe} = ${w}(w_eff[${P+Te}u].${Ge});
`}return`  var a_${Pe} = ${w}(0.0${oe});
`}),qe=R?`        let wbu_tap = tap_yz * ${t*3*p/2}u;
`:`        let wb_tap = tap_yz * ${t*3*p}u;
`,We=Array.from({length:he},(Le,Pe)=>`a_${se+Pe}`).join(", ");return`struct ${Ae} {
${Ie}};
fn ${N}(y : i32, z : i32, x_pad : u32, dp : u32) -> ${Ae} {
${ze}  let d_step = i32(dp & 63u);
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
        let row_off = (u32(sz) * 256u + u32(sy)) * ${g}u + x_pad;
${qe}${ft(4,Le=>re(Le,se,xe))}      }
      tap_yz = tap_yz + 1u;
    }
  }
  return ${Ae}(${We});
}
`},ae=(N,Ae,se,xe,he)=>{let Ie="";he==="bg"?Ie=`
  let y = i32(cp.bg_y0 + lid.y);
  let z = i32(cp.bg_z0);`:he==="ext"?Ie=`
  let pk_full = strips[cp.ext_off + wid.z];
  let ext_orig = pk_full >> 16u;
  let pk = pk_full & 0xFFFFu;
  let y = i32((pk & 255u) * 4u + lid.y);
  let z = i32(pk >> 8u);`:Ie=`
  var y : i32;
  var z : i32;
  if (cp.is_full != 0u) {
    y = i32(wid.y * 4u + lid.y);
    z = i32(cp.z_start + wid.z);
  } else {
    let pk = strips[cp.strip_off + wid.z] & 0xFFFFu;
    y = i32((pk & 255u) * 4u + lid.y);
    z = i32(pk >> 8u);
  }`;const ze=he==="bg"?"lid.y * 2u + sg":he==="ext"?"ext_orig * 8u + lid.y * 2u + sg":"row_idx * 2u + sg",qe=he==="main"?`${b}u`:`${S}u`,We=he==="bg"?"stage_bg":"stage",Le=he==="main"?"true":"(((dp >> 24u) & 1u) != 0u)",Pe=he==="bg"?`  let row_idx = u32(z) * 256u + u32(y);
  let s_bg_base = (${v}u + lid.y) * ${k}u + x4;`:`  let row_idx = u32(z) * 256u + u32(y);
  let s_row_base = ((u32(z) & 63u) * 256u + u32(y)) * ${k}u + x4;`;return`
@compute @workgroup_size(256, 1, 1)
fn ${N}(@builtin(local_invocation_index) lidx : u32,
             @builtin(workgroup_id) wid : vec3<u32>${ne.entryArgs||""}) {
  let lid = vec3<u32>(lidx & 63u, lidx >> 6u, 0u);
  let x4 = lid.x;
  let sg = x4 >> 5u;
  let slane = x4 & 31u;
${ne.localHeader}  let x_pad = x4 + ${en}u;
${Ie}
  let dp = cp.d_pack;
  let acc = ${Ae}(y, z, x_pad, dp);
${Pe}
${ne.emit({accVar:"acc",cStart:se,cEnd:xe,hrExpr:ze,storeMode:We,momOffExpr:qe,alsoWriteMomMain:he!=="main",writeY8Expr:Le})}}`},q=Y?ie("run_conv_lo","ConvAccLo",0,f)+ie("run_conv_hi","ConvAccHi",f,t)+ae("main_lo","run_conv_lo",0,f,"main")+ae("main_hi","run_conv_hi",f,t,"main")+ae("main_ext_lo","run_conv_lo",0,f,"ext")+ae("main_ext_hi","run_conv_hi",f,t,"ext")+ae("main_bg_lo","run_conv_lo",0,f,"bg")+ae("main_bg_hi","run_conv_hi",f,t,"bg"):ie("run_conv","ConvAcc",0,t)+ae("main","run_conv",0,t,"main")+ae("main_ext","run_conv",0,t,"ext")+ae("main_bg","run_conv",0,t,"bg"),ee=R?`fn u4_lo(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.x)), vec2<f16>(unpack2x16float(u.y)));
}
fn u4_hi(u : vec4<u32>) -> vec4<f16> {
  return vec4<f16>(vec2<f16>(unpack2x16float(u.z)), vec2<f16>(unpack2x16float(u.w)));
}
@group(0) @binding(6) var<uniform> w_eff_u : array<vec4<u32>, ${Math.ceil($/2)}>;`:`@group(0) @binding(6) var<storage, read> w_eff : array<${w}>;`;return`${z}${j}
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
${ee}
@group(0) @binding(7) var<storage, read> strips : array<u32>;
@group(0) @binding(8) var<uniform> cp : BandConvParams;
${ne.decls}${q}`},de=Y=>{const ne=Y*d;return`
  for (var cl : u32 = 0u; cl < ${d}u; cl = cl + 1u) {
    let c = ${ne}u + cl;
    if (c < ${n}u) {
      let st = mom[c * 2u + 1u];
      let rm = mom[mom_base + c];
      let q_word = select(stage[s_base + c * ${St}u], act8_${Y}[a_base + cl * ${_t}u], use_act);
      let yv = unpack4x8unorm(q_word) * rm.w + vec4<f32>(rm.z);
      let fv = vec4<f32>(
        act(yv.x * st.x + st.y),
        act(yv.y * st.x + st.y),
        act(yv.z * st.x + st.y),
        act(yv.w * st.x + st.y)
      );
      feat[c] = ${w}(fv);
    }
  }`};return{initActWgsl:O,conv0Wgsl:D,prepWgsl:J,flushWgsl:te,normWgsl:ue,convWgsl:_e,clsWgsl:()=>`${z}
${Nn(r)}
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
@group(0) @binding(5) var<storage, read> w16_4 : array<${w}>;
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
  let a_base = row_idx * ${g}u + x4 + ${en}u;
  let s_base = ((z & 63u) * 256u + y) * ${k}u + x4;
  let mom_base = ${b}u + (row_idx * 2u + sg) * ${t}u;

  var feat : array<${w}, ${n}>;
${ft(4,Y=>de(Y))}

  let w_cls = cp.w_vec4_off;
  let b_vec4 = cp.bias_off >> 2u;
${Mr({chan:n,clsK4:o,nclass:s,V4:w,suf:oe,readBiasStmt:"    let bv = qmeta_u[b_vec4 + k4];",biasExpr:Y=>`bv.${["x","y","z","w"][Y]}`,probCfg:m})}
}`,qmetaVec4Len:h,numConvs:c,totalWEffVec4s:$,useUniformWeff:R,csQ:d,halfPass0:F,halfPassConv:!u&&t>=16}}function Ui(e,t,n,s,o,a,r,i){return Fe(this,null,function*(){var Pt,Tt;const u=E*E*E,l=r?u*4:u,c=t.dilations.length,m=t.cs/4,d=E*E*m*_t*4,p=(64*E+4)*t.cs*St*4,v=(t.cs*2+4+(Zn+ur)*t.cs)*16,k=e.limits||{},_=Math.min((Pt=k.maxStorageBufferBindingSize)!=null?Pt:1/0,(Tt=k.maxBufferSize)!=null?Tt:1/0);if(d>_||p>_||v>_||l>_){const et=Math.ceil(Math.max(d,p,v,l)/1048576);throw new Error(`meshnet_fast_v4: LowMem128 max buffer (${et} MiB) exceeds device limit (${_>>>20} MiB)`)}const b=io({cs:t.cs,chan:t.chan,nclass:t.nclass,clsK4:n.clsK4,dilations:t.dilations,activation:t.activation,norm:t.norm,hasF16:s,subgroupMode:o,numConvs:c,probCfg:r});console.log(`[WebGPU-V4-128M] ${t.chan}ch(cs=${t.cs})/${t.nclass}cls (${c} convs, ${t.activation}, norm=${t.norm}${r?", prob=3":""}) | ${s?"f16+sterbenz":"f32"} | ${Ts(o)} | ZYCX-4Q+64slice | maxBuf=${(Math.max(d,p,v,l)/1048576).toFixed(1)} MiB`);const S=GPUBufferUsage.STORAGE,M=GPUBufferUsage.UNIFORM,h=GPUBufferUsage.COPY_DST,x=GPUBufferUsage.COPY_SRC,P=E*E*xn,$=P*(s?2:4),R=s?Math.ceil(b.totalWEffVec4s/2)*16:b.totalWEffVec4s*16,C=!!(r&&d>=l),z=`128|${t.cs}|${s?1:0}|${l}|${C?1:0}`,L=hr(e,z,()=>{const et=[],Oe=cs(e,et),Ke=Oe.alloc,lt={inpBuf:Ke($,S|h|x),act8_0:Ke(d,S|h|x),act8_1:Ke(d,S|h|x),act8_2:Ke(d,S|h|x),act8_3:Ke(d,S|h|x),stageBuf:Ke(p,S),momBuf:Ke(v,S),labels8Buf:Ke(l,S|h|x),readbackBuf:Ke(l,GPUBufferUsage.MAP_READ|h),probPackTmpBuf:C?Ke(l,S|h|x):null};return{buffers:et,named:lt,bytes:Oe.getBytes()}}),{inpBuf:j,act8_0:Q,act8_1:oe,act8_2:w,act8_3:B,stageBuf:W,momBuf:O,labels8Buf:T,readbackBuf:F,probPackTmpBuf:D}=L.named,J=[],te=cs(e,J),H=te.alloc,ue=H(s?n.wF16.byteLength:n.wF32.byteLength,S|h),_e=H(n.qmetaF32.byteLength,S|M|h),de=H(R,b.useUniformWeff?S|M:S),ce=t.norm==="gn"&&!(a!=null&&a.disableConeSkip),Y=H(Ze*4,M|h),ne=H(Ze*4,M|h),A=Array.from({length:c},()=>H(ce?Ze*4:16,S|h)),K=Array.from({length:c-1},()=>H(ce?(Ze+E*E)*4:16,S|h)),G=H(16,M|h),re=H(16,M|h),ie=Array.from({length:c},()=>H(48,M|h)),ae=Array.from({length:c-1},()=>H(16,M|h)),q=Math.max(256,k.minUniformBufferOffsetAlignment||256),ee=q>>>2,N=20,Ae=Math.max(1,(c-1)*N),se=H(Ae*q,M|h),xe=new Uint32Array(Ae*ee);e.queue.writeBuffer(ue,0,s?n.wF16:n.wF32),e.queue.writeBuffer(_e,0,n.qmetaF32);let he;try{he=yield xr(e,t,n,s,o,r,b)}catch(et){for(const Oe of J)Oe.destroy();if(J.length=0,L.pooled)_n.get(e)===L&&$n(e);else{for(const Oe of L.buffers)Oe.destroy();L.buffers.length=0}throw et}const{pInit:Ie,pMomFin:ze,pPrepW:qe,pFlush:We,pNorm:Le,pNormHalo:Pe,pCls:Te,pConv0:Ge,pConv:Ee}=he,Je=(et,Oe)=>e.createBindGroup({layout:et,entries:Oe.map((Ke,lt)=>({binding:lt,resource:Ke&&Ke.buffer?Ke:{buffer:Ke}}))}),Lt=Je(Ie.bgl,[Q,oe,w,B]);{const et=e.createCommandEncoder(),Oe=et.beginComputePass();Oe.setPipeline(Ie.pipe),Oe.setBindGroup(0,Lt),Oe.dispatchWorkgroups(1,E,E),Oe.end(),e.queue.submit([et.finish()])}const wt=(b.halfPass0?Ge.lo:Ge.main).bgl,ct=Je(wt,[j,Q,oe,w,B,W,ue,O,{buffer:_e,offset:0,size:t.cs*16},Y,G]),It=Je(Te.bgl,[Q,oe,w,B,W,ue,O,T,_e,ne,re]),Gt=C?H(16,M|h):null,Ot=C?Je(Te.bgl,[Q,oe,w,B,W,ue,O,T,_e,ne,Gt]):null,yt=kr({device:e,hasF16:s,nvox:u,outBufBytes:l,inpBuf:j,act8_0:Q,labels8Buf:T,readbackBuf:F,pInit:Ie,bgInit:Lt,pCls:Te,bgCls:It,clsUbo:re,packed:n,modelEntry:a,probCfg:r,canGpuProb:C,probSlots:C?{clsUbo1:Gt,bgCls1:Ot,pass0HoldBuf:D,y0:Q,y1:oe,b:w,sup:B}:null,ownedBuffers:J,mkBuf:H}),vt=ie.map((et,Oe)=>Je(ze.bgl,[ue,_e,O,de,A[Oe],et])),$t=ae.map((et,Oe)=>Je(Le.bgl,[Q,oe,w,B,W,O,K[Oe],et])),Et={buffer:se,offset:0,size:32},kt=Array.from({length:c},(et,Oe)=>Oe===0?null:Je(We.bgl,[Q,oe,w,B,W,A[Oe],Et])),bt=b.halfPassConv?Ee.lo:Ee.main,Wt=Array.from({length:c},(et,Oe)=>Oe===0?null:Je(bt.bgl,[Q,oe,w,B,W,O,de,A[Oe],Et])),Nt=s?new Uint16Array(P):new Float32Array(P),tn=new Uint8Array(E*E),Rt=new Uint32Array(Ze),zt=new Uint32Array(Ze+E*E),it=new Uint32Array(12),Ct=new Float32Array(it.buffer),pt=new Uint32Array(4),nn=(et,Oe,Ke,lt,y,U,V,fe)=>{const X=et*ee;xe[X]=Oe?1:0,xe[X+1]=Ke,xe[X+2]=lt,xe[X+3]=y,xe[X+4]=U,xe[X+5]=V,xe[X+6]=fe,xe[X+7]=0};function Z(et,Oe){return Fe(this,null,function*(){if(et.length!==u)throw new Error(`meshnet_fast_v4 expected ${u} voxels, got ${et.length}`);const Ke=t.norm==="gn"&&!(a!=null&&a.disableConeSkip),lt=yield yt.prepareInput({volume:et,ioOpts:Oe,useCone:Ke,padInputHost:Nt,headRowHost:tn,hasF16Flag:s}),y=lt.info,U=$r(tn,y,t.dilations,Ke),V=new Array(c);for(let pe=0;pe<c;pe++){const me=U.layers[pe],I=me.isFull?Ze:me.mainStrips.length,le=me.isFull||!me.extStrips?0:me.extStrips.length,Me=me.haloRows?me.haloRows.length:0;if(pe===0){!me.isFull&&I>0&&(Rt.set(me.mainStrips,0),e.queue.writeBuffer(Y,0,Rt.subarray(0,I)),e.queue.writeBuffer(A[0],0,Rt.subarray(0,I))),V[0]={L:me,nMain:I,nExt:le,nHalo:Me};continue}const $e=new Uint32Array(8),Se=new Uint32Array(8),ke=new Uint32Array(8),Ce=new Uint32Array(8);if(!me.isFull){if(I>0){Rt.set(me.mainStrips,0);for(let ht=0;ht<I;ht++)Se[me.mainStrips[ht]>>>13]++;let Xe=0;for(let ht=0;ht<8;ht++)$e[ht]=Xe,Xe+=Se[ht]}if(me.mode==="bwd"&&le>0){const Xe=Array.from({length:8},()=>[]);for(let Ye=0;Ye<le;Ye++){const Ve=me.extStrips[Ye];Xe[Ve>>>13].push((Ye&65535)<<16|Ve)}let ht=I;for(let Ye=0;Ye<8;Ye++){ke[Ye]=ht;const Ve=Xe[Ye];Ce[Ye]=Ve.length;for(let De=0;De<Ve.length;De++)Rt[ht++]=Ve[De]}e.queue.writeBuffer(A[pe],0,Rt.subarray(0,I+le))}else I>0&&e.queue.writeBuffer(A[pe],0,Rt.subarray(0,I))}const ve=me.mode==="rpure"&&Me>0||me.mode==="bwd"&&pe+1<c,Ue=Ns(t.dilations[pe],ve),gt=(pe-1)*N,st=me.bgStrip?me.bgStrip.yWg*4:0,mt=me.bgStrip?me.bgStrip.z:0;for(let Xe=0;Xe<8;Xe++)nn(gt+Xe,me.isFull,Xe*32,$e[Xe],ke[Xe],Ue,st,mt);for(let Xe=0;Xe<6;Xe++)nn(gt+8+Xe,me.isFull,Xe*32,$e[Xe],0,0,0,0),nn(gt+14+Xe,!1,Xe*32,ke[Xe],0,0,0,0);V[pe]={L:me,nMain:I,nExt:le,nHalo:Me,mainCount:Se,extCount:Ce,layerBaseSlot:gt}}c>1&&e.queue.writeBuffer(se,0,xe);let fe=i.execMode==="calibrate"&&e.__v4WinCalibrated?e.__v4WinFast?"pipelined":"paced":i.execMode;const X=[];if(fe==="single"){const pe=e.createCommandEncoder();lt.runPrePasses(pe,X),U.clsSkipped&&(pe.clearBuffer(T,0,l),U.clsStrips.length>0&&e.queue.writeBuffer(ne,0,U.clsStrips));for(let me=0;me<c;me++){const I=V[me],{L:le,nMain:Me,nHalo:$e}=I,Se=le.nMomExt||0,ke=le.isFull?Ze:le.normStrips?le.normStrips.length:0;if(me===0){const ve=le.isFull?64:1,Ue=le.isFull?E:Me,gt=!!(le.bgStrip&&$e>0);if(pt[0]=le.isFull?1:0,pt[1]=le.bgStrip?le.bgStrip.yWg*4:0,pt[2]=le.bgStrip?le.bgStrip.z:0,pt[3]=0,e.queue.writeBuffer(G,0,pt),b.halfPass0)for(const[st,mt]of[[Ge.lo,Ge.bgLo],[Ge.hi,Ge.bgHi]]){const Xe=pe.beginComputePass();Xe.setBindGroup(0,ct),Ue>0&&(Xe.setPipeline(st.pipe),Xe.dispatchWorkgroups(1,ve,Ue)),gt&&(Xe.setPipeline(mt.pipe),Xe.dispatchWorkgroups(1,1,1)),Xe.end(),X.push("conv0")}else{const st=pe.beginComputePass();st.setBindGroup(0,ct),Ue>0&&(st.setPipeline(Ge.main.pipe),st.dispatchWorkgroups(1,ve,Ue)),gt&&(st.setPipeline(Ge.bg.pipe),st.dispatchWorkgroups(1,1,1)),st.end(),X.push("conv0")}}else{const ve=Ee,Ue=Wt[me],gt=kt[me],{mainCount:st,extCount:mt,layerBaseSlot:Xe}=I,ht=le.mode==="rpure"&&!!le.bgStrip;for(let Ye=0;Ye<8;Ye++){if(Ye>=2){const at=Ye-2,ot=le.isFull||st[at]>0,Ut=!le.isFull&&le.mode==="bwd"&&mt[at]>0;if(ot||Ut){const At=pe.beginComputePass();At.setPipeline(We.pipe),ot&&(At.setBindGroup(0,gt,[(Xe+8+at)*q]),At.dispatchWorkgroups(1,le.isFull?64:1,le.isFull?32:st[at])),Ut&&(At.setBindGroup(0,gt,[(Xe+14+at)*q]),At.dispatchWorkgroups(1,1,mt[at])),At.end(),X.push("flushStage")}}const Ve=le.isFull||st[Ye]>0,De=!le.isFull&&le.mode==="bwd"&&mt[Ye]>0,Re=Ye===0&&ht;if(!Ve&&!De&&!Re)continue;const Ne=[(Xe+Ye)*q],dt=le.isFull?64:1,qt=le.isFull?32:st[Ye];if(b.halfPassConv)for(const[at,ot,Ut]of[[ve.lo,ve.extLo,ve.bgLo],[ve.hi,ve.extHi,ve.bgHi]]){const At=pe.beginComputePass();At.setBindGroup(0,Ue,Ne),Ve&&(At.setPipeline(at.pipe),At.dispatchWorkgroups(1,dt,qt)),De&&(At.setPipeline(ot.pipe),At.dispatchWorkgroups(1,1,mt[Ye])),Re&&(At.setPipeline(Ut.pipe),At.dispatchWorkgroups(1,1,1)),At.end(),X.push("convHidden")}else{const at=pe.beginComputePass();at.setBindGroup(0,Ue,Ne),Ve&&(at.setPipeline(ve.main.pipe),at.dispatchWorkgroups(1,dt,qt)),De&&(at.setPipeline(ve.ext.pipe),at.dispatchWorkgroups(1,1,mt[Ye])),Re&&(at.setPipeline(ve.bg.pipe),at.dispatchWorkgroups(1,1,1)),at.end(),X.push("convHidden")}}}const Ce=me+1<c?n.w0Vec4s+me*n.hiddenVec4PerLayer:0;it[0]=me*n.metaStride,it[1]=Ce,it[2]=(me+1)*n.metaStride,it[3]=me+1<c?1:0,it[4]=me===0?1:0,it[5]=le.isFull?1:0,it[6]=Me,it[7]=Se*8,Ct[8]=le.extWeight||0,it[9]=0,it[10]=0,it[11]=0,e.queue.writeBuffer(ie[me],0,it);{const ve=pe.beginComputePass();ve.setBindGroup(0,vt[me]),ve.setPipeline(ze.pipe),ve.dispatchWorkgroups(t.cs,1,1),ve.end(),X.push("momentsPrep")}if(me+1<c){{const Ue=pe.beginComputePass();Ue.setBindGroup(0,vt[me]),Ue.setPipeline(qe.pipe),Ue.dispatchWorkgroups(1,1,1),Ue.end(),X.push("momentsPrep")}const ve=le.isFull?0:ke;if((ve>0||$e>0)&&(ve>0&&zt.set(le.normStrips,0),$e>0&&zt.set(le.haloRows,ve),e.queue.writeBuffer(K[me],0,zt.subarray(0,ve+$e))),pt[0]=le.isFull?1:0,pt[1]=le.bgStrip?le.bgStrip.z*E+le.bgStrip.yWg*4:0,pt[2]=ve,pt[3]=$e,e.queue.writeBuffer(ae[me],0,pt),le.isFull||ke>0||$e>0){const Ue=pe.beginComputePass();Ue.setBindGroup(0,$t[me]),(le.isFull||ke>0)&&(Ue.setPipeline(Le.pipe),Ue.dispatchWorkgroups(1,le.isFull?64:1,le.isFull?E:ke)),$e>0&&(Ue.setPipeline(Pe.pipe),Ue.dispatchWorkgroups(1,Math.ceil($e/4),1)),Ue.end(),X.push("normHalo")}}}return Z.__passCategories=X,yt.finishAndReadback({enc:pe,schedule:U,passCategories:X,u4Tmp:pt,ioOpts:Oe})}const be=Qn(e),ye=typeof(Oe==null?void 0:Oe.onProgress)=="function"?Oe.onProgress:null,we=gr(U,c);let Be=0,He=-1;const je=pe=>{if(!ye)return;const me=Math.min(.99,Be/we);let I="";pe>=0&&pe!==He&&(He=pe,I=`Layer ${pe+1}/${c}`),ye(me,I)},rt=dr(e,i.msPerStrip||e.__v4MsPerStrip||.12,je);let ge=e.createCommandEncoder();lt.runPrePasses(ge,X),U.clsSkipped&&(ge.clearBuffer(T,0,l),U.clsStrips.length>0&&e.queue.writeBuffer(ne,0,U.clsStrips));for(let pe=0;pe<c;pe++){const me=V[pe],{L:I,nMain:le,nHalo:Me}=me,$e=I.nMomExt||0,Se=I.isFull?Ze:I.normStrips?I.normStrips.length:0,ke=so(I,pe,c);if(pe===0){const ve=I.isFull?64:1,Ue=I.isFull?E:le,gt=!!(I.bgStrip&&Me>0);if(pt[0]=I.isFull?1:0,pt[1]=I.bgStrip?I.bgStrip.yWg*4:0,pt[2]=I.bgStrip?I.bgStrip.z:0,pt[3]=0,e.queue.writeBuffer(G,0,pt),b.halfPass0)for(const[st,mt]of[[Ge.lo,Ge.bgLo],[Ge.hi,Ge.bgHi]]){const Xe=ge.beginComputePass();Xe.setBindGroup(0,ct),Ue>0&&(Xe.setPipeline(st.pipe),Xe.dispatchWorkgroups(1,ve,Ue)),gt&&(Xe.setPipeline(mt.pipe),Xe.dispatchWorkgroups(1,1,1)),Xe.end(),X.push("conv0")}else{const st=ge.beginComputePass();st.setBindGroup(0,ct),Ue>0&&(st.setPipeline(Ge.main.pipe),st.dispatchWorkgroups(1,ve,Ue)),gt&&(st.setPipeline(Ge.bg.pipe),st.dispatchWorkgroups(1,1,1)),st.end(),X.push("conv0")}fe==="calibrate"?(e.queue.submit([ge.finish()]),ge=e.createCommandEncoder()):fe==="paced"&&(Be+=ke.convWork,ge=yield rt.submitChunk(ge,ke.convWork,0,{forceUiYield:!0}))}else{const ve=Ee,Ue=Wt[pe],gt=kt[pe],{mainCount:st,extCount:mt,layerBaseSlot:Xe}=me,ht=I.mode==="rpure"&&!!I.bgStrip;let Ye=0;for(let Ve=0;Ve<8;Ve++){if(Ve>=2){const dt=Ve-2,qt=I.isFull||st[dt]>0,at=!I.isFull&&I.mode==="bwd"&&mt[dt]>0;if(qt||at){const ot=ge.beginComputePass();ot.setPipeline(We.pipe),qt&&(ot.setBindGroup(0,gt,[(Xe+8+dt)*q]),ot.dispatchWorkgroups(1,I.isFull?64:1,I.isFull?32:st[dt])),at&&(ot.setBindGroup(0,gt,[(Xe+14+dt)*q]),ot.dispatchWorkgroups(1,1,mt[dt])),ot.end(),X.push("flushStage")}}const De=I.isFull||st[Ve]>0,Re=!I.isFull&&I.mode==="bwd"&&mt[Ve]>0,Ne=Ve===0&&ht;if(De||Re||Ne){const dt=[(Xe+Ve)*q],qt=I.isFull?64:1,at=I.isFull?32:st[Ve];if(b.halfPassConv)for(const[ot,Ut,At]of[[ve.lo,ve.extLo,ve.bgLo],[ve.hi,ve.extHi,ve.bgHi]]){const tt=ge.beginComputePass();tt.setBindGroup(0,Ue,dt),De&&(tt.setPipeline(ot.pipe),tt.dispatchWorkgroups(1,qt,at)),Re&&(tt.setPipeline(Ut.pipe),tt.dispatchWorkgroups(1,1,mt[Ve])),Ne&&(tt.setPipeline(At.pipe),tt.dispatchWorkgroups(1,1,1)),tt.end(),X.push("convHidden")}else{const ot=ge.beginComputePass();ot.setBindGroup(0,Ue,dt),De&&(ot.setPipeline(ve.main.pipe),ot.dispatchWorkgroups(1,qt,at)),Re&&(ot.setPipeline(ve.ext.pipe),ot.dispatchWorkgroups(1,1,mt[Ve])),Ne&&(ot.setPipeline(ve.bg.pipe),ot.dispatchWorkgroups(1,1,1)),ot.end(),X.push("convHidden")}Ye+=(De?I.isFull?2048:st[Ve]:0)+(Re?mt[Ve]:0)}if(fe==="calibrate"&&(Ye>=512||Ve===7&&Ye>0)){const dt=performance.now();e.queue.submit([ge.finish()]),yield e.queue.onSubmittedWorkDone();const qt=performance.now()-dt;if(ge=e.createCommandEncoder(),Be+=Ye,Ye>=512){const at=qt/Ye,ot=at*Ze;e.__v4WinCalibrated=!0,rt.setMsPerStrip(at),!be.isWindowsSharedIgpu&&ot<cr?(e.__v4WinFast=!0,fe="pipelined",console.log(`[WebGPU-V4-128M] Windows GPU calibration: estFullLayer=${ot.toFixed(1)}ms -> unthrottled pipelined mode`)):(e.__v4WinFast=!1,fe="paced",console.log(`[WebGPU-V4-128M] Windows GPU calibration: estFullLayer=${ot.toFixed(1)}ms -> TDR-safe 2-in-flight paced mode`),je(pe))}Ye=0}else fe==="paced"&&Ye>0&&(Ye*rt.getMsPerStrip()>=fr*.75||Ve===7)&&(Be+=Ye,ge=yield rt.submitChunk(ge,Ye,pe),Ye=0)}}const Ce=pe+1<c?n.w0Vec4s+pe*n.hiddenVec4PerLayer:0;it[0]=pe*n.metaStride,it[1]=Ce,it[2]=(pe+1)*n.metaStride,it[3]=pe+1<c?1:0,it[4]=pe===0?1:0,it[5]=I.isFull?1:0,it[6]=le,it[7]=$e*8,Ct[8]=I.extWeight||0,it[9]=0,it[10]=0,it[11]=0,e.queue.writeBuffer(ie[pe],0,it);{const ve=ge.beginComputePass();ve.setBindGroup(0,vt[pe]),ve.setPipeline(ze.pipe),ve.dispatchWorkgroups(t.cs,1,1),ve.end(),X.push("momentsPrep")}if(pe+1<c){{const Ue=ge.beginComputePass();Ue.setBindGroup(0,vt[pe]),Ue.setPipeline(qe.pipe),Ue.dispatchWorkgroups(1,1,1),Ue.end(),X.push("momentsPrep")}const ve=I.isFull?0:Se;if((ve>0||Me>0)&&(ve>0&&zt.set(I.normStrips,0),Me>0&&zt.set(I.haloRows,ve),e.queue.writeBuffer(K[pe],0,zt.subarray(0,ve+Me))),pt[0]=I.isFull?1:0,pt[1]=I.bgStrip?I.bgStrip.z*E+I.bgStrip.yWg*4:0,pt[2]=ve,pt[3]=Me,e.queue.writeBuffer(ae[pe],0,pt),I.isFull||Se>0||Me>0){const Ue=ge.beginComputePass();Ue.setBindGroup(0,$t[pe]),(I.isFull||Se>0)&&(Ue.setPipeline(Le.pipe),Ue.dispatchWorkgroups(1,I.isFull?64:1,I.isFull?E:Se)),Me>0&&(Ue.setPipeline(Pe.pipe),Ue.dispatchWorkgroups(1,Math.ceil(Me/4),1)),Ue.end(),X.push("normHalo")}}fe==="pipelined"?(e.queue.submit([ge.finish()]),ge=e.createCommandEncoder()):fe==="calibrate"?(e.queue.submit([ge.finish()]),yield e.queue.onSubmittedWorkDone(),ge=e.createCommandEncoder(),Be+=(pe===0?ke.convWork:0)+ke.normWork,pe===c-1&&!e.__v4WinCalibrated&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!be.isWindowsSharedIgpu)):(Be+=ke.normWork,ge=yield rt.submitChunk(ge,ke.normWork,pe))}return fe==="paced"&&(yield rt.waitBeforeFinalSubmit()),Z.__passCategories=X,yt.finishAndReadback({enc:ge,schedule:U,passCategories:X,u4Tmp:pt,ioOpts:Oe,paced:fe==="paced",onProgress:ye})})}return yt.warmupIoPipelines(),Z.dispose=({keepSharedWorkspace:et=!1}={})=>{yt.dispose();for(const Oe of J)Oe.destroy();if(J.length=0,te.resetBytes(),L.pooled)et?L.inUse=!1:_n.get(e)===L&&$n(e);else{for(const Oe of L.buffers)Oe.destroy();L.buffers.length=0}},Z.gpuBytes=()=>L.bytes+te.getBytes(),Z.__passCategories=[],Z.__coneInfo=()=>({paddedVox:P,actMiB:d/1048576,mode:"LowMem128"}),Z.__v4Plan=()=>i,Z.kernels="v4-int8",Z})}const zr=!0;function lo(o,a,r){return Fe(this,arguments,function*(e,t,n,s={}){Os++;try{return yield Wi(e,t,n,s)}finally{Os--}})}function Wi(o,a,r){return Fe(this,arguments,function*(e,t,n,s={}){var He,je,rt,ge,pe,me;const i=t instanceof Uint8Array?t:new Uint8Array(t),u=Zo(i.buffer.slice(i.byteOffset,i.byteOffset+i.byteLength)),l=Qo(u);s!=null&&s.classifierBias&&l.classifier&&(l.classifier.bias=Float32Array.from(s.classifierBias));const c=Ks(s),m=(s==null?void 0:s.dilations)||(c==null?void 0:c.dilations)||(l.convs.length===25?[16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1,16,8,4,2,1]:l.convs.length===9?[1,2,4,8,16,8,4,2,1]:Gs),d=(s==null?void 0:s.activation)||(c==null?void 0:c.activation)||(l.affines.length||l.convs.length>=13?"gelu_tanh":"relu"),f=l.convs[0].outC,p=f>8?Math.ceil(f/8)*8:Math.ceil(f/4)*4,g=Jo(l,{nx:E,ny:E,nz:E,cs:p,activation:d,dilations:m}),v=zi(i,l,g,s),k=(s==null?void 0:s.outputType)==="probability"?xi(s,g.nclass):null,_=!!((je=(He=e.features)==null?void 0:He.has)!=null&&je.call(He,"shader-f16"))&&!(s!=null&&s.disableF16),b=pr(e,s),S=E*E*E,M=k?S*4:S,h=g.cs>=16,x=h?g.cs/2:g.cs,P=E*E*x*_t*4,$=E*E*x*St*4,R=e.limits||{},C=Math.min((rt=R.maxStorageBufferBindingSize)!=null?rt:1/0,(ge=R.maxBufferSize)!=null?ge:1/0),z=yield ir(e,g,s,{actBytes:P,outBufBytes:M,hasF16:_}),L=e.__adapterInfo||e.adapterInfo||{},j=L.subgroupMinSize|0,Q=L.subgroupMaxSize|0;if(z.subgroupMode=Ts(_?b:"none"),z.subgroupRange=(me=(pe=e.features)==null?void 0:pe.has)!=null&&me.call(pe,"subgroups")&&j>0&&Q>0?`${j}-${Q}`:"none",e.__v4LastPlan=z,console.info(bi(z,g)),z.layout==="LowMem128"&&g.cs>=8&&g.cs%4===0)return Ui(e,g,v,_,b,s,k,z);if(P>C||M>C){const I=Math.max(P,M)>>>20;throw new Error(`meshnet_fast_v4: buffer (${I} MiB) exceeds device limit (${C>>>20} MiB)`)}const oe=z.chunkableStd,w=ao({cs:g.cs,chan:g.chan,nclass:g.nclass,clsK4:v.clsK4,dilations:g.dilations,activation:g.activation,norm:g.norm,hasF16:_,subgroupMode:b,splitHalves:h,probCfg:k,chunkableStd:oe});console.log(`[WebGPU-V4] ${g.chan}ch(cs=${g.cs})/${g.nclass}cls (${g.dilations.length} convs, ${g.activation}, norm=${g.norm}${k?", prob=3":""}) | ${_?"f16+sterbenz":"f32"} | ${Ts(b)} | ZYCX-pad80 | maxBuf=${(Math.max(P,M)/1048576).toFixed(1)} MiB`);const B=GPUBufferUsage.STORAGE,W=GPUBufferUsage.COPY_DST,O=GPUBufferUsage.COPY_SRC,T=E*E*xn,F=T*(_?2:4),D=Zn*g.cs*16,J=ur*g.cs*16,te=(g.cs*2+4)*16,H=_?Math.ceil(w.totalWEffVec4s/2)*16:w.totalWEffVec4s*16,ue=`std|${g.cs}|${h?1:0}|${_?1:0}|${M}`,_e=hr(e,ue,()=>{const I=[],le=cs(e,I),Me=le.alloc,$e={inpBuf:Me(F,B|W|O),act8_0:Me(P,B|W|O),act8_1:Me(h?P:16,B|W|O),y8_0:Me($,B|W|O),y8_1:Me(h?$:16,B|W|O),momMainBuf:Me(D,B),momExtBuf:Me(J,B),momStatsBuf:Me(te,B),labels8Buf:Me(M,B|W|O),readbackBuf:Me(M,GPUBufferUsage.MAP_READ|W)};return{buffers:I,named:$e,bytes:le.getBytes()}}),{inpBuf:de,act8_0:ce,act8_1:Y,y8_0:ne,y8_1:A,momMainBuf:K,momExtBuf:G,momStatsBuf:re,labels8Buf:ie,readbackBuf:ae}=_e.named,q=[],ee=cs(e,q),N=ee.alloc,Ae=N(_?v.wF16.byteLength:v.wF32.byteLength,B|W),se=N(v.qmetaF32.byteLength,B|W),xe=N(H,w.useUniformWeff?B|GPUBufferUsage.UNIFORM:B),he=g.dilations.length,Ie=g.norm==="gn"&&!(s!=null&&s.disableConeSkip),ze=Array.from({length:he},()=>N(Ie?Ze*4:16,B|W)),qe=Array.from({length:he-1},()=>N(Ie?(Ze+E*E)*4:16,B|W)),We=N(Ie?Ze*4:16,B|W),Le=N(16,GPUBufferUsage.UNIFORM|W),Pe=N(16,GPUBufferUsage.UNIFORM|W),Te=Array.from({length:he},()=>N(48,GPUBufferUsage.UNIFORM|W)),Ge=Array.from({length:he-1},()=>N(16,GPUBufferUsage.UNIFORM|W)),Ee=Math.max(256,R.minUniformBufferOffsetAlignment||256),Je=Ee>>>2,Lt=w.chunkableStd?Math.max(1,(he-1)*Ss):0,wt=w.chunkableStd?N(Lt*Ee,GPUBufferUsage.UNIFORM|W):null,ct=w.chunkableStd?new Uint32Array(Lt*Je):null,It=w.chunkableStd?null:Array.from({length:he},()=>N(16,GPUBufferUsage.UNIFORM|W));e.queue.writeBuffer(Ae,0,_?v.wF16:v.wF32),e.queue.writeBuffer(se,0,v.qmetaF32);let Gt;try{Gt=yield yr(e,g,v,_,b,h,k,w)}catch(I){for(const le of q)le.destroy();if(q.length=0,_e.pooled)_n.get(e)===_e&&$n(e);else{for(const le of _e.buffers)le.destroy();_e.buffers.length=0}throw I}const{pInit:Ot,pMomFin:yt,pPrepW:vt,pNorm:$t,pNormHalo:Et,pCls:kt,pConv0:bt,pConv:Wt}=Gt,Nt=(I,le)=>e.createBindGroup({layout:I,entries:le.map((Me,$e)=>({binding:$e,resource:Me&&Me.buffer?Me:{buffer:Me}}))}),tn=Nt(Ot.bgl,[ce,Y]);{const I=e.createCommandEncoder(),le=I.beginComputePass();le.setPipeline(Ot.pipe),le.setBindGroup(0,tn),le.dispatchWorkgroups(1,E,E),le.end(),e.queue.submit([I.finish()])}const Rt=(w.halfPass0?bt.lo:bt.main).bgl,zt=Nt(Rt,[de,ne,A,Ae,se,K,G,ze[0],Le]),it=Nt(kt.bgl,[ne,A,Ae,se,K,re,ie,We,Pe]),Ct=!!(k&&h&&P>=M&&$>=M),pt=Ct?N(16,GPUBufferUsage.UNIFORM|W):null,nn=Ct?Nt(kt.bgl,[ne,A,Ae,se,K,re,ie,We,pt]):null,Z=kr({device:e,hasF16:_,nvox:S,outBufBytes:M,inpBuf:de,act8_0:ce,labels8Buf:ie,readbackBuf:ae,pInit:Ot,bgInit:tn,pCls:kt,bgCls:it,clsUbo:Pe,packed:v,modelEntry:s,probCfg:k,canGpuProb:Ct,probSlots:Ct?{clsUbo1:pt,bgCls1:nn,pass0HoldBuf:ce,y0:ne,y1:A,b:Y,sup:ce}:null,ownedBuffers:q,mkBuf:N}),Pt=Te.map((I,le)=>Nt(yt.bgl,[Ae,se,K,G,re,xe,ze[le],I])),Tt=Ge.map((I,le)=>Nt($t.bgl,[ce,Y,ne,A,K,G,re,qe[le],I])),et=w.chunkableStd?{buffer:wt,offset:0,size:32}:null,Oe=w.halfPassConv?Wt.lo:Wt.main,Ke=Array.from({length:he},(I,le)=>le===0?null:Nt(Oe.bgl,[ce,Y,ne,A,K,G,xe,ze[le],w.chunkableStd?et:It[le]])),lt=(I,le,Me,$e,Se,ke)=>{const Ce=I*Je;ct[Ce]=le?1:0,ct[Ce+1]=Me,ct[Ce+2]=$e,ct[Ce+3]=0,ct[Ce+4]=Se,ct[Ce+5]=ke,ct[Ce+6]=0,ct[Ce+7]=0},y=(I,le,Me,$e,Se,ke,Ce,ve)=>{if(!(ke<=0&&Ce<=0))if(w.halfPassConv){{const Ue=I.beginComputePass();$e?Ue.setBindGroup(0,Me,$e):Ue.setBindGroup(0,Me),ke>0&&(Ue.setPipeline(le.lo.pipe),Ue.dispatchWorkgroups(1,Se,ke)),Ce>0&&(Ue.setPipeline(le.extLo.pipe),Ue.dispatchWorkgroups(1,1,Ce)),Ue.end(),ve.push("convHidden")}{const Ue=I.beginComputePass();$e?Ue.setBindGroup(0,Me,$e):Ue.setBindGroup(0,Me),ke>0&&(Ue.setPipeline(le.hi.pipe),Ue.dispatchWorkgroups(1,Se,ke)),Ce>0&&(Ue.setPipeline(le.extHi.pipe),Ue.dispatchWorkgroups(1,1,Ce)),Ue.end(),ve.push("convHidden")}}else{const Ue=I.beginComputePass();$e?Ue.setBindGroup(0,Me,$e):Ue.setBindGroup(0,Me),ke>0&&(Ue.setPipeline(le.main.pipe),Ue.dispatchWorkgroups(1,Se,ke)),Ce>0&&(Ue.setPipeline(le.ext.pipe),Ue.dispatchWorkgroups(1,1,Ce)),Ue.end(),ve.push("convHidden")}},U=_?new Uint16Array(T):new Float32Array(T),V=new Uint8Array(E*E),fe=new Uint32Array(Ze),X=new Uint32Array(Ze+E*E),be=new Uint32Array(12),ye=new Float32Array(be.buffer),we=new Uint32Array(4);function Be(I,le){return Fe(this,null,function*(){if(I.length!==S)throw new Error(`meshnet_fast_v4 expected ${S} voxels, got ${I.length}`);const Me=g.norm==="gn"&&!(s!=null&&s.disableConeSkip),$e=yield Z.prepareInput({volume:I,ioOpts:le,useCone:Me,padInputHost:U,headRowHost:V,hasF16Flag:_}),Se=$e.info,ke=$r(V,Se,g.dilations,Me);let Ce=z.execMode==="calibrate"&&e.__v4WinCalibrated?e.__v4WinFast?"pipelined":"paced":z.execMode;const ve=[];if(Ce==="single"&&!w.chunkableStd){const De=e.createCommandEncoder();$e.runPrePasses(De,ve),ke.clsSkipped&&(De.clearBuffer(ie,0,M),ke.clsStrips.length>0&&e.queue.writeBuffer(We,0,ke.clsStrips));for(let Re=0;Re<he;Re++){const Ne=ke.layers[Re],dt=Ne.isFull?Ze:Ne.mainStrips.length,qt=Ne.isFull||!Ne.extStrips?0:Ne.extStrips.length,at=Ne.nMomExt||0,ot=Ne.haloRows?Ne.haloRows.length:0,Ut=Ne.isFull?Ze:Ne.normStrips?Ne.normStrips.length:0;if(!Ne.isFull&&(dt>0||qt>0)&&(dt>0&&fe.set(Ne.mainStrips,0),qt>0&&fe.set(Ne.extStrips,dt),e.queue.writeBuffer(ze[Re],0,fe.subarray(0,dt+qt))),Re===0){const tt=Ne.isFull?64:1,nt=Ne.isFull?E:dt,sn=!!(Ne.bgStrip&&ot>0);if(we[0]=Ne.isFull?1:0,we[1]=Ne.bgStrip?Ne.bgStrip.yWg*4:0,we[2]=Ne.bgStrip?Ne.bgStrip.z:0,we[3]=0,e.queue.writeBuffer(Le,0,we),w.halfPass0){{const Qe=De.beginComputePass();Qe.setBindGroup(0,zt),nt>0&&(Qe.setPipeline(bt.lo.pipe),Qe.dispatchWorkgroups(1,tt,nt)),sn&&(Qe.setPipeline(bt.bgLo.pipe),Qe.dispatchWorkgroups(1,1,1)),Qe.end(),ve.push("conv0")}{const Qe=De.beginComputePass();Qe.setBindGroup(0,zt),nt>0&&(Qe.setPipeline(bt.hi.pipe),Qe.dispatchWorkgroups(1,tt,nt)),sn&&(Qe.setPipeline(bt.bgHi.pipe),Qe.dispatchWorkgroups(1,1,1)),Qe.end(),ve.push("conv0")}}else{const Qe=De.beginComputePass();Qe.setBindGroup(0,zt),nt>0&&(Qe.setPipeline(bt.main.pipe),Qe.dispatchWorkgroups(1,tt,nt)),sn&&(Qe.setPipeline(bt.bg.pipe),Qe.dispatchWorkgroups(1,1,1)),Qe.end(),ve.push("conv0")}}else{const tt=g.dilations[Re],nt=Ke[Re],sn=Ne.isFull?64:1,Qe=Ne.isFull?E:dt,ps=Ne.mode==="rpure"&&ot>0||Ne.mode==="bwd"&&Re+1<he;we[0]=Ne.isFull?1:0,we[1]=dt,we[2]=Ns(tt,ps),we[3]=0,e.queue.writeBuffer(It[Re],0,we),y(De,Wt,nt,null,sn,Qe,qt,ve)}const At=Re+1<he?v.w0Vec4s+Re*v.hiddenVec4PerLayer:0;be[0]=Re*v.metaStride,be[1]=At,be[2]=(Re+1)*v.metaStride,be[3]=Re+1<he?1:0,be[4]=Re===0?1:0,be[5]=Ne.isFull?1:0,be[6]=dt,be[7]=at*8,ye[8]=Ne.extWeight||0,be[9]=0,be[10]=0,be[11]=0,e.queue.writeBuffer(Te[Re],0,be);{const tt=De.beginComputePass();tt.setBindGroup(0,Pt[Re]),tt.setPipeline(yt.pipe),tt.dispatchWorkgroups(g.cs,1,1),tt.end(),ve.push("momentsPrep")}if(Re+1<he){{const nt=De.beginComputePass();nt.setBindGroup(0,Pt[Re]),nt.setPipeline(vt.pipe),nt.dispatchWorkgroups(1,1,1),nt.end(),ve.push("momentsPrep")}const tt=Ne.isFull?0:Ut;if((tt>0||ot>0)&&(tt>0&&X.set(Ne.normStrips,0),ot>0&&X.set(Ne.haloRows,tt),e.queue.writeBuffer(qe[Re],0,X.subarray(0,tt+ot))),we[0]=Ne.isFull?1:0,we[1]=Ne.bgStrip?Ne.bgStrip.z*E+Ne.bgStrip.yWg*4:0,we[2]=tt,we[3]=ot,e.queue.writeBuffer(Ge[Re],0,we),Ne.isFull||Ut>0||ot>0){const nt=De.beginComputePass();nt.setBindGroup(0,Tt[Re]),(Ne.isFull||Ut>0)&&(nt.setPipeline($t.pipe),nt.dispatchWorkgroups(1,Ne.isFull?64:1,Ne.isFull?E:Ut)),ot>0&&(nt.setPipeline(Et.pipe),nt.dispatchWorkgroups(1,Math.ceil(ot/4),1)),nt.end(),ve.push("normHalo")}}}return Be.__passCategories=ve,Z.finishAndReadback({enc:De,schedule:ke,passCategories:ve,u4Tmp:we,ioOpts:le})}const Ue=Qn(e),gt=typeof(le==null?void 0:le.onProgress)=="function"?le.onProgress:null,st=gr(ke,he);let mt=0,Xe=-1;const ht=De=>{if(!gt)return;const Re=Math.min(.99,mt/st);let Ne="";De>=0&&De!==Xe&&(Xe=De,Ne=`Layer ${De+1}/${he}`),gt(Re,Ne)},Ye=dr(e,z.msPerStrip||e.__v4MsPerStrip||.12,ht);let Ve=e.createCommandEncoder();$e.runPrePasses(Ve,ve),ke.clsSkipped&&(Ve.clearBuffer(ie,0,M),ke.clsStrips.length>0&&e.queue.writeBuffer(We,0,ke.clsStrips));for(let De=0;De<he;De++){const Re=ke.layers[De],Ne=Re.isFull?Ze:Re.mainStrips.length,dt=Re.isFull||!Re.extStrips?0:Re.extStrips.length,qt=Re.nMomExt||0,at=Re.haloRows?Re.haloRows.length:0,ot=Re.isFull?Ze:Re.normStrips?Re.normStrips.length:0,Ut=so(Re,De,he);if(!Re.isFull&&(Ne>0||dt>0)&&(Ne>0&&fe.set(Re.mainStrips,0),dt>0&&fe.set(Re.extStrips,Ne),e.queue.writeBuffer(ze[De],0,fe.subarray(0,Ne+dt))),De===0){const tt=Re.isFull?64:1,nt=Re.isFull?E:Ne,sn=!!(Re.bgStrip&&at>0);if(we[0]=Re.isFull?1:0,we[1]=Re.bgStrip?Re.bgStrip.yWg*4:0,we[2]=Re.bgStrip?Re.bgStrip.z:0,we[3]=0,e.queue.writeBuffer(Le,0,we),w.halfPass0){{const Qe=Ve.beginComputePass();Qe.setBindGroup(0,zt),nt>0&&(Qe.setPipeline(bt.lo.pipe),Qe.dispatchWorkgroups(1,tt,nt)),sn&&(Qe.setPipeline(bt.bgLo.pipe),Qe.dispatchWorkgroups(1,1,1)),Qe.end(),ve.push("conv0")}{const Qe=Ve.beginComputePass();Qe.setBindGroup(0,zt),nt>0&&(Qe.setPipeline(bt.hi.pipe),Qe.dispatchWorkgroups(1,tt,nt)),sn&&(Qe.setPipeline(bt.bgHi.pipe),Qe.dispatchWorkgroups(1,1,1)),Qe.end(),ve.push("conv0")}}else{const Qe=Ve.beginComputePass();Qe.setBindGroup(0,zt),nt>0&&(Qe.setPipeline(bt.main.pipe),Qe.dispatchWorkgroups(1,tt,nt)),sn&&(Qe.setPipeline(bt.bg.pipe),Qe.dispatchWorkgroups(1,1,1)),Qe.end(),ve.push("conv0")}Ce==="calibrate"?(e.queue.submit([Ve.finish()]),Ve=e.createCommandEncoder()):Ce==="paced"&&(mt+=Ut.convWork,Ve=yield Ye.submitChunk(Ve,Ut.convWork,0,{forceUiYield:!0}))}else{const tt=g.dilations[De],nt=Ke[De],sn=Re.isFull?64:1,Qe=Re.isFull?E:Ne,ps=Re.mode==="rpure"&&at>0||Re.mode==="bwd"&&De+1<he,Hn=Ns(tt,ps);if(!w.chunkableStd)we[0]=Re.isFull?1:0,we[1]=Ne,we[2]=Hn,we[3]=0,e.queue.writeBuffer(It[De],0,we),y(Ve,Wt,nt,null,sn,Qe,dt,ve);else if(Ce==="pipelined"||Ce==="single"){const on=(De-1)*Ss;lt(on,Re.isFull,Ne,Hn,0,0),e.queue.writeBuffer(wt,on*Ee,ct.subarray(on*Je,(on+1)*Je)),y(Ve,Wt,nt,[on*Ee],sn,Qe,dt,ve)}else{const on=(De-1)*Ss,ms=Ce==="calibrate"?1024:Math.max(256,Math.min(4096,Math.round(fr/Math.max(.005,Ye.getMsPerStrip())))),Fn=[];let Xn=0;if(Re.isFull){const ln=Math.max(4,Math.min(64,Math.round(ms/64)));for(let Yt=0;Yt<E;Yt+=ln){const Dt=Math.min(ln,E-Yt),un=on+Xn++;lt(un,!0,Ne,Hn,Yt,0),Fn.push({slotIdx:un,mainY:64,mainCountZ:Dt,extCountZ:0,strips:Dt*64})}}else{const ln=Math.max(256,ms);for(let Dt=0;Dt<Ne;Dt+=ln){const un=Math.min(ln,Ne-Dt),Sn=on+Xn++;lt(Sn,!1,Ne,Hn,Dt,0),Fn.push({slotIdx:Sn,mainY:1,mainCountZ:un,extCountZ:0,strips:un})}const Yt=Math.max(256,ms);for(let Dt=0;Dt<dt;Dt+=Yt){const un=Math.min(Yt,dt-Dt),Sn=on+Xn++;lt(Sn,!1,Ne,Hn,0,Dt),Fn.push({slotIdx:Sn,mainY:1,mainCountZ:0,extCountZ:un,strips:un})}}Xn>0&&e.queue.writeBuffer(wt,on*Ee,ct.subarray(on*Je,(on+Xn)*Je));let an=0;for(let ln=0;ln<Fn.length;ln++){const Yt=Fn[ln];if(y(Ve,Wt,nt,[Yt.slotIdx*Ee],Yt.mainY,Yt.mainCountZ,Yt.extCountZ,ve),Ce==="pipelined")continue;an+=Yt.strips;const Dt=ln===Fn.length-1;if(Ce==="calibrate"&&(an>=512||Dt&&an>0)){const un=performance.now();e.queue.submit([Ve.finish()]),yield e.queue.onSubmittedWorkDone();const Sn=performance.now()-un;if(Ve=e.createCommandEncoder(),mt+=an,an>=512){const po=Sn/an,ds=po*Ze;e.__v4WinCalibrated=!0,Ye.setMsPerStrip(po),!Ue.isWindowsSharedIgpu&&ds<cr?(e.__v4WinFast=!0,Ce="pipelined",console.log(`[WebGPU-V4] Windows GPU calibration: estFullLayer=${ds.toFixed(1)}ms -> unthrottled pipelined mode`)):(e.__v4WinFast=!1,Ce="paced",console.log(`[WebGPU-V4] Windows GPU calibration: estFullLayer=${ds.toFixed(1)}ms -> TDR-safe 2-in-flight paced mode`),ht(De))}an=0}else Ce==="paced"&&(mt+=an,Ve=yield Ye.submitChunk(Ve,an,De),an=0)}}}const At=De+1<he?v.w0Vec4s+De*v.hiddenVec4PerLayer:0;be[0]=De*v.metaStride,be[1]=At,be[2]=(De+1)*v.metaStride,be[3]=De+1<he?1:0,be[4]=De===0?1:0,be[5]=Re.isFull?1:0,be[6]=Ne,be[7]=qt*8,ye[8]=Re.extWeight||0,be[9]=0,be[10]=0,be[11]=0,e.queue.writeBuffer(Te[De],0,be);{const tt=Ve.beginComputePass();tt.setBindGroup(0,Pt[De]),tt.setPipeline(yt.pipe),tt.dispatchWorkgroups(g.cs,1,1),tt.end(),ve.push("momentsPrep")}if(De+1<he){{const nt=Ve.beginComputePass();nt.setBindGroup(0,Pt[De]),nt.setPipeline(vt.pipe),nt.dispatchWorkgroups(1,1,1),nt.end(),ve.push("momentsPrep")}const tt=Re.isFull?0:ot;if((tt>0||at>0)&&(tt>0&&X.set(Re.normStrips,0),at>0&&X.set(Re.haloRows,tt),e.queue.writeBuffer(qe[De],0,X.subarray(0,tt+at))),we[0]=Re.isFull?1:0,we[1]=Re.bgStrip?Re.bgStrip.z*E+Re.bgStrip.yWg*4:0,we[2]=tt,we[3]=at,e.queue.writeBuffer(Ge[De],0,we),Re.isFull||ot>0||at>0){const nt=Ve.beginComputePass();nt.setBindGroup(0,Tt[De]),(Re.isFull||ot>0)&&(nt.setPipeline($t.pipe),nt.dispatchWorkgroups(1,Re.isFull?64:1,Re.isFull?E:ot)),at>0&&(nt.setPipeline(Et.pipe),nt.dispatchWorkgroups(1,Math.ceil(at/4),1)),nt.end(),ve.push("normHalo")}}if(Ce==="pipelined")e.queue.submit([Ve.finish()]),Ve=e.createCommandEncoder();else if(Ce==="calibrate")e.queue.submit([Ve.finish()]),yield e.queue.onSubmittedWorkDone(),Ve=e.createCommandEncoder(),mt+=(De===0||!w.chunkableStd?Ut.convWork:0)+Ut.normWork,De===he-1&&!e.__v4WinCalibrated&&(e.__v4WinCalibrated=!0,e.__v4WinFast=!Ue.isWindowsSharedIgpu);else if(Ce!=="single"){const tt=(!w.chunkableStd&&De>0?Ut.convWork:0)+Ut.normWork;mt+=tt,Ve=yield Ye.submitChunk(Ve,tt,De)}}return Ce==="paced"&&(yield Ye.waitBeforeFinalSubmit()),Be.__passCategories=ve,Z.finishAndReadback({enc:Ve,schedule:ke,passCategories:ve,u4Tmp:we,ioOpts:le,paced:Ce==="paced",onProgress:gt})})}return Z.warmupIoPipelines(),Be.dispose=({keepSharedWorkspace:I=!1}={})=>{Z.dispose();for(const le of q)le.destroy();if(q.length=0,ee.resetBytes(),_e.pooled)I?_e.inUse=!1:_n.get(e)===_e&&$n(e);else{for(const le of _e.buffers)le.destroy();_e.buffers.length=0}},Be.gpuBytes=()=>_e.bytes+ee.getBytes(),Be.__passCategories=[],Be.__coneInfo=()=>({paddedVox:T,actMiB:P/1048576}),Be.__v4Plan=()=>z,Be.kernels="v4-int8",Be})}function uo(e){return Fe(this,null,function*(){var a,r;if(!e)return;const t=()=>Os>0||!!e.__isLost;if(t())return;const n=!!((r=(a=e.features)==null?void 0:a.has)!=null&&r.call(a,"shader-f16")),s=pr(e,null);if(yield mn(e,n?"prep_in_u8_f16":"prep_in_u8_f32",()=>Ds(!0,n),"main",["read-only-storage","storage","uniform"]),t()||(yield mn(e,"transpose_u8_v4",wr,"main",["read-only-storage","storage"]),t()))return;const o=[{chan:24,cs:24,nclass:0,dilations:Gs,activation:"gelu_tanh",norm:"gn"},{chan:15,cs:16,nclass:0,dilations:[16,8,4,2,1],activation:"gelu_tanh",norm:"gn"},{chan:16,cs:16,nclass:0,dilations:Gs,activation:"gelu_tanh",norm:"gn"}];for(const i of o){if(t())return;const u=i.cs>=16,l=u?i.cs/2:i.cs,c=E*E*l*_t*4,m=yield ir(e,i,null,{actBytes:c,outBufBytes:E*E*E,hasF16:n});if(t())return;if(m.layout==="LowMem128"){const d=io({cs:i.cs,chan:i.chan,nclass:0,clsK4:0,dilations:i.dilations,activation:i.activation,norm:i.norm,hasF16:n,subgroupMode:s,numConvs:i.dilations.length,probCfg:null});yield xr(e,i,null,n,s,null,d,{includeCls:!1,sequential:!0,shouldAbort:t})}else{const d=m.chunkableStd,f=ao({cs:i.cs,chan:i.chan,nclass:0,clsK4:0,dilations:i.dilations,activation:i.activation,norm:i.norm,hasF16:n,subgroupMode:s,splitHalves:u,probCfg:null,chunkableStd:d});yield yr(e,i,null,n,s,u,null,f,{includeCls:!1,sequential:!0,shouldAbort:t})}}})}const Ri=(e,t)=>Fe(null,null,function*(){const n=yield fetch(t).then(s=>s.arrayBuffer());return lo(e,new Uint8Array(n))});function qi(e,t=!1){return t?io(e):ao(e)}const Cr=!0,Ii={load:Ri,setupNet:lo,warmupV4CorePipelines:uo,supportsF32Fallback:zr,supportsGpuNativeIO:Cr},Vs=Object.freeze(Object.defineProperty({__proto__:null,__buildShadersForTest:qi,default:Ii,releaseV4Workspace:$n,setupNet:lo,supportsF32Fallback:zr,supportsGpuNativeIO:Cr,warmupV4CorePipelines:uo},Symbol.toStringTag,{value:"Module"}));function Gi(){var e;try{if(new URLSearchParams(((e=globalThis.location)==null?void 0:e.search)||"").get("webgpuKernels")==="tinygrad")return"disabled by ?webgpuKernels=tinygrad"}catch(t){}return null}const Vn=new Set(["meshnet_fast_v4","dkatlas24_int8","mindmap24_int8","model16chan18cls_int8","mindgrab_int8"]);function Oi(e){return Vn.has(e)}const Bn=Object.assign({"./webgpu_runners/dkatlas24_synth_f32_runner.js":()=>vn(()=>import("./dkatlas24_synth_f32_runner-Bb7lxqr0.js"),[],import.meta.url),"./webgpu_runners/dkatlas24_synth_runner.js":()=>vn(()=>import("./dkatlas24_synth_runner-5rLWbXWF.js"),[],import.meta.url),"./webgpu_runners/mindgrab_runner.js":()=>vn(()=>import("./mindgrab_runner-B-UQtXej.js"),[],import.meta.url),"./webgpu_runners/model16chan18cls_f32_runner.js":()=>vn(()=>import("./model16chan18cls_f32_runner-B5FaUMez.js"),[],import.meta.url),"./webgpu_runners/model16chan18cls_runner.js":()=>vn(()=>import("./model16chan18cls_runner-aMK3m7Gj.js"),[],import.meta.url),"./webgpu_runners/model24chan18cls_gdice_prio_probability_runner.js":()=>vn(()=>import("./model24chan18cls_gdice_prio_probability_runner-BHqpfuCi.js"),[],import.meta.url),"./webgpu_runners/model24chan18cls_gdice_prio_runner.js":()=>vn(()=>import("./model24chan18cls_gdice_prio_runner-B5cN26gD.js"),[],import.meta.url)});function Ni(){const e=Object.keys(Bn).map(t=>{const n=t.match(/\/([^\/]+)_runner\.js$/);return n?n[1]:null}).filter(Boolean);return Array.from(new Set([...Vn,...e]))}function Ti(e){if(Vn.has(e))return()=>Fe(null,null,function*(){return Vs});const t=`./webgpu_runners/${e}_runner.js`;if(Bn[t])return Bn[t];const n=e.toLowerCase();for(const s of Vn)if(s.toLowerCase()===n)return()=>Fe(null,null,function*(){return Vs});for(const[s,o]of Object.entries(Bn))if(s.toLowerCase().includes(`/${n}_runner.js`))return o;for(const[s,o]of Object.entries(Bn))if(s.includes(e))return o;return null}function Ei(e){if(Vn.has(e))return!0;const t=`./webgpu_runners/${e}_runner.js`;if(Bn[t])return!0;const n=e.toLowerCase();for(const o of Vn)if(o.toLowerCase()===n)return!0;const s=`/${n}_runner.js`;return Object.keys(Bn).some(o=>o.toLowerCase().endsWith(s))}function Di(e,t){if(typeof Float16Array=="undefined")throw new Error("Float16Array unavailable: cannot cast fp32 master weights to fp16.");const n=new DataView(e.buffer,e.byteOffset,e.byteLength),s=Number(n.getBigUint64(0,!0)),o=JSON.parse(new TextDecoder("utf8").decode(e.subarray(8,8+s))),a=8+s;if(!Object.entries(o).some(([p,g])=>p!=="__metadata__"&&g.dtype==="F32"))return e;const i={},u=[];let l=0;for(const[p,g]of Object.entries(o)){if(p==="__metadata__"){i[p]=g;continue}const[v,k]=g.data_offsets,_=e.subarray(a+v,a+k);let b,S;if(g.dtype==="F32"){const M=new Float32Array(_.slice().buffer),h=new Float16Array(M);b=new Uint8Array(h.buffer),S="F16"}else b=_,S=g.dtype;i[p]={dtype:S,shape:g.shape,data_offsets:[l,l+b.byteLength]},u.push(b),l+=b.byteLength}const c=new TextEncoder().encode(JSON.stringify(i)),m=(8-c.byteLength%8)%8,d=new Uint8Array(8+c.byteLength+m+l);new DataView(d.buffer).setBigUint64(0,BigInt(c.byteLength+m),!0),d.set(c,8),d.fill(32,8+c.byteLength,8+c.byteLength+m);let f=8+c.byteLength+m;for(const p of u)d.set(p,f),f+=p.byteLength;return console.log("[WebGPU] Cast fp32 master weights -> fp16."),d}function Vi(e,t){try{const n=r=>!!(e.features&&e.features.has&&e.features.has(r)),s=e.limits||{},o=typeof navigator!="undefined"&&navigator.userAgent||"unknown",a=/Safari/.test(o)&&!/Chrome|Chromium|Android/.test(o);console.log("[SAFARI-DEBUG] ===== WebGPU device capabilities ====="),console.log("[SAFARI-DEBUG] model:",(t==null?void 0:t.modelName)||(t==null?void 0:t.webgpu_runner)||"(unknown)"),console.log("[SAFARI-DEBUG] userAgent:",o,"| classified Safari:",a),console.log("[SAFARI-DEBUG] shader-f16:",n("shader-f16")),console.log("[SAFARI-DEBUG] features:",e.features?Array.from(e.features):"(none)"),console.log("[SAFARI-DEBUG] limits:",{maxBufferSize:s.maxBufferSize,maxStorageBufferBindingSize:s.maxStorageBufferBindingSize,maxComputeInvocationsPerWorkgroup:s.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:s.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:s.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:s.maxComputeWorkgroupSizeZ,maxComputeWorkgroupsPerDimension:s.maxComputeWorkgroupsPerDimension}),console.log("[SAFARI-DEBUG] BC_WEBGPU_DEBUG (logits readback):",typeof window!="undefined"&&!!window.BC_WEBGPU_DEBUG),console.log("[SAFARI-DEBUG] =======================================")}catch(n){console.warn("[SAFARI-DEBUG] capability dump failed:",n==null?void 0:n.message)}}function Br(){return typeof requestAnimationFrame!="function"?new Promise(e=>setTimeout(e,0)):new Promise(e=>{let t=!1;const n=()=>{t||(t=!0,e())},s=setTimeout(n,25);requestAnimationFrame(()=>{clearTimeout(s),setTimeout(n,0)})})}const Hi=6,Xi=4,kn=new Map,ks=new Map,Pn=new Map,yn=new WeakMap,Ps=new WeakSet;function ji(e){$n(e)}function Yi(e){return Fe(this,null,function*(){if(!(!e||Ps.has(e))){Ps.add(e);try{yield uo(e)}catch(t){Ps.delete(e),console.debug("[WebGPU] Background pipeline warmup skipped:",(t==null?void 0:t.message)||t)}}})}function Fr(e,{keepSharedWorkspace:t=!1}={}){var n;if(e)try{if(typeof((n=e.execute)==null?void 0:n.dispose)=="function")e.execute.dispose({keepSharedWorkspace:t});else if(e.ownedBuffers)for(const s of e.ownedBuffers)s.destroy()}catch(s){console.warn("[WebGPU] Failed to dispose cached runner buffers:",s)}}function Ki(e,t,n,s){var o,a,r,i,u,l,c,m,d,f,p,g,v,k,_,b,S,M,h;return JSON.stringify([e,t,n,(o=s.id)!=null?o:null,(a=s.numClasses)!=null?a:null,(r=s.outputType)!=null?r:null,(i=s.dilations)!=null?i:null,(u=s.activation)!=null?u:null,(l=s.quantize8Bit)!=null?l:null,(c=s.forceFP32)!=null?c:null,(m=s.disableF16)!=null?m:null,(d=s.disableSubgroups)!=null?d:null,(f=s.disableConeSkip)!=null?f:null,(p=s.forceLowMem128)!=null?p:null,(g=s.webgpuExecMode)!=null?g:null,(v=s.softmaxTemperature)!=null?v:null,(k=s.brainSupportTemperature)!=null?k:null,(_=s.brainSupportPower)!=null?_:null,(b=s.partialVolumeSigma)!=null?b:null,(S=s.probabilityGroups)!=null?S:null,(M=s.probabilityDisplay)!=null?M:null,(h=s.classifierBias)!=null?h:null])}function Oo(e){const t=kn.get(e);if(t)return kn.delete(e),kn.set(e,t),Promise.resolve(t);const n=ks.get(e);if(n)return n;const s=Fe(null,null,function*(){let o;try{const r=yield fetch(e);if(!r.ok)throw new Error(`HTTP ${r.status}: ${r.statusText}`);o=yield r.arrayBuffer()}catch(r){throw new Error(`Failed to load weights from '${e}': ${r.message}`)}const a=new Uint8Array(o);for(kn.set(e,a);kn.size>Hi;){const r=kn.keys().next().value;kn.delete(r)}return a}).finally(()=>{ks.delete(e)});return ks.set(e,s),s}function Zi(e,t,n,s){if(!n)return e;const o=Pn.get(t);if(o)return Pn.delete(t),Pn.set(t,o),o;const a=Di(e);for(Pn.set(t,a);Pn.size>Xi;){const r=Pn.keys().next().value;Pn.delete(r)}return a}function Hs(e,t){return Fe(this,null,function*(){const n=[],s=e.createBuffer.bind(e);e.createBuffer=o=>{const a=s(o);return n.push(a),a};try{return{result:yield t(),buffers:n}}finally{e.createBuffer=s}})}function Xs(e){let t=0;for(const n of e)t+=Number(n==null?void 0:n.size)||0;return t}function As(e){for(const t of e)try{t.destroy()}catch(n){}}function Qi(e,t,n){return Fe(this,null,function*(){var M,h,x,P,$,R,C;const s=(M=Gi())!=null?M:ei(e,t);let o=t.webgpu_runner,a=t.webgpu_safetensor;const r=!!(e.features&&e.features.has&&e.features.has("shader-f16"));let i=!1;s&&(t.forceFP32?(i=!0,console.log("[WebGPU] forceFP32: using fp32 runner and weights.")):!r&&Ei(`${o}_f32`)&&(i=!0,console.log("[WebGPU] shader-f16 not supported on this device -> auto-selecting fp32 runner and weights.")),i&&(o=`${o}_f32`,a=a.replace(".safetensors","_f32.safetensors")),t.enableTTA&&t.webgpuTTArunner&&(console.log("[WebGPU] TTA Enabled: Switching to TTA runner and weights."),o=`${o}_tta`,a=a.replace(".safetensors","_tta.safetensors")));const l=Ki(s?"runner":"native",s?o:"webgpu_native",a,t),c=yn.get(e);if(c&&c.runnerKey===l)return Bt(ut({},c),{cacheHit:!0});const m=!!(s&&Oi(o));if(n("Loading model…",.1),c&&(yn.delete(e),Fr(c,{keepSharedWorkspace:m})),m||$n(e),Vi(e,t),s)console.log(`[WebGPU-native] not used for ${t.modelName||t.webgpu_runner}: ${s}`);else{let z=[];try{const L=yield Oo(a),j=yield Hs(e,()=>si(e,L,n,t));z=j.buffers;const Q=j.result;Q.kernels="hand-written";const oe={runnerKey:l,runnerName:"webgpu_native",weightsPath:a,execute:Q,supportsGpuNativeIO:!1,ownedBuffers:z,gpuBytes:Xs(z)};return yn.set(e,oe),console.log("[WebGPU-native] Using hand-written WebGPU kernels."),Bt(ut({},oe),{cacheHit:!1})}catch(L){As(z),console.warn("[WebGPU-native] falling back to the tinygrad runner:",(L==null?void 0:L.message)||L)}}const d=m?()=>Fe(null,null,function*(){return Vs}):Ti(o);if(!d){const z=Ni();throw new Error(`Runner '${o}' not found. Available runners: ${z.join(", ")||"none"}. Looking in: ./webgpu_runners/`)}const[f,p]=yield Promise.all([d(),Oo(a)]);if(!f.setupNet&&!((h=f.default)!=null&&h.setupNet))throw new Error(`Runner module '${o}' doesn't export 'setupNet'. Exported keys: ${Object.keys(f).join(", ")}`);const g=!!((P=f.supportsF32Fallback)!=null?P:(x=f.default)!=null&&x.supportsF32Fallback),v=!!((R=f.supportsGpuNativeIO)!=null?R:($=f.default)!=null&&$.supportsGpuNativeIO);!i&&!r&&!g&&console.warn(`[WebGPU] shader-f16 not supported and no fp32 runner ('${o}_f32') available; the fp16 runner will likely fail and fall back to WebGL2.`);const _=Zi(p,a,!i&&!g),b=f.setupNet||((C=f.default)==null?void 0:C.setupNet);let S=[];try{const z=yield Hs(e,()=>b(e,_,n,t));S=z.buffers;const L=z.result;if(typeof L!="function")throw As(S),new Error(`setupNet for '${o}' didn't return a function. Returned type: ${typeof L}`);const j={runnerKey:l,runnerName:o,weightsPath:a,execute:L,supportsGpuNativeIO:v,ownedBuffers:typeof L.dispose=="function"?null:S,gpuBytes:typeof L.gpuBytes=="function"?L.gpuBytes():Xs(S)};return yn.set(e,j),Bt(ut({},j),{cacheHit:!1})}catch(z){m&&$n(e),As(S);const L=new Error(`Failed to setup network for '${o}': ${z.message}`,{cause:z});throw z!=null&&z.oomError&&(L.oomError=z.oomError),L}})}function Ji(e,t,n,s,o,a,r){return Fe(this,null,function*(){var d,f,p,g;const i=n.outputType==="probability";console.log("Starting WebGPU inference..."),r(i?"Starting tissue estimation…":"Starting segmentation…",0);const u=ya(n,xa.WEBGPU);u.isModelFullVol=!0;let l=!1,c=null;const m=ka(n);try{if(!e)throw new Error("WebGPU device is required but not provided");if(!(n!=null&&n.webgpu_runner))throw new Error("Model entry must specify webgpu_runner property");if(!(n!=null&&n.webgpu_safetensor))throw new Error("Model entry must specify webgpu_safetensor property");const v=n.webgpuStorageSize||335544320;if(e.limits){const A=re=>(re/1048576).toFixed(0),K=(d=e.limits.maxStorageBufferBindingSize)!=null?d:1/0,G=(f=e.limits.maxBufferSize)!=null?f:1/0;if(K<v||G<v){const re=A(Math.min(K,G)),ie=A(v),ae=`[WebGPU] Device buffer limit (${re} MB) is below the ${ie} MB this model needs - using WebGL2 fallback.`;throw console.warn(ae),new Error(ae)}}e.pushErrorScope("out-of-memory"),l=!0;const k=performance.now();c=yield Qi(e,n,r);const _=((performance.now()-k)/1e3).toFixed(4),b=performance.now();r("Preparing volume…",.25);const S=[256,256,256],M=c.supportsGpuNativeIO&&!!n.enableTranspose&&!n.inputPermutation,h=c.supportsGpuNativeIO&&!!n.enableTranspose&&!n.outputPermutation;let x,P;if(n.enableQuantileNorm){const{qmin:A,qmax:K}=_a(o);x=A,P=K-A}else{const{min:A,max:K}=ba(o);x=A,P=K-A}const $=P===0?1:P;let R=null,C,z=S;if(M)m&&(R=yo(o,x,$)),C=o;else{const A=yo(o,x,$);if(m&&(R=A),n.inputPermutation){console.log(`[WebGPU] Permuting Input: ${n.inputPermutation}`);const K=n.inputPermutation;z=[S[K[0]],S[K[1]],S[K[2]]],C=qn(A,S,K)}else n.enableTranspose?C=qn(A,S,[2,1,0]):C=A}const L=((performance.now()-b)/1e3).toFixed(4);r("",.3),r(i?"Estimating tissue maps…":"Segmenting…",.3),yield Br();const j=performance.now(),Q=c.supportsGpuNativeIO?(A,K)=>{const G=Math.max(0,Math.min(1,Number(A)||0));r(K?`Segmenting… · ${K}`:"",.3+.6*G)}:void 0,oe=M||h||Q?{gpuNativeInput:M,gpuNativeOutput:h,normOffset:x,normRange:$,onProgress:Q}:void 0,w=yield Hs(e,()=>oe?c.execute(C,oe):c.execute(C)),B=w.result;if(typeof c.execute.gpuBytes=="function"){c.gpuBytes=c.execute.gpuBytes();const A=yn.get(e);A&&A.runnerKey===c.runnerKey&&(A.gpuBytes=c.gpuBytes)}else if(w.buffers.length>0){c.gpuBytes=(c.gpuBytes||0)+Xs(w.buffers),c.ownedBuffers&&c.ownedBuffers.push(...w.buffers);const A=yn.get(e);A&&A.runnerKey===c.runnerKey&&(A.gpuBytes=c.gpuBytes)}l=!1;const W=yield e.popErrorScope();if(W){const A=new Error(`WebGPU out of memory (${W.message||"allocation failed"})`);throw A.oomError=W,A}if(!B||!Array.isArray(B))throw new Error(`Inference didn't return expected array format. Returned: ${typeof B}`);const O=((performance.now()-j)/1e3).toFixed(4),T=(c.gpuBytes||0)/1048576;if(u.GPU_Memory_MiB=Math.round(T),u.WebGPU_Kernels=c.execute.kernels||"tinygrad",typeof c.execute.__v4Plan=="function"){const A=c.execute.__v4Plan();u.WebGPU_V4_Layout=A.layout,u.WebGPU_V4_Exec=A.execMode,u.WebGPU_V4_Reason=A.reason,Number.isFinite(A.probeMs)&&(u.WebGPU_V4_Probe_ms=Number(A.probeMs.toFixed(1))),typeof window!="undefined"&&window.webgpuDiagnostics&&(window.webgpuDiagnostics.v4Plan={layout:A.layout,execMode:A.execMode,reason:A.reason,tier:A.tier,probeMs:A.probeMs,estFullLayerMs:A.estFullLayerMs,fromCache:A.fromCache,safeMode:A.safeMode})}const F=T>=1024?`${(T/1024).toFixed(2)} GiB`:`${Math.round(T)} MiB`;console.log(`WebGPU inference took ${O}s (${u.WebGPU_Kernels} kernels, ${F} GPU memory).`),r("Finishing up…",.9),console.log("Inference result shapes:",B.map(A=>A==null?void 0:A.length));const D=n.outputPermutation||(n.enableTranspose?[2,1,0]:null),J=performance.now();let te;const H={};if(m){if(B.length!==3)throw new Error(`CAT-lite expected three tissue maps; received ${B.length}.`);r("Refining tissue fractions…",.92),te=yield Ga(B,R,n,u,h?K=>K:K=>D?qn(K,z,D):K instanceof Float32Array?K:Float32Array.from(K),S),R=null}else if(i){const A=B[0];te=h?A:D?qn(A,z,D):A instanceof Float32Array?A:Float32Array.from(A),$o(te,!0,"probability")}else{const A=B[0];B[0]=null;let K;h?K=A instanceof Uint8Array?A:new Uint8Array(A):D?K=ha(A,z,D):K=A instanceof Uint8Array?A:new Uint8Array(A),$o(K,!1,"segmentation"),te=yield qa(K,o,n,t,H,S,{transferLabels:!0})}const ue=((performance.now()-J)/1e3).toFixed(4),_e=performance.now();yield a(te,t,n,H.mask);const de=((performance.now()-_e)/1e3).toFixed(4);if(i)m||(u.Output_Type="Continuous tissue probability",u.Tissue=n.probabilityDisplay||"grayMatter",u.Softmax_Temperature=(p=n.softmaxTemperature)!=null?p:1);else{const A=wa(te),K=n.numClasses||A;$a(u,K,A)}Sa(u,O,ue,{Preprocess_t:L,Setup_t:_,Display_t:de}),console.log(`[Timing] WebGPU | ${n.modelName} | setup=${(Number(_)*1e3).toFixed(1)}ms prep=${(Number(L)*1e3).toFixed(1)}ms infer=${(Number(O)*1e3).toFixed(1)}ms post=${(Number(ue)*1e3).toFixed(1)}ms disp=${(Number(de)*1e3).toFixed(1)}ms cache=${c.cacheHit?"hit":"miss"}`);const ce=`${Number(O).toFixed(1)} s`,Y=i?`Tissue maps finished (${ce})`:`Segmentation finished (${ce})`,ne=!i&&((g=n.numClasses)!=null?g:0)>2?t!=null&&t.isTouchPrimary?" · Open Stats to isolate a region":" · Option/Alt-click a region to isolate":"";r(`${Y}${ne}`,1,"",u)}catch(v){if(console.error("WebGPU Inference Error:",v),c&&(yn.get(e)===c&&yn.delete(e),Fr(c),c=null),l&&e){l=!1;try{const b=yield e.popErrorScope();b&&v&&typeof v=="object"&&!v.oomError&&(v.oomError=b)}catch(b){}}let k=(v==null?void 0:v.message)||String(v);v!=null&&v.oomError&&!/out[- ]of[- ]memory|\boom\b/i.test(k)&&(k=`${k} (WebGPU out of memory: ${v.oomError.message||"allocation failed"})`),k.includes("not found")?k+=". Check that the runner file exists and the name matches.":k.includes("fetch")?k+=". Check network connection and file paths.":k.includes("binding size")&&(k+=". GPU memory limit exceeded."),Ma(u,k,"WebGPU inference failed");const _=(n==null?void 0:n.__v4PlanReasonOverride)==="safe-mode-retry"?"WebGPU (low-memory retry) Error":"WebGPU Error";throw r("",-1,`${_}: ${k}`,u),v}})}const el={batchSize:1,numOfChan:1,isColorEnable:!0,isAutoColors:!0,bgLabelValue:0,drawBoundingVolume:!1,isGPU:!0,isBrainCropMaskBased:!0,showPhase1Output:!1,isPostProcessEnable:!0,fillSuppressedWithNeighborLabel:!1,diagnoseEnclosedComponents:!1,isContoursViewEnable:!1,browserArrayBufferMaxZDim:30,telemetryFlag:!1,chartXaxisStepPercent:10,uiSampleName:"BC_UI_Sample",atlasSelectedColorTable:"Fire"};function No(e,t=!0){if(!e)return e;const o=e,{turbo:n}=o,s=bo(o,["turbo"]);return!t||!n?s:Bt(ut(ut({},s),n),{isTurboActive:!0})}const An=[{id:2,type:"Brain_Extraction",path:"/models/mindgrab/model.json",modelName:"🪓🧠 Omnimodal Skull Stripping",webgpu_safetensor:"./models/mindgrab/model.safetensors",webgpu_runner:"mindgrab",classifierBias:[1.525439739227295,-1.5258055925369263],webgpuTTArunner:!1,forceFP32:!1,webgpuStorageSize:503316480,numClasses:2,turbo:{webgpu_runner:"mindgrab_int8",quantize8Bit:!0,forceFP32:!1,webgpuTTArunner:!1,webgpuStorageSize:83886080,warning:"Runs via the 8-bit V4 WebGPU engine (~3.7s on M1 WebGPU, auto-scaling from 160 MiB down to 80 MiB max buffer on mobile) or native WebGL2."},preModelId:null,preModelPostProcess:!1,isBatchOverlapEnable:!1,numOverlapBatches:0,enableTranspose:!0,isPostProcessEnable:!0,enableCrop:!0,cropPadding:20,autoThreshold:.5,enableQuantileNorm:!0,filterOutWithPreMask:!1,enableSeqConv:!1,textureSize:0,warning:"This model may need dedicated graphics card.  For more info please check with Browser Resources <i class='fa fa-cogs'></i>.",inferenceDelay:100,description:"Omnimodal skull stripping (MindGrab) delivering high-accuracy brain extraction across T1, T2, FLAIR, DWI, EPI, MRA, PDw, qT1, CT, and PET via the 8-bit V4 WebGPU engine (80 MiB mobile / 160 MiB desktop max buffer) or native WebGL2."},{id:21,type:"Atlas",path:"/models/model24chan18cls_gdice_prio/model.json",modelName:"🪓 Subcortical + Tissue",colormapPath:"./models/model24chan18cls_gdice_prio/colormap.json",webgpu_safetensor:"./models/model24chan18cls_gdice_prio/model.safetensors",webgpu_runner:"model24chan18cls_gdice_prio",forceFP32:!1,webgpuStorageSize:1610612736,numClasses:18,turbo:{webgpu_runner:"mindmap24_int8",quantize8Bit:!0,forceFP32:!1,webgpuStorageSize:125829120,warning:"Runs via the 8-bit V4 WebGPU engine (~3.0s on M1 WebGPU, auto-scaling from 240 MiB down to 120 MiB max buffer on mobile) or native WebGL2."},preModelId:null,preModelPostProcess:!1,isBatchOverlapEnable:!1,numOverlapBatches:0,enableTranspose:!0,enableCrop:!0,cropPadding:20,autoThreshold:0,enableQuantileNorm:!0,filterOutWithPreMask:!1,enableSeqConv:!0,textureSize:0,warning:"Runs via the 8-bit V4 WebGPU engine (120–240 MiB max buffer) or native WebGL2.",inferenceDelay:100,description:"Primary T1w brain parcellation into 17 regions (gray and white matter plus subcortical structures) via a 24-channel gridding-free MeshNet (MindMap-18 v4.0: sharp sulci, clinical atrophy sensitivity, and slice/noise/bias robustness), accelerated by the 8-bit V4 WebGPU engine (120 MiB mobile / 240 MiB desktop max buffer)."},{id:23,type:"Probability_Map",path:"/models/model24chan18cls_gdice_prio/model.json",modelName:"⅔🧠 Tissue fraction maps (GM/WM/CSF)",webgpu_safetensor:"./models/model24chan18cls_gdice_prio/model.safetensors",webgpu_runner:"model24chan18cls_gdice_prio_probability",forceFP32:!1,webgpuStorageSize:1610612736,numClasses:18,turbo:{webgpu_runner:"mindmap24_int8",quantize8Bit:!0,forceFP32:!1,webgpuStorageSize:125829120,warning:"Experimental neural-assisted partial-volume estimate (~3.5s on M1 WebGPU, auto-scaling from 240 MiB down to 120 MiB max buffer on mobile)."},outputType:"probability",probabilityPostprocess:"cat-lite",softmaxTemperature:2,brainSupportTemperature:1,brainSupportPower:1,partialVolumeSigma:.65,probabilityDisplay:"grayMatter",probabilityTissues:[{name:"gm",tint:[255,64,64]},{name:"wm",tint:[255,255,255]},{name:"csf",tint:[64,128,255]}],probabilityOverlayFloor:128,probabilityOverlayAlpha:48,probabilityDisplayMin:.03,probabilityUnderlayOpacity:.1,probabilityGroups:{grayMatter:[2,6,7,8,9,10,14,15,16,17],whiteMatter:[1,5],csf:[3,4,11,12]},catLitePurePriorPower:3,catLitePriorStrength:.8,catLiteIntensityStrength:.75,catLiteMixelPrior:.35,catLiteCsfWmMixelPrior:6,catLiteSpatialWeight:.25,catLiteMinSupport:.03,catLiteSigmaFloor:.025,catLiteBiasBlockSize:16,catLiteBiasSmoothPasses:3,preModelId:null,preModelPostProcess:!1,isBatchOverlapEnable:!1,numOverlapBatches:0,enableTranspose:!0,enableCrop:!0,enableQuantileNorm:!0,enableFovRecenter:!1,enableFovInflate:!1,warning:"Experimental neural-assisted mixed-class partial-volume estimate, not CAT12.",inferenceDelay:100,description:"CAT-inspired GM/WM/CSF partial-volume estimate. The 24-channel model supplies joint GM/WM/CSF priors; normalized T1 intensity, a coarse local bias estimate, spatial regularization, and explicit GM-CSF/GM-WM mixture classes produce continuous GM, WM and CSF fractions. Experimental and not a CAT12 result."},{id:5,type:"Atlas",path:"/models/model24chan104cls_v3_repbn/model.json",modelName:"🪓🔪 Desikan-Killiany Atlas",colormapPath:"./models/model24chan104cls_v3_repbn/colormap.json",webgpu_safetensor:"./models/model24chan104cls_v3_repbn/model.safetensors",webgpu_runner:"dkatlas24_synth",forceFP32:!1,webgpuStorageSize:1610612736,numClasses:104,turbo:{webgpu_runner:"dkatlas24_int8",quantize8Bit:!0,forceFP32:!1,webgpuStorageSize:125829120,warning:"Runs via the 8-bit V4 WebGPU engine (~3.0s on M1 WebGPU, auto-scaling from 240 MiB down to 120 MiB max buffer on mobile) or native WebGL2."},preModelId:null,preModelPostProcess:!1,isBatchOverlapEnable:!1,numOverlapBatches:0,enableTranspose:!0,enableCrop:!0,cropPadding:20,autoThreshold:0,enableQuantileNorm:!0,filterOutWithPreMask:!1,enableSeqConv:!0,textureSize:0,warning:"Runs via the 8-bit V4 WebGPU engine (120–240 MiB max buffer) or native WebGL2.",inferenceDelay:100,description:"Primary 104-region Desikan-Killiany atlas parcellation (cortical + subcortical + 5-part corpus callosum) for research and clinical T1-weighted MRI (MindSnap-104 v4.0: sharp sulci, clinical atrophy sensitivity, spotless CSF/cerebellum), running via the 8-bit V4 WebGPU engine (~3.0s on M1, 120 MiB mobile / 240 MiB desktop max buffer) or native WebGL2."},{id:4,type:"Atlas",path:"/models/model24chan50cls/model.json",modelName:"🪓🔪 Desikan-Killiany 50",colormapPath:"./models/model24chan50cls/colormap.json",webgpu_safetensor:"./models/model24chan50cls/model.safetensors",webgpu_runner:"meshnet_fast_v4",forceFP32:!1,webgpuStorageSize:805306368,numClasses:50,turbo:{webgpu_runner:"meshnet_fast_v4",quantize8Bit:!0,forceFP32:!1,webgpuStorageSize:125829120,warning:"Runs via the 8-bit V4 WebGPU engine (~3.0s on M1 WebGPU, auto-scaling from 240 MiB down to 120 MiB max buffer on mobile) or native WebGL2."},preModelId:null,preModelPostProcess:!1,isBatchOverlapEnable:!1,numOverlapBatches:0,enableTranspose:!0,enableCrop:!0,cropPadding:20,autoThreshold:0,enableQuantileNorm:!0,filterOutWithPreMask:!1,enableSeqConv:!0,textureSize:0,warning:"Runs via the 8-bit V4 WebGPU engine (120–240 MiB max buffer) or native WebGL2.",inferenceDelay:100,description:"Bilateral 50-region Desikan-Killiany cortical + subcortical + corpus callosum parcellation with built-in skull stripping (MindSnap-50 v4.0: sharp sulci and clinical atrophy sensitivity), running via the 8-bit V4 WebGPU engine (~3.0s on M1, 120 MiB mobile / 240 MiB desktop max buffer) or native WebGL2."},{id:6,type:"Divider",modelName:"-----------------",path:null},{id:3,type:"Atlas",path:"/models/model16chan18cls/model.json",modelName:"⚡🪓 Subcortical + Tissue",colormapPath:"./models/model16chan18cls/colormap.json",webgpu_safetensor:"./models/model16chan18cls/model.safetensors",webgpu_runner:"model16chan18cls",forceFP32:!1,webgpuStorageSize:536870912,numClasses:18,turbo:{webgpu_runner:"model16chan18cls_int8",quantize8Bit:!0,forceFP32:!1,webgpuStorageSize:83886080,warning:"Ultra-fast 16-channel MindMap v3.5 (~1.7s on M1 WebGPU, auto-scaling from 160 MiB down to 80 MiB max buffer on mobile)."},preModelId:null,preModelPostProcess:!1,isBatchOverlapEnable:!1,numOverlapBatches:0,enableTranspose:!0,enableCrop:!0,cropPadding:20,autoThreshold:0,enableQuantileNorm:!0,filterOutWithPreMask:!1,enableSeqConv:!0,textureSize:0,warning:"Runs via the 8-bit V4 WebGPU engine (80–160 MiB max buffer) or native WebGL2.",inferenceDelay:100,description:"Ultra-fast 17-region brain parcellation (gray and white matter plus subcortical structures) via our 84K-parameter 16-channel MeshNet (MindMap-16ch v3.5), running in ~1.7s on M1 WebGPU with an 80 MiB mobile / 160 MiB desktop buffer footprint."},{id:14,type:"Atlas",path:"/models/model24chan104cls_synth/model.json",modelName:"🪓🔪 Desikan-Killiany (lesion scans)",colormapPath:"./models/model24chan104cls_synth/colormap.json",webgpu_safetensor:"./models/model24chan104cls_synth/model.safetensors",webgpu_runner:"dkatlas24_synth",forceFP32:!1,webgpuStorageSize:1610612736,numClasses:104,turbo:{webgpu_runner:"dkatlas24_int8",quantize8Bit:!0,forceFP32:!1,webgpuStorageSize:125829120,warning:"Runs via the 8-bit V4 WebGPU engine (~3.0s on M1 WebGPU, auto-scaling from 240 MiB down to 120 MiB max buffer on mobile) or native WebGL2."},preModelId:null,preModelPostProcess:!1,isBatchOverlapEnable:!1,numOverlapBatches:0,enableTranspose:!0,enableCrop:!0,cropPadding:20,autoThreshold:0,enableQuantileNorm:!0,filterOutWithPreMask:!1,enableSeqConv:!0,textureSize:0,warning:"Runs via the 8-bit V4 WebGPU engine (120–240 MiB max buffer) or native WebGL2.",inferenceDelay:100,description:"Desikan-Killiany 104-region parcellation variant retained for scans with large focal lesions, running via the 8-bit V4 WebGPU engine (120–240 MiB max buffer) or native WebGL2."}];function co(){return Fe(this,null,function*(){return navigator.userAgent.indexOf("OPR/")>-1?"Opera":navigator.userAgent.indexOf("Edg/")>-1?"Edge":navigator.userAgent.indexOf("Falkon/")>-1?"Falkon":navigator.userAgent.indexOf("Chrome/")>-1?"Chrome":navigator.userAgent.indexOf("Firefox/")>-1?"Firefox":navigator.userAgent.indexOf("Safari/")>-1?"Safari":navigator.userAgent.indexOf("MSIE/")>-1||navigator.userAgent.indexOf("rv:")>-1?"IExplorer":"Unknown"})}function tl(){return Fe(this,null,function*(){return navigator.userAgent.indexOf("OPR/")>-1?parseInt(navigator.userAgent.split("OPR/")[1]):navigator.userAgent.indexOf("Edg/")>-1?parseInt(navigator.userAgent.split("Edg/")[1]):navigator.userAgent.indexOf("Falkon/")>-1?parseInt(navigator.userAgent.split("Falkon/")[1]):navigator.userAgent.indexOf("Chrome/")>-1?parseInt(navigator.userAgent.split("Chrome/")[1]):navigator.userAgent.indexOf("Firefox/")>-1?parseInt(navigator.userAgent.split("Firefox/")[1]):navigator.userAgent.indexOf("Safari/")>-1?parseInt(navigator.userAgent.split("Safari/")[1]):navigator.userAgent.indexOf("MSIE/")>-1||navigator.userAgent.indexOf("rv:")>-1?parseInt(navigator.userAgent.split("MSIE/")[1]):1/0})}function nl(){return Fe(this,null,function*(){return navigator.userAgent.indexOf("Win")>-1?"Windows":navigator.userAgent.indexOf("Mac")>-1?"MacOS":navigator.userAgent.indexOf("Linux")>-1?"Linux":navigator.userAgent.indexOf("UNIX")>-1?"UNIX":"Unknown"})}function sl(e){return Fe(this,null,function*(){return e?(console.log("WebGl2 is enabled"),!0):(console.log(typeof WebGL2RenderingContext!="undefined"?"WebGL2 may be disabled. Please try updating video card drivers":"WebGL2 is not supported"),!1)})}function ol(e){return Fe(this,null,function*(){let t;if(e&&(t=e.getExtension("WEBGL_debug_renderer_info"),t)){const n=e.getParameter(t.UNMASKED_VENDOR_WEBGL);return n.indexOf("(")>-1&&n.indexOf(")")>-1?n.substring(n.indexOf("(")+1,n.indexOf(")")):n}return null})}function rl(e){return Fe(this,null,function*(){if(e){const t=e.getExtension("WEBGL_debug_renderer_info");return t?e.getParameter(t.UNMASKED_VENDOR_WEBGL):null}else return null})}function al(e){return Fe(this,null,function*(){if(e){if(co()==="Firefox")return e.getParameter(e.RENDERER);const t=e.getExtension("WEBGL_debug_renderer_info");return t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):null}else return null})}function il(e){return Fe(this,null,function*(){let t;if(e){if(co()==="Firefox")return e.getParameter(e.RENDERER);if(t=e.getExtension("WEBGL_debug_renderer_info"),t){let n=e.getParameter(t.UNMASKED_RENDERER_WEBGL);return n.indexOf("(")>-1&&n.indexOf(")")>-1&&n.indexOf("(R)")===-1&&(n=n.substring(n.indexOf("(")+1,n.indexOf(")")),n.split(",").length===3)?n.split(",")[1].trim():n}}return null})}function ll(){return Fe(this,null,function*(){return navigator.hardwareConcurrency})}function ul(){return Fe(this,null,function*(){return/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor)})}function cl(e,t=null){return Fe(this,null,function*(){var s;const n=new Date;if(e.isModelFullVol?e.Brainchop_Ver="FullVolume":e.Brainchop_Ver="SubVolumes",e.Total_t=(Date.now()-e.startTime)/1e3,delete e.startTime,e.Date=parseInt(n.getMonth()+1)+"/"+n.getDate()+"/"+n.getFullYear(),e.Browser=yield co(),e.Browser_Ver=yield tl(),e.OS=yield nl(),e.WebGL2=yield sl(t),e.GPU_Vendor=yield ol(t),e.GPU_Card=yield il(t),e.GPU_Vendor_Full=yield rl(t),e.GPU_Card_Full=yield al(t),e.CPU_Cores=yield ll(),e.Which_Brainchop="latest",(yield ul())&&(e.Heap_Size_MB=window.performance.memory.totalJSHeapSize/(1024*1024).toFixed(2),e.Used_Heap_MB=window.performance.memory.usedJSHeapSize/(1024*1024).toFixed(2),e.Heap_Limit_MB=window.performance.memory.jsHeapSizeLimit/(1024*1024).toFixed(2)),t){console.log("MAX_TEXTURE_SIZE :",t.getParameter(t.MAX_TEXTURE_SIZE)),console.log("MAX_RENDERBUFFER_SIZE :",t.getParameter(t.MAX_RENDERBUFFER_SIZE));const o=t.getExtension("WEBGL_debug_renderer_info");console.log("VENDOR WEBGL:",t.getParameter((s=o==null?void 0:o.UNMASKED_VENDOR_WEBGL)!=null?s:t.VENDOR)),e.Texture_Size=t.getParameter(t.MAX_TEXTURE_SIZE)}else e.Texture_Size=null;return e})}const zs={bankssts:1,caudalanteriorcingulate:2,caudalmiddlefrontal:3,cuneus:5,entorhinal:6,fusiform:7,inferiorparietal:8,inferiortemporal:9,isthmuscingulate:10,lateraloccipital:11,lateralorbitofrontal:12,lingual:13,medialorbitofrontal:14,middletemporal:15,parahippocampal:16,paracentral:17,parsopercularis:18,parsorbitalis:19,parstriangularis:20,pericalcarine:21,postcentral:22,posteriorcingulate:23,precentral:24,precuneus:25,rostralanteriorcingulate:26,rostralmiddlefrontal:27,superiorfrontal:28,superiorparietal:29,superiortemporal:30,supramarginal:31,frontalpole:32,temporalpole:33,transversetemporal:34,insula:35},fl=new Set(["BG","Unknown","background","Background"]),To={"Left-Cerebral-White-Matter":2,"Right-Cerebral-White-Matter":41,"Left-Cerebral-Cortex":3,"Right-Cerebral-Cortex":42,"Left-Lateral-Ventricle":4,"Right-Lateral-Ventricle":43,"Left-Inf-Lat-Vent":5,"Right-Inf-Lat-Vent":44,"Left-Cerebellum-White-Matter":7,"Right-Cerebellum-White-Matter":46,"Left-Cerebellum-Cortex":8,"Right-Cerebellum-Cortex":47,"Left-Thalamus":10,"Left-Thalamus-Proper":10,"Left-Thalamus-Proper*":10,"Right-Thalamus":49,"Right-Thalamus-Proper":49,"Right-Thalamus-Proper*":49,"Left-Caudate":11,"Right-Caudate":50,"Left-Putamen":12,"Right-Putamen":51,"Left-Pallidum":13,"Right-Pallidum":52,"Left-Hippocampus":17,"Right-Hippocampus":53,"Left-Amygdala":18,"Right-Amygdala":54,"Left-Accumbens":26,"Left-Accumbens-area":26,"Right-Accumbens":58,"Right-Accumbens-area":58,"Left-VentralDC":28,"Right-VentralDC":60,"3rd-Ventricle":14,"4th-Ventricle":15,"Brain-Stem":16,CSF:24,CC_Posterior:251,CC_Mid_Posterior:252,CC_Central:253,CC_Mid_Anterior:254,CC_Anterior:255,"Cerebral-White-Matter":2,"White Matter":2,"Cerebral-Cortex":3,"Grey Matter":3,"Gray Matter":3,"Lateral-Ventricle":4,Ventricle:4,"Inferior-Lateral-Ventricle":5,"Cerebellum-White-Matter":7,"Cerebellum-Cortex":8,Cerebellum:8,Thalamus:10,"Thalamus-Proper":10,"Thalamus-Proper*":10,Caudate:11,Putamen:12,Pallidum:13,Hippocampus:17,Amygdala:18,"Accumbens-area":26,Accumbens:26,VentralDC:28,"Corpus callosum":253,Corpus_Callosum:253};function pl(e){if(typeof e!="string")return null;const t=e.trim();if(fl.has(t))return 0;if(Object.hasOwn(To,t))return To[t];if(t.startsWith("ctx-lh-")){const n=zs[t.slice(7)];return n?1e3+n:null}if(t.startsWith("ctx-rh-")){const n=zs[t.slice(7)];return n?2e3+n:null}if(t.startsWith("ctx-")){const n=zs[t.slice(4)];return n?1e3+n:null}return null}function ss(e){if(!Array.isArray(e)||e.length<3)return null;const t=new Int16Array(e.length);for(let n=0;n<e.length;n++){const s=pl(e[n]);if(s===null||(n===0?s!==0:s<=0))return null;t[n]=s}return t}function ml(e,t){const n=e.length,s=new Int16Array(n),o=t.length;let a=0;for(let r=0;r<n;r++){const i=e[r],u=i>=0&&i<o?t[i]:i;s[r]=u,u>a&&(a=u)}return{img:s,maxLabel:a}}const dl=110,gl=10;function fo(e){var t;if(e){e.pan2Dxyzmm=Float32Array.from([0,0,0,1]),e.renderPan=[0,0],e.azimuth=dl,e.elevation=gl,e.scaleMultiplier=1;const n=(t=e.volumes)==null?void 0:t[0];n&&Number.isFinite(n.robustMin)&&Number.isFinite(n.robustMax)&&n.robustMax>n.robustMin&&(n.calMin!==n.robustMin||n.calMax!==n.robustMax)&&(n.calMin=n.robustMin,n.calMax=n.robustMax,e.updateGLVolume())}_l()}function _l(){const e=document.querySelector('meta[name="viewport"]');if(!e)return;const t=e.getAttribute("content")||"width=device-width, initial-scale=1.0";/maximum-scale/.test(t)||(e.setAttribute("content",`${t}, maximum-scale=1, user-scalable=no`),requestAnimationFrame(()=>requestAnimationFrame(()=>e.setAttribute("content",t))))}function bl(e){const t=n=>n.preventDefault();for(const n of["gesturestart","gesturechange","gestureend"])document.addEventListener(n,t,{passive:!1});document.addEventListener("touchmove",n=>{n.touches.length>1&&n.target!==e&&n.preventDefault()},{passive:!1})}function hl(e){return bl((e==null?void 0:e.canvas)||null),{resetView:()=>fo(e)}}const wl=720,vl=860;function xl(){var o,a,r,i,u,l;const e=window.visualViewport,t=Math.round((a=(o=e==null?void 0:e.width)!=null?o:window.innerWidth)!=null?a:0),n=Math.round((i=(r=e==null?void 0:e.height)!=null?r:window.innerHeight)!=null?i:0);return t>0&&t<=wl?!0:!!((l=(u=window.matchMedia)==null?void 0:u.call(window,"(pointer: coarse)"))==null?void 0:l.matches)&&Math.min(t,n)<=vl}const Tn=[{id:"multi",label:"All",title:"All planes",type:jn.MULTIPLANAR},{id:"axial",label:"A",title:"Axial only",type:jn.AXIAL},{id:"coronal",label:"C",title:"Coronal only",type:jn.CORONAL},{id:"sagittal",label:"S",title:"Sagittal only",type:jn.SAGITTAL},{id:"render",label:"3D",title:"3D render only",type:jn.RENDER}];function Lr(e,t,n){const s=Tn.find(o=>o.id===n)||Tn[0];e.sliceType=s.type,t.querySelectorAll("button").forEach(o=>o.classList.toggle("active",o.dataset.pane===s.id))}function yl(e,t){const n=document.createElement("div");n.id="paneSwitcher",n.className="pane-switcher",n.setAttribute("role","group"),n.setAttribute("aria-label","Visible planes");for(const o of Tn){const a=document.createElement("button");a.type="button",a.dataset.pane=o.id,a.textContent=o.label,a.title=o.title,a.setAttribute("aria-label",o.title),a.addEventListener("click",()=>Lr(e,n,o.id)),n.appendChild(a)}const s=document.createElement("button");return s.type="button",s.className="pane-reset",s.textContent="⟲",s.title="Reset zoom and pan",s.setAttribute("aria-label","Reset zoom and pan"),s.addEventListener("click",()=>fo(e)),n.appendChild(s),t.appendChild(n),n}function $l(e){var o;const t=document.getElementById("canvas-container")||document.body,n=yl(e,t);n.querySelector('button[data-pane="multi"]').classList.add("active"),window.addEventListener("keydown",a=>{if(a.key!=="v"&&a.key!=="V"||a.altKey||a.ctrlKey||a.metaKey||a.repeat)return;const r=a.target;if(r instanceof HTMLElement&&(r.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(r.tagName)))return;a.preventDefault(),a.stopImmediatePropagation();const i=Tn.findIndex(u=>u.type===e.sliceType);Lr(e,n,Tn[(i+1)%Tn.length].id)},!0);const s=()=>document.body.classList.toggle("nv-narrow",xl());window.addEventListener("resize",s),window.addEventListener("orientationchange",s),(o=window.visualViewport)==null||o.addEventListener("resize",s),s()}const Cs=[{name:"gm",displayName:"Gray Matter",tint:[255,64,64]},{name:"wm",displayName:"White Matter",tint:[255,255,255]},{name:"csf",displayName:"CSF",tint:[64,128,255]}],Sl={gm:"Gray Matter",wm:"White Matter",csf:"CSF"};function Ur(e){return(Array.isArray(e==null?void 0:e.probabilityTissues)&&e.probabilityTissues.length===3?e.probabilityTissues:Cs).map((n,s)=>{const o=String((n==null?void 0:n.name)||Cs[s].name).toLowerCase();return{index:s,name:o,displayName:Sl[o]||o.toUpperCase(),tint:Array.isArray(n==null?void 0:n.tint)&&n.tint.length>=3?n.tint:Cs[s].tint}})}function Eo(e,t,n=null,s=1,o=null){var O,T;const[a,r,i]=e,u=a.length,l=(O=t==null?void 0:t.probabilityDisplayMin)!=null?O:.03,c=1/Math.max(1e-6,1-l),m=((T=t==null?void 0:t.probabilityOverlayFloor)!=null?T:128)/255,d=1-m,f=Ur(t),[p,g,v]=f[0].tint,[k,_,b]=f[1].tint,[S,M,h]=f[2].tint,x=n===null||n===0,P=n===null||n===1,$=n===null||n===2,R=Math.max(0,Math.min(1,Number(s)||0)),C=Math.round(R*256),z=!!(o&&o.dimsRAS&&o.img2RASstart&&o.img2RASstep&&o.dimsRAS[1]*o.dimsRAS[2]*o.dimsRAS[3]===u),L=new Uint8Array(u*4);let j=0;for(let F=0;F<u;F++){const D=x?a[F]:0,J=P?r[F]:0,te=$?i[F]:0;(D>=l||J>=l||te>=l)&&j++}const Q=new Uint32Array(j),oe=new Uint8Array(j);let w=0;const B=2/256,W=(F,D)=>{const J=x?a[F]:0,te=P?r[F]:0,H=$?i[F]:0;if(J<l&&te<l&&H<l)return;let ue=0,_e=0,de=0,ce=0;if(J>=l){const ie=J>1?1:J,ae=(ie-l)*c,q=ie>B?ie:B,ee=(m+d*q)*ae;ue+=p*ee,_e+=g*ee,de+=v*ee,ae>ce&&(ce=ae)}if(te>=l){const ie=te>1?1:te,ae=(ie-l)*c,q=ie>B?ie:B,ee=(m+d*q)*ae;ue+=k*ee,_e+=_*ee,de+=b*ee,ae>ce&&(ce=ae)}if(H>=l){const ie=H>1?1:H,ae=(ie-l)*c,q=ie>B?ie:B,ee=(m+d*q)*ae;ue+=S*ee,_e+=M*ee,de+=h*ee,ae>ce&&(ce=ae)}if(ce<=0)return;const Y=1/ce,ne=ue*Y,A=_e*Y,K=de*Y,G=Math.min(255,Math.round(ce*255)),re=D*4;L[re]=ne>=255?255:Math.round(ne),L[re+1]=A>=255?255:Math.round(A),L[re+2]=K>=255?255:Math.round(K),L[re+3]=G*C+128>>8,Q[w]=re+3,oe[w]=G,w++};if(z){const[,F,D,J]=o.dimsRAS,[te,H,ue]=o.img2RASstart,[_e,de,ce]=o.img2RASstep,Y=te+H+ue;let ne=0;for(let A=0;A<J;A++){const K=Y+A*ce;for(let G=0;G<D;G++){let re=K+G*de;for(let ie=0;ie<F;ie++,ne++,re+=_e)W(re,ne)}}}else for(let F=0;F<u;F++)W(F,F);return{rgba:L,activeAlphaOffsets:w===j?Q:Q.subarray(0,w),activeBaseAlpha:w===j?oe:oe.subarray(0,w),tissues:f,isRasOrdered:z}}function Ml(e,t,n,s){const o=Math.max(0,Math.min(1,Number(s)||0)),a=Math.round(o*256),r=t.length;for(let i=0;i<r;i++)e[t[i]]=n[i]*a+128>>8}function Do(e,t,n,s,o){var k;const a=Ur(o),r=(k=o==null?void 0:o.probabilityDisplayMin)!=null?k:.03,[i,u,l]=s,[c,m,d]=t,f=a.map(()=>({fracSum:0,supportVoxels:0,wSum:0,wSumSq:0,sumX:0,sumY:0,sumZ:0,coreMin:1/0,coreMax:-1/0,anyMin:1/0,anyMax:-1/0}));let p=0;for(let _=0;_<l;_++)for(let b=0;b<u;b++)for(let S=0;S<i;S++,p++){const M=c[p],h=m[p],x=d[p];if(M<=0&&h<=0&&x<=0)continue;const P=e[p];if(M>0&&Number.isFinite(M)){const $=f[0];$.fracSum+=M,M>=r&&$.supportVoxels++,$.wSum+=M*P,$.wSumSq+=M*P*P,$.sumX+=M*S,$.sumY+=M*b,$.sumZ+=M*_,P<$.anyMin&&($.anyMin=P),P>$.anyMax&&($.anyMax=P),M>=.5&&(P<$.coreMin&&($.coreMin=P),P>$.coreMax&&($.coreMax=P))}if(h>0&&Number.isFinite(h)){const $=f[1];$.fracSum+=h,h>=r&&$.supportVoxels++,$.wSum+=h*P,$.wSumSq+=h*P*P,$.sumX+=h*S,$.sumY+=h*b,$.sumZ+=h*_,P<$.anyMin&&($.anyMin=P),P>$.anyMax&&($.anyMax=P),h>=.5&&(P<$.coreMin&&($.coreMin=P),P>$.coreMax&&($.coreMax=P))}if(x>0&&Number.isFinite(x)){const $=f[2];$.fracSum+=x,x>=r&&$.supportVoxels++,$.wSum+=x*P,$.wSumSq+=x*P*P,$.sumX+=x*S,$.sumY+=x*b,$.sumZ+=x*_,P<$.anyMin&&($.anyMin=P),P>$.anyMax&&($.anyMax=P),x>=.5&&(P<$.coreMin&&($.coreMin=P),P>$.coreMax&&($.coreMax=P))}}const g=[];for(let _=0;_<3;_++){const b=f[_];if(b.fracSum<=0)continue;const S=b.wSum/b.fracSum,M=Math.max(0,b.wSumSq/b.fracSum-S*S),h=Number.isFinite(b.coreMin)?b.coreMin:Number.isFinite(b.anyMin)?b.anyMin:0,x=Number.isFinite(b.coreMax)?b.coreMax:Number.isFinite(b.anyMax)?b.anyMax:0,[P,$,R]=a[_].tint;g.push({label:_,tissueIndex:_,tissueKey:a[_].name,name:a[_].displayName,voxels:Math.round(b.fracSum),effectiveVoxels:b.fracSum,supportVoxels:b.supportVoxels,volume_mm3:b.fracSum*n,mean:S,stdev:Math.sqrt(M),min:h,max:x,centroidVox:[b.sumX/b.fracSum,b.sumY/b.fracSum,b.sumZ/b.fracSum],colorCss:`rgb(${P},${$},${R})`,tint:a[_].tint})}const v=g.reduce((_,b)=>_+b.volume_mm3,0);return{rows:g,icvMm3:v}}function kl(e,t){const n=["tissue","name","volume_mm3","volume_cm3","pct_icv","effective_voxels","support_voxels","weighted_mean","weighted_stdev","min","max"],s=a=>/[",\n]/.test(a)?`"${String(a).replace(/"/g,'""')}"`:String(a),o=[n.join(",")];for(const a of e){const r=t>0?a.volume_mm3/t*100:0;o.push([s(a.tissueKey),s(a.name),a.volume_mm3.toFixed(3),(a.volume_mm3/1e3).toFixed(3),r.toFixed(3),a.effectiveVoxels.toFixed(3),a.supportVoxels,a.mean.toFixed(4),a.stdev.toFixed(4),a.min,a.max].join(","))}return o.join(`
`)+`
`}function Wr(){if(typeof crypto!="undefined"){if(typeof crypto.randomUUID=="function")return crypto.randomUUID();if(typeof crypto.getRandomValues=="function"){const e=new Uint8Array(16);crypto.getRandomValues(e),e[6]=e[6]&15|64,e[8]=e[8]&63|128;const t=Array.from(e,n=>n.toString(16).padStart(2,"0")).join("");return`${t.slice(0,8)}-${t.slice(8,12)}-${t.slice(12,16)}-${t.slice(16,20)}-${t.slice(20)}`}}return`vol-${Date.now().toString(36)}-${Math.random().toString(36).slice(2,10)}`}function Pl(){var e,t,n,s;return!!((t=(e=window.matchMedia)==null?void 0:e.call(window,"(pointer: coarse)"))!=null&&t.matches&&!((s=(n=window.matchMedia)==null?void 0:n.call(window,"(pointer: fine)"))!=null&&s.matches))}function Vo(e,t=e.img.slice(),n=e.name){const s=Object.assign(Object.create(Object.getPrototypeOf(e.hdr)),e.hdr),o=jo(s,t,n);return o.id=Wr(),o}const rn=e=>e&&typeof e.slice=="function"?e.slice():e;function Kn(e,t,n=e.name,s={},o={}){var u;const a=Object.assign(Object.create(Object.getPrototypeOf(e.hdr)),e.hdr,ut({dims:[...e.hdr.dims],pixDims:[...e.hdr.pixDims],affine:e.hdr.affine.map(l=>[...l])},s)),r=e.dims?e.dims.slice(0,4):a.dims.slice(0,4),i=(u=e.nVox3D)!=null?u:r[1]*r[2]*r[3];return ut({img:t,hdr:a,originalAffine:a.affine.map(l=>[...l]),dims:r,nVox3D:i,extentsMin:rn(e.extentsMin),extentsMax:rn(e.extentsMax),mm000:rn(e.mm000),mm100:rn(e.mm100),mm010:rn(e.mm010),mm001:rn(e.mm001),dimsRAS:e.dimsRAS?[...e.dimsRAS]:void 0,pixDimsRAS:e.pixDimsRAS?[...e.pixDimsRAS]:void 0,permRAS:e.permRAS?[...e.permRAS]:void 0,toRAS:rn(e.toRAS),toRASvox:rn(e.toRASvox),matRAS:rn(e.matRAS),obliqueRAS:rn(e.obliqueRAS),oblique_angle:e.oblique_angle,frac2mm:rn(e.frac2mm),frac2mmOrtho:rn(e.frac2mmOrtho),img2RASstep:e.img2RASstep?[...e.img2RASstep]:void 0,img2RASstart:e.img2RASstart?[...e.img2RASstart]:void 0,volScale:e.volScale?[...e.volScale]:void 0,name:n,id:Wr(),calMin:0,calMax:255,robustMin:0,robustMax:255,globalMin:0,globalMax:255,frame4D:0,nFrame4D:1,nTotalFrame4D:1,isLegendVisible:!1},o)}function Al(e){let t=256,n=-1,s=0;for(let l=0;l<256;l++){const c=e[l];c>0&&(l<t&&(t=l),n=l,l!==0&&(s+=c))}if(t>n)return{calMin:0,calMax:255,robustMin:0,robustMax:255,globalMin:0,globalMax:255};if(t===n)return{calMin:t,calMax:n,robustMin:t,robustMax:n,globalMin:t,globalMax:n};const o=Math.round(s*.02),a=Math.round(s*.02);let r=0,i=t;for(let l=t;l<=n;l++){if(l===0&&e[0]>o){i=0;break}if(r+=e[l],r>=o){i=l;break}}r=0;let u=n;for(let l=n;l>=t;l--)if(r+=e[l],r>=a){u=Math.min(n,l+1);break}return i>=u&&(i=t,u=n),{calMin:i,calMax:u,robustMin:i,robustMax:u,globalMin:t,globalMax:n}}function os(e,[t,n,s]){const o=e.dimsRAS,a=e.img2RASstart,r=e.img2RASstep;return!o||!a||!r||t<0||t>=o[1]||n<0||n>=o[2]||s<0||s>=o[3]?null:a[0]+t*r[0]+a[1]+n*r[1]+a[2]+s*r[2]}function Wn(e,t){return Fe(this,null,function*(){const n=e.img,s=yield Er(t,e.hdr,n.buffer.byteLength===n.byteLength?n.buffer:n.buffer.slice(n.byteOffset,n.byteOffset+n.byteLength)),o=URL.createObjectURL(new Blob([s]));Object.assign(document.createElement("a"),{href:o,download:t}).click(),URL.revokeObjectURL(o)})}let Xt=null,fn=!1,rs=0,as=!1,dn=[];const Rr=/Safari/.test(navigator.userAgent)&&!/Chrome|Chromium|CriOS|FxiOS|Edg|Android/.test(navigator.userAgent),zl=Rr&&new URLSearchParams(window.location.search).get("inference")!=="webgpu",js=new URLSearchParams(window.location.search).get("inference")==="webgl2";function Bs(e=null){return Fe(this,null,function*(){const t={secureContext:window.isSecureContext,navigatorGpuExists:"gpu"in navigator,adapterObtained:!1,deviceObtained:!1,f16Support:!1,error:null};if(window.isSecureContext||(console.warn("WebGPU requires a secure context (HTTPS or localhost)."),console.warn("Current origin:",window.location.origin)),"gpu"in navigator)try{console.log("Requesting WebGPU adapter...");const n=yield navigator.gpu.requestAdapter();if(n){t.adapterObtained=!0,console.log("WebGPU adapter obtained:",n),n.info&&console.log("Adapter info:",n.info),console.log("Adapter limits:",{maxBufferSize:n.limits.maxBufferSize,maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize,maxComputeWorkgroupsPerDimension:n.limits.maxComputeWorkgroupsPerDimension});const s={maxBufferSize:n.limits.maxBufferSize,maxStorageBufferBindingSize:n.limits.maxStorageBufferBindingSize,maxStorageBuffersPerShaderStage:n.limits.maxStorageBuffersPerShaderStage,maxUniformBufferBindingSize:n.limits.maxUniformBufferBindingSize,maxComputeInvocationsPerWorkgroup:n.limits.maxComputeInvocationsPerWorkgroup,maxComputeWorkgroupSizeX:n.limits.maxComputeWorkgroupSizeX,maxComputeWorkgroupSizeY:n.limits.maxComputeWorkgroupSizeY,maxComputeWorkgroupSizeZ:n.limits.maxComputeWorkgroupSizeZ,maxComputeWorkgroupStorageSize:n.limits.maxComputeWorkgroupStorageSize,maxComputeWorkgroupsPerDimension:n.limits.maxComputeWorkgroupsPerDimension},o=n.features.has("shader-f16"),a=n.features.has("subgroups");t.f16Support=o,t.subgroupsSupport=a;const r=[];o&&r.push("shader-f16"),a&&r.push("subgroups");const i=yield n.requestDevice({requiredLimits:s,requiredFeatures:r});if(i.__adapterInfo=n.info||null,e&&typeof e.getParameter=="function")try{if(/Firefox/i.test(navigator.userAgent||""))i.__glRenderer=String(e.getParameter(e.RENDERER)||"");else{const l=e.getExtension("WEBGL_debug_renderer_info");i.__glRenderer=String((l?e.getParameter(l.UNMASKED_RENDERER_WEBGL):e.getParameter(e.RENDERER))||"")}}catch(l){}i.__isLost=!1,i.lost&&typeof i.lost.then=="function"&&i.lost.then(l=>{i.__isLost=!0,(l==null?void 0:l.reason)!=="destroyed"&&(console.warn(`[WebGPU] Device was lost (${(l==null?void 0:l.reason)||"unknown"}): ${(l==null?void 0:l.message)||""}`),Xt===i&&(Xt=null,fn=!1,t.deviceObtained=!1,t.error=(l==null?void 0:l.message)||"WebGPU device lost",Ho(!1,t)))}),Xt=i,t.deviceObtained=!0,fn=!0,console.log(`✓ WebGPU initialized successfully. F16: ${o?"enabled":"not available"}, Subgroups: ${a?"enabled":"not available"}`)}else console.warn("WebGPU adapter request returned null."),console.warn("This typically means:"),console.warn("  - Safari: WebGPU feature flags not enabled in Settings > Feature Flags"),console.warn("  - Unsupported GPU hardware"),console.warn("  - GPU drivers need updating"),t.error="Adapter returned null"}catch(n){t.error=n.message,console.error("WebGPU initialization error:",n),navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")&&(console.warn("Safari detected. To enable WebGPU:"),console.warn("  1. Open Safari Settings/Preferences"),console.warn('  2. Go to Advanced tab, enable "Show features for web developers"'),console.warn("  3. Go to Feature Flags tab"),console.warn("  4. Enable: WebGPU, GPU Process: DOM Rendering, GPU Process: Canvas Rendering"),console.warn("  5. Restart Safari"))}else console.warn("navigator.gpu not found. WebGPU API is not available in this browser."),t.error="navigator.gpu not found",navigator.userAgent.includes("Firefox")&&(console.warn("Firefox detected. To enable WebGPU in about:config:"),console.warn("  1. Set dom.webgpu.enabled = true"),console.warn("  2. Set gfx.webgpu.ignore-blocklist = true"),console.warn("  3. Restart Firefox"));return Ho(fn,t),fn||console.log("Falling back to WebGL backend."),window.webgpuDiagnostics=t,t})}function Ho(e,t){const n=document.getElementById("backendStatus"),s=document.getElementById("backendStatusItem");if(!n){console.log("Backend status element not found in DOM");return}if(s&&(s.hidden=!1),e){const o=t.f16Support?" (F16)":"";n.textContent=`WebGPU${o}`,n.style.color="#4CAF50",n.title="WebGPU backend active - fastest performance"}else{n.textContent="WebGL",n.style.color="#FF9800";let o="WebGL backend (fallback)";t.error&&(o+=`
Reason: ${t.error}`),t.secureContext||(o+=`
⚠ Not a secure context (HTTPS required)`),Rr&&!js&&(o+=`

To enable WebGPU in Safari:
1. Settings > Feature Flags
2. Enable WebGPU flags
3. Restart Safari`),navigator.userAgent.includes("Firefox")&&(o+=`

To enable WebGPU in Firefox:
1. about:config > dom.webgpu.enabled = true
2. gfx.webgpu.ignore-blocklist = true
3. Restart Firefox`),n.title=o}}function Cl(){return Fe(this,null,function*(){var lt;let e="",t="",n=null,s=null,o=null,a=null;function r(){const y=modelSelect.value;return y==="-1"||modelSelect.selectedIndex<0?null:An[y]||null}function i(){const y=r();modelSelect.title=(y==null?void 0:y.description)||"Choose a segmentation model to run"}const u=document.getElementById("activeModelItem"),l=document.getElementById("activeModelBadge");function c(y){var V;if(!u||!l)return;const U=(V=y==null?void 0:y.modelName)==null?void 0:V.trim();if(!U){u.hidden=!0,l.textContent="",l.removeAttribute("title");return}l.textContent=U,l.title=`Active model: ${U}`,u.hidden=!1}const m="altKey";let d=null,f=null,p=null,g=null,v=null,k=null;const _=Qr();let b=null,S="input.nii.gz",M=null;const h=document.getElementById("dragSegmented");h&&h.querySelectorAll("button").forEach(y=>{y.onclick=()=>{Z.secondaryDragMode=parseInt(y.dataset.drag,10),h.querySelectorAll("button").forEach(U=>{const V=U===y;U.classList.toggle("active",V),U.setAttribute("aria-pressed",String(V))})}});const x=document.getElementById("drawBtn"),P=document.getElementById("drawPopover"),$=document.getElementById("penRow"),R=document.getElementById("drawApplyRow");function C(y){P&&(P.hidden=!y,x&&x.setAttribute("aria-expanded",String(y)))}function z(y){Z.drawIsEnabled=y>=0,y>=0&&(!Z.drawingVolume&&Z.volumes.length&&Z.createEmptyDrawing(),Z.drawPenValue=y&7,Z.drawPenFilled=y>7),$&&$.querySelectorAll(".chip").forEach(U=>U.classList.toggle("active",parseInt(U.dataset.pen,10)===y))}function L(y){return Fe(this,null,function*(){var we;if(Z.volumes.length<2){window.alert("No segmentation open (run a model first).");return}if(y===0){Z.drawUndo();return}const U=(we=Z.drawingVolume)==null?void 0:we.img;if(!U){window.alert("Nothing drawn yet — pick a pen and draw on the image first.");return}const V=Z.volumes[1].img;if(p||V instanceof Float32Array){window.alert("Drawing edits label segmentations, not probability maps.");return}const fe=Z.volumes[1],X=fe.dimsRAS;if(!X||U.length!==X[1]*X[2]*X[3]){window.alert("The drawing does not match the current image — redraw it.");return}const be=y===1?1:0;let ye=0;for(let Be=0;Be<X[3];Be++)for(let He=0;He<X[2];He++)for(let je=0;je<X[1];je++,ye++)U[ye]>0&&(V[os(fe,[je,He,Be])]=be);Z.closeDrawing(),yield Z.updateGLVolume(),Z.drawIsEnabled=!1,z(-1)})}x&&(x.onclick=y=>{y.stopPropagation(),C(P.hidden)}),$&&$.querySelectorAll(".chip").forEach(y=>{y.onclick=()=>z(parseInt(y.dataset.pen,10))}),R&&R.querySelectorAll(".chip").forEach(y=>{y.onclick=()=>L(parseInt(y.dataset.apply,10))}),document.addEventListener("click",y=>{!P||P.hidden||y.target.closest(".popover-wrap")||C(!1)}),document.addEventListener("keydown",y=>{y.key==="Escape"&&C(!1)});const j=document.getElementById("appDialog");if(j&&!("closedBy"in HTMLDialogElement.prototype)){let y=!1;const U=V=>{const fe=j.getBoundingClientRect();return V.clientX<fe.left||V.clientX>fe.right||V.clientY<fe.top||V.clientY>fe.bottom};j.addEventListener("pointerdown",V=>{y=V.target===j&&U(V)}),j.addEventListener("pointerup",V=>{y&&V.target===j&&U(V)&&j.close(),y=!1})}aboutBtn.onclick=function(){Zt("About BrainChop",`
      <div style="text-align: left; font-size: 0.95em;">
        <p><strong>🔒 Privacy First</strong><br>
        BrainChop runs entirely <strong>locally in your browser</strong>. Your imaging data never leaves your device, and no server-side processing is involved.</p>

        <p><strong>⌨️ Controls</strong><br>
        • <strong>Drag & Drop</strong> any NIfTI file to open.
        • Press <strong>C</strong> to toggle/cycle the clip-plane.
        • Press <strong>V</strong> repeatedly to cycle through views.
        • <strong>Option/Alt-click</strong> a segmentation label or CAT-lite tissue (or use <strong>Stats → isolate</strong> on touch screens) to show it alone in all panels + 3D. Click it again, click the background, or press Esc to restore all overlays.
        • Click <strong>Reset view</strong> (or <strong>⟲</strong> on mobile) to restore default zoom, pan, 3D angle, and contrast.</p>

        <p><strong>🧠 AI Models</strong><br>
        <strong>🪓🧠 Omnimodal Skull Stripping:</strong> <em>Omnimodal Skull Stripping</em> (MindGrab) extracts the brain across T1, T2, FLAIR, DWI, EPI, MRA, PDw, qT1, CT, and PET.<br>
        <strong>🪓 / ⚡🪓 Subcortical + Tissue:</strong> <em>Subcortical + Tissue</em> (MindMap 24-channel) and <em>⚡🪓 Subcortical + Tissue</em> (MindMap 16-channel) for sub-3s research and clinical T1w parcellation.<br>
        <strong>⅔🧠 Tissue Fractions:</strong> <em>Tissue fraction maps (GM/WM/CSF)</em> for CAT-inspired continuous partial-volume estimation.<br>
        <strong>🪓🔪 Cortical + Subcortical Parcellation:</strong> <em>Desikan-Killiany Atlas</em> (104-region cortical + subcortical + 5-part corpus callosum) for standard and clinical T1w MRIs; <em>Desikan-Killiany (lesion scans)</em> for large focal lesions; <em>Desikan-Killiany 50</em> for merged bilateral cortical homologues.</p>
        
        <p><em>Note: Models may run slower on limited devices to ensure memory safety.</em></p>
      </div>
    `)};const Q=document.getElementById("shadingBtn");Q.onclick=()=>{const y=Q.classList.toggle("active");Q.setAttribute("aria-pressed",String(y)),Z.volumeIllumination=y?.5:0};const oe=document.getElementById("resetViewBtn");oe&&(oe.onclick=()=>fo(Z)),diagnosticsBtn.onclick=function(){let y=e;if(y.length<1&&window.webgpuDiagnostics){const V=window.webgpuDiagnostics;y=`:: Startup Diagnostics ::
`,y+=`Secure Context: ${V.secureContext}
`,y+=`WebGPU Enabled: ${fn}
`,y+=`F16 Support: ${V.f16Support}
`,V.error&&(y+=`Error: ${V.error}
`),y+=`User Agent: ${navigator.userAgent}
`}if(y.length<1){Zt("Diagnostics","No diagnostic string generated: run a model to create diagnostics");return}let U=y;t=t.slice(0,-2),t!==""&&U.includes("Status: OK")&&(U=U.replace("Status: OK",`Status: ${t}`)),t="",navigator.clipboard.writeText(U).then(()=>{Zt("Diagnostics",`<p>Diagnostics copied to clipboard</p><pre style="white-space: pre-wrap; font-family: monospace; font-size: 0.9em; overflow-x: auto;">${U}</pre>`)}).catch(V=>{Zt("Diagnostics",`<p>Failed to copy to clipboard.</p><pre style="white-space: pre-wrap; font-family: monospace; font-size: 0.9em; overflow-x: auto;">${U}</pre>`)})},opacitySlider0.oninput=()=>{Z.volumes[0]&&(Z.volumes[0].opacity=Number(opacitySlider0.value),Z.drawScene())};let w=Number(opacitySlider1.value),B=0;function W({dataChanged:y=!1,allowAffineFastPath:U=!0}={}){var be;if(Z.volumes.length<2)return Z.updateGLVolume();const fe=(be=Z.volumes[1].opacity)!=null?be:1,X=w===0!=(fe===0);return w=fe,U&&!y&&!X&&fe>0&&Z.volumes.length===2&&typeof Z.updateVolumeAffineOnly=="function"?Z.updateVolumeAffineOnly():Z.volumes.length===2&&typeof Z.updateVolumeData=="function"?Z.updateVolumeData(1):Z.updateGLVolume()}function O(){const y=Number(opacitySlider1.value);if(p&&Z.volumes[1]===p.overlay){y>0&&Ml(p.rgba,p.activeAlphaOffsets,p.activeBaseAlpha,y),p.overlay.opacity=y,W({dataChanged:!0,allowAffineFastPath:!1});return}Z.volumes.slice(1).forEach(U=>{U.opacity=y}),W({dataChanged:!1,allowAffineFastPath:!0})}opacitySlider1.oninput=()=>{B||(B=requestAnimationFrame(()=>{B=0,O()}))};function T(y=null){const U=(y==null?void 0:y.type)==="Brain_Extraction"?0:y==null?void 0:y.probabilityUnderlayOpacity;U!==void 0?(b===null&&(b=opacitySlider0.value),opacitySlider0.value=U,Z.volumes[0]&&(Z.volumes[0].opacity=Number(U))):b!==null&&(opacitySlider0.value=b,b=null,Z.volumes[0]&&(Z.volumes[0].opacity=Number(opacitySlider0.value)))}function F(){return Fe(this,null,function*(){var Be;const y=Z.volumes[0];if(Zr(y))return;Ct("Conforming input volume to 256³...",.05),yield Br(),yield J();const{hdr:U,img:V,inferenceImg:fe}=yield gs.apply(y.hdr,y.img,{toRAS:!1,fHigh:fs,inferenceFHigh:Kr}),X=jo(U,V,y.name?`${y.name}_conform`:"conform"),[be,ye]=[k,S],we=modelSelect.value;yield Z.removeVolume(0),yield Z.addVolume(X),[k,S]=[be,ye],_.set(Z.volumes[0],fe&&fe!==V?fe:(Be=Z.volumes[0])==null?void 0:Be.img),modelSelect.value=we,i()})}function D(){for(f=null,p=null,g=null;Z.model.volumes.length>1;)Z.model.removeVolume(Z.model.volumes.length-1)}function J(){return Fe(this,null,function*(){D(),ue(),c(null),yield Z.updateGLVolume()})}function te(){return Z.volumes.length>=2&&Z.volumes[1].colormapLabel?Z.volumes[1]:null}function H(){return p&&Z.volumes.length>=2&&Z.volumes[1]===p.overlay?p:null}function ue(){d=null,f=null,v=null,K&&(K.style.display="none")}function _e(y,U){var X;const V=new Uint8ClampedArray(y.lut.length),fe=U-((X=y.min)!=null?X:0);if(fe>=0&&fe*4+3<y.lut.length){const be=fe*4;V[be]=y.lut[be],V[be+1]=y.lut[be+1],V[be+2]=y.lut[be+2],V[be+3]=y.lut[be+3]}return ut({lut:V,min:y.min,max:y.max},y.labels?{labels:y.labels}:{})}function de(){const y=te();y&&(g||(g=y.colormapLabel),d===null?(y.colormapLabel=g,v=null):(y.colormapLabel=_e(g,d),v=ce(d)),W({dataChanged:!1,allowAffineFastPath:!0}),re())}function ce(y){const U=Z.volumes[0],V=te(),fe=V==null?void 0:V.img;if(!U||!fe)return null;const X=U.hdr.pixDims||[],be=X[1]&&X[2]&&X[3]?X[1]*X[2]*X[3]:1,ye=V.hdr.dims.slice(1,4),we=ct(U.img,fe,be,ye),Be=we.reduce((pe,me)=>pe+me.volume_mm3,0),He=we.find(pe=>pe.label===y);if(!He)return null;const je=Be>0?He.volume_mm3/Be*100:0,rt=[He.name,`${$t(He.volume_mm3)} cm3   (${je.toFixed(1)}% of brain)`,`${He.voxels.toLocaleString()} voxels`,`intensity  ${He.mean.toFixed(0)} +/- ${He.stdev.toFixed(0)}`];let ge=[1,1,1,1];if(s&&s.R&&s.R[y]!=null){const pe=me=>Math.min(255,me*.55+130)/255;ge=[pe(s.R[y]),pe(s.G[y]),pe(s.B[y]),1]}return{lines:rt,color:ge}}function Y(y){const U=H(),V=Z.volumes[0];if(!U||!V)return null;const fe=V.hdr.pixDims||[],X=fe[1]&&fe[2]&&fe[3]?fe[1]*fe[2]*fe[3]:1,be=V.hdr.dims.slice(1,4),{rows:ye,icvMm3:we}=Do(V.img,U.maps,X,be,U.modelEntry),Be=ye.find(rt=>rt.tissueIndex===y);if(!Be)return null;const He=we>0?Be.volume_mm3/we*100:0,je=rt=>Math.min(255,rt*.55+130)/255;return{lines:[Be.name,`${$t(Be.volume_mm3)} cm3   (${He.toFixed(1)}% of ICV)`,`${Math.round(Be.effectiveVoxels).toLocaleString()} equiv. voxels`,`intensity  ${Be.mean.toFixed(0)} +/- ${Be.stdev.toFixed(0)}`],color:[je(Be.tint[0]),je(Be.tint[1]),je(Be.tint[2]),1]}}function ne(){const y=H();if(!y)return;const U=Number(opacitySlider1.value),V=Eo(y.maps,y.modelEntry,f,U,y.rasLayout);y.rgba=V.rgba,y.activeAlphaOffsets=V.activeAlphaOffsets,y.activeBaseAlpha=V.activeBaseAlpha,y.overlay.img=V.rgba,y.overlay.opacity=U,v=f===null?null:Y(f),W({dataChanged:!0,allowAffineFastPath:!1}),re()}function A(y){H()&&(f=y===null||y===f?null:y,ne())}let K=null,G=!1;function re(){var Be,He;K||(K=document.createElement("div"),K.style.cssText="position:absolute;pointer-events:none;font:13px/1.55 system-ui,sans-serif;text-shadow:0 1px 2px #000;white-space:pre;color:#ebebeb",Z.canvas.parentElement.appendChild(K));const y=d!==null&&!!te()||f!==null&&!!H(),U=(He=(Be=Z.view)==null?void 0:Be.screenSlices)==null?void 0:He.find(je=>je.axCorSag===4);if(!y||!v||!U){K.style.display="none";return}const V=window.devicePixelRatio||1,[fe,X]=U.leftTopWidthHeight;Object.assign(K.style,{left:`${fe/V+8}px`,top:`${X/V+8}px`});const{lines:be,color:ye}=v,we=ye.slice(0,3).map(je=>Math.round(je*255)).join(",");K.innerHTML=`<span style="color:rgb(${we})">${Ht(be[0])}</span>
`+be.slice(1).map(Ht).join(`
`),K.style.display="block"}function ie(){G||d===null&&f===null||(G=!0,requestAnimationFrame(()=>{G=!1,re()}))}function ae(){const y=te();if(!y||!M)return null;const U=os(y,M);if(U===null)return null;const V=y.img[U];return V===void 0?null:Math.round(V*y.hdr.scl_slope+y.hdr.scl_inter)}function q(y){te()&&(d=y===0||y===d?null:y,de())}function ee(){const y=H(),U=Z.volumes[0];if(!y||!U||!M)return;const V=os(U,M);if(V===null)return;let fe=null,X=0;for(let be=0;be<y.maps.length;be++){const ye=y.maps[be][V];Number.isFinite(ye)&&ye>X&&(X=ye,fe=be)}return fe}function N(y){if(y[m]){if(te()){const U=ae();if(U===null||Number.isNaN(U))return;q(U)}else if(H()){const U=ee();if(U===void 0)return;A(U)}y.preventDefault()}}function Ae(){return Fe(this,null,function*(){if(!as){as=!0,dn=[];try{yield se()}finally{as=!1,modelProgress.classList.remove("is-busy"),modelSelect.value="-1",i()}}})}function se(){return Fe(this,null,function*(){var pe,me,I;const y=modelSelect.value;if(y==="-1"||modelSelect.selectedIndex<0)return;yield Tt;const U=document.getElementById("memstatusItem");U&&(U.hidden=!0),ue(),yield F();const V=An[y],X=(new URLSearchParams(window.location.search).get("precision")||"").toLowerCase(),ye=ut(ut({},No(V,X!=="fp16"&&X!=="fp32")),X==="fp32"?{forceFP32:!0}:{}),we=Bt(ut({},el),{isTouchPrimary:Pl()}),Be=new URL("./",window.location.href).href;we.rootURL=Be.endsWith("/")?Be.slice(0,-1):Be;const He=_.get(Z.volumes[0]);let je=null;const rt=zl&&!ye.quantize8Bit,ge=js||rt;if(rt&&fn&&ye.webgpu_safetensor&&console.info("Safari WebGPU legacy gate active for non-V4 model; routing to native WebGL2."),!ge&&(!Xt||Xt.__isLost)&&"gpu"in navigator&&rs<2&&(pe=window.webgpuDiagnostics)!=null&&pe.adapterObtained&&(rs++,console.info(`[WebGPU] Re-initializing device after prior loss (attempt ${rs})...`),yield Bs((me=Z.view)==null?void 0:me.gl)),fn&&Xt&&!Xt.__isLost&&!ge&&ye.webgpu_safetensor){console.log("Attempting WebGPU backend...");const le=ci(Bt(ut({},ye),{enableTTA:!1}),window.location.search),Me=Se=>Fe(null,[Se],function*({failedDevice:$e}){var ke;if($e){try{ji($e)}catch(Ce){}if(!$e.__isLost)try{$e.destroy()}catch(Ce){}}return Xt=null,fn=!1,yield Bs((ke=Z.view)==null?void 0:ke.gl),fn&&Xt&&!Xt.__isLost?Xt:null});try{yield wi({device:Xt,modelEntry:le,runAttempt:($e,Se)=>Ji($e,we,Se,Z.volumes[0].hdr,He,Rt,Ct),requestFreshDevice:Me,onRetry:({failureKind:$e,error:Se})=>{console.warn(`[WebGPU-V4] ${$e} during standard run (${(Se==null?void 0:Se.message)||Se}); persisted low-memory safe mode and retrying once in LowMem128 + paced.`),Ct("Retrying in low-memory WebGPU mode…",.05)}}),rs=0;return}catch($e){je=$e;const Se=($e==null?void 0:$e.message)||String($e);dn.some(ke=>ke.includes(Se))||dn.push(`WebGPU: ${Se}`),console.error("WebGPU inference failed, falling back to native WebGL2.",$e)}}else!ge&&ye.webgpu_safetensor&&dn.push(`WebGPU: ${((I=window.webgpuDiagnostics)==null?void 0:I.error)||"no usable adapter or device"}`);if(V.webgpu_safetensor){const le=X==="int8"||X==="rgba8",Me=Bt(ut({},No(V,!1)),{quantize8Bit:le,autoQuantize8BitFallback:!le&&!!V.turbo});try{const{runInferenceWebGl2:$e,nativeWebgl2Available:Se}=yield vn(()=>Fe(null,null,function*(){const{runInferenceWebGl2:ke,nativeWebgl2Available:Ce}=yield import("./inference-webgl2-CTNbL1PZ.js");return{runInferenceWebGl2:ke,nativeWebgl2Available:Ce}}),[],import.meta.url);if(Se()){console.log("Attempting native WebGL2 runner..."),yield $e(we,Me,Z.volumes[0].hdr,He,Rt,Ct);return}je=new Error("Native WebGL2 unavailable (no OffscreenCanvas WebGL2 context)."),dn.push(je.message),console.warn(je.message)}catch($e){je=$e,dn.push(`WebGL2: ${($e==null?void 0:$e.message)||$e}`),console.error("Native WebGL2 failed.",$e)}}Bl(je||new Error(`No available backend could run ${ye.modelName}.`))})}modelSelect.onchange=()=>(i(),Ae()),i();function xe(){const y=H();return y?y.maps.map((U,V)=>Kn(Z.volumes[0],U,y.tissues[V].name,{scl_inter:0,scl_slope:1,datatypeCode:16,numBitsPerVoxel:32,cal_min:0,cal_max:1,intent_code:1001})):Z.volumes.slice(1)}function he(){const y=Z.volumes[1],U=(o==null?void 0:o.type)==="Brain_Extraction"?a:y.img;if(!U||U.length!==y.img.length)throw new Error("The segmentation mask is unavailable. Run the model again.");const V=new Uint8Array(U.length);for(let X=0;X<U.length;X++)V[X]=U[X]!==0?1:0;const fe=Vo(y,V,"brain_mask");return Object.assign(fe.hdr,{datatypeCode:2,numBitsPerVoxel:8,scl_slope:1,scl_inter:0,cal_min:0,cal_max:1,intent_code:1002}),fe}function Ie(){return Fe(this,arguments,function*({includeMask:y=!1,useFreeSurfer:U=!1}={}){if(Z.volumes.length<2){window.alert("No segmentation to save (run a model first).");return}const V=U?ss(n):null,fe=xe();for(const X of fe){const be=!!X.colormapLabel||X.hdr.intent_code===1002;if(V&&be){const{img:ye,maxLabel:we}=ml(X.img,V),Be=Kn(X,ye,X.name,{datatypeCode:4,numBitsPerVoxel:16,scl_slope:1,scl_inter:0,cal_min:0,cal_max:we,intent_code:1002});yield Wn(Be,ze(X,fe.length,"_fs"))}else yield Wn(X,ze(X,fe.length,""))}y&&(yield Wn(he(),"binary_mask.nii.gz"))})}function ze(y,U,V){return U>1?`segmentation_${y.name}${V}.nii.gz`:`segmentation${V}.nii.gz`}function qe(){if(Z.volumes.length<1){window.alert("No image loaded.");return}Wn(Z.volumes[0],"conformed_input.nii.gz")}function We(){return Fe(this,null,function*(){if(Z.volumes.length<1){window.alert("No image loaded.");return}const y=te(),U=d!==null&&y&&g?y.colormapLabel:null;U&&(y.colormapLabel=g);try{yield Z.saveDocument("brainchop.nvd")}finally{U&&y&&(y.colormapLabel=U)}})}function Le(){return Fe(this,arguments,function*({includeMask:y=!1,useFreeSurfer:U=!1}={}){if(Z.volumes.length<2){window.alert("No segmentation to save (run a model first).");return}if(!k||!k.hdr||!k.hdr.affine){window.alert("Original input grid is unavailable — reload the image and try again.");return}const V=U?ss(n):null;Ct("Reslicing to native space…",.15);try{const fe=xe();for(let X=0;X<fe.length;X++){const be=fe[X],ye=!!be.colormapLabel||be.hdr.intent_code===1002,we=V&&ye?V:null,Be=yield Pe(be,we);yield Wn(Be,ze(be,fe.length,we?"_fs_native":"_native")),fe.length>1&&Ct("Reslicing to native space…",.15+(X+1)/fe.length*.75)}if(y){const X=yield Pe(he());yield Wn(X,"binary_mask_native.nii.gz")}Ct("Saved native-space segmentation.",1)}catch(fe){Ct("",0),console.error("Native-space reslice failed:",fe),window.alert("Native-space export failed: "+(fe&&fe.message?fe.message:fe))}})}function Pe(y,U=null){return Fe(this,null,function*(){var Be,He;const V=!!y.colormapLabel||y.hdr.intent_code===1002,fe=!V&&y.img instanceof Float32Array,X=((He=(Be=k.img)==null?void 0:Be.constructor)==null?void 0:He.name)||"Uint8Array",{img:be,hdrPatch:ye}=yield Ia({srcImg:y.img,srcDims:[y.hdr.dims[1],y.hdr.dims[2],y.hdr.dims[3]],srcAffine:y.hdr.affine,dstDims:[k.hdr.dims[1],k.hdr.dims[2],k.hdr.dims[3]],dstAffine:k.hdr.affine,isLabel:V,isProbability:fe,dstTypedArrayKind:X,labelLut:U}),we=Vo(k,be);return Object.assign(we.hdr,ye),we})}let Te=!1,Ge=!1;const Ee={cube:'<svg viewBox="0 0 24 24" class="save-opt-ico" aria-hidden="true"><path d="M12 2.75l8.25 4.75v9L12 21.25 3.75 16.5v-9z"/><path d="M12 12v9.25M3.75 7.5L12 12l8.25-4.5"/></svg>',grid:'<svg viewBox="0 0 24 24" class="save-opt-ico" aria-hidden="true"><rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><path d="M3.5 9.5h17M3.5 14.5h17M9.5 3.5v17M14.5 3.5v17"/></svg>',volume:'<svg viewBox="0 0 24 24" class="save-opt-ico" aria-hidden="true"><path d="M12 3.5l8.5 4.5-8.5 4.5L3.5 8z"/><path d="M3.5 12l8.5 4.5 8.5-4.5M3.5 16l8.5 4.5 8.5-4.5"/></svg>',scene:'<svg viewBox="0 0 24 24" class="save-opt-ico" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2.5"/><path d="M3.5 9.5h17M9.5 9.5v10"/></svg>',arrow:'<svg viewBox="0 0 24 24" class="save-opt-arrow" aria-hidden="true"><path d="M12 4.5v11"/><path d="M7.5 11.5L12 16l4.5-4.5"/><path d="M5 19.5h14"/></svg>'},Je=[{act:Ie,group:"seg",icon:"cube",title:"Conformed space",sub:"256³ · 1 mm isotropic",need:"seg"},{act:Le,group:"seg",icon:"grid",title:"Native space",sub:"Resampled to the input grid",need:"seg"},{act:qe,group:"vol",icon:"volume",title:"Conformed input volume",sub:"Resampled T1 · 256³ · 1 mm",need:"img"},{act:We,group:"vol",icon:"scene",title:"Scene (.nvd)",sub:"Full viewer state document",need:"img"}];function Lt(){const y=Z.volumes.length>=1,U=Z.volumes.length>=2,V=U&&o&&o.outputType!=="probability"&&(o.type!=="Brain_Extraction"||!!a),fe=U&&o&&o.outputType!=="probability"&&o.type!=="Brain_Extraction"&&!!ss(n),X=me=>me==="seg"?U:y;let be=!1;const ye=me=>Je.map((I,le)=>({o:I,i:le})).filter(({o:I})=>I.group===me).map(({o:I,i:le})=>{const Me=X(I.need),$e=Me&&!be?(be=!0," autofocus"):"";return`<button type="button" class="save-opt${Me?"":" disabled"}" data-i="${le}"${Me?"":" disabled"}${$e}>
          ${Ee[I.icon]}
          <span class="save-opt-copy">
            <span class="save-opt-title">${I.title}</span>
            <span class="save-opt-sub">${I.sub}</span>
          </span>
          ${Ee.arrow}
        </button>`}).join(""),we=[];fe&&we.push(`
        <label class="save-check-row" for="saveFreeSurfer">
          <input type="checkbox" id="saveFreeSurfer" class="save-checkbox"${Te?" checked":""}>
          <span class="save-check-copy">
            <span class="save-check-title">FreeSurfer label IDs <span class="save-badge">Freeview</span></span>
            <span class="save-check-sub">FreeSurferColorLUT numbering · open directly with :colormap=lut</span>
          </span>
        </label>`),V&&we.push(`
        <label class="save-check-row" for="saveBinaryMask">
          <input type="checkbox" id="saveBinaryMask" class="save-checkbox"${Ge?" checked":""}>
          <span class="save-check-copy">
            <span class="save-check-title">Also save binary mask</span>
            <span class="save-check-sub">Foreground 1 · background 0</span>
          </span>
        </label>`);const Be=we.length?`<div class="save-modifiers" role="group" aria-label="Segmentation export options">${we.join("")}</div>`:"",je=`
      <div class="save-sheet">
        <section class="save-section">
          <div class="save-section-head">
            <span class="save-section-label">Segmentation</span>
            ${U?"":'<span class="save-section-hint">Run a model first</span>'}
          </div>
          <div class="save-options">${ye("seg")}</div>
          ${Be}
        </section>
        <section class="save-section save-section-divider">
          <div class="save-section-head">
            <span class="save-section-label">Volume &amp; Scene</span>
          </div>
          <div class="save-options">${ye("vol")}</div>
        </section>
      </div>`;Zt("Save",je,{hideClose:!0,saveMode:!0});const rt=document.getElementById("dialogMessage");if(!rt)return;const ge=rt.querySelector("#saveFreeSurfer");ge&&(ge.onchange=()=>{Te=ge.checked});const pe=rt.querySelector("#saveBinaryMask");pe&&(pe.onchange=()=>{Ge=pe.checked}),rt.querySelectorAll(".save-opt:not(.disabled)").forEach(me=>{me.onclick=()=>{var Se,ke;const I=Je[parseInt(me.dataset.i,10)],le=I.need==="seg"&&!!((Se=rt.querySelector("#saveBinaryMask"))!=null&&Se.checked),Me=I.need==="seg"&&fe&&!!((ke=rt.querySelector("#saveFreeSurfer"))!=null&&ke.checked),$e=document.getElementById("appDialog");$e&&$e.open&&$e.close(),I.need==="seg"?I.act({includeMask:le,useFreeSurfer:Me}):I.act()}})}const wt=document.getElementById("saveBtn");wt&&(wt.onclick=Lt);function ct(y,U,V,fe=[256,256,256]){const be=new Map,[ye,we,Be]=fe,He=U.length;if(ye*we*Be===He){let ge=0;for(let pe=0;pe<Be;pe++)for(let me=0;me<we;me++)for(let I=0;I<ye;I++,ge++){const le=U[ge];if(le===0)continue;let Me=be.get(le);Me||(Me={count:0,sum:0,sumSq:0,sumX:0,sumY:0,sumZ:0,hist:new Float64Array(256)},be.set(le,Me));const $e=y[ge];Me.count++,Me.sum+=$e,Me.sumSq+=$e*$e,Me.sumX+=I,Me.sumY+=me,Me.sumZ+=pe,Me.hist[$e]++}}else for(let ge=0;ge<He;ge++){const pe=U[ge];if(pe===0)continue;let me=be.get(pe);me||(me={count:0,sum:0,sumSq:0,sumX:0,sumY:0,sumZ:0,hist:new Float64Array(256)},be.set(pe,me));const I=y[ge];me.count++,me.sum+=I,me.sumSq+=I*I,me.hist[I]++}const je=(ge,pe,me)=>{const I=me*pe;let le=0;for(let Me=0;Me<ge.length;Me++)if(le+=ge[Me],le>=I)return Me;return ge.length-1},rt=[];for(const[ge,pe]of[...be.entries()].sort((me,I)=>me[0]-I[0])){const me=pe.sum/pe.count,I=Math.max(0,pe.sumSq/pe.count-me*me);let le=0,Me=0;for(let $e=0;$e<pe.hist.length;$e++)if(pe.hist[$e]>0){le=$e;break}for(let $e=pe.hist.length-1;$e>=0;$e--)if(pe.hist[$e]>0){Me=$e;break}rt.push({label:ge,name:n&&n[ge]!=null?n[ge]:`label_${ge}`,voxels:pe.count,volume_mm3:pe.count*V,min:le,max:Me,q1:je(pe.hist,pe.count,.25),median:je(pe.hist,pe.count,.5),q3:je(pe.hist,pe.count,.75),mean:me,stdev:Math.sqrt(I),centroidVox:[pe.sumX/pe.count,pe.sumY/pe.count,pe.sumZ/pe.count]})}return rt}function It(y,{vol:U,labelArr:V=null,probMap:fe=null}={}){var le;if(!(y!=null&&y.centroidVox)||!((le=U==null?void 0:U.hdr)!=null&&le.affine))return;const[X,be,ye]=U.hdr.dims.slice(1,4);let[we,Be,He]=y.centroidVox;const je=Math.max(0,Math.min(X-1,Math.round(we))),rt=Math.max(0,Math.min(be-1,Math.round(Be))),ge=Math.max(0,Math.min(ye-1,Math.round(He))),pe=je+rt*X+ge*X*be;if(V&&V[pe]!==y.label){let Me=1/0,$e=je,Se=rt,ke=ge,Ce=0;for(let ve=0;ve<ye;ve++){const Ue=ve-He,gt=Ue*Ue;for(let st=0;st<be;st++){const mt=st-Be,Xe=mt*mt+gt;for(let ht=0;ht<X;ht++,Ce++){if(V[Ce]!==y.label)continue;const Ye=ht-we,Ve=Ye*Ye+Xe;Ve<Me&&(Me=Ve,$e=ht,Se=st,ke=ve)}}}Number.isFinite(Me)&&(we=$e,Be=Se,He=ke)}else if(fe&&!(fe[pe]>=.5)){let Me=1/0,$e=je,Se=rt,ke=ge,Ce=0;for(let ve=0;ve<ye;ve++){const Ue=ve-He,gt=Ue*Ue;for(let st=0;st<be;st++){const mt=st-Be,Xe=mt*mt+gt;for(let ht=0;ht<X;ht++,Ce++){if(!(fe[Ce]>=.5))continue;const Ye=ht-we,Ve=Ye*Ye+Xe;Ve<Me&&(Me=Ve,$e=ht,Se=st,ke=ve)}}}Number.isFinite(Me)&&(we=$e,Be=Se,He=ke)}const me=U.hdr.affine,I=[me[0][0]*we+me[0][1]*Be+me[0][2]*He+me[0][3],me[1][0]*we+me[1][1]*Be+me[1][2]*He+me[1][3],me[2][0]*we+me[2][1]*Be+me[2][2]*He+me[2][3]];Z.setCrosshairPos(I)}const Gt='<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="5.5"/><path d="M12 2.5v4M12 17.5v4M2.5 12h4M17.5 12h4"/></svg>';function Ot(y,U=null){const V=U?["label","fs_label","name","voxels","volume_mm3","min","max","q1","median","q3","mean","stdev"]:["label","name","voxels","volume_mm3","min","max","q1","median","q3","mean","stdev"],fe=ye=>Number.isInteger(ye)?String(ye):ye.toFixed(6),X=ye=>/[",\n]/.test(ye)?`"${String(ye).replace(/"/g,'""')}"`:String(ye),be=[V.join(",")];for(const ye of y){const we=U?[ye.label,ye.label<U.length?U[ye.label]:ye.label,X(ye.name)]:[ye.label,X(ye.name)];we.push(ye.voxels,fe(ye.volume_mm3),ye.min,ye.max,ye.q1,ye.median,ye.q3,fe(ye.mean),fe(ye.stdev)),be.push(we.join(","))}return be.join(`
`)+`
`}function yt(y,U="mask_stats.csv"){const V=new Blob([y],{type:"text/csv"}),fe=URL.createObjectURL(V),X=document.createElement("a");X.href=fe,X.download=U,document.body.appendChild(X),X.click(),X.remove(),URL.revokeObjectURL(fe)}function vt(y,U=null){yt(Ot(y,U),"mask_stats.csv")}const $t=y=>{const U=y/1e3;return U>=10?Math.round(U).toLocaleString():U.toFixed(1)};function Et(y,U,V=null,{isCatLiteMode:fe=!1}={}){const X=Math.max(...y.map(ge=>ge.volume_mm3)),be=ge=>ge.colorCss?ge.colorCss:s&&s.R&&s.R[ge.label]!=null?`rgb(${s.R[ge.label]},${s.G[ge.label]},${s.B[ge.label]})`:"#6b9bd1",ye=fe||!!te();let we="";for(const ge of y){const pe=U>0?ge.volume_mm3/U*100:0,me=X>0?ge.volume_mm3/X*100:0,I=fe?f===ge.tissueIndex:d===ge.label,le=!fe&&V&&ge.label<V.length?V[ge.label]:null,Me=`<span class="stat-val" data-cm3="${$t(ge.volume_mm3)}" data-pct="${pe.toFixed(1)}%">${$t(ge.volume_mm3)}</span>`,$e=`<span class="stat-bar" style="width:${me.toFixed(2)}%;background:${be(ge)}" data-w-abs="${me.toFixed(2)}" data-w-pct="${pe.toFixed(2)}"></span>`,Se=(Ue,gt)=>`<div class="stat-kv"><span class="k">${Ue}</span><span class="v">${gt}</span></div>`,ke=fe?Se("% ICV",`${pe.toFixed(1)}%`)+Se("cm³",$t(ge.volume_mm3))+Se("mean",ge.mean.toFixed(2))+Se("SD",ge.stdev.toFixed(2))+Se("min",ge.min)+Se("max",ge.max)+Se("equiv. vox",Math.round(ge.effectiveVoxels).toLocaleString())+Se("support",ge.supportVoxels.toLocaleString()):Se("min",ge.min)+Se("max",ge.max)+Se("Q1",ge.q1)+Se("Q3",ge.q3)+Se("median",ge.median)+Se("mean",ge.mean.toFixed(2))+Se("SD",ge.stdev.toFixed(2))+Se("voxels",ge.voxels.toLocaleString()),Ce=fe?`<span class="stat-id-chip">${Ht(ge.tissueKey.toUpperCase())}</span>`:`<span class="stat-id-chip">ID ${ge.label}</span>`,ve=ye?`<button type="button" class="stat-iso${I?" active":""}" aria-pressed="${I}" aria-label="${I?"Isolated":"Isolate"} ${Ht(ge.name)}">${I?"isolated":"isolate"}</button>`:"";we+=`
        <div class="stat-row${I?" is-isolated":""}" data-label="${ge.label}" data-name="${Ht(ge.name.toLowerCase())}">
          <div class="stat-line">
            <button type="button" class="stat-trigger" aria-expanded="false">
              <span class="stat-chevron" aria-hidden="true"></span>
              <span class="stat-swatch" style="background:${be(ge)}" aria-hidden="true"></span>
              <span class="stat-name">${Ht(ge.name)}</span>
              <span class="stat-track" aria-hidden="true">${$e}</span>
              ${Me}
            </button>
            <span class="stat-actions">
              <button type="button" class="stat-locate" aria-label="Locate ${Ht(ge.name)}" title="Jump crosshair to ${Ht(ge.name)}">${Gt}</button>
              ${ve}
            </span>
          </div>
          <div class="stat-detail" hidden>
            <div class="stat-detail-meta">
              <span class="stat-detail-fullname">${Ht(ge.name)}</span>
              <span class="stat-detail-badges">
                ${Ce}
                ${le?`<span class="save-badge">FS ${le}</span>`:""}
              </span>
            </div>
            <div class="stat-detail-grid">${ke}</div>
          </div>
        </div>`}const Be=fe?y.length===1?"tissue":"tissues":y.length===1?"region":"regions",He=fe?" cm³ ICV":" cm³",je=fe?"% of ICV":"% of total",rt=y.length>8?`<search class="stat-search">
           <input type="search" id="statsFilterInput" class="stat-filter" placeholder="Filter regions…" aria-label="Filter regions" autocorrect="off" autocapitalize="none" spellcheck="false">
         </search>`:"";return`
      <div id="statsPanel">
        <div class="stat-toolbar">
          <div class="stat-toggle" role="group" aria-label="Volume display unit">
            <button type="button" data-mode="cm3" class="active" aria-pressed="true">cm³</button>
            <button type="button" data-mode="pct" aria-pressed="false">${je}</button>
          </div>
          <span class="stat-total" id="statsUnitLabel">${y.length} ${Be} &middot; ${$t(U)}${He}</span>
          ${rt}
        </div>
        <div id="statsRows">
          ${we}
          <p id="statsEmpty" class="stat-empty" hidden>No matching regions</p>
        </div>
        <div class="stat-footer">
          <span class="stat-footer-hint">Select a row for stats &middot; Crosshair jumps &middot; Isolate solos in 3D</span>
          <button type="button" id="statsDownloadBtn" class="stat-csv-btn">
            ${Ee.arrow}
            <span>Download CSV</span>
          </button>
        </div>
      </div>`}saveStatsBtn.onclick=function(){if(Z.volumes.length<2){Zt("Region volumes","<p>No segmentation to measure — run a model first.</p>");return}const y=Z.volumes[0].img,U=Z.volumes[0].hdr.pixDims||[],V=U[1]&&U[2]&&U[3]?U[1]*U[2]*U[3]:1,fe=H();let X,be,ye=null,we=!1,Be=null;const He=Z.volumes[1];if(fe){we=!0;const Se=Z.volumes[0].hdr.dims.slice(1,4),ke=Do(y,fe.maps,V,Se,fe.modelEntry);if(X=ke.rows,be=ke.icvMm3,X.length===0){Zt("Tissue volumes","<p>No non-zero tissue fractions found.</p>");return}X=X.slice().sort((Ce,ve)=>ve.volume_mm3-Ce.volume_mm3)}else if(He.img instanceof Float32Array){Zt("Region volumes","<p>Region statistics require a discrete label segmentation or CAT-lite GM/WM/CSF tissue maps.</p>");return}else{if(Be=He.img,!y||!Be||y.length!==Be.length){Zt("Region volumes","<p>Input and segmentation grids do not match.</p>");return}const Se=He.hdr.dims.slice(1,4);if(X=ct(y,Be,V,Se),X.length===0){Zt("Region volumes","<p>No non-background labels found in the segmentation.</p>");return}X=X.slice().sort((ke,Ce)=>Ce.volume_mm3-ke.volume_mm3),be=X.reduce((ke,Ce)=>ke+Ce.volume_mm3,0),ye=o&&o.type!=="Brain_Extraction"?ss(n):null}const je=new Map(X.map(Se=>[Se.label,Se]));Zt(we?"Tissue volumes":"Region volumes",Et(X,be,ye,{isCatLiteMode:we}),{hideClose:!0,statsMode:!0});const ge=document.getElementById("statsPanel");if(!ge)return;let pe="cm3",me=X.length;const I=we?X.length===1?"tissue":"tissues":X.length===1?"region":"regions",le=()=>{const Se=document.getElementById("statsUnitLabel");if(!Se)return;const ke=me===X.length?`${X.length} ${I}`:`${me} of ${X.length} ${I}`,Ce=pe==="pct"?we?"100% of ICV":"100% of volume":`${$t(be)}${we?" cm³ ICV":" cm³"}`;Se.innerHTML=`${ke} &middot; ${Ce}`};ge.querySelectorAll(".stat-toggle button").forEach(Se=>{Se.onclick=()=>{pe=Se.dataset.mode,ge.querySelectorAll(".stat-toggle button").forEach(ke=>{const Ce=ke===Se;ke.classList.toggle("active",Ce),ke.setAttribute("aria-pressed",String(Ce))}),le(),ge.querySelectorAll(".stat-row").forEach(ke=>{const Ce=ke.querySelector(".stat-val"),ve=ke.querySelector(".stat-bar");Ce.textContent=pe==="pct"?Ce.dataset.pct:Ce.dataset.cm3,ve.style.width=(pe==="pct"?ve.dataset.wPct:ve.dataset.wAbs)+"%"})}});const Me=document.getElementById("statsFilterInput"),$e=document.getElementById("statsEmpty");if(Me){const Se=()=>{const ke=Me.value.trim().toLowerCase();me=0,ge.querySelectorAll(".stat-row").forEach(Ce=>{const ve=!ke||Ce.dataset.name.includes(ke)||Ce.dataset.label===ke;Ce.hidden=!ve,ve&&me++}),$e&&($e.hidden=me>0),le()};Me.oninput=Se,Me.addEventListener("keydown",ke=>{ke.key==="Escape"&&Me.value!==""&&(ke.preventDefault(),ke.stopPropagation(),Me.value="",Se())})}ge.querySelectorAll(".stat-trigger").forEach(Se=>{Se.onclick=()=>{const ke=Se.closest(".stat-row"),Ce=ke.querySelector(".stat-detail"),ve=Ce.hidden;Ce.hidden=!ve,ke.classList.toggle("is-expanded",ve),Se.setAttribute("aria-expanded",String(ve))}}),ge.querySelectorAll(".stat-locate").forEach(Se=>{Se.onclick=()=>{const ke=parseInt(Se.closest(".stat-row").dataset.label,10),Ce=je.get(ke);Ce&&It(Ce,{vol:we?Z.volumes[0]:He,labelArr:we?null:Be,probMap:we?fe.maps[Ce.tissueIndex]:null});const ve=document.getElementById("appDialog");ve&&ve.open&&ve.close()}}),ge.querySelectorAll(".stat-iso").forEach(Se=>{Se.onclick=()=>{const ke=parseInt(Se.closest(".stat-row").dataset.label,10);Number.isNaN(ke)||(we?A(ke):q(ke));const Ce=document.getElementById("appDialog");Ce&&Ce.open&&Ce.close()}}),document.getElementById("statsDownloadBtn").onclick=()=>{we?yt(kl(X,be),"tissue_stats.csv"):vt(X,ye)}};function kt(){_.sync(Z.volumes[0]),Z.volumes.length<=1&&(_.clear(),k=Z.volumes[0]||null,S=k&&k.name?k.name:"input.nii.gz",o=null,a=null,c(null),T(),modelSelect.value="-1",i(),Z.volumes[0]&&opacitySlider0.oninput())}const bt=new Map;function Wt(y){return Fe(this,null,function*(){if(bt.has(y))return bt.get(y);const V=yield(yield fetch(y)).json();return bt.set(y,V),V})}function Nt(y,U,V=1){let fe=0;for(let X=0;X<256;X++)y[X]>0&&fe++;return(!U||fe!==U.length)&&(t="Failed to Predict Some Labels - "),U.map((X,be)=>{const ye=be<256?y[be]:0,we=ye>0?`${$t(ye*V)} cm3`:"Missing";return we==="Missing"&&(t+=`${X}, `),`${X}   ${we}`})}function tn(y,U,V){return Fe(this,null,function*(){var He,je;const fe=(He=U.probabilityDisplayMin)!=null?He:.005,{probabilityOverlayAlpha:X=96,probabilityOverlayFloor:be=192}=U,ye=(V==null?void 0:V.tint)||[255,255,255],we=`probability-light-${ye.join("-")}-${be}-${X}`;if(!Z.hasColormap(we)){const[rt,ge,pe]=ye.map(me=>Math.round(me*be/255));Z.addColormap(we,{R:[rt,ye[0]],G:[ge,ye[1]],B:[pe,ye[2]],A:[0,X],I:[0,255]})}const Be=Kn(Z.volumes[0],y instanceof Float32Array?y:Float32Array.from(y),(je=V==null?void 0:V.name)!=null?je:Z.volumes[0].name,{scl_inter:0,scl_slope:1,datatypeCode:16,numBitsPerVoxel:32,cal_min:0,cal_max:1,intent_code:1001},{calMin:fe,calMax:1,robustMin:fe,robustMax:1,globalMin:0,globalMax:1,colormapType:1,colormap:we,opacity:Number(opacitySlider1.value),modulateAlpha:1});return Be.modulationImage=Be.id,yield Z.model.addVolume(Be),Z.volumes.at(-1)})}function Rt(y,U,V,fe){return Fe(this,null,function*(){var rt,ge,pe;if(D(),ue(),n=null,s=null,o=V,a=V.type==="Brain_Extraction"&&fe||null,c(V),V.outputType==="probability"){const me=Array.isArray(y)?y:[y];if(V.probabilityPostprocess==="cat-lite"&&me.length===3){const I=Z.volumes[0],le=me.map(gt=>gt instanceof Float32Array?gt:Float32Array.from(gt)),Me=Number(opacitySlider1.value),$e=I.dimsRAS&&I.img2RASstart&&I.img2RASstep?{dimsRAS:[...I.dimsRAS],img2RASstart:[...I.img2RASstart],img2RASstep:[...I.img2RASstep]}:null,Se=Eo(le,V,null,Me,$e),ke=Se.isRasOrdered?{dims:[...$e.dimsRAS],permRAS:[1,2,3],img2RASstart:[0,0,0],img2RASstep:[1,$e.dimsRAS[1],$e.dimsRAS[1]*$e.dimsRAS[2]]}:{},Ce=Se.isRasOrdered?ut({dims:[3,$e.dimsRAS[1],$e.dimsRAS[2],$e.dimsRAS[3],1,1,1,1]},I.matRAS&&I.matRAS.length>=16?{affine:[[I.matRAS[0],I.matRAS[4],I.matRAS[8],I.matRAS[12]],[I.matRAS[1],I.matRAS[5],I.matRAS[9],I.matRAS[13]],[I.matRAS[2],I.matRAS[6],I.matRAS[10],I.matRAS[14]],[I.matRAS[3],I.matRAS[7],I.matRAS[11],I.matRAS[15]]]}:{}):{},ve=Kn(I,Se.rgba,"cat_lite_tissues",Bt(ut({},Ce),{scl_inter:0,scl_slope:1,datatypeCode:2304,numBitsPerVoxel:32,cal_min:0,cal_max:255,intent_code:1001}),Bt(ut({},ke),{calMin:0,calMax:255,robustMin:0,robustMax:255,globalMin:0,globalMax:255,opacity:Me}));yield Z.model.addVolume(ve);const Ue=Z.volumes.at(-1);p={maps:le,tissues:Se.tissues,modelEntry:V,rasLayout:Se.isRasOrdered?$e:null,rgba:Se.rgba,activeAlphaOffsets:Se.activeAlphaOffsets,activeBaseAlpha:Se.activeBaseAlpha,overlay:Ue}}else for(let I=0;I<me.length;I++)yield tn(me[I],V,(rt=V.probabilityTissues)==null?void 0:rt[I]);T(V),w=Number(opacitySlider1.value),yield Z.updateGLVolume();return}const X=y instanceof Uint8Array?y:new Uint8Array(y.buffer,y.byteOffset||0,y.byteLength);let be,ye=null,we=0,Be={calMin:0,calMax:255,robustMin:0,robustMax:255,globalMin:0,globalMax:255};if(V.type==="Brain_Masking"){const me=["Background","Brain Mask"];n=me.slice();const I=[0,217],le=[0,119],Me=[0,33];s={R:I,G:le,B:Me};const $e={R:I,G:le,B:Me,labels:me},Se="brainchop-label-mask";Z.addColormap(Se,$e),be=Se,ye=wo($e),we=1002,Be={calMin:0,calMax:1,robustMin:0,robustMax:1,globalMin:0,globalMax:1}}else if(V.colormapPath){const me=Fs(X),I=yield Wt(V.colormapPath);n=I.labels?I.labels.slice():null,s={R:I.R,G:I.G,B:I.B};const le=Z.volumes[0].hdr.pixDims||[],Me=le[1]&&le[2]&&le[3]?le[1]*le[2]*le[3]:1,$e=I.labels?Nt(me,I.labels,Me):[],Se=Bt(ut(ut({R:I.R,G:I.G,B:I.B},I.I?{I:I.I}:{}),I.A?{A:I.A}:{}),{labels:$e}),ke=`brainchop-label-${V.id}`;Z.addColormap(ke,Se),be=ke,ye=wo(Se);const Ce=Math.max(1,((pe=(ge=I.R)==null?void 0:ge.length)!=null?pe:256)-1);we=1002,Be={calMin:0,calMax:Ce,robustMin:0,robustMax:Ce,globalMin:0,globalMax:Ce}}else{const me=Fs(X);Be=Al(me),be=U.atlasSelectedColorTable.toLowerCase(),V.type==="Brain_Extraction"&&(be="copper2"),Z.hasColormap(be)||(be="actc")}const He=Kn(Z.volumes[0],X,Z.volumes[0].name,{datatypeCode:2,numBitsPerVoxel:8,scl_inter:0,scl_slope:1,cal_min:Be.calMin,cal_max:Be.calMax,intent_code:we},Bt(ut(Bt(ut({},Be),{colormap:be}),ye?{colormapLabel:ye}:{}),{opacity:Number(opacitySlider1.value)}));yield Z.model.addVolume(He);const je=Z.volumes.at(-1);ye&&je&&!je.colormapLabel&&(je.colormapLabel=ye),g=ye?je.colormapLabel:null,T(V),w=Number(opacitySlider1.value),yield Z.updateGLVolume()})}function zt(y){return Fe(this,null,function*(){var U;if(typeof y=="string")try{y=JSON.parse(y)}catch(V){console.error("Failed to parse telemetry data",V);return}y=yield cl(y,(U=Z.view)==null?void 0:U.gl),e=`:: Diagnostics https://github.com/neuroneural/brainchop/issues ::
`;for(const V in y)y[V]!==null&&y[V]!==void 0&&(e+=`${V}: ${y[V]}
`)})}function it(y){const U=String(y).split(" · ").map(V=>V.trim()).filter(V=>V!=="");return U.length<=1?Ht(String(y)):U.map((V,fe)=>`<span class="loc-seg"${fe>=2?' style="opacity:.75"':""}>${Ht(V)}</span>`).join('<span class="loc-sep">&middot;</span>')}function Ct(y="",U=-1,V="",fe=[]){if(y){console.log(y);const X=document.getElementById("location");X&&(X.innerHTML=it(y))}if(isNaN(U)){modelProgress.classList.remove("is-busy");const X=document.getElementById("memstatusItem");X&&(X.hidden=!1),memstatus.style.color="#ef4444",memstatus.textContent="Memory Issue"}else U>=0&&(modelProgress.value=U*modelProgress.max,modelProgress.classList.toggle("is-busy",U>0&&U<1));V&&(as?(dn.push(String(V)),console.warn("[backend]",V)):Zt("Message",Ht(String(V)).replace(/\n/g,"<br>"))),fe&&Object.keys(fe).length>0&&zt(fe)}function pt(y){M=y.vox;const U=y.string.split("   ").map(ye=>ye.trim()).filter(ye=>ye!=="");let V="";const fe=H(),X=Z.volumes[0];if(fe&&X&&M){U.length>1&&U.pop();const ye=os(X,M);if(ye!==null){const we=fe.maps[0][ye]||0,Be=fe.maps[1][ye]||0,He=fe.maps[2][ye]||0;we+Be+He>=.005&&(V=`<span class="loc-seg loc-tissues"><span class="loc-k">GM</span> <span class="loc-v">${we.toFixed(2)}</span> <span class="loc-k">WM</span> <span class="loc-v">${Be.toFixed(2)}</span> <span class="loc-k">CSF</span> <span class="loc-v">${He.toFixed(2)}</span></span>`)}}const be=U.map(ye=>`<span class="loc-seg">${Ht(ye)}</span>`);V&&be.push(V),document.getElementById("location").innerHTML=be.join('<span class="loc-sep">&middot;</span>')}const nn=new URLSearchParams(window.location.search).get("viewer")==="webgpu"?"webgpu":"webgl2",Z=new Or({backend:nn,matcaps:{Shiny:Nr}});yield Z.attachTo("gl1"),console.info("NiiVue viewer backend:",Z.backend),Z.backgroundColor=[0,0,0,1],Z.is3DCrosshairVisible=!0,Z.clipPlaneColor=[.7,0,.7,.5],Z.gamma=1,Z.volumeTransforms.includes(gs.name)||Z.registerVolumeTransform(gs),Z.isLegendVisible=!1,Z.addEventListener("locationChange",y=>pt(y.detail)),Z.canvas.addEventListener("click",N),window.addEventListener("keydown",y=>{y.key==="Escape"&&(document.querySelector("dialog[open]")||(d!==null?(d=null,de()):f!==null&&(f=null,ne())))});const Pt=Z.drawScene.bind(Z);Z.drawScene=function(y){const U=Pt(y);try{re(),ie()}catch(V){console.warn("isolation HUD draw failed",V)}return U},window.addEventListener("resize",ie),Z.primaryDragMode=ho.crosshair,Z.secondaryDragMode=ho.slicer3D,Z.showRender=Tr.ALWAYS,Z.isYoked3DTo2DZoom=!1,Z.crosshairGap=11;{const y=document.getElementById("dragSegmented");y&&y.querySelectorAll("button").forEach(U=>U.classList.toggle("active",parseInt(U.dataset.drag,10)===Z.secondaryDragMode))}Z.volumeIsNearestInterpolation=!0,yield Z.loadVolumes([{url:"./t1_crop.nii.gz"}]);const Tt=Bs((lt=Z.view)==null?void 0:lt.gl);modelSelect.innerHTML="";const et=document.createElement("option");et.text="Run Segmentation Model",et.value="-1",et.disabled=!0,et.selected=!0,et.hidden=!0,modelSelect.appendChild(et);for(let y=0;y<An.length;y++){console.log(`Adding model option: ${An[y].modelName}`);const U=document.createElement("option");U.text=An[y].modelName,U.value=y,An[y].type==="Divider"&&(U.disabled=!0),modelSelect.appendChild(U)}Z.addEventListener("volumeLoaded",kt),kt(),$l(Z),hl(Z),modelSelect.value="-1",i(),z(-1),yield Tt;const Ke=new URLSearchParams(window.location.search).get("model");Ke!==null&&Ke!==""&&Number(Ke)>=0&&Number(Ke)<An.length?(modelSelect.value=String(Number(Ke)),i(),Ae()):fn&&!js&&Xt&&(window.requestIdleCallback?U=>window.requestIdleCallback(U,{timeout:600}):U=>setTimeout(U,200))(()=>Yi(Xt))})}function Ht(e){return String(e).replace(/[&<>"']/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[t])}function Bl(e){const n=(dn.length?dn:[e&&e.message?e.message:String(e||"unknown error")]).map(s=>`<li>${Ht(s)}</li>`).join("");Zt("Segmentation failed",`<p>No available backend could run this model on this device.</p>
     <ul style="margin:0 0 4px 1.1em;padding:0;font-size:0.92em;line-height:1.45">${n}</ul>
     <p style="font-size:0.88em;color:#9aa4af">Full details are in the browser console and under Diagnostics.</p>`)}function Zt(e,t,n={}){const s=document.getElementById("appDialog"),o=document.getElementById("dialogTitle"),a=document.getElementById("dialogMessage"),r=document.getElementById("dialogCloseBtn");if(!s)return;o.textContent=e,a.innerHTML=t,r.style.display=n.hideClose?"none":"",r.onclick=()=>s.close(),s.classList.toggle("dialog-save",!!n.saveMode),s.classList.toggle("dialog-stats",!!n.statsMode);const i=document.getElementById("dialogXBtn");i&&(i.onclick=()=>s.close()),s.showModal()}const Xo="brainchop:gh-stars:v1",Fl=360*60*1e3;function Ll(){return Fe(this,null,function*(){var n,s;const e=document.getElementById("star-count");if(!e)return;let t=null;try{const o=(n=window.localStorage)==null?void 0:n.getItem(Xo);if(o){const a=JSON.parse(o);a&&typeof a.count=="number"&&Number.isFinite(a.count)&&(t=a,e.textContent=String(a.count))}}catch(o){}if(!(t&&typeof t.ts=="number"&&Date.now()-t.ts<Fl))try{const o=yield fetch("https://api.github.com/repos/neuroneural/brainchop");if(!o.ok)return;const a=yield o.json();if(typeof(a==null?void 0:a.stargazers_count)=="number"&&Number.isFinite(a.stargazers_count)){e.textContent=String(a.stargazers_count);try{(s=window.localStorage)==null||s.setItem(Xo,JSON.stringify({count:a.stargazers_count,ts:Date.now()}))}catch(r){}}}catch(o){console.error("Error fetching star count:",o)}})}(function(){return Fe(this,null,function*(){if(yield Cl(),yield Ll(),"serviceWorker"in navigator){const e=()=>{navigator.serviceWorker.register("./sw.js",{scope:"./"}).catch(t=>{console.warn("[PWA] Service Worker registration failed:",t)})};document.readyState==="complete"?e():window.addEventListener("load",e,{once:!0})}})})();
