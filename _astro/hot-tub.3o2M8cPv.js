import{c as e,d as t}from"./quality.B6V66hD5.js";import{$ as n,$t as r,A as i,Bt as a,C as o,Ct as s,D as c,Dt as l,Et as u,Ht as d,J as f,L as p,Lt as m,M as h,Nt as g,P as _,Qt as v,Rt as y,St as b,T as x,Wt as ee,Y as S,Zt as C,_n as w,b as te,bn as T,bt as ne,en as re,ft as E,g as D,gn as O,hn as k,ht as ie,j as ae,l as oe,ln as A,o as j,pt as se,r as M,tt as N,un as P,v as F,vn as ce,wt as le,x as I,xt as L,y as ue,zt as R}from"./loaders.DOt3DNWS.js";import{n as z,t as de}from"./tier-assets.hihx0Zo5.js";var fe=[],B=[`aura-unit`,`hot-tub`,`gazebo`,`a-frame`],V=8388608,H=2048,U={"aura-unit":{meters:6,measure:`length`},"hot-tub":{meters:1.8,measure:`width`},gazebo:{meters:3,measure:`span`},"a-frame":{meters:6,measure:`length`}},pe={"aura-unit":{tint:[1.42,1.02,.66],ao:.42},"hot-tub":{tint:[1.62,1.08,.68],ao:.18},gazebo:{tint:[1.32,.9,.58],ao:.35},"a-frame":{tint:[1.42,1.02,.66],ao:.42}},me={off:[`.lod2`,`.lod1`,``],low:[`.lod2`,`.lod1`,``],medium:[`.lod1`,``,`.lod2`],high:[``,`.lod1`,`.lod2`],ultra:[``,`.lod1`,`.lod2`]},he=/polycarbonate|glass/i,ge=/water/i,W=/cedar|wood|oak|timber/i,_e=/steel|metal|iron/i;function G(e){return B.includes(e)}function ve(e){return(`/`.endsWith(`/`)?`/`:`//`)+e.replace(/^\//,``)}function ye(e,t){return ve(`models/custom/${e}${t}.glb`)}var K=new Map(fe.map(e=>[e.file,e.bytes]));async function q(e,n=`quality`){let r=n===`full`?[``,`.lod1`,`.lod2`]:de()?[`.lod2`,`.lod1`,``]:me[t().tier];for(let t of r){let n=`${e}${t}.glb`;if(K.has(n))return{url:ye(e,t),bytes:K.get(n)??null,level:t===``?`full`:t.slice(1)}}return null}async function be(e,t=`quality`){let n=await q(e,t);if(!n)return null;try{return(await j(n.url)).scene.clone(!0)}catch{return null}}function xe(e,t){return t===`width`?e.x>.05?e.x:Math.max(e.x,e.z):t===`length`&&e.z>.05?e.z:Math.max(e.x,e.z)}function J(e,t){e.position.set(0,0,0),e.updateMatrixWorld(!0);let n=U[t],r=new F().setFromObject(e),i=xe(r.getSize(new w),n.measure);i>1e-4&&(e.scale.multiplyScalar(n.meters/i),e.updateMatrixWorld(!0),r=new F().setFromObject(e));let a=r.getCenter(new w);e.position.x-=a.x,e.position.z-=a.z,e.position.y-=r.min.y,e.updateMatrixWorld(!0)}var Se=new Map;function Ce(e){let t=Se.get(e);if(t)return t;let n=oe().then(()=>Promise.all([M.loadAsync(ve(`textures/${e}/diff.ktx2`)),M.loadAsync(ve(`textures/${e}/nor_gl.ktx2`)),M.loadAsync(ve(`textures/${e}/rough.ktx2`)),M.loadAsync(ve(`textures/${e}/ao.ktx2`))])).then(([e,t,n,r])=>{let i=(e,t)=>(e.colorSpace=t,e.wrapS=C,e.wrapT=C,e.repeat.set(2,2),e.anisotropy=8,e);return i(e,v),i(t,``),i(n,``),i(r,``),{diff:e,nor:t,rough:n,ao:r}});return Se.set(e,n),n.catch(()=>{Se.get(e)===n&&Se.delete(e)}),n}function we(e){let t=e.geometry;t&&!t.getAttribute(`uv2`)&&t.getAttribute(`uv`)&&t.setAttribute(`uv2`,t.getAttribute(`uv`))}function Te(e,t){let n=e;if(n.map)return null;if(n.isMeshStandardMaterial){let e=n.clone();e.vertexColors=!1;let r=e;return r.isMeshPhysicalMaterial&&(r.transmission=0,r.thickness=0),t.push(e),e}let r=e;if(!r.isMeshBasicMaterial&&!e.isMeshLambertMaterial)return null;let i=new l({color:r.color});return t.push(i),i}function Ee(e,t,n={}){J(e,t),e.name=t===`aura-unit`?`AuraUnitModel`:`Custom${t}`;let r=[],i=[],a=[],o=[],s=!0;e.traverse(e=>{let t=e;if(!t.isMesh)return;let s=Array.isArray(t.material)?t.material:[t.material],c=!1,l=!1,u=s.map(e=>{if(!e)return e;let s=`${t.name} ${e.name}`;if(he.test(s)&&(c=!0,n.polycarbonate))return n.polycarbonate();if(ge.test(s)&&(l=!0,n.water))return n.water();if(W.test(s)){let n=Te(e,r);if(n)return i.push(n),o.push(t),n}if(_e.test(s)){let n=Te(e,r);if(n)return a.push(n),o.push(t),n}return e});t.material=Array.isArray(t.material)?u:u[0];let d=c||l;t.castShadow=!d,t.receiveShadow=!d,c?t.renderOrder=10:l&&(t.renderOrder=4)});for(let e of o)we(e);let c=(e,t,n,r,i,a,o,c)=>{if(s)for(let s of e)s.map=t.diff,s.normalMap=t.nor,s.roughnessMap=t.rough,s.aoMap=t.ao,s.aoMapIntensity=r,s.normalScale.set(o,o),s.color.setRGB(n[0],n[1],n[2]),s.metalness=i,s.roughness=a,s.envMapIntensity=c,s.vertexColors=!1,s.needsUpdate=!0};if(i.length){let e=pe[t];Ce(`fine_grained_wood`).then(t=>c(i,t,e.tint,e.ao,.02,.68,.55,.22)).catch(()=>void 0)}return a.length&&Ce(`metal_plate`).then(e=>c(a,e,[1,1,1],.8,.86,.62,1,.45)).catch(()=>void 0),{object:e,materials:r,release(){s=!1;for(let e of r)e.dispose();r.length=0}}}var De=new w;function Y(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;De.copy(t),De[r]=0,De.normalize();let l=.5*o/(o+s),u=1-De.angleTo(e)/c;return Math.sign(De[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Oe=class e extends ue{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new w,c=new w,l=new w(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new w,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Y(m,c,`z`,`y`,i,n),f[a+1]=1-Y(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Y(m,c,`z`,`y`,i,n),f[a+1]=1-Y(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Y(m,c,`x`,`z`,i,e),f[a+1]=Y(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Y(m,c,`x`,`z`,i,e),f[a+1]=1-Y(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Y(m,c,`x`,`y`,i,e),f[a+1]=1-Y(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Y(m,c,`x`,`y`,i,e),f[a+1]=1-Y(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function ke(e){let t=z().surfaces;return t===`off`?[]:t===`full`?[...e]:e.filter(e=>e===`diff`)}function Ae(){let e=t().tier;return e===`high`||e===`ultra`?8:e===`medium`?4:2}var je=`
float macroHash(vec2 p) {
  return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}
float macroNoise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(macroHash(i), macroHash(i + vec2(1.0, 0.0)), u.x),
    mix(macroHash(i + vec2(0.0, 1.0)), macroHash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}
`,Me=`
{
  float macroFar = 1.0 - smoothstep(28.0, 90.0, length(vMacroWorld - cameraPosition));
  float macroA = macroNoise(vMacroWorld.xz * 0.045);
  float macroB = macroNoise(vMacroWorld.xz * 0.13 + 4.2);
  float macroLift = (macroA - 0.5) * 0.22 + (macroB - 0.5) * 0.08;
  diffuseColor.rgb *= 1.0 + macroLift * macroFar;
  if (uMacroSoil > 0.001) {
    vec3 soil = texture2D(tMacroSoil, vMacroWorld.xz * 0.5).rgb;
    soil = pow(max(soil, vec3(0.0)), vec3(2.2));
    float soilMask = smoothstep(0.32, 0.72, macroNoise(vMacroWorld.xz * 0.07 + 9.0));
    diffuseColor.rgb = mix(diffuseColor.rgb, soil, soilMask * uMacroSoil * macroFar);
  }
}
`,Ne=new ae(new Uint8Array([255,255,255,255]),1,1);Ne.wrapS=C,Ne.wrapT=C,Ne.colorSpace=``,Ne.needsUpdate=!0;function X(e){let t=e.onBeforeCompile,n=e.customProgramCacheKey.bind(e);return e.onBeforeCompile=(n,r)=>{t.call(e,n,r),n.vertexShader.includes(`vMacroWorld`)||(n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMacroWorld;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vMacroWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;`).replace(`#include <uv_vertex>`,`#include <uv_vertex>
#ifdef USE_MAP
  vec2 seamP = position.xz * 0.11;
  float seamA = sin(dot(seamP, vec2(1.7, 2.3)));
  float seamB = sin(dot(seamP, vec2(2.9, 1.1)) + 1.7);
  vMapUv += vec2(seamA, seamB) * 0.28;
#endif`)),n.uniforms.tMacroSoil={value:e.userData.macroSoil??Ne},n.uniforms.uMacroSoil={value:e.userData.macroSoilAmt??0},e.userData.macroUniforms=n.uniforms,n.fragmentShader.includes(`macroNoise`)||(n.fragmentShader=n.fragmentShader.replace(`#include <common>`,`#include <common>\nvarying vec3 vMacroWorld;\nuniform sampler2D tMacroSoil;\nuniform float uMacroSoil;\n${je}`).replace(`#include <color_fragment>`,`#include <color_fragment>\n${Me}`))},e.customProgramCacheKey=()=>`macro-v2-${n()}`,e}var Z=2.4,Pe={x0:-2.4/2,z0:-3,x1:Z/2,z1:3},Fe={x:0,z:0},Ie=1.8/2,Le={x:5.9,z:5.4},Re=Le,ze=.008,Be=.07,Ve=.012,He=.04,Ue=()=>({transmission:1,metalness:0,roughness:.04,thickness:ze,ior:1.586,specularIntensity:1,clearcoat:.3,envMapIntensity:1,attenuationDistance:2,color:new c(`#ffffff`),attenuation:new c(`#eef6f7`)}),We={clear:Ue(),tinted:{...Ue(),attenuationDistance:.25,attenuation:new c(`#4b5560`)},mirror:{...Ue(),transmission:.15,metalness:.9,roughness:.05,color:new c(`#c9d3d6`)}};function Ge(){return[{p:[-5.5,2.2,6.8],t:[.15,1.18,-.4],fov:28},{p:[-2.2,1.9,9.2],t:[.1,1.2,-.15],fov:27},{p:[6.5,1.7,5.5],t:[0,1.24,-.05],fov:26},{p:[11.2,1.58,0],t:[0,1.24,0],fov:24}]}function Ke(e){return(`/`.endsWith(`/`)?`/`:`//`)+e.replace(/^\//,``)}function qe(e,t,n,r){let i=new Oe(e,t,n,2,r),a=i.getAttribute(`uv`);return a&&i.setAttribute(`uv2`,a),i}function Je(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);if(!t)return null;t.fillStyle=`#f7f7f7`,t.fillRect(0,0,256,256),t.strokeStyle=`#ffffff`,t.lineWidth=1,t.globalAlpha=1;for(let e=0;e<7;e+=1){let n=18+e*47%220;t.beginPath(),t.moveTo(8,n),t.lineTo(240,n+(e%3-1)*6),t.stroke()}let n=new o(e);return n.colorSpace=``,n.wrapS=C,n.wrapT=C,n.repeat.set(2,1),n}var Ye;function Xe(){Ye===void 0&&(Ye=Je());let e=new u({color:`#ffffff`,metalness:0,roughness:.04,roughnessMap:Ye??void 0,transmission:1,thickness:ze,ior:1.586,specularIntensity:1,clearcoat:.3,clearcoatRoughness:.12,envMapIntensity:1,attenuationColor:`#eef6f7`,attenuationDistance:2,transparent:!0,opacity:1,depthWrite:!1,side:2});return e.name=`polycarbonate`,e}function Ze(){let e=document.createElement(`canvas`);e.width=512,e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(256,128,24,256,128,220);n.addColorStop(0,`rgba(0,0,0,0.62)`),n.addColorStop(.45,`rgba(0,0,0,0.28)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.beginPath(),t.ellipse(256,128,236,108,0,0,Math.PI*2),t.fill();let r=new o(e);return r.colorSpace=v,r}function Qe(e,t,n){return e.wrapS=C,e.wrapT=C,e.repeat.set(t,n),e.anisotropy=Ae(),e}function $e(e){return e===`clear`||e===`mirror`||e===`tinted`}function et(e={}){let t=new f;t.name=`AuraUnit`;let n=new f;n.name=`AuraUnitShell`,t.add(n);let r=[],i=[],a=[],o=[],u=!0,d=()=>{},p=We.clear,h=We.clear,g=0,_=0,x=new c,ee=new c,S=t=>{for(let n of o)n.transmission=t.transmission,n.metalness=t.metalness,n.roughness=t.roughness,n.thickness=t.thickness,n.ior=t.ior,n.specularIntensity=t.specularIntensity,n.clearcoat=t.clearcoat,n.envMapIntensity=t.envMapIntensity,n.attenuationDistance=t.attenuationDistance,n.color.copy(t.color),n.attenuationColor.copy(t.attenuation),e.frost&&(n.roughness=Math.max(n.roughness,.3),n.clearcoat=.12,n.clearcoatRoughness=.64,n.thickness=.016,n.attenuationDistance=Math.min(n.attenuationDistance,.7),n.attenuationColor.lerp(new c(`#d5e4ea`),.7))},w=e=>{if(!u||o.length===0||_<=g)return;let t=Math.min(1,(e-g)/(_-g)),n=t*t*(3-2*t),r=(e,t)=>e+(t-e)*n;x.copy(p.color).lerp(h.color,n),ee.copy(p.attenuation).lerp(h.attenuation,n);for(let e of o)e.transmission=r(p.transmission,h.transmission),e.metalness=r(p.metalness,h.metalness),e.roughness=r(p.roughness,h.roughness),e.attenuationDistance=r(p.attenuationDistance,h.attenuationDistance),e.color.copy(x),e.attenuationColor.copy(ee);t>=1&&S(h)},te=(e,t=1.2)=>{if(!$e(e))return;let n=We[e],r=performance.now();w(r),p={...h,transmission:o[0]?.transmission??h.transmission,metalness:o[0]?.metalness??h.metalness,roughness:o[0]?.roughness??h.roughness,attenuationDistance:o[0]?.attenuationDistance??h.attenuationDistance,color:x.clone().copy(o[0]?.color??h.color),attenuation:ee.clone().copy(o[0]?.attenuationColor??h.attenuation)},h=n;let i=Math.max(0,t);g=r,_=r+i*1e3,i===0&&S(n)},T=new l({color:`#1a1d21`,roughness:.62,metalness:.88,envMapIntensity:.45}),re=new l({color:`#c9956a`,roughness:.68,metalness:.02,envMapIntensity:.22}),E=new l({color:`#e4c7a4`,roughness:.52,metalness:.02,envMapIntensity:.2}),D=E.clone();D.color.setRGB(1.55,1.32,1.05);let O=new l({color:`#e4ddd2`,roughness:.92,metalness:0});X(T),X(re),X(E),X(D),X(O);let k=new A().load(Ke(`textures/paper-linen.webp`),e=>{u&&(e.colorSpace=v,e.wrapS=C,e.wrapT=C,e.repeat.set(5,3),e.anisotropy=Ae(),O.map=e,O.needsUpdate=!0)});a.push(k);let ie=new l({color:`#f3e2c4`,roughness:.7,emissive:`#ffc98a`,emissiveIntensity:1.35}),ae=new l({color:`#1b1c1a`,roughness:.46,metalness:.2}),j=new l({color:`#14181c`,roughness:.32,metalness:.08,emissive:`#1c2830`,emissiveIntensity:.45});i.push(T,re,E,D,O,ie,ae,j);let se=()=>{let t=Xe();return e.frost&&(t.customProgramCacheKey=()=>`aura-frost`,t.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <tonemapping_fragment>`,`float auraEdge = pow(1.0 - clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), 2.0);
gl_FragColor.rgb = mix(gl_FragColor.rgb, vec3(0.9, 0.94, 0.96), auraEdge * 0.62);
#include <tonemapping_fragment>`)}),i.push(t),o.push(t),t},N=(e,t,n,i,a,o,s,c,l,u=.01)=>{let d=qe(n,i,a,u);r.push(d);let f=new b(d,o);return f.name=t,f.position.set(s,c,l),f.castShadow=!0,f.receiveShadow=!0,e.add(f),f},P=Z/2,F=P-Be/2,ce=3-Be/2,le=F-Be/2,I=ce-Be/2,L=le-Ve-ze/2,ue=2.14,R=2.7399999999999998/2,z=[-1,1],de=.02,fe=[-I+de,...z.flatMap(e=>[e-He/2,e+He/2]),I-de],B=[];for(let e=0;e<fe.length;e+=2){let t=fe[e]+Ve,n=fe[e+1]-Ve;B.push({center:(t+n)/2,length:n-t})}let V=(e,t,i,a)=>{let o=a===`x`?qe(ze,ue,i,.0015):qe(i,ue,ze,.0015);r.push(o);let s=new b(o,se());return s.name=`polycarbonate`,s.position.set(e,R,t),s.castShadow=!1,s.receiveShadow=!1,s.renderOrder=10,n.add(s),s};for(let e of B)V(L,e.center,e.length,`x`);let H=B[B.length-1];for(let e=0;e<B.length-1;e+=1)V(-L,B[e].center,B[e].length,`x`);let U=V(-(F-.01+.045/2+Ve+ze/2),H.center,H.length,`x`);U.position.z=H.center-H.length*.94,N(n,`door-pull`,.014,.32,.016,T,U.position.x-.018,1.2899999999999998,U.position.z+H.length*.42,.004);let pe=(L-Ve)*2;V(0,I-Ve-ze/2,pe,`z`),V(0,-(I-Ve-ze/2),pe,`z`);for(let e of[-F,F])for(let t of[-ce,ce])N(n,`frame`,Be,2.36,Be,T,e,1.3399999999999999,t,.012);for(let e of z)N(n,`frame`,.045,ue,He,T,F-.01,R,e,.008),N(n,`frame`,.045,ue,He,T,-(F-.01),R,e,.008);N(n,`frame`,Z,.08,.06,T,0,.24,2.96,.01),N(n,`frame`,Z,.08,.06,T,0,.24,-2.96,.01),N(n,`frame`,.06,.08,5.86,T,P-.04,.24,0,.01),N(n,`frame`,.06,.08,5.86,T,-(P-.04),.24,0,.01),N(n,`frame`,Z+.02,.06,.06,T,0,2.5,2.98,.01),N(n,`frame`,Z+.02,.06,.06,T,0,2.5,-2.98,.01),N(n,`frame`,.06,.06,6,T,P-.02,2.5,0,.01),N(n,`frame`,.06,.06,6,T,-(P-.02),2.5,0,.01);for(let e of[-.86,.86])N(n,`skid`,.12,.16,5.72,T,e,.11,0,.02);for(let e of[-2.55,-.85,.85,2.55])N(n,`skid`,1.7,.08,.1,T,0,.1,e,.016);let me=N(n,`floor`,Z-.28,.045,5.72,D,0,.2,0,.008);me.castShadow=!1,me.onBeforeRender=()=>w(performance.now());let he=N(n,`roof`,Z+.1,.05,6.1,T,0,2.575,0,.012);he.castShadow=!0,N(n,`fascia`,.02,.11,6.1,T,P+.05,2.49,0,.006),N(n,`fascia`,.02,.11,6.1,T,-(P+.05),2.49,0,.006),N(n,`fascia`,Z+.14,.11,.02,T,0,2.49,3.05,.006),N(n,`fascia`,Z+.14,.11,.02,T,0,2.49,-3.05,.006);let ge=H.center;N(n,`step`,.28,.1,H.length*.92,re,-(P+.02),.05,ge,.012);let W=N(n,`sofa`,.72,.38,1.72,O,-.38,.42,-.85,.04);W.castShadow=!0,N(n,`sofa`,.18,.36,1.72,O,-.64,.72,-.85,.03);let _e=N(n,`desk`,.56,.045,1.05,E,.42,.74,.2,.008);_e.castShadow=!0;for(let[e,t]of[[.22,-.22],[.62,-.22],[.22,.62],[.62,.62]])N(n,`desk`,.045,.5,.045,E,e,.48,t,.008);let G=new f;G.name=`laptop`,G.position.set(.42,.77,.16);let ve=qe(.34,.014,.24,.003),ye=qe(.34,.2,.008,.002);r.push(ve,ye);let K=new b(ve,ae);K.position.y=.007,K.castShadow=!0;let q=new b(ye,j);q.position.set(0,.12,-.1),q.rotation.x=-.42,q.castShadow=!0,G.add(K,q),n.add(G),N(n,`lamp`,.025,.72,.025,ae,.08,.6,-1.9,.006);let xe=N(n,`lamp`,.16,.1,.16,ie,.08,1.05,-1.9,.02);xe.castShadow=!1;let J=new y(`#ffc98a`,18,10,1.15);J.name=`InteriorLamp`,J.position.set(.08,1.02,-1.9),J.castShadow=!1,t.add(J),e.rising&&(J.intensity=2.4,ie.emissiveIntensity=.22);let Se=t=>{let n=ne.clamp(t,0,1),r=e.frost?9:2.4;J.intensity=ne.lerp(r,28,n),ie.emissiveIntensity=ne.lerp(e.frost?.85:.22,2.35,n)},Ce=Ze();if(Ce){a.push(Ce);let e=new m(Z+.9,6.7);e.rotateX(-Math.PI/2),r.push(e);let n=new s({map:Ce,transparent:!0,depthWrite:!1,toneMapped:!0});i.push(n);let o=new b(e,n);o.name=`ContactShadow`,o.position.y=.012,o.renderOrder=1,o.receiveShadow=!1,o.castShadow=!1,o.onBeforeRender=()=>w(performance.now()),t.add(o)}S(We.clear);let we=e=>{let t=ke([`diff`,`nor_gl`,`rough`,`ao`]);return t.length?oe().then(()=>Promise.all(t.map(t=>M.loadAsync(Ke(`textures/${e}/${t}.ktx2`))))):Promise.resolve([])},Te=e=>{for(let t of e)t.dispose()};we(`metal_plate`).then(e=>{if(!u){Te(e);return}let[t,n,r,i]=e;t&&(Qe(t,2.4,1.4),a.push(t),T.map=t),n&&(Qe(n,2.4,1.4),a.push(n),T.normalMap=n),r&&(Qe(r,2.4,1.4),a.push(r),T.roughnessMap=r),i&&(Qe(i,2.4,1.4),a.push(i),T.aoMap=i,T.aoMapIntensity=.8),T.needsUpdate=!0}).catch(()=>void 0),we(`fine_grained_wood`).then(e=>{if(!u){Te(e);return}let[t,n,r,i]=e,o=[t,n,r,i].filter(e=>!!e);t&&(t.colorSpace=v),n&&(n.colorSpace=``),r&&(r.colorSpace=``),i&&(i.colorSpace=``),t&&Qe(t,2.2,1.6),n&&Qe(n,2.2,1.6),r&&Qe(r,2.2,1.6),i&&Qe(i,2.2,1.6);let s=o.map(e=>{let t=e.clone();return t.repeat.set(2.4,6.2),t.needsUpdate=!0,t});a.push(...o,...s);let c=(e,t,n,r)=>{let[i,a,o,s]=t;i&&(e.map=i),a&&(e.normalMap=a),o&&(e.roughnessMap=o),s&&(e.aoMap=s,e.aoMapIntensity=r),a&&e.normalScale.set(.55,.55),e.color.setRGB(n[0],n[1],n[2]),e.needsUpdate=!0};c(re,o,[1.42,1.02,.66],.42),c(E,o,[1.28,1.1,.88],.38),c(D,s,[1.72,1.46,1.14],.3)}).catch(()=>void 0);let De=e=>{if(!u)return;let a=new Set(o),s=Ee(e,`aura-unit`,{polycarbonate:()=>se()}),c=o.filter(e=>!a.has(e));n.traverse(e=>{let t=e;if(!t.isMesh||!t.geometry)return;let n=r.indexOf(t.geometry);n>=0&&r.splice(n,1),t.geometry.dispose()}),n.removeFromParent(),o=c;for(let e of a){let t=i.indexOf(e);t>=0&&i.splice(t,1),e.dispose()}for(let e of s.materials)i.push(e);t.add(s.object),d=s.release;let l=new Set;t.traverse(e=>{let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material];for(let e of n)e&&l.add(e)});for(let e=i.length-1;e>=0;--e)l.has(i[e])||(i[e].dispose(),i.splice(e,1));S(h)};return be(`aura-unit`).then(e=>{e&&u&&De(e)}),{object:t,setFinish:te,setMood:Se,dispose(){if(u){u=!1,d(),t.removeFromParent();for(let e of r)e.dispose();for(let e of i)e.dispose();for(let e of a)e.dispose();r.length=0,i.length=0,a.length=0,o=[]}}}}var tt=e=>Math.min(1,Math.max(0,e)),nt=(e,t,n)=>{let r=tt((n-e)/(t-e));return r*r*(3-2*r)};function rt(e,t=0){let n=Math.sin(e*127.1+t*311.7)*43758.5453;return n-Math.floor(n)}function it(e,t){let n=Math.hypot(e,t),r=4.6*Math.exp(-((t-25)**2)/60.5)*(1-tt((Math.abs(e)-16)/24)*.75),i=tt((n-13)/30),a=i*i*(Math.sin(e*.16+1.7)*Math.cos(t*.13-.6)+.5*Math.sin(e*.31-2.2)*Math.sin(t*.27+1.1))*1.5;return a*=1-tt(r/1.2)*.85,r+a}function at(e,t,n,r,i,a){return Math.hypot(Math.max(n-e,0,e-i),Math.max(r-t,0,t-a))}var ot=(e,t,n)=>at(e,t,n.x0,n.z0,n.x1,n.z1);function st(e,t,n=!1){let r=(e,t,n)=>tt((e-t)/n),i=n?[.08,.28]:[.22,.85],a=n?[Ie+.45,.4]:[Ie+.7,.55],o=r(ot(e,t,Pe),i[0],i[1]),s=r(Math.hypot(e-Le.x,t-Le.z),a[0],a[1]);return Math.min(o,s)}function ct(e,t){let n=Math.hypot(e,t),r=1-nt(16,35,n),i=(1-nt(9,18,Math.abs(e)))*nt(5.5,11,t)*(1-nt(33,41,t)),a=.34*(1-nt(28,48,n));return tt(Math.max(r,i,a)*(1-nt(6,15,-t)))}var lt=`
attribute vec4 aSeed;
uniform float uTime;
uniform mat4 uTub;

varying vec2 vUv;
varying float vAlpha;
varying float vWisp;
varying vec3 vWorld;

vec3 mod289(vec3 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289v(vec4 x) { return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x) { return mod289v(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
    i.z + vec4(0.0, i1.z, i2.z, 1.0))
    + i.y + vec4(0.0, i1.y, i2.y, 1.0))
    + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x;
  p1 *= norm.y;
  p2 *= norm.z;
  p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

vec3 curlNoise(vec3 p) {
  float e = 0.18;
  float n1 = snoise(p);
  float n2 = snoise(p + vec3(e, 0.0, 0.0));
  float n3 = snoise(p + vec3(0.0, e, 0.0));
  float n4 = snoise(p + vec3(0.0, 0.0, e));
  float n5 = snoise(p + vec3(9.2, 2.8, 1.1));
  float n6 = snoise(p + vec3(9.2 + e, 2.8, 1.1));
  float n7 = snoise(p + vec3(9.2, 2.8 + e, 1.1));
  float n8 = snoise(p + vec3(9.2, 2.8, 1.1 + e));
  vec3 a = vec3(n2 - n1, n3 - n1, n4 - n1) / e;
  vec3 b = vec3(n6 - n5, n7 - n5, n8 - n5) / e;
  return vec3(a.y - b.z, a.z - b.x, a.x - b.y);
}

void main() {
  vUv = uv;
  vWisp = aSeed.z;
  float speed = aSeed.z > 0.5 ? 0.24 : 0.065;
  float life = fract(aSeed.y + uTime * speed);
  float fadeIn = smoothstep(0.0, 0.1, life);
  float fadeOut = 1.0 - smoothstep(0.4, 1.0, life);
  vAlpha = fadeIn * fadeOut;

  float rise = aSeed.z > 0.5
    ? life * 0.07
    : (1.0 - pow(1.0 - life, 1.7)) * 1.45;
  vec3 curl = curlNoise(vec3(aSeed.x * 3.4, rise * 0.85, aSeed.w * 2.0)) * life * 0.34;
  if (aSeed.z > 0.5) curl *= 0.22;

  vec3 local = (instanceMatrix * vec4(aSeed.x, 0.78 + rise, aSeed.w, 1.0)).xyz + curl;
  vec3 world = (uTub * vec4(local, 1.0)).xyz;
  vWorld = world;

  float grow = mix(1.0, 3.0, life);
  vec2 size = aSeed.z > 0.5 ? vec2(0.78, 0.05) : vec2(0.22, 0.28) * grow;
  float spin = aSeed.y * 6.28318 + life * (aSeed.z > 0.5 ? 0.2 : 0.7);
  float cs = cos(spin);
  float sn = sin(spin);
  vec2 corner = vec2(cs * position.x - sn * position.y, sn * position.x + cs * position.y);
  vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  world += camRight * corner.x * size.x + camUp * corner.y * size.y;

  vec4 mvPosition = viewMatrix * vec4(world, 1.0);
  gl_Position = projectionMatrix * mvPosition;
}
`,ut=`
uniform sampler2D tCloud;
uniform sampler2D tDepth;
uniform float uTime;
uniform float uMood;
uniform float uWarmth;
uniform float uThin;
uniform float uSoft;
uniform vec2 uResolution;
uniform vec3 uStove;
uniform float uNear;
uniform float uFar;

varying vec2 vUv;
varying float vAlpha;
varying float vWisp;
varying vec3 vWorld;

float eyeDist(float depth) {
  float z = depth * 2.0 - 1.0;
  return (2.0 * uNear * uFar) / (uFar + uNear - z * (uFar - uNear));
}

void main() {
  vec2 flowA = vUv * vec2(1.35, 2.15) + vec2(uTime * 0.018, -uTime * 0.046);
  vec2 flowB = vUv * vec2(2.6, 3.3) + vec2(-uTime * 0.027, uTime * 0.033);
  float n1 = texture2D(tCloud, flowA).r;
  float n2 = texture2D(tCloud, flowB).r;
  float noise = smoothstep(0.04, 0.38, n1 * n2);
  float vertical = smoothstep(0.0, 0.2, vUv.y) * smoothstep(1.0, 0.46, vUv.y);
  float side = vWisp > 0.5
    ? smoothstep(0.0, 0.08, vUv.x) * smoothstep(1.0, 0.92, vUv.x)
    : smoothstep(0.0, 0.16, vUv.x) * smoothstep(1.0, 0.84, vUv.x);
  float alpha = vAlpha * noise * vertical * side;
  alpha *= vWisp > 0.5 ? 0.72 : 0.9;
  alpha *= mix(0.42, 1.0, uMood) * uThin;

  if (uSoft > 0.5) {
    vec2 duv = gl_FragCoord.xy / uResolution;
    float sceneDepth = texture2D(tDepth, duv).r;
    float fade = smoothstep(0.0, 0.3, eyeDist(sceneDepth) - eyeDist(gl_FragCoord.z));
    alpha *= fade;
  }

  if (alpha < 0.004) discard;

  float warm = clamp(1.0 - length(vWorld - uStove) / 1.7, 0.0, 1.0);
  warm *= mix(0.35, 1.0, uMood);
  vec3 base = mix(vec3(0.74, 0.77, 0.79), vec3(0.96, 0.86, 0.74), uWarmth);
  vec3 col = mix(base, vec3(1.0, 0.64, 0.4), warm * 0.72);
  gl_FragColor = vec4(col * alpha, alpha);
}
`,dt=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,ft=`
uniform sampler2D tSteam;
varying vec2 vUv;
void main() {
  gl_FragColor = texture2D(tSteam, vUv);
}
`;function pt(e){return(`/`.endsWith(`/`)?`/`:`//`)+e.replace(/^\//,``)}function mt(e){let t=Math.sin(e*127.1+19.19)*43758.5453;return t-Math.floor(t)}function ht(t,i,a){let o=Math.max(0,Math.floor(t)),s=o===0?0:Math.min(6,Math.max(3,Math.round(o*.05))),l=[];for(let e=0;e<o;e+=1){let t=+(e>=o-s),n=mt(e+2)*Math.PI*2,r=t?.18+mt(e+5)*.42:.05+mt(e+4)*.5;l.push({x:Math.cos(n)*r,z:Math.sin(n)*r,phase:mt(e+8),spin:mt(e+11),wisp:t,dist:0})}let u=new Float32Array(Math.max(1,o)*4),f=new n(u,4);f.setUsage(p);let g=new m(1,1,1,1);g.setAttribute(`aSeed`,f);let v=new A().load(pt(`textures/fx/cloud.png`));v.colorSpace=``,v.wrapS=C,v.wrapT=C,v.magFilter=E,v.minFilter=se;let y=new T(4,4,{depthBuffer:!0,stencilBuffer:!1});y.depthTexture=new _(4,4),y.depthTexture.format=h,y.depthTexture.type=k;let x=new T(4,4,{type:S,format:ee,depthBuffer:!1,stencilBuffer:!1});x.texture.generateMipmaps=!1,x.texture.minFilter=E,x.texture.magFilter=E,x.texture.colorSpace=ie;let te=new le({depthPacking:D,side:2}),ae=new O(4,4),oe=new L,j=new re({uniforms:{uTime:{value:0},uTub:{value:oe},uCameraPos:{value:new w},tCloud:{value:v},tDepth:{value:y.depthTexture},uMood:{value:1},uWarmth:{value:0},uThin:{value:1},uSoft:{value:0},uResolution:{value:ae},uStove:{value:new w},uNear:{value:.4},uFar:{value:80}},vertexShader:lt,fragmentShader:ut,transparent:!0,depthWrite:!1,depthTest:!1,side:2,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,blendSrcAlpha:201,blendDstAlpha:205}),M=new N(g,j,Math.max(1,o));M.count=o,M.frustumCulled=!1,M.instanceMatrix.setUsage(p);let P=new L;for(let e=0;e<M.count;e+=1)M.setMatrixAt(e,P);M.instanceMatrix.needsUpdate=!0;let F=new r;F.add(M);let I=new r,ue=new re({uniforms:{tSteam:{value:x.texture}},vertexShader:dt,fragmentShader:ft,transparent:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,blending:5,blendSrc:201,blendDst:205,blendEquation:100,blendSrcAlpha:201,blendDstAlpha:205}),R=new b(new m(1,1),ue);R.name=`SteamCard`,R.frustumCulled=!1,R.renderOrder=30,R.visible=!1,i.add(R);let z=l.map((e,t)=>t),de=new w,fe=new w,B=new w,V=new d,H=new d,U=0,pe=0,me=!0,he=e=>{let t=e=>e.wisp>.5?.24:.065;for(let n=0;n<l.length;n+=1){let r=l[n],i=(r.phase+e*t(r))%1,a=r.wisp>.5?i*.07:(1-(1-i)**1.7)*1.45;de.set(r.x,.78+a,r.z),de.applyMatrix4(oe),r.dist=de.distanceToSquared(j.uniforms.uCameraPos.value)}z.sort((e,t)=>l[t].dist-l[e].dist);for(let e=0;e<z.length;e+=1){let t=l[z[e]],n=e*4;u[n]=t.x,u[n+1]=t.phase,u[n+2]=t.wisp,u[n+3]=t.z}f.needsUpdate=!0},ge=(e,t)=>{(e!==U||t!==pe)&&(U=e,pe=t,y.setSize(e,t),x.setSize(e,t),ae.set(e,t))},W=e=>{i.updateWorldMatrix(!0,!1);let t=Math.max(e.near*2.4,.42);e.getWorldDirection(fe),B.copy(e.position).addScaledVector(fe,t),i.worldToLocal(B),R.position.copy(B),i.getWorldQuaternion(V),H.copy(e.quaternion),R.quaternion.copy(H).premultiply(V.invert());let n=e.fov*Math.PI/180,r=2*Math.tan(n*.5)*t,a=r*(e.aspect>0?e.aspect:1);R.scale.set(a,r,1)},_e=(e,t)=>{let n=t.aspect>0?t.aspect:1,r=Math.max(2,n>=1?480:Math.floor(480*n)),i=Math.max(2,n>=1?Math.floor(480/n):480);ge(r,i);let s=e.getRenderTarget(),l=e.autoClear,u=e.getScissorTest(),d=e.getViewport(new ce),f=e.getScissor(new ce),p=e.getClearColor(new c),m=e.getClearAlpha(),h=a.parent,g=[];a.traverse(e=>{e!==a&&(e.name!==`Water`&&e.name!==`DoorGlow`&&e.name!==`DoorFlame`&&e.name!==`Embers`&&e.name!==`ContactShadow`||!e.visible||(e.visible=!1,g.push(e)))});try{e.autoClear=!0,e.setScissorTest(!1),h&&(a.updateWorldMatrix(!0,!0),I.attach(a),I.overrideMaterial=te,e.setRenderTarget(y),e.setViewport(0,0,r,i),e.setClearColor(0,1),e.clear(!0,!0,!0),e.render(I,t),I.overrideMaterial=null,h.attach(a)),j.uniforms.uSoft.value=+!!h,e.setRenderTarget(x),e.setViewport(0,0,r,i),e.setClearColor(0,0),e.clear(!0,!0,!0),e.render(F,t),R.visible=o>0}finally{for(let e of g)e.visible=!0;I.overrideMaterial=null,a.parent!==h&&h&&h.attach(a),e.setRenderTarget(s),e.setViewport(d),e.setScissor(f),e.setScissorTest(u),e.setClearColor(p,m),e.autoClear=l}};return{card:R,setTone(e,t){j.uniforms.uWarmth.value=ne.clamp(e,0,1),j.uniforms.uThin.value=Math.max(0,t)},update(t){if(!me||o===0)return;let n=t.reduced?0:e(performance.now());i.updateWorldMatrix(!0,!1),oe.copy(i.matrixWorld),j.uniforms.uCameraPos.value.copy(t.camera.position),j.uniforms.uTime.value=n,j.uniforms.uMood.value=ne.clamp(Math.max(t.dusk,t.night),0,1),j.uniforms.uStove.value.copy(t.stoveWorld);let r=t.camera;if(r.isPerspectiveCamera&&(j.uniforms.uNear.value=r.near,j.uniforms.uFar.value=r.far,W(r)),he(n),!t.renderer||!r.isPerspectiveCamera){R.visible=!1;return}try{_e(t.renderer,r)}catch{R.visible=!1}},dispose(){me&&(me=!1,R.removeFromParent(),g.dispose(),j.dispose(),ue.dispose(),R.geometry.dispose(),v.dispose(),te.dispose(),y.dispose(),x.dispose(),y.depthTexture.dispose())}}}var gt=40,_t=1,vt=.78,yt=.08,bt=new c(`#ff7a2a`),xt=new c(`#ffb060`);function St(e){return(`/`.endsWith(`/`)?`/`:`//`)+e.replace(/^\//,``)}function Q(e){let t=Math.sin(e*127.1+311.7)*43758.5453;return t-Math.floor(t)}function Ct(e,t,n,r){let i=new Oe(e,t,n,2,r),a=i.getAttribute(`uv`);return a&&i.setAttribute(`uv2`,a),i}function wt(e){let t=e.getAttribute(`position`);for(let e=0;e<t.count;e+=1){let n=1-(t.getY(e)/_t+.5)*.12;t.setX(e,t.getX(e)*n)}t.needsUpdate=!0,e.computeVertexNormals()}function $(e,t,n){return e.wrapS=C,e.wrapT=C,e.repeat.set(t,n),e.anisotropy=Ae(),e}function Tt(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);if(!t)return null;t.fillStyle=`#000000`,t.fillRect(0,0,256,256),t.globalCompositeOperation=`lighter`;for(let e=0;e<70;e+=1){let n=Q(e)*220+18,r=Q(e+40)*220+18,i=10+Q(e+9)*22,a=t.createRadialGradient(n,r,0,n,r,i);a.addColorStop(0,`rgba(210, 255, 236, 0.7)`),a.addColorStop(1,`rgba(0, 0, 0, 0)`),t.fillStyle=a,t.beginPath(),t.arc(n,r,i,0,Math.PI*2),t.fill()}let n=new o(e);return n.colorSpace=v,n.wrapS=C,n.wrapT=C,n}function Et(){let e=document.createElement(`canvas`);e.width=256,e.height=256;let t=e.getContext(`2d`);if(!t)return null;let n=t.createRadialGradient(128,128,20,128,128,120);n.addColorStop(0,`rgba(0,0,0,0.55)`),n.addColorStop(.55,`rgba(0,0,0,0.22)`),n.addColorStop(1,`rgba(0,0,0,0)`),t.fillStyle=n,t.beginPath(),t.arc(128,128,120,0,Math.PI*2),t.fill();let r=new o(e);return r.colorSpace=v,r}var Dt=`
varying vec2 vUv;
void main() {
  vUv = uv;
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}
`,Ot=`
varying vec2 vUv;
uniform vec3 uColor;
uniform float uIntensity;
void main() {
  vec2 p = vUv * 2.0 - 1.0;
  float glow = pow(1.0 - clamp(length(p), 0.0, 1.0), 3.6);
  if (glow < 0.02) discard;
  gl_FragColor = vec4(uColor * uIntensity, glow);
}
`,kt=`
varying vec2 vUv;
uniform float uTime;
float hash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  float a = hash2(i);
  float b = hash2(i + vec2(1.0, 0.0));
  float c = hash2(i + vec2(0.0, 1.0));
  float d = hash2(i + vec2(1.0, 1.0));
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}
void main() {
  float n = noise(vec2(vUv.x * 4.0, vUv.y * 6.0 - uTime * 1.5));
  n += 0.5 * noise(vec2(vUv.x * 8.0 + 2.2, vUv.y * 11.0 - uTime * 2.1));
  float flame = smoothstep(0.42, 0.9, n + (1.0 - vUv.y) * 0.55);
  float mask = smoothstep(0.0, 0.28, vUv.x) * smoothstep(1.0, 0.72, vUv.x);
  mask *= smoothstep(0.0, 0.04, vUv.y) * smoothstep(1.0, 0.62, vUv.y);
  float alpha = flame * mask;
  if (alpha < 0.04) discard;
  vec3 col = mix(vec3(0.85, 0.16, 0.02), vec3(1.0, 0.62, 0.18), pow(clamp(flame, 0.0, 1.0), 1.5));
  float hot = smoothstep(0.78, 1.0, flame) * smoothstep(0.15, 0.0, abs(vUv.x - 0.5));
  gl_FragColor = vec4(col * mix(0.65, 2.1, hot), alpha);
}
`,At=`
float tubR = length(vEmissiveMapUv - vec2(0.5)) * 2.0;
diffuseColor.rgb *= mix(vec3(0.22, 0.36, 0.34), vec3(1.0, 0.92, 0.82), smoothstep(0.12, 0.92, tubR));
`;function jt(e){return .86+Math.sin(e*3.1)*.07+Math.sin(e*7.4+1.7)*.04+Math.sin(e*12.8+.4)*.02}function Mt(){let e=Re.x,t=Re.z,n=it(e,t)+yt+vt;return[{p:[e+2.4,n+2.35,t+7.4],t:[e-.4,n+.35,t-.2],fov:34},{p:[e+3.6,n+1.75,t+3.4],t:[e-.15,n+.22,t],fov:32},{p:[e+1.35,n+1.15,t+.7],t:[e-.1,n+.1,t],fov:34},{p:[e+.62,n+.42,t+.22],t:[e-.25,n+.02,t-.02],fov:46}]}function Nt(e=!1){let t=new A().load(St(`textures/water/Water_1_M_Normal.jpg`)),n=new A().load(St(`textures/water/Water_2_M_Normal.jpg`)),r=[];for(let e of[t,n])e.colorSpace=``,e.wrapS=C,e.wrapT=C,r.push(e);let i=new u({color:`#e4f0ee`,metalness:0,roughness:.05,transmission:.9,thickness:.2,ior:1.333,specularIntensity:1,envMapIntensity:1.15,attenuationColor:`#2f4a48`,attenuationDistance:.6,normalMap:t,normalScale:new O(.16,.16),transparent:!0,side:2});i.name=`water`,e&&(i.color.set(`#d9925a`),i.transmission=.45,i.attenuationColor.set(`#8f3f12`),i.attenuationDistance=.28,i.emissive.set(`#ff7a24`),i.emissiveIntensity=.7,i.envMapIntensity=.35,i.specularIntensity=.6,i.customProgramCacheKey=()=>`tub-water-warm`);let a=e?`vec3(0.42, 0.26, 0.12)`:`vec3(0.22, 0.28, 0.3)`,o={uWaterTime:{value:0}};return i.onBeforeCompile=e=>{e.uniforms.tWater2={value:n},e.uniforms.uWaterTime=o.uWaterTime,e.fragmentShader=`uniform sampler2D tWater2;\nuniform float uWaterTime;\n${e.fragmentShader}`,e.fragmentShader=e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
        vec3 mapN = texture2D(normalMap, vNormalMapUv + vec2(uWaterTime * 0.012, uWaterTime * 0.007)).xyz * 2.0 - 1.0;
        vec3 mapN2 = texture2D(tWater2, vNormalMapUv * 1.35 + vec2(-uWaterTime * 0.009, uWaterTime * 0.014)).xyz * 2.0 - 1.0;
        mapN = normalize(vec3(mapN.xy + mapN2.xy * 0.65, mapN.z));
        mapN.xy *= normalScale;
        normal = normalize(tbn * mapN);
      `),e.fragmentShader=e.fragmentShader.replace(`#include <output_fragment>`,`
        float auraFres = pow(1.0 - clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), 4.0);
        outgoingLight += auraFres * ${a};
        #include <output_fragment>
      `)},{material:i,uniforms:o,textures:r}}function Pt(n={}){let r=new f;r.name=`HotTub`;let o=new f;o.name=`HotTubBody`,r.add(o);let u=[],d=[],h=[],_=[],ee=[],S=!0,C=()=>{},T=new l({color:`#ffffff`,roughness:.64,metalness:.02,envMapIntensity:.28});T.color.setRGB(1.62,1.08,.68),T.vertexColors=!0;let E=new l({color:`#ffffff`,roughness:.36,metalness:.04,envMapIntensity:.4});E.color.setRGB(.78,.62,.5);let D=new l({color:`#2c3238`,roughness:.62,metalness:.84,envMapIntensity:.5});_.push(T,E),ee.push(D),d.push(T,E,D);let O=Ct(.152,_t,.04,.004);wt(O),u.push(O);let k=new N(O,T,gt);k.name=`Staves`,k.castShadow=!0,k.receiveShadow=!0;let ie=new g,ae=new c;for(let e=0;e<gt;e+=1){let t=e/gt*Math.PI*2,n=(Q(e)-.5)*.012;ie.position.set(Math.cos(t)*.872,_t/2,Math.sin(t)*.872),ie.rotation.set((Q(e+3)-.5)*.02,Math.PI/2-t+n,(Q(e+6)-.5)*.015),ie.updateMatrix(),k.setMatrixAt(e,ie.matrix),ae.setRGB(.96+Q(e+1)*.06,.94+Q(e+2)*.06,.9+Q(e+4)*.08),k.setColorAt(e,ae)}k.instanceMatrix.needsUpdate=!0,k.instanceColor&&(k.instanceColor.needsUpdate=!0),o.add(k);let A=(e,t,n,r,i,a,s=!0)=>{let c=t.getAttribute(`uv`);c&&!t.getAttribute(`uv2`)&&t.setAttribute(`uv2`,c),u.push(t);let l=new b(t,n);return l.name=e,l.position.set(r,i,a),l.castShadow=s,l.receiveShadow=!0,o.add(l),l},se=A(`Rim`,new P(.905,.05,10,48),T,0,.98,0);se.rotation.x=Math.PI/2;let ce=A(`FloorRing`,new P(.8,.028,8,36),T,0,.06,0);ce.rotation.x=Math.PI/2;for(let e of[.28,.7]){let t=A(`Band`,new P(.908,.016,8,40),D,0,e,0);t.rotation.x=Math.PI/2}let le=A(`Floor`,new x(.8,40),T,0,.045,0,!1);le.rotation.x=-Math.PI/2,le.castShadow=!1;let L=Tt();if(L){h.push(L),le.material=T.clone();let e=le.material;e.vertexColors=!1,e.emissive=new c(`#8fd4c8`),e.emissiveMap=L,e.emissiveIntensity=.55,_.push(e),d.push(e),e.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace(`#include <color_fragment>`,`#include <color_fragment>\n${At}`)}}let ue=A(`WetBand`,new i(.82,.82,.07,40,1,!0),E,0,vt,0,!1);ue.castShadow=!1;let z=T.clone();z.vertexColors=!1,_.push(z),d.push(z),X(T),X(E),X(D),X(z),A(`Step`,Ct(.46,.1,.28,.012),z,.05,.05,1.08),A(`Step`,Ct(.42,.1,.24,.012),z,.02,.16,.9);let de=Nt(!!n.warmWater),fe=de.material,B=de.uniforms;h.push(...de.textures),d.push(fe);let V=A(`Water`,new x(.8,48),fe,0,vt,0,!1);V.rotation.x=-Math.PI/2;let H=n.warmWater?new y(`#ff9a48`,1.1,1.9,1.6):null;H&&(H.name=`WaterGlow`,H.position.set(0,.98,0),H.castShadow=!1,o.add(H)),V.castShadow=!1,V.renderOrder=4;let U=new f;U.name=`WoodStove`,o.add(U);let pe=A(`StoveFallback`,new i(.16,.17,.42,20),D,0,0,0);pe.castShadow=!0,U.add(pe),U.position.set(-.78,vt,0);let me=new l({color:`#1a100c`,emissive:bt.clone(),emissiveIntensity:2.4,roughness:.4,metalness:.1,toneMapped:!1});d.push(me);let he=new b(Ct(.012,.16,.09,.002),me);he.name=`DoorSlit`,he.position.set(.17,-.02,0),U.add(he),u.push(he.geometry);let ge=new re({uniforms:{uColor:{value:bt.clone()},uIntensity:{value:.9}},vertexShader:Dt,fragmentShader:Ot,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,side:2});d.push(ge);let W=new b(new m(.16,.16),ge);W.name=`DoorGlow`,W.position.set(.2,-.02,0),W.rotation.y=Math.PI/2,W.renderOrder=6,U.add(W),u.push(W.geometry);let _e={uTime:{value:0}},G=null,ve=t().tier;if(ve===`high`||ve===`ultra`){let e=new re({uniforms:_e,vertexShader:Dt,fragmentShader:kt,transparent:!0,depthWrite:!1,blending:2,toneMapped:!1,side:2});d.push(e),G=new b(new m(.1,.34),e),G.name=`DoorFlame`,G.position.set(.185,.01,0),G.rotation.y=Math.PI/2,G.renderOrder=7,U.add(G),u.push(G.geometry)}let ye=D.clone();ye.color.set(`#14171a`),ye.roughness=.48,ee.push(ye),d.push(ye);let K=new b(new i(.04,.046,.82,12),ye);K.name=`Chimney`,K.position.set(.02,.58,0),K.castShadow=!0,U.add(K),u.push(K.geometry);let q=new b(new i(.09,.07,.04,12),ye);q.name=`ChimneyCap`,q.position.set(.02,1.02,0),U.add(q),u.push(q.geometry);let xe=new y(bt.clone(),8,3.4,2);xe.name=`StoveLight`,xe.position.set(.12,.02,0),U.add(xe);let J=new f;J.name=`BarrelStove`,U.add(J);let Se=(e,t)=>{he.position.set(e*.98,-t*.08,0),W.position.set(e+.02,-t*.08,0),G&&G.position.set(e+.035,.06,0),xe.position.set(e*.55,.02,0),K.position.set(-e*.05,t+.36,0),q.position.set(-e*.05,t+.78,0)};j(St(`models/barrel_stove.glb`)).then(e=>{if(!S)return;let t=e.scene.clone(!0);t.traverse(e=>{let t=e;t.isMesh&&(t.castShadow=!0,t.receiveShadow=!0)});let n=new F().setFromObject(t),r=n.getSize(new w),i=n.getCenter(new w),a=.5/Math.max(r.y,.001);t.position.copy(i).multiplyScalar(-1),J.scale.setScalar(a),J.rotation.y=Math.PI/2,J.add(t);let o=r.z*a/2,s=r.y*a/2;U.position.set(-(.84-o*.35),vt,0),Se(o,s),pe.visible=!1}).catch(()=>void 0);let Ce=new I,we=new Float32Array(144),Te=new te(we,3);Te.setUsage(p),Ce.setAttribute(`position`,Te),u.push(Ce);let De=new a({color:bt.clone(),size:.026,transparent:!0,opacity:0,depthWrite:!1,blending:2,toneMapped:!1,sizeAttenuation:!0});d.push(De);let Y=new R(Ce,De);Y.name=`Embers`,Y.frustumCulled=!1,Y.renderOrder=8,U.add(Y);let Oe=Array.from({length:48},(e,t)=>({phase:Q(t+20),drift:(Q(t+21)-.5)*.12,sway:Q(t+22)*Math.PI*2})),Ae=t().steamParticles,je=ht(Ae,r,o);n.warmWater&&je.setTone(.85,.62);let Me=new w,Ne=Et();if(Ne){h.push(Ne);let e=new m(2.2,2.2);e.rotateX(-Math.PI/2),u.push(e);let t=new s({map:Ne,transparent:!0,depthWrite:!1});d.push(t);let n=new b(e,t);n.name=`ContactShadow`,n.position.y=.008,n.renderOrder=1,r.add(n)}let Z=e=>{for(let t of e)t.dispose()},Pe=e=>{let t=ke([`diff`,`nor_gl`,`rough`,`ao`]);return t.length?oe().then(()=>Promise.all(t.map(t=>M.loadAsync(St(`textures/${e}/${t}.ktx2`))))):Promise.resolve([])};return Pe(`fine_grained_wood`).then(e=>{if(!S){Z(e);return}let[t,n,r,i]=e;t&&(t.colorSpace=v),n&&(n.colorSpace=``),r&&(r.colorSpace=``),i&&(i.colorSpace=``),t&&$(t,2.4,1.2),n&&$(n,2.4,1.2),r&&$(r,2.4,1.2),i&&$(i,2.4,1.2);for(let t of e)h.push(t);for(let e of _)t&&(e.map=t),n&&(e.normalMap=n,e.normalScale.set(.45,.45)),r&&(e.roughnessMap=r),i&&(e.aoMap=i,e.aoMapIntensity=.18),e.needsUpdate=!0}).catch(()=>void 0),Pe(`metal_plate`).then(e=>{if(!S){Z(e);return}let[t,n,r,i]=e;t&&$(t,3,.4),n&&$(n,3,.4),r&&$(r,3,.4),i&&$(i,3,.4);for(let t of e)h.push(t);for(let e of ee)t&&(e.map=t),n&&(e.normalMap=n),r&&(e.roughnessMap=r),i&&(e.aoMap=i,e.aoMapIntensity=.7),e.needsUpdate=!0}).catch(()=>void 0),be(`hot-tub`).then(e=>{if(!e||!S)return;let t=Ee(e,`hot-tub`,{polycarbonate:()=>{let e=Xe();return d.push(e),e},water:()=>fe});if(!S){t.release();return}for(let e of[...o.children])e.name!==`WoodStove`&&e.name!==`Gazebo`&&(e.visible=!1);for(let e of t.materials)d.push(e);o.add(t.object),C=t.release}),{object:r,body:o,update(t){if(!S)return;let n=t.reduced?0:e(performance.now()),r=jt(n);me.emissiveIntensity=1.35*r,ge.uniforms.uIntensity.value=.32+r*.1,xe.intensity=7.2*r,H&&(H.intensity=1.1*(.85+r*.15)),xe.color.copy(bt).lerp(xt,ne.clamp((r-.8)*1.5,0,1)),_e.uTime.value=n,B.uWaterTime.value=n,L&&L.offset.set(n*.018,n*.012);let i=ne.clamp(t.night,0,1);De.opacity=i,Y.visible=i>.04;let a=K.position.y+.52;for(let e=0;e<48;e+=1){let t=Oe[e],r=(t.phase+n*.11)%1,i=r*1.35;we[e*3]=K.position.x+Math.cos(t.sway+r*2.4)*t.drift*r,we[e*3+1]=a+i,we[e*3+2]=K.position.z+Math.sin(t.sway+r*1.8)*t.drift*r}Te.needsUpdate=!0,U.getWorldPosition(Me),je.update({...t,stoveWorld:Me})},dispose(){if(S){S=!1,C(),je.dispose(),r.removeFromParent();for(let e of u)e.dispose();for(let e of d)e.dispose();for(let e of h)e.dispose()}}}}function Ft(){let e=new f;e.name=`TubPlace`;let t=Pt();t.object.position.y=yt,e.add(t.object);let n=[],r=[],a=new l({color:`#ffffff`,roughness:.68,metalness:.02});a.color.setRGB(1.32,.9,.58);let o=new l({color:`#1a1d21`,roughness:.6,metalness:.86,envMapIntensity:.45});r.push(a,o);let s=new i(1.38,1.38,yt,48),c=s.getAttribute(`uv`);c&&s.setAttribute(`uv2`,c),n.push(s),X(a),X(o);let u=new b(s,a);u.name=`Deck`,u.position.y=yt/2,u.receiveShadow=!0,u.castShadow=!0,e.add(u);let d=new f;d.name=`Gazebo`,e.add(d);let p=Ct(.055,2.08,.055,.008);n.push(p);for(let[e,t]of[[1.02,1.02],[1.02,-1.02],[-1.02,1.02],[-1.02,-1.02]]){let n=new b(p,o);n.name=`GazeboPost`,n.position.set(e,1.12,t),n.castShadow=!0,n.receiveShadow=!0,d.add(n)}let m=Ct(2.1,.045,.045,.006);n.push(m);for(let e of[1.02,-1.02]){let t=new b(m,o);t.position.set(0,2.14,e),t.castShadow=!0,d.add(t)}let h=Ct(.045,.045,2.1,.006);n.push(h);for(let e of[1.02,-1.02]){let t=new b(h,o);t.position.set(e,2.14,0),t.castShadow=!0,d.add(t)}let g=(e,t,i,a,o,s)=>{let c=Ct(e,t,i,.0015);n.push(c);let l=Xe();r.push(l);let u=new b(c,l);u.name=`GazeboPane`,u.position.set(a,o,s),u.castShadow=!1,u.receiveShadow=!1,u.renderOrder=10,d.add(u)};g(1.9,1.78,.008,0,1.16,.99),g(1.9,1.78,.008,0,1.16,-.99),g(2.12,.008,2.12,0,2.2,0),e.updateMatrixWorld(!0),t.body.attach(d);let _=()=>{};be(`gazebo`).then(e=>{if(!e||!d.parent)return;let t=Ee(e,`gazebo`,{polycarbonate:()=>{let e=Xe();return r.push(e),e}});if(!d.parent){t.release();return}for(let e of[...d.children])e.removeFromParent();for(let e of t.materials)r.push(e);d.add(t.object),_=t.release});let y=ke([`diff`,`nor_gl`,`rough`,`ao`]);y.length&&oe().then(()=>Promise.all(y.map(e=>M.loadAsync(St(`textures/weathered_brown_planks/${e}.ktx2`))))).then(e=>{let[t,n,r,i]=e;if(!u.parent){e.forEach(e=>e.dispose());return}t&&(t.colorSpace=v,$(t,1.4,1.4),a.map=t),n&&(n.colorSpace=``,$(n,1.4,1.4),a.normalMap=n),r&&(r.colorSpace=``,$(r,1.4,1.4),a.roughnessMap=r),i&&(i.colorSpace=``,$(i,1.4,1.4),a.aoMap=i,a.aoMapIntensity=.35),a.needsUpdate=!0}).catch(()=>void 0);let x=ke([`diff`,`nor_gl`,`rough`]);return x.length&&oe().then(()=>Promise.all(x.map(e=>M.loadAsync(St(`textures/metal_plate/${e}.ktx2`))))).then(e=>{if(!u.parent){e.forEach(e=>e.dispose());return}let[t,n,r]=e;t&&($(t,1.5,2),o.map=t),n&&($(n,1.5,2),o.normalMap=n),r&&($(r,1.5,2),o.roughnessMap=r),o.needsUpdate=!0}).catch(()=>void 0),{object:e,update(e){t.update(e)},dispose(){_(),t.dispose(),e.removeFromParent();for(let e of n)e.dispose();for(let e of r)e.dispose();a.map?.dispose(),a.normalMap?.dispose(),a.roughnessMap?.dispose(),a.aoMap?.dispose(),o.map?.dispose(),o.normalMap?.dispose(),o.roughnessMap?.dispose()}}}export{q as C,Ee as S,ke as _,rt as a,G as b,it as c,Ge as d,Fe as f,X as g,Ae as h,Mt as i,et as l,Z as m,Ft as n,st as o,Re as p,Nt as r,ct as s,Pt as t,Xe as u,V as v,be as x,H as y};