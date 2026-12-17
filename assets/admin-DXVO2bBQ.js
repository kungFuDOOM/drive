import{$ as e,An as t,At as n,B as r,Bn as i,Bt as a,C as o,Ct as s,D as c,Dn as l,Dt as u,E as d,En as f,Et as p,Ft as m,G as h,Gn as g,H as _,Hn as v,Ht as y,I as b,It as x,J as S,Jn as C,Jt as w,K as T,Kn as E,L as D,Ln as O,Lt as ee,M as k,Mn as A,Mt as te,N as ne,Nt as re,O as j,Ot as M,P as ie,Pt as ae,Q as oe,Qn as se,R as ce,Rn as le,Rt as ue,S as de,St as fe,T as pe,Tn as N,Tt as me,U as he,Un as ge,V as _e,Vt as ve,W as ye,Wn as be,Wt as xe,X as P,Xn as Se,Y as F,Yn as I,Yt as Ce,Z as L,_ as we,_r as Te,_t as Ee,a as R,ar as z,at as De,b as Oe,br as B,bt as ke,c as V,cr as Ae,ct as je,d as H,dr as Me,dt as Ne,er as Pe,et as U,f as Fe,fr as W,ft as G,g as Ie,gr as Le,gt as Re,h as ze,hr as Be,ht as Ve,i as K,ir as q,it as He,j as J,jn as Ue,jt as We,k as Ge,kn as Ke,kt as qe,l as Je,lr as Ye,lt as Xe,m as Ze,mr as Qe,mt as $e,n as et,nr as tt,nt,o as rt,or as it,ot as at,p as ot,pr as st,q as ct,qn as lt,r as ut,rr as dt,rt as ft,s as pt,sr as mt,t as ht,tr as gt,tt as _t,u as vt,ur as yt,ut as bt,v as xt,vr as St,vt as Ct,w as wt,wt as Tt,x as Et,xr as Dt,xt as Ot,y as kt,yr as At,yt as jt,z as Y,zn as Mt,zt as Nt}from"./admin-f6I-IU5K.js";import{a as Pt,c as Ft,d as It,h as Lt,l as Rt,o as zt,p as Bt,s as Vt,t as Ht,u as Ut,y as Wt}from"./admin-B4uFOdNU.js";var Gt=Object.defineProperty,Kt=(e,t)=>{let n={};for(var r in e)Gt(n,r,{get:e[r],enumerable:!0});return t||Gt(n,Symbol.toStringTag,{value:`Module`}),n};function qt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Jt(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Yt={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},X={common:{diffuse:{value:new Y(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ot}},envmap:{envMap:{value:null},envMapRotation:{value:new Ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ot},normalScale:{value:new q(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0},uvTransform:{value:new Ot}},sprite:{diffuse:{value:new Y(16777215)},opacity:{value:1},center:{value:new q(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ot},alphaMap:{value:null},alphaMapTransform:{value:new Ot},alphaTest:{value:0}}},Xt={basic:{uniforms:St([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:St([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:St([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:St([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:St([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new Y(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:St([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:St([X.points,X.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:St([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:St([X.common,X.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:St([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:St([X.sprite,X.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ot}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distance:{uniforms:St([X.common,X.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distance_vert,fragmentShader:Yt.distance_frag},shadow:{uniforms:St([X.lights,X.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};Xt.physical={uniforms:St([Xt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ot},clearcoatNormalScale:{value:new q(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ot},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ot},transmissionSamplerSize:{value:new q},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ot},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ot},anisotropyVector:{value:new q},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ot}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var Zt={r:0,b:0,g:0},Qt=new fe,$t=new Ot;$t.set(-1,0,0,0,1,0,0,0,1);function en(e,t,n,a,o,c){let l=new Y(0),u=o===!0?0:1,d,f,p=null,m=0,h=null;function g(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function _(t){let r=!1,i=g(t);i===null?y(l,u):i&&i.isColor&&(y(i,1),r=!0);let a=e.xr.getEnvironmentBlendMode();a===`additive`?n.buffers.color.setClear(0,0,0,1,c):a===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,c),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let o=g(n);o&&o.isCubeTexture?(f===void 0&&(f=new s(new k(1,1,1),new i({name:`BackgroundCubeMaterial`,uniforms:yt(Xt.backgroundCube.uniforms),vertexShader:Xt.backgroundCube.vertexShader,fragmentShader:Xt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),f.geometry.deleteAttribute(`normal`),f.geometry.deleteAttribute(`uv`),f.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(f)),f.material.uniforms.envMap.value=o,f.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(Qt.makeRotationFromEuler(n.backgroundRotation)).transpose(),o.isRenderTargetTexture===!1&&f.material.uniforms.backgroundRotation.value.premultiply($t),f.material.toneMapped=r.getTransfer(o.colorSpace)!==le,(p!==o||m!==o.version||h!==e.toneMapping)&&(f.material.needsUpdate=!0,p=o,m=o.version,h=e.toneMapping),f.layers.enableAll(),t.unshift(f,f.geometry,f.material,0,0,null)):o&&o.isTexture&&(d===void 0&&(d=new s(new ue(2,2),new i({name:`BackgroundMaterial`,uniforms:yt(Xt.background.uniforms),vertexShader:Xt.background.vertexShader,fragmentShader:Xt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute(`normal`),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(d)),d.material.uniforms.t2D.value=o,d.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,d.material.toneMapped=r.getTransfer(o.colorSpace)!==le,o.matrixAutoUpdate===!0&&o.updateMatrix(),d.material.uniforms.uvTransform.value.copy(o.matrix),(p!==o||m!==o.version||h!==e.toneMapping)&&(d.material.needsUpdate=!0,p=o,m=o.version,h=e.toneMapping),d.layers.enableAll(),t.unshift(d,d.geometry,d.material,0,0,null))}function y(t,r){t.getRGB(Zt,Le(e)),n.buffers.color.setClear(Zt.r,Zt.g,Zt.b,r,c)}function b(){f!==void 0&&(f.geometry.dispose(),f.material.dispose(),f=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return l},setClearColor:function(e,t=1){l.set(e),u=t,y(l,u)},getClearAlpha:function(){return u},setClearAlpha:function(e){u=e,y(l,u)},render:_,addToRenderList:v,dispose:b}}function tn(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function nn(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function rn(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function an(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ee,s=new Ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var on=class extends Ae{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ye(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new k(5,5,5),a=new i({name:`CubemapFromEquirect`,uniforms:yt(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});a.uniforms.tEquirect.value=t;let o=new s(r,a),c=t.minFilter;return t.minFilter===1008&&(t.minFilter=Re),new _(1,10,this).update(e,o),t.minFilter=c,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},sn=256,cn=3,ln=20,un=256,dn=16,fn=3,pn=new z,Z=new Y,Q=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new _(1,10,null),this._boxMesh=new s(new k(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=pn}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Z));let h=new _(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(sn,Qe(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?sn:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=mn(e,!1,!1),n=Math.log2(e)-cn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=mn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=bn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=yn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=gn(),this._integrationMaterial=_n());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/dn);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-fn)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(un*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=vn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function mn(e,t,n){return new on(e,{minFilter:Ee,generateMipmaps:t,type:Xe,colorSpace:jt,depthBuffer:n})}function hn(e,t,n){return new i({name:e,uniforms:t,vertexShader:Yt.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function gn(){return hn(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${un}u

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
	`)}function _n(){return hn(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:dn}},`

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
	`)}function vn(){return hn(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${ln}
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
	`)}function yn(){return hn(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function bn(){return hn(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function xn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new on(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Q(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Q(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function Sn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Dt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Cn(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?C:lt)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function wn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function Tn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:st(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function En(e,t,n){let r=new WeakMap,i=new it;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new ct(h,p,m,u);g.type=ft,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new q(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function Dn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var On={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function kn(e,t,n,i,a,o){let c=new Ae(t,n,{type:e,depthBuffer:a,stencilBuffer:o,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),u=null,d=null,f=null,p=new ie;p.setAttribute(`position`,new nt([-1,3,0,-1,-1,0,3,-1,0],3)),p.setAttribute(`uv`,new nt([0,2,0,0,2,0],2));let h=new l({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),g=new s(p,h),_=new m(-1,1,1,-1,0,1),v=null,y=null,b=!1,x,S=null,C=[],w=!1;this.setSize=function(e,t){c.setSize(e,t),u!==null&&u.setSize(e,t),d!==null&&d.setSize(e,t);for(let n=0;n<C.length;n++){let r=C[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){C=e,w=C.length>0&&C[0].isRenderPass===!0;let t=c.width,n=c.height;C.length>0&&u===null&&(u=new Ae(t,n,{type:Xe,depthBuffer:!1,stencilBuffer:!1}),d=new Ae(t,n,{type:Xe,depthBuffer:!1,stencilBuffer:!1}));let r=a===!0&&C.some(e=>e.needsDepthTexture===!0);r!==(c.depthTexture!==null)&&(r===!0&&f===null&&(f=new L(t,n),o===!0&&(f.format=P,f.type=se)),c.dispose(),c.depthTexture=r?f:null,c.resolveDepthBuffer=r,c.storeMultisampledDepthBuffer=r);for(let e=0;e<C.length;e++){let i=C[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(f)}},this.begin=function(e,t){if(b||e.toneMapping===0&&C.length===0)return!1;if(S=t,t!==null){let e=t.width,n=t.height;(c.width!==e||c.height!==n)&&this.setSize(e,n)}return w===!1&&e.setRenderTarget(c),x=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return w},this.end=function(e,t){e.toneMapping=x,b=!0;let n=c,i=u;for(let r=0;r<C.length;r++){let a=C[r];a.enabled!==!1&&(a.render(e,i,n,t),a.needsSwap!==!1&&(n=i,i=i===u?d:u))}if(v!==e.outputColorSpace||y!==e.toneMapping){v=e.outputColorSpace,y=e.toneMapping,h.defines={},r.getTransfer(v)===`srgb`&&(h.defines.SRGB_TRANSFER=``);let t=On[y];t&&(h.defines[t]=``),h.needsUpdate=!0}h.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(S),e.render(g,_),S=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){c.dispose(),u!==null&&u.dispose(),d!==null&&d.dispose(),p.dispose(),h.dispose()}}var An=new be,jn=new L(1,1),Mn=new he(1),Nn=new ct,Pn=new T,Fn=new ye,In=[],Ln=[],Rn=new Float32Array(16),zn=new Float32Array(9),Bn=new Float32Array(4);function Vn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=In[i];if(a===void 0&&(a=new Float32Array(i),In[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Hn(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Un(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Wn(e,t){let n=Ln[t];n===void 0&&(n=new Int32Array(t),Ln[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Gn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Kn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2fv(this.addr,t),Un(n,t)}}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Hn(n,t))return;e.uniform3fv(this.addr,t),Un(n,t)}}function Jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4fv(this.addr,t),Un(n,t)}}function Yn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;Bn.set(r),e.uniformMatrix2fv(this.addr,!1,Bn),Un(n,r)}}function Xn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;zn.set(r),e.uniformMatrix3fv(this.addr,!1,zn),Un(n,r)}}function Zn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Hn(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Un(n,t)}else{if(Hn(n,r))return;Rn.set(r),e.uniformMatrix4fv(this.addr,!1,Rn),Un(n,r)}}function Qn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2iv(this.addr,t),Un(n,t)}}function er(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hn(n,t))return;e.uniform3iv(this.addr,t),Un(n,t)}}function tr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4iv(this.addr,t),Un(n,t)}}function nr(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function rr(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Hn(n,t))return;e.uniform2uiv(this.addr,t),Un(n,t)}}function ir(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Hn(n,t))return;e.uniform3uiv(this.addr,t),Un(n,t)}}function ar(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Hn(n,t))return;e.uniform4uiv(this.addr,t),Un(n,t)}}function or(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function sr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?or(jn):An,n.setTexture2D(t||a,i)}function cr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||Pn,i)}function lr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?or(Mn):Fn,n.setTextureCube(t||a,i)}function ur(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Nn,i)}function dr(e){switch(e){case 5126:return Gn;case 35664:return Kn;case 35665:return qn;case 35666:return Jn;case 35674:return Yn;case 35675:return Xn;case 35676:return Zn;case 5124:case 35670:return Qn;case 35667:case 35671:return $n;case 35668:case 35672:return er;case 35669:case 35673:return tr;case 5125:return nr;case 36294:return rr;case 36295:return ir;case 36296:return ar;case 35678:case 36198:case 36298:case 36306:case 35682:return sr;case 35679:case 36299:case 36307:return cr;case 35680:case 36300:case 36308:case 36293:return lr;case 36289:case 36303:case 36311:case 36292:return ur}}function fr(e,t){e.uniform1fv(this.addr,t)}function pr(e,t){let n=Vn(t,this.size,2);e.uniform2fv(this.addr,n)}function mr(e,t){let n=Vn(t,this.size,3);e.uniform3fv(this.addr,n)}function hr(e,t){let n=Vn(t,this.size,4);e.uniform4fv(this.addr,n)}function gr(e,t){let n=Vn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function _r(e,t){let n=Vn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function vr(e,t){let n=Vn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function yr(e,t){e.uniform1iv(this.addr,t)}function br(e,t){e.uniform2iv(this.addr,t)}function xr(e,t){e.uniform3iv(this.addr,t)}function Sr(e,t){e.uniform4iv(this.addr,t)}function Cr(e,t){e.uniform1uiv(this.addr,t)}function wr(e,t){e.uniform2uiv(this.addr,t)}function Tr(e,t){e.uniform3uiv(this.addr,t)}function Er(e,t){e.uniform4uiv(this.addr,t)}function Dr(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?or(jn):An;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Or(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||Pn,a[e])}function kr(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?or(Mn):Fn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function Ar(e,t,n){let r=this.cache,i=t.length,a=Wn(n,i);Hn(r,a)||(e.uniform1iv(this.addr,a),Un(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Nn,a[e])}function jr(e){switch(e){case 5126:return fr;case 35664:return pr;case 35665:return mr;case 35666:return hr;case 35674:return gr;case 35675:return _r;case 35676:return vr;case 5124:case 35670:return yr;case 35667:case 35671:return br;case 35668:case 35672:return xr;case 35669:case 35673:return Sr;case 5125:return Cr;case 36294:return wr;case 36295:return Tr;case 36296:return Er;case 35678:case 36198:case 36298:case 36306:case 35682:return Dr;case 35679:case 36299:case 36307:return Or;case 35680:case 36300:case 36308:case 36293:return kr;case 36289:case 36303:case 36311:case 36292:return Ar}}var Mr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=dr(t.type)}},Nr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=jr(t.type)}},Pr=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Fr=/(\w+)(\])?(\[|\.)?/g;function Ir(e,t){e.seq.push(t),e.map[t.id]=t}function Lr(e,t,n){let r=e.name,i=r.length;for(Fr.lastIndex=0;;){let a=Fr.exec(r),o=Fr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ir(n,l===void 0?new Mr(s,e,t):new Nr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Pr(s),Ir(n,e)),n=e}}}var Rr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Lr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function zr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Br=37297,Vr=0;function Hr(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ur=new Ot;function Wr(e){r._getMatrix(Ur,r.workingColorSpace,e);let t=`mat3( ${Ur.elements.map(e=>e.toFixed(4))} )`;switch(r.getTransfer(e)){case ke:return[t,`LinearTransferOETF`];case le:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Gr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Hr(e.getShaderSource(t),r)}return i}function Kr(e,t){let n=Wr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var qr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Jr(e,t){let n=qr[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Yr=new z;function Xr(){return r.getLuminanceCoefficients(Yr),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Yr.x.toFixed(4)}, ${Yr.y.toFixed(4)}, ${Yr.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Zr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(ei).join(`
`)}function Qr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function $r(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function ei(e){return e!==``}function ti(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function ni(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ri=/^[ \t]*#include +<([\w\d./]+)>/gm;function ii(e){return e.replace(ri,ai)}function ai(e,t){let n=Yt[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return ii(n)}var oi=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function si(e){return e.replace(oi,ci)}function ci(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function li(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ui={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function di(e){return ui[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var fi={302:`ENVMAP_MODE_REFRACTION`};function pi(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:fi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var mi={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function hi(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:mi[e.combine]||`ENVMAP_BLENDING_NONE`}function gi(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=di(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=pi(n),d=hi(n),f=Zr(n),p=Qr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ei).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(ei).join(`
`),g.length>0&&(g+=`
`)):(h=[li(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(ei).join(`
`),g=[li(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Yt.tonemapping_pars_fragment,n.toneMapping===0?``:Jr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Yt.colorspace_pars_fragment,Kr(`linearToOutputTexel`,n.outputColorSpace),Xr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(ei).join(`
`)),o=ii(o),o=ti(o,n),o=ni(o,n),s=ii(s),s=ti(s,n),s=ni(s,n),o=si(o),s=si(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=zr(i,i.VERTEX_SHADER,v),x=zr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Gr(i,b,`vertex`),n=Gr(i,x,`fragment`);st(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Rr(i,m),w=$r(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Br)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Vr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var _i=0,vi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yi(e),t.set(e,n)),n}},yi=class{constructor(e){this.id=_i++,this.code=e,this.usedTimes=0}};function bi(e){return e===1030||e===37490||e===36285}function xi(e,t,n,i,a,o){let s=new Ve,c=new vi,l=new Set,u=[],d=new Map,f=i.logarithmicDepthBuffer,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return l.add(e),e===0?`uv`:`uv${e}`}function h(a,s,u,d,h,g){let _=d.fog,v=h.geometry,y=a.isMeshStandardMaterial||a.isMeshLambertMaterial||a.isMeshPhongMaterial?d.environment:null,b=a.isMeshStandardMaterial||a.isMeshLambertMaterial&&!a.envMap||a.isMeshPhongMaterial&&!a.envMap,x=t.get(a.envMap||y,b),S=p[a.type],C=i.precision;a.precision!==null&&(C=i.getMaxPrecision(a.precision),C!==a.precision&&B(`WebGLProgram.getParameters:`,a.precision,`not supported, using`,C,`instead.`));let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0;v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3);let D,O,ee,k;if(S){let e=Xt[S];D=e.vertexShader,O=e.fragmentShader}else{D=a.vertexShader,O=a.fragmentShader;let e=c.getVertexShaderStage(a),t=c.getFragmentShaderStage(a);c.update(a,e,t),ee=e.id,k=t.id}let A=e.getRenderTarget(),te=e.state.buffers.depth.getReversed(),ne=h.isInstancedMesh===!0,re=h.isBatchedMesh===!0,j=!!a.map,M=!!a.matcap,ie=!!x,ae=ie&&x.isPMREMTexture===!0,oe=!!a.aoMap,se=!!a.lightMap,ce=!!a.bumpMap&&a.wireframe===!1,le=!!a.normalMap,ue=!!a.displacementMap,de=!!a.emissiveMap,fe=!!a.metalnessMap,pe=!!a.roughnessMap,N=a.anisotropy>0,me=a.clearcoat>0,he=a.diffuseRoughness>0,ge=a.dispersion>0,_e=a.retroreflectivity>0,ve=a.iridescence>0,ye=a.sheen>0,be=a.transmission>0,xe=N&&!!a.anisotropyMap,P=me&&!!a.clearcoatMap,Se=me&&!!a.clearcoatNormalMap,F=me&&!!a.clearcoatRoughnessMap,I=he&&!!a.diffuseRoughnessMap,Ce=ve&&!!a.iridescenceMap,L=ve&&!!a.iridescenceThicknessMap,we=ye&&!!a.sheenColorMap,Te=ye&&!!a.sheenRoughnessMap,Ee=!!a.specularMap,R=!!a.specularColorMap,z=!!a.specularIntensityMap,De=be&&!!a.transmissionMap,Oe=be&&!!a.thicknessMap,ke=!!a.gradientMap,V=!!a.alphaMap,Ae=a.alphaTest>0,je=!!a.alphaHash,H=!!a.extensions,Me=0;a.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Me=e.toneMapping);let Ne=ae?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,Pe={shaderID:S,shaderType:a.type,shaderName:a.name,vertexShader:D,fragmentShader:O,defines:a.defines,customVertexShaderID:ee,customFragmentShaderID:k,isRawShaderMaterial:a.isRawShaderMaterial===!0,glslVersion:a.glslVersion,precision:C,batching:re,batchingColor:re&&h._colorsTexture!==null,instancing:ne,instancingColor:ne&&h.instanceColor!==null,instancingMorph:ne&&h.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:r.workingColorSpace,alphaToCoverage:!!a.alphaToCoverage,map:j,matcap:M,envMap:ie,envMapMode:ie&&x.mapping,envMapPMREM:ae,envMapMaxLod:ae?Ne.length-1:null,envMapSize:ae?Ne[0].width:null,aoMap:oe,lightMap:se,bumpMap:ce,normalMap:le,displacementMap:ue,emissiveMap:de,normalMapObjectSpace:le&&a.normalMapType===1,normalMapTangentSpace:le&&a.normalMapType===0,packedNormalMap:le&&a.normalMapType===0&&bi(a.normalMap.format),metalnessMap:fe,roughnessMap:pe,anisotropy:N,anisotropyMap:xe,clearcoat:me,clearcoatMap:P,clearcoatNormalMap:Se,clearcoatRoughnessMap:F,diffuseRoughness:he,diffuseRoughnessMap:I,dispersion:ge,retroreflection:_e,iridescence:ve,iridescenceMap:Ce,iridescenceThicknessMap:L,sheen:ye,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:R,specularIntensityMap:z,transmission:be,transmissionMap:De,thicknessMap:Oe,gradientMap:ke,opaque:a.transparent===!1&&a.blending===1&&a.alphaToCoverage===!1,alphaMap:V,alphaTest:Ae,alphaHash:je,combine:a.combine,mapUv:j&&m(a.map.channel),aoMapUv:oe&&m(a.aoMap.channel),lightMapUv:se&&m(a.lightMap.channel),bumpMapUv:ce&&m(a.bumpMap.channel),normalMapUv:le&&m(a.normalMap.channel),displacementMapUv:ue&&m(a.displacementMap.channel),emissiveMapUv:de&&m(a.emissiveMap.channel),metalnessMapUv:fe&&m(a.metalnessMap.channel),roughnessMapUv:pe&&m(a.roughnessMap.channel),anisotropyMapUv:xe&&m(a.anisotropyMap.channel),clearcoatMapUv:P&&m(a.clearcoatMap.channel),clearcoatNormalMapUv:Se&&m(a.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:F&&m(a.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:I&&m(a.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&m(a.iridescenceMap.channel),iridescenceThicknessMapUv:L&&m(a.iridescenceThicknessMap.channel),sheenColorMapUv:we&&m(a.sheenColorMap.channel),sheenRoughnessMapUv:Te&&m(a.sheenRoughnessMap.channel),specularMapUv:Ee&&m(a.specularMap.channel),specularColorMapUv:R&&m(a.specularColorMap.channel),specularIntensityMapUv:z&&m(a.specularIntensityMap.channel),transmissionMapUv:De&&m(a.transmissionMap.channel),thicknessMapUv:Oe&&m(a.thicknessMap.channel),alphaMapUv:V&&m(a.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(le||N),vertexNormals:!!v.attributes.normal,vertexColors:a.vertexColors,vertexAlphas:a.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!v.attributes.uv&&(j||V),fog:!!_,useFog:a.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:a.wireframe===!1&&(a.flatShading===!0||v.attributes.normal===void 0&&le===!1&&(a.isMeshLambertMaterial||a.isMeshPhongMaterial||a.isMeshStandardMaterial||a.isMeshPhysicalMaterial)),sizeAttenuation:a.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:te,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:s.sun.length,numDirLights:s.directional.length,numPointLights:s.point.length,numSpotLights:s.spot.length,numSpotLightMaps:s.spotLightMap.length,numRectAreaLights:s.rectArea.length,numHemiLights:s.hemi.length,numSunLightShadows:s.sunShadowMap.length,numDirLightShadows:s.directionalShadowMap.length,numPointLightShadows:s.pointShadowMap.length,numSpotLightShadows:s.spotShadowMap.length,numSpotLightShadowsWithMaps:s.numSpotLightShadowsWithMaps,numLightProbes:s.numLightProbes,numLightProbeGrids:g.filter(e=>e.texture!==null).length,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:a.dithering,shadowMapEnabled:e.shadowMap.enabled&&u.length>0,shadowMapType:e.shadowMap.type,toneMapping:Me,decodeVideoTexture:j&&a.map.isVideoTexture===!0&&r.getTransfer(a.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:de&&a.emissiveMap.isVideoTexture===!0&&r.getTransfer(a.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:a.premultipliedAlpha,doubleSided:a.side===2,flipSided:a.side===1,useDepthPacking:a.depthPacking>=0,depthPacking:a.depthPacking||0,index0AttributeName:a.index0AttributeName,extensionClipCullDistance:H&&a.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(H&&a.extensions.multiDraw===!0||re)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:a.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function g(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(_(n,t),v(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function _(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function v(e,t){s.disableAll(),t.instancing&&s.enable(0),t.instancingColor&&s.enable(1),t.instancingMorph&&s.enable(2),t.matcap&&s.enable(3),t.envMap&&s.enable(4),t.normalMapObjectSpace&&s.enable(5),t.normalMapTangentSpace&&s.enable(6),t.clearcoat&&s.enable(7),t.iridescence&&s.enable(8),t.alphaTest&&s.enable(9),t.vertexColors&&s.enable(10),t.vertexAlphas&&s.enable(11),t.vertexUv1s&&s.enable(12),t.vertexUv2s&&s.enable(13),t.vertexUv3s&&s.enable(14),t.vertexTangents&&s.enable(15),t.anisotropy&&s.enable(16),t.alphaHash&&s.enable(17),t.batching&&s.enable(18),t.dispersion&&s.enable(19),t.retroreflection&&s.enable(24),t.diffuseRoughness&&s.enable(25),t.batchingColor&&s.enable(20),t.gradientMap&&s.enable(21),t.packedNormalMap&&s.enable(22),t.vertexNormals&&s.enable(23),e.push(s.mask),s.disableAll(),t.fog&&s.enable(0),t.useFog&&s.enable(1),t.flatShading&&s.enable(2),t.logarithmicDepthBuffer&&s.enable(3),t.reversedDepthBuffer&&s.enable(4),t.skinning&&s.enable(5),t.morphTargets&&s.enable(6),t.morphNormals&&s.enable(7),t.morphColors&&s.enable(8),t.premultipliedAlpha&&s.enable(9),t.shadowMapEnabled&&s.enable(10),t.doubleSided&&s.enable(11),t.flipSided&&s.enable(12),t.useDepthPacking&&s.enable(13),t.dithering&&s.enable(14),t.transmission&&s.enable(15),t.sheen&&s.enable(16),t.opaque&&s.enable(17),t.pointsUvs&&s.enable(18),t.decodeVideoTexture&&s.enable(19),t.decodeVideoTextureEmissive&&s.enable(20),t.alphaToCoverage&&s.enable(21),t.numLightProbeGrids>0&&s.enable(22),t.hasPositionAttribute&&s.enable(23),e.push(s.mask)}function y(e){let t=p[e.type],n;if(t){let e=Xt[t];n=I.clone(e.uniforms)}else n=e.uniforms;return n}function b(t,n){let r=d.get(n);return r===void 0?(r=new gi(e,n,t,a),u.push(r),d.set(n,r)):++r.usedTimes,r}function x(e){if(--e.usedTimes===0){let t=u.indexOf(e);u[t]=u[u.length-1],u.pop(),d.delete(e.cacheKey),e.destroy()}}function S(e){c.remove(e)}function C(){c.dispose()}return{getParameters:h,getProgramCacheKey:g,getUniforms:y,acquireProgram:b,releaseProgram:x,releaseShaderCache:S,programs:u,dispose:C}}function Si(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function Ci(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function wi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function Ti(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||Ci),r.length>1&&r.sort(t||wi),i.length>1&&i.sort(t||wi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function Ei(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new Ti,e.set(t,[i])):n>=r.length?(i=new Ti,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function Di(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new z,color:new Y};break;case`SpotLight`:n={position:new z,direction:new z,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new z,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new z,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new z,halfWidth:new z,halfHeight:new z}}return e[t.id]=n,n}}}function Oi(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new q,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var ki=0;function Ai(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function ji(e){let t=new Di,n=Oi(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new z);let i=new z,a=new fe,o=new fe;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(Ai);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=ki++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Mi(e){let t=new ji(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Ni(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Mi(e),t.set(n,[a])):r>=i.length?(a=new Mi(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Pi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Fi=`uniform sampler2D shadow_pass;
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
}`,Ii=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],Li=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Ri=new fe,zi=new z,Bi=new z;function Vi(e,t,n){let r=new De,a=new q,o=new q,c=new it,l=new me,u=new p,d={},f=n.maxTextureSize,m={0:1,1:0,2:2},h=new i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new q},radius:{value:4}},vertexShader:Pi,fragmentShader:Fi}),g=h.clone();g.defines.HORIZONTAL_PASS=1;let _=new ie;_.setAttribute(`position`,new ne(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new s(_,h),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let b=this.type;this.render=function(t,n,i){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let s=e.getRenderTarget(),l=e.getActiveCubeFace(),u=e.getActiveMipmapLevel(),d=e.state;d.setBlending(0),d.buffers.depth.getReversed()===!0?d.buffers.color.setClear(0,0,0,0):d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);let p=b!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let s=0,l=t.length;s<l;s++){let l=t[s],u=l.shadow;if(u===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;a.copy(u.mapSize);let m=u.getFrameExtents();a.multiply(m),o.copy(u.mapSize),(a.x>f||a.y>f)&&(a.x>f&&(o.x=Math.floor(f/m.x),a.x=o.x*m.x,u.mapSize.x=o.x),a.y>f&&(o.y=Math.floor(f/m.y),a.y=o.y*m.y,u.mapSize.y=o.y));let h=e.state.buffers.depth.getReversed();if(u.camera._reversedDepth=h,u.map===null||p===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new Ae(a.x,a.y,{format:N,type:Xe,minFilter:Re,magFilter:Re,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new L(a.x,a.y,ft),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=F,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=We,u.map.depthTexture.magFilter=We}else l.isPointLight?(u.map=new on(a.x),u.map.depthTexture=new he(a.x,Pe)):(u.map=new Ae(a.x,a.y),u.map.depthTexture=new L(a.x,a.y,Pe)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=F,this.type===1?(u.map.depthTexture.compareFunction=h?518:515,u.map.depthTexture.minFilter=Re,u.map.depthTexture.magFilter=Re):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=We,u.map.depthTexture.magFilter=We);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==a.x||u.map.height!==a.y)&&u.map.setSize(a.x,a.y);let g=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,i);let _=u.camera.layers.mask&4294967294?u.camera.layers:i.layers;for(let t=0;t<g;t++){let a=u.getCamera(t);if(l.isPointLight){let e=u.camera,n=u.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),zi.setFromMatrixPosition(l.matrixWorld),e.position.copy(zi),Bi.copy(e.position),Bi.add(Ii[t]),e.up.copy(Li[t]),e.lookAt(Bi),e.updateMatrixWorld(),n.makeTranslation(-zi.x,-zi.y,-zi.z),Ri.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Ri,e.coordinateSystem,e.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)e.setRenderTarget(u.map,t),e.clear();else{t===0&&(e.setRenderTarget(u.map),e.clear());let n=u.getViewport(t);c.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),d.viewport(c)}r=u.getFrustum(t),C(n,i,a,l,_,this.type)}u.isPointLightShadow!==!0&&this.type===3&&x(u,i),u.needsUpdate=!1}b=this.type,y.needsUpdate=!1,e.setRenderTarget(s,l,u)};function x(n,r){let i=t.update(v);h.defines.VSM_SAMPLES!==n.blurSamples&&(h.defines.VSM_SAMPLES=n.blurSamples,g.defines.VSM_SAMPLES=n.blurSamples,h.needsUpdate=!0,g.needsUpdate=!0),n.mapPass===null?n.mapPass=new Ae(a.x,a.y,{format:N,type:Xe}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),h.uniforms.shadow_pass.value=n.map.depthTexture,h.uniforms.resolution.value.set(n.map.width,n.map.height),h.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,i,h,v,null),g.uniforms.shadow_pass.value=n.mapPass.texture,g.uniforms.resolution.value.set(n.map.width,n.map.height),g.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,i,g,v,null)}function S(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?u:l,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=d[e];r===void 0&&(r={},d[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,w)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function C(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=S(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=S(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)C(l[e],i,a,o,s,c)}function w(e){e.target.removeEventListener(`dispose`,w);for(let t in d){let n=d[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Hi(e,t){function n(){let t=!1,n=new it,r=null,i=new it(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?de(e.DEPTH_TEST):fe(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ue[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?de(e.STENCIL_TEST):fe(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,A=null,te=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),ne=!1,re=0,j=e.getParameter(e.VERSION);j.indexOf(`WebGL`)===-1?j.indexOf(`OpenGL ES`)!==-1&&(re=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),ne=re>=2):(re=parseFloat(/^WebGL (\d)/.exec(j)[1]),ne=re>=1);let M=null,ie={},ae=e.getParameter(e.SCISSOR_BOX),oe=e.getParameter(e.VIEWPORT),se=new it().fromArray(ae),ce=new it().fromArray(oe);function le(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ue={};ue[e.TEXTURE_2D]=le(e.TEXTURE_2D,e.TEXTURE_2D,1),ue[e.TEXTURE_CUBE_MAP]=le(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ue[e.TEXTURE_2D_ARRAY]=le(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ue[e.TEXTURE_3D]=le(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),de(e.DEPTH_TEST),o.setFunc(3),ye(!1),be(1),de(e.CULL_FACE),_e(0);function de(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function fe(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function pe(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function N(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function me(t){return h!==t&&(e.useProgram(t),h=t,!0)}let he={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};he[103]=e.MIN,he[104]=e.MAX;let ge={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function _e(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(fe(e.BLEND),g=!1);else if(g===!1&&(de(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:st(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:st(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:st(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:st(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(he[n],he[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(ge[r],ge[i],ge[o],ge[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ve(t,n){t.side===2?fe(e.CULL_FACE):de(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ye(r),t.blending===1&&t.transparent===!1?_e(0):_e(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),P(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?de(e.SAMPLE_ALPHA_TO_COVERAGE):fe(e.SAMPLE_ALPHA_TO_COVERAGE)}function ye(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function be(t){t===0?fe(e.CULL_FACE):(de(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function xe(t){t!==ee&&(ne&&e.lineWidth(t),ee=t)}function P(t,n,r){t?(de(e.POLYGON_OFFSET_FILL),(k!==n||A!==r)&&(k=n,A=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):fe(e.POLYGON_OFFSET_FILL)}function Se(t){t?de(e.SCISSOR_TEST):fe(e.SCISSOR_TEST)}function F(t){t===void 0&&(t=e.TEXTURE0+te-1),M!==t&&(e.activeTexture(t),M=t)}function I(t,n,r){r===void 0&&(r=M===null?e.TEXTURE0+te-1:M);let i=ie[r];i===void 0&&(i={type:void 0,texture:void 0},ie[r]=i),(i.type!==t||i.texture!==n)&&(M!==r&&(e.activeTexture(r),M=r),e.bindTexture(t,n||ue[t]),i.type=t,i.texture=n)}function Ce(){let t=ie[M];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function L(){try{e.compressedTexImage2D(...arguments)}catch(e){st(`WebGLState:`,e)}}function we(){try{e.compressedTexImage3D(...arguments)}catch(e){st(`WebGLState:`,e)}}function Te(){try{e.texSubImage2D(...arguments)}catch(e){st(`WebGLState:`,e)}}function Ee(){try{e.texSubImage3D(...arguments)}catch(e){st(`WebGLState:`,e)}}function R(){try{e.compressedTexSubImage2D(...arguments)}catch(e){st(`WebGLState:`,e)}}function z(){try{e.compressedTexSubImage3D(...arguments)}catch(e){st(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){st(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){st(`WebGLState:`,e)}}function B(){try{e.texImage2D(...arguments)}catch(e){st(`WebGLState:`,e)}}function ke(){try{e.texImage3D(...arguments)}catch(e){st(`WebGLState:`,e)}}function V(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ae(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function je(t){se.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),se.copy(t))}function H(t){ce.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ce.copy(t))}function Me(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Ne(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Pe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},M=null,ie={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new Y(0,0,0),T=0,E=!1,D=null,O=null,ee=null,k=null,A=null,se.set(0,0,e.canvas.width,e.canvas.height),ce.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:de,disable:fe,bindFramebuffer:pe,drawBuffers:N,useProgram:me,setBlending:_e,setMaterial:ve,setFlipSided:ye,setCullFace:be,setLineWidth:xe,setPolygonOffset:P,setScissorTest:Se,activeTexture:F,bindTexture:I,unbindTexture:Ce,compressedTexImage2D:L,compressedTexImage3D:we,texImage2D:B,texImage3D:ke,pixelStorei:Ae,getParameter:V,updateUBOMapping:Me,uniformBlockBinding:Ne,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Te,texSubImage3D:Ee,compressedTexSubImage2D:R,compressedTexSubImage3D:z,scissor:je,viewport:H,reset:Pe}}function Ui(e,i,a,o,s,c,l){let u=i.has(`WEBGL_multisampled_render_to_texture`)?i.get(`WEBGL_multisampled_render_to_texture`):null,d=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),f=new q,p=new WeakMap,m=new Set,h,g=new WeakMap,_=new Set,v=new FinalizationRegistry(e=>_.delete(e)),y=!1;try{y=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function b(e,t){return y?new OffscreenCanvas(e,t):W(`canvas`)}function x(e,t,n){let r=1,i=Pe(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);h===void 0&&(h=b(n,a));let o=t?b(n,a):h;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function S(e){return e.generateMipmaps}function C(t){e.generateMipmap(t)}function w(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function T(t,n,a,o,s,c=!1){if(t!==null){if(e[t]!==void 0)return e[t];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+t+`'`)}let l;o&&(l=i.get(`EXT_texture_norm16`),l||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let u=n;if(n===e.RED&&(a===e.FLOAT&&(u=e.R32F),a===e.HALF_FLOAT&&(u=e.R16F),a===e.UNSIGNED_BYTE&&(u=e.R8),a===e.UNSIGNED_SHORT&&l&&(u=l.R16_EXT),a===e.SHORT&&l&&(u=l.R16_SNORM_EXT)),n===e.RED_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.R8UI),a===e.UNSIGNED_SHORT&&(u=e.R16UI),a===e.UNSIGNED_INT&&(u=e.R32UI),a===e.BYTE&&(u=e.R8I),a===e.SHORT&&(u=e.R16I),a===e.INT&&(u=e.R32I)),n===e.RG&&(a===e.FLOAT&&(u=e.RG32F),a===e.HALF_FLOAT&&(u=e.RG16F),a===e.UNSIGNED_BYTE&&(u=e.RG8),a===e.UNSIGNED_SHORT&&l&&(u=l.RG16_EXT),a===e.SHORT&&l&&(u=l.RG16_SNORM_EXT)),n===e.RG_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RG8UI),a===e.UNSIGNED_SHORT&&(u=e.RG16UI),a===e.UNSIGNED_INT&&(u=e.RG32UI),a===e.BYTE&&(u=e.RG8I),a===e.SHORT&&(u=e.RG16I),a===e.INT&&(u=e.RG32I)),n===e.RGB_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGB8UI),a===e.UNSIGNED_SHORT&&(u=e.RGB16UI),a===e.UNSIGNED_INT&&(u=e.RGB32UI),a===e.BYTE&&(u=e.RGB8I),a===e.SHORT&&(u=e.RGB16I),a===e.INT&&(u=e.RGB32I)),n===e.RGBA_INTEGER&&(a===e.UNSIGNED_BYTE&&(u=e.RGBA8UI),a===e.UNSIGNED_SHORT&&(u=e.RGBA16UI),a===e.UNSIGNED_INT&&(u=e.RGBA32UI),a===e.BYTE&&(u=e.RGBA8I),a===e.SHORT&&(u=e.RGBA16I),a===e.INT&&(u=e.RGBA32I)),n===e.RGB&&(a===e.UNSIGNED_SHORT&&l&&(u=l.RGB16_EXT),a===e.SHORT&&l&&(u=l.RGB16_SNORM_EXT),a===e.UNSIGNED_INT_5_9_9_9_REV&&(u=e.RGB9_E5),a===e.UNSIGNED_INT_10F_11F_11F_REV&&(u=e.R11F_G11F_B10F)),n===e.RGBA){let t=c?ke:r.getTransfer(s);a===e.FLOAT&&(u=e.RGBA32F),a===e.HALF_FLOAT&&(u=e.RGBA16F),a===e.UNSIGNED_BYTE&&(u=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),a===e.UNSIGNED_SHORT&&l&&(u=l.RGBA16_EXT),a===e.SHORT&&l&&(u=l.RGBA16_SNORM_EXT),a===e.UNSIGNED_SHORT_4_4_4_4&&(u=e.RGBA4),a===e.UNSIGNED_SHORT_5_5_5_1&&(u=e.RGB5_A1)}return(u===e.R16F||u===e.R32F||u===e.RG16F||u===e.RG32F||u===e.RGBA16F||u===e.RGBA32F)&&i.get(`EXT_color_buffer_float`),u}function E(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function D(e,t){return S(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function O(e){let t=new WeakRef(e);o.get(e).__ref=t,_.add(t),v.register(e,t,t)}function ee(e){let t=o.get(e).__ref;t!==void 0&&(_.delete(t),v.unregister(t))}function k(e){ne(e.target)}function A(e){j(e.target)}function ne(e){e.removeEventListener(`dispose`,k),ee(e),ie(e),e.isVideoTexture&&p.delete(e),e.isHTMLTexture&&m.delete(e)}function j(e){e.removeEventListener(`dispose`,A),ee(e),oe(e)}function M(){for(let e of _){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?j(t):ne(t))}_.clear(),m.clear()}function ie(e){let t=o.get(e);if(t.__webglInit===void 0)return;let n=e.source,r=g.get(n);if(r){let i=r[t.__cacheKey];i.usedTimes--,i.usedTimes===0&&ae(e),Object.keys(r).length===0&&g.delete(n)}o.remove(e)}function ae(t){let n=o.get(t);e.deleteTexture(n.__webglTexture);let r=t.source,i=g.get(r);delete i[n.__cacheKey],l.memory.textures--}function oe(t){let n=o.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let r=t.depthTexture;if(r&&r.renderTarget===t&&ne(r),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=o.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),l.memory.textures--),o.remove(i[t])}o.remove(t)}let se=0;function le(){se=0}function ue(){return se}function de(e){se=e}function fe(){let e=se;return e>=s.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+s.maxTextures),se+=1,e}function pe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function N(t,n){let r=o.get(t);if(t.isVideoTexture&&Me(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&r.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{I(r,t,n);return}}else t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null);a.bindTexture(e.TEXTURE_2D,r.__webglTexture,e.TEXTURE0+n)}function me(t,n){let r=o.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?I(r,t,n):(t.isExternalTexture&&(r.__webglTexture=t.sourceTexture?t.sourceTexture:null),a.bindTexture(e.TEXTURE_2D_ARRAY,r.__webglTexture,e.TEXTURE0+n))}function he(t,n){let r=o.get(t);t.isRenderTargetTexture===!1&&t.version>0&&r.__version!==t.version?I(r,t,n):a.bindTexture(e.TEXTURE_3D,r.__webglTexture,e.TEXTURE0+n)}function ge(t,n){let r=o.get(t);t.version>0&&r.__version!==t.version?Ce(r,t,n):a.bindTexture(e.TEXTURE_CUBE_MAP,r.__webglTexture,e.TEXTURE0+n)}let _e={[t]:e.REPEAT,[ce]:e.CLAMP_TO_EDGE,[n]:e.MIRRORED_REPEAT},ve={[We]:e.NEAREST,[re]:e.NEAREST_MIPMAP_NEAREST,[te]:e.NEAREST_MIPMAP_LINEAR,[Re]:e.LINEAR,[Ct]:e.LINEAR_MIPMAP_NEAREST,[Ee]:e.LINEAR_MIPMAP_LINEAR},ye={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function be(t,n){if(n.type===1015&&i.has(`OES_texture_float_linear`)===!1&&(n.magFilter===1006||n.magFilter===1007||n.magFilter===1005||n.magFilter===1008||n.minFilter===1006||n.minFilter===1007||n.minFilter===1005||n.minFilter===1008)&&B(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(t,e.TEXTURE_WRAP_S,_e[n.wrapS]),e.texParameteri(t,e.TEXTURE_WRAP_T,_e[n.wrapT]),(t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY)&&e.texParameteri(t,e.TEXTURE_WRAP_R,_e[n.wrapR]),e.texParameteri(t,e.TEXTURE_MAG_FILTER,ve[n.magFilter]),e.texParameteri(t,e.TEXTURE_MIN_FILTER,ve[n.minFilter]),n.compareFunction&&(e.texParameteri(t,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(t,e.TEXTURE_COMPARE_FUNC,ye[n.compareFunction])),i.has(`EXT_texture_filter_anisotropic`)===!0){if(n.magFilter===1003||n.minFilter!==1005&&n.minFilter!==1008||n.type===1015&&i.has(`OES_texture_float_linear`)===!1)return;if(n.anisotropy>1||o.get(n).__currentAnisotropy){let r=i.get(`EXT_texture_filter_anisotropic`);e.texParameterf(t,r.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(n.anisotropy,s.getMaxAnisotropy())),o.get(n).__currentAnisotropy=n.anisotropy}}}function xe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,k),O(n));let i=n.source,a=g.get(i);a===void 0&&(a={},g.set(i,a));let o=pe(n);if(o!==t.__cacheKey){a[o]===void 0&&(a[o]={texture:e.createTexture(),usedTimes:0},l.memory.textures++,r=!0),a[o].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ae(n)),t.__cacheKey=o,t.__webglTexture=a[o].texture}return r}function Se(e,t,n){return Math.floor(Math.floor(e/n)/t)}function F(t,n,r,i){let o=t.updateRanges;if(o.length===0)a.texSubImage2D(e.TEXTURE_2D,0,0,0,n.width,n.height,r,i,n.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],r=o[e],i=t.start+t.count,a=Se(r.start,n.width,4),c=Se(t.start,n.width,4);r.start<=i+1&&a===c&&Se(r.start+r.count-1,n.width,4)===a?t.count=Math.max(t.count,r.start+r.count-t.start):(++s,o[s]=r)}o.length=s+1;let c=a.getParameter(e.UNPACK_ROW_LENGTH),l=a.getParameter(e.UNPACK_SKIP_PIXELS),u=a.getParameter(e.UNPACK_SKIP_ROWS);a.pixelStorei(e.UNPACK_ROW_LENGTH,n.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%n.width,d=Math.floor(c/n.width),f=l;a.pixelStorei(e.UNPACK_SKIP_PIXELS,u),a.pixelStorei(e.UNPACK_SKIP_ROWS,d),a.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,r,i,n.data)}t.clearUpdateRanges(),a.pixelStorei(e.UNPACK_ROW_LENGTH,c),a.pixelStorei(e.UNPACK_SKIP_PIXELS,l),a.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function I(t,n,i){let l=e.TEXTURE_2D;(n.isDataArrayTexture||n.isCompressedArrayTexture)&&(l=e.TEXTURE_2D_ARRAY),n.isData3DTexture&&(l=e.TEXTURE_3D);let u=xe(t,n),d=n.source;a.bindTexture(l,t.__webglTexture,e.TEXTURE0+i);let f=o.get(d);if(d.version!==f.__version||u===!0){if(a.activeTexture(e.TEXTURE0+i),!(typeof ImageBitmap<`u`&&n.image instanceof ImageBitmap)){let t=r.getPrimaries(r.workingColorSpace),i=n.colorSpace===``?null:r.getPrimaries(n.colorSpace),o=n.colorSpace===``||t===i?e.NONE:e.BROWSER_DEFAULT_WEBGL;a.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),a.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),a.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,o)}a.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment);let t=x(n.image,!1,s.maxTextureSize);t=Ne(n,t);let o=c.convert(n.format,n.colorSpace),p=c.convert(n.type),h=T(n.internalFormat,o,p,n.normalized,n.colorSpace,n.isVideoTexture);be(l,n);let g,_=n.mipmaps,v=n.isVideoTexture!==!0,y=f.__version===void 0||u===!0,b=d.dataReady,w=D(n,t);if(n.isDepthTexture)h=E(n.format===P,n.type),y&&(v?a.texStorage2D(e.TEXTURE_2D,1,h,t.width,t.height):a.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,o,p,null));else if(n.isDataTexture){if(_.length>0){v&&y&&a.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,n=_.length;t<n;t++)g=_[t],v?b&&a.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,o,p,g.data):a.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,o,p,g.data);n.generateMipmaps=!1}else v?(y&&a.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height),b&&F(n,t,o,p)):a.texImage2D(e.TEXTURE_2D,0,h,t.width,t.height,0,o,p,t.data)}else if(n.isCompressedTexture){if(n.isCompressedArrayTexture){v&&y&&a.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,_[0].width,_[0].height,t.depth);for(let r=0,i=_.length;r<i;r++)if(g=_[r],n.format!==1023){if(o!==null){if(v){if(b){if(n.layerUpdates.size>0){let t=Be(g.width,g.height,n.format,n.type);for(let i of n.layerUpdates){let n=g.data.subarray(i*t/g.data.BYTES_PER_ELEMENT,(i+1)*t/g.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,i,g.width,g.height,1,o,n)}}else a.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,g.width,g.height,t.depth,o,g.data)}}else a.compressedTexImage3D(e.TEXTURE_2D_ARRAY,r,h,g.width,g.height,t.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else v?b&&a.texSubImage3D(e.TEXTURE_2D_ARRAY,r,0,0,0,g.width,g.height,t.depth,o,p,g.data):a.texImage3D(e.TEXTURE_2D_ARRAY,r,h,g.width,g.height,t.depth,0,o,p,g.data);n.layerUpdates.size>0&&n.clearLayerUpdates()}else{v&&y&&a.texStorage2D(e.TEXTURE_2D,w,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],n.format===1023?v?b&&a.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,o,p,g.data):a.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,o,p,g.data):o===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):v?b&&a.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,o,g.data):a.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(n.isDataArrayTexture){if(v){if(y&&a.texStorage3D(e.TEXTURE_2D_ARRAY,w,h,t.width,t.height,t.depth),b){if(n.layerUpdates.size>0){let r=Be(t.width,t.height,n.format,n.type);for(let i of n.layerUpdates){let n=t.data.subarray(i*r/t.data.BYTES_PER_ELEMENT,(i+1)*r/t.data.BYTES_PER_ELEMENT);a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,t.width,t.height,1,o,p,n)}n.clearLayerUpdates()}else a.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,o,p,t.data)}}else a.texImage3D(e.TEXTURE_2D_ARRAY,0,h,t.width,t.height,t.depth,0,o,p,t.data)}else if(n.isData3DTexture)v?(y&&a.texStorage3D(e.TEXTURE_3D,w,h,t.width,t.height,t.depth),b&&a.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,o,p,t.data)):a.texImage3D(e.TEXTURE_3D,0,h,t.width,t.height,t.depth,0,o,p,t.data);else if(n.isFramebufferTexture){if(y){if(v)a.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height);else{let n=t.width,r=t.height;for(let t=0;t<w;t++)a.texImage2D(e.TEXTURE_2D,t,h,n,r,0,o,p,null),n>>=1,r>>=1}}}else if(n.isHTMLTexture){if(`texElementImage2D`in e){let r=e.canvas;if(r.hasAttribute(`layoutsubtree`)||r.setAttribute(`layoutsubtree`,`true`),t.parentNode!==r){r.appendChild(t),m.add(n),r.onpaint=e=>{let t=e.changedElements;for(let e of m)t.includes(e.image)&&(e.needsUpdate=!0)},r.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(v&&y){let t=Pe(_[0]);a.texStorage2D(e.TEXTURE_2D,w,h,t.width,t.height)}for(let t=0,n=_.length;t<n;t++)g=_[t],v?b&&a.texSubImage2D(e.TEXTURE_2D,t,0,0,o,p,g):a.texImage2D(e.TEXTURE_2D,t,h,o,p,g);n.generateMipmaps=!1}else if(v){if(y){let n=Pe(t);a.texStorage2D(e.TEXTURE_2D,w,h,n.width,n.height)}b&&a.texSubImage2D(e.TEXTURE_2D,0,0,0,o,p,t)}else a.texImage2D(e.TEXTURE_2D,0,h,o,p,t);S(n)&&n.mipmapsAutoUpdate===!0&&C(l),f.__version=d.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function Ce(t,n,i){if(n.image.length!==6)return;let l=xe(t,n),u=n.source;a.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+i);let d=o.get(u);if(u.version!==d.__version||l===!0){a.activeTexture(e.TEXTURE0+i);let t=r.getPrimaries(r.workingColorSpace),o=n.colorSpace===``?null:r.getPrimaries(n.colorSpace),f=n.colorSpace===``||t===o?e.NONE:e.BROWSER_DEFAULT_WEBGL;a.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,n.flipY),a.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,n.premultiplyAlpha),a.pixelStorei(e.UNPACK_ALIGNMENT,n.unpackAlignment),a.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,f);let p=n.isCompressedTexture||n.image[0].isCompressedTexture,m=n.image[0]&&n.image[0].isDataTexture,h=[];for(let e=0;e<6;e++)!p&&!m?h[e]=x(n.image[e],!0,s.maxCubemapSize):h[e]=m?n.image[e].image:n.image[e],h[e]=Ne(n,h[e]);let g=h[0],_=c.convert(n.format,n.colorSpace),v=c.convert(n.type),y=T(n.internalFormat,_,v,n.normalized,n.colorSpace),b=n.isVideoTexture!==!0,w=d.__version===void 0||l===!0,O=u.dataReady,ee=D(n,g);be(e.TEXTURE_CUBE_MAP,n);let k;if(n.isDepthTexture){if(y=E(n.format===P,n.type),w){if(b)a.texStorage2D(e.TEXTURE_CUBE_MAP,1,y,g.width,g.height);else for(let t=0;t<6;t++)a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,g.width,g.height,0,_,v,null)}}else if(p){b&&w&&a.texStorage2D(e.TEXTURE_CUBE_MAP,ee,y,g.width,g.height);for(let t=0;t<6;t++){k=h[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];n.format===1023?b?O&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,v,i.data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,_,v,i.data):_===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):b?O&&a.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,_,i.data):a.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,y,i.width,i.height,0,i.data)}}}else{if(k=n.mipmaps,b&&w){k.length>0&&ee++;let t=Pe(h[0]);a.texStorage2D(e.TEXTURE_CUBE_MAP,ee,y,t.width,t.height)}for(let t=0;t<6;t++)if(m){b?O&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,h[t].width,h[t].height,_,v,h[t].data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,h[t].width,h[t].height,0,_,v,h[t].data);for(let n=0;n<k.length;n++){let r=k[n].image[t].image;b?O&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,r.width,r.height,_,v,r.data):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,r.width,r.height,0,_,v,r.data)}}else{b?O&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,_,v,h[t]):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,y,_,v,h[t]);for(let n=0;n<k.length;n++){let r=k[n];b?O&&a.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,0,0,_,v,r.image[t]):a.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,n+1,y,_,v,r.image[t])}}}S(n)&&n.mipmapsAutoUpdate===!0&&C(e.TEXTURE_CUBE_MAP),d.__version=u.version,n.onUpdate&&n.onUpdate(n)}t.__version=n.version}function L(t,n,r,i,s,l){let d=c.convert(r.format,r.colorSpace),f=c.convert(r.type),p=T(r.internalFormat,d,f,r.normalized,r.colorSpace),m=o.get(n),h=o.get(r);if(h.__renderTarget=n,!m.__hasExternalTextures){let t=Math.max(1,n.width>>l),r=Math.max(1,n.height>>l);s===e.TEXTURE_3D||s===e.TEXTURE_2D_ARRAY?a.texImage3D(s,l,p,t,r,n.depth,0,d,f,null):a.texImage2D(s,l,p,t,r,0,d,f,null)}a.bindFramebuffer(e.FRAMEBUFFER,t),H(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,i,s,h.__webglTexture,0,je(n)):(s===e.TEXTURE_2D||s>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,i,s,h.__webglTexture,l),a.bindFramebuffer(e.FRAMEBUFFER,null)}function we(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=E(n.stencilBuffer,a),s=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;H(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,s,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let a=t[i],o=c.convert(a.format,a.colorSpace),s=c.convert(a.type),l=T(a.internalFormat,o,s,a.normalized,a.colorSpace);H(n)?u.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,je(n),l,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,je(n),l,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,l,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Te(t,n,r){let i=n.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(e.FRAMEBUFFER,t),!(n.depthTexture&&n.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let s=o.get(n.depthTexture);s.__renderTarget=n;let c=i?n.depthTexture.image[0]:n.depthTexture.image;s.__webglTexture&&c.width===n.width&&c.height===n.height||(c.width=n.width,c.height=n.height,n.depthTexture.needsUpdate=!0),i?ge(n.depthTexture,0):N(n.depthTexture,0);let l=s.__webglTexture,d=je(n),f=i?e.TEXTURE_CUBE_MAP_POSITIVE_X+r:e.TEXTURE_2D,p=n.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(n.depthTexture.format===1026)H(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else if(n.depthTexture.format===1027)H(n)?u.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,l,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,l,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function R(t){let n=o.get(t),r=t.isWebGLCubeRenderTarget===!0;if(n.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(n.__depthDisposeCallback&&n.__depthDisposeCallback(),e){let t=()=>{delete n.__boundDepthTexture,delete n.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),n.__depthDisposeCallback=t}n.__boundDepthTexture=e}if(t.depthTexture&&!n.__autoAllocateDepthBuffer){if(r)for(let e=0;e<6;e++)Te(n.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Te(n.__webglFramebuffer[0],t,0):Te(n.__webglFramebuffer,t,0)}else if(r){n.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(a.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[r]),n.__webglDepthbuffer[r]===void 0)n.__webglDepthbuffer[r]=e.createRenderbuffer(),we(n.__webglDepthbuffer[r],t,!1);else{let i=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=n.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,i,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?a.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer[0]):a.bindFramebuffer(e.FRAMEBUFFER,n.__webglFramebuffer),n.__webglDepthbuffer===void 0)n.__webglDepthbuffer=e.createRenderbuffer(),we(n.__webglDepthbuffer,t,!1);else{let r=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,i=n.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,i),e.framebufferRenderbuffer(e.FRAMEBUFFER,r,e.RENDERBUFFER,i)}a.bindFramebuffer(e.FRAMEBUFFER,null)}function z(t,n,r){let i=o.get(t);n!==void 0&&L(i.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),r!==void 0&&R(t)}function De(t){let n=t.texture,r=o.get(t),i=o.get(n);t.addEventListener(`dispose`,A),O(t);let s=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=s.length>1;if(d||(i.__webglTexture===void 0&&(i.__webglTexture=e.createTexture()),i.__version=n.version,l.memory.textures++),u){r.__webglFramebuffer=[];for(let t=0;t<6;t++)if(n.mipmaps.length>0){r.__webglFramebuffer[t]=[];for(let i=0;i<n.mipmaps.length;i++)r.__webglFramebuffer[t][i]=e.createFramebuffer()}else r.__webglFramebuffer[t]=e.createFramebuffer()}else{if(n.mipmaps.length>0){r.__webglFramebuffer=[];for(let t=0;t<n.mipmaps.length;t++)r.__webglFramebuffer[t]=e.createFramebuffer()}else r.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=s.length;t<n;t++){let n=o.get(s[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),l.memory.textures++)}if(t.samples>0&&H(t)===!1){r.__webglMultisampledFramebuffer=e.createFramebuffer(),r.__webglColorRenderbuffer=[],a.bindFramebuffer(e.FRAMEBUFFER,r.__webglMultisampledFramebuffer);for(let n=0;n<s.length;n++){let i=s[n];r.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,r.__webglColorRenderbuffer[n]);let a=c.convert(i.format,i.colorSpace),o=c.convert(i.type),l=T(i.internalFormat,a,o,i.normalized,i.colorSpace,t.isXRRenderTarget===!0),u=je(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,l,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,r.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(r.__webglDepthRenderbuffer=e.createRenderbuffer(),we(r.__webglDepthRenderbuffer,t,!0)),a.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){a.bindTexture(e.TEXTURE_CUBE_MAP,i.__webglTexture),be(e.TEXTURE_CUBE_MAP,n);for(let i=0;i<6;i++)if(n.mipmaps.length>0)for(let a=0;a<n.mipmaps.length;a++)L(r.__webglFramebuffer[i][a],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,a);else L(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+i,0);S(n)?C(e.TEXTURE_CUBE_MAP):n.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),a.unbindTexture()}else if(d){for(let n=0,i=s.length;n<i;n++){let i=s[n],c=o.get(i),l=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(l=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),a.bindTexture(l,c.__webglTexture),be(l,i),L(r.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0+n,l,0),S(i)&&C(l)}a.unbindTexture()}else{let o=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(o=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),a.bindTexture(o,i.__webglTexture),be(o,n),n.mipmaps.length>0)for(let i=0;i<n.mipmaps.length;i++)L(r.__webglFramebuffer[i],t,n,e.COLOR_ATTACHMENT0,o,i);else L(r.__webglFramebuffer,t,n,e.COLOR_ATTACHMENT0,o,0);S(n)?C(o):n.mipmaps.length>0&&e.texParameteri(o,e.TEXTURE_MAX_LEVEL,n.mipmaps.length-1),a.unbindTexture()}t.depthBuffer&&R(t)}function Oe(e){let t=e.textures;for(let n=0,r=t.length;n<r;n++){let r=t[n];if(S(r)&&r.mipmapsAutoUpdate===!0){let t=w(e),n=o.get(r).__webglTexture;a.bindTexture(t,n),C(t),a.unbindTexture()}}}let V=[];function Ae(t){if(t.samples>0){if(H(t)===!1){let n=t.textures,r=t.width,i=t.height,s=e.COLOR_BUFFER_BIT,c=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,l=o.get(t),u=n.length>1;if(u)for(let t=0;t<n.length;t++)a.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),a.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);a.bindFramebuffer(e.READ_FRAMEBUFFER,l.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?a.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer[0]):a.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglFramebuffer);for(let a=0;a<n.length;a++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),u){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,l.__webglColorRenderbuffer[a]);let t=o.get(n[a]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,r,i,0,0,r,i,s,e.NEAREST),d===!0&&(V.length=0,V.push(e.COLOR_ATTACHMENT0+a),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&V.push(c),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,V))}if(a.bindFramebuffer(e.READ_FRAMEBUFFER,null),a.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),u)for(let t=0;t<n.length;t++){a.bindFramebuffer(e.FRAMEBUFFER,l.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,l.__webglColorRenderbuffer[t]);let r=o.get(n[t]).__webglTexture;a.bindFramebuffer(e.FRAMEBUFFER,l.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,r,0)}a.bindFramebuffer(e.DRAW_FRAMEBUFFER,l.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&d){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function je(e){return Math.min(s.maxSamples,e.samples)}function H(e){let t=o.get(e);return e.samples>0&&i.has(`WEBGL_multisampled_render_to_texture`)===!0&&t.__useRenderToTexture!==!1}function Me(e){let t=l.render.frame;p.get(e)!==t&&(p.set(e,t),e.update())}function Ne(e,t){let n=e.colorSpace,i=e.format,a=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(r.getTransfer(n)===`srgb`?(i!==1023||a!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):st(`WebGLTextures: Unsupported texture color space:`,n)),t}function Pe(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(f.width=e.naturalWidth||e.width,f.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(f.width=e.displayWidth,f.height=e.displayHeight):(f.width=e.width,f.height=e.height),f}this.allocateTextureUnit=fe,this.resetTextureUnits=le,this.getTextureUnits=ue,this.setTextureUnits=de,this.setTexture2D=N,this.setTexture2DArray=me,this.setTexture3D=he,this.setTextureCube=ge,this.rebindTextures=z,this.setupRenderTarget=De,this.updateRenderTargetMipmap=Oe,this.updateMultisampleRenderTarget=Ae,this.setupDepthRenderbuffer=R,this.setupFrameBufferTexture=L,this.useMultisampledRTT=H,this.dispose=M}function Wi(e,t){function n(n,i=``){let a,o=r.getTransfer(i);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(o===`srgb`){if(a=t.get(`WEBGL_compressed_texture_s3tc_srgb`),a!==null){if(n===33776)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(a=t.get(`WEBGL_compressed_texture_s3tc`),a!==null){if(n===33776)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(a=t.get(`WEBGL_compressed_texture_pvrtc`),a!==null){if(n===35840)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(a=t.get(`WEBGL_compressed_texture_etc`),a!==null){if(n===36196||n===37492)return o===`srgb`?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===37496)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return a.COMPRESSED_R11_EAC;if(n===37489)return a.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return a.COMPRESSED_RG11_EAC;if(n===37491)return a.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(a=t.get(`WEBGL_compressed_texture_astc`),a!==null){if(n===37808)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return o===`srgb`?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(a=t.get(`EXT_texture_compression_bptc`),a!==null){if(n===36492)return o===`srgb`?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(a=t.get(`EXT_texture_compression_rgtc`),a!==null){if(n===36283)return a.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Gi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ki=`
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

}`,qi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new _t(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new i({vertexShader:Gi,fragmentShader:Ki,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new s(new ue(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ji=class extends U{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new qi,g={},_=t.getContextAttributes(),v=null,y=null,b=[],S=[],C=new q,T=null,E=null,D=new x;D.viewport=new it;let O=new x;O.viewport=new it;let ee=[D,O],k=new J,A=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Ye,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Ye,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Ye,b[e]=t),t.getHandSpace()};function ne(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,ne),r.removeEventListener(`selectstart`,ne),r.removeEventListener(`selectend`,ne),r.removeEventListener(`squeeze`,ne),r.removeEventListener(`squeezestart`,ne),r.removeEventListener(`squeezeend`,ne),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,j);for(let e=0;e<b.length;e++){let t=S[e];t!==null&&(S[e]=null,b[e].disconnect(t))}A=null,te=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,ne),r.addEventListener(`selectstart`,ne),r.addEventListener(`selectend`,ne),r.addEventListener(`squeeze`,ne),r.addEventListener(`squeezestart`,ne),r.addEventListener(`squeezeend`,ne),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,j),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?P:F,a=_.stencil?se:Pe);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Ae(d.textureWidth,d.textureHeight,{format:w,type:Se,depthTexture:new L(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Ae(f.framebufferWidth,f.framebufferHeight,{format:w,type:Se,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function j(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function M(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),k.near=O.near=D.near=t,k.far=O.far=D.far=n,(A!==k.near||te!==k.far)&&(r.updateRenderState({depthNear:k.near,depthFar:k.far}),A=k.near,te=k.far),k.layers.mask=e.layers.mask|6,D.layers.mask=k.layers.mask&-5,O.layers.mask=k.layers.mask&-3;let i=e.parent,a=k.cameras;M(k,i);for(let e=0;e<a.length;e++)M(a[e],i);k.projectionMatrix.copy(D.projectionMatrix),k.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),ie(e,k,i)};function ie(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=xe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(k)},this.getCameraTexture=function(e){return g[e]};let ae=null;function oe(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==k.cameras.length&&(k.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=ee[n];o===void 0&&(o=new x,o.layers.enable(n),o.viewport=new it,ee[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(k.matrix.copy(o.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),i===!0&&k.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new _t,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=S[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let ce=new qt;ce.setAnimationLoop(oe),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},Yi=new fe,Xi=new Ot;Xi.set(-1,0,0,0,1,0,0,0,1);function Zi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,Le(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Yi.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Xi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Qi(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var $i=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ea=null;function ta(){return ea===null&&(ea=new S($i,16,16,N,Xe),ea.name=`DFG_LUT`,ea.minFilter=Re,ea.magFilter=Re,ea.wrapS=ce,ea.wrapT=ce,ea.generateMipmaps=!1,ea.needsUpdate=!0),ea}var na=class{constructor(e={}){let{canvas:t=Me(),context:n=null,depth:i=!0,stencil:a=!1,alpha:o=!1,antialias:s=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u=`default`,failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:m=Se}=e;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);h=n.getContextAttributes().alpha}else h=o;let g=m,_=new Set([Ce,f,Ke]),v=new Set([Se,Pe,dt,se,gt,tt]),y=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,C=null,w=[],T=[],E=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,ee=!1,k=null,A=null,te=null,ne=null;this._outputColorSpace=O;let re=0,j=0,M=null,ie=-1,ae=null,oe=new it,ce=new it,le=null,ue=new Y(0),de=0,pe=t.width,N=t.height,me=1,he=null,ge=null,_e=new it(0,0,pe,N),ve=new it(0,0,pe,N),ye=!1,be=new De,xe=new at,P=!1,F=!1,I=new fe,L=new z,we=new it,R={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Oe=!1;function ke(){return M===null?me:1}let V=n;function je(e,n){return t.getContext(e,n)}let H,Ne,U,Fe,W,G,Ie,Le,Re,ze,Be,Ve,K,q,He,J,Ue,We,Ge,qe,Je,Ye,Ze;try{let e={alpha:!0,depth:i,stencil:a,antialias:s,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,et,!1),t.addEventListener(`webglcontextrestored`,nt,!1),t.addEventListener(`webglcontextcreationerror`,rt,!1),V===null){let t=`webgl2`;if(V=je(t,e),V===null)throw je(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Qe()}catch(e){throw t.removeEventListener(`webglcontextlost`,et,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),st(`WebGLRenderer: `+e.message),e}function Qe(){H=new Sn(V),H.init(),Je=new Wi(V,H),Ne=new rn(V,H,e,Je),U=new Hi(V,H),Ne.reversedDepthBuffer&&p&&U.buffers.depth.setReversed(!0),A=V.createFramebuffer(),te=V.createFramebuffer(),ne=V.createFramebuffer(),Fe=new Tn(V),W=new Si,G=new Ui(V,H,U,W,Ne,Je,Fe),Ie=new xn(D),Le=new Jt(V),Ye=new tn(V,Le),Re=new Cn(V,Le,Fe,Ye),ze=new Dn(V,Re,Le,Ye,Fe),We=new En(V,Ne,G),He=new an(W),Be=new xi(D,Ie,H,Ne,Ye,He),Ve=new Zi(D,W),K=new Ei,q=new Ni(H),Ue=new en(D,Ie,U,ze,h,c),J=new Vi(D,ze,Ne),Ze=new Qi(V,Fe,Ne,U),Ge=new nn(V,H,Fe),qe=new wn(V,H,Fe),Fe.programs=Be.programs,D.capabilities=Ne,D.extensions=H,D.properties=W,D.renderLists=K,D.shadowMap=J,D.state=U,D.info=Fe}g!==1009&&(E=new kn(g,t.width,t.height,s,i,a));let $e=new Ji(D,V);this.xr=$e,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let e=H.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=H.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return me},this.setPixelRatio=function(e){e!==void 0&&(me=e,this.setSize(pe,N,!1))},this.getSize=function(e){return e.set(pe,N)},this.setSize=function(e,n,r=!0){$e.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(pe=e,N=n,t.width=Math.floor(e*me),t.height=Math.floor(n*me),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),E!==null&&E.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(pe*me,N*me).floor()},this.setDrawingBufferSize=function(e,n,r){pe=e,N=n,me=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(g===1009)st(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}E.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(oe)},this.getViewport=function(e){return e.copy(_e)},this.setViewport=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),U.viewport(oe.copy(_e).multiplyScalar(ke()).round())},this.getScissor=function(e){return e.copy(ve)},this.setScissor=function(e,t,n,r){e.isVector4?ve.set(e.x,e.y,e.z,e.w):ve.set(e,t,n,r),U.scissor(ce.copy(ve).multiplyScalar(ke()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){U.setScissorTest(ye=e)},this.setOpaqueSort=function(e){he=e},this.setTransparentSort=function(e){ge=e},this.getClearColor=function(e){return e.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor(...arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=_.has(t)}if(e){let e=M.texture.type,t=v.has(e),n=Ue.getClearColor(),r=Ue.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(y[0]=i,y[1]=a,y[2]=o,y[3]=r,V.clearBufferuiv(V.COLOR,0,y)):(b[0]=i,b[1]=a,b[2]=o,b[3]=r,V.clearBufferiv(V.COLOR,0,b))}else r|=V.COLOR_BUFFER_BIT}t&&(r|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&V.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),k=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,et,!1),t.removeEventListener(`webglcontextrestored`,nt,!1),t.removeEventListener(`webglcontextcreationerror`,rt,!1),Ue.dispose(),K.dispose(),q.dispose(),G.dispose(),W.dispose(),Ie.dispose(),ze.dispose(),Re.dispose(),Ye.dispose(),Ze.dispose(),Be.dispose(),$e.dispose(),$e.removeEventListener(`sessionstart`,ht),$e.removeEventListener(`sessionend`,_t),vt.stop()};function et(e){e.preventDefault(),Te(`WebGLRenderer: Context Lost.`),ee=!0}function nt(){Te(`WebGLRenderer: Context Restored.`),ee=!1;let e=Fe.autoReset,t=J.enabled,n=J.autoUpdate,r=J.needsUpdate,i=J.type;Qe(),Fe.autoReset=e,J.enabled=t,J.autoUpdate=n,J.needsUpdate=r,J.type=i}function rt(e){st(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),ct(t)}function ct(e){lt(e),W.remove(e)}function lt(e){let t=W.get(e).programs;t!==void 0&&(t.forEach(function(e){Be.releaseProgram(e)}),e.isShaderMaterial&&Be.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=R);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);U.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Re.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;Ye.setup(i,r,s,n,c);let h,g=Ge;if(c!==null&&(h=Le.get(c),g=qe,g.setIndex(h)),i.isMesh)r.wireframe===!0?(U.setLineWidth(r.wireframeLinewidth*ke()),g.setMode(V.LINES)):g.setMode(V.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),U.setLineWidth(e*ke()),i.isLineSegments?g.setMode(V.LINES):i.isLineLoop?g.setMode(V.LINE_LOOP):g.setMode(V.LINE_STRIP)}else i.isPoints?g.setMode(V.POINTS):i.isSprite&&g.setMode(V.TRIANGLES);if(i.isBatchedMesh){if(H.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Le.get(c).bytesPerElement:1,o=W.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(V,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ut(e,t,n,r){k!==null&&e.isNodeMaterial&&k.setObject(r,e),P===!0&&He.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Tt(e,t,r),e.side=0,e.needsUpdate=!0,Tt(e,t,r),e.side=2):Tt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),k!==null&&k.renderStart(e,t,n),C=q.get(n),C.init(t),T.push(C),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(C.pushLight(e),e.castShadow&&C.pushShadow(e))}),C.setupLights(),k!==null&&k.updateLights(C.state.lightsArray),F=this.localClippingEnabled,P=He.init(this.clippingPlanes,F),P===!0&&He.setGlobalState(this.clippingPlanes,t),k!==null&&J.render(C.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ut(o,n,t,e),r.add(o)}else ut(i,n,t,e),r.add(i)}}),C=T.pop(),k!==null&&k.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=W.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}H.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ft=null;function pt(e){ft&&ft(e)}function ht(){vt.stop()}function _t(){vt.start()}let vt=new qt;vt.setAnimationLoop(pt),typeof self<`u`&&vt.setContext(self),this.setAnimationLoop=function(e){ft=e,$e.setAnimationLoop(e),e===null?vt.stop():vt.start()},$e.addEventListener(`sessionstart`,ht),$e.addEventListener(`sessionend`,_t),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){st(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;k!==null&&k.renderStart(e,t);let n=$e.enabled===!0&&$e.isPresenting===!0,r=E!==null&&(M===null||n)&&E.begin(D,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),$e.enabled===!0&&$e.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&($e.cameraAutoUpdate===!0&&$e.updateCamera(t),t=$e.getCamera()),e.isScene===!0&&e.onBeforeRender(D,e,t,M),C=q.get(e,T.length),C.init(t),C.state.textureUnits=G.getTextureUnits(),T.push(C),I.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?xe.setFromArrayCamera(t):be.setFromProjectionMatrix(I,mt,t.reversedDepth),F=this.localClippingEnabled,P=He.init(this.clippingPlanes,F),S=K.get(e,w.length),S.init(),w.push(S),this.info.render.frame++,$e.enabled===!0&&$e.isPresenting===!0){let e=D.xr.getDepthSensingMesh();e!==null&&yt(e,t,-1/0,D.sortObjects)}yt(e,t,0,D.sortObjects),S.finish(),k!==null&&k.updateLights(C.state.lightsArray),D.sortObjects===!0&&S.sort(he,ge),Oe=$e.enabled===!1||$e.isPresenting===!1||$e.hasDepthSensing()===!1,Oe&&Ue.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),P===!0&&He.beginShadows();let i=C.state.shadowsArray;if(J.render(i,e,t),P===!0&&He.endShadows(),(r&&E.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(C.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];xt(n,r,e,a)}Oe&&Ue.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];bt(S,e,n,n.viewport)}}else r.length>0&&xt(n,r,e,t),Oe&&Ue.render(e),bt(S,e,t)}M!==null&&j===0&&(G.updateMultisampleRenderTarget(M),G.updateRenderTargetMipmap(M)),r&&E.end(D),e.isScene===!0&&e.onAfterRender(D,e,t),Ye.resetDefaultState(),ie=-1,ae=null,T.pop(),T.length>0?(C=T[T.length-1],G.setTextureUnits(C.state.textureUnits),P===!0&&He.setGlobalState(D.clippingPlanes,C.state.camera)):C=null,w.pop(),S=w.length>0?w[w.length-1]:null,k!==null&&k.renderEnd()};function yt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)C.pushLight(e),e.castShadow&&C.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&we.setFromMatrixPosition(e.matrixWorld).applyMatrix4(I);let i=ze.update(e),a=e.material;a.visible&&S.push(e,i,a,n,we.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?xe:be;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ze.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),we.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),we.copy(e.boundingSphere.center)),we.applyMatrix4(e.matrixWorld).applyMatrix4(I)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,we.z,s,t)}}else a.visible&&S.push(e,i,a,n,we.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)yt(i[e],t,n,r)}function bt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;C.setupLightsView(n),P===!0&&He.setGlobalState(D.clippingPlanes,n),r&&U.viewport(oe.copy(r)),i.length>0&&St(i,t,n),a.length>0&&St(a,t,n),o.length>0&&St(o,t,n),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function xt(e,t,n,i){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(C.state.transmissionRenderTarget[i.id]===void 0){let e=H.has(`EXT_color_buffer_half_float`)||H.has(`EXT_color_buffer_float`);C.state.transmissionRenderTarget[i.id]=new Ae(1,1,{generateMipmaps:!0,type:e?Xe:Se,minFilter:Ee,samples:Math.max(4,Ne.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:r.workingColorSpace})}let o=C.state.transmissionRenderTarget[i.id],s=i.viewport||oe;o.setSize(s.z*D.transmissionResolutionScale,s.w*D.transmissionResolutionScale);let c=D.getRenderTarget(),l=D.getActiveCubeFace(),u=D.getActiveMipmapLevel();D.setRenderTarget(o),D.getClearColor(ue),de=D.getClearAlpha(),de<1&&D.setClearColor(16777215,.5),D.clear(),Oe&&Ue.render(n);let d=D.toneMapping;D.toneMapping=0;let f=i.viewport;if(i.viewport!==void 0&&(i.viewport=void 0),C.setupLightsView(i),P===!0&&He.setGlobalState(D.clippingPlanes,i),St(e,n,i),G.updateMultisampleRenderTarget(o),G.updateRenderTargetMipmap(o),H.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let r=0,a=t.length;r<a;r++){let{object:a,geometry:o,material:s,group:c}=t[r];if(s.side===2&&a.layers.test(i.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Ct(a,n,i,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(G.updateMultisampleRenderTarget(o),G.updateRenderTargetMipmap(o))}D.setRenderTarget(c,l,u),D.setClearColor(ue,de),f!==void 0&&(i.viewport=f),D.toneMapping=d}function St(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Ct(o,t,n,s,l,c)}}function Ct(e,t,n,r,i,a){k!==null&&i.isNodeMaterial&&k.setObject(e,i),e.onBeforeRender(D,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(D,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,D.renderBufferDirect(n,t,r,i,e,a),i.side=2):D.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(D,t,n,r,i,a)}function wt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Tt(e,t,n){t.isScene!==!0&&(t=R);let r=W.get(e),i=C.state.lights,a=C.state.shadowsArray,o=i.state.version,s=Be.getParameters(e,i.state,a,t,n,C.state.lightProbeGridArray),c=Be.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Ie.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Be.getUniforms(e),k!==null&&e.isNodeMaterial&&k.build(e,n,s),e.onBeforeCompile(s,D),d=Be.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=He.uniform),Ot(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=wt(C.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Et(e,t,n,r,i){let a=W.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Tt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Rr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=W.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,i,a){t.isScene!==!0&&(t=R),G.resetTextureUnits();let o=t.fog,s=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?t.environment:null,c=M===null?D.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:r.workingColorSpace,l=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,u=Ie.get(i.envMap||s,l),d=i.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!i.normalMap||i.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,g=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(g=D.toneMapping);let _=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,v=_===void 0?0:_.length,y=W.get(i),b=C.state.lights;if(P===!0&&(F===!0||e!==ae)){let t=e===ae&&i.id===ie;He.setState(i,e,t)}let S=!1,w=!1;i.version===y.__version?y.needsLights&&y.lightsStateVersion!==b.state.version||a.isBatchedMesh&&y.batching===!1||!a.isBatchedMesh&&y.batching===!0||a.isBatchedMesh&&y.batchingColor===!0&&a._colorsTexture===null||a.isBatchedMesh&&y.batchingColor===!1&&a._colorsTexture!==null||a.isInstancedMesh&&y.instancing===!1||!a.isInstancedMesh&&y.instancing===!0||a.isSkinnedMesh&&y.skinning===!1||!a.isSkinnedMesh&&y.skinning===!0||a.isInstancedMesh&&y.instancingColor===!0&&a.instanceColor===null||a.isInstancedMesh&&y.instancingColor===!1&&a.instanceColor!==null||a.isInstancedMesh&&y.instancingMorph===!0&&a.morphTexture===null||a.isInstancedMesh&&y.instancingMorph===!1&&a.morphTexture!==null?S=!0:y.envMap===u?i.fog===!0&&y.fog!==o||y.numClippingPlanes!==void 0&&(y.numClippingPlanes!==He.numPlanes||y.numIntersection!==He.numIntersection)?S=!0:y.vertexAlphas===d&&y.vertexTangents===f&&y.morphTargets===p&&y.morphNormals===m&&y.morphColors===h&&y.morphTargetsCount===v&&y.numLightProbeGrids===wt(C.state.lightProbeGridArray)?(y.outputColorSpace!==c||y.toneMapping!==g)&&(w=!0):S=!0:S=!0:(S=!0,y.__version=i.version);let T=y.currentProgram;(S===!0||w===!0)&&(T=w===!0?Et(i,t,a,c,g):Tt(i,t,a),k&&i.isNodeMaterial&&k.onUpdateProgram(i,T,y));let E=!1,O=!1,ee=!1,A=T.getUniforms(),te=y.uniforms;if(U.useProgram(T.program)&&(E=!0,O=!0,ee=!0),i.id!==ie&&(ie=i.id,O=!0),E||ae!==e){U.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(V,`projectionMatrix`,e.projectionMatrix),A.setValue(V,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(V,L.setFromMatrixPosition(e.matrixWorld)),Ne.logarithmicDepthBuffer&&A.setValue(V,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(i.isMeshPhongMaterial||i.isMeshToonMaterial||i.isMeshLambertMaterial||i.isMeshBasicMaterial||i.isMeshStandardMaterial||i.isShaderMaterial)&&A.setValue(V,`isOrthographic`,e.isOrthographicCamera===!0),ae!==e&&(ae=e,O=!0,ee=!0)}if(y.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(V,`sunShadowMap`,b.state.sunShadowMap,G),b.state.directionalShadowMap.length>0&&A.setValue(V,`directionalShadowMap`,b.state.directionalShadowMap,G),b.state.spotShadowMap.length>0&&A.setValue(V,`spotShadowMap`,b.state.spotShadowMap,G),b.state.pointShadowMap.length>0&&A.setValue(V,`pointShadowMap`,b.state.pointShadowMap,G)),a.isSkinnedMesh){A.setOptional(V,a,`bindMatrix`),A.setOptional(V,a,`bindMatrixInverse`);let e=a.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(V,`boneTexture`,e.boneTexture,G))}a.isBatchedMesh&&(A.setOptional(V,a,`batchingTexture`),A.setValue(V,`batchingTexture`,a._matricesTexture,G),A.setOptional(V,a,`batchingIdTexture`),A.setValue(V,`batchingIdTexture`,a._indirectTexture,G),A.setOptional(V,a,`batchingColorTexture`),a._colorsTexture!==null&&A.setValue(V,`batchingColorTexture`,a._colorsTexture,G));let ne=n.morphAttributes;if((ne.position!==void 0||ne.normal!==void 0||ne.color!==void 0)&&We.update(a,n,T),(O||y.receiveShadow!==a.receiveShadow)&&(y.receiveShadow=a.receiveShadow,A.setValue(V,`receiveShadow`,a.receiveShadow)),(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)&&i.envMap===null&&t.environment!==null&&(te.envMapIntensity.value=t.environmentIntensity),te.dfgLUT!==void 0&&(te.dfgLUT.value=ta()),O){if(A.setValue(V,`toneMappingExposure`,D.toneMappingExposure),y.needsLights&&jt(te,ee),o&&i.fog===!0&&Ve.refreshFogUniforms(te,o),Ve.refreshMaterialUniforms(te,i,me,N,C.state.transmissionRenderTarget[e.id]),y.needsLights&&y.numLightProbeGrids>0){let e=x,t=0;for(let n of C.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;te.probesSH.value=e.textures,te.probesMin.value=e.min,te.probesMax.value=e.max,te.probesResolution.value=e.resolution}Rr.upload(V,Dt(y),te,G)}if(i.isShaderMaterial&&i.uniformsNeedUpdate===!0&&(Rr.upload(V,Dt(y),te,G),i.uniformsNeedUpdate=!1),i.isSpriteMaterial&&A.setValue(V,`center`,a.center),A.setValue(V,`modelViewMatrix`,a.modelViewMatrix),A.setValue(V,`normalMatrix`,a.normalMatrix),A.setValue(V,`modelMatrix`,a.matrixWorld),i.uniformsGroups!==void 0){let e=i.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Ze.update(n,T),Ze.bind(n,T)}}return T}function jt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return j},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=W.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),W.get(e.texture).__webglTexture=t,W.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=W.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,re=t,j=n;let r=null,i=!1,a=!1;if(e){let o=W.get(e);if(o.__useDefaultFramebuffer!==void 0){U.bindFramebuffer(V.FRAMEBUFFER,o.__webglFramebuffer),oe.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,U.viewport(oe),U.scissor(ce),U.setScissorTest(le),ie=-1;return}if(o.__webglFramebuffer===void 0)G.setupRenderTarget(e);else if(o.__hasExternalTextures)G.rebindTextures(e,W.get(e.texture).__webglTexture,W.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&W.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);G.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=W.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&G.useMultisampledRTT(e)===!1?W.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,oe.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else oe.copy(_e).multiplyScalar(me).floor(),ce.copy(ve).multiplyScalar(me).floor(),le=ye;if(n!==0&&(r=A),U.bindFramebuffer(V.FRAMEBUFFER,r)&&U.drawBuffers(e,r),U.viewport(oe),U.scissor(ce),U.setScissorTest(le),i){let r=W.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=W.get(e.textures[t]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=W.get(e.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,t.__webglTexture,n)}ie=-1};function Nt(e){let t=W.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ne.textureFormatReadable(e.format),t.__typeReadable=Ne.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){st(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){U.bindFramebuffer(V.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){st(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){st(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&V.readPixels(t,n,r,i,Je.convert(c),Je.convert(l),a)}finally{let e=M===null?null:W.get(M).__webglFramebuffer;U.bindFramebuffer(V.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=W.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){U.bindFramebuffer(V.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.bufferData(V.PIXEL_PACK_BUFFER,a.byteLength,V.STREAM_READ),V.readPixels(t,n,r,i,Je.convert(l),Je.convert(u),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);let p=M===null?null:W.get(M).__webglFramebuffer;U.bindFramebuffer(V.FRAMEBUFFER,p);let m=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await At(V,m,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,f),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,a),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(f),V.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;G.setTexture2D(e,0),V.copyTexSubImage2D(V.TEXTURE_2D,n,0,0,o,s,i,a),U.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Je.convert(t.format),_=Je.convert(t.type),v;t.isData3DTexture?(G.setTexture3D(t,0),v=V.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(G.setTexture2DArray(t,0),v=V.TEXTURE_2D_ARRAY):(G.setTexture2D(t,0),v=V.TEXTURE_2D),U.activeTexture(V.TEXTURE0),U.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,t.flipY),U.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),U.pixelStorei(V.UNPACK_ALIGNMENT,t.unpackAlignment);let y=U.getParameter(V.UNPACK_ROW_LENGTH),b=U.getParameter(V.UNPACK_IMAGE_HEIGHT),x=U.getParameter(V.UNPACK_SKIP_PIXELS),S=U.getParameter(V.UNPACK_SKIP_ROWS),C=U.getParameter(V.UNPACK_SKIP_IMAGES);U.pixelStorei(V.UNPACK_ROW_LENGTH,h.width),U.pixelStorei(V.UNPACK_IMAGE_HEIGHT,h.height),U.pixelStorei(V.UNPACK_SKIP_PIXELS,l),U.pixelStorei(V.UNPACK_SKIP_ROWS,u),U.pixelStorei(V.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=W.get(e),r=W.get(t),h=W.get(n.__renderTarget),g=W.get(r.__renderTarget);U.bindFramebuffer(V.READ_FRAMEBUFFER,h.__webglFramebuffer),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,W.get(e).__webglTexture,i,d+n),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,W.get(t).__webglTexture,a,m+n)),V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.DEPTH_BUFFER_BIT,V.NEAREST);U.bindFramebuffer(V.READ_FRAMEBUFFER,null),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||W.has(e)){let n=W.get(e),r=W.get(t);U.bindFramebuffer(V.READ_FRAMEBUFFER,te),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,n.__webglTexture,i),T?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,r.__webglTexture,a),i===0?T?V.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):V.copyTexSubImage2D(v,a,f,p,l,u,o,s):V.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,V.COLOR_BUFFER_BIT,V.NEAREST);U.bindFramebuffer(V.READ_FRAMEBUFFER,null),U.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?V.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):V.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):V.texSubImage2D(V.TEXTURE_2D,a,f,p,o,s,g,_,h);U.pixelStorei(V.UNPACK_ROW_LENGTH,y),U.pixelStorei(V.UNPACK_IMAGE_HEIGHT,b),U.pixelStorei(V.UNPACK_SKIP_PIXELS,x),U.pixelStorei(V.UNPACK_SKIP_ROWS,S),U.pixelStorei(V.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&V.generateMipmap(v),U.unbindTexture()},this.initRenderTarget=function(e){W.get(e).__webglFramebuffer===void 0&&G.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?G.setTextureCube(e,0):e.isData3DTexture?G.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?G.setTexture2DArray(e,0):G.setTexture2D(e,0),U.unbindTexture()},this.resetState=function(){re=0,j=0,M=null,U.reset(),Ye.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return mt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=r._getDrawingBufferColorSpace(e),t.unpackColorSpace=r._getUnpackColorSpace()}},ra=Kt({APRON_D0:()=>ia,APRON_D1:()=>aa,BOARD_D:()=>oa,EAVE_D:()=>sa,FACE_D:()=>ca,ROW_S0:()=>la,ROW_S1:()=>96,apron:()=>ba,bay:()=>ma,boardStations:()=>da,eave:()=>va,eavesLamps:()=>Ea,row:()=>ha,segments:()=>fa,slope:()=>ga,soffit:()=>_a,speedBars:()=>Ca,speedBoard:()=>Ta,wallCaps:()=>ya,wallD:()=>pa}),ia=wt.asphalt+.08,aa=wt.garage-.1,oa=wt.asphalt+.55,sa=wt.asphalt+.22,ca=wt.garage,la=-112,ua=32;function da(e){let t=e.pit;return[t.laneStart+16,t.laneEnd-22]}function fa(e,t,n,r){if(t>e)for(let i=e;i<t-.02;i+=n)r(i,Math.min(i+n,t))}function pa(e,t){let n=e.length,r=(t%n+n)%n,i=Math.floor(r/e.ds)%e.n;return!(e.pitWall[i]>0)||e.pitWallH[i]<.72?0:e.pitWall[i]+.21}function ma(e,t){let n=e.length;return(e.boxU(t)%n+n)%n}function ha(e){let t=e.track;return{T:t,id:e.id,at:e.at,mark:e.mark,props:e.props,hi:e.hi,facade:e.facade,put(e,n,r,i,a,o,s,c,l=0){let u=t.at(n,r);e.box(u.x,u.y+i,u.z,a,o,s,t.thetaAt(n),c,l)}}}function ga(e,t,n,r,i,a,o,s,c,l){fa(r,i,12,(r,i)=>{let u=n(r,t.halfAt(r)+a,o),d=n(i,t.halfAt(i)+a,o),f=n(i,t.halfAt(i)+s,c),p=n(r,t.halfAt(r)+s,c);e.quad(u,d,f,p,l)})}function _a(e,t,n,r,i,a,o,s,c,l){fa(r,i,12,(r,i)=>{let u=n(r,t.halfAt(r)+a,o),d=n(i,t.halfAt(i)+a,o),f=n(i,t.halfAt(i)+s,c),p=n(r,t.halfAt(r)+s,c);e.quad(u,p,f,d,l)})}function va(e,t,n,r,i,a,o,s=.32){fa(n,r,12,(n,r)=>{let c=(n+r)/2;e.put(t,c,e.T.halfAt(c)+i,a,.16,s,r-n-.06,o)})}function ya(e,t,n,r,i,a=.32){let o=e.T.pit;fa(o.laneStart+22,o.laneEnd-34,10,(o,s)=>{let c=(o+s)/2,l=pa(e.T,c);l&&e.put(t,c,l,i,a,r,s-o-.1,n,ua)})}function ba(e,t,n=null){let r=e.T.pit,i=.068;fa(r.laneStart+10,r.laneEnd-10,14,(r,a)=>{let o=e.T.halfAt(r),s=e.T.halfAt(a);e.mark.quad(e.at(r,o+ia,i),e.at(a,s+ia,i),e.at(a,s+aa,i),e.at(r,o+aa,i),t),n!=null&&e.mark.quad(e.at(r,o+ia,.07400000000000001),e.at(a,s+ia,.07400000000000001),e.at(a,s+ia+.42,.07400000000000001),e.at(r,o+ia+.42,.07400000000000001),n)})}var xa=15120924,Sa=14474454;function Ca(e,t){for(let n=0;n<4;n++){let r=t-2.4+n*1.02,i=e.T.halfAt(r),a=i+wt.wall+wt.wallThick+.55,o=i+wt.lane+2.95;e.mark.quad(e.at(r,a,.074),e.at(r+.4,a,.074),e.at(r+.4,o,.074),e.at(r,o,.074),n===0?xa:Sa)}}function wa(e,t,n,r,i,a,o){let s=.32,c=.56,l=.065,u=.035,d=o===8?[`t`,`m`,`b`,`l`,`r`]:[`t`,`b`,`l`,`r`];for(let o of d)o===`t`?e.put(t,n,r,i+c/2-l/2,u,l,s,a):o===`m`?e.put(t,n,r,i,u,l,s*.82,a):o===`b`?e.put(t,n,r,i-c/2+l/2,u,l,s,a):o===`l`?e.put(t,n+s/2-l/2,r,i,u,c,l,a):e.put(t,n-s/2+l/2,r,i,u,c,l,a)}function Ta(e,t,n){let r=e.T.halfAt(t)+oa;e.props.surface(n.metal??0,n.rough??.72),e.put(e.props,t,r,.62,.16,1.24,.16,n.post),e.put(e.props,t,r+.06,1.58,.06,1.62,1.28,n.rim),e.put(e.props,t,r-.02,1.58,.05,1.4,1.08,n.plate),e.props.surface(),e.hi&&(wa(e,e.hi,t-.24,r-.09,1.6,n.ink,8),wa(e,e.hi,t+.24,r-.09,1.6,n.ink,0))}function Ea(e,t,n,r,i){fa(t,n,16,(t,n)=>{let a=(t+n)/2,o=e.T.halfAt(a)+sa+1.13;e.put(e.hi,a,o,r,.32,.1,.32,2366486),e.put(e.hi,a,o,r-.12,.18,.08,.18,i)})}var Da=Kt({dressPit:()=>Ma,paintPitLane:()=>Aa}),Oa={highpine:{roof:4074012,soffit:2759700,fascia:4861988,snow:16251903,apron:13687526,lip:15660024,rail:3811356,band:9117214,snowLift:.16,pine:1862456,sign:{post:4074012,rim:1447964,plate:15779914,ink:1316380,metal:0,rough:.74}},larchwood:{roof:12878922,soffit:9067058,fascia:14725226,snow:16054524,apron:14870510,lip:16251903,rail:9067058,band:15122778,snowLift:.06,pine:3050054,sign:{post:12878922,rim:3811868,plate:16177002,ink:2365454,metal:0,rough:.7}}};function ka(e){return Oa[e]||Oa.highpine}function Aa(e){let t=ha(e),n=ka(t.id);ba(t,n.apron,n.lip);for(let e of da(t.T))Ca(t,e)}function ja(e,t,n){let r=e.T.halfAt(t)+ca-1.25;e.put(e.hi,t,r,.45,.16,.9,.16,4864040),e.put(e.hi,t,r,1.55,1.25,1.15,1.25,n),e.put(e.hi,t,r,2.45,.9,1,.9,n),e.put(e.hi,t,r,3.25,.5,.8,.5,n),e.put(e.hi,t,r,.2,1.55,.16,1.55,16251903,32)}function Ma(e){let t=ha(e),n=ka(t.id),r=n.snowLift;t.facade.surface(0,.86),ga(t.facade,t.T,t.at,la,96,ca+1.05,10.12,sa,5.82,n.roof),_a(t.facade,t.T,t.at,la,96,ca+1.05,9.96,sa,5.66,n.soffit),t.facade.surface(),t.props.surface(0,.62),ga(t.props,t.T,t.at,la,96,ca+.75,10.26+r,sa+.42,6.06+r,n.snow),t.props.surface(0,.84),va(t,t.props,la,96,sa,5.62,n.fascia,.38),va(t,t.props,la,96,sa,5.28,n.band,.1),ya(t,t.props,n.rail,.12,.97),t.props.surface(0,.55),ya(t,t.props,n.snow,.07,1.08,.4),t.props.surface();for(let e of da(t.T))Ta(t,e,n.sign);if(!t.hi)t.props.surface(),t.facade.surface();else{Ea(t,la,96,5.15,16769696);for(let e=0;e<9;e++){let r=ma(t.T,e)+8,i=t.T.halfAt(r)+ca+.26;t.put(t.hi,r-.42,i,2.25,.08,1.7,.5,n.fascia),t.put(t.hi,r+.42,i,2.25,.08,1.7,.5,n.band)}for(let e=0;e<10;e++){let r=ma(t.T,e);t.put(t.hi,r,t.T.halfAt(r)+sa+.98,6.42,.26,.2,.85,n.band)}ja(t,-100,n.pine),ja(t,92,n.pine),t.props.surface(),t.facade.surface(),t.hi.surface()}}var Na=2.55,Pa=1.45,Fa=wt.wall-.25-Pa/2;function Ia(e){return{pit:e+Fa,outer:-(e+Na)}}var La=1447964,Ra=9344156,za=1842724,Ba=15845792,Va=14999766,Ha=12851732,Ua=[{low:`tyres`,hi:[`fuel`,`cart`]},{low:`fuel`,hi:[`screen`,`lolly`]},{low:`screen`,hi:[`tyres`,`board`]},{low:`cart`,hi:[`fuel`,`lolly`]},{low:`lolly`,hi:[`tyres`,`screen`]},{low:`board`,hi:[`cart`,`fuel`]},{low:`tyres`,hi:[`screen`,`cart`]},{low:`fuel`,hi:[`lolly`,`board`]},{low:`screen`,hi:[`tyres`,`lolly`]},{low:`cart`,hi:[`fuel`,`board`]}];function Wa(e,t){let n=Math.min(255,Math.round((e>>16&255)*t)),r=Math.min(255,Math.round((e>>8&255)*t)),i=Math.min(255,Math.round((e&255)*t));return n<<16|r<<8|i}function Ga(e,t,n,r,i,a,o,s,c,l){let u=t.at(n,r);e.box(u.x,u.y+i,u.z,a,o,s,c,l)}var Ka={tyres(e,t){for(let n=0;n<4;n++)e(0,0,.22+n*.34,.92,.3,.92,n&1?t:La)},fuel(e,t,n){e(0,0,.42,.62,.84,.62,t),e(0,0,.9,.5,.1,.5,n),e(.05,0,1.45,.12,1.2,.12,Ra),e(-.28,0,1.95,.7,.08,.1,Ra)},screen(e,t,n){e(0,0,.65,.1,1.3,.1,za),e(0,0,1.45,.08,.78,1.25,t),e(0,0,1.45,.05,.52,.95,1054236),e(0,0,1.78,.04,.07,.7,n)},cart(e,t,n){e(0,0,.52,.7,.64,1.05,t),e(0,0,.88,.76,.08,1.12,n),e(0,0,.42,.66,.08,.95,Va),e(-.32,0,.18,.26,.26,.2,La),e(.32,0,.18,.26,.26,.2,La)},lolly(e,t,n){e(0,0,.45,.32,.9,.28,za),e(0,0,1.12,.52,.64,.3,t),e(.26,0,1.15,.14,.5,.16,n),e(-.26,0,1.15,.14,.5,.16,n),e(0,0,1.68,.26,.26,.26,Ba),e(0,0,1.05,.08,1.35,.08,Ra),e(0,0,1.78,.62,.62,.08,Ha),e(0,0,1.78,.36,.36,.05,n)},board(e,t,n){e(0,0,1.1,.08,1.9,1.35,t),e(0,0,1.55,.05,.28,1.2,n),e(0,0,.85,.04,.4,.48,Va),e(-.55,0,.12,.1,.24,.1,za),e(.55,0,.12,.1,.24,.1,za)}};function qa(e,t,n,r,i,a,o,s){let c=Ka[a];if(!c)throw Error(`unknown pit prop `+a);c((a,o,s,c,l,u,d)=>Ga(e,t,n+a,r+o,s,c,l,u,i,d),o,s)}function Ja({props:e,hi:t,track:n,s:r,yaw:i,face:a,hw:o,team:s,index:c,door:l}){let u=s.c1,d=s.c2,f=Wa(u,.86),p=Ua[c%Ua.length];e.surface&&e.surface(),t?.surface&&t.surface();let m=a-.15;Ga(e,n,r,m,1.9,.4,3.8,11.5,i,l),Ga(e,n,r,m-.26,1.85,.1,3.05,10.2,i,f);let h=.85+c%3*.8;Ga(e,n,r,m-.34,h,.06,.3,10.2,i,d),Ga(e,n,r+(c%2==0?-4.4:4.4),m-.34,1.85,.06,2.4,.32,i,d);let g=c%4,_=4.35;g===0?(Ga(e,n,r,m,4.2,.5,.9,11.5,i,u),Ga(e,n,r,m,4.75,.55,.26,11.5,i,d)):g===1?(Ga(e,n,r-3.8,m,_,.5,.95,3.5,i,u),Ga(e,n,r,m,_,.5,.95,3.5,i,d),Ga(e,n,r+3.8,m,_,.5,.95,3.5,i,u)):g===2?(Ga(e,n,r,m,_,.5,.95,11.5,i,d),Ga(e,n,r,m-.08,_,.16,.5,4,i,u)):(Ga(e,n,r,m,_,.5,.95,7.8,i,u),Ga(e,n,r-4.8,m,_,.5,.95,1.7,i,d),Ga(e,n,r+4.8,m,_,.5,.95,1.7,i,d));let v=o+wt.garage-1.85;qa(e,n,r+2.5,v,i,p.low,f,d),t&&(qa(t,n,r-3.2,v,i,p.hi[0],f,d),qa(t,n,r+5.6,v,i,p.hi[1],f,d))}function Ya(e,t,n,r,i){let a=n.length,o=(n.boxU(r)%a+a)%a,s=n.halfAt(o),c=.058,l=(n,r,i,a,o)=>{if(i<n){let e=n;n=i,i=e}if(a<r){let e=r;r=a,a=e}e.quad(t(n,r,c),t(i,r,c),t(i,a,c),t(n,a,c),o)},u=s+wt.box-1.25,d=s+wt.box+1.25;l(o-4.9,u,o+4.9,u+.2,i),l(o-4.9,d-.2,o+4.9,d,i),l(o-4.9,u,o-4.7,d,Va),l(o+4.7,u,o+4.9,d,Va);let f=r%4,p=(u+d)/2;if(f===0)l(o-3.4,p-.14,o+3.4,p+.14,Va);else if(f===1)for(let e of[-2.1,0,2.1])l(o+e-.26,u+.4,o+e+.26,d-.4,e===0?i:Va);else f===2?(l(o-4.4,u+.38,o-2.5,p-.08,i),l(o+2.5,p+.08,o+4.4,d-.38,Va)):(l(o-4,p-.5,o+4,p-.26,Va),l(o-4,p+.26,o+4,p+.5,i))}var Xa=[`tyre`,`tyre`,`tyre`,`tyre`,`jack`,`jack`,`lolly`];function Za(e,t,n){let r=n===`jack`?t:e,i=n===`jack`?e:t,a=n===`lolly`?t:16053492;return de([H(et,0,.45,0,2237741,0,.55,.9,.35),H(et,0,1.15,0,r,0,.7,.8,.4),H(et,.45,1.2,0,i,0,.2,.7,.25),H(et,-.45,1.2,0,i,0,.2,.7,.25),H(et,0,1.85,0,a,0,.5,.45,.5)])}function Qa(e,t){return de([H(et,0,1.4,0,5593702,0,.3,2.8,.3),H(et,0,2.9,0,e,0,1.4,1.4,.1),H(et,0,2.9,.04,t,0,.95,.95,.06),H(et,0,2.9,.08,16053492,0,.55,.55,.04)])}var $a=Kt({apronD:()=>lo,apronSpots:()=>uo,carClears:()=>io,limiterSpots:()=>fo,placeSpots:()=>ho,putBox:()=>mo,railSpot:()=>po,speedBoardSpots:()=>co,speedLimitKmh:()=>ao,withFrame:()=>go}),eo=1.45,to=Pa/2+.2;function no(e,t){let n=e.length,r=(t%n+n)%n;return r>n*.5&&(r-=n),r}function ro(e,t){let n=no(e,t),r=e.pit;return n>=r.entry&&n<=r.laneStart+12||n>=r.laneEnd-12&&n<=r.exit+4}function io(e,t,n,r,i){let a=t-i*.5,o=t+i*.5,s=n-r*.5,c=n+r*.5,l=(e,t,n,r)=>t>n&&e<r;for(let t=0;t<=4;t++){let n=a+(o-a)*(t/4),r=e.halfAt(n),u=r+wt.lane,d=r+wt.box;if(l(s,c,u-eo,u+eo)||l(s,c,d-eo,d+eo)||l(s,c,-r-eo,r+.25)||ro(e,n)&&l(s,c,r+.2,u+eo))return!1;let f=Math.abs(no(e,n)),p=r+Fa;if(f<1.4+i*.5&&l(s,c,p-to,p+to))return!1}return!0}function ao(e){return Math.round(e.pit.speed*3.6/10)*10}var oo={0:[`t`,`b`,`ul`,`ur`,`ll`,`lr`],6:[`t`,`m`,`b`,`ul`,`ll`,`lr`],8:[`t`,`m`,`b`,`ul`,`ur`,`ll`,`lr`]};function so(e,t,n,r){switch(e){case`t`:return{ds:0,dy:n/2-r/2,l:t,h:r};case`m`:return{ds:0,dy:0,l:t*.92,h:r};case`b`:return{ds:0,dy:-(n/2-r/2),l:t,h:r};case`ul`:return{ds:-(t/2-r/2),dy:n/4,l:r,h:n/2};case`ur`:return{ds:t/2-r/2,dy:n/4,l:r,h:n/2};case`ll`:return{ds:-(t/2-r/2),dy:-n/4,l:r,h:n/2};case`lr`:return{ds:t/2-r/2,dy:-n/4,l:r,h:n/2};default:throw Error(`unknown pit-board stroke `+e)}}function co(e,t){let n=ao(e),r=Math.floor(n/10)%10,i=n%10,a=[],o=(n,o)=>{let s=e.halfAt(n)+wt.wall+wt.wallThick+.08,c=(e,t,r,i,c,l,u)=>a.push({mesh:o,s:n+e,d:s+t,y:1.36+r,w:i,h:c,l,col:u});c(0,0,0,.07,.8,1.08,t.board),c(0,.04,.37,.02,.06,1.08,t.rim),c(0,.04,-.37,.02,.06,1.08,t.rim),c(-.51,.04,0,.02,.74,.06,t.rim),c(.51,.04,0,.02,.74,.06,t.rim);let l=(e,n)=>{let r=oo[e]||[`t`,`b`];for(let e of r){let r=so(e,.26,.48,.055);c(n+r.ds,.055,r.dy,.02,r.h,r.l,t.ink)}};l(r,-.18),l(i,.18)};return o(e.pit.laneStart+26,`prop`),o(e.pit.laneEnd-36,`hi`),a}function lo(e,t,n){return e.halfAt(t)+wt.garage-n}function uo(e,t,n){let r=e.halfAt(10);return[{mesh:`facade`,s:10,d:r+wt.box+2.8,y:.07,w:1.4,h:.02,l:148,col:t,paint:!0,skip:32},{mesh:`facade`,s:10,d:r+wt.garage-2.2,y:.07,w:1.6,h:.02,l:148,col:n,paint:!0,skip:32}]}function fo(e,t,n){let r=e.pit.laneStart+22,i=e.halfAt(r)+wt.lane,a=(e,t)=>({mesh:`prop`,s:r+e,d:i,y:.064,w:5.2,h:.012,l:.36,col:t,paint:!0,skip:32});return[a(0,t),a(.72,n)]}function po(e,t){return{mesh:`facade`,s:-1,d:e.halfAt(-1)+wt.wall+wt.wallThick*.5,y:.98,w:.1,h:.12,l:116,col:t}}function mo(e,t){let{s:n,d:r,y:i,w:a,h:o,l:s,col:c,paint:l,skip:u=0,mesh:d}=t;if(!l&&i-o*.5<2.45&&!io(e.track,n,r,a,s))return!1;let f=d===`hi`?e.hi:d===`prop`?e.props:e.facade;if(!f)return!1;let p=e.track.at(n,r);return f.box(p.x,p.y+i,p.z,a,o,s,e.yaw,c,u),!0}function ho(e,t){for(let n of t)mo(e,n)}function go(e){if(e.LB&&e.Lp)return e;let t=e.track,n=e.yaw,r=e.face,i=t.at(-10,r+9),a=t.at(-10,r),o=Math.hypot(a.x-i.x,a.z-i.z)||1,s=(a.x-i.x)/o,c=(a.z-i.z)/o,l=Math.sin(n),u=Math.cos(n),d=(e,t,n)=>[i.x+s*e+l*n,i.y+t,i.z+c*e+u*n],f=(e,t,r,i,a,o,s,c,l)=>{let u=d(t,r,i);e.box(u[0],u[1],u[2],a,o,s,n,c,l)};return{...e,Lp:d,LB:f}}var _o=[{name:`Ember Works`,tag:`EMB`,c1:15222570,c2:16765514},{name:`Tidewater Speed`,tag:`TDW`,c1:1937361,c2:16777215},{name:`Quartz Engineering`,tag:`QRZ`,c1:11036912,c2:2763328},{name:`Halcyon Motorsport`,tag:`HLC`,c1:15909424,c2:2236962},{name:`Nimbus Racing`,tag:`NMB`,c1:15263984,c2:3368652},{name:`Copperhead Works`,tag:`CPR`,c1:13201966,c2:1776411},{name:`Zephyr Dynamics`,tag:`ZPH`,c1:3720330,c2:15790320},{name:`Obsidian Racing`,tag:`OBS`,c1:2763318,c2:15747724},{name:`Lumen Speed Co.`,tag:`LMN`,c1:15755936,c2:16773792},{name:`Verdant Works`,tag:`VRD`,c1:3050301,c2:12576842}],vo=Kt({bayList:()=>yo,gapFs:()=>bo});function yo(e){let t=e.track,n=e.yaw,r=t.at(-10,e.face+9),i=Math.sin(n),a=Math.cos(n);return _o.map((n,o)=>{let s=t.boxU(o),c=t.at(s,e.face);return{team:n,index:o,s,f:(c.x-r.x)*i+(c.z-r.z)*a}})}function bo(e){let t=yo(e).map(e=>e.f).sort((e,t)=>e-t),n=[];for(let e=0;e+1<t.length;e++)n.push((t[e]+t[e+1])/2);return n.unshift(t[0]-8),n.push(t[t.length-1]+8),n}var xo=Kt({capitalSpots:()=>Ao,dressPit:()=>Io}),So=16052454,Co=16447472,wo=2896960,To=2375788,Eo=14181004,Do=15252556,Oo=[To,Co,Eo,Do,2911050,9056328],ko={board:So,ink:To,rim:Do};function Ao(e){return[po(e,13616820),...co(e,ko),...fo(e,Do,To)]}function jo(e){for(let t of bo(e))e.LB(e.facade,10.02,2.35,t,.62,4.3,.62,So),e.LB(e.hi,10.02,4.62,t,.86,.22,.86,Co);e.LB(e.facade,10.02,4.78,0,.78,.32,204,Co),e.LB(e.facade,10.02,4.96,0,.5,.08,204,Do)}function Mo(e){e.LB(e.facade,3.6,10.52,56,7.4,1.2,9.2,So),e.LB(e.facade,3.6,11.32,56,4.6,.5,5.6,Co),e.LB(e.facade,3.6,11.72,56,2,.32,2.4,Eo)}function No(e){for(let[t,n]of[-86,-64,36,58,80,100].entries())e.LB(e.facade,2.2,12.1,n,.12,4.4,.12,wo),e.LB(e.facade,2.28,13.55,n+.95,.05,1.15,1.7,Oo[t%Oo.length])}function Po(e){for(let t of bo(e))e.LB(e.hi,10.85,.42,t,.62,.55,.62,So),e.LB(e.hi,10.85,.95,t,.48,.55,.48,16165062)}function Fo(e,t,n){let r=9.6,i=3.5,a=11.1;e.LB(e.hi,r,i/2,t-a/2,.1,i,.12,n),e.LB(e.hi,r,i/2,t+a/2,.1,i,.12,n),e.LB(e.hi,r,3.52,t,.1,.12,a,n)}function Io(e){e=go(e),e.facade.surface(),e.hi.surface(),e.props.surface(),ho(e,Ao(e.track)),jo(e),Mo(e),e.LB(e.facade,11.8,4.5,0,.1,.1,204,To),e.LB(e.hi,11.9,4.68,0,.06,.06,204,Eo);for(let t of yo(e))Fo(e,t.f,t.index%2?To:Eo);e.id===`petalstone`?Po(e):No(e)}var Lo=Kt({dressPit:()=>Ko,paintPitLane:()=>Uo}),Ro={citadel:{lip:12963028,stripe:9251362,apron:9341570,lipStain:6051922},millpond:{lip:16250094,stripe:3107663,apron:10727072,lipStain:7178868},torii:{lip:13777708,stripe:1708558,apron:12892328,lipStain:9060408}},zo={post:10133931,rim:12851732,plate:16052714,ink:1316380,metal:.55,rough:.38},Bo=14146530,Vo=16770984;function Ho(e){return Ro[e]||Ro.citadel}function Uo(e){let t=ha(e),n=Ho(t.id);ba(t,n.apron,n.lipStain);for(let e of da(t.T))Ca(t,e)}function Wo(e,t){let n=pa(e.T,t);if(!n)return;let r=e.T.halfAt(t)+wt.garage-.85,i=(n+r)/2;e.props.surface(.62,.34),e.put(e.hi,t,n,3.3,.2,4.7,.2,Bo),e.put(e.hi,t,r,2.85,.24,5.7,.24,3817544),e.put(e.hi,t,i,5.55,r-n,.16,.28,Bo),e.props.surface();let a=e.T.halfAt(t);e.put(e.hi,t,a+wt.lane,5.34,.5,.12,.26,Vo),e.put(e.hi,t,a+wt.box,5.34,.5,.12,.26,Vo)}function Go(e,t){let n=e.T.halfAt(t),r=n+ca-1.45,i=n+ca-.15,a=(r+i)/2,o=i-r+.35;e.put(e.hi,t,r,2.15,.2,4.3,.2,13777708),e.put(e.hi,t,i,2.15,.2,4.3,.2,13777708),e.put(e.hi,t,a,4.12,o,.26,.34,1708558),e.put(e.hi,t,a,4.48,o+.3,.14,.46,13777708)}function Ko(e){let t=ha(e),n=Ho(t.id);t.props.surface(.7,.32),va(t,t.props,la,96,sa+.06,5.28,n.lip,.3),t.props.surface(),t.props.surface(.65,.36),ya(t,t.props,14015459,.1,.96),t.props.surface(),ya(t,t.props,n.stripe,.04,1.05,.36);for(let e of da(t.T))Ta(t,e,zo);if(t.id===`citadel`)for(let e of[-114,94]){let n=t.T.halfAt(e)+ca+.2;t.put(t.facade,e,n,3.15,.55,6.3,1.25,8222572),t.put(t.facade,e,n+.15,6.4,.75,.4,1.55,6051406)}if(!t.hi)t.props.surface(),t.facade.surface();else{for(let e of[-52,28,76])Wo(t,e);Ea(t,la,96,4.85,Vo);for(let e=0;e<_o.length;e++){let n=ma(t.T,e),r=pa(t.T,n);if(!r)continue;let i=_o[e];t.put(t.hi,n,r+.24,1.45,.07,.58,1.9,i.c1),t.put(t.hi,n,r+.28,1.64,.035,.14,1.55,i.c2);let a=t.T.halfAt(n)+ca-.75;t.put(t.hi,n,a,.48,.42,.96,2.2,2895928),t.put(t.hi,n+.7,a-.05,1.05,.28,.22,.45,i.c1)}t.id===`millpond`&&fa(-80,80,16,e=>{let n=e+8;if(Math.abs(n)<8)return;let r=t.T.halfAt(n)+wt.asphalt+.35;t.put(t.hi,n,r,.55,.14,1.1,.14,16250094),t.put(t.hi,n,r,.95,.18,.1,.18,3107663)}),t.id===`torii`&&(Go(t,-96),Go(t,100),va(t,t.hi,la,96,sa+.2,5.52,1708558,.1)),t.props.surface(),t.facade.surface(),t.hi.surface()}}var qo=Kt({coastalSpots:()=>as,dressPit:()=>ss}),Jo=1732270,Yo=16250094,Xo=12868154,Zo=11028528,Qo=6968132,$o=12888194,es=14272420,ts=14834210,ns={board:16054267,ink:1323598,rim:12851732};function rs(e){let t=[],n=(e,n,r,i,a,o,s)=>t.push({mesh:`hi`,s:e,d:n,y:r,w:i,h:a,l:o,col:s});for(let t=0;t<10;t++){let r=e.pit.boxStart+t*e.pit.boxStep+(t%2?1.2:-1.2),i=lo(e,r,.8),a=t%4;a===0?(n(r,i,.5,.26,1,.26,Yo),n(r,i,.78,.32,.12,.32,Jo),n(r,i-.2,.82,.06,.06,.5,$o)):a===1?(n(r,i,.55,.14,1.1,.14,Qo),n(r,i,1.32,.08,.1,.48,16054267),n(r,i,.98,.08,.1,.48,ts),n(r-.19,i,1.15,.08,.34,.1,16054267),n(r+.19,i,1.15,.08,.34,.1,ts)):a===2?(n(r,i,.28,.7,.5,.55,9070664),n(r,i,.58,.62,.1,.48,7229496),n(r,i,.78,.28,.28,.28,Jo)):(n(r,i,.1,.72,.16,.72,$o),n(r,i,.24,.52,.14,.52,11569762),n(r,i,.36,.34,.12,.34,9332804))}return t}function is(e,t){if(t!==`tidewall`)return[];let n=[];for(let t=0;t<9;t++){let r=e.pit.boxStart+t*e.pit.boxStep+8,i=lo(e,r,2.6);n.push({mesh:`hi`,s:r,d:i,y:.32,w:.42,h:.42,l:.42,col:ts}),n.push({mesh:`hi`,s:r,d:i,y:.32,w:.18,h:.18,l:.18,col:Yo})}return n}function as(e,t){return[...uo(e,es,15194040),...fo(e,Yo,13777458),po(e,Yo),...co(e,ns),...rs(e),...is(e,t)]}function os(e){let t=(t,n,r)=>e.Lp(t,n,r),n=t(9.05,6.7,-104),r=t(9.05,6.7,104),i=t(6.4,7.55,104),a=t(6.4,7.55,-104);e.facade.quad(n,r,i,a,Xo),e.facade.quad(n,a,i,r,Zo),e.LB(e.facade,9.15,6.82,0,.22,.26,208,Yo)}function ss(e){e=go(e),e.facade.surface(),e.hi.surface(),e.props.surface(),ho(e,as(e.track,e.id)),os(e),e.LB(e.facade,9.7,.28,0,.32,.28,200,Qo),e.LB(e.facade,9.95,.58,0,.08,.08,200,$o);for(let t=0,n=-90;n<=90.1;n+=6,t++)e.LB(e.hi,11.64,4.46,n+3,.1,.4,5.5,t%2?Yo:Jo);for(let t=-96;t<=96.1;t+=6)e.LB(e.hi,8.55,7.02,t,.55,.14,.7,cs(t));for(let t=-56;t<=56.1;t+=16)e.LB(e.hi,6.24,8.1,t-.7,.06,1.35,.22,Jo),e.LB(e.hi,6.24,8.1,t+.7,.06,1.35,.22,Jo);ls(e)}function cs(e){return Math.round(e/6)%3==0?Zo:Xo}function ls(e){let t=e.id;if(t===`coastal`)e.LB(e.hi,2.2,10.9,30,.8,1.7,.8,Yo),e.LB(e.hi,2.2,11.85,30,.98,.24,.98,11805464),e.LB(e.hi,2.2,12.2,30,.58,.48,.58,Yo),e.LB(e.hi,2.2,12.55,30,.74,.18,.74,11805464),e.LB(e.hi,2.2,12.78,30,.14,.28,.14,1842722);else if(t===`corniche`){for(let t=-84;t<=84.1;t+=12)e.LB(e.hi,8.55,7.4,t,.38,.9,.38,14997700);e.LB(e.hi,8.55,7.9,0,.28,.16,168,14997700)}else t===`tidewall`&&e.LB(e.hi,11.72,4.95,0,.08,.12,190,Jo)}var us=Kt({desertSpots:()=>ys,dressPit:()=>Ss}),ds=14135418,fs=9060400,ps=6971992,ms=2761756,hs=16773320,gs=1740960,_s=15253616,vs={board:ms,ink:hs,rim:_s};function ys(e){return[po(e,fs),...co(e,vs),...fo(e,_s,hs)]}function bs(e){let t=bo(e).filter(e=>Math.abs(e)>22),n=[...new Set([t[0],t[Math.floor(t.length/3)],t[Math.floor(2*t.length/3)],t[t.length-1]].filter(e=>e!=null))].sort((e,t)=>e-t),r=10.35;for(let t of n)e.LB(e.facade,r,5.46,t,.72,.2,.72,ps),e.LB(e.facade,r,8.55,t,.32,6.2,.32,ps),e.LB(e.facade,10.77,11.32,t,1.45,.3,.85,hs);for(let t=0;t+1<n.length;t++){let i=n[t]<-22&&n[t+1]>22?[[n[t],-24],[24,n[t+1]]]:[[n[t],n[t+1]]];for(let[t,n]of i){if(n-t<6)continue;let i=(t+n)/2,a=n-t;e.LB(e.facade,r,11.52,i,.4,.26,a,ps),e.LB(e.facade,r,8.15,i,.2,.14,a,ps),e.LB(e.hi,r,9.85,i,.1,.08,a,12890256)}}}function xs(e,t,n){let r=9.6,i=3.5,a=11.1;e.LB(e.hi,r,i/2,t-a/2,.1,i,.12,n),e.LB(e.hi,r,i/2,t+a/2,.1,i,.12,n),e.LB(e.hi,r,3.52,t,.1,.12,a,n)}function Ss(e){e=go(e),e.facade.surface(),e.hi.surface(),e.props.surface(),ho(e,ys(e.track)),bs(e),e.LB(e.facade,11.8,4.5,0,.12,.1,204,ds);for(let t of yo(e))xs(e,t.f,ms),e.LB(e.hi,9.72,3.72,t.f,.12,.16,10.6,_s),e.LB(e.hi,9.15,5.55,t.f,.08,.7,6.4,3812386);if(e.id===`mesaswitch`)e.LB(e.facade,9.55,1.45,0,.16,2.3,196,fs),e.LB(e.facade,9.62,2.7,0,.1,.16,196,ds);else if(e.id===`oasisstrip`){e.LB(e.facade,10.55,.22,0,.55,.16,170,gs),e.LB(e.facade,10.55,.34,0,.7,.08,172,ds);for(let t of yo(e))e.LB(e.hi,11.15,3.7,t.f,.5,.55,.5,_s)}else e.LB(e.facade,9.55,2.55,0,.1,.22,180,_s)}var Cs=Kt({dressPit:()=>zs,fiestaSpots:()=>Is}),ws=15324080,Ts=16765471,Es=15218319,Ds=1487784,Os=16751135,ks=8015044,As=16773328,js=12872264,Ms=[Es,Os,Ds,Ts,ks,As],Ns={board:16773328,ink:1732270,rim:15218319};function Ps(e){let t=[],n=(e,n,r,i,a,o,s)=>t.push({mesh:`hi`,s:e,d:n,y:r,w:i,h:a,l:o,col:s});for(let t=0;t<10;t++){let r=e.pit.boxStart+t*e.pit.boxStep+(t%2?1.15:-1.15),i=lo(e,r,.85),a=Ms[t%Ms.length];n(r,i,.28,.7,.48,.48,js),n(r,i,.62,.55,.28,.4,a),n(r+.16,i,.78,.28,.22,.28,Ts),n(r-.14,i+.08,.7,.22,.2,.22,3836468)}return t}function Fs(e){let t=e.pit.boxStart+4*e.pit.boxStep,n=lo(e,t,2.2),r=[],i=(e,i,a,o,s,c)=>r.push({mesh:`hi`,s:t+e,d:n,y:i,w:a,h:o,l:s,col:c});i(0,3.25,.55,.7,.42,Es),i(0,3.65,.28,.22,.28,Ts);for(let e=0;e<5;e++)i((e-2)*.14,2.75,.1,.28,.1,Ms[e]);return r}function Is(e,t){return[...uo(e,14131322,15189146),...fo(e,Ts,Es),po(e,Ds),...co(e,Ns),...Ps(e),...t===`pinatapass`?Fs(e):[]]}function Ls(e,t,n,r,i,a,o,s){let c=t.at(n-o/2,r),l=t.at(n+o/2,r),u=[c.x,c.y+i,c.z],d=[l.x,l.y+i,l.z],f=[l.x,l.y+i-a,l.z],p=[c.x,c.y+i-a,c.z];e.quad(u,d,f,p,s),e.quad(u,p,f,d,s)}function Rs(e,t,n,r,i,a){let o=e.track;for(let e=-78,s=0;e<=92;e+=i,s++){let c=o.halfAt(e)+a;Ls(t,o,e,c,n,r,Math.min(1.15,i*.72),Ms[s%Ms.length])}}function zs(e){e=go(e),e.facade.surface(),e.hi.surface(),e.props.surface(),ho(e,Is(e.track,e.id)),e.LB(e.facade,11.35,5.02,0,.08,.06,176,4863016),Rs(e,e.facade,4.55,.85,3.5,wt.garage-2.35),e.LB(e.facade,9.45,.78,0,.16,.22,204,Ds),e.LB(e.facade,8.9,6.78,0,.35,.16,200,Ts);let t=0;for(let n=-96;n<=96.1;n+=8,t++){if(e.id===`zocalo`&&Math.abs(n)<3)continue;let r=t%2?.72:.4,i=t%2?Ds:ws;e.LB(e.hi,8.35,6.72+r/2,n,.5,r,1.2,i)}if(e.id===`pinatapass`)Rs(e,e.hi,3.85,.55,2.6,wt.garage-2.05);else if(e.id===`elsol`)e.LB(e.hi,9.24,11.05,0,.1,2.05,2.05,Ts),e.LB(e.hi,9.32,11.05,0,.06,1.05,1.05,Os);else if(e.id===`zocalo`){e.LB(e.hi,7.55,7.6,-1.35,.32,1.75,.32,As),e.LB(e.hi,7.55,7.6,1.35,.32,1.75,.32,As),e.LB(e.hi,7.55,8.55,0,.36,.26,3.3,Ds),e.LB(e.hi,7.7,7.95,0,.28,.4,.4,Ts);for(let t=-80;t<=80.1;t+=8)e.LB(e.hi,9.72,.84,t,.08,.16,.7,t%16?Ts:Ds)}}var Bs=Kt({dressPit:()=>Ws,paintPitLane:()=>Us}),Vs={dripwood:{roof:1848102,soffit:2366486,fascia:3812386,band:2902576,apron:4866102,lip:2761756,rail:4075042,sign:{post:3812386,rim:1979176,plate:15195332,ink:1709070,metal:0,rough:.84}},ardenne:{roof:7030322,soffit:3811870,fascia:9069124,band:8016704,apron:6969412,lip:6045744,rail:5914672,sign:{post:7030322,rim:3811870,plate:15786692,ink:2759700,metal:0,rough:.8}},mosshollow:{roof:2771508,soffit:1977378,fascia:13812900,band:4025146,apron:5923920,lip:6982232,rail:13351058,sign:{post:13812900,rim:2771508,plate:15986660,ink:1844248,metal:0,rough:.78}}};function Hs(e){return Vs[e]||Vs.dripwood}function Us(e){let t=ha(e),n=Hs(t.id);ba(t,n.apron,n.lip);for(let e of da(t.T))Ca(t,e)}function Ws(e){let t=ha(e),n=Hs(t.id);t.facade.surface(0,.88),ga(t.facade,t.T,t.at,la,96,ca+.05,6.72,sa,5.58,n.roof),_a(t.facade,t.T,t.at,la,96,ca+.05,6.56,sa,5.42,n.soffit),t.facade.surface(),t.props.surface(0,.84),va(t,t.props,la,96,sa,5.4,n.fascia,.34),va(t,t.props,la,96,ca+.22,3.92,n.band,.14),ya(t,t.props,n.rail,.14,.98),t.props.surface();for(let e of da(t.T))Ta(t,e,n.sign);if(!t.hi)t.props.surface(),t.facade.surface();else{Ea(t,la,96,5.05,16765066),fa(la,96,8,(e,r)=>{let i=(e+r)/2;t.put(t.hi,i,t.T.halfAt(i)+sa+.48,5.22,.1,.42,.16,n.fascia)});for(let e=0;e<9;e++){let r=ma(t.T,e)+8,i=t.T.halfAt(r)+ca+.28;t.put(t.hi,r,i,2,.1,3.4,1.05,e%2?n.roof:n.fascia)}if(t.id===`ardenne`){let e=t.T.halfAt(-88)+ca+1.45;t.put(t.hi,-88,e,8.35,1.05,3.5,1.05,6968136),t.put(t.hi,-88,e,10.25,1.3,.32,1.3,3812386)}if(t.id===`mosshollow`){let e=t.T.pit;fa(e.laneStart+26,e.laneEnd-36,12,(e,n)=>{let r=(e+n)/2,i=pa(t.T,r);i&&t.put(t.hi,r,i,1.5,.16,1.2,.16,15129798)})}if(t.id===`dripwood`)for(let e of[-100,90]){let n=t.T.halfAt(e)+ca-1.15;t.put(t.hi,e,n,.28,.7,.28,1.4,3820082),t.put(t.hi,e,n,.62,.9,.4,1.15,2767400)}t.props.surface(),t.facade.surface(),t.hi.surface()}}var Gs=Kt({dressPit:()=>rc,neonSpots:()=>$s}),Ks=16722902,qs=2617599,Js=16769354,Ys=11992892,Xs=16726570,Zs=[Ks,qs,Js,Ys,Xs],Qs={board:790552,ink:qs,rim:Ks};function $s(e){return[po(e,1053724),...co(e,Qs),...fo(e,Js,qs)]}function ec(e){let t=6.4;e.LB(e.facade,t,11.5,-58,5.2,3.1,14,1181716),e.LB(e.facade,t,13.35,-58,2.8,.65,6.4,1706520),e.LB(e.hi,t,13.05,-58,5.5,.12,14.4,Ks),e.LB(e.hi,t,13.75,-58,3.1,.1,6.8,qs),e.LB(e.hi,9.100000000000001,11.6,-58,.1,2.6,14.2,Js);for(let t=-5.6;t<=5.61;t+=1.4)e.LB(e.hi,9.05,10.4,-58+t,.2,.2,.2,(t+5.6)/1.4%2<1?Js:Ks)}function tc(e){e.LB(e.facade,11.15,4.55,0,.16,.22,200,3811874);for(let t of yo(e))e.LB(e.hi,11.2,4.15,t.f,.08,.55,.08,2760984),e.LB(e.hi,11.2,3.55,t.f,.62,.72,.62,t.index%2?Xs:Js),e.LB(e.hi,11.2,3.95,t.f,.28,.1,.28,Js)}function nc(e,t,n){let r=9.6,i=3.5,a=11.1;e.LB(e.hi,r,i/2,t-a/2,.1,i,.12,n),e.LB(e.hi,r,i/2,t+a/2,.1,i,.12,n),e.LB(e.hi,r,3.52,t,.1,.12,a,n)}function rc(e){e=go(e),e.facade.surface(),e.hi.surface(),e.props.surface(),ho(e,$s(e.track)),e.LB(e.facade,11.8,4.48,0,.08,.08,204,qs),e.LB(e.hi,11.86,4.66,0,.06,.06,204,Ks);for(let t of yo(e))nc(e,t.f,Zs[t.index%Zs.length]);bo(e).forEach((t,n)=>{let r=yo(e)[n%10].team;e.LB(e.hi,9.7,3.3,t,.12,2.4,.28,r.c1),e.LB(e.hi,9.78,4.2,t,.06,.35,.22,Zs[n%Zs.length])});for(let t=-96;t<=96.1;t+=6)e.LB(e.hi,11.9,4.48,t,.14,.14,.14,t/6%2?Js:qs);e.id===`lanternrow`?tc(e):ec(e)}var ic=Kt({dressPit:()=>vc,orchardSpots:()=>gc}),ac=11024936,oc=15919316,sc=4864048,cc=14199884,lc=12883514,uc=14162964,dc=15776810,fc=15759380,pc=12887146,mc={board:15985366,ink:6955544,rim:11024936};function hc(e,t){let n=[],r=(e,t,r,i,a,o,s,c)=>n.push({mesh:e,s:t,d:r,y:i,w:a,h:o,l:s,col:c});for(let t=0;t<10;t++){let n=e.pit.boxStart+t*e.pit.boxStep,i=n-1.15,a=lo(e,i,.85),o=t%2?cc:lc;r(`prop`,n+4.05,lo(e,n,2.4),.46,.85,.7,1.15,o);let s=t%3;s===0?(r(`hi`,i,a,.32,.7,.48,.55,9070660),r(`hi`,i,a,.66,.22,.22,.22,uc),r(`hi`,i+.18,a,.64,.18,.18,.18,dc),r(`hi`,i-.16,a+.12,.62,.16,.16,.16,uc)):s===1?(r(`hi`,i,a,.28,.55,.42,.55,fc),r(`hi`,i+.28,a+.05,.2,.4,.32,.4,14705164),r(`hi`,i,a,.52,.08,.16,.08,3828264)):(r(`hi`,i,a,.4,.62,.7,.62,8018490),r(`hi`,i,a,.8,.7,.1,.7,oc))}if(t===`cider`){let t=e.pit.boxStart+4,n=lo(e,t,.75);r(`hi`,t,n,.45,.7,.85,.7,6963248),r(`hi`,t,n,1,.85,.22,.85,9067064),r(`hi`,t+.55,n,.55,.5,.7,.5,12887146),r(`hi`,t,n,1.35,.12,.55,.12,sc)}else if(t===`haywire`)for(let t of[-68,88]){let n=lo(e,t,2.2);r(`hi`,t,n,.46,.9,.7,1.2,cc),r(`hi`,t,n,1.12,.75,.65,1,lc)}return n}function gc(e,t){return[...uo(e,pc,13939322),...fo(e,oc,ac),po(e,oc),...co(e,mc),...hc(e,t)]}function _c(e,t){let n=lo(e.track,t,.45),r=(t,r,i,a)=>{let o=i-t,s=a-r,c=Math.hypot(o,s)||1,l=-s/c*.13,u=o/c*.13,d=(t,r)=>{let i=e.track.at(t,n);return[i.x,i.y+r,i.z]},f=d(t+l,r+u),p=d(i+l,a+u),m=d(i-l,a-u),h=d(t-l,r-u);e.hi.quad(f,p,m,h,oc),e.hi.quad(f,h,m,p,oc)};r(t-1.7,.75,t+1.7,3.2),r(t-1.7,3.2,t+1.7,.75)}function vc(e){e=go(e),e.facade.surface(),e.hi.surface(),e.props.surface(),ho(e,gc(e.track,e.id));let t=(t,n,r)=>e.Lp(t,n,r),n=t(9.1,6.68,-104),r=t(9.1,6.68,104),i=t(6.35,7.6,104),a=t(6.35,7.6,-104);e.facade.quad(n,r,i,a,sc),e.facade.quad(n,a,i,r,3812388),e.LB(e.facade,9.28,5.55,0,.14,.22,206,oc),e.LB(e.facade,9.28,1.05,0,.12,.18,206,oc),e.LB(e.facade,9.28,3.2,-104,.16,5.4,.22,oc),e.LB(e.facade,9.28,3.2,104,.16,5.4,.22,oc),e.LB(e.facade,1.2,11.25,38,2.3,2.5,2.3,oc),e.LB(e.facade,1.2,12.65,38,3,.4,3,sc),e.LB(e.facade,1.2,13,38,1.15,.32,1.15,ac),e.LB(e.facade,1.55,11.4,38,.08,.85,.7,10406116);for(let t=0;t<10;t++){let n=e.track.pit.boxStart+t*e.track.pit.boxStep;_c(e,n)}e.id===`haywire`?(e.LB(e.hi,-2.2,11.3,96,2.3,2.6,2.3,15196112),e.LB(e.hi,-2.2,12.75,96,2.6,.32,2.6,ac),e.LB(e.hi,-2.2,13.1,96,1.15,.4,1.15,ac)):e.id===`cider`&&e.LB(e.hi,7.4,7.15,-48,.35,.7,6.5,oc)}var yc=Kt({dressPit:()=>Mc,spaceportSpots:()=>Ec}),bc=15229484,xc=1777720,Sc=16052714,Cc=9080988,wc=12731180,Tc={board:xc,ink:bc,rim:16773320};function Ec(e){return[po(e,Cc),...co(e,Tc),...fo(e,bc,16773320)]}function Dc(e){e.LB(e.facade,11.8,4.56,0,.12,.12,204,bc);for(let t=-100;t<=100.1;t+=8)e.LB(e.hi,11.88,4.56,t,.08,.14,3.3,xc)}function Oc(e){for(let t=-96;t<=96.1;t+=16)Math.abs(t)<26||(e.LB(e.hi,1.2,10.25,t,11.5,.28,.4,Sc),e.LB(e.hi,1.2,10.6,t,7.4,.24,.4,14210768),e.LB(e.hi,1.2,10.88,t,4,.2,.4,Cc))}function kc(e){let t=10.35;for(let[n,r]of[[-1.15,-1.15],[1.15,-1.15],[-1.15,1.15],[1.15,1.15]])e.LB(e.facade,t+n*.12,9.7,64+r,.28,8.7,.28,wc);for(let n of[6.6,9.4,12.6])e.LB(e.facade,t,n,64,2.6,.2,.2,wc),e.LB(e.facade,t,n,64,.2,.2,2.6,wc);e.LB(e.facade,11.75,13.85,64,2.2,.26,.32,Sc),e.LB(e.facade,12.55,13.4,64,.32,.7,.32,bc)}function Ac(e){e.LB(e.facade,7.4,6.15,-40,2.4,.45,.35,Sc),e.LB(e.facade,8.3,6.55,-40,1.5,.28,.28,3818104),e.LB(e.facade,8.9,6.9,-40,.7,.18,.22,bc);let t=3.2;for(let n=0;n<8;n++){let r=n/8*Math.PI*2;e.LB(e.hi,2.4+Math.cos(r)*t*.35,12.2+Math.sin(r)*t,-48,.35,.7,1.5,n%2?Sc:Cc)}}function jc(e,t,n){let r=9.6,i=3.5,a=11.1;e.LB(e.hi,r,i/2,t-a/2,.1,i,.12,n),e.LB(e.hi,r,i/2,t+a/2,.1,i,.12,n),e.LB(e.hi,r,3.52,t,.1,.12,a,n)}function Mc(e){e=go(e),e.facade.surface(),e.hi.surface(),e.props.surface(),ho(e,Ec(e.track)),Dc(e),Oc(e);for(let t of yo(e))e.LB(e.facade,9.7,3.82,t.f,.14,.26,11.2,bc),jc(e,t.f,xc),e.LB(e.hi,9.72,1.15,t.f,.08,.18,8.4,t.index%2?bc:16773320);e.id===`orbitdelta`?Ac(e):kc(e)}var Nc=[16751135,15218319,1487784,16765471,8015044,16183266],Pc=[16747530,16754703,16083456,16761372];function Fc(e){let t=[];if(!e.bank)return t;for(let n=0,r=-1;n<=e.n;n++){let i=n<e.n&&Math.abs(e.bank[n])>.02;i&&r<0&&(r=n),!i&&r>=0&&(t.push([r,n-1]),r=-1)}return t}function Ic(e){let{T:t,S:n,group:r,keep:i,std:o,addMesh:c,stand:l,sectorize:u}=e,d=t.n,f=we((t.seed??7)*41+3),p=(e,n)=>n>0?t.leftWall[e]:t.rightWall[e];for(let[e,n]of Fc(t)){let r=t.bank[e+n>>1]>0?1:-1;for(let[i,a,o,s]of[[r,27,24,6],[-r,56,20,4]])for(let c=e*t.ds+8;c<=n*t.ds-4;c+=a){let e=Math.floor(c/t.ds)%d;for(let n of i===r?[6.5,9,13,19]:[6.5,9]){let a=i*(p(e,i)+n),u=i===r?t.yAt(c)+t.liftAt(e,i*p(e,i))*.78:null;if(l(c,a,o,s,i,u))break}}}{let e=[];for(let n=0;n<d;n++)for(let r of[1,-1]){if(r>0&&t.pitTaper[n]>.02)continue;let i=!!t.bank&&t.bank[n]*r>.02;if(!((r>0?t.runL[n]:t.runR[n])<4||!i&&(n+(r>0?9:0))%34>=15))for(let a=0,o=i?11:6;a<o;a++){let a=(f()-.5)*t.ds,o=f(),s=r*(p(n,r)-.25-o*(i?2.1:1.4)),c=.55+(1-o)*.55+f()*.25;e.push([t.px[n]+t.nx[n]*s+t.tx[n]*a,t.py[n]+t.liftAt(n,s)+.05+(1-o)*.28,t.pz[n]+t.nz[n]*s+t.tz[n]*a,c,Math.floor(f()*Pc.length)])}}let n=i(new Ne(.34,0).scale(1,.72,1)),a=new fe,s=new y,c=new z,l=new z,m=new z(0,1,0),h=new Y,g=i(o({roughness:.95,emissive:5907456}));for(let t of u(e,220,120,e=>[e[0],e[2]])){let e=new G(n,g,t.length);t.forEach(([t,n,r,i,o],u)=>{e.setMatrixAt(u,a.compose(c.set(t,n,r),s.setFromAxisAngle(m,u),l.setScalar(i))),e.setColorAt(u,h.setHex(Pc[o]))}),e.name=`marigolds`,e.computeBoundingSphere(),e.receiveShadow=!0,r.add(e)}}{let e=new ut,n=[38,96,205,290];for(let e=t.length*.27;e<t.length*.56;e+=85)n.push(e);for(let[e,r]of Fc(t))n.push(e*t.ds-12,r*t.ds+14);n.push(t.length-150,t.length-60);for(let r of n){let n=Math.floor((r%t.length+t.length)%t.length/t.ds)%d;if(t.bank&&Math.abs(t.bank[n])>.06)continue;let i=t.pitTaper[n]>.5,a=i?t.half[n]+wt.garage+20:t.leftWall[n]+.9,o=-(t.rightWall[n]+.9),s=t.at(r,a),c=t.at(r,o),l=t.yAt(r)+Math.max(s.y,c.y)-t.yAt(r)+11+(i?8:0);for(let r of[s,c])e.box(r.x,(r.y-1+l)/2,r.z,.28,l-r.y+1,.28,t.theta[n],6965814);for(let[r,i]of[[0,1.7],[.9,2.4]]){let u=Math.max(10,Math.round((a-o)/1.15)),d=e=>[s.x+(c.x-s.x)*e+t.tx[n]*r,l-.1-r*.5-i*4*e*(1-e),s.z+(c.z-s.z)*e+t.tz[n]*r];for(let t=0;t<u;t++){let n=d(t/u),i=d((t+1)/u),a=d((t+.5)/u);e.quad(n,i,[i[0],i[1]-.07,i[2]],[n[0],n[1]-.07,n[2]],4864560),e.quad(d((t+.12)/u),d((t+.88)/u),[d((t+.88)/u)[0],a[1]-.95,d((t+.88)/u)[2]],[d((t+.12)/u)[0],a[1]-.95,d((t+.12)/u)[2]],Nc[(t+(r?3:0))%Nc.length])}}}c(e,i(new Tt({vertexColors:!0,side:2,color:14209224})),`bunting`)}let m=[];{let e=0,n=0;for(let r=0;r<d;r++)e+=t.px[r],n+=t.pz[r];e/=d,n/=d;let a=[[.9,-7.2],[3.6,-4.8],[5.9,-1.2],[6.4,1.6],[5.5,4.4],[3.4,6.3],[.05,7.1]].map(([e,t])=>new q(e,t)),c=i(o({vertexColors:!0,roughness:.75,side:2}));[[560,-20,46,1.5],[330,230,52,1],[-60,120,48,.9],[-380,330,42,1.4],[-520,-40,60,1.3],[60,-190,55,.95],[520,260,82,1.2],[-160,450,66,1.15]].forEach(([o,l,u,d],f)=>{let p=new $e(a,16).toNonIndexed(),h=p.attributes.position,g=new Float32Array(h.count*3),_=K(Nc[f%Nc.length]),v=K(Nc[(f+2)%Nc.length]),y=K(16773848);for(let e=0;e<h.count;e+=3){let t=(h.getX(e)+h.getX(e+1)+h.getX(e+2))/3,n=(h.getY(e)+h.getY(e+1)+h.getY(e+2))/3,r=(h.getZ(e)+h.getZ(e+1)+h.getZ(e+2))/3,i=Math.floor((Math.atan2(r,t)/(Math.PI*2)+.5)*16)%2,a=n>-1.2&&n<1.6?y:i?_:v;for(let t=0;t<3;t++)g.set([a.r,a.g,a.b],(e+t)*3)}p.setAttribute(`color`,new ne(g,3)),p.deleteAttribute(`uv`),p.computeVertexNormals();let b=[p,H(new k(2.1,1.5,2.1),0,-10.4,0,8015920)];for(let[e,t]of[[-.8,-.8],[-.8,.8],[.8,-.8],[.8,.8]])b.push(H(new k(.1,2.7,.1),e,-8.4,t,4863012));for(let e of b)e.attributes.uv&&e.deleteAttribute(`uv`);let x=new s(i(de(b)),c);b.forEach(e=>e.dispose()),x.position.set(e+o,t.py[0]+u,n+l),x.scale.setScalar(d),x.name=`balloon`,r.add(x),m.push({mesh:x,y:x.position.y,ph:f*1.7})})}let h=[];{let e=[[0,260]];for(let[n,r]of Fc(t))for(let i=n;i<=r;i+=24)e.push([i*t.ds,150]);let n=[],o=[];for(let[r,i]of e)for(let e=0;e<i;e++){let e=t.at(r+(f()-.5)*70,(f()-.5)*38),i=K(Nc[Math.floor(f()*Nc.length)]),a=f()*18;h.push({x:e.x,base:e.y+6,z:e.z,h:a,ph:f()*6.28,v:.9+f()}),n.push(e.x,e.y+6+a,e.z),o.push(i.r,i.g,i.b)}let s=i(new ie);s.setAttribute(`position`,new nt(n,3)),s.setAttribute(`color`,new nt(o,3));let c=new a(s,i(new ve({size:.22,vertexColors:!0})));c.name=`confetti`,c.frustumCulled=!1,c.userData.noAO=!0,r.add(c),h.attr=s.attributes.position}return{update(e){for(let t of m)t.mesh.position.y=t.y+Math.sin(e*.35+t.ph)*2.2,t.mesh.rotation.y=e*.03+t.ph;let t=h.attr.array;for(let n=0;n<h.length;n++){let r=h[n],i=((r.h-e*r.v)%18+18)%18;t[n*3]=r.x+Math.sin(e*1.3+r.ph)*.7,t[n*3+1]=r.base+i,t[n*3+2]=r.z+Math.cos(e*1.1+r.ph)*.7}h.attr.needsUpdate=!0}}}function Lc(e,t,n,r){let i=new Y,a=(e,t)=>(i.setHex(e).lerp(r,t),[i.r,i.g,i.b]);[[1010,.26,[[.45,.42,250],[2.25,.3,190],[3.75,.5,280],[5.3,.28,165]],40,5914502,7229084],[880,.22,[[1.35,.24,105],[4.7,.3,120]],46,6440574,8149646],[780,.3,[],40,6968384,8812106]].forEach(([r,i,o,s,c,l],u)=>{let f=e=>{let t=s*(.62+.2*Math.sin(e*7+u*2)+.12*Math.sin(e*17+u)+.06*Math.sin(e*41));for(let[n,r,i]of o){let a=Math.abs(Math.atan2(Math.sin(e-n),Math.cos(e-n)))/r;a<1&&(t=Math.max(t,i*Math.min(.9,(1-a)**1.35+.015*Math.sin(e*90))/.9))}return t};for(let o=0;o<360;o++){let s=o/360*Math.PI*2,u=(o+1)/360*Math.PI*2,p=(i,o,s,c)=>e(t+Math.cos(i)*r,o,n+Math.sin(i)*r,a(s,d(c,0,1))),m=e=>[-45,e*.35,Math.min(e,Math.max(e*.86,190)),e],h=m(f(s)),g=m(f(u));for(let e=0;e<3;e++){let t=(e,t)=>t===3&&e>205?[15260912,i*.7]:t>=2?[l,i*.85]:[c,t===0?i+.32:i+.08],n=(e,n,r)=>{let[i,a]=t(n,r);p(e,n,i,a)};n(s,h[e],e),n(u,g[e],e),n(u,g[e+1],e+1),n(s,h[e],e),n(u,g[e+1],e+1),n(s,h[e+1],e+1)}}})}var Rc=256,zc=128,Bc=3,Vc=(e,t)=>[(e*zc+Bc)/Rc,(t*zc+Bc)/Rc,((e+1)*zc-Bc)/Rc,((t+1)*zc-Bc)/Rc],Hc={LEAF:Vc(0,0),BOUGH:Vc(1,0),FROND:Vc(0,1),TUFT:Vc(1,1)},Uc={LEAF:[.5*zc/Rc,.5*zc/Rc],BOUGH:[1.5*zc/Rc,.4*zc/Rc]},Wc=null,Gc=null;function Kc(){let e=new Float32Array(Rc*Rc).fill(.72),t=new Float32Array(Rc*Rc),n=new Float32Array(Rc*Rc),r=new Float32Array(Rc*Rc),i=0,a=0,o=(e,t)=>({ox:e*zc,oy:t*zc}),s=(o,s,c,l,u)=>{if(s<Bc||c<Bc||s>=125||c>=125||l<=0)return;let d=(o.oy+c)*Rc+o.ox+s;l>=t[d]?(e[d]=u,n[d]=i,r[d]=a):(e[d]=e[d]+(u-e[d])*l,n[d]+=(i-n[d])*l,r[d]+=(a-r[d])*l),t[d]=Math.max(t[d],l)},c=(e,t,n,r,i,a,o)=>{let c=t*zc,l=n*zc,u=r*zc,d=i*zc,f=Math.max(u,d)+1.5,p=Math.cos(a),m=Math.sin(a);for(let t=Math.floor(l-f);t<=Math.ceil(l+f);t++)for(let n=Math.floor(c-f);n<=Math.ceil(c+f);n++){let r=n+.5-c,i=t+.5-l,a=(r*p+i*m)/u,f=(-r*m+i*p)/d,h=(Math.sqrt(a*a+f*f)-1)*Math.min(u,d);s(e,n,t,Math.min(1,Math.max(0,.5-h)),o)}},l=(e,t,n,r,i,a,o,c)=>{let l=t*zc,u=n*zc,d=r*zc,f=i*zc,p=Math.max(a,o)*zc/2+1.5,m=d-l,h=f-u,g=Math.max(1e-6,m*m+h*h);for(let t=Math.floor(Math.min(u,f)-p);t<=Math.ceil(Math.max(u,f)+p);t++)for(let n=Math.floor(Math.min(l,d)-p);n<=Math.ceil(Math.max(l,d)+p);n++){let r=n+.5-l,i=t+.5-u,d=Math.min(1,Math.max(0,(r*m+i*h)/g)),f=r-m*d,p=i-h*d,_=(a+(o-a)*d)*zc/2;s(e,n,t,Math.min(1,Math.max(0,_+.5-Math.sqrt(f*f+p*p))),c)}},u=we(4242);{let e=o(0,0);for(let t=0;t<80;t++){let t=u()*Math.PI*2,n=.37*Math.sqrt(u());i=Math.cos(t)*n*1.1,a=Math.sin(t)*n*1.1,c(e,.5+Math.cos(t)*n,.5+Math.sin(t)*n,.07,.042,u()*Math.PI,.4+.1*u())}let t=[[0,0,.17]];for(let e=0;e<4;e++){let n=.6+e*Math.PI/2+(u()-.5)*.5;t.push([Math.cos(n)*.19,Math.sin(n)*.19,.14+.03*u()])}for(let e=0;e<8;e++){let n=e*Math.PI/4+(u()-.5)*.4,r=.31+.05*u();t.push([Math.cos(n)*r,Math.sin(n)*r,.11+.035*u()])}t.sort((e,t)=>e[1]-t[1]);for(let[n,r,o]of t){let t=[];for(let e=0;e<20;e++){let e=u()*Math.PI*2,n=o*Math.sqrt(u());t.push([Math.cos(e)*n,Math.sin(e)*n])}t.sort((e,t)=>e[1]-t[1]);for(let[s,l]of t)i=Math.max(-.9,Math.min(.9,.8*s/o+.7*n/.42)),a=Math.max(-.9,Math.min(.9,.8*l/o+.7*r/.42)),c(e,.5+n+s,.5+r+l,.066,.038,u()*Math.PI,Math.min(1,.74+.24*l/o+.1*(u()-.5)))}i=a=0,c(e,.5,.5,.045,.045,0,.74)}{let e=o(1,0),t=55*Math.PI/180,r=(n,r,i,a,o,s,c,d,f)=>{for(let p=s;p<=c;p+=d){let d=n+Math.cos(i)*p,m=r+Math.sin(i)*p,h=(p-s)/Math.max(1e-6,c-s),g=a+(o-a)*h;for(let n of[-1,1]){let r=i+n*t;l(e,d,m,d+Math.cos(r)*g,m+Math.sin(r)*g,.026,.012,f+.25*u()+.1*h)}}};for(let t=0;t<6;t++){let n=.1+t*.13,i=t%2?1:-1,a=Math.PI/2+i*(.75+.15*u()),o=.36*(1-n)+.1,s=.5+Math.cos(a)*o,c=.03+n+Math.sin(a)*o;r(.5,.03+n,a,.24*(1-n)+.07,.04,.03,o,.02,.55),l(e,.5,.03+n,s,c,.016,.008,.45)}r(.5,.03,Math.PI/2,.52,.05,0,.92,.014,.62),l(e,.5,.03,.5,.95,.03,.012,.45),c(e,.5,.4,.045,.045,0,.6);for(let t=0;t<zc;t++)for(let r=0;r<zc;r++){let i=(e.oy+t)*Rc+e.ox+r;n[i]=Math.max(-.7,Math.min(.7,(r+.5-zc/2)/(zc*.3)))*(Math.hypot(r+.5-zc/2,t+.5-.4*zc)<.06*zc?0:1)}}{let e=o(0,1),t=65*Math.PI/180;for(let n=.04;n<.97;n+=.03){let r=.5*Math.sin(Math.PI*n)+.02;for(let i of[-1,1]){let a=Math.PI/2+i*t,o=r*(.85+.15*u());c(e,.5+Math.cos(a)*o/2,n+Math.sin(a)*o/2,o/2,.016,a,.6+.35*u())}}l(e,.5,.02,.5,.98,.028,.008,.55)}{let e=o(1,1);for(let t=0;t<14;t++){let n=Math.PI/2+(t/13*2-1)*(35*Math.PI/180)+(u()-.5)*.1,r=.6+.4*u(),i=(n-Math.PI/2)*.35,a=.5+Math.cos(n)*r*.5,o=.03+Math.sin(n)*r*.5,s=.5+Math.cos(n+i)*r,c=.03+Math.sin(n+i)*r,d=.6+.35*u();l(e,.5+(u()-.5)*.12,.03,a,o,.12,.078,d),l(e,a,o,s,c,.078,.006,d+.05)}}return{shade:e,alpha:t,nx:n,ny:r,size:Rc,cell:zc,margin:Bc}}function qc(){if(Wc)return Wc;let{shade:e,alpha:t}=Kc(),n=new Uint8Array(Rc*Rc*4);for(let r=0;r<Rc*Rc;r++){let i=Math.round(Math.min(1,Math.max(0,e[r]))*255);n[r*4]=i,n[r*4+1]=i,n[r*4+2]=i,n[r*4+3]=Math.round(t[r]*255)}return Wc=new S(n,Rc,Rc),Wc.colorSpace=O,Wc.generateMipmaps=!0,Wc.minFilter=Ee,Wc.magFilter=Re,Wc.anisotropy=4,Wc.wrapS=Wc.wrapT=ce,Wc.needsUpdate=!0,Wc}function Jc(){if(Gc)return Gc;let{nx:e,ny:t}=Kc(),n=new Uint8Array(Rc*Rc*4);for(let r=0;r<Rc*Rc;r++)n[r*4]=Math.round((e[r]*.5+.5)*255),n[r*4+1]=Math.round((t[r]*.5+.5)*255),n[r*4+2]=255,n[r*4+3]=255;return Gc=new S(n,Rc,Rc),Gc.generateMipmaps=!0,Gc.minFilter=Ee,Gc.magFilter=Re,Gc.wrapS=Gc.wrapT=ce,Gc.needsUpdate=!0,Gc}function Yc(e,t=0){let n=e.onBeforeCompile,r=e.customProgramCacheKey;return e.side=2,e.userData.cardSided=t,e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.fragmentShader=`#undef DOUBLE_SIDED
`+r.fragmentShader,t&&(r.uniforms.tLeafN={value:Jc()},r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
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
      #endif`))},e.customProgramCacheKey=()=>r.call(e)+`cards`+t,e}var $=z,Xc=new $(0,1,0),Zc=()=>({p:[],n:[],uv:[],c:[]}),Qc=(e,t)=>new $().subVectors(e,t).add(new $(0,.3,0)).normalize();function $c(e,t,n,r,i,a,o,s,c){let l=Array.isArray(c)?c[0]:c,u=Array.isArray(c)?c[1]:c,d=n.x*i/2,f=n.y*i/2,p=n.z*i/2,m=r.x*a/2,h=r.y*a/2,g=r.z*a/2,_=[[t.x-d-m,t.y-f-h,t.z-p-g,o[0],o[1],l],[t.x+d-m,t.y+f-h,t.z+p-g,o[2],o[1],l],[t.x+d+m,t.y+f+h,t.z+p+g,o[2],o[3],u],[t.x-d+m,t.y-f+h,t.z-p+g,o[0],o[3],u]];for(let t of[0,1,2,0,2,3]){let n=_[t];e.p.push(n[0],n[1],n[2]),e.n.push(s.x,s.y,s.z),e.uv.push(n[3],n[4]),e.c.push(n[5],n[5],n[5])}}function el(e,t,n){let r=t.attributes.position,i=t.attributes.normal,a=t.attributes.color;for(let t=0;t<r.count;t++)e.p.push(r.getX(t),r.getY(t),r.getZ(t)),e.n.push(i.getX(t),i.getY(t),i.getZ(t)),e.uv.push(n[0],n[1]),e.c.push(a.getX(t),a.getY(t),a.getZ(t))}function tl(e,t=!0){let n=new ie;return n.setAttribute(`position`,new nt(e.p,3)),n.setAttribute(`normal`,new nt(e.n,3)),t&&n.setAttribute(`uv`,new nt(e.uv,2)),n.setAttribute(`color`,new nt(e.c,3)),n}function nl(e=!0){let t=Zc();for(let e=0;e<3;e++)t.p.push(0,.01,0),t.n.push(0,1,0),t.uv.push(.25,.25),t.c.push(1,1,1);return tl(t,e)}function rl(e,t){let n=e.index?e.toNonIndexed():e;n.attributes.uv&&n.deleteAttribute(`uv`);let r=n.attributes.position,i=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let n=t(r.getX(e),r.getY(e),r.getZ(e),e);i[e*3]=n,i[e*3+1]=n,i[e*3+2]=n}return n.setAttribute(`color`,new ne(i,3)),n}function il(e,t,n=()=>1,r=()=>1){let i=[],a=[],o=[];e.forEach((e,o)=>{for(let s=0;s<=t;s++){let c=s/t*Math.PI*2;i.push((e.x||0)+Math.cos(c)*e.r,e.y,(e.z||0)+Math.sin(c)*e.r);let l=n(o)*r(s%t);a.push(l,l,l)}});let s=t+1;for(let n=0;n<e.length-1;n++)for(let r=0;r<t;r++){let t=n*s+r,i=t+1,a=t+s,c=a+1;e[n+1].r===0?o.push(t,a,i):o.push(t,a,i,i,a,c)}let c=new ie;return c.setAttribute(`position`,new nt(i,3)),c.setAttribute(`color`,new nt(a,3)),c.setIndex(o),c.computeVertexNormals(),c.toNonIndexed()}function al(e,t,n,r,i,a){let o=il([{r:n,y:0},{r,y:1}],i,e=>e?a[1]:a[0]),s=new $().subVectors(t,e),c=s.length();return o.scale(1,c,1),o.applyQuaternion(new y().setFromUnitVectors(Xc,s.normalize())),o.translate(e.x,e.y,e.z),o}var ol=e=>de(e),sl=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function cl(e,t,n,r=null,i=.08,a=0){for(let o=0;o<e.p.length;o+=3){let s=e.p[o],c=e.p[o+1],l=e.p[o+2],u=t(s,c,l);if(a){let n=Math.floor(o/18)*18,r=0,i=0,s=0;for(let t=n;t<n+18;t+=3)r+=e.p[t],i+=e.p[t+1],s+=e.p[t+2];u=u*(1-a)+t(r/6,i/6,s/6)*a}let d=1-n+(n+i)*sl(.15,1,u);r&&(d*=1-r.amt*sl(r.from,r.to,c)),e.c[o]*=d,e.c[o+1]*=d,e.c[o+2]*=d}return e}function ll(e,t){let n=Math.abs(e.y)>.95?new $(1,0,0):Xc,r=new $().crossVectors(n,e).normalize(),i=new $().crossVectors(e,r).normalize(),a=Math.cos(t),o=Math.sin(t);return[r.clone().multiplyScalar(a).addScaledVector(i,o),i.clone().multiplyScalar(a).addScaledVector(r,-o)]}var ul=(e,t=0)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++)n.getY(e)<t&&n.setY(e,t);return e},dl=(e,t)=>{let n=1-2*(e+.5)/t,r=Math.sqrt(1-n*n),i=e*2.399963;return new $(Math.cos(i)*r,n,Math.sin(i)*r)};function fl(e,t,n,r,i,a,o=0){let s=new Ne(1,o),c=s.attributes.position,l=new Float32Array(c.count*3),u=new Float32Array(c.count*3),d=new $;for(let o=0;o<c.count;o++){let s=c.getX(o),f=c.getY(o),p=c.getZ(o),m=.82+.36*Oe(s*1.7+r,p*1.7+f*1.3+r*.7),h=e.x+s*m*t,g=e.y+f*m*t*n,_=e.z+p*m*t;c.setXYZ(o,h,g,_),d.set(h-i.x,g-i.y,_-i.z).normalize().multiplyScalar(.5).add(new $(s,f+.2,p)).normalize(),l[o*3]=d.x,l[o*3+1]=d.y,l[o*3+2]=d.z;let v=a(h,g,_);u[o*3]=v,u[o*3+1]=v,u[o*3+2]=v}return s.deleteAttribute(`uv`),s.setAttribute(`normal`,new ne(l,3)),s.setAttribute(`color`,new ne(u,3)),s.index?s.toNonIndexed():s}function pl(e,{h:t=7.4,r:n=2.5,squash:r=.85,shade:i=1,cards:a=26}={}){let o=we(e*7919+13),s=n*r,c=t-s,l=new $(0,c,0),u=Math.min(1.25,Math.max(.7,r)),d=t*.45,f=.16+n*.06,p={c:new $((o()-.5)*n*.2,0,(o()-.5)*n*.2),r:n*(.58+.08*o())};p.c.y=t-p.r*u*.98;let m=[p],h=o()*Math.PI*2;for(let e=0;e<4;e++){let t=h+e*Math.PI/2+(o()-.5)*.6,r=n*(.42+.14*o());m.push({c:new $(Math.cos(t)*r,c+s*(-.42+.4*o()),Math.sin(t)*r),r:n*(.46+.16*o())})}let g=[il([{r:f*1.35,y:0},{r:f,y:d*.5},{r:f*.7,y:d}],6,e=>.8+e*.1)],_=2+Math.floor(o()*2);for(let e=0;e<_;e++){let t=m[1+e],n=d*(.7+.25*o());g.push(al(new $(0,n,0),new $(t.c.x*.8,t.c.y-t.r*u*.3,t.c.z*.8),f*.55,f*.25,4,[.85,.95]))}let v=ol(g),y=(e,t,r)=>Math.hypot(e/(n*1.08),(t-c)/s,r/(n*1.08)),b=ol(m.map((t,n)=>fl(t.c,t.r*.8,u,e+n*3.1,l,(e,t,r)=>{let a=0;return m.forEach((i,o)=>{o!==n&&(a=Math.max(a,1-Math.hypot(e-i.c.x,(t-i.c.y)/u,r-i.c.z)/i.r))}),i*(.4+.26*Math.min(1,Math.max(0,(t-c+s)/(2*s))))*(.72+.28*sl(.25,.95,y(e,t,r)))*(1-.3*sl(.1,.5,a))}))),x=Zc(),S=Math.round(a*1.7),C=Math.ceil((S-3)/m.length);m.forEach((e,t)=>{let n=t?new $(-e.c.x,0,-e.c.z).normalize():new $(0,-1,0),r=o()*Math.PI*2,a=Math.round(C/(t?.62:.72)),d=0;for(let f=0;f<a&&d<C;f++){let p=dl(f,a).applyAxisAngle(Xc,r);if(p.y<(t?-.55:-.3)||t&&p.dot(n)>.5)continue;d++;let m=new $(e.c.x+p.x*e.r*.8,e.c.y+p.y*e.r*.8*u,e.c.z+p.z*e.r*.8).add(new $(o()-.5,o()-.5,o()-.5).multiplyScalar(e.r*.16)),[h,g]=ll(new $(p.x,p.y*.55,p.z).add(new $(o()-.5,(o()-.5)*.5,o()-.5).multiplyScalar(1)).normalize(),(o()-.5)*.9),_=e.r*(.74+.34*o()),v=i*(.76+.3*Math.min(1,Math.max(0,(m.y-c+s)/(2*s))))*(.92+.16*o()),y=p.clone().multiplyScalar(.6).add(new $().subVectors(m,l).normalize().multiplyScalar(.4)).add(new $(0,.25,0)).normalize();$c(x,m,h,g,_,_,Hc.LEAF,y,[v*.88,v*1.06])}});for(let e=0;e<3;e++){let t=e*Math.PI/3+o()*.3,[r,a]=ll(new $(Math.cos(t),(o()-.5)*.4,Math.sin(t)).normalize(),(o()-.5)*.6),d=new $((o()-.5)*n*.3,c+(o()-.2)*s*.4,(o()-.5)*n*.3);$c(x,d,r,a,n*1.5,n*1.5*u,Hc.LEAF,Qc(d,l).lerp(Xc,.3).normalize(),i*.8)}return cl(x,y,.42,{amt:.18,from:c,to:c-s},.1,.5),{cards:ul(tl(x),.02),core:b,trunk:v,snow:null,species:`broadleaf`,dims:{h:t,r:n,squash:r,seed:e}}}function ml(e,{h:t=7.6,r:n=2.2,droop:r=.35,shade:i=1,snow:a=!1}={}){let o=we(e*104729+7),s=new $(0,t*.45,0),c=il([{r:.32,y:0},{r:.22,y:t*.3}],5,e=>.8+e*.15),l=n*.55,u=t*.15,d=rl(il([{r:.001,y:u},{r:l,y:u+.05},{r:l*.5,y:u+(t-u)*.52},{r:0,y:t*.97}],6),(e,n)=>.5*i*(.85+.3*(n-u)/(t-u))),f=Zc(),p=Zc(),[m,h,g,_]=Hc.BOUGH,v=h+(_-h)*.52;for(let e=0;e<7;e++){let c=e/6,l=u+.3+(t*.88-u-.3)*c**.94,d=n*(1-.82*c)*(.9+.2*o()),y=Math.round(5-2*c),b=o()*Math.PI*2;for(let t=0;t<y;t++){let n=b+Math.PI*2/y*t+(o()-.5)*.3,u=r*(.75+.5*o()),x=e=>new $(Math.cos(n)*Math.cos(e),-Math.sin(e),Math.sin(n)*Math.cos(e)),S=new $(-Math.sin(n),0,Math.cos(n)),C=(t%2?1:-1)*(.75+.35*o()),w=d*1.25*(.9+.2*o()),T=w*1,E=new $(0,l+(o()-.5)*.25,0),D=i*(.8+.3*c)*(.92+.16*o()),O=(t,n,r,i,o,c,l)=>{let u=new $().crossVectors(S,n).normalize(),d=S.clone().multiplyScalar(Math.cos(C)).addScaledVector(u,Math.sin(C)).normalize(),m=t.clone().addScaledVector(n,r*.5),h=Qc(m,s);if($c(f,m,d,n,i,r,o,h,[c,l]),a&&e>=3){let e=new $().crossVectors(d,n).normalize();e.y<0&&e.negate(),$c(p,m.clone().addScaledVector(e,.06).addScaledVector(n,-r*.04),d,n,i*.8,r*.85,o,h.clone().lerp(Xc,.5).normalize(),1)}};if(e<3){let e=x(u*.55),t=x(u*1.7+.12),n=w*.52,r=w*.52;O(E,e,n,T,[m,h,g,v],D*.85,D*.95),O(E.clone().addScaledVector(e,n),t,r,T,[m,v,g,_],D*.95,D*1.05)}else O(E,x(u),w,T,Hc.BOUGH,D*.85,D*1.05)}}let y=t*.2,b=n*.45,x=o()*Math.PI;for(let e=0;e<2;e++){let n=x+e*Math.PI/2,r=new $(Math.cos(n),0,Math.sin(n));$c(f,new $(0,t-y/2-.05,0),r,Xc,b,y,Hc.BOUGH,new $(0,1,0),[i*.95,i*1.05])}return cl(f,(e,r,i)=>Math.hypot(e,i)/Math.max(.35,n*(1-.85*Math.min(1,Math.max(0,(r-u)/(t-u))))),.4,null,.22),{cards:ul(tl(f),.02),core:d,trunk:c,snow:a?ul(tl(p),.02):null,species:`conifer`,dims:{h:t,r:n,droop:r,seed:e}}}function hl(e,{h:t=8,bend:n=.9,fronds:r=10}={}){let i=we(e*6007+3),a=i()*Math.PI*2,o=Math.cos(a)*n,s=Math.sin(a)*n,c=[];for(let e=0;e<=6;e++){let n=e/6;c.push({r:.4-.18*n,y:n*t,x:o*n*n,z:s*n*n})}let l=il(c,6,e=>e%2?.82:1.02),u=new $(o,t,s),d=ol([l,rl(il([{r:.3,y:t-.2,x:o,z:s},{r:.42,y:t+.15,x:o,z:s},{r:0,y:t+.55,x:o,z:s}],6),()=>.7)]),f=Zc(),[p,m,h,g]=Hc.FROND,_=(m+g)/2;for(let e=0;e<r;e++){let t=e/r*Math.PI*2+(i()-.5)*.4,n=.35-i()*.5,a=1.7+i()*.5,o=1.1+i()*.3,s=new $(Math.cos(t),0,Math.sin(t)),c=new $(-Math.sin(t),0,Math.cos(t)),l=s.clone().multiplyScalar(Math.cos(n)).setY(Math.sin(n)),d=s.clone().multiplyScalar(Math.cos(n-.6)).setY(Math.sin(n-.6)),v=u.clone().add(new $(0,.2,0)),y=v.clone().addScaledVector(l,a/2),b=v.clone().addScaledVector(l,a).clone().addScaledVector(d,a/2),x=(i()-.5)*.5,S=c.clone().applyAxisAngle(s,x),C=.85+.2*i();$c(f,y,S,l,o,a,[p,m,h,_],Qc(y,u),[C*.85,C]),$c(f,b,S,d,o,a,[p,_,h,g],Qc(b,u),[C,C*1.05])}return cl(f,(e,t,n)=>Math.hypot(e-u.x,t-u.y,n-u.z)/3.2,.3),{cards:ul(tl(f),.02),core:null,trunk:d,snow:null,species:`palm`}}function gl(e,{r:t=1.8,h:n=1.6,tuftMix:r=0,shade:i=1}={}){let a=we(e*3571+11),o=n*.5,s=new $(0,o,0),c=new Ne(1,0),l=c.attributes.position;for(let e=0;e<l.count;e++)l.setXYZ(e,l.getX(e)*t*.65,o+l.getY(e)*n*.42,l.getZ(e)*t*.65);c.computeVertexNormals();let u=rl(c,(e,t)=>.45*i*(.85+.3*t/n)),d=Zc();for(let e=0;e<8;e++){let c=e/8*Math.PI*2+a()*.5,l=a()<r,u=new $(Math.cos(c),.15+a()*.5,Math.sin(c)).normalize(),f=new $(u.x*t*.55,o+u.y*n*.3,u.z*t*.55),p=i*(.8+.25*a());if(l){let e=new $(-Math.sin(c),0,Math.cos(c)),r=n*(.8+.4*a());$c(d,new $(f.x,r/2,f.z),e,Xc,t*1.1,r,Hc.TUFT,Qc(f,s),[p*.8,p*1.05])}else{let[e,r]=ll(u,a()*Math.PI*2),i=t*(.9+.3*a());$c(d,f,e,r,i,n/t*i*1.1,Hc.LEAF,Qc(f,s),p)}}return cl(d,(e,r,i)=>Math.hypot(e/t,(r-o)/n*1.6,i/t)*1.2,.32,null,.08,.5),{cards:ul(tl(d),.02),core:u,trunk:nl(!1),snow:null,species:`shrub`}}function _l(e,{h:t=0}={}){let n=we(e*2741+5),r=t||4.5+n()*2.5,i=.38+n()*.08,a=e=>e%2?.9:1.04,o=[il([{r:i*1.05,y:0},{r:i,y:r*.5},{r:i*.95,y:r-i},{r:i*.67,y:r-i*.32},{r:0,y:r}],10,e=>.82+.06*Math.min(e,3),a)],s=1+Math.floor(n()*3),c=n()*Math.PI*2;for(let e=0;e<s;e++){let t=c+Math.PI*2/s*e+(n()-.5)*.6,l=r*(.3+.25*n()),u=i*(2+n()*.8),d=i*(.62+.12*n()),f=Math.cos(t)*u,p=Math.sin(t)*u,m=Math.min(r-.3,l+r*(.25+.2*n()));o.push(al(new $(Math.cos(t)*i*.4,l,Math.sin(t)*i*.4),new $(f,l+d*1.2,p),d,d,10,[.85,.92])),o.push(il([{r:d,y:l+d*.6,x:f,z:p},{r:d*.95,y:m,x:f,z:p},{r:d*.67,y:m+d*.68,x:f,z:p},{r:0,y:m+d*.95,x:f,z:p}],10,e=>.88+.05*e,a))}return{cards:nl(!0),core:null,trunk:ol(o),snow:null,species:`cactus`}}function vl(e,{h:t=.6,w:n=.9}={}){let r=we(e*811+1),i=Zc(),a=r()*Math.PI;for(let e=0;e<3;e++){let r=a+e*Math.PI/3,o=new $(Math.cos(r),0,Math.sin(r)),s=new $(-Math.sin(r),0,Math.cos(r));$c(i,new $(0,t/2,0),o,Xc,n,t,Hc.TUFT,s.multiplyScalar(.3).add(Xc).normalize(),[.75,1.05])}return{cards:tl(i),core:null,trunk:null,snow:null}}function yl(e,{h:t=7.4,r:n=2.4,squash:r=.85,droop:i=.35,seed:a=1}={}){let o=Zc(),s=we(a*4513+29);if(e===`conifer`){let e=t*.14,r=new $(0,t*.45,0),[a,c,l,u]=Hc.BOUGH,d=(a+l)/2;el(o,rl(il([{r:n*.58,y:e},{r:0,y:t*.97}],6),(n,r)=>.4+.2*(r-e)/(t-e)),Uc.BOUGH);let f=s()*Math.PI;for(let e=0;e<3;e++){let r=f+e*Math.PI/3,i=Math.cos(r)*n*1.05,s=Math.sin(r)*n*1.05,p=new $(-Math.sin(r)*.35,1,Math.cos(r)*.35).normalize();for(let[e,n,r,f,m,h]of[[-i,t*.1,-s,a,c,.7],[i,t*.1,s,l,c,.7],[0,t,0,d,u,1]])o.p.push(e,n,r),o.n.push(p.x,p.y,p.z),o.uv.push(f,m),o.c.push(h,h,h)}for(let a=0;a<2;a++){let s=a,c=e+t*(.22+.48*s),l=n*(1-.62*s);for(let e=0;e<5;e++){let n=f+Math.PI*2/5*e+Math.PI/5*a,u=Math.max(i,.3)+.25+.15*s,d=new $(Math.cos(n)*Math.cos(u),-Math.sin(u),Math.sin(n)*Math.cos(u)),p=new $(-Math.sin(n),0,Math.cos(n)),m=new $().crossVectors(p,d).normalize(),h=(e%2?1:-1)*.35,g=p.clone().multiplyScalar(Math.cos(h)).addScaledVector(m,Math.sin(h)).normalize(),_=l*1.2+t*.05,v=new $(0,c,0).addScaledVector(d,_*.5),y=.8+.3*s;$c(o,v,g,d,_*1.25,_,Hc.BOUGH,Qc(v,r),[y*.85,y*1.05])}}cl(o,(r,i,a)=>Math.hypot(r,a)/Math.max(.35,n*(1-.85*Math.min(1,Math.max(0,(i-e)/(t-e))))),.36,null,.2)}else{let e=n*r,i=t-e,c=new $(0,i,0),l=Math.min(1.25,Math.max(.7,r)),u=(t,r,a)=>Math.hypot(t/(n*1.08),(r-i)/e,a/(n*1.08)),d=o.p.length/3;el(o,rl(il([{r:n*.42,y:i-e*.62},{r:n*.78,y:i+e*.05},{r:0,y:i+e*.9}],5),(t,n)=>.4+.3*Math.min(1,Math.max(0,(n-(i-e))/(2*e)))),Uc.LEAF);let f=o.p.length/3-d;for(let t=0,r=0;t<12&&r<8;t++){let u=dl(t,12).applyAxisAngle(Xc,a*1.7);if(u.y<-.62)continue;r++;let d=new $(u.x*n*.72,i+u.y*e*.7,u.z*n*.72),[f,p]=ll(new $(u.x,u.y*.6,u.z).add(new $(s()-.5,(s()-.5)*.5,s()-.5).multiplyScalar(.9)).normalize(),(s()-.5)*.8),m=n*(1+.3*s()),h=(.78+.28*(u.y+1)/2)*(.94+.12*s()),g=u.clone().multiplyScalar(.6).add(new $().subVectors(d,c).normalize().multiplyScalar(.4)).add(new $(0,.25,0)).normalize();$c(o,d,f,p,m,m*Math.min(1.1,Math.max(.8,l)),Hc.LEAF,g,[h*.88,h*1.06])}let p={p:o.p.slice((d+f)*3),c:o.c.slice((d+f)*3)};cl(p,u,.36,{amt:.15,from:i,to:i-e},.1,.35),o.c.splice((d+f)*3,p.c.length,...p.c)}return{cards:ul(tl(o),.02),core:null,trunk:null,snow:null}}var bl=Object.assign({"./pit/alpine.js":Da,"./pit/capital.js":xo,"./pit/circuitDay.js":Lo,"./pit/clear.js":$a,"./pit/coastal.js":qo,"./pit/desertNight.js":us,"./pit/fiesta.js":Cs,"./pit/forest.js":Bs,"./pit/neonStreet.js":Gs,"./pit/orchard.js":ic,"./pit/place.js":ra,"./pit/rowKit.js":vo,"./pit/spaceport.js":yc}),xl=e=>bl[`./pit/${e}.js`]??null,Sl={name:`circuitDay`,sky:{top:2056136,bot:9421294,rainTop:5664908,rainBot:10136509,sunGlow:1},fog:[320,1500],sun:{color:16772560,intensity:4.2,dir:[-.5,.64,-.58],rainColor:11124184,rainIntensity:1.6},hemi:{sky:11982079,ground:4876858,intensity:.32},ground:{g1:5932092,g2:5208118,far:4746294,rock:9077872,amp:24,rockFrom:34,patch:[.6,.55,.34],patchAmt:.5,patch2:[.4,.47,.36],patch2Amt:.55,hills:{n:12,h:[14,30],r:[70,130]},slope:{color:9077872,from:.1,to:.24,amt:.9},strata:{scale:2.6,amt:.25},grid:null},gravel:[14205324,13481600],road:{color:3948098,rubber:1,dust:[.5,.46,.4],dustAmt:.3,bump:.5},barrier:`mixed`,houses:`farm`,facade:{h:.32,amt:.14},trees:`temperate`,treeNear:130,treeFar:60,treeMaxH:60,treeScale:1,snowbanks:!1,puddles:!1,ambientRain:0,ambientWet:0,rainParticles:!1,buildings:null,neon:!1,wall:null,clouds:!0,cloudCover:.42,night:!1,landmark:`ferris`,treePalettes:null,standPalettes:null,flagColors:null,scenery:null,sea:null,fx:{sat:1,tint:[1,1,1]},mood:{exposure:.97,bloom:.5,env:.2,envKind:`sky`,asphalt:.8,asphaltEnv:.25,ao:.6,contrast:1.44,sat:1.32,vignette:.2}},Cl=(e,t={})=>{let n={...e};for(let[r,i]of Object.entries(t))n[r]=i&&typeof i==`object`&&!Array.isArray(i)&&typeof i!=`function`&&e[r]&&typeof e[r]==`object`&&!Array.isArray(e[r])?{...e[r],...i}:i;return n};function wl(e,t){return e?[2.6,.2,.1]:t?[.38,.05,.035]:[.16,.03,.025]}function Tl(e){if(e.pit)return e.pit;switch(e.name){case`desertNight`:return{wall:12883306,plinth:9067058,upper:14135418,roof:7225392,fascia:4860956,accent:15253616,door:3810328,trim:15983300,awning:12868664,canopy:15127204,crenel:!1,snow:!1,neon:!1,glow:15245392};case`alpine`:return{wall:15985890,plinth:6045744,upper:16249836,roof:4074012,fascia:4074012,accent:9117214,door:2759700,trim:7030064,awning:7030064,canopy:4861984,crenel:!1,snow:!0,neon:!1,glow:0};case`neonStreet`:return{wall:1712176,plinth:1053724,upper:2238520,roof:790552,fascia:1316896,accent:16722902,door:460812,trim:3818584,awning:1185310,canopy:1053724,crenel:!1,snow:!1,neon:!0,glow:2617599};case`coastal`:return{wall:16184298,plinth:13943968,upper:16775924,roof:12868154,fascia:1732270,accent:1734840,door:2375256,trim:1734840,awning:16250094,canopy:16052454,crenel:!1,snow:!1,neon:!1,glow:0};case`fiesta`:return{wall:15324080,plinth:11028268,upper:16049350,roof:11685424,fascia:1343612,accent:16751135,door:5909020,trim:1483676,awning:15218319,canopy:15909450,crenel:!1,snow:!1,neon:!1,glow:0};case`forest`:return{wall:6968128,plinth:3812386,upper:5916214,roof:2373160,fascia:2365456,accent:4025146,door:1708558,trim:9071176,awning:2902576,canopy:3811868,crenel:!1,snow:!1,neon:!1,glow:0};case`circuitDay`:return{wall:12038566,plinth:7235680,upper:13157046,roof:4867390,fascia:3814444,accent:9251362,door:2762274,trim:9077880,awning:8007208,canopy:6051406,crenel:!0,snow:!1,neon:!1,glow:0};default:return{wall:12038566,plinth:7235680,upper:13157046,roof:4867390,fascia:3814444,accent:9251362,door:2762274,trim:9077880,awning:8007208,canopy:6051406,crenel:!0,snow:!1,neon:!1,glow:0}}}function El(){let e=typeof document<`u`?document.createElement(`canvas`):null,n=e?.getContext?.(`2d`);if(!n?.fillRect)return new S(new Uint8Array([120,120,140,255]),1,1);e.width=e.height=256;let r=we(5);n.fillStyle=`#161a2e`,n.fillRect(0,0,256,256);for(let e=4;e<256;e+=10)for(let t=3;t<256;t+=8){let i=r();n.fillStyle=i<.68?`#22263c`:i<.85?`#e8c27a`:i<.94?`#9fd0ee`:`#e889c4`,n.fillRect(t,e,5,6)}let i=new b(e);return i.wrapS=i.wrapT=t,i.colorSpace=O,i.anisotropy=4,i}function Dl(e,t,n,r=e=>[e.x,e.z]){if(e.length<n*2)return e.length?[e]:[];let i=new Map;for(let n of e){let[e,a]=r(n),o=Math.floor(e/t)+`,`+Math.floor(a/t),s=i.get(o);s||i.set(o,s={l:[],x:0,z:0}),s.l.push(n),s.x+=e,s.z+=a}let a=[...i.values()];for(let e of a)e.x/=e.l.length,e.z/=e.l.length;let o=a.filter(e=>e.l.length>=n);if(!o.length)return[e];for(let e of a)if(e.l.length<n){let t=o[0],n=1/0;for(let r of o){let i=(r.x-e.x)**2+(r.z-e.z)**2;i<n&&(n=i,t=r)}t.l.push(...e.l)}return o.map(e=>e.l)}var Ol=.85;function kl(t){let n=Cl(Sl,t),r=new je,l=[],u=null,f=null,p=null,m=null,g=null,_=null,b=null,x=null,S={rain:0,wet:0},C={},w={rain:0,sat:1,tint:[1,1,1],time:0,lift:0},T={fogNear:120,fogFar:780},O=2,ee=2048,te=1,re=1,M=null,ae=null,se=null,ce=null,le=null,pe=[],N=0,he=null,ye=[],be=null,xe=null,P=null,Se=[],F=null,I=null,Ce=null,L=null,Te=[],Ee=[],B=[],ke=(e,t,n=0)=>!B.some(r=>(r.x-e)**2+(r.z-t)**2<(r.r+n)**2),Ae=(e,t,n)=>B.push({x:e,z:t,r:n}),Me=[],Pe=1.2,U=(e,t,n,r,i,a=4)=>{let o=Math.cos(i),s=-Math.sin(i),c=Math.sin(i),l=Math.cos(i),u=[],d=Math.max(1,Math.ceil(n/a)),f=Math.max(1,Math.ceil(r/a));for(let i=0;i<=d;i++)for(let a=0;a<=f;a++){if(i>0&&i<d&&a>0&&a<f)continue;let p=(i/d-.5)*n,m=(a/f-.5)*r;u.push([e+o*p+c*m,t+s*p+l*m])}return u},W={hi:0,lo:0},Le=(e,t,n,r,i)=>{let a;if(n==null)a=[[e,t],[e+r,t],[e-r,t],[e,t+r],[e,t-r]];else{a=U(e,t,n,r,i);let o=Math.cos(i),s=-Math.sin(i),c=Math.sin(i),l=Math.cos(i),u=Math.max(2,Math.ceil(r/4));for(let i=0;i<=4;i++)for(let d=0;d<=u;d++){let f=(i/4-.5)*n,p=(d/u-.5)*r;a.push([e+o*f+c*p,t+s*f+l*p])}}let o=-1e9,s=1e9;for(let e of a){let t=Dt(e[0],e[1]);t>o&&(o=t),t<s&&(s=t)}return{hi:o,lo:s}},Re=(e,t,n,r,i,a=0,o=0)=>{let s=r==null?f.clearance(t,n)>=i+Pe+o:U(t,n,r,i,a).every(e=>f.clearance(e[0],e[1])>=Pe+o);return s&&(W=Le(t,n,r,i,a),Me.push(r==null?{kind:e,x:t,z:n,r:i,y:W.hi,lo:W.lo}:{kind:e,x:t,z:n,w:r,l:i,yaw:a,y:W.hi,lo:W.lo})),s},Be=(e,t,n,r,i,a,o)=>{let s=W,c=s.hi-s.lo+.8;c>.9&&e.box(t,s.lo-.8+c/2,n,r,c,i,a,o)},Ve=(e={})=>new qe({roughness:.9,metalness:0,...e}),q=(e={})=>Ve({vertexColors:!0,side:2,...e}),J=e=>(l.push(e),e),Ue={value:new z(0,1,0)},We={value:new Y(0)},Ke={value:0},Ye={value:1},Xe={value:0},Qe={value:1},$e={value:new z(0,-1e3,0)},tt={value:0},it={value:1},at=()=>{Ye.value=(O===0?0:O===1?.62:1)*(1+N*.85),Qe.value=O===0?0:O===1?.72:1},st=(e,{amp:t=.14,h0:n=1.2,h1:r=7,freq:i=1.55,tag:a=`w`}={})=>{let o=e.onBeforeCompile,s=e.customProgramCacheKey;return e.onBeforeCompile=(a,s)=>{o?.call(e,a,s),a.uniforms.uWindTime=Ke,a.uniforms.uWindAmt=Ye,a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)},e.customProgramCacheKey=()=>(s?s.call(e):``)+`wind_${a}_${t}_${n}_${r}_${i}`,e.userData.uWindAmt=Ye,e},ct=(e,t=!1)=>{let n=e.onBeforeCompile,r=e.customProgramCacheKey;return e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.uniforms.uCrowdTime=Xe,r.uniforms.uCrowdAmp=Qe,r.uniforms.uCrowdFocus=$e,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)},e.customProgramCacheKey=()=>(r?r.call(e):``)+(t?`crowdBody`:`crowdHead`),e},lt=e=>{let t=e.onBeforeCompile,n=e.customProgramCacheKey;return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWindTime=Ke,n.uniforms.uWindAmt=Ye,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)},e.customProgramCacheKey=()=>(n?n.call(e):``)+`flagWave`,e},dt=e=>{let t=e.onBeforeCompile,n=e.customProgramCacheKey;return e.onBeforeCompile=(e,n)=>{t(e,n),e.uniforms.uLeafSun=Ue,e.uniforms.uLeafTrans=We,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uLeafSun; uniform vec3 uLeafTrans;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          vec3 sunV = normalize((viewMatrix * vec4(uLeafSun, 0.0)).xyz);
          float look = pow(clamp(dot(-normalize(vViewPosition), sunV), 0.0, 1.0), 3.0);
          float away = clamp(0.5 - 0.5 * dot(normal, sunV), 0.0, 1.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * uLeafTrans * look * away * away;
        }`)},e.customProgramCacheKey=()=>n()+`leafT`,e},ft=()=>{m&&(Ue.value.copy(m.userData.dir),We.value.copy(m.color).multiplyScalar(n.night?0:m.intensity*.7/Math.PI),We.value.r*=1,We.value.g*=1.06,We.value.b*=.55)},mt=(e,t,n,i=!1,a=!0)=>{let o=new s(J(e.geometry()),t);return o.name=n,o.matrixAutoUpdate=!1,o.updateMatrix(),o.castShadow=i,o.receiveShadow=a,r.add(o),o},gt=(e,t,n=0)=>{let r=f.at(e,t);return r.y+=n,[r.x,r.y,r.z]};function _t(e,t,n){let r=f,i=r.n,a=0xde0b6b3a7640000,o=0;for(let n=0;n<i;n+=3){let i=e-r.px[n],s=t-r.pz[n],c=i*i+s*s;c<a&&(a=c,o=n)}let s=o;for(let n=-3;n<=3;n++){let c=(s+n+i)%i,l=e-r.px[c],u=t-r.pz[c],d=l*l+u*u;d<a&&(a=d,o=c)}let c=e-r.px[o],l=t-r.pz[o],u=c*r.tx[o]+l*r.tz[o],p=(r.py[(o+1)%i]-r.py[(o-1+i)%i])/(2*r.ds);return n.i=o,n.y=r.py[o]+d(u,-r.ds,r.ds)*p,n.dist=Math.sqrt(a),n.d=c*r.nx[o]+l*r.nz[o],n.s=o*r.ds+u,n}let yt={};function St(e,t,r=yt){let i=f;_t(e,t,r);let a=r.dist-i.half[r.i];r.e=a;let o=n.ground.amp*j(110,340,a),s=(Math.sin(e*.011+1.3)*Math.cos(t*.013+.4)*.5+Math.sin(e*.027+t*.019)*.28+Math.sin(t*.045-e*.03)*.12+.3+(ze(e/150+3.7,t/150-1.9)-.5)*.7)*o+(Math.sin(e*.09)*Math.cos(t*.08)*1.2+(Oe(e/34+9.1,t/34+4.3)-.5)*2.4)*j(40,100,a);for(let n=0;n<Ee.length;n++){let r=Ee[n],i=e-r.x,o=t-r.z,c=i*i+o*o;if(c>=r.r2)continue;let l=Math.sqrt(c)/r.r*(.82+.36*Oe(e/47+r.ph,t/47-r.ph)),u=1-Math.min(1,l*l);s+=r.flat?r.h*j(.05,.3,u)+(u>0?.06*r.h*Oe(e/23,t/23)*j(.05,.3,u):0):r.h*u*u+r.h*u*.22*(1-Math.abs(2*Oe(e/31+r.ph,t/31)-1))*j(40,120,a)}let l=c(r.y-.15-.45*(1-j(10,26,a)),s,j(24,100,a));if(!n.sea)return l;let u=n.sea.mask(e,t)*j(28,70,a);return c(l,n.sea.level-7,u)}function Ct(e,t){return f.clearance(e,t)}function Dt(e,t){return St(e,t,{})}function At(t,l){u=t,f=l;let w=l,N=w.n,F=w.length,I=we(l.seed??7),Ce=n.ground.hills;if(b=u.fog,x=u.background,u.background=new Y(n.sky.bot),T.fogNear=n.fog[0],T.fogFar=n.fog[1],u.fog=new He(n.sky.bot,T.fogNear,T.fogFar*re),Ce&&Ce.n){let e=we((l.seed??7)*13+5),t=0,r=0;for(let e=0;e<N;e++)t+=w.px[e],r+=w.pz[e];t/=N,r/=N;let i=w.at(0,w.halfAt(0)+60);for(let a=0;a<400&&Ee.length<Ce.n;a++){let a=e()*Math.PI*2,o=60+e()*520,s=t+Math.cos(a)*o,l=r+Math.sin(a)*o,u=c(Ce.r[0],Ce.r[1],e()),d=c(Ce.h[0],Ce.h[1],e()*e())*(.6+.4*u/Ce.r[1]);w.clearance(s,l)<u*.3+26||Math.hypot(s-i.x,l-i.z)<u+150||n.sea&&n.sea.mask(s,l)>.02||Ee.some(e=>Math.hypot(e.x-s,e.z-l)<(e.r+u)*.42)||Ee.push({x:s,z:l,r:u,r2:u*u,h:d,ph:e()*20,flat:!!Ce.flat})}}g=new bt(n.hemi.sky,n.hemi.ground,n.hemi.intensity),m=new oe(n.sun.color,n.sun.intensity),m.userData.dir=new z(...n.sun.dir).normalize(),m.position.copy(m.userData.dir).multiplyScalar(260),m.castShadow=!0,m.shadow.mapSize.set(ee,ee),Object.assign(m.shadow.camera,{near:100,far:460,left:-90,right:90,top:90,bottom:-90}),m.shadow.bias=-12e-5,m.shadow.normalBias=.06,m.shadow.radius=2.5,m.shadow.blurSamples=8,m.shadow.intensity=1,r.add(g,m,m.target),ft(),C.asphalt=J(xt(Ve({vertexColors:!0,side:2,roughness:n.mood.asphalt}),n.road));let L=n.ground,Te={fine:.2,fineScale:5.3,mid:.2,midScale:13,coarse:.16,coarseScale:83,bump:.3,patch:L.patch,patchAmt:L.patchAmt??0,patch2:L.patch2,patch2Amt:L.patch2Amt??0,slope:L.slope||null,strata:L.strata||null,grid:L.grid||null};C.terrain=J(Et(q(),Te)),C.verge=J(Et(q(),{...Te,mow:{w:3.6,amt:.1,near:25,lush:.6,dry:.35}})),C.deco=J(Et(q(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0})),C.walls=J(Et(q(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0,surf:!0})),C.facade=J(Et(q(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0,courses:n.facade,surf:!0})),C.glass=J(Ve({color:5924466,roughness:.1,metalness:.8,envMapIntensity:1})),n.night&&(C.glow=J(new Tt({vertexColors:!0}))),C.fence=J(Ve({map:Ie(),transparent:!0,depthWrite:!1,side:2,roughness:.55,metalness:.5,color:n.night?12106952:10133672})),C.pit=J(Et(Ve({vertexColors:!0,side:2,roughness:n.mood.asphalt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{fine:.16,fineScale:2.3,mid:.14,midScale:5.7,coarse:.12,coarseScale:41,rough:.08,patch:[.38,.38,.39],patchAmt:.5})),C.decal=J(Et(q({polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{fine:.12,fineScale:2.1,mid:.12,midScale:4,coarse:0,coarseScale:50})),C.kerb=J(Et(q({roughness:.58,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{fine:.1,fineScale:1.7,mid:.1,midScale:3.3,coarse:.05,coarseScale:29,rough:.08,kerbRib:!0})),C.decal2=J(q({polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),C.gravel=J(Et(q({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{fine:.36,fineScale:1.5,mid:.16,midScale:1.9,coarse:.1,coarseScale:23,bump:.45})),C.tire=J(Ve({roughness:.92})),C.ao=J(new Tt({color:0,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,side:2,forceSinglePass:!0})),C.aoInst=J(C.ao.clone()),C.foliage=J(st(Et(Ve({vertexColors:!0,roughness:.82}),{fine:.22,fineScale:4.7,mid:.2,midScale:9.1,coarse:.1,coarseScale:37,vertical:!0}),{amp:.1,h0:1.2,h1:6.8,freq:1.55,tag:`core`})),C.trunk=J(Et(Ve({color:6964262,vertexColors:!0}),{fine:.25,fineScale:.9,mid:.15,midScale:3,coarse:0,vertical:!0})),C.leaf=J(st(dt(Yc(Et(Ve({vertexColors:!0,map:qc(),alphaTest:.38,roughness:.8}),{fine:.18,fineScale:4.7,mid:.2,midScale:9.1,coarse:.12,coarseScale:37,vertical:!0}),Ol)),{amp:.16,h0:1.4,h1:7.5,freq:1.55,tag:`leaf`})),n.trees===`alpine`&&(C.leafSnow=J(st(Yc(Ve({color:15922939,map:qc(),alphaTest:.38,roughness:.85}),.4),{amp:.11,h0:1.4,h1:7.5,freq:1.35,tag:`snow`}))),r.userData.wind={time:Ke,amt:Ye},r.userData.crowdAnim={time:Xe,amp:Qe,focus:$e},at();let De=new ut,B=(e,t,n,r,i,a,o=1.6)=>{let s=Math.cos(a),c=-Math.sin(a),l=Math.sin(a),u=Math.cos(a),d=r/2+o,f=i/2+o,p=(r,i)=>[e+s*r+l*i,t+.07,n+c*r+u*i];De.quad(p(-d,-f),p(d,-f),p(d,f),p(-d,f),0)},U=J(new i({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new Y(n.sky.top)},bot:{value:new Y(n.sky.bot)},sunDir:{value:m.userData.dir.clone()},sunAmt:{value:n.sky.sunGlow},cAmt:{value:+!!n.clouds},cCover:{value:n.cloudCover??.42},cCol:{value:new Y().setScalar(n.cloudTint??.92)},cOct:{value:O===0?1:O>=2?4:3},cTime:{value:0},cRain:{value:0},cSeed:{value:(l.seed??7)*.618%1*40}},vertexShader:`varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 bot; uniform vec3 sunDir; uniform float sunAmt;
        uniform float cAmt; uniform float cCover; uniform vec3 cCol; uniform float cOct; uniform float cTime; uniform float cRain; uniform float cSeed;
        varying vec3 vD;
        float h12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
        float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
          return mix(mix(h12(i), h12(i + vec2(1.0, 0.0)), f.x), mix(h12(i + vec2(0.0, 1.0)), h12(i + vec2(1.0, 1.0)), f.x), f.y); }
        float fbm(vec2 p, float oct){
          float v = vn(p) * 0.54, w = 0.54;
          if (oct > 1.5) { v += vn(p * 2.07 + vec2(7.1, 3.3)) * 0.27; w += 0.27; }
          if (oct > 2.5) { v += vn(p * 4.33 + vec2(1.7, 9.2)) * 0.13; w += 0.13; }
          if (oct > 3.5) { v += vn(p * 8.71 + vec2(5.4, 2.8)) * 0.06; w += 0.06; }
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
        }`}));p=new s(J(new ge(1e3,16,10)),U),p.renderOrder=-10,p.frustumCulled=!1,r.add(p);let Le=-760,Ue=-520;{let e=new Float32Array(115173),t=new Float32Array(115173),i=new Float32Array(38391),a={},o=K(n.ground.g1),c=K(n.ground.g2),l=K(n.ground.far),u=K(n.ground.rock),d=new Y,f=n.sea?K(n.sea.sand):null;for(let t=0;t<191;t++)for(let n=0;n<201;n++){let r=Le+n*8,o=Ue+t*8,s=t*201+n;e[s*3]=r,e[s*3+1]=St(r,o,a),e[s*3+2]=o,i[s]=a.e}let p=n.trees===`alpine`||n.night;for(let r=0;r<191;r++)for(let a=0;a<201;a++){let s=Le+a*8,m=Ue+r*8,h=r*201+a,g=e[h*3+1],_=i[h],v=e[(r*201+Math.min(200,a+1))*3+1]-e[(r*201+Math.max(0,a-1))*3+1],y=e[(Math.min(190,r+1)*201+a)*3+1]-e[(Math.max(0,r-1)*201+a)*3+1],b=Math.hypot(v,y)/16;d.copy(o).lerp(c,j(.3,.7,ze(s/61+2.3,m/61-5.1))).lerp(l,j(60,240,_)*(.75+.25*Oe(s/130,m/130)));let x=Math.max(j(n.ground.rockFrom,n.ground.rockFrom+22,g)*.8,j(.36,.62,b+(Oe(s/19,m/19)-.5)*.16)*.35);d.lerp(u,x),f&&d.lerp(f,j(n.sea.level+3.5,n.sea.level+.5,g)*j(20,34,_)),d.offsetHSL(0,0,(Oe(s/27+1.7,m/27+8.2)-.5)*(p?.04:.07)),t[h*3]=d.r,t[h*3+1]=d.g,t[h*3+2]=d.b}let m=[];for(let e=0;e<190;e++)for(let t=0;t<200;t++){let n=e*201+t,r=n+1,i=n+201,a=i+1;m.push(n,i,r,r,i,a)}let h=J(new ie);h.setAttribute(`position`,new ne(e,3)),h.setAttribute(`color`,new ne(t,3)),h.setIndex(m),h.computeVertexNormals();let g=new s(h,C.terrain);g.name=`terrain`,g.frustumCulled=!1,g.receiveShadow=!0,r.add(g)}let We=new ut,qe=new ut,_t=new ut,At=new ut,jt=new ut,Mt=new ut,Nt=K(4540493);{let e=new Float32Array(N),t=new Float32Array(N),i=new Float32Array(N);for(let t=0;t<N;t++)e[t]=Math.min(88,Math.sqrt(24/Math.max(1e-4,Math.abs(w.lineK[t]))));let a=Float32Array.from(e);for(let e=0;e<2;e++)for(let e=N-1;e>=0;e--)a[e]=Math.min(a[e],Math.sqrt(a[(e+1)%N]**2+52*w.ds));for(let e=0;e<N;e++){let n=(e+1)%N;t[e]=d((a[e]*a[e]-a[n]*a[n])/(2*w.ds*26),0,1),i[e]=d(Math.abs(w.lineK[e])*a[e]*a[e]/24,0,1)}for(let e=F-64;e<F+30;e+=w.ds){let n=Math.floor((e%F+F)%F/w.ds)%N;t[n]=Math.max(t[n],.45)}let o=w._smooth(t,3),c=w._smooth(i,4),l=[],u=[],f=[],p=[],m=K(n.road.color),h=(e,t,n)=>{l.push(w.px[e]+w.nx[e]*t,w.py[e]+w.liftAt(e,t),w.pz[e]+w.nz[e]*t),u.push(m.r,m.g,m.b),f.push(t,n,w.line[e],o[e]),p.push(w.half[e],c[e])};for(let e=0;e<N;e++){let t=(e+1)%N,n=e*w.ds,r=(e+1)*w.ds,i=w.half[e],a=w.half[t];h(e,-i,n),h(t,a,r),h(e,i,n),h(e,-i,n),h(t,-a,r),h(t,a,r)}let g=J(new ie);g.setAttribute(`position`,new nt(l,3)),g.setAttribute(`color`,new nt(u,3)),g.setAttribute(`aRoad`,new nt(f,4)),g.setAttribute(`aRoad2`,new nt(p,2)),g.computeVertexNormals();let _=new s(g,C.asphalt);_.name=`asphalt`,_.matrixAutoUpdate=!1,_.updateMatrix(),_.receiveShadow=!0,r.add(_)}kt(We,w,e=>w.pitTaper[e]>.02?[w.half[e],w.half[e]+wt.asphalt*w.pitTaper[e],0,Nt]:null);let Pt=K(14474454),Ft=K(15120924),It=K(12851732);for(let e of[1,-1])kt(qe,w,t=>e>0&&w.pitTaper[t]>.5?null:e>0?[w.half[t]-.62,w.half[t]-.3,.045,Pt]:[-w.half[t]+.3,-w.half[t]+.62,.045,Pt]);kt(qe,w,e=>w.pitTaper[e]>.5?[w.half[e]+.1,w.half[e]+.5,.045,Pt]:null),kt(qe,w,e=>w.pitTaper[e]>.5?[w.half[e]+wt.lane+3.4,w.half[e]+wt.lane+3.8,.045,Ft]:null);{let e=(w.pit.entry%F+F)%F,t=w.halfAt(e);for(let n=0;n<3;n++){let r=e+n*.55,i=n&1?Ft:Pt;qe.quad(gt(r,t+.4,.05),gt(r+.5,t+.4,.05),gt(r+.5,t+8.5,.05),gt(r,t+8.5,.05),i)}}let Lt=new Y,Rt=(e,t,n,r=1)=>(Lt.copy(K(e)).lerp(K(t),n).multiplyScalar(r),Lt.clone()),zt=K(n.ground.g1),Bt=K(n.ground.g2),Vt=K(n.gravel[0]),Ht=K(n.gravel[1]),Ut=n.night?.8:.74,Wt=[],Gt=(e,t)=>{if(!w.kerb[e]||t>0&&w.pitTaper[e]>.02)return 0;let n=Math.min(1.35,(t>0?w.runL[e]:w.runR[e])-.2);return n<.25?0:n};for(let e of[1,-1]){let t=t=>{let n=e>0?w.pitTaper[t]:0,r=e>0?w.leftWall[t]:w.rightWall[t],i=w.half[t]+wt.asphalt*n,a=Math.max(.3,r-i),o=.55+.45*Oe(t*.21,e*3.3),s=Rt(zt,Bt,.3+.3*Oe(t*.05,e*7.7)),c=n>.02||w.squeeze[t],l=c?Rt(5593180,4671821,o):Rt(s,Ht,.62*o,Ut),u=c?Rt(6053731,5264215,o):Rt(s,Ht,.2*o,.93),d=c?Rt(4869200,4211270,o):Rt(s,2765600,.26,.9);return{d:[i,i+Math.min(.7,a*.3),i+Math.min(3.2,a*.62),r,r+4.5],y:[-.004,-.06,-.06,-.06,-.85],c:[l,u,c?u:s,d,c?d:s]}},n=t(0);for(let r=0;r<N;r++){let i=(r+1)%N,a=t(i);for(let t=0;t<4;t++){let o=R(w,r,e*n.d[t],n.y[t]),s=R(w,i,e*a.d[t],a.y[t]),c=R(w,i,e*a.d[t+1],a.y[t+1]),l=R(w,r,e*n.d[t+1],n.y[t+1]);Mt.tri3(o,s,c,n.c[t],a.c[t],a.c[t+1]),Mt.tri3(o,c,l,n.c[t],a.c[t+1],n.c[t+1]);let u=n.d[t]-n.d[0],d=a.d[t]-a.d[0],f=a.d[t+1]-a.d[0],p=n.d[t+1]-n.d[0];Wt.push(u,d,f,u,f,p)}n=a}for(let t=0;t<N;t++){let n=(t+1)%N,r=Gt(t,e),i=Gt(n,e);if(!r||!i)continue;let a=((t|0)&1)==1?It:Pt,o=Rt(a,1842206,.42),s=Rt(a,3815992,.5),c=.085,l=(t,n,r,i,a)=>R(w,t,e*(n+r*i),a),u=w.half[t],d=w.half[n],f=l(t,u,r,0,.012),p=l(n,d,i,0,.012),m=l(t,u,r,.2,c),h=l(n,d,i,.2,c),g=l(t,u,r,1,c*.45),_=l(n,d,i,1,c*.45),v=l(t,u,r,1,-.06),y=l(n,d,i,1,-.06);At.tri3(f,p,h,o,o,a),At.tri3(f,h,m,o,a,a),At.quad(m,h,_,g,a),At.quad(g,_,y,v,s)}for(let t=0;t<N;t++){let n=(t+1)%N,r=t=>{if(!w.gravel[t]||e>0&&w.pitTaper[t]>.02)return null;let n=w.half[t]+1.6,r=w.half[t]+(e>0?w.runL[t]:w.runR[t]);return r<n+.3?null:[n,r]},i=r(t),a=r(n);if(!i||!a)continue;let o=.94+.12*Oe(t*.37,e*5.1),s=Rt(Vt,Ht,.5,o*1.08),l=Rt(Ht,6971992,.3,o*.86),u=c(i[0],i[1],.6),d=c(a[0],a[1],.6),f=R(w,t,e*i[0],-.03),p=R(w,n,e*a[0],-.03),m=R(w,n,e*d,-.03),h=R(w,t,e*u,-.03),g=R(w,n,e*a[1],-.03),_=R(w,t,e*i[1],-.03);jt.quad(f,p,m,h,s),jt.tri3(h,m,g,s,s,l),jt.tri3(h,g,_,s,l,l)}}for(let e=0;e<2;e++)for(let t=-9;t<9;t++){let n=-.6+e*.6,r=t+e&1?1118481:16316664;_t.quad(gt(n,t,.045),gt(n+.6,t,.045),gt(n+.6,t+1,.045),gt(n,t+1,.045),r)}for(let e=0;e<10;e++){let t=Math.floor(e/2),n=e%2,r=F-10-t*9-n*4.5,i=n?-3.2:3.2,a=r+3;qe.quad(gt(a,i-1.3,.05),gt(a+.6,i-1.3,.05),gt(a+.6,i+1.3,.05),gt(a,i+1.3,.05),Pt);for(let e of[-1.3,1.3])qe.quad(gt(a-1.5,i+e-.25,.05),gt(a,i+e-.25,.05),gt(a,i+e+.25,.05),gt(a-1.5,i+e+.25,.05),Pt)}for(let e=0;e<10;e++){let t=(w.boxU(e)%F+F)%F,n=w.halfAt(t),r=n+wt.lane+3.5,i=n+wt.asphalt;for(let e of[-6.5,6.5])qe.quad(gt(t+e-.3,r,.05),gt(t+e+.3,r,.05),gt(t+e+.3,i,.05),gt(t+e-.3,i,.05),Pt);let a=Rt(_o[e].c1,0,.08),o=n+wt.box;qe.quad(gt(t-5,o-1.3,.04),gt(t+5,o-1.3,.04),gt(t+5,o+1.3,.04),gt(t-5,o+1.3,.04),a),Ya(qe,gt,w,e,Rt(_o[e].c2,0,.22))}if(xl(n.name)?.paintPitLane?.({mark:qe,track:w,at:gt,id:w.id}),mt(Mt,C.verge,`verge`).geometry.setAttribute(`aMow`,new nt(Wt,1)),mt(We,C.pit,`pitlane`),mt(qe,C.decal,`markings`),mt(_t,C.decal2,`startline`).renderOrder=1,mt(At,C.kerb,`kerbs`),mt(jt,C.gravel,`gravel`),n.puddles){let e=new ut,t=[K(3093304),K(3356477),K(2830132)];for(let n=4;n<N;n+=6){let r=(n&2?1:-1)*w.half[n]*.42,i=1.5+n%5*.28,a=2.8+n%4*.45,o=n*w.ds;e.quad(gt(o,r-i,.055),gt(o+a,r-i*.8,.055),gt(o+a,r+i*.85,.055),gt(o,r+i,.055),t[n%3])}Jt=mt(e,C.decal2,`puddles`)}let Kt=new ut(!0),qt=[.7,.4,0],X=[.6,.45,0],Xt=[0,0,.8],Zt=[0,0,.45],$t=[0,0,0],en=[K(12566715),K(11711406)],tn=[K(9078397),K(7828331),K(9670276),K(7104608)],nn=K(10657170),rn=[K(2765124),K(3423310),K(2370106)],an=[12726306,2052788,14464032,1776934,14211284,2463410,13922844,6437040,2919496].map(K),on=.6,sn=[K(11844288),K(9344155),K(7106936)],cn=[],ln=[],un=e=>{let t=Math.sin(e*91.7+(l.seed??7)*3.1)*43758.5453;return t-Math.floor(t)},dn=e=>Math.abs(Ge(e*w.ds,F))<260,pn=(e,t)=>n.wall===`city`&&w.runoff[e]<12?`city`:w.runoff[e]<6?`stone`:n.barrier!==`mixed`||w.runoff[e]<13||dn(e)||un(Math.floor(e/28)*2+ +(t>0))<.42?`conc`:`armco`;for(let e of[1,-1]){let t=t=>e>0?w.leftWall[t]:w.rightWall[t],n=(e,t,n,r,i,a,o,s=o)=>{let c=R(w,e,n,i),l=R(w,t,r,i),u=R(w,t,r,a),d=R(w,e,n,a);Kt.tri3(c,l,u,o,o,s),Kt.tri3(c,u,d,o,s,s)},r=(e,t,n,r,i,a,o,s)=>Kt.quad(R(w,e,n,o),R(w,t,r,o),R(w,t,a,o),R(w,e,i,o),s);for(let i=0;i<N;i++){let a=(i+1)%N;if(e>0&&(w.pitTaper[i]>.02||w.pitTaper[a]>.02))continue;let o=pn(i,e),s=t(i),l=t(a);if(o===`armco`){Kt.surface(...qt);for(let[t,n]of[[.3,.6],[.68,.98]]){let r=(t+n)/2;Kt.quad(R(w,i,e*s,t),R(w,a,e*l,t),R(w,a,e*(l-.07),r),R(w,i,e*(s-.07),r),sn[1]),Kt.quad(R(w,i,e*(s-.07),r),R(w,a,e*(l-.07),r),R(w,a,e*l,n),R(w,i,e*s,n),sn[0])}if(Kt.surface(...X),!(i&1)){let t=R(w,i,e*(s+.09),0);Kt.box(t[0],t[1]+.45,t[2],.16,1.15,.12,w.theta[i],sn[2],32)}continue}let u=o===`city`,d=o===`stone`,f=e=>u?c(2.6,4.6,j(12,5.2,w.runoff[e])):d?c(1.1,3.2,j(6,2,w.runoff[e])):1.1,p=f(i),m=o===pn(a,e)?f(a):p,h=u?rn[(i>>2)%3]:d?tn[((i>>1)+(Math.floor(p)&1)*2+i*7%3)%4]:en[i>>2&1],g=Rt(h,u?790036:4867646,.55),_=u?.55:d?1:.45,v=Rt(h,2105894,.3);if(Kt.surface(...o===`conc`?Xt:d?Zt:$t),u||n(i,a,e*s,e*l,-.1,.22,g,h),o===`conc`){n(i,a,e*s,e*l,.22,on,h);let t=Math.floor(i/12)+(e>0?3:0),o=i%12==0?K(1711138):an[t*7%an.length];n(i,a,e*s,e*l,on,1.1,o),r(i,a,e*s,e*l,e*(s+_),e*(l+_),1.1,K(9342860)),n(i,a,e*(s+_),e*(l+_),-.9,1.1,v,h);let c=e*(s+.3),u=e*(l+.3),d=i*w.ds/1.3,f=(i+1)*w.ds/1.3,p=3.5,m=R(w,i,c,1.1),g=R(w,a,u,1.1),y=R(w,a,u,p),b=R(w,i,c,p),x=R(w,a,e*(l-.4),4.1),S=R(w,i,e*(s-.4),4.1);cn.push(...m,...g,...y,...m,...y,...b,...b,...y,...x,...b,...x,...S),ln.push(d,0,f,0,f,2.4/1.3,d,0,f,2.4/1.3,d,2.4/1.3,d,0,f,0,f,.7,d,0,f,.7,d,.7),i&1||(Kt.surface(...X),Kt.box(m[0],m[1]+2.4/2,m[2],.1,2.4,.1,w.theta[i],sn[2],32),Kt.quad(R(w,i,c+e*.05,p),R(w,i,c-e*.05,p),R(w,i,e*(s-.45),4.12),R(w,i,e*(s-.35),4.16),sn[2]),Kt.surface(...Xt))}else{if(u){let t=Rt(rn[(i>>2)%3],9080992,.4);if(n(i,a,e*s,e*l,-.1,1,g,t),!(i&3)){let t=R(w,i,e*(s-.02),.22),n=R(w,a,e*(l-.02),.22),r=.12;Kt.quad(t,[t[0]+(n[0]-t[0])*r,t[1],t[2]+(n[2]-t[2])*r],[t[0]+(n[0]-t[0])*r,1+t[1]-.22,t[2]+(n[2]-t[2])*r],[t[0],1+t[1]-.22,t[2]],1711656)}let r=Math.floor(i/12)+(e>0?5:0),o=i%12==0;if(n(i,a,e*s,e*l,1,p-.28,o?K(1316380):Rt(an[r*7%an.length],0,.25)),n(i,a,e*s,e*l,p-.28,p,K(14673134)),p>=3.5){let t=e*(s+.27),n=e*(l+.27),r=i*w.ds/1.3,o=(i+1)*w.ds/1.3,c=1.6,u=c/1.3,d=R(w,i,t,p),f=R(w,a,n,m),h=R(w,a,n,m+c),g=R(w,i,t,p+c);cn.push(...d,...f,...h,...d,...h,...g),ln.push(r,0,o,0,o,u,r,0,o,u,r,u),i&1||(Kt.surface(...X),Kt.box(d[0],d[1]+c/2,d[2],.1,c,.1,w.theta[i],sn[2],32),Kt.surface(...$t))}}else n(i,a,e*s,e*l,.22,p,h,(pn(a,e),h));Math.abs(m-p)>.01&&Kt.tri3(R(w,i,e*s,p),R(w,a,e*l,p),R(w,a,e*l,m),h,h,h);let t=u&&i>>3&1?K(16722902):u?K(5857908):nn;Kt.quad(R(w,i,e*s,p),R(w,a,e*l,m),R(w,a,e*(l+_),m),R(w,i,e*(s+_),p),t);let r=R(w,i,e*(s+_),-.9),o=R(w,a,e*(l+_),-.9);Kt.quad(r,o,R(w,a,e*(l+_),m),R(w,i,e*(s+_),p),v)}}kt(De,w,t=>{if(e>0&&w.pitTaper[t]>.02)return null;let n=e>0?w.leftWall[t]:w.rightWall[t];return e>0?[n-1.8,n,.06,0]:[-n,-n+1.8,.06,0]})}Kt.surface(...Xt);{let e=Tl(n),t=e.snow?16251903:e.accent;for(let n=0;n<N;n++){let r=(n+1)%N,i=w.pitWallH[n],a=w.pitWallH[r];if(i<.08||a<.08)continue;let o=w.pitWall[n],s=w.pitWall[r],c=o+.42,l=s+.42;Kt.quad(R(w,n,o,.02),R(w,r,s,.02),R(w,r,s,a),R(w,n,o,i),e.wall),Kt.quad(R(w,n,c,.02),R(w,n,c,i),R(w,r,l,a),R(w,r,l,.02),e.plinth),Kt.quad(R(w,n,o,i),R(w,r,s,a),R(w,r,l,a),R(w,n,c,i),t)}}if(mt(Kt,C.walls,`walls`,!0,!0),cn.length){let e=J(new ie);e.setAttribute(`position`,new nt(cn,3)),e.setAttribute(`uv`,new nt(ln,2)),e.computeVertexNormals();let t=new s(e,C.fence);t.name=`fence`,t.matrixAutoUpdate=!1,t.updateMatrix(),t.renderOrder=2,r.add(t)}if(n.snowbanks){let e=new ut,t=[K(16251903),K(14149366),K(15660283)];for(let n of[1,-1])for(let r=0;r<N;r++){let i=(r+1)%N;if(n>0&&(w.pitTaper[r]>.02||w.pitTaper[i]>.02))continue;let a=n>0?w.leftWall[r]:w.rightWall[r],o=n>0?w.leftWall[i]:w.rightWall[i],s=n*(a+.5),c=n*(a+5.4),l=n*(o+.5),u=n*(o+5.4),d=t[(r>>2)%3];e.quad(R(w,r,s,1.55),R(w,i,l,1.55),R(w,i,u,.05),R(w,r,c,.05),d),e.quad(R(w,r,s,.02),R(w,r,s,1.55),R(w,i,l,1.55),R(w,i,l,.02),t[0])}mt(e,C.deco,`snowbanks`,!0,!0)}{let e=[];for(let t=0;t<N;t+=1){if(!w.kerb[t]||w.runoff[t]<8)continue;let n=w.kappaS[t]>0?-1:1;if(n>0&&w.pitTaper[t]>.02)continue;let r=n>0?w.leftWall[t]:w.rightWall[t];for(let i=0;i<2;i++){let a=(t+1)%N,o=i*.5,s=c(w.px[t]+w.nx[t]*n*(r-.6),w.px[a]+w.nx[a]*n*(r-.6),o),l=c(w.pz[t]+w.nz[t]*n*(r-.6),w.pz[a]+w.nz[a]*n*(r-.6),o);e.push([s,c(w.py[t]+w.liftAt(t,n*(r-.6)),w.py[a]+w.liftAt(a,n*(r-.6)),o),l,t*2+i])}}let t=J(de([new h(.58,.58,.5,8,1,!0),new D(.58,8).rotateX(-Math.PI/2).translate(0,.25,0)])),n=new fe,i=new Y,a=[16119285,15083039,2763312,2763312];for(let o of Dl(e,320,60,e=>[e[0],e[2]])){let e=new G(t,C.tire,o.length*3);o.forEach(([t,r,o,s],c)=>{for(let l=0;l<3;l++)n.makeTranslation(t,r+.25+l*.5,o),e.setMatrixAt(c*3+l,n),e.setColorAt(c*3+l,i.setHex(a[(s+l)%4]))}),e.computeBoundingSphere(),e.name=`tyres`,e.frustumCulled=!0,e.castShadow=!0,e.receiveShadow=!0,r.add(e),(r.userData.lowNoCast||=[]).push(e)}}let Z=new ut(!0),Q=new ut(!0),mn=new ut,hn=n.night?new ut:null,gn=new ut(!0),_n=new ut,vn=n.night?new ut:null,yn=we((l.seed??7)*23+11),bn=()=>{let e=yn();return e<.35?1711658:e<.85?15251552:10473710},xn=(e,t,n,r,i,a,o,s=!1)=>{hn?(s?vn:hn).box(e,t,n,r,i,a,o,bn(),48):(s?_n:mn).box(e,t,n,r,i,a,o,16777215,48)};function Sn(e,t,n,r,i,a,o,s,c,l,u=!0,d=15262938,f=!1){let p=r<0?-1:1;for(let m=0;m<l;m++){let h=i+(m+.5)/l*(a-i),g=(t,i)=>n===`a`?e(r+p*t,i,h):e(h,i,r+p*t),_=(e,t,r)=>n===`a`?[e,t,r]:[r,t,e],v=g(.08,o);if(xn(v[0],v[1],v[2],..._(.04,c,s),t,f),!u)continue;let y=g(.04,o);gn.box(y[0],y[1],y[2],..._(.08,c+.16,s+.16),t,d,32);let b=g(.1,o-c/2-.1);gn.box(b[0],b[1],b[2],..._(.2,.12,s+.34),t,d)}}let Cn=[3819104,5662078,9080210,13618114,2895153,9866096,6252112,8012358,11048548,10115664,9347768,12365462,4868690,7240810],wn=_o.map(e=>Rt(K(e.c1),8421504,.15).getHex()),Tn=(e,t)=>{let n=Math.sin(e*12.9898+t*78.233+(l.seed??7)*1.7)*43758.5453;return n-Math.floor(n)},En=[15845792,14262899,11038794,8014381],Dn=[],On=[];{let e=w.halfAt(0),t=w.thetaAt(0),n=10133931,i=1185052,a=Ia(e),o=a.pit-a.outer;Z.surface(.6,.38);for(let e of[a.pit,a.outer]){let r=w.at(0,e);Z.box(r.x,r.y+4.7,r.z,.72,9.4,.72,t,n),Z.box(r.x,r.y+.35,r.z,1.45,.7,1.45,t,i),Z.box(r.x,r.y+9.28,r.z,1.05,.55,1.05,t,i)}let c=w.at(0,(a.pit+a.outer)/2);Z.box(c.x,c.y+9.72,c.z,o+1.1,.55,.95,t,n),Z.box(c.x,c.y+10.08,c.z,o+1.35,.16,1.15,t,14146530),Z.box(c.x,c.y+9.32,c.z,o,.18,1.2,t,i);let l=[],u=[],d=0,f=new z(Math.sin(t),0,Math.cos(t));for(let e=0;e<5;e++){let r=(e-2)*2.55,i=w.at(-.15,r);Z.box(i.x,i.y+8.58,i.z,1.85,1.28,.38,t,460812),Z.box(i.x,i.y+9.18,i.z,2,.08,.48,t,n);let a=H(et,i.x,i.y+8.58,i.z,16777215,t,1.15,.82,.1),o=H(et,i.x,i.y+8.58,i.z,16777215,t,1.5,1.08,.05);a.translate(-f.x*.26,0,-f.z*.26),o.translate(-f.x*.32,0,-f.z*.32);let s=a.attributes.position.count,c=o.attributes.position.count;u.push({c0:d,cn:s,h0:d+s,hn:c}),d+=s+c,l.push(a,o)}Z.surface();let p=J(de(l)),m=J(new Tt({vertexColors:!0,fog:!1,toneMapped:!1})),h=new s(p,m);h.name=`startlights`,h.frustumCulled=!1,r.add(h),_={geo:p,pods:u,mat:m},fn(0)}let kn=0;function An(e,t,r,i,a,o=null){let s=1.15,c=w.at(e,t),l=w.thetaAt(e),u=Math.cos(l),d=-Math.sin(l),f=Math.sin(l),p=Math.cos(l),m=i*2;if(!Re(`stand`,c.x+u*(m/2+1)*a,c.z+d*(m/2+1)*a,m+5,r+3,l))return!1;let h=n.standPalettes?n.standPalettes[kn++%n.standPalettes.length]:null;if(c.y=W.hi,o!=null&&o>c.y){c.y=o;let e=o-W.lo+.8;Z.box(c.x+u*(m/2+.5)*a,W.lo-.8+e/2,c.z+d*(m/2+.5)*a,m+1.5,e,r+1,l,h?h.wall:9277593)}else Be(Z,c.x+u*(m/2+.5)*a,c.z+d*(m/2+.5)*a,m+5,r+3,l,9277593);let g=(e,t,n)=>[c.x+u*e*a+f*n,c.y+t,c.z+d*e*a+p*n];for(let t=0;t<i;t++){let n=t*2;Z.box(c.x+u*(n+1)*a,c.y+(t+1)*s/2,c.z+d*(n+1)*a,2,(t+1)*s,r,l,e=>e===4?t&1?12764362:11843262:h?h.risers[t&1]:t&1?4872824:4082792,32);for(let i=.5;i<r-.5;i+=1.05){if(Math.abs((i+6)%12-6)<.9){i%12<1.05&&Z.box(c.x+u*(n+1)*a+f*(i-r/2),c.y+(t+1)*s+.03,c.z+d*(n+1)*a+p*(i-r/2),2,.06,1.3,l,7238268,32);continue}if(I()<.07)continue;let o=g(n+1,(t+1)*s,i-r/2),m=Math.floor(i/7),h=Math.floor(t/3),_=Tn(m+e*.01,h)<.2,v=I()<.5?Cn[Math.floor(I()*Cn.length)]:_?wn[Math.floor(Tn(h,m+e*.01)*wn.length)]:Cn[(Math.floor(i/6)*5+t*3)%Cn.length];Dn.push([o[0],o[1],o[2],l,v,En[Math.floor(I()*En.length)]])}}let _=i*2,v=i*s+3.6;Z.box(c.x+u*(_+.35)*a,c.y+(v-.4)/2,c.z+d*(_+.35)*a,.5,v-.4,r+.6,l,h?h.wall:8225420);for(let e of[-1,1]){let t=e*(r/2+.15),n=i*s+1.1;Z.quad(g(0,0,t),g(_+.3,0,t),g(_+.3,n,t),g(0,1.1,t),h?h.wall:9080472)}let y=_+1.4,b=_*.18,x=v,S=v+1.5;Z.quad(g(y,x,-r/2-1),g(y,x,r/2+1),g(b,S,r/2+1),g(b,S,-r/2-1),h?h.roof:14277600),Z.quad(g(y,x+.3,-r/2-1),g(y,x+.3,r/2+1),g(b,S+.3,r/2+1),g(b,S+.3,-r/2-1),h?h.roof:12896464),Z.quad(g(b,S-.35,-r/2-1),g(b,S-.35,r/2+1),g(b,S+.45,r/2+1),g(b,S+.45,-r/2-1),h?h.fascia:2777016),Z.quad(g(y,x-.6,-r/2-1),g(y,x-.6,r/2+1),g(y,x+.3,r/2+1),g(y,x+.3,-r/2-1),10330538);let C=Math.max(2,Math.round(r/10));for(let e=0;e<=C;e++){let t=-r/2+e/C*r;if(Z.box(c.x+u*(_+.5)*a+f*t,c.y+v/2,c.z+d*(_+.5)*a+p*t,.45,v,.45,l,5593702),Z.quad(g(_+.5,x-2.4,t),g(_+.5,x-.05,t),g(b+.6,S-.1,t),g(b+.6,S-.45,t),4869978),e<C){let n=-r/2+(e+1)/C*r,i=_+.78;Z.quad(g(i,.4,t),g(i,.75,t),g(i,v-.6,n),g(i,v-.95,n),5922666)}}for(let e=-r/2+12;e<r/2-4;e+=24)Z.quad(g(_+.08,i*s,e-1),g(_+.08,i*s,e+1),g(_+.08,i*s+2.2,e+1),g(_+.08,i*s+2.2,e-1),1447966),Z.quad(g(_+.62,0,e-1),g(_+.62,0,e+1),g(_+.62,2.4,e+1),g(_+.62,2.4,e-1),1447966);Z.box(c.x+u*-.75*a,c.y+1.25,c.z+d*-.75*a,.08,.08,r,l,10133672);for(let e=-r/2;e<=r/2+.01;e+=r/Math.max(2,Math.round(r/6)))Z.box(c.x+u*-.75*a+f*e,c.y+.65,c.z+d*-.75*a+p*e,.08,1.3,.08,l,10133672,32);for(let e=-r/2+4;e<r/2-4;e+=8){let t=_o[Math.floor(I()*_o.length)];Z.box(c.x+u*-.3*a+f*e,c.y+1.6,c.z+d*-.3*a+p*e,.3,1.3,7,l,t.c1),Z.box(c.x+u*-.35*a+f*e,c.y+1.6,c.z+d*-.35*a+p*e,.3,.4,7,l,t.c2)}let T=c.x+_/2*u*a,E=c.z+_/2*d*a;B(T,c.y,E,_+3,r+2,l,1.4),Ae(T,E,r/2+_);for(let e=-r/2+3;e<r/2;e+=14)On.push([c.x+u*(_+1.2)*a+f*e,c.y+v+.3,c.z+d*(_+1.2)*a+p*e,l,I()]);return!0}An(-30,-(w.halfAt(0)+18),140,7,-1),An(60,-(w.halfAt(0)+18),70,5,-1);for(let[e,t,n]of[[600,1,60],[1470,-1,50]]){let r=Math.floor(e/w.ds)%N;for(let i of[14,20,28,40])if(An(e,t*((t>0?w.leftWall[r]:w.rightWall[r])+i),n,4,t))break}{let e=Tl(n),t=w.halfAt(0),r=t+wt.garage,i=w.at(-10,r+9),a=w.thetaAt(0);Me.push({kind:`pitbuilding`,x:i.x,z:i.z,w:20,l:217,yaw:a,exempt:!0});let o=w.at(-10,r),s=Math.hypot(o.x-i.x,o.z-i.z)||1,c=(o.x-i.x)/s,l=(o.z-i.z)/s,u=Math.sin(a),d=Math.cos(a),f=(e,t,n)=>[i.x+c*e+u*n,i.y+t,i.z+l*e+d*n],p=(e,t,n,r,i,o,s,c,l)=>{let u=f(t,n,r);e.box(u[0],u[1],u[2],i,o,s,a,c,l)},m=e=>{let t=w.at(e,r);return(t.x-i.x)*u+(t.z-i.z)*d};p(Q,0,3,0,18,6,215,e.wall),p(Q,0,.3,0,18.3,.6,215.3,e.plinth),Z.box(i.x,i.y+6.3,i.z,20,.6,217,a,e.roof);let h=_o.map((e,t)=>m(w.boxU(t))).sort((e,t)=>e-t),g=[-107.2,107.2];for(let e=0;e+1<h.length;e++)g.push((h[e]+h[e+1])/2);for(let t of g)p(Q,9.2,3,t,.5,6,.6,e.trim,32);if(p(Q,0,8.1,0,12,3,211,e.upper),hn)for(let e=-102;e<=102.1;e+=3){let t=f(6.04,8.1,e);xn(t[0],t[1],t[2],.06,1.9,2.84,a)}else p(mn,6.04,8.1,0,.06,1.9,209,16777215,48);gn.surface(.6,.35),Q.surface(.6,.35);for(let t=-103.5;t<=103.6;t+=3)p(gn,6.08,8.1,t,.12,2,.16,e.fascia,48);Q.surface(),p(Q,.6,9.75,0,14.4,.3,213.4,e.roof),p(Q,7.75,9.65,0,.3,.6,213.4,e.fascia),Q.surface(.6,.35),p(Q,8.8,7.65,0,.08,.08,213,e.trim);for(let t=-106;t<=106.1;t+=4)p(gn,8.8,7.12,t,.08,1.05,.08,e.trim,48);Q.surface(),gn.surface();for(let t of[-1,1])p(Q,6.2,1.15,t*107.55,1.3,2.3,.1,e.door),p(Q,6.2,2.4,t*107.6,1.7,.16,.2,e.trim),Sn(f,a,`f`,t*107.5,-7,3.5,3.4,1.5,1.3,3),p(Q,-7.6,3,t*107.53,1,6,.06,e.trim),Sn(f,a,`f`,t*105.5,-4.5,4.5,8.1,1.6,1.4,2);Sn(f,a,`a`,-9,-100,100,4.6,1.4,1,24);for(let t of[-80,-40,0,40,80])p(Q,-9.05,1.8,t,.1,3.6,5,e.door),p(Q,-9.1,3.75,t,.2,.3,5.4,e.fascia);B(i.x,i.y,i.z,20,217,a,2),Ae(i.x,i.z,120);let _=w.at(-10,r+12),v=(_.x-i.x)*u+(_.z-i.z)*d;if(p(Q,3,9.5,v,12,5,40,e.upper),hn)for(let e=-17.5;e<=17.6;e+=2.5){let t=f(9.04,9.9,v+e);xn(t[0],t[1],t[2],.06,3.4,2.34,a)}else p(mn,9.04,9.9,v,.06,3.4,39.2,16777215,48);gn.surface(.6,.35);for(let t=-18.75;t<=18.8;t+=2.5)p(gn,9.08,9.9,v+t,.12,3.5,.16,e.fascia,48);gn.surface(),p(Q,3.6,12.2,v,14.4,.4,42,e.roof),p(Q,3.6,12.55,v,14.6,.3,4,e.accent),Q.surface(.6,.35);for(let t of[-1,1])p(Q,0,14.6,v+t*15,.16,4.4,.16,e.trim),p(Q,0,16.9,v+t*15,.3,.2,.3,e.accent);if(Q.surface(),_o.forEach((n,i)=>{let o=w.boxU(i),s=m(o);Ja({props:Z,hi:gn,track:w,s:o,yaw:a,face:r,hw:t,team:n,index:i,door:e.door}),p(Q,10.55,4.15,s,1.7,.14,10.6,e.awning),p(Q,10.7,3.95,s,1.35,.1,10.4,n.c1),p(Q,10.82,3.72,s,1.15,.08,9.6,n.c2);let c=w.at(o,r+9);Z.box(c.x,c.y+10.6,c.z,3,1.4,4,a,e.trim),Z.box(c.x,c.y+11.5,c.z,1.2,.4,1.2,a,n.c2),On.push([w.at(o,r-1).x,w.at(o,r-1).y+6.6,w.at(o,r-1).z,a,i/10])}),p(Q,10.35,5.22,0,2.6,.22,214,e.canopy),p(Q,11.5,4.95,0,.16,.46,214,e.fascia),e.snow&&(p(Q,.2,9.98,0,13.8,.32,212,16054267),p(Q,9.15,6.58,0,2.4,.22,214,16251903)),e.glow&&hn){if(e.neon)p(hn,11.58,4.7,0,.06,.1,208,e.glow);else for(let t=-90;t<=90.1;t+=18)p(hn,10.15,4.55,t,.22,.22,.22,e.glow)}if(e.crenel&&w.id===`citadel`)for(let t=-100;t<=100.1;t+=8)p(gn,8.55,6.55,t,.85,.55,1.45,e.trim);for(let e of[-98,98]){let t=f(11.5,0,e);for(let e=0;e<3;e++)Z.box(t[0],t[1]+.32+e*.5,t[2],1.05,.46,1.05,a+.35,e===1?15921910:1842210)}for(let t=0;t<7;t++){let n=-80+t*38,i=w.at(n,r+32+t%2*8),o=_o[t%_o.length];Re(`tent`,i.x,i.z,10,15,a)&&(i.y=W.hi,Be(Z,i.x,i.z,10,15,a,e.plinth),Z.box(i.x,i.y+1.6,i.z,9,3.2,14,a,e.wall),Z.box(i.x,i.y+3.5,i.z,10,.8,15,a,o.c1),B(i.x,i.y,i.z,9,14,a,1.3))}let y=w.at(150,r+13);Me.push({kind:`tower`,x:y.x,z:y.z,w:9,l:9,yaw:a,exempt:!0});{let e=Math.cos(a),t=-Math.sin(a),n=(n,r,i)=>[y.x+e*n+u*i,y.y+r,y.z+t*n+d*i],r=(e,t,r,i,o,s,c,l,u)=>{let d=n(t,r,i);e.box(d[0],d[1],d[2],o,s,c,a,l,u)};r(Q,0,.75,0,5.8,1.5,5.8,10133158);for(let e of[{y:3.65,h:4.3,w:5.2},{y:8.15,h:4.3,w:4.9},{y:12.65,h:4.3,w:4.6},{y:17.05,h:4.1,w:4.3}]){r(Q,0,e.y,0,e.w,e.h,e.w,14343910),r(Q,0,e.y+e.h/2+.08,0,e.w+.34,.26,e.w+.34,9344158);for(let[t,n]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Q,t*(e.w/2-.16),e.y,n*(e.w/2-.16),.38,e.h*.92,.38,12896204,32);let t=e.w/2+.03,n=e.w*.34,i=e.h*.55;for(let a of[-1,1])r(Q,a*t,e.y+.15,0,.08,i,n,2896960,48),r(Q,0,e.y+.15,a*t,n,i,.08,2896960,48),r(mn,a*(t+.05),e.y+.15,0,.04,i*.72,n*.62,16777215,48),r(mn,0,e.y+.15,a*(t+.05),n*.62,i*.72,.04,16777215,48)}r(Q,0,19.7,0,8.4,.4,8.4,5264991),r(hn||mn,0,21.4,0,7.4,3,7.4,hn?9071684:16777215,32),Q.surface(.6,.35),gn.surface(.6,.35);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Q,e*3.65,21.4,t*3.65,.3,3,.3,2764600);r(gn,0,20.15,0,7.5,.5,7.5,2764600);for(let e of[-1.85,0,1.85])for(let t of[-1,1])r(gn,t*3.67,21.4,e,.12,3,.12,2764600,32),r(gn,e,21.4,t*3.67,.12,3,.12,2764600,32);Q.surface(),gn.surface(),r(Q,0,23.2,0,8.6,.6,8.6,15083039),Q.surface(.6,.35);for(let e of[-1,1])r(Q,e*4.1,20.95,0,.07,.07,8.3,11844288),r(Q,0,20.95,e*4.1,8.3,.07,.07,11844288);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Q,e*4.1,20.45,t*4.1,.07,1,.07,11844288);r(Q,1.5,25.1,1.5,.15,3.2,.15,10133672),Q.surface(),r(Q,1.5,26.85,1.5,.35,.35,.35,15083039)}B(y.x,y.y,y.z,8,8,a,1.4),xl(n.name)?.dressPit?.({props:Z,hi:gn,facade:Q,track:w,id:w.id,at:gt,yaw:a,face:r,hw:t,pit:e})}{let e=-1,t=0;for(let t=0;t<N;t++)if(w.sectionName(t)===`Citadel Squeeze`){e=t;break}if(e>=0){for(let n=e;n<N;n++)if(w.sectionName(n)!==`Citadel Squeeze`){t=n;break}let n=e*w.ds+18,r=w.thetaAt(n),i=w.halfAt(n)+1.1,a=i+2.5;for(let e of[1,-1])for(let t of[3.2,4.5,6,8,11]){let o=Math.max(e>0?w.leftWall[Math.floor(n/w.ds)%N]:w.rightWall[Math.floor(n/w.ds)%N],i)+t,s=w.at(n,e*o);if(Re(`gatehouse`,s.x,s.z,5,5,r)){a=Math.max(a,o),s.y=W.hi,Be(Z,s.x,s.z,5,5,r,tn[1]),Z.box(s.x,s.y+6,s.z,5,12,5,r,tn[0]);for(let e=-1;e<=1;e+=2)for(let t=-1;t<=1;t+=2)Z.box(s.x+Math.cos(r)*e*1.9+Math.sin(r)*t*1.9,s.y+12.6,s.z-Math.sin(r)*e*1.9+Math.cos(r)*t*1.9,1.1,1.2,1.1,r,tn[2]);break}}let o=w.at(n,0);Z.box(o.x,o.y+10.6,o.z,a*2,2.4,4.4,r,tn[1]),Z.box(o.x,o.y+12.1,o.z,a*2,.7,4.8,r,tn[3]);let s=Math.floor((e+t)/2),c=null;for(let e=-140;e<=140;e+=8)for(let t=-140;t<=140;t+=8){let n=w.px[s]+e,r=w.pz[s]+t,i=w.clearance(n,r),a=i-Math.hypot(e,t)*.08;i>=24&&(!c||a>c.score)&&(c={x:n,z:r,c:i,score:a})}if(c&&Re(`keep`,c.x,c.z,30,30,0)){let e={x:c.x,y:W.hi,z:c.z};Be(Z,e.x,e.z,30,30,0,tn[3]),Z.box(e.x,e.y+8,e.z,22,16,22,0,tn[0]),Z.box(e.x,e.y+16.4,e.z,24,.8,24,0,tn[2]);for(let t of[-1,1])for(let n of[-6,0,6])for(let r of[6.5,12])Q.box(e.x+t*11.03,e.y+r,e.z+n,.08,1.7,.35,0,1381914),Q.box(e.x+n,e.y+r,e.z+t*11.03,.35,1.7,.08,0,1381914);Q.box(e.x,e.y+2.1,e.z+11.04,3,4.2,.1,0,1841688),Q.box(e.x,e.y+4.5,e.z+11.15,3.8,.6,.3,0,tn[3]),B(e.x,e.y,e.z,24,24,0,3),Ae(e.x,e.z,36);for(let[t,n]of[[-1,-1],[-1,1],[1,-1],[1,1]]){let r=e.x+t*12,i=e.z+n*12;Z.box(r,e.y+11,i,6,22,6,Math.PI/4,tn[1]),Z.box(r,e.y+22.5,i,7,1.2,7,Math.PI/4,tn[3]),Z.box(r,e.y+24.2,i,1.2,2.2,1.2,0,11550768),On.push([r,e.y+25.3,i,0,.05])}for(let t=-9;t<=9;t+=3)for(let n of[-1,1]){let r=t/3&1?2:1.4;Z.box(e.x+n*11.6,e.y+16.7+r/2,e.z+t,1.4,r,1.4,0,tn[3]),Z.box(e.x+t,e.y+16.7+r/2,e.z+n*11.6,1.4,r,1.4,0,tn[3])}for(let t=0;t<12;t++){let n=t/12*Math.PI*2,r=e.x+Math.cos(n)*26,i=e.z+Math.sin(n)*26,a=-n;if(!Re(`wallseg`,r,i,3,9,a))continue;let o=W.hi,s=3+t%3*1.2,c=o-W.lo+.8;Z.box(r,o+s/2-c/2,i,3,s+c,9,a,tn[t%4])}}}}for(let e=0;e<11;e++){let t=(e+.5)/11*F,n=Math.floor(t/w.ds)%N;if(w.pitTaper[n]>.02||t<330&&t>F-260)continue;let r=w.kappaS[n]>0?-1:1,i=(r>0?w.leftWall[n]:w.rightWall[n])+5.2;if(r>0&&w.pitTaper[n]>.02)continue;let a=w.at(t,r*i),o=w.thetaAt(t);Re(`marshal`,a.x,a.z,7,4,o)&&(a.y=W.hi,Be(Z,a.x,a.z,7,4,o,14343651),Z.box(a.x,a.y+1.1,a.z,2.4,2.2,2.2,o,16250871),Z.box(a.x,a.y+2.35,a.z,3,.4,2.8,o,16742938),Z.box(a.x-Math.cos(o)*r*2.2,a.y+.9,a.z+Math.sin(o)*r*2.2,.5,1.8,.5,o,16742938),Z.box(a.x-Math.cos(o)*r*2.2,a.y+2.05,a.z+Math.sin(o)*r*2.2,.45,.45,.45,o,15845792),Z.box(a.x-Math.cos(o)*r*2.9,a.y+1.7,a.z+Math.sin(o)*r*2.9,.3,.3,1.6,o,5593702),Z.box(a.x-Math.cos(o)*r*2.9,a.y+2.3,a.z+Math.sin(o)*r*2.9,.3,.9,.9,o,16765471),B(a.x,a.y,a.z,2.4,2.2,o,.8),Ae(a.x,a.z,5))}let jn=[];{let e=0;for(let t=0;t<26&&e<16;t++){let n=(t+.3)*(F/26),r=Math.floor(n/w.ds)%N;if(w.pitTaper[r]>.02||w.runoff[r]<6)continue;let i=t&1?1:-1;if(i>0&&w.pitTaper[r]>.02)continue;let a=(i>0?w.leftWall[r]:w.rightWall[r])+5.5,o=w.at(n,i*a),s=w.thetaAt(n);if(!ke(o.x,o.z,8))continue;let c=4.8,l=3.6;if(!Re(`billboard`,o.x,o.z,2,16,s))continue;o.y=W.hi,Be(Z,o.x,o.z,2,16,s,5593702),Z.box(o.x,o.y+l+c/2,o.z,.5,5.6,15.8,s,2106155);let u=[Math.sin(s),Math.cos(s)];for(let e of[-1,1])Z.box(o.x+u[0]*e*(15/2-1.2),o.y+l/2,o.z+u[1]*e*(15/2-1.2),.6,l,.6,s,5593702);jn.push({x:o.x,y:o.y+l+c/2,z:o.z,ry:s+(i>0?-Math.PI/2:Math.PI/2),w:15,h:c,id:e}),B(o.x,o.y,o.z,.6,15,s,.8),Ae(o.x,o.z,10),e++}}if(n.houses){let e=we((l.seed??7)*7+31),t={farm:{wall:[14209732,11028538,13221800,9071178],roof:[6961710,4869718,8014390],trim:15789282},chalet:{wall:[7029288,8015408,5912610],roof:[15265524,14542574],trim:15260872},villa:{wall:[15920352,15392712,16184042],roof:[12083258,11031866,12873800],trim:3828378},pueblo:{wall:[14247484,2072218,15246380,13780602,15852228],roof:[9059368,11029552],trim:16182488,flat:!0},adobe:{wall:[12094048,11041362,12884592],roof:[6965814,8018500],trim:3811872,flat:!0},cabin:{wall:[4863526,5915184,4075042],roof:[2767408,3422778],trim:13156512}}[n.houses]||null;for(let r=0,i=0;t&&r<160&&i<12;r++){let r=Math.floor(e()*N),a=e()<.5?1:-1,o=a*((a>0?w.leftWall[r]:w.rightWall[r])+16+e()*80),s=w.px[r]+w.nx[r]*o,c=w.pz[r]+w.nz[r]*o,l=6+e()*3,u=9+e()*6,d=3.1+e()*1.6,f=w.theta[r]+(e()-.5)*.9+(e()<.4?Math.PI/2:0);if(s<-720||s>800||c<-480||c>960||!ke(s,c,10)||n.sea&&n.sea.mask(s,c)>.02||!Re(`house`,s,c,l+1,u+1,f,2))continue;if(W.hi-W.lo>2.6){Me.pop();continue}let p=W.hi;Be(Z,s,c,l+.6,u+.6,f,9077880);let m=t.wall[Math.floor(e()*t.wall.length)],h=t.roof[Math.floor(e()*t.roof.length)],g=Math.cos(f),_=-Math.sin(f),v=Math.sin(f),y=Math.cos(f),b=(e,t,n)=>[s+g*e+v*n,p+t,c+_*e+y*n],x=n.houses,S=x===`farm`&&yn()<.3,C=S?d*1.8:d,T=(e,t,n,r,i,a,o,s,c)=>{let l=b(t,n,r);e.box(l[0],l[1],l[2],i,a,o,f,s,c)};T(Q,0,C/2,0,l,C,u,m,32),(x===`farm`||x===`cabin`||x===`chalet`)&&T(Q,0,.25,0,l+.16,.5,u+.16,9077880,32);let E=0;if(t.flat){Q.box(s,p+C+.2,c,l+.5,.4,u+.5,f,h);for(let e of[-1,1])T(Q,e*(l/2+.1),C+.7,0,.3,.6,u+.5,m),T(Q,0,C+.7,e*(u/2+.1),l+.2,.6,.3,m);for(let e=0;e<6;e++){let t=(e+.5)/6*u-u/2;T(Q,l/2+.45,C-.3,t,.9,.22,.22,5914154)}if(yn()<.5){let e=yn()<.5?-1:1;T(Q,0,.8,e*(u/2+2.6),l,1.6,.35,m);for(let t of[-1,1])T(Q,t*(l/2-.17),.8,e*(u/2+1.3),.35,1.6,2.6,m)}}else if(x===`villa`){E=l*(.3+e()*.1),e();let t=.6,n=l/2+t,r=u/2+t,i=Math.max(0,r-n);Q.quad(b(-n,C-.15,-r),b(-n,C-.15,r),b(0,C+E,i),b(0,C+E,-i),h),Q.quad(b(n,C-.15,r),b(n,C-.15,-r),b(0,C+E,-i),b(0,C+E,i),h);for(let e of[-1,1])Q.tri(b(-n,C-.15,e*r),b(n,C-.15,e*r),b(0,C+E,e*i),Rt(h,0,.12));if(yn()<.5){let e=yn()<.5?-1:1,t=l/2+2.4;for(let n of[-u*.3,u*.3])T(Q,e*t,1.2,n,.18,2.4,.18,15261904,32);T(Q,e*t,2.45,0,.2,.18,u*.66,15261904);for(let t=0;t<5;t++)T(Q,e*(l/2+1.25),2.6,(t/4-.5)*u*.6,2.7,.12,.14,14208180)}}else{E=l*(.34+e()*.14);let t=x===`chalet`?1.1:.55,n=l/2+t,r=u/2+t;Q.quad(b(-n,C-.15,-r),b(-n,C-.15,r),b(0,C+E,r),b(0,C+E,-r),h),Q.quad(b(n,C-.15,r),b(n,C-.15,-r),b(0,C+E,-r),b(0,C+E,r),h);for(let e of[-1,1])Q.tri(b(-l/2,C,e*u/2),b(l/2,C,e*u/2),b(0,C+l/2*E/n,e*u/2),m);if(e()<.7&&x!==`cabin`&&Z.box(...b(l*.22,C+E*.75,u*.2),.9,E*.9+.8,.9,f,5917248),x===`chalet`){for(let e of[-1,1])T(Q,e*(n-.1),C-.05,0,.3,.25,2*r,16054524);let e=yn()<.5?-1:1,t=e*(u/2+.6);T(Q,0,C-.6,t,l*.8,.16,1.2,5912610),T(Q,0,C+.35,e*(u/2+1.15),l*.8,.1,.08,5912610);for(let t=0;t<=6;t++)T(Q,(t/6-.5)*l*.78,C-.1,e*(u/2+1.15),.08,.9,.08,5912610,48)}if(x===`farm`&&yn()<.4){let e=yn()<.5?-1:1,t=C*.55,n=u*.5;T(Q,e*(l/2+1.1),t/2,0,2.2,t,n,Rt(m,0,.1),32),Q.quad(b(l/2*e,t+.9,-n/2-.2),b(l/2*e,t+.9,n/2+.2),b(e*(l/2+2.5),t-.1,n/2+.2),b(e*(l/2+2.5),t-.1,-n/2-.2),h)}if(x===`cabin`){let e=yn()<.5?-1:1;T(Q,l*.2,(C+E+1.2)/2,e*(u/2+.55),1.2,C+E+1.2,1.1,7762538),Q.quad(b(l/2,C-.3,-u*.4),b(l/2,C-.3,u*.4),b(l/2+2.2,C-.9,u*.4),b(l/2+2.2,C-.9,-u*.4),h);for(let e of[-u*.38,0,u*.38])T(Q,l/2+2.05,(C-.9)/2,e,.2,C-.9,.2,4863526,32)}}for(let e of[-1,1]){let n=Math.max(2,Math.round(u/3.2));for(let r=0;r<n;r++){let i=(r+.5)/n*u-u/2;if(e>0&&r===Math.floor(n/2))T(Q,e*(l/2+.04),1.05,i,.1,2.1,1.1,t.trim,48);else for(let n of S?[1.75,1.75+d*.8]:[1.75])if(Sn(b,f,`a`,e*l/2,i-.5,i+.5,n,1.1,1.15,1,!0,x===`villa`||x===`adobe`?15789282:t.trim),x===`villa`)for(let r of[-1,1])T(Q,e*(l/2+.05),n,i+r*.85,.06,1.3,.45,t.trim,48)}}B(s,p,c,l,u,f,1.2),Ae(s,c,Math.max(l,u)*.75),i++}}let Mn=[];if(n.buildings===`block`){let e=[2765124,1844278,3420234,2371652,3811904],t=[16722902,2617599,11992892,16769354,16734780];for(let n=0,r=0;n<56&&r<18;n++){let i=(n+.37)*(F/56)%F,a=Math.floor(i/w.ds)%N;if(w.pitTaper[a]>.04||w.runoff[a]>11)continue;let o=n%3==0?1:-1;if(o>0&&w.pitTaper[a]>.02)continue;let s=(o>0?w.leftWall[a]:w.rightWall[a])+7.5,c=w.at(i,o*s),l=w.thetaAt(i),u=11+n%4*3,d=7+n%5*2.4;if(!ke(c.x,c.z,6)||!Re(`block`,c.x,c.z,10,u+1,l))continue;c.y=W.hi,Be(Z,c.x,c.z,9,u,l,1711656);let f=e[n%e.length],p=w.at(i,o*(s+1)),m=Math.hypot(p.x-c.x,p.z-c.z)||1,h=(p.x-c.x)/m,g=(p.z-c.z)/m,_=Math.sin(l),v=Math.cos(l),y=(e,t,n)=>[c.x+h*e+_*n,c.y+t,c.z+g*e+v*n],b=(e,t,n,r,i,a,o,s,c)=>{let u=y(t,n,r);e.box(u[0],u[1],u[2],i,a,o,l,s,c)};b(Q,0,d/2,0,9,d,u,f,32),Z.box(c.x,c.y+d+.35,c.z,9.5,.7,u+.5,l,1185052);let x=d*(.4+.5*yn()),S=9*.15,C=6.3,T=u*.7;b(Q,S,d+x/2,0,C,x,T,Rt(f,16777215,.06),32),b(Q,S,d+x+.3,0,6.6,.6,T+.3,1185052);let E=-9/2,D=Math.max(2,Math.round(u/2.5));Sn(y,l,`a`,E,-u*.46,u*.46,1.8,u*.92/D-.2,2.8,D,!1);for(let e=0;e<=D;e++)b(gn,-4.58,1.8,(e/D-.5)*u*.92,.14,2.8,.18,1053208,48);b(Q,-5.1,3.4,0,1.2,.25,u*.92,Rt(f,0,.1));let O=Math.max(1,Math.floor(u/2.6));for(let e=5.2;e<d-.9;e+=3.2){Sn(y,l,`a`,E,-O*1.3,O*1.3,e,1.3,1.6,O,!1);for(let t of[-1,1])Sn(y,l,`f`,t*u/2,-3*1.3,3*1.3,e,1.3,1.6,3,!1,0,!0)}let ee=Math.max(1,Math.floor(T/2.6));for(let e=d+1.8;e<d+x-.9;e+=3.2)Sn(y,l,`a`,S-C/2,-ee*1.3,ee*1.3,e,1.3,1.6,ee,!1,0,!0);for(let e=0;e<1+(n&1);e++)b(gn,-3,d+.7+.45,(e-.5*(n&1))*3.2,1.4,.9,1.8,6975610);if(n%3==0){if(n%2){b(gn,S,d+x+2,0,2.2,2.4,2.2,4864560);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])b(gn,S+e*.9,d+x+.6+.2,t*.9,.14,.8,.14,2764084)}else{b(gn,S,d+x+2.4,0,.2,2.8,T*.7,2764084);for(let e of[-1,1])b(gn,S,d+x+1,e*T*.33,.16,2,.16,2764084)}}B(c.x,c.y,c.z,9,u,l,1.1),Ae(c.x,c.z,Math.max(u,9)*.55),Mn.push([c.x,c.y+d*.72,c.z,l,9.35,.42,u*.82,t[n%t.length]]),Mn.push([c.x,c.y+1.5,c.z,l,9.25,.32,u*.66,t[(n+2)%t.length]]),r++}}if(n.scenery||typeof l.def.scenery==`function`){let e={T:w,S:n,group:r,keep:J,std:Ve,addMesh:mt,stand:An,sectorize:Dl,site:(e,t,n,r,i=!1)=>!i&&!ke(t,n,r*.8)||!Re(e,t,n,null,r)?null:(Ae(t,n,r*.8),W.lo),free:ke,groundAt:Dt},t=[n.scenery,l.def.scenery].filter(e=>typeof e==`function`).map(t=>t(e)).filter(Boolean);M=t.length?{update(e){for(let n of t)n.update?.(e)}}:null}if(mt(Z,C.walls,`props`,!0,!0),Mn.length){let e=new G(et,J(new Tt({color:new Y(3.2,3.2,3.2)})),Mn.length),t=new Y;Mn.forEach(([n,r,i,a,o,s,c,l],u)=>{e.setMatrixAt(u,pt.compose(vt.set(n,r,i),V.setFromEuler(rt.set(0,a,0)),Je.set(o,s,c))),e.setColorAt(u,t.setHex(l))}),e.frustumCulled=!1,e.name=`neon`,r.add(e)}for(let e of jn){let t=J(ot(e.id)),i=J(n.neon?new Tt({map:t,color:new Y(1.15,1.15,1.15)}):Ve({map:t})),a=J(new ue(e.w,e.h));for(let t of[0,1]){let n=new s(a,i);n.position.set(e.x,e.y,e.z),n.rotation.y=e.ry+(t?Math.PI:0),n.translateZ(.3),n.castShadow=!1,n.receiveShadow=!0,r.add(n)}}{let e=J(new k(.6,.94,.46).translate(0,.47,0)),t=J(new k(.38,.38,.38).translate(0,1.14,0)),n=new G(e,J(ct(Ve({roughness:.88}),!0)),Dn.length),i=new G(t,J(ct(Ve({roughness:.85}),!1)),Dn.length),a=new fe,o=new y,s=new z(1,1,1),c=new z,l=new z(0,1,0),u=new Y;Dn.forEach(([e,t,r,d,f,p],m)=>{let h=.92+m*37%17*.01;a.compose(c.set(e,t,r),o.setFromAxisAngle(l,d),s.set(1,h,1)),n.setMatrixAt(m,a),i.setMatrixAt(m,a),n.setColorAt(m,u.setHex(f)),i.setColorAt(m,u.setHex(p))});for(let e of[n,i])e.name=`crowd`,e.computeBoundingSphere(),e.frustumCulled=!0,e.castShadow=!0,e.receiveShadow=!0,r.add(e),(r.userData.lowNoCast||=[]).push(e)}{for(let e=-90;e<150;e+=30){let t=w.at(e,-(w.halfAt(e)+w.runR[Math.floor((e%F+F)%F/w.ds)%N]+3.6));Re(`flag`,t.x,t.z,null,1.2)&&On.push([t.x,Dt(t.x,t.z),t.z,w.thetaAt(e),I()])}let e=J(new k(.32,9,.32).translate(0,4.5,0)),t=J(new ue(2.2,1.28,6,1).translate(1.1,0,0)),i=new G(e,J(Ve({color:14212066,metalness:.35,roughness:.45})),On.length);he=new G(t,J(lt(Ve({side:2,roughness:.72}))),On.length);let a=new fe,o=new Y,s=n.flagColors||[15083039,16765471,2912224,16777215,3523690,16742938];ye=On.map(([e,t,n,r,c],l)=>(i.setMatrixAt(l,a.makeTranslation(e,t,n)),he.setColorAt(l,o.setHex(s[Math.floor(c*997)%s.length])),{x:e,y:t+7.9,z:n,yaw:r+Math.PI/2,ph:c*6.28})),i.frustumCulled=!1,he.frustumCulled=!1,i.castShadow=!0,he.castShadow=!0,r.add(i,he)}let Nn=(e,t)=>{if(t&&w.clearance(t[0],t[1])>=e+Pe&&ke(t[0],t[1],e))return t;let r=0,i=0;for(let e=0;e<N;e++)r+=w.px[e],i+=w.pz[e];r/=N,i/=N;let a=null;for(let t=-300;t<=300;t+=10)for(let o=-300;o<=300;o+=10){let s=r+t,c=i+o,l=w.clearance(s,c);if(l<e+Pe+2||!ke(s,c,e)||n.sea&&n.sea.mask(s,c)>.05)continue;let u=-Math.abs(l-e-12)-Math.hypot(t,o)*.05;(!a||u>a.sc)&&(a={x:s,z:c,sc:u})}return a&&[a.x,a.z]};if(n.landmark===`ferris`){let e=Nn(35,[55,135])||[55,135],t=e[0],n=e[1],i=St(t,n,{}),a=i+27+6;Re(`ferris`,t,n,null,35),be=new je,be.position.set(t,0,n),be.rotation.y=.55;let o=[],c=[],l=(e,t,n)=>new z(e,t,n);for(let e of[-1.4,1.4]){for(let t=0;t<24;t++){let n=t/24*Math.PI*2,r=(t+1)/24*Math.PI*2;o.push(Fe(l(Math.cos(n)*27,Math.sin(n)*27,e),l(Math.cos(r)*27,Math.sin(r)*27,e),.7,t&1?16250871:15083039)),o.push(Fe(l(Math.cos(n)*27*.55,Math.sin(n)*27*.55,e),l(Math.cos(r)*27*.55,Math.sin(r)*27*.55,e),.45,16765471))}for(let t=0;t<12;t++){let n=t/12*Math.PI*2;o.push(Fe(l(0,0,e),l(Math.cos(n)*27,Math.sin(n)*27,e),.4,16250871))}}o.push(Fe(l(0,0,-2.2),l(0,0,2.2),2.2,16765471));let u=new s(J(de(o)),J(Ve({vertexColors:!0})));u.position.y=a,u.castShadow=!0,u.receiveShadow=!1,u.frustumCulled=!1,be.add(u),be.userData.wheel=u;for(let e of[-3.2,3.2])c.push(Fe(l(0,a,e*.7),l(-27*.55,i-.2,e*2.2),.9,2912224),Fe(l(0,a,e*.7),l(27*.55,i-.2,e*2.2),.9,2912224));c.push(Fe(l(-27*.55,i+.6,-7),l(-27*.55,i+.6,7),1,5593702),Fe(l(27*.55,i+.6,-7),l(27*.55,i+.6,7),1,5593702));let d=new s(J(de(c)),u.material);d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1,be.add(d);let f=de([H(et,0,0,0,16777215,0,2.8,2,2.4),H(et,0,1.25,0,2238513,0,3.2,.5,2.8)]);xe=new G(J(f),J(Ve({vertexColors:!0})),16);let p=[15083039,16765471,2912224,3523690,16742938,16736162],m=new Y;for(let e=0;e<16;e++)xe.setColorAt(e,m.setHex(p[e%p.length]));xe.userData={hubY:a,Rw:27,NG:16,rot:0},xe.frustumCulled=!1,xe.castShadow=!0,be.add(xe),r.add(be),Ae(t,n,45),B(t,i,n,3.8,18,.55+Math.PI/2,1.5),B(t,i,n,32,12,.55,2);let h=new ut;for(let e=0;e<5;e++){let r=t+Math.cos(e*1.3)*30+6,i=n+18+Math.sin(e*1.3)*10+e*3,a=St(r,i,{});Re(`stall`,r,i,null,3.5)&&(h.box(r,a+1.3,i,4,2.6,3,e,[15083039,16765471,2912224,3523690,16742938][e]),h.box(r,a+2.9,i,4.8,.5,3.8,e,16250871),B(r,a,i,4,3,e,.8))}mt(h,C.deco,`stalls`,!0,!0)}if(n.landmark===`lighthouse`){let e=Nn(12,n.lighthouseAt),t=new ut;if(e&&Re(`lighthouse`,e[0],e[1],null,12)){let[i,a]=e,o=W.hi,c=[];for(let e=0;e<6;e++)c.push(H(new h(3.4-e*.22,3.6-e*.22,34/6,10),i,o+(e+.5)*(34/6),a,e&1?15083039:16250871));c.push(H(new h(3.4,3.4,.8,10),i,o+34+.4,a,2764086)),c.push(H(new h(2.2,2.2,3,8),i,o+34+2.3,a,16773288)),c.push(H(new _e(2.8,2.6,8),i,o+34+5.1,a,2764086)),c.push(H(new E(3.3,.06,4,24).rotateX(Math.PI/2),i,o+34+1.8,a,2764086));for(let e=0;e<12;e++){let n=e/12*Math.PI*2;t.box(i+Math.cos(n)*3.3,o+34+1.3,a+Math.sin(n)*3.3,.08,1,.08,0,2764086,48)}t.box(i+3.62,o+1.2,a,.14,2.4,1.3,0,3811872),t.box(i+3.7,o+2.55,a,.3,.25,1.7,0,16250871);let l=new s(J(de(c)),J(Ve({vertexColors:!0})));l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,r.add(l),t.box(i+8,o+2,a+2,7,4,9,.3,15921126),t.box(i+8,o+4.6,a+2,8,1.2,10,.3,3824266),mt(t,C.deco,`cottage`,!0,!0);let u=J(new _e(4,60,6,1,!0).translate(0,-30,0).rotateZ(Math.PI/2)),d=new s(u,J(new Tt({color:16774336,transparent:!0,opacity:n.night?.22:.07,depthWrite:!1,side:2,fog:!1})));d.position.set(i,o+34+2.3,a),d.frustumCulled=!1,r.add(d),be=null,r.userData.beacon=d,B(i,o,a,8,8,0,2),Ae(i,a,22)}}if(n.landmark===`lodge`){let e=Nn(14,n.lodgeAt);if(e&&Re(`lodge`,e[0],e[1],16,22,.4)){let[t,n]=e,r=W.hi,i=new ut;Q.box(t,r+2.2,n,14,4.4,18,.4,7027236,32),i.box(t,r+5.1,n,17.2,1.5,21.2,.4,16054267);{let e=Math.cos(.4),a=-Math.sin(.4),o=Math.sin(.4),s=Math.cos(.4),c=(i,c,l)=>[t+e*i+o*l,r+c,n+a*i+s*l];for(let e of[-1,1])Sn(c,.4,`a`,e*7,-7.5,7.5,2.6,1.3,1.4,5,!0,15260872);let l=c(0,3.6,10.2);i.box(l[0],l[1],l[2],7,.25,2.6,.4,4860444);for(let e of[-1,1]){let t=c(e*3.2,1.75,11.2);i.box(t[0],t[1],t[2],.25,3.5,.25,.4,4860444,32)}}i.box(t,r+5.9,n,15,.35,19,.4,14017264),i.box(t+5,r+7.4,n-3,2.1,3.6,2.1,.4,4860444),i.box(t+5,r+9.5,n-3,2.6,.55,2.6,.4,2763310),i.box(t-2.2,r+3.1,n+9.1,2.4,1.8,.35,.4,16765562),i.box(t+2.4,r+3.1,n+9.1,2.4,1.8,.35,.4,16765562),mt(i,C.deco,`lodge`,!0,!0),B(t,r,n,16,20,.4,2),Ae(t,n,18)}}if(n.landmark===`tower`){let e=Nn(8,n.towerAt);if(e&&Re(`tower`,e[0],e[1],null,7)){let[t,n]=e,r=W.hi,i=new ut;for(let e=0;e<4;e++)i.box(t+(e<2?-1:1)*1.3,r+7,n+(e%2?-1:1)*1.3,.45,14,.45,0,4863012);i.box(t,r+14.6,n,5.6,.45,5.6,.2,3811872);let a=4074526;for(let[e,o]of[[1,7],[7,13.5]])for(let s of[-1,1])i.quad([t+s*1.32,r+e,n-1.3],[t+s*1.32,r+e+.25,n-1.3],[t+s*1.32,r+o+.25,n+1.3],[t+s*1.32,r+o,n+1.3],a),i.quad([t+s*1.32,r+e,n+1.3],[t+s*1.32,r+e+.25,n+1.3],[t+s*1.32,r+o+.25,n-1.3],[t+s*1.32,r+o,n-1.3],a),i.quad([t-1.3,r+e,n+s*1.32],[t-1.3,r+e+.25,n+s*1.32],[t+1.3,r+o+.25,n+s*1.32],[t+1.3,r+o,n+s*1.32],a),i.quad([t+1.3,r+e,n+s*1.32],[t+1.3,r+e+.25,n+s*1.32],[t-1.3,r+o+.25,n+s*1.32],[t-1.3,r+o,n+s*1.32],a);for(let e of[-1,1])i.box(t+e*.3,r+7.2,n+1.75,.08,14.4,.08,0,5917242);for(let e=.4;e<14.4;e+=.45)i.quad([t-.3,r+e,n+1.75],[t+.3,r+e,n+1.75],[t+.3,r+e+.06,n+1.75],[t-.3,r+e+.06,n+1.75],5917242);let o=(e,r)=>[t+Math.cos(.2)*e+Math.sin(.2)*r,n-Math.sin(.2)*e+Math.cos(.2)*r];for(let e of[-1,1]){let t=o(e*2.7,0);i.box(t[0],r+15.8,t[1],.08,.08,5.4,.2,3811872),t=o(0,e*2.7),i.box(t[0],r+15.8,t[1],5.4,.08,.08,.2,3811872)}for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]]){let n=o(e*2.7,t*2.7);i.box(n[0],r+15.3,n[1],.1,1,.1,.2,3811872)}i.box(t,r+16.4,n,4.4,2.8,4.4,.2,6964786),i.box(t,r+18.4,n,6.2,.55,6.2,.2,1454626),i.box(t,r+15.2,n+2.3,1.1,1.3,.2,.2,13164704),mt(i,C.deco,`tower`,!0,!0),B(t,r,n,6,6,0,1.2),Ae(t,n,10)}}if(n.landmark===`arch`){let e=Nn(12,n.archAt),t=.3;if(e&&Re(`arch`,e[0],e[1],8,22,t)){let[n,i]=e,a=W.hi,o=new ut,c=Math.sin(t),l=Math.cos(t);for(let e of[-1,1]){let r=n+c*e*8,s=i+l*e*8;o.box(r,a+8,s,2.2,16,2.2,t,1447970),o.box(r,a+16.5,s,2.8,1.1,2.8,t,16722902)}o.box(n,a+15.2,i,1.6,1.3,18.2,t,1184796),mt(o,C.deco,`arch`,!0,!0);let u=new s(J(new k(1.1,.55,16)),J(new Tt({color:new Y(2617599).multiplyScalar(3)})));u.position.set(n,a+15.2,i),u.rotation.y=t,u.frustumCulled=!1,u.name=`archglow`,r.add(u),B(n,a,i,6,16,t,1.4),Ae(n,i,14)}}mt(Q,C.facade,`facades`,!0,!0),mt(mn,C.glass,`glass`,!1,!0),hn&&mt(hn,C.glow,`glow`,!1,!1),r.userData.hiDetail=[[gn,C.facade,`facadesHi`,!0],[_n,C.glass,`glassHi`,!1],[vn,C.glow,`glowHi`,!1]].filter(([e])=>e&&e.p.length).map(([e,t,n,r])=>mt(e,t,n,r,!0));{let e=n.treePalettes||(n.trees===`desert`?[[6060626,6718554,5271628,7309920],[8222288,9076824,7105098,9866340]]:n.trees===`coastal`?[[3508794,4496448,5679688,2782778],[5020230,6465618,3440450,8041568],[4166232,3508794,5809766,2519612]]:n.trees===`alpine`?[[1862456,3050054,1332012,3971669],[2383412,1723948,3111488,1457958]]:n.trees===`forest`?[[1326626,1858096,995352,2386744],[1722920,1193500,2779704,796692],[1987120,1459240,2910272,1058840]]:n.trees===`street`?[[3500860,4160070,2906676,4884048]]:[[3832368,4885560,5937726,3041836],[4490287,6067766,7774778,3501868],[3106352,4028982,2644524,4885052],[12884532,13807172,10134074,12092974],[12084266,10767910,13138992,12884532],[3832368,12884532,12084266,5937726]]),t=[],i=(e,r,i,a)=>{if(e<-730||e>810||r<-490||r>970||!ke(e,r,3)||Ct(e,r)<7)return!1;let o=St(e,r,yt),s=yt.e;if(o>(n.treeMaxH??26)||n.sea&&o<n.sea.level+1.2)return!1;let c=n.trees===`desert`?i===0?.7+I()*.45:.6+I()*.7:(.8+I()*1.1)*(n.treeScale||1);return Re(`tree`,e,r,null,2.6*c)?(t.push({x:e,y:o,z:r,s:c,kind:i,col:a[Math.floor(I()*a.length)],yaw:I()*6.28,variant:Math.floor(I()*3),far:s>110}),!0):!1},a=(t,r)=>{let a=e[Math.floor(I()*e.length)],o=n.trees===`desert`||n.trees===`street`,s=(o?14:6)+I()*12,c=o?4+Math.floor(I()*7):14+Math.floor(I()*(n.trees===`forest`?26:32)),l=I()<(n.trees===`alpine`?.46:n.trees===`forest`?.62:n.trees===`street`?.12:.38),u=0;for(let e=0;e<c*2&&u<c;e++){let e=I()*6.28,n=Math.sqrt(I())*s;i(t+Math.cos(e)*n,r+Math.sin(e)*n,I()<(l?.8:.25)?0:1,a)&&u++}return u},o=n.treeNear??130,s=n.treeFar??60;for(let e=0,t=0;e<1500&&t<o;e++){let e=Math.floor(I()*N),n=I()<.5?1:-1,r=n*((n>0?w.leftWall[e]:w.rightWall[e])+11+I()*55),i=w.px[e]+w.nx[e]*r,o=w.pz[e]+w.nz[e]*r;!ke(i,o,4)||Ct(i,o)<9||a(i,o)&&t++}for(let e=0,t=0;e<900&&t<s;e++){let e=-710+I()*1500,n=-470+I()*1420;!ke(e,n,4)||Ct(e,n)<9||a(e,n)&&t++}let c=we((l.seed??7)*31+17),u=()=>Math.floor(c()*1e6),d={temperate:[[ml(u(),{h:8.2,r:1.8,droop:.32}),ml(u(),{h:7.4,r:2.3,droop:.38}),ml(u(),{h:5.6,r:1.7,droop:.28})],[pl(u(),{h:7.4,r:2.6,squash:.85}),pl(u(),{h:8.2,r:2.1,squash:1.2}),pl(u(),{h:6.8,r:3,squash:.7})]],alpine:[[ml(u(),{h:8.4,r:1.9,droop:.4,snow:!0}),ml(u(),{h:7.4,r:2.3,droop:.45,snow:!0}),ml(u(),{h:6.4,r:2,droop:.36,snow:!0})],[ml(u(),{h:5.4,r:2.1,droop:.42,snow:!0}),ml(u(),{h:4.8,r:2.2,droop:.48,snow:!0}),pl(u(),{h:6.6,r:2.2,squash:.95,shade:.8,cards:18})]],forest:[[ml(u(),{h:9.4,r:2,droop:.45}),ml(u(),{h:8.6,r:2.4,droop:.5}),ml(u(),{h:7.2,r:1.9,droop:.42})],[pl(u(),{h:7.8,r:2.7,squash:.95,shade:.88}),pl(u(),{h:8.4,r:2.3,squash:1.15,shade:.85}),pl(u(),{h:7,r:2.9,squash:.8,shade:.9})]],coastal:[[hl(u(),{h:8.2,bend:1.1}),hl(u(),{h:7.2,bend:.6}),hl(u(),{h:8.8,bend:1.5})],[gl(u(),{r:2.2,h:2.4}),gl(u(),{r:1.8,h:1.9}),pl(u(),{h:3.6,r:1.8,squash:.8,cards:18})]],desert:[[_l(u()),_l(u()),_l(u())],[gl(u(),{r:2,h:1.2,tuftMix:.5}),gl(u(),{r:2.4,h:1,tuftMix:.4}),gl(u(),{r:1.7,h:1.3,tuftMix:.6})]],street:[[pl(u(),{h:6.8,r:2.2,squash:.95}),pl(u(),{h:7.4,r:2,squash:1.1})],[pl(u(),{h:6.4,r:2.4,squash:.85}),pl(u(),{h:7,r:2.1,squash:1})]],autumn:[[pl(u(),{h:6.2,r:2.9,squash:.72}),pl(u(),{h:7.2,r:2.7,squash:.85}),pl(u(),{h:5.4,r:2.4,squash:.8})],[pl(u(),{h:8,r:2.4,squash:1.1}),pl(u(),{h:7,r:3,squash:.7}),pl(u(),{h:6.4,r:2.2,squash:1})]]}[n.trees]||null,f=n.trees===`temperate`||n.trees===`autumn`||n.trees===`alpine`||n.trees===`forest`?new Map(d.flat().map((e,t)=>[e,yl(e.species,{...e.dims,seed:t+1})])):null,p=[],m=new fe,h=new y,g=new z,_=new z,v=new z(0,1,0),b=new Y,x=(e,t,n,i)=>{let a=new G(J(e),t,Math.max(1,n));return a.name=i.name||`trees`,a.frustumCulled=!0,a.castShadow=!!i.cast,a.receiveShadow=!0,i.noAO&&(a.userData.noAO=!0),r.add(a),a},S=(e,t,n,r=null)=>{let i=r===`conifer`;e.forEach((e,r)=>{m.compose(g.set(e.x,e.y,e.z),h.setFromAxisAngle(v,e.yaw),_.set(e.s,e.s*(.9+r%5*.06),e.s)),b.setHex(e.col).offsetHSL((e.yaw*613%1-.5)*.05+(i?.035:0),i?-.06:0,(e.yaw*977%1-.5)*.06-(i?.015:0));for(let e of t)e.setMatrixAt(r,m),n.includes(e)&&e.setColorAt(r,b)});for(let n of t)n.count=e.length,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere()},T=e=>d[e.kind][e.variant%d[e.kind].length];if(d&&d.forEach((e,r)=>e.forEach((i,a)=>Dl(t.filter(t=>t.kind===r&&t.variant%e.length===a&&!(f&&t.far)),200,16).forEach(e=>{let t=e=>e&&e.attributes.position.count>3,a=[],o=[];if(t(i.cards)){let t=x(i.cards,C.leaf,e.length,{noAO:!0});a.push(t),o.push(t)}if(i.core){let t=x(i.core,C.foliage,e.length,{cast:!0});a.push(t),o.push(t)}if(t(i.trunk)){let t=n.trees===`desert`&&r===0,s=x(i.trunk,t?C.foliage:C.trunk,e.length,{cast:t,noAO:!t});a.push(s),t&&o.push(s)}i.snow&&a.push(x(i.snow,C.leafSnow,e.length,{noAO:!0})),S(e,a,o,i.species);let s={meshes:a,n:e.length,spots:e,v:i};if(f){let t=x(f.get(i).cards,C.leaf,e.length,{noAO:!0,name:`treesFar`});S(e,[t],[t],i.species),t.visible=!1,s.lod=t}p.push(s)}))),f)for(let[e,n]of f){let r=t.filter(t=>t.far&&T(t)===e),i=e.species;if(!r.length)continue;let a=x(n.cards,C.leaf,r.length,{noAO:!0,name:`treesFar`});S(r,[a],[a],i),p.push({meshes:[a],n:r.length,spots:r,v:n,far:!0})}let E=J(new D(2.8,8).rotateX(-Math.PI/2)),O=(e,t)=>{let n=new G(E,C.aoInst,Math.max(1,e.length));return e.forEach((e,t)=>{m.compose(g.set(e.x+.8*e.s,e.y+.18,e.z+.6*e.s),h.identity(),_.set(e.s,1,e.s)),n.setMatrixAt(t,m)}),n.count=e.length,n.name=t,n.computeBoundingSphere(),n.renderOrder=1,n.userData.noAO=!0,r.add(n),n},ee=Dl(t,200,40).map(e=>O(e,`treeAO`));r.userData.trees=p;let k=p.flatMap(e=>e.spots.slice(0,Math.floor(e.n*.4))),A=O(k,`treeAO`);if(A.frustumCulled=!1,r.userData.treeAO={hi:ee,low:A},f){let e=new Map;for(let t of k){let n=T(t);e.has(n)||e.set(n,[]),e.get(n).push(t)}r.userData.lowTreeSrc=[...e].map(([e,t])=>{let n=new G(f.get(e).cards,C.leaf,t.length);return n.userData.noAO=!0,S(t,[n],[n],e.species),n})}}{let e={temperate:2600,autumn:2400,coastal:2e3,forest:2600,alpine:700,desert:900,street:0}[n.trees]??0;if(e){C.grass=J(st(Yc(Et(Ve({vertexColors:!0,map:qc(),alphaTest:.4,roughness:.9}),{fine:.18,fineScale:4.7,mid:.2,midScale:9.1,coarse:.12,coarseScale:37,vertical:!0})),{amp:.11,h0:.04,h1:.72,freq:2.35,tag:`grass`}));let t=new G(J(vl((l.seed??7)*5+1).cards),C.grass,e),i=new fe,a=new y,o=new z,s=new z,c=new z(0,1,0),u=new Y,d=K(n.ground.g1),f=K(n.ground.g2),p=n.ground.patch,m=n.trees===`alpine`?K(9077864):n.trees===`desert`?K(9405016):null,h=p?new Y(d.r*p[0]*2,d.g*p[1]*2,d.b*p[2]*2):d,g=0;for(let r=0;r<e*4&&g<e;r++){let e=Math.floor(I()*N),r=I()<.5?1:-1,l=r>0?w.leftWall[e]:w.rightWall[e];if(r>0&&w.pitTaper[e]>.02)continue;let p=r*(l+.8+33*I()*I()),_=w.px[e]+w.nx[e]*p,v=w.pz[e]+w.nz[e]*p;if(!ke(_,v,1)||Ct(_,v)<.6)continue;let y=St(_,v,{});if(n.sea&&y<n.sea.level+.6)continue;let b=.7+I()*1.1;i.compose(o.set(_,y-.03,v),a.setFromAxisAngle(c,I()*6.28),s.set(b,b*(.8+I()*.4),b)),t.setMatrixAt(g,i),m?u.copy(m).offsetHSL(0,0,(I()-.5)*.08):g%5==4?u.copy(h).multiplyScalar(1.1+I()*.15):u.copy(d).lerp(f,I()).multiplyScalar(1.1+I()*.15),t.setColorAt(g,u),g++}t.count=g,t.frustumCulled=!1,t.castShadow=!1,t.receiveShadow=!0,t.userData.noAO=!0,t.name=`tufts`,t.instanceColor&&(t.instanceColor.needsUpdate=!0),r.add(t),r.userData.tufts={mesh:t,n:g}}}{let t=[],i=n.trees===`street`?24:n.trees===`desert`?70:110;for(let e=0;e<500&&0<i;e++){let e=Math.floor(I()*N),n=I()<.5?1:-1,r=n*((n>0?w.leftWall[e]:w.rightWall[e])+5+I()*48),i=w.px[e]+w.nx[e]*r,a=w.pz[e]+w.nz[e]*r,o=.5+I()*1.1;i<-740||i>820||a<-500||a>980||Re(`rock`,i,a,null,1.3*o)&&t.push({x:i,y:W.hi-.3*o,z:a,s:o,yaw:I()*6.28,tilt:(I()-.5)*.5,slab:I()<.4,tint:I()})}let a=(e,t)=>{let r=new Ne(1,1);r.deleteAttribute(`normal`),r.deleteAttribute(`uv`),r=o(r);let i=r.attributes.position,a=new Float32Array(i.count*3);for(let r=0;r<i.count;r++){let o=i.getX(r),s=i.getY(r),c=i.getZ(r),l=.75+.5*(Oe(o*1.3+e,c*1.3+s*.9)*.7+Oe(o*3.1-e,s*3.1+c*.7)*.3),u=s*l;u<-.33&&(u=-.33+(u+.33)*.2),i.setXYZ(r,o*l,u*t,c*l);let d=.7+.35*((s+1)/2)+(n.snowbanks&&s>.45?.35:0);a[r*3]=a[r*3+1]=a[r*3+2]=d}return r.setAttribute(`color`,new ne(a,3)),r.computeVertexNormals(),r},s=J(Et(Ve({vertexColors:!0,roughness:.95}),{fine:.3,fineScale:1.3,mid:.25,midScale:4.1,coarse:.1,coarseScale:19,bump:.5,vertical:!0})),c=new fe,l=new y,u=new z,d=new z,f=new e,p=new Y,m=n.trees===`desert`?11830106:n.trees===`alpine`?9275008:n.night?6968132:8222060,h=[],g=[];[[!1,a(3.7,1)],[!0,a(8.1,.45)]].forEach(([e,n])=>Dl(t.filter(t=>t.slab===e),600,24).forEach(t=>{let i=new G(J(n),s,t.length||1);t.forEach((t,n)=>{c.compose(u.set(t.x,t.y,t.z),l.setFromEuler(f.set(t.tilt,t.yaw,0,`YXZ`)),d.set(t.s*(e?1.3:1),t.s,t.s*(.8+n%4*.08)*(e?1.2:1))),i.setMatrixAt(n,c),i.setColorAt(n,p.setHex(m).offsetHSL(0,0,(t.tint-.5)*.18))}),i.count=t.length,i.computeBoundingSphere(),i.frustumCulled=!0,i.castShadow=!0,i.receiveShadow=!0,i.name=`rocks`,r.add(i),h.push(i),g.push(t.length)})),r.userData.rocks={meshes:h,n:g}}{let e=(e,t)=>{if(!e||t<=0)return null;let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry,r=n.attributes.position,i=n.attributes.normal,a=n.attributes.uv,o=n.attributes.color,s=r.count,c=new Float32Array(t*s*3),l=i?new Float32Array(t*s*3):null,u=a?new Float32Array(t*s*2):null,d=new Float32Array(t*s*3),f=new fe,p=new Ot;for(let n=0;n<t;n++){e.getMatrixAt(n,f),p.getNormalMatrix(f);let t=f.elements,m=p.elements,h=1,g=1,_=1;e.instanceColor&&(h=e.instanceColor.getX(n),g=e.instanceColor.getY(n),_=e.instanceColor.getZ(n));for(let e=0;e<s;e++){let f=r.getX(e),p=r.getY(e),v=r.getZ(e),y=(n*s+e)*3;if(c[y]=t[0]*f+t[4]*p+t[8]*v+t[12],c[y+1]=t[1]*f+t[5]*p+t[9]*v+t[13],c[y+2]=t[2]*f+t[6]*p+t[10]*v+t[14],l){let t=i.getX(e),n=i.getY(e),r=i.getZ(e);l[y]=m[0]*t+m[3]*n+m[6]*r,l[y+1]=m[1]*t+m[4]*n+m[7]*r,l[y+2]=m[2]*t+m[5]*n+m[8]*r}if(u){let t=(n*s+e)*2;u[t]=a.getX(e),u[t+1]=a.getY(e)}d[y]=(o?o.getX(e):1)*h,d[y+1]=(o?o.getY(e):1)*g,d[y+2]=(o?o.getZ(e):1)*_}}let m=new ie;return m.setAttribute(`position`,new ne(c,3)),l&&m.setAttribute(`normal`,new ne(l,3)),u&&m.setAttribute(`uv`,new ne(u,2)),m.setAttribute(`color`,new ne(d,3)),m},t=new Map,n=(n,r,i=!!n?.castShadow,a=`rocks`)=>{let o=Math.floor((n?.count||0)*r),s=e(n,o);if(!s)return;let c=n.material.uuid+(i?`:s`:``)+(s.attributes.uv?`:u`:``)+(s.attributes.normal?`:n`:``),l=t.get(c);l||t.set(c,l={mat:n.material,cast:i,kind:a,noAO:!!n.userData.noAO,geos:[]}),l.geos.push(s)};if(r.userData.lowTreeSrc)for(let e of r.userData.lowTreeSrc)n(e,1,!1,`foliage`);else for(let e of r.userData.trees||[])for(let t of e.meshes)n(t,.4,!1,`foliage`);delete r.userData.lowTreeSrc;for(let e of r.userData.rocks?.meshes||[])n(e,.3);let i=[];for(let e of t.values()){let t=J(de(e.geos));if(!t)continue;t.computeBoundingSphere();let n=J(e.mat.clone());e.mat.userData.cardSided!=null&&Yc(n,e.mat.userData.cardSided);let a=new s(t,n);a.name=`lowBake`,a.castShadow=e.cast,a.receiveShadow=!0,a.frustumCulled=!1,a.visible=!1,a.userData.bake=e.kind,e.noAO&&(a.userData.noAO=!0),r.add(a),i.push(a)}r.userData.lowBake=i}{let e=e=>{let t=e.count;return{mesh:e,n:t,mats:new Float32Array(e.instanceMatrix.array.subarray(0,t*16)),cols:e.instanceColor?new Float32Array(e.instanceColor.array.subarray(0,t*3)):null}},t=[];for(let n of r.userData.trees||[])t.push({t:n,parts:n.meshes.map(e),lod:n.lod?e(n.lod):null});let n=new Map,i=e=>{let i=e.geometry.uuid+`|`+e.material.uuid+`|`+ +!!e.castShadow,a=n.get(i);if(a)return a;let o=0;for(let n of t){for(let t of n.parts)t.mesh.geometry===e.geometry&&t.mesh.material===e.material&&t.mesh.castShadow===e.castShadow&&(o+=t.n);n.lod&&n.lod.mesh.geometry===e.geometry&&n.lod.mesh.material===e.material&&n.lod.mesh.castShadow===e.castShadow&&(o+=n.lod.n)}return a=new G(e.geometry,e.material,Math.max(1,o)),a.count=0,a.visible=!1,a.name=e.name,a.frustumCulled=!0,a.castShadow=e.castShadow,a.receiveShadow=!0,a.boundingSphere=new v,e.userData.noAO&&(a.userData.noAO=!0),e.instanceColor&&a.setColorAt(0,new Y),r.add(a),n.set(i,a),a};for(let e of t){for(let t of e.parts)t.pool=i(t.mesh);e.lod&&(e.lod.pool=i(e.lod.mesh))}r.userData.treeDraw=t,r.userData.treePool=[...n.values()]}mt(De,C.ao,`ao`,!1,!1).renderOrder=1;{let e=n.horizon||(n.trees===`alpine`?`peaks`:n.neon?`city`:n.trees===`desert`?`mesa`:`hills`),t=0,i=0;for(let e=0;e<N;e++)t+=w.px[e],i+=w.pz[e];t/=N,i/=N;let a=K(n.sky.bot),o=new Y,u=[],d=[],f=[],p=(e,t,n,r,i=0,a=0)=>{u.push(e,t,n),d.push(r[0],r[1],r[2]),f.push(i,a)},h=(e,t)=>n.sea&&n.sea.mask(e,t)>.25;if(typeof e==`function`)e(ht({T:w,keep:J,std:Ve,group:r}).ring,(e,t,n,r)=>p(e,t,n,r),t,i,a);else if(e===`volcano`)Lc((e,t,n,r)=>p(e,t,n,r),t,i,a);else if(e===`city`){let e=we(91),r=K(n.sky.bot),a=(e,t,n,i,a,o,s,l)=>{let u=[c(a[0],r.r,.5),c(a[1],r.g,.5),c(a[2],r.b,.5)],d=[a[0]*.35,a[1]*.35,a[2]*.35],f=n+i;p(e[0],n,e[1],u,o,0),p(t[0],n,t[1],u,o+s,0),p(t[0],f,t[1],a,o+s,l),p(e[0],n,e[1],u,o,0),p(t[0],f,t[1],a,o+s,l),p(e[0],f,e[1],a,o,l),p(e[0],f,e[1],d,.004,.004),p(t[0],f,t[1],d,.004,.004),p(t[0],f+2.2,t[1],d,.004,.004),p(e[0],f,e[1],d,.004,.004),p(t[0],f+2.2,t[1],d,.004,.004),p(e[0],f+2.2,e[1],d,.004,.004)};for(let n=0;n<150;n++){let r=n/150*Math.PI*2+e()*.02,o=760+e()*220,s=t+Math.cos(r)*o,c=i+Math.sin(r)*o,l=34+e()*50,u=50+e()*e()*190,d=-Math.sin(r),f=Math.cos(r),p=.8-(o-760)/220*.3,m=[p*[.9,1,.85][n%3],p*.9,p],h=e(),g=l/120,_=u/120;a([s-d*l/2,c-f*l/2],[s+d*l/2,c+f*l/2],-30,u,m,h,g,_)}for(let n=0;n<90;n++){let r=n/90*Math.PI*2+e()*.03,o=560+e()*140,s=t+Math.cos(r)*o,c=i+Math.sin(r)*o,l=26+e()*36,u=30+e()*80,d=-Math.sin(r),f=Math.cos(r),p=e();if(w.clearance(s,c)<l/2+60)continue;let m=.55,h=[m*[.9,1,.85][n%3],m*.9,m];a([s-d*l/2,c-f*l/2],[s+d*l/2,c+f*l/2],-20,u,h,p,l/120,u/120)}}else{let r=[[1010,.62,1],[900,.42,.72],[800,.24,.5]],s=e===`peaks`?3951198:e===`mesa`?n.night?1183522:10510394:n.trees===`forest`?1849898:4155962,c=e===`peaks`?15265526:e===`mesa`?n.night?5915750:12615760:n.trees===`forest`?2771508:5933642,u=e===`peaks`?5399162:c,d=e===`peaks`?1977386:e===`hills`?n.trees===`forest`?1190430:2904112:s,f=m.userData.dir,g=Math.hypot(f.x,f.z)||1,_=f.x/g,v=f.z/g,y=K(n.hemi.sky),b=(e,t,n,r)=>(o.setHex(e).multiplyScalar(n),r&&(o.r*=.86,o.g*=.94,o.b=Math.min(1,o.b*1.12),o.lerp(y.clone().multiplyScalar(o.getHSL({}).l*1.2),.12)),o.lerp(a,Math.min(1,t)),[o.r,o.g,o.b]),x=O===0?180:360;r.forEach(([r,a,o],f)=>{let m=f*2.1+(l.seed??7)*.37,g=e=>{let t=0,n=Math.cos(e),r=Math.sin(e);for(let[e,i]of[[3,.5],[7,.25],[15,.15],[31,.1]])t+=i*(1-Math.abs(2*Oe(n*e+m,r*e+m+f*7.3)-1));return t},y=t=>{let n=g(t);if(e===`peaks`)return 40+260*o*n**1.6;if(e===`mesa`){let e=j(.42,.55,n);return 10+100*o*e+e*5*Oe(Math.cos(t)*60+m,Math.sin(t)*60)}return 18+85*o*n},S=e=>120+60*Oe(Math.cos(e)*20+m*3,Math.sin(e)*20+f),C=2*Math.PI/x,w=e=>(y(e+3*C)-y(e-3*C))*(-Math.sin(e)*_+Math.cos(e)*v),T=e=>Math.max(-1,Math.min(1,-w(e)/12)),E=new Uint8Array(x);if(e===`peaks`)for(let e=0;e<x;e++){let t=e/x*Math.PI*2;E[e]=+(y(t)>S(t))}let D=e=>{let t=0;for(let n=-2;n<=2;n++)t+=E[(e+n+x)%x];return t>=3},O=e===`hills`&&f===2;for(let o=0;o<x;o++){let l=o/x*Math.PI*2,m=(o+1)/x*Math.PI*2,g=(l+m)/2,_=[t+Math.cos(l)*r,i+Math.sin(l)*r],v=[t+Math.cos(m)*r,i+Math.sin(m)*r],C=y(l),w=y(m),E=h(_[0],_[1]),ee=h(v[0],v[1]);E&&(C=-12),ee&&(w=-12);let k=D(o),A=D((o+1)%x),te=(t,r,i,o=!1)=>{let l=T(i),p=e===`hills`?.97+.16*l:.9+.28*l,m=l<-.2;if(t===0)return b(d,a+.3,1,!1);if(t===1)return b(e===`peaks`&&f>0||e===`hills`?d:s,a+.1,(e===`hills`?1.1:1)*(1+.12*l),m);let h=t===2?r*(e===`mesa`?.9:.7):r;if(e===`mesa`)return t===2?b(s,a,p*1.25,m):b(n.night?9073824:13671012,a*.6,p,m);let g=e===`peaks`?o&&h>S(i)?c:u:t===3?c:e===`hills`?d:u;return b(g,t===3?a*.72:a*.9,p*(e===`hills`&&t===2?1.2:1),m)},ne=e===`mesa`?.9:.7,re=[-45,C*.35,C*ne,C],j=[-45,w*.35,w*ne,w],M=[0,1,2,3].map(e=>te(e,C,l,k)),ie=[0,1,2,3].map(e=>te(e,w,m,A)),ae=O?2:3;for(let e=0;e<ae;e++)p(_[0],re[e],_[1],M[e]),p(v[0],j[e],v[1],ie[e]),p(v[0],j[e+1],v[1],ie[e+1]),p(_[0],re[e],_[1],M[e]),p(v[0],j[e+1],v[1],ie[e+1]),p(_[0],re[e+1],_[1],M[e+1]);if(O){let e=[t+Math.cos(g)*r,i+Math.sin(g)*r],n=E||ee?Math.min(C,w):y(g),a=te(2,n,g),o=te(3,n,g),s=C+(E?0:3),c=n-(E||ee?0:3),l=w+(ee?0:3),u=(e,t,n,r,i,a,o,s,c,l)=>{p(e[0],t,e[1],r),p(a[0],o,a[1],c),p(a[0],s,a[1],l),p(e[0],t,e[1],r),p(a[0],s,a[1],l),p(e[0],n,e[1],i)};u(_,re[2],s,M[2],M[3],e,n*.7,c,a,o),u(e,n*.7,c,a,o,v,j[2],l,ie[2],ie[3])}}})}let g=J(new ie);g.setAttribute(`position`,new nt(u,3)),g.setAttribute(`color`,new nt(d,3)),g.setAttribute(`uv`,new nt(f,2));let _=J(new Tt({vertexColors:!0,fog:!1,side:2,map:e===`city`?J(El()):null})),v=new s(g,_);v.name=`horizon`,v.frustumCulled=!1,v.renderOrder=-9,r.add(v)}if(n.sea){n.sea.color=new Y(n.sea.water);let e=J(Ve({color:n.sea.color,roughness:.18,metalness:.1,envMapIntensity:1.4})),t=Ze();e.onBeforeCompile=e=>{e.uniforms.tWater={value:t},e.uniforms.uSeaTime=tt,e.uniforms.uSeaHigh=it,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vWDet;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vWDet = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vWDet; uniform sampler2D tWater; uniform float uSeaTime, uSeaHigh;`).replace(`#include <normal_fragment_maps>`,`#include <normal_fragment_maps>
            {
              vec2 wp = vWDet.xz;
              float fade = 1.0 - smoothstep(180.0, 900.0, length(vViewPosition));
              vec2 uA = wp / 32.0 + vec2(uSeaTime * 0.032, uSeaTime * 0.021);
              float h0 = texture2D(tWater, uA).r;
              float hx = texture2D(tWater, uA + vec2(0.03, 0.0)).r;
              float hz = texture2D(tWater, uA + vec2(0.0, 0.03)).r;
              vec2 grad = vec2(h0 - hx, h0 - hz) * 2.2;
              if (uSeaHigh > 0.5) {
                vec2 uB = wp / 13.5 + vec2(-uSeaTime * 0.048, uSeaTime * 0.038);
                float g0 = texture2D(tWater, uB).r;
                float gx = texture2D(tWater, uB + vec2(0.04, 0.0)).r;
                float gz = texture2D(tWater, uB + vec2(0.0, 0.04)).r;
                grad += vec2(g0 - gx, g0 - gz) * 1.65;
              }
              normal = normalize(normal + (viewMatrix * vec4(grad.x, 0.0, grad.y, 0.0)).xyz * (0.26 * fade));
            }`)},e.customProgramCacheKey=()=>`seaWaterV3`,C.sea=e,ae=new s(J(new ue(4e3,4e3).rotateX(-Math.PI/2)),e),ae.position.y=n.sea.level,ae.receiveShadow=!0,ae.frustumCulled=!1,ae.name=`sea`,r.add(ae)}if(n.night){let e=[],t=[];for(let n=0;n<700;n++){let n=I()*2-1,r=I()*Math.PI*2,i=Math.abs(n)*.9+.08,a=Math.sqrt(1-i*i);e.push(Math.cos(r)*a*900,i*900,Math.sin(r)*a*900);let o=.55+I()*.45;t.push(o,o,o*(.9+I()*.1))}let i=J(new ie);i.setAttribute(`position`,new nt(e,3)),i.setAttribute(`color`,new nt(t,3)),se=new a(i,J(new ve({size:2,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1}))),se.frustumCulled=!1,se.renderOrder=-9,r.add(se);let o=new ut,s=[],c=[];for(let e=0,t=0;e<60&&t<34;e++){let n=(e+.5)*(F/60),r=Math.floor(n/w.ds)%N,i=e&1?1:-1;if(i>0&&w.pitTaper[r]>.02)continue;let a=(i>0?w.leftWall[r]:w.rightWall[r])+4,l=w.at(n,i*a),u=w.thetaAt(n);if(!ke(l.x,l.z,2)||!Re(`floodlight`,l.x,l.z,null,1.2))continue;let d=W.hi;o.box(l.x,d+9,l.z,.6,18,.6,u,7173248),o.box(l.x-Math.cos(u)*i*.6,d+18,l.z+Math.sin(u)*i*.6,.7,1.6,4.2,u,2764086),s.push([l.x-Math.cos(u)*i*1,d+18,l.z+Math.sin(u)*i*1,u]);{let e=w.at(n,i*Math.max(0,a-9));c.push([e.x,e.y+.09,e.z])}Ae(l.x,l.z,3),t++}mt(o,C.deco,`floodmasts`,!0,!0),ce=new G(et,J(new Tt({color:new Y(16774872).multiplyScalar(3),fog:!1})),Math.max(1,s.length));let l=new fe;s.forEach(([e,t,n,r],i)=>ce.setMatrixAt(i,l.compose(vt.set(e,t,n),V.setFromEuler(rt.set(0,r,0)),Je.set(.3,1.2,3.8)))),ce.count=s.length,ce.frustumCulled=!1,r.add(ce);let u=J(new D(1,24).rotateX(-Math.PI/2)),d=new Float32Array(u.attributes.position.count*3);for(let e=0;e<u.attributes.position.count;e++){let t=u.attributes.position.getX(e),n=u.attributes.position.getZ(e),r=Math.max(0,1-Math.hypot(t,n));d.set([r,r*.95,r*.82],e*3)}u.setAttribute(`color`,new ne(d,3));let f=new G(u,J(new Tt({vertexColors:!0,color:new Y(...n.pool?.color??(n.neon?[.11,.1,.12]:[.15,.14,.12])),transparent:!0,blending:2,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-7})),Math.max(1,c.length));c.forEach(([e,t,r],i)=>f.setMatrixAt(i,l.compose(vt.set(e,t,r),V.identity(),Je.set(n.pool?.r??16,1,n.pool?.r??16)))),f.count=c.length,f.frustumCulled=!1,f.renderOrder=2,f.name=`floodpools`,r.add(f)}{let e=J(new A(.45,1,4,1).rotateX(-Math.PI/2));P=new G(e,J(new Tt({color:15135487,transparent:!0,opacity:.8,depthWrite:!1,fog:!1})),320),P.frustumCulled=!1,P.visible=!1,P.count=0,P.userData.max=320;for(let e=0;e<320;e++)Se.push({x:0,y:-999,z:0,age:I(),life:.35+I()*.3,size:.3+I()*.4});r.add(P)}if(n.rainParticles){let e=new k(.016,.95,.016);e.translate(0,.35,0),e.rotateX(.42),le=new G(J(e),J(new Tt({color:14018294,transparent:!0,opacity:.45,depthWrite:!1})),180),le.frustumCulled=!1,le.count=Math.floor(180*te),le.name=`rainbits`;for(let e=0;e<180;e++)pe.push({x:0,y:-999,z:0,v:16+I()*14,age:1});r.add(le)}u.add(r),Yt(S);let Pn=J(new me),Fn=J(new me);r.traverse(e=>{e.isInstancedMesh&&e.castShadow&&(e.customDepthMaterial=e.instanceColor?Fn:Pn)}),Qt(O)}function jt(e){for(let e of[Ce,F,I])e&&(r.remove(e),e.geometry.dispose?.());Te=e.filter(Boolean);let t=Te.length,n=[],i=[],a=5.2,o=(e,t,r)=>{n.push(e,.03,t),i.push(r*.16,r*.145,r*.09)};for(let e=0;e<6;e++){let t=e/6*20,n=(e+1)/6*20,r=.35+t/20*a,i=.35+n/20*a,s=(1-e/6)**1.7,c=(1-(e+1)/6)**1.7,l=s*.05,u=c*.05,d=(e,t,n,r,i,a,s,c,l)=>{o(e,t,n),o(r,i,a),o(s,c,l)};d(-r,t,l,0,t,s,0,n,c),d(-r,t,l,0,n,c,-i,n,u),d(0,t,s,r,t,l,i,n,u),d(0,t,s,i,n,u,0,n,c)}let s=new ie;s.setAttribute(`position`,new nt(n,3)),s.setAttribute(`color`,new nt(i,3)),Ce=new G(s,new Tt({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),t),Ce.name=`headlights`,Ce.frustumCulled=!1,Ce.visible=!1,Ce.renderOrder=2,F=new G(et,new Tt({color:new Y(16774336).multiplyScalar(2.4),fog:!1}),t*2),I=new G(et,new Tt({color:new Y(16722458).multiplyScalar(3),fog:!1}),t*2);for(let e of[F,I])e.frustumCulled=!1,e.visible=!1;r.add(Ce,F,I)}let Mt=new fe,Nt=new fe;function Pt(e,t){if(Ce.visible=F.visible=I.visible=e,e){Ce.material.color.setScalar(.35+.65*t),Te.forEach((e,t)=>{e.pivot.updateWorldMatrix(!0,!1);let n=e.pivot.matrixWorld;Ce.setMatrixAt(t,Mt.copy(n).multiply(Nt.makeTranslation(0,.1-e.pivot.position.y,3.1)));for(let[e,r]of[[0,-.36],[1,.36]])F.setMatrixAt(t*2+e,Mt.copy(n).multiply(Nt.compose(vt.set(r,.62,1.15),V.identity(),Je.set(.2,.16,.12)))),I.setMatrixAt(t*2+e,Mt.copy(n).multiply(Nt.compose(vt.set(r*.6,.55,-2.4),V.identity(),Je.set(.18,.14,.1))))});for(let e of[Ce,F,I])e.instanceMatrix.needsUpdate=!0}}let Ft=null,It=null,Lt=null;function Rt(){if(L)return;let e=de([H(new _e(2.2,3.4,4).rotateX(Math.PI),0,1.7,0,16769354),H(et,0,5,0,16769354,0,1.5,3.2,1.5)]);It=new s(J(e),J(new Tt({vertexColors:!0,fog:!1}))),It.visible=!1,It.frustumCulled=!1,It.renderOrder=5,r.add(It);let t=de([H(et,0,0,5.3,16769354,0,11,.06,.6),H(et,0,0,-5.3,16769354,0,11,.06,.6),H(et,5.3,0,0,16769354,0,.6,.06,11),H(et,-5.3,0,0,16769354,0,.6,.06,11)]);Lt=new s(J(t),J(new Tt({vertexColors:!0,fog:!1}))),Lt.visible=!1,Lt.frustumCulled=!1,r.add(Lt);let n=J(Ve({vertexColors:!0})),i=_o[0];L={group:new je,people:[],tires:[],jacks:[],sign:null,teamMat:n,roles:Xa,ready:!1};for(let e=0;e<Xa.length;e++){let t=new s(J(Za(i.c1,i.c2,Xa[e])),n);t.castShadow=!0,t.frustumCulled=!1,L.group.add(t),L.people.push(t)}for(let e=0;e<4;e++){let e=new s(J(de([H(new h(.45,.45,.5,8).rotateZ(Math.PI/2),0,0,0,1710622),H(new h(.47,.47,.12,8).rotateZ(Math.PI/2),0,0,0,16777215)])),J(Ve({vertexColors:!0})));e.castShadow=!0,e.visible=!1,e.frustumCulled=!1,L.group.add(e),L.tires.push(e)}for(let e=0;e<2;e++){let e=new s(J(de([H(et,0,.25,0,16765471,0,.8,.5,.8),H(et,0,.9,0,5593702,0,.25,1,.25)])),J(Ve({vertexColors:!0})));e.castShadow=!0,e.frustumCulled=!1,L.group.add(e),L.jacks.push(e)}let a=new s(J(Qa(i.c1,i.c2)),J(new Tt({vertexColors:!0})));a.frustumCulled=!1,L.group.add(a),L.sign=a;let o=new s(J(new k(1,1,.14)),J(new Tt({color:15083039})));o.position.set(0,2.9,.07),a.add(o),L.signLamp=o,L.group.visible=!1,r.add(L.group)}function zt(e){Ft=e}let Bt=new z,Vt=(e,t,n)=>j(e,t,n);function Ht(e,t){Rt();let n=Ft,r=f.length,i=!1,a=!1,o=0;if(n&&n.teamIndex!=null){let e=(f.boxU(n.teamIndex)%r+r)%r,s=Math.floor(e/f.ds)%f.n,l=f.boxD(s),u=f.at(e-.6,l),d=f.thetaAt(e-.6);i=n.request&&n.stage===0||n.stage===1||n.stage===2&&!n.choice;let p=n.car?Math.hypot(n.car.group.position.x-u.x,n.car.group.position.z-u.z):99;if(a=n.stage===1&&p<70||n.stage===2||n.stage===3&&p<16,Lt.visible=i||a,i){It.position.set(u.x,u.y+3.5+Math.sin(t*5)*.9,u.z),It.rotation.y=t*1.8,It.visible=!0;let e=1+.12*Math.sin(t*5);It.scale.setScalar(e)}else It.visible=!1;Lt.visible&&(Lt.position.set(u.x,u.y+.12,u.z),Lt.rotation.y=d,Lt.scale.setScalar(1+.04*Math.sin(t*6)));let m=u.x,h=u.y,g=u.z,_=d;n.car&&n.stage===2&&(m=n.car.group.position.x,h=n.car.group.position.y,g=n.car.group.position.z,_=n.car.group.rotation.y);let v=Math.cos(_),y=Math.sin(_),b=(e,t,n)=>n.set(m+v*e+y*t,h,g-y*e+v*t);if(L.group.visible=a,a){let e=n.choice&&n.serv||0,t=Vt(0,.35,e)*(1-Vt(2.05,2.4,e));o=.42*Vt(.25,.6,e)*(1-Vt(1.95,2.35,e));let r=n.stage!==2,i=n.colors||_o[n.teamIndex%_o.length],a=n.teamIndex+`:`+i.c1+`:`+i.c2;L.teamKey!==a&&(L.teamKey=a,L.people.forEach((e,t)=>{e.geometry.dispose(),e.geometry=Za(i.c1,i.c2,L.roles[t])}),L.sign.geometry.dispose(),L.sign.geometry=Qa(i.c1,i.c2));let s=[1.05,-1.05,1.15,-1.15],l=[1.9,1.9,-1.65,-1.65];for(let i=0;i<4;i++){let a=Math.sign(s[i]),o=[a*4.3,l[i]],u=[a*2.1,l[i]],d=c(o[0],u[0],t),f=c(o[1],u[1],t),p=L.people[i];b(d,f,Bt),p.position.copy(Bt),p.rotation.y=_+(a>0?-Math.PI/2:Math.PI/2),p.scale.y=1-.28*t+(t>.9?Math.sin(e*28+i)*.03:0);let m=L.tires[i],g=e<1.15?Vt(.6,1,e):1-Vt(1.2,1.7,e);m.visible=!r&&e>.6&&e<1.75,b(a*(1.1+g*1.7),l[i],Bt),m.position.copy(Bt).setY(h+.4+g*.35),m.rotation.y=_;let v=m.geometry.attributes.color,y=n.choice===`wet`?[.3,.65,1]:[1,.85,.2],x=e<1.15?[.6,.6,.6]:y;for(let e=v.count>>1;e<v.count;e++)v.setXYZ(e,x[0],x[1],x[2]);v.needsUpdate=!0}n.car&&n.car.wheels.forEach(t=>{t.visible=!(n.stage===2&&e>.65&&e<1.7)});let u=[4.7,-4.2];for(let e=0;e<2;e++){let n=L.people[4+e];b(0,c(u[e]*1.5,u[e],t)*1,Bt),n.position.copy(Bt),n.rotation.y=_+(e?0:Math.PI),n.scale.y=1-.18*t;let r=L.jacks[e];b(0,e?-2.3:3,Bt),r.position.copy(Bt),r.rotation.y=_,r.scale.y=.2+o*2.2,r.visible=o>.01}let d=L.people[6];b(-1.4,7.4,Bt),d.position.copy(Bt),d.rotation.y=_+Math.PI,d.scale.y=1,L.sign.position.copy(Bt).add(new z(0,.2,0)),L.sign.rotation.y=_,L.signLamp.material.color.setHex(n.stage===3?3804170:15083039),L.sign.position.add(new z(Math.cos(_)*.9,0,-Math.sin(_)*.9)),w.signT=e}else n.car&&n.car.wheels.forEach(e=>{e.visible=!0})}else It.visible=!1,Lt.visible=!1,L.group.visible=!1;w.lift=o}let Ut=[new Y(n.sky.top),new Y(n.sky.rainTop)],Wt=[new Y(n.sky.bot),new Y(n.sky.rainBot)],Gt=new Y,Kt=null,qt=null,Jt=null;function Yt(e){if(S.rain=d(e.rain??S.rain,0,1),S.wet=d(e.wetness??S.wet,0,1),!u)return;let t=Math.max(S.rain,n.ambientRain||0),r=Math.max(S.wet,n.ambientWet||0);Jt&&(Jt.visible=r>.05),N=t,p.material.uniforms.top.value.copy(Ut[0]).lerp(Ut[1],t),p.material.uniforms.bot.value.copy(Wt[0]).lerp(Wt[1],t),p.material.uniforms.sunAmt.value=n.sky.sunGlow*(1-t),u.fog.color.copy(p.material.uniforms.bot.value),u.background.copy(u.fog.color),T.fogNear=c(n.fog[0],Math.max(Math.min(n.fog[0],250),n.fog[0]*.75),t),T.fogFar=c(n.fog[1],n.fog[1]*.77,t),u.fog.near=T.fogNear,u.fog.far=Math.max(u.fog.near+50,T.fogFar*re),m.intensity=c(n.sun.intensity,n.sun.rainIntensity,t),ft(),g.intensity=c(n.hemi.intensity,n.night?n.hemi.intensity*.92:Math.max(n.hemi.intensity,.6),t),m.color.setHex(n.sun.color).lerp(Gt.setHex(n.sun.rainColor),t),g.color.setHex(n.hemi.sky).lerp(Gt.setHex(9676480),t*(n.night?.3:1)),g.groundColor.setHex(n.hemi.ground).lerp(Gt.setHex(4151882),t*(n.night?.3:1)),C.asphalt.color.setRGB(1,1,1).lerp(Gt.setRGB(.56,.6,.67),r),C.asphalt.roughness=C.pit.roughness=c(n.mood.asphalt,Math.min(n.mood.asphalt,.42),r),C.asphalt.envMapIntensity=C.pit.envMapIntensity=c(n.mood.asphaltEnv,n.mood.asphaltEnv+.55,r),C.pit.color.copy(C.asphalt.color),C.terrain.color.setRGB(1,1,1).lerp(Gt.setRGB(.85,.9,.92),t),C.verge.color.copy(C.terrain.color),C.asphalt.userData.uWet.value=r,C.kerb.roughness=c(.58,.3,r),p.material.uniforms.cRain.value=t,C.gravel.color.setRGB(1,1,1).lerp(Gt.setRGB(.7,.7,.72),r),C.ao.opacity=C.aoInst.opacity=.26+.03*t;let i=n.fx.tint,a=n.night?.45:1;w.rain=t,w.sat=n.fx.sat*(1-.25*t*a),w.tint=[i[0]*(1-.13*t*a),i[1]*(1-.08*t*a),i[2]*(1-.02*t*a)],P&&(P.visible=t>.03&&te>0,P.visible||(P.count=0)),at(),dn()}function X(e){if(te=d(Number.isFinite(e)?e:1,0,1),P&&(P.visible=N>.03&&te>0,P.visible||(P.count=0)),le){let e=Math.floor(pe.length*te);le.visible=N>.04&&e>0,le.count=le.visible?e:0}}function Xt(e){re=d(Number.isFinite(e)?e:1,.5,2),u?.fog&&(u.fog.far=Math.max(u.fog.near+50,T.fogFar*re))}function Zt(e){for(let t of r.userData.lowNoCast||[])t.castShadow=!e}function Qt(e,t=O>=2?2048:1024,n=null){if(O=d(Math.round(e),0,2),!u)return;t<=0?(m.castShadow=!1,ee!==0&&(ee=0,m.shadow.map?.dispose(),m.shadow.map=null)):(m.shadow.radius=n??[1,2,2.5][O],m.castShadow=!0,t!==ee&&(ee=t,m.shadow.mapSize.set(t,t),m.shadow.map?.dispose(),m.shadow.map=null));let i=O===0,a=r.userData.trees||[];if(r.userData.treePool)for(let e of r.userData.treePool)e.visible=!1,e.count=0;for(let e of a){for(let t of e.meshes)t.visible=!i,i||(t.count=Math.floor(e.n*(O>=2?1:.7)));e.lod&&(e.lod.visible=!1,e.near=!0,i||(e.lod.count=Math.floor(e.n*(O>=2?1:.7))))}if(r.userData.rocks){let e=r.userData.rocks;e.meshes.forEach((t,n)=>{t.visible=!i,i||(t.count=Math.floor(e.n[n]*(O>=2?1:.6)))})}if(r.userData.lowBake)for(let e of r.userData.lowBake)e.visible=i;if(r.userData.treeAO){for(let e of r.userData.treeAO.hi)e.visible=!i;r.userData.treeAO.low.visible=i}if(r.userData.hiDetail)for(let e of r.userData.hiDetail)e.visible=O>=1;if(r.userData.tufts){let e=r.userData.tufts;e.mesh.count=O>=2?e.n:O===1?Math.floor(e.n/2):0,e.mesh.visible=O>=1}P&&(P.userData.cap=O>=2?P.userData.max:O===1?160:70);let o=+(O>=2);p.material.uniforms.cOct.value=O===0?1:o?4:3,it.value=o,C.asphalt?.userData?.uHigh&&(C.asphalt.userData.uHigh.value=o),C.asphalt?.userData.setRoadBump?.(O>=1),at()}let $t=0,en=new z,tn=new z,nn=new z,rn=new z(0,1,0),an=new De,on=new fe,sn=new fe,cn=new z(1,1,1);function ln(e,t,i=null){if(!u)return;$t+=e,w.time=$t,Ke.value=$t,Xe.value=$t;let a=i||{x:t.position.x,y:0,z:t.position.z,half:90,dist:40};if($e.value.set(a.x,a.y,a.z),C.asphalt?.userData?.uTime){if(C.asphalt.userData.uTime.value=$t,C.asphalt.userData.uRain.value=N,O>=2&&S.wet>.05&&Te.length>0){let e=C.asphalt.userData.uCarReflPos.value,n=C.asphalt.userData.uCarReflCol.value,r=t.position.x,i=t.position.z,a=0;for(let t=0;t<Te.length&&a<6;t++){let o=Te[t];if(!o?.group?.visible)continue;let s=o.brakeLight?.intensity||0,c=o.rainLight?.intensity||0;if(s<=.05&&c<=.05)continue;let l=o.group.position.x,u=o.group.position.y,d=o.group.position.z;if((l-r)*(l-r)+(d-i)*(d-i)>14400)continue;let f=o.group.rotation.y,p=s*.95+c*.7;e[a].set(l-Math.sin(f)*2.2,u,d-Math.cos(f)*2.2,p),n[a].set(1.35,.14+c*.12,.08+c*.08),a++}for(let t=a;t<6;t++)e[t].w=0}else if(C.asphalt.userData.uCarReflPos){let e=C.asphalt.userData.uCarReflPos.value;for(let t=0;t<6;t++)e[t].w=0}}if(p.position.copy(t.position),M?.update($t),p.material.uniforms.cTime.value=$t,tt.value=$t,ae&&(ae.position.x=t.position.x,ae.position.z=t.position.z,ae.material.color.copy(n.sea.color).offsetHSL(0,0,Math.sin($t*.7)*.012)),se&&se.position.copy(t.position),r.userData.beacon&&(r.userData.beacon.rotation.y=$t*.9),O>=1&&r.userData.treeDraw){t.updateMatrixWorld(),on.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),an.setFromProjectionMatrix(on);let e=r.userData.treePool;for(let t of e)t.count=0,t.visible=!1,t.userData.sph=!1;let n=e=>{let t=Math.min(e.mesh.count,e.n),n=e.pool;t<=0||n.count+t>n.instanceMatrix.count||(n.instanceMatrix.array.set(e.mats.subarray(0,t*16),n.count*16),e.cols&&n.instanceColor&&n.instanceColor.array.set(e.cols.subarray(0,t*3),n.count*3),n.count+=t)},i=(e,t)=>{let n=e.boundingSphere;if(!e.userData.sph){n.center.copy(t.center),n.radius=t.radius,e.userData.sph=!0;return}let r=n.center.distanceTo(t.center);if(r+t.radius<=n.radius)return;if(r+n.radius<=t.radius){n.center.copy(t.center),n.radius=t.radius;return}let i=(r+n.radius+t.radius)*.5;n.center.lerp(t.center,(i-n.radius)/r),n.radius=i};for(let e of r.userData.treeDraw){let r=e.t,a=r.lod?r.lod.boundingSphere:r.meshes[0]?.boundingSphere;for(let e of r.meshes)e.visible=!1;if(r.lod&&(r.lod.visible=!1),!a)continue;let o=!r.lod||t.position.distanceTo(a.center)-a.radius<70;if(r.lod&&(r.near=o),an.intersectsSphere(a)){if(r.lod&&!o)n(e.lod),i(e.lod.pool,a);else for(let t of e.parts)n(t),i(t.pool,a)}}for(let t of e)t.count>0&&(t.visible=!0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0))}if(u.fog.near=T.fogNear+a.dist*.9,u.fog.far=Math.max(u.fog.near+50,T.fogFar*re+a.dist*1.6),m.castShadow&&ee>0){let e=a.half,t=e*2/ee,n=m.userData.dir,r=a.sx??a.x,i=a.sz??a.z;tn.crossVectors(rn,n).normalize(),nn.crossVectors(n,tn);let o=Math.round((r*tn.x+a.y*tn.y+i*tn.z)/t)*t,s=Math.round((r*nn.x+a.y*nn.y+i*nn.z)/t)*t,c=r*n.x+a.y*n.y+i*n.z;en.set(0,0,0).addScaledVector(tn,o).addScaledVector(nn,s).addScaledVector(n,c),m.target.position.copy(en),m.position.copy(en).addScaledVector(n,300);let l=m.shadow.camera;l.right!==e&&(l.left=-e,l.right=e,l.top=e,l.bottom=-e,l.updateProjectionMatrix()),m.shadow.normalBias=t*1.4,m.target.updateMatrixWorld()}else{let e=m.userData.dir;m.target.position.set(a.x,a.y,a.z),m.position.copy(m.target.position).addScaledVector(e,300),m.target.updateMatrixWorld()}let o=1.9+N*1.3,s=.26+N*.22;for(let e=0;e<ye.length;e++){let t=ye[e];sn.compose(vt.set(t.x,t.y,t.z),V.setFromEuler(rt.set(Math.sin($t*2.4+t.ph)*.08,t.yaw+Math.sin($t*o+t.ph)*s,0)),cn),he.setMatrixAt(e,sn)}if(he.instanceMatrix.needsUpdate=!0,be){let t=xe.userData;t.rot-=e*.045,be.userData.wheel.rotation.z=t.rot;for(let e=0;e<t.NG;e++){let n=t.rot+e/t.NG*Math.PI*2;xe.setMatrixAt(e,sn.makeTranslation(Math.cos(n)*t.Rw,t.hubY+Math.sin(n)*t.Rw-2,0))}xe.instanceMatrix.needsUpdate=!0}if(P&&P.visible){let t=Math.min(P.userData.cap??P.userData.max,Math.floor(P.userData.max*j(.03,.8,N))),n=Math.floor(t*te);if(P.count=n,n>0){let t=d(a.dist*.55,22,90);for(let r=0;r<n;r++){let n=Se[r];if(n.age+=e/n.life,n.age>=1){--n.age;let e=Math.random()*6.283,r=Math.sqrt(Math.random())*t;n.x=a.x+Math.cos(e)*r,n.z=a.z+Math.sin(e)*r*.8,n.y=St(n.x,n.z,yt)+.14}let i=[.35,.65,.95,1.2][Math.min(3,Math.floor(n.age*4))]*n.size;sn.compose(vt.set(n.x,n.y,n.z),V.identity(),Je.set(i,1,i)),P.setMatrixAt(r,sn)}P.instanceMatrix.needsUpdate=!0}}if(le){let n=Math.floor(pe.length*te),r=N>.04&&n>0;if(le.visible=r,le.count=r?n:0,r){let r=d((i?i.dist:40)*.65,16,64),a=i||{x:t.position.x,y:t.position.y,z:t.position.z};for(let t=0;t<n;t++){let n=pe[t];n.y-=n.v*e,n.age+=e;let i=n.x-a.x,o=n.z-a.z;if(n.y<a.y-4||i*i+o*o<49){let e=Math.random()*6.283,t=7+Math.sqrt(Math.random())*Math.max(1,r-7);n.x=a.x+Math.cos(e)*t,n.z=a.z+Math.sin(e)*t,n.y=a.y+6+Math.random()*18,n.age=0}sn.makeTranslation(n.x,n.y,n.z),le.setMatrixAt(t,sn)}le.instanceMatrix.needsUpdate=!0}}Ce&&Pt((n.night||S.rain>.05)&&Te.length>0,n.night?1:j(.05,.4,S.rain)),Ht(e,$t)}function un(e){if(!u||!e)return;let t=n.mood;e.setMood({exposure:t.exposure,bloom:t.bloom,aoBlend:t.ao,contrast:t.contrast,sat:t.sat,vignette:t.vignette}),u.environmentIntensity=t.env,Kt=e,qt=null,dn()}function dn(){if(!u||!Kt)return;let e=n.mood,t=e.envKind===`sky`?Math.round(N*4)/4:0,r=n.name+`:`+t;if(r===qt)return;qt=r;let i=null;if(e.envKind===`sky`){let a=e.envGain??1.35,o=(e,t=1)=>[e.r*t,e.g*t,e.b*t],s=(e,t)=>{let n=e[0]*.2126+e[1]*.7152+e[2]*.0722;return e.map(e=>e+(n-e)*t)},l=Gt.copy(Ut[0]).lerp(Ut[1],t),u=s([l.r*.62,l.g*.76,l.b],.35).map(e=>e*a*1.25),d=o(Gt.copy(Wt[0]).lerp(Wt[1],t),a),f=Gt.setHex(n.hemi.ground),p=[f.r,f.g,f.b].map(e=>(.07+e*1.5)*(1-.3*t)),m=o(Gt.setHex(n.sun.color),.6*(1-t)*Math.min(1,n.sky.sunGlow)),h=n.cloudTint??.92,g=[c(.86,.52,t),c(.87,.55,t),c(.9,.6,t)].map(e=>e*h*a);i={key:r,top:u,bot:d,gnd:p,sunDir:n.sun.dir,sunCol:m,cloudCol:g,cover:n.clouds?c(n.cloudCover??.42,.95,t):0,strips:.85*(1-t)*Math.min(1,n.sky.sunGlow*1.2)}}u.environment=Kt.env(e.envKind,i),C.asphalt.envMap=C.pit.envMap=u.environment,C.glass.envMap=u.environment}function fn(e){if(!_)return;let{geo:t,pods:n,mat:r}=_,i=t.attributes.color,a=Math.max(0,Math.min(n.length,e|0)),o=a>0,s=(e,t,n)=>{for(let r=e;r<e+t;r++)i.setXYZ(r,n[0],n[1],n[2])};for(let e=0;e<n.length;e++){let t=wl(e<a,o),r=[t[0]*.42,t[1]*.42,t[2]*.42];s(n[e].c0,n[e].cn,t),s(n[e].h0,n[e].hn,r)}i.needsUpdate=!0,r.color.setRGB(1,1,1)}function pn(){u&&(u.remove(r),u.fog=b,u.background=x);for(let e of l)e.dispose?.();m?.shadow.map?.dispose(),r.clear(),M=null,_=null,l.length=0,Me.length=0,Ee.length=0,u=null,L=null,ye=[],Se=[],B.length=0,ae=se=ce=be=xe=he=P=le=Ce=F=I=null,pe=[],N=0,Te=[],r.userData={}}return{name:n.name,style:n,group:r,placements:Me,groundAt:Dt,build:At,dispose:pn,setWeather:Yt,update:ln,setStartLights:fn,setCars:jt,setPit:zt,setQuality:Qt,setShadowLite:Zt,setRainScale:X,setDrawScale:Xt,applyMood:un,getSunInfo:()=>m?{dir:m.userData.dir,color:m.color,night:!!n.night,sunGlow:n.sky.sunGlow??0}:null,fx:w,get quality(){return O}}}var Al={name:`desertNight`,sky:{top:395810,bot:2893138,rainTop:1053738,rainBot:2500156,sunGlow:.2},fog:[280,1300],sun:{color:11122943,intensity:1.6,dir:[.42,.78,-.32],rainColor:9082032,rainIntensity:1.5},hemi:{sky:7108800,ground:5914154,intensity:.85},pool:{color:[.34,.26,.15],r:24},ground:{g1:13212250,g2:12554322,far:12027210,rock:10115642,amp:38,rockFrom:30,patch:[.42,.4,.38],patchAmt:.5,patch2:[.56,.54,.48],patch2Amt:.45,hills:{n:10,h:[18,40],r:[80,150],flat:!0},slope:{color:10115642,from:.09,to:.22,amt:.95},strata:{scale:1.8,amt:.5}},road:{color:4672082,rubber:1,dust:[.9,.72,.45],dustAmt:.6,bump:.5},houses:`adobe`,facade:{h:.45,amt:.08},gravel:[14727288,13937516],trees:`desert`,clouds:!1,night:!0,landmark:`ferris`,fx:{sat:1,tint:[.97,.98,1.04]},cloudTint:.3,mood:{exposure:1.15,bloom:.95,env:.3,envKind:`night`,asphalt:.75,asphaltEnv:.35,ao:.65,contrast:1.16,sat:1.14,vignette:.24}};function jl(){return kl(Al)}var Ml={name:`coastal`,sky:{top:809154,bot:10277621,rainTop:5664908,rainBot:10136509,sunGlow:1.1},fog:[340,1600],sun:{color:16772296,intensity:3.9,dir:[.5,.78,.38]},hemi:{sky:12115199,ground:5933636,intensity:.32},ground:{g1:6523970,g2:5799740,far:5075514,rock:11049080,amp:20,rockFrom:30,patch:[.66,.6,.36],patchAmt:.6,patch2:[.42,.48,.36],patch2Amt:.4,hills:{n:9,h:[10,24],r:[70,120]},slope:{color:11575168,from:.1,to:.24,amt:.9},strata:{scale:2.2,amt:.3}},road:{color:3487547,rubber:.95,dust:[.85,.75,.55],dustAmt:.42,bump:.5},houses:`villa`,facade:{h:.6,amt:.05},gravel:[14863512,14073994],trees:`coastal`,treeNear:130,treeFar:16,clouds:!0,cloudCover:.32,landmark:`lighthouse`,lighthouseAt:[495,360],sea:{level:0,water:1734840,sand:15127198,mask:(e,t)=>Math.max(j(590,650,t),j(500,560,e))},fx:{sat:1.05,tint:[1,1,1]},mood:{exposure:.9,bloom:.5,env:.21,contrast:1.66,sat:1.24}};function Nl(){return kl(Ml)}var Pl={name:`alpine`,sky:{top:1594556,bot:10274540,rainTop:7375010,rainBot:12175574,sunGlow:.9},fog:[320,1500],sun:{color:16774372,intensity:3.6,dir:[.25,.74,.48]},hemi:{sky:11061503,ground:8228516,intensity:.31},ground:{g1:14936818,g2:14279662,far:13030370,rock:9211282,amp:46,rockFrom:68,patch:[.44,.47,.53],patchAmt:.55,patch2:[.47,.45,.42],patch2Amt:.22,hills:{n:13,h:[30,80],r:[90,170]},slope:{color:7236198,from:.16,to:.34,amt:1},strata:{scale:3.4,amt:.16}},road:{color:3948356,rubber:.85,dust:[.9,.93,1],dustAmt:.5,bump:.5},houses:`chalet`,facade:{h:.22,amt:.2},gravel:[14673904,13227748],trees:`alpine`,treeNear:120,treeFar:48,treeMaxH:96,snowbanks:!0,clouds:!0,cloudCover:.4,landmark:`lodge`,fx:{sat:1.02,tint:[.98,.99,1.02]},mood:{exposure:.8,bloom:.4,env:.2,ao:.6,contrast:1.66,sat:1.18}};function Fl(){return kl(Pl)}var Il={name:`forest`,sky:{top:4744318,bot:9413556,rainTop:3821668,rainBot:8360611,sunGlow:.3},fog:[300,1e3],sun:{color:14673390,intensity:2.9,dir:[-.35,.8,.3],rainColor:10925510,rainIntensity:2},hemi:{sky:11123917,ground:2771506,intensity:.42},ground:{g1:2054704,g2:1591848,far:1062430,rock:4871752,amp:16,rockFrom:40,patch:[.56,.47,.32],patchAmt:.6,patch2:[.4,.52,.34],patch2Amt:.5,hills:{n:12,h:[12,28],r:[70,130]},slope:{color:4871752,from:.14,to:.3,amt:.7},strata:{scale:2.6,amt:.2}},road:{color:3685184,rubber:.8,dust:[.36,.34,.24],dustAmt:.45,bump:.6},houses:`cabin`,facade:{h:.24,amt:.22},gravel:[6968374,5785134],trees:`forest`,treeNear:150,treeFar:64,treeMaxH:36,treeScale:1.12,puddles:!0,ambientRain:0,ambientWet:0,rainParticles:!0,clouds:!0,cloudCover:.97,landmark:`tower`,fx:{sat:1.12,tint:[.97,1,1]},cloudTint:.7,mood:{exposure:1.08,bloom:.5,env:.25,asphalt:.85,ao:.65,contrast:1.28,sat:1.14}};function Ll(){return kl(Il)}var Rl={name:`neonStreet`,sky:{top:459540,bot:2232384,rainTop:656658,rainBot:1969200,sunGlow:.08},fog:[250,1100],sun:{color:12108031,intensity:1.1,dir:[.35,.82,-.25],rainColor:9075370,rainIntensity:1},hemi:{sky:3423320,ground:1316382,intensity:.8},ground:{g1:2896188,g2:2567221,far:1711656,rock:3817548,amp:8,rockFrom:40,patch:[.6,.6,.62],patchAmt:.35,patch2:[.38,.38,.4],patch2Amt:.5,hills:null,slope:null,strata:null,grid:{size:3,amt:.3}},road:{color:4211532,rubber:.75,dust:[.5,.5,.56],dustAmt:.22,bump:.6},barrier:`concrete`,houses:null,facade:{h:.9,amt:.1},gravel:[3817548,3028030],trees:`street`,treeNear:28,treeFar:8,treeMaxH:20,treeScale:.85,night:!0,neon:!0,wall:`city`,buildings:`block`,clouds:!1,landmark:`arch`,fx:{sat:1.05,tint:[1.02,.97,1.04]},mood:{exposure:1.16,bloom:1.1,env:.45,envKind:`neon`,asphalt:.55,asphaltEnv:.42,ao:.65,contrast:1.1,sat:1.18,vignette:.24}};function zl(){return kl(Rl)}var Bl={name:`fiesta`,sky:{top:2780356,bot:15911066,rainTop:6974086,rainBot:11838618,sunGlow:1.35},fog:[360,1700],sun:{color:16764810,intensity:4,dir:[-.62,.5,-.46]},hemi:{sky:12896511,ground:8022580,intensity:.34},ground:{g1:9146174,g2:8226360,far:9076292,rock:9271924,amp:16,rockFrom:34,patch:[.7,.58,.26],patchAmt:.6,patch2:[.44,.52,.34],patch2Amt:.5,hills:{n:8,h:[8,20],r:[70,120]},slope:{color:9271904,from:.12,to:.28,amt:.7},strata:null},road:{color:3881533,rubber:1,dust:[.62,.48,.3],dustAmt:.3,bump:.5},gravel:[14264436,13211236],houses:`pueblo`,facade:{h:.5,amt:.06},trees:`temperate`,treePalettes:[[9067716,10251986,8015024,11108312],[6456378,7705668,5403696,8822860],[6456378,7705668,5403696,8822860],[14196776,15119412,12880416,7705668]],treeNear:70,treeFar:28,clouds:!0,cloudCover:.24,landmark:null,horizon:`volcano`,standPalettes:[{risers:[13131836,11553840],roof:14706746,fascia:16773328,wall:13660234},{risers:[2270110,1804936],roof:2409144,fascia:16773328,wall:2929836}],flagColors:[16751135,15218319,1487784,16765471,8015044,15026220],scenery:Ic,fx:{sat:1.04,tint:[1.03,1,.95]},mood:{exposure:.9,bloom:.45,env:.22,contrast:1.5,sat:1.28}};function Vl(){return kl(Bl)}var Hl=[[478,126],[546,156],[606,125],[657,157],[699,127]],Ul={5:`afgcd`,4:`fgbc`,3:`abgcd`,2:`abged`,1:`bc`},Wl={a:[0,1,1,0],g:[0,0,1,0],d:[0,-1,1,0],b:[.55,.5,0,1],c:[.55,-.5,0,1],f:[-.55,.5,0,1],e:[-.55,-.5,0,1]};function Gl(e){let{T:t,group:n,keep:r,std:i}=e,a=ht(e),{R:o,N:s}=a,c=[];{let e=a.solids();Hl.forEach(([n,r],i)=>{let o=a.sampleAt(n,r),c=t.kappa[o]<0?1:-1,l=(o-6+s)%s,u=a.beside(l,c,2.4),d=t.py[l],f=u.th,p=Math.cos(f),m=-Math.sin(f),h=Math.sin(f),g=Math.cos(f);e.box(u.x,d+1.6,u.z,.3,3.2,.3,4870240,f),e.box(u.x,d+4.6,u.z,3.4,3.8,.24,1777720,f);for(let t of Ul[5-i]){let[n,r,i,a]=Wl[t];e.box(u.x-p*n*1.5-h*.18,d+4.6+r*1.25,u.z-m*n*1.5-g*.18,i?1.7:.38,a?1.3:.38,.1,16747044,f)}}),e.mesh(`countdown`,r(new Tt({vertexColors:!0})))}let l=a.solids(),u=a.claim(`launchpad`,300,70,26,200);if(u){let{x:e,z:t,y:n}=u;l.cyl(e,n+.8,t,22,20,1.6,12170926,20);for(let[r,i]of[[-4,-4],[4,-4],[-4,4],[4,4]])l.box(e+r,n+4,t+i,1.6,5,1.6,5659752);l.cyl(e,n+33,t,4.4,4.4,52,16052714,18);for(let r of[20,44])l.cyl(e,n+r,t,4.5,4.5,1.8,2369596,18);l.cyl(e,n+65,t,4.4,.4,12,15229484,18);for(let r of[-1,1])l.cyl(e+r*6.2,n+22,t,1.9,1.9,32,14999766,12),l.cyl(e+r*6.2,n+40.5,t,1.9,.2,5,15229484,12);let r=e,i=t+13;for(let[e,t]of[[-3,-3],[3,-3],[-3,3],[3,3]])l.box(r+e,n+37,i+t,.7,72,.7,12731180);for(let e=8;e<=72;e+=8){for(let t of[-3,3])l.box(r,n+e,i+t,6.6,.45,.45,12731180);for(let t of[-3,3])l.box(r+t,n+e,i,.45,.45,6.6,12731180)}for(let r of[30,52])l.box(e,n+r,t+7.5,1.6,1,8,14210252);l.cyl(r,n+79,i,.4,.1,12,10133674,6)}for(let[e,t,n]of[[-250,38,0],[-190,40,0],[-245,120,0],[-240,300,0],[-120,295,0],[60,300,0],[150,-75,0],[-60,-70,0],[-440,130,Math.PI/2],[520,290,0]]){let r=a.claim(`hangar`,e,t,15,70);if(!r)continue;l.box(r.x,r.y+4,r.z,22,8,16,15657696,n);let i=new h(8,8,22.4,18,1,!1,0,Math.PI).rotateZ(Math.PI/2);l.geo(i,r.x,r.y+8,r.z,14211806,n,1,.55,1);for(let e of[-1,1])l.box(r.x+Math.sin(n)*8.06*e,r.y+3.2,r.z+Math.cos(n)*8.06*e,15,6.4,.12,3752282,n);l.box(r.x,r.y+7.2,r.z,22.2,.5,16.2,15229484,n)}for(let[e,t]of[[640,62],[676,62],[712,66],[-60,305],[-30,330],[800,90]]){let n=a.claim(`tank`,e,t,9,80);if(n){l.ball(n.x,n.y+10,n.z,7,15921386),l.cyl(n.x,n.y+10,n.z,7.12,7.12,.5,11054518,24);for(let e=0;e<6;e++)l.box(n.x+Math.cos(e)*5.4,n.y+4,n.z+Math.sin(e)*5.4,.6,9,.6,9080988)}}for(let[e,t]of[[120,70],[-80,190],[330,290],[560,70],[-420,260],[30,-45]]){let n=a.claim(`mast`,e,t,2.5,60);n&&(l.cyl(n.x,n.y+13,n.z,.4,.25,26,10133674,8),l.box(n.x,n.y+26.5,n.z,3.6,1.2,.8,16773320))}l.mesh(`spaceport`);let d=r(i({vertexColors:!0,roughness:.6,side:2}));for(let[e,t,n]of[[840,230,1.4],[-430,40,1.1],[200,305,1],[620,-10,.9]]){let r=a.claim(`dish`,e,t,8*n,90);if(!r)continue;let i=a.solids();i.cyl(r.x,r.y+4*n,r.z,2.2*n,1.2*n,8*n,14210252,10),i.mesh(`dishBase`);let s=a.solids();s.geo(new ge(7,20,6,0,Math.PI*2,0,.85).rotateX(-Math.PI/2-.5),0,4.2,2.2,16052972),s.box(0,1.4,-.6,1.4,2.8,1.4,9080988);let l=s.mesh(`dish`,d);l.position.set(r.x,r.y+8*n,r.z),l.scale.setScalar(n),c.push({m:l,ph:o()*6.28})}{let t=[],n=a.solids();for(let r=0,i=0;r<700&&i<46;r++){let r=Math.floor(o()*s),c=o()<.5?1:-1,l=a.beside(r,c,16+o()*70),u=5+o()*8,d=e.site(`marsh`,l.x,l.z,u);if(d!=null){i++,e.groundAt(l.x,l.z)-d<.7&&n.cyl(l.x,d+.12,l.z,u*.75,u*.75,.06,8160948,14);for(let n=0;n<60;n++){let r=o()*6.28,i=u*(.55+o()*.5),a=l.x+Math.cos(r)*i,s=l.z+Math.sin(r)*i;t.push({x:a,y:e.groundAt(a,s),z:s,s:.7+o()*.7,sy:.8+o(),yaw:o()*6.28,col:[12098136,13151338,9407052,11045968][n%4]})}}}n.parts.length&&n.mesh(`marsh`,r(i({vertexColors:!0,roughness:.15,metalness:.2})),!1),a.scatter(`reeds`,new _e(.32,1.8,4).translate(0,.9,0),t)}return{update(e){for(let t of c)t.m.rotation.y=t.ph+Math.sin(e*.12+t.ph)*1.4}}}function Kl(e,t,n,r,i){let a=(e,t,n)=>Math.abs(Math.atan2(Math.sin(e-t),Math.cos(e-t)))<n;e(t,n,r,i,1010,e=>a(e,1.1,.045)?95:a(e,4.2,.03)?70:14+5*Math.sin(e*9),4867192,6049410,.42),e(t,n,r,i,860,e=>11+5*Math.sin(e*13+2)+3*Math.sin(e*37),5001280,6972488,.3)}var ql={name:`spaceport`,sky:{top:2830200,bot:16168078,rainTop:4868716,rainBot:11049632,sunGlow:1.5},fog:[420,1900],sun:{color:16765104,intensity:3.9,dir:[-.66,.5,-.5]},hemi:{sky:11844863,ground:9472128,intensity:.55},ground:{g1:12368562,g2:11447462,far:9210482,rock:9209984,amp:3,rockFrom:40,patch:[.45,.52,.36],patchAmt:.65,patch2:[.56,.55,.52],patch2Amt:.55,hills:{n:0,h:[1,2],r:[60,80]},slope:null,strata:null},road:{color:4540238,rubber:.9,dust:[.62,.58,.5],dustAmt:.28,bump:.4},gravel:[12892320,11839632],barrier:`mixed`,houses:null,trees:`street`,treePalettes:[[6056508,6977604,5135412,7766092]],treeNear:6,treeFar:18,treeScale:.7,clouds:!0,cloudCover:.3,landmark:null,horizon:Kl,standPalettes:[{risers:[3818104,3028580],roof:15657696,fascia:15229484,wall:13158080}],flagColors:[15229484,16052714,3818104,16761418],pit:{wall:15131610,plinth:8028044,upper:15921128,roof:3817568,fascia:2370120,accent:15229484,door:2764872,trim:9080988,awning:15229484,canopy:14210768,crenel:!1,snow:!1,neon:!1,glow:0},scenery:Gl,fx:{sat:1.02,tint:[1.02,.99,.99]},mood:{exposure:1.02,bloom:.45,env:.26,contrast:1.34,sat:1.16}};function Jl(){return kl(ql)}var Yl=[14258716,12728866,14726184,14180376,10234908,9212976],Xl=[15239452,13122592,15776810,11028508];function Zl(e){let{T:t,keep:n,std:r}=e,i=ht(e),{R:a,N:o}=i,c=(n,r,i)=>e.free(n,r,i)&&t.clearance(n,r)>i+2.5,l=i.solids(),u=(e,t,n,r=80)=>{let a=i.claim(`barn`,e,t,10,r);if(!a)return;let o=Math.cos(n),s=-Math.sin(n),u=Math.sin(n),d=Math.cos(n),f=(e,t)=>[a.x+o*e+u*t,a.z+s*e+d*t],p=(e,t,r,i,o,s,c)=>{let[u,d]=f(e,r);l.box(u,a.y+t,d,i,o,s,c,n)};p(0,.4,0,10.4,1.4,14.4,9076852),p(0,3.4,0,10,5.6,14,11021346),p(0,6.9,0,8.4,1.6,14.1,11021346),p(0,8.2,0,5.6,1.2,14.2,4864566),p(0,9,0,2.6,.7,14.4,4864566);for(let e of[-1,1]){p(e*4.8,6.9,0,.9,1.2,14.5,4864566),p(0,2.6,e*7.05,4.4,4,.1,15919316),p(0,2.5,e*7.12,3.8,3.6,.1,9052184),p(0,2.5,e*7.18,.28,3.6,.08,15919316),p(0,7,e*7.12,1.7,1.4,.1,15919316);for(let t of[-5,5])p(t,3.4,e*7,.34,5.7,.34,15919316)}let[m,h]=f(8.2,-2);c(m,h,-3)&&(l.cyl(m,a.y+5.5,h,2.4,2.4,11,14209212,14),l.ball(m,a.y+11,h,2.4,9052184,.7))};u(60,320,.3),u(-100,255,1.5),u(-35,160,.1),u(380,190,1.7),u(-330,-45,.2),u(160,400,1.4);let d=null,f=i.claim(`mill`,-95,170,13,120);if(f){let{x:e,y:t,z:n}=f;l.box(e,t+.14,n+5.5,15,.1,7,4880532),l.box(e,t+4,n-1,11,8,8,12100228);for(let r of[-1,1])l.geo(new k(11.8,.4,5.6).rotateX(r*.7),e,t+9.7,n-1+r*2.1,6961704);for(let r of[-3.4,0,3.4])l.box(e+r,t+5.6,n+3.06,1.3,1.6,.1,15919316);let r=i.solids();for(let e of[-.7,.7])r.geo(new E(4,.22,6,28),0,0,e,5913124);for(let e=0;e<14;e++){let t=e/14*Math.PI*2;r.geo(new k(1.3,.2,1.7).rotateZ(t),Math.cos(t)*4,Math.sin(t)*4,0,8015920),e<7&&r.geo(new k(8,.24,.24).rotateZ(t),0,0,0,5913124)}d=r.mesh(`millwheel`),d.position.set(e+2.5,t+4.1,n+4.2)}l.mesh(`barns`);{let t=[],s=[],l=[];for(let n=0,r=0;n<600&&r<30;n++){let n=Math.floor(a()*o),u=a()<.5?1:-1,d=i.beside(n,u,10+a()*40),f=d.th,p=Yl[r%Yl.length],m=0;for(let n=0;n<4;n++)for(let r=0;r<7;r++){let i=(n-1.5)*7,o=(r-3)*4.6,u=d.x+Math.cos(f)*i+Math.sin(f)*o,h=d.z-Math.sin(f)*i+Math.cos(f)*o;if(!c(u,h,2.2))continue;let g=e.site(`appletree`,u,h,1.9);if(g==null)continue;m++;let _=.85+a()*.3;s.push({x:u,y:g,z:h,s:_,col:5913640}),t.push({x:u,y:g+2.5*_,z:h,s:_,yaw:a()*6.28,col:p});for(let e=0;e<6;e++){let t=a()*6.28,n=a()*1.5-.5,r=1.68*_*Math.sqrt(1-n*n/3);l.push({x:u+Math.cos(t)*r,y:g+2.5*_+n*_,z:h+Math.sin(t)*r,s:1,col:e%3?14162964:16040992})}}m>8&&r++}i.scatter(`appletrunks`,new h(.2,.28,1.8,5).translate(0,.9,0),s),i.scatter(`applecrowns`,new Ne(1.75,1).scale(1,.82,1),t,n(r({roughness:.95,flatShading:!0})),!0),i.scatter(`apples`,new Ne(.17,0),l)}{let t=[];for(let n=0,r=0;n<400&&r<16;n++){let s=n<120?i.sampleAt(333,214)+n%40-20:Math.floor(a()*o),l=i.beside((s+o)%o,a()<.5?1:-1,8+a()*24);if(c(l.x,l.z,8)&&e.site(`pumpkins`,l.x,l.z,8)!=null){r++;for(let n=-3;n<=3;n++)for(let r=-4;r<=4;r++){let i=n*1.9+(a()-.5),o=r*1.5+(a()-.5),s=l.x+Math.cos(l.th)*i+Math.sin(l.th)*o,c=l.z-Math.sin(l.th)*i+Math.cos(l.th)*o,u=.5+a()*.7;t.push({x:s,y:e.groundAt(s,c)+.3*u,z:c,s:u,yaw:a()*6.28,col:[15759380,14705164,16290848][(r+4)%3]})}}}i.scatter(`pumpkins`,new Ne(.55,1).scale(1,.72,1),t)}{let e=[];for(let n=0;n<o;n+=2){if(Math.abs(t.kappa[n])<.012)continue;let r=t.kappa[n]<0?1:-1;if(r>0&&t.pitTaper[n]>.02)continue;let i=r*((r>0?t.leftWall[n]:t.rightWall[n])-.75);e.push({x:t.px[n]+t.nx[n]*i,y:t.py[n]+.62,z:t.pz[n]+t.nz[n]*i,s:1,yaw:t.theta[n],col:n%6?14199884:12883514})}i.scatter(`haybales`,new h(.66,.66,1.4,12).rotateX(Math.PI/2),e,n(r({roughness:1})),!0)}{let t=n(new Tt({color:16052198,transparent:!0,opacity:.11,depthWrite:!1})),r=n(new D(1,28).rotateX(-Math.PI/2));for(let[n,i,a]of[[-110,363,58],[-75,395,38],[-250,160,70],[-90,110,55],[240,300,45],[-470,250,80]]){let o=e.groundAt(n,i);for(let c=0;c<3;c++){let l=new s(r,t);l.name=`mist`,l.userData.noAO=!0,l.position.set(n+(c-1)*9,o+.7+c*.6,i+(c-1)*6),l.scale.set(a*(1-c*.16),1,a*.7*(1-c*.16)),l.renderOrder=2,e.group.add(l)}}}let p=i.flutter(`leaves`,Array.from({length:12},(e,n)=>[n/12*t.length,80]),Xl,.26);return{update(e){d&&(d.rotation.z=-e*.55),p(e)}}}function Ql(e,t,n,r,i){let a=(e,t,n)=>r=>e+t*(.55*Math.sin(r*5+n)+.3*Math.sin(r*11+n*2)+.15*Math.sin(r*29+n))+2.5*Math.abs(Math.sin(r*140+n));e(t,n,r,i,1010,a(95,34,1),4872832,6451354,.45),e(t,n,r,i,900,a(62,24,3),6965818,10118208,.34),e(t,n,r,i,790,a(38,16,5),6962208,12614696,.22)}var $l={name:`orchard`,sky:{top:3110088,bot:12901616,rainTop:5662844,rainBot:10135216,sunGlow:1},fog:[300,1500],sun:{color:16769716,intensity:3.9,dir:[-.56,.52,-.6]},hemi:{sky:12375295,ground:8018476,intensity:.36},ground:{g1:7310388,g2:8161840,far:9073712,rock:8155232,amp:20,rockFrom:40,patch:[.74,.5,.26],patchAmt:.6,patch2:[.46,.52,.3],patch2Amt:.55,hills:{n:14,h:[10,26],r:[60,120]},slope:{color:8022592,from:.14,to:.3,amt:.6},strata:null},road:{color:3815996,rubber:1,dust:[.56,.4,.2],dustAmt:.34,bump:.5},gravel:[12095584,11042382],houses:null,trees:`autumn`,treePalettes:[[13123612,14178332,11022364,14708764],[15247392,15776812,13667352,13136920],[11023392,9184280,12602400,14186528],[13669408,10128420,14724136,7767084]],treeNear:80,treeFar:50,treeMaxH:40,clouds:!0,cloudCover:.22,landmark:null,horizon:Ql,standPalettes:[{risers:[10105894,8661534],roof:4864560,fascia:15919316,wall:11037252}],flagColors:[15239452,13122592,15776810,15919316],pit:{wall:11024936,plinth:8024164,upper:15919316,roof:4864048,fascia:3811874,accent:15243804,door:5906968,trim:15919316,awning:13131800,canopy:14207140,crenel:!1,snow:!1,neon:!1,glow:0},scenery:Zl,fx:{sat:1.04,tint:[1.02,1,.96]},mood:{exposure:.94,bloom:.4,env:.22,contrast:1.42,sat:1.24}};function eu(){return kl($l)}var tu=[16052454,15327954,16447472,14998992],nu=[16762074,16767208,16295108,16773364];function ru(e){let{T:t,keep:n,std:r,stand:i}=e,a=ht(e),{N:o}=a,s=a.solids(),c=a.claim(`obelisk`,392,315,16,60);if(c){let{x:e,y:t,z:n}=c;s.cyl(e,t+.4,n,15,15,1.4,14209216,32),s.cyl(e,t+1.5,n,9,8.6,1.2,15327954,32),s.box(e,t+3.6,n,8,3.2,8,16052454),s.geo(new h(2.1,3.4,52,4).rotateY(Math.PI/4),e,t+31,n,16447472),s.geo(new _e(2.1,5,4).rotateY(Math.PI/4),e,t+59.5,n,15252556)}let l=a.claim(`assembly`,300,345,30,200);if(l){let{x:e,y:t,z:n}=l;s.box(e,t+2,n,44,5,26,14998992),s.box(e,t+9,n,36,10,18,16052454),s.box(e,t+15,n,40,1.6,22,16447472);for(let r=-8;r<=8;r++)for(let i of[-1,1])s.cyl(e+r*2.3,t+9.4,n+i*10.2,.55,.48,9.8,16447472,8);s.cyl(e,t+19,n,10,10,7,16052454,28);for(let r=0;r<20;r++)s.cyl(e+Math.cos(r/20*6.283)*10.4,t+19,n+Math.sin(r/20*6.283)*10.4,.4,.4,7,16447472,6);s.ball(e,t+22.5,n,10,15327954,1.15),s.cyl(e,t+35.5,n,1.8,1.6,4,16447472,12),s.cyl(e,t+40,n,1.4,.1,5,15252556,10)}let u=(n,r,i)=>{let o=20+i%3*4,c=8+i%4*1.6,l=a.beside(n,r,10.5),u=l.th,d=Math.cos(u)*r,f=-Math.sin(u)*r,p=Math.sin(u),m=Math.cos(u),h=[-o/3,0,o/3].map(e=>[l.x+p*e,l.z+m*e]);if(!h.every(([n,r])=>e.free(n,r,11/2)&&t.clearance(n,r)>8.1))return;let g=h.map(([t,n])=>e.site(`hall`,t,n,6.7,!0));if(g.some(e=>e==null))return;let _=Math.min(...g),v=Math.max(e.groundAt(l.x,l.z),_)+1,y=(e,t,n,r,i,a,o)=>s.box(l.x+d*e+p*n,t+i/2,l.z+f*e+m*n,r,i,a,o,u),b=tu[i%tu.length];y(0,_-.6,0,12,v-_+.6,o+1,13616820),y(1.4,v,0,8.2,c,o,b);let x=Math.floor(o/2.6);for(let e=0;e<=x;e++){let t=-o/2+.7+e*(o-1.4)/x;if(s.cyl(l.x-d*(11/2-.8)+p*t,v+c/2,l.z-f*(11/2-.8)+m*t,.52,.44,c,16447472,8),e<x)for(let e=1;e<c-2.4;e+=3.2)y(-2.72,v+e,t+(o-1.4)/x/2,.12,2.1,1.2,5003890)}if(y(0,v+c,0,11.5,1.3,o+.5,16447472),y(.6,v+c+1.3,0,9,1.1,o-1.6,i%3?14209212:7250060),i%4==0){let e=l.x+d*1.5,t=l.z+f*1.5;s.ball(e,v+c+2.4,t,3.4,7250060,.85),s.cyl(e,v+c+6,t,.3,.05,2.4,15252556,6)}};for(let e=-30;e<=130;e+=40){let n=Math.floor((e+t.length)%t.length/t.ds)%o;i(e,-(t.rightWall[n]+3),30,4,-1)}{let e=Math.max(1,Math.round(26/t.ds));for(let n=0,r=0;n<o;n+=e)for(let i of[1,-1])i>0&&(t.pitTaper[n]>.02||t.pitTaper[(n+e)%o]>.02)||Math.abs(t.pz[n]-445)<20&&t.px[n]>-140&&t.px[n]<240||u(n,i,r++)}let d=a.solids();for(let[n,r]of[[-135,-20],[90,225]])for(let i of[470,474,420,416]){let a=[];for(let e=n+8;e<=r-8;e+=12)a.push(e);if(!a.every(n=>t.clearance(n,i)>11&&e.free(n,i,9)))continue;let o=Math.max(...a.map(t=>e.site(`pool`,t,i,9,!0)??-1e9),e.groundAt((n+r)/2,i)),c=(n+r)/2,l=r-n;d.box(c,o-.25,i,l,.7,14,7115460);for(let e of[-1,1])s.box(c,o-.1,i+e*7.4,l+1.6,1.2,.9,16052454),s.box(c+e*(l/2+.4),o-.1,i,.9,1.2,15.6,16052454);break}d.parts.length&&d.mesh(`pool`,n(r({vertexColors:!0,roughness:.06,metalness:.55})),!1);for(let e=20;e<t.length;e+=46){let n=Math.floor(e/t.ds)%o;if(t.pitTaper[n]>.02)continue;let r=a.beside(n,-1,1.1);if(t.clearance(r.x,r.z)<.8)continue;let i=t.py[n];s.cyl(r.x,i+3.2,r.z,.2,.14,6.4,2896960,6),s.ball(r.x,i+6.7,r.z,.45,16773316),s.box(r.x,i+4.7,r.z,.08,2.2,1.1,Math.floor(e/46)%2?2375788:14181004,r.th)}s.mesh(`marble`);let f=a.flutter(`petals`,Array.from({length:12},(e,n)=>[n/12*t.length,90]),nu,.2);return{update(e){f(e)}}}function iu(e,t,n,r,i){let a=(e,t,n)=>{let r=Math.sin(Math.floor(e/(Math.PI*2)*t)*91.7+n)*43758.5453;return r-Math.floor(r)},o=e=>Math.max(0,...[.7,2.6,4.5].map(t=>{let n=Math.atan2(Math.sin(e-t),Math.cos(e-t))/.07;return Math.abs(n)<1?48+36*Math.sqrt(1-n*n):0}));e(t,n,r,i,1010,e=>Math.max(o(e),26+40*a(e,130,3)),9081004,12894408,.45),e(t,n,r,i,880,e=>18+20*a(e,190,11),11051156,14472388,.34),e(t,n,r,i,780,e=>14+5*Math.abs(Math.sin(e*60))+3*Math.sin(e*17),10252420,15248068,.26)}var au={name:`capital`,sky:{top:4884180,bot:14214388,rainTop:6714508,rainBot:11186876,sunGlow:.9},fog:[340,1600],sun:{color:16773340,intensity:3.8,dir:[-.44,.7,-.52]},hemi:{sky:12900607,ground:9076848,intensity:.42},ground:{g1:6986310,g2:6196800,far:8030818,rock:11840668,amp:6,rockFrom:40,patch:[.72,.66,.62],patchAmt:.6,patch2:[.66,.6,.6],patch2Amt:.35,hills:{n:0,h:[1,2],r:[60,80]},slope:null,strata:null},road:{color:4342600,rubber:1,dust:[.74,.6,.62],dustAmt:.22,bump:.35},gravel:[13946044,12893356],barrier:`conc`,houses:null,trees:`street`,treePalettes:[[16165062,16564438,15633588,16766180],[16566490,16768232,16035020,16773364],[16165062,16564438,15633588,16766180],[6065216,6986310,5143608,7906894]],treeNear:90,treeFar:56,treeScale:.85,clouds:!0,cloudCover:.34,landmark:null,horizon:iu,standPalettes:[{risers:[2902136,2374758],roof:16052454,fascia:14181004,wall:14998992}],flagColors:[2375788,16052454,14181004,15252556],pit:{wall:15525592,plinth:11840150,upper:16315884,roof:7250060,fascia:2375788,accent:14181004,door:2898516,trim:14208168,awning:2375788,canopy:15327954,crenel:!1,snow:!1,neon:!1,glow:0},scenery:ru,fx:{sat:1,tint:[1.01,1,1.01]},mood:{exposure:.9,bloom:.4,env:.24,contrast:1.4,sat:1.18}};function ou(){return kl(au)}var su={circuitDay:kl,desertNight:jl,coastal:Nl,alpine:Fl,forest:Ll,neonStreet:zl,fiesta:Vl,spaceport:Jl,orchard:eu,capital:ou};function cu(e){return(su[e]||kl)()}var lu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},uu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},du=new m(-1,1,1,-1,0,1),fu=new class extends ie{constructor(){super(),this.setAttribute(`position`,new nt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new nt([0,2,0,0,2,0],2))}},pu=class{constructor(e){this._mesh=new s(fu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,du)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},mu=class extends uu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof i?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=I.clone(e.uniforms),this.material=new i({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new pu(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},hu=class extends uu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},gu=class extends uu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},_u=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new q);this._width=n.width,this._height=n.height,t=new Ae(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Xe}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new mu(lu),this.copyPass.material.blending=0,this.timer=new g}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}hu!==void 0&&(r instanceof hu?n=!0:r instanceof gu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new q);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},vu=class extends uu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new Y}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},yu={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new Y(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},bu=class e extends uu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new q(256,256):new q(e.x,e.y),this.clearColor=new Y(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ae(a,o,{type:Xe,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Ae(a,o,{type:Xe,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Ae(a,o,{type:Xe,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=yu;this.highPassUniforms=I.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new i({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1),new z(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=I.clone(lu.uniforms),this.blendMaterial=new i({uniforms:this.copyUniforms,vertexShader:lu.vertexShader,fragmentShader:lu.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new Y,this._oldClearAlpha=1,this._basic=new Tt,this._fsQuad=new pu(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new q(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],a=[];for(let n=1;n<e;n+=2){let i=t[n],o=n+1<e?t[n+1]:0,s=i+o;r.push((n*i+(n+1)*o)/s),a.push(s)}return new i({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new q(.5,.5)},direction:{value:new q(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new i({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};bu.BlurDirectionX=new q(1,0),bu.BlurDirectionY=new q(0,1);var xu={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},Su=class extends uu{constructor(){super(),this.isOutputPass=!0,this.uniforms=I.clone(xu.uniforms),this.material=new l({name:xu.name,uniforms:this.uniforms,vertexShader:xu.vertexShader,fragmentShader:xu.fragmentShader}),this._fsQuad=new pu(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},r.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Cu={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new q(1/1024,1/512)}},vertexShader:`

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

		}`},wu={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new q(1/1024,1/512)}},vertexShader:`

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

		}`},Tu={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new q(1/1024,1/512)}},vertexShader:`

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

		}`},Eu=class extends uu{constructor(){super(),this._edgesRT=new Ae(1,1,{depthBuffer:!1,type:Xe}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new Ae(1,1,{depthBuffer:!1,type:Xe}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new be,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=Re,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new be,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=We,this._searchTexture.minFilter=We,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=I.clone(Cu.uniforms),this._materialEdges=new i({defines:Object.assign({},Cu.defines),uniforms:this._uniformsEdges,vertexShader:Cu.vertexShader,fragmentShader:Cu.fragmentShader}),this._uniformsWeights=I.clone(wu.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new i({defines:Object.assign({},wu.defines),uniforms:this._uniformsWeights,vertexShader:wu.vertexShader,fragmentShader:wu.fragmentShader}),this._uniformsBlend=I.clone(Tu.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new i({uniforms:this._uniformsBlend,vertexShader:Tu.vertexShader,fragmentShader:Tu.fragmentShader}),this._fsQuad=new pu(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},Du={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new q(1/1024,1/512)}},vertexShader:`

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

		}`},Ou=class extends mu{constructor(){super(Du)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}},ku={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new q},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new fe},cameraProjectionMatrixInverse:{value:new fe},cameraWorldMatrix:{value:new fe},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new z(-1,-1,-1)},sceneBoxMax:{value:new z(1,1,1)}},vertexShader:`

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
		}`},Au={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ju={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function Mu(e=5){let n=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),r=Nu(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let t=r[e],n=2*Math.PI*t/i,o=new z(Math.cos(n),Math.sin(n),0).normalize();a[e*4]=(o.x*.5+.5)*255,a[e*4+1]=(o.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new S(a,n,n);return o.wrapS=t,o.wrapT=t,o.needsUpdate=!0,o}function Nu(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Pu={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Fu(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new q},cameraProjectionMatrixInverse:{value:new fe},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Fu(e,t,n){let r=Iu(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function Iu(e,t,n){let r=[];for(let i=0;i<e;i++){let a=2*Math.PI*t*i/e,o=(i/(e-1))**n;r.push(new z(Math.cos(a),Math.sin(a),o))}return r}var Lu=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,ee=_-C+2*d,k=v-w+2*d,A=g-1+3*d,te=_-1+3*d,ne=v-1+3*d,re=c&255,j=l&255,M=u&255,ie=this.perm[re+this.perm[j+this.perm[M]]]%12,ae=this.perm[re+y+this.perm[j+b+this.perm[M+x]]]%12,oe=this.perm[re+S+this.perm[j+C+this.perm[M+w]]]%12,se=this.perm[re+1+this.perm[j+1+this.perm[M+1]]]%12,ce=.6-g*g-_*_-v*v;ce<0?r=0:(ce*=ce,r=ce*ce*this._dot3(this.grad3[ie],g,_,v));let le=.6-T*T-E*E-D*D;le<0?i=0:(le*=le,i=le*le*this._dot3(this.grad3[ae],T,E,D));let ue=.6-O*O-ee*ee-k*k;ue<0?a=0:(ue*=ue,a=ue*ue*this._dot3(this.grad3[oe],O,ee,k));let de=.6-A*A-te*te-ne*ne;return de<0?o=0:(de*=de,o=de*de*this._dot3(this.grad3[se],A,te,ne)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,ee=w>E?16:0,k=T>E?8:0,A=w>D?4:0,te=T>D?2:0,ne=+(E>D),re=O+ee+k+A+te+ne,j=+(a[re][0]>=3),M=+(a[re][1]>=3),ie=+(a[re][2]>=3),ae=+(a[re][3]>=3),oe=+(a[re][0]>=2),se=+(a[re][1]>=2),ce=+(a[re][2]>=2),le=+(a[re][3]>=2),ue=+(a[re][0]>=1),de=+(a[re][1]>=1),fe=+(a[re][2]>=1),pe=+(a[re][3]>=1),N=w-j+c,me=T-M+c,he=E-ie+c,ge=D-ae+c,_e=w-oe+2*c,ve=T-se+2*c,ye=E-ce+2*c,be=D-le+2*c,xe=w-ue+3*c,P=T-de+3*c,Se=E-fe+3*c,F=D-pe+3*c,I=w-1+4*c,Ce=T-1+4*c,L=E-1+4*c,we=D-1+4*c,Te=h&255,Ee=g&255,R=_&255,z=v&255,De=o[Te+o[Ee+o[R+o[z]]]]%32,Oe=o[Te+j+o[Ee+M+o[R+ie+o[z+ae]]]]%32,B=o[Te+oe+o[Ee+se+o[R+ce+o[z+le]]]]%32,ke=o[Te+ue+o[Ee+de+o[R+fe+o[z+pe]]]]%32,V=o[Te+1+o[Ee+1+o[R+1+o[z+1]]]]%32,Ae=.6-w*w-T*T-E*E-D*D;Ae<0?l=0:(Ae*=Ae,l=Ae*Ae*this._dot4(i[De],w,T,E,D));let je=.6-N*N-me*me-he*he-ge*ge;je<0?u=0:(je*=je,u=je*je*this._dot4(i[Oe],N,me,he,ge));let H=.6-_e*_e-ve*ve-ye*ye-be*be;H<0?d=0:(H*=H,d=H*H*this._dot4(i[B],_e,ve,ye,be));let Me=.6-xe*xe-P*P-Se*Se-F*F;Me<0?f=0:(Me*=Me,f=Me*Me*this._dot4(i[ke],xe,P,Se,F));let Ne=.6-I*I-Ce*Ce-L*L-we*we;return Ne<0?p=0:(Ne*=Ne,p=Ne*Ne*this._dot4(i[V],I,Ce,L,we)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Ru=class e extends uu{constructor(e,t,n=512,r=512,a,o,s){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=Mu(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ae(this.width,this.height,{type:Xe,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new i({defines:Object.assign({},ku.defines),uniforms:I.clone(ku.uniforms),vertexShader:ku.vertexShader,fragmentShader:ku.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new M,this.normalMaterial.blending=0,this.pdMaterial=new i({defines:Object.assign({},Pu.defines),uniforms:I.clone(Pu.uniforms),vertexShader:Pu.vertexShader,fragmentShader:Pu.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new i({defines:Object.assign({},Au.defines),uniforms:I.clone(Au.uniforms),vertexShader:Au.vertexShader,fragmentShader:Au.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new i({uniforms:I.clone(lu.uniforms),vertexShader:lu.vertexShader,fragmentShader:lu.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new i({uniforms:I.clone(ju.uniforms),vertexShader:ju.vertexShader,fragmentShader:ju.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new pu(null),this._originalClearColor=new Y,this.setGBuffer(a?a.depthTexture:void 0,a?a.normalTexture:void 0),o!==void 0&&this.updateGtaoMaterial(o),s!==void 0&&this.updatePdMaterial(s)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new L;e.format=P,e.type=se,this.normalRenderTarget=new Ae(this.width,this.height,{minFilter:We,magFilter:We,type:Xe,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Fu(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let n=new Lu,r=e*e*4,i=new Uint8Array(r);for(let t=0;t<e;t++)for(let r=0;r<e;r++){let a=t,o=r;i[(t*e+r)*4]=(n.noise(a,o)*.5+.5)*255,i[(t*e+r)*4+1]=(n.noise(a+e,o)*.5+.5)*255,i[(t*e+r)*4+2]=(n.noise(a,o+e)*.5+.5)*255,i[(t*e+r)*4+3]=(n.noise(a+e,o+e)*.5+.5)*255}let a=new S(i,e,e,w,Se);return a.wrapS=t,a.wrapT=t,a.needsUpdate=!0,a}};Ru.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var zu=class extends Mt{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new k;e.deleteAttribute(`uv`);let t=new qe({side:1}),n=new qe,r=new Nt(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new s(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new G(e,n,6),o=new ae;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new s(e,Bu(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new s(e,Bu(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new s(e,Bu(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new s(e,Bu(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new s(e,Bu(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new s(e,Bu(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Bu(e){return new u({color:0,emissive:16777215,emissiveIntensity:e})}var Vu={low:{dprCap:1,shadow:1024,shadowHalf:50,shadowRadius:1,shadowHz:30,wheelLod:1,bodyLod:1,bloomMin:.15,ao:`none`,aoScale:0,bloom:{strength:.32,radius:.2,threshold:1,scale:.35},aa:`fxaa`,props:0},medium:{dprCap:1.5,shadow:1536,shadowHalf:45,shadowRadius:2,shadowHz:60,wheelLod:0,bodyLod:0,bloomMin:.15,ao:`gtao`,aoScale:.5,bloom:{strength:.36,radius:.28,threshold:1,scale:.5},aa:`smaa`,props:1},high:{dprCap:2,shadow:2048,shadowHalf:34,shadowRadius:3,shadowHz:60,wheelLod:0,bodyLod:0,bloomMin:.15,ao:`gtao`,aoScale:1,bloom:{strength:.4,radius:.32,threshold:1,scale:1},aa:`smaa`,props:2}},Hu={uniforms:{tDiffuse:{value:null},res:{value:new q(1280,720)},rain:{value:0},time:{value:0},sat:{value:1},contrast:{value:1},vignette:{value:.18},tint:{value:new z(1,1,1)},speed:{value:0},blurQuality:{value:2},boost:{value:0},turnVel:{value:0},sunPos:{value:new q(.5,.5)},sunVis:{value:0},sunCol:{value:new z(1,.85,.65)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 res; uniform float rain, time, sat, speed, contrast, vignette, blurQuality, boost, turnVel, sunVis;
    uniform vec3 tint, sunCol; uniform vec2 sunPos; varying vec2 vUv;
    float h11(float n){ return fract(sin(n*91.345)*47453.5453); }
    float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
    void main(){
      vec2 dv = (vUv - 0.5) * vec2(res.x / res.y, 1.0);
      float rr = length(dv);
      // Elliptical clarity mask: keeps the centre of the screen and the player car crisp while edges carry motion & rain optics
      vec2 carBias = (vUv - vec2(0.5, 0.44)) * vec2(res.x / res.y * 0.86, 1.15);
      float clearR = length(carBias);
      vec4 s = texture2D(tDiffuse, vUv);
      vec3 c = s.rgb;
      // Quality-scaled speed & cornering motion blur + subtle peripheral chromatic dispersion (0 taps on Low)
      float turnAmt = blurQuality > 1.5 ? min(1.0, abs(turnVel) * 0.55) : 0.0;
      float blurAmt = (speed * 0.72 + boost * 0.48 + turnAmt * 0.24) * smoothstep(0.24, 0.90, clearR);
      if (blurQuality > 0.5 && blurAmt > 0.015) {
        vec2 radDir = (vUv - 0.5) * (0.011 + 0.008 * boost);
        if (blurQuality > 1.5) {
          // 7-tap High quality radial + directional cornering motion blur (centre stays readable)
          vec2 dir = (radDir + vec2(turnVel * 0.009, 0.0)) * blurAmt;
          vec3 acc = c * 0.24;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.26, 0.001, 0.999)).rgb * 0.19;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.54, 0.001, 0.999)).rgb * 0.16;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.84, 0.001, 0.999)).rgb * 0.13;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.16, 0.001, 0.999)).rgb * 0.11;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.50, 0.001, 0.999)).rgb * 0.08;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.86, 0.001, 0.999)).rgb * 0.055;
          acc += texture2D(tDiffuse, clamp(vUv + dir * 0.28, 0.001, 0.999)).rgb * 0.035;
          c = acc;
        } else {
          // 3-tap Medium quality radial motion blur
          vec2 dir = radDir * blurAmt;
          vec3 acc = c * 0.34;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 0.55, 0.001, 0.999)).rgb * 0.30;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.15, 0.001, 0.999)).rgb * 0.22;
          acc += texture2D(tDiffuse, clamp(vUv - dir * 1.75, 0.001, 0.999)).rgb * 0.14;
          c = acc;
        }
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
      // Subtle 8-bit anti-banding dither on High (clears sky/fog gradient steps)
      if (blurQuality > 1.5) {
        c += (h21(gl_FragCoord.xy + fract(time) * 17.0) - 0.5) / 255.0;
      }
      gl_FragColor = vec4(c, s.a);
    }`},Uu=class extends Ru{_overrideVisibility(){let e=this._visibilityCache;this.scene.traverse(t=>{if(!t.visible)return;let n=t.material;(t.isPoints||t.isLine||n&&!Array.isArray(n)&&(n.transparent||n.isShaderMaterial||n.isMeshBasicMaterial)||t.userData.noAO)&&(t.visible=!1,e.push(t))})}};function Wu(e,t=`room`,n=null){if(t===`neon`){let t=new Mt;t.background=new Y(525330);let n=(e,n,r,i,a,o,c=4.6)=>{let l=new s(new ue(a,o),new Tt({color:new Y(e).multiplyScalar(c),side:2}));l.position.set(n,r,i),l.lookAt(0,0,0),t.add(l)},r=[16722902,2617599,16753183,16722902,4877311,2617599,16730730,3604392];for(let e=0;e<18;e++){let t=(e-4+.22*Math.sin(e*2.4))/18*Math.PI*2,i=13+e%3,a=e%5==0;n(r[e*3%r.length],Math.cos(t)*i,2+e*5%7*.95,Math.sin(t)*i,a?6:2.8+e%4*.55,a?3.8:1.5+e%3*.6)}for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.4;n(e%2?10475775:16743142,Math.cos(t)*10,12.5,Math.sin(t)*10,10,1.4,2.4)}let i=new s(new ue(44,44),new Tt({color:2955346,side:2}));i.position.y=15,i.rotation.x=Math.PI/2,t.add(i);let a=new s(new ue(44,44),new Tt({color:1444900,side:2}));return a.position.y=-8,a.rotation.x=Math.PI/2,t.add(a),e.fromScene(t,.025).texture}if(t===`night`){let t=new Mt;t.background=new Y(395542);for(let e=0;e<8;e++){let n=e/8*Math.PI*2,r=e%2==0,i=new s(new ue(5.5,2.4),new Tt({color:r?new Y(3.8,3.3,2.5):new Y(2.4,2.7,3.6),side:2}));i.position.set(Math.cos(n)*14,6.5+e%2*2.5,Math.sin(n)*14),i.lookAt(0,0,0),t.add(i)}let n=new s(new h(18,18,4.5,24,1,!0),new Tt({color:2498628,side:1}));n.position.y=1.2,t.add(n);let r=new s(new ue(44,44),new Tt({color:1450052,side:2}));r.position.y=15,r.rotation.x=Math.PI/2,t.add(r);let i=new s(new ue(44,44),new Tt({color:1577484,side:2}));return i.position.y=-8,i.rotation.x=Math.PI/2,t.add(i),e.fromScene(t,.025).texture}if(t===`sky`){let t={top:[.16,.33,.78],bot:[.5,.66,.86],gnd:[.2,.22,.18],sunDir:[-.5,.7,.45],sunCol:[1.9,1.78,1.54],cloudCol:[.84,.84,.84],cover:.35,strips:.95,...n||{}},r=new Mt,a=new s(new ge(20,24,14),new i({side:1,uniforms:{top:{value:new z(...t.top)},bot:{value:new z(...t.bot)},gnd:{value:new z(...t.gnd)},sunDir:{value:new z(...t.sunDir).normalize()},sunCol:{value:new z(...t.sunCol)},cloudCol:{value:new z(...t.cloudCol)},cover:{value:t.cover}},vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform vec3 top, bot, gnd, sunDir, sunCol, cloudCol; uniform float cover;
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
        }`}));if(r.add(a),t.strips>.01)for(let[e,n,i,a,o]of[[0,14,0,16,3.2],[11,6.5,-8,13,2.6],[-11,5.5,9,12,2.2]]){let c=new s(new ue(a,o),new Tt({color:new Y().setScalar(t.strips*1.05),side:2}));c.position.set(e,n,i),c.lookAt(0,0,0),r.add(c)}let o=e.fromScene(r,.018);return a.geometry.dispose(),a.material.dispose(),o.texture}return e.fromScene(new zu,.04).texture}var Gu=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.preset=null,this.gfx=null,this.config=null,this._topo=null,this.w=1,this.h=1,this.dpr=1,this.ao=null,this.bloom=null,this.grade=null,this.aaPass=null,this.fx={rain:0,time:0,sat:1,tint:[1,1,1],speed:0,boost:0,turnVel:0,blurQuality:2,sunX:.5,sunY:.5,sunVis:0,sunCol:[1,.85,.65]},this.mood={exposure:1,bloom:1,aoBlend:.6,contrast:1.12,sat:1.1,vignette:.18,threshold:1},this.pmrem=new Q(e),this.envs={}}env(e=`room`,t=null){if(!t)return this.envs[e]||(this.envs[e]=Wu(this.pmrem,e)),this.envs[e];let n=this.wxEnvs||=new Map,r=n.get(t.key);if(r)return n.delete(t.key),n.set(t.key,r),r;r=Wu(this.pmrem,e,t),n.set(t.key,r);for(let[e,t]of n){if(n.size<=3)break;t!==this.scene.environment&&t!==r&&((t.renderTarget||t).dispose(),n.delete(e))}return r}setConfig(e={}){let t=e.aa===`off`||e.aa===`fxaa`||e.aa===`smaa`?e.aa:`smaa`,n=e.ao===`off`||e.ao===`half`||e.ao===`full`?e.ao:`full`,r=e.bloom===`off`||e.bloom===`low`||e.bloom===`high`?e.bloom:`high`,i=r===`off`?null:r===`high`?Vu.high.bloom:e.preset===`low`?Vu.low.bloom:Vu.medium.bloom,a=n===`full`?1:n===`half`?.5:0,o=this.config,s=`${n===`off`?0:1}:${r===`off`?0:1}:${t}`,c=!!(this.composer&&this._topo===s);if(this.config={aa:t,ao:n,bloom:r,aoScale:a,bloomSpec:i},this.preset={ao:n===`off`?`none`:`gtao`,aoScale:a,aa:t,bloom:i,bloomMin:Vu.high.bloomMin},c)o&&o.aoScale===a&&o.bloomSpec===i||(this.ao&&this._tuneAo(n),this.bloom&&i&&(this.bloom.radius=i.radius),this.applySize(),this.setMood(this.mood));else{this.dispose(),this._topo=s;let e=this.renderer,r=new Ae(this.w,this.h,{type:Xe});this.composer=new _u(e,r),this.composer.setPixelRatio(this.dpr),this.composer.addPass(new vu(this.scene,this.camera)),this.ao=null,n!==`off`&&(this.ao=new Uu(this.scene,this.camera,this.w,this.h),this._tuneAo(n),this.ao.blendIntensity=this.mood.aoBlend,this.composer.addPass(this.ao)),this.bloom=null,i&&(this.bloom=new bu(new q(Math.max(1,Math.round(this.w*i.scale)),Math.max(1,Math.round(this.h*i.scale))),i.strength,i.radius,i.threshold),this.composer.addPass(this.bloom)),this.composer.addPass(new Su),this.grade=new mu(Hu),this.composer.addPass(this.grade),this.aaPass=t===`smaa`?new Eu:t===`fxaa`?new Ou:null,this.aaPass&&this.composer.addPass(this.aaPass),this.applySize(),this.setMood(this.mood)}}_tuneAo(e){this.ao&&(e===`full`?(this.ao.updateGtaoMaterial({radius:.72,distanceExponent:1.6,thickness:1,scale:1,samples:16,distanceFallOff:.5,screenSpaceRadius:!1}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:16})):(this.ao.updateGtaoMaterial({radius:.72,distanceExponent:1.6,thickness:1,scale:1,samples:12,distanceFallOff:.5,screenSpaceRadius:!1}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12})))}setGfx(e){let t=Vu[e]||Vu.high;this.gfx=e,this.setConfig({preset:e,aa:t.aa,ao:t.ao===`none`?`off`:t.aoScale<1?`half`:`full`,bloom:t.bloom.scale>=1?`high`:`low`})}setSize(e,t,n){this.w=Math.max(1,e),this.h=Math.max(1,t),this.dpr=n,this.composer&&(this.composer.setPixelRatio(n),this.applySize())}applySize(){if(this.composer.setSize(this.w,this.h),this.ao&&this.preset.aoScale<1){let e=this.preset.aoScale,t=Math.max(1,Math.round(this.w*this.dpr*e)),n=Math.max(1,Math.round(this.h*this.dpr*e));this.ao.setSize(t,n)}if(this.bloom&&this.preset.bloom&&this.preset.bloom.scale<1){let e=this.preset.bloom.scale,t=Math.max(1,Math.round(this.w*this.dpr*e)),n=Math.max(1,Math.round(this.h*this.dpr*e));this.bloom.setSize(t,n)}this.grade.uniforms.res.value.set(this.w*this.dpr,this.h*this.dpr)}setMood(e={}){let t=this.mood={...this.mood,...e};if(this.renderer.toneMappingExposure=t.exposure,this.bloom&&this.preset?.bloom&&(this.bloom.strength=this.preset.bloom.strength*t.bloom,this.bloom.enabled=this.bloom.strength>=(this.preset.bloomMin??0),this.bloom.threshold=this.preset.bloom.threshold*(t.threshold??1)/Math.max(.05,t.exposure)),this.ao&&(this.ao.blendIntensity=t.aoBlend),this.grade){let e=this.grade.uniforms;e.contrast.value=t.contrast,e.vignette.value=t.vignette}}render(e){let t=this.grade.uniforms,n=this.fx;t.rain.value=n.rain,t.time.value=n.time,t.sat.value=n.sat*this.mood.sat,t.tint.value.set(n.tint[0],n.tint[1],n.tint[2]),t.speed.value=n.speed,t.boost.value=n.boost??0,t.turnVel.value=n.turnVel??0,t.blurQuality.value=n.blurQuality??2,t.sunPos.value.set(n.sunX??.5,n.sunY??.5),t.sunVis.value=n.sunVis??0,n.sunCol&&t.sunCol.value.set(n.sunCol[0],n.sunCol[1],n.sunCol[2]),this.composer.render(e)}dispose(){if(this.composer){for(let e of this.composer.passes)e.dispose?.();this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.composer=null,this.ao=null,this.bloom=null,this.grade=null,this.aaPass=null,this._topo=null}}},Ku=1.9,qu=-1.65;function Ju(e,t,n={y:0,pitch:0,roll:0},r=0){let i=!!e.bank,a=i?e.surfaceY(t+Ku,r):e.yAt(t+Ku),o=i?e.surfaceY(t+qu,r):e.yAt(t+qu),s=(a-o)/3.55;n.y=o+s*1.65,n.pitch=Math.atan(s);let c=e.bankAt?e.bankAt(t):0;return n.roll=c&&(c>0?r:-r)>-e.halfAt(t)?Math.atan(c):0,n}function Yu(e,t,n,r,i){let a=e-n,o=(t+r*a)*i,s=Math.exp(-r*i);return[n+(a+o)*s,(t-r*o)*s]}function Xu(e,t,n,r,i){let a=Yu(e[t],e[t+`V`]||0,n,r,i);return e[t]=a[0],e[t+`V`]=a[1],e[t]}var Zu=e=>e.twist===`dry`&&Bt(e.trackId)?.theme===`forest`?`DRY GRIP`:Rt[e.twist].label,Qu=(e,t,n,r,i,a)=>new k(e,t,n).translate(r,i,a),$u=(e,t,n,r,i,a)=>new k(e,.06,t).rotateY(a).translate(n,r,i),ed={stripes:()=>[Qu(.16,.06,2,-.15,.74,1.9),Qu(.16,.06,2,.15,.74,1.9),Qu(.22,.06,3,-.45,.94,-.35),Qu(.22,.06,3,.45,.94,-.35)],chevrons:()=>[.4,-.7].flatMap(e=>[$u(.8,.28,-.33,.94,e,-.6),$u(.8,.28,.33,.94,e,.6)]),split:()=>[Qu(1.34,.06,1.7,0,.94,-1),Qu(.54,.06,.92,0,1.22,-.6)],fade:()=>[Qu(1.34,.06,.8,0,.94,-1.45),Qu(1.34,.06,.3,0,.94,-.6),Qu(1.34,.06,.12,0,.94,-.1)],flash:()=>[$u(.3,2.4,-.2,.94,-.3,.35),$u(.14,2,.35,.94,-.6,.35)],hoops:()=>[Qu(1.34,.06,.35,0,.94,.55),Qu(1.34,.06,.35,0,.94,-1.4)],checker:()=>[0,1,2,3].flatMap(e=>[0,1].map(t=>Qu(.33,.06,.4,-.495+(t*2+e%2)*.33,.94,-1.65+e*.4))),pinstripe:()=>[-.55,-.35,.35,.55].map(e=>Qu(.07,.06,3,e,.94,-.35)),halves:()=>[Qu(.67,.06,3,-.335,.94,-.35),Qu(.28,.06,2,-.14,.74,1.9)],sash:()=>[$u(.55,1.9,0,.94,-.4,.65)],dart:()=>[$u(.28,1.6,-.3,.94,-.2,.4),$u(.28,1.6,.3,.94,-.2,-.4),Qu(.4,.06,1.2,0,.74,2.2)],blocks:()=>[0,1,2,3].map(e=>Qu(.6,.06,.55,e&1?.33:-.33,.94,.7-e*.7)),tips:()=>[Qu(.55,.06,.8,0,.74,2.5),Qu(1.34,.06,.5,0,.94,-1.6)]};function td(e){let t=de([Qu(1.3,.55,3,0,.65,-.35),Qu(.55,.35,2,0,.55,1.9),Qu(.5,.3,.9,0,1.05,-.6)]),n=de([...[[-1,1.55],[1,1.55],[-1,-1.6],[1,-1.6]].map(([e,t])=>Qu(.45,.75,.95,e*.95,.4,t)),Qu(2,.18,.55,0,.35,2.65),Qu(1.7,.18,.5,0,1.15,-2.2)]),r=(e,t,n)=>{let r=new G(e,new Tt({color:t,fog:!1}),Math.max(1,n));return r.count=n,r.frustumCulled=!1,r},i=r(t,16777215,e.length),a=r(n,724240,e.length),o=new Y;e.forEach(({color:{h:e,s:t,l:n}},r)=>i.setColorAt(r,o.setHSL(e,t,n,O)));let s=[],c=[];for(let[t,n]of Object.entries(ed)){let i=e.map((e,t)=>t).filter(n=>(e[n].livery?.p2||e[n].livery?.pattern)===t);if(!i.length)continue;let a=r(de(n()),16777215,i.length);i.forEach((t,n)=>{a.setColorAt(n,o.setHex(e[t].livery.c2)),c[t]=[a,n]}),s.push(a)}let l=[i,a,...s],u=new je;u.add(...l);let d=new ae;return d.rotation.order=`YXZ`,{group:u,set(e,t,n){t?(d.position.set(t.x,t.y,t.z),d.rotation.set(-t.pitch,t.theta,0),d.scale.setScalar(n)):d.scale.setScalar(0),d.updateMatrix(),i.setMatrixAt(e,d.matrix),a.setMatrixAt(e,d.matrix),c[e]&&c[e][0].setMatrixAt(c[e][1],d.matrix)},commit(){for(let e of l)e.instanceMatrix.needsUpdate=!0},dispose(){for(let e of l)e.geometry.dispose(),e.material.dispose(),e.dispose()}}}var nd=`"Arial Narrow", "Roboto Condensed", "Liberation Sans Narrow", Arial, sans-serif`,rd=`rgba(9, 12, 18, 0.82)`,id=`#ffe14a`,ad=42,od=400,sd=32,cd=(e,t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(t,n,r,i)};function ld(e,t,n,r,i,{color:a=`#fff`,align:o=`left`,max:s}={}){e.font=`700 ${i}px ${nd}`,e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`,e.fillText(t,n,r,s)}function ud(e,t,{info:n,runs:r,t:i,leader:a,labels:o}){let s=[];e.font=`700 20px ${nd}`;for(let t of[...o].sort((e,t)=>e.i-t.i)){let n=r[t.i],i=e.measureText(n.name).width+18,a=t.x-i/2,o=t.y-30;s.some(e=>a<e.x+e.w&&a+i>e.x&&o<e.y+28&&o+28>e.y)||(s.push({x:a,y:o,w:i}),cd(e,a,o,i,26,rd),cd(e,a,o+23,i,3,zt(n.color)),ld(e,n.name,t.x,o+12,20,{align:`center`}))}e.font=`700 38px ${nd}`;let c=Math.min(760,Math.max(od,e.measureText(n.title).width+40));cd(e,sd,28,c,54,rd),cd(e,sd,28,8,54,id),ld(e,n.title,56,56,38,{max:c-40}),cd(e,sd,82,c,34,id),ld(e,n.subtitle,56,100,22,{color:`#101218`,max:c-40}),cd(e,sd,128,od,36,rd),ld(e,`TOP ${r.length}  ·  FASTEST LAPS`,46,147,19,{color:id}),r.forEach((t,n)=>{let r=166+n*ad,o=r+ad/2;cd(e,sd,r,od,40,n===a?`rgba(52, 64, 92, 0.92)`:rd),cd(e,sd,r,40,40,n===a?id:`#e9edf3`),ld(e,String(t.rank),52,o,24,{color:`#101218`,align:`center`}),cd(e,80,r+9,6,22,zt(t.color)),ld(e,t.name,96,o,25,{max:210}),ld(e,t.label,420,o,25,{align:`right`,color:i>=t.time?id:`#fff`})}),cd(e,t-sd-250,28,250,62,rd),ld(e,Ft(Math.max(0,Math.min(i,r[a].time))),t-sd-125,60,40,{align:`center`}),cd(e,t-sd-250,90,250,34,rd),cd(e,t-sd-250,90,6,34,zt(r[a].color)),ld(e,`ON CAMERA  ·  P${r[a].rank}`,t-sd-125,108,20,{align:`center`})}var dd=1280,fd=720,pd=30,md=8e6,hd=`medium`,gd=58,_d=30,vd=17,yd=6.2,bd=7,xd=.6,Sd=3;function Cd(e,{dayId:t,map:n,def:r,runs:i}){let a=new na({canvas:document.createElement(`canvas`),antialias:!1,powerPreference:`high-performance`});a.outputColorSpace=O,a.toneMapping=4,a.shadowMap.enabled=!0,a.shadowMap.type=1,a.setPixelRatio(1),a.setSize(dd,720,!1);let o=new Mt,s=new x(gd,dd/720,.5,3200),c=new Gu(a,o,s);o.environment=c.env(`room`),c.setSize(dd,720,1),c.setGfx(hd);let l=Vu[hd],u=new pe(r),d=cu(r.theme);d.build(o,u),d.setQuality(2,l.shadow,l.shadowRadius),d.applyMood?.(c),d.setWeather({rain:0,wetness:+(n.twist===`rain`)}),d.setStartLights(0,!1),d.setPit(null);let f=td(i);o.add(f.group);let p={title:r.name.toUpperCase(),subtitle:[It(t)>=1?`DAILY #${It(t)}`:`DAILY`,`${Wt(t)}, ${t.slice(0,4)}`,Zu(n)].join(`  ·  `)},m=i.map(()=>0),h={y:0,pitch:0,roll:0},g={},_=new z,v={d:null},y=new z,b=new z,S=new z,C=new z,w=new z,T=-1;function E(e,t){let n=Vt(i[e],t,g);if(!n)return null;let r=u.locate(n.x,n.z,m[e],void 0,30);Math.hypot(n.x-u.px[r.i],n.z-u.pz[r.i])>_d&&(r=u.locateGlobal(n.x,n.z)),m[e]=r.i;let{x:a,z:o,theta:s}=n,{s:c,d:l,i:d}=r;return Ju(u,c,h,l),{x:a,y:h.y,z:o,theta:s,pitch:h.pitch,s:c,d:l}}return{draw(t,n){let r=Math.max(0,t-2),o=Ht(i,r),m=i.map((e,t)=>E(t,t===o?Math.min(r,e.time-.001):r));m.forEach((e,t)=>f.set(t,e,1)),f.commit();let h=m[o];v.d===null?v.d=h.d:Xu(v,`d`,h.d,3,n),u.at(h.s-vd,v.d*.6,y).y+=yd,u.at(h.s+bd,v.d*.5,b).y+=xd,T>=0&&T!==o&&(S.copy(s.position).sub(y),C.copy(w).sub(b)),T=o;let g=Math.exp(-n*Sd);y.add(S.multiplyScalar(g)),b.add(C.multiplyScalar(g)),s.position.copy(y),s.lookAt(w.copy(b)),s.updateMatrixWorld(),d.update(n,s,{x:h.x,y:h.y,z:h.z,sx:h.x,sz:h.z,half:l.shadowHalf,dist:y.distanceTo(b)});let x=d.fx,D=c.fx;D.speed=0,D.rain=x.rain,D.time=x.time,D.sat=x.sat,D.tint=x.tint,a.shadowMap.needsUpdate=!0,c.render(n),e.drawImage(a.domElement,0,0,dd,720);let O=[];m.forEach((e,t)=>{e&&(_.set(e.x,e.y+1.7,e.z),_.distanceTo(s.position)>160||(_.project(s),_.z<1&&Math.abs(_.x)<.96&&Math.abs(_.y)<.9&&O.push({i:t,x:(_.x+1)*dd/2,y:(1-_.y)*720/2})))}),ud(e,dd,{info:p,runs:i,t:r,leader:o,labels:O})},dispose(){o.remove(f.group),f.dispose(),d.dispose(),c.dispose(),a.dispose(),a.forceContextLoss()}}}function wd(e,t,n,r,{signal:i,onTime:a}){return new Promise((o,s)=>{let c=e.captureStream(pd),l,u=0,d=0,f=null,p=!1,m=[],h=e=>{if(!p){p=!0,cancelAnimationFrame(u),document.removeEventListener(`visibilitychange`,_),i?.removeEventListener(`abort`,g),l&&l.state!==`inactive`&&l.stop();for(let e of c.getTracks())e.stop();e&&s(e)}},g=()=>h(new DOMException(`Recording cancelled`,`AbortError`)),_=()=>{document.hidden&&l.state===`recording`?l.pause():!document.hidden&&l.state===`paused`&&(f=null,l.resume()),a(d,document.hidden)},v=e=>{if(!p)try{let r=f===null?0:Math.max(0,(e-f)/1e3);f=e,d=Math.min(n,d+r),t.draw(d,Math.min(r,.1)),a(d,!1),u=requestAnimationFrame(d<n?v:()=>l.stop())}catch(e){h(e)}};try{if(t.draw(0,0),l=new MediaRecorder(c,{mimeType:r,videoBitsPerSecond:md}),l.ondataavailable=e=>{e.data.size&&m.push(e.data)},l.onerror=e=>h(Error(`The browser's recorder failed: ${e.error?.message||`unknown error`}`)),l.onstop=()=>{if(p)return;if(d<n){h(Error(`The browser stopped recording early.`));return}h();let e=new Blob(m,{type:(l.mimeType||r).split(`;`)[0]});e.size?o(e):s(Error(`The browser recorded an empty file.`))},i?.aborted){g();return}i?.addEventListener(`abort`,g),document.addEventListener(`visibilitychange`,_),l.start(1e3),document.hidden&&l.pause(),u=requestAnimationFrame(v)}catch(e){h(e)}})}async function Td({canvas:e,dayId:t,rows:n,type:r,signal:i,onTime:a=()=>{}}){let o=Ut(t);Lt.has(o.trackId)&&await Lt.load(o.trackId);let s=Bt(o.trackId);if(!s)throw Error(`Couldn't load the track "${o.trackId}".`);let{runs:c,duration:l}=Pt(n,s.id);if(!c.length)throw Error(`No readable laps on this day's track.`);i?.throwIfAborted(),e.width=dd,e.height=720;let u=Cd(e.getContext(`2d`),{dayId:t,map:o,def:s,runs:c});try{return await wd(e,u,l,r,{signal:i,onTime:(e,t)=>a(e,l,t)})}finally{u.dispose()}}export{fd as HEIGHT,dd as WIDTH,Cd as createStage,Td as recordDayVideo};