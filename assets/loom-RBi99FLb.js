import{k as Y,l as _,O as J,V as K,T as Q,t as ee,S as te,M as ae,B as oe,u as z}from"./three.module-CkicuiKx.js";const S={threads:26,segments:20,cardMaxHeight:460,cardAspect:.75,cardGapRatio:.16,cardRadius:6,drift:28,tearZoneRatio:.24,tearZoneMax:340},re=`
attribute float aThread;
attribute float aRim;
uniform float uTime;
uniform float uHalfWidth;
uniform float uZone;
uniform float uStrength;
uniform float uWobble;
uniform float uSeed;
varying vec2 vUv;
varying float vTear;
varying float vRim;
varying float vRandom;

float hash(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }

void main() {
  vUv = uv;
  vRim = aRim;
  vec4 world = modelMatrix * vec4(position, 1.0);
  float x = world.x;
  float left = 1.0 - smoothstep(-uHalfWidth, -uHalfWidth + uZone, x);
  float right = smoothstep(uHalfWidth - uZone, uHalfWidth, x);
  float tear = max(left, right) * uStrength;
  float direction = x < 0.0 ? -1.0 : 1.0;
  float randomA = hash(aThread + uSeed * 57.0);
  float randomB = hash(aThread * 3.7 + uSeed * 91.0);
  vRandom = randomA;
  float t = pow(tear, 1.4);
  float run = t * (60.0 + randomA * 420.0);
  run *= 0.85 + 0.15 * sin(uTime * (1.0 + randomB * 2.0) + randomA * 6.2831);
  world.x += direction * run;
  world.y += (randomA - 0.5) * 170.0 * t * t;
  world.y += sin(world.x * 0.02 + uTime * (1.6 + randomA * 2.2) + randomA * 6.2831)
             * (5.0 + 13.0 * randomA) * t * uWobble;
  vTear = tear;
  gl_Position = projectionMatrix * viewMatrix * world;
}`,ne=`
precision highp float;
uniform sampler2D uMap;
uniform vec2 uCardSize;
uniform float uRadius;
uniform float uImageAspect;
uniform float uHover;
varying vec2 vUv;
varying float vTear;
varying float vRim;
varying float vRandom;

float sdRoundBox(vec2 p, vec2 b, float r) {
  vec2 q = abs(p) - b + r;
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}

void main() {
  float tear = vTear;
  float rim = abs(vRim);
  float coreWidth = mix(0.8, 0.16 + vRandom * 0.12, smoothstep(0.0, 0.85, tear));
  float threadAlpha = 1.0 - smoothstep(coreWidth - 0.10, coreWidth + 0.06, rim);
  threadAlpha = mix(1.0, threadAlpha, smoothstep(0.03, 0.30, tear));
  vec2 p = (vUv - 0.5) * uCardSize;
  float cardAlpha = 1.0 - smoothstep(-1.5, 0.5, sdRoundBox(p, uCardSize * 0.5, uRadius));
  // On a dark page the threads fade out rather than bleach.
  float fade = 1.0 - smoothstep(0.45, 1.0, tear);
  float alpha = cardAlpha * threadAlpha * fade;
  if (alpha < 0.003) discard;
  float cardAspect = uCardSize.x / uCardSize.y;
  vec2 scale = cardAspect > uImageAspect
    ? vec2(1.0, uImageAspect / cardAspect)
    : vec2(cardAspect / uImageAspect, 1.0);
  vec2 uv = (vUv - 0.5) * scale * (1.0 - uHover * 0.06) + 0.5;
  vec3 color = texture2D(uMap, uv).rgb;
  color *= 1.0 - tear * 0.4 * rim * rim;
  color += tear * 0.12 * (1.0 - smoothstep(0.0, 0.45, rim));
  gl_FragColor = vec4(color * alpha, alpha);
}`;function ie(i,M){const{threads:s,segments:f}=S,g=f+1,W=g*2,m=s*W,h=new Float32Array(m*3),x=new Float32Array(m*2),T=new Float32Array(m),b=new Float32Array(m),p=[];let l=0;for(let v=0;v<s;v++){for(let a=0;a<2;a++){const u=(v+a)/s;for(let w=0;w<g;w++){const R=w/f;h.set([(R-.5)*i,(u-.5)*M,0],l*3),x.set([R,u],l*2),T[l]=a===0?-1:1,b[l]=v,l++}}const A=v*W;for(let a=0;a<f;a++){const u=A+a,w=A+a+1,R=A+g+a,E=A+g+a+1;p.push(u,w,R,w,E,R)}}const c=new oe;return c.setAttribute("position",new z(h,3)),c.setAttribute("uv",new z(x,2)),c.setAttribute("aRim",new z(T,1)),c.setAttribute("aThread",new z(b,1)),c.setIndex(p),c}function se(i){const M=document.createElement("canvas");M.width=600,M.height=800;const s=M.getContext("2d");s.fillStyle="#111",s.fillRect(0,0,600,800),s.strokeStyle="#2a2a2a";for(let f=0;f<800;f+=16)s.beginPath(),s.moveTo(0,f+.5),s.lineTo(600,f+.5),s.stroke();return s.fillStyle="#777",s.font="500 28px 'DM Sans', sans-serif",s.textAlign="center",s.fillText(i,300,410),M}function ce(i,M,{onSelect:s}){const f=window.matchMedia("(prefers-reduced-motion: reduce)").matches,g=new Y({canvas:i,alpha:!0,antialias:!0});g.setPixelRatio(Math.min(window.devicePixelRatio,2)),g.setClearColor(0,0);const W=new _,m=new J(-1,1,1,-1,-100,100),h={uTime:{value:0},uHalfWidth:{value:1},uZone:{value:1},uStrength:{value:1},uWobble:{value:f?0:1},uCardSize:{value:new K(1,1)},uRadius:{value:S.cardRadius}};let x=[],T=[];const b=[];let p=null,l=0,c=0,v=0,A=0,a=0,u=0;function w(){T.forEach(e=>{e.uniforms.uMap.value.dispose(),e.dispose()}),T=x.map((e,t)=>{const o=new Q(se(e.draft??""));o.minFilter=ee,o.generateMipmaps=!1,o.needsUpdate=!0;const n=new te({vertexShader:re,fragmentShader:ne,transparent:!0,depthTest:!1,depthWrite:!1,premultipliedAlpha:!0,uniforms:{uMap:{value:o},uSeed:{value:(t+1)*.731},uImageAspect:{value:.75},uHover:{value:0},...h}});if(!e.draft){const r=new Image;r.onload=()=>{o.image=r,o.needsUpdate=!0,n.uniforms.uImageAspect.value=r.naturalWidth/r.naturalHeight},r.src=e.image}return n})}function R(){if(b.forEach(n=>{W.remove(n.mesh),n.label.remove()}),b.length=0,p==null||p.dispose(),!x.length)return;p=ie(l,c);const e=x.length,t=e*Math.max(1,Math.ceil((a+v*3)/(v*e)));A=t*v;const o=[.12,-.08,.06,-.12,.1,-.05];for(let n=0;n<t;n++){const r=n%e,d=new ae(p,T[r]);d.frustumCulled=!1,W.add(d);const y=document.createElement("div");y.className="loom-label",y.style.opacity="0";const C=x[r];y.innerHTML=`<span>${C.number}</span><strong></strong><em></em>`,y.querySelector("strong").textContent=C.title,y.querySelector("em").textContent=C.draft??C.meta,M.appendChild(y),b.push({mesh:d,label:y,baseX:n*v,item:r,parallax:o[n%o.length]})}}function E(){a=i.clientWidth,u=i.clientHeight,g.setSize(a,u,!1),m.left=-a/2,m.right=a/2,m.top=u/2,m.bottom=-u/2,m.updateProjectionMatrix(),c=Math.min(S.cardMaxHeight,u*(a<760?.48:.56)),l=c*S.cardAspect,v=l+Math.max(28,l*S.cardGapRatio),h.uHalfWidth.value=a/2,h.uZone.value=Math.min(a*S.tearZoneRatio,S.tearZoneMax),h.uCardSize.value.set(l,c),R()}const k=new ResizeObserver(E);k.observe(i);let I=0,Z=0,H=!1,B=0,L=0,q=0;const F={x:-1e4,y:-1e4};function G(e,t){const o=i.getBoundingClientRect(),n=e-o.left-a/2,r=-(t-o.top-u/2);return b.find(d=>Math.abs(n-d.mesh.position.x)<l/2&&Math.abs(r-d.mesh.position.y)<c/2&&Math.abs(d.mesh.position.x)<a/2-h.uZone.value*.5)}function P(e){const t=i.getBoundingClientRect(),o=t.left+a/2+e.mesh.position.x-l/2,n=t.top+u/2-e.mesh.position.y-c/2;return new DOMRect(o,n,l,c)}const $=e=>{H=!0,B=0,L=e.clientX,q=0,i.setPointerCapture(e.pointerId)},j=e=>{if(F.x=e.clientX,F.y=e.clientY,!H)return;const t=e.clientX-L;B+=Math.abs(t),Z-=t,I-=t,q=-t,L=e.clientX},N=e=>{if(H&&(H=!1,Z+=q*12,B<6)){const t=G(e.clientX,e.clientY);t&&s(x[t.item].id,P(t))}};i.addEventListener("pointerdown",$),i.addEventListener("pointermove",j),i.addEventListener("pointerup",N),i.addEventListener("pointercancel",()=>H=!1),i.addEventListener("pointerleave",()=>{F.x=F.y=-1e4});let U=0,X=!1,O=performance.now();function D(e){U=requestAnimationFrame(D);const t=Math.min((e-O)/1e3,.05);O=e,H||(f||(Z+=S.drift*t),I+=(Z-I)*(1-Math.pow(.0025,t))),h.uTime.value=e/1e3;const o=A/2,n=G(F.x,F.y);i.style.cursor=n?"pointer":"grab";for(const r of b){const d=((r.baseX-I)%A+A)%A-o,y=r.parallax*d*.35;r.mesh.position.set(d,y,0);const C=r.mesh.material.uniforms.uHover;C.value+=((r===n?1:0)-C.value)*.12;const V=Math.max(0,Math.abs(d)-(a/2-h.uZone.value))/h.uZone.value;r.label.style.transform=`translate3d(${a/2+d-l/2}px, ${u/2-y+c/2+14}px, 0)`,r.label.style.width=`${l}px`,r.label.style.opacity=String(Math.max(0,1-V*2))}g.render(W,m)}return{setItems(e){x=e,w(),a?R():E()},scrollBy(e){Z+=e*1.4},rectFor(e){let t;for(const o of b)x[o.item].id===e&&(!t||Math.abs(o.mesh.position.x)<Math.abs(t.mesh.position.x))&&(t=o);return t?P(t):null},start(){X||(X=!0,O=performance.now(),U=requestAnimationFrame(D))},stop(){X=!1,cancelAnimationFrame(U)},dispose(){this.stop(),k.disconnect(),b.forEach(e=>e.label.remove()),T.forEach(e=>{e.uniforms.uMap.value.dispose(),e.dispose()}),p==null||p.dispose(),g.dispose()}}}export{ce as createLoom};
