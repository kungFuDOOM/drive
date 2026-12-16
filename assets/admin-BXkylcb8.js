import{$ as e,$n as t,A as n,An as r,At as i,B as a,Bt as o,C as s,Ct as c,D as l,Dt as u,E as d,En as f,Et as p,F as m,Ft as h,G as g,Gn as _,H as v,Hn as y,I as b,In as x,It as S,J as C,Jn as w,Jt as T,K as E,Kn as D,L as O,Ln as k,Lt as A,M as ee,Mt as j,N as te,Nt as M,O as ne,On as re,Ot as N,Pt as ie,Q as ae,R as P,Rn as oe,Rt as F,S as se,St as I,T as ce,Tn as le,Tt as ue,U as de,Un as fe,Ut as pe,V as me,Vn as he,Vt as ge,W as _e,Wn as L,X as ve,Y as ye,Yn as R,Z as be,Zn as xe,_ as Se,_r as Ce,_t as we,a as z,ar as Te,at as Ee,b as De,br as Oe,bt as B,c as ke,cr as Ae,ct as je,d as V,dr as H,dt as U,er as Me,et as W,f as G,fr as Ne,g as Pe,gr as Fe,gt as Ie,h as Le,hr as K,ht as Re,i as q,ir as J,it as ze,j as Be,jn as Ve,jt as He,kn as Ue,kt as We,l as Ge,lr as Ke,lt as qe,m as Je,mr as Ye,mt as Xe,n as Ze,nr as Qe,nt as $e,o as et,or as tt,p as nt,pr as rt,pt as it,q as at,qn as ot,qt as st,r as ct,rr as lt,rt as ut,s as dt,sr as ft,st as pt,t as mt,tr as ht,tt as gt,u as _t,ur as vt,ut as yt,v as bt,vr as xt,vt as St,w as Ct,wn as wt,wt as Tt,x as Et,xt as Dt,y as Ot,yr as kt,yt as At,z as jt,zn as Mt,zt as Nt}from"./admin-Bj0VFO0t.js";import{a as Pt,c as Ft,d as It,h as Lt,l as Rt,o as zt,p as Bt,s as Vt,t as Ht,u as Ut,y as Wt}from"./admin-B98YI_eM.js";var Gt=Object.defineProperty,Kt=(e,t)=>{let n={};for(var r in e)Gt(n,r,{get:e[r],enumerable:!0});return t||Gt(n,Symbol.toStringTag,{value:`Module`}),n};function qt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Jt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},X={common:{diffuse:{value:new P(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new B}},envmap:{envMap:{value:null},envMapRotation:{value:new B},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new B}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new B}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new B},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new B},normalScale:{value:new lt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new B},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new B}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new B}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new B}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new P(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new P(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0},uvTransform:{value:new B}},sprite:{diffuse:{value:new P(16777215)},opacity:{value:1},center:{value:new lt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new B},alphaMap:{value:null},alphaMapTransform:{value:new B},alphaTest:{value:0}}},Yt={basic:{uniforms:Ce([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:Ce([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new P(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:Ce([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new P(0)},specular:{value:new P(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:Ce([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new P(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:Ce([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new P(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:Ce([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:Ce([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:Ce([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:Ce([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:Ce([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:Ce([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new B},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new B}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:Ce([X.common,X.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:Ce([X.lights,X.fog,{color:{value:new P(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Yt.physical={uniforms:Ce([Yt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new B},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new B},clearcoatNormalScale:{value:new lt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new B},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new B},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new B},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new B},sheen:{value:0},sheenColor:{value:new P(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new B},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new B},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new B},transmissionSamplerSize:{value:new lt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new B},attenuationDistance:{value:0},attenuationColor:{value:new P(0)},specularColor:{value:new P(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new B},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new B},anisotropyVector:{value:new lt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new B}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Xt={r:0,b:0,g:0},Zt=new Dt,Qt=new B;Qt.set(-1,0,0,0,1,0,0,0,1);function $t(e,t,n,r,i,a){let o=new P(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new I(new Be(1,1,1),new Mt({name:`BackgroundCubeMaterial`,uniforms:Ke(Yt.backgroundCube.uniforms),vertexShader:Yt.backgroundCube.vertexShader,fragmentShader:Yt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Zt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Qt),l.material.toneMapped=jt.getTransfer(i.colorSpace)!==k,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new I(new A(2,2),new Mt({name:`BackgroundMaterial`,uniforms:Ke(Yt.background.uniforms),vertexShader:Yt.background.vertexShader,fragmentShader:Yt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=jt.getTransfer(i.colorSpace)!==k,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Xt,K(e)),n.buffers.color.setClear(Xt.r,Xt.g,Xt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function en(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function tn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function nn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(kt(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&kt(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&kt(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function rn(e){let t=this,n=null,r=0,i=!1,a=!1,o=new S,s=new B,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var an=class extends ft{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new de(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Be(5,5,5),i=new Mt({name:`CubemapFromEquirect`,uniforms:Ke(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new I(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=Re),new me(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},on=256,sn=3,cn=20,ln=256,un=16,Z=3,Q=new J,dn=new P,fn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new me(1,10,null),this._boxMesh=new I(new Be(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Q}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(dn));let h=new me(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(on,rt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?on:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=pn(e,!1,!1),n=Math.log2(e)-sn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=pn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=yn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=vn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=hn(),this._integrationMaterial=gn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/un);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Z)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(ln*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=_n());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function pn(e,t,n){return new an(e,{minFilter:Ie,generateMipmaps:t,type:je,colorSpace:St,depthBuffer:n})}function mn(e,t,n){return new Mt({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function hn(){return mn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${ln}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function gn(){return mn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:un}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function _n(){return mn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cn}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function vn(){return mn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function yn(){return mn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new an(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new fn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new fn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function xn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Oe(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Sn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?ot:D)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function Cn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function wn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:Ne(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function Tn(e,t,n){let r=new WeakMap,i=new Te;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new E(h,p,m,u);g.type=$e,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new lt(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function En(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Dn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function On(e,t,n,r,i,a){let o=new ft(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new te;u.setAttribute(`position`,new gt([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new gt([0,2,0,0,2,0],2));let d=new f({uniforms:{tDiffuse:{value:null}},vertexShader:`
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

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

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
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),p=new I(u,d),m=new ie(-1,1,1,-1,0,1),h=null,g=null,_=!1,v,y=null,b=[],x=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<b.length;n++){let r=b[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){b=e,x=b.length>0&&b[0].isRenderPass===!0;let t=o.width,n=o.height;b.length>0&&s===null&&(s=new ft(t,n,{type:je,depthBuffer:!1,stencilBuffer:!1}),c=new ft(t,n,{type:je,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&b.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new ve(t,n),a===!0&&(l.format=ye,l.type=xe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<b.length;e++){let i=b[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(_||e.toneMapping===0&&b.length===0)return!1;if(y=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return x===!1&&e.setRenderTarget(o),v=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return x},this.end=function(e,t){e.toneMapping=v,_=!0;let n=o,r=s;for(let i=0;i<b.length;i++){let a=b[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(h!==e.outputColorSpace||g!==e.toneMapping){h=e.outputColorSpace,g=e.toneMapping,d.defines={},jt.getTransfer(h)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Dn[g];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(y),e.render(p,m),y=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var kn=new fe,An=new ve(1,1),jn=new v(1),Mn=new E,Nn=new g,Pn=new de,Fn=[],In=[],Ln=new Float32Array(16),Rn=new Float32Array(9),zn=new Float32Array(4);function Bn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=Fn[i];if(a===void 0&&(a=new Float32Array(i),Fn[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Vn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Hn(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Un(e,t){let n=In[t];n===void 0&&(n=new Int32Array(t),In[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Wn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Gn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vn(n,t))return;e.uniform2fv(this.addr,t),Hn(n,t)}}function Kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Vn(n,t))return;e.uniform3fv(this.addr,t),Hn(n,t)}}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vn(n,t))return;e.uniform4fv(this.addr,t),Hn(n,t)}}function Jn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Hn(n,t)}else{if(Vn(n,r))return;zn.set(r),e.uniformMatrix2fv(this.addr,!1,zn),Hn(n,r)}}function Yn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Hn(n,t)}else{if(Vn(n,r))return;Rn.set(r),e.uniformMatrix3fv(this.addr,!1,Rn),Hn(n,r)}}function Xn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Vn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Hn(n,t)}else{if(Vn(n,r))return;Ln.set(r),e.uniformMatrix4fv(this.addr,!1,Ln),Hn(n,r)}}function Zn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vn(n,t))return;e.uniform2iv(this.addr,t),Hn(n,t)}}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vn(n,t))return;e.uniform3iv(this.addr,t),Hn(n,t)}}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vn(n,t))return;e.uniform4iv(this.addr,t),Hn(n,t)}}function tr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function nr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Vn(n,t))return;e.uniform2uiv(this.addr,t),Hn(n,t)}}function rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Vn(n,t))return;e.uniform3uiv(this.addr,t),Hn(n,t)}}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Vn(n,t))return;e.uniform4uiv(this.addr,t),Hn(n,t)}}function ar(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function or(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?ar(An):kn,n.setTexture2D(t||a,i)}function sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Nn,i)}function cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?ar(jn):Pn,n.setTextureCube(t||a,i)}function lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Mn,i)}function ur(e){switch(e){case 5126:return Wn;case 35664:return Gn;case 35665:return Kn;case 35666:return qn;case 35674:return Jn;case 35675:return Yn;case 35676:return Xn;case 5124:case 35670:return Zn;case 35667:case 35671:return Qn;case 35668:case 35672:return $n;case 35669:case 35673:return er;case 5125:return tr;case 36294:return nr;case 36295:return rr;case 36296:return ir;case 35678:case 36198:case 36298:case 36306:case 35682:return or;case 35679:case 36299:case 36307:return sr;case 35680:case 36300:case 36308:case 36293:return cr;case 36289:case 36303:case 36311:case 36292:return lr}}function dr(e,t){e.uniform1fv(this.addr,t)}function fr(e,t){let n=Bn(t,this.size,2);e.uniform2fv(this.addr,n)}function pr(e,t){let n=Bn(t,this.size,3);e.uniform3fv(this.addr,n)}function mr(e,t){let n=Bn(t,this.size,4);e.uniform4fv(this.addr,n)}function hr(e,t){let n=Bn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function gr(e,t){let n=Bn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _r(e,t){let n=Bn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function vr(e,t){e.uniform1iv(this.addr,t)}function yr(e,t){e.uniform2iv(this.addr,t)}function br(e,t){e.uniform3iv(this.addr,t)}function xr(e,t){e.uniform4iv(this.addr,t)}function Sr(e,t){e.uniform1uiv(this.addr,t)}function Cr(e,t){e.uniform2uiv(this.addr,t)}function wr(e,t){e.uniform3uiv(this.addr,t)}function Tr(e,t){e.uniform4uiv(this.addr,t)}function Er(e,t,n){let r=this.cache,i=t.length,a=Un(n,i);Vn(r,a)||(e.uniform1iv(this.addr,a),Hn(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?ar(An):kn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Dr(e,t,n){let r=this.cache,i=t.length,a=Un(n,i);Vn(r,a)||(e.uniform1iv(this.addr,a),Hn(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Nn,a[e])}function Or(e,t,n){let r=this.cache,i=t.length,a=Un(n,i);Vn(r,a)||(e.uniform1iv(this.addr,a),Hn(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?ar(jn):Pn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function kr(e,t,n){let r=this.cache,i=t.length,a=Un(n,i);Vn(r,a)||(e.uniform1iv(this.addr,a),Hn(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Mn,a[e])}function Ar(e){switch(e){case 5126:return dr;case 35664:return fr;case 35665:return pr;case 35666:return mr;case 35674:return hr;case 35675:return gr;case 35676:return _r;case 5124:case 35670:return vr;case 35667:case 35671:return yr;case 35668:case 35672:return br;case 35669:case 35673:return xr;case 5125:return Sr;case 36294:return Cr;case 36295:return wr;case 36296:return Tr;case 35678:case 36198:case 36298:case 36306:case 35682:return Er;case 35679:case 36299:case 36307:return Dr;case 35680:case 36300:case 36308:case 36293:return Or;case 36289:case 36303:case 36311:case 36292:return kr}}var jr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ur(t.type)}},Mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ar(t.type)}},Nr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Pr=/(\w+)(\])?(\[|\.)?/g;function Fr(e,t){e.seq.push(t),e.map[t.id]=t}function Ir(e,t,n){let r=e.name,i=r.length;for(Pr.lastIndex=0;;){let a=Pr.exec(r),o=Pr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Fr(n,l===void 0?new jr(s,e,t):new Mr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Nr(s),Fr(n,e)),n=e}}}var Lr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Ir(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Rr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var zr=37297,Br=0;function Vr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Hr=new B;function Ur(e){jt._getMatrix(Hr,jt.workingColorSpace,e);let t=`mat3( ${Hr.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(e)){case At:return[t,`LinearTransferOETF`];case k:return[t,`sRGBTransferOETF`];default:return kt(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Wr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Vr(e.getShaderSource(t),r)}return i}function Gr(e,t){let n=Ur(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Kr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function qr(e,t){let n=Kr[t];return n===void 0?(kt(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Jr=new J;function Yr(){return jt.getLuminanceCoefficients(Jr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Jr.x.toFixed(4)}, ${Jr.y.toFixed(4)}, ${Jr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Xr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter($r).join(`
`)}function Zr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Qr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function $r(e){return e!==``}function ei(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ti(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ni=/^[ \t]*#include +<([\w\d./]+)>/gm;function ri(e){return e.replace(ni,ii)}function ii(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ri(n)}var ai=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oi(e){return e.replace(ai,si)}function si(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ci(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var li={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ui(e){return li[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var di={302:`ENVMAP_MODE_REFRACTION`};function fi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:di[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var pi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function mi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:pi[e.combine]||`ENVMAP_BLENDING_NONE`}function hi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ui(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=fi(n),d=mi(n),f=Xr(n),p=Zr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter($r).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter($r).join(`
`),g.length>0&&(g+=`
`)):(h=[ci(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter($r).join(`
`),g=[ci(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:qr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Gr(`linearToOutputTexel`,n.outputColorSpace),Yr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter($r).join(`
`)),o=ri(o),o=ei(o,n),o=ti(o,n),s=ri(s),s=ei(s,n),s=ti(s,n),o=oi(o),s=oi(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Rr(i,i.VERTEX_SHADER,v),x=Rr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Wr(i,b,`vertex`),n=Wr(i,x,`fragment`);Ne(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):kt(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Lr(i,m),w=Qr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,zr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Br++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var gi=0,_i=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vi(e),t.set(e,n)),n}},vi=class{constructor(e){this.id=gi++,this.code=e,this.usedTimes=0}};function yi(e){return e===1030||e===37490||e===36285}function bi(e,t,n,r,i,a){let o=new Xe,s=new _i,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&kt(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Yt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),ee=e.state.buffers.depth.getReversed(),j=m.isInstancedMesh===!0,te=m.isBatchedMesh===!0,M=!!i.map,ne=!!i.matcap,re=!!b,N=re&&b.isPMREMTexture===!0,ie=!!i.aoMap,ae=!!i.lightMap,P=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,F=!!i.displacementMap,se=!!i.emissiveMap,I=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,L=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,R=de&&!!i.diffuseRoughnessMap,be=me&&!!i.iridescenceMap,xe=me&&!!i.iridescenceThicknessMap,Se=he&&!!i.sheenColorMap,Ce=he&&!!i.sheenRoughnessMap,we=!!i.specularMap,z=!!i.specularColorMap,Te=!!i.specularIntensityMap,Ee=ge&&!!i.transmissionMap,De=ge&&!!i.thicknessMap,Oe=!!i.gradientMap,B=!!i.alphaMap,ke=i.alphaTest>0,Ae=!!i.alphaHash,je=!!i.extensions,V=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(V=e.toneMapping);let H=N?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,U={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:te,batchingColor:te&&m._colorsTexture!==null,instancing:j,instancingColor:j&&m.instanceColor!==null,instancingMorph:j&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:M,matcap:ne,envMap:re,envMapMode:re&&b.mapping,envMapPMREM:N,envMapMaxLod:N?H.length-1:null,envMapSize:N?H[0].width:null,aoMap:ie,lightMap:ae,bumpMap:P,normalMap:oe,displacementMap:F,emissiveMap:se,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&yi(i.normalMap.format),metalnessMap:I,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:L,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,diffuseRoughness:de,diffuseRoughnessMap:R,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:he,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:z,specularIntensityMap:Te,transmission:ge,transmissionMap:Ee,thicknessMap:De,gradientMap:Oe,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:B,alphaTest:ke,alphaHash:Ae,combine:i.combine,mapUv:M&&p(i.map.channel),aoMapUv:ie&&p(i.aoMap.channel),lightMapUv:ae&&p(i.lightMap.channel),bumpMapUv:P&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:F&&p(i.displacementMap.channel),emissiveMapUv:se&&p(i.emissiveMap.channel),metalnessMapUv:I&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:L&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:R&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&p(i.sheenRoughnessMap.channel),specularMapUv:we&&p(i.specularMap.channel),specularColorMapUv:z&&p(i.specularColorMap.channel),specularIntensityMapUv:Te&&p(i.specularIntensityMap.channel),transmissionMapUv:Ee&&p(i.transmissionMap.channel),thicknessMapUv:De&&p(i.thicknessMap.channel),alphaMapUv:B&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||le),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(M||B),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ee,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:V,decodeVideoTexture:M&&i.map.isVideoTexture===!0&&jt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:se&&i.emissiveMap.isVideoTexture===!0&&jt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:je&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(je&&i.extensions.multiDraw===!0||te)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return U.vertexUv1s=c.has(1),U.vertexUv2s=c.has(2),U.vertexUv3s=c.has(3),c.clear(),U}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Yt[t];n=w.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new hi(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function xi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Si(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ci(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Si),r.length>1&&r.sort(t||Ci),i.length>1&&i.sort(t||Ci)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ti(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new wi,e.set(t,[i])):n>=r.length?(i=new wi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Ei(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new J,color:new P};break;case`SpotLight`:n={position:new J,direction:new J,color:new P,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new J,color:new P,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new J,skyColor:new P,groundColor:new P};break;case`RectAreaLight`:n={color:new P,position:new J,halfWidth:new J,halfHeight:new J}}return e[t.id]=n,n}}}function Di(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new lt,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Oi=0;function ki(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ai(e){let t=new Ei,n=Di(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new J);let i=new J,a=new Dt,o=new Dt;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(ki);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=Oi++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function ji(e){let t=new Ai(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Mi(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new ji(e),t.set(n,[a])):r>=i.length?(a=new ji(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Ni=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Pi=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Fi=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],Ii=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],Li=new Dt,Ri=new J,zi=new J;function Bi(e,n,r){let a=new ze,o=new lt,s=new lt,c=new Te,l=new Tt,u=new ue,d={},f=r.maxTextureSize,p={0:1,1:0,2:2},m=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new lt},radius:{value:4}},vertexShader:Ni,fragmentShader:Pi}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let g=new te;g.setAttribute(`position`,new ee(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new I(g,m),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(n,r,l){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||n.length===0)return;this.type===2&&(kt(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let u=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.state;m.setBlending(0),m.buffers.depth.getReversed()===!0?m.buffers.color.setClear(0,0,0,0):m.buffers.color.setClear(1,1,1,1),m.buffers.depth.setTest(!0),m.setScissorTest(!1);let h=b!==this.type;h&&r.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let u=0,d=n.length;u<d;u++){let d=n[u],p=d.shadow;if(p===void 0){kt(`WebGLShadowMap:`,d,`has no shadow.`);continue}if(p.autoUpdate===!1&&p.needsUpdate===!1)continue;o.copy(p.mapSize);let g=p.getFrameExtents();o.multiply(g),s.copy(p.mapSize),(o.x>f||o.y>f)&&(o.x>f&&(s.x=Math.floor(f/g.x),o.x=s.x*g.x,p.mapSize.x=s.x),o.y>f&&(s.y=Math.floor(f/g.y),o.y=s.y*g.y,p.mapSize.y=s.y));let _=e.state.buffers.depth.getReversed();if(p.camera._reversedDepth=_,p.map===null||h===!0){if(p.map!==null&&(p.map.depthTexture!==null&&(p.map.depthTexture.dispose(),p.map.depthTexture=null),p.map.dispose()),this.type===3){if(d.isPointLight){kt(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}p.map=new ft(o.x,o.y,{format:wt,type:je,minFilter:Re,magFilter:Re,generateMipmaps:!1}),p.map.texture.name=d.name+`.shadowMap`,p.map.depthTexture=new ve(o.x,o.y,$e),p.map.depthTexture.name=d.name+`.shadowMapDepth`,p.map.depthTexture.format=C,p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i}else d.isPointLight?(p.map=new an(o.x),p.map.depthTexture=new v(o.x,t)):(p.map=new ft(o.x,o.y),p.map.depthTexture=new ve(o.x,o.y,t)),p.map.depthTexture.name=d.name+`.shadowMap`,p.map.depthTexture.format=C,this.type===1?(p.map.depthTexture.compareFunction=_?518:515,p.map.depthTexture.minFilter=Re,p.map.depthTexture.magFilter=Re):(p.map.depthTexture.compareFunction=null,p.map.depthTexture.minFilter=i,p.map.depthTexture.magFilter=i);p.camera.updateProjectionMatrix()}p.map.isWebGLCubeRenderTarget!==!0&&(p.map.width!==o.x||p.map.height!==o.y)&&p.map.setSize(o.x,o.y);let y=p.map.isWebGLCubeRenderTarget?6:p.getViewportCount();d.isPointLight!==!0&&p.updateMatrices(d,l);let b=p.camera.layers.mask&4294967294?p.camera.layers:l.layers;for(let t=0;t<y;t++){let n=p.getCamera(t);if(d.isPointLight){let e=p.camera,n=p.matrix,r=d.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ri.setFromMatrixPosition(d.matrixWorld),e.position.copy(Ri),zi.copy(e.position),zi.add(Fi[t]),e.up.copy(Ii[t]),e.lookAt(zi),e.updateMatrixWorld(),n.makeTranslation(-Ri.x,-Ri.y,-Ri.z),Li.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),p._frustum.setFromProjectionMatrix(Li,e.coordinateSystem,e.reversedDepth)}if(p.map.isWebGLCubeRenderTarget)e.setRenderTarget(p.map,t),e.clear();else{t===0&&(e.setRenderTarget(p.map),e.clear());let n=p.getViewport(t);c.set(s.x*n.x,s.y*n.y,s.x*n.z,s.y*n.w),m.viewport(c)}a=p.getFrustum(t),w(r,l,n,d,b,this.type)}p.isPointLightShadow!==!0&&this.type===3&&x(p,l),p.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(u,d,p)};function x(t,r){let i=n.update(_);m.defines.VSM_SAMPLES!==t.blurSamples&&(m.defines.VSM_SAMPLES=t.blurSamples,h.defines.VSM_SAMPLES=t.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),t.mapPass===null?t.mapPass=new ft(o.x,o.y,{format:wt,type:je}):(t.mapPass.width!==t.map.width||t.mapPass.height!==t.map.height)&&t.mapPass.setSize(t.map.width,t.map.height),m.uniforms.shadow_pass.value=t.map.depthTexture,m.uniforms.resolution.value.set(t.map.width,t.map.height),m.uniforms.radius.value=t.radius,e.setRenderTarget(t.mapPass),e.clear(),e.renderBufferDirect(r,null,i,m,_,null),h.uniforms.shadow_pass.value=t.mapPass.texture,h.uniforms.resolution.value.set(t.map.width,t.map.height),h.uniforms.radius.value=t.radius,e.setRenderTarget(t.map),e.clear(),e.renderBufferDirect(r,null,i,h,_,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,T)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?p[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function w(t,r,i,o,s,c){if(t.visible===!1)return;if(t.layers.test(s)&&(t.isMesh||t.isLine||t.isPoints)&&(t.castShadow||t.receiveShadow&&c===3)&&(!t.frustumCulled||t.intersectsFrustum(a))){t.modelViewMatrix.multiplyMatrices(i.matrixWorldInverse,t.matrixWorld);let a=n.update(t),s=t.material;if(Array.isArray(s)){let n=a.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=S(t,d,o,c);t.onBeforeShadow(e,t,r,i,a,n,u),e.renderBufferDirect(i,null,a,n,t,u),t.onAfterShadow(e,t,r,i,a,n,u)}}}else if(s.visible){let n=S(t,s,o,c);t.onBeforeShadow(e,t,r,i,a,n,null),e.renderBufferDirect(i,null,a,n,t,null),t.onAfterShadow(e,t,r,i,a,n,null)}}let l=t.children;for(let e=0,t=l.length;e<t;e++)w(l[e],r,i,o,s,c)}function T(e){e.target.removeEventListener(`dispose`,T);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Vi(e,t){function n(){let t=!1,n=new Te,r=null,i=new Te(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function i(){let n=!1,i=!1,a=null,o=null,s=null;return{setReversed:function(e){if(i!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),i=e;let r=s;s=null,this.setClear(r)}},getReversed:function(){return i},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){a!==t&&!n&&(e.depthMask(t),a=t)},setFunc:function(t){if(i&&(t=r[t]),o!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}o=t}},setLocked:function(e){n=e},setClear:function(t){s!==t&&(s=t,i&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,a=null,o=null,s=null,i=!1}}}function a(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let o=new n,s=new i,c=new a,l={},u=new WeakMap,d={},f={},p={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new P(0,0,0),E=0,D=!1,O=null,k=null,A=null,ee=null,j=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,ne=0,re=e.getParameter(e.VERSION);re.indexOf(`WebGL`)===-1?re.indexOf(`OpenGL ES`)!==-1&&(ne=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),M=ne>=2):(ne=parseFloat(/^WebGL (\d)/.exec(re)[1]),M=ne>=1);let N=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),F=new Te().fromArray(ae),se=new Te().fromArray(oe);function I(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=I(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=I(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=I(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=I(e.TEXTURE_3D,e.TEXTURE_3D,1,1),o.setClear(0,0,0,1),s.setClear(1),c.setClear(0),le(e.DEPTH_TEST),s.setFunc(3),L(!1),ve(1),le(e.CULL_FACE),ge(0);function le(t){d[t]!==!0&&(e.enable(t),d[t]=!0)}function ue(t){d[t]!==!1&&(e.disable(t),d[t]=!1)}function de(t,n){return p[t]!==n&&(e.bindFramebuffer(t,n),p[t]=n,t===e.DRAW_FRAMEBUFFER&&(p[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(p[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=h,i=!1;if(t){r=m.get(n),r===void 0&&(r=[],m.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return g!==t&&(e.useProgram(t),g=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)_===!0&&(ue(e.BLEND),_=!1);else if(_===!1&&(le(e.BLEND),_=!0),t!==5){if(t!==v||u!==D){if((y!==100||S!==100)&&(e.blendEquation(e.FUNC_ADD),y=100,S=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:Ne(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:Ne(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:Ne(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:Ne(`WebGLState: Invalid blending: `,t)}b=null,x=null,C=null,w=null,T.set(0,0,0),E=0,v=t,D=u}}else a||=n,o||=r,s||=i,(n!==y||a!==S)&&(e.blendEquationSeparate(me[n],me[a]),y=n,S=a),(r!==b||i!==x||o!==C||s!==w)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),b=r,x=i,C=o,w=s),(c.equals(T)===!1||l!==E)&&(e.blendColor(c.r,c.g,c.b,l),T.copy(c),E=l),v=t,D=!1}function _e(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),L(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),s.setFunc(t.depthFunc),s.setTest(t.depthTest),s.setMask(t.depthWrite),o.setMask(t.colorWrite);let i=t.stencilWrite;c.setTest(i),i&&(c.setMask(t.stencilWriteMask),c.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),c.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),R(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function L(t){O!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),O=t)}function ve(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==k&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),k=t}function ye(t){t!==A&&(M&&e.lineWidth(t),A=t)}function R(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(ee!==n||j!==r)&&(ee=n,j=r,s.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function be(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function xe(t){t===void 0&&(t=e.TEXTURE0+te-1),N!==t&&(e.activeTexture(t),N=t)}function Se(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+te-1:N);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Ce(){let t=ie[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function we(){try{e.compressedTexImage2D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function z(){try{e.compressedTexImage3D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function Ee(){try{e.texSubImage2D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function De(){try{e.texSubImage3D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function Oe(){try{e.compressedTexSubImage2D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function B(){try{e.compressedTexSubImage3D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function ke(){try{e.texStorage2D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function Ae(){try{e.texStorage3D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function je(){try{e.texImage2D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function V(){try{e.texImage3D(...arguments)}catch(e){Ne(`WebGLState:`,e)}}function H(t){return f[t]===void 0?e.getParameter(t):f[t]}function U(t,n){f[t]!==n&&(e.pixelStorei(t,n),f[t]=n)}function Me(t){F.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),F.copy(t))}function W(t){se.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),se.copy(t))}function G(t,n){let r=u.get(n);r===void 0&&(r=new WeakMap,u.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=u.get(n).get(t);l[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),l[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),s.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),d={},f={},N=null,ie={},p={},l={},m=new WeakMap,h=[],g=null,_=!1,v=null,y=null,b=null,x=null,S=null,C=null,w=null,T=new P(0,0,0),E=0,D=!1,O=null,k=null,A=null,ee=null,j=null,F.set(0,0,e.canvas.width,e.canvas.height),se.set(0,0,e.canvas.width,e.canvas.height),o.reset(),s.reset(),c.reset()}return{buffers:{color:o,depth:s,stencil:c},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:L,setCullFace:ve,setLineWidth:ye,setPolygonOffset:R,setScissorTest:be,activeTexture:xe,bindTexture:Se,unbindTexture:Ce,compressedTexImage2D:we,compressedTexImage3D:z,texImage2D:je,texImage3D:V,pixelStorei:U,getParameter:H,updateUBOMapping:G,uniformBlockBinding:Pe,texStorage2D:ke,texStorage3D:Ae,texSubImage2D:Ee,texSubImage3D:De,compressedTexSubImage2D:Oe,compressedTexSubImage3D:B,scissor:Me,viewport:W,reset:Fe}}function Hi(e,t,n,r,a,o,s){let c=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,l=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new lt,d=new WeakMap,f=new Set,p,m=new WeakMap,h=new Set,g=new FinalizationRegistry(e=>h.delete(e)),_=!1;try{_=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function v(e,t){return _?new OffscreenCanvas(e,t):H(`canvas`)}function y(e,t,n){let r=1,i=je(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);p===void 0&&(p=v(n,a));let o=t?v(n,a):p;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),kt(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&kt(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function b(e){return e.generateMipmaps}function x(t){e.generateMipmap(t)}function S(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function C(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];kt(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||kt(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?At:jt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function w(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,kt(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function T(e,t){return b(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function E(e){let t=new WeakRef(e);r.get(e).__ref=t,h.add(t),g.register(e,t,t)}function D(e){let t=r.get(e).__ref;t!==void 0&&(h.delete(t),g.unregister(t))}function k(e){ee(e.target)}function A(e){te(e.target)}function ee(e){e.removeEventListener(`dispose`,k),D(e),ne(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&f.delete(e)}function te(e){e.removeEventListener(`dispose`,A),D(e),N(e)}function M(){for(let e of h){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?te(t):ee(t))}h.clear(),f.clear()}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=m.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&m.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=m.get(i);delete a[n.__cacheKey],s.memory.textures--}function N(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),s.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function ae(){ie=0}function P(){return ie}function oe(e){ie=e}function F(){let e=ie;return e>=a.maxTextures&&kt(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+a.maxTextures),ie+=1,e}function se(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&ke(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)kt(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)kt(`WebGLRenderer: Texture marked for update but image is incomplete`);else{L(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?L(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function le(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?L(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[Ue]:e.REPEAT,[O]:e.CLAMP_TO_EDGE,[We]:e.MIRRORED_REPEAT},fe={[i]:e.NEAREST,[j]:e.NEAREST_MIPMAP_NEAREST,[He]:e.NEAREST_MIPMAP_LINEAR,[Re]:e.LINEAR,[we]:e.LINEAR_MIPMAP_NEAREST,[Ie]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,i){if(i.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(i.magFilter===1006||i.magFilter===1007||i.magFilter===1005||i.magFilter===1008||i.minFilter===1006||i.minFilter===1007||i.minFilter===1005||i.minFilter===1008)&&kt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,de[i.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[i.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[i.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[i.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[i.minFilter]),i.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[i.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(i.magFilter===1003||i.minFilter!==1005&&i.minFilter!==1008||i.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(i.anisotropy>1||r.get(i).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(i.anisotropy,a.getMaxAnisotropy())),r.get(i).__currentAnisotropy=i.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),E(n));let i=n.source,a=m.get(i);a===void 0&&(a={},m.set(i,a));let o=se(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},s.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function L(t,i,s){let c=e.TEXTURE_2D;(i.isDataArrayTexture||i.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),i.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,i),u=i.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&i.image instanceof ImageBitmap)){let t=jt.getPrimaries(jt.workingColorSpace),r=i.colorSpace===``?null:jt.getPrimaries(i.colorSpace),a=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,a)}n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment);let t=y(i.image,!1,a.maxTextureSize);t=Ae(i,t);let r=o.convert(i.format,i.colorSpace),p=o.convert(i.type),m=C(i.internalFormat,r,p,i.normalized,i.colorSpace,i.isVideoTexture);me(c,i);let h,g=i.mipmaps,_=i.isVideoTexture!==!0,v=d.__version===void 0||l===!0,S=u.dataReady,E=T(i,t);if(i.isDepthTexture)m=w(i.format===ye,i.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(i.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);i.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),S&&_e(i,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(i.isCompressedTexture){if(i.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let a=0,o=g.length;a<o;a++)if(h=g[a],i.format!==1023){if(r!==null){if(_){if(S){if(i.layerUpdates.size>0){let t=Ye(h.width,h.height,i.format,i.type);for(let o of i.layerUpdates){let i=h.data.subarray(o*t/h.data.BYTES_PER_ELEMENT,(o+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,o,h.width,h.height,1,r,i)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,a,m,h.width,h.height,t.depth,0,h.data,0,0)}else kt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?S&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,a,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,a,m,h.width,h.height,t.depth,0,r,p,h.data);i.layerUpdates.size>0&&i.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,a=g.length;t<a;t++)h=g[t],i.format===1023?_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?kt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?S&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(i.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),S){if(i.layerUpdates.size>0){let a=Ye(t.width,t.height,i.format,i.type);for(let o of i.layerUpdates){let i=t.data.subarray(o*a/t.data.BYTES_PER_ELEMENT,(o+1)*a/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,o,t.width,t.height,1,r,p,i)}i.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(i.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),S&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(i.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(i.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),f.add(i),n.onpaint=e=>{let t=e.changedElements;for(let e of f)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=je(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?S&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);i.generateMipmaps=!1}else if(_){if(v){let r=je(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}S&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);b(i)&&i.mipmapsAutoUpdate===!0&&x(c),d.__version=u.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function ve(t,i,s){if(i.image.length!==6)return;let c=he(t,i),l=i.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=jt.getPrimaries(jt.workingColorSpace),r=i.colorSpace===``?null:jt.getPrimaries(i.colorSpace),d=i.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,i.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,i.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,i.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=i.isCompressedTexture||i.image[0].isCompressedTexture,p=i.image[0]&&i.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=y(i.image[e],!0,a.maxCubemapSize):m[e]=p?i.image[e].image:i.image[e],m[e]=Ae(i,m[e]);let h=m[0],g=o.convert(i.format,i.colorSpace),_=o.convert(i.type),v=C(i.internalFormat,g,_,i.normalized,i.colorSpace),S=i.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=T(i,h);me(e.TEXTURE_CUBE_MAP,i);let k;if(i.isDepthTexture){if(v=w(i.format===ye,i.type),E){if(S)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){S&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let a=k[r];i.format===1023?S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,_,a.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,g,_,a.data):g===null?kt(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):S?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,a.width,a.height,g,a.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,a.width,a.height,0,a.data)}}}else{if(k=i.mipmaps,S&&E){k.length>0&&O++;let t=je(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];S?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}b(i)&&i.mipmapsAutoUpdate===!0&&x(e.TEXTURE_CUBE_MAP),u.__version=l.version,i.onUpdate&&i.onUpdate(i)}t.__version=i.version}function R(t,i,a,s,l,u){let d=o.convert(a.format,a.colorSpace),f=o.convert(a.type),p=C(a.internalFormat,d,f,a.normalized,a.colorSpace),m=r.get(i),h=r.get(a);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),B(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,s,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,s,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=w(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;B(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],s=o.convert(a.format,a.colorSpace),l=o.convert(a.type),u=C(a.internalFormat,s,l,a.normalized,a.colorSpace);B(n)?c.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=r.get(i.depthTexture);s.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;s.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):I(i.depthTexture,0);let u=s.__webglTexture,d=Oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)B(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)B(i)?c.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,i){let a=r.get(t);n!==void 0&&R(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)}function z(t){let i=t.texture,a=r.get(t),c=r.get(i);t.addEventListener(`dispose`,A),E(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,s.memory.textures++),u){a.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){a.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)a.__webglFramebuffer[t][n]=e.createFramebuffer()}else a.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){a.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)a.__webglFramebuffer[t]=e.createFramebuffer()}else a.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),s.memory.textures++)}if(t.samples>0&&B(t)===!1){a.__webglMultisampledFramebuffer=e.createFramebuffer(),a.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,a.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];a.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,a.__webglColorRenderbuffer[n]);let i=o.convert(r.format,r.colorSpace),s=o.convert(r.type),c=C(r.internalFormat,i,s,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,a.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(a.__webglDepthRenderbuffer=e.createRenderbuffer(),be(a.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)R(a.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else R(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);b(i)?x(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,o=l.length;i<o;i++){let o=l[i],s=r.get(o),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,s.__webglTexture),me(c,o),R(a.__webglFramebuffer,t,o,e.COLOR_ATTACHMENT0+i,c,0),b(o)&&x(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)R(a.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else R(a.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);b(i)?x(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)}function Te(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(b(a)&&a.mipmapsAutoUpdate===!0){let t=S(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),x(t),n.unbindTexture()}}}let Ee=[];function De(t){if(t.samples>0){if(B(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),l===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&l){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Oe(e){return Math.min(a.maxSamples,e.samples)}function B(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function ke(e){let t=s.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(jt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&kt(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):Ne(`WebGLTextures: Unsupported texture color space:`,n)),t}function je(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=F,this.resetTextureUnits=ae,this.getTextureUnits=P,this.setTextureUnits=oe,this.setTexture2D=I,this.setTexture2DArray=ce,this.setTexture3D=le,this.setTextureCube=ue,this.rebindTextures=Ce,this.setupRenderTarget=z,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=R,this.useMultisampledRTT=B,this.dispose=M}function Ui(e,t){function n(n,r=``){let i,a=jt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Wi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gi=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ki=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new W(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:Wi,fragmentShader:Gi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new I(new A(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qi=class extends e{constructor(e,r){super();let i=this,a=null,o=1,s=null,c=`local-floor`,l=1,u=null,d=null,f=null,p=null,m=null,g=null,_=typeof XRWebGLBinding<`u`,v=new Ki,y={},b=r.getContextAttributes(),x=null,S=null,w=[],T=[],E=new lt,D=null,O=null,k=new h;k.viewport=new Te;let A=new h;A.viewport=new Te;let ee=[k,A],j=new n,te=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new Ae,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new Ae,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new Ae,w[e]=t),t.getHandSpace()};function ne(e){let t=T.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,u||s),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){a.removeEventListener(`select`,ne),a.removeEventListener(`selectstart`,ne),a.removeEventListener(`selectend`,ne),a.removeEventListener(`squeeze`,ne),a.removeEventListener(`squeezestart`,ne),a.removeEventListener(`squeezeend`,ne),a.removeEventListener(`end`,re),a.removeEventListener(`inputsourceschange`,N);for(let e=0;e<w.length;e++){let t=T[e];t!==null&&(T[e]=null,w[e].disconnect(t))}te=null,M=null,v.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),m=null,p=null,f=null,a=null,S=null,F.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(E.width,E.height,!1),O!==null){let e=O.camera;e.fov=O.fov,e.zoom=O.zoom,e.updateProjectionMatrix(),O=null}i.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){o=e,i.isPresenting===!0&&kt(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){c=e,i.isPresenting===!0&&kt(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return u||s},this.setReferenceSpace=function(e){u=e},this.getBaseLayer=function(){return p===null?m:p},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(a,r)),f},this.getFrame=function(){return g},this.getSession=function(){return a},this.setSession=async function(n){if(a=n,a!==null){if(x=e.getRenderTarget(),a.addEventListener(`select`,ne),a.addEventListener(`selectstart`,ne),a.addEventListener(`selectend`,ne),a.addEventListener(`squeeze`,ne),a.addEventListener(`squeezestart`,ne),a.addEventListener(`squeezeend`,ne),a.addEventListener(`end`,re),a.addEventListener(`inputsourceschange`,N),b.xrCompatible!==!0&&await r.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(E),_&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,i=null,s=null;b.depth&&(s=b.stencil?r.DEPTH24_STENCIL8:r.DEPTH_COMPONENT24,n=b.stencil?ye:C,i=b.stencil?xe:t);let c={colorFormat:r.RGBA8,depthFormat:s,scaleFactor:o};f=this.getBinding(),p=f.createProjectionLayer(c),a.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),S=new ft(p.textureWidth,p.textureHeight,{format:st,type:R,depthTexture:new ve(p.textureWidth,p.textureHeight,i,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let t={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:o};m=new XRWebGLLayer(a,r,t),a.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),S=new ft(m.framebufferWidth,m.framebufferHeight,{format:st,type:R,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1,storeMultisampledDepthBuffer:m.ignoreDepthValues===!1,storeMultisampledStencilBuffer:m.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(l),u=null,s=await a.requestReferenceSpace(c),F.setContext(a),F.start(),i.isPresenting=!0,i.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=T.indexOf(n);r>=0&&(T[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=T.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=T.length){T.push(n),r=e;break}else if(T[e]===null){T[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(a===null)return;let t=e.near,n=e.far;v.texture!==null&&(v.depthNear>0&&(t=v.depthNear),v.depthFar>0&&(n=v.depthFar)),j.near=A.near=k.near=t,j.far=A.far=k.far=n,(te!==j.near||M!==j.far)&&(a.updateRenderState({depthNear:j.near,depthFar:j.far}),te=j.near,M=j.far),j.layers.mask=e.layers.mask|6,k.layers.mask=j.layers.mask&-5,A.layers.mask=j.layers.mask&-3;let r=e.parent,i=j.cameras;ie(j,r);for(let e=0;e<i.length;e++)ie(i[e],r);j.projectionMatrix.copy(k.projectionMatrix),j.projectionMatrixInverse.copy(k.projectionMatrixInverse),O===null&&e.isPerspectiveCamera&&(O={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,j,r)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=pe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(p!==null||m!==null)return l},this.setFoveation=function(e){l=e,p!==null&&(p.fixedFoveation=e),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=e)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(j)},this.getCameraTexture=function(e){return y[e]};let P=null;function oe(t,n){if(d=n.getViewerPose(u||s),g=n,d!==null){let t=d.views;m!==null&&(e.setRenderTargetFramebuffer(S,m.framebuffer),e.setRenderTarget(S));let n=!1;t.length!==j.cameras.length&&(j.cameras.length=0,n=!0);for(let r=0;r<t.length;r++){let i=t[r],a=null;if(m!==null)a=m.getViewport(i);else{let t=f.getViewSubImage(p,i);a=t.viewport,r===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let o=ee[r];o===void 0&&(o=new h,o.layers.enable(r),o.viewport=new Te,ee[r]=o),o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(i.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),r===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),n===!0&&j.cameras.push(o)}let r=a.enabledFeatures;if(r&&r.includes(`depth-sensing`)&&a.depthUsage==`gpu-optimized`&&_){f=i.getBinding();let e=f.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&v.init(e,a.renderState)}if(r&&r.includes(`camera-access`)&&_){e.state.unbindTexture(),f=i.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new W,y[n]=e);let t=f.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=T[e],r=w[e];t!==null&&r!==void 0&&r.update(t,n,u||s)}P&&P(t,n),n.detectedPlanes&&i.dispatchEvent({type:`planesdetected`,data:n}),g=null}let F=new qt;F.setAnimationLoop(oe),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},Ji=new Dt,Yi=new B;Yi.set(-1,0,0,0,1,0,0,0,1);function Xi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,K(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ji.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Yi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Zi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?kt(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):kt(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Qi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),$i=null;function ea(){return $i===null&&($i=new at(Qi,16,16,wt,je),$i.name=`DFG_LUT`,$i.minFilter=Re,$i.magFilter=Re,$i.wrapS=O,$i.wrapT=O,$i.generateMipmaps=!1,$i.needsUpdate=!0),$i}var ta=class{constructor(e={}){let{canvas:n=vt(),context:r=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=R}=e;this.isWebGLRenderer=!0;let m;if(r!==null){if(typeof WebGLRenderingContext<`u`&&r instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=r.getContextAttributes().alpha}else m=o;let h=p,g=new Set([T,le,re]),_=new Set([R,t,Qe,xe,Me,ht]),v=new Uint32Array(4),y=new Int32Array(4),b={textures:[],min:[],max:[],resolution:[]},S=null,C=null,w=[],E=[],D=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let O=this,k=!1,A=null,ee=null,j=null,te=null;this._outputColorSpace=x;let M=0,ne=0,N=null,ie=-1,ae=null,oe=new Te,F=new Te,se=null,I=new P(0),ce=0,ue=n.width,de=n.height,fe=1,pe=null,me=null,he=new Te(0,0,ue,de),ge=new Te(0,0,ue,de),_e=!1,L=new ze,ve=new Ee,ye=!1,be=!1,Se=new Dt,Ce=new J,we=new Te,z={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function Oe(){return N===null?fe:1}let B=r;function ke(e,t){return n.getContext(e,t)}let Ae,V,H,U,W,G,Pe,Le,K,Re,q,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in n&&n.setAttribute(`data-engine`,`three.js r187`),n.addEventListener(`webglcontextlost`,nt,!1),n.addEventListener(`webglcontextrestored`,rt,!1),n.addEventListener(`webglcontextcreationerror`,it,!1),B===null){let t=`webgl2`;if(B=ke(t,e),B===null)throw ke(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}$e()}catch(e){throw n.removeEventListener(`webglcontextlost`,nt,!1),n.removeEventListener(`webglcontextrestored`,rt,!1),n.removeEventListener(`webglcontextcreationerror`,it,!1),Ne(`WebGLRenderer: `+e.message),e}function $e(){Ae=new xn(B),Ae.init(),Ye=new Ui(B,Ae),V=new nn(B,Ae,e,Ye),H=new Vi(B,Ae),V.reversedDepthBuffer&&f&&H.buffers.depth.setReversed(!0),ee=B.createFramebuffer(),j=B.createFramebuffer(),te=B.createFramebuffer(),U=new wn(B),W=new xi,G=new Hi(B,Ae,H,W,V,Ye,U),Pe=new bn(O),Le=new Jt(B),Xe=new en(B,Le),K=new Sn(B,Le,U,Xe),Re=new En(B,K,Le,Xe,U),Ke=new Tn(B,V,G),Ue=new rn(W),q=new bi(O,Pe,Ae,V,Xe,Ue),Be=new Xi(O,W),Ve=new Ti,He=new Mi(Ae),Ge=new $t(O,Pe,H,Re,m,c),We=new Bi(O,Re,V),Ze=new Zi(B,U,V,H),qe=new tn(B,Ae,U),Je=new Cn(B,Ae,U),U.programs=q.programs,O.capabilities=V,O.extensions=Ae,O.properties=W,O.renderLists=Ve,O.shadowMap=We,O.state=H,O.info=U}h!==1009&&(D=new On(h,n.width,n.height,s,i,a));let et=new qi(O,B);this.xr=et,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Ae.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return fe},this.setPixelRatio=function(e){e!==void 0&&(fe=e,this.setSize(ue,de,!1))},this.getSize=function(e){return e.set(ue,de)},this.setSize=function(e,t,r=!0){et.isPresenting?kt(`WebGLRenderer: Can't change size while VR device is presenting.`):(ue=e,de=t,n.width=Math.floor(e*fe),n.height=Math.floor(t*fe),r===!0&&(n.style.width=e+`px`,n.style.height=t+`px`),D!==null&&D.setSize(n.width,n.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(ue*fe,de*fe).floor()},this.setDrawingBufferSize=function(e,t,r){ue=e,de=t,fe=r,n.width=Math.floor(e*r),n.height=Math.floor(t*r),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(h===1009)Ne(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){kt(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}D.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(he)},this.setViewport=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),H.viewport(oe.copy(he).multiplyScalar(Oe()).round())},this.getScissor=function(e){return e.copy(ge)},this.setScissor=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),H.scissor(F.copy(ge).multiplyScalar(Oe()).round())},this.getScissorTest=function(){return _e},this.setScissorTest=function(e){H.setScissorTest(_e=e)},this.setOpaqueSort=function(e){pe=e},this.setTransparentSort=function(e){me=e},this.getClearColor=function(e){return e.copy(Ge.getClearColor())},this.setClearColor=function(){Ge.setClearColor(...arguments)},this.getClearAlpha=function(){return Ge.getClearAlpha()},this.setClearAlpha=function(){Ge.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=g.has(t)}if(e){let e=N.texture.type,t=_.has(e),n=Ge.getClearColor(),r=Ge.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(v[0]=i,v[1]=a,v[2]=o,v[3]=r,B.clearBufferuiv(B.COLOR,0,v)):(y[0]=i,y[1]=a,y[2]=o,y[3]=r,B.clearBufferiv(B.COLOR,0,y))}else r|=B.COLOR_BUFFER_BIT}t&&(r|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&B.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),A=e},this.dispose=function(){n.removeEventListener(`webglcontextlost`,nt,!1),n.removeEventListener(`webglcontextrestored`,rt,!1),n.removeEventListener(`webglcontextcreationerror`,it,!1),Ge.dispose(),Ve.dispose(),He.dispose(),G.dispose(),W.dispose(),Pe.dispose(),Re.dispose(),K.dispose(),Xe.dispose(),Ze.dispose(),q.dispose(),et.dispose(),et.removeEventListener(`sessionstart`,dt),et.removeEventListener(`sessionend`,pt),mt.stop()};function nt(e){e.preventDefault(),Fe(`WebGLRenderer: Context Lost.`),k=!0}function rt(){Fe(`WebGLRenderer: Context Restored.`),k=!1;let e=U.autoReset,t=We.enabled,n=We.autoUpdate,r=We.needsUpdate,i=We.type;$e(),U.autoReset=e,We.enabled=t,We.autoUpdate=n,We.needsUpdate=r,We.type=i}function it(e){Ne(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function at(e){let t=e.target;t.removeEventListener(`dispose`,at),ot(t)}function ot(e){st(e),W.remove(e)}function st(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){q.releaseProgram(e)}),e.isShaderMaterial&&q.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=z);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=At(e,t,n,r,i);H.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=K.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Xe.setup(i,r,s,n,c);let h,g=qe;if(c!==null&&(h=Le.get(c),g=Je,g.setIndex(h)),i.isMesh)r.wireframe===!0?(H.setLineWidth(r.wireframeLinewidth*Oe()),g.setMode(B.LINES)):g.setMode(B.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),H.setLineWidth(e*Oe()),i.isLineSegments?g.setMode(B.LINES):i.isLineLoop?g.setMode(B.LINE_LOOP):g.setMode(B.LINE_STRIP)}else i.isPoints?g.setMode(B.POINTS):i.isSprite&&g.setMode(B.TRIANGLES);if(i.isBatchedMesh){if(Ae.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(B,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ct(e,t,n,r){A!==null&&e.isNodeMaterial&&A.setObject(r,e),ye===!0&&Ue.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,wt(e,t,r),e.side=0,e.needsUpdate=!0,wt(e,t,r),e.side=2):wt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),A!==null&&A.renderStart(e,t,n),C=He.get(n),C.init(t),E.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),A!==null&&A.updateLights(C.state.lightsArray),be=this.localClippingEnabled,ye=Ue.init(this.clippingPlanes,be),ye===!0&&Ue.setGlobalState(this.clippingPlanes,t),A!==null&&We.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ct(o,n,t,e),r.add(o)}else ct(i,n,t,e),r.add(i)}}),C=E.pop(),A!==null&&A.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Ae.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let lt=null;function ut(e){lt&&lt(e)}function dt(){mt.stop()}function pt(){mt.start()}let mt=new qt;mt.setAnimationLoop(ut),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){lt=e,et.setAnimationLoop(e),e===null?mt.stop():mt.start()},et.addEventListener(`sessionstart`,dt),et.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){Ne(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(k===!0)return;A!==null&&A.renderStart(e,t);let n=et.enabled===!0&&et.isPresenting===!0,r=D!==null&&(N===null||n)&&D.begin(O,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(t),t=et.getCamera()),e.isScene===!0&&e.onBeforeRender(O,e,t,N),C=He.get(e,E.length),C.init(t),C.state.textureUnits=G.getTextureUnits(),E.push(C),Se.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?ve.setFromArrayCamera(t):L.setFromProjectionMatrix(Se,tt,t.reversedDepth),be=this.localClippingEnabled,ye=Ue.init(this.clippingPlanes,be),S=Ve.get(e,w.length),S.init(),w.push(S),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let e=O.xr.getDepthSensingMesh();e!==null&&gt(e,t,-1/0,O.sortObjects)}gt(e,t,0,O.sortObjects),S.finish(),A!==null&&A.updateLights(C.state.lightsArray),O.sortObjects===!0&&S.sort(pe,me),De=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,De&&Ge.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),ye===!0&&Ue.beginShadows();let i=C.state.shadowsArray;if(We.render(i,e,t),ye===!0&&Ue.endShadows(),(r&&D.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];yt(n,r,e,a)}De&&Ge.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];_t(S,e,n,n.viewport)}}else r.length>0&&yt(n,r,e,t),De&&Ge.render(e),_t(S,e,t)}N!==null&&ne===0&&(G.updateMultisampleRenderTarget(N),G.updateRenderTargetMipmap(N)),r&&D.end(O),e.isScene===!0&&e.onAfterRender(O,e,t),Xe.resetDefaultState(),ie=-1,ae=null,E.pop(),E.length>0?(C=E[E.length-1],G.setTextureUnits(C.state.textureUnits),ye===!0&&Ue.setGlobalState(O.clippingPlanes,C.state.camera)):C=null,w.pop(),S=w.length>0?w[w.length-1]:null,A!==null&&A.renderEnd()};function gt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?ve:L;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Se);let i=Re.update(e),a=e.material;a.visible&&S.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?ve:L;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Re.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(Se)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,we.z,s,t)}}else a.visible&&S.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)gt(i[e],t,n,r)}function _t(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),ye===!0&&Ue.setGlobalState(O.clippingPlanes,n),r&&H.viewport(oe.copy(r)),i.length>0&&bt(i,t,n),a.length>0&&bt(a,t,n),o.length>0&&bt(o,t,n),H.buffers.depth.setTest(!0),H.buffers.depth.setMask(!0),H.buffers.color.setMask(!0),H.setPolygonOffset(!1)}function yt(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[r.id]===void 0){let e=Ae.has(`EXT_color_buffer_half_float`)||Ae.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[r.id]=new ft(1,1,{generateMipmaps:!0,type:e?je:R,minFilter:Ie,samples:Math.max(4,V.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let i=C.state.transmissionRenderTarget[r.id],o=r.viewport||oe;i.setSize(o.z*O.transmissionResolutionScale,o.w*O.transmissionResolutionScale);let s=O.getRenderTarget(),c=O.getActiveCubeFace(),l=O.getActiveMipmapLevel();O.setRenderTarget(i),O.getClearColor(I),ce=O.getClearAlpha(),ce<1&&O.setClearColor(16777215,.5),O.clear(),De&&Ge.render(n);let u=O.toneMapping;O.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),C.setupLightsView(r),ye===!0&&Ue.setGlobalState(O.clippingPlanes,r),bt(e,n,r),G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i),Ae.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,St(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(G.updateMultisampleRenderTarget(i),G.updateRenderTargetMipmap(i))}O.setRenderTarget(s,c,l),O.setClearColor(I,ce),d!==void 0&&(r.viewport=d),O.toneMapping=u}function bt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&St(o,t,n,s,l,c)}}function St(e,t,n,r,i,a){A!==null&&i.isNodeMaterial&&A.setObject(e,i),e.onBeforeRender(O,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(O,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,O.renderBufferDirect(n,t,r,i,e,a),i.side=2):O.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(O,t,n,r,i,a)}function Ct(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function wt(e,t,n){t.isScene!==!0&&(t=z);let r=W.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=q.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=q.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Pe.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,at),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=q.getUniforms(e),A!==null&&e.isNodeMaterial&&A.build(e,n,s),e.onBeforeCompile(s,O),d=q.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ue.uniform),Ot(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Ct(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Tt(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=wt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Et(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Lr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function At(e,t,n,r,i){t.isScene!==!0&&(t=z),G.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?O.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:jt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Pe.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=O.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=W.get(r),y=C.state.lights;if(ye===!0&&(be===!0||e!==ae)){let t=e===ae&&r.id===ie;Ue.setState(r,e,t)}let x=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?x=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ue.numPlanes||v.numIntersection!==Ue.numIntersection)?x=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Ct(C.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):x=!0:x=!0:(x=!0,v.__version=r.version);let w=v.currentProgram;(x===!0||S===!0)&&(w=S===!0?Tt(r,t,i,s,h):wt(r,t,i),A&&r.isNodeMaterial&&A.onUpdateProgram(r,w,v));let T=!1,E=!1,D=!1,k=w.getUniforms(),ee=v.uniforms;if(H.useProgram(w.program)&&(T=!0,E=!0,D=!0),r.id!==ie&&(ie=r.id,E=!0),T||ae!==e){H.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(B,`projectionMatrix`,e.projectionMatrix),k.setValue(B,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(B,Ce.setFromMatrixPosition(e.matrixWorld)),V.logarithmicDepthBuffer&&k.setValue(B,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(B,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&k.setValue(B,`sunShadowMap`,y.state.sunShadowMap,G),y.state.directionalShadowMap.length>0&&k.setValue(B,`directionalShadowMap`,y.state.directionalShadowMap,G),y.state.spotShadowMap.length>0&&k.setValue(B,`spotShadowMap`,y.state.spotShadowMap,G),y.state.pointShadowMap.length>0&&k.setValue(B,`pointShadowMap`,y.state.pointShadowMap,G)),i.isSkinnedMesh){k.setOptional(B,i,`bindMatrix`),k.setOptional(B,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(B,`boneTexture`,e.boneTexture,G))}i.isBatchedMesh&&(k.setOptional(B,i,`batchingTexture`),k.setValue(B,`batchingTexture`,i._matricesTexture,G),k.setOptional(B,i,`batchingIdTexture`),k.setValue(B,`batchingIdTexture`,i._indirectTexture,G),k.setOptional(B,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(B,`batchingColorTexture`,i._colorsTexture,G));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Ke.update(i,n,w),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,k.setValue(B,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(ee.envMapIntensity.value=t.environmentIntensity),ee.dfgLUT!==void 0&&(ee.dfgLUT.value=ea()),E){if(k.setValue(B,`toneMappingExposure`,O.toneMappingExposure),v.needsLights&&Mt(ee,D),a&&r.fog===!0&&Be.refreshFogUniforms(ee,a),Be.refreshMaterialUniforms(ee,r,fe,de,C.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=b,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;ee.probesSH.value=e.textures,ee.probesMin.value=e.min,ee.probesMax.value=e.max,ee.probesResolution.value=e.resolution}Lr.upload(B,Et(v),ee,G)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Lr.upload(B,Et(v),ee,G),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(B,`center`,i.center),k.setValue(B,`modelViewMatrix`,i.modelViewMatrix),k.setValue(B,`normalMatrix`,i.normalMatrix),k.setValue(B,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ze.update(n,w),Ze.bind(n,w)}}return w}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return ne},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,M=t,ne=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){H.bindFramebuffer(B.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),F.copy(e.scissor),se=e.scissorTest,H.viewport(oe),H.scissor(F),H.setScissorTest(se),ie=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),F.copy(e.scissor),se=e.scissorTest}else oe.copy(he).multiplyScalar(fe).floor(),F.copy(ge).multiplyScalar(fe).floor(),se=_e;if(n!==0&&(r=ee),H.bindFramebuffer(B.FRAMEBUFFER,r)&&H.drawBuffers(e,r),H.viewport(oe),H.scissor(F),H.setScissorTest(se),i){let r=W.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function Pt(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=V.textureFormatReadable(e.format),t.__typeReadable=V.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){Ne(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){H.bindFramebuffer(B.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){Ne(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){Ne(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&B.readPixels(t,n,r,i,Ye.convert(c),Ye.convert(l),a)}finally{let e=N===null?null:W.get(N).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){H.bindFramebuffer(B.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.bufferData(B.PIXEL_PACK_BUFFER,a.byteLength,B.STREAM_READ),B.readPixels(t,n,r,i,Ye.convert(l),Ye.convert(u),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let p=N===null?null:W.get(N).__webglFramebuffer;H.bindFramebuffer(B.FRAMEBUFFER,p);let m=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xt(B,m,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,f),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,a),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(f),B.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;G.setTexture2D(e,0),B.copyTexSubImage2D(B.TEXTURE_2D,n,0,0,o,s,i,a),H.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Ye.convert(t.format),_=Ye.convert(t.type),v;t.isData3DTexture?(G.setTexture3D(t,0),v=B.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(G.setTexture2DArray(t,0),v=B.TEXTURE_2D_ARRAY):(G.setTexture2D(t,0),v=B.TEXTURE_2D),H.activeTexture(B.TEXTURE0),H.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,t.flipY),H.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),H.pixelStorei(B.UNPACK_ALIGNMENT,t.unpackAlignment);let y=H.getParameter(B.UNPACK_ROW_LENGTH),b=H.getParameter(B.UNPACK_IMAGE_HEIGHT),x=H.getParameter(B.UNPACK_SKIP_PIXELS),S=H.getParameter(B.UNPACK_SKIP_ROWS),C=H.getParameter(B.UNPACK_SKIP_IMAGES);H.pixelStorei(B.UNPACK_ROW_LENGTH,h.width),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,h.height),H.pixelStorei(B.UNPACK_SKIP_PIXELS,l),H.pixelStorei(B.UNPACK_SKIP_ROWS,u),H.pixelStorei(B.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);H.bindFramebuffer(B.READ_FRAMEBUFFER,h.__webglFramebuffer),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.DEPTH_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);H.bindFramebuffer(B.READ_FRAMEBUFFER,j),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,te);for(let e=0;e<c;e++)w?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,n.__webglTexture,i),T?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,r.__webglTexture,a),i===0?T?B.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):B.copyTexSubImage2D(v,a,f,p,l,u,o,s):B.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,B.COLOR_BUFFER_BIT,B.NEAREST);H.bindFramebuffer(B.READ_FRAMEBUFFER,null),H.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?B.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):B.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):B.texSubImage2D(B.TEXTURE_2D,a,f,p,o,s,g,_,h);H.pixelStorei(B.UNPACK_ROW_LENGTH,y),H.pixelStorei(B.UNPACK_IMAGE_HEIGHT,b),H.pixelStorei(B.UNPACK_SKIP_PIXELS,x),H.pixelStorei(B.UNPACK_SKIP_ROWS,S),H.pixelStorei(B.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&B.generateMipmap(v),H.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&G.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),H.unbindTexture()},this.resetState=function(){M=0,ne=0,N=null,H.reset(),Xe.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}},na=Kt({APRON_D0:()=>ra,APRON_D1:()=>ia,BOARD_D:()=>aa,EAVE_D:()=>oa,FACE_D:()=>sa,ROW_S0:()=>ca,ROW_S1:()=>96,apron:()=>ya,bay:()=>pa,boardStations:()=>ua,eave:()=>_a,eavesLamps:()=>Ta,row:()=>ma,segments:()=>da,slope:()=>ha,soffit:()=>ga,speedBars:()=>Sa,speedBoard:()=>wa,wallCaps:()=>va,wallD:()=>fa}),ra=s.asphalt+.08,ia=s.garage-.1,aa=s.asphalt+.55,oa=s.asphalt+.22,sa=s.garage,ca=-112,la=32;function ua(e){let t=e.pit;return[t.laneStart+16,t.laneEnd-22]}function da(e,t,n,r){if(t>e)for(let i=e;i<t-.02;i+=n)r(i,Math.min(i+n,t))}function fa(e,t){let n=e.length,r=(t%n+n)%n,i=Math.floor(r/e.ds)%e.n;return!(e.pitWall[i]>0)||e.pitWallH[i]<.72?0:e.pitWall[i]+.21}function pa(e,t){let n=e.length;return(e.boxU(t)%n+n)%n}function ma(e){let t=e.track;return{T:t,id:e.id,at:e.at,mark:e.mark,props:e.props,hi:e.hi,facade:e.facade,put(e,n,r,i,a,o,s,c,l=0){let u=t.at(n,r);e.box(u.x,u.y+i,u.z,a,o,s,t.thetaAt(n),c,l)}}}function ha(e,t,n,r,i,a,o,s,c,l){da(r,i,12,(r,i)=>{let u=n(r,t.halfAt(r)+a,o),d=n(i,t.halfAt(i)+a,o),f=n(i,t.halfAt(i)+s,c),p=n(r,t.halfAt(r)+s,c);e.quad(u,d,f,p,l)})}function ga(e,t,n,r,i,a,o,s,c,l){da(r,i,12,(r,i)=>{let u=n(r,t.halfAt(r)+a,o),d=n(i,t.halfAt(i)+a,o),f=n(i,t.halfAt(i)+s,c),p=n(r,t.halfAt(r)+s,c);e.quad(u,p,f,d,l)})}function _a(e,t,n,r,i,a,o,s=.32){da(n,r,12,(n,r)=>{let c=(n+r)/2;e.put(t,c,e.T.halfAt(c)+i,a,.16,s,r-n-.06,o)})}function va(e,t,n,r,i,a=.32){let o=e.T.pit;da(o.laneStart+22,o.laneEnd-34,10,(o,s)=>{let c=(o+s)/2,l=fa(e.T,c);l&&e.put(t,c,l,i,a,r,s-o-.1,n,la)})}function ya(e,t,n=null){let r=e.T.pit,i=.068;da(r.laneStart+10,r.laneEnd-10,14,(r,a)=>{let o=e.T.halfAt(r),s=e.T.halfAt(a);e.mark.quad(e.at(r,o+ra,i),e.at(a,s+ra,i),e.at(a,s+ia,i),e.at(r,o+ia,i),t),n!=null&&e.mark.quad(e.at(r,o+ra,.07400000000000001),e.at(a,s+ra,.07400000000000001),e.at(a,s+ra+.42,.07400000000000001),e.at(r,o+ra+.42,.07400000000000001),n)})}var ba=15120924,xa=14474454;function Sa(e,t){for(let n=0;n<4;n++){let r=t-2.4+n*1.02,i=e.T.halfAt(r),a=i+s.wall+s.wallThick+.55,o=i+s.lane+2.95;e.mark.quad(e.at(r,a,.074),e.at(r+.4,a,.074),e.at(r+.4,o,.074),e.at(r,o,.074),n===0?ba:xa)}}function Ca(e,t,n,r,i,a,o){let s=.32,c=.56,l=.065,u=.035,d=o===8?[`t`,`m`,`b`,`l`,`r`]:[`t`,`b`,`l`,`r`];for(let o of d)o===`t`?e.put(t,n,r,i+c/2-l/2,u,l,s,a):o===`m`?e.put(t,n,r,i,u,l,s*.82,a):o===`b`?e.put(t,n,r,i-c/2+l/2,u,l,s,a):o===`l`?e.put(t,n+s/2-l/2,r,i,u,c,l,a):e.put(t,n-s/2+l/2,r,i,u,c,l,a)}function wa(e,t,n){let r=e.T.halfAt(t)+aa;e.props.surface(n.metal??0,n.rough??.72),e.put(e.props,t,r,.62,.16,1.24,.16,n.post),e.put(e.props,t,r+.06,1.58,.06,1.62,1.28,n.rim),e.put(e.props,t,r-.02,1.58,.05,1.4,1.08,n.plate),e.props.surface(),e.hi&&(Ca(e,e.hi,t-.24,r-.09,1.6,n.ink,8),Ca(e,e.hi,t+.24,r-.09,1.6,n.ink,0))}function Ta(e,t,n,r,i){da(t,n,16,(t,n)=>{let a=(t+n)/2,o=e.T.halfAt(a)+oa+1.13;e.put(e.hi,a,o,r,.32,.1,.32,2366486),e.put(e.hi,a,o,r-.12,.18,.08,.18,i)})}var Ea=Kt({dressPit:()=>ja,paintPitLane:()=>ka}),Da={highpine:{roof:4074012,soffit:2759700,fascia:4861988,snow:16251903,apron:13687526,lip:15660024,rail:3811356,band:9117214,snowLift:.16,pine:1862456,sign:{post:4074012,rim:1447964,plate:15779914,ink:1316380,metal:0,rough:.74}},larchwood:{roof:12878922,soffit:9067058,fascia:14725226,snow:16054524,apron:14870510,lip:16251903,rail:9067058,band:15122778,snowLift:.06,pine:3050054,sign:{post:12878922,rim:3811868,plate:16177002,ink:2365454,metal:0,rough:.7}}};function Oa(e){return Da[e]||Da.highpine}function ka(e){let t=ma(e),n=Oa(t.id);ya(t,n.apron,n.lip);for(let e of ua(t.T))Sa(t,e)}function Aa(e,t,n){let r=e.T.halfAt(t)+sa-1.25;e.put(e.hi,t,r,.45,.16,.9,.16,4864040),e.put(e.hi,t,r,1.55,1.25,1.15,1.25,n),e.put(e.hi,t,r,2.45,.9,1,.9,n),e.put(e.hi,t,r,3.25,.5,.8,.5,n),e.put(e.hi,t,r,.2,1.55,.16,1.55,16251903,32)}function ja(e){let t=ma(e),n=Oa(t.id),r=n.snowLift;t.facade.surface(0,.86),ha(t.facade,t.T,t.at,ca,96,sa+1.05,10.12,oa,5.82,n.roof),ga(t.facade,t.T,t.at,ca,96,sa+1.05,9.96,oa,5.66,n.soffit),t.facade.surface(),t.props.surface(0,.62),ha(t.props,t.T,t.at,ca,96,sa+.75,10.26+r,oa+.42,6.06+r,n.snow),t.props.surface(0,.84),_a(t,t.props,ca,96,oa,5.62,n.fascia,.38),_a(t,t.props,ca,96,oa,5.28,n.band,.1),va(t,t.props,n.rail,.12,.97),t.props.surface(0,.55),va(t,t.props,n.snow,.07,1.08,.4),t.props.surface();for(let e of ua(t.T))wa(t,e,n.sign);if(!t.hi)t.props.surface(),t.facade.surface();else{Ta(t,ca,96,5.15,16769696);for(let e=0;e<9;e++){let r=pa(t.T,e)+8,i=t.T.halfAt(r)+sa+.26;t.put(t.hi,r-.42,i,2.25,.08,1.7,.5,n.fascia),t.put(t.hi,r+.42,i,2.25,.08,1.7,.5,n.band)}for(let e=0;e<10;e++){let r=pa(t.T,e);t.put(t.hi,r,t.T.halfAt(r)+oa+.98,6.42,.26,.2,.85,n.band)}Aa(t,-100,n.pine),Aa(t,92,n.pine),t.props.surface(),t.facade.surface(),t.hi.surface()}}var Ma=2.55,Na=1.45,Pa=s.wall-.25-Na/2;function Fa(e){return{pit:e+Pa,outer:-(e+Ma)}}var Ia=1447964,La=9344156,Ra=1842724,za=15845792,Ba=14999766,Va=12851732,Ha=[{low:`tyres`,hi:[`fuel`,`cart`]},{low:`fuel`,hi:[`screen`,`lolly`]},{low:`screen`,hi:[`tyres`,`board`]},{low:`cart`,hi:[`fuel`,`lolly`]},{low:`lolly`,hi:[`tyres`,`screen`]},{low:`board`,hi:[`cart`,`fuel`]},{low:`tyres`,hi:[`screen`,`cart`]},{low:`fuel`,hi:[`lolly`,`board`]},{low:`screen`,hi:[`tyres`,`lolly`]},{low:`cart`,hi:[`fuel`,`board`]}];function Ua(e,t){let n=Math.min(255,Math.round((e>>16&255)*t)),r=Math.min(255,Math.round((e>>8&255)*t)),i=Math.min(255,Math.round((e&255)*t));return n<<16|r<<8|i}function Wa(e,t,n,r,i,a,o,s,c,l){let u=t.at(n,r);e.box(u.x,u.y+i,u.z,a,o,s,c,l)}var Ga={tyres(e,t){for(let n=0;n<4;n++)e(0,0,.22+n*.34,.92,.3,.92,n&1?t:Ia)},fuel(e,t,n){e(0,0,.42,.62,.84,.62,t),e(0,0,.9,.5,.1,.5,n),e(.05,0,1.45,.12,1.2,.12,La),e(-.28,0,1.95,.7,.08,.1,La)},screen(e,t,n){e(0,0,.65,.1,1.3,.1,Ra),e(0,0,1.45,.08,.78,1.25,t),e(0,0,1.45,.05,.52,.95,1054236),e(0,0,1.78,.04,.07,.7,n)},cart(e,t,n){e(0,0,.52,.7,.64,1.05,t),e(0,0,.88,.76,.08,1.12,n),e(0,0,.42,.66,.08,.95,Ba),e(-.32,0,.18,.26,.26,.2,Ia),e(.32,0,.18,.26,.26,.2,Ia)},lolly(e,t,n){e(0,0,.45,.32,.9,.28,Ra),e(0,0,1.12,.52,.64,.3,t),e(.26,0,1.15,.14,.5,.16,n),e(-.26,0,1.15,.14,.5,.16,n),e(0,0,1.68,.26,.26,.26,za),e(0,0,1.05,.08,1.35,.08,La),e(0,0,1.78,.62,.62,.08,Va),e(0,0,1.78,.36,.36,.05,n)},board(e,t,n){e(0,0,1.1,.08,1.9,1.35,t),e(0,0,1.55,.05,.28,1.2,n),e(0,0,.85,.04,.4,.48,Ba),e(-.55,0,.12,.1,.24,.1,Ra),e(.55,0,.12,.1,.24,.1,Ra)}};function Ka(e,t,n,r,i,a,o,s){let c=Ga[a];if(!c)throw Error(`unknown pit prop `+a);c((a,o,s,c,l,u,d)=>Wa(e,t,n+a,r+o,s,c,l,u,i,d),o,s)}function qa({props:e,hi:t,track:n,s:r,yaw:i,face:a,hw:o,team:c,index:l,door:u}){let d=c.c1,f=c.c2,p=Ua(d,.86),m=Ha[l%Ha.length];e.surface&&e.surface(),t?.surface&&t.surface();let h=a-.15;Wa(e,n,r,h,1.9,.4,3.8,11.5,i,u),Wa(e,n,r,h-.26,1.85,.1,3.05,10.2,i,p);let g=.85+l%3*.8;Wa(e,n,r,h-.34,g,.06,.3,10.2,i,f),Wa(e,n,r+(l%2==0?-4.4:4.4),h-.34,1.85,.06,2.4,.32,i,f);let _=l%4,v=4.35;_===0?(Wa(e,n,r,h,4.2,.5,.9,11.5,i,d),Wa(e,n,r,h,4.75,.55,.26,11.5,i,f)):_===1?(Wa(e,n,r-3.8,h,v,.5,.95,3.5,i,d),Wa(e,n,r,h,v,.5,.95,3.5,i,f),Wa(e,n,r+3.8,h,v,.5,.95,3.5,i,d)):_===2?(Wa(e,n,r,h,v,.5,.95,11.5,i,f),Wa(e,n,r,h-.08,v,.16,.5,4,i,d)):(Wa(e,n,r,h,v,.5,.95,7.8,i,d),Wa(e,n,r-4.8,h,v,.5,.95,1.7,i,f),Wa(e,n,r+4.8,h,v,.5,.95,1.7,i,f));let y=o+s.garage-1.85;Ka(e,n,r+2.5,y,i,m.low,p,f),t&&(Ka(t,n,r-3.2,y,i,m.hi[0],p,f),Ka(t,n,r+5.6,y,i,m.hi[1],p,f))}function Ja(e,t,n,r,i){let a=n.length,o=(n.boxU(r)%a+a)%a,c=n.halfAt(o),l=.058,u=(n,r,i,a,o)=>{if(i<n){let e=n;n=i,i=e}if(a<r){let e=r;r=a,a=e}e.quad(t(n,r,l),t(i,r,l),t(i,a,l),t(n,a,l),o)},d=c+s.box-1.25,f=c+s.box+1.25;u(o-4.9,d,o+4.9,d+.2,i),u(o-4.9,f-.2,o+4.9,f,i),u(o-4.9,d,o-4.7,f,Ba),u(o+4.7,d,o+4.9,f,Ba);let p=r%4,m=(d+f)/2;if(p===0)u(o-3.4,m-.14,o+3.4,m+.14,Ba);else if(p===1)for(let e of[-2.1,0,2.1])u(o+e-.26,d+.4,o+e+.26,f-.4,e===0?i:Ba);else p===2?(u(o-4.4,d+.38,o-2.5,m-.08,i),u(o+2.5,m+.08,o+4.4,f-.38,Ba)):(u(o-4,m-.5,o+4,m-.26,Ba),u(o-4,m+.26,o+4,m+.5,i))}var Ya=[`tyre`,`tyre`,`tyre`,`tyre`,`jack`,`jack`,`lolly`];function Xa(e,t,n){let r=n===`jack`?t:e,i=n===`jack`?e:t,a=n===`lolly`?t:16053492;return Et([V(Ze,0,.45,0,2237741,0,.55,.9,.35),V(Ze,0,1.15,0,r,0,.7,.8,.4),V(Ze,.45,1.2,0,i,0,.2,.7,.25),V(Ze,-.45,1.2,0,i,0,.2,.7,.25),V(Ze,0,1.85,0,a,0,.5,.45,.5)])}function Za(e,t){return Et([V(Ze,0,1.4,0,5593702,0,.3,2.8,.3),V(Ze,0,2.9,0,e,0,1.4,1.4,.1),V(Ze,0,2.9,.04,t,0,.95,.95,.06),V(Ze,0,2.9,.08,16053492,0,.55,.55,.04)])}var Qa=Kt({apronD:()=>co,apronSpots:()=>lo,carClears:()=>ro,limiterSpots:()=>uo,placeSpots:()=>mo,putBox:()=>po,railSpot:()=>fo,speedBoardSpots:()=>so,speedLimitKmh:()=>io,withFrame:()=>ho}),$a=1.45,eo=Na/2+.2;function to(e,t){let n=e.length,r=(t%n+n)%n;return r>n*.5&&(r-=n),r}function no(e,t){let n=to(e,t),r=e.pit;return n>=r.entry&&n<=r.laneStart+12||n>=r.laneEnd-12&&n<=r.exit+4}function ro(e,t,n,r,i){let a=t-i*.5,o=t+i*.5,c=n-r*.5,l=n+r*.5,u=(e,t,n,r)=>t>n&&e<r;for(let t=0;t<=4;t++){let n=a+(o-a)*(t/4),r=e.halfAt(n),d=r+s.lane,f=r+s.box;if(u(c,l,d-$a,d+$a)||u(c,l,f-$a,f+$a)||u(c,l,-r-$a,r+.25)||no(e,n)&&u(c,l,r+.2,d+$a))return!1;let p=Math.abs(to(e,n)),m=r+Pa;if(p<1.4+i*.5&&u(c,l,m-eo,m+eo))return!1}return!0}function io(e){return Math.round(e.pit.speed*3.6/10)*10}var ao={0:[`t`,`b`,`ul`,`ur`,`ll`,`lr`],6:[`t`,`m`,`b`,`ul`,`ll`,`lr`],8:[`t`,`m`,`b`,`ul`,`ur`,`ll`,`lr`]};function oo(e,t,n,r){switch(e){case`t`:return{ds:0,dy:n/2-r/2,l:t,h:r};case`m`:return{ds:0,dy:0,l:t*.92,h:r};case`b`:return{ds:0,dy:-(n/2-r/2),l:t,h:r};case`ul`:return{ds:-(t/2-r/2),dy:n/4,l:r,h:n/2};case`ur`:return{ds:t/2-r/2,dy:n/4,l:r,h:n/2};case`ll`:return{ds:-(t/2-r/2),dy:-n/4,l:r,h:n/2};case`lr`:return{ds:t/2-r/2,dy:-n/4,l:r,h:n/2};default:throw Error(`unknown pit-board stroke `+e)}}function so(e,t){let n=io(e),r=Math.floor(n/10)%10,i=n%10,a=[],o=(n,o)=>{let c=e.halfAt(n)+s.wall+s.wallThick+.08,l=(e,t,r,i,s,l,u)=>a.push({mesh:o,s:n+e,d:c+t,y:1.36+r,w:i,h:s,l,col:u});l(0,0,0,.07,.8,1.08,t.board),l(0,.04,.37,.02,.06,1.08,t.rim),l(0,.04,-.37,.02,.06,1.08,t.rim),l(-.51,.04,0,.02,.74,.06,t.rim),l(.51,.04,0,.02,.74,.06,t.rim);let u=(e,n)=>{let r=ao[e]||[`t`,`b`];for(let e of r){let r=oo(e,.26,.48,.055);l(n+r.ds,.055,r.dy,.02,r.h,r.l,t.ink)}};u(r,-.18),u(i,.18)};return o(e.pit.laneStart+26,`prop`),o(e.pit.laneEnd-36,`hi`),a}function co(e,t,n){return e.halfAt(t)+s.garage-n}function lo(e,t,n){let r=e.halfAt(10);return[{mesh:`facade`,s:10,d:r+s.box+2.8,y:.07,w:1.4,h:.02,l:148,col:t,paint:!0,skip:32},{mesh:`facade`,s:10,d:r+s.garage-2.2,y:.07,w:1.6,h:.02,l:148,col:n,paint:!0,skip:32}]}function uo(e,t,n){let r=e.pit.laneStart+22,i=e.halfAt(r)+s.lane,a=(e,t)=>({mesh:`prop`,s:r+e,d:i,y:.064,w:5.2,h:.012,l:.36,col:t,paint:!0,skip:32});return[a(0,t),a(.72,n)]}function fo(e,t){return{mesh:`facade`,s:-1,d:e.halfAt(-1)+s.wall+s.wallThick*.5,y:.98,w:.1,h:.12,l:116,col:t}}function po(e,t){let{s:n,d:r,y:i,w:a,h:o,l:s,col:c,paint:l,skip:u=0,mesh:d}=t;if(!l&&i-o*.5<2.45&&!ro(e.track,n,r,a,s))return!1;let f=d===`hi`?e.hi:d===`prop`?e.props:e.facade;if(!f)return!1;let p=e.track.at(n,r);return f.box(p.x,p.y+i,p.z,a,o,s,e.yaw,c,u),!0}function mo(e,t){for(let n of t)po(e,n)}function ho(e){if(e.LB&&e.Lp)return e;let t=e.track,n=e.yaw,r=e.face,i=t.at(-10,r+9),a=t.at(-10,r),o=Math.hypot(a.x-i.x,a.z-i.z)||1,s=(a.x-i.x)/o,c=(a.z-i.z)/o,l=Math.sin(n),u=Math.cos(n),d=(e,t,n)=>[i.x+s*e+l*n,i.y+t,i.z+c*e+u*n],f=(e,t,r,i,a,o,s,c,l)=>{let u=d(t,r,i);e.box(u[0],u[1],u[2],a,o,s,n,c,l)};return{...e,Lp:d,LB:f}}var go=[{name:`Ember Works`,tag:`EMB`,c1:15222570,c2:16765514},{name:`Tidewater Speed`,tag:`TDW`,c1:1937361,c2:16777215},{name:`Quartz Engineering`,tag:`QRZ`,c1:11036912,c2:2763328},{name:`Halcyon Motorsport`,tag:`HLC`,c1:15909424,c2:2236962},{name:`Nimbus Racing`,tag:`NMB`,c1:15263984,c2:3368652},{name:`Copperhead Works`,tag:`CPR`,c1:13201966,c2:1776411},{name:`Zephyr Dynamics`,tag:`ZPH`,c1:3720330,c2:15790320},{name:`Obsidian Racing`,tag:`OBS`,c1:2763318,c2:15747724},{name:`Lumen Speed Co.`,tag:`LMN`,c1:15755936,c2:16773792},{name:`Verdant Works`,tag:`VRD`,c1:3050301,c2:12576842}],_o=Kt({bayList:()=>vo,gapFs:()=>yo});function vo(e){let t=e.track,n=e.yaw,r=t.at(-10,e.face+9),i=Math.sin(n),a=Math.cos(n);return go.map((n,o)=>{let s=t.boxU(o),c=t.at(s,e.face);return{team:n,index:o,s,f:(c.x-r.x)*i+(c.z-r.z)*a}})}function yo(e){let t=vo(e).map(e=>e.f).sort((e,t)=>e-t),n=[];for(let e=0;e+1<t.length;e++)n.push((t[e]+t[e+1])/2);return n.unshift(t[0]-8),n.push(t[t.length-1]+8),n}var bo=Kt({capitalSpots:()=>ko,dressPit:()=>Fo}),xo=16052454,So=16447472,Co=2896960,wo=2375788,To=14181004,Eo=15252556,Do=[wo,So,To,Eo,2911050,9056328],Oo={board:xo,ink:wo,rim:Eo};function ko(e){return[fo(e,13616820),...so(e,Oo),...uo(e,Eo,wo)]}function Ao(e){for(let t of yo(e))e.LB(e.facade,10.02,2.35,t,.62,4.3,.62,xo),e.LB(e.hi,10.02,4.62,t,.86,.22,.86,So);e.LB(e.facade,10.02,4.78,0,.78,.32,204,So),e.LB(e.facade,10.02,4.96,0,.5,.08,204,Eo)}function jo(e){e.LB(e.facade,3.6,10.52,56,7.4,1.2,9.2,xo),e.LB(e.facade,3.6,11.32,56,4.6,.5,5.6,So),e.LB(e.facade,3.6,11.72,56,2,.32,2.4,To)}function Mo(e){for(let[t,n]of[-86,-64,36,58,80,100].entries())e.LB(e.facade,2.2,12.1,n,.12,4.4,.12,Co),e.LB(e.facade,2.28,13.55,n+.95,.05,1.15,1.7,Do[t%Do.length])}function No(e){for(let t of yo(e))e.LB(e.hi,10.85,.42,t,.62,.55,.62,xo),e.LB(e.hi,10.85,.95,t,.48,.55,.48,16165062)}function Po(e,t,n){let r=9.6,i=3.5,a=11.1;e.LB(e.hi,r,i/2,t-a/2,.1,i,.12,n),e.LB(e.hi,r,i/2,t+a/2,.1,i,.12,n),e.LB(e.hi,r,3.52,t,.1,.12,a,n)}function Fo(e){e=ho(e),e.facade.surface(),e.hi.surface(),e.props.surface(),mo(e,ko(e.track)),Ao(e),jo(e),e.LB(e.facade,11.8,4.5,0,.1,.1,204,wo),e.LB(e.hi,11.9,4.68,0,.06,.06,204,To);for(let t of vo(e))Po(e,t.f,t.index%2?wo:To);e.id===`petalstone`?No(e):Mo(e)}var Io=Kt({dressPit:()=>Go,paintPitLane:()=>Ho}),Lo={citadel:{lip:12963028,stripe:9251362,apron:9341570,lipStain:6051922},millpond:{lip:16250094,stripe:3107663,apron:10727072,lipStain:7178868},torii:{lip:13777708,stripe:1708558,apron:12892328,lipStain:9060408}},Ro={post:10133931,rim:12851732,plate:16052714,ink:1316380,metal:.55,rough:.38},zo=14146530,Bo=16770984;function Vo(e){return Lo[e]||Lo.citadel}function Ho(e){let t=ma(e),n=Vo(t.id);ya(t,n.apron,n.lipStain);for(let e of ua(t.T))Sa(t,e)}function Uo(e,t){let n=fa(e.T,t);if(!n)return;let r=e.T.halfAt(t)+s.garage-.85,i=(n+r)/2;e.props.surface(.62,.34),e.put(e.hi,t,n,3.3,.2,4.7,.2,zo),e.put(e.hi,t,r,2.85,.24,5.7,.24,3817544),e.put(e.hi,t,i,5.55,r-n,.16,.28,zo),e.props.surface();let a=e.T.halfAt(t);e.put(e.hi,t,a+s.lane,5.34,.5,.12,.26,Bo),e.put(e.hi,t,a+s.box,5.34,.5,.12,.26,Bo)}function Wo(e,t){let n=e.T.halfAt(t),r=n+sa-1.45,i=n+sa-.15,a=(r+i)/2,o=i-r+.35;e.put(e.hi,t,r,2.15,.2,4.3,.2,13777708),e.put(e.hi,t,i,2.15,.2,4.3,.2,13777708),e.put(e.hi,t,a,4.12,o,.26,.34,1708558),e.put(e.hi,t,a,4.48,o+.3,.14,.46,13777708)}function Go(e){let t=ma(e),n=Vo(t.id);t.props.surface(.7,.32),_a(t,t.props,ca,96,oa+.06,5.28,n.lip,.3),t.props.surface(),t.props.surface(.65,.36),va(t,t.props,14015459,.1,.96),t.props.surface(),va(t,t.props,n.stripe,.04,1.05,.36);for(let e of ua(t.T))wa(t,e,Ro);if(t.id===`citadel`)for(let e of[-114,94]){let n=t.T.halfAt(e)+sa+.2;t.put(t.facade,e,n,3.15,.55,6.3,1.25,8222572),t.put(t.facade,e,n+.15,6.4,.75,.4,1.55,6051406)}if(!t.hi)t.props.surface(),t.facade.surface();else{for(let e of[-52,28,76])Uo(t,e);Ta(t,ca,96,4.85,Bo);for(let e=0;e<go.length;e++){let n=pa(t.T,e),r=fa(t.T,n);if(!r)continue;let i=go[e];t.put(t.hi,n,r+.24,1.45,.07,.58,1.9,i.c1),t.put(t.hi,n,r+.28,1.64,.035,.14,1.55,i.c2);let a=t.T.halfAt(n)+sa-.75;t.put(t.hi,n,a,.48,.42,.96,2.2,2895928),t.put(t.hi,n+.7,a-.05,1.05,.28,.22,.45,i.c1)}t.id===`millpond`&&da(-80,80,16,e=>{let n=e+8;if(Math.abs(n)<8)return;let r=t.T.halfAt(n)+s.asphalt+.35;t.put(t.hi,n,r,.55,.14,1.1,.14,16250094),t.put(t.hi,n,r,.95,.18,.1,.18,3107663)}),t.id===`torii`&&(Wo(t,-96),Wo(t,100),_a(t,t.hi,ca,96,oa+.2,5.52,1708558,.1)),t.props.surface(),t.facade.surface(),t.hi.surface()}}var Ko=Kt({coastalSpots:()=>is,dressPit:()=>os}),qo=1732270,Jo=16250094,Yo=12868154,Xo=11028528,Zo=6968132,Qo=12888194,$o=14272420,es=14834210,ts={board:16054267,ink:1323598,rim:12851732};function ns(e){let t=[],n=(e,n,r,i,a,o,s)=>t.push({mesh:`hi`,s:e,d:n,y:r,w:i,h:a,l:o,col:s});for(let t=0;t<10;t++){let r=e.pit.boxStart+t*e.pit.boxStep+(t%2?1.2:-1.2),i=co(e,r,.8),a=t%4;a===0?(n(r,i,.5,.26,1,.26,Jo),n(r,i,.78,.32,.12,.32,qo),n(r,i-.2,.82,.06,.06,.5,Qo)):a===1?(n(r,i,.55,.14,1.1,.14,Zo),n(r,i,1.32,.08,.1,.48,16054267),n(r,i,.98,.08,.1,.48,es),n(r-.19,i,1.15,.08,.34,.1,16054267),n(r+.19,i,1.15,.08,.34,.1,es)):a===2?(n(r,i,.28,.7,.5,.55,9070664),n(r,i,.58,.62,.1,.48,7229496),n(r,i,.78,.28,.28,.28,qo)):(n(r,i,.1,.72,.16,.72,Qo),n(r,i,.24,.52,.14,.52,11569762),n(r,i,.36,.34,.12,.34,9332804))}return t}function rs(e,t){if(t!==`tidewall`)return[];let n=[];for(let t=0;t<9;t++){let r=e.pit.boxStart+t*e.pit.boxStep+8,i=co(e,r,2.6);n.push({mesh:`hi`,s:r,d:i,y:.32,w:.42,h:.42,l:.42,col:es}),n.push({mesh:`hi`,s:r,d:i,y:.32,w:.18,h:.18,l:.18,col:Jo})}return n}function is(e,t){return[...lo(e,$o,15194040),...uo(e,Jo,13777458),fo(e,Jo),...so(e,ts),...ns(e),...rs(e,t)]}function as(e){let t=(t,n,r)=>e.Lp(t,n,r),n=t(9.05,6.7,-104),r=t(9.05,6.7,104),i=t(6.4,7.55,104),a=t(6.4,7.55,-104);e.facade.quad(n,r,i,a,Yo),e.facade.quad(n,a,i,r,Xo),e.LB(e.facade,9.15,6.82,0,.22,.26,208,Jo)}function os(e){e=ho(e),e.facade.surface(),e.hi.surface(),e.props.surface(),mo(e,is(e.track,e.id)),as(e),e.LB(e.facade,9.7,.28,0,.32,.28,200,Zo),e.LB(e.facade,9.95,.58,0,.08,.08,200,Qo);for(let t=0,n=-90;n<=90.1;n+=6,t++)e.LB(e.hi,11.64,4.46,n+3,.1,.4,5.5,t%2?Jo:qo);for(let t=-96;t<=96.1;t+=6)e.LB(e.hi,8.55,7.02,t,.55,.14,.7,ss(t));for(let t=-56;t<=56.1;t+=16)e.LB(e.hi,6.24,8.1,t-.7,.06,1.35,.22,qo),e.LB(e.hi,6.24,8.1,t+.7,.06,1.35,.22,qo);cs(e)}function ss(e){return Math.round(e/6)%3==0?Xo:Yo}function cs(e){let t=e.id;if(t===`coastal`)e.LB(e.hi,2.2,10.9,30,.8,1.7,.8,Jo),e.LB(e.hi,2.2,11.85,30,.98,.24,.98,11805464),e.LB(e.hi,2.2,12.2,30,.58,.48,.58,Jo),e.LB(e.hi,2.2,12.55,30,.74,.18,.74,11805464),e.LB(e.hi,2.2,12.78,30,.14,.28,.14,1842722);else if(t===`corniche`){for(let t=-84;t<=84.1;t+=12)e.LB(e.hi,8.55,7.4,t,.38,.9,.38,14997700);e.LB(e.hi,8.55,7.9,0,.28,.16,168,14997700)}else t===`tidewall`&&e.LB(e.hi,11.72,4.95,0,.08,.12,190,qo)}var ls=Kt({desertSpots:()=>vs,dressPit:()=>xs}),us=14135418,ds=9060400,fs=6971992,ps=2761756,ms=16773320,hs=1740960,gs=15253616,_s={board:ps,ink:ms,rim:gs};function vs(e){return[fo(e,ds),...so(e,_s),...uo(e,gs,ms)]}function ys(e){let t=yo(e).filter(e=>Math.abs(e)>22),n=[...new Set([t[0],t[Math.floor(t.length/3)],t[Math.floor(2*t.length/3)],t[t.length-1]].filter(e=>e!=null))].sort((e,t)=>e-t),r=10.35;for(let t of n)e.LB(e.facade,r,5.46,t,.72,.2,.72,fs),e.LB(e.facade,r,8.55,t,.32,6.2,.32,fs),e.LB(e.facade,10.77,11.32,t,1.45,.3,.85,ms);for(let t=0;t+1<n.length;t++){let i=n[t]<-22&&n[t+1]>22?[[n[t],-24],[24,n[t+1]]]:[[n[t],n[t+1]]];for(let[t,n]of i){if(n-t<6)continue;let i=(t+n)/2,a=n-t;e.LB(e.facade,r,11.52,i,.4,.26,a,fs),e.LB(e.facade,r,8.15,i,.2,.14,a,fs),e.LB(e.hi,r,9.85,i,.1,.08,a,12890256)}}}function bs(e,t,n){let r=9.6,i=3.5,a=11.1;e.LB(e.hi,r,i/2,t-a/2,.1,i,.12,n),e.LB(e.hi,r,i/2,t+a/2,.1,i,.12,n),e.LB(e.hi,r,3.52,t,.1,.12,a,n)}function xs(e){e=ho(e),e.facade.surface(),e.hi.surface(),e.props.surface(),mo(e,vs(e.track)),ys(e),e.LB(e.facade,11.8,4.5,0,.12,.1,204,us);for(let t of vo(e))bs(e,t.f,ps),e.LB(e.hi,9.72,3.72,t.f,.12,.16,10.6,gs),e.LB(e.hi,9.15,5.55,t.f,.08,.7,6.4,3812386);if(e.id===`mesaswitch`)e.LB(e.facade,9.55,1.45,0,.16,2.3,196,ds),e.LB(e.facade,9.62,2.7,0,.1,.16,196,us);else if(e.id===`oasisstrip`){e.LB(e.facade,10.55,.22,0,.55,.16,170,hs),e.LB(e.facade,10.55,.34,0,.7,.08,172,us);for(let t of vo(e))e.LB(e.hi,11.15,3.7,t.f,.5,.55,.5,gs)}else e.LB(e.facade,9.55,2.55,0,.1,.22,180,gs)}var Ss=Kt({dressPit:()=>Rs,fiestaSpots:()=>Fs}),Cs=15324080,ws=16765471,Ts=15218319,Es=1487784,Ds=16751135,Os=8015044,ks=16773328,As=12872264,js=[Ts,Ds,Es,ws,Os,ks],Ms={board:16773328,ink:1732270,rim:15218319};function Ns(e){let t=[],n=(e,n,r,i,a,o,s)=>t.push({mesh:`hi`,s:e,d:n,y:r,w:i,h:a,l:o,col:s});for(let t=0;t<10;t++){let r=e.pit.boxStart+t*e.pit.boxStep+(t%2?1.15:-1.15),i=co(e,r,.85),a=js[t%js.length];n(r,i,.28,.7,.48,.48,As),n(r,i,.62,.55,.28,.4,a),n(r+.16,i,.78,.28,.22,.28,ws),n(r-.14,i+.08,.7,.22,.2,.22,3836468)}return t}function Ps(e){let t=e.pit.boxStart+4*e.pit.boxStep,n=co(e,t,2.2),r=[],i=(e,i,a,o,s,c)=>r.push({mesh:`hi`,s:t+e,d:n,y:i,w:a,h:o,l:s,col:c});i(0,3.25,.55,.7,.42,Ts),i(0,3.65,.28,.22,.28,ws);for(let e=0;e<5;e++)i((e-2)*.14,2.75,.1,.28,.1,js[e]);return r}function Fs(e,t){return[...lo(e,14131322,15189146),...uo(e,ws,Ts),fo(e,Es),...so(e,Ms),...Ns(e),...t===`pinatapass`?Ps(e):[]]}function Is(e,t,n,r,i,a,o,s){let c=t.at(n-o/2,r),l=t.at(n+o/2,r),u=[c.x,c.y+i,c.z],d=[l.x,l.y+i,l.z],f=[l.x,l.y+i-a,l.z],p=[c.x,c.y+i-a,c.z];e.quad(u,d,f,p,s),e.quad(u,p,f,d,s)}function Ls(e,t,n,r,i,a){let o=e.track;for(let e=-78,s=0;e<=92;e+=i,s++){let c=o.halfAt(e)+a;Is(t,o,e,c,n,r,Math.min(1.15,i*.72),js[s%js.length])}}function Rs(e){e=ho(e),e.facade.surface(),e.hi.surface(),e.props.surface(),mo(e,Fs(e.track,e.id)),e.LB(e.facade,11.35,5.02,0,.08,.06,176,4863016),Ls(e,e.facade,4.55,.85,3.5,s.garage-2.35),e.LB(e.facade,9.45,.78,0,.16,.22,204,Es),e.LB(e.facade,8.9,6.78,0,.35,.16,200,ws);let t=0;for(let n=-96;n<=96.1;n+=8,t++){if(e.id===`zocalo`&&Math.abs(n)<3)continue;let r=t%2?.72:.4,i=t%2?Es:Cs;e.LB(e.hi,8.35,6.72+r/2,n,.5,r,1.2,i)}if(e.id===`pinatapass`)Ls(e,e.hi,3.85,.55,2.6,s.garage-2.05);else if(e.id===`elsol`)e.LB(e.hi,9.24,11.05,0,.1,2.05,2.05,ws),e.LB(e.hi,9.32,11.05,0,.06,1.05,1.05,Ds);else if(e.id===`zocalo`){e.LB(e.hi,7.55,7.6,-1.35,.32,1.75,.32,ks),e.LB(e.hi,7.55,7.6,1.35,.32,1.75,.32,ks),e.LB(e.hi,7.55,8.55,0,.36,.26,3.3,Es),e.LB(e.hi,7.7,7.95,0,.28,.4,.4,ws);for(let t=-80;t<=80.1;t+=8)e.LB(e.hi,9.72,.84,t,.08,.16,.7,t%16?ws:Es)}}var zs=Kt({dressPit:()=>Us,paintPitLane:()=>Hs}),Bs={dripwood:{roof:1848102,soffit:2366486,fascia:3812386,band:2902576,apron:4866102,lip:2761756,rail:4075042,sign:{post:3812386,rim:1979176,plate:15195332,ink:1709070,metal:0,rough:.84}},ardenne:{roof:7030322,soffit:3811870,fascia:9069124,band:8016704,apron:6969412,lip:6045744,rail:5914672,sign:{post:7030322,rim:3811870,plate:15786692,ink:2759700,metal:0,rough:.8}},mosshollow:{roof:2771508,soffit:1977378,fascia:13812900,band:4025146,apron:5923920,lip:6982232,rail:13351058,sign:{post:13812900,rim:2771508,plate:15986660,ink:1844248,metal:0,rough:.78}}};function Vs(e){return Bs[e]||Bs.dripwood}function Hs(e){let t=ma(e),n=Vs(t.id);ya(t,n.apron,n.lip);for(let e of ua(t.T))Sa(t,e)}function Us(e){let t=ma(e),n=Vs(t.id);t.facade.surface(0,.88),ha(t.facade,t.T,t.at,ca,96,sa+.05,6.72,oa,5.58,n.roof),ga(t.facade,t.T,t.at,ca,96,sa+.05,6.56,oa,5.42,n.soffit),t.facade.surface(),t.props.surface(0,.84),_a(t,t.props,ca,96,oa,5.4,n.fascia,.34),_a(t,t.props,ca,96,sa+.22,3.92,n.band,.14),va(t,t.props,n.rail,.14,.98),t.props.surface();for(let e of ua(t.T))wa(t,e,n.sign);if(!t.hi)t.props.surface(),t.facade.surface();else{Ta(t,ca,96,5.05,16765066),da(ca,96,8,(e,r)=>{let i=(e+r)/2;t.put(t.hi,i,t.T.halfAt(i)+oa+.48,5.22,.1,.42,.16,n.fascia)});for(let e=0;e<9;e++){let r=pa(t.T,e)+8,i=t.T.halfAt(r)+sa+.28;t.put(t.hi,r,i,2,.1,3.4,1.05,e%2?n.roof:n.fascia)}if(t.id===`ardenne`){let e=t.T.halfAt(-88)+sa+1.45;t.put(t.hi,-88,e,8.35,1.05,3.5,1.05,6968136),t.put(t.hi,-88,e,10.25,1.3,.32,1.3,3812386)}if(t.id===`mosshollow`){let e=t.T.pit;da(e.laneStart+26,e.laneEnd-36,12,(e,n)=>{let r=(e+n)/2,i=fa(t.T,r);i&&t.put(t.hi,r,i,1.5,.16,1.2,.16,15129798)})}if(t.id===`dripwood`)for(let e of[-100,90]){let n=t.T.halfAt(e)+sa-1.15;t.put(t.hi,e,n,.28,.7,.28,1.4,3820082),t.put(t.hi,e,n,.62,.9,.4,1.15,2767400)}t.props.surface(),t.facade.surface(),t.hi.surface()}}var Ws=Kt({dressPit:()=>nc,neonSpots:()=>Qs}),Gs=16722902,Ks=2617599,qs=16769354,Js=11992892,Ys=16726570,Xs=[Gs,Ks,qs,Js,Ys],Zs={board:790552,ink:Ks,rim:Gs};function Qs(e){return[fo(e,1053724),...so(e,Zs),...uo(e,qs,Ks)]}function $s(e){let t=6.4;e.LB(e.facade,t,11.5,-58,5.2,3.1,14,1181716),e.LB(e.facade,t,13.35,-58,2.8,.65,6.4,1706520),e.LB(e.hi,t,13.05,-58,5.5,.12,14.4,Gs),e.LB(e.hi,t,13.75,-58,3.1,.1,6.8,Ks),e.LB(e.hi,9.100000000000001,11.6,-58,.1,2.6,14.2,qs);for(let t=-5.6;t<=5.61;t+=1.4)e.LB(e.hi,9.05,10.4,-58+t,.2,.2,.2,(t+5.6)/1.4%2<1?qs:Gs)}function ec(e){e.LB(e.facade,11.15,4.55,0,.16,.22,200,3811874);for(let t of vo(e))e.LB(e.hi,11.2,4.15,t.f,.08,.55,.08,2760984),e.LB(e.hi,11.2,3.55,t.f,.62,.72,.62,t.index%2?Ys:qs),e.LB(e.hi,11.2,3.95,t.f,.28,.1,.28,qs)}function tc(e,t,n){let r=9.6,i=3.5,a=11.1;e.LB(e.hi,r,i/2,t-a/2,.1,i,.12,n),e.LB(e.hi,r,i/2,t+a/2,.1,i,.12,n),e.LB(e.hi,r,3.52,t,.1,.12,a,n)}function nc(e){e=ho(e),e.facade.surface(),e.hi.surface(),e.props.surface(),mo(e,Qs(e.track)),e.LB(e.facade,11.8,4.48,0,.08,.08,204,Ks),e.LB(e.hi,11.86,4.66,0,.06,.06,204,Gs);for(let t of vo(e))tc(e,t.f,Xs[t.index%Xs.length]);yo(e).forEach((t,n)=>{let r=vo(e)[n%10].team;e.LB(e.hi,9.7,3.3,t,.12,2.4,.28,r.c1),e.LB(e.hi,9.78,4.2,t,.06,.35,.22,Xs[n%Xs.length])});for(let t=-96;t<=96.1;t+=6)e.LB(e.hi,11.9,4.48,t,.14,.14,.14,t/6%2?qs:Ks);e.id===`lanternrow`?ec(e):$s(e)}var rc=Kt({dressPit:()=>_c,orchardSpots:()=>hc}),ic=11024936,ac=15919316,oc=4864048,sc=14199884,cc=12883514,lc=14162964,uc=15776810,dc=15759380,fc=12887146,pc={board:15985366,ink:6955544,rim:11024936};function mc(e,t){let n=[],r=(e,t,r,i,a,o,s,c)=>n.push({mesh:e,s:t,d:r,y:i,w:a,h:o,l:s,col:c});for(let t=0;t<10;t++){let n=e.pit.boxStart+t*e.pit.boxStep,i=n-1.15,a=co(e,i,.85),o=t%2?sc:cc;r(`prop`,n+4.05,co(e,n,2.4),.46,.85,.7,1.15,o);let s=t%3;s===0?(r(`hi`,i,a,.32,.7,.48,.55,9070660),r(`hi`,i,a,.66,.22,.22,.22,lc),r(`hi`,i+.18,a,.64,.18,.18,.18,uc),r(`hi`,i-.16,a+.12,.62,.16,.16,.16,lc)):s===1?(r(`hi`,i,a,.28,.55,.42,.55,dc),r(`hi`,i+.28,a+.05,.2,.4,.32,.4,14705164),r(`hi`,i,a,.52,.08,.16,.08,3828264)):(r(`hi`,i,a,.4,.62,.7,.62,8018490),r(`hi`,i,a,.8,.7,.1,.7,ac))}if(t===`cider`){let t=e.pit.boxStart+4,n=co(e,t,.75);r(`hi`,t,n,.45,.7,.85,.7,6963248),r(`hi`,t,n,1,.85,.22,.85,9067064),r(`hi`,t+.55,n,.55,.5,.7,.5,12887146),r(`hi`,t,n,1.35,.12,.55,.12,oc)}else if(t===`haywire`)for(let t of[-68,88]){let n=co(e,t,2.2);r(`hi`,t,n,.46,.9,.7,1.2,sc),r(`hi`,t,n,1.12,.75,.65,1,cc)}return n}function hc(e,t){return[...lo(e,fc,13939322),...uo(e,ac,ic),fo(e,ac),...so(e,pc),...mc(e,t)]}function gc(e,t){let n=co(e.track,t,.45),r=(t,r,i,a)=>{let o=i-t,s=a-r,c=Math.hypot(o,s)||1,l=-s/c*.13,u=o/c*.13,d=(t,r)=>{let i=e.track.at(t,n);return[i.x,i.y+r,i.z]},f=d(t+l,r+u),p=d(i+l,a+u),m=d(i-l,a-u),h=d(t-l,r-u);e.hi.quad(f,p,m,h,ac),e.hi.quad(f,h,m,p,ac)};r(t-1.7,.75,t+1.7,3.2),r(t-1.7,3.2,t+1.7,.75)}function _c(e){e=ho(e),e.facade.surface(),e.hi.surface(),e.props.surface(),mo(e,hc(e.track,e.id));let t=(t,n,r)=>e.Lp(t,n,r),n=t(9.1,6.68,-104),r=t(9.1,6.68,104),i=t(6.35,7.6,104),a=t(6.35,7.6,-104);e.facade.quad(n,r,i,a,oc),e.facade.quad(n,a,i,r,3812388),e.LB(e.facade,9.28,5.55,0,.14,.22,206,ac),e.LB(e.facade,9.28,1.05,0,.12,.18,206,ac),e.LB(e.facade,9.28,3.2,-104,.16,5.4,.22,ac),e.LB(e.facade,9.28,3.2,104,.16,5.4,.22,ac),e.LB(e.facade,1.2,11.25,38,2.3,2.5,2.3,ac),e.LB(e.facade,1.2,12.65,38,3,.4,3,oc),e.LB(e.facade,1.2,13,38,1.15,.32,1.15,ic),e.LB(e.facade,1.55,11.4,38,.08,.85,.7,10406116);for(let t=0;t<10;t++){let n=e.track.pit.boxStart+t*e.track.pit.boxStep;gc(e,n)}e.id===`haywire`?(e.LB(e.hi,-2.2,11.3,96,2.3,2.6,2.3,15196112),e.LB(e.hi,-2.2,12.75,96,2.6,.32,2.6,ic),e.LB(e.hi,-2.2,13.1,96,1.15,.4,1.15,ic)):e.id===`cider`&&e.LB(e.hi,7.4,7.15,-48,.35,.7,6.5,ac)}var vc=Kt({dressPit:()=>jc,spaceportSpots:()=>Tc}),yc=15229484,bc=1777720,xc=16052714,Sc=9080988,Cc=12731180,wc={board:bc,ink:yc,rim:16773320};function Tc(e){return[fo(e,Sc),...so(e,wc),...uo(e,yc,16773320)]}function Ec(e){e.LB(e.facade,11.8,4.56,0,.12,.12,204,yc);for(let t=-100;t<=100.1;t+=8)e.LB(e.hi,11.88,4.56,t,.08,.14,3.3,bc)}function Dc(e){for(let t=-96;t<=96.1;t+=16)Math.abs(t)<26||(e.LB(e.hi,1.2,10.25,t,11.5,.28,.4,xc),e.LB(e.hi,1.2,10.6,t,7.4,.24,.4,14210768),e.LB(e.hi,1.2,10.88,t,4,.2,.4,Sc))}function Oc(e){let t=10.35;for(let[n,r]of[[-1.15,-1.15],[1.15,-1.15],[-1.15,1.15],[1.15,1.15]])e.LB(e.facade,t+n*.12,9.7,64+r,.28,8.7,.28,Cc);for(let n of[6.6,9.4,12.6])e.LB(e.facade,t,n,64,2.6,.2,.2,Cc),e.LB(e.facade,t,n,64,.2,.2,2.6,Cc);e.LB(e.facade,11.75,13.85,64,2.2,.26,.32,xc),e.LB(e.facade,12.55,13.4,64,.32,.7,.32,yc)}function kc(e){e.LB(e.facade,7.4,6.15,-40,2.4,.45,.35,xc),e.LB(e.facade,8.3,6.55,-40,1.5,.28,.28,3818104),e.LB(e.facade,8.9,6.9,-40,.7,.18,.22,yc);let t=3.2;for(let n=0;n<8;n++){let r=n/8*Math.PI*2;e.LB(e.hi,2.4+Math.cos(r)*t*.35,12.2+Math.sin(r)*t,-48,.35,.7,1.5,n%2?xc:Sc)}}function Ac(e,t,n){let r=9.6,i=3.5,a=11.1;e.LB(e.hi,r,i/2,t-a/2,.1,i,.12,n),e.LB(e.hi,r,i/2,t+a/2,.1,i,.12,n),e.LB(e.hi,r,3.52,t,.1,.12,a,n)}function jc(e){e=ho(e),e.facade.surface(),e.hi.surface(),e.props.surface(),mo(e,Tc(e.track)),Ec(e),Dc(e);for(let t of vo(e))e.LB(e.facade,9.7,3.82,t.f,.14,.26,11.2,yc),Ac(e,t.f,bc),e.LB(e.hi,9.72,1.15,t.f,.08,.18,8.4,t.index%2?yc:16773320);e.id===`orbitdelta`?kc(e):Oc(e)}var Mc=[16751135,15218319,1487784,16765471,8015044,16183266],Nc=[16747530,16754703,16083456,16761372];function Pc(e){let t=[];if(!e.bank)return t;for(let n=0,r=-1;n<=e.n;n++){let i=n<e.n&&Math.abs(e.bank[n])>.02;i&&r<0&&(r=n),!i&&r>=0&&(t.push([r,n-1]),r=-1)}return t}function Fc(e){let{T:t,S:n,group:r,keep:i,std:a,addMesh:l,stand:u,sectorize:d}=e,f=t.n,p=Pe((t.seed??7)*41+3),m=(e,n)=>n>0?t.leftWall[e]:t.rightWall[e];for(let[e,n]of Pc(t)){let r=t.bank[e+n>>1]>0?1:-1;for(let[i,a,o,s]of[[r,27,24,6],[-r,56,20,4]])for(let c=e*t.ds+8;c<=n*t.ds-4;c+=a){let e=Math.floor(c/t.ds)%f;for(let n of i===r?[6.5,9,13,19]:[6.5,9]){let a=i*(m(e,i)+n),l=i===r?t.yAt(c)+t.liftAt(e,i*m(e,i))*.78:null;if(u(c,a,o,s,i,l))break}}}{let e=[];for(let n=0;n<f;n++)for(let r of[1,-1]){if(r>0&&t.pitTaper[n]>.02)continue;let i=!!t.bank&&t.bank[n]*r>.02;if(!((r>0?t.runL[n]:t.runR[n])<4||!i&&(n+(r>0?9:0))%34>=15))for(let a=0,o=i?11:6;a<o;a++){let a=(p()-.5)*t.ds,o=p(),s=r*(m(n,r)-.25-o*(i?2.1:1.4)),c=.55+(1-o)*.55+p()*.25;e.push([t.px[n]+t.nx[n]*s+t.tx[n]*a,t.py[n]+t.liftAt(n,s)+.05+(1-o)*.28,t.pz[n]+t.nz[n]*s+t.tz[n]*a,c,Math.floor(p()*Nc.length)])}}let n=i(new yt(.34,0).scale(1,.72,1)),o=new Dt,s=new ge,c=new J,l=new J,u=new J(0,1,0),h=new P,g=i(a({roughness:.95,emissive:5907456}));for(let t of d(e,220,120,e=>[e[0],e[2]])){let e=new U(n,g,t.length);t.forEach(([t,n,r,i,a],d)=>{e.setMatrixAt(d,o.compose(c.set(t,n,r),s.setFromAxisAngle(u,d),l.setScalar(i))),e.setColorAt(d,h.setHex(Nc[a]))}),e.name=`marigolds`,e.computeBoundingSphere(),e.receiveShadow=!0,r.add(e)}}{let e=new ct,n=[38,96,205,290];for(let e=t.length*.27;e<t.length*.56;e+=85)n.push(e);for(let[e,r]of Pc(t))n.push(e*t.ds-12,r*t.ds+14);n.push(t.length-150,t.length-60);for(let r of n){let n=Math.floor((r%t.length+t.length)%t.length/t.ds)%f;if(t.bank&&Math.abs(t.bank[n])>.06)continue;let i=t.pitTaper[n]>.5,a=i?t.half[n]+s.garage+20:t.leftWall[n]+.9,o=-(t.rightWall[n]+.9),c=t.at(r,a),l=t.at(r,o),u=t.yAt(r)+Math.max(c.y,l.y)-t.yAt(r)+11+(i?8:0);for(let r of[c,l])e.box(r.x,(r.y-1+u)/2,r.z,.28,u-r.y+1,.28,t.theta[n],6965814);for(let[r,i]of[[0,1.7],[.9,2.4]]){let s=Math.max(10,Math.round((a-o)/1.15)),d=e=>[c.x+(l.x-c.x)*e+t.tx[n]*r,u-.1-r*.5-i*4*e*(1-e),c.z+(l.z-c.z)*e+t.tz[n]*r];for(let t=0;t<s;t++){let n=d(t/s),i=d((t+1)/s),a=d((t+.5)/s);e.quad(n,i,[i[0],i[1]-.07,i[2]],[n[0],n[1]-.07,n[2]],4864560),e.quad(d((t+.12)/s),d((t+.88)/s),[d((t+.88)/s)[0],a[1]-.95,d((t+.88)/s)[2]],[d((t+.12)/s)[0],a[1]-.95,d((t+.12)/s)[2]],Mc[(t+(r?3:0))%Mc.length])}}}l(e,i(new c({vertexColors:!0,side:2,color:14209224})),`bunting`)}let h=[];{let e=0,n=0;for(let r=0;r<f;r++)e+=t.px[r],n+=t.pz[r];e/=f,n/=f;let o=[[.9,-7.2],[3.6,-4.8],[5.9,-1.2],[6.4,1.6],[5.5,4.4],[3.4,6.3],[.05,7.1]].map(([e,t])=>new lt(e,t)),s=i(a({vertexColors:!0,roughness:.75,side:2}));[[560,-20,46,1.5],[330,230,52,1],[-60,120,48,.9],[-380,330,42,1.4],[-520,-40,60,1.3],[60,-190,55,.95],[520,260,82,1.2],[-160,450,66,1.15]].forEach(([a,c,l,u],d)=>{let f=new it(o,16).toNonIndexed(),p=f.attributes.position,m=new Float32Array(p.count*3),g=q(Mc[d%Mc.length]),_=q(Mc[(d+2)%Mc.length]),v=q(16773848);for(let e=0;e<p.count;e+=3){let t=(p.getX(e)+p.getX(e+1)+p.getX(e+2))/3,n=(p.getY(e)+p.getY(e+1)+p.getY(e+2))/3,r=(p.getZ(e)+p.getZ(e+1)+p.getZ(e+2))/3,i=Math.floor((Math.atan2(r,t)/(Math.PI*2)+.5)*16)%2,a=n>-1.2&&n<1.6?v:i?g:_;for(let t=0;t<3;t++)m.set([a.r,a.g,a.b],(e+t)*3)}f.setAttribute(`color`,new ee(m,3)),f.deleteAttribute(`uv`),f.computeVertexNormals();let y=[f,V(new Be(2.1,1.5,2.1),0,-10.4,0,8015920)];for(let[e,t]of[[-.8,-.8],[-.8,.8],[.8,-.8],[.8,.8]])y.push(V(new Be(.1,2.7,.1),e,-8.4,t,4863012));for(let e of y)e.attributes.uv&&e.deleteAttribute(`uv`);let b=new I(i(Et(y)),s);y.forEach(e=>e.dispose()),b.position.set(e+a,t.py[0]+l,n+c),b.scale.setScalar(u),b.name=`balloon`,r.add(b),h.push({mesh:b,y:b.position.y,ph:d*1.7})})}let g=[];{let e=[[0,260]];for(let[n,r]of Pc(t))for(let i=n;i<=r;i+=24)e.push([i*t.ds,150]);let n=[],a=[];for(let[r,i]of e)for(let e=0;e<i;e++){let e=t.at(r+(p()-.5)*70,(p()-.5)*38),i=q(Mc[Math.floor(p()*Mc.length)]),o=p()*18;g.push({x:e.x,base:e.y+6,z:e.z,h:o,ph:p()*6.28,v:.9+p()}),n.push(e.x,e.y+6+o,e.z),a.push(i.r,i.g,i.b)}let s=i(new te);s.setAttribute(`position`,new gt(n,3)),s.setAttribute(`color`,new gt(a,3));let c=new Nt(s,i(new o({size:.22,vertexColors:!0})));c.name=`confetti`,c.frustumCulled=!1,c.userData.noAO=!0,r.add(c),g.attr=s.attributes.position}return{update(e){for(let t of h)t.mesh.position.y=t.y+Math.sin(e*.35+t.ph)*2.2,t.mesh.rotation.y=e*.03+t.ph;let t=g.attr.array;for(let n=0;n<g.length;n++){let r=g[n],i=((r.h-e*r.v)%18+18)%18;t[n*3]=r.x+Math.sin(e*1.3+r.ph)*.7,t[n*3+1]=r.base+i,t[n*3+2]=r.z+Math.cos(e*1.1+r.ph)*.7}g.attr.needsUpdate=!0}}}function Ic(e,t,n,r){let i=new P,a=(e,t)=>(i.setHex(e).lerp(r,t),[i.r,i.g,i.b]);[[1010,.26,[[.45,.42,250],[2.25,.3,190],[3.75,.5,280],[5.3,.28,165]],40,5914502,7229084],[880,.22,[[1.35,.24,105],[4.7,.3,120]],46,6440574,8149646],[780,.3,[],40,6968384,8812106]].forEach(([r,i,o,s,c,l],u)=>{let d=e=>{let t=s*(.62+.2*Math.sin(e*7+u*2)+.12*Math.sin(e*17+u)+.06*Math.sin(e*41));for(let[n,r,i]of o){let a=Math.abs(Math.atan2(Math.sin(e-n),Math.cos(e-n)))/r;a<1&&(t=Math.max(t,i*Math.min(.9,(1-a)**1.35+.015*Math.sin(e*90))/.9))}return t};for(let o=0;o<360;o++){let s=o/360*Math.PI*2,u=(o+1)/360*Math.PI*2,f=(i,o,s,c)=>e(t+Math.cos(i)*r,o,n+Math.sin(i)*r,a(s,ce(c,0,1))),p=e=>[-45,e*.35,Math.min(e,Math.max(e*.86,190)),e],m=p(d(s)),h=p(d(u));for(let e=0;e<3;e++){let t=(e,t)=>t===3&&e>205?[15260912,i*.7]:t>=2?[l,i*.85]:[c,t===0?i+.32:i+.08],n=(e,n,r)=>{let[i,a]=t(n,r);f(e,n,i,a)};n(s,m[e],e),n(u,h[e],e),n(u,h[e+1],e+1),n(s,m[e],e),n(u,h[e+1],e+1),n(s,m[e+1],e+1)}}})}var Lc=256,Rc=128,zc=3,Bc=(e,t)=>[(e*Rc+zc)/Lc,(t*Rc+zc)/Lc,((e+1)*Rc-zc)/Lc,((t+1)*Rc-zc)/Lc],Vc={LEAF:Bc(0,0),BOUGH:Bc(1,0),FROND:Bc(0,1),TUFT:Bc(1,1)},Hc={LEAF:[.5*Rc/Lc,.5*Rc/Lc],BOUGH:[1.5*Rc/Lc,.4*Rc/Lc]},Uc=null,Wc=null;function Gc(){let e=new Float32Array(Lc*Lc).fill(.72),t=new Float32Array(Lc*Lc),n=new Float32Array(Lc*Lc),r=new Float32Array(Lc*Lc),i=0,a=0,o=(e,t)=>({ox:e*Rc,oy:t*Rc}),s=(o,s,c,l,u)=>{if(s<zc||c<zc||s>=125||c>=125||l<=0)return;let d=(o.oy+c)*Lc+o.ox+s;l>=t[d]?(e[d]=u,n[d]=i,r[d]=a):(e[d]=e[d]+(u-e[d])*l,n[d]+=(i-n[d])*l,r[d]+=(a-r[d])*l),t[d]=Math.max(t[d],l)},c=(e,t,n,r,i,a,o)=>{let c=t*Rc,l=n*Rc,u=r*Rc,d=i*Rc,f=Math.max(u,d)+1.5,p=Math.cos(a),m=Math.sin(a);for(let t=Math.floor(l-f);t<=Math.ceil(l+f);t++)for(let n=Math.floor(c-f);n<=Math.ceil(c+f);n++){let r=n+.5-c,i=t+.5-l,a=(r*p+i*m)/u,f=(-r*m+i*p)/d,h=(Math.sqrt(a*a+f*f)-1)*Math.min(u,d);s(e,n,t,Math.min(1,Math.max(0,.5-h)),o)}},l=(e,t,n,r,i,a,o,c)=>{let l=t*Rc,u=n*Rc,d=r*Rc,f=i*Rc,p=Math.max(a,o)*Rc/2+1.5,m=d-l,h=f-u,g=Math.max(1e-6,m*m+h*h);for(let t=Math.floor(Math.min(u,f)-p);t<=Math.ceil(Math.max(u,f)+p);t++)for(let n=Math.floor(Math.min(l,d)-p);n<=Math.ceil(Math.max(l,d)+p);n++){let r=n+.5-l,i=t+.5-u,d=Math.min(1,Math.max(0,(r*m+i*h)/g)),f=r-m*d,p=i-h*d,_=(a+(o-a)*d)*Rc/2;s(e,n,t,Math.min(1,Math.max(0,_+.5-Math.sqrt(f*f+p*p))),c)}},u=Pe(4242);{let e=o(0,0);for(let t=0;t<80;t++){let t=u()*Math.PI*2,n=.37*Math.sqrt(u());i=Math.cos(t)*n*1.1,a=Math.sin(t)*n*1.1,c(e,.5+Math.cos(t)*n,.5+Math.sin(t)*n,.07,.042,u()*Math.PI,.4+.1*u())}let t=[[0,0,.17]];for(let e=0;e<4;e++){let n=.6+e*Math.PI/2+(u()-.5)*.5;t.push([Math.cos(n)*.19,Math.sin(n)*.19,.14+.03*u()])}for(let e=0;e<8;e++){let n=e*Math.PI/4+(u()-.5)*.4,r=.31+.05*u();t.push([Math.cos(n)*r,Math.sin(n)*r,.11+.035*u()])}t.sort((e,t)=>e[1]-t[1]);for(let[n,r,o]of t){let t=[];for(let e=0;e<20;e++){let e=u()*Math.PI*2,n=o*Math.sqrt(u());t.push([Math.cos(e)*n,Math.sin(e)*n])}t.sort((e,t)=>e[1]-t[1]);for(let[s,l]of t)i=Math.max(-.9,Math.min(.9,.8*s/o+.7*n/.42)),a=Math.max(-.9,Math.min(.9,.8*l/o+.7*r/.42)),c(e,.5+n+s,.5+r+l,.066,.038,u()*Math.PI,Math.min(1,.74+.24*l/o+.1*(u()-.5)))}i=a=0,c(e,.5,.5,.045,.045,0,.74)}{let e=o(1,0),t=55*Math.PI/180,r=(n,r,i,a,o,s,c,d,f)=>{for(let p=s;p<=c;p+=d){let d=n+Math.cos(i)*p,m=r+Math.sin(i)*p,h=(p-s)/Math.max(1e-6,c-s),g=a+(o-a)*h;for(let n of[-1,1]){let r=i+n*t;l(e,d,m,d+Math.cos(r)*g,m+Math.sin(r)*g,.026,.012,f+.25*u()+.1*h)}}};for(let t=0;t<6;t++){let n=.1+t*.13,i=t%2?1:-1,a=Math.PI/2+i*(.75+.15*u()),o=.36*(1-n)+.1,s=.5+Math.cos(a)*o,c=.03+n+Math.sin(a)*o;r(.5,.03+n,a,.24*(1-n)+.07,.04,.03,o,.02,.55),l(e,.5,.03+n,s,c,.016,.008,.45)}r(.5,.03,Math.PI/2,.52,.05,0,.92,.014,.62),l(e,.5,.03,.5,.95,.03,.012,.45),c(e,.5,.4,.045,.045,0,.6);for(let t=0;t<Rc;t++)for(let r=0;r<Rc;r++){let i=(e.oy+t)*Lc+e.ox+r;n[i]=Math.max(-.7,Math.min(.7,(r+.5-Rc/2)/(Rc*.3)))*(Math.hypot(r+.5-Rc/2,t+.5-.4*Rc)<.06*Rc?0:1)}}{let e=o(0,1),t=65*Math.PI/180;for(let n=.04;n<.97;n+=.03){let r=.5*Math.sin(Math.PI*n)+.02;for(let i of[-1,1]){let a=Math.PI/2+i*t,o=r*(.85+.15*u());c(e,.5+Math.cos(a)*o/2,n+Math.sin(a)*o/2,o/2,.016,a,.6+.35*u())}}l(e,.5,.02,.5,.98,.028,.008,.55)}{let e=o(1,1);for(let t=0;t<14;t++){let n=Math.PI/2+(t/13*2-1)*(35*Math.PI/180)+(u()-.5)*.1,r=.6+.4*u(),i=(n-Math.PI/2)*.35,a=.5+Math.cos(n)*r*.5,o=.03+Math.sin(n)*r*.5,s=.5+Math.cos(n+i)*r,c=.03+Math.sin(n+i)*r,d=.6+.35*u();l(e,.5+(u()-.5)*.12,.03,a,o,.12,.078,d),l(e,a,o,s,c,.078,.006,d+.05)}}return{shade:e,alpha:t,nx:n,ny:r,size:Lc,cell:Rc,margin:zc}}function Kc(){if(Uc)return Uc;let{shade:e,alpha:t}=Gc(),n=new Uint8Array(Lc*Lc*4);for(let r=0;r<Lc*Lc;r++){let i=Math.round(Math.min(1,Math.max(0,e[r]))*255);n[r*4]=i,n[r*4+1]=i,n[r*4+2]=i,n[r*4+3]=Math.round(t[r]*255)}return Uc=new at(n,Lc,Lc),Uc.colorSpace=x,Uc.generateMipmaps=!0,Uc.minFilter=Ie,Uc.magFilter=Re,Uc.anisotropy=4,Uc.wrapS=Uc.wrapT=O,Uc.needsUpdate=!0,Uc}function qc(){if(Wc)return Wc;let{nx:e,ny:t}=Gc(),n=new Uint8Array(Lc*Lc*4);for(let r=0;r<Lc*Lc;r++)n[r*4]=Math.round((e[r]*.5+.5)*255),n[r*4+1]=Math.round((t[r]*.5+.5)*255),n[r*4+2]=255,n[r*4+3]=255;return Wc=new at(n,Lc,Lc),Wc.generateMipmaps=!0,Wc.minFilter=Ie,Wc.magFilter=Re,Wc.wrapS=Wc.wrapT=O,Wc.needsUpdate=!0,Wc}function Jc(e,t=0){let n=e.onBeforeCompile,r=e.customProgramCacheKey;return e.side=2,e.userData.cardSided=t,e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.fragmentShader=`#undef DOUBLE_SIDED
`+r.fragmentShader,t&&(r.uniforms.tLeafN={value:qc()},r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
uniform sampler2D tLeafN;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
      #ifdef USE_MAP
      {
        vec2 ln = texture2D(tLeafN, vMapUv).xy * 2.0 - 1.0;
        vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition); vec2 s0 = dFdx(vMapUv), s1 = dFdy(vMapUv);
        float sg = sign(s0.x * s1.y - s0.y * s1.x);
        vec3 lT = (q0 * s1.y - q1 * s0.y) * sg, lB = (q1 * s0.x - q0 * s1.x) * sg;
        float tl = dot(lT, lT), bl = dot(lB, lB);
        if (tl > 0.0 && bl > 0.0) normal = normalize(normal + (lT * inversesqrt(tl) * ln.x + lB * inversesqrt(bl) * ln.y) * ${t.toFixed(3)});
      }
      #endif`))},e.customProgramCacheKey=()=>r.call(e)+`cards`+t,e}var $=J,Yc=new $(0,1,0),Xc=()=>({p:[],n:[],uv:[],c:[]}),Zc=(e,t)=>new $().subVectors(e,t).add(new $(0,.3,0)).normalize();function Qc(e,t,n,r,i,a,o,s,c){let l=Array.isArray(c)?c[0]:c,u=Array.isArray(c)?c[1]:c,d=n.x*i/2,f=n.y*i/2,p=n.z*i/2,m=r.x*a/2,h=r.y*a/2,g=r.z*a/2,_=[[t.x-d-m,t.y-f-h,t.z-p-g,o[0],o[1],l],[t.x+d-m,t.y+f-h,t.z+p-g,o[2],o[1],l],[t.x+d+m,t.y+f+h,t.z+p+g,o[2],o[3],u],[t.x-d+m,t.y-f+h,t.z-p+g,o[0],o[3],u]];for(let t of[0,1,2,0,2,3]){let n=_[t];e.p.push(n[0],n[1],n[2]),e.n.push(s.x,s.y,s.z),e.uv.push(n[3],n[4]),e.c.push(n[5],n[5],n[5])}}function $c(e,t,n){let r=t.attributes.position,i=t.attributes.normal,a=t.attributes.color;for(let t=0;t<r.count;t++)e.p.push(r.getX(t),r.getY(t),r.getZ(t)),e.n.push(i.getX(t),i.getY(t),i.getZ(t)),e.uv.push(n[0],n[1]),e.c.push(a.getX(t),a.getY(t),a.getZ(t))}function el(e,t=!0){let n=new te;return n.setAttribute(`position`,new gt(e.p,3)),n.setAttribute(`normal`,new gt(e.n,3)),t&&n.setAttribute(`uv`,new gt(e.uv,2)),n.setAttribute(`color`,new gt(e.c,3)),n}function tl(e=!0){let t=Xc();for(let e=0;e<3;e++)t.p.push(0,.01,0),t.n.push(0,1,0),t.uv.push(.25,.25),t.c.push(1,1,1);return el(t,e)}function nl(e,t){let n=e.index?e.toNonIndexed():e;n.attributes.uv&&n.deleteAttribute(`uv`);let r=n.attributes.position,i=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let n=t(r.getX(e),r.getY(e),r.getZ(e),e);i[e*3]=n,i[e*3+1]=n,i[e*3+2]=n}return n.setAttribute(`color`,new ee(i,3)),n}function rl(e,t,n=()=>1,r=()=>1){let i=[],a=[],o=[];e.forEach((e,o)=>{for(let s=0;s<=t;s++){let c=s/t*Math.PI*2;i.push((e.x||0)+Math.cos(c)*e.r,e.y,(e.z||0)+Math.sin(c)*e.r);let l=n(o)*r(s%t);a.push(l,l,l)}});let s=t+1;for(let n=0;n<e.length-1;n++)for(let r=0;r<t;r++){let t=n*s+r,i=t+1,a=t+s,c=a+1;e[n+1].r===0?o.push(t,a,i):o.push(t,a,i,i,a,c)}let c=new te;return c.setAttribute(`position`,new gt(i,3)),c.setAttribute(`color`,new gt(a,3)),c.setIndex(o),c.computeVertexNormals(),c.toNonIndexed()}function il(e,t,n,r,i,a){let o=rl([{r:n,y:0},{r,y:1}],i,e=>e?a[1]:a[0]),s=new $().subVectors(t,e),c=s.length();return o.scale(1,c,1),o.applyQuaternion(new ge().setFromUnitVectors(Yc,s.normalize())),o.translate(e.x,e.y,e.z),o}var al=e=>Et(e),ol=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function sl(e,t,n,r=null,i=.08,a=0){for(let o=0;o<e.p.length;o+=3){let s=e.p[o],c=e.p[o+1],l=e.p[o+2],u=t(s,c,l);if(a){let n=Math.floor(o/18)*18,r=0,i=0,s=0;for(let t=n;t<n+18;t+=3)r+=e.p[t],i+=e.p[t+1],s+=e.p[t+2];u=u*(1-a)+t(r/6,i/6,s/6)*a}let d=1-n+(n+i)*ol(.15,1,u);r&&(d*=1-r.amt*ol(r.from,r.to,c)),e.c[o]*=d,e.c[o+1]*=d,e.c[o+2]*=d}return e}function cl(e,t){let n=Math.abs(e.y)>.95?new $(1,0,0):Yc,r=new $().crossVectors(n,e).normalize(),i=new $().crossVectors(e,r).normalize(),a=Math.cos(t),o=Math.sin(t);return[r.clone().multiplyScalar(a).addScaledVector(i,o),i.clone().multiplyScalar(a).addScaledVector(r,-o)]}var ll=(e,t=0)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++)n.getY(e)<t&&n.setY(e,t);return e},ul=(e,t)=>{let n=1-2*(e+.5)/t,r=Math.sqrt(1-n*n),i=e*2.399963;return new $(Math.cos(i)*r,n,Math.sin(i)*r)};function dl(e,t,n,r,i,a,o=0){let s=new yt(1,o),c=s.attributes.position,l=new Float32Array(c.count*3),u=new Float32Array(c.count*3),d=new $;for(let o=0;o<c.count;o++){let s=c.getX(o),f=c.getY(o),p=c.getZ(o),m=.82+.36*Ot(s*1.7+r,p*1.7+f*1.3+r*.7),h=e.x+s*m*t,g=e.y+f*m*t*n,_=e.z+p*m*t;c.setXYZ(o,h,g,_),d.set(h-i.x,g-i.y,_-i.z).normalize().multiplyScalar(.5).add(new $(s,f+.2,p)).normalize(),l[o*3]=d.x,l[o*3+1]=d.y,l[o*3+2]=d.z;let v=a(h,g,_);u[o*3]=v,u[o*3+1]=v,u[o*3+2]=v}return s.deleteAttribute(`uv`),s.setAttribute(`normal`,new ee(l,3)),s.setAttribute(`color`,new ee(u,3)),s.index?s.toNonIndexed():s}function fl(e,{h:t=7.4,r:n=2.5,squash:r=.85,shade:i=1,cards:a=26}={}){let o=Pe(e*7919+13),s=n*r,c=t-s,l=new $(0,c,0),u=Math.min(1.25,Math.max(.7,r)),d=t*.45,f=.16+n*.06,p={c:new $((o()-.5)*n*.2,0,(o()-.5)*n*.2),r:n*(.58+.08*o())};p.c.y=t-p.r*u*.98;let m=[p],h=o()*Math.PI*2;for(let e=0;e<4;e++){let t=h+e*Math.PI/2+(o()-.5)*.6,r=n*(.42+.14*o());m.push({c:new $(Math.cos(t)*r,c+s*(-.42+.4*o()),Math.sin(t)*r),r:n*(.46+.16*o())})}let g=[rl([{r:f*1.35,y:0},{r:f,y:d*.5},{r:f*.7,y:d}],6,e=>.8+e*.1)],_=2+Math.floor(o()*2);for(let e=0;e<_;e++){let t=m[1+e],n=d*(.7+.25*o());g.push(il(new $(0,n,0),new $(t.c.x*.8,t.c.y-t.r*u*.3,t.c.z*.8),f*.55,f*.25,4,[.85,.95]))}let v=al(g),y=(e,t,r)=>Math.hypot(e/(n*1.08),(t-c)/s,r/(n*1.08)),b=al(m.map((t,n)=>dl(t.c,t.r*.8,u,e+n*3.1,l,(e,t,r)=>{let a=0;return m.forEach((i,o)=>{o!==n&&(a=Math.max(a,1-Math.hypot(e-i.c.x,(t-i.c.y)/u,r-i.c.z)/i.r))}),i*(.4+.26*Math.min(1,Math.max(0,(t-c+s)/(2*s))))*(.72+.28*ol(.25,.95,y(e,t,r)))*(1-.3*ol(.1,.5,a))}))),x=Xc(),S=Math.round(a*1.7),C=Math.ceil((S-3)/m.length);m.forEach((e,t)=>{let n=t?new $(-e.c.x,0,-e.c.z).normalize():new $(0,-1,0),r=o()*Math.PI*2,a=Math.round(C/(t?.62:.72)),d=0;for(let f=0;f<a&&d<C;f++){let p=ul(f,a).applyAxisAngle(Yc,r);if(p.y<(t?-.55:-.3)||t&&p.dot(n)>.5)continue;d++;let m=new $(e.c.x+p.x*e.r*.8,e.c.y+p.y*e.r*.8*u,e.c.z+p.z*e.r*.8).add(new $(o()-.5,o()-.5,o()-.5).multiplyScalar(e.r*.16)),[h,g]=cl(new $(p.x,p.y*.55,p.z).add(new $(o()-.5,(o()-.5)*.5,o()-.5).multiplyScalar(1)).normalize(),(o()-.5)*.9),_=e.r*(.74+.34*o()),v=i*(.76+.3*Math.min(1,Math.max(0,(m.y-c+s)/(2*s))))*(.92+.16*o()),y=p.clone().multiplyScalar(.6).add(new $().subVectors(m,l).normalize().multiplyScalar(.4)).add(new $(0,.25,0)).normalize();Qc(x,m,h,g,_,_,Vc.LEAF,y,[v*.88,v*1.06])}});for(let e=0;e<3;e++){let t=e*Math.PI/3+o()*.3,[r,a]=cl(new $(Math.cos(t),(o()-.5)*.4,Math.sin(t)).normalize(),(o()-.5)*.6),d=new $((o()-.5)*n*.3,c+(o()-.2)*s*.4,(o()-.5)*n*.3);Qc(x,d,r,a,n*1.5,n*1.5*u,Vc.LEAF,Zc(d,l).lerp(Yc,.3).normalize(),i*.8)}return sl(x,y,.42,{amt:.18,from:c,to:c-s},.1,.5),{cards:ll(el(x),.02),core:b,trunk:v,snow:null,species:`broadleaf`,dims:{h:t,r:n,squash:r,seed:e}}}function pl(e,{h:t=7.6,r:n=2.2,droop:r=.35,shade:i=1,snow:a=!1}={}){let o=Pe(e*104729+7),s=new $(0,t*.45,0),c=rl([{r:.32,y:0},{r:.22,y:t*.3}],5,e=>.8+e*.15),l=n*.55,u=t*.15,d=nl(rl([{r:.001,y:u},{r:l,y:u+.05},{r:l*.5,y:u+(t-u)*.52},{r:0,y:t*.97}],6),(e,n)=>.5*i*(.85+.3*(n-u)/(t-u))),f=Xc(),p=Xc(),[m,h,g,_]=Vc.BOUGH,v=h+(_-h)*.52;for(let e=0;e<7;e++){let c=e/6,l=u+.3+(t*.88-u-.3)*c**.94,d=n*(1-.82*c)*(.9+.2*o()),y=Math.round(5-2*c),b=o()*Math.PI*2;for(let t=0;t<y;t++){let n=b+Math.PI*2/y*t+(o()-.5)*.3,u=r*(.75+.5*o()),x=e=>new $(Math.cos(n)*Math.cos(e),-Math.sin(e),Math.sin(n)*Math.cos(e)),S=new $(-Math.sin(n),0,Math.cos(n)),C=(t%2?1:-1)*(.75+.35*o()),w=d*1.25*(.9+.2*o()),T=w*1,E=new $(0,l+(o()-.5)*.25,0),D=i*(.8+.3*c)*(.92+.16*o()),O=(t,n,r,i,o,c,l)=>{let u=new $().crossVectors(S,n).normalize(),d=S.clone().multiplyScalar(Math.cos(C)).addScaledVector(u,Math.sin(C)).normalize(),m=t.clone().addScaledVector(n,r*.5),h=Zc(m,s);if(Qc(f,m,d,n,i,r,o,h,[c,l]),a&&e>=3){let e=new $().crossVectors(d,n).normalize();e.y<0&&e.negate(),Qc(p,m.clone().addScaledVector(e,.06).addScaledVector(n,-r*.04),d,n,i*.8,r*.85,o,h.clone().lerp(Yc,.5).normalize(),1)}};if(e<3){let e=x(u*.55),t=x(u*1.7+.12),n=w*.52,r=w*.52;O(E,e,n,T,[m,h,g,v],D*.85,D*.95),O(E.clone().addScaledVector(e,n),t,r,T,[m,v,g,_],D*.95,D*1.05)}else O(E,x(u),w,T,Vc.BOUGH,D*.85,D*1.05)}}let y=t*.2,b=n*.45,x=o()*Math.PI;for(let e=0;e<2;e++){let n=x+e*Math.PI/2,r=new $(Math.cos(n),0,Math.sin(n));Qc(f,new $(0,t-y/2-.05,0),r,Yc,b,y,Vc.BOUGH,new $(0,1,0),[i*.95,i*1.05])}return sl(f,(e,r,i)=>Math.hypot(e,i)/Math.max(.35,n*(1-.85*Math.min(1,Math.max(0,(r-u)/(t-u))))),.4,null,.22),{cards:ll(el(f),.02),core:d,trunk:c,snow:a?ll(el(p),.02):null,species:`conifer`,dims:{h:t,r:n,droop:r,seed:e}}}function ml(e,{h:t=8,bend:n=.9,fronds:r=10}={}){let i=Pe(e*6007+3),a=i()*Math.PI*2,o=Math.cos(a)*n,s=Math.sin(a)*n,c=[];for(let e=0;e<=6;e++){let n=e/6;c.push({r:.4-.18*n,y:n*t,x:o*n*n,z:s*n*n})}let l=rl(c,6,e=>e%2?.82:1.02),u=new $(o,t,s),d=al([l,nl(rl([{r:.3,y:t-.2,x:o,z:s},{r:.42,y:t+.15,x:o,z:s},{r:0,y:t+.55,x:o,z:s}],6),()=>.7)]),f=Xc(),[p,m,h,g]=Vc.FROND,_=(m+g)/2;for(let e=0;e<r;e++){let t=e/r*Math.PI*2+(i()-.5)*.4,n=.35-i()*.5,a=1.7+i()*.5,o=1.1+i()*.3,s=new $(Math.cos(t),0,Math.sin(t)),c=new $(-Math.sin(t),0,Math.cos(t)),l=s.clone().multiplyScalar(Math.cos(n)).setY(Math.sin(n)),d=s.clone().multiplyScalar(Math.cos(n-.6)).setY(Math.sin(n-.6)),v=u.clone().add(new $(0,.2,0)),y=v.clone().addScaledVector(l,a/2),b=v.clone().addScaledVector(l,a).clone().addScaledVector(d,a/2),x=(i()-.5)*.5,S=c.clone().applyAxisAngle(s,x),C=.85+.2*i();Qc(f,y,S,l,o,a,[p,m,h,_],Zc(y,u),[C*.85,C]),Qc(f,b,S,d,o,a,[p,_,h,g],Zc(b,u),[C,C*1.05])}return sl(f,(e,t,n)=>Math.hypot(e-u.x,t-u.y,n-u.z)/3.2,.3),{cards:ll(el(f),.02),core:null,trunk:d,snow:null,species:`palm`}}function hl(e,{r:t=1.8,h:n=1.6,tuftMix:r=0,shade:i=1}={}){let a=Pe(e*3571+11),o=n*.5,s=new $(0,o,0),c=new yt(1,0),l=c.attributes.position;for(let e=0;e<l.count;e++)l.setXYZ(e,l.getX(e)*t*.65,o+l.getY(e)*n*.42,l.getZ(e)*t*.65);c.computeVertexNormals();let u=nl(c,(e,t)=>.45*i*(.85+.3*t/n)),d=Xc();for(let e=0;e<8;e++){let c=e/8*Math.PI*2+a()*.5,l=a()<r,u=new $(Math.cos(c),.15+a()*.5,Math.sin(c)).normalize(),f=new $(u.x*t*.55,o+u.y*n*.3,u.z*t*.55),p=i*(.8+.25*a());if(l){let e=new $(-Math.sin(c),0,Math.cos(c)),r=n*(.8+.4*a());Qc(d,new $(f.x,r/2,f.z),e,Yc,t*1.1,r,Vc.TUFT,Zc(f,s),[p*.8,p*1.05])}else{let[e,r]=cl(u,a()*Math.PI*2),i=t*(.9+.3*a());Qc(d,f,e,r,i,n/t*i*1.1,Vc.LEAF,Zc(f,s),p)}}return sl(d,(e,r,i)=>Math.hypot(e/t,(r-o)/n*1.6,i/t)*1.2,.32,null,.08,.5),{cards:ll(el(d),.02),core:u,trunk:tl(!1),snow:null,species:`shrub`}}function gl(e,{h:t=0}={}){let n=Pe(e*2741+5),r=t||4.5+n()*2.5,i=.38+n()*.08,a=e=>e%2?.9:1.04,o=[rl([{r:i*1.05,y:0},{r:i,y:r*.5},{r:i*.95,y:r-i},{r:i*.67,y:r-i*.32},{r:0,y:r}],10,e=>.82+.06*Math.min(e,3),a)],s=1+Math.floor(n()*3),c=n()*Math.PI*2;for(let e=0;e<s;e++){let t=c+Math.PI*2/s*e+(n()-.5)*.6,l=r*(.3+.25*n()),u=i*(2+n()*.8),d=i*(.62+.12*n()),f=Math.cos(t)*u,p=Math.sin(t)*u,m=Math.min(r-.3,l+r*(.25+.2*n()));o.push(il(new $(Math.cos(t)*i*.4,l,Math.sin(t)*i*.4),new $(f,l+d*1.2,p),d,d,10,[.85,.92])),o.push(rl([{r:d,y:l+d*.6,x:f,z:p},{r:d*.95,y:m,x:f,z:p},{r:d*.67,y:m+d*.68,x:f,z:p},{r:0,y:m+d*.95,x:f,z:p}],10,e=>.88+.05*e,a))}return{cards:tl(!0),core:null,trunk:al(o),snow:null,species:`cactus`}}function _l(e,{h:t=.6,w:n=.9}={}){let r=Pe(e*811+1),i=Xc(),a=r()*Math.PI;for(let e=0;e<3;e++){let r=a+e*Math.PI/3,o=new $(Math.cos(r),0,Math.sin(r)),s=new $(-Math.sin(r),0,Math.cos(r));Qc(i,new $(0,t/2,0),o,Yc,n,t,Vc.TUFT,s.multiplyScalar(.3).add(Yc).normalize(),[.75,1.05])}return{cards:el(i),core:null,trunk:null,snow:null}}function vl(e,{h:t=7.4,r:n=2.4,squash:r=.85,droop:i=.35,seed:a=1}={}){let o=Xc(),s=Pe(a*4513+29);if(e===`conifer`){let e=t*.14,r=new $(0,t*.45,0),[a,c,l,u]=Vc.BOUGH,d=(a+l)/2;$c(o,nl(rl([{r:n*.58,y:e},{r:0,y:t*.97}],6),(n,r)=>.4+.2*(r-e)/(t-e)),Hc.BOUGH);let f=s()*Math.PI;for(let e=0;e<3;e++){let r=f+e*Math.PI/3,i=Math.cos(r)*n*1.05,s=Math.sin(r)*n*1.05,p=new $(-Math.sin(r)*.35,1,Math.cos(r)*.35).normalize();for(let[e,n,r,f,m,h]of[[-i,t*.1,-s,a,c,.7],[i,t*.1,s,l,c,.7],[0,t,0,d,u,1]])o.p.push(e,n,r),o.n.push(p.x,p.y,p.z),o.uv.push(f,m),o.c.push(h,h,h)}for(let a=0;a<2;a++){let s=a,c=e+t*(.22+.48*s),l=n*(1-.62*s);for(let e=0;e<5;e++){let n=f+Math.PI*2/5*e+Math.PI/5*a,u=Math.max(i,.3)+.25+.15*s,d=new $(Math.cos(n)*Math.cos(u),-Math.sin(u),Math.sin(n)*Math.cos(u)),p=new $(-Math.sin(n),0,Math.cos(n)),m=new $().crossVectors(p,d).normalize(),h=(e%2?1:-1)*.35,g=p.clone().multiplyScalar(Math.cos(h)).addScaledVector(m,Math.sin(h)).normalize(),_=l*1.2+t*.05,v=new $(0,c,0).addScaledVector(d,_*.5),y=.8+.3*s;Qc(o,v,g,d,_*1.25,_,Vc.BOUGH,Zc(v,r),[y*.85,y*1.05])}}sl(o,(r,i,a)=>Math.hypot(r,a)/Math.max(.35,n*(1-.85*Math.min(1,Math.max(0,(i-e)/(t-e))))),.36,null,.2)}else{let e=n*r,i=t-e,c=new $(0,i,0),l=Math.min(1.25,Math.max(.7,r)),u=(t,r,a)=>Math.hypot(t/(n*1.08),(r-i)/e,a/(n*1.08)),d=o.p.length/3;$c(o,nl(rl([{r:n*.42,y:i-e*.62},{r:n*.78,y:i+e*.05},{r:0,y:i+e*.9}],5),(t,n)=>.4+.3*Math.min(1,Math.max(0,(n-(i-e))/(2*e)))),Hc.LEAF);let f=o.p.length/3-d;for(let t=0,r=0;t<12&&r<8;t++){let u=ul(t,12).applyAxisAngle(Yc,a*1.7);if(u.y<-.62)continue;r++;let d=new $(u.x*n*.72,i+u.y*e*.7,u.z*n*.72),[f,p]=cl(new $(u.x,u.y*.6,u.z).add(new $(s()-.5,(s()-.5)*.5,s()-.5).multiplyScalar(.9)).normalize(),(s()-.5)*.8),m=n*(1+.3*s()),h=(.78+.28*(u.y+1)/2)*(.94+.12*s()),g=u.clone().multiplyScalar(.6).add(new $().subVectors(d,c).normalize().multiplyScalar(.4)).add(new $(0,.25,0)).normalize();Qc(o,d,f,p,m,m*Math.min(1.1,Math.max(.8,l)),Vc.LEAF,g,[h*.88,h*1.06])}let p={p:o.p.slice((d+f)*3),c:o.c.slice((d+f)*3)};sl(p,u,.36,{amt:.15,from:i,to:i-e},.1,.35),o.c.splice((d+f)*3,p.c.length,...p.c)}return{cards:ll(el(o),.02),core:null,trunk:null,snow:null}}var yl=Object.assign({"./pit/alpine.js":Ea,"./pit/capital.js":bo,"./pit/circuitDay.js":Io,"./pit/clear.js":Qa,"./pit/coastal.js":Ko,"./pit/desertNight.js":ls,"./pit/fiesta.js":Ss,"./pit/forest.js":zs,"./pit/neonStreet.js":Ws,"./pit/orchard.js":rc,"./pit/place.js":na,"./pit/rowKit.js":_o,"./pit/spaceport.js":vc}),bl=e=>yl[`./pit/${e}.js`]??null,xl={name:`circuitDay`,sky:{top:2056136,bot:9421294,rainTop:5664908,rainBot:10136509,sunGlow:1},fog:[320,1500],sun:{color:16772560,intensity:4.2,dir:[-.5,.64,-.58],rainColor:11124184,rainIntensity:1.6},hemi:{sky:11982079,ground:4876858,intensity:.32},ground:{g1:5932092,g2:5208118,far:4746294,rock:9077872,amp:24,rockFrom:34,patch:[.6,.55,.34],patchAmt:.5,patch2:[.4,.47,.36],patch2Amt:.55,hills:{n:12,h:[14,30],r:[70,130]},slope:{color:9077872,from:.1,to:.24,amt:.9},strata:{scale:2.6,amt:.25},grid:null},gravel:[14205324,13481600],road:{color:3948098,rubber:1,dust:[.5,.46,.4],dustAmt:.3,bump:.5},barrier:`mixed`,houses:`farm`,facade:{h:.32,amt:.14},trees:`temperate`,treeNear:130,treeFar:60,treeMaxH:60,treeScale:1,snowbanks:!1,puddles:!1,ambientRain:0,ambientWet:0,rainParticles:!1,buildings:null,neon:!1,wall:null,clouds:!0,cloudCover:.42,night:!1,landmark:`ferris`,treePalettes:null,standPalettes:null,flagColors:null,scenery:null,sea:null,fx:{sat:1,tint:[1,1,1]},mood:{exposure:.97,bloom:.5,env:.2,envKind:`sky`,asphalt:.8,asphaltEnv:.25,ao:.6,contrast:1.44,sat:1.32,vignette:.2}},Sl=(e,t={})=>{let n={...e};for(let[r,i]of Object.entries(t))n[r]=i&&typeof i==`object`&&!Array.isArray(i)&&typeof i!=`function`&&e[r]&&typeof e[r]==`object`&&!Array.isArray(e[r])?{...e[r],...i}:i;return n};function Cl(e,t){return e?[2.6,.2,.1]:t?[.38,.05,.035]:[.16,.03,.025]}function wl(e){if(e.pit)return e.pit;switch(e.name){case`desertNight`:return{wall:12883306,plinth:9067058,upper:14135418,roof:7225392,fascia:4860956,accent:15253616,door:3810328,trim:15983300,awning:12868664,canopy:15127204,crenel:!1,snow:!1,neon:!1,glow:15245392};case`alpine`:return{wall:15985890,plinth:6045744,upper:16249836,roof:4074012,fascia:4074012,accent:9117214,door:2759700,trim:7030064,awning:7030064,canopy:4861984,crenel:!1,snow:!0,neon:!1,glow:0};case`neonStreet`:return{wall:1712176,plinth:1053724,upper:2238520,roof:790552,fascia:1316896,accent:16722902,door:460812,trim:3818584,awning:1185310,canopy:1053724,crenel:!1,snow:!1,neon:!0,glow:2617599};case`coastal`:return{wall:16184298,plinth:13943968,upper:16775924,roof:12868154,fascia:1732270,accent:1734840,door:2375256,trim:1734840,awning:16250094,canopy:16052454,crenel:!1,snow:!1,neon:!1,glow:0};case`fiesta`:return{wall:15324080,plinth:11028268,upper:16049350,roof:11685424,fascia:1343612,accent:16751135,door:5909020,trim:1483676,awning:15218319,canopy:15909450,crenel:!1,snow:!1,neon:!1,glow:0};case`forest`:return{wall:6968128,plinth:3812386,upper:5916214,roof:2373160,fascia:2365456,accent:4025146,door:1708558,trim:9071176,awning:2902576,canopy:3811868,crenel:!1,snow:!1,neon:!1,glow:0};case`circuitDay`:return{wall:12038566,plinth:7235680,upper:13157046,roof:4867390,fascia:3814444,accent:9251362,door:2762274,trim:9077880,awning:8007208,canopy:6051406,crenel:!0,snow:!1,neon:!1,glow:0};default:return{wall:12038566,plinth:7235680,upper:13157046,roof:4867390,fascia:3814444,accent:9251362,door:2762274,trim:9077880,awning:8007208,canopy:6051406,crenel:!0,snow:!1,neon:!1,glow:0}}}function Tl(){let e=typeof document<`u`?document.createElement(`canvas`):null,t=e?.getContext?.(`2d`);if(!t?.fillRect)return new at(new Uint8Array([120,120,140,255]),1,1);e.width=e.height=256;let n=Pe(5);t.fillStyle=`#161a2e`,t.fillRect(0,0,256,256);for(let e=4;e<256;e+=10)for(let r=3;r<256;r+=8){let i=n();t.fillStyle=i<.68?`#22263c`:i<.85?`#e8c27a`:i<.94?`#9fd0ee`:`#e889c4`,t.fillRect(r,e,5,6)}let r=new m(e);return r.wrapS=r.wrapT=Ue,r.colorSpace=x,r.anisotropy=4,r}function El(e,t,n,r=e=>[e.x,e.z]){if(e.length<n*2)return e.length?[e]:[];let i=new Map;for(let n of e){let[e,a]=r(n),o=Math.floor(e/t)+`,`+Math.floor(a/t),s=i.get(o);s||i.set(o,s={l:[],x:0,z:0}),s.l.push(n),s.x+=e,s.z+=a}let a=[...i.values()];for(let e of a)e.x/=e.l.length,e.z/=e.l.length;let o=a.filter(e=>e.l.length>=n);if(!o.length)return[e];for(let e of a)if(e.l.length<n){let t=o[0],n=1/0;for(let r of o){let i=(r.x-e.x)**2+(r.z-e.z)**2;i<n&&(n=i,t=r)}t.l.push(...e.l)}return o.map(e=>e.l)}var Dl=.85;function Ol(e){let t=Sl(xl,e),n=new pt,r=[],i=null,u=null,f=null,p=null,m=null,h=null,g=null,v=null,x={rain:0,wet:0},S={},C={rain:0,sat:1,tint:[1,1,1],time:0,lift:0},w={fogNear:120,fogFar:780},T=2,E=2048,D=1,O=1,k=null,j=null,M=null,re=null,ie=null,oe=[],F=0,le=null,ue=[],de=null,fe=null,pe=null,me=[],L=null,ve=null,ye=null,R=null,xe=[],Ce=[],we=[],Te=(e,t,n=0)=>!we.some(r=>(r.x-e)**2+(r.z-t)**2<(r.r+n)**2),Ee=(e,t,n)=>we.push({x:e,z:t,r:n}),Oe=[],Ae=1.2,je=(e,t,n,r,i,a=4)=>{let o=Math.cos(i),s=-Math.sin(i),c=Math.sin(i),l=Math.cos(i),u=[],d=Math.max(1,Math.ceil(n/a)),f=Math.max(1,Math.ceil(r/a));for(let i=0;i<=d;i++)for(let a=0;a<=f;a++){if(i>0&&i<d&&a>0&&a<f)continue;let p=(i/d-.5)*n,m=(a/f-.5)*r;u.push([e+o*p+c*m,t+s*p+l*m])}return u},H={hi:0,lo:0},Me=(e,t,n,r,i)=>{let a;if(n==null)a=[[e,t],[e+r,t],[e-r,t],[e,t+r],[e,t-r]];else{a=je(e,t,n,r,i);let o=Math.cos(i),s=-Math.sin(i),c=Math.sin(i),l=Math.cos(i),u=Math.max(2,Math.ceil(r/4));for(let i=0;i<=4;i++)for(let d=0;d<=u;d++){let f=(i/4-.5)*n,p=(d/u-.5)*r;a.push([e+o*f+c*p,t+s*f+l*p])}}let o=-1e9,s=1e9;for(let e of a){let t=xt(e[0],e[1]);t>o&&(o=t),t<s&&(s=t)}return{hi:o,lo:s}},W=(e,t,n,r,i,a=0,o=0)=>{let s=r==null?u.clearance(t,n)>=i+Ae+o:je(t,n,r,i,a).every(e=>u.clearance(e[0],e[1])>=Ae+o);return s&&(H=Me(t,n,r,i,a),Oe.push(r==null?{kind:e,x:t,z:n,r:i,y:H.hi,lo:H.lo}:{kind:e,x:t,z:n,w:r,l:i,yaw:a,y:H.hi,lo:H.lo})),s},Ne=(e,t,n,r,i,a,o)=>{let s=H,c=s.hi-s.lo+.8;c>.9&&e.box(t,s.lo-.8+c/2,n,r,c,i,a,o)},Fe=(e={})=>new N({roughness:.9,metalness:0,...e}),Ie=(e={})=>Fe({vertexColors:!0,side:2,...e}),K=e=>(r.push(e),e),Re={value:new J(0,1,0)},He={value:new P(0)},Ue={value:0},We={value:1},Ke={value:0},Ye={value:1},Xe={value:new J(0,-1e3,0)},Qe=()=>{We.value=(T===0?0:T===1?.62:1)*(1+F*.85),Ye.value=T===0?0:T===1?.72:1},$e=(e,{amp:t=.14,h0:n=1.2,h1:r=7,freq:i=1.55,tag:a=`w`}={})=>{let o=e.onBeforeCompile,s=e.customProgramCacheKey;return e.onBeforeCompile=(a,s)=>{o?.call(e,a,s),a.uniforms.uWindTime=Ue,a.uniforms.uWindAmt=We,a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWindTime, uWindAmt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        if (uWindAmt > 0.001) {
          #ifdef USE_INSTANCING
            vec3 wBase = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          #else
            vec3 wBase = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          #endif
          float bend = smoothstep(${n.toFixed(3)}, ${r.toFixed(3)}, position.y);
          float ph = uWindTime * ${i.toFixed(3)} + wBase.x * 0.17 + wBase.z * 0.13 + position.x * 0.45 + position.z * 0.35;
          float gust = 0.72 + 0.28 * sin(uWindTime * 0.55 + (wBase.x - wBase.z) * 0.045);
          float sway = (sin(ph) + 0.38 * sin(ph * 2.13 + 1.1)) * ${t.toFixed(4)} * bend * uWindAmt * gust;
          transformed.x += sway;
          transformed.z += sway * 0.62 + cos(ph * 1.37) * ${(t*.28).toFixed(4)} * bend * uWindAmt;
          transformed.y -= abs(sway) * 0.12;
        }`)},e.customProgramCacheKey=()=>(s?s.call(e):``)+`wind_${a}_${t}_${n}_${r}_${i}`,e.userData.uWindAmt=We,e},tt=(e,t=!1)=>{let n=e.onBeforeCompile,r=e.customProgramCacheKey;return e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.uniforms.uCrowdTime=Ke,r.uniforms.uCrowdAmp=Ye,r.uniforms.uCrowdFocus=Xe,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uCrowdTime, uCrowdAmp; uniform vec3 uCrowdFocus;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        if (uCrowdAmp > 0.001) {
          #ifdef USE_INSTANCING
            vec3 cPos = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          #else
            vec3 cPos = vec3(0.0);
          #endif
          float ch = fract(sin(dot(cPos.xz, vec2(12.9898, 78.233))) * 43758.5453);
          float near = 1.0 - smoothstep(18.0, 78.0, length(cPos.xz - uCrowdFocus.xz));
          float rate = 3.2 + ch * 2.6 + near * 2.8;
          float ph = uCrowdTime * rate + ch * 25.13;
          float hop = max(0.0, sin(ph)) * (0.04 + 0.14 * near) * uCrowdAmp;
          float sway = sin(uCrowdTime * (1.5 + ch * 1.1) + ch * 17.3) * 0.032 * uCrowdAmp;
          transformed.y += hop;
          transformed.x += sway * smoothstep(0.15, 1.1, position.y);
          ${t?`
          float upper = smoothstep(0.52, 0.90, position.y);
          float cheer = (0.30 + 0.70 * near) * (0.5 + 0.5 * sin(ph * 1.15 + sign(position.x) * 0.5));
          transformed.y += upper * cheer * 0.16 * uCrowdAmp;
          transformed.x += sign(position.x) * upper * cheer * 0.08 * uCrowdAmp;`:``}
        }`)},e.customProgramCacheKey=()=>(r?r.call(e):``)+(t?`crowdBody`:`crowdHead`),e},rt=e=>{let t=e.onBeforeCompile,n=e.customProgramCacheKey;return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWindTime=Ue,n.uniforms.uWindAmt=We,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uWindTime, uWindAmt;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          #ifdef USE_INSTANCING
            vec3 fPos = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
          #else
            vec3 fPos = vec3(0.0);
          #endif
          float fx = clamp(position.x / 2.2, 0.0, 1.0);
          float w = max(0.35, uWindAmt);
          float ph = uWindTime * (5.2 + 2.4 * w) - fx * 5.0 + (fPos.x + fPos.z) * 0.14;
          float amp = (0.14 + 0.14 * w) * fx * fx;
          transformed.z += sin(ph) * amp;
          transformed.y += cos(ph * 0.85 + 0.6) * amp * 0.24;
        }`)},e.customProgramCacheKey=()=>(n?n.call(e):``)+`flagWave`,e},it=e=>{let t=e.onBeforeCompile,n=e.customProgramCacheKey;return e.onBeforeCompile=(e,n)=>{t(e,n),e.uniforms.uLeafSun=Re,e.uniforms.uLeafTrans=He,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uLeafSun; uniform vec3 uLeafTrans;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          vec3 sunV = normalize((viewMatrix * vec4(uLeafSun, 0.0)).xyz);
          float look = pow(clamp(dot(-normalize(vViewPosition), sunV), 0.0, 1.0), 3.0);
          float away = clamp(0.5 - 0.5 * dot(normal, sunV), 0.0, 1.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * uLeafTrans * look * away * away;
        }`)},e.customProgramCacheKey=()=>n()+`leafT`,e},at=()=>{p&&(Re.value.copy(p.userData.dir),He.value.copy(p.color).multiplyScalar(t.night?0:p.intensity*.7/Math.PI),He.value.r*=1,He.value.g*=1.06,He.value.b*=.55)},ot=(e,t,r,i=!1,a=!0)=>{let o=new I(K(e.geometry()),t);return o.name=r,o.matrixAutoUpdate=!1,o.updateMatrix(),o.castShadow=i,o.receiveShadow=a,n.add(o),o},st=(e,t,n=0)=>{let r=u.at(e,t);return r.y+=n,[r.x,r.y,r.z]};function lt(e,t,n){let r=u,i=r.n,a=0xde0b6b3a7640000,o=0;for(let n=0;n<i;n+=3){let i=e-r.px[n],s=t-r.pz[n],c=i*i+s*s;c<a&&(a=c,o=n)}let s=o;for(let n=-3;n<=3;n++){let c=(s+n+i)%i,l=e-r.px[c],u=t-r.pz[c],d=l*l+u*u;d<a&&(a=d,o=c)}let c=e-r.px[o],l=t-r.pz[o],d=c*r.tx[o]+l*r.tz[o],f=(r.py[(o+1)%i]-r.py[(o-1+i)%i])/(2*r.ds);return n.i=o,n.y=r.py[o]+ce(d,-r.ds,r.ds)*f,n.dist=Math.sqrt(a),n.d=c*r.nx[o]+l*r.nz[o],n.s=o*r.ds+d,n}let ft={};function ht(e,n,r=ft){let i=u;lt(e,n,r);let a=r.dist-i.half[r.i];r.e=a;let o=t.ground.amp*l(110,340,a),s=(Math.sin(e*.011+1.3)*Math.cos(n*.013+.4)*.5+Math.sin(e*.027+n*.019)*.28+Math.sin(n*.045-e*.03)*.12+.3+(Je(e/150+3.7,n/150-1.9)-.5)*.7)*o+(Math.sin(e*.09)*Math.cos(n*.08)*1.2+(Ot(e/34+9.1,n/34+4.3)-.5)*2.4)*l(40,100,a);for(let t=0;t<Ce.length;t++){let r=Ce[t],i=e-r.x,o=n-r.z,c=i*i+o*o;if(c>=r.r2)continue;let u=Math.sqrt(c)/r.r*(.82+.36*Ot(e/47+r.ph,n/47-r.ph)),d=1-Math.min(1,u*u);s+=r.flat?r.h*l(.05,.3,d)+(d>0?.06*r.h*Ot(e/23,n/23)*l(.05,.3,d):0):r.h*d*d+r.h*d*.22*(1-Math.abs(2*Ot(e/31+r.ph,n/31)-1))*l(40,120,a)}let c=d(r.y-.15-.45*(1-l(10,26,a)),s,l(24,100,a));if(!t.sea)return c;let f=t.sea.mask(e,n)*l(28,70,a);return d(c,t.sea.level-7,f)}function vt(e,t){return u.clearance(e,t)}function xt(e,t){return ht(e,t,{})}function St(e,r){i=e,u=r;let C=r,N=C.n,F=C.length,L=Pe(r.seed??7),ve=t.ground.hills;if(g=i.fog,v=i.background,i.background=new P(t.sky.bot),w.fogNear=t.fog[0],w.fogFar=t.fog[1],i.fog=new ut(t.sky.bot,w.fogNear,w.fogFar*O),ve&&ve.n){let e=Pe((r.seed??7)*13+5),n=0,i=0;for(let e=0;e<N;e++)n+=C.px[e],i+=C.pz[e];n/=N,i/=N;let a=C.at(0,C.halfAt(0)+60);for(let r=0;r<400&&Ce.length<ve.n;r++){let r=e()*Math.PI*2,o=60+e()*520,s=n+Math.cos(r)*o,c=i+Math.sin(r)*o,l=d(ve.r[0],ve.r[1],e()),u=d(ve.h[0],ve.h[1],e()*e())*(.6+.4*l/ve.r[1]);C.clearance(s,c)<l*.3+26||Math.hypot(s-a.x,c-a.z)<l+150||t.sea&&t.sea.mask(s,c)>.02||Ce.some(e=>Math.hypot(e.x-s,e.z-c)<(e.r+l)*.42)||Ce.push({x:s,z:c,r:l,r2:l*l,h:u,ph:e()*20,flat:!!ve.flat})}}m=new qe(t.hemi.sky,t.hemi.ground,t.hemi.intensity),p=new be(t.sun.color,t.sun.intensity),p.userData.dir=new J(...t.sun.dir).normalize(),p.position.copy(p.userData.dir).multiplyScalar(260),p.castShadow=!0,p.shadow.mapSize.set(E,E),Object.assign(p.shadow.camera,{near:100,far:460,left:-90,right:90,top:90,bottom:-90}),p.shadow.bias=-12e-5,p.shadow.normalBias=.06,p.shadow.radius=2.5,p.shadow.blurSamples=8,p.shadow.intensity=1,n.add(m,p,p.target),at(),S.asphalt=K(Se(Fe({vertexColors:!0,side:2,roughness:t.mood.asphalt}),t.road));let ye=t.ground,R={fine:.2,fineScale:5.3,mid:.2,midScale:13,coarse:.16,coarseScale:83,bump:.3,patch:ye.patch,patchAmt:ye.patchAmt??0,patch2:ye.patch2,patch2Amt:ye.patch2Amt??0,slope:ye.slope||null,strata:ye.strata||null,grid:ye.grid||null};S.terrain=K(De(Ie(),R)),S.verge=K(De(Ie(),{...R,mow:{w:3.6,amt:.1,near:25,lush:.6,dry:.35}})),S.deco=K(De(Ie(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0})),S.walls=K(De(Ie(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0,surf:!0})),S.facade=K(De(Ie(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0,courses:t.facade,surf:!0})),S.glass=K(Fe({color:5924466,roughness:.1,metalness:.8,envMapIntensity:1})),t.night&&(S.glow=K(new c({vertexColors:!0}))),S.fence=K(Fe({map:Le(),transparent:!0,depthWrite:!1,side:2,roughness:.55,metalness:.5,color:t.night?12106952:10133672})),S.pit=K(De(Fe({vertexColors:!0,side:2,roughness:t.mood.asphalt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{fine:.16,fineScale:2.3,mid:.14,midScale:5.7,coarse:.12,coarseScale:41,rough:.08,patch:[.38,.38,.39],patchAmt:.5})),S.decal=K(De(Ie({polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{fine:.12,fineScale:2.1,mid:.12,midScale:4,coarse:0,coarseScale:50})),S.kerb=K(De(Ie({roughness:.58,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{fine:.1,fineScale:1.7,mid:.1,midScale:3.3,coarse:.05,coarseScale:29,rough:.08})),S.decal2=K(Ie({polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),S.gravel=K(De(Ie({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{fine:.36,fineScale:1.5,mid:.16,midScale:1.9,coarse:.1,coarseScale:23,bump:.45})),S.tire=K(Fe({roughness:.92})),S.ao=K(new c({color:0,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,side:2,forceSinglePass:!0})),S.aoInst=K(S.ao.clone()),S.foliage=K($e(De(Fe({vertexColors:!0,roughness:.82}),{fine:.22,fineScale:4.7,mid:.2,midScale:9.1,coarse:.1,coarseScale:37,vertical:!0}),{amp:.1,h0:1.2,h1:6.8,freq:1.55,tag:`core`})),S.trunk=K(De(Fe({color:6964262,vertexColors:!0}),{fine:.25,fineScale:.9,mid:.15,midScale:3,coarse:0,vertical:!0})),S.leaf=K($e(it(Jc(De(Fe({vertexColors:!0,map:Kc(),alphaTest:.38,roughness:.8}),{fine:.18,fineScale:4.7,mid:.2,midScale:9.1,coarse:.12,coarseScale:37,vertical:!0}),Dl)),{amp:.16,h0:1.4,h1:7.5,freq:1.55,tag:`leaf`})),t.trees===`alpine`&&(S.leafSnow=K($e(Jc(Fe({color:15922939,map:Kc(),alphaTest:.38,roughness:.85}),.4),{amp:.11,h0:1.4,h1:7.5,freq:1.35,tag:`snow`}))),n.userData.wind={time:Ue,amt:We},n.userData.crowdAnim={time:Ke,amp:Ye,focus:Xe},Qe();let xe=new ct,we=(e,t,n,r,i,a,o=1.6)=>{let s=Math.cos(a),c=-Math.sin(a),l=Math.sin(a),u=Math.cos(a),d=r/2+o,f=i/2+o,p=(r,i)=>[e+s*r+l*i,t+.07,n+c*r+u*i];xe.quad(p(-d,-f),p(d,-f),p(d,f),p(-d,f),0)},je=K(new Mt({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new P(t.sky.top)},bot:{value:new P(t.sky.bot)},sunDir:{value:p.userData.dir.clone()},sunAmt:{value:t.sky.sunGlow},cAmt:{value:+!!t.clouds},cCover:{value:t.cloudCover??.42},cCol:{value:new P().setScalar(t.cloudTint??.92)},cOct:{value:T===0?1:3},cTime:{value:0},cRain:{value:0},cSeed:{value:(r.seed??7)*.618%1*40}},vertexShader:`varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 bot; uniform vec3 sunDir; uniform float sunAmt;
        uniform float cAmt; uniform float cCover; uniform vec3 cCol; uniform float cOct; uniform float cTime; uniform float cRain; uniform float cSeed;
        varying vec3 vD;
        float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h12(i), h12(i + vec2(1.0, 0.0)), f.x), mix(h12(i + vec2(0.0, 1.0)), h12(i + vec2(1.0, 1.0)), f.x), f.y); }
        float fbm(vec2 p, float oct){
          float v = vn(p) * 0.56, w = 0.56;
          if (oct > 1.5) { v += vn(p * 2.07 + vec2(7.1, 3.3)) * 0.29; w += 0.29; }
          if (oct > 2.5) { v += vn(p * 4.33 + vec2(1.7, 9.2)) * 0.15; w += 0.15; }
          return v / w;
        }
        void main(){
          vec3 d = normalize(vD); float y = d.y;
          float s = max(dot(d, sunDir), 0.0);
          vec2 sh = normalize(sunDir.xz + vec2(1e-4)), dh = normalize(d.xz + vec2(1e-4));
          float az = dot(dh, sh) * 0.5 + 0.5;               // 1 toward the sun's azimuth, 0 opposite
          vec3 zenith = top * vec3(0.62, 0.76, 1.0);
          float yu = max(y, 0.0);
          vec3 c = mix(bot, zenith, pow(yu, 0.42));           // fast fall-off out of the band: deep sky from ~25 deg up
          c *= mix(0.9, 1.0, az);                             // darker away from the sun ...
          c = mix(bot, c, smoothstep(0.0, 0.12, yu));         // ... but the band itself stays the fog colour
          c = mix(c, bot * 0.82, smoothstep(0.0, -0.25, y));  // below the horizon (seen from the menus / hills)
          vec3 mie = vec3(1.0, 0.82, 0.58);
          c += mie * (pow(s, 6.0) * 0.1 + pow(s, 40.0) * 0.16 + pow(s, 400.0) * 0.4) * sunAmt * (1.0 - cRain);
          float occ = 0.0;
          if (cAmt > 0.0 && y > 0.015) {
            vec2 q = d.xz / (y + 0.06) * 1.25 + vec2(cSeed, cSeed * 0.37) + vec2(0.006, 0.0025) * cTime;
            float cover = mix(cCover, 0.95, cRain);
            float n = fbm(q, cOct);
            float lo = (cOct > 1.5 ? 0.7 : 0.76) - 0.42 * cover - 0.3 * smoothstep(0.86, 0.95, cover); // fbm values bunch around 0.5: map coverage onto that range; overcast closes completely (no blue gaps)
            float den = smoothstep(lo, lo + 0.17, n);
            den *= smoothstep(0.015, 0.2, y) * cAmt;           // thin out into the horizon haze
            if (den > 0.001) {
              float lit;
              if (cOct > 1.5) {
                float n2 = fbm(q + sh * 0.16, cOct - 1.0);      // denser toward the sun -> this side is in the cloud's own shadow
                lit = clamp(0.66 + (n - n2) * 5.0, 0.0, 1.0);
              } else lit = 0.85 - 0.3 * den;
              lit *= 1.0 - 0.25 * smoothstep(0.4, 1.0, den) * smoothstep(lo + 0.1, lo + 0.35, n);   // thick cores are greyer
              vec3 base = mix(vec3(0.42, 0.46, 0.56), vec3(0.62, 0.65, 0.7), cRain) * cCol;
              vec3 cc = mix(base, cCol, lit);
              cc += mie * pow(s, 8.0) * 0.35 * (1.0 - den) * sunAmt;  // silver lining on thin edges near the sun
              cc = mix(bot, cc, smoothstep(0.02, 0.45, y) * 0.55 + 0.45); // aerial perspective: distant clouds take the band colour
              c = mix(c, cc, den); occ = den;
            }
          }
          c += mie * smoothstep(0.9993, 0.9997, s) * 6.0 * sunAmt * (1.0 - cRain) * (1.0 - occ);
          gl_FragColor = vec4(c, 1.0);
        }`}));f=new I(K(new y(1e3,16,10)),je),f.renderOrder=-10,f.frustumCulled=!1,n.add(f);let Me=-760,Re=-520;{let e=new Float32Array(115173),r=new Float32Array(115173),i=new Float32Array(38391),a={},o=q(t.ground.g1),s=q(t.ground.g2),c=q(t.ground.far),u=q(t.ground.rock),d=new P,f=t.sea?q(t.sea.sand):null;for(let t=0;t<191;t++)for(let n=0;n<201;n++){let r=Me+n*8,o=Re+t*8,s=t*201+n;e[s*3]=r,e[s*3+1]=ht(r,o,a),e[s*3+2]=o,i[s]=a.e}let p=t.trees===`alpine`||t.night;for(let n=0;n<191;n++)for(let a=0;a<201;a++){let m=Me+a*8,h=Re+n*8,g=n*201+a,_=e[g*3+1],v=i[g],y=e[(n*201+Math.min(200,a+1))*3+1]-e[(n*201+Math.max(0,a-1))*3+1],b=e[(Math.min(190,n+1)*201+a)*3+1]-e[(Math.max(0,n-1)*201+a)*3+1],x=Math.hypot(y,b)/16;d.copy(o).lerp(s,l(.3,.7,Je(m/61+2.3,h/61-5.1))).lerp(c,l(60,240,v)*(.75+.25*Ot(m/130,h/130)));let S=Math.max(l(t.ground.rockFrom,t.ground.rockFrom+22,_)*.8,l(.36,.62,x+(Ot(m/19,h/19)-.5)*.16)*.35);d.lerp(u,S),f&&d.lerp(f,l(t.sea.level+3.5,t.sea.level+.5,_)*l(20,34,v)),d.offsetHSL(0,0,(Ot(m/27+1.7,h/27+8.2)-.5)*(p?.04:.07)),r[g*3]=d.r,r[g*3+1]=d.g,r[g*3+2]=d.b}let m=[];for(let e=0;e<190;e++)for(let t=0;t<200;t++){let n=e*201+t,r=n+1,i=n+201,a=i+1;m.push(n,i,r,r,i,a)}let h=K(new te);h.setAttribute(`position`,new ee(e,3)),h.setAttribute(`color`,new ee(r,3)),h.setIndex(m),h.computeVertexNormals();let g=new I(h,S.terrain);g.name=`terrain`,g.frustumCulled=!1,g.receiveShadow=!0,n.add(g)}let ze=new ct,He=new ct,lt=new ct,St=new ct,Ct=new ct,wt=new ct,kt=q(4540493);{let e=new Float32Array(N),r=new Float32Array(N),i=new Float32Array(N);for(let t=0;t<N;t++)e[t]=Math.min(88,Math.sqrt(24/Math.max(1e-4,Math.abs(C.lineK[t]))));let a=Float32Array.from(e);for(let e=0;e<2;e++)for(let e=N-1;e>=0;e--)a[e]=Math.min(a[e],Math.sqrt(a[(e+1)%N]**2+52*C.ds));for(let e=0;e<N;e++){let t=(e+1)%N;r[e]=ce((a[e]*a[e]-a[t]*a[t])/(2*C.ds*26),0,1),i[e]=ce(Math.abs(C.lineK[e])*a[e]*a[e]/24,0,1)}for(let e=F-64;e<F+30;e+=C.ds){let t=Math.floor((e%F+F)%F/C.ds)%N;r[t]=Math.max(r[t],.45)}let o=C._smooth(r,3),s=C._smooth(i,4),c=[],l=[],u=[],d=[],f=q(t.road.color),p=(e,t,n)=>{c.push(C.px[e]+C.nx[e]*t,C.py[e]+C.liftAt(e,t),C.pz[e]+C.nz[e]*t),l.push(f.r,f.g,f.b),u.push(t,n,C.line[e],o[e]),d.push(C.half[e],s[e])};for(let e=0;e<N;e++){let t=(e+1)%N,n=e*C.ds,r=(e+1)*C.ds,i=C.half[e],a=C.half[t];p(e,-i,n),p(t,a,r),p(e,i,n),p(e,-i,n),p(t,-a,r),p(t,a,r)}let m=K(new te);m.setAttribute(`position`,new gt(c,3)),m.setAttribute(`color`,new gt(l,3)),m.setAttribute(`aRoad`,new gt(u,4)),m.setAttribute(`aRoad2`,new gt(d,2)),m.computeVertexNormals();let h=new I(m,S.asphalt);h.name=`asphalt`,h.matrixAutoUpdate=!1,h.updateMatrix(),h.receiveShadow=!0,n.add(h)}bt(ze,C,e=>C.pitTaper[e]>.02?[C.half[e],C.half[e]+s.asphalt*C.pitTaper[e],0,kt]:null);let At=q(14474454),jt=q(15120924),Pt=q(12851732);for(let e of[1,-1])bt(He,C,t=>e>0&&C.pitTaper[t]>.5?null:e>0?[C.half[t]-.62,C.half[t]-.3,.045,At]:[-C.half[t]+.3,-C.half[t]+.62,.045,At]);bt(He,C,e=>C.pitTaper[e]>.5?[C.half[e]+.1,C.half[e]+.5,.045,At]:null),bt(He,C,e=>C.pitTaper[e]>.5?[C.half[e]+s.lane+3.4,C.half[e]+s.lane+3.8,.045,jt]:null);{let e=(C.pit.entry%F+F)%F,t=C.halfAt(e);for(let n=0;n<3;n++){let r=e+n*.55,i=n&1?jt:At;He.quad(st(r,t+.4,.05),st(r+.5,t+.4,.05),st(r+.5,t+8.5,.05),st(r,t+8.5,.05),i)}}let Ft=new P,It=(e,t,n,r=1)=>(Ft.copy(q(e)).lerp(q(t),n).multiplyScalar(r),Ft.clone()),Lt=q(t.ground.g1),Rt=q(t.ground.g2),zt=q(t.gravel[0]),Bt=q(t.gravel[1]),Vt=t.night?.8:.74,Ht=[],Ut=(e,t)=>{if(!C.kerb[e]||t>0&&C.pitTaper[e]>.02)return 0;let n=Math.min(1.35,(t>0?C.runL[e]:C.runR[e])-.2);return n<.25?0:n};for(let e of[1,-1]){let t=t=>{let n=e>0?C.pitTaper[t]:0,r=e>0?C.leftWall[t]:C.rightWall[t],i=C.half[t]+s.asphalt*n,a=Math.max(.3,r-i),o=.55+.45*Ot(t*.21,e*3.3),c=It(Lt,Rt,.3+.3*Ot(t*.05,e*7.7)),l=n>.02||C.squeeze[t],u=l?It(5593180,4671821,o):It(c,Bt,.62*o,Vt),d=l?It(6053731,5264215,o):It(c,Bt,.2*o,.93),f=l?It(4869200,4211270,o):It(c,2765600,.26,.9);return{d:[i,i+Math.min(.7,a*.3),i+Math.min(3.2,a*.62),r,r+4.5],y:[-.004,-.06,-.06,-.06,-.85],c:[u,d,l?d:c,f,l?f:c]}},n=t(0);for(let r=0;r<N;r++){let i=(r+1)%N,a=t(i);for(let t=0;t<4;t++){let o=z(C,r,e*n.d[t],n.y[t]),s=z(C,i,e*a.d[t],a.y[t]),c=z(C,i,e*a.d[t+1],a.y[t+1]),l=z(C,r,e*n.d[t+1],n.y[t+1]);wt.tri3(o,s,c,n.c[t],a.c[t],a.c[t+1]),wt.tri3(o,c,l,n.c[t],a.c[t+1],n.c[t+1]);let u=n.d[t]-n.d[0],d=a.d[t]-a.d[0],f=a.d[t+1]-a.d[0],p=n.d[t+1]-n.d[0];Ht.push(u,d,f,u,f,p)}n=a}for(let t=0;t<N;t++){let n=(t+1)%N,r=Ut(t,e),i=Ut(n,e);if(!r||!i)continue;let a=((t|0)&1)==1?Pt:At,o=It(a,1842206,.42),s=It(a,3815992,.5),c=.085,l=(t,n,r,i,a)=>z(C,t,e*(n+r*i),a),u=C.half[t],d=C.half[n],f=l(t,u,r,0,.012),p=l(n,d,i,0,.012),m=l(t,u,r,.2,c),h=l(n,d,i,.2,c),g=l(t,u,r,1,c*.45),_=l(n,d,i,1,c*.45),v=l(t,u,r,1,-.06),y=l(n,d,i,1,-.06);St.tri3(f,p,h,o,o,a),St.tri3(f,h,m,o,a,a),St.quad(m,h,_,g,a),St.quad(g,_,y,v,s)}for(let t=0;t<N;t++){let n=(t+1)%N,r=t=>{if(!C.gravel[t]||e>0&&C.pitTaper[t]>.02)return null;let n=C.half[t]+1.6,r=C.half[t]+(e>0?C.runL[t]:C.runR[t]);return r<n+.3?null:[n,r]},i=r(t),a=r(n);if(!i||!a)continue;let o=.94+.12*Ot(t*.37,e*5.1),s=It(zt,Bt,.5,o*1.08),c=It(Bt,6971992,.3,o*.86),l=d(i[0],i[1],.6),u=d(a[0],a[1],.6),f=z(C,t,e*i[0],-.03),p=z(C,n,e*a[0],-.03),m=z(C,n,e*u,-.03),h=z(C,t,e*l,-.03),g=z(C,n,e*a[1],-.03),_=z(C,t,e*i[1],-.03);Ct.quad(f,p,m,h,s),Ct.tri3(h,m,g,s,s,c),Ct.tri3(h,g,_,s,c,c)}}for(let e=0;e<2;e++)for(let t=-9;t<9;t++){let n=-.6+e*.6,r=t+e&1?1118481:16316664;lt.quad(st(n,t,.045),st(n+.6,t,.045),st(n+.6,t+1,.045),st(n,t+1,.045),r)}for(let e=0;e<10;e++){let t=Math.floor(e/2),n=e%2,r=F-10-t*9-n*4.5,i=n?-3.2:3.2,a=r+3;He.quad(st(a,i-1.3,.05),st(a+.6,i-1.3,.05),st(a+.6,i+1.3,.05),st(a,i+1.3,.05),At);for(let e of[-1.3,1.3])He.quad(st(a-1.5,i+e-.25,.05),st(a,i+e-.25,.05),st(a,i+e+.25,.05),st(a-1.5,i+e+.25,.05),At)}for(let e=0;e<10;e++){let t=(C.boxU(e)%F+F)%F,n=C.halfAt(t),r=n+s.lane+3.5,i=n+s.asphalt;for(let e of[-6.5,6.5])He.quad(st(t+e-.3,r,.05),st(t+e+.3,r,.05),st(t+e+.3,i,.05),st(t+e-.3,i,.05),At);let a=It(go[e].c1,0,.08),o=n+s.box;He.quad(st(t-5,o-1.3,.04),st(t+5,o-1.3,.04),st(t+5,o+1.3,.04),st(t-5,o+1.3,.04),a),Ja(He,st,C,e,It(go[e].c2,0,.22))}if(bl(t.name)?.paintPitLane?.({mark:He,track:C,at:st,id:C.id}),ot(wt,S.verge,`verge`).geometry.setAttribute(`aMow`,new gt(Ht,1)),ot(ze,S.pit,`pitlane`),ot(He,S.decal,`markings`),ot(lt,S.decal2,`startline`).renderOrder=1,ot(St,S.kerb,`kerbs`),ot(Ct,S.gravel,`gravel`),t.puddles){let e=new ct,t=[q(3093304),q(3356477),q(2830132)];for(let n=4;n<N;n+=6){let r=(n&2?1:-1)*C.half[n]*.42,i=1.5+n%5*.28,a=2.8+n%4*.45,o=n*C.ds;e.quad(st(o,r-i,.055),st(o+a,r-i*.8,.055),st(o+a,r+i*.85,.055),st(o,r+i,.055),t[n%3])}Kt=ot(e,S.decal2,`puddles`)}let Wt=new ct(!0),Gt=[.7,.4,0],Jt=[.6,.45,0],Y=[0,0,.8],X=[0,0,.45],Xt=[0,0,0],Zt=[q(12566715),q(11711406)],Qt=[q(9078397),q(7828331),q(9670276),q(7104608)],$t=q(10657170),en=[q(2765124),q(3423310),q(2370106)],tn=[12726306,2052788,14464032,1776934,14211284,2463410,13922844,6437040,2919496].map(q),nn=.6,rn=[q(11844288),q(9344155),q(7106936)],an=[],on=[],sn=e=>{let t=Math.sin(e*91.7+(r.seed??7)*3.1)*43758.5453;return t-Math.floor(t)},cn=e=>Math.abs(ne(e*C.ds,F))<260,un=(e,n)=>t.wall===`city`&&C.runoff[e]<12?`city`:C.runoff[e]<6?`stone`:t.barrier!==`mixed`||C.runoff[e]<13||cn(e)||sn(Math.floor(e/28)*2+ +(n>0))<.42?`conc`:`armco`;for(let e of[1,-1]){let t=t=>e>0?C.leftWall[t]:C.rightWall[t],n=(e,t,n,r,i,a,o,s=o)=>{let c=z(C,e,n,i),l=z(C,t,r,i),u=z(C,t,r,a),d=z(C,e,n,a);Wt.tri3(c,l,u,o,o,s),Wt.tri3(c,u,d,o,s,s)},r=(e,t,n,r,i,a,o,s)=>Wt.quad(z(C,e,n,o),z(C,t,r,o),z(C,t,a,o),z(C,e,i,o),s);for(let i=0;i<N;i++){let a=(i+1)%N;if(e>0&&(C.pitTaper[i]>.02||C.pitTaper[a]>.02))continue;let o=un(i,e),s=t(i),c=t(a);if(o===`armco`){Wt.surface(...Gt);for(let[t,n]of[[.3,.6],[.68,.98]]){let r=(t+n)/2;Wt.quad(z(C,i,e*s,t),z(C,a,e*c,t),z(C,a,e*(c-.07),r),z(C,i,e*(s-.07),r),rn[1]),Wt.quad(z(C,i,e*(s-.07),r),z(C,a,e*(c-.07),r),z(C,a,e*c,n),z(C,i,e*s,n),rn[0])}if(Wt.surface(...Jt),!(i&1)){let t=z(C,i,e*(s+.09),0);Wt.box(t[0],t[1]+.45,t[2],.16,1.15,.12,C.theta[i],rn[2],32)}continue}let u=o===`city`,f=o===`stone`,p=e=>u?d(2.6,4.6,l(12,5.2,C.runoff[e])):f?d(1.1,3.2,l(6,2,C.runoff[e])):1.1,m=p(i),h=o===un(a,e)?p(a):m,g=u?en[(i>>2)%3]:f?Qt[((i>>1)+(Math.floor(m)&1)*2+i*7%3)%4]:Zt[i>>2&1],_=It(g,u?790036:4867646,.55),v=u?.55:f?1:.45,y=It(g,2105894,.3);if(Wt.surface(...o===`conc`?Y:f?X:Xt),u||n(i,a,e*s,e*c,-.1,.22,_,g),o===`conc`){n(i,a,e*s,e*c,.22,nn,g);let t=Math.floor(i/12)+(e>0?3:0),o=i%12==0?q(1711138):tn[t*7%tn.length];n(i,a,e*s,e*c,nn,1.1,o),r(i,a,e*s,e*c,e*(s+v),e*(c+v),1.1,q(9342860)),n(i,a,e*(s+v),e*(c+v),-.9,1.1,y,g);let l=e*(s+.3),u=e*(c+.3),d=i*C.ds/1.3,f=(i+1)*C.ds/1.3,p=3.5,m=z(C,i,l,1.1),h=z(C,a,u,1.1),_=z(C,a,u,p),b=z(C,i,l,p),x=z(C,a,e*(c-.4),4.1),S=z(C,i,e*(s-.4),4.1);an.push(...m,...h,..._,...m,..._,...b,...b,..._,...x,...b,...x,...S),on.push(d,0,f,0,f,2.4/1.3,d,0,f,2.4/1.3,d,2.4/1.3,d,0,f,0,f,.7,d,0,f,.7,d,.7),i&1||(Wt.surface(...Jt),Wt.box(m[0],m[1]+2.4/2,m[2],.1,2.4,.1,C.theta[i],rn[2],32),Wt.quad(z(C,i,l+e*.05,p),z(C,i,l-e*.05,p),z(C,i,e*(s-.45),4.12),z(C,i,e*(s-.35),4.16),rn[2]),Wt.surface(...Y))}else{if(u){let t=It(en[(i>>2)%3],9080992,.4);if(n(i,a,e*s,e*c,-.1,1,_,t),!(i&3)){let t=z(C,i,e*(s-.02),.22),n=z(C,a,e*(c-.02),.22),r=.12;Wt.quad(t,[t[0]+(n[0]-t[0])*r,t[1],t[2]+(n[2]-t[2])*r],[t[0]+(n[0]-t[0])*r,1+t[1]-.22,t[2]+(n[2]-t[2])*r],[t[0],1+t[1]-.22,t[2]],1711656)}let r=Math.floor(i/12)+(e>0?5:0),o=i%12==0;if(n(i,a,e*s,e*c,1,m-.28,o?q(1316380):It(tn[r*7%tn.length],0,.25)),n(i,a,e*s,e*c,m-.28,m,q(14673134)),m>=3.5){let t=e*(s+.27),n=e*(c+.27),r=i*C.ds/1.3,o=(i+1)*C.ds/1.3,l=1.6,u=l/1.3,d=z(C,i,t,m),f=z(C,a,n,h),p=z(C,a,n,h+l),g=z(C,i,t,m+l);an.push(...d,...f,...p,...d,...p,...g),on.push(r,0,o,0,o,u,r,0,o,u,r,u),i&1||(Wt.surface(...Jt),Wt.box(d[0],d[1]+l/2,d[2],.1,l,.1,C.theta[i],rn[2],32),Wt.surface(...Xt))}}else n(i,a,e*s,e*c,.22,m,g,(un(a,e),g));Math.abs(h-m)>.01&&Wt.tri3(z(C,i,e*s,m),z(C,a,e*c,m),z(C,a,e*c,h),g,g,g);let t=u&&i>>3&1?q(16722902):u?q(5857908):$t;Wt.quad(z(C,i,e*s,m),z(C,a,e*c,h),z(C,a,e*(c+v),h),z(C,i,e*(s+v),m),t);let r=z(C,i,e*(s+v),-.9),o=z(C,a,e*(c+v),-.9);Wt.quad(r,o,z(C,a,e*(c+v),h),z(C,i,e*(s+v),m),y)}}bt(xe,C,t=>{if(e>0&&C.pitTaper[t]>.02)return null;let n=e>0?C.leftWall[t]:C.rightWall[t];return e>0?[n-1.8,n,.06,0]:[-n,-n+1.8,.06,0]})}Wt.surface(...Y);{let e=wl(t),n=e.snow?16251903:e.accent;for(let t=0;t<N;t++){let r=(t+1)%N,i=C.pitWallH[t],a=C.pitWallH[r];if(i<.08||a<.08)continue;let o=C.pitWall[t],s=C.pitWall[r],c=o+.42,l=s+.42;Wt.quad(z(C,t,o,.02),z(C,r,s,.02),z(C,r,s,a),z(C,t,o,i),e.wall),Wt.quad(z(C,t,c,.02),z(C,t,c,i),z(C,r,l,a),z(C,r,l,.02),e.plinth),Wt.quad(z(C,t,o,i),z(C,r,s,a),z(C,r,l,a),z(C,t,c,i),n)}}if(ot(Wt,S.walls,`walls`,!0,!0),an.length){let e=K(new te);e.setAttribute(`position`,new gt(an,3)),e.setAttribute(`uv`,new gt(on,2)),e.computeVertexNormals();let t=new I(e,S.fence);t.name=`fence`,t.matrixAutoUpdate=!1,t.updateMatrix(),t.renderOrder=2,n.add(t)}if(t.snowbanks){let e=new ct,t=[q(16251903),q(14149366),q(15660283)];for(let n of[1,-1])for(let r=0;r<N;r++){let i=(r+1)%N;if(n>0&&(C.pitTaper[r]>.02||C.pitTaper[i]>.02))continue;let a=n>0?C.leftWall[r]:C.rightWall[r],o=n>0?C.leftWall[i]:C.rightWall[i],s=n*(a+.5),c=n*(a+5.4),l=n*(o+.5),u=n*(o+5.4),d=t[(r>>2)%3];e.quad(z(C,r,s,1.55),z(C,i,l,1.55),z(C,i,u,.05),z(C,r,c,.05),d),e.quad(z(C,r,s,.02),z(C,r,s,1.55),z(C,i,l,1.55),z(C,i,l,.02),t[0])}ot(e,S.deco,`snowbanks`,!0,!0)}{let e=[];for(let t=0;t<N;t+=1){if(!C.kerb[t]||C.runoff[t]<8)continue;let n=C.kappaS[t]>0?-1:1;if(n>0&&C.pitTaper[t]>.02)continue;let r=n>0?C.leftWall[t]:C.rightWall[t];for(let i=0;i<2;i++){let a=(t+1)%N,o=i*.5,s=d(C.px[t]+C.nx[t]*n*(r-.6),C.px[a]+C.nx[a]*n*(r-.6),o),c=d(C.pz[t]+C.nz[t]*n*(r-.6),C.pz[a]+C.nz[a]*n*(r-.6),o);e.push([s,d(C.py[t]+C.liftAt(t,n*(r-.6)),C.py[a]+C.liftAt(a,n*(r-.6)),o),c,t*2+i])}}let t=K(Et([new _e(.58,.58,.5,8,1,!0),new b(.58,8).rotateX(-Math.PI/2).translate(0,.25,0)])),r=new Dt,i=new P,a=[16119285,15083039,2763312,2763312];for(let o of El(e,320,60,e=>[e[0],e[2]])){let e=new U(t,S.tire,o.length*3);o.forEach(([t,n,o,s],c)=>{for(let l=0;l<3;l++)r.makeTranslation(t,n+.25+l*.5,o),e.setMatrixAt(c*3+l,r),e.setColorAt(c*3+l,i.setHex(a[(s+l)%4]))}),e.computeBoundingSphere(),e.name=`tyres`,e.frustumCulled=!0,e.castShadow=!0,e.receiveShadow=!0,n.add(e),(n.userData.lowNoCast||=[]).push(e)}}let Z=new ct(!0),Q=new ct(!0),dn=new ct,fn=t.night?new ct:null,pn=new ct(!0),mn=new ct,hn=t.night?new ct:null,gn=Pe((r.seed??7)*23+11),_n=()=>{let e=gn();return e<.35?1711658:e<.85?15251552:10473710},vn=(e,t,n,r,i,a,o,s=!1)=>{fn?(s?hn:fn).box(e,t,n,r,i,a,o,_n(),48):(s?mn:dn).box(e,t,n,r,i,a,o,16777215,48)};function yn(e,t,n,r,i,a,o,s,c,l,u=!0,d=15262938,f=!1){let p=r<0?-1:1;for(let m=0;m<l;m++){let h=i+(m+.5)/l*(a-i),g=(t,i)=>n===`a`?e(r+p*t,i,h):e(h,i,r+p*t),_=(e,t,r)=>n===`a`?[e,t,r]:[r,t,e],v=g(.08,o);if(vn(v[0],v[1],v[2],..._(.04,c,s),t,f),!u)continue;let y=g(.04,o);pn.box(y[0],y[1],y[2],..._(.08,c+.16,s+.16),t,d,32);let b=g(.1,o-c/2-.1);pn.box(b[0],b[1],b[2],..._(.2,.12,s+.34),t,d)}}let bn=[3819104,5662078,9080210,13618114,2895153,9866096,6252112,8012358,11048548,10115664,9347768,12365462,4868690,7240810],xn=go.map(e=>It(q(e.c1),8421504,.15).getHex()),Sn=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233+(r.seed??7)*1.7)*43758.5453;return n-Math.floor(n)},Cn=[15845792,14262899,11038794,8014381],wn=[],Tn=[];{let e=C.halfAt(0),t=C.thetaAt(0),r=10133931,i=1185052,a=Fa(e),o=a.pit-a.outer;Z.surface(.6,.38);for(let e of[a.pit,a.outer]){let n=C.at(0,e);Z.box(n.x,n.y+4.7,n.z,.72,9.4,.72,t,r),Z.box(n.x,n.y+.35,n.z,1.45,.7,1.45,t,i),Z.box(n.x,n.y+9.28,n.z,1.05,.55,1.05,t,i)}let s=C.at(0,(a.pit+a.outer)/2);Z.box(s.x,s.y+9.72,s.z,o+1.1,.55,.95,t,r),Z.box(s.x,s.y+10.08,s.z,o+1.35,.16,1.15,t,14146530),Z.box(s.x,s.y+9.32,s.z,o,.18,1.2,t,i);let l=[],u=[],d=0,f=new J(Math.sin(t),0,Math.cos(t));for(let e=0;e<5;e++){let n=(e-2)*2.55,i=C.at(-.15,n);Z.box(i.x,i.y+8.58,i.z,1.85,1.28,.38,t,460812),Z.box(i.x,i.y+9.18,i.z,2,.08,.48,t,r);let a=V(Ze,i.x,i.y+8.58,i.z,16777215,t,1.15,.82,.1),o=V(Ze,i.x,i.y+8.58,i.z,16777215,t,1.5,1.08,.05);a.translate(-f.x*.26,0,-f.z*.26),o.translate(-f.x*.32,0,-f.z*.32);let s=a.attributes.position.count,c=o.attributes.position.count;u.push({c0:d,cn:s,h0:d+s,hn:c}),d+=s+c,l.push(a,o)}Z.surface();let p=K(Et(l)),m=K(new c({vertexColors:!0,fog:!1,toneMapped:!1})),g=new I(p,m);g.name=`startlights`,g.frustumCulled=!1,n.add(g),h={geo:p,pods:u,mat:m},ln(0)}let En=0;function Dn(e,n,r,i,a,o=null){let s=1.15,c=C.at(e,n),l=C.thetaAt(e),u=Math.cos(l),d=-Math.sin(l),f=Math.sin(l),p=Math.cos(l),m=i*2;if(!W(`stand`,c.x+u*(m/2+1)*a,c.z+d*(m/2+1)*a,m+5,r+3,l))return!1;let h=t.standPalettes?t.standPalettes[En++%t.standPalettes.length]:null;if(c.y=H.hi,o!=null&&o>c.y){c.y=o;let e=o-H.lo+.8;Z.box(c.x+u*(m/2+.5)*a,H.lo-.8+e/2,c.z+d*(m/2+.5)*a,m+1.5,e,r+1,l,h?h.wall:9277593)}else Ne(Z,c.x+u*(m/2+.5)*a,c.z+d*(m/2+.5)*a,m+5,r+3,l,9277593);let g=(e,t,n)=>[c.x+u*e*a+f*n,c.y+t,c.z+d*e*a+p*n];for(let t=0;t<i;t++){let n=t*2;Z.box(c.x+u*(n+1)*a,c.y+(t+1)*s/2,c.z+d*(n+1)*a,2,(t+1)*s,r,l,e=>e===4?t&1?12764362:11843262:h?h.risers[t&1]:t&1?4872824:4082792,32);for(let i=.5;i<r-.5;i+=1.05){if(Math.abs((i+6)%12-6)<.9){i%12<1.05&&Z.box(c.x+u*(n+1)*a+f*(i-r/2),c.y+(t+1)*s+.03,c.z+d*(n+1)*a+p*(i-r/2),2,.06,1.3,l,7238268,32);continue}if(L()<.07)continue;let o=g(n+1,(t+1)*s,i-r/2),m=Math.floor(i/7),h=Math.floor(t/3),_=Sn(m+e*.01,h)<.2,v=L()<.5?bn[Math.floor(L()*bn.length)]:_?xn[Math.floor(Sn(h,m+e*.01)*xn.length)]:bn[(Math.floor(i/6)*5+t*3)%bn.length];wn.push([o[0],o[1],o[2],l,v,Cn[Math.floor(L()*Cn.length)]])}}let _=i*2,v=i*s+3.6;Z.box(c.x+u*(_+.35)*a,c.y+(v-.4)/2,c.z+d*(_+.35)*a,.5,v-.4,r+.6,l,h?h.wall:8225420);for(let e of[-1,1]){let t=e*(r/2+.15),n=i*s+1.1;Z.quad(g(0,0,t),g(_+.3,0,t),g(_+.3,n,t),g(0,1.1,t),h?h.wall:9080472)}let y=_+1.4,b=_*.18,x=v,S=v+1.5;Z.quad(g(y,x,-r/2-1),g(y,x,r/2+1),g(b,S,r/2+1),g(b,S,-r/2-1),h?h.roof:14277600),Z.quad(g(y,x+.3,-r/2-1),g(y,x+.3,r/2+1),g(b,S+.3,r/2+1),g(b,S+.3,-r/2-1),h?h.roof:12896464),Z.quad(g(b,S-.35,-r/2-1),g(b,S-.35,r/2+1),g(b,S+.45,r/2+1),g(b,S+.45,-r/2-1),h?h.fascia:2777016),Z.quad(g(y,x-.6,-r/2-1),g(y,x-.6,r/2+1),g(y,x+.3,r/2+1),g(y,x+.3,-r/2-1),10330538);let w=Math.max(2,Math.round(r/10));for(let e=0;e<=w;e++){let t=-r/2+e/w*r;if(Z.box(c.x+u*(_+.5)*a+f*t,c.y+v/2,c.z+d*(_+.5)*a+p*t,.45,v,.45,l,5593702),Z.quad(g(_+.5,x-2.4,t),g(_+.5,x-.05,t),g(b+.6,S-.1,t),g(b+.6,S-.45,t),4869978),e<w){let n=-r/2+(e+1)/w*r,i=_+.78;Z.quad(g(i,.4,t),g(i,.75,t),g(i,v-.6,n),g(i,v-.95,n),5922666)}}for(let e=-r/2+12;e<r/2-4;e+=24)Z.quad(g(_+.08,i*s,e-1),g(_+.08,i*s,e+1),g(_+.08,i*s+2.2,e+1),g(_+.08,i*s+2.2,e-1),1447966),Z.quad(g(_+.62,0,e-1),g(_+.62,0,e+1),g(_+.62,2.4,e+1),g(_+.62,2.4,e-1),1447966);Z.box(c.x+u*-.75*a,c.y+1.25,c.z+d*-.75*a,.08,.08,r,l,10133672);for(let e=-r/2;e<=r/2+.01;e+=r/Math.max(2,Math.round(r/6)))Z.box(c.x+u*-.75*a+f*e,c.y+.65,c.z+d*-.75*a+p*e,.08,1.3,.08,l,10133672,32);for(let e=-r/2+4;e<r/2-4;e+=8){let t=go[Math.floor(L()*go.length)];Z.box(c.x+u*-.3*a+f*e,c.y+1.6,c.z+d*-.3*a+p*e,.3,1.3,7,l,t.c1),Z.box(c.x+u*-.35*a+f*e,c.y+1.6,c.z+d*-.35*a+p*e,.3,.4,7,l,t.c2)}let T=c.x+_/2*u*a,E=c.z+_/2*d*a;we(T,c.y,E,_+3,r+2,l,1.4),Ee(T,E,r/2+_);for(let e=-r/2+3;e<r/2;e+=14)Tn.push([c.x+u*(_+1.2)*a+f*e,c.y+v+.3,c.z+d*(_+1.2)*a+p*e,l,L()]);return!0}Dn(-30,-(C.halfAt(0)+18),140,7,-1),Dn(60,-(C.halfAt(0)+18),70,5,-1);for(let[e,t,n]of[[600,1,60],[1470,-1,50]]){let r=Math.floor(e/C.ds)%N;for(let i of[14,20,28,40])if(Dn(e,t*((t>0?C.leftWall[r]:C.rightWall[r])+i),n,4,t))break}{let e=wl(t),n=C.halfAt(0),r=n+s.garage,i=C.at(-10,r+9),a=C.thetaAt(0);Oe.push({kind:`pitbuilding`,x:i.x,z:i.z,w:20,l:217,yaw:a,exempt:!0});let o=C.at(-10,r),c=Math.hypot(o.x-i.x,o.z-i.z)||1,l=(o.x-i.x)/c,u=(o.z-i.z)/c,d=Math.sin(a),f=Math.cos(a),p=(e,t,n)=>[i.x+l*e+d*n,i.y+t,i.z+u*e+f*n],m=(e,t,n,r,i,o,s,c,l)=>{let u=p(t,n,r);e.box(u[0],u[1],u[2],i,o,s,a,c,l)},h=e=>{let t=C.at(e,r);return(t.x-i.x)*d+(t.z-i.z)*f};m(Q,0,3,0,18,6,215,e.wall),m(Q,0,.3,0,18.3,.6,215.3,e.plinth),Z.box(i.x,i.y+6.3,i.z,20,.6,217,a,e.roof);let g=go.map((e,t)=>h(C.boxU(t))).sort((e,t)=>e-t),_=[-107.2,107.2];for(let e=0;e+1<g.length;e++)_.push((g[e]+g[e+1])/2);for(let t of _)m(Q,9.2,3,t,.5,6,.6,e.trim,32);if(m(Q,0,8.1,0,12,3,211,e.upper),fn)for(let e=-102;e<=102.1;e+=3){let t=p(6.04,8.1,e);vn(t[0],t[1],t[2],.06,1.9,2.84,a)}else m(dn,6.04,8.1,0,.06,1.9,209,16777215,48);pn.surface(.6,.35),Q.surface(.6,.35);for(let t=-103.5;t<=103.6;t+=3)m(pn,6.08,8.1,t,.12,2,.16,e.fascia,48);Q.surface(),m(Q,.6,9.75,0,14.4,.3,213.4,e.roof),m(Q,7.75,9.65,0,.3,.6,213.4,e.fascia),Q.surface(.6,.35),m(Q,8.8,7.65,0,.08,.08,213,e.trim);for(let t=-106;t<=106.1;t+=4)m(pn,8.8,7.12,t,.08,1.05,.08,e.trim,48);Q.surface(),pn.surface();for(let t of[-1,1])m(Q,6.2,1.15,t*107.55,1.3,2.3,.1,e.door),m(Q,6.2,2.4,t*107.6,1.7,.16,.2,e.trim),yn(p,a,`f`,t*107.5,-7,3.5,3.4,1.5,1.3,3),m(Q,-7.6,3,t*107.53,1,6,.06,e.trim),yn(p,a,`f`,t*105.5,-4.5,4.5,8.1,1.6,1.4,2);yn(p,a,`a`,-9,-100,100,4.6,1.4,1,24);for(let t of[-80,-40,0,40,80])m(Q,-9.05,1.8,t,.1,3.6,5,e.door),m(Q,-9.1,3.75,t,.2,.3,5.4,e.fascia);we(i.x,i.y,i.z,20,217,a,2),Ee(i.x,i.z,120);let v=C.at(-10,r+12),y=(v.x-i.x)*d+(v.z-i.z)*f;if(m(Q,3,9.5,y,12,5,40,e.upper),fn)for(let e=-17.5;e<=17.6;e+=2.5){let t=p(9.04,9.9,y+e);vn(t[0],t[1],t[2],.06,3.4,2.34,a)}else m(dn,9.04,9.9,y,.06,3.4,39.2,16777215,48);pn.surface(.6,.35);for(let t=-18.75;t<=18.8;t+=2.5)m(pn,9.08,9.9,y+t,.12,3.5,.16,e.fascia,48);pn.surface(),m(Q,3.6,12.2,y,14.4,.4,42,e.roof),m(Q,3.6,12.55,y,14.6,.3,4,e.accent),Q.surface(.6,.35);for(let t of[-1,1])m(Q,0,14.6,y+t*15,.16,4.4,.16,e.trim),m(Q,0,16.9,y+t*15,.3,.2,.3,e.accent);if(Q.surface(),go.forEach((t,i)=>{let o=C.boxU(i),s=h(o);qa({props:Z,hi:pn,track:C,s:o,yaw:a,face:r,hw:n,team:t,index:i,door:e.door}),m(Q,10.55,4.15,s,1.7,.14,10.6,e.awning),m(Q,10.7,3.95,s,1.35,.1,10.4,t.c1),m(Q,10.82,3.72,s,1.15,.08,9.6,t.c2);let c=C.at(o,r+9);Z.box(c.x,c.y+10.6,c.z,3,1.4,4,a,e.trim),Z.box(c.x,c.y+11.5,c.z,1.2,.4,1.2,a,t.c2),Tn.push([C.at(o,r-1).x,C.at(o,r-1).y+6.6,C.at(o,r-1).z,a,i/10])}),m(Q,10.35,5.22,0,2.6,.22,214,e.canopy),m(Q,11.5,4.95,0,.16,.46,214,e.fascia),e.snow&&(m(Q,.2,9.98,0,13.8,.32,212,16054267),m(Q,9.15,6.58,0,2.4,.22,214,16251903)),e.glow&&fn){if(e.neon)m(fn,11.58,4.7,0,.06,.1,208,e.glow);else for(let t=-90;t<=90.1;t+=18)m(fn,10.15,4.55,t,.22,.22,.22,e.glow)}if(e.crenel&&C.id===`citadel`)for(let t=-100;t<=100.1;t+=8)m(pn,8.55,6.55,t,.85,.55,1.45,e.trim);for(let e of[-98,98]){let t=p(11.5,0,e);for(let e=0;e<3;e++)Z.box(t[0],t[1]+.32+e*.5,t[2],1.05,.46,1.05,a+.35,e===1?15921910:1842210)}for(let t=0;t<7;t++){let n=-80+t*38,i=C.at(n,r+32+t%2*8),o=go[t%go.length];W(`tent`,i.x,i.z,10,15,a)&&(i.y=H.hi,Ne(Z,i.x,i.z,10,15,a,e.plinth),Z.box(i.x,i.y+1.6,i.z,9,3.2,14,a,e.wall),Z.box(i.x,i.y+3.5,i.z,10,.8,15,a,o.c1),we(i.x,i.y,i.z,9,14,a,1.3))}let b=C.at(150,r+13);Oe.push({kind:`tower`,x:b.x,z:b.z,w:9,l:9,yaw:a,exempt:!0});{let e=Math.cos(a),t=-Math.sin(a),n=(n,r,i)=>[b.x+e*n+d*i,b.y+r,b.z+t*n+f*i],r=(e,t,r,i,o,s,c,l,u)=>{let d=n(t,r,i);e.box(d[0],d[1],d[2],o,s,c,a,l,u)};r(Q,0,.75,0,5.8,1.5,5.8,10133158);for(let e of[{y:3.65,h:4.3,w:5.2},{y:8.15,h:4.3,w:4.9},{y:12.65,h:4.3,w:4.6},{y:17.05,h:4.1,w:4.3}]){r(Q,0,e.y,0,e.w,e.h,e.w,14343910),r(Q,0,e.y+e.h/2+.08,0,e.w+.34,.26,e.w+.34,9344158);for(let[t,n]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Q,t*(e.w/2-.16),e.y,n*(e.w/2-.16),.38,e.h*.92,.38,12896204,32);let t=e.w/2+.03,n=e.w*.34,i=e.h*.55;for(let a of[-1,1])r(Q,a*t,e.y+.15,0,.08,i,n,2896960,48),r(Q,0,e.y+.15,a*t,n,i,.08,2896960,48),r(dn,a*(t+.05),e.y+.15,0,.04,i*.72,n*.62,16777215,48),r(dn,0,e.y+.15,a*(t+.05),n*.62,i*.72,.04,16777215,48)}r(Q,0,19.7,0,8.4,.4,8.4,5264991),r(fn||dn,0,21.4,0,7.4,3,7.4,fn?9071684:16777215,32),Q.surface(.6,.35),pn.surface(.6,.35);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Q,e*3.65,21.4,t*3.65,.3,3,.3,2764600);r(pn,0,20.15,0,7.5,.5,7.5,2764600);for(let e of[-1.85,0,1.85])for(let t of[-1,1])r(pn,t*3.67,21.4,e,.12,3,.12,2764600,32),r(pn,e,21.4,t*3.67,.12,3,.12,2764600,32);Q.surface(),pn.surface(),r(Q,0,23.2,0,8.6,.6,8.6,15083039),Q.surface(.6,.35);for(let e of[-1,1])r(Q,e*4.1,20.95,0,.07,.07,8.3,11844288),r(Q,0,20.95,e*4.1,8.3,.07,.07,11844288);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Q,e*4.1,20.45,t*4.1,.07,1,.07,11844288);r(Q,1.5,25.1,1.5,.15,3.2,.15,10133672),Q.surface(),r(Q,1.5,26.85,1.5,.35,.35,.35,15083039)}we(b.x,b.y,b.z,8,8,a,1.4),bl(t.name)?.dressPit?.({props:Z,hi:pn,facade:Q,track:C,id:C.id,at:st,yaw:a,face:r,hw:n,pit:e})}{let e=-1,t=0;for(let t=0;t<N;t++)if(C.sectionName(t)===`Citadel Squeeze`){e=t;break}if(e>=0){for(let n=e;n<N;n++)if(C.sectionName(n)!==`Citadel Squeeze`){t=n;break}let n=e*C.ds+18,r=C.thetaAt(n),i=C.halfAt(n)+1.1,a=i+2.5;for(let e of[1,-1])for(let t of[3.2,4.5,6,8,11]){let o=Math.max(e>0?C.leftWall[Math.floor(n/C.ds)%N]:C.rightWall[Math.floor(n/C.ds)%N],i)+t,s=C.at(n,e*o);if(W(`gatehouse`,s.x,s.z,5,5,r)){a=Math.max(a,o),s.y=H.hi,Ne(Z,s.x,s.z,5,5,r,Qt[1]),Z.box(s.x,s.y+6,s.z,5,12,5,r,Qt[0]);for(let e=-1;e<=1;e+=2)for(let t=-1;t<=1;t+=2)Z.box(s.x+Math.cos(r)*e*1.9+Math.sin(r)*t*1.9,s.y+12.6,s.z-Math.sin(r)*e*1.9+Math.cos(r)*t*1.9,1.1,1.2,1.1,r,Qt[2]);break}}let o=C.at(n,0);Z.box(o.x,o.y+10.6,o.z,a*2,2.4,4.4,r,Qt[1]),Z.box(o.x,o.y+12.1,o.z,a*2,.7,4.8,r,Qt[3]);let s=Math.floor((e+t)/2),c=null;for(let e=-140;e<=140;e+=8)for(let t=-140;t<=140;t+=8){let n=C.px[s]+e,r=C.pz[s]+t,i=C.clearance(n,r),a=i-Math.hypot(e,t)*.08;i>=24&&(!c||a>c.score)&&(c={x:n,z:r,c:i,score:a})}if(c&&W(`keep`,c.x,c.z,30,30,0)){let e={x:c.x,y:H.hi,z:c.z};Ne(Z,e.x,e.z,30,30,0,Qt[3]),Z.box(e.x,e.y+8,e.z,22,16,22,0,Qt[0]),Z.box(e.x,e.y+16.4,e.z,24,.8,24,0,Qt[2]);for(let t of[-1,1])for(let n of[-6,0,6])for(let r of[6.5,12])Q.box(e.x+t*11.03,e.y+r,e.z+n,.08,1.7,.35,0,1381914),Q.box(e.x+n,e.y+r,e.z+t*11.03,.35,1.7,.08,0,1381914);Q.box(e.x,e.y+2.1,e.z+11.04,3,4.2,.1,0,1841688),Q.box(e.x,e.y+4.5,e.z+11.15,3.8,.6,.3,0,Qt[3]),we(e.x,e.y,e.z,24,24,0,3),Ee(e.x,e.z,36);for(let[t,n]of[[-1,-1],[-1,1],[1,-1],[1,1]]){let r=e.x+t*12,i=e.z+n*12;Z.box(r,e.y+11,i,6,22,6,Math.PI/4,Qt[1]),Z.box(r,e.y+22.5,i,7,1.2,7,Math.PI/4,Qt[3]),Z.box(r,e.y+24.2,i,1.2,2.2,1.2,0,11550768),Tn.push([r,e.y+25.3,i,0,.05])}for(let t=-9;t<=9;t+=3)for(let n of[-1,1]){let r=t/3&1?2:1.4;Z.box(e.x+n*11.6,e.y+16.7+r/2,e.z+t,1.4,r,1.4,0,Qt[3]),Z.box(e.x+t,e.y+16.7+r/2,e.z+n*11.6,1.4,r,1.4,0,Qt[3])}for(let t=0;t<12;t++){let n=t/12*Math.PI*2,r=e.x+Math.cos(n)*26,i=e.z+Math.sin(n)*26,a=-n;if(!W(`wallseg`,r,i,3,9,a))continue;let o=H.hi,s=3+t%3*1.2,c=o-H.lo+.8;Z.box(r,o+s/2-c/2,i,3,s+c,9,a,Qt[t%4])}}}}for(let e=0;e<11;e++){let t=(e+.5)/11*F,n=Math.floor(t/C.ds)%N;if(C.pitTaper[n]>.02||t<330&&t>F-260)continue;let r=C.kappaS[n]>0?-1:1,i=(r>0?C.leftWall[n]:C.rightWall[n])+5.2;if(r>0&&C.pitTaper[n]>.02)continue;let a=C.at(t,r*i),o=C.thetaAt(t);W(`marshal`,a.x,a.z,7,4,o)&&(a.y=H.hi,Ne(Z,a.x,a.z,7,4,o,14343651),Z.box(a.x,a.y+1.1,a.z,2.4,2.2,2.2,o,16250871),Z.box(a.x,a.y+2.35,a.z,3,.4,2.8,o,16742938),Z.box(a.x-Math.cos(o)*r*2.2,a.y+.9,a.z+Math.sin(o)*r*2.2,.5,1.8,.5,o,16742938),Z.box(a.x-Math.cos(o)*r*2.2,a.y+2.05,a.z+Math.sin(o)*r*2.2,.45,.45,.45,o,15845792),Z.box(a.x-Math.cos(o)*r*2.9,a.y+1.7,a.z+Math.sin(o)*r*2.9,.3,.3,1.6,o,5593702),Z.box(a.x-Math.cos(o)*r*2.9,a.y+2.3,a.z+Math.sin(o)*r*2.9,.3,.9,.9,o,16765471),we(a.x,a.y,a.z,2.4,2.2,o,.8),Ee(a.x,a.z,5))}let On=[];{let e=0;for(let t=0;t<26&&e<16;t++){let n=(t+.3)*(F/26),r=Math.floor(n/C.ds)%N;if(C.pitTaper[r]>.02||C.runoff[r]<6)continue;let i=t&1?1:-1;if(i>0&&C.pitTaper[r]>.02)continue;let a=(i>0?C.leftWall[r]:C.rightWall[r])+5.5,o=C.at(n,i*a),s=C.thetaAt(n);if(!Te(o.x,o.z,8))continue;let c=4.8,l=3.6;if(!W(`billboard`,o.x,o.z,2,16,s))continue;o.y=H.hi,Ne(Z,o.x,o.z,2,16,s,5593702),Z.box(o.x,o.y+l+c/2,o.z,.5,5.6,15.8,s,2106155);let u=[Math.sin(s),Math.cos(s)];for(let e of[-1,1])Z.box(o.x+u[0]*e*(15/2-1.2),o.y+l/2,o.z+u[1]*e*(15/2-1.2),.6,l,.6,s,5593702);On.push({x:o.x,y:o.y+l+c/2,z:o.z,ry:s+(i>0?-Math.PI/2:Math.PI/2),w:15,h:c,id:e}),we(o.x,o.y,o.z,.6,15,s,.8),Ee(o.x,o.z,10),e++}}if(t.houses){let e=Pe((r.seed??7)*7+31),n={farm:{wall:[14209732,11028538,13221800,9071178],roof:[6961710,4869718,8014390],trim:15789282},chalet:{wall:[7029288,8015408,5912610],roof:[15265524,14542574],trim:15260872},villa:{wall:[15920352,15392712,16184042],roof:[12083258,11031866,12873800],trim:3828378},pueblo:{wall:[14247484,2072218,15246380,13780602,15852228],roof:[9059368,11029552],trim:16182488,flat:!0},adobe:{wall:[12094048,11041362,12884592],roof:[6965814,8018500],trim:3811872,flat:!0},cabin:{wall:[4863526,5915184,4075042],roof:[2767408,3422778],trim:13156512}}[t.houses]||null;for(let r=0,i=0;n&&r<160&&i<12;r++){let r=Math.floor(e()*N),a=e()<.5?1:-1,o=a*((a>0?C.leftWall[r]:C.rightWall[r])+16+e()*80),s=C.px[r]+C.nx[r]*o,c=C.pz[r]+C.nz[r]*o,l=6+e()*3,u=9+e()*6,d=3.1+e()*1.6,f=C.theta[r]+(e()-.5)*.9+(e()<.4?Math.PI/2:0);if(s<-720||s>800||c<-480||c>960||!Te(s,c,10)||t.sea&&t.sea.mask(s,c)>.02||!W(`house`,s,c,l+1,u+1,f,2))continue;if(H.hi-H.lo>2.6){Oe.pop();continue}let p=H.hi;Ne(Z,s,c,l+.6,u+.6,f,9077880);let m=n.wall[Math.floor(e()*n.wall.length)],h=n.roof[Math.floor(e()*n.roof.length)],g=Math.cos(f),_=-Math.sin(f),v=Math.sin(f),y=Math.cos(f),b=(e,t,n)=>[s+g*e+v*n,p+t,c+_*e+y*n],x=t.houses,S=x===`farm`&&gn()<.3,w=S?d*1.8:d,T=(e,t,n,r,i,a,o,s,c)=>{let l=b(t,n,r);e.box(l[0],l[1],l[2],i,a,o,f,s,c)};T(Q,0,w/2,0,l,w,u,m,32),(x===`farm`||x===`cabin`||x===`chalet`)&&T(Q,0,.25,0,l+.16,.5,u+.16,9077880,32);let E=0;if(n.flat){Q.box(s,p+w+.2,c,l+.5,.4,u+.5,f,h);for(let e of[-1,1])T(Q,e*(l/2+.1),w+.7,0,.3,.6,u+.5,m),T(Q,0,w+.7,e*(u/2+.1),l+.2,.6,.3,m);for(let e=0;e<6;e++){let t=(e+.5)/6*u-u/2;T(Q,l/2+.45,w-.3,t,.9,.22,.22,5914154)}if(gn()<.5){let e=gn()<.5?-1:1;T(Q,0,.8,e*(u/2+2.6),l,1.6,.35,m);for(let t of[-1,1])T(Q,t*(l/2-.17),.8,e*(u/2+1.3),.35,1.6,2.6,m)}}else if(x===`villa`){E=l*(.3+e()*.1),e();let t=.6,n=l/2+t,r=u/2+t,i=Math.max(0,r-n);Q.quad(b(-n,w-.15,-r),b(-n,w-.15,r),b(0,w+E,i),b(0,w+E,-i),h),Q.quad(b(n,w-.15,r),b(n,w-.15,-r),b(0,w+E,-i),b(0,w+E,i),h);for(let e of[-1,1])Q.tri(b(-n,w-.15,e*r),b(n,w-.15,e*r),b(0,w+E,e*i),It(h,0,.12));if(gn()<.5){let e=gn()<.5?-1:1,t=l/2+2.4;for(let n of[-u*.3,u*.3])T(Q,e*t,1.2,n,.18,2.4,.18,15261904,32);T(Q,e*t,2.45,0,.2,.18,u*.66,15261904);for(let t=0;t<5;t++)T(Q,e*(l/2+1.25),2.6,(t/4-.5)*u*.6,2.7,.12,.14,14208180)}}else{E=l*(.34+e()*.14);let t=x===`chalet`?1.1:.55,n=l/2+t,r=u/2+t;Q.quad(b(-n,w-.15,-r),b(-n,w-.15,r),b(0,w+E,r),b(0,w+E,-r),h),Q.quad(b(n,w-.15,r),b(n,w-.15,-r),b(0,w+E,-r),b(0,w+E,r),h);for(let e of[-1,1])Q.tri(b(-l/2,w,e*u/2),b(l/2,w,e*u/2),b(0,w+l/2*E/n,e*u/2),m);if(e()<.7&&x!==`cabin`&&Z.box(...b(l*.22,w+E*.75,u*.2),.9,E*.9+.8,.9,f,5917248),x===`chalet`){for(let e of[-1,1])T(Q,e*(n-.1),w-.05,0,.3,.25,2*r,16054524);let e=gn()<.5?-1:1,t=e*(u/2+.6);T(Q,0,w-.6,t,l*.8,.16,1.2,5912610),T(Q,0,w+.35,e*(u/2+1.15),l*.8,.1,.08,5912610);for(let t=0;t<=6;t++)T(Q,(t/6-.5)*l*.78,w-.1,e*(u/2+1.15),.08,.9,.08,5912610,48)}if(x===`farm`&&gn()<.4){let e=gn()<.5?-1:1,t=w*.55,n=u*.5;T(Q,e*(l/2+1.1),t/2,0,2.2,t,n,It(m,0,.1),32),Q.quad(b(l/2*e,t+.9,-n/2-.2),b(l/2*e,t+.9,n/2+.2),b(e*(l/2+2.5),t-.1,n/2+.2),b(e*(l/2+2.5),t-.1,-n/2-.2),h)}if(x===`cabin`){let e=gn()<.5?-1:1;T(Q,l*.2,(w+E+1.2)/2,e*(u/2+.55),1.2,w+E+1.2,1.1,7762538),Q.quad(b(l/2,w-.3,-u*.4),b(l/2,w-.3,u*.4),b(l/2+2.2,w-.9,u*.4),b(l/2+2.2,w-.9,-u*.4),h);for(let e of[-u*.38,0,u*.38])T(Q,l/2+2.05,(w-.9)/2,e,.2,w-.9,.2,4863526,32)}}for(let e of[-1,1]){let t=Math.max(2,Math.round(u/3.2));for(let r=0;r<t;r++){let i=(r+.5)/t*u-u/2;if(e>0&&r===Math.floor(t/2))T(Q,e*(l/2+.04),1.05,i,.1,2.1,1.1,n.trim,48);else for(let t of S?[1.75,1.75+d*.8]:[1.75])if(yn(b,f,`a`,e*l/2,i-.5,i+.5,t,1.1,1.15,1,!0,x===`villa`||x===`adobe`?15789282:n.trim),x===`villa`)for(let r of[-1,1])T(Q,e*(l/2+.05),t,i+r*.85,.06,1.3,.45,n.trim,48)}}we(s,p,c,l,u,f,1.2),Ee(s,c,Math.max(l,u)*.75),i++}}let kn=[];if(t.buildings===`block`){let e=[2765124,1844278,3420234,2371652,3811904],t=[16722902,2617599,11992892,16769354,16734780];for(let n=0,r=0;n<56&&r<18;n++){let i=(n+.37)*(F/56)%F,a=Math.floor(i/C.ds)%N;if(C.pitTaper[a]>.04||C.runoff[a]>11)continue;let o=n%3==0?1:-1;if(o>0&&C.pitTaper[a]>.02)continue;let s=(o>0?C.leftWall[a]:C.rightWall[a])+7.5,c=C.at(i,o*s),l=C.thetaAt(i),u=11+n%4*3,d=7+n%5*2.4;if(!Te(c.x,c.z,6)||!W(`block`,c.x,c.z,10,u+1,l))continue;c.y=H.hi,Ne(Z,c.x,c.z,9,u,l,1711656);let f=e[n%e.length],p=C.at(i,o*(s+1)),m=Math.hypot(p.x-c.x,p.z-c.z)||1,h=(p.x-c.x)/m,g=(p.z-c.z)/m,_=Math.sin(l),v=Math.cos(l),y=(e,t,n)=>[c.x+h*e+_*n,c.y+t,c.z+g*e+v*n],b=(e,t,n,r,i,a,o,s,c)=>{let u=y(t,n,r);e.box(u[0],u[1],u[2],i,a,o,l,s,c)};b(Q,0,d/2,0,9,d,u,f,32),Z.box(c.x,c.y+d+.35,c.z,9.5,.7,u+.5,l,1185052);let x=d*(.4+.5*gn()),S=9*.15,w=6.3,T=u*.7;b(Q,S,d+x/2,0,w,x,T,It(f,16777215,.06),32),b(Q,S,d+x+.3,0,6.6,.6,T+.3,1185052);let E=-9/2,D=Math.max(2,Math.round(u/2.5));yn(y,l,`a`,E,-u*.46,u*.46,1.8,u*.92/D-.2,2.8,D,!1);for(let e=0;e<=D;e++)b(pn,-4.58,1.8,(e/D-.5)*u*.92,.14,2.8,.18,1053208,48);b(Q,-5.1,3.4,0,1.2,.25,u*.92,It(f,0,.1));let O=Math.max(1,Math.floor(u/2.6));for(let e=5.2;e<d-.9;e+=3.2){yn(y,l,`a`,E,-O*1.3,O*1.3,e,1.3,1.6,O,!1);for(let t of[-1,1])yn(y,l,`f`,t*u/2,-3*1.3,3*1.3,e,1.3,1.6,3,!1,0,!0)}let k=Math.max(1,Math.floor(T/2.6));for(let e=d+1.8;e<d+x-.9;e+=3.2)yn(y,l,`a`,S-w/2,-k*1.3,k*1.3,e,1.3,1.6,k,!1,0,!0);for(let e=0;e<1+(n&1);e++)b(pn,-3,d+.7+.45,(e-.5*(n&1))*3.2,1.4,.9,1.8,6975610);if(n%3==0){if(n%2){b(pn,S,d+x+2,0,2.2,2.4,2.2,4864560);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])b(pn,S+e*.9,d+x+.6+.2,t*.9,.14,.8,.14,2764084)}else{b(pn,S,d+x+2.4,0,.2,2.8,T*.7,2764084);for(let e of[-1,1])b(pn,S,d+x+1,e*T*.33,.16,2,.16,2764084)}}we(c.x,c.y,c.z,9,u,l,1.1),Ee(c.x,c.z,Math.max(u,9)*.55),kn.push([c.x,c.y+d*.72,c.z,l,9.35,.42,u*.82,t[n%t.length]]),kn.push([c.x,c.y+1.5,c.z,l,9.25,.32,u*.66,t[(n+2)%t.length]]),r++}}if(t.scenery||typeof r.def.scenery==`function`){let e={T:C,S:t,group:n,keep:K,std:Fe,addMesh:ot,stand:Dn,sectorize:El,site:(e,t,n,r,i=!1)=>!i&&!Te(t,n,r*.8)||!W(e,t,n,null,r)?null:(Ee(t,n,r*.8),H.lo),free:Te,groundAt:xt},i=[t.scenery,r.def.scenery].filter(e=>typeof e==`function`).map(t=>t(e)).filter(Boolean);k=i.length?{update(e){for(let t of i)t.update?.(e)}}:null}if(ot(Z,S.walls,`props`,!0,!0),kn.length){let e=new U(Ze,K(new c({color:new P(3.2,3.2,3.2)})),kn.length),t=new P;kn.forEach(([n,r,i,a,o,s,c,l],u)=>{e.setMatrixAt(u,dt.compose(_t.set(n,r,i),ke.setFromEuler(et.set(0,a,0)),Ge.set(o,s,c))),e.setColorAt(u,t.setHex(l))}),e.frustumCulled=!1,e.name=`neon`,n.add(e)}for(let e of On){let r=K(nt(e.id)),i=K(t.neon?new c({map:r,color:new P(1.15,1.15,1.15)}):Fe({map:r})),a=K(new A(e.w,e.h));for(let t of[0,1]){let r=new I(a,i);r.position.set(e.x,e.y,e.z),r.rotation.y=e.ry+(t?Math.PI:0),r.translateZ(.3),r.castShadow=!1,r.receiveShadow=!0,n.add(r)}}{let e=K(new Be(.6,.94,.46).translate(0,.47,0)),t=K(new Be(.38,.38,.38).translate(0,1.14,0)),r=new U(e,K(tt(Fe({roughness:.88}),!0)),wn.length),i=new U(t,K(tt(Fe({roughness:.85}),!1)),wn.length),a=new Dt,o=new ge,s=new J(1,1,1),c=new J,l=new J(0,1,0),u=new P;wn.forEach(([e,t,n,d,f,p],m)=>{let h=.92+m*37%17*.01;a.compose(c.set(e,t,n),o.setFromAxisAngle(l,d),s.set(1,h,1)),r.setMatrixAt(m,a),i.setMatrixAt(m,a),r.setColorAt(m,u.setHex(f)),i.setColorAt(m,u.setHex(p))});for(let e of[r,i])e.name=`crowd`,e.computeBoundingSphere(),e.frustumCulled=!0,e.castShadow=!0,e.receiveShadow=!0,n.add(e),(n.userData.lowNoCast||=[]).push(e)}{for(let e=-90;e<150;e+=30){let t=C.at(e,-(C.halfAt(e)+C.runR[Math.floor((e%F+F)%F/C.ds)%N]+3.6));W(`flag`,t.x,t.z,null,1.2)&&Tn.push([t.x,xt(t.x,t.z),t.z,C.thetaAt(e),L()])}let e=K(new Be(.32,9,.32).translate(0,4.5,0)),r=K(new A(2.2,1.28,6,1).translate(1.1,0,0)),i=new U(e,K(Fe({color:14212066,metalness:.35,roughness:.45})),Tn.length);le=new U(r,K(rt(Fe({side:2,roughness:.72}))),Tn.length);let a=new Dt,o=new P,s=t.flagColors||[15083039,16765471,2912224,16777215,3523690,16742938];ue=Tn.map(([e,t,n,r,c],l)=>(i.setMatrixAt(l,a.makeTranslation(e,t,n)),le.setColorAt(l,o.setHex(s[Math.floor(c*997)%s.length])),{x:e,y:t+7.9,z:n,yaw:r+Math.PI/2,ph:c*6.28})),i.frustumCulled=!1,le.frustumCulled=!1,i.castShadow=!0,le.castShadow=!0,n.add(i,le)}let An=(e,n)=>{if(n&&C.clearance(n[0],n[1])>=e+Ae&&Te(n[0],n[1],e))return n;let r=0,i=0;for(let e=0;e<N;e++)r+=C.px[e],i+=C.pz[e];r/=N,i/=N;let a=null;for(let n=-300;n<=300;n+=10)for(let o=-300;o<=300;o+=10){let s=r+n,c=i+o,l=C.clearance(s,c);if(l<e+Ae+2||!Te(s,c,e)||t.sea&&t.sea.mask(s,c)>.05)continue;let u=-Math.abs(l-e-12)-Math.hypot(n,o)*.05;(!a||u>a.sc)&&(a={x:s,z:c,sc:u})}return a&&[a.x,a.z]};if(t.landmark===`ferris`){let e=An(35,[55,135])||[55,135],t=e[0],r=e[1],i=ht(t,r,{}),a=i+27+6;W(`ferris`,t,r,null,35),de=new pt,de.position.set(t,0,r),de.rotation.y=.55;let o=[],s=[],c=(e,t,n)=>new J(e,t,n);for(let e of[-1.4,1.4]){for(let t=0;t<24;t++){let n=t/24*Math.PI*2,r=(t+1)/24*Math.PI*2;o.push(G(c(Math.cos(n)*27,Math.sin(n)*27,e),c(Math.cos(r)*27,Math.sin(r)*27,e),.7,t&1?16250871:15083039)),o.push(G(c(Math.cos(n)*27*.55,Math.sin(n)*27*.55,e),c(Math.cos(r)*27*.55,Math.sin(r)*27*.55,e),.45,16765471))}for(let t=0;t<12;t++){let n=t/12*Math.PI*2;o.push(G(c(0,0,e),c(Math.cos(n)*27,Math.sin(n)*27,e),.4,16250871))}}o.push(G(c(0,0,-2.2),c(0,0,2.2),2.2,16765471));let l=new I(K(Et(o)),K(Fe({vertexColors:!0})));l.position.y=a,l.castShadow=!0,l.receiveShadow=!1,l.frustumCulled=!1,de.add(l),de.userData.wheel=l;for(let e of[-3.2,3.2])s.push(G(c(0,a,e*.7),c(-27*.55,i-.2,e*2.2),.9,2912224),G(c(0,a,e*.7),c(27*.55,i-.2,e*2.2),.9,2912224));s.push(G(c(-27*.55,i+.6,-7),c(-27*.55,i+.6,7),1,5593702),G(c(27*.55,i+.6,-7),c(27*.55,i+.6,7),1,5593702));let u=new I(K(Et(s)),l.material);u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,de.add(u);let d=Et([V(Ze,0,0,0,16777215,0,2.8,2,2.4),V(Ze,0,1.25,0,2238513,0,3.2,.5,2.8)]);fe=new U(K(d),K(Fe({vertexColors:!0})),16);let f=[15083039,16765471,2912224,3523690,16742938,16736162],p=new P;for(let e=0;e<16;e++)fe.setColorAt(e,p.setHex(f[e%f.length]));fe.userData={hubY:a,Rw:27,NG:16,rot:0},fe.frustumCulled=!1,fe.castShadow=!0,de.add(fe),n.add(de),Ee(t,r,45),we(t,i,r,3.8,18,.55+Math.PI/2,1.5),we(t,i,r,32,12,.55,2);let m=new ct;for(let e=0;e<5;e++){let n=t+Math.cos(e*1.3)*30+6,i=r+18+Math.sin(e*1.3)*10+e*3,a=ht(n,i,{});W(`stall`,n,i,null,3.5)&&(m.box(n,a+1.3,i,4,2.6,3,e,[15083039,16765471,2912224,3523690,16742938][e]),m.box(n,a+2.9,i,4.8,.5,3.8,e,16250871),we(n,a,i,4,3,e,.8))}ot(m,S.deco,`stalls`,!0,!0)}if(t.landmark===`lighthouse`){let e=An(12,t.lighthouseAt),r=new ct;if(e&&W(`lighthouse`,e[0],e[1],null,12)){let[i,o]=e,s=H.hi,l=[];for(let e=0;e<6;e++)l.push(V(new _e(3.4-e*.22,3.6-e*.22,34/6,10),i,s+(e+.5)*(34/6),o,e&1?15083039:16250871));l.push(V(new _e(3.4,3.4,.8,10),i,s+34+.4,o,2764086)),l.push(V(new _e(2.2,2.2,3,8),i,s+34+2.3,o,16773288)),l.push(V(new a(2.8,2.6,8),i,s+34+5.1,o,2764086)),l.push(V(new _(3.3,.06,4,24).rotateX(Math.PI/2),i,s+34+1.8,o,2764086));for(let e=0;e<12;e++){let t=e/12*Math.PI*2;r.box(i+Math.cos(t)*3.3,s+34+1.3,o+Math.sin(t)*3.3,.08,1,.08,0,2764086,48)}r.box(i+3.62,s+1.2,o,.14,2.4,1.3,0,3811872),r.box(i+3.7,s+2.55,o,.3,.25,1.7,0,16250871);let u=new I(K(Et(l)),K(Fe({vertexColors:!0})));u.castShadow=!0,u.receiveShadow=!0,u.frustumCulled=!1,n.add(u),r.box(i+8,s+2,o+2,7,4,9,.3,15921126),r.box(i+8,s+4.6,o+2,8,1.2,10,.3,3824266),ot(r,S.deco,`cottage`,!0,!0);let d=K(new a(4,60,6,1,!0).translate(0,-30,0).rotateZ(Math.PI/2)),f=new I(d,K(new c({color:16774336,transparent:!0,opacity:t.night?.22:.07,depthWrite:!1,side:2,fog:!1})));f.position.set(i,s+34+2.3,o),f.frustumCulled=!1,n.add(f),de=null,n.userData.beacon=f,we(i,s,o,8,8,0,2),Ee(i,o,22)}}if(t.landmark===`lodge`){let e=An(14,t.lodgeAt);if(e&&W(`lodge`,e[0],e[1],16,22,.4)){let[t,n]=e,r=H.hi,i=new ct;Q.box(t,r+2.2,n,14,4.4,18,.4,7027236,32),i.box(t,r+5.1,n,17.2,1.5,21.2,.4,16054267);{let e=Math.cos(.4),a=-Math.sin(.4),o=Math.sin(.4),s=Math.cos(.4),c=(i,c,l)=>[t+e*i+o*l,r+c,n+a*i+s*l];for(let e of[-1,1])yn(c,.4,`a`,e*7,-7.5,7.5,2.6,1.3,1.4,5,!0,15260872);let l=c(0,3.6,10.2);i.box(l[0],l[1],l[2],7,.25,2.6,.4,4860444);for(let e of[-1,1]){let t=c(e*3.2,1.75,11.2);i.box(t[0],t[1],t[2],.25,3.5,.25,.4,4860444,32)}}i.box(t,r+5.9,n,15,.35,19,.4,14017264),i.box(t+5,r+7.4,n-3,2.1,3.6,2.1,.4,4860444),i.box(t+5,r+9.5,n-3,2.6,.55,2.6,.4,2763310),i.box(t-2.2,r+3.1,n+9.1,2.4,1.8,.35,.4,16765562),i.box(t+2.4,r+3.1,n+9.1,2.4,1.8,.35,.4,16765562),ot(i,S.deco,`lodge`,!0,!0),we(t,r,n,16,20,.4,2),Ee(t,n,18)}}if(t.landmark===`tower`){let e=An(8,t.towerAt);if(e&&W(`tower`,e[0],e[1],null,7)){let[t,n]=e,r=H.hi,i=new ct;for(let e=0;e<4;e++)i.box(t+(e<2?-1:1)*1.3,r+7,n+(e%2?-1:1)*1.3,.45,14,.45,0,4863012);i.box(t,r+14.6,n,5.6,.45,5.6,.2,3811872);let a=4074526;for(let[e,o]of[[1,7],[7,13.5]])for(let s of[-1,1])i.quad([t+s*1.32,r+e,n-1.3],[t+s*1.32,r+e+.25,n-1.3],[t+s*1.32,r+o+.25,n+1.3],[t+s*1.32,r+o,n+1.3],a),i.quad([t+s*1.32,r+e,n+1.3],[t+s*1.32,r+e+.25,n+1.3],[t+s*1.32,r+o+.25,n-1.3],[t+s*1.32,r+o,n-1.3],a),i.quad([t-1.3,r+e,n+s*1.32],[t-1.3,r+e+.25,n+s*1.32],[t+1.3,r+o+.25,n+s*1.32],[t+1.3,r+o,n+s*1.32],a),i.quad([t+1.3,r+e,n+s*1.32],[t+1.3,r+e+.25,n+s*1.32],[t-1.3,r+o+.25,n+s*1.32],[t-1.3,r+o,n+s*1.32],a);for(let e of[-1,1])i.box(t+e*.3,r+7.2,n+1.75,.08,14.4,.08,0,5917242);for(let e=.4;e<14.4;e+=.45)i.quad([t-.3,r+e,n+1.75],[t+.3,r+e,n+1.75],[t+.3,r+e+.06,n+1.75],[t-.3,r+e+.06,n+1.75],5917242);let o=(e,r)=>[t+Math.cos(.2)*e+Math.sin(.2)*r,n-Math.sin(.2)*e+Math.cos(.2)*r];for(let e of[-1,1]){let t=o(e*2.7,0);i.box(t[0],r+15.8,t[1],.08,.08,5.4,.2,3811872),t=o(0,e*2.7),i.box(t[0],r+15.8,t[1],5.4,.08,.08,.2,3811872)}for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]]){let n=o(e*2.7,t*2.7);i.box(n[0],r+15.3,n[1],.1,1,.1,.2,3811872)}i.box(t,r+16.4,n,4.4,2.8,4.4,.2,6964786),i.box(t,r+18.4,n,6.2,.55,6.2,.2,1454626),i.box(t,r+15.2,n+2.3,1.1,1.3,.2,.2,13164704),ot(i,S.deco,`tower`,!0,!0),we(t,r,n,6,6,0,1.2),Ee(t,n,10)}}if(t.landmark===`arch`){let e=An(12,t.archAt),r=.3;if(e&&W(`arch`,e[0],e[1],8,22,r)){let[t,i]=e,a=H.hi,o=new ct,s=Math.sin(r),l=Math.cos(r);for(let e of[-1,1]){let n=t+s*e*8,c=i+l*e*8;o.box(n,a+8,c,2.2,16,2.2,r,1447970),o.box(n,a+16.5,c,2.8,1.1,2.8,r,16722902)}o.box(t,a+15.2,i,1.6,1.3,18.2,r,1184796),ot(o,S.deco,`arch`,!0,!0);let u=new I(K(new Be(1.1,.55,16)),K(new c({color:new P(2617599).multiplyScalar(3)})));u.position.set(t,a+15.2,i),u.rotation.y=r,u.frustumCulled=!1,u.name=`archglow`,n.add(u),we(t,a,i,6,16,r,1.4),Ee(t,i,14)}}ot(Q,S.facade,`facades`,!0,!0),ot(dn,S.glass,`glass`,!1,!0),fn&&ot(fn,S.glow,`glow`,!1,!1),n.userData.hiDetail=[[pn,S.facade,`facadesHi`,!0],[mn,S.glass,`glassHi`,!1],[hn,S.glow,`glowHi`,!1]].filter(([e])=>e&&e.p.length).map(([e,t,n,r])=>ot(e,t,n,r,!0));{let e=t.treePalettes||(t.trees===`desert`?[[6060626,6718554,5271628,7309920],[8222288,9076824,7105098,9866340]]:t.trees===`coastal`?[[3508794,4496448,5679688,2782778],[5020230,6465618,3440450,8041568],[4166232,3508794,5809766,2519612]]:t.trees===`alpine`?[[1862456,3050054,1332012,3971669],[2383412,1723948,3111488,1457958]]:t.trees===`forest`?[[1326626,1858096,995352,2386744],[1722920,1193500,2779704,796692],[1987120,1459240,2910272,1058840]]:t.trees===`street`?[[3500860,4160070,2906676,4884048]]:[[3832368,4885560,5937726,3041836],[4490287,6067766,7774778,3501868],[3106352,4028982,2644524,4885052],[12884532,13807172,10134074,12092974],[12084266,10767910,13138992,12884532],[3832368,12884532,12084266,5937726]]),i=[],a=(e,n,r,a)=>{if(e<-730||e>810||n<-490||n>970||!Te(e,n,3)||vt(e,n)<7)return!1;let o=ht(e,n,ft),s=ft.e;if(o>(t.treeMaxH??26)||t.sea&&o<t.sea.level+1.2)return!1;let c=t.trees===`desert`?r===0?.7+L()*.45:.6+L()*.7:(.8+L()*1.1)*(t.treeScale||1);return W(`tree`,e,n,null,2.6*c)?(i.push({x:e,y:o,z:n,s:c,kind:r,col:a[Math.floor(L()*a.length)],yaw:L()*6.28,variant:Math.floor(L()*3),far:s>110}),!0):!1},o=(n,r)=>{let i=e[Math.floor(L()*e.length)],o=t.trees===`desert`||t.trees===`street`,s=(o?14:6)+L()*12,c=o?4+Math.floor(L()*7):14+Math.floor(L()*(t.trees===`forest`?26:32)),l=L()<(t.trees===`alpine`?.46:t.trees===`forest`?.62:t.trees===`street`?.12:.38),u=0;for(let e=0;e<c*2&&u<c;e++){let e=L()*6.28,t=Math.sqrt(L())*s;a(n+Math.cos(e)*t,r+Math.sin(e)*t,L()<(l?.8:.25)?0:1,i)&&u++}return u},s=t.treeNear??130,c=t.treeFar??60;for(let e=0,t=0;e<1500&&t<s;e++){let e=Math.floor(L()*N),n=L()<.5?1:-1,r=n*((n>0?C.leftWall[e]:C.rightWall[e])+11+L()*55),i=C.px[e]+C.nx[e]*r,a=C.pz[e]+C.nz[e]*r;!Te(i,a,4)||vt(i,a)<9||o(i,a)&&t++}for(let e=0,t=0;e<900&&t<c;e++){let e=-710+L()*1500,n=-470+L()*1420;!Te(e,n,4)||vt(e,n)<9||o(e,n)&&t++}let l=Pe((r.seed??7)*31+17),u=()=>Math.floor(l()*1e6),d={temperate:[[pl(u(),{h:8.2,r:1.8,droop:.32}),pl(u(),{h:7.4,r:2.3,droop:.38}),pl(u(),{h:5.6,r:1.7,droop:.28})],[fl(u(),{h:7.4,r:2.6,squash:.85}),fl(u(),{h:8.2,r:2.1,squash:1.2}),fl(u(),{h:6.8,r:3,squash:.7})]],alpine:[[pl(u(),{h:8.4,r:1.9,droop:.4,snow:!0}),pl(u(),{h:7.4,r:2.3,droop:.45,snow:!0}),pl(u(),{h:6.4,r:2,droop:.36,snow:!0})],[pl(u(),{h:5.4,r:2.1,droop:.42,snow:!0}),pl(u(),{h:4.8,r:2.2,droop:.48,snow:!0}),fl(u(),{h:6.6,r:2.2,squash:.95,shade:.8,cards:18})]],forest:[[pl(u(),{h:9.4,r:2,droop:.45}),pl(u(),{h:8.6,r:2.4,droop:.5}),pl(u(),{h:7.2,r:1.9,droop:.42})],[fl(u(),{h:7.8,r:2.7,squash:.95,shade:.88}),fl(u(),{h:8.4,r:2.3,squash:1.15,shade:.85}),fl(u(),{h:7,r:2.9,squash:.8,shade:.9})]],coastal:[[ml(u(),{h:8.2,bend:1.1}),ml(u(),{h:7.2,bend:.6}),ml(u(),{h:8.8,bend:1.5})],[hl(u(),{r:2.2,h:2.4}),hl(u(),{r:1.8,h:1.9}),fl(u(),{h:3.6,r:1.8,squash:.8,cards:18})]],desert:[[gl(u()),gl(u()),gl(u())],[hl(u(),{r:2,h:1.2,tuftMix:.5}),hl(u(),{r:2.4,h:1,tuftMix:.4}),hl(u(),{r:1.7,h:1.3,tuftMix:.6})]],street:[[fl(u(),{h:6.8,r:2.2,squash:.95}),fl(u(),{h:7.4,r:2,squash:1.1})],[fl(u(),{h:6.4,r:2.4,squash:.85}),fl(u(),{h:7,r:2.1,squash:1})]],autumn:[[fl(u(),{h:6.2,r:2.9,squash:.72}),fl(u(),{h:7.2,r:2.7,squash:.85}),fl(u(),{h:5.4,r:2.4,squash:.8})],[fl(u(),{h:8,r:2.4,squash:1.1}),fl(u(),{h:7,r:3,squash:.7}),fl(u(),{h:6.4,r:2.2,squash:1})]]}[t.trees]||null,f=t.trees===`temperate`||t.trees===`autumn`||t.trees===`alpine`||t.trees===`forest`?new Map(d.flat().map((e,t)=>[e,vl(e.species,{...e.dims,seed:t+1})])):null,p=[],m=new Dt,h=new ge,g=new J,_=new J,v=new J(0,1,0),y=new P,x=(e,t,r,i)=>{let a=new U(K(e),t,Math.max(1,r));return a.name=i.name||`trees`,a.frustumCulled=!0,a.castShadow=!!i.cast,a.receiveShadow=!0,i.noAO&&(a.userData.noAO=!0),n.add(a),a},w=(e,t,n,r=null)=>{let i=r===`conifer`;e.forEach((e,r)=>{m.compose(g.set(e.x,e.y,e.z),h.setFromAxisAngle(v,e.yaw),_.set(e.s,e.s*(.9+r%5*.06),e.s)),y.setHex(e.col).offsetHSL((e.yaw*613%1-.5)*.05+(i?.035:0),i?-.06:0,(e.yaw*977%1-.5)*.06-(i?.015:0));for(let e of t)e.setMatrixAt(r,m),n.includes(e)&&e.setColorAt(r,y)});for(let n of t)n.count=e.length,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere()},T=e=>d[e.kind][e.variant%d[e.kind].length];if(d&&d.forEach((e,n)=>e.forEach((r,a)=>El(i.filter(t=>t.kind===n&&t.variant%e.length===a&&!(f&&t.far)),200,16).forEach(e=>{let i=e=>e&&e.attributes.position.count>3,a=[],o=[];if(i(r.cards)){let t=x(r.cards,S.leaf,e.length,{noAO:!0});a.push(t),o.push(t)}if(r.core){let t=x(r.core,S.foliage,e.length,{cast:!0});a.push(t),o.push(t)}if(i(r.trunk)){let i=t.trees===`desert`&&n===0,s=x(r.trunk,i?S.foliage:S.trunk,e.length,{cast:i,noAO:!i});a.push(s),i&&o.push(s)}r.snow&&a.push(x(r.snow,S.leafSnow,e.length,{noAO:!0})),w(e,a,o,r.species);let s={meshes:a,n:e.length,spots:e,v:r};if(f){let t=x(f.get(r).cards,S.leaf,e.length,{noAO:!0,name:`treesFar`});w(e,[t],[t],r.species),t.visible=!1,s.lod=t}p.push(s)}))),f)for(let[e,t]of f){let n=i.filter(t=>t.far&&T(t)===e),r=e.species;if(!n.length)continue;let a=x(t.cards,S.leaf,n.length,{noAO:!0,name:`treesFar`});w(n,[a],[a],r),p.push({meshes:[a],n:n.length,spots:n,v:t,far:!0})}let E=K(new b(2.8,8).rotateX(-Math.PI/2)),D=(e,t)=>{let r=new U(E,S.aoInst,Math.max(1,e.length));return e.forEach((e,t)=>{m.compose(g.set(e.x+.8*e.s,e.y+.18,e.z+.6*e.s),h.identity(),_.set(e.s,1,e.s)),r.setMatrixAt(t,m)}),r.count=e.length,r.name=t,r.computeBoundingSphere(),r.renderOrder=1,r.userData.noAO=!0,n.add(r),r},O=El(i,200,40).map(e=>D(e,`treeAO`));n.userData.trees=p;let k=p.flatMap(e=>e.spots.slice(0,Math.floor(e.n*.4))),A=D(k,`treeAO`);if(A.frustumCulled=!1,n.userData.treeAO={hi:O,low:A},f){let e=new Map;for(let t of k){let n=T(t);e.has(n)||e.set(n,[]),e.get(n).push(t)}n.userData.lowTreeSrc=[...e].map(([e,t])=>{let n=new U(f.get(e).cards,S.leaf,t.length);return n.userData.noAO=!0,w(t,[n],[n],e.species),n})}}{let e={temperate:2600,autumn:2400,coastal:2e3,forest:2600,alpine:700,desert:900,street:0}[t.trees]??0;if(e){S.grass=K($e(Jc(De(Fe({vertexColors:!0,map:Kc(),alphaTest:.4,roughness:.9}),{fine:.18,fineScale:4.7,mid:.2,midScale:9.1,coarse:.12,coarseScale:37,vertical:!0})),{amp:.11,h0:.04,h1:.72,freq:2.35,tag:`grass`}));let i=new U(K(_l((r.seed??7)*5+1).cards),S.grass,e),a=new Dt,o=new ge,s=new J,c=new J,l=new J(0,1,0),u=new P,d=q(t.ground.g1),f=q(t.ground.g2),p=t.ground.patch,m=t.trees===`alpine`?q(9077864):t.trees===`desert`?q(9405016):null,h=p?new P(d.r*p[0]*2,d.g*p[1]*2,d.b*p[2]*2):d,g=0;for(let n=0;n<e*4&&g<e;n++){let e=Math.floor(L()*N),n=L()<.5?1:-1,r=n>0?C.leftWall[e]:C.rightWall[e];if(n>0&&C.pitTaper[e]>.02)continue;let p=n*(r+.8+33*L()*L()),_=C.px[e]+C.nx[e]*p,v=C.pz[e]+C.nz[e]*p;if(!Te(_,v,1)||vt(_,v)<.6)continue;let y=ht(_,v,{});if(t.sea&&y<t.sea.level+.6)continue;let b=.7+L()*1.1;a.compose(s.set(_,y-.03,v),o.setFromAxisAngle(l,L()*6.28),c.set(b,b*(.8+L()*.4),b)),i.setMatrixAt(g,a),m?u.copy(m).offsetHSL(0,0,(L()-.5)*.08):g%5==4?u.copy(h).multiplyScalar(1.1+L()*.15):u.copy(d).lerp(f,L()).multiplyScalar(1.1+L()*.15),i.setColorAt(g,u),g++}i.count=g,i.frustumCulled=!1,i.castShadow=!1,i.receiveShadow=!0,i.userData.noAO=!0,i.name=`tufts`,i.instanceColor&&(i.instanceColor.needsUpdate=!0),n.add(i),n.userData.tufts={mesh:i,n:g}}}{let e=[],r=t.trees===`street`?24:t.trees===`desert`?70:110;for(let t=0;t<500&&0<r;t++){let t=Math.floor(L()*N),n=L()<.5?1:-1,r=n*((n>0?C.leftWall[t]:C.rightWall[t])+5+L()*48),i=C.px[t]+C.nx[t]*r,a=C.pz[t]+C.nz[t]*r,o=.5+L()*1.1;i<-740||i>820||a<-500||a>980||W(`rock`,i,a,null,1.3*o)&&e.push({x:i,y:H.hi-.3*o,z:a,s:o,yaw:L()*6.28,tilt:(L()-.5)*.5,slab:L()<.4,tint:L()})}let i=(e,n)=>{let r=new yt(1,1);r.deleteAttribute(`normal`),r.deleteAttribute(`uv`),r=se(r);let i=r.attributes.position,a=new Float32Array(i.count*3);for(let r=0;r<i.count;r++){let o=i.getX(r),s=i.getY(r),c=i.getZ(r),l=.75+.5*(Ot(o*1.3+e,c*1.3+s*.9)*.7+Ot(o*3.1-e,s*3.1+c*.7)*.3),u=s*l;u<-.33&&(u=-.33+(u+.33)*.2),i.setXYZ(r,o*l,u*n,c*l);let d=.7+.35*((s+1)/2)+(t.snowbanks&&s>.45?.35:0);a[r*3]=a[r*3+1]=a[r*3+2]=d}return r.setAttribute(`color`,new ee(a,3)),r.computeVertexNormals(),r},a=K(De(Fe({vertexColors:!0,roughness:.95}),{fine:.3,fineScale:1.3,mid:.25,midScale:4.1,coarse:.1,coarseScale:19,bump:.5,vertical:!0})),o=new Dt,s=new ge,c=new J,l=new J,u=new ae,d=new P,f=t.trees===`desert`?11830106:t.trees===`alpine`?9275008:t.night?6968132:8222060,p=[],m=[];[[!1,i(3.7,1)],[!0,i(8.1,.45)]].forEach(([t,r])=>El(e.filter(e=>e.slab===t),600,24).forEach(e=>{let i=new U(K(r),a,e.length||1);e.forEach((e,n)=>{o.compose(c.set(e.x,e.y,e.z),s.setFromEuler(u.set(e.tilt,e.yaw,0,`YXZ`)),l.set(e.s*(t?1.3:1),e.s,e.s*(.8+n%4*.08)*(t?1.2:1))),i.setMatrixAt(n,o),i.setColorAt(n,d.setHex(f).offsetHSL(0,0,(e.tint-.5)*.18))}),i.count=e.length,i.computeBoundingSphere(),i.frustumCulled=!0,i.castShadow=!0,i.receiveShadow=!0,i.name=`rocks`,n.add(i),p.push(i),m.push(e.length)})),n.userData.rocks={meshes:p,n:m}}{let e=(e,t)=>{if(!e||t<=0)return null;let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry,r=n.attributes.position,i=n.attributes.normal,a=n.attributes.uv,o=n.attributes.color,s=r.count,c=new Float32Array(t*s*3),l=i?new Float32Array(t*s*3):null,u=a?new Float32Array(t*s*2):null,d=new Float32Array(t*s*3),f=new Dt,p=new B;for(let n=0;n<t;n++){e.getMatrixAt(n,f),p.getNormalMatrix(f);let t=f.elements,m=p.elements,h=1,g=1,_=1;e.instanceColor&&(h=e.instanceColor.getX(n),g=e.instanceColor.getY(n),_=e.instanceColor.getZ(n));for(let e=0;e<s;e++){let f=r.getX(e),p=r.getY(e),v=r.getZ(e),y=(n*s+e)*3;if(c[y]=t[0]*f+t[4]*p+t[8]*v+t[12],c[y+1]=t[1]*f+t[5]*p+t[9]*v+t[13],c[y+2]=t[2]*f+t[6]*p+t[10]*v+t[14],l){let t=i.getX(e),n=i.getY(e),r=i.getZ(e);l[y]=m[0]*t+m[3]*n+m[6]*r,l[y+1]=m[1]*t+m[4]*n+m[7]*r,l[y+2]=m[2]*t+m[5]*n+m[8]*r}if(u){let t=(n*s+e)*2;u[t]=a.getX(e),u[t+1]=a.getY(e)}d[y]=(o?o.getX(e):1)*h,d[y+1]=(o?o.getY(e):1)*g,d[y+2]=(o?o.getZ(e):1)*_}}let m=new te;return m.setAttribute(`position`,new ee(c,3)),l&&m.setAttribute(`normal`,new ee(l,3)),u&&m.setAttribute(`uv`,new ee(u,2)),m.setAttribute(`color`,new ee(d,3)),m},t=new Map,r=(n,r,i=!!n?.castShadow,a=`rocks`)=>{let o=Math.floor((n?.count||0)*r),s=e(n,o);if(!s)return;let c=n.material.uuid+(i?`:s`:``)+(s.attributes.uv?`:u`:``)+(s.attributes.normal?`:n`:``),l=t.get(c);l||t.set(c,l={mat:n.material,cast:i,kind:a,noAO:!!n.userData.noAO,geos:[]}),l.geos.push(s)};if(n.userData.lowTreeSrc)for(let e of n.userData.lowTreeSrc)r(e,1,!1,`foliage`);else for(let e of n.userData.trees||[])for(let t of e.meshes)r(t,.4,!1,`foliage`);delete n.userData.lowTreeSrc;for(let e of n.userData.rocks?.meshes||[])r(e,.3);let i=[];for(let e of t.values()){let t=K(Et(e.geos));if(!t)continue;t.computeBoundingSphere();let r=K(e.mat.clone());e.mat.userData.cardSided!=null&&Jc(r,e.mat.userData.cardSided);let a=new I(t,r);a.name=`lowBake`,a.castShadow=e.cast,a.receiveShadow=!0,a.frustumCulled=!1,a.visible=!1,a.userData.bake=e.kind,e.noAO&&(a.userData.noAO=!0),n.add(a),i.push(a)}n.userData.lowBake=i}{let e=e=>{let t=e.count;return{mesh:e,n:t,mats:new Float32Array(e.instanceMatrix.array.subarray(0,t*16)),cols:e.instanceColor?new Float32Array(e.instanceColor.array.subarray(0,t*3)):null}},t=[];for(let r of n.userData.trees||[])t.push({t:r,parts:r.meshes.map(e),lod:r.lod?e(r.lod):null});let r=new Map,i=e=>{let i=e.geometry.uuid+`|`+e.material.uuid+`|`+ +!!e.castShadow,a=r.get(i);if(a)return a;let o=0;for(let n of t){for(let t of n.parts)t.mesh.geometry===e.geometry&&t.mesh.material===e.material&&t.mesh.castShadow===e.castShadow&&(o+=t.n);n.lod&&n.lod.mesh.geometry===e.geometry&&n.lod.mesh.material===e.material&&n.lod.mesh.castShadow===e.castShadow&&(o+=n.lod.n)}return a=new U(e.geometry,e.material,Math.max(1,o)),a.count=0,a.visible=!1,a.name=e.name,a.frustumCulled=!0,a.castShadow=e.castShadow,a.receiveShadow=!0,a.boundingSphere=new he,e.userData.noAO&&(a.userData.noAO=!0),e.instanceColor&&a.setColorAt(0,new P),n.add(a),r.set(i,a),a};for(let e of t){for(let t of e.parts)t.pool=i(t.mesh);e.lod&&(e.lod.pool=i(e.lod.mesh))}n.userData.treeDraw=t,n.userData.treePool=[...r.values()]}ot(xe,S.ao,`ao`,!1,!1).renderOrder=1;{let e=t.horizon||(t.trees===`alpine`?`peaks`:t.neon?`city`:t.trees===`desert`?`mesa`:`hills`),i=0,a=0;for(let e=0;e<N;e++)i+=C.px[e],a+=C.pz[e];i/=N,a/=N;let o=q(t.sky.bot),s=new P,u=[],f=[],m=[],h=(e,t,n,r,i=0,a=0)=>{u.push(e,t,n),f.push(r[0],r[1],r[2]),m.push(i,a)},g=(e,n)=>t.sea&&t.sea.mask(e,n)>.25;if(typeof e==`function`)e(mt({T:C,keep:K,std:Fe,group:n}).ring,(e,t,n,r)=>h(e,t,n,r),i,a,o);else if(e===`volcano`)Ic((e,t,n,r)=>h(e,t,n,r),i,a,o);else if(e===`city`){let e=Pe(91),n=q(t.sky.bot),r=(e,t,r,i,a,o,s,c)=>{let l=[d(a[0],n.r,.5),d(a[1],n.g,.5),d(a[2],n.b,.5)],u=[a[0]*.35,a[1]*.35,a[2]*.35],f=r+i;h(e[0],r,e[1],l,o,0),h(t[0],r,t[1],l,o+s,0),h(t[0],f,t[1],a,o+s,c),h(e[0],r,e[1],l,o,0),h(t[0],f,t[1],a,o+s,c),h(e[0],f,e[1],a,o,c),h(e[0],f,e[1],u,.004,.004),h(t[0],f,t[1],u,.004,.004),h(t[0],f+2.2,t[1],u,.004,.004),h(e[0],f,e[1],u,.004,.004),h(t[0],f+2.2,t[1],u,.004,.004),h(e[0],f+2.2,e[1],u,.004,.004)};for(let t=0;t<150;t++){let n=t/150*Math.PI*2+e()*.02,o=760+e()*220,s=i+Math.cos(n)*o,c=a+Math.sin(n)*o,l=34+e()*50,u=50+e()*e()*190,d=-Math.sin(n),f=Math.cos(n),p=.8-(o-760)/220*.3,m=[p*[.9,1,.85][t%3],p*.9,p],h=e(),g=l/120,_=u/120;r([s-d*l/2,c-f*l/2],[s+d*l/2,c+f*l/2],-30,u,m,h,g,_)}for(let t=0;t<90;t++){let n=t/90*Math.PI*2+e()*.03,o=560+e()*140,s=i+Math.cos(n)*o,c=a+Math.sin(n)*o,l=26+e()*36,u=30+e()*80,d=-Math.sin(n),f=Math.cos(n),p=e();if(C.clearance(s,c)<l/2+60)continue;let m=.55,h=[m*[.9,1,.85][t%3],m*.9,m];r([s-d*l/2,c-f*l/2],[s+d*l/2,c+f*l/2],-20,u,h,p,l/120,u/120)}}else{let n=[[1010,.62,1],[900,.42,.72],[800,.24,.5]],c=e===`peaks`?3951198:e===`mesa`?t.night?1183522:10510394:t.trees===`forest`?1849898:4155962,u=e===`peaks`?15265526:e===`mesa`?t.night?5915750:12615760:t.trees===`forest`?2771508:5933642,d=e===`peaks`?5399162:u,f=e===`peaks`?1977386:e===`hills`?t.trees===`forest`?1190430:2904112:c,m=p.userData.dir,_=Math.hypot(m.x,m.z)||1,v=m.x/_,y=m.z/_,b=q(t.hemi.sky),x=(e,t,n,r)=>(s.setHex(e).multiplyScalar(n),r&&(s.r*=.86,s.g*=.94,s.b=Math.min(1,s.b*1.12),s.lerp(b.clone().multiplyScalar(s.getHSL({}).l*1.2),.12)),s.lerp(o,Math.min(1,t)),[s.r,s.g,s.b]),S=T===0?180:360;n.forEach(([n,o,s],p)=>{let m=p*2.1+(r.seed??7)*.37,_=e=>{let t=0,n=Math.cos(e),r=Math.sin(e);for(let[e,i]of[[3,.5],[7,.25],[15,.15],[31,.1]])t+=i*(1-Math.abs(2*Ot(n*e+m,r*e+m+p*7.3)-1));return t},b=t=>{let n=_(t);if(e===`peaks`)return 40+260*s*n**1.6;if(e===`mesa`){let e=l(.42,.55,n);return 10+100*s*e+e*5*Ot(Math.cos(t)*60+m,Math.sin(t)*60)}return 18+85*s*n},C=e=>120+60*Ot(Math.cos(e)*20+m*3,Math.sin(e)*20+p),w=2*Math.PI/S,T=e=>(b(e+3*w)-b(e-3*w))*(-Math.sin(e)*v+Math.cos(e)*y),E=e=>Math.max(-1,Math.min(1,-T(e)/12)),D=new Uint8Array(S);if(e===`peaks`)for(let e=0;e<S;e++){let t=e/S*Math.PI*2;D[e]=+(b(t)>C(t))}let O=e=>{let t=0;for(let n=-2;n<=2;n++)t+=D[(e+n+S)%S];return t>=3},k=e===`hills`&&p===2;for(let r=0;r<S;r++){let s=r/S*Math.PI*2,l=(r+1)/S*Math.PI*2,m=(s+l)/2,_=[i+Math.cos(s)*n,a+Math.sin(s)*n],v=[i+Math.cos(l)*n,a+Math.sin(l)*n],y=b(s),w=b(l),T=g(_[0],_[1]),D=g(v[0],v[1]);T&&(y=-12),D&&(w=-12);let A=O(r),ee=O((r+1)%S),j=(n,r,i,a=!1)=>{let s=E(i),l=e===`hills`?.97+.16*s:.9+.28*s,m=s<-.2;if(n===0)return x(f,o+.3,1,!1);if(n===1)return x(e===`peaks`&&p>0||e===`hills`?f:c,o+.1,(e===`hills`?1.1:1)*(1+.12*s),m);let h=n===2?r*(e===`mesa`?.9:.7):r;if(e===`mesa`)return n===2?x(c,o,l*1.25,m):x(t.night?9073824:13671012,o*.6,l,m);let g=e===`peaks`?a&&h>C(i)?u:d:n===3?u:e===`hills`?f:d;return x(g,n===3?o*.72:o*.9,l*(e===`hills`&&n===2?1.2:1),m)},te=e===`mesa`?.9:.7,M=[-45,y*.35,y*te,y],ne=[-45,w*.35,w*te,w],re=[0,1,2,3].map(e=>j(e,y,s,A)),N=[0,1,2,3].map(e=>j(e,w,l,ee)),ie=k?2:3;for(let e=0;e<ie;e++)h(_[0],M[e],_[1],re[e]),h(v[0],ne[e],v[1],N[e]),h(v[0],ne[e+1],v[1],N[e+1]),h(_[0],M[e],_[1],re[e]),h(v[0],ne[e+1],v[1],N[e+1]),h(_[0],M[e+1],_[1],re[e+1]);if(k){let e=[i+Math.cos(m)*n,a+Math.sin(m)*n],t=T||D?Math.min(y,w):b(m),r=j(2,t,m),o=j(3,t,m),s=y+(T?0:3),c=t-(T||D?0:3),l=w+(D?0:3),u=(e,t,n,r,i,a,o,s,c,l)=>{h(e[0],t,e[1],r),h(a[0],o,a[1],c),h(a[0],s,a[1],l),h(e[0],t,e[1],r),h(a[0],s,a[1],l),h(e[0],n,e[1],i)};u(_,M[2],s,re[2],re[3],e,t*.7,c,r,o),u(e,t*.7,c,r,o,v,ne[2],l,N[2],N[3])}}})}let _=K(new te);_.setAttribute(`position`,new gt(u,3)),_.setAttribute(`color`,new gt(f,3)),_.setAttribute(`uv`,new gt(m,2));let v=K(new c({vertexColors:!0,fog:!1,side:2,map:e===`city`?K(Tl()):null})),y=new I(_,v);y.name=`horizon`,y.frustumCulled=!1,y.renderOrder=-9,n.add(y)}if(t.sea&&(t.sea.color=new P(t.sea.water),j=new I(K(new A(4e3,4e3).rotateX(-Math.PI/2)),K(Fe({color:t.sea.color,roughness:.18,metalness:.1,envMapIntensity:1.4}))),j.position.y=t.sea.level,j.receiveShadow=!0,j.frustumCulled=!1,j.name=`sea`,n.add(j)),t.night){let e=[],r=[];for(let t=0;t<700;t++){let t=L()*2-1,n=L()*Math.PI*2,i=Math.abs(t)*.9+.08,a=Math.sqrt(1-i*i);e.push(Math.cos(n)*a*900,i*900,Math.sin(n)*a*900);let o=.55+L()*.45;r.push(o,o,o*(.9+L()*.1))}let i=K(new te);i.setAttribute(`position`,new gt(e,3)),i.setAttribute(`color`,new gt(r,3)),M=new Nt(i,K(new o({size:2,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1}))),M.frustumCulled=!1,M.renderOrder=-9,n.add(M);let a=new ct,s=[],l=[];for(let e=0,t=0;e<60&&t<34;e++){let n=(e+.5)*(F/60),r=Math.floor(n/C.ds)%N,i=e&1?1:-1;if(i>0&&C.pitTaper[r]>.02)continue;let o=(i>0?C.leftWall[r]:C.rightWall[r])+4,c=C.at(n,i*o),u=C.thetaAt(n);if(!Te(c.x,c.z,2)||!W(`floodlight`,c.x,c.z,null,1.2))continue;let d=H.hi;a.box(c.x,d+9,c.z,.6,18,.6,u,7173248),a.box(c.x-Math.cos(u)*i*.6,d+18,c.z+Math.sin(u)*i*.6,.7,1.6,4.2,u,2764086),s.push([c.x-Math.cos(u)*i*1,d+18,c.z+Math.sin(u)*i*1,u]);{let e=C.at(n,i*Math.max(0,o-9));l.push([e.x,e.y+.09,e.z])}Ee(c.x,c.z,3),t++}ot(a,S.deco,`floodmasts`,!0,!0),re=new U(Ze,K(new c({color:new P(16774872).multiplyScalar(3),fog:!1})),Math.max(1,s.length));let u=new Dt;s.forEach(([e,t,n,r],i)=>re.setMatrixAt(i,u.compose(_t.set(e,t,n),ke.setFromEuler(et.set(0,r,0)),Ge.set(.3,1.2,3.8)))),re.count=s.length,re.frustumCulled=!1,n.add(re);let d=K(new b(1,24).rotateX(-Math.PI/2)),f=new Float32Array(d.attributes.position.count*3);for(let e=0;e<d.attributes.position.count;e++){let t=d.attributes.position.getX(e),n=d.attributes.position.getZ(e),r=Math.max(0,1-Math.hypot(t,n));f.set([r,r*.95,r*.82],e*3)}d.setAttribute(`color`,new ee(f,3));let p=new U(d,K(new c({vertexColors:!0,color:new P(...t.pool?.color??(t.neon?[.11,.1,.12]:[.15,.14,.12])),transparent:!0,blending:2,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-7})),Math.max(1,l.length));l.forEach(([e,n,r],i)=>p.setMatrixAt(i,u.compose(_t.set(e,n,r),ke.identity(),Ge.set(t.pool?.r??16,1,t.pool?.r??16)))),p.count=l.length,p.frustumCulled=!1,p.renderOrder=2,p.name=`floodpools`,n.add(p)}{let e=K(new Ve(.45,1,4,1).rotateX(-Math.PI/2));pe=new U(e,K(new c({color:15135487,transparent:!0,opacity:.8,depthWrite:!1,fog:!1})),320),pe.frustumCulled=!1,pe.visible=!1,pe.count=0,pe.userData.max=320;for(let e=0;e<320;e++)me.push({x:0,y:-999,z:0,age:L(),life:.35+L()*.3,size:.3+L()*.4});n.add(pe)}if(t.rainParticles){let e=new Be(.016,.95,.016);e.translate(0,.35,0),e.rotateX(.42),ie=new U(K(e),K(new c({color:14018294,transparent:!0,opacity:.45,depthWrite:!1})),180),ie.frustumCulled=!1,ie.count=Math.floor(180*D),ie.name=`rainbits`;for(let e=0;e<180;e++)oe.push({x:0,y:-999,z:0,v:16+L()*14,age:1});n.add(ie)}i.add(n),qt(x);let jn=K(new Tt),Mn=K(new Tt);n.traverse(e=>{e.isInstancedMesh&&e.castShadow&&(e.customDepthMaterial=e.instanceColor?Mn:jn)}),Yt(T)}function Ct(e){for(let e of[ye,L,ve])e&&(n.remove(e),e.geometry.dispose?.());xe=e.filter(Boolean);let t=xe.length,r=[],i=[],a=5.2,o=(e,t,n)=>{r.push(e,.03,t),i.push(n*.16,n*.145,n*.09)};for(let e=0;e<6;e++){let t=e/6*20,n=(e+1)/6*20,r=.35+t/20*a,i=.35+n/20*a,s=(1-e/6)**1.7,c=(1-(e+1)/6)**1.7,l=s*.05,u=c*.05,d=(e,t,n,r,i,a,s,c,l)=>{o(e,t,n),o(r,i,a),o(s,c,l)};d(-r,t,l,0,t,s,0,n,c),d(-r,t,l,0,n,c,-i,n,u),d(0,t,s,r,t,l,i,n,u),d(0,t,s,i,n,u,0,n,c)}let s=new te;s.setAttribute(`position`,new gt(r,3)),s.setAttribute(`color`,new gt(i,3)),ye=new U(s,new c({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),t),ye.name=`headlights`,ye.frustumCulled=!1,ye.visible=!1,ye.renderOrder=2,L=new U(Ze,new c({color:new P(16774336).multiplyScalar(2.4),fog:!1}),t*2),ve=new U(Ze,new c({color:new P(16722458).multiplyScalar(3),fog:!1}),t*2);for(let e of[L,ve])e.frustumCulled=!1,e.visible=!1;n.add(ye,L,ve)}let wt=new Dt,kt=new Dt;function At(e,t){if(ye.visible=L.visible=ve.visible=e,e){ye.material.color.setScalar(.35+.65*t),xe.forEach((e,t)=>{e.pivot.updateWorldMatrix(!0,!1);let n=e.pivot.matrixWorld;ye.setMatrixAt(t,wt.copy(n).multiply(kt.makeTranslation(0,.1-e.pivot.position.y,3.1)));for(let[e,r]of[[0,-.36],[1,.36]])L.setMatrixAt(t*2+e,wt.copy(n).multiply(kt.compose(_t.set(r,.62,1.15),ke.identity(),Ge.set(.2,.16,.12)))),ve.setMatrixAt(t*2+e,wt.copy(n).multiply(kt.compose(_t.set(r*.6,.55,-2.4),ke.identity(),Ge.set(.18,.14,.1))))});for(let e of[ye,L,ve])e.instanceMatrix.needsUpdate=!0}}let jt=null,Pt=null,Ft=null;function It(){if(R)return;let e=Et([V(new a(2.2,3.4,4).rotateX(Math.PI),0,1.7,0,16769354),V(Ze,0,5,0,16769354,0,1.5,3.2,1.5)]);Pt=new I(K(e),K(new c({vertexColors:!0,fog:!1}))),Pt.visible=!1,Pt.frustumCulled=!1,Pt.renderOrder=5,n.add(Pt);let t=Et([V(Ze,0,0,5.3,16769354,0,11,.06,.6),V(Ze,0,0,-5.3,16769354,0,11,.06,.6),V(Ze,5.3,0,0,16769354,0,.6,.06,11),V(Ze,-5.3,0,0,16769354,0,.6,.06,11)]);Ft=new I(K(t),K(new c({vertexColors:!0,fog:!1}))),Ft.visible=!1,Ft.frustumCulled=!1,n.add(Ft);let r=K(Fe({vertexColors:!0})),i=go[0];R={group:new pt,people:[],tires:[],jacks:[],sign:null,teamMat:r,roles:Ya,ready:!1};for(let e=0;e<Ya.length;e++){let t=new I(K(Xa(i.c1,i.c2,Ya[e])),r);t.castShadow=!0,t.frustumCulled=!1,R.group.add(t),R.people.push(t)}for(let e=0;e<4;e++){let e=new I(K(Et([V(new _e(.45,.45,.5,8).rotateZ(Math.PI/2),0,0,0,1710622),V(new _e(.47,.47,.12,8).rotateZ(Math.PI/2),0,0,0,16777215)])),K(Fe({vertexColors:!0})));e.castShadow=!0,e.visible=!1,e.frustumCulled=!1,R.group.add(e),R.tires.push(e)}for(let e=0;e<2;e++){let e=new I(K(Et([V(Ze,0,.25,0,16765471,0,.8,.5,.8),V(Ze,0,.9,0,5593702,0,.25,1,.25)])),K(Fe({vertexColors:!0})));e.castShadow=!0,e.frustumCulled=!1,R.group.add(e),R.jacks.push(e)}let o=new I(K(Za(i.c1,i.c2)),K(new c({vertexColors:!0})));o.frustumCulled=!1,R.group.add(o),R.sign=o;let s=new I(K(new Be(1,1,.14)),K(new c({color:15083039})));s.position.set(0,2.9,.07),o.add(s),R.signLamp=s,R.group.visible=!1,n.add(R.group)}function Lt(e){jt=e}let Rt=new J,zt=(e,t,n)=>l(e,t,n);function Bt(e,t){It();let n=jt,r=u.length,i=!1,a=!1,o=0;if(n&&n.teamIndex!=null){let e=(u.boxU(n.teamIndex)%r+r)%r,s=Math.floor(e/u.ds)%u.n,c=u.boxD(s),l=u.at(e-.6,c),f=u.thetaAt(e-.6);i=n.request&&n.stage===0||n.stage===1||n.stage===2&&!n.choice;let p=n.car?Math.hypot(n.car.group.position.x-l.x,n.car.group.position.z-l.z):99;if(a=n.stage===1&&p<70||n.stage===2||n.stage===3&&p<16,Ft.visible=i||a,i){Pt.position.set(l.x,l.y+3.5+Math.sin(t*5)*.9,l.z),Pt.rotation.y=t*1.8,Pt.visible=!0;let e=1+.12*Math.sin(t*5);Pt.scale.setScalar(e)}else Pt.visible=!1;Ft.visible&&(Ft.position.set(l.x,l.y+.12,l.z),Ft.rotation.y=f,Ft.scale.setScalar(1+.04*Math.sin(t*6)));let m=l.x,h=l.y,g=l.z,_=f;n.car&&n.stage===2&&(m=n.car.group.position.x,h=n.car.group.position.y,g=n.car.group.position.z,_=n.car.group.rotation.y);let v=Math.cos(_),y=Math.sin(_),b=(e,t,n)=>n.set(m+v*e+y*t,h,g-y*e+v*t);if(R.group.visible=a,a){let e=n.choice&&n.serv||0,t=zt(0,.35,e)*(1-zt(2.05,2.4,e));o=.42*zt(.25,.6,e)*(1-zt(1.95,2.35,e));let r=n.stage!==2,i=n.colors||go[n.teamIndex%go.length],a=n.teamIndex+`:`+i.c1+`:`+i.c2;R.teamKey!==a&&(R.teamKey=a,R.people.forEach((e,t)=>{e.geometry.dispose(),e.geometry=Xa(i.c1,i.c2,R.roles[t])}),R.sign.geometry.dispose(),R.sign.geometry=Za(i.c1,i.c2));let s=[1.05,-1.05,1.15,-1.15],c=[1.9,1.9,-1.65,-1.65];for(let i=0;i<4;i++){let a=Math.sign(s[i]),o=[a*4.3,c[i]],l=[a*2.1,c[i]],u=d(o[0],l[0],t),f=d(o[1],l[1],t),p=R.people[i];b(u,f,Rt),p.position.copy(Rt),p.rotation.y=_+(a>0?-Math.PI/2:Math.PI/2),p.scale.y=1-.28*t+(t>.9?Math.sin(e*28+i)*.03:0);let m=R.tires[i],g=e<1.15?zt(.6,1,e):1-zt(1.2,1.7,e);m.visible=!r&&e>.6&&e<1.75,b(a*(1.1+g*1.7),c[i],Rt),m.position.copy(Rt).setY(h+.4+g*.35),m.rotation.y=_;let v=m.geometry.attributes.color,y=n.choice===`wet`?[.3,.65,1]:[1,.85,.2],x=e<1.15?[.6,.6,.6]:y;for(let e=v.count>>1;e<v.count;e++)v.setXYZ(e,x[0],x[1],x[2]);v.needsUpdate=!0}n.car&&n.car.wheels.forEach(t=>{t.visible=!(n.stage===2&&e>.65&&e<1.7)});let l=[4.7,-4.2];for(let e=0;e<2;e++){let n=R.people[4+e];b(0,d(l[e]*1.5,l[e],t)*1,Rt),n.position.copy(Rt),n.rotation.y=_+(e?0:Math.PI),n.scale.y=1-.18*t;let r=R.jacks[e];b(0,e?-2.3:3,Rt),r.position.copy(Rt),r.rotation.y=_,r.scale.y=.2+o*2.2,r.visible=o>.01}let u=R.people[6];b(-1.4,7.4,Rt),u.position.copy(Rt),u.rotation.y=_+Math.PI,u.scale.y=1,R.sign.position.copy(Rt).add(new J(0,.2,0)),R.sign.rotation.y=_,R.signLamp.material.color.setHex(n.stage===3?3804170:15083039),R.sign.position.add(new J(Math.cos(_)*.9,0,-Math.sin(_)*.9)),C.signT=e}else n.car&&n.car.wheels.forEach(e=>{e.visible=!0})}else Pt.visible=!1,Ft.visible=!1,R.group.visible=!1;C.lift=o}let Vt=[new P(t.sky.top),new P(t.sky.rainTop)],Ht=[new P(t.sky.bot),new P(t.sky.rainBot)],Ut=new P,Wt=null,Gt=null,Kt=null;function qt(e){if(x.rain=ce(e.rain??x.rain,0,1),x.wet=ce(e.wetness??x.wet,0,1),!i)return;let n=Math.max(x.rain,t.ambientRain||0),r=Math.max(x.wet,t.ambientWet||0);Kt&&(Kt.visible=r>.05),F=n,f.material.uniforms.top.value.copy(Vt[0]).lerp(Vt[1],n),f.material.uniforms.bot.value.copy(Ht[0]).lerp(Ht[1],n),f.material.uniforms.sunAmt.value=t.sky.sunGlow*(1-n),i.fog.color.copy(f.material.uniforms.bot.value),i.background.copy(i.fog.color),w.fogNear=d(t.fog[0],Math.max(Math.min(t.fog[0],250),t.fog[0]*.75),n),w.fogFar=d(t.fog[1],t.fog[1]*.77,n),i.fog.near=w.fogNear,i.fog.far=Math.max(i.fog.near+50,w.fogFar*O),p.intensity=d(t.sun.intensity,t.sun.rainIntensity,n),at(),m.intensity=d(t.hemi.intensity,t.night?t.hemi.intensity*.92:Math.max(t.hemi.intensity,.6),n),p.color.setHex(t.sun.color).lerp(Ut.setHex(t.sun.rainColor),n),m.color.setHex(t.hemi.sky).lerp(Ut.setHex(9676480),n*(t.night?.3:1)),m.groundColor.setHex(t.hemi.ground).lerp(Ut.setHex(4151882),n*(t.night?.3:1)),S.asphalt.color.setRGB(1,1,1).lerp(Ut.setRGB(.56,.6,.67),r),S.asphalt.roughness=S.pit.roughness=d(t.mood.asphalt,Math.min(t.mood.asphalt,.42),r),S.asphalt.envMapIntensity=S.pit.envMapIntensity=d(t.mood.asphaltEnv,t.mood.asphaltEnv+.55,r),S.pit.color.copy(S.asphalt.color),S.terrain.color.setRGB(1,1,1).lerp(Ut.setRGB(.85,.9,.92),n),S.verge.color.copy(S.terrain.color),S.asphalt.userData.uWet.value=r,S.kerb.roughness=d(.58,.3,r),f.material.uniforms.cRain.value=n,S.gravel.color.setRGB(1,1,1).lerp(Ut.setRGB(.7,.7,.72),r),S.ao.opacity=S.aoInst.opacity=.26+.03*n;let a=t.fx.tint,o=t.night?.45:1;C.rain=n,C.sat=t.fx.sat*(1-.25*n*o),C.tint=[a[0]*(1-.13*n*o),a[1]*(1-.08*n*o),a[2]*(1-.02*n*o)],pe&&(pe.visible=n>.03&&D>0,pe.visible||(pe.count=0)),Qe(),cn()}function Jt(e){if(D=ce(Number.isFinite(e)?e:1,0,1),pe&&(pe.visible=F>.03&&D>0,pe.visible||(pe.count=0)),ie){let e=Math.floor(oe.length*D);ie.visible=F>.04&&e>0,ie.count=ie.visible?e:0}}function Y(e){O=ce(Number.isFinite(e)?e:1,.5,2),i?.fog&&(i.fog.far=Math.max(i.fog.near+50,w.fogFar*O))}function X(e){for(let t of n.userData.lowNoCast||[])t.castShadow=!e}function Yt(e,t=T>=2?2048:1024,r=null){if(T=ce(Math.round(e),0,2),!i)return;t<=0?(p.castShadow=!1,E!==0&&(E=0,p.shadow.map?.dispose(),p.shadow.map=null)):(p.shadow.radius=r??[1,2,2.5][T],p.castShadow=!0,t!==E&&(E=t,p.shadow.mapSize.set(t,t),p.shadow.map?.dispose(),p.shadow.map=null));let a=T===0,o=n.userData.trees||[];if(n.userData.treePool)for(let e of n.userData.treePool)e.visible=!1,e.count=0;for(let e of o){for(let t of e.meshes)t.visible=!a,a||(t.count=Math.floor(e.n*(T>=2?1:.7)));e.lod&&(e.lod.visible=!1,e.near=!0,a||(e.lod.count=Math.floor(e.n*(T>=2?1:.7))))}if(n.userData.rocks){let e=n.userData.rocks;e.meshes.forEach((t,n)=>{t.visible=!a,a||(t.count=Math.floor(e.n[n]*(T>=2?1:.6)))})}if(n.userData.lowBake)for(let e of n.userData.lowBake)e.visible=a;if(n.userData.treeAO){for(let e of n.userData.treeAO.hi)e.visible=!a;n.userData.treeAO.low.visible=a}if(n.userData.hiDetail)for(let e of n.userData.hiDetail)e.visible=T>=1;if(n.userData.tufts){let e=n.userData.tufts;e.mesh.count=T>=2?e.n:T===1?Math.floor(e.n/2):0,e.mesh.visible=T>=1}pe&&(pe.userData.cap=T>=2?pe.userData.max:T===1?160:70),f.material.uniforms.cOct.value=T===0?1:3,S.asphalt?.userData.setRoadBump?.(T>=1),Qe()}let Xt=0,Zt=new J,Qt=new J,$t=new J,en=new J(0,1,0),tn=new ze,nn=new Dt,rn=new Dt,an=new J(1,1,1);function on(e,r,a=null){if(!i)return;Xt+=e,C.time=Xt,Ue.value=Xt,Ke.value=Xt;let o=a||{x:r.position.x,y:0,z:r.position.z,half:90,dist:40};if(Xe.value.set(o.x,o.y,o.z),S.asphalt?.userData?.uTime&&(S.asphalt.userData.uTime.value=Xt,S.asphalt.userData.uRain.value=F),f.position.copy(r.position),k?.update(Xt),f.material.uniforms.cTime.value=Xt,j&&(j.position.x=r.position.x,j.position.z=r.position.z,j.material.color.copy(t.sea.color).offsetHSL(0,0,Math.sin(Xt*.7)*.012)),M&&M.position.copy(r.position),n.userData.beacon&&(n.userData.beacon.rotation.y=Xt*.9),T>=1&&n.userData.treeDraw){r.updateMatrixWorld(),nn.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),tn.setFromProjectionMatrix(nn);let e=n.userData.treePool;for(let t of e)t.count=0,t.visible=!1,t.userData.sph=!1;let t=e=>{let t=Math.min(e.mesh.count,e.n),n=e.pool;t<=0||n.count+t>n.instanceMatrix.count||(n.instanceMatrix.array.set(e.mats.subarray(0,t*16),n.count*16),e.cols&&n.instanceColor&&n.instanceColor.array.set(e.cols.subarray(0,t*3),n.count*3),n.count+=t)},i=(e,t)=>{let n=e.boundingSphere;if(!e.userData.sph){n.center.copy(t.center),n.radius=t.radius,e.userData.sph=!0;return}let r=n.center.distanceTo(t.center);if(r+t.radius<=n.radius)return;if(r+n.radius<=t.radius){n.center.copy(t.center),n.radius=t.radius;return}let i=(r+n.radius+t.radius)*.5;n.center.lerp(t.center,(i-n.radius)/r),n.radius=i};for(let e of n.userData.treeDraw){let n=e.t,a=n.lod?n.lod.boundingSphere:n.meshes[0]?.boundingSphere;for(let e of n.meshes)e.visible=!1;if(n.lod&&(n.lod.visible=!1),!a)continue;let o=!n.lod||r.position.distanceTo(a.center)-a.radius<70;if(n.lod&&(n.near=o),tn.intersectsSphere(a)){if(n.lod&&!o)t(e.lod),i(e.lod.pool,a);else for(let n of e.parts)t(n),i(n.pool,a)}}for(let t of e)t.count>0&&(t.visible=!0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0))}if(i.fog.near=w.fogNear+o.dist*.9,i.fog.far=Math.max(i.fog.near+50,w.fogFar*O+o.dist*1.6),p.castShadow&&E>0){let e=o.half,t=e*2/E,n=p.userData.dir,r=o.sx??o.x,i=o.sz??o.z;Qt.crossVectors(en,n).normalize(),$t.crossVectors(n,Qt);let a=Math.round((r*Qt.x+o.y*Qt.y+i*Qt.z)/t)*t,s=Math.round((r*$t.x+o.y*$t.y+i*$t.z)/t)*t,c=r*n.x+o.y*n.y+i*n.z;Zt.set(0,0,0).addScaledVector(Qt,a).addScaledVector($t,s).addScaledVector(n,c),p.target.position.copy(Zt),p.position.copy(Zt).addScaledVector(n,300);let l=p.shadow.camera;l.right!==e&&(l.left=-e,l.right=e,l.top=e,l.bottom=-e,l.updateProjectionMatrix()),p.shadow.normalBias=t*1.4,p.target.updateMatrixWorld()}else{let e=p.userData.dir;p.target.position.set(o.x,o.y,o.z),p.position.copy(p.target.position).addScaledVector(e,300),p.target.updateMatrixWorld()}let s=1.9+F*1.3,c=.26+F*.22;for(let e=0;e<ue.length;e++){let t=ue[e];rn.compose(_t.set(t.x,t.y,t.z),ke.setFromEuler(et.set(Math.sin(Xt*2.4+t.ph)*.08,t.yaw+Math.sin(Xt*s+t.ph)*c,0)),an),le.setMatrixAt(e,rn)}if(le.instanceMatrix.needsUpdate=!0,de){let t=fe.userData;t.rot-=e*.045,de.userData.wheel.rotation.z=t.rot;for(let e=0;e<t.NG;e++){let n=t.rot+e/t.NG*Math.PI*2;fe.setMatrixAt(e,rn.makeTranslation(Math.cos(n)*t.Rw,t.hubY+Math.sin(n)*t.Rw-2,0))}fe.instanceMatrix.needsUpdate=!0}if(pe&&pe.visible){let t=Math.min(pe.userData.cap??pe.userData.max,Math.floor(pe.userData.max*l(.03,.8,F))),n=Math.floor(t*D);if(pe.count=n,n>0){let t=ce(o.dist*.55,22,90);for(let r=0;r<n;r++){let n=me[r];if(n.age+=e/n.life,n.age>=1){--n.age;let e=Math.random()*6.283,r=Math.sqrt(Math.random())*t;n.x=o.x+Math.cos(e)*r,n.z=o.z+Math.sin(e)*r*.8,n.y=ht(n.x,n.z,ft)+.14}let i=[.35,.65,.95,1.2][Math.min(3,Math.floor(n.age*4))]*n.size;rn.compose(_t.set(n.x,n.y,n.z),ke.identity(),Ge.set(i,1,i)),pe.setMatrixAt(r,rn)}pe.instanceMatrix.needsUpdate=!0}}if(ie){let t=Math.floor(oe.length*D),n=F>.04&&t>0;if(ie.visible=n,ie.count=n?t:0,n){let n=ce((a?a.dist:40)*.65,16,64),i=a||{x:r.position.x,y:r.position.y,z:r.position.z};for(let r=0;r<t;r++){let t=oe[r];t.y-=t.v*e,t.age+=e;let a=t.x-i.x,o=t.z-i.z;if(t.y<i.y-4||a*a+o*o<49){let e=Math.random()*6.283,r=7+Math.sqrt(Math.random())*Math.max(1,n-7);t.x=i.x+Math.cos(e)*r,t.z=i.z+Math.sin(e)*r,t.y=i.y+6+Math.random()*18,t.age=0}rn.makeTranslation(t.x,t.y,t.z),ie.setMatrixAt(r,rn)}ie.instanceMatrix.needsUpdate=!0}}ye&&At((t.night||x.rain>.05)&&xe.length>0,t.night?1:l(.05,.4,x.rain)),Bt(e,Xt)}function sn(e){if(!i||!e)return;let n=t.mood;e.setMood({exposure:n.exposure,bloom:n.bloom,aoBlend:n.ao,contrast:n.contrast,sat:n.sat,vignette:n.vignette}),i.environmentIntensity=n.env,Wt=e,Gt=null,cn()}function cn(){if(!i||!Wt)return;let e=t.mood,n=e.envKind===`sky`?Math.round(F*4)/4:0,r=t.name+`:`+n;if(r===Gt)return;Gt=r;let a=null;if(e.envKind===`sky`){let i=e.envGain??1.35,o=(e,t=1)=>[e.r*t,e.g*t,e.b*t],s=(e,t)=>{let n=e[0]*.2126+e[1]*.7152+e[2]*.0722;return e.map(e=>e+(n-e)*t)},c=Ut.copy(Vt[0]).lerp(Vt[1],n),l=s([c.r*.62,c.g*.76,c.b],.35).map(e=>e*i*1.25),u=o(Ut.copy(Ht[0]).lerp(Ht[1],n),i),f=Ut.setHex(t.hemi.ground),p=[f.r,f.g,f.b].map(e=>(.07+e*1.5)*(1-.3*n)),m=o(Ut.setHex(t.sun.color),.6*(1-n)*Math.min(1,t.sky.sunGlow)),h=t.cloudTint??.92,g=[d(.86,.52,n),d(.87,.55,n),d(.9,.6,n)].map(e=>e*h*i);a={key:r,top:l,bot:u,gnd:p,sunDir:t.sun.dir,sunCol:m,cloudCol:g,cover:t.clouds?d(t.cloudCover??.42,.95,n):0,strips:.85*(1-n)*Math.min(1,t.sky.sunGlow*1.2)}}i.environment=Wt.env(e.envKind,a),S.asphalt.envMap=S.pit.envMap=i.environment,S.glass.envMap=i.environment}function ln(e){if(!h)return;let{geo:t,pods:n,mat:r}=h,i=t.attributes.color,a=Math.max(0,Math.min(n.length,e|0)),o=a>0,s=(e,t,n)=>{for(let r=e;r<e+t;r++)i.setXYZ(r,n[0],n[1],n[2])};for(let e=0;e<n.length;e++){let t=Cl(e<a,o),r=[t[0]*.42,t[1]*.42,t[2]*.42];s(n[e].c0,n[e].cn,t),s(n[e].h0,n[e].hn,r)}i.needsUpdate=!0,r.color.setRGB(1,1,1)}function un(){i&&(i.remove(n),i.fog=g,i.background=v);for(let e of r)e.dispose?.();p?.shadow.map?.dispose(),n.clear(),k=null,h=null,r.length=0,Oe.length=0,Ce.length=0,i=null,R=null,ue=[],me=[],we.length=0,j=M=re=de=fe=le=pe=ie=ye=L=ve=null,oe=[],F=0,xe=[],n.userData={}}return{name:t.name,style:t,group:n,placements:Oe,groundAt:xt,build:St,dispose:un,setWeather:qt,update:on,setStartLights:ln,setCars:Ct,setPit:Lt,setQuality:Yt,setShadowLite:X,setRainScale:Jt,setDrawScale:Y,applyMood:sn,getSunInfo:()=>p?{dir:p.userData.dir,color:p.color,night:!!t.night,sunGlow:t.sky.sunGlow??0}:null,fx:C,get quality(){return T}}}var kl={name:`desertNight`,sky:{top:395810,bot:2893138,rainTop:1053738,rainBot:2500156,sunGlow:.2},fog:[280,1300],sun:{color:11122943,intensity:1.6,dir:[.42,.78,-.32],rainColor:9082032,rainIntensity:1.5},hemi:{sky:7108800,ground:5914154,intensity:.85},pool:{color:[.34,.26,.15],r:24},ground:{g1:13212250,g2:12554322,far:12027210,rock:10115642,amp:38,rockFrom:30,patch:[.42,.4,.38],patchAmt:.5,patch2:[.56,.54,.48],patch2Amt:.45,hills:{n:10,h:[18,40],r:[80,150],flat:!0},slope:{color:10115642,from:.09,to:.22,amt:.95},strata:{scale:1.8,amt:.5}},road:{color:4672082,rubber:1,dust:[.9,.72,.45],dustAmt:.6,bump:.5},houses:`adobe`,facade:{h:.45,amt:.08},gravel:[14727288,13937516],trees:`desert`,clouds:!1,night:!0,landmark:`ferris`,fx:{sat:1,tint:[.97,.98,1.04]},cloudTint:.3,mood:{exposure:1.15,bloom:.95,env:.3,envKind:`night`,asphalt:.75,asphaltEnv:.35,ao:.65,contrast:1.16,sat:1.14,vignette:.24}};function Al(){return Ol(kl)}var jl={name:`coastal`,sky:{top:809154,bot:10277621,rainTop:5664908,rainBot:10136509,sunGlow:1.1},fog:[340,1600],sun:{color:16772296,intensity:3.9,dir:[.5,.78,.38]},hemi:{sky:12115199,ground:5933636,intensity:.32},ground:{g1:6523970,g2:5799740,far:5075514,rock:11049080,amp:20,rockFrom:30,patch:[.66,.6,.36],patchAmt:.6,patch2:[.42,.48,.36],patch2Amt:.4,hills:{n:9,h:[10,24],r:[70,120]},slope:{color:11575168,from:.1,to:.24,amt:.9},strata:{scale:2.2,amt:.3}},road:{color:3487547,rubber:.95,dust:[.85,.75,.55],dustAmt:.42,bump:.5},houses:`villa`,facade:{h:.6,amt:.05},gravel:[14863512,14073994],trees:`coastal`,treeNear:130,treeFar:16,clouds:!0,cloudCover:.32,landmark:`lighthouse`,lighthouseAt:[495,360],sea:{level:0,water:1734840,sand:15127198,mask:(e,t)=>Math.max(l(590,650,t),l(500,560,e))},fx:{sat:1.05,tint:[1,1,1]},mood:{exposure:.9,bloom:.5,env:.21,contrast:1.66,sat:1.24}};function Ml(){return Ol(jl)}var Nl={name:`alpine`,sky:{top:1594556,bot:10274540,rainTop:7375010,rainBot:12175574,sunGlow:.9},fog:[320,1500],sun:{color:16774372,intensity:3.6,dir:[.25,.74,.48]},hemi:{sky:11061503,ground:8228516,intensity:.31},ground:{g1:14936818,g2:14279662,far:13030370,rock:9211282,amp:46,rockFrom:68,patch:[.44,.47,.53],patchAmt:.55,patch2:[.47,.45,.42],patch2Amt:.22,hills:{n:13,h:[30,80],r:[90,170]},slope:{color:7236198,from:.16,to:.34,amt:1},strata:{scale:3.4,amt:.16}},road:{color:3948356,rubber:.85,dust:[.9,.93,1],dustAmt:.5,bump:.5},houses:`chalet`,facade:{h:.22,amt:.2},gravel:[14673904,13227748],trees:`alpine`,treeNear:120,treeFar:48,treeMaxH:96,snowbanks:!0,clouds:!0,cloudCover:.4,landmark:`lodge`,fx:{sat:1.02,tint:[.98,.99,1.02]},mood:{exposure:.8,bloom:.4,env:.2,ao:.6,contrast:1.66,sat:1.18}};function Pl(){return Ol(Nl)}var Fl={name:`forest`,sky:{top:4744318,bot:9413556,rainTop:3821668,rainBot:8360611,sunGlow:.3},fog:[300,1e3],sun:{color:14673390,intensity:2.9,dir:[-.35,.8,.3],rainColor:10925510,rainIntensity:2},hemi:{sky:11123917,ground:2771506,intensity:.42},ground:{g1:2054704,g2:1591848,far:1062430,rock:4871752,amp:16,rockFrom:40,patch:[.56,.47,.32],patchAmt:.6,patch2:[.4,.52,.34],patch2Amt:.5,hills:{n:12,h:[12,28],r:[70,130]},slope:{color:4871752,from:.14,to:.3,amt:.7},strata:{scale:2.6,amt:.2}},road:{color:3685184,rubber:.8,dust:[.36,.34,.24],dustAmt:.45,bump:.6},houses:`cabin`,facade:{h:.24,amt:.22},gravel:[6968374,5785134],trees:`forest`,treeNear:150,treeFar:64,treeMaxH:36,treeScale:1.12,puddles:!0,ambientRain:0,ambientWet:0,rainParticles:!0,clouds:!0,cloudCover:.97,landmark:`tower`,fx:{sat:1.12,tint:[.97,1,1]},cloudTint:.7,mood:{exposure:1.08,bloom:.5,env:.25,asphalt:.85,ao:.65,contrast:1.28,sat:1.14}};function Il(){return Ol(Fl)}var Ll={name:`neonStreet`,sky:{top:459540,bot:2232384,rainTop:656658,rainBot:1969200,sunGlow:.08},fog:[250,1100],sun:{color:12108031,intensity:1.1,dir:[.35,.82,-.25],rainColor:9075370,rainIntensity:1},hemi:{sky:3423320,ground:1316382,intensity:.8},ground:{g1:2896188,g2:2567221,far:1711656,rock:3817548,amp:8,rockFrom:40,patch:[.6,.6,.62],patchAmt:.35,patch2:[.38,.38,.4],patch2Amt:.5,hills:null,slope:null,strata:null,grid:{size:3,amt:.3}},road:{color:4211532,rubber:.75,dust:[.5,.5,.56],dustAmt:.22,bump:.6},barrier:`concrete`,houses:null,facade:{h:.9,amt:.1},gravel:[3817548,3028030],trees:`street`,treeNear:28,treeFar:8,treeMaxH:20,treeScale:.85,night:!0,neon:!0,wall:`city`,buildings:`block`,clouds:!1,landmark:`arch`,fx:{sat:1.05,tint:[1.02,.97,1.04]},mood:{exposure:1.16,bloom:1.1,env:.45,envKind:`neon`,asphalt:.55,asphaltEnv:.42,ao:.65,contrast:1.1,sat:1.18,vignette:.24}};function Rl(){return Ol(Ll)}var zl={name:`fiesta`,sky:{top:2780356,bot:15911066,rainTop:6974086,rainBot:11838618,sunGlow:1.35},fog:[360,1700],sun:{color:16764810,intensity:4,dir:[-.62,.5,-.46]},hemi:{sky:12896511,ground:8022580,intensity:.34},ground:{g1:9146174,g2:8226360,far:9076292,rock:9271924,amp:16,rockFrom:34,patch:[.7,.58,.26],patchAmt:.6,patch2:[.44,.52,.34],patch2Amt:.5,hills:{n:8,h:[8,20],r:[70,120]},slope:{color:9271904,from:.12,to:.28,amt:.7},strata:null},road:{color:3881533,rubber:1,dust:[.62,.48,.3],dustAmt:.3,bump:.5},gravel:[14264436,13211236],houses:`pueblo`,facade:{h:.5,amt:.06},trees:`temperate`,treePalettes:[[9067716,10251986,8015024,11108312],[6456378,7705668,5403696,8822860],[6456378,7705668,5403696,8822860],[14196776,15119412,12880416,7705668]],treeNear:70,treeFar:28,clouds:!0,cloudCover:.24,landmark:null,horizon:`volcano`,standPalettes:[{risers:[13131836,11553840],roof:14706746,fascia:16773328,wall:13660234},{risers:[2270110,1804936],roof:2409144,fascia:16773328,wall:2929836}],flagColors:[16751135,15218319,1487784,16765471,8015044,15026220],scenery:Fc,fx:{sat:1.04,tint:[1.03,1,.95]},mood:{exposure:.9,bloom:.45,env:.22,contrast:1.5,sat:1.28}};function Bl(){return Ol(zl)}var Vl=[[478,126],[546,156],[606,125],[657,157],[699,127]],Hl={5:`afgcd`,4:`fgbc`,3:`abgcd`,2:`abged`,1:`bc`},Ul={a:[0,1,1,0],g:[0,0,1,0],d:[0,-1,1,0],b:[.55,.5,0,1],c:[.55,-.5,0,1],f:[-.55,.5,0,1],e:[-.55,-.5,0,1]};function Wl(e){let{T:t,group:n,keep:r,std:i}=e,o=mt(e),{R:s,N:l}=o,u=[];{let e=o.solids();Vl.forEach(([n,r],i)=>{let a=o.sampleAt(n,r),s=t.kappa[a]<0?1:-1,c=(a-6+l)%l,u=o.beside(c,s,2.4),d=t.py[c],f=u.th,p=Math.cos(f),m=-Math.sin(f),h=Math.sin(f),g=Math.cos(f);e.box(u.x,d+1.6,u.z,.3,3.2,.3,4870240,f),e.box(u.x,d+4.6,u.z,3.4,3.8,.24,1777720,f);for(let t of Hl[5-i]){let[n,r,i,a]=Ul[t];e.box(u.x-p*n*1.5-h*.18,d+4.6+r*1.25,u.z-m*n*1.5-g*.18,i?1.7:.38,a?1.3:.38,.1,16747044,f)}}),e.mesh(`countdown`,r(new c({vertexColors:!0})))}let d=o.solids(),f=o.claim(`launchpad`,300,70,26,200);if(f){let{x:e,z:t,y:n}=f;d.cyl(e,n+.8,t,22,20,1.6,12170926,20);for(let[r,i]of[[-4,-4],[4,-4],[-4,4],[4,4]])d.box(e+r,n+4,t+i,1.6,5,1.6,5659752);d.cyl(e,n+33,t,4.4,4.4,52,16052714,18);for(let r of[20,44])d.cyl(e,n+r,t,4.5,4.5,1.8,2369596,18);d.cyl(e,n+65,t,4.4,.4,12,15229484,18);for(let r of[-1,1])d.cyl(e+r*6.2,n+22,t,1.9,1.9,32,14999766,12),d.cyl(e+r*6.2,n+40.5,t,1.9,.2,5,15229484,12);let r=e,i=t+13;for(let[e,t]of[[-3,-3],[3,-3],[-3,3],[3,3]])d.box(r+e,n+37,i+t,.7,72,.7,12731180);for(let e=8;e<=72;e+=8){for(let t of[-3,3])d.box(r,n+e,i+t,6.6,.45,.45,12731180);for(let t of[-3,3])d.box(r+t,n+e,i,.45,.45,6.6,12731180)}for(let r of[30,52])d.box(e,n+r,t+7.5,1.6,1,8,14210252);d.cyl(r,n+79,i,.4,.1,12,10133674,6)}for(let[e,t,n]of[[-250,38,0],[-190,40,0],[-245,120,0],[-240,300,0],[-120,295,0],[60,300,0],[150,-75,0],[-60,-70,0],[-440,130,Math.PI/2],[520,290,0]]){let r=o.claim(`hangar`,e,t,15,70);if(!r)continue;d.box(r.x,r.y+4,r.z,22,8,16,15657696,n);let i=new _e(8,8,22.4,18,1,!1,0,Math.PI).rotateZ(Math.PI/2);d.geo(i,r.x,r.y+8,r.z,14211806,n,1,.55,1);for(let e of[-1,1])d.box(r.x+Math.sin(n)*8.06*e,r.y+3.2,r.z+Math.cos(n)*8.06*e,15,6.4,.12,3752282,n);d.box(r.x,r.y+7.2,r.z,22.2,.5,16.2,15229484,n)}for(let[e,t]of[[640,62],[676,62],[712,66],[-60,305],[-30,330],[800,90]]){let n=o.claim(`tank`,e,t,9,80);if(n){d.ball(n.x,n.y+10,n.z,7,15921386),d.cyl(n.x,n.y+10,n.z,7.12,7.12,.5,11054518,24);for(let e=0;e<6;e++)d.box(n.x+Math.cos(e)*5.4,n.y+4,n.z+Math.sin(e)*5.4,.6,9,.6,9080988)}}for(let[e,t]of[[120,70],[-80,190],[330,290],[560,70],[-420,260],[30,-45]]){let n=o.claim(`mast`,e,t,2.5,60);n&&(d.cyl(n.x,n.y+13,n.z,.4,.25,26,10133674,8),d.box(n.x,n.y+26.5,n.z,3.6,1.2,.8,16773320))}d.mesh(`spaceport`);let p=r(i({vertexColors:!0,roughness:.6,side:2}));for(let[e,t,n]of[[840,230,1.4],[-430,40,1.1],[200,305,1],[620,-10,.9]]){let r=o.claim(`dish`,e,t,8*n,90);if(!r)continue;let i=o.solids();i.cyl(r.x,r.y+4*n,r.z,2.2*n,1.2*n,8*n,14210252,10),i.mesh(`dishBase`);let a=o.solids();a.geo(new y(7,20,6,0,Math.PI*2,0,.85).rotateX(-Math.PI/2-.5),0,4.2,2.2,16052972),a.box(0,1.4,-.6,1.4,2.8,1.4,9080988);let c=a.mesh(`dish`,p);c.position.set(r.x,r.y+8*n,r.z),c.scale.setScalar(n),u.push({m:c,ph:s()*6.28})}{let t=[],n=o.solids();for(let r=0,i=0;r<700&&i<46;r++){let r=Math.floor(s()*l),a=s()<.5?1:-1,c=o.beside(r,a,16+s()*70),u=5+s()*8,d=e.site(`marsh`,c.x,c.z,u);if(d!=null){i++,e.groundAt(c.x,c.z)-d<.7&&n.cyl(c.x,d+.12,c.z,u*.75,u*.75,.06,8160948,14);for(let n=0;n<60;n++){let r=s()*6.28,i=u*(.55+s()*.5),a=c.x+Math.cos(r)*i,o=c.z+Math.sin(r)*i;t.push({x:a,y:e.groundAt(a,o),z:o,s:.7+s()*.7,sy:.8+s(),yaw:s()*6.28,col:[12098136,13151338,9407052,11045968][n%4]})}}}n.parts.length&&n.mesh(`marsh`,r(i({vertexColors:!0,roughness:.15,metalness:.2})),!1),o.scatter(`reeds`,new a(.32,1.8,4).translate(0,.9,0),t)}return{update(e){for(let t of u)t.m.rotation.y=t.ph+Math.sin(e*.12+t.ph)*1.4}}}function Gl(e,t,n,r,i){let a=(e,t,n)=>Math.abs(Math.atan2(Math.sin(e-t),Math.cos(e-t)))<n;e(t,n,r,i,1010,e=>a(e,1.1,.045)?95:a(e,4.2,.03)?70:14+5*Math.sin(e*9),4867192,6049410,.42),e(t,n,r,i,860,e=>11+5*Math.sin(e*13+2)+3*Math.sin(e*37),5001280,6972488,.3)}var Kl={name:`spaceport`,sky:{top:2830200,bot:16168078,rainTop:4868716,rainBot:11049632,sunGlow:1.5},fog:[420,1900],sun:{color:16765104,intensity:3.9,dir:[-.66,.5,-.5]},hemi:{sky:11844863,ground:9472128,intensity:.55},ground:{g1:12368562,g2:11447462,far:9210482,rock:9209984,amp:3,rockFrom:40,patch:[.45,.52,.36],patchAmt:.65,patch2:[.56,.55,.52],patch2Amt:.55,hills:{n:0,h:[1,2],r:[60,80]},slope:null,strata:null},road:{color:4540238,rubber:.9,dust:[.62,.58,.5],dustAmt:.28,bump:.4},gravel:[12892320,11839632],barrier:`mixed`,houses:null,trees:`street`,treePalettes:[[6056508,6977604,5135412,7766092]],treeNear:6,treeFar:18,treeScale:.7,clouds:!0,cloudCover:.3,landmark:null,horizon:Gl,standPalettes:[{risers:[3818104,3028580],roof:15657696,fascia:15229484,wall:13158080}],flagColors:[15229484,16052714,3818104,16761418],pit:{wall:15131610,plinth:8028044,upper:15921128,roof:3817568,fascia:2370120,accent:15229484,door:2764872,trim:9080988,awning:15229484,canopy:14210768,crenel:!1,snow:!1,neon:!1,glow:0},scenery:Wl,fx:{sat:1.02,tint:[1.02,.99,.99]},mood:{exposure:1.02,bloom:.45,env:.26,contrast:1.34,sat:1.16}};function ql(){return Ol(Kl)}var Jl=[14258716,12728866,14726184,14180376,10234908,9212976],Yl=[15239452,13122592,15776810,11028508];function Xl(e){let{T:t,keep:n,std:r}=e,i=mt(e),{R:a,N:o}=i,s=(n,r,i)=>e.free(n,r,i)&&t.clearance(n,r)>i+2.5,l=i.solids(),u=(e,t,n,r=80)=>{let a=i.claim(`barn`,e,t,10,r);if(!a)return;let o=Math.cos(n),c=-Math.sin(n),u=Math.sin(n),d=Math.cos(n),f=(e,t)=>[a.x+o*e+u*t,a.z+c*e+d*t],p=(e,t,r,i,o,s,c)=>{let[u,d]=f(e,r);l.box(u,a.y+t,d,i,o,s,c,n)};p(0,.4,0,10.4,1.4,14.4,9076852),p(0,3.4,0,10,5.6,14,11021346),p(0,6.9,0,8.4,1.6,14.1,11021346),p(0,8.2,0,5.6,1.2,14.2,4864566),p(0,9,0,2.6,.7,14.4,4864566);for(let e of[-1,1]){p(e*4.8,6.9,0,.9,1.2,14.5,4864566),p(0,2.6,e*7.05,4.4,4,.1,15919316),p(0,2.5,e*7.12,3.8,3.6,.1,9052184),p(0,2.5,e*7.18,.28,3.6,.08,15919316),p(0,7,e*7.12,1.7,1.4,.1,15919316);for(let t of[-5,5])p(t,3.4,e*7,.34,5.7,.34,15919316)}let[m,h]=f(8.2,-2);s(m,h,-3)&&(l.cyl(m,a.y+5.5,h,2.4,2.4,11,14209212,14),l.ball(m,a.y+11,h,2.4,9052184,.7))};u(60,320,.3),u(-100,255,1.5),u(-35,160,.1),u(380,190,1.7),u(-330,-45,.2),u(160,400,1.4);let d=null,f=i.claim(`mill`,-95,170,13,120);if(f){let{x:e,y:t,z:n}=f;l.box(e,t+.14,n+5.5,15,.1,7,4880532),l.box(e,t+4,n-1,11,8,8,12100228);for(let r of[-1,1])l.geo(new Be(11.8,.4,5.6).rotateX(r*.7),e,t+9.7,n-1+r*2.1,6961704);for(let r of[-3.4,0,3.4])l.box(e+r,t+5.6,n+3.06,1.3,1.6,.1,15919316);let r=i.solids();for(let e of[-.7,.7])r.geo(new _(4,.22,6,28),0,0,e,5913124);for(let e=0;e<14;e++){let t=e/14*Math.PI*2;r.geo(new Be(1.3,.2,1.7).rotateZ(t),Math.cos(t)*4,Math.sin(t)*4,0,8015920),e<7&&r.geo(new Be(8,.24,.24).rotateZ(t),0,0,0,5913124)}d=r.mesh(`millwheel`),d.position.set(e+2.5,t+4.1,n+4.2)}l.mesh(`barns`);{let t=[],c=[],l=[];for(let n=0,r=0;n<600&&r<30;n++){let n=Math.floor(a()*o),u=a()<.5?1:-1,d=i.beside(n,u,10+a()*40),f=d.th,p=Jl[r%Jl.length],m=0;for(let n=0;n<4;n++)for(let r=0;r<7;r++){let i=(n-1.5)*7,o=(r-3)*4.6,u=d.x+Math.cos(f)*i+Math.sin(f)*o,h=d.z-Math.sin(f)*i+Math.cos(f)*o;if(!s(u,h,2.2))continue;let g=e.site(`appletree`,u,h,1.9);if(g==null)continue;m++;let _=.85+a()*.3;c.push({x:u,y:g,z:h,s:_,col:5913640}),t.push({x:u,y:g+2.5*_,z:h,s:_,yaw:a()*6.28,col:p});for(let e=0;e<6;e++){let t=a()*6.28,n=a()*1.5-.5,r=1.68*_*Math.sqrt(1-n*n/3);l.push({x:u+Math.cos(t)*r,y:g+2.5*_+n*_,z:h+Math.sin(t)*r,s:1,col:e%3?14162964:16040992})}}m>8&&r++}i.scatter(`appletrunks`,new _e(.2,.28,1.8,5).translate(0,.9,0),c),i.scatter(`applecrowns`,new yt(1.75,1).scale(1,.82,1),t,n(r({roughness:.95,flatShading:!0})),!0),i.scatter(`apples`,new yt(.17,0),l)}{let t=[];for(let n=0,r=0;n<400&&r<16;n++){let c=n<120?i.sampleAt(333,214)+n%40-20:Math.floor(a()*o),l=i.beside((c+o)%o,a()<.5?1:-1,8+a()*24);if(s(l.x,l.z,8)&&e.site(`pumpkins`,l.x,l.z,8)!=null){r++;for(let n=-3;n<=3;n++)for(let r=-4;r<=4;r++){let i=n*1.9+(a()-.5),o=r*1.5+(a()-.5),s=l.x+Math.cos(l.th)*i+Math.sin(l.th)*o,c=l.z-Math.sin(l.th)*i+Math.cos(l.th)*o,u=.5+a()*.7;t.push({x:s,y:e.groundAt(s,c)+.3*u,z:c,s:u,yaw:a()*6.28,col:[15759380,14705164,16290848][(r+4)%3]})}}}i.scatter(`pumpkins`,new yt(.55,1).scale(1,.72,1),t)}{let e=[];for(let n=0;n<o;n+=2){if(Math.abs(t.kappa[n])<.012)continue;let r=t.kappa[n]<0?1:-1;if(r>0&&t.pitTaper[n]>.02)continue;let i=r*((r>0?t.leftWall[n]:t.rightWall[n])-.75);e.push({x:t.px[n]+t.nx[n]*i,y:t.py[n]+.62,z:t.pz[n]+t.nz[n]*i,s:1,yaw:t.theta[n],col:n%6?14199884:12883514})}i.scatter(`haybales`,new _e(.66,.66,1.4,12).rotateX(Math.PI/2),e,n(r({roughness:1})),!0)}{let t=n(new c({color:16052198,transparent:!0,opacity:.11,depthWrite:!1})),r=n(new b(1,28).rotateX(-Math.PI/2));for(let[n,i,a]of[[-110,363,58],[-75,395,38],[-250,160,70],[-90,110,55],[240,300,45],[-470,250,80]]){let o=e.groundAt(n,i);for(let s=0;s<3;s++){let c=new I(r,t);c.name=`mist`,c.userData.noAO=!0,c.position.set(n+(s-1)*9,o+.7+s*.6,i+(s-1)*6),c.scale.set(a*(1-s*.16),1,a*.7*(1-s*.16)),c.renderOrder=2,e.group.add(c)}}}let p=i.flutter(`leaves`,Array.from({length:12},(e,n)=>[n/12*t.length,80]),Yl,.26);return{update(e){d&&(d.rotation.z=-e*.55),p(e)}}}function Zl(e,t,n,r,i){let a=(e,t,n)=>r=>e+t*(.55*Math.sin(r*5+n)+.3*Math.sin(r*11+n*2)+.15*Math.sin(r*29+n))+2.5*Math.abs(Math.sin(r*140+n));e(t,n,r,i,1010,a(95,34,1),4872832,6451354,.45),e(t,n,r,i,900,a(62,24,3),6965818,10118208,.34),e(t,n,r,i,790,a(38,16,5),6962208,12614696,.22)}var Ql={name:`orchard`,sky:{top:3110088,bot:12901616,rainTop:5662844,rainBot:10135216,sunGlow:1},fog:[300,1500],sun:{color:16769716,intensity:3.9,dir:[-.56,.52,-.6]},hemi:{sky:12375295,ground:8018476,intensity:.36},ground:{g1:7310388,g2:8161840,far:9073712,rock:8155232,amp:20,rockFrom:40,patch:[.74,.5,.26],patchAmt:.6,patch2:[.46,.52,.3],patch2Amt:.55,hills:{n:14,h:[10,26],r:[60,120]},slope:{color:8022592,from:.14,to:.3,amt:.6},strata:null},road:{color:3815996,rubber:1,dust:[.56,.4,.2],dustAmt:.34,bump:.5},gravel:[12095584,11042382],houses:null,trees:`autumn`,treePalettes:[[13123612,14178332,11022364,14708764],[15247392,15776812,13667352,13136920],[11023392,9184280,12602400,14186528],[13669408,10128420,14724136,7767084]],treeNear:80,treeFar:50,treeMaxH:40,clouds:!0,cloudCover:.22,landmark:null,horizon:Zl,standPalettes:[{risers:[10105894,8661534],roof:4864560,fascia:15919316,wall:11037252}],flagColors:[15239452,13122592,15776810,15919316],pit:{wall:11024936,plinth:8024164,upper:15919316,roof:4864048,fascia:3811874,accent:15243804,door:5906968,trim:15919316,awning:13131800,canopy:14207140,crenel:!1,snow:!1,neon:!1,glow:0},scenery:Xl,fx:{sat:1.04,tint:[1.02,1,.96]},mood:{exposure:.94,bloom:.4,env:.22,contrast:1.42,sat:1.24}};function $l(){return Ol(Ql)}var eu=[16052454,15327954,16447472,14998992],tu=[16762074,16767208,16295108,16773364];function nu(e){let{T:t,keep:n,std:r,stand:i}=e,o=mt(e),{N:s}=o,c=o.solids(),l=o.claim(`obelisk`,392,315,16,60);if(l){let{x:e,y:t,z:n}=l;c.cyl(e,t+.4,n,15,15,1.4,14209216,32),c.cyl(e,t+1.5,n,9,8.6,1.2,15327954,32),c.box(e,t+3.6,n,8,3.2,8,16052454),c.geo(new _e(2.1,3.4,52,4).rotateY(Math.PI/4),e,t+31,n,16447472),c.geo(new a(2.1,5,4).rotateY(Math.PI/4),e,t+59.5,n,15252556)}let u=o.claim(`assembly`,300,345,30,200);if(u){let{x:e,y:t,z:n}=u;c.box(e,t+2,n,44,5,26,14998992),c.box(e,t+9,n,36,10,18,16052454),c.box(e,t+15,n,40,1.6,22,16447472);for(let r=-8;r<=8;r++)for(let i of[-1,1])c.cyl(e+r*2.3,t+9.4,n+i*10.2,.55,.48,9.8,16447472,8);c.cyl(e,t+19,n,10,10,7,16052454,28);for(let r=0;r<20;r++)c.cyl(e+Math.cos(r/20*6.283)*10.4,t+19,n+Math.sin(r/20*6.283)*10.4,.4,.4,7,16447472,6);c.ball(e,t+22.5,n,10,15327954,1.15),c.cyl(e,t+35.5,n,1.8,1.6,4,16447472,12),c.cyl(e,t+40,n,1.4,.1,5,15252556,10)}let d=(n,r,i)=>{let a=20+i%3*4,s=8+i%4*1.6,l=o.beside(n,r,10.5),u=l.th,d=Math.cos(u)*r,f=-Math.sin(u)*r,p=Math.sin(u),m=Math.cos(u),h=[-a/3,0,a/3].map(e=>[l.x+p*e,l.z+m*e]);if(!h.every(([n,r])=>e.free(n,r,11/2)&&t.clearance(n,r)>8.1))return;let g=h.map(([t,n])=>e.site(`hall`,t,n,6.7,!0));if(g.some(e=>e==null))return;let _=Math.min(...g),v=Math.max(e.groundAt(l.x,l.z),_)+1,y=(e,t,n,r,i,a,o)=>c.box(l.x+d*e+p*n,t+i/2,l.z+f*e+m*n,r,i,a,o,u),b=eu[i%eu.length];y(0,_-.6,0,12,v-_+.6,a+1,13616820),y(1.4,v,0,8.2,s,a,b);let x=Math.floor(a/2.6);for(let e=0;e<=x;e++){let t=-a/2+.7+e*(a-1.4)/x;if(c.cyl(l.x-d*(11/2-.8)+p*t,v+s/2,l.z-f*(11/2-.8)+m*t,.52,.44,s,16447472,8),e<x)for(let e=1;e<s-2.4;e+=3.2)y(-2.72,v+e,t+(a-1.4)/x/2,.12,2.1,1.2,5003890)}if(y(0,v+s,0,11.5,1.3,a+.5,16447472),y(.6,v+s+1.3,0,9,1.1,a-1.6,i%3?14209212:7250060),i%4==0){let e=l.x+d*1.5,t=l.z+f*1.5;c.ball(e,v+s+2.4,t,3.4,7250060,.85),c.cyl(e,v+s+6,t,.3,.05,2.4,15252556,6)}};for(let e=-30;e<=130;e+=40){let n=Math.floor((e+t.length)%t.length/t.ds)%s;i(e,-(t.rightWall[n]+3),30,4,-1)}{let e=Math.max(1,Math.round(26/t.ds));for(let n=0,r=0;n<s;n+=e)for(let i of[1,-1])i>0&&(t.pitTaper[n]>.02||t.pitTaper[(n+e)%s]>.02)||Math.abs(t.pz[n]-445)<20&&t.px[n]>-140&&t.px[n]<240||d(n,i,r++)}let f=o.solids();for(let[n,r]of[[-135,-20],[90,225]])for(let i of[470,474,420,416]){let a=[];for(let e=n+8;e<=r-8;e+=12)a.push(e);if(!a.every(n=>t.clearance(n,i)>11&&e.free(n,i,9)))continue;let o=Math.max(...a.map(t=>e.site(`pool`,t,i,9,!0)??-1e9),e.groundAt((n+r)/2,i)),s=(n+r)/2,l=r-n;f.box(s,o-.25,i,l,.7,14,7115460);for(let e of[-1,1])c.box(s,o-.1,i+e*7.4,l+1.6,1.2,.9,16052454),c.box(s+e*(l/2+.4),o-.1,i,.9,1.2,15.6,16052454);break}f.parts.length&&f.mesh(`pool`,n(r({vertexColors:!0,roughness:.06,metalness:.55})),!1);for(let e=20;e<t.length;e+=46){let n=Math.floor(e/t.ds)%s;if(t.pitTaper[n]>.02)continue;let r=o.beside(n,-1,1.1);if(t.clearance(r.x,r.z)<.8)continue;let i=t.py[n];c.cyl(r.x,i+3.2,r.z,.2,.14,6.4,2896960,6),c.ball(r.x,i+6.7,r.z,.45,16773316),c.box(r.x,i+4.7,r.z,.08,2.2,1.1,Math.floor(e/46)%2?2375788:14181004,r.th)}c.mesh(`marble`);let p=o.flutter(`petals`,Array.from({length:12},(e,n)=>[n/12*t.length,90]),tu,.2);return{update(e){p(e)}}}function ru(e,t,n,r,i){let a=(e,t,n)=>{let r=Math.sin(Math.floor(e/(Math.PI*2)*t)*91.7+n)*43758.5453;return r-Math.floor(r)},o=e=>Math.max(0,...[.7,2.6,4.5].map(t=>{let n=Math.atan2(Math.sin(e-t),Math.cos(e-t))/.07;return Math.abs(n)<1?48+36*Math.sqrt(1-n*n):0}));e(t,n,r,i,1010,e=>Math.max(o(e),26+40*a(e,130,3)),9081004,12894408,.45),e(t,n,r,i,880,e=>18+20*a(e,190,11),11051156,14472388,.34),e(t,n,r,i,780,e=>14+5*Math.abs(Math.sin(e*60))+3*Math.sin(e*17),10252420,15248068,.26)}var iu={name:`capital`,sky:{top:4884180,bot:14214388,rainTop:6714508,rainBot:11186876,sunGlow:.9},fog:[340,1600],sun:{color:16773340,intensity:3.8,dir:[-.44,.7,-.52]},hemi:{sky:12900607,ground:9076848,intensity:.42},ground:{g1:6986310,g2:6196800,far:8030818,rock:11840668,amp:6,rockFrom:40,patch:[.72,.66,.62],patchAmt:.6,patch2:[.66,.6,.6],patch2Amt:.35,hills:{n:0,h:[1,2],r:[60,80]},slope:null,strata:null},road:{color:4342600,rubber:1,dust:[.74,.6,.62],dustAmt:.22,bump:.35},gravel:[13946044,12893356],barrier:`conc`,houses:null,trees:`street`,treePalettes:[[16165062,16564438,15633588,16766180],[16566490,16768232,16035020,16773364],[16165062,16564438,15633588,16766180],[6065216,6986310,5143608,7906894]],treeNear:90,treeFar:56,treeScale:.85,clouds:!0,cloudCover:.34,landmark:null,horizon:ru,standPalettes:[{risers:[2902136,2374758],roof:16052454,fascia:14181004,wall:14998992}],flagColors:[2375788,16052454,14181004,15252556],pit:{wall:15525592,plinth:11840150,upper:16315884,roof:7250060,fascia:2375788,accent:14181004,door:2898516,trim:14208168,awning:2375788,canopy:15327954,crenel:!1,snow:!1,neon:!1,glow:0},scenery:nu,fx:{sat:1,tint:[1.01,1,1.01]},mood:{exposure:.9,bloom:.4,env:.24,contrast:1.4,sat:1.18}};function au(){return Ol(iu)}var ou={circuitDay:Ol,desertNight:Al,coastal:Ml,alpine:Pl,forest:Il,neonStreet:Rl,fiesta:Bl,spaceport:ql,orchard:$l,capital:au};function su(e){return(ou[e]||Ol)()}var cu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},lu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},uu=new ie(-1,1,1,-1,0,1),du=new class extends te{constructor(){super(),this.setAttribute(`position`,new gt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new gt([0,2,0,0,2,0],2))}},fu=class{constructor(e){this._mesh=new I(du,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,uu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},pu=class extends lu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Mt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=w.clone(e.uniforms),this.material=new Mt({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new fu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},mu=class extends lu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},hu=class extends lu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},gu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new lt);this._width=n.width,this._height=n.height,t=new ft(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:je}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new pu(cu),this.copyPass.material.blending=0,this.timer=new L}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}mu!==void 0&&(r instanceof mu?n=!0:r instanceof hu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new lt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},_u=class extends lu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new P}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},vu={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new P(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},yu=class e extends lu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new lt(256,256):new lt(e.x,e.y),this.clearColor=new P(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new ft(i,a,{type:je,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new ft(i,a,{type:je,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new ft(i,a,{type:je,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=vu;this.highPassUniforms=w.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Mt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new lt(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=w.clone(cu.uniforms),this.blendMaterial=new Mt({uniforms:this.copyUniforms,vertexShader:cu.vertexShader,fragmentShader:cu.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new P,this._oldClearAlpha=1,this._basic=new c,this._fsQuad=new fu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new lt(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new Mt({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new lt(.5,.5)},direction:{value:new lt(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new Mt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};yu.BlurDirectionX=new lt(1,0),yu.BlurDirectionY=new lt(0,1);var bu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},xu=class extends lu{constructor(){super(),this.isOutputPass=!0,this.uniforms=w.clone(bu.uniforms),this.material=new f({name:bu.name,uniforms:this.uniforms,vertexShader:bu.vertexShader,fragmentShader:bu.fragmentShader}),this._fsQuad=new fu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Su={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new lt(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		void SMAAEdgeDetectionVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0,  1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4(  1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 2 ] = texcoord.xyxy + resolution.xyxy * vec4( -2.0, 0.0, 0.0,  2.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAAEdgeDetectionVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];

		vec4 SMAAColorEdgeDetectionPS( vec2 texcoord, vec4 offset[3], sampler2D colorTex ) {
			vec2 threshold = vec2( SMAA_THRESHOLD, SMAA_THRESHOLD );

			// Calculate color deltas:
			vec4 delta;
			vec3 C = texture2D( colorTex, texcoord ).rgb;

			vec3 Cleft = texture2D( colorTex, offset[0].xy ).rgb;
			vec3 t = abs( C - Cleft );
			delta.x = max( max( t.r, t.g ), t.b );

			vec3 Ctop = texture2D( colorTex, offset[0].zw ).rgb;
			t = abs( C - Ctop );
			delta.y = max( max( t.r, t.g ), t.b );

			// We do the usual threshold:
			vec2 edges = step( threshold, delta.xy );

			// Then discard if there is no edge:
			if ( dot( edges, vec2( 1.0, 1.0 ) ) == 0.0 )
				discard;

			// Calculate right and bottom deltas:
			vec3 Cright = texture2D( colorTex, offset[1].xy ).rgb;
			t = abs( C - Cright );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Cbottom  = texture2D( colorTex, offset[1].zw ).rgb;
			t = abs( C - Cbottom );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the maximum delta in the direct neighborhood:
			float maxDelta = max( max( max( delta.x, delta.y ), delta.z ), delta.w );

			// Calculate left-left and top-top deltas:
			vec3 Cleftleft  = texture2D( colorTex, offset[2].xy ).rgb;
			t = abs( C - Cleftleft );
			delta.z = max( max( t.r, t.g ), t.b );

			vec3 Ctoptop = texture2D( colorTex, offset[2].zw ).rgb;
			t = abs( C - Ctoptop );
			delta.w = max( max( t.r, t.g ), t.b );

			// Calculate the final maximum delta:
			maxDelta = max( max( maxDelta, delta.z ), delta.w );

			// Local contrast adaptation in action:
			edges.xy *= step( 0.5 * maxDelta, delta.xy );

			return vec4( edges, 0.0, 0.0 );
		}

		void main() {

			gl_FragColor = SMAAColorEdgeDetectionPS( vUv, vOffset, tDiffuse );

		}`},Cu={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new lt(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 3 ];
		varying vec2 vPixcoord;

		void SMAABlendingWeightCalculationVS( vec2 texcoord ) {
			vPixcoord = texcoord / resolution;

			// We will use these offsets for the searches later on (see @PSEUDO_GATHER4):
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.25, 0.125, 1.25, 0.125 ); // WebGL port note: Changed sign in Y and W components
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( -0.125, 0.25, -0.125, -1.25 ); // WebGL port note: Changed sign in Y and W components

			// And these for the searches, they indicate the ends of the loops:
			vOffset[ 2 ] = vec4( vOffset[ 0 ].xz, vOffset[ 1 ].yw ) + vec4( -2.0, 2.0, -2.0, 2.0 ) * resolution.xxyy * float( SMAA_MAX_SEARCH_STEPS );

		}

		void main() {

			vUv = uv;

			SMAABlendingWeightCalculationVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		#define SMAASampleLevelZeroOffset( tex, coord, offset ) texture2D( tex, coord + float( offset ) * resolution, 0.0 )

		uniform sampler2D tDiffuse;
		uniform sampler2D tArea;
		uniform sampler2D tSearch;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[3];
		varying vec2 vPixcoord;

		#if __VERSION__ == 100
		vec2 round( vec2 x ) {
			return sign( x ) * floor( abs( x ) + 0.5 );
		}
		#endif

		float SMAASearchLength( sampler2D searchTex, vec2 e, float bias, float scale ) {
			// Not required if searchTex accesses are set to point:
			// float2 SEARCH_TEX_PIXEL_SIZE = 1.0 / float2(66.0, 33.0);
			// e = float2(bias, 0.0) + 0.5 * SEARCH_TEX_PIXEL_SIZE +
			//     e * float2(scale, 1.0) * float2(64.0, 32.0) * SEARCH_TEX_PIXEL_SIZE;
			e.r = bias + e.r * scale;
			return 255.0 * texture2D( searchTex, e, 0.0 ).r;
		}

		float SMAASearchXLeft( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			/**
				* @PSEUDO_GATHER4
				* This texcoord has been offset by (-0.25, -0.125) in the vertex shader to
				* sample between edge, thus fetching four edges in a row.
				* Sampling with different offsets in each direction allows to disambiguate
				* which edges are active from the four fetched ones.
				*/
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x > end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			// We correct the previous (-0.25, -0.125) offset we applied:
			texcoord.x += 0.25 * resolution.x;

			// The searches are bias by 1, so adjust the coords accordingly:
			texcoord.x += resolution.x;

			// Disambiguate the length added by the last step:
			texcoord.x += 2.0 * resolution.x; // Undo last step
			texcoord.x -= resolution.x * SMAASearchLength(searchTex, e, 0.0, 0.5);

			return texcoord.x;
		}

		float SMAASearchXRight( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 0.0, 1.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 2.0, 0.0 ) * resolution;
				if ( ! ( texcoord.x < end && e.g > 0.8281 && e.r == 0.0 ) ) break;
			}

			texcoord.x -= 0.25 * resolution.x;
			texcoord.x -= resolution.x;
			texcoord.x -= 2.0 * resolution.x;
			texcoord.x += resolution.x * SMAASearchLength( searchTex, e, 0.5, 0.5 );

			return texcoord.x;
		}

		float SMAASearchYUp( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord += vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y > end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y -= 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y; // WebGL port note: Changed sign
			texcoord.y -= 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y * SMAASearchLength( searchTex, e.gr, 0.0, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		float SMAASearchYDown( sampler2D edgesTex, sampler2D searchTex, vec2 texcoord, float end ) {
			vec2 e = vec2( 1.0, 0.0 );

			for ( int i = 0; i < SMAA_MAX_SEARCH_STEPS; i ++ ) { // WebGL port note: Changed while to for
				e = texture2D( edgesTex, texcoord, 0.0 ).rg;
				texcoord -= vec2( 0.0, 2.0 ) * resolution; // WebGL port note: Changed sign
				if ( ! ( texcoord.y < end && e.r > 0.8281 && e.g == 0.0 ) ) break;
			}

			texcoord.y += 0.25 * resolution.y; // WebGL port note: Changed sign
			texcoord.y += resolution.y; // WebGL port note: Changed sign
			texcoord.y += 2.0 * resolution.y; // WebGL port note: Changed sign
			texcoord.y -= resolution.y * SMAASearchLength( searchTex, e.gr, 0.5, 0.5 ); // WebGL port note: Changed sign

			return texcoord.y;
		}

		vec2 SMAAArea( sampler2D areaTex, vec2 dist, float e1, float e2, float offset ) {
			// Rounding prevents precision errors of bilinear filtering:
			vec2 texcoord = float( SMAA_AREATEX_MAX_DISTANCE ) * round( 4.0 * vec2( e1, e2 ) ) + dist;

			// We do a scale and bias for mapping to texel space:
			texcoord = SMAA_AREATEX_PIXEL_SIZE * texcoord + ( 0.5 * SMAA_AREATEX_PIXEL_SIZE );

			// Move to proper place, according to the subpixel offset:
			texcoord.y += SMAA_AREATEX_SUBTEX_SIZE * offset;

			return texture2D( areaTex, texcoord, 0.0 ).rg;
		}

		vec4 SMAABlendingWeightCalculationPS( vec2 texcoord, vec2 pixcoord, vec4 offset[ 3 ], sampler2D edgesTex, sampler2D areaTex, sampler2D searchTex, ivec4 subsampleIndices ) {
			vec4 weights = vec4( 0.0, 0.0, 0.0, 0.0 );

			vec2 e = texture2D( edgesTex, texcoord ).rg;

			if ( e.g > 0.0 ) { // Edge at north
				vec2 d;

				// Find the distance to the left:
				vec2 coords;
				coords.x = SMAASearchXLeft( edgesTex, searchTex, offset[ 0 ].xy, offset[ 2 ].x );
				coords.y = offset[ 1 ].y; // offset[1].y = texcoord.y - 0.25 * resolution.y (@CROSSING_OFFSET)
				d.x = coords.x;

				// Now fetch the left crossing edges, two at a time using bilinear
				// filtering. Sampling at -0.25 (see @CROSSING_OFFSET) enables to
				// discern what value each edge has:
				float e1 = texture2D( edgesTex, coords, 0.0 ).r;

				// Find the distance to the right:
				coords.x = SMAASearchXRight( edgesTex, searchTex, offset[ 0 ].zw, offset[ 2 ].y );
				d.y = coords.x;

				// We want the distances to be in pixel units (doing this here allow to
				// better interleave arithmetic and memory accesses):
				d = d / resolution.x - pixcoord.x;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the right crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 1, 0 ) ).r;

				// Ok, we know how this pattern looks like, now it is time for getting
				// the actual area:
				weights.rg = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.y ) );
			}

			if ( e.r > 0.0 ) { // Edge at west
				vec2 d;

				// Find the distance to the top:
				vec2 coords;

				coords.y = SMAASearchYUp( edgesTex, searchTex, offset[ 1 ].xy, offset[ 2 ].z );
				coords.x = offset[ 0 ].x; // offset[1].x = texcoord.x - 0.25 * resolution.x;
				d.x = coords.y;

				// Fetch the top crossing edges:
				float e1 = texture2D( edgesTex, coords, 0.0 ).g;

				// Find the distance to the bottom:
				coords.y = SMAASearchYDown( edgesTex, searchTex, offset[ 1 ].zw, offset[ 2 ].w );
				d.y = coords.y;

				// We want the distances to be in pixel units:
				d = d / resolution.y - pixcoord.y;

				// SMAAArea below needs a sqrt, as the areas texture is compressed
				// quadratically:
				vec2 sqrt_d = sqrt( abs( d ) );

				// Fetch the bottom crossing edges:
				coords.y -= 1.0 * resolution.y; // WebGL port note: Added
				float e2 = SMAASampleLevelZeroOffset( edgesTex, coords, ivec2( 0, 1 ) ).g;

				// Get the area for this direction:
				weights.ba = SMAAArea( areaTex, sqrt_d, e1, e2, float( subsampleIndices.x ) );
			}

			return weights;
		}

		void main() {

			gl_FragColor = SMAABlendingWeightCalculationPS( vUv, vPixcoord, vOffset, tDiffuse, tArea, tSearch, ivec4( 0.0 ) );

		}`},wu={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new lt(1/1024,1/512)}},vertexShader:`

		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		void SMAANeighborhoodBlendingVS( vec2 texcoord ) {
			vOffset[ 0 ] = texcoord.xyxy + resolution.xyxy * vec4( -1.0, 0.0, 0.0, 1.0 ); // WebGL port note: Changed sign in W component
			vOffset[ 1 ] = texcoord.xyxy + resolution.xyxy * vec4( 1.0, 0.0, 0.0, -1.0 ); // WebGL port note: Changed sign in W component
		}

		void main() {

			vUv = uv;

			SMAANeighborhoodBlendingVS( vUv );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform sampler2D tColor;
		uniform vec2 resolution;

		varying vec2 vUv;
		varying vec4 vOffset[ 2 ];

		vec4 SMAANeighborhoodBlendingPS( vec2 texcoord, vec4 offset[ 2 ], sampler2D colorTex, sampler2D blendTex ) {
			// Fetch the blending weights for current pixel:
			vec4 a;
			a.xz = texture2D( blendTex, texcoord ).xz;
			a.y = texture2D( blendTex, offset[ 1 ].zw ).g;
			a.w = texture2D( blendTex, offset[ 1 ].xy ).a;

			// Is there any blending weight with a value greater than 0.0?
			if ( dot(a, vec4( 1.0, 1.0, 1.0, 1.0 )) < 1e-5 ) {
				return texture2D( colorTex, texcoord, 0.0 );
			} else {
				// Up to 4 lines can be crossing a pixel (one through each edge). We
				// favor blending by choosing the line with the maximum weight for each
				// direction:
				vec2 offset;
				offset.x = a.a > a.b ? a.a : -a.b; // left vs. right
				offset.y = a.g > a.r ? -a.g : a.r; // top vs. bottom // WebGL port note: Changed signs

				// Then we go in the direction that has the maximum weight:
				if ( abs( offset.x ) > abs( offset.y )) { // horizontal vs. vertical
					offset.y = 0.0;
				} else {
					offset.x = 0.0;
				}

				// Fetch the opposite color and lerp by hand:
				vec4 C = texture2D( colorTex, texcoord, 0.0 );
				texcoord += sign( offset ) * resolution;
				vec4 Cop = texture2D( colorTex, texcoord, 0.0 );
				float s = abs( offset.x ) > abs( offset.y ) ? abs( offset.x ) : abs( offset.y );

				// WebGL port note: Added gamma correction
				C.xyz = pow(C.xyz, vec3(2.2));
				Cop.xyz = pow(Cop.xyz, vec3(2.2));
				vec4 mixed = mix(C, Cop, s);
				mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));

				return mixed;
			}
		}

		void main() {

			gl_FragColor = SMAANeighborhoodBlendingPS( vUv, vOffset, tColor, tDiffuse );

		}`},Tu=class extends lu{constructor(){super(),this._edgesRT=new ft(1,1,{depthBuffer:!1,type:je}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new ft(1,1,{depthBuffer:!1,type:je}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new fe,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=Re,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new fe,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=i,this._searchTexture.minFilter=i,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=w.clone(Su.uniforms),this._materialEdges=new Mt({defines:Object.assign({},Su.defines),uniforms:this._uniformsEdges,vertexShader:Su.vertexShader,fragmentShader:Su.fragmentShader}),this._uniformsWeights=w.clone(Cu.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new Mt({defines:Object.assign({},Cu.defines),uniforms:this._uniformsWeights,vertexShader:Cu.vertexShader,fragmentShader:Cu.fragmentShader}),this._uniformsBlend=w.clone(wu.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new Mt({uniforms:this._uniformsBlend,vertexShader:wu.vertexShader,fragmentShader:wu.fragmentShader}),this._fsQuad=new fu(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},Eu={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new lt(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`},Du=class extends pu{constructor(){super(Eu)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}},Ou={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new lt},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Dt},cameraProjectionMatrixInverse:{value:new Dt},cameraWorldMatrix:{value:new Dt},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new J(-1,-1,-1)},sceneBoxMax:{value:new J(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},ku={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Au={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function ju(e=5){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=Mu(t),r=n.length,i=new Uint8Array(r*4);for(let e=0;e<r;++e){let t=n[e],a=2*Math.PI*t/r,o=new J(Math.cos(a),Math.sin(a),0).normalize();i[e*4]=(o.x*.5+.5)*255,i[e*4+1]=(o.y*.5+.5)*255,i[e*4+2]=127,i[e*4+3]=255}let a=new at(i,t,t);return a.wrapS=Ue,a.wrapT=Ue,a.needsUpdate=!0,a}function Mu(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Nu={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Pu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new lt},cameraProjectionMatrixInverse:{value:new Dt},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Pu(e,t,n){let r=Fu(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Fu(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new J(Math.cos(a),Math.sin(a),o))}return r}var Iu=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,ee=g-1+3*d,j=_-1+3*d,te=v-1+3*d,M=c&255,ne=l&255,re=u&255,N=this.perm[M+this.perm[ne+this.perm[re]]]%12,ie=this.perm[M+y+this.perm[ne+b+this.perm[re+x]]]%12,ae=this.perm[M+S+this.perm[ne+C+this.perm[re+w]]]%12,P=this.perm[M+1+this.perm[ne+1+this.perm[re+1]]]%12,oe=.6-g*g-_*_-v*v;oe<0?r=0:(oe*=oe,r=oe*oe*this._dot3(this.grad3[N],g,_,v));let F=.6-T*T-E*E-D*D;F<0?i=0:(F*=F,i=F*F*this._dot3(this.grad3[ie],T,E,D));let se=.6-O*O-k*k-A*A;se<0?a=0:(se*=se,a=se*se*this._dot3(this.grad3[ae],O,k,A));let I=.6-ee*ee-j*j-te*te;return I<0?o=0:(I*=I,o=I*I*this._dot3(this.grad3[P],ee,j,te)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,ee=w>D?4:0,j=T>D?2:0,te=+(E>D),M=O+k+A+ee+j+te,ne=+(a[M][0]>=3),re=+(a[M][1]>=3),N=+(a[M][2]>=3),ie=+(a[M][3]>=3),ae=+(a[M][0]>=2),P=+(a[M][1]>=2),oe=+(a[M][2]>=2),F=+(a[M][3]>=2),se=+(a[M][0]>=1),I=+(a[M][1]>=1),ce=+(a[M][2]>=1),le=+(a[M][3]>=1),ue=w-ne+c,de=T-re+c,fe=E-N+c,pe=D-ie+c,me=w-ae+2*c,he=T-P+2*c,ge=E-oe+2*c,_e=D-F+2*c,L=w-se+3*c,ve=T-I+3*c,ye=E-ce+3*c,R=D-le+3*c,be=w-1+4*c,xe=T-1+4*c,Se=E-1+4*c,Ce=D-1+4*c,we=h&255,z=g&255,Te=_&255,Ee=v&255,De=o[we+o[z+o[Te+o[Ee]]]]%32,Oe=o[we+ne+o[z+re+o[Te+N+o[Ee+ie]]]]%32,B=o[we+ae+o[z+P+o[Te+oe+o[Ee+F]]]]%32,ke=o[we+se+o[z+I+o[Te+ce+o[Ee+le]]]]%32,Ae=o[we+1+o[z+1+o[Te+1+o[Ee+1]]]]%32,je=.6-w*w-T*T-E*E-D*D;je<0?l=0:(je*=je,l=je*je*this._dot4(i[De],w,T,E,D));let V=.6-ue*ue-de*de-fe*fe-pe*pe;V<0?u=0:(V*=V,u=V*V*this._dot4(i[Oe],ue,de,fe,pe));let H=.6-me*me-he*he-ge*ge-_e*_e;H<0?d=0:(H*=H,d=H*H*this._dot4(i[B],me,he,ge,_e));let U=.6-L*L-ve*ve-ye*ye-R*R;U<0?f=0:(U*=U,f=U*U*this._dot4(i[ke],L,ve,ye,R));let Me=.6-be*be-xe*xe-Se*Se-Ce*Ce;return Me<0?p=0:(Me*=Me,p=Me*Me*this._dot4(i[Ae],be,xe,Se,Ce)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Lu=class e extends lu{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=ju(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new ft(this.width,this.height,{type:je,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new Mt({defines:Object.assign({},Ou.defines),uniforms:w.clone(Ou.uniforms),vertexShader:Ou.vertexShader,fragmentShader:Ou.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new u,this.normalMaterial.blending=0,this.pdMaterial=new Mt({defines:Object.assign({},Nu.defines),uniforms:w.clone(Nu.uniforms),vertexShader:Nu.vertexShader,fragmentShader:Nu.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new Mt({defines:Object.assign({},ku.defines),uniforms:w.clone(ku.uniforms),vertexShader:ku.vertexShader,fragmentShader:ku.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new Mt({uniforms:w.clone(cu.uniforms),vertexShader:cu.vertexShader,fragmentShader:cu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new Mt({uniforms:w.clone(Au.uniforms),vertexShader:Au.vertexShader,fragmentShader:Au.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new fu(null),this._originalClearColor=new P,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new ve;e.format=ye,e.type=xe,this.normalRenderTarget=new ft(this.width,this.height,{minFilter:i,magFilter:i,type:je,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Pu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Iu,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new at(r,e,e,st,R);return i.wrapS=Ue,i.wrapT=Ue,i.needsUpdate=!0,i}};Lu.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ru=class extends oe{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new Be;e.deleteAttribute(`uv`);let t=new N({side:1}),n=new N,r=new F(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new I(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new U(e,n,6),o=new M;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new I(e,zu(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new I(e,zu(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new I(e,zu(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new I(e,zu(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new I(e,zu(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new I(e,zu(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function zu(e){return new p({color:0,emissive:16777215,emissiveIntensity:e})}var Bu={low:{dprCap:1,shadow:1024,shadowHalf:50,shadowRadius:1,shadowHz:30,wheelLod:1,bodyLod:1,bloomMin:.15,ao:`none`,aoScale:0,bloom:{strength:.32,radius:.2,threshold:1,scale:.35},aa:`fxaa`,props:0},medium:{dprCap:1.5,shadow:1536,shadowHalf:45,shadowRadius:2,shadowHz:60,wheelLod:0,bodyLod:0,bloomMin:.15,ao:`gtao`,aoScale:.5,bloom:{strength:.36,radius:.28,threshold:1,scale:.5},aa:`smaa`,props:1},high:{dprCap:2,shadow:2048,shadowHalf:38,shadowRadius:2.5,shadowHz:60,wheelLod:0,bodyLod:0,bloomMin:.15,ao:`gtao`,aoScale:1,bloom:{strength:.4,radius:.32,threshold:1,scale:1},aa:`smaa`,props:2}},Vu={uniforms:{tDiffuse:{value:null},res:{value:new lt(1280,720)},rain:{value:0},time:{value:0},sat:{value:1},contrast:{value:1},vignette:{value:.18},tint:{value:new J(1,1,1)},speed:{value:0},blurQuality:{value:2},boost:{value:0},sunPos:{value:new lt(.5,.5)},sunVis:{value:0},sunCol:{value:new J(1,.85,.65)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 res; uniform float rain, time, sat, speed, contrast, vignette, blurQuality, boost, sunVis;
    uniform vec3 tint, sunCol; uniform vec2 sunPos; varying vec2 vUv;
    float h11(float n){ return fract(sin(n*91.345)*47453.5453); }
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main(){
      vec2 dv = (vUv - 0.5) * vec2(res.x / res.y, 1.0);
      float rr = length(dv);
      vec4 s = texture2D(tDiffuse, vUv);
      vec3 c = s.rgb;
      // Cheap radial edge motion blur + subtle peripheral chromatic punch at speed (disabled on Low for 0 extra taps)
      float blurAmt = (speed * 0.72 + boost * 0.45) * smoothstep(0.20, 0.88, rr);
      if (blurQuality > 0.5 && blurAmt > 0.015) {
        vec2 dir = (vUv - 0.5) * (0.011 + 0.008 * boost) * blurAmt;
        vec3 acc = c * 0.34;
        float wsum = 0.34;
        if (blurQuality > 1.5) {
          // 5-tap High quality radial motion blur
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.35, 0.001, 0.999)).rgb * 0.22;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.70, 0.001, 0.999)).rgb * 0.17;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.05, 0.001, 0.999)).rgb * 0.13;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.45, 0.001, 0.999)).rgb * 0.09;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.85, 0.001, 0.999)).rgb * 0.05;
          wsum = 1.0;
        } else {
          // 3-tap Medium quality radial motion blur
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.55, 0.001, 0.999)).rgb * 0.30;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.15, 0.001, 0.999)).rgb * 0.22;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.75, 0.001, 0.999)).rgb * 0.14;
          wsum = 1.0;
        }
        c = acc / wsum;
        // Subtle peripheral chromatic dispersion during high-speed / boost
        float ca = (0.0014 + 0.0022 * boost) * blurAmt;
        if (ca > 0.0004) {
          vec2 caOff = (vUv - 0.5) * ca;
          c.r = mix(c.r, texture2D(tDiffuse, clamp(vUv + caOff, 0.001, 0.999)).r, 0.55);
          c.b = mix(c.b, texture2D(tDiffuse, clamp(vUv - caOff, 0.001, 0.999)).b, 0.55);
        }
      }
      // Subtle sun veil + soft horizontal anamorphic glint when looking toward a low sun (Med/High only)
      if (blurQuality > 0.5 && sunVis > 0.01) {
        vec2 sd = (vUv - sunPos) * vec2(res.x / res.y, 1.0);
        float d = length(sd);
        float veil = exp(-d * 2.2) * 0.095 + exp(-d * 7.5) * 0.11;
        float streak = exp(-abs(sd.y) * 28.0) * exp(-abs(sd.x) * 2.6) * 0.075;
        c += sunCol * (veil + streak) * sunVis;
      }
      float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
      c = max(mix(vec3(l), c, sat), 0.0) * tint;
      // Subtle filmic split-tone: crisp cool shadow depth, warm sunlit highlight sheen
      vec3 coolShad = vec3(0.96, 0.985, 1.03);
      vec3 warmHigh = vec3(1.025, 1.005, 0.975);
      c *= mix(coolShad, warmHigh, smoothstep(0.18, 0.78, l));
      // S-curve around mid grey: deeper shadows, brighter mids, highlights roll off instead of clipping
      vec3 sc = c * c * (3.0 - 2.0 * c);
      c = mix(c, sc, clamp(contrast - 1.0, 0.0, 1.0));
      c *= 1.0 - vignette * smoothstep(0.35, 1.08, rr);
      float unit = res.y / 360.0; // streak geometry scales with the frame height, not with pixels
      if (rain > 0.02) {
        vec2 p = vUv * res / unit; float a = 0.0;
        for (int k = 0; k < 2; k++) {
          float sp = k == 0 ? 3.0 : 5.2, spd = k == 0 ? 105.0 : 165.0, len = k == 0 ? 15.0 : 10.0;
          float u = p.x - p.y * 0.26, w = p.y;
          float col = floor(u / sp), r = h11(col + float(k) * 17.3);
          float edge = abs(fract(u / sp) - 0.5) * sp;
          if (edge < 0.36 && r < rain * 0.42) {
            float q = fract((w + time * spd * (0.8 + r * 0.5)) / (len * (1.8 + r * 2.0)) + r * 9.0);
            float taper = smoothstep(0.0, 0.08, q) * (1.0 - smoothstep(0.08, 0.38, q));
            a = max(a, taper * (1.0 - edge / 0.36));
          }
        }
        // Subtle wet-lens edge bokeh droplets on Med/High during rain
        if (blurQuality > 0.5 && rr > 0.38) {
          vec2 cell = floor(vUv * vec2(26.0, 15.0));
          vec2 cf = fract(vUv * vec2(26.0, 15.0)) - 0.5;
          float rnd = h21(cell);
          float dropLife = fract(time * (0.12 + rnd * 0.14) + rnd * 7.3);
          vec2 jitter = (vec2(h21(cell + 1.7), h21(cell + 9.2)) - 0.5) * 0.45;
          jitter.y -= dropLife * 0.25;
          float rad = 0.09 + rnd * 0.09;
          float dd = length(cf - jitter);
          float drop = smoothstep(rad, rad * 0.25, dd) * smoothstep(0.0, 0.15, dropLife) * (1.0 - smoothstep(0.65, 1.0, dropLife));
          float edgeMask = smoothstep(0.38, 0.85, rr) * step(0.68 - rain * 0.22, rnd);
          float rim = smoothstep(rad * 0.9, rad * 0.45, dd) * smoothstep(rad * 0.15, rad * 0.55, dd);
          c += vec3(0.12, 0.15, 0.19) * (drop * 0.35 + rim * 0.85) * edgeMask * rain;
        }
        c = mix(c, vec3(0.80, 0.86, 0.94), a * 0.24 * rain);
      }
      if (speed > 0.02 || boost > 0.02) {
        float ang = atan(dv.y, dv.x);
        float ray = floor(ang * 72.0), rh = h11(ray + 3.1);
        float rayF = abs(fract(ang * 72.0) - 0.5) * 2.0;
        float ph = fract(rr * 2.1 - time * (2.0 + rh * 1.6 + boost * 1.1) + rh * 7.0);
        float edge = smoothstep(0.45, 0.88, rr);
        float streak = (1.0 - smoothstep(0.14, 0.82, rayF)) * smoothstep(0.0, 0.06, ph) * (1.0 - smoothstep(0.06, 0.28, ph));
        float on = step(1.0 - (speed * 0.46 + boost * 0.24), rh) * streak * edge;
        // Secondary fine outer wind needles on Med/High for richer sense of pace (0 extra texture reads)
        if (blurQuality > 0.5) {
          float ray2 = floor(ang * 136.0), rh2 = h11(ray2 + 19.7);
          float rayF2 = abs(fract(ang * 136.0) - 0.5) * 2.0;
          float ph2 = fract(rr * 3.0 - time * (3.2 + rh2 * 2.1 + boost * 1.4) + rh2 * 13.0);
          float st2 = (1.0 - smoothstep(0.10, 0.68, rayF2)) * smoothstep(0.0, 0.05, ph2) * (1.0 - smoothstep(0.05, 0.22, ph2));
          on = max(on, step(1.0 - (speed * 0.34 + boost * 0.32), rh2) * st2 * smoothstep(0.54, 0.95, rr) * 0.85);
        }
        vec3 lineCol = mix(vec3(0.98, 0.99, 1.0), vec3(1.0, 0.93, 0.78), clamp(boost * 1.1, 0.0, 1.0));
        c = mix(c, lineCol, on * (0.17 * speed + 0.11 * boost));
      }
      gl_FragColor = vec4(c, s.a);
    }`},Hu=class extends Lu{_overrideVisibility(){let e=this._visibilityCache;this.scene.traverse(t=>{if(!t.visible)return;let n=t.material;(t.isPoints||t.isLine||n&&!Array.isArray(n)&&(n.transparent||n.isShaderMaterial||n.isMeshBasicMaterial)||t.userData.noAO)&&(t.visible=!1,e.push(t))})}};function Uu(e,t=`room`,n=null){if(t===`neon`){let t=new oe;t.background=new P(525330);let n=(e,n,r,i,a,o,s=4.6)=>{let l=new I(new A(a,o),new c({color:new P(e).multiplyScalar(s),side:2}));l.position.set(n,r,i),l.lookAt(0,0,0),t.add(l)},r=[16722902,2617599,16753183,16722902,4877311,2617599,16730730,3604392];for(let e=0;e<18;e++){let t=(e-4+.22*Math.sin(e*2.4))/18*Math.PI*2,i=13+e%3,a=e%5==0;n(r[e*3%r.length],Math.cos(t)*i,2+e*5%7*.95,Math.sin(t)*i,a?6:2.8+e%4*.55,a?3.8:1.5+e%3*.6)}for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.4;n(e%2?10475775:16743142,Math.cos(t)*10,12.5,Math.sin(t)*10,10,1.4,2.4)}let i=new I(new A(44,44),new c({color:2955346,side:2}));i.position.y=15,i.rotation.x=Math.PI/2,t.add(i);let a=new I(new A(44,44),new c({color:1444900,side:2}));return a.position.y=-8,a.rotation.x=Math.PI/2,t.add(a),e.fromScene(t,.025).texture}if(t===`night`){let t=new oe;t.background=new P(395542);for(let e=0;e<8;e++){let n=e/8*Math.PI*2,r=e%2==0,i=new I(new A(5.5,2.4),new c({color:r?new P(3.8,3.3,2.5):new P(2.4,2.7,3.6),side:2}));i.position.set(Math.cos(n)*14,6.5+e%2*2.5,Math.sin(n)*14),i.lookAt(0,0,0),t.add(i)}let n=new I(new _e(18,18,4.5,24,1,!0),new c({color:2498628,side:1}));n.position.y=1.2,t.add(n);let r=new I(new A(44,44),new c({color:1450052,side:2}));r.position.y=15,r.rotation.x=Math.PI/2,t.add(r);let i=new I(new A(44,44),new c({color:1577484,side:2}));return i.position.y=-8,i.rotation.x=Math.PI/2,t.add(i),e.fromScene(t,.025).texture}if(t===`sky`){let t={top:[.16,.33,.78],bot:[.5,.66,.86],gnd:[.2,.22,.18],sunDir:[-.5,.7,.45],sunCol:[1.9,1.78,1.54],cloudCol:[.84,.84,.84],cover:.35,strips:.95,...n||{}},r=new oe,i=new I(new y(20,24,14),new Mt({side:1,uniforms:{top:{value:new J(...t.top)},bot:{value:new J(...t.bot)},gnd:{value:new J(...t.gnd)},sunDir:{value:new J(...t.sunDir).normalize()},sunCol:{value:new J(...t.sunCol)},cloudCol:{value:new J(...t.cloudCol)},cover:{value:t.cover}},vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform vec3 top, bot, gnd, sunDir, sunCol, cloudCol; uniform float cover;
        void main(){
          vec3 d = normalize(vP); float y = d.y, yu = max(y, 0.0);
          vec3 c = mix(bot, top, pow(yu, 0.42));
          // Crisp bright horizon band makes curved car paint and visors read immediately as glossy outdoor reflections
          float hBand = exp(-abs(y) * 14.0) * 0.22;
          c += bot * hBand;
          vec2 q = d.xz / (yu + 0.25) * 1.6;
          float n = 0.5 + 0.28 * sin(q.x * 1.7 + 1.3) * sin(q.y * 1.3 + 0.7) + 0.22 * sin(q.x * 2.9 - q.y * 2.3 + 2.1);
          float lo = 0.92 - cover - 0.5 * smoothstep(0.82, 0.95, cover), den = smoothstep(lo, lo + 0.3, n) * smoothstep(0.0, 0.2, y);
          c = mix(c, cloudCol, den);
          if (y <= 0.0) c = mix(gnd * 0.42, gnd, smoothstep(-0.5, 0.0, y));
          float sd = max(dot(d, sunDir), 0.0);
          c += sunCol * (pow(sd, 16.0) * 0.28 + smoothstep(0.985, 0.997, sd) * 1.6) * (1.0 - den * 0.85);
          gl_FragColor = vec4(c, 1.0);
        }`}));if(r.add(i),t.strips>.01)for(let[e,n,i,a,o]of[[0,14,0,16,3.2],[11,6.5,-8,13,2.6],[-11,5.5,9,12,2.2]]){let s=new I(new A(a,o),new c({color:new P().setScalar(t.strips*1.05),side:2}));s.position.set(e,n,i),s.lookAt(0,0,0),r.add(s)}let a=e.fromScene(r,.018);return i.geometry.dispose(),i.material.dispose(),a.texture}return e.fromScene(new Ru,.04).texture}var Wu=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.preset=null,this.gfx=null,this.config=null,this._topo=null,this.w=1,this.h=1,this.dpr=1,this.ao=null,this.bloom=null,this.grade=null,this.aaPass=null,this.fx={rain:0,time:0,sat:1,tint:[1,1,1],speed:0,boost:0,blurQuality:2,sunX:.5,sunY:.5,sunVis:0,sunCol:[1,.85,.65]},this.mood={exposure:1,bloom:1,aoBlend:.6,contrast:1.12,sat:1.1,vignette:.18,threshold:1},this.pmrem=new fn(e),this.envs={}}env(e=`room`,t=null){if(!t)return this.envs[e]||(this.envs[e]=Uu(this.pmrem,e)),this.envs[e];let n=this.wxEnvs||=new Map,r=n.get(t.key);if(r)return n.delete(t.key),n.set(t.key,r),r;r=Uu(this.pmrem,e,t),n.set(t.key,r);for(let[e,t]of n){if(n.size<=3)break;t!==this.scene.environment&&t!==r&&((t.renderTarget||t).dispose(),n.delete(e))}return r}setConfig(e={}){let t=e.aa===`off`||e.aa===`fxaa`||e.aa===`smaa`?e.aa:`smaa`,n=e.ao===`off`||e.ao===`half`||e.ao===`full`?e.ao:`full`,r=e.bloom===`off`||e.bloom===`low`||e.bloom===`high`?e.bloom:`high`,i=r===`off`?null:r===`high`?Bu.high.bloom:e.preset===`low`?Bu.low.bloom:Bu.medium.bloom,a=n===`full`?1:n===`half`?.5:0,o=this.config,s=`${n===`off`?0:1}:${r===`off`?0:1}:${t}`,c=!!(this.composer&&this._topo===s);if(this.config={aa:t,ao:n,bloom:r,aoScale:a,bloomSpec:i},this.preset={ao:n===`off`?`none`:`gtao`,aoScale:a,aa:t,bloom:i,bloomMin:Bu.high.bloomMin},c)o&&o.aoScale===a&&o.bloomSpec===i||(this.bloom&&i&&(this.bloom.radius=i.radius),this.applySize(),this.setMood(this.mood));else{this.dispose(),this._topo=s;let e=this.renderer,r=new ft(this.w,this.h,{type:je});this.composer=new gu(e,r),this.composer.setPixelRatio(this.dpr),this.composer.addPass(new _u(this.scene,this.camera)),this.ao=null,n!==`off`&&(this.ao=new Hu(this.scene,this.camera,this.w,this.h),this.ao.updateGtaoMaterial({radius:.72,distanceExponent:1.6,thickness:1,scale:1,samples:12,distanceFallOff:.5,screenSpaceRadius:!1}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12}),this.ao.blendIntensity=this.mood.aoBlend,this.composer.addPass(this.ao)),this.bloom=null,i&&(this.bloom=new yu(new lt(Math.max(1,Math.round(this.w*i.scale)),Math.max(1,Math.round(this.h*i.scale))),i.strength,i.radius,i.threshold),this.composer.addPass(this.bloom)),this.composer.addPass(new xu),this.grade=new pu(Vu),this.composer.addPass(this.grade),this.aaPass=t===`smaa`?new Tu:t===`fxaa`?new Du:null,this.aaPass&&this.composer.addPass(this.aaPass),this.applySize(),this.setMood(this.mood)}}setGfx(e){let t=Bu[e]||Bu.high;this.gfx=e,this.setConfig({preset:e,aa:t.aa,ao:t.ao===`none`?`off`:t.aoScale<1?`half`:`full`,bloom:t.bloom.scale>=1?`high`:`low`})}setSize(e,t,n){this.w=Math.max(1,e),this.h=Math.max(1,t),this.dpr=n,this.composer&&(this.composer.setPixelRatio(n),this.applySize())}applySize(){if(this.composer.setSize(this.w,this.h),this.ao&&this.preset.aoScale<1){let e=this.preset.aoScale,t=Math.max(1,Math.round(this.w*this.dpr*e)),n=Math.max(1,Math.round(this.h*this.dpr*e));this.ao.setSize(t,n)}if(this.bloom&&this.preset.bloom&&this.preset.bloom.scale<1){let e=this.preset.bloom.scale,t=Math.max(1,Math.round(this.w*this.dpr*e)),n=Math.max(1,Math.round(this.h*this.dpr*e));this.bloom.setSize(t,n)}this.grade.uniforms.res.value.set(this.w*this.dpr,this.h*this.dpr)}setMood(e={}){let t=this.mood={...this.mood,...e};if(this.renderer.toneMappingExposure=t.exposure,this.bloom&&this.preset?.bloom&&(this.bloom.strength=this.preset.bloom.strength*t.bloom,this.bloom.enabled=this.bloom.strength>=(this.preset.bloomMin??0),this.bloom.threshold=this.preset.bloom.threshold*(t.threshold??1)/Math.max(.05,t.exposure)),this.ao&&(this.ao.blendIntensity=t.aoBlend),this.grade){let e=this.grade.uniforms;e.contrast.value=t.contrast,e.vignette.value=t.vignette}}render(e){let t=this.grade.uniforms,n=this.fx;t.rain.value=n.rain,t.time.value=n.time,t.sat.value=n.sat*this.mood.sat,t.tint.value.set(n.tint[0],n.tint[1],n.tint[2]),t.speed.value=n.speed,t.boost.value=n.boost??0,t.blurQuality.value=n.blurQuality??2,t.sunPos.value.set(n.sunX??.5,n.sunY??.5),t.sunVis.value=n.sunVis??0,n.sunCol&&t.sunCol.value.set(n.sunCol[0],n.sunCol[1],n.sunCol[2]),this.composer.render(e)}dispose(){if(this.composer){for(let e of this.composer.passes)e.dispose?.();this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.composer=null,this.ao=null,this.bloom=null,this.grade=null,this.aaPass=null,this._topo=null}}},Gu=1.9,Ku=-1.65;function qu(e,t,n={y:0,pitch:0,roll:0},r=0){let i=!!e.bank,a=i?e.surfaceY(t+Gu,r):e.yAt(t+Gu),o=i?e.surfaceY(t+Ku,r):e.yAt(t+Ku),s=(a-o)/3.55;n.y=o+s*1.65,n.pitch=Math.atan(s);let c=e.bankAt?e.bankAt(t):0;return n.roll=c&&(c>0?r:-r)>-e.halfAt(t)?Math.atan(c):0,n}function Ju(e,t,n,r,i){let a=e-n,o=(t+r*a)*i,s=Math.exp(-r*i);return[n+(a+o)*s,(t-r*o)*s]}function Yu(e,t,n,r,i){let a=Ju(e[t],e[t+`V`]||0,n,r,i);return e[t]=a[0],e[t+`V`]=a[1],e[t]}var Xu=e=>e.twist===`dry`&&Bt(e.trackId)?.theme===`forest`?`DRY GRIP`:Rt[e.twist].label,Zu=(e,t,n,r,i,a)=>new Be(e,t,n).translate(r,i,a),Qu=(e,t,n,r,i,a)=>new Be(e,.06,t).rotateY(a).translate(n,r,i),$u={stripes:()=>[Zu(.16,.06,2,-.15,.74,1.9),Zu(.16,.06,2,.15,.74,1.9),Zu(.22,.06,3,-.45,.94,-.35),Zu(.22,.06,3,.45,.94,-.35)],chevrons:()=>[.4,-.7].flatMap(e=>[Qu(.8,.28,-.33,.94,e,-.6),Qu(.8,.28,.33,.94,e,.6)]),split:()=>[Zu(1.34,.06,1.7,0,.94,-1),Zu(.54,.06,.92,0,1.22,-.6)],fade:()=>[Zu(1.34,.06,.8,0,.94,-1.45),Zu(1.34,.06,.3,0,.94,-.6),Zu(1.34,.06,.12,0,.94,-.1)],flash:()=>[Qu(.3,2.4,-.2,.94,-.3,.35),Qu(.14,2,.35,.94,-.6,.35)],hoops:()=>[Zu(1.34,.06,.35,0,.94,.55),Zu(1.34,.06,.35,0,.94,-1.4)],checker:()=>[0,1,2,3].flatMap(e=>[0,1].map(t=>Zu(.33,.06,.4,-.495+(t*2+e%2)*.33,.94,-1.65+e*.4))),pinstripe:()=>[-.55,-.35,.35,.55].map(e=>Zu(.07,.06,3,e,.94,-.35)),halves:()=>[Zu(.67,.06,3,-.335,.94,-.35),Zu(.28,.06,2,-.14,.74,1.9)],sash:()=>[Qu(.55,1.9,0,.94,-.4,.65)],dart:()=>[Qu(.28,1.6,-.3,.94,-.2,.4),Qu(.28,1.6,.3,.94,-.2,-.4),Zu(.4,.06,1.2,0,.74,2.2)],blocks:()=>[0,1,2,3].map(e=>Zu(.6,.06,.55,e&1?.33:-.33,.94,.7-e*.7)),tips:()=>[Zu(.55,.06,.8,0,.74,2.5),Zu(1.34,.06,.5,0,.94,-1.6)]};function ed(e){let t=Et([Zu(1.3,.55,3,0,.65,-.35),Zu(.55,.35,2,0,.55,1.9),Zu(.5,.3,.9,0,1.05,-.6)]),n=Et([...[[-1,1.55],[1,1.55],[-1,-1.6],[1,-1.6]].map(([e,t])=>Zu(.45,.75,.95,e*.95,.4,t)),Zu(2,.18,.55,0,.35,2.65),Zu(1.7,.18,.5,0,1.15,-2.2)]),r=(e,t,n)=>{let r=new U(e,new c({color:t,fog:!1}),Math.max(1,n));return r.count=n,r.frustumCulled=!1,r},i=r(t,16777215,e.length),a=r(n,724240,e.length),o=new P;e.forEach(({color:{h:e,s:t,l:n}},r)=>i.setColorAt(r,o.setHSL(e,t,n,x)));let s=[],l=[];for(let[t,n]of Object.entries($u)){let i=e.map((e,t)=>t).filter(n=>(e[n].livery?.p2||e[n].livery?.pattern)===t);if(!i.length)continue;let a=r(Et(n()),16777215,i.length);i.forEach((t,n)=>{a.setColorAt(n,o.setHex(e[t].livery.c2)),l[t]=[a,n]}),s.push(a)}let u=[i,a,...s],d=new pt;d.add(...u);let f=new M;return f.rotation.order=`YXZ`,{group:d,set(e,t,n){t?(f.position.set(t.x,t.y,t.z),f.rotation.set(-t.pitch,t.theta,0),f.scale.setScalar(n)):f.scale.setScalar(0),f.updateMatrix(),i.setMatrixAt(e,f.matrix),a.setMatrixAt(e,f.matrix),l[e]&&l[e][0].setMatrixAt(l[e][1],f.matrix)},commit(){for(let e of u)e.instanceMatrix.needsUpdate=!0},dispose(){for(let e of u)e.geometry.dispose(),e.material.dispose(),e.dispose()}}}var td=`"Arial Narrow", "Roboto Condensed", "Liberation Sans Narrow", Arial, sans-serif`,nd=`rgba(9, 12, 18, 0.82)`,rd=`#ffe14a`,id=42,ad=400,od=32,sd=(e,t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(t,n,r,i)};function cd(e,t,n,r,i,{color:a=`#fff`,align:o=`left`,max:s}={}){e.font=`700 ${i}px ${td}`,e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`,e.fillText(t,n,r,s)}function ld(e,t,{info:n,runs:r,t:i,leader:a,labels:o}){let s=[];e.font=`700 20px ${td}`;for(let t of[...o].sort((e,t)=>e.i-t.i)){let n=r[t.i],i=e.measureText(n.name).width+18,a=t.x-i/2,o=t.y-30;s.some(e=>a<e.x+e.w&&a+i>e.x&&o<e.y+28&&o+28>e.y)||(s.push({x:a,y:o,w:i}),sd(e,a,o,i,26,nd),sd(e,a,o+23,i,3,zt(n.color)),cd(e,n.name,t.x,o+12,20,{align:`center`}))}e.font=`700 38px ${td}`;let c=Math.min(760,Math.max(ad,e.measureText(n.title).width+40));sd(e,od,28,c,54,nd),sd(e,od,28,8,54,rd),cd(e,n.title,56,56,38,{max:c-40}),sd(e,od,82,c,34,rd),cd(e,n.subtitle,56,100,22,{color:`#101218`,max:c-40}),sd(e,od,128,ad,36,nd),cd(e,`TOP ${r.length}  ·  FASTEST LAPS`,46,147,19,{color:rd}),r.forEach((t,n)=>{let r=166+n*id,o=r+id/2;sd(e,od,r,ad,40,n===a?`rgba(52, 64, 92, 0.92)`:nd),sd(e,od,r,40,40,n===a?rd:`#e9edf3`),cd(e,String(t.rank),52,o,24,{color:`#101218`,align:`center`}),sd(e,80,r+9,6,22,zt(t.color)),cd(e,t.name,96,o,25,{max:210}),cd(e,t.label,420,o,25,{align:`right`,color:i>=t.time?rd:`#fff`})}),sd(e,t-od-250,28,250,62,nd),cd(e,Ft(Math.max(0,Math.min(i,r[a].time))),t-od-125,60,40,{align:`center`}),sd(e,t-od-250,90,250,34,nd),sd(e,t-od-250,90,6,34,zt(r[a].color)),cd(e,`ON CAMERA  ·  P${r[a].rank}`,t-od-125,108,20,{align:`center`})}var ud=1280,dd=720,fd=30,pd=8e6,md=`medium`,hd=58,gd=30,_d=17,vd=6.2,yd=7,bd=.6,xd=3;function Sd(e,{dayId:t,map:n,def:r,runs:i}){let a=new ta({canvas:document.createElement(`canvas`),antialias:!1,powerPreference:`high-performance`});a.outputColorSpace=x,a.toneMapping=4,a.shadowMap.enabled=!0,a.shadowMap.type=1,a.setPixelRatio(1),a.setSize(ud,720,!1);let o=new oe,s=new h(hd,ud/720,.5,3200),c=new Wu(a,o,s);o.environment=c.env(`room`),c.setSize(ud,720,1),c.setGfx(md);let l=Bu[md],u=new Ct(r),d=su(r.theme);d.build(o,u),d.setQuality(2,l.shadow,l.shadowRadius),d.applyMood?.(c),d.setWeather({rain:0,wetness:+(n.twist===`rain`)}),d.setStartLights(0,!1),d.setPit(null);let f=ed(i);o.add(f.group);let p={title:r.name.toUpperCase(),subtitle:[It(t)>=1?`DAILY #${It(t)}`:`DAILY`,`${Wt(t)}, ${t.slice(0,4)}`,Xu(n)].join(`  ·  `)},m=i.map(()=>0),g={y:0,pitch:0,roll:0},_={},v=new J,y={d:null},b=new J,S=new J,C=new J,w=new J,T=new J,E=-1;function D(e,t){let n=Vt(i[e],t,_);if(!n)return null;let r=u.locate(n.x,n.z,m[e],void 0,30);Math.hypot(n.x-u.px[r.i],n.z-u.pz[r.i])>gd&&(r=u.locateGlobal(n.x,n.z)),m[e]=r.i;let{x:a,z:o,theta:s}=n,{s:c,d:l,i:d}=r;return qu(u,c,g,l),{x:a,y:g.y,z:o,theta:s,pitch:g.pitch,s:c,d:l}}return{draw(t,n){let r=Math.max(0,t-2),o=Ht(i,r),m=i.map((e,t)=>D(t,t===o?Math.min(r,e.time-.001):r));m.forEach((e,t)=>f.set(t,e,1)),f.commit();let h=m[o];y.d===null?y.d=h.d:Yu(y,`d`,h.d,3,n),u.at(h.s-_d,y.d*.6,b).y+=vd,u.at(h.s+yd,y.d*.5,S).y+=bd,E>=0&&E!==o&&(C.copy(s.position).sub(b),w.copy(T).sub(S)),E=o;let g=Math.exp(-n*xd);b.add(C.multiplyScalar(g)),S.add(w.multiplyScalar(g)),s.position.copy(b),s.lookAt(T.copy(S)),s.updateMatrixWorld(),d.update(n,s,{x:h.x,y:h.y,z:h.z,sx:h.x,sz:h.z,half:l.shadowHalf,dist:b.distanceTo(S)});let _=d.fx,x=c.fx;x.speed=0,x.rain=_.rain,x.time=_.time,x.sat=_.sat,x.tint=_.tint,a.shadowMap.needsUpdate=!0,c.render(n),e.drawImage(a.domElement,0,0,ud,720);let O=[];m.forEach((e,t)=>{e&&(v.set(e.x,e.y+1.7,e.z),v.distanceTo(s.position)>160||(v.project(s),v.z<1&&Math.abs(v.x)<.96&&Math.abs(v.y)<.9&&O.push({i:t,x:(v.x+1)*ud/2,y:(1-v.y)*720/2})))}),ld(e,ud,{info:p,runs:i,t:r,leader:o,labels:O})},dispose(){o.remove(f.group),f.dispose(),d.dispose(),c.dispose(),a.dispose(),a.forceContextLoss()}}}function Cd(e,t,n,r,{signal:i,onTime:a}){return new Promise((o,s)=>{let c=e.captureStream(fd),l,u=0,d=0,f=null,p=!1,m=[],h=e=>{if(!p){p=!0,cancelAnimationFrame(u),document.removeEventListener(`visibilitychange`,_),i?.removeEventListener(`abort`,g),l&&l.state!==`inactive`&&l.stop();for(let e of c.getTracks())e.stop();e&&s(e)}},g=()=>h(new DOMException(`Recording cancelled`,`AbortError`)),_=()=>{document.hidden&&l.state===`recording`?l.pause():!document.hidden&&l.state===`paused`&&(f=null,l.resume()),a(d,document.hidden)},v=e=>{if(!p)try{let r=f===null?0:Math.max(0,(e-f)/1e3);f=e,d=Math.min(n,d+r),t.draw(d,Math.min(r,.1)),a(d,!1),u=requestAnimationFrame(d<n?v:()=>l.stop())}catch(e){h(e)}};try{if(t.draw(0,0),l=new MediaRecorder(c,{mimeType:r,videoBitsPerSecond:pd}),l.ondataavailable=e=>{e.data.size&&m.push(e.data)},l.onerror=e=>h(Error(`The browser's recorder failed: ${e.error?.message||`unknown error`}`)),l.onstop=()=>{if(p)return;if(d<n){h(Error(`The browser stopped recording early.`));return}h();let e=new Blob(m,{type:(l.mimeType||r).split(`;`)[0]});e.size?o(e):s(Error(`The browser recorded an empty file.`))},i?.aborted){g();return}i?.addEventListener(`abort`,g),document.addEventListener(`visibilitychange`,_),l.start(1e3),document.hidden&&l.pause(),u=requestAnimationFrame(v)}catch(e){h(e)}})}async function wd({canvas:e,dayId:t,rows:n,type:r,signal:i,onTime:a=()=>{}}){let o=Ut(t);Lt.has(o.trackId)&&await Lt.load(o.trackId);let s=Bt(o.trackId);if(!s)throw Error(`Couldn't load the track "${o.trackId}".`);let{runs:c,duration:l}=Pt(n,s.id);if(!c.length)throw Error(`No readable laps on this day's track.`);i?.throwIfAborted(),e.width=ud,e.height=720;let u=Sd(e.getContext(`2d`),{dayId:t,map:o,def:s,runs:c});try{return await Cd(e,u,l,r,{signal:i,onTime:(e,t)=>a(e,l,t)})}finally{u.dispose()}}export{dd as HEIGHT,ud as WIDTH,Sd as createStage,wd as recordDayVideo};