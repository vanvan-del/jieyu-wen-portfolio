import{M as Pt,O as Ft,B as ft,F as he,S as D,U as ue,V as v,W as Q,H as $,N as Rt,C as dt,a as H,b as T,A as At,c as Dt,R as Et,d as Lt,e as zt,L as Bt,f as Ut,g as kt,h as Nt,i as It,j as Ot,k as Gt,l as Vt,P as Qt,m as $t,n as Ht,G as Wt,o as jt,p as Xt,q as qt,r as oe,s as Kt,E as Yt}from"./three.module-CkicuiKx.js";import{g as re}from"./index-BwVlLuWv.js";const mt={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class N{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const Zt=new Ft(-1,1,1,-1,0,1);class Jt extends ft{constructor(){super(),this.setAttribute("position",new he([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new he([0,2,0,0,2,0],2))}}const ei=new Jt;class Ae{constructor(e){this._mesh=new Pt(ei,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Zt)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class ti extends N{constructor(e,i){super(),this.textureID=i!==void 0?i:"tDiffuse",e instanceof D?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=ue.clone(e.uniforms),this.material=new D({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new Ae(this.material)}render(e,i,a){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=a.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class st extends N{constructor(e,i){super(),this.scene=e,this.camera=i,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,i,a){const n=e.getContext(),s=e.state;s.buffers.color.setMask(!1),s.buffers.depth.setMask(!1),s.buffers.color.setLocked(!0),s.buffers.depth.setLocked(!0);let o,l;this.inverse?(o=0,l=1):(o=1,l=0),s.buffers.stencil.setTest(!0),s.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),s.buffers.stencil.setFunc(n.ALWAYS,o,4294967295),s.buffers.stencil.setClear(l),s.buffers.stencil.setLocked(!0),e.setRenderTarget(a),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),s.buffers.color.setLocked(!1),s.buffers.depth.setLocked(!1),s.buffers.color.setMask(!0),s.buffers.depth.setMask(!0),s.buffers.stencil.setLocked(!1),s.buffers.stencil.setFunc(n.EQUAL,1,4294967295),s.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),s.buffers.stencil.setLocked(!0)}}class ii extends N{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class si{constructor(e,i){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),i===void 0){const a=e.getSize(new v);this._width=a.width,this._height=a.height,i=new Q(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:$}),i.texture.name="EffectComposer.rt1"}else this._width=i.width,this._height=i.height;this.renderTarget1=i,this.renderTarget2=i.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ti(mt),this.copyPass.material.blending=Rt,this.clock=new dt}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,i){this.passes.splice(i,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const i=this.passes.indexOf(e);i!==-1&&this.passes.splice(i,1)}isLastEnabledPass(e){for(let i=e+1;i<this.passes.length;i++)if(this.passes[i].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());const i=this.renderer.getRenderTarget();let a=!1;for(let n=0,s=this.passes.length;n<s;n++){const o=this.passes[n];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,a),o.needsSwap){if(a){const l=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}st!==void 0&&(o instanceof st?a=!0:o instanceof ii&&(a=!1))}}this.renderer.setRenderTarget(i)}reset(e){if(e===void 0){const i=this.renderer.getSize(new v);this._pixelRatio=this.renderer.getPixelRatio(),this._width=i.width,this._height=i.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,i){this._width=e,this._height=i;const a=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(a,n),this.renderTarget2.setSize(a,n);for(let s=0;s<this.passes.length;s++)this.passes[s].setSize(a,n)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class ai extends N{constructor(e,i,a=null,n=null,s=null){super(),this.scene=e,this.camera=i,this.overrideMaterial=a,this.clearColor=n,this.clearAlpha=s,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new H}render(e,i,a){const n=e.autoClear;e.autoClear=!1;let s,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(s=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:a),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(s),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=n}}const oi={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new H(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class k extends N{constructor(e,i,a,n){super(),this.strength=i!==void 0?i:1,this.radius=a,this.threshold=n,this.resolution=e!==void 0?new v(e.x,e.y):new v(256,256),this.clearColor=new H(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Q(s,o,{type:$}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let x=0;x<this.nMips;x++){const I=new Q(s,o,{type:$});I.texture.name="UnrealBloomPass.h"+x,I.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(I);const O=new Q(s,o,{type:$});O.texture.name="UnrealBloomPass.v"+x,O.texture.generateMipmaps=!1,this.renderTargetsVertical.push(O),s=Math.round(s/2),o=Math.round(o/2)}const l=oi;this.highPassUniforms=ue.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new D({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];const c=[3,5,7,9,11];s=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let x=0;x<this.nMips;x++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(c[x])),this.separableBlurMaterials[x].uniforms.invSize.value=new v(1/s,1/o),s=Math.round(s/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=i,this.compositeMaterial.uniforms.bloomRadius.value=.1;const b=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=b,this.bloomTintColors=[new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1),new T(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;const g=mt;this.copyUniforms=ue.clone(g.uniforms),this.blendMaterial=new D({uniforms:this.copyUniforms,vertexShader:g.vertexShader,fragmentShader:g.fragmentShader,blending:At,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new H,this.oldClearAlpha=1,this.basic=new Dt,this.fsQuad=new Ae(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,i){let a=Math.round(e/2),n=Math.round(i/2);this.renderTargetBright.setSize(a,n);for(let s=0;s<this.nMips;s++)this.renderTargetsHorizontal[s].setSize(a,n),this.renderTargetsVertical[s].setSize(a,n),this.separableBlurMaterials[s].uniforms.invSize.value=new v(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2)}render(e,i,a,n,s){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();const o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),s&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=a.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=a.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let l=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this.fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[c].uniforms.direction.value=k.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=k.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this.fsQuad.render(e),l=this.renderTargetsVertical[c];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,s&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(a),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){const i=[];for(let a=0;a<e;a++)i.push(.39894*Math.exp(-.5*a*a/(e*e))/e);return new D({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new v(.5,.5)},direction:{value:new v(.5,.5)},gaussianCoefficients:{value:i}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new D({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}k.BlurDirectionX=new v(1,0);k.BlurDirectionY=new v(0,1);const ri={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class ni extends N{constructor(){super();const e=ri;this.uniforms=ue.clone(e.uniforms),this.material=new Et({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new Ae(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,i,a){this.uniforms.tDiffuse.value=a.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Lt.getTransfer(this._outputColorSpace)===zt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Bt?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Ut?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===kt?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Nt?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===It?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===Ot&&(this.material.defines.NEUTRAL_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(i),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}}const li=[[0,"#ffffff"],[32,"#c2b0d7"],[100,"#dfe389"]],hi=[[0,"#ffffff"],[32,"#c8a9eb"],[100,"#e2e626"]],Pe={strength:.05,radius:.9,gamma:.6},P=12,_={radius:.12,fade:2.4,wobble:9,push:.05,streak:18},ui=new T(-.45,.55,.75).normalize(),Fe=1.05;function at(u,e){const i=n=>{const s=new H(n);return`vec3(${s.r.toFixed(4)}, ${s.g.toFixed(4)}, ${s.b.toFixed(4)})`},a=e.slice(1).map(([n,s],o)=>{const l=e[o][0]/100,c=(n-e[o][0])/100;return`  c = mix(c, ${i(s)}, clamp((t - ${l.toFixed(4)}) / ${c.toFixed(4)}, 0., 1.));`}).join(`
`);return`vec3 ${u}(float t) {
  vec3 c = ${i(e[0][1])};
${a}
  return c;
}`}const ci=`
uniform float uTime;
uniform float uDot;       // one grid cell in device pixels at unit depth
uniform float uPx;        // device pixels per CSS pixel
uniform float uReveal;
uniform vec2 uViewport;   // device pixels
uniform float uScatter;   // 0 the figure, 1 dust across the screen
uniform float uSweep;     // 0 while coming apart, 1 while gathering
uniform float uDust;      // a dust grain in device pixels
uniform float uSide;      // -1 portrait on the left, 1 on the right, 0 centred
uniform float uWidth;     // the picture's half-width in model units
uniform vec2 uCenter;     // the gradient's centre, model units
uniform float uRadius;    // where the gradient reaches its far end
uniform vec4 uTrail[${P}];       // the wake: NDC position, NDC velocity per second
uniform float uTrailAge[${P}];   // seconds since each sample
attribute vec4 aData;     // light, random, random, unused
varying float vLight;
varying float vAlpha;
varying float vInk;
varying float vLoose;
varying float vSize;      // the grain's side, device px
varying float vLen;       // its streak, device px
varying float vBox;       // the point sprite's side, device px
varying vec2 vDir;        // the streak's direction on screen
varying vec3 vSoft;
varying vec3 vFull;

float hash(float n) { return fract(sin(n) * 43758.5453); }
${at("soft",li)}
${at("full",hi)}

void main() {
  vec3 pos = position;
  float r1 = aData.y;
  float r2 = aData.z;
  float aspect = uViewport.x / uViewport.y;

  // Assemble from a loose cloud on load.
  vec3 cloud = vec3(hash(r1 * 91.0) - 0.5, hash(r2 * 37.0) - 0.5, hash(r1 * r2 * 13.0) - 0.5);
  pos += cloud * 3.0 * pow(1.0 - uReveal, 2.0);

  vec4 mv = modelViewMatrix * vec4(pos, 1.0);
  vec4 clip = projectionMatrix * mv;
  vec2 home = clip.xy / clip.w;

  // The wake. Each sample shoves the grains near it along its velocity and
  // lets go on a damped wobble; the derivative of the same curve is the
  // grain's own motion, which sets its streak.
  vec2 shove = vec2(0.0);
  vec2 motion = vec2(0.0);
  float ink = 0.0;
  for (int i = 0; i < ${P}; i++) {
    vec2 d = (home - uTrail[i].xy) * vec2(aspect, 1.0);
    float near = exp(-dot(d, d) / ${(_.radius*_.radius*4).toFixed(4)});
    float age = uTrailAge[i];
    float env = exp(-age * ${_.fade.toFixed(2)});
    float phase = age * ${_.wobble.toFixed(2)} + r1 * 1.5;
    shove += uTrail[i].zw * near * env * cos(phase);
    motion += uTrail[i].zw * near * env * (-${_.fade.toFixed(2)} * cos(phase) - ${_.wobble.toFixed(2)} * sin(phase));
    ink += near * env;
  }
  float give = ${_.push.toFixed(3)} * (0.6 + 0.8 * r2);
  vec2 swirl = vec2(-shove.y, shove.x) * (r1 - 0.5) * 0.7;
  home += (shove + swirl) * give;
  motion *= give;
  vInk = clamp(ink, 0.0, 1.0);

  // Dust: grains leave across the picture from left to right, each at its
  // own moment, for its own spot on the screen, on an arc that bows to the
  // right; they gather in the same order, so the figure re-forms from the
  // left too.
  float across = clamp(position.x / uWidth * 0.5 + 0.5, 0.0, 1.0);
  float order = mix(across, 1.0 - across, uSweep);
  float k = smoothstep(0.0, 1.0, clamp(uScatter * 1.75 - order * 0.6 - r2 * 0.15, 0.0, 1.0));
  // Beside the text, the figure fades out toward the screen's other half so
  // the words keep clear ground, and under the top bar so the nav stays legible.
  float veil = abs(uSide) * max(
    smoothstep(-0.5, 0.0, -uSide * home.x) * 0.88,
    smoothstep(0.7, 0.95, home.y) * 0.8);
  vec2 spot = vec2(hash(r1 * 17.31), hash(r2 * 29.17)) * 2.3 - 1.15;
  spot += vec2(sin(uTime * 0.23 + r1 * 6.2831), cos(uTime * 0.19 + r2 * 6.2831)) * 0.05;
  vec2 way = spot - home;
  float flight = sin(k * 3.14159);
  vec2 bow = (vec2(-way.y, way.x) * (r1 - 0.5) * 0.5 + vec2(0.3, 0.06)) * flight;
  vec2 at = home + way * k + bow;
  motion = mix(motion, way + vec2(0.3, 0.06), flight);
  vLoose = k;

  // Grains are all one size; a streak trails behind a moving one, and the
  // sprite is shifted back so the grain itself stays at the front.
  float size = max(1.0, uDot * 0.64 / -mv.z);
  size = mix(size, uDust * (0.6 + r1 * 0.8), k);
  vec2 movePx = motion * 0.5 * uViewport;
  float speed = length(movePx);
  vDir = speed > 1e-3 ? movePx / speed : vec2(1.0, 0.0);
  vLen = min(speed * 0.06, ${_.streak.toFixed(1)} * uPx) * (1.0 - k * 0.4) + flight * 6.0 * uPx;
  vSize = size;
  vBox = size + vLen;
  at -= vDir * vLen * 0.5 / (0.5 * uViewport);
  clip.xy = at * clip.w;
  gl_Position = clip;
  gl_PointSize = vBox;

  // As dust most grains drop out and the rest shrink.
  float keep = step(hash(r1 * r2 * 7.13), 0.3);

  float t = distance(position.xy, uCenter) / uRadius;
  vSoft = soft(t);
  vFull = full(t);
  vLight = aData.x;
  // (they drop out early in the flight, so the crossing reads as a thin cloud)
  // The picture's foot fades out, so the bust has no hard bottom edge.
  float foot = smoothstep(-1.0, -0.86, position.y);
  vAlpha = uReveal * mix(1.0, keep, smoothstep(0.0, 0.35, k)) * (1.0 - veil * (1.0 - k)) * mix(foot, 1.0, k);
}`,fi=`
uniform float uDim;
uniform float uGrain;
varying float vLight;
varying float vAlpha;
varying float vInk;
varying float vLoose;
varying float vSize;
varying float vLen;
varying float vBox;
varying vec2 vDir;
varying vec3 vSoft;
varying vec3 vFull;
float hash(vec2 p, vec2 k, float m) { return fract(sin(dot(p, k)) * m); }
vec3 overlay(vec3 b, vec3 s) { return mix(2. * b * s, 1. - 2. * (1. - b) * (1. - s), step(.5, b)); }
vec3 toLinear(vec3 c) { return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
void main() {
  if (vAlpha <= 0.0) discard;
  // A square grain swept along its streak; the tail thins out in a dither.
  vec2 p = (gl_PointCoord - 0.5) * vec2(1.0, -1.0) * vBox;
  float q = clamp(dot(p, vDir), -vLen * 0.5, vLen * 0.5);
  vec2 e = p - vDir * q;
  if (max(abs(e.x), abs(e.y)) > vSize * 0.5) discard;
  float tail = vLen > 0.5 ? (vLen * 0.5 - q) / vLen : 0.0;
  if (tail * 0.55 * smoothstep(0.0, 1.5, vLen) > hash(gl_FragCoord.xy, vec2(12.9898, 78.233), 43758.5453)) discard;

  vec3 col = vSoft * mix(0.55, 1.08, vLight);
  col = mix(col, vFull, vInk * 0.6);
  col = mix(col, overlay(col, vec3(hash(gl_FragCoord.xy, vec2(39.3468, 11.135), 24634.6345))), uGrain);
  gl_FragColor = vec4(toLinear(col), vAlpha * uDim);
}`;async function ot(u){const e=new Image;e.src=u,await e.decode();const i=document.createElement("canvas");i.width=e.naturalWidth,i.height=e.naturalHeight;const a=i.getContext("2d",{willReadFrequently:!0});return a.drawImage(e,0,0),a.getImageData(0,0,i.width,i.height)}function rt(u,e,i,a){const n=new Float32Array(u.length),s=new Float32Array(u.length),o=2*a+1;for(let l=0;l<i;l++)for(let c=0;c<e;c++){let b=0;for(let g=-a;g<=a;g++)b+=u[l*e+Math.min(e-1,Math.max(0,c+g))];n[l*e+c]=b/o}for(let l=0;l<i;l++)for(let c=0;c<e;c++){let b=0;for(let g=-a;g<=a;g++)b+=n[Math.min(i-1,Math.max(0,l+g))*e+c];s[l*e+c]=b/o}return s}const U={x:-.05,y:-.07},di=.96,w={x:0,y:.26},nt={rx:.56,ry:.77},lt=.84,mi=1.5,Re={yaw:Math.PI/4,pitch:.02},ne={yaw:.38,up:-.22,down:.18,lean:.18},le={x:.035,y:.05,yaw:.12,pitch:.05},ht={k:110,c:15},pi={k:45,c:9},ut={k:10,c:6},ct={k:18,c:8},R=(u=0)=>({x:u,v:0,t:u});function A(u,{k:e,c:i},a){const n=Math.max(1,Math.ceil(a*240)),s=a/n;for(let o=0;o<n;o++)u.v+=(e*(u.t-u.x)-i*u.v)*s,u.x+=u.v*s}async function wi(u,{color:e,depth:i,onHead:a}){const[n,s]=await Promise.all([ot(e),ot(i)]),{width:o,height:l}=n,c=t=>n.data[t*4+3]>127,b=Float32Array.from({length:o*l},(t,r)=>c(r)?1:0),g=Float32Array.from({length:o*l},(t,r)=>(s.data[r*4]*256+s.data[r*4+1])/65535*b[r]),x=t=>rt(rt(t,o,l,3),o,l,3),I=x(g),O=x(b),De=I.map((t,r)=>t/Math.max(O[r],.001)),pt=Math.round((U.x/(o/l)+1)/2*o),vt=Math.round((1-U.y)/2*l),gt=De[vt*o+pt]+.06,Ee=De.map(t=>Math.min(t,gt)),G=(t,r)=>Ee[Math.min(l-1,Math.max(0,r))*o+Math.min(o-1,Math.max(0,t))];let Le=0,ze=0;for(let t=0;t<o*l;t++)c(t)&&(Le+=Ee[t],ze++);const xt=Le/Math.max(ze,1),W=window.matchMedia("(max-width: 760px)").matches?2.5:1.5,ce=2/l,Be=new T,E=[],Ue=[],ke=o/l;for(let t=0,r=0;r<l;t++,r+=W)for(let h=t%2?W/2:0;h<o;h+=W){const f=Math.floor(h),m=Math.floor(r);if(!c(m*o+f))continue;const p=(G(f+2,m)-G(f-2,m))*Fe/(4*ce),ie=(G(f,m-2)-G(f,m+2))*Fe/(4*ce);Be.set(-p,-ie,1).normalize();const se=.42+.58*Math.max(Be.dot(ui),0),ae=(G(f,m)-xt)*Fe;E.push((h/o*2-1)*ke,-(r/l*2-1),ae),Ue.push(se,Math.random(),Math.random(),0)}let j=0,Ne=0;for(let t=0;t<E.length;t+=3)Math.hypot(E[t]-U.x,E[t+1]-U.y)>.12||(j+=E[t+2],Ne++);j/=Math.max(Ne,1);const L=new Gt({canvas:u,alpha:!0,antialias:!1}),z=Math.min(window.devicePixelRatio,2);L.setPixelRatio(z),L.setClearColor(0,0);const Ie=new Vt,M=new Qt(35,1,.1,50);M.position.set(0,0,4.2);const X=new ft;X.setAttribute("position",new he(E,3)),X.setAttribute("aData",new he(Ue,4));const q=Array.from({length:P},()=>new $t),Oe=new Array(P).fill(99),B=new D({vertexShader:ci,fragmentShader:fi,uniforms:{uTime:{value:0},uDot:{value:1},uPx:{value:z},uReveal:{value:0},uViewport:{value:new v(1,1)},uScatter:{value:0},uSweep:{value:0},uDust:{value:1.6*z},uSide:{value:0},uWidth:{value:ke},uCenter:{value:new v(w.x,w.y)},uRadius:{value:mi},uTrail:{value:q},uTrailAge:{value:Oe},uGrain:{value:.335},uDim:{value:1}},transparent:!0,depthWrite:!1}),Ge=new Ht(X,B);Ge.frustumCulled=!1;const S=new Wt;S.rotation.order="YXZ",S.add(Ge),Ie.add(S);const F=new si(L,new Q(1,1,{type:$})),V=new k(new v(1,1),Pe.strength,Pe.radius,0),fe=V.compositeMaterial;fe.fragmentShader=fe.fragmentShader.replace("gl_FragColor = bloomStrength * (","vec4 sum = (").replace("texture2D(blurTexture5, vUv) );",`texture2D(blurTexture5, vUv) );
					float lum = max(dot(sum.rgb, vec3(.2126, .7152, .0722)), 1e-5);
					gl_FragColor = vec4(bloomStrength * sum.rgb * (pow(lum, ${Pe.gamma.toFixed(2)}) / lum), 0.);`),fe.needsUpdate=!0;const wt=V.setSize.bind(V);V.setSize=(t,r)=>wt(Math.round(t/2),Math.round(r/2));const de=new ni;de.material.fragmentShader=de.material.fragmentShader.replace(/#ifdef SRGB_TRANSFER[\s\S]*?#endif/,t=>`${t}
			gl_FragColor.a = max(gl_FragColor.a, max(gl_FragColor.r, max(gl_FragColor.g, gl_FragColor.b)));`),F.addPass(new ai(Ie,M)),F.addPass(V),F.addPass(de);const d={x:0,y:-.2,scale:1,yaw:0,pitch:0,roll:0,side:0,dim:1,scatter:0,hero:1},me=new v(9,9),C=new v(9,9);let pe=!1,ve=!1,ge=0;const Ve=t=>{me.set(t.clientX/window.innerWidth*2-1,-(t.clientY/window.innerHeight)*2+1),pe||C.copy(me),pe=!0,ve=t.pointerType!=="touch",ge=performance.now()},Qe=()=>ve=!1;window.addEventListener("pointermove",Ve,{passive:!0}),document.documentElement.addEventListener("pointerleave",Qe);function xe(){const t=2*M.position.z*Math.tan(oe.degToRad(M.fov/2));return{w:t*M.aspect,h:t}}function $e(t){const{w:r,h}=xe(),f=M.aspect<1;if(t==="home"){const _e=f?Math.min(1.1,r/1.9)*lt:h*.413;return{x:0,y:f?-h/2+_e*.8:h*.31-_e*di,scale:_e,yaw:0,pitch:0,roll:0,side:0,dim:1,scatter:0,hero:1}}if(f)return{x:0,y:h*.05,scale:2.6,yaw:0,pitch:0,roll:0,side:0,dim:.3,scatter:0,hero:0};const m=h*.95*lt,p=t==="left"?-1:1,ie=-p*Re.yaw,se=0,ae=new T(U.x,U.y,j).applyEuler(new Yt(Re.pitch,ie,se,"YXZ"));return{x:p*(r/2-r*.22)-ae.x*m,y:h*.06-ae.y*m,scale:m,yaw:ie,pitch:Re.pitch,roll:se,side:p,dim:.85,scatter:0,hero:0}}let He="home",We="home";function Mt(t){return t!=="dust"?$e(t):{...$e(We),side:0,dim:.7,scatter:1,hero:0}}function je(t,r=!1){He=t,t!=="dust"&&(We=t);const{scatter:h,...f}=Mt(t);if(B.uniforms.uSweep.value=h>d.scatter?0:1,r){Object.assign(d,f,{scatter:h});return}re.to(d,{...f,duration:1.4,ease:"power4.inOut",overwrite:"auto"}),re.to(d,{scatter:h,duration:h?1.8:2.1,ease:h?"power2.inOut":"power3.inOut",overwrite:"auto"})}function Xe(){const t=u.clientWidth,r=u.clientHeight;L.setSize(t,r,!1),F.setPixelRatio(z),F.setSize(t,r),M.aspect=t/Math.max(r,1),M.updateProjectionMatrix(),B.uniforms.uViewport.value.set(t*z,r*z),je(He,!0)}const qe=new ResizeObserver(Xe);qe.observe(u),Xe();const Ke=window.matchMedia("(prefers-reduced-motion: reduce)").matches;re.to(B.uniforms.uReveal,{value:1,duration:Ke?.01:2.6,ease:"power3.out",delay:.2});const K=R(),we=R(),Me=R(),Y=R(),Z=R(),J=R(w.x),ee=R(w.y),yt=window.matchMedia("(hover: hover) and (pointer: fine)"),Ye=new jt,Ze=new Xt,Tt=new qt(new T(0,0,1),0),ye=new T,bt=new Kt,Je=()=>ve&&yt.matches&&!Ke;function St(t){const r=Je(),h=C,f=oe.clamp;K.t=r?d.hero*f(h.x*.6,-1,1)*ne.yaw:0,we.t=r?d.hero*f(-h.y*.5,ne.up,ne.down):0,Me.t=-K.t*ne.lean,Y.t=r?f(h.x,-1,1):0,Z.t=r?f(h.y,-1,1):0,J.t=w.x,ee.t=w.y,r&&(S.updateMatrixWorld(),Ye.setFromCamera(h,M),Ze.copy(Ye.ray).applyMatrix4(bt.copy(S.matrixWorld).invert()),Ze.intersectPlane(Tt,ye)&&(J.t=w.x+f((ye.x-w.x)*.6,-.55,.55),ee.t=w.y+f((ye.y-w.y)*.6,-.6,.4))),A(K,ht,t),A(we,ht,t),A(Me,pi,t),A(Y,ut,t),A(Z,ut,t),A(J,ct,t),A(ee,ct,t)}const y={x:0,y:0,t:-1},te=new Array(P).fill(-99);function Ct(t){if(Je()&&performance.now()-ge<100&&t-y.t>=1/30){const r=y.t<0?.03333333333333333:t-y.t,h=p=>oe.clamp(p,-4,4),f=y.t<0?0:h((C.x-y.x)/r),m=y.t<0?0:h((C.y-y.y)/r);for(let p=P-1;p>0;p--)q[p].copy(q[p-1]),te[p]=te[p-1];q[0].set(C.x,C.y,f,m),te[0]=t,y.x=C.x,y.y=C.y,y.t=t}else performance.now()-ge>200&&(y.t=-1);for(let r=0;r<P;r++)Oe[r]=t-te[r]}const Te=new T;let et="";function _t(){if(!a)return;const t=u.clientWidth,r=u.clientHeight;Te.set(w.x,w.y,j).applyMatrix4(S.matrixWorld).project(M);const h=d.scale*r/xe().h,f=d.hero>.5&&d.scatter<.05,m={x:Math.round((Te.x+1)/2*t),y:Math.round((1-Te.y)/2*r),rx:f?Math.round(nt.rx*h):0,ry:f?Math.round(nt.ry*h):0},p=`${m.x}|${m.y}|${m.rx}|${m.ry}`;p!==et&&(et=p,a(m))}let be=0,Se=!1;const tt=new dt;let Ce=0;function it(){be=requestAnimationFrame(it);const t=tt.getElapsedTime(),r=Math.min(Math.max(t-Ce,0),.25);Ce=t;const h=B.uniforms;h.uTime.value=t,h.uDim.value=d.dim,h.uScatter.value=d.scatter,h.uSide.value=d.side,pe&&C.lerp(me,1-Math.pow(1-.22,r*60)),Ct(t),St(r),h.uCenter.value.set(J.x,ee.x);const f=1-d.hero,m=xe();S.position.set(d.x+Y.x*le.x*f*m.w*.5,d.y+Z.x*le.y*f*m.h*.5,0),S.scale.setScalar(d.scale),S.rotation.set(d.pitch+we.x-Z.x*le.pitch*f,d.yaw+K.x+Y.x*le.yaw*f,d.roll+Me.x),S.updateMatrixWorld(),_t();const p=W*ce*d.scale;h.uDot.value=p*L.domElement.height/(2*Math.tan(oe.degToRad(M.fov/2))),F.render()}return{setPose:je,start(){Se||(Se=!0,Ce=tt.getElapsedTime(),be=requestAnimationFrame(it))},stop(){Se=!1,cancelAnimationFrame(be)},dispose(){this.stop(),qe.disconnect(),window.removeEventListener("pointermove",Ve),document.documentElement.removeEventListener("pointerleave",Qe),re.killTweensOf(d),X.dispose(),B.dispose(),F.dispose(),L.dispose()}}}export{wi as createPortrait};
