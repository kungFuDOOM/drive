import{$ as e,$n as t,A as n,At as r,B as i,Bn as a,Cn as o,Ct as s,D as c,Dt as l,E as u,En as d,Et as f,F as p,Ft as m,G as h,H as g,Hn as _,Ht as v,I as y,In as b,It as x,J as S,Jn as C,K as w,Kn as T,L as E,Ln as D,M as O,Mn as k,Mt as A,N as j,Nn as ee,Nt as M,Ot as te,P as N,Pn as P,Pt as ne,Q as re,Qn as F,R as ie,Rn as ae,Rt as oe,S as se,St as ce,T as le,Tn as I,Tt as ue,U as de,Un as fe,Ut as pe,V as L,Vn as me,W as he,Wn as ge,X as R,Xn as _e,Y as z,Yn as ve,Z as ye,Zn as be,_ as xe,_t as B,a as V,ar as Se,at as Ce,b as we,bn as Te,bt as Ee,c as De,cr as Oe,ct as ke,d as H,dr as Ae,dt as je,er as U,et as Me,f as W,fr as Ne,ft as Pe,g as Fe,gt as Ie,h as G,hr as K,ht as q,i as J,ir as Le,it as Re,j as ze,jn as Be,jt as Ve,k as He,kt as Ue,l as We,lr as Ge,lt as Ke,m as qe,mr as Je,mt as Ye,n as Xe,nr as Ze,nt as Qe,o as $e,or as et,ot as tt,p as nt,pr as rt,pt as it,q as at,r as ot,rr as st,rt as ct,s as lt,sr as ut,t as dt,tr as ft,u as pt,ur as mt,ut as ht,v as gt,vt as _t,w as vt,wn as yt,wt as bt,x as xt,xn as St,xt as Ct,y as wt,yn as Tt,yt as Et,z as Dt,zn as Ot}from"./admin-Dhs9wam5.js";import{_ as kt,a as At,b as jt,c as Mt,d as Nt,h as Pt,l as Ft,o as It,p as Lt,s as Rt,t as zt,u as Bt}from"./admin-qjJ3SvNx.js";function Vt(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ht(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ut={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
}`},Y={common:{diffuse:{value:new j(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new q}},envmap:{envMap:{value:null},envMapRotation:{value:new q},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new q}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new q}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new q},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new q},normalScale:{value:new F(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new q},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new q}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new q}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new q}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new j(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new j(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0},uvTransform:{value:new q}},sprite:{diffuse:{value:new j(16777215)},opacity:{value:1},center:{value:new F(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new q},alphaMap:{value:null},alphaMapTransform:{value:new q},alphaTest:{value:0}}},Wt={basic:{uniforms:Ne([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.fog]),vertexShader:Ut.meshbasic_vert,fragmentShader:Ut.meshbasic_frag},lambert:{uniforms:Ne([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new j(0)},envMapIntensity:{value:1}}]),vertexShader:Ut.meshlambert_vert,fragmentShader:Ut.meshlambert_frag},phong:{uniforms:Ne([Y.common,Y.specularmap,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,Y.lights,{emissive:{value:new j(0)},specular:{value:new j(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphong_vert,fragmentShader:Ut.meshphong_frag},standard:{uniforms:Ne([Y.common,Y.envmap,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.roughnessmap,Y.metalnessmap,Y.fog,Y.lights,{emissive:{value:new j(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag},toon:{uniforms:Ne([Y.common,Y.aomap,Y.lightmap,Y.emissivemap,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.gradientmap,Y.fog,Y.lights,{emissive:{value:new j(0)}}]),vertexShader:Ut.meshtoon_vert,fragmentShader:Ut.meshtoon_frag},matcap:{uniforms:Ne([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,Y.fog,{matcap:{value:null}}]),vertexShader:Ut.meshmatcap_vert,fragmentShader:Ut.meshmatcap_frag},points:{uniforms:Ne([Y.points,Y.fog]),vertexShader:Ut.points_vert,fragmentShader:Ut.points_frag},dashed:{uniforms:Ne([Y.common,Y.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ut.linedashed_vert,fragmentShader:Ut.linedashed_frag},depth:{uniforms:Ne([Y.common,Y.displacementmap]),vertexShader:Ut.depth_vert,fragmentShader:Ut.depth_frag},normal:{uniforms:Ne([Y.common,Y.bumpmap,Y.normalmap,Y.displacementmap,{opacity:{value:1}}]),vertexShader:Ut.meshnormal_vert,fragmentShader:Ut.meshnormal_frag},sprite:{uniforms:Ne([Y.sprite,Y.fog]),vertexShader:Ut.sprite_vert,fragmentShader:Ut.sprite_frag},background:{uniforms:{uvTransform:{value:new q},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ut.background_vert,fragmentShader:Ut.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new q}},vertexShader:Ut.backgroundCube_vert,fragmentShader:Ut.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ut.cube_vert,fragmentShader:Ut.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ut.equirect_vert,fragmentShader:Ut.equirect_frag},distance:{uniforms:Ne([Y.common,Y.displacementmap,{referencePosition:{value:new t},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ut.distance_vert,fragmentShader:Ut.distance_frag},shadow:{uniforms:Ne([Y.lights,Y.fog,{color:{value:new j(0)},opacity:{value:1}}]),vertexShader:Ut.shadow_vert,fragmentShader:Ut.shadow_frag}};Wt.physical={uniforms:Ne([Wt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new q},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new q},clearcoatNormalScale:{value:new F(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new q},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new q},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new q},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new q},sheen:{value:0},sheenColor:{value:new j(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new q},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new q},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new q},transmissionSamplerSize:{value:new F},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new q},attenuationDistance:{value:0},attenuationColor:{value:new j(0)},specularColor:{value:new j(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new q},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new q},anisotropyVector:{value:new F},anisotropyMap:{value:null},anisotropyMapTransform:{value:new q}}]),vertexShader:Ut.meshphysical_vert,fragmentShader:Ut.meshphysical_frag};var Gt={r:0,b:0,g:0},Kt=new Ie,qt=new q;qt.set(-1,0,0,0,1,0,0,0,1);function Jt(e,t,n,r,i,a){let o=new j(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new B(new le(1,1,1),new P({name:`BackgroundCubeMaterial`,uniforms:Le(Wt.backgroundCube.uniforms),vertexShader:Wt.backgroundCube.vertexShader,fragmentShader:Wt.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kt.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qt),l.material.toneMapped=N.getTransfer(i.colorSpace)!==k,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new B(new A(2,2),new P({name:`BackgroundMaterial`,uniforms:Le(Wt.background.uniforms),vertexShader:Wt.background.vertexShader,fragmentShader:Wt.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=N.getTransfer(i.colorSpace)!==k,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Gt,mt(e)),n.buffers.color.setClear(Gt.r,Gt.g,Gt.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function Yt(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Xt(e,t,n){let r;function i(e){r=e}function a(t,i){e.drawArrays(r,t,i),n.update(i,r,1)}function o(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))}function s(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}this.setMode=i,this.render=a,this.renderInstances=o,this.renderMultiDraw=s}function Zt(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(Je(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Je(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&Je(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Qt(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Ve,s=new q,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var $t=class extends Ze{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ie(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new le(5,5,5),i=new P({name:`CubemapFromEquirect`,uniforms:Le(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new B(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=ht),new y(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},en=256,tn=3,nn=20,rn=256,an=16,X=3,on=new t,Z=new j,sn=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new y(1,10,null),this._boxMesh=new B(new le(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=on}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Z));let h=new y(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=mn(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=pn(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(en,Oe(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?en:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=cn(e,!1,!1),n=Math.log2(e)-tn;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=cn(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=mn()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=pn()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=un(),this._integrationMaterial=dn());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/an);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-X)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(rn*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=fn());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function cn(e,t,n){return new $t(e,{minFilter:je,generateMipmaps:t,type:ct,colorSpace:it,depthBuffer:n})}function ln(e,t,n){return new P({name:e,uniforms:t,vertexShader:Ut.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function un(){return ln(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${rn}u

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
	`)}function dn(){return ln(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:an}},`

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
	`)}function fn(){return ln(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nn}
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
	`)}function pn(){return ln(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function mn(){return ln(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hn(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n)){let e=t.get(n).texture;return s(e,n.mapping)}{let r=n.image;if(r&&r.height>0){let i=new $t(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new sn(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new sn(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function gn(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&K(`WebGLRenderer: `+e+` extension not supported.`),t}}}function _n(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?_:me)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function vn(e,t,n){let r;function i(e){r=e}let a,o;function s(e){a=e.type,o=e.bytesPerElement}function c(t,i){e.drawElements(r,i,a,t*o),n.update(i,r,1)}function l(t,i,s){s!==0&&(e.drawElementsInstanced(r,i,a,t*o,s),n.update(i,r,s))}function u(e,i,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,i,0,a,e,0,o);let s=0;for(let e=0;e<o;e++)s+=i[e];n.update(s,r,1)}this.setMode=i,this.setIndex=s,this.render=c,this.renderInstances=l,this.renderMultiDraw=u}function yn(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:ut(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function bn(e,t,n){let r=new WeakMap,i=new U;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new L(h,p,m,u);g.type=ye,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new F(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function xn(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var Sn={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Cn(e,t,n,r,i,a){let o=new Ze(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,l=null,u=null,d=new c;d.setAttribute(`position`,new R([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute(`uv`,new R([0,2,0,0,2,0],2));let f=new St({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new B(d,f),m=new Ue(-1,1,1,-1,0,1),g=null,_=null,v=!1,y,b=null,x=[],S=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),l!==null&&l.setSize(e,t);for(let n=0;n<x.length;n++){let r=x[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){x=e,S=x.length>0&&x[0].isRenderPass===!0;let t=o.width,n=o.height;x.length>0&&s===null&&(s=new Ze(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}),l=new Ze(t,n,{type:ct,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&x.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&u===null&&(u=new h(t,n),a===!0&&(u.format=he,u.type=T)),o.dispose(),o.depthTexture=r?u:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<x.length;e++){let i=x[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(u)}},this.begin=function(e,t){if(v||e.toneMapping===0&&x.length===0)return!1;if(b=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return S===!1&&e.setRenderTarget(o),y=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return S},this.end=function(e,t){e.toneMapping=y,v=!0;let n=o,r=s;for(let i=0;i<x.length;i++){let a=x[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?l:s))}if(g!==e.outputColorSpace||_!==e.toneMapping){g=e.outputColorSpace,_=e.toneMapping,f.defines={},N.getTransfer(g)===`srgb`&&(f.defines.SRGB_TRANSFER=``);let t=Sn[_];t&&(f.defines[t]=``),f.needsUpdate=!0}f.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(b),e.render(p,m),b=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),l!==null&&l.dispose(),d.dispose(),f.dispose()}}var wn=new ae,Tn=new h(1,1),En=new E(1),Dn=new L,On=new i,kn=new ie,An=[],jn=[],Mn=new Float32Array(16),Nn=new Float32Array(9),Pn=new Float32Array(4);function Fn(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=An[i];if(a===void 0&&(a=new Float32Array(i),An[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function In(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Ln(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Rn(e,t){let n=jn[t];n===void 0&&(n=new Int32Array(t),jn[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function zn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Bn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;e.uniform2fv(this.addr,t),Ln(n,t)}}function Vn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(In(n,t))return;e.uniform3fv(this.addr,t),Ln(n,t)}}function Hn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;e.uniform4fv(this.addr,t),Ln(n,t)}}function Un(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(In(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,r))return;Pn.set(r),e.uniformMatrix2fv(this.addr,!1,Pn),Ln(n,r)}}function Wn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(In(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,r))return;Nn.set(r),e.uniformMatrix3fv(this.addr,!1,Nn),Ln(n,r)}}function Gn(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(In(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Ln(n,t)}else{if(In(n,r))return;Mn.set(r),e.uniformMatrix4fv(this.addr,!1,Mn),Ln(n,r)}}function Kn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;e.uniform2iv(this.addr,t),Ln(n,t)}}function Jn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(In(n,t))return;e.uniform3iv(this.addr,t),Ln(n,t)}}function Yn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;e.uniform4iv(this.addr,t),Ln(n,t)}}function Xn(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Zn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(In(n,t))return;e.uniform2uiv(this.addr,t),Ln(n,t)}}function Qn(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(In(n,t))return;e.uniform3uiv(this.addr,t),Ln(n,t)}}function $n(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(In(n,t))return;e.uniform4uiv(this.addr,t),Ln(n,t)}}function er(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function tr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?er(Tn):wn,n.setTexture2D(t||a,i)}function nr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||On,i)}function rr(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?er(En):kn,n.setTextureCube(t||a,i)}function ir(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Dn,i)}function ar(e){switch(e){case 5126:return zn;case 35664:return Bn;case 35665:return Vn;case 35666:return Hn;case 35674:return Un;case 35675:return Wn;case 35676:return Gn;case 5124:case 35670:return Kn;case 35667:case 35671:return qn;case 35668:case 35672:return Jn;case 35669:case 35673:return Yn;case 5125:return Xn;case 36294:return Zn;case 36295:return Qn;case 36296:return $n;case 35678:case 36198:case 36298:case 36306:case 35682:return tr;case 35679:case 36299:case 36307:return nr;case 35680:case 36300:case 36308:case 36293:return rr;case 36289:case 36303:case 36311:case 36292:return ir}}function or(e,t){e.uniform1fv(this.addr,t)}function sr(e,t){let n=Fn(t,this.size,2);e.uniform2fv(this.addr,n)}function cr(e,t){let n=Fn(t,this.size,3);e.uniform3fv(this.addr,n)}function lr(e,t){let n=Fn(t,this.size,4);e.uniform4fv(this.addr,n)}function ur(e,t){let n=Fn(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function dr(e,t){let n=Fn(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function fr(e,t){let n=Fn(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function pr(e,t){e.uniform1iv(this.addr,t)}function mr(e,t){e.uniform2iv(this.addr,t)}function hr(e,t){e.uniform3iv(this.addr,t)}function gr(e,t){e.uniform4iv(this.addr,t)}function _r(e,t){e.uniform1uiv(this.addr,t)}function vr(e,t){e.uniform2uiv(this.addr,t)}function yr(e,t){e.uniform3uiv(this.addr,t)}function br(e,t){e.uniform4uiv(this.addr,t)}function xr(e,t,n){let r=this.cache,i=t.length,a=Rn(n,i);In(r,a)||(e.uniform1iv(this.addr,a),Ln(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?er(Tn):wn;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function Sr(e,t,n){let r=this.cache,i=t.length,a=Rn(n,i);In(r,a)||(e.uniform1iv(this.addr,a),Ln(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||On,a[e])}function Cr(e,t,n){let r=this.cache,i=t.length,a=Rn(n,i);In(r,a)||(e.uniform1iv(this.addr,a),Ln(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?er(En):kn;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function wr(e,t,n){let r=this.cache,i=t.length,a=Rn(n,i);In(r,a)||(e.uniform1iv(this.addr,a),Ln(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Dn,a[e])}function Tr(e){switch(e){case 5126:return or;case 35664:return sr;case 35665:return cr;case 35666:return lr;case 35674:return ur;case 35675:return dr;case 35676:return fr;case 5124:case 35670:return pr;case 35667:case 35671:return mr;case 35668:case 35672:return hr;case 35669:case 35673:return gr;case 5125:return _r;case 36294:return vr;case 36295:return yr;case 36296:return br;case 35678:case 36198:case 36298:case 36306:case 35682:return xr;case 35679:case 36299:case 36307:return Sr;case 35680:case 36300:case 36308:case 36293:return Cr;case 36289:case 36303:case 36311:case 36292:return wr}}var Er=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=ar(t.type)}},Dr=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tr(t.type)}},Or=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},kr=/(\w+)(\])?(\[|\.)?/g;function Ar(e,t){e.seq.push(t),e.map[t.id]=t}function jr(e,t,n){let r=e.name,i=r.length;for(kr.lastIndex=0;;){let a=kr.exec(r),o=kr.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Ar(n,l===void 0?new Er(s,e,t):new Dr(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new Or(s),Ar(n,e)),n=e}}}var Mr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);jr(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function Nr(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Pr=37297,Fr=0;function Ir(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Lr=new q;function Rr(e){N._getMatrix(Lr,N.workingColorSpace,e);let t=`mat3( ${Lr.elements.map(e=>e.toFixed(4))} )`;switch(N.getTransfer(e)){case Ye:return[t,`LinearTransferOETF`];case k:return[t,`sRGBTransferOETF`];default:return Je(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function zr(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Ir(e.getShaderSource(t),r)}return i}function Br(e,t){let n=Rr(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Vr={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Hr(e,t){let n=Vr[t];return n===void 0?(Je(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Ur=new t;function Wr(){return N.getLuminanceCoefficients(Ur),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Ur.x.toFixed(4)}, ${Ur.y.toFixed(4)}, ${Ur.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Gr(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Jr).join(`
`)}function Kr(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function qr(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Jr(e){return e!==``}function Yr(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Xr(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zr=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qr(e){return e.replace(Zr,$r)}function $r(e,t){let n=Ut[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Qr(n)}var ei=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ti(e){return e.replace(ei,ni)}function ni(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ri(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var ii={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function ai(e){return ii[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var oi={302:`ENVMAP_MODE_REFRACTION`};function si(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:oi[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var ci={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function li(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:ci[e.combine]||`ENVMAP_BLENDING_NONE`}function ui(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=ai(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=si(n),d=li(n),f=Gr(n),p=Kr(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Jr).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Jr).join(`
`),g.length>0&&(g+=`
`)):(h=[ri(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Jr).join(`
`),g=[ri(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ut.tonemapping_pars_fragment,n.toneMapping===0?``:Hr(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ut.colorspace_pars_fragment,Br(`linearToOutputTexel`,n.outputColorSpace),Wr(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Jr).join(`
`)),o=Qr(o),o=Yr(o,n),o=Xr(o,n),s=Qr(s),s=Yr(s,n),s=Xr(s,n),o=ti(o),s=ti(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=Nr(i,i.VERTEX_SHADER,v),x=Nr(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=zr(i,b,`vertex`),n=zr(i,x,`fragment`);ut(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):Je(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Mr(i,m),w=qr(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Pr)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Fr++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var di=0,fi=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new pi(e),t.set(e,n)),n}},pi=class{constructor(e){this.id=di++,this.code=e,this.usedTimes=0}};function mi(e){return e===1030||e===37490||e===36285}function hi(e,t,n,r,i,a){let o=new Ke,s=new fi,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&Je(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Wt[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,P=!!i.matcap,ne=!!b,re=ne&&b.isPMREMTexture===!0,F=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,I=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,L=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,R=ue&&!!i.anisotropyMap,_e=de&&!!i.clearcoatMap,z=de&&!!i.clearcoatNormalMap,ve=de&&!!i.clearcoatRoughnessMap,ye=fe&&!!i.diffuseRoughnessMap,be=me&&!!i.iridescenceMap,xe=me&&!!i.iridescenceThicknessMap,B=he&&!!i.sheenColorMap,V=he&&!!i.sheenRoughnessMap,Se=!!i.specularMap,Ce=!!i.specularColorMap,we=!!i.specularIntensityMap,Te=ge&&!!i.transmissionMap,Ee=ge&&!!i.thicknessMap,De=!!i.gradientMap,Oe=!!i.alphaMap,ke=i.alphaTest>0,H=!!i.alphaHash,Ae=!!i.extensions,je=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(je=e.toneMapping);let U=re?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Me={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:N.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:P,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:re,envMapMaxLod:re?U.length-1:null,envMapSize:re?U[0].width:null,aoMap:F,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&mi(i.normalMap.format),metalnessMap:le,roughnessMap:I,anisotropy:ue,anisotropyMap:R,clearcoat:de,clearcoatMap:_e,clearcoatNormalMap:z,clearcoatRoughnessMap:ve,diffuseRoughness:fe,diffuseRoughnessMap:ye,dispersion:pe,retroreflection:L,iridescence:me,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:he,sheenColorMap:B,sheenRoughnessMap:V,specularMap:Se,specularColorMap:Ce,specularIntensityMap:we,transmission:ge,transmissionMap:Te,thicknessMap:Ee,gradientMap:De,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Oe,alphaTest:ke,alphaHash:H,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:F&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:I&&p(i.roughnessMap.channel),anisotropyMapUv:R&&p(i.anisotropyMap.channel),clearcoatMapUv:_e&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:z&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ve&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ye&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:be&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:B&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:V&&p(i.sheenRoughnessMap.channel),specularMapUv:Se&&p(i.specularMap.channel),specularColorMapUv:Ce&&p(i.specularColorMap.channel),specularIntensityMapUv:we&&p(i.specularIntensityMap.channel),transmissionMapUv:Te&&p(i.transmissionMap.channel),thicknessMapUv:Ee&&p(i.thicknessMap.channel),alphaMapUv:Oe&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Oe),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:je,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&N.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&N.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Ae&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Ae&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Wt[t];n=fe.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new ui(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function gi(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function _i(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function vi(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function yi(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||_i),r.length>1&&r.sort(t||vi),i.length>1&&i.sort(t||vi)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function bi(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new yi,e.set(t,[i])):n>=r.length?(i=new yi,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function xi(){let e={};return{get:function(n){if(e[n.id]!==void 0)return e[n.id];let r;switch(n.type){case`SunLight`:case`DirectionalLight`:r={direction:new t,color:new j};break;case`SpotLight`:r={position:new t,direction:new t,color:new j,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:r={position:new t,color:new j,distance:0,decay:0};break;case`HemisphereLight`:r={direction:new t,skyColor:new j,groundColor:new j};break;case`RectAreaLight`:r={color:new j,position:new t,halfWidth:new t,halfHeight:new t}}return e[n.id]=r,r}}}function Si(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new F,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var Ci=0;function wi(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function Ti(e){let n=new xi,r=Si(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)i.probe.push(new t);let a=new t,o=new Ie,s=new Ie;function c(t){let a=0,o=0,s=0;for(let e=0;e<9;e++)i.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;t.sort(wi);for(let e=0,S=t.length;e<S;e++){let S=t[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)i.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),i.sunShadow[l]=t,i.sunShadowMap[l]=E;let n=e.getViewportCount();for(let t=0;t<n;t++)i.sunShadowMatrix[u+t]=e.getMatrix(t),i.sunShadowCascade[u+t]=e._cascadeData[t];u+=n,l++}i.sun[c]=e,c++}else if(S.isDirectionalLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,i.directionalShadow[d]=t,i.directionalShadowMap[d]=E,i.directionalShadowMatrix[d]=S.shadow.matrix,g++}i.directional[d]=e,d++}else if(S.isSpotLight){let e=n.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,i.spot[p]=e;let t=S.shadow;if(S.map&&(i.spotLightMap[y]=S.map,y++,t.updateMatrices(S),S.castShadow&&b++),i.spotLightMatrix[p]=t.matrix,S.castShadow){let e=r.get(S);e.shadowIntensity=t.intensity,e.shadowBias=t.bias,e.shadowNormalBias=t.normalBias,e.shadowRadius=t.radius,e.shadowMapSize=t.mapSize,i.spotShadow[p]=e,i.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=n.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),i.rectArea[m]=e,m++}else if(S.isPointLight){let e=n.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=r.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,i.pointShadow[f]=t,i.pointShadowMap[f]=E,i.pointShadowMatrix[f]=S.shadow.matrix,_++}i.point[f]=e,f++}else if(S.isHemisphereLight){let e=n.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),i.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(i.rectAreaLTC1=Y.LTC_FLOAT_1,i.rectAreaLTC2=Y.LTC_FLOAT_2):(i.rectAreaLTC1=Y.LTC_HALF_1,i.rectAreaLTC2=Y.LTC_HALF_2)),i.ambient[0]=a,i.ambient[1]=o,i.ambient[2]=s;let S=i.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(i.sun.length=c,i.directional.length=d,i.spot.length=p,i.rectArea.length=m,i.point.length=f,i.hemi.length=h,i.sunShadow.length=l,i.sunShadowMap.length=l,i.sunShadowMatrix.length=u,i.sunShadowCascade.length=u,i.directionalShadow.length=g,i.directionalShadowMap.length=g,i.directionalShadowMatrix.length=g,i.pointShadow.length=_,i.pointShadowMap.length=_,i.pointShadowMatrix.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+y-b,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,i.version=Ci++)}function l(e,t){let n=0,r=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=i.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=i.directional[r];e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),r++}else if(p.isSpotLight){let e=i.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),a.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(a),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=i.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),s.identity(),o.copy(p.matrixWorld),o.premultiply(f),s.extractRotation(o),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(s),e.halfHeight.applyMatrix4(s),u++}else if(p.isPointLight){let e=i.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=i.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:c,setupView:l,state:i}}function Ei(e){let t=new Ti(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Di(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Ei(e),t.set(n,[a])):r>=i.length?(a=new Ei(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var Oi=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ki=`uniform sampler2D shadow_pass;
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
}`,Ai=[new t(1,0,0),new t(-1,0,0),new t(0,1,0),new t(0,-1,0),new t(0,0,1),new t(0,0,-1)],ji=[new t(0,-1,0),new t(0,-1,0),new t(0,0,1),new t(0,0,-1),new t(0,-1,0),new t(0,-1,0)],Mi=new Ie,Ni=new t,Pi=new t;function Fi(t,n,r){let i=new e,a=new F,o=new F,s=new U,l=new Et,d=new Ee,f={},p=r.maxTextureSize,m={0:1,1:0,2:2},g=new P({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new F},radius:{value:4}},vertexShader:Oi,fragmentShader:ki}),_=g.clone();_.defines.HORIZONTAL_PASS=1;let v=new c;v.setAttribute(`position`,new u(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new B(v,g),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let x=this.type;this.render=function(e,n,r){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||e.length===0)return;this.type===2&&(Je(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=t.getRenderTarget(),l=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),d=t.state;d.setBlending(0),d.buffers.depth.getReversed()===!0?d.buffers.color.setClear(0,0,0,0):d.buffers.color.setClear(1,1,1,1),d.buffers.depth.setTest(!0),d.setScissorTest(!1);let f=x!==this.type;f&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=e.length;c<l;c++){let l=e[c],u=l.shadow;if(u===void 0){Je(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(u.autoUpdate===!1&&u.needsUpdate===!1)continue;a.copy(u.mapSize);let m=u.getFrameExtents();a.multiply(m),o.copy(u.mapSize),(a.x>p||a.y>p)&&(a.x>p&&(o.x=Math.floor(p/m.x),a.x=o.x*m.x,u.mapSize.x=o.x),a.y>p&&(o.y=Math.floor(p/m.y),a.y=o.y*m.y,u.mapSize.y=o.y));let g=t.state.buffers.depth.getReversed();if(u.camera._reversedDepth=g,u.map===null||f===!0){if(u.map!==null&&(u.map.depthTexture!==null&&(u.map.depthTexture.dispose(),u.map.depthTexture=null),u.map.dispose()),this.type===3){if(l.isPointLight){Je(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}u.map=new Ze(a.x,a.y,{format:Tt,type:ct,minFilter:ht,magFilter:ht,generateMipmaps:!1}),u.map.texture.name=l.name+`.shadowMap`,u.map.depthTexture=new h(a.x,a.y,ye),u.map.depthTexture.name=l.name+`.shadowMapDepth`,u.map.depthTexture.format=de,u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=ue,u.map.depthTexture.magFilter=ue}else l.isPointLight?(u.map=new $t(a.x),u.map.depthTexture=new E(a.x,C)):(u.map=new Ze(a.x,a.y),u.map.depthTexture=new h(a.x,a.y,C)),u.map.depthTexture.name=l.name+`.shadowMap`,u.map.depthTexture.format=de,this.type===1?(u.map.depthTexture.compareFunction=g?518:515,u.map.depthTexture.minFilter=ht,u.map.depthTexture.magFilter=ht):(u.map.depthTexture.compareFunction=null,u.map.depthTexture.minFilter=ue,u.map.depthTexture.magFilter=ue);u.camera.updateProjectionMatrix()}u.map.isWebGLCubeRenderTarget!==!0&&(u.map.width!==a.x||u.map.height!==a.y)&&u.map.setSize(a.x,a.y);let _=u.map.isWebGLCubeRenderTarget?6:u.getViewportCount();l.isPointLight!==!0&&u.updateMatrices(l,r);let v=u.camera.layers.mask&4294967294?u.camera.layers:r.layers;for(let e=0;e<_;e++){let a=u.getCamera(e);if(l.isPointLight){let t=u.camera,n=u.matrix,r=l.distance||t.far;r!==t.far&&(t.far=r,t.updateProjectionMatrix()),Ni.setFromMatrixPosition(l.matrixWorld),t.position.copy(Ni),Pi.copy(t.position),Pi.add(Ai[e]),t.up.copy(ji[e]),t.lookAt(Pi),t.updateMatrixWorld(),n.makeTranslation(-Ni.x,-Ni.y,-Ni.z),Mi.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),u._frustum.setFromProjectionMatrix(Mi,t.coordinateSystem,t.reversedDepth)}if(u.map.isWebGLCubeRenderTarget)t.setRenderTarget(u.map,e),t.clear();else{e===0&&(t.setRenderTarget(u.map),t.clear());let n=u.getViewport(e);s.set(o.x*n.x,o.y*n.y,o.x*n.z,o.y*n.w),d.viewport(s)}i=u.getFrustum(e),T(n,r,a,l,v,this.type)}u.isPointLightShadow!==!0&&this.type===3&&S(u,r),u.needsUpdate=!1}x=this.type,b.needsUpdate=!1,t.setRenderTarget(c,l,u)};function S(e,r){let i=n.update(y);g.defines.VSM_SAMPLES!==e.blurSamples&&(g.defines.VSM_SAMPLES=e.blurSamples,_.defines.VSM_SAMPLES=e.blurSamples,g.needsUpdate=!0,_.needsUpdate=!0),e.mapPass===null?e.mapPass=new Ze(a.x,a.y,{format:Tt,type:ct}):(e.mapPass.width!==e.map.width||e.mapPass.height!==e.map.height)&&e.mapPass.setSize(e.map.width,e.map.height),g.uniforms.shadow_pass.value=e.map.depthTexture,g.uniforms.resolution.value.set(e.map.width,e.map.height),g.uniforms.radius.value=e.radius,t.setRenderTarget(e.mapPass),t.clear(),t.renderBufferDirect(r,null,i,g,y,null),_.uniforms.shadow_pass.value=e.mapPass.texture,_.uniforms.resolution.value.set(e.map.width,e.map.height),_.uniforms.radius.value=e.radius,t.setRenderTarget(e.map),t.clear(),t.renderBufferDirect(r,null,i,_,y,null)}function w(e,n,r,i){let a=null,o=r.isPointLight===!0?e.customDistanceMaterial:e.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?d:l,t.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=f[e];r===void 0&&(r={},f[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,D)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?m[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let e=t.properties.get(a);e.light=r}return a}function T(e,r,a,o,s,c){if(e.visible===!1)return;if(e.layers.test(s)&&(e.isMesh||e.isLine||e.isPoints)&&(e.castShadow||e.receiveShadow&&c===3)&&(!e.frustumCulled||e.intersectsFrustum(i))){e.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,e.matrixWorld);let i=n.update(e),s=e.material;if(Array.isArray(s)){let n=i.groups;for(let l=0,u=n.length;l<u;l++){let u=n[l],d=s[u.materialIndex];if(d&&d.visible){let n=w(e,d,o,c);e.onBeforeShadow(t,e,r,a,i,n,u),t.renderBufferDirect(a,null,i,n,e,u),e.onAfterShadow(t,e,r,a,i,n,u)}}}else if(s.visible){let n=w(e,s,o,c);e.onBeforeShadow(t,e,r,a,i,n,null),t.renderBufferDirect(a,null,i,n,e,null),e.onAfterShadow(t,e,r,a,i,n,null)}}let l=e.children;for(let e=0,t=l.length;e<t;e++)T(l[e],r,a,o,s,c)}function D(e){e.target.removeEventListener(`dispose`,D);for(let t in f){let n=f[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Ii(e,t){function n(){let t=!1,n=new U,r=null,i=new U(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):ue(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=I[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):ue(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new j(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,M=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),te=!1,N=0,P=e.getParameter(e.VERSION);P.indexOf(`WebGL`)===-1?P.indexOf(`OpenGL ES`)!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(P)[1]),te=N>=2):(N=parseFloat(/^WebGL (\d)/.exec(P)[1]),te=N>=1);let ne=null,re={},F=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new U().fromArray(F),oe=new U().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),R(!1),_e(1),le(e.CULL_FACE),he(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function ue(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function de(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let L={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};L[103]=e.MIN,L[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(ue(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:ut(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:ut(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:ut(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:ut(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(L[n],L[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?ue(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),R(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ve(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):ue(e.SAMPLE_ALPHA_TO_COVERAGE)}function R(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function _e(t){t===0?ue(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function z(t){t!==k&&(te&&e.lineWidth(t),k=t)}function ve(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||ee!==r)&&(A=n,ee=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):ue(e.POLYGON_OFFSET_FILL)}function ye(t){t?le(e.SCISSOR_TEST):ue(e.SCISSOR_TEST)}function be(t){t===void 0&&(t=e.TEXTURE0+M-1),ne!==t&&(e.activeTexture(t),ne=t)}function xe(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+M-1:ne);let i=re[r];i===void 0&&(i={type:void 0,texture:void 0},re[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function B(){let t=re[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function V(){try{e.compressedTexImage2D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function Se(){try{e.compressedTexImage3D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function Ce(){try{e.texSubImage2D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function we(){try{e.texSubImage3D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function Te(){try{e.compressedTexSubImage2D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function Ee(){try{e.compressedTexSubImage3D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function De(){try{e.texStorage2D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function Oe(){try{e.texStorage3D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function ke(){try{e.texImage2D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function H(){try{e.texImage3D(...arguments)}catch(e){ut(`WebGLState:`,e)}}function Ae(t){return d[t]===void 0?e.getParameter(t):d[t]}function je(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Me(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function W(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Ne(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function Pe(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Fe(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(4294967295),e.stencilFunc(e.ALWAYS,0,4294967295),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,re={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new j(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,ee=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:ue,bindFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:he,setMaterial:ge,setFlipSided:R,setCullFace:_e,setLineWidth:z,setPolygonOffset:ve,setScissorTest:ye,activeTexture:be,bindTexture:xe,unbindTexture:B,compressedTexImage2D:V,compressedTexImage3D:Se,texImage2D:ke,texImage3D:H,pixelStorei:je,getParameter:Ae,updateUBOMapping:Ne,uniformBlockBinding:Pe,texStorage2D:De,texStorage3D:Oe,texSubImage2D:Ce,texSubImage3D:we,compressedTexSubImage2D:Te,compressedTexSubImage3D:Ee,scissor:Me,viewport:W,reset:Fe}}function Li(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),u=new F,d=new WeakMap,p=new Set,m,h=new WeakMap,g=new Set,_=new FinalizationRegistry(e=>g.delete(e)),v=!1;try{v=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function y(e,t){return v?new OffscreenCanvas(e,t):et(`canvas`)}function b(e,t,n){let r=1,i=U(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);m===void 0&&(m=y(n,a));let o=t?y(n,a):m;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),Je(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&Je(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function x(e){return e.generateMipmaps}function S(t){e.generateMipmap(t)}function C(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function w(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];Je(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||Je(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Ye:N.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function T(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,Je(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function E(e,t){return x(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function D(e){let t=new WeakRef(e);r.get(e).__ref=t,g.add(t),_.register(e,t,t)}function k(e){let t=r.get(e).__ref;t!==void 0&&(g.delete(t),_.unregister(t))}function A(e){ee(e.target)}function j(e){M(e.target)}function ee(e){e.removeEventListener(`dispose`,A),k(e),P(e),e.isVideoTexture&&d.delete(e),e.isHTMLTexture&&p.delete(e)}function M(e){e.removeEventListener(`dispose`,j),k(e),re(e)}function te(){for(let e of g){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?M(t):ee(t))}g.clear(),p.clear()}function P(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=h.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ne(e),Object.keys(i).length===0&&h.delete(n)}r.remove(e)}function ne(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=h.get(i);delete a[n.__cacheKey],o.memory.textures--}function re(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ee(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ie=0;function ae(){ie=0}function oe(){return ie}function se(e){ie=e}function ce(){let e=ie;return e>=i.maxTextures&&Je(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ie+=1,e}function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function I(t,i){let a=r.get(t);if(t.isVideoTexture&&H(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)Je(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)Je(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))}function fe(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)}function pe(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let L={[yt]:e.REPEAT,[O]:e.CLAMP_TO_EDGE,[bt]:e.MIRRORED_REPEAT},me={[ue]:e.NEAREST,[l]:e.NEAREST_MIPMAP_NEAREST,[f]:e.NEAREST_MIPMAP_LINEAR,[ht]:e.LINEAR,[Pe]:e.LINEAR_MIPMAP_NEAREST,[je]:e.LINEAR_MIPMAP_LINEAR},ge={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function R(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&Je(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,L[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,L[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,L[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,me[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,me[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,ge[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function _e(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,A),D(n));let i=n.source,a=h.get(i);a===void 0&&(a={},h.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ne(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function z(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=z(n.start,r.width,4),c=z(t.start,r.width,4);n.start<=i+1&&a===c&&z(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=_e(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=N.getPrimaries(N.workingColorSpace),r=o.colorSpace===``?null:N.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=b(o.image,!1,i.maxTextureSize);t=Ae(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),m=w(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);R(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,v=d.__version===void 0||l===!0,y=u.dataReady,C=E(o,t);if(o.isDepthTexture)m=T(o.format===he,o.type),v&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(g.length>0){_&&v&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,f,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,f,h.data);o.generateMipmaps=!1}else _?(v&&n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height),y&&ve(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(y){if(o.layerUpdates.size>0){let t=Ge(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?y&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,f,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,f,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&v&&n.texStorage2D(e.TEXTURE_2D,C,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,f,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,f,h.data):r===null?Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?y&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(v&&n.texStorage3D(e.TEXTURE_2D_ARRAY,C,m,t.width,t.height,t.depth),y){if(o.layerUpdates.size>0){let i=Ge(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)_?(v&&n.texStorage3D(e.TEXTURE_3D,C,m,t.width,t.height,t.depth),y&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(v){if(_)n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<C;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),p.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of p)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&v){let t=U(g[0]);n.texStorage2D(e.TEXTURE_2D,C,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?y&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,h):n.texImage2D(e.TEXTURE_2D,t,m,r,f,h);o.generateMipmaps=!1}else if(_){if(v){let r=U(t);n.texStorage2D(e.TEXTURE_2D,C,m,r.width,r.height)}y&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,f,t);x(o)&&o.mipmapsAutoUpdate===!0&&S(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,o,s){if(o.image.length!==6)return;let c=_e(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=N.getPrimaries(N.workingColorSpace),r=o.colorSpace===``?null:N.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=b(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ae(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=w(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,C=u.__version===void 0||c===!0,D=l.dataReady,O=E(o,h);R(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(v=T(o.format===he,o.type),C){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&C&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?Je(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,y&&C){k.length>0&&O++;let t=U(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];y?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}x(o)&&o.mipmapsAutoUpdate===!0&&S(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=w(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Oe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function B(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=T(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=w(o.internalFormat,c,l,o.normalized,o.colorSpace);ke(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Oe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Oe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function V(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?pe(i.depthTexture,0):I(i.depthTexture,0);let u=c.__webglTexture,d=Oe(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)ke(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)V(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?V(i.__webglFramebuffer[0],t,0):V(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),B(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),B(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}function Ce(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)}function we(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,j),D(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&ke(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=w(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Oe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),B(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),R(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);x(i)?S(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),R(c,a),xe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),x(a)&&S(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),R(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);x(i)?S(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)}function Te(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(x(a)&&a.mipmapsAutoUpdate===!0){let t=C(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),S(t),n.unbindTexture()}}}let Ee=[];function De(t){if(t.samples>0){if(ke(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ee.length=0,Ee.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ee.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ee))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}}function Oe(e){return Math.min(i.maxSamples,e.samples)}function ke(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function H(e){let t=o.render.frame;d.get(e)!==t&&(d.set(e,t),e.update())}function Ae(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(N.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&Je(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):ut(`WebGLTextures: Unsupported texture color space:`,n)),t}function U(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(u.width=e.naturalWidth||e.width,u.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(u.width=e.displayWidth,u.height=e.displayHeight):(u.width=e.width,u.height=e.height),u}this.allocateTextureUnit=ce,this.resetTextureUnits=ae,this.getTextureUnits=oe,this.setTextureUnits=se,this.setTexture2D=I,this.setTexture2DArray=de,this.setTexture3D=fe,this.setTextureCube=pe,this.rebindTextures=Ce,this.setupRenderTarget=we,this.updateRenderTargetMipmap=Te,this.updateMultisampleRenderTarget=De,this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=ke,this.dispose=te}function Ri(e,t){function n(n,r=``){let i,a=N.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var zi=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Bi=`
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

}`,Vi=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new z(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new P({vertexShader:zi,fragmentShader:Bi,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new B(new A(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Hi=class extends S{constructor(e,t){super();let n=this,i=null,a=1,o=null,s=`local-floor`,c=1,l=null,u=null,d=null,f=null,p=null,m=null,g=typeof XRWebGLBinding<`u`,_=new Vi,y={},b=t.getContextAttributes(),x=null,S=null,w=[],E=[],D=new F,O=null,k=null,A=new r;A.viewport=new U;let j=new r;j.viewport=new U;let ee=[A,j],M=new vt,te=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=w[e];return t===void 0&&(t=new st,w[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=w[e];return t===void 0&&(t=new st,w[e]=t),t.getGripSpace()},this.getHand=function(e){let t=w[e];return t===void 0&&(t=new st,w[e]=t),t.getHandSpace()};function P(e){let t=E.indexOf(e.inputSource);if(t===-1)return;let n=w[t];n!==void 0&&(n.update(e.inputSource,e.frame,l||o),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ne(){i.removeEventListener(`select`,P),i.removeEventListener(`selectstart`,P),i.removeEventListener(`selectend`,P),i.removeEventListener(`squeeze`,P),i.removeEventListener(`squeezestart`,P),i.removeEventListener(`squeezeend`,P),i.removeEventListener(`end`,ne),i.removeEventListener(`inputsourceschange`,re);for(let e=0;e<w.length;e++){let t=E[e];t!==null&&(E[e]=null,w[e].disconnect(t))}te=null,N=null,_.reset();for(let e in y)delete y[e];if(e.setRenderTarget(x),p=null,f=null,d=null,i=null,S=null,le.stop(),n.isPresenting=!1,e.setPixelRatio(O),e.setSize(D.width,D.height,!1),k!==null){let e=k.camera;e.fov=k.fov,e.zoom=k.zoom,e.updateProjectionMatrix(),k=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){a=e,n.isPresenting===!0&&Je(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){s=e,n.isPresenting===!0&&Je(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(e){l=e},this.getBaseLayer=function(){return f===null?p:f},this.getBinding=function(){return d===null&&g&&(d=new XRWebGLBinding(i,t)),d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(r){if(i=r,i!==null){if(x=e.getRenderTarget(),i.addEventListener(`select`,P),i.addEventListener(`selectstart`,P),i.addEventListener(`selectend`,P),i.addEventListener(`squeeze`,P),i.addEventListener(`squeezestart`,P),i.addEventListener(`squeezeend`,P),i.addEventListener(`end`,ne),i.addEventListener(`inputsourceschange`,re),b.xrCompatible!==!0&&await t.makeXRCompatible(),O=e.getPixelRatio(),e.getSize(D),g&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,r=null,o=null;b.depth&&(o=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=b.stencil?he:de,r=b.stencil?T:C);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:a};d=this.getBinding(),f=d.createProjectionLayer(s),i.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),S=new Ze(f.textureWidth,f.textureHeight,{format:v,type:ge,depthTexture:new h(f.textureWidth,f.textureHeight,r,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let n={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(i,t,n),i.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),S=new Ze(p.framebufferWidth,p.framebufferHeight,{format:v,type:ge,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}S.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await i.requestReferenceSpace(s),le.setContext(i),le.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function re(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=E.indexOf(n);r>=0&&(E[r]=null,w[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=E.indexOf(n);if(r===-1){for(let e=0;e<w.length;e++)if(e>=E.length){E.push(n),r=e;break}else if(E[e]===null){E[e]=n,r=e;break}if(r===-1)break}let i=w[r];i&&i.connect(n)}}function ie(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(i===null)return;let t=e.near,n=e.far;_.texture!==null&&(_.depthNear>0&&(t=_.depthNear),_.depthFar>0&&(n=_.depthFar)),M.near=j.near=A.near=t,M.far=j.far=A.far=n,(te!==M.near||N!==M.far)&&(i.updateRenderState({depthNear:M.near,depthFar:M.far}),te=M.near,N=M.far),M.layers.mask=e.layers.mask|6,A.layers.mask=M.layers.mask&-5,j.layers.mask=M.layers.mask&-3;let r=e.parent,a=M.cameras;ie(M,r);for(let e=0;e<a.length;e++)ie(a[e],r);M.projectionMatrix.copy(A.projectionMatrix),M.projectionMatrixInverse.copy(A.projectionMatrixInverse),k===null&&e.isPerspectiveCamera&&(k={camera:e,fov:e.fov,zoom:e.zoom}),ae(e,M,r)};function ae(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=oe*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(f!==null||p!==null)return c},this.setFoveation=function(e){c=e,f!==null&&(f.fixedFoveation=e),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=e)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(M)},this.getCameraTexture=function(e){return y[e]};let se=null;function ce(t,a){if(u=a.getViewerPose(l||o),m=a,u!==null){let t=u.views;p!==null&&(e.setRenderTargetFramebuffer(S,p.framebuffer),e.setRenderTarget(S));let a=!1;t.length!==M.cameras.length&&(M.cameras.length=0,a=!0);for(let n=0;n<t.length;n++){let i=t[n],o=null;if(p!==null)o=p.getViewport(i);else{let t=d.getViewSubImage(f,i);o=t.viewport,n===0&&(e.setRenderTargetTextures(S,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(S))}let s=ee[n];s===void 0&&(s=new r,s.layers.enable(n),s.viewport=new U,ee[n]=s),s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.projectionMatrix.fromArray(i.projectionMatrix),s.projectionMatrixInverse.copy(s.projectionMatrix).invert(),s.viewport.set(o.x,o.y,o.width,o.height),n===0&&(M.matrix.copy(s.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),a===!0&&M.cameras.push(s)}let o=i.enabledFeatures;if(o&&o.includes(`depth-sensing`)&&i.depthUsage==`gpu-optimized`&&g){d=n.getBinding();let e=d.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&_.init(e,i.renderState)}if(o&&o.includes(`camera-access`)&&g){e.state.unbindTexture(),d=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=y[n];e||(e=new z,y[n]=e);let t=d.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<w.length;e++){let t=E[e],n=w[e];t!==null&&n!==void 0&&n.update(t,a,l||o)}se&&se(t,a),a.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:a}),m=null}let le=new Vt;le.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Ui=new Ie,Wi=new q;Wi.set(-1,0,0,0,1,0,0,0,1);function Gi(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,mt(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Ui.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Wi),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Ki(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=o[e],r=h(t,s),i=n%16,a=i%r.boundary,l=i+a;n+=a,l!==0&&16-l<r.storage&&(n+=16-l),e===0&&(c=n),n+=r.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?Je(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):Je(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var qi=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Ji=null;function Yi(){return Ji===null&&(Ji=new g(qi,16,16,Tt,ct),Ji.name=`DFG_LUT`,Ji.minFilter=ht,Ji.magFilter=ht,Ji.wrapS=O,Ji.wrapT=O,Ji.generateMipmaps=!1,Ji.needsUpdate=!0),Ji}var Xi=class{constructor(n={}){let{canvas:r=Se(),context:i=null,depth:a=!0,stencil:s=!1,alpha:c=!1,antialias:l=!1,premultipliedAlpha:u=!0,preserveDrawingBuffer:d=!1,powerPreference:f=`default`,failIfMajorPerformanceCaveat:p=!1,reversedDepthBuffer:m=!1,outputBufferType:h=ge}=n;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<`u`&&i instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);g=i.getContextAttributes().alpha}else g=c;let _=h,v=new Set([pe,Te,o]),y=new Set([ge,C,be,T,ve,_e]),b=new Uint32Array(4),x=new Int32Array(4),S={textures:[],min:[],max:[],resolution:[]},w=null,E=null,D=[],O=[],k=null;this.domElement=r,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let A=this,ee=!1,M=null,te=null,P=null,ne=null;this._outputColorSpace=Be;let re=0,F=0,ie=null,ae=-1,oe=null,se=new U,ce=new U,le=null,I=new j(0),ue=0,de=r.width,fe=r.height,L=1,me=null,he=null,R=new U(0,0,de,fe),z=new U(0,0,de,fe),ye=!1,xe=new e,B=new Me,V=!1,Ce=!1,we=new Ie,Ee=new t,De=new U,Oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},ke=!1;function H(){return ie===null?L:1}let W=i;function Ne(e,t){return r.getContext(e,t)}let Pe,Fe,G,K,q,J,Le,Re,ze,Ve,He,Ue,We,Ge,Ke,qe,Ye,Xe,Qe,$e,et,tt,nt;try{let e={alpha:!0,depth:a,stencil:s,antialias:l,premultipliedAlpha:u,preserveDrawingBuffer:d,powerPreference:f,failIfMajorPerformanceCaveat:p};if(`setAttribute`in r&&r.setAttribute(`data-engine`,`three.js r187`),r.addEventListener(`webglcontextlost`,ot,!1),r.addEventListener(`webglcontextrestored`,st,!1),r.addEventListener(`webglcontextcreationerror`,lt,!1),W===null){let t=`webgl2`;if(W=Ne(t,e),W===null)throw Ne(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw r.removeEventListener(`webglcontextlost`,ot,!1),r.removeEventListener(`webglcontextrestored`,st,!1),r.removeEventListener(`webglcontextcreationerror`,lt,!1),ut(`WebGLRenderer: `+e.message),e}function it(){Pe=new gn(W),Pe.init(),et=new Ri(W,Pe),Fe=new Zt(W,Pe,n,et),G=new Ii(W,Pe),Fe.reversedDepthBuffer&&m&&G.buffers.depth.setReversed(!0),te=W.createFramebuffer(),P=W.createFramebuffer(),ne=W.createFramebuffer(),K=new yn(W),q=new gi,J=new Li(W,Pe,G,q,Fe,et,K),Le=new hn(A),Re=new Ht(W),tt=new Yt(W,Re),ze=new _n(W,Re,K,tt),Ve=new xn(W,ze,Re,tt,K),Xe=new bn(W,Fe,J),Ke=new Qt(q),He=new hi(A,Le,Pe,Fe,tt,Ke),Ue=new Gi(A,q),We=new bi,Ge=new Di(Pe),Ye=new Jt(A,Le,G,Ve,g,u),qe=new Fi(A,Ve,Fe),nt=new Ki(W,K,Fe,G),Qe=new Xt(W,Pe,K),$e=new vn(W,Pe,K),K.programs=He.programs,A.capabilities=Fe,A.extensions=Pe,A.properties=q,A.renderLists=We,A.shadowMap=qe,A.state=G,A.info=K}_!==1009&&(k=new Cn(_,r.width,r.height,l,a,s));let at=new Hi(A,W);this.xr=at,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Pe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return L},this.setPixelRatio=function(e){e!==void 0&&(L=e,this.setSize(de,fe,!1))},this.getSize=function(e){return e.set(de,fe)},this.setSize=function(e,t,n=!0){at.isPresenting?Je(`WebGLRenderer: Can't change size while VR device is presenting.`):(de=e,fe=t,r.width=Math.floor(e*L),r.height=Math.floor(t*L),n===!0&&(r.style.width=e+`px`,r.style.height=t+`px`),k!==null&&k.setSize(r.width,r.height),this.setViewport(0,0,e,t))},this.getDrawingBufferSize=function(e){return e.set(de*L,fe*L).floor()},this.setDrawingBufferSize=function(e,t,n){de=e,fe=t,L=n,r.width=Math.floor(e*n),r.height=Math.floor(t*n),this.setViewport(0,0,e,t)},this.setEffects=function(e){if(_===1009)ut(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){Je(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}k.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(se)},this.getViewport=function(e){return e.copy(R)},this.setViewport=function(e,t,n,r){e.isVector4?R.set(e.x,e.y,e.z,e.w):R.set(e,t,n,r),G.viewport(se.copy(R).multiplyScalar(H()).round())},this.getScissor=function(e){return e.copy(z)},this.setScissor=function(e,t,n,r){e.isVector4?z.set(e.x,e.y,e.z,e.w):z.set(e,t,n,r),G.scissor(ce.copy(z).multiplyScalar(H()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(e){G.setScissorTest(ye=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(Ye.getClearColor())},this.setClearColor=function(){Ye.setClearColor(...arguments)},this.getClearAlpha=function(){return Ye.getClearAlpha()},this.setClearAlpha=function(){Ye.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(ie!==null){let t=ie.texture.format;e=v.has(t)}if(e){let e=ie.texture.type,t=y.has(e),n=Ye.getClearColor(),r=Ye.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(b[0]=i,b[1]=a,b[2]=o,b[3]=r,W.clearBufferuiv(W.COLOR,0,b)):(x[0]=i,x[1]=a,x[2]=o,x[3]=r,W.clearBufferiv(W.COLOR,0,x))}else r|=W.COLOR_BUFFER_BIT}t&&(r|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),r!==0&&W.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),M=e},this.dispose=function(){r.removeEventListener(`webglcontextlost`,ot,!1),r.removeEventListener(`webglcontextrestored`,st,!1),r.removeEventListener(`webglcontextcreationerror`,lt,!1),Ye.dispose(),We.dispose(),Ge.dispose(),J.dispose(),q.dispose(),Le.dispose(),Ve.dispose(),ze.dispose(),tt.dispose(),nt.dispose(),He.dispose(),at.dispose(),at.removeEventListener(`sessionstart`,vt),at.removeEventListener(`sessionend`,yt),bt.stop()};function ot(e){e.preventDefault(),Ae(`WebGLRenderer: Context Lost.`),ee=!0}function st(){Ae(`WebGLRenderer: Context Restored.`),ee=!1;let e=K.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;it(),K.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function lt(e){ut(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function dt(e){let t=e.target;t.removeEventListener(`dispose`,dt),pt(t)}function pt(e){mt(e),q.remove(e)}function mt(e){let t=q.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),e.isShaderMaterial&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=Oe);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=jt(e,t,n,r,i);G.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=ze.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;tt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Re.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(G.setLineWidth(r.wireframeLinewidth*H()),g.setMode(W.LINES)):g.setMode(W.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),G.setLineWidth(e*H()),i.isLineSegments?g.setMode(W.LINES):i.isLineLoop?g.setMode(W.LINE_LOOP):g.setMode(W.LINE_STRIP)}else i.isPoints?g.setMode(W.POINTS):i.isSprite&&g.setMode(W.TRIANGLES);if(i.isBatchedMesh){if(Pe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Re.get(c).bytesPerElement:1,o=q.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(W,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){M!==null&&e.isNodeMaterial&&M.setObject(r,e),V===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Dt(e,t,r),e.side=0,e.needsUpdate=!0,Dt(e,t,r),e.side=2):Dt(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),M!==null&&M.renderStart(e,t,n),E=Ge.get(n),E.init(t),O.push(E),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(E.pushLight(e),e.castShadow&&E.pushShadow(e))}),E.setupLights(),M!==null&&M.updateLights(E.state.lightsArray),Ce=this.localClippingEnabled,V=Ke.init(this.clippingPlanes,Ce),V===!0&&Ke.setGlobalState(this.clippingPlanes,t),M!==null&&qe.render(E.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),E=O.pop(),M!==null&&M.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=q.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Pe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new Vt;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){gt=e,at.setAnimationLoop(e),e===null?bt.stop():bt.start()},at.addEventListener(`sessionstart`,vt),at.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){ut(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;M!==null&&M.renderStart(e,t);let n=at.enabled===!0&&at.isPresenting===!0,r=k!==null&&(ie===null||n)&&k.begin(A,ie);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),at.enabled===!0&&at.isPresenting===!0&&(k===null||k.isCompositing()===!1)&&(at.cameraAutoUpdate===!0&&at.updateCamera(t),t=at.getCamera()),e.isScene===!0&&e.onBeforeRender(A,e,t,ie),E=Ge.get(e,O.length),E.init(t),E.state.textureUnits=J.getTextureUnits(),O.push(E),we.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?B.setFromArrayCamera(t):xe.setFromProjectionMatrix(we,ft,t.reversedDepth),Ce=this.localClippingEnabled,V=Ke.init(this.clippingPlanes,Ce),w=We.get(e,D.length),w.init(),D.push(w),this.info.render.frame++,at.enabled===!0&&at.isPresenting===!0){let e=A.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,A.sortObjects)}xt(e,t,0,A.sortObjects),w.finish(),M!==null&&M.updateLights(E.state.lightsArray),A.sortObjects===!0&&w.sort(me,he),ke=at.enabled===!1||at.isPresenting===!1||at.hasDepthSensing()===!1,ke&&Ye.addToRenderList(w,e),this.info.autoReset===!0&&this.info.reset(),V===!0&&Ke.beginShadows();let i=E.state.shadowsArray;if(qe.render(i,e,t),V===!0&&Ke.endShadows(),(r&&k.hasRenderPass())===!1){let n=w.opaque,r=w.transmissive;if(E.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++){let a=i[t];Ct(n,r,e,a)}ke&&Ye.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(w,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),ke&&Ye.render(e),St(w,e,t)}ie!==null&&F===0&&(J.updateMultisampleRenderTarget(ie),J.updateRenderTargetMipmap(ie)),r&&k.end(A),e.isScene===!0&&e.onAfterRender(A,e,t),tt.resetDefaultState(),ae=-1,oe=null,O.pop(),O.length>0?(E=O[O.length-1],J.setTextureUnits(E.state.textureUnits),V===!0&&Ke.setGlobalState(A.clippingPlanes,E.state.camera)):E=null,D.pop(),w=D.length>0?D[D.length-1]:null,M!==null&&M.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)E.pushLight(e),e.castShadow&&E.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?B:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(we);let i=Ve.update(e),a=e.material;a.visible&&w.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?B:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(we)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&w.push(e,i,c,n,De.z,s,t)}}else a.visible&&w.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;E.setupLightsView(n),V===!0&&Ke.setGlobalState(A.clippingPlanes,n),r&&G.viewport(se.copy(r)),i.length>0&&wt(i,t,n),a.length>0&&wt(a,t,n),o.length>0&&wt(o,t,n),G.buffers.depth.setTest(!0),G.buffers.depth.setMask(!0),G.buffers.color.setMask(!0),G.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[r.id]===void 0){let e=Pe.has(`EXT_color_buffer_half_float`)||Pe.has(`EXT_color_buffer_float`);E.state.transmissionRenderTarget[r.id]=new Ze(1,1,{generateMipmaps:!0,type:e?ct:ge,minFilter:je,samples:Math.max(4,Fe.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:N.workingColorSpace})}let i=E.state.transmissionRenderTarget[r.id],a=r.viewport||se;i.setSize(a.z*A.transmissionResolutionScale,a.w*A.transmissionResolutionScale);let o=A.getRenderTarget(),c=A.getActiveCubeFace(),l=A.getActiveMipmapLevel();A.setRenderTarget(i),A.getClearColor(I),ue=A.getClearAlpha(),ue<1&&A.setClearColor(16777215,.5),A.clear(),ke&&Ye.render(n);let u=A.toneMapping;A.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),E.setupLightsView(r),V===!0&&Ke.setGlobalState(A.clippingPlanes,r),wt(e,n,r),J.updateMultisampleRenderTarget(i),J.updateRenderTargetMipmap(i),Pe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(J.updateMultisampleRenderTarget(i),J.updateRenderTargetMipmap(i))}A.setRenderTarget(o,c,l),A.setClearColor(I,ue),d!==void 0&&(r.viewport=d),A.toneMapping=u}function wt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tt(o,t,n,s,l,c)}}function Tt(e,t,n,r,i,a){M!==null&&i.isNodeMaterial&&M.setObject(e,i),e.onBeforeRender(A,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(A,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,A.renderBufferDirect(n,t,r,i,e,a),i.side=2):A.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(A,t,n,r,i,a)}function Et(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Dt(e,t,n){t.isScene!==!0&&(t=Oe);let r=q.get(e),i=E.state.lights,a=E.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,E.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Le.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,dt),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return At(e,s),d}else s.uniforms=He.getUniforms(e),M!==null&&e.isNodeMaterial&&M.build(e,n,s),e.onBeforeCompile(s,A),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),At(e,s),r.needsLights=Nt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Et(E.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ot(e,t,n,r,i){let a=q.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Dt(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function kt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Mr.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function At(e,t){let n=q.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function jt(e,t,n,r,i){t.isScene!==!0&&(t=Oe),J.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=ie===null?A.outputColorSpace:ie.isXRRenderTarget===!0?ie.texture.colorSpace:N.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Le.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(ie===null||ie.isXRRenderTarget===!0)&&(h=A.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=q.get(r),y=E.state.lights;if(V===!0&&(Ce===!0||e!==oe)){let t=e===oe&&r.id===ae;Ke.setState(r,e,t)}let b=!1,x=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Et(E.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(x=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||x===!0)&&(C=x===!0?Ot(r,t,i,s,h):Dt(r,t,i),M&&r.isNodeMaterial&&M.onUpdateProgram(r,C,v));let w=!1,T=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(G.useProgram(C.program)&&(w=!0,T=!0,D=!0),r.id!==ae&&(ae=r.id,T=!0),w||oe!==e){G.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(W,`projectionMatrix`,e.projectionMatrix),O.setValue(W,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(W,Ee.setFromMatrixPosition(e.matrixWorld)),Fe.logarithmicDepthBuffer&&O.setValue(W,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(W,`isOrthographic`,e.isOrthographicCamera===!0),oe!==e&&(oe=e,T=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(W,`sunShadowMap`,y.state.sunShadowMap,J),y.state.directionalShadowMap.length>0&&O.setValue(W,`directionalShadowMap`,y.state.directionalShadowMap,J),y.state.spotShadowMap.length>0&&O.setValue(W,`spotShadowMap`,y.state.spotShadowMap,J),y.state.pointShadowMap.length>0&&O.setValue(W,`pointShadowMap`,y.state.pointShadowMap,J)),i.isSkinnedMesh){O.setOptional(W,i,`bindMatrix`),O.setOptional(W,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(W,`boneTexture`,e.boneTexture,J))}i.isBatchedMesh&&(O.setOptional(W,i,`batchingTexture`),O.setValue(W,`batchingTexture`,i._matricesTexture,J),O.setOptional(W,i,`batchingIdTexture`),O.setValue(W,`batchingIdTexture`,i._indirectTexture,J),O.setOptional(W,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(W,`batchingColorTexture`,i._colorsTexture,J));let j=n.morphAttributes;if((j.position!==void 0||j.normal!==void 0||j.color!==void 0)&&Xe.update(i,n,C),(T||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(W,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Yi()),T){if(O.setValue(W,`toneMappingExposure`,A.toneMappingExposure),v.needsLights&&Mt(k,D),a&&r.fog===!0&&Ue.refreshFogUniforms(k,a),Ue.refreshMaterialUniforms(k,r,L,fe,E.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=S,t=0;for(let n of E.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Mr.upload(W,kt(v),k,J)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Mr.upload(W,kt(v),k,J),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(W,`center`,i.center),O.setValue(W,`modelViewMatrix`,i.modelViewMatrix),O.setValue(W,`normalMatrix`,i.normalMatrix),O.setValue(W,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];nt.update(n,C),nt.bind(n,C)}}return C}function Mt(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Nt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return re},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return ie},this.setRenderTargetTextures=function(e,t,n){let r=q.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),q.get(e.texture).__webglTexture=t,q.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=q.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){ie=e,re=t,F=n;let r=null,i=!1,a=!1;if(e){let o=q.get(e);if(o.__useDefaultFramebuffer!==void 0){G.bindFramebuffer(W.FRAMEBUFFER,o.__webglFramebuffer),se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest,G.viewport(se),G.scissor(ce),G.setScissorTest(le),ae=-1;return}if(o.__webglFramebuffer===void 0)J.setupRenderTarget(e);else if(o.__hasExternalTextures)J.rebindTextures(e,q.get(e.texture).__webglTexture,q.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&q.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);J.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=q.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&J.useMultisampledRTT(e)===!1?q.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,se.copy(e.viewport),ce.copy(e.scissor),le=e.scissorTest}else se.copy(R).multiplyScalar(L).floor(),ce.copy(z).multiplyScalar(L).floor(),le=ye;if(n!==0&&(r=te),G.bindFramebuffer(W.FRAMEBUFFER,r)&&G.drawBuffers(e,r),G.viewport(se),G.scissor(ce),G.setScissorTest(le),i){let r=q.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=q.get(e.textures[t]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=q.get(e.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,t.__webglTexture,n)}ae=-1};function Pt(e){let t=q.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Fe.textureFormatReadable(e.format),t.__typeReadable=Fe.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){ut(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){G.bindFramebuffer(W.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let u=Pt(o);if(u.__formatReadable===!1){ut(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){ut(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&W.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=ie===null?null:q.get(ie).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=q.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){G.bindFramebuffer(W.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+s);let d=Pt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.bufferData(W.PIXEL_PACK_BUFFER,a.byteLength,W.STREAM_READ),W.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);let p=ie===null?null:q.get(ie).__webglFramebuffer;G.bindFramebuffer(W.FRAMEBUFFER,p);let m=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await rt(W,m,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,f),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,a),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(f),W.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;J.setTexture2D(e,0),W.copyTexSubImage2D(W.TEXTURE_2D,n,0,0,o,s,i,a),G.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(J.setTexture3D(t,0),v=W.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(J.setTexture2DArray(t,0),v=W.TEXTURE_2D_ARRAY):(J.setTexture2D(t,0),v=W.TEXTURE_2D),G.activeTexture(W.TEXTURE0),G.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,t.flipY),G.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),G.pixelStorei(W.UNPACK_ALIGNMENT,t.unpackAlignment);let y=G.getParameter(W.UNPACK_ROW_LENGTH),b=G.getParameter(W.UNPACK_IMAGE_HEIGHT),x=G.getParameter(W.UNPACK_SKIP_PIXELS),S=G.getParameter(W.UNPACK_SKIP_ROWS),C=G.getParameter(W.UNPACK_SKIP_IMAGES);G.pixelStorei(W.UNPACK_ROW_LENGTH,h.width),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,h.height),G.pixelStorei(W.UNPACK_SKIP_PIXELS,l),G.pixelStorei(W.UNPACK_SKIP_ROWS,u),G.pixelStorei(W.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=q.get(e),r=q.get(t),h=q.get(n.__renderTarget),g=q.get(r.__renderTarget);G.bindFramebuffer(W.READ_FRAMEBUFFER,h.__webglFramebuffer),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,q.get(e).__webglTexture,i,d+n),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,q.get(t).__webglTexture,a,m+n)),W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.DEPTH_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||q.has(e)){let n=q.get(e),r=q.get(t);G.bindFramebuffer(W.READ_FRAMEBUFFER,P),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,ne);for(let e=0;e<c;e++)w?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,n.__webglTexture,i),T?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,r.__webglTexture,a),i===0?T?W.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):W.copyTexSubImage2D(v,a,f,p,l,u,o,s):W.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,W.COLOR_BUFFER_BIT,W.NEAREST);G.bindFramebuffer(W.READ_FRAMEBUFFER,null),G.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?W.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):W.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):W.texSubImage2D(W.TEXTURE_2D,a,f,p,o,s,g,_,h);G.pixelStorei(W.UNPACK_ROW_LENGTH,y),G.pixelStorei(W.UNPACK_IMAGE_HEIGHT,b),G.pixelStorei(W.UNPACK_SKIP_PIXELS,x),G.pixelStorei(W.UNPACK_SKIP_ROWS,S),G.pixelStorei(W.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&W.generateMipmap(v),G.unbindTexture()},this.initRenderTarget=function(e){q.get(e).__webglFramebuffer===void 0&&J.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?J.setTextureCube(e,0):e.isData3DTexture?J.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?J.setTexture2DArray(e,0):J.setTexture2D(e,0),G.unbindTexture()},this.resetState=function(){re=0,F=0,ie=null,G.reset(),tt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return ft}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=N._getDrawingBufferColorSpace(e),t.unpackColorSpace=N._getUnpackColorSpace()}},Zi=(e,t,n)=>Math.min(n,Math.max(t,e)),Q=(e,t,n)=>e+(t-e)*n,Qi=(e,t,n)=>{let r=Zi((n-e)/(t-e),0,1);return r*r*(3-2*r)};function $i(e){for(;e>Math.PI;)e-=2*Math.PI;for(;e<-Math.PI;)e+=2*Math.PI;return e}function ea(e,t){return e=(e%t+t)%t,e>=t/2?e-t:e}var ta=1.7,na=2.3,ra=new Map;function ia(e){let t=(e.id||``)+`:`+e.n+`:`+e.length.toFixed(3),n=ra.get(t);if(n)return n;let r=e.n,i=e.px,a=e.pz,o=e.nx,s=e.nz,c=e.ds,l=new Float64Array(r),u=new Float64Array(r),d=new Float64Array(r),f=new Float64Array(r);for(let t=0;t<r;t++)l[t]=Math.max(.5,e.half[t]-(e.squeeze[t]?na:ta)),d[t]=i[t],f[t]=a[t];for(let e=0;e<2400;e++)for(let e=0;e<r;e++){let t=(e+r-1)%r,n=(e+1)%r,c=(e+r-2)%r,p=(e+2)%r,m=(4*(d[t]+d[n])-(d[c]+d[p]))/6-i[e],h=(4*(f[t]+f[n])-(f[c]+f[p]))/6-a[e],g=m*o[e]+h*s[e],_=Zi(u[e]+1.7*(g-u[e]),-l[e],l[e]);u[e]=_,d[e]=i[e]+o[e]*_,f[e]=a[e]+s[e]*_}fa(e,t,u,d,f);let p=aa(d,f,c),m={d:Float32Array.from(u),kappa:p,x:Float32Array.from(d),z:Float32Array.from(f)};return ra.set(t,m),m}function aa(e,t,n){let r=e.length,i=new Float64Array(r),a=new Float64Array(r),o=new Float32Array(r);for(let o=0;o<r;o++){let s=(o+1)%r,c=e[s]-e[o],l=t[s]-t[o];i[o]=Math.atan2(c,l),a[o]=Math.hypot(c,l)||n}for(let e=0;e<r;e++){let t=(e+r-1)%r;o[e]=$i(i[e]-i[t])/((a[e]+a[t])/2)}return pa(o,2)}var oa=2.2,sa=.65,ca=.5,la=.25,ua=new Map;function da(e,t,n,r,i,a){let o=n-e,s=r-t,c=i-n,l=a-r,u=Math.hypot(o,s),d=Math.hypot(c,l),f=Math.hypot(i-e,a-t),p=u*d*f;return p<1e-9?0:2*(o*l-s*c)/p}function fa(e,t,n,r,i){let a=e.n,o=e.ds,s=e.px,c=e.pz,l=e.nx,u=e.nz,d=e=>(e%a+a)%a,f=aa(r,i,o),p=Math.round(160/o),m=new Uint8Array(a),h=!1;for(let e=0;e<a;e++)if(Math.abs(f[e])>.07){h=!0;for(let t=e-p;t<=e+p;t++)m[d(t)]=1}let g=[];if(ua.set(t,g),!h)return;let _=[],v=m.indexOf(0);v<0&&(v=0);for(let e=v;e<v+a;e++)if(m[d(e)]&&!m[d(e-1)]){let t=e;for(;t+1<v+a&&m[d(t+1)];)t++;_.push({a:e,b:t}),e=t}let y=e._smooth(e.kappa,2),b=new Float64Array(a),x=new Float64Array(a);for(let t=0;t<a;t++){let n=e.half[t]-oa;b[t]=Math.max(.5,Math.min(n,y[t]>1e-4?sa/y[t]:1/0)),x[t]=Math.max(.5,Math.min(n,-y[t]>1e-4?sa/-y[t]:1/0))}let S=(e,t)=>{t=Zi(t,-x[e],b[e]),n[e]=t,r[e]=s[e]+l[e]*t,i[e]=c[e]+u[e]*t};for(let e of _){let{a:t,b:a}=e,p=[];for(let e=t;e<=a;e++)p.push(n[d(e)]);let m=0;for(let e=t;e<=a;e++)m=Math.max(m,Math.abs(f[d(e)]));for(let e of[8,4,2,1]){let o=Math.round(60*Math.sqrt(e));for(let f=0;f<o;f++){for(let o=t+4;o<=a-4;o+=e){let t=d(o),a=d(o-e),f=d(o+e),p=d(o-2*e),m=d(o+2*e),h=da(r[p],i[p],r[a],i[a],r[t],i[t]),g=da(r[t],i[t],r[f],i[f],r[m],i[m]),_=Math.hypot(r[t]-r[a],i[t]-i[a]),v=Math.hypot(r[t]-r[f],i[t]-i[f]),y=(v*h+_*g)/Math.max(_+v,1e-6),b=e=>da(r[a],i[a],s[t]+e*l[t],c[t]+e*u[t],r[f],i[f])-y,x=n[t];for(let e=0;e<2;e++){let e=b(x),t=(b(x+.1)-e)/.1;if(Math.abs(t)<1e-9)break;x-=Zi(e/t,-1.5,1.5)}S(t,n[t]+Zi(ca*(x-n[t]),-.25,la))}if(e>1)for(let r=t+4;r<a-4;r+=e)for(let t=1;t<e;t++){let i=Math.min(r+e,a-4);if(r+t>i)break;S(d(r+t),n[d(r)]+(n[d(i)]-n[d(r)])*t/(i-r))}}}let h=aa(r,i,o),_=0,v=0;for(let e=t;e<=a;e++){let t=d(e);_=Math.max(_,Math.abs(h[t])),v=Math.max(v,Math.abs(n[d(e+1)]-n[d(e-1)])/(2*o))}if(_<.85*m&&v<=.7)g.push(e);else for(let e=t;e<=a;e++){let a=d(e),o=p[e-t];n[a]=o,r[a]=s[a]+l[a]*o,i[a]=c[a]+u[a]*o}}}function pa(e,t){let n=e.length,r=new Float32Array(n);for(let i=0;i<n;i++){let a=0;for(let r=-t;r<=t;r++)a+=e[(i+r+n)%n];r[i]=a/(2*t+1)}return r}var ma=2.5,ha=1.2,ga=3.3,_a=.7,va=.4,ya=[0,0,.5],ba=class{constructor(e=kt){let r=e.points,i=r.length,a=e.sections;this.def=e,this.id=e.id,this.name=e.name,this.themeId=e.theme,this.seed=e.seed??1;let o=this.pit={boxStart:-60,boxStep:16,...e.pit,limit:e.pit.speed},s=r.map(e=>new t(e[0],e[1],e[2])),c=new n(s,!0,`centripetal`),l=[];for(let e=0;e<i*80;e++){let t=e/(i*80),n=c.getPoint(t);l.push({x:n.x,y:n.y,z:n.z,f:t*i})}let u=[0];for(let e=1;e<=l.length;e++){let t=l[e-1],n=l[e%l.length];u.push(u[e-1]+Math.hypot(n.x-t.x,n.z-t.z))}let d=u[l.length],f=Math.max(16,Math.round(d/ma/16)*16);this.n=f,this.length=d,this.ds=d/f;let p=this.px=new Float32Array(f),m=this.py=new Float32Array(f),h=this.pz=new Float32Array(f),g=new Float32Array(f),_=0;for(let e=0;e<f;e++){let t=e*this.ds;for(;u[_+1]<t;)_++;let n=(t-u[_])/(u[_+1]-u[_]),r=l[_],a=l[(_+1)%l.length];p[e]=Q(r.x,a.x,n),m[e]=Q(r.y,a.y,n),h[e]=Q(r.z,a.z,n);let o=a.f;o<r.f&&(o+=i),g[e]=Q(r.f,o,n)%i}let v=this.tx=new Float32Array(f),y=this.tz=new Float32Array(f),b=this.nx=new Float32Array(f),x=this.nz=new Float32Array(f),S=this.theta=new Float32Array(f);for(let e=0;e<f;e++){let t=(e+f-1)%f,n=(e+1)%f,r=p[n]-p[t],i=h[n]-h[t],a=Math.hypot(r,i);r/=a,i/=a,v[e]=r,y[e]=i,b[e]=i,x[e]=-r,S[e]=Math.atan2(r,i)}let C=new Float32Array(f);for(let e=0;e<f;e++)C[e]=$i(S[(e+1)%f]-S[(e+f-1)%f])/(2*this.ds);this.kappa=C,this.kappaS=this._smooth(C,10),this.kappaN=this._smooth(C,3),this.half=new Float32Array(f),this.runoff=new Float32Array(f),this.section=new Uint8Array(f),this.squeeze=new Uint8Array(f);for(let e=0;e<f;e++){let t=g[e],n=Math.floor(t)%i,o=(n+1)%i,s=Qi(0,1,t-Math.floor(t));this.half[e]=Q(r[n][3],r[o][3],s),this.runoff[e]=Q(r[n][4],r[o][4],s),this.squeeze[e]=+(this.runoff[e]<5);let c=0;for(let e=0;e<a.length;e++){let n=a[e],r=n.b>i&&t<n.a?t+i:t;if(r>=n.a&&r<n.b){c=e;break}}this.section[e]=c}this.sections=a.map(e=>e.name),this.leftWall=new Float32Array(f),this.rightWall=new Float32Array(f),this.pitTaper=new Float32Array(f),this._computeRunoff();for(let e=0;e<f;e++){let t=ea(e*this.ds,this.length),n=Qi(o.entry,o.laneStart,t)*(1-Qi(o.laneEnd,o.exit,t));this.pitTaper[e]=n,this.rightWall[e]=this.half[e]+this.runR[e],this.leftWall[e]=Q(this.half[e]+this.runL[e],this.half[e]+19,n)}this.pitWall=new Float32Array(f),this.pitWallH=new Float32Array(f);let w=o.laneStart,T=o.laneStart+18,E=o.laneEnd-28,D=o.laneEnd-6,O=e=>{let t=Zi(e,0,1);return t*t*(3-2*t)};for(let e=0;e<f;e++){let t=ea(e*this.ds,this.length);if(t<w||t>D)continue;let n=1.15,r=.9;if(t<T){let e=O((t-w)/(T-w));n=Q(2.05,1.15,e),r=Q(.16,.9,e)}else if(t>E){let e=O((t-E)/(D-E));r=Q(.9,.05,e),n=Q(1.15,1.8,e)}r<.08||(this.pitWall[e]=this.half[e]+n,this.pitWallH[e]=r)}this.kerb=new Uint8Array(f),this.gravel=new Uint8Array(f);for(let e=0;e<f;e++){let t=!this.squeeze[e];this.kerb[e]=t&&Math.abs(this.kappaS[e])>.0035?1:0,this.gravel[e]=this.kerb[e]}this._computeBanking(e.banking,g,i),this._computeLine(),this._loc={i:0,s:0,d:0}}_computeRunoff(){let e=this.n,t=2.2,n=.8,r=this._smooth(this.kappa,2),i=new Float32Array(e).fill(1e4),a=new Float32Array(e).fill(1e4);for(let t=0;t<e;t++)r[t]>1e-4?i[t]=1/r[t]:r[t]<-1e-4&&(a[t]=-1/r[t]);let o=t=>{let n=new Float32Array(e);for(let r=0;r<e;r++){let i=1e4;for(let n=-9;n<=9;n++)i=Math.min(i,t[(r+n+e)%e]);n[r]=i}return n},s=o(i),c=o(a),l=new Float32Array(e),u=new Float32Array(e);for(let r=0;r<e;r++)l[r]=Zi(Math.min(this.runoff[r],s[r]-t-this.half[r]),n,this.runoff[r]),u[r]=Zi(Math.min(this.runoff[r],c[r]-t-this.half[r]),n,this.runoff[r]);this.runL=this._smooth(l,5),this.runR=this._smooth(u,5);for(let t=0;t<e;t++)this.runL[t]=Math.min(this.runL[t],this.runoff[t]),this.runR[t]=Math.min(this.runR[t],this.runoff[t])}_computeBanking(e,t,n){if(this.bank=this.bankTan=null,!e?.length)return;let r=this.n;this.bank=new Float32Array(r),this.bankTan=new Float32Array(r);for(let i of e){let e=-1,a=-1;for(let o=0;o<r;o++)t[o]>=i.a&&t[o]<Math.min(i.b,n)&&(e<0&&(e=o),a=o);for(let t=e;t>=0&&t<=a;t++){let n=Qi(0,i.ramp,(t-e)*this.ds)*Qi(0,i.ramp,(a-t)*this.ds);this.bank[t]=i.deg*Math.PI/180*n,this.bankTan[t]=Math.tan(this.bank[t])}}}liftAt(e,t){let n=this.bankTan?this.bankTan[e]:0;if(n===0)return 0;let r=n>0?t:-t,i=this.half[e];if(r<=-i)return 0;let a=(n>0?this.leftWall[e]:this.rightWall[e])+ha;return Math.abs(n)*(Math.min(r,a)+i)*(r>a?Math.max(0,1-(r-a)/ga):1)}liftS(e,t){if(!this.bankTan)return 0;let n=this._idx(e),r=n[0],i=n[1],a=n[2];return Q(this.liftAt(r,t),this.liftAt(i,t),a)}surfaceY(e,t=0){return this.yAt(e)+this.liftS(e,t)}bankGripAt(e,t){let n=this.bankTan?this.bankTan[e]:0;if(n===0)return 1;let r=(n>0?t:-t)/this.half[e];return r<-1.15?1:1+Math.abs(n)*(_a+va*Zi(r,0,1))}runAt(e,t){return t>=0?this.runL[e]:this.runR[e]}_smooth(e,t){let n=this.n,r=new Float32Array(n);for(let i=0;i<n;i++){let a=0;for(let r=-t;r<=t;r++)a+=e[(i+r+n)%n];r[i]=a/(2*t+1)}return r}_computeLine(){let e=ia(this);this.line=e.d,this.lineK=e.kappa}sectionName(e){return this.sections[this.section[e]]}locate(e,t,n,r=this._loc,i=40){let a=this.n,o=this.px,s=this.pz,c=0xde0b6b3a7640000,l=n,u=i<0?0:-i,d=i<0?a-1:i;for(let r=u;r<=d;r++){let i=(n+r+a)%a,u=e-o[i],d=t-s[i],f=u*u+d*d;f<c&&(c=f,l=i)}let f=e-o[l],p=t-s[l];return r.i=l,r.s=((l*this.ds+f*this.tx[l]+p*this.tz[l])%this.length+this.length)%this.length,r.d=f*this.nx[l]+p*this.nz[l],r}locateGlobal(e,t,n=this._loc){return this.locate(e,t,0,n,-1)}_idx(e){e=(e%this.length+this.length)%this.length;let t=e/this.ds,n=Math.floor(t)%this.n;return ya[0]=n,ya[1]=(n+1)%this.n,ya[2]=t-Math.floor(t),ya}_lerpAt(e,t){let n=this._idx(t);return Q(e[n[0]],e[n[1]],n[2])}yAt(e){return this._lerpAt(this.py,e)}bankAt(e){return this.bank?this._lerpAt(this.bank,e):0}slopeAt(e){return(this.yAt(e+3)-this.yAt(e-3))/6}halfAt(e){return this._lerpAt(this.half,e)}thetaAt(e){let t=this._idx(e),n=t[0],r=t[1],i=t[2];return this.theta[n]+$i(this.theta[r]-this.theta[n])*i}lineAt(e){return this._lerpAt(this.line,e)}lineKappaAt(e){return this._lerpAt(this.lineK,e)}kappaAt(e){return this._lerpAt(this.kappa,e)}at(e,n=0,r=new t){let i=this._idx(e),a=i[0],o=i[1],s=i[2],c=Q(this.nx[a],this.nx[o],s),l=Q(this.nz[a],this.nz[o],s),u=Math.hypot(c,l)||1,d=this.bankTan?Q(this.liftAt(a,n),this.liftAt(o,n),s):0;return r.set(Q(this.px[a],this.px[o],s)+c/u*n,Q(this.py[a],this.py[o],s)+d,Q(this.pz[a],this.pz[o],s)+l/u*n),r}surfaceAt(e,t){let n=Math.abs(t),r=this.half[e],i=this.pitTaper[e];return t>0&&i>.02&&n<=r+16*i?n<=r?`asphalt`:`pit`:n<=r||this.squeeze[e]&&n<=r+this.runAt(e,t)+.05?`asphalt`:this.kerb[e]&&n<=r+1.4?`kerb`:this.gravel[e]&&n<=r+this.runAt(e,t)+.5?`gravel`:`grass`}clearance(e,t){let n=this.n,r=1e9;for(let i=0;i<n;i++){let n=e-this.px[i],a=t-this.pz[i],o=n*this.nx[i]+a*this.nz[i]>=0?this.leftWall[i]:this.rightWall[i],s=Math.hypot(n,a)-o;s<r&&(r=s)}return r}laneD(e){return this.half[e]+4.5}boxD(e){return this.half[e]+11.5}boxU(e){return this.pit.boxStart+e*this.pit.boxStep}},xa=[{name:`Ember Works`,tag:`EMB`,c1:15222570,c2:16765514},{name:`Tidewater Speed`,tag:`TDW`,c1:1937361,c2:16777215},{name:`Quartz Engineering`,tag:`QRZ`,c1:11036912,c2:2763328},{name:`Halcyon Motorsport`,tag:`HLC`,c1:15909424,c2:2236962},{name:`Nimbus Racing`,tag:`NMB`,c1:15263984,c2:3368652},{name:`Copperhead Works`,tag:`CPR`,c1:13201966,c2:1776411},{name:`Zephyr Dynamics`,tag:`ZPH`,c1:3720330,c2:15790320},{name:`Obsidian Racing`,tag:`OBS`,c1:2763318,c2:15747724},{name:`Lumen Speed Co.`,tag:`LMN`,c1:15755936,c2:16773792},{name:`Verdant Works`,tag:`VRD`,c1:3050301,c2:12576842}],Sa=[16751135,15218319,1487784,16765471,8015044,16183266],Ca=[16747530,16754703,16083456,16761372];function wa(e){let t=[];if(!e.bank)return t;for(let n=0,r=-1;n<=e.n;n++){let i=n<e.n&&Math.abs(e.bank[n])>.02;i&&r<0&&(r=n),!i&&r>=0&&(t.push([r,n-1]),r=-1)}return t}function Ta(e){let{T:n,S:r,group:i,keep:a,std:o,addMesh:s,stand:l,sectorize:d}=e,f=n.n,p=Fe((n.seed??7)*41+3),h=(e,t)=>t>0?n.leftWall[e]:n.rightWall[e];for(let[e,t]of wa(n)){let r=n.bank[e+t>>1]>0?1:-1;for(let[i,a,o,s]of[[r,27,24,6],[-r,56,20,4]])for(let c=e*n.ds+8;c<=t*n.ds-4;c+=a){let e=Math.floor(c/n.ds)%f;for(let t of i===r?[6.5,9,13,19]:[6.5,9]){let a=i*(h(e,i)+t),u=i===r?n.yAt(c)+n.liftAt(e,i*h(e,i))*.78:null;if(l(c,a,o,s,i,u))break}}}{let e=[];for(let t=0;t<f;t++)for(let r of[1,-1]){if(r>0&&n.pitTaper[t]>.02)continue;let i=!!n.bank&&n.bank[t]*r>.02;if(!((r>0?n.runL[t]:n.runR[t])<4||!i&&(t+(r>0?9:0))%34>=15))for(let a=0,o=i?11:6;a<o;a++){let a=(p()-.5)*n.ds,o=p(),s=r*(h(t,r)-.25-o*(i?2.1:1.4)),c=.55+(1-o)*.55+p()*.25;e.push([n.px[t]+n.nx[t]*s+n.tx[t]*a,n.py[t]+n.liftAt(t,s)+.05+(1-o)*.28,n.pz[t]+n.nz[t]*s+n.tz[t]*a,c,Math.floor(p()*Ca.length)])}}let r=a(new Ce(.34,0).scale(1,.72,1)),s=new Ie,c=new x,l=new t,u=new t,m=new t(0,1,0),g=new j,_=a(o({roughness:.95,emissive:5907456}));for(let t of d(e,220,120,e=>[e[0],e[2]])){let e=new tt(r,_,t.length);t.forEach(([t,n,r,i,a],o)=>{e.setMatrixAt(o,s.compose(l.set(t,n,r),c.setFromAxisAngle(m,o),u.setScalar(i))),e.setColorAt(o,g.setHex(Ca[a]))}),e.name=`marigolds`,e.computeBoundingSphere(),e.receiveShadow=!0,i.add(e)}}{let e=new ot,t=[38,96,205,290];for(let e=n.length*.27;e<n.length*.56;e+=85)t.push(e);for(let[e,r]of wa(n))t.push(e*n.ds-12,r*n.ds+14);t.push(n.length-150,n.length-60);for(let r of t){let t=Math.floor((r%n.length+n.length)%n.length/n.ds)%f;if(n.bank&&Math.abs(n.bank[t])>.06)continue;let i=n.leftWall[t]+(n.pitTaper[t]>.02?-.4:.9),a=-(n.rightWall[t]+.9),o=n.at(r,i),s=n.at(r,a),c=n.yAt(r)+Math.max(o.y,s.y)-n.yAt(r)+11;for(let r of[o,s])e.box(r.x,(r.y-1+c)/2,r.z,.28,c-r.y+1,.28,n.theta[t],6965814);for(let[r,l]of[[0,1.7],[.9,2.4]]){let u=Math.max(10,Math.round((i-a)/1.15)),d=e=>[o.x+(s.x-o.x)*e+n.tx[t]*r,c-.1-r*.5-l*4*e*(1-e),o.z+(s.z-o.z)*e+n.tz[t]*r];for(let t=0;t<u;t++){let n=d(t/u),i=d((t+1)/u),a=d((t+.5)/u);e.quad(n,i,[i[0],i[1]-.07,i[2]],[n[0],n[1]-.07,n[2]],4864560),e.quad(d((t+.12)/u),d((t+.88)/u),[d((t+.88)/u)[0],a[1]-.95,d((t+.88)/u)[2]],[d((t+.12)/u)[0],a[1]-.95,d((t+.12)/u)[2]],Sa[(t+(r?3:0))%Sa.length])}}}s(e,a(new _t({vertexColors:!0,side:2,color:14209224})),`bunting`)}let g=[];{let e=0,t=0;for(let r=0;r<f;r++)e+=n.px[r],t+=n.pz[r];e/=f,t/=f;let r=[[.9,-7.2],[3.6,-4.8],[5.9,-1.2],[6.4,1.6],[5.5,4.4],[3.4,6.3],[.05,7.1]].map(([e,t])=>new F(e,t)),s=a(o({vertexColors:!0,roughness:.75,side:2}));[[560,-20,46,1.5],[330,230,52,1],[-60,120,48,.9],[-380,330,42,1.4],[-520,-40,60,1.3],[60,-190,55,.95],[520,260,82,1.2],[-160,450,66,1.15]].forEach(([o,c,l,d],f)=>{let p=new ke(r,16).toNonIndexed(),m=p.attributes.position,h=new Float32Array(m.count*3),_=J(Sa[f%Sa.length]),v=J(Sa[(f+2)%Sa.length]),y=J(16773848);for(let e=0;e<m.count;e+=3){let t=(m.getX(e)+m.getX(e+1)+m.getX(e+2))/3,n=(m.getY(e)+m.getY(e+1)+m.getY(e+2))/3,r=(m.getZ(e)+m.getZ(e+1)+m.getZ(e+2))/3,i=Math.floor((Math.atan2(r,t)/(Math.PI*2)+.5)*16)%2,a=n>-1.2&&n<1.6?y:i?_:v;for(let t=0;t<3;t++)h.set([a.r,a.g,a.b],(e+t)*3)}p.setAttribute(`color`,new u(h,3)),p.deleteAttribute(`uv`),p.computeVertexNormals();let b=[p,H(new le(2.1,1.5,2.1),0,-10.4,0,8015920)];for(let[e,t]of[[-.8,-.8],[-.8,.8],[.8,-.8],[.8,.8]])b.push(H(new le(.1,2.7,.1),e,-8.4,t,4863012));for(let e of b)e.attributes.uv&&e.deleteAttribute(`uv`);let x=new B(a(xt(b)),s);b.forEach(e=>e.dispose()),x.position.set(e+o,n.py[0]+l,t+c),x.scale.setScalar(d),x.name=`balloon`,i.add(x),g.push({mesh:x,y:x.position.y,ph:f*1.7})})}let _=[];{let e=[[0,260]];for(let[t,r]of wa(n))for(let i=t;i<=r;i+=24)e.push([i*n.ds,150]);let t=[],r=[];for(let[i,a]of e)for(let e=0;e<a;e++){let e=n.at(i+(p()-.5)*70,(p()-.5)*38),a=J(Sa[Math.floor(p()*Sa.length)]),o=p()*18;_.push({x:e.x,base:e.y+6,z:e.z,h:o,ph:p()*6.28,v:.9+p()}),t.push(e.x,e.y+6+o,e.z),r.push(a.r,a.g,a.b)}let o=a(new c);o.setAttribute(`position`,new R(t,3)),o.setAttribute(`color`,new R(r,3));let s=new ne(o,a(new m({size:.22,vertexColors:!0})));s.name=`confetti`,s.frustumCulled=!1,s.userData.noAO=!0,i.add(s),_.attr=o.attributes.position}return{update(e){for(let t of g)t.mesh.position.y=t.y+Math.sin(e*.35+t.ph)*2.2,t.mesh.rotation.y=e*.03+t.ph;let t=_.attr.array;for(let n=0;n<_.length;n++){let r=_[n],i=((r.h-e*r.v)%18+18)%18;t[n*3]=r.x+Math.sin(e*1.3+r.ph)*.7,t[n*3+1]=r.base+i,t[n*3+2]=r.z+Math.cos(e*1.1+r.ph)*.7}_.attr.needsUpdate=!0}}}function Ea(e,t,n,r){let i=new j,a=(e,t)=>(i.setHex(e).lerp(r,t),[i.r,i.g,i.b]);[[1010,.26,[[.45,.42,250],[2.25,.3,190],[3.75,.5,280],[5.3,.28,165]],40,5914502,7229084],[880,.22,[[1.35,.24,105],[4.7,.3,120]],46,6440574,8149646],[780,.3,[],40,6968384,8812106]].forEach(([r,i,o,s,c,l],u)=>{let d=e=>{let t=s*(.62+.2*Math.sin(e*7+u*2)+.12*Math.sin(e*17+u)+.06*Math.sin(e*41));for(let[n,r,i]of o){let a=Math.abs(Math.atan2(Math.sin(e-n),Math.cos(e-n)))/r;a<1&&(t=Math.max(t,i*Math.min(.9,(1-a)**1.35+.015*Math.sin(e*90))/.9))}return t};for(let o=0;o<360;o++){let s=o/360*Math.PI*2,u=(o+1)/360*Math.PI*2,f=(i,o,s,c)=>e(t+Math.cos(i)*r,o,n+Math.sin(i)*r,a(s,Zi(c,0,1))),p=e=>[-45,e*.35,Math.min(e,Math.max(e*.86,190)),e],m=p(d(s)),h=p(d(u));for(let e=0;e<3;e++){let t=(e,t)=>t===3&&e>205?[15260912,i*.7]:t>=2?[l,i*.85]:[c,t===0?i+.32:i+.08],n=(e,n,r)=>{let[i,a]=t(n,r);f(e,n,i,a)};n(s,m[e],e),n(u,h[e],e),n(u,h[e+1],e+1),n(s,m[e],e),n(u,h[e+1],e+1),n(s,m[e+1],e+1)}}})}var Da=256,Oa=128,ka=3,Aa=(e,t)=>[(e*Oa+ka)/Da,(t*Oa+ka)/Da,((e+1)*Oa-ka)/Da,((t+1)*Oa-ka)/Da],ja={LEAF:Aa(0,0),BOUGH:Aa(1,0),FROND:Aa(0,1),TUFT:Aa(1,1)},Ma={LEAF:[.5*Oa/Da,.5*Oa/Da],BOUGH:[1.5*Oa/Da,.4*Oa/Da]},Na=null,Pa=null;function Fa(){let e=new Float32Array(Da*Da).fill(.72),t=new Float32Array(Da*Da),n=new Float32Array(Da*Da),r=new Float32Array(Da*Da),i=0,a=0,o=(e,t)=>({ox:e*Oa,oy:t*Oa}),s=(o,s,c,l,u)=>{if(s<ka||c<ka||s>=125||c>=125||l<=0)return;let d=(o.oy+c)*Da+o.ox+s;l>=t[d]?(e[d]=u,n[d]=i,r[d]=a):(e[d]=e[d]+(u-e[d])*l,n[d]+=(i-n[d])*l,r[d]+=(a-r[d])*l),t[d]=Math.max(t[d],l)},c=(e,t,n,r,i,a,o)=>{let c=t*Oa,l=n*Oa,u=r*Oa,d=i*Oa,f=Math.max(u,d)+1.5,p=Math.cos(a),m=Math.sin(a);for(let t=Math.floor(l-f);t<=Math.ceil(l+f);t++)for(let n=Math.floor(c-f);n<=Math.ceil(c+f);n++){let r=n+.5-c,i=t+.5-l,a=(r*p+i*m)/u,f=(-r*m+i*p)/d,h=(Math.sqrt(a*a+f*f)-1)*Math.min(u,d);s(e,n,t,Math.min(1,Math.max(0,.5-h)),o)}},l=(e,t,n,r,i,a,o,c)=>{let l=t*Oa,u=n*Oa,d=r*Oa,f=i*Oa,p=Math.max(a,o)*Oa/2+1.5,m=d-l,h=f-u,g=Math.max(1e-6,m*m+h*h);for(let t=Math.floor(Math.min(u,f)-p);t<=Math.ceil(Math.max(u,f)+p);t++)for(let n=Math.floor(Math.min(l,d)-p);n<=Math.ceil(Math.max(l,d)+p);n++){let r=n+.5-l,i=t+.5-u,d=Math.min(1,Math.max(0,(r*m+i*h)/g)),f=r-m*d,p=i-h*d,_=(a+(o-a)*d)*Oa/2;s(e,n,t,Math.min(1,Math.max(0,_+.5-Math.sqrt(f*f+p*p))),c)}},u=Fe(4242);{let e=o(0,0);for(let t=0;t<80;t++){let t=u()*Math.PI*2,n=.37*Math.sqrt(u());i=Math.cos(t)*n*1.1,a=Math.sin(t)*n*1.1,c(e,.5+Math.cos(t)*n,.5+Math.sin(t)*n,.07,.042,u()*Math.PI,.4+.1*u())}let t=[[0,0,.17]];for(let e=0;e<4;e++){let n=.6+e*Math.PI/2+(u()-.5)*.5;t.push([Math.cos(n)*.19,Math.sin(n)*.19,.14+.03*u()])}for(let e=0;e<8;e++){let n=e*Math.PI/4+(u()-.5)*.4,r=.31+.05*u();t.push([Math.cos(n)*r,Math.sin(n)*r,.11+.035*u()])}t.sort((e,t)=>e[1]-t[1]);for(let[n,r,o]of t){let t=[];for(let e=0;e<20;e++){let e=u()*Math.PI*2,n=o*Math.sqrt(u());t.push([Math.cos(e)*n,Math.sin(e)*n])}t.sort((e,t)=>e[1]-t[1]);for(let[s,l]of t)i=Math.max(-.9,Math.min(.9,.8*s/o+.7*n/.42)),a=Math.max(-.9,Math.min(.9,.8*l/o+.7*r/.42)),c(e,.5+n+s,.5+r+l,.066,.038,u()*Math.PI,Math.min(1,.74+.24*l/o+.1*(u()-.5)))}i=a=0,c(e,.5,.5,.045,.045,0,.74)}{let e=o(1,0),t=55*Math.PI/180,r=(n,r,i,a,o,s,c,d,f)=>{for(let p=s;p<=c;p+=d){let d=n+Math.cos(i)*p,m=r+Math.sin(i)*p,h=(p-s)/Math.max(1e-6,c-s),g=a+(o-a)*h;for(let n of[-1,1]){let r=i+n*t;l(e,d,m,d+Math.cos(r)*g,m+Math.sin(r)*g,.026,.012,f+.25*u()+.1*h)}}};for(let t=0;t<6;t++){let n=.1+t*.13,i=t%2?1:-1,a=Math.PI/2+i*(.75+.15*u()),o=.36*(1-n)+.1,s=.5+Math.cos(a)*o,c=.03+n+Math.sin(a)*o;r(.5,.03+n,a,.24*(1-n)+.07,.04,.03,o,.02,.55),l(e,.5,.03+n,s,c,.016,.008,.45)}r(.5,.03,Math.PI/2,.52,.05,0,.92,.014,.62),l(e,.5,.03,.5,.95,.03,.012,.45),c(e,.5,.4,.045,.045,0,.6);for(let t=0;t<Oa;t++)for(let r=0;r<Oa;r++){let i=(e.oy+t)*Da+e.ox+r;n[i]=Math.max(-.7,Math.min(.7,(r+.5-Oa/2)/(Oa*.3)))*(Math.hypot(r+.5-Oa/2,t+.5-.4*Oa)<.06*Oa?0:1)}}{let e=o(0,1),t=65*Math.PI/180;for(let n=.04;n<.97;n+=.03){let r=.5*Math.sin(Math.PI*n)+.02;for(let i of[-1,1]){let a=Math.PI/2+i*t,o=r*(.85+.15*u());c(e,.5+Math.cos(a)*o/2,n+Math.sin(a)*o/2,o/2,.016,a,.6+.35*u())}}l(e,.5,.02,.5,.98,.028,.008,.55)}{let e=o(1,1);for(let t=0;t<14;t++){let n=Math.PI/2+(t/13*2-1)*(35*Math.PI/180)+(u()-.5)*.1,r=.6+.4*u(),i=(n-Math.PI/2)*.35,a=.5+Math.cos(n)*r*.5,o=.03+Math.sin(n)*r*.5,s=.5+Math.cos(n+i)*r,c=.03+Math.sin(n+i)*r,d=.6+.35*u();l(e,.5+(u()-.5)*.12,.03,a,o,.12,.078,d),l(e,a,o,s,c,.078,.006,d+.05)}}return{shade:e,alpha:t,nx:n,ny:r,size:Da,cell:Oa,margin:ka}}function Ia(){if(Na)return Na;let{shade:e,alpha:t}=Fa(),n=new Uint8Array(Da*Da*4);for(let r=0;r<Da*Da;r++){let i=Math.round(Math.min(1,Math.max(0,e[r]))*255);n[r*4]=i,n[r*4+1]=i,n[r*4+2]=i,n[r*4+3]=Math.round(t[r]*255)}return Na=new g(n,Da,Da),Na.colorSpace=Be,Na.generateMipmaps=!0,Na.minFilter=je,Na.magFilter=ht,Na.anisotropy=4,Na.wrapS=Na.wrapT=O,Na.needsUpdate=!0,Na}function La(){if(Pa)return Pa;let{nx:e,ny:t}=Fa(),n=new Uint8Array(Da*Da*4);for(let r=0;r<Da*Da;r++)n[r*4]=Math.round((e[r]*.5+.5)*255),n[r*4+1]=Math.round((t[r]*.5+.5)*255),n[r*4+2]=255,n[r*4+3]=255;return Pa=new g(n,Da,Da),Pa.generateMipmaps=!0,Pa.minFilter=je,Pa.magFilter=ht,Pa.wrapS=Pa.wrapT=O,Pa.needsUpdate=!0,Pa}function Ra(e,t=0){let n=e.onBeforeCompile,r=e.customProgramCacheKey;return e.side=2,e.userData.cardSided=t,e.onBeforeCompile=(r,i)=>{n.call(e,r,i),r.fragmentShader=`#undef DOUBLE_SIDED
`+r.fragmentShader,t&&(r.uniforms.tLeafN={value:La()},r.fragmentShader=r.fragmentShader.replace(`#include <common>`,`#include <common>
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
      #endif`))},e.customProgramCacheKey=()=>r.call(e)+`cards`+t,e}var $=t,za=new $(0,1,0),Ba=()=>({p:[],n:[],uv:[],c:[]}),Va=(e,t)=>new $().subVectors(e,t).add(new $(0,.3,0)).normalize();function Ha(e,t,n,r,i,a,o,s,c){let l=Array.isArray(c)?c[0]:c,u=Array.isArray(c)?c[1]:c,d=n.x*i/2,f=n.y*i/2,p=n.z*i/2,m=r.x*a/2,h=r.y*a/2,g=r.z*a/2,_=[[t.x-d-m,t.y-f-h,t.z-p-g,o[0],o[1],l],[t.x+d-m,t.y+f-h,t.z+p-g,o[2],o[1],l],[t.x+d+m,t.y+f+h,t.z+p+g,o[2],o[3],u],[t.x-d+m,t.y-f+h,t.z-p+g,o[0],o[3],u]];for(let t of[0,1,2,0,2,3]){let n=_[t];e.p.push(n[0],n[1],n[2]),e.n.push(s.x,s.y,s.z),e.uv.push(n[3],n[4]),e.c.push(n[5],n[5],n[5])}}function Ua(e,t,n){let r=t.attributes.position,i=t.attributes.normal,a=t.attributes.color;for(let t=0;t<r.count;t++)e.p.push(r.getX(t),r.getY(t),r.getZ(t)),e.n.push(i.getX(t),i.getY(t),i.getZ(t)),e.uv.push(n[0],n[1]),e.c.push(a.getX(t),a.getY(t),a.getZ(t))}function Wa(e,t=!0){let n=new c;return n.setAttribute(`position`,new R(e.p,3)),n.setAttribute(`normal`,new R(e.n,3)),t&&n.setAttribute(`uv`,new R(e.uv,2)),n.setAttribute(`color`,new R(e.c,3)),n}function Ga(e=!0){let t=Ba();for(let e=0;e<3;e++)t.p.push(0,.01,0),t.n.push(0,1,0),t.uv.push(.25,.25),t.c.push(1,1,1);return Wa(t,e)}function Ka(e,t){let n=e.index?e.toNonIndexed():e;n.attributes.uv&&n.deleteAttribute(`uv`);let r=n.attributes.position,i=new Float32Array(r.count*3);for(let e=0;e<r.count;e++){let n=t(r.getX(e),r.getY(e),r.getZ(e),e);i[e*3]=n,i[e*3+1]=n,i[e*3+2]=n}return n.setAttribute(`color`,new u(i,3)),n}function qa(e,t,n=()=>1,r=()=>1){let i=[],a=[],o=[];e.forEach((e,o)=>{for(let s=0;s<=t;s++){let c=s/t*Math.PI*2;i.push((e.x||0)+Math.cos(c)*e.r,e.y,(e.z||0)+Math.sin(c)*e.r);let l=n(o)*r(s%t);a.push(l,l,l)}});let s=t+1;for(let n=0;n<e.length-1;n++)for(let r=0;r<t;r++){let t=n*s+r,i=t+1,a=t+s,c=a+1;e[n+1].r===0?o.push(t,a,i):o.push(t,a,i,i,a,c)}let l=new c;return l.setAttribute(`position`,new R(i,3)),l.setAttribute(`color`,new R(a,3)),l.setIndex(o),l.computeVertexNormals(),l.toNonIndexed()}function Ja(e,t,n,r,i,a){let o=qa([{r:n,y:0},{r,y:1}],i,e=>e?a[1]:a[0]),s=new $().subVectors(t,e),c=s.length();return o.scale(1,c,1),o.applyQuaternion(new x().setFromUnitVectors(za,s.normalize())),o.translate(e.x,e.y,e.z),o}var Ya=e=>xt(e),Xa=(e,t,n)=>{let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)};function Za(e,t,n,r=null,i=.08,a=0){for(let o=0;o<e.p.length;o+=3){let s=e.p[o],c=e.p[o+1],l=e.p[o+2],u=t(s,c,l);if(a){let n=Math.floor(o/18)*18,r=0,i=0,s=0;for(let t=n;t<n+18;t+=3)r+=e.p[t],i+=e.p[t+1],s+=e.p[t+2];u=u*(1-a)+t(r/6,i/6,s/6)*a}let d=1-n+(n+i)*Xa(.15,1,u);r&&(d*=1-r.amt*Xa(r.from,r.to,c)),e.c[o]*=d,e.c[o+1]*=d,e.c[o+2]*=d}return e}function Qa(e,t){let n=Math.abs(e.y)>.95?new $(1,0,0):za,r=new $().crossVectors(n,e).normalize(),i=new $().crossVectors(e,r).normalize(),a=Math.cos(t),o=Math.sin(t);return[r.clone().multiplyScalar(a).addScaledVector(i,o),i.clone().multiplyScalar(a).addScaledVector(r,-o)]}var $a=(e,t=0)=>{let n=e.attributes.position;for(let e=0;e<n.count;e++)n.getY(e)<t&&n.setY(e,t);return e},eo=(e,t)=>{let n=1-2*(e+.5)/t,r=Math.sqrt(1-n*n),i=e*2.399963;return new $(Math.cos(i)*r,n,Math.sin(i)*r)};function to(e,t,n,r,i,a,o=0){let s=new Ce(1,o),c=s.attributes.position,l=new Float32Array(c.count*3),d=new Float32Array(c.count*3),f=new $;for(let o=0;o<c.count;o++){let s=c.getX(o),u=c.getY(o),p=c.getZ(o),m=.82+.36*wt(s*1.7+r,p*1.7+u*1.3+r*.7),h=e.x+s*m*t,g=e.y+u*m*t*n,_=e.z+p*m*t;c.setXYZ(o,h,g,_),f.set(h-i.x,g-i.y,_-i.z).normalize().multiplyScalar(.5).add(new $(s,u+.2,p)).normalize(),l[o*3]=f.x,l[o*3+1]=f.y,l[o*3+2]=f.z;let v=a(h,g,_);d[o*3]=v,d[o*3+1]=v,d[o*3+2]=v}return s.deleteAttribute(`uv`),s.setAttribute(`normal`,new u(l,3)),s.setAttribute(`color`,new u(d,3)),s.index?s.toNonIndexed():s}function no(e,{h:t=7.4,r:n=2.5,squash:r=.85,shade:i=1,cards:a=26}={}){let o=Fe(e*7919+13),s=n*r,c=t-s,l=new $(0,c,0),u=Math.min(1.25,Math.max(.7,r)),d=t*.45,f=.16+n*.06,p={c:new $((o()-.5)*n*.2,0,(o()-.5)*n*.2),r:n*(.58+.08*o())};p.c.y=t-p.r*u*.98;let m=[p],h=o()*Math.PI*2;for(let e=0;e<4;e++){let t=h+e*Math.PI/2+(o()-.5)*.6,r=n*(.42+.14*o());m.push({c:new $(Math.cos(t)*r,c+s*(-.42+.4*o()),Math.sin(t)*r),r:n*(.46+.16*o())})}let g=[qa([{r:f*1.35,y:0},{r:f,y:d*.5},{r:f*.7,y:d}],6,e=>.8+e*.1)],_=2+Math.floor(o()*2);for(let e=0;e<_;e++){let t=m[1+e],n=d*(.7+.25*o());g.push(Ja(new $(0,n,0),new $(t.c.x*.8,t.c.y-t.r*u*.3,t.c.z*.8),f*.55,f*.25,4,[.85,.95]))}let v=Ya(g),y=(e,t,r)=>Math.hypot(e/(n*1.08),(t-c)/s,r/(n*1.08)),b=Ya(m.map((t,n)=>to(t.c,t.r*.8,u,e+n*3.1,l,(e,t,r)=>{let a=0;return m.forEach((i,o)=>{o!==n&&(a=Math.max(a,1-Math.hypot(e-i.c.x,(t-i.c.y)/u,r-i.c.z)/i.r))}),i*(.4+.26*Math.min(1,Math.max(0,(t-c+s)/(2*s))))*(.72+.28*Xa(.25,.95,y(e,t,r)))*(1-.3*Xa(.1,.5,a))}))),x=Ba(),S=Math.round(a*1.7),C=Math.ceil((S-3)/m.length);m.forEach((e,t)=>{let n=t?new $(-e.c.x,0,-e.c.z).normalize():new $(0,-1,0),r=o()*Math.PI*2,a=Math.round(C/(t?.62:.72)),d=0;for(let f=0;f<a&&d<C;f++){let p=eo(f,a).applyAxisAngle(za,r);if(p.y<(t?-.55:-.3)||t&&p.dot(n)>.5)continue;d++;let m=new $(e.c.x+p.x*e.r*.8,e.c.y+p.y*e.r*.8*u,e.c.z+p.z*e.r*.8).add(new $(o()-.5,o()-.5,o()-.5).multiplyScalar(e.r*.16)),[h,g]=Qa(new $(p.x,p.y*.55,p.z).add(new $(o()-.5,(o()-.5)*.5,o()-.5).multiplyScalar(1)).normalize(),(o()-.5)*.9),_=e.r*(.74+.34*o()),v=i*(.76+.3*Math.min(1,Math.max(0,(m.y-c+s)/(2*s))))*(.92+.16*o()),y=p.clone().multiplyScalar(.6).add(new $().subVectors(m,l).normalize().multiplyScalar(.4)).add(new $(0,.25,0)).normalize();Ha(x,m,h,g,_,_,ja.LEAF,y,[v*.88,v*1.06])}});for(let e=0;e<3;e++){let t=e*Math.PI/3+o()*.3,[r,a]=Qa(new $(Math.cos(t),(o()-.5)*.4,Math.sin(t)).normalize(),(o()-.5)*.6),d=new $((o()-.5)*n*.3,c+(o()-.2)*s*.4,(o()-.5)*n*.3);Ha(x,d,r,a,n*1.5,n*1.5*u,ja.LEAF,Va(d,l).lerp(za,.3).normalize(),i*.8)}return Za(x,y,.42,{amt:.18,from:c,to:c-s},.1,.5),{cards:$a(Wa(x),.02),core:b,trunk:v,snow:null,species:`broadleaf`,dims:{h:t,r:n,squash:r,seed:e}}}function ro(e,{h:t=7.6,r:n=2.2,droop:r=.35,shade:i=1,snow:a=!1}={}){let o=Fe(e*104729+7),s=new $(0,t*.45,0),c=qa([{r:.32,y:0},{r:.22,y:t*.3}],5,e=>.8+e*.15),l=n*.55,u=t*.15,d=Ka(qa([{r:.001,y:u},{r:l,y:u+.05},{r:l*.5,y:u+(t-u)*.52},{r:0,y:t*.97}],6),(e,n)=>.5*i*(.85+.3*(n-u)/(t-u))),f=Ba(),p=Ba(),[m,h,g,_]=ja.BOUGH,v=h+(_-h)*.52;for(let e=0;e<7;e++){let c=e/6,l=u+.3+(t*.88-u-.3)*c**.94,d=n*(1-.82*c)*(.9+.2*o()),y=Math.round(5-2*c),b=o()*Math.PI*2;for(let t=0;t<y;t++){let n=b+Math.PI*2/y*t+(o()-.5)*.3,u=r*(.75+.5*o()),x=e=>new $(Math.cos(n)*Math.cos(e),-Math.sin(e),Math.sin(n)*Math.cos(e)),S=new $(-Math.sin(n),0,Math.cos(n)),C=(t%2?1:-1)*(.75+.35*o()),w=d*1.25*(.9+.2*o()),T=w*1,E=new $(0,l+(o()-.5)*.25,0),D=i*(.8+.3*c)*(.92+.16*o()),O=(t,n,r,i,o,c,l)=>{let u=new $().crossVectors(S,n).normalize(),d=S.clone().multiplyScalar(Math.cos(C)).addScaledVector(u,Math.sin(C)).normalize(),m=t.clone().addScaledVector(n,r*.5),h=Va(m,s);if(Ha(f,m,d,n,i,r,o,h,[c,l]),a&&e>=3){let e=new $().crossVectors(d,n).normalize();e.y<0&&e.negate(),Ha(p,m.clone().addScaledVector(e,.06).addScaledVector(n,-r*.04),d,n,i*.8,r*.85,o,h.clone().lerp(za,.5).normalize(),1)}};if(e<3){let e=x(u*.55),t=x(u*1.7+.12),n=w*.52,r=w*.52;O(E,e,n,T,[m,h,g,v],D*.85,D*.95),O(E.clone().addScaledVector(e,n),t,r,T,[m,v,g,_],D*.95,D*1.05)}else O(E,x(u),w,T,ja.BOUGH,D*.85,D*1.05)}}let y=t*.2,b=n*.45,x=o()*Math.PI;for(let e=0;e<2;e++){let n=x+e*Math.PI/2,r=new $(Math.cos(n),0,Math.sin(n));Ha(f,new $(0,t-y/2-.05,0),r,za,b,y,ja.BOUGH,new $(0,1,0),[i*.95,i*1.05])}return Za(f,(e,r,i)=>Math.hypot(e,i)/Math.max(.35,n*(1-.85*Math.min(1,Math.max(0,(r-u)/(t-u))))),.4,null,.22),{cards:$a(Wa(f),.02),core:d,trunk:c,snow:a?$a(Wa(p),.02):null,species:`conifer`,dims:{h:t,r:n,droop:r,seed:e}}}function io(e,{h:t=8,bend:n=.9,fronds:r=10}={}){let i=Fe(e*6007+3),a=i()*Math.PI*2,o=Math.cos(a)*n,s=Math.sin(a)*n,c=[];for(let e=0;e<=6;e++){let n=e/6;c.push({r:.4-.18*n,y:n*t,x:o*n*n,z:s*n*n})}let l=qa(c,6,e=>e%2?.82:1.02),u=new $(o,t,s),d=Ya([l,Ka(qa([{r:.3,y:t-.2,x:o,z:s},{r:.42,y:t+.15,x:o,z:s},{r:0,y:t+.55,x:o,z:s}],6),()=>.7)]),f=Ba(),[p,m,h,g]=ja.FROND,_=(m+g)/2;for(let e=0;e<r;e++){let t=e/r*Math.PI*2+(i()-.5)*.4,n=.35-i()*.5,a=1.7+i()*.5,o=1.1+i()*.3,s=new $(Math.cos(t),0,Math.sin(t)),c=new $(-Math.sin(t),0,Math.cos(t)),l=s.clone().multiplyScalar(Math.cos(n)).setY(Math.sin(n)),d=s.clone().multiplyScalar(Math.cos(n-.6)).setY(Math.sin(n-.6)),v=u.clone().add(new $(0,.2,0)),y=v.clone().addScaledVector(l,a/2),b=v.clone().addScaledVector(l,a).clone().addScaledVector(d,a/2),x=(i()-.5)*.5,S=c.clone().applyAxisAngle(s,x),C=.85+.2*i();Ha(f,y,S,l,o,a,[p,m,h,_],Va(y,u),[C*.85,C]),Ha(f,b,S,d,o,a,[p,_,h,g],Va(b,u),[C,C*1.05])}return Za(f,(e,t,n)=>Math.hypot(e-u.x,t-u.y,n-u.z)/3.2,.3),{cards:$a(Wa(f),.02),core:null,trunk:d,snow:null,species:`palm`}}function ao(e,{r:t=1.8,h:n=1.6,tuftMix:r=0,shade:i=1}={}){let a=Fe(e*3571+11),o=n*.5,s=new $(0,o,0),c=new Ce(1,0),l=c.attributes.position;for(let e=0;e<l.count;e++)l.setXYZ(e,l.getX(e)*t*.65,o+l.getY(e)*n*.42,l.getZ(e)*t*.65);c.computeVertexNormals();let u=Ka(c,(e,t)=>.45*i*(.85+.3*t/n)),d=Ba();for(let e=0;e<8;e++){let c=e/8*Math.PI*2+a()*.5,l=a()<r,u=new $(Math.cos(c),.15+a()*.5,Math.sin(c)).normalize(),f=new $(u.x*t*.55,o+u.y*n*.3,u.z*t*.55),p=i*(.8+.25*a());if(l){let e=new $(-Math.sin(c),0,Math.cos(c)),r=n*(.8+.4*a());Ha(d,new $(f.x,r/2,f.z),e,za,t*1.1,r,ja.TUFT,Va(f,s),[p*.8,p*1.05])}else{let[e,r]=Qa(u,a()*Math.PI*2),i=t*(.9+.3*a());Ha(d,f,e,r,i,n/t*i*1.1,ja.LEAF,Va(f,s),p)}}return Za(d,(e,r,i)=>Math.hypot(e/t,(r-o)/n*1.6,i/t)*1.2,.32,null,.08,.5),{cards:$a(Wa(d),.02),core:u,trunk:Ga(!1),snow:null,species:`shrub`}}function oo(e,{h:t=0}={}){let n=Fe(e*2741+5),r=t||4.5+n()*2.5,i=.38+n()*.08,a=e=>e%2?.9:1.04,o=[qa([{r:i*1.05,y:0},{r:i,y:r*.5},{r:i*.95,y:r-i},{r:i*.67,y:r-i*.32},{r:0,y:r}],10,e=>.82+.06*Math.min(e,3),a)],s=1+Math.floor(n()*3),c=n()*Math.PI*2;for(let e=0;e<s;e++){let t=c+Math.PI*2/s*e+(n()-.5)*.6,l=r*(.3+.25*n()),u=i*(2+n()*.8),d=i*(.62+.12*n()),f=Math.cos(t)*u,p=Math.sin(t)*u,m=Math.min(r-.3,l+r*(.25+.2*n()));o.push(Ja(new $(Math.cos(t)*i*.4,l,Math.sin(t)*i*.4),new $(f,l+d*1.2,p),d,d,10,[.85,.92])),o.push(qa([{r:d,y:l+d*.6,x:f,z:p},{r:d*.95,y:m,x:f,z:p},{r:d*.67,y:m+d*.68,x:f,z:p},{r:0,y:m+d*.95,x:f,z:p}],10,e=>.88+.05*e,a))}return{cards:Ga(!0),core:null,trunk:Ya(o),snow:null,species:`cactus`}}function so(e,{h:t=.6,w:n=.9}={}){let r=Fe(e*811+1),i=Ba(),a=r()*Math.PI;for(let e=0;e<3;e++){let r=a+e*Math.PI/3,o=new $(Math.cos(r),0,Math.sin(r)),s=new $(-Math.sin(r),0,Math.cos(r));Ha(i,new $(0,t/2,0),o,za,n,t,ja.TUFT,s.multiplyScalar(.3).add(za).normalize(),[.75,1.05])}return{cards:Wa(i),core:null,trunk:null,snow:null}}function co(e,{h:t=7.4,r:n=2.4,squash:r=.85,droop:i=.35,seed:a=1}={}){let o=Ba(),s=Fe(a*4513+29);if(e===`conifer`){let e=t*.14,r=new $(0,t*.45,0),[a,c,l,u]=ja.BOUGH,d=(a+l)/2;Ua(o,Ka(qa([{r:n*.58,y:e},{r:0,y:t*.97}],6),(n,r)=>.4+.2*(r-e)/(t-e)),Ma.BOUGH);let f=s()*Math.PI;for(let e=0;e<3;e++){let r=f+e*Math.PI/3,i=Math.cos(r)*n*1.05,s=Math.sin(r)*n*1.05,p=new $(-Math.sin(r)*.35,1,Math.cos(r)*.35).normalize();for(let[e,n,r,f,m,h]of[[-i,t*.1,-s,a,c,.7],[i,t*.1,s,l,c,.7],[0,t,0,d,u,1]])o.p.push(e,n,r),o.n.push(p.x,p.y,p.z),o.uv.push(f,m),o.c.push(h,h,h)}for(let a=0;a<2;a++){let s=a,c=e+t*(.22+.48*s),l=n*(1-.62*s);for(let e=0;e<5;e++){let n=f+Math.PI*2/5*e+Math.PI/5*a,u=Math.max(i,.3)+.25+.15*s,d=new $(Math.cos(n)*Math.cos(u),-Math.sin(u),Math.sin(n)*Math.cos(u)),p=new $(-Math.sin(n),0,Math.cos(n)),m=new $().crossVectors(p,d).normalize(),h=(e%2?1:-1)*.35,g=p.clone().multiplyScalar(Math.cos(h)).addScaledVector(m,Math.sin(h)).normalize(),_=l*1.2+t*.05,v=new $(0,c,0).addScaledVector(d,_*.5),y=.8+.3*s;Ha(o,v,g,d,_*1.25,_,ja.BOUGH,Va(v,r),[y*.85,y*1.05])}}Za(o,(r,i,a)=>Math.hypot(r,a)/Math.max(.35,n*(1-.85*Math.min(1,Math.max(0,(i-e)/(t-e))))),.36,null,.2)}else{let e=n*r,i=t-e,c=new $(0,i,0),l=Math.min(1.25,Math.max(.7,r)),u=(t,r,a)=>Math.hypot(t/(n*1.08),(r-i)/e,a/(n*1.08)),d=o.p.length/3;Ua(o,Ka(qa([{r:n*.42,y:i-e*.62},{r:n*.78,y:i+e*.05},{r:0,y:i+e*.9}],5),(t,n)=>.4+.3*Math.min(1,Math.max(0,(n-(i-e))/(2*e)))),Ma.LEAF);let f=o.p.length/3-d;for(let t=0,r=0;t<12&&r<8;t++){let u=eo(t,12).applyAxisAngle(za,a*1.7);if(u.y<-.62)continue;r++;let d=new $(u.x*n*.72,i+u.y*e*.7,u.z*n*.72),[f,p]=Qa(new $(u.x,u.y*.6,u.z).add(new $(s()-.5,(s()-.5)*.5,s()-.5).multiplyScalar(.9)).normalize(),(s()-.5)*.8),m=n*(1+.3*s()),h=(.78+.28*(u.y+1)/2)*(.94+.12*s()),g=u.clone().multiplyScalar(.6).add(new $().subVectors(d,c).normalize().multiplyScalar(.4)).add(new $(0,.25,0)).normalize();Ha(o,d,f,p,m,m*Math.min(1.1,Math.max(.8,l)),ja.LEAF,g,[h*.88,h*1.06])}let p={p:o.p.slice((d+f)*3),c:o.c.slice((d+f)*3)};Za(p,u,.36,{amt:.15,from:i,to:i-e},.1,.35),o.c.splice((d+f)*3,p.c.length,...p.c)}return{cards:$a(Wa(o),.02),core:null,trunk:null,snow:null}}var lo={name:`circuitDay`,sky:{top:2056136,bot:9421294,rainTop:5664908,rainBot:10136509,sunGlow:1},fog:[320,1500],sun:{color:16772560,intensity:4.2,dir:[-.5,.64,-.58],rainColor:11124184,rainIntensity:1.6},hemi:{sky:11982079,ground:4876858,intensity:.32},ground:{g1:5932092,g2:5208118,far:4746294,rock:9077872,amp:24,rockFrom:34,patch:[.6,.55,.34],patchAmt:.5,patch2:[.4,.47,.36],patch2Amt:.55,hills:{n:12,h:[14,30],r:[70,130]},slope:{color:9077872,from:.1,to:.24,amt:.9},strata:{scale:2.6,amt:.25},grid:null},gravel:[14205324,13481600],road:{color:3948098,rubber:1,dust:[.5,.46,.4],dustAmt:.3,bump:.5},barrier:`mixed`,houses:`farm`,facade:{h:.32,amt:.14},trees:`temperate`,treeNear:130,treeFar:60,treeMaxH:60,treeScale:1,snowbanks:!1,puddles:!1,ambientRain:0,ambientWet:0,rainParticles:!1,buildings:null,neon:!1,wall:null,clouds:!0,cloudCover:.42,night:!1,landmark:`ferris`,treePalettes:null,standPalettes:null,flagColors:null,scenery:null,sea:null,fx:{sat:1,tint:[1,1,1]},mood:{exposure:.97,bloom:.5,env:.2,envKind:`sky`,asphalt:.8,asphaltEnv:.25,ao:.6,contrast:1.44,sat:1.32,vignette:.2}},uo=(e,t={})=>{let n={...e};for(let[r,i]of Object.entries(t))n[r]=i&&typeof i==`object`&&!Array.isArray(i)&&typeof i!=`function`&&e[r]&&typeof e[r]==`object`&&!Array.isArray(e[r])?{...e[r],...i}:i;return n};function fo(e,t){return e?[2.6,.2,.1]:t?[.38,.05,.035]:[.16,.03,.025]}function po(e){if(e.pit)return e.pit;switch(e.name){case`desertNight`:return{wall:12883306,plinth:9067058,upper:14135418,roof:7225392,fascia:4860956,accent:15253616,door:3810328,trim:15983300,awning:12868664,canopy:15127204,crenel:!1,snow:!1,neon:!1,glow:15245392};case`alpine`:return{wall:15985890,plinth:6045744,upper:16249836,roof:4074012,fascia:4074012,accent:9117214,door:2759700,trim:7030064,awning:7030064,canopy:4861984,crenel:!1,snow:!0,neon:!1,glow:0};case`neonStreet`:return{wall:1712176,plinth:1053724,upper:2238520,roof:790552,fascia:1316896,accent:16722902,door:460812,trim:3818584,awning:1185310,canopy:1053724,crenel:!1,snow:!1,neon:!0,glow:2617599};case`coastal`:return{wall:16184298,plinth:13943968,upper:16775924,roof:12868154,fascia:1732270,accent:1734840,door:2375256,trim:1734840,awning:16250094,canopy:16052454,crenel:!1,snow:!1,neon:!1,glow:0};case`fiesta`:return{wall:15324080,plinth:11028268,upper:16049350,roof:11685424,fascia:1343612,accent:16751135,door:5909020,trim:1483676,awning:15218319,canopy:15909450,crenel:!1,snow:!1,neon:!1,glow:0};case`forest`:return{wall:6968128,plinth:3812386,upper:5916214,roof:2373160,fascia:2365456,accent:4025146,door:1708558,trim:9071176,awning:2902576,canopy:3811868,crenel:!1,snow:!1,neon:!1,glow:0};case`circuitDay`:return{wall:12038566,plinth:7235680,upper:13157046,roof:4867390,fascia:3814444,accent:9251362,door:2762274,trim:9077880,awning:8007208,canopy:6051406,crenel:!0,snow:!1,neon:!1,glow:0};default:return{wall:12038566,plinth:7235680,upper:13157046,roof:4867390,fascia:3814444,accent:9251362,door:2762274,trim:9077880,awning:8007208,canopy:6051406,crenel:!0,snow:!1,neon:!1,glow:0}}}function mo(){let e=typeof document<`u`?document.createElement(`canvas`):null,t=e?.getContext?.(`2d`);if(!t?.fillRect)return new g(new Uint8Array([120,120,140,255]),1,1);e.width=e.height=256;let n=Fe(5);t.fillStyle=`#161a2e`,t.fillRect(0,0,256,256);for(let e=4;e<256;e+=10)for(let r=3;r<256;r+=8){let i=n();t.fillStyle=i<.68?`#22263c`:i<.85?`#e8c27a`:i<.94?`#9fd0ee`:`#e889c4`,t.fillRect(r,e,5,6)}let r=new He(e);return r.wrapS=r.wrapT=yt,r.colorSpace=Be,r.anisotropy=4,r}function ho(e,t,n,r=e=>[e.x,e.z]){if(e.length<n*2)return e.length?[e]:[];let i=new Map;for(let n of e){let[e,a]=r(n),o=Math.floor(e/t)+`,`+Math.floor(a/t),s=i.get(o);s||i.set(o,s={l:[],x:0,z:0}),s.l.push(n),s.x+=e,s.z+=a}let a=[...i.values()];for(let e of a)e.x/=e.l.length,e.z/=e.l.length;let o=a.filter(e=>e.l.length>=n);if(!o.length)return[e];for(let e of a)if(e.l.length<n){let t=o[0],n=1/0;for(let r of o){let i=(r.x-e.x)**2+(r.z-e.z)**2;i<n&&(n=i,t=r)}t.l.push(...e.l)}return o.map(e=>e.l)}var go=.85;function _o(n){let r=uo(lo,n),i=new Qe,o=[],l=null,f=null,h=null,g=null,_=null,v=null,y=null,S=null,C={rain:0,wet:0},T={},E={rain:0,sat:1,tint:[1,1,1],time:0,lift:0},O={fogNear:120,fogFar:780},k=2,ee=2048,M=1,te=1,N=null,F=null,ie=null,ae=null,oe=null,ce=[],I=0,ue=null,de=[],fe=null,pe=null,L=null,me=[],he=null,ge=null,_e=null,z=null,ve=[],ye=[],be=[],Se=(e,t,n=0)=>!be.some(r=>(r.x-e)**2+(r.z-t)**2<(r.r+n)**2),Te=(e,t,n)=>be.push({x:e,z:t,r:n}),Ee=[],Oe=1.2,ke=(e,t,n,r,i,a=4)=>{let o=Math.cos(i),s=-Math.sin(i),c=Math.sin(i),l=Math.cos(i),u=[],d=Math.max(1,Math.ceil(n/a)),f=Math.max(1,Math.ceil(r/a));for(let i=0;i<=d;i++)for(let a=0;a<=f;a++){if(i>0&&i<d&&a>0&&a<f)continue;let p=(i/d-.5)*n,m=(a/f-.5)*r;u.push([e+o*p+c*m,t+s*p+l*m])}return u},Ae={hi:0,lo:0},je=(e,t,n,r,i)=>{let a;if(n==null)a=[[e,t],[e+r,t],[e-r,t],[e,t+r],[e,t-r]];else{a=ke(e,t,n,r,i);let o=Math.cos(i),s=-Math.sin(i),c=Math.sin(i),l=Math.cos(i),u=Math.max(2,Math.ceil(r/4));for(let i=0;i<=4;i++)for(let d=0;d<=u;d++){let f=(i/4-.5)*n,p=(d/u-.5)*r;a.push([e+o*f+c*p,t+s*f+l*p])}}let o=-1e9,s=1e9;for(let e of a){let t=vt(e[0],e[1]);t>o&&(o=t),t<s&&(s=t)}return{hi:o,lo:s}},U=(e,t,n,r,i,a=0,o=0)=>{let s=r==null?f.clearance(t,n)>=i+Oe+o:ke(t,n,r,i,a).every(e=>f.clearance(e[0],e[1])>=Oe+o);return s&&(Ae=je(t,n,r,i,a),Ee.push(r==null?{kind:e,x:t,z:n,r:i,y:Ae.hi,lo:Ae.lo}:{kind:e,x:t,z:n,w:r,l:i,yaw:a,y:Ae.hi,lo:Ae.lo})),s},Me=(e,t,n,r,i,a,o)=>{let s=Ae,c=s.hi-s.lo+.8;c>.9&&e.box(t,s.lo-.8+c/2,n,r,c,i,a,o)},Ne=(e={})=>new s({roughness:.9,metalness:0,...e}),Pe=(e={})=>Ne({vertexColors:!0,side:2,...e}),K=e=>(o.push(e),e),Le={value:new t(0,1,0)},Be={value:new j(0)},Ve={value:0},He={value:1},Ue={value:0},Ge={value:1},Ke={value:new t(0,-1e3,0)},Je=()=>{He.value=(k===0?0:k===1?.62:1)*(1+I*.85),Ge.value=k===0?0:k===1?.72:1},Ye=(e,{amp:t=.14,h0:n=1.2,h1:r=7,freq:i=1.55,tag:a=`w`}={})=>{let o=e.onBeforeCompile,s=e.customProgramCacheKey;return e.onBeforeCompile=(a,s)=>{o?.call(e,a,s),a.uniforms.uWindTime=Ve,a.uniforms.uWindAmt=He,a.vertexShader=a.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)},e.customProgramCacheKey=()=>(s?s.call(e):``)+`wind_${a}_${t}_${n}_${r}_${i}`,e.userData.uWindAmt=He,e},Ze=(e,t=!1)=>{let n=e.onBeforeCompile,r=e.customProgramCacheKey;return e.onBeforeCompile=(r,i)=>{n?.call(e,r,i),r.uniforms.uCrowdTime=Ue,r.uniforms.uCrowdAmp=Ge,r.uniforms.uCrowdFocus=Ke,r.vertexShader=r.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)},e.customProgramCacheKey=()=>(r?r.call(e):``)+(t?`crowdBody`:`crowdHead`),e},et=e=>{let t=e.onBeforeCompile,n=e.customProgramCacheKey;return e.onBeforeCompile=(n,r)=>{t?.call(e,n,r),n.uniforms.uWindTime=Ve,n.uniforms.uWindAmt=He,n.vertexShader=n.vertexShader.replace(`#include <common>`,`#include <common>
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
        }`)},e.customProgramCacheKey=()=>(n?n.call(e):``)+`flagWave`,e},rt=e=>{let t=e.onBeforeCompile,n=e.customProgramCacheKey;return e.onBeforeCompile=(e,n)=>{t(e,n),e.uniforms.uLeafSun=Le,e.uniforms.uLeafTrans=Be,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform vec3 uLeafSun; uniform vec3 uLeafTrans;`).replace(`#include <lights_fragment_end>`,`#include <lights_fragment_end>
        {
          vec3 sunV = normalize((viewMatrix * vec4(uLeafSun, 0.0)).xyz);
          float look = pow(clamp(dot(-normalize(vViewPosition), sunV), 0.0, 1.0), 3.0);
          float away = clamp(0.5 - 0.5 * dot(normal, sunV), 0.0, 1.0);
          reflectedLight.directDiffuse += diffuseColor.rgb * uLeafTrans * look * away * away;
        }`)},e.customProgramCacheKey=()=>n()+`leafT`,e},it=()=>{g&&(Le.value.copy(g.userData.dir),Be.value.copy(g.color).multiplyScalar(r.night?0:g.intensity*.7/Math.PI),Be.value.r*=1,Be.value.g*=1.06,Be.value.b*=.55)},st=(e,t,n,r=!1,a=!0)=>{let o=new B(K(e.geometry()),t);return o.name=n,o.matrixAutoUpdate=!1,o.updateMatrix(),o.castShadow=r,o.receiveShadow=a,i.add(o),o},ct=(e,t,n=0)=>{let r=f.at(e,t);return r.y+=n,[r.x,r.y,r.z]};function ut(e,t,n){let r=f,i=r.n,a=0xde0b6b3a7640000,o=0;for(let n=0;n<i;n+=3){let i=e-r.px[n],s=t-r.pz[n],c=i*i+s*s;c<a&&(a=c,o=n)}let s=o;for(let n=-3;n<=3;n++){let c=(s+n+i)%i,l=e-r.px[c],u=t-r.pz[c],d=l*l+u*u;d<a&&(a=d,o=c)}let c=e-r.px[o],l=t-r.pz[o],u=c*r.tx[o]+l*r.tz[o],d=(r.py[(o+1)%i]-r.py[(o-1+i)%i])/(2*r.ds);return n.i=o,n.y=r.py[o]+Zi(u,-r.ds,r.ds)*d,n.dist=Math.sqrt(a),n.d=c*r.nx[o]+l*r.nz[o],n.s=o*r.ds+u,n}let ft={};function mt(e,t,n=ft){let i=f;ut(e,t,n);let a=n.dist-i.half[n.i];n.e=a;let o=r.ground.amp*Qi(110,340,a),s=(Math.sin(e*.011+1.3)*Math.cos(t*.013+.4)*.5+Math.sin(e*.027+t*.019)*.28+Math.sin(t*.045-e*.03)*.12+.3+(qe(e/150+3.7,t/150-1.9)-.5)*.7)*o+(Math.sin(e*.09)*Math.cos(t*.08)*1.2+(wt(e/34+9.1,t/34+4.3)-.5)*2.4)*Qi(40,100,a);for(let n=0;n<ye.length;n++){let r=ye[n],i=e-r.x,o=t-r.z,c=i*i+o*o;if(c>=r.r2)continue;let l=Math.sqrt(c)/r.r*(.82+.36*wt(e/47+r.ph,t/47-r.ph)),u=1-Math.min(1,l*l);s+=r.flat?r.h*Qi(.05,.3,u)+(u>0?.06*r.h*wt(e/23,t/23)*Qi(.05,.3,u):0):r.h*u*u+r.h*u*.22*(1-Math.abs(2*wt(e/31+r.ph,t/31)-1))*Qi(40,120,a)}let c=Q(n.y-.15-.45*(1-Qi(10,26,a)),s,Qi(24,100,a));if(!r.sea)return c;let l=r.sea.mask(e,t)*Qi(28,70,a);return Q(c,r.sea.level-7,l)}function ht(e,t){return f.clearance(e,t)}function vt(e,t){return mt(e,t,{})}function yt(e,n){l=e,f=n;let o=n,s=o.n,E=o.length,I=Fe(n.seed??7),he=r.ground.hills;if(y=l.fog,S=l.background,l.background=new j(r.sky.bot),O.fogNear=r.fog[0],O.fogFar=r.fog[1],l.fog=new re(r.sky.bot,O.fogNear,O.fogFar*te),he&&he.n){let e=Fe((n.seed??7)*13+5),t=0,i=0;for(let e=0;e<s;e++)t+=o.px[e],i+=o.pz[e];t/=s,i/=s;let a=o.at(0,o.halfAt(0)+60);for(let n=0;n<400&&ye.length<he.n;n++){let n=e()*Math.PI*2,s=60+e()*520,c=t+Math.cos(n)*s,l=i+Math.sin(n)*s,u=Q(he.r[0],he.r[1],e()),d=Q(he.h[0],he.h[1],e()*e())*(.6+.4*u/he.r[1]);o.clearance(c,l)<u*.3+26||Math.hypot(c-a.x,l-a.z)<u+150||r.sea&&r.sea.mask(c,l)>.02||ye.some(e=>Math.hypot(e.x-c,e.z-l)<(e.r+u)*.42)||ye.push({x:c,z:l,r:u,r2:u*u,h:d,ph:e()*20,flat:!!he.flat})}}_=new Re(r.hemi.sky,r.hemi.ground,r.hemi.intensity),g=new w(r.sun.color,r.sun.intensity),g.userData.dir=new t(...r.sun.dir).normalize(),g.position.copy(g.userData.dir).multiplyScalar(260),g.castShadow=!0,g.shadow.mapSize.set(ee,ee),Object.assign(g.shadow.camera,{near:100,far:460,left:-90,right:90,top:90,bottom:-90}),g.shadow.bias=-12e-5,g.shadow.normalBias=.06,g.shadow.radius=2.5,g.shadow.blurSamples=8,g.shadow.intensity=1,i.add(_,g,g.target),it(),T.asphalt=K(xe(Ne({vertexColors:!0,side:2,roughness:r.mood.asphalt}),r.road));let ge=r.ground,_e={fine:.2,fineScale:5.3,mid:.2,midScale:13,coarse:.16,coarseScale:83,bump:.3,patch:ge.patch,patchAmt:ge.patchAmt??0,patch2:ge.patch2,patch2Amt:ge.patch2Amt??0,slope:ge.slope||null,strata:ge.strata||null,grid:ge.grid||null};T.terrain=K(we(Pe(),_e)),T.verge=K(we(Pe(),{..._e,mow:{w:3.6,amt:.1,near:25,lush:.6,dry:.35}})),T.deco=K(we(Pe(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0})),T.walls=K(we(Pe(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0,surf:!0})),T.facade=K(we(Pe(),{fine:.07,fineScale:3.1,mid:.1,midScale:7.3,coarse:.07,coarseScale:31,vertical:!0,courses:r.facade,surf:!0})),T.glass=K(Ne({color:5924466,roughness:.1,metalness:.8,envMapIntensity:1})),r.night&&(T.glow=K(new _t({vertexColors:!0}))),T.fence=K(Ne({map:G(),transparent:!0,depthWrite:!1,side:2,roughness:.55,metalness:.5,color:r.night?12106952:10133672})),T.pit=K(we(Ne({vertexColors:!0,side:2,roughness:r.mood.asphalt,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),{fine:.16,fineScale:2.3,mid:.14,midScale:5.7,coarse:.12,coarseScale:41,rough:.08,patch:[.38,.38,.39],patchAmt:.5})),T.decal=K(we(Pe({polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{fine:.12,fineScale:2.1,mid:.12,midScale:4,coarse:0,coarseScale:50})),T.kerb=K(we(Pe({roughness:.58,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),{fine:.1,fineScale:1.7,mid:.1,midScale:3.3,coarse:.05,coarseScale:29,rough:.08})),T.decal2=K(Pe({polygonOffset:!0,polygonOffsetFactor:-5,polygonOffsetUnits:-5})),T.gravel=K(we(Pe({polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1}),{fine:.36,fineScale:1.5,mid:.16,midScale:1.9,coarse:.1,coarseScale:23,bump:.45})),T.tire=K(Ne({roughness:.92})),T.ao=K(new _t({color:0,transparent:!0,opacity:.26,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6,side:2,forceSinglePass:!0})),T.aoInst=K(T.ao.clone()),T.foliage=K(Ye(we(Ne({vertexColors:!0,roughness:.82}),{fine:.22,fineScale:4.7,mid:.2,midScale:9.1,coarse:.1,coarseScale:37,vertical:!0}),{amp:.1,h0:1.2,h1:6.8,freq:1.55,tag:`core`})),T.trunk=K(we(Ne({color:6964262,vertexColors:!0}),{fine:.25,fineScale:.9,mid:.15,midScale:3,coarse:0,vertical:!0})),T.leaf=K(Ye(rt(Ra(we(Ne({vertexColors:!0,map:Ia(),alphaTest:.38,roughness:.8}),{fine:.18,fineScale:4.7,mid:.2,midScale:9.1,coarse:.12,coarseScale:37,vertical:!0}),go)),{amp:.16,h0:1.4,h1:7.5,freq:1.55,tag:`leaf`})),r.trees===`alpine`&&(T.leafSnow=K(Ye(Ra(Ne({color:15922939,map:Ia(),alphaTest:.38,roughness:.85}),.4),{amp:.11,h0:1.4,h1:7.5,freq:1.35,tag:`snow`}))),i.userData.wind={time:Ve,amt:He},i.userData.crowdAnim={time:Ue,amp:Ge,focus:Ke},Je();let z=new ot,ve=(e,t,n,r,i,a,o=1.6)=>{let s=Math.cos(a),c=-Math.sin(a),l=Math.sin(a),u=Math.cos(a),d=r/2+o,f=i/2+o,p=(r,i)=>[e+s*r+l*i,t+.07,n+c*r+u*i];z.quad(p(-d,-f),p(d,-f),p(d,f),p(-d,f),0)},be=K(new P({side:1,depthWrite:!1,fog:!1,uniforms:{top:{value:new j(r.sky.top)},bot:{value:new j(r.sky.bot)},sunDir:{value:g.userData.dir.clone()},sunAmt:{value:r.sky.sunGlow},cAmt:{value:+!!r.clouds},cCover:{value:r.cloudCover??.42},cCol:{value:new j().setScalar(r.cloudTint??.92)},cOct:{value:k===0?1:3},cTime:{value:0},cRain:{value:0},cSeed:{value:(n.seed??7)*.618%1*40}},vertexShader:`varying vec3 vD; void main(){ vD = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`uniform vec3 top; uniform vec3 bot; uniform vec3 sunDir; uniform float sunAmt;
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
        }`}));h=new B(K(new D(1e3,16,10)),be),h.renderOrder=-10,h.frustumCulled=!1,i.add(h);let ke=-760,je=-520;{let e=new Float32Array(115173),t=new Float32Array(115173),n=new Float32Array(38391),a={},o=J(r.ground.g1),s=J(r.ground.g2),l=J(r.ground.far),d=J(r.ground.rock),f=new j,p=r.sea?J(r.sea.sand):null;for(let t=0;t<191;t++)for(let r=0;r<201;r++){let i=ke+r*8,o=je+t*8,s=t*201+r;e[s*3]=i,e[s*3+1]=mt(i,o,a),e[s*3+2]=o,n[s]=a.e}let m=r.trees===`alpine`||r.night;for(let i=0;i<191;i++)for(let a=0;a<201;a++){let c=ke+a*8,u=je+i*8,h=i*201+a,g=e[h*3+1],_=n[h],v=e[(i*201+Math.min(200,a+1))*3+1]-e[(i*201+Math.max(0,a-1))*3+1],y=e[(Math.min(190,i+1)*201+a)*3+1]-e[(Math.max(0,i-1)*201+a)*3+1],b=Math.hypot(v,y)/16;f.copy(o).lerp(s,Qi(.3,.7,qe(c/61+2.3,u/61-5.1))).lerp(l,Qi(60,240,_)*(.75+.25*wt(c/130,u/130)));let x=Math.max(Qi(r.ground.rockFrom,r.ground.rockFrom+22,g)*.8,Qi(.36,.62,b+(wt(c/19,u/19)-.5)*.16)*.35);f.lerp(d,x),p&&f.lerp(p,Qi(r.sea.level+3.5,r.sea.level+.5,g)*Qi(20,34,_)),f.offsetHSL(0,0,(wt(c/27+1.7,u/27+8.2)-.5)*(m?.04:.07)),t[h*3]=f.r,t[h*3+1]=f.g,t[h*3+2]=f.b}let h=[];for(let e=0;e<190;e++)for(let t=0;t<200;t++){let n=e*201+t,r=n+1,i=n+201,a=i+1;h.push(n,i,r,r,i,a)}let g=K(new c);g.setAttribute(`position`,new u(e,3)),g.setAttribute(`color`,new u(t,3)),g.setIndex(h),g.computeVertexNormals();let _=new B(g,T.terrain);_.name=`terrain`,_.frustumCulled=!1,_.receiveShadow=!0,i.add(_)}let Le=new ot,Be=new ot,ut=new ot,yt=new ot,bt=new ot,St=new ot,Ct=J(4540493);{let e=new Float32Array(s),t=new Float32Array(s),n=new Float32Array(s);for(let t=0;t<s;t++)e[t]=Math.min(88,Math.sqrt(24/Math.max(1e-4,Math.abs(o.lineK[t]))));let a=Float32Array.from(e);for(let e=0;e<2;e++)for(let e=s-1;e>=0;e--)a[e]=Math.min(a[e],Math.sqrt(a[(e+1)%s]**2+52*o.ds));for(let e=0;e<s;e++){let r=(e+1)%s;t[e]=Zi((a[e]*a[e]-a[r]*a[r])/(2*o.ds*26),0,1),n[e]=Zi(Math.abs(o.lineK[e])*a[e]*a[e]/24,0,1)}for(let e=E-64;e<E+30;e+=o.ds){let n=Math.floor((e%E+E)%E/o.ds)%s;t[n]=Math.max(t[n],.45)}let l=o._smooth(t,3),u=o._smooth(n,4),d=[],f=[],p=[],m=[],h=J(r.road.color),g=(e,t,n)=>{d.push(o.px[e]+o.nx[e]*t,o.py[e]+o.liftAt(e,t),o.pz[e]+o.nz[e]*t),f.push(h.r,h.g,h.b),p.push(t,n,o.line[e],l[e]),m.push(o.half[e],u[e])};for(let e=0;e<s;e++){let t=(e+1)%s,n=e*o.ds,r=(e+1)*o.ds,i=o.half[e],a=o.half[t];g(e,-i,n),g(t,a,r),g(e,i,n),g(e,-i,n),g(t,-a,r),g(t,a,r)}let _=K(new c);_.setAttribute(`position`,new R(d,3)),_.setAttribute(`color`,new R(f,3)),_.setAttribute(`aRoad`,new R(p,4)),_.setAttribute(`aRoad2`,new R(m,2)),_.computeVertexNormals();let v=new B(_,T.asphalt);v.name=`asphalt`,v.matrixAutoUpdate=!1,v.updateMatrix(),v.receiveShadow=!0,i.add(v)}gt(Le,o,e=>o.pitTaper[e]>.02?[o.half[e],o.half[e]+16*o.pitTaper[e],0,Ct]:null);let Tt=J(14474454),Ot=J(15120924),kt=J(12851732);for(let e of[1,-1])gt(Be,o,t=>e>0&&o.pitTaper[t]>.5?null:e>0?[o.half[t]-.62,o.half[t]-.3,.045,Tt]:[-o.half[t]+.3,-o.half[t]+.62,.045,Tt]);gt(Be,o,e=>o.pitTaper[e]>.5?[o.half[e]+.1,o.half[e]+.5,.045,Tt]:null),gt(Be,o,e=>o.pitTaper[e]>.5?[o.half[e]+.1+4.5+3.3,o.half[e]+.1+4.5+3.7,.045,Ot]:null);{let e=(o.pit.entry%E+E)%E,t=o.halfAt(e);for(let n=0;n<3;n++){let r=e+n*.55,i=n&1?Ot:Tt;Be.quad(ct(r,t+.4,.05),ct(r+.5,t+.4,.05),ct(r+.5,t+8.5,.05),ct(r,t+8.5,.05),i)}}let At=new j,jt=(e,t,n,r=1)=>(At.copy(J(e)).lerp(J(t),n).multiplyScalar(r),At.clone()),Mt=J(r.ground.g1),Nt=J(r.ground.g2),Pt=J(r.gravel[0]),Ft=J(r.gravel[1]),It=r.night?.8:.74,Lt=[],Rt=(e,t)=>{if(!o.kerb[e]||t>0&&o.pitTaper[e]>.02)return 0;let n=Math.min(1.35,(t>0?o.runL[e]:o.runR[e])-.2);return n<.25?0:n};for(let e of[1,-1]){let t=t=>{let n=e>0?o.pitTaper[t]:0,r=e>0?o.leftWall[t]:o.rightWall[t],i=o.half[t]+16*n,a=Math.max(.3,r-i),s=.55+.45*wt(t*.21,e*3.3),c=jt(Mt,Nt,.3+.3*wt(t*.05,e*7.7)),l=n>.02||o.squeeze[t],u=l?jt(5593180,4671821,s):jt(c,Ft,.62*s,It),d=l?jt(6053731,5264215,s):jt(c,Ft,.2*s,.93),f=l?jt(4869200,4211270,s):jt(c,2765600,.26,.9);return{d:[i,i+Math.min(.7,a*.3),i+Math.min(3.2,a*.62),r,r+4.5],y:[-.004,-.06,-.06,-.06,-.85],c:[u,d,l?d:c,f,l?f:c]}},n=t(0);for(let r=0;r<s;r++){let i=(r+1)%s,a=t(i);for(let t=0;t<4;t++){let s=V(o,r,e*n.d[t],n.y[t]),c=V(o,i,e*a.d[t],a.y[t]),l=V(o,i,e*a.d[t+1],a.y[t+1]),u=V(o,r,e*n.d[t+1],n.y[t+1]);St.tri3(s,c,l,n.c[t],a.c[t],a.c[t+1]),St.tri3(s,l,u,n.c[t],a.c[t+1],n.c[t+1]);let d=n.d[t]-n.d[0],f=a.d[t]-a.d[0],p=a.d[t+1]-a.d[0],m=n.d[t+1]-n.d[0];Lt.push(d,f,p,d,p,m)}n=a}for(let t=0;t<s;t++){let n=(t+1)%s,r=Rt(t,e),i=Rt(n,e);if(!r||!i)continue;let a=((t|0)&1)==1?kt:Tt,c=jt(a,1842206,.42),l=jt(a,3815992,.5),u=.085,d=(t,n,r,i,a)=>V(o,t,e*(n+r*i),a),f=o.half[t],p=o.half[n],m=d(t,f,r,0,.012),h=d(n,p,i,0,.012),g=d(t,f,r,.2,u),_=d(n,p,i,.2,u),v=d(t,f,r,1,u*.45),y=d(n,p,i,1,u*.45),b=d(t,f,r,1,-.06),x=d(n,p,i,1,-.06);yt.tri3(m,h,_,c,c,a),yt.tri3(m,_,g,c,a,a),yt.quad(g,_,y,v,a),yt.quad(v,y,x,b,l)}for(let t=0;t<s;t++){let n=(t+1)%s,r=t=>{if(!o.gravel[t]||e>0&&o.pitTaper[t]>.02)return null;let n=o.half[t]+1.6,r=o.half[t]+(e>0?o.runL[t]:o.runR[t]);return r<n+.3?null:[n,r]},i=r(t),a=r(n);if(!i||!a)continue;let c=.94+.12*wt(t*.37,e*5.1),l=jt(Pt,Ft,.5,c*1.08),u=jt(Ft,6971992,.3,c*.86),d=Q(i[0],i[1],.6),f=Q(a[0],a[1],.6),p=V(o,t,e*i[0],-.03),m=V(o,n,e*a[0],-.03),h=V(o,n,e*f,-.03),g=V(o,t,e*d,-.03),_=V(o,n,e*a[1],-.03),v=V(o,t,e*i[1],-.03);bt.quad(p,m,h,g,l),bt.tri3(g,h,_,l,l,u),bt.tri3(g,_,v,l,u,u)}}for(let e=0;e<2;e++)for(let t=-9;t<9;t++){let n=-.6+e*.6,r=t+e&1?1118481:16316664;ut.quad(ct(n,t,.045),ct(n+.6,t,.045),ct(n+.6,t+1,.045),ct(n,t+1,.045),r)}for(let e=0;e<10;e++){let t=Math.floor(e/2),n=e%2,r=E-10-t*9-n*4.5,i=n?-3.2:3.2,a=r+3;Be.quad(ct(a,i-1.3,.05),ct(a+.6,i-1.3,.05),ct(a+.6,i+1.3,.05),ct(a,i+1.3,.05),Tt);for(let e of[-1.3,1.3])Be.quad(ct(a-1.5,i+e-.25,.05),ct(a,i+e-.25,.05),ct(a,i+e+.25,.05),ct(a-1.5,i+e+.25,.05),Tt)}for(let e=0;e<10;e++){let t=(o.boxU(e)%E+E)%E,n=o.halfAt(t);for(let e of[-6.5,6.5])Be.quad(ct(t+e-.3,n+8,.05),ct(t+e+.3,n+8,.05),ct(t+e+.3,n+16,.05),ct(t+e-.3,n+16,.05),Tt);let r=jt(xa[e].c1,0,.08);Be.quad(ct(t-5,n+10.2,.04),ct(t+5,n+10.2,.04),ct(t+5,n+12.8,.04),ct(t-5,n+12.8,.04),r)}if(st(St,T.verge,`verge`).geometry.setAttribute(`aMow`,new R(Lt,1)),st(Le,T.pit,`pitlane`),st(Be,T.decal,`markings`),st(ut,T.decal2,`startline`).renderOrder=1,st(yt,T.kerb,`kerbs`),st(bt,T.gravel,`gravel`),r.puddles){let e=new ot,t=[J(3093304),J(3356477),J(2830132)];for(let n=4;n<s;n+=6){let r=(n&2?1:-1)*o.half[n]*.42,i=1.5+n%5*.28,a=2.8+n%4*.45,s=n*o.ds;e.quad(ct(s,r-i,.055),ct(s+a,r-i*.8,.055),ct(s+a,r+i*.85,.055),ct(s,r+i,.055),t[n%3])}Ht=st(e,T.decal2,`puddles`)}let zt=new ot(!0),Bt=[.7,.4,0],Vt=[.6,.45,0],Ut=[0,0,.8],Wt=[0,0,.45],Gt=[0,0,0],Kt=[J(12566715),J(11711406)],Jt=[J(9078397),J(7828331),J(9670276),J(7104608)],Yt=J(10657170),Xt=[J(2765124),J(3423310),J(2370106)],Zt=[12726306,2052788,14464032,1776934,14211284,2463410,13922844,6437040,2919496].map(J),Qt=.6,$t=[J(11844288),J(9344155),J(7106936)],en=[],tn=[],nn=e=>{let t=Math.sin(e*91.7+(n.seed??7)*3.1)*43758.5453;return t-Math.floor(t)},rn=e=>Math.abs(ea(e*o.ds,E))<260,an=(e,t)=>r.wall===`city`&&o.runoff[e]<12?`city`:o.runoff[e]<6?`stone`:r.barrier!==`mixed`||o.runoff[e]<13||rn(e)||nn(Math.floor(e/28)*2+ +(t>0))<.42?`conc`:`armco`;for(let e of[1,-1]){let t=t=>e>0?o.leftWall[t]:o.rightWall[t],n=(e,t,n,r,i,a,s,c=s)=>{let l=V(o,e,n,i),u=V(o,t,r,i),d=V(o,t,r,a),f=V(o,e,n,a);zt.tri3(l,u,d,s,s,c),zt.tri3(l,d,f,s,c,c)},r=(e,t,n,r,i,a,s,c)=>zt.quad(V(o,e,n,s),V(o,t,r,s),V(o,t,a,s),V(o,e,i,s),c);for(let i=0;i<s;i++){let a=(i+1)%s;if(e>0&&(o.pitTaper[i]>.02||o.pitTaper[a]>.02))continue;let c=an(i,e),l=t(i),u=t(a);if(c===`armco`){zt.surface(...Bt);for(let[t,n]of[[.3,.6],[.68,.98]]){let r=(t+n)/2;zt.quad(V(o,i,e*l,t),V(o,a,e*u,t),V(o,a,e*(u-.07),r),V(o,i,e*(l-.07),r),$t[1]),zt.quad(V(o,i,e*(l-.07),r),V(o,a,e*(u-.07),r),V(o,a,e*u,n),V(o,i,e*l,n),$t[0])}if(zt.surface(...Vt),!(i&1)){let t=V(o,i,e*(l+.09),0);zt.box(t[0],t[1]+.45,t[2],.16,1.15,.12,o.theta[i],$t[2],32)}continue}let d=c===`city`,f=c===`stone`,p=e=>d?Q(2.6,4.6,Qi(12,5.2,o.runoff[e])):f?Q(1.1,3.2,Qi(6,2,o.runoff[e])):1.1,m=p(i),h=c===an(a,e)?p(a):m,g=d?Xt[(i>>2)%3]:f?Jt[((i>>1)+(Math.floor(m)&1)*2+i*7%3)%4]:Kt[i>>2&1],_=jt(g,d?790036:4867646,.55),v=d?.55:f?1:.45,y=jt(g,2105894,.3);if(zt.surface(...c===`conc`?Ut:f?Wt:Gt),d||n(i,a,e*l,e*u,-.1,.22,_,g),c===`conc`){n(i,a,e*l,e*u,.22,Qt,g);let t=Math.floor(i/12)+(e>0?3:0),s=i%12==0?J(1711138):Zt[t*7%Zt.length];n(i,a,e*l,e*u,Qt,1.1,s),r(i,a,e*l,e*u,e*(l+v),e*(u+v),1.1,J(9342860)),n(i,a,e*(l+v),e*(u+v),-.9,1.1,y,g);let c=e*(l+.3),d=e*(u+.3),f=i*o.ds/1.3,p=(i+1)*o.ds/1.3,m=3.5,h=V(o,i,c,1.1),_=V(o,a,d,1.1),b=V(o,a,d,m),x=V(o,i,c,m),S=V(o,a,e*(u-.4),4.1),C=V(o,i,e*(l-.4),4.1);en.push(...h,..._,...b,...h,...b,...x,...x,...b,...S,...x,...S,...C),tn.push(f,0,p,0,p,2.4/1.3,f,0,p,2.4/1.3,f,2.4/1.3,f,0,p,0,p,.7,f,0,p,.7,f,.7),i&1||(zt.surface(...Vt),zt.box(h[0],h[1]+2.4/2,h[2],.1,2.4,.1,o.theta[i],$t[2],32),zt.quad(V(o,i,c+e*.05,m),V(o,i,c-e*.05,m),V(o,i,e*(l-.45),4.12),V(o,i,e*(l-.35),4.16),$t[2]),zt.surface(...Ut))}else{if(d){let t=jt(Xt[(i>>2)%3],9080992,.4);if(n(i,a,e*l,e*u,-.1,1,_,t),!(i&3)){let t=V(o,i,e*(l-.02),.22),n=V(o,a,e*(u-.02),.22),r=.12;zt.quad(t,[t[0]+(n[0]-t[0])*r,t[1],t[2]+(n[2]-t[2])*r],[t[0]+(n[0]-t[0])*r,1+t[1]-.22,t[2]+(n[2]-t[2])*r],[t[0],1+t[1]-.22,t[2]],1711656)}let r=Math.floor(i/12)+(e>0?5:0),s=i%12==0;if(n(i,a,e*l,e*u,1,m-.28,s?J(1316380):jt(Zt[r*7%Zt.length],0,.25)),n(i,a,e*l,e*u,m-.28,m,J(14673134)),m>=3.5){let t=e*(l+.27),n=e*(u+.27),r=i*o.ds/1.3,s=(i+1)*o.ds/1.3,c=1.6,d=c/1.3,f=V(o,i,t,m),p=V(o,a,n,h),g=V(o,a,n,h+c),_=V(o,i,t,m+c);en.push(...f,...p,...g,...f,...g,..._),tn.push(r,0,s,0,s,d,r,0,s,d,r,d),i&1||(zt.surface(...Vt),zt.box(f[0],f[1]+c/2,f[2],.1,c,.1,o.theta[i],$t[2],32),zt.surface(...Gt))}}else n(i,a,e*l,e*u,.22,m,g,(an(a,e),g));Math.abs(h-m)>.01&&zt.tri3(V(o,i,e*l,m),V(o,a,e*u,m),V(o,a,e*u,h),g,g,g);let t=d&&i>>3&1?J(16722902):d?J(5857908):Yt;zt.quad(V(o,i,e*l,m),V(o,a,e*u,h),V(o,a,e*(u+v),h),V(o,i,e*(l+v),m),t);let r=V(o,i,e*(l+v),-.9),s=V(o,a,e*(u+v),-.9);zt.quad(r,s,V(o,a,e*(u+v),h),V(o,i,e*(l+v),m),y)}}gt(z,o,t=>{if(e>0&&o.pitTaper[t]>.02)return null;let n=e>0?o.leftWall[t]:o.rightWall[t];return e>0?[n-1.8,n,.06,0]:[-n,-n+1.8,.06,0]})}zt.surface(...Ut);{let e=po(r),t=e.snow?16251903:e.accent;for(let n=0;n<s;n++){let r=(n+1)%s,i=o.pitWallH[n],a=o.pitWallH[r];if(i<.08||a<.08)continue;let c=o.pitWall[n],l=o.pitWall[r],u=c+.42,d=l+.42;zt.quad(V(o,n,c,.02),V(o,r,l,.02),V(o,r,l,a),V(o,n,c,i),e.wall),zt.quad(V(o,n,u,.02),V(o,n,u,i),V(o,r,d,a),V(o,r,d,.02),e.plinth),zt.quad(V(o,n,c,i),V(o,r,l,a),V(o,r,d,a),V(o,n,u,i),t)}}if(st(zt,T.walls,`walls`,!0,!0),en.length){let e=K(new c);e.setAttribute(`position`,new R(en,3)),e.setAttribute(`uv`,new R(tn,2)),e.computeVertexNormals();let t=new B(e,T.fence);t.name=`fence`,t.matrixAutoUpdate=!1,t.updateMatrix(),t.renderOrder=2,i.add(t)}if(r.snowbanks){let e=new ot,t=[J(16251903),J(14149366),J(15660283)];for(let n of[1,-1])for(let r=0;r<s;r++){let i=(r+1)%s;if(n>0&&(o.pitTaper[r]>.02||o.pitTaper[i]>.02))continue;let a=n>0?o.leftWall[r]:o.rightWall[r],c=n>0?o.leftWall[i]:o.rightWall[i],l=n*(a+.5),u=n*(a+5.4),d=n*(c+.5),f=n*(c+5.4),p=t[(r>>2)%3];e.quad(V(o,r,l,1.55),V(o,i,d,1.55),V(o,i,f,.05),V(o,r,u,.05),p),e.quad(V(o,r,l,.02),V(o,r,l,1.55),V(o,i,d,1.55),V(o,i,d,.02),t[0])}st(e,T.deco,`snowbanks`,!0,!0)}{let e=[];for(let t=0;t<s;t+=1){if(!o.kerb[t]||o.runoff[t]<8)continue;let n=o.kappaS[t]>0?-1:1;if(n>0&&o.pitTaper[t]>.02)continue;let r=n>0?o.leftWall[t]:o.rightWall[t];for(let i=0;i<2;i++){let a=(t+1)%s,c=i*.5,l=Q(o.px[t]+o.nx[t]*n*(r-.6),o.px[a]+o.nx[a]*n*(r-.6),c),u=Q(o.pz[t]+o.nz[t]*n*(r-.6),o.pz[a]+o.nz[a]*n*(r-.6),c);e.push([l,Q(o.py[t]+o.liftAt(t,n*(r-.6)),o.py[a]+o.liftAt(a,n*(r-.6)),c),u,t*2+i])}}let t=K(xt([new Dt(.58,.58,.5,8,1,!0),new ze(.58,8).rotateX(-Math.PI/2).translate(0,.25,0)])),n=new Ie,r=new j,a=[16119285,15083039,2763312,2763312];for(let o of ho(e,320,60,e=>[e[0],e[2]])){let e=new tt(t,T.tire,o.length*3);o.forEach(([t,i,o,s],c)=>{for(let l=0;l<3;l++)n.makeTranslation(t,i+.25+l*.5,o),e.setMatrixAt(c*3+l,n),e.setColorAt(c*3+l,r.setHex(a[(s+l)%4]))}),e.computeBoundingSphere(),e.name=`tyres`,e.frustumCulled=!0,e.castShadow=!0,e.receiveShadow=!0,i.add(e),(i.userData.lowNoCast||=[]).push(e)}}let X=new ot(!0),Z=new ot(!0),sn=new ot,cn=r.night?new ot:null,ln=new ot(!0),un=new ot,dn=r.night?new ot:null,fn=Fe((n.seed??7)*23+11),pn=()=>{let e=fn();return e<.35?1711658:e<.85?15251552:10473710},mn=(e,t,n,r,i,a,o,s=!1)=>{cn?(s?dn:cn).box(e,t,n,r,i,a,o,pn(),48):(s?un:sn).box(e,t,n,r,i,a,o,16777215,48)};function hn(e,t,n,r,i,a,o,s,c,l,u=!0,d=15262938,f=!1){let p=r<0?-1:1;for(let m=0;m<l;m++){let h=i+(m+.5)/l*(a-i),g=(t,i)=>n===`a`?e(r+p*t,i,h):e(h,i,r+p*t),_=(e,t,r)=>n===`a`?[e,t,r]:[r,t,e],v=g(.08,o);if(mn(v[0],v[1],v[2],..._(.04,c,s),t,f),!u)continue;let y=g(.04,o);ln.box(y[0],y[1],y[2],..._(.08,c+.16,s+.16),t,d,32);let b=g(.1,o-c/2-.1);ln.box(b[0],b[1],b[2],..._(.2,.12,s+.34),t,d)}}let gn=[3819104,5662078,9080210,13618114,2895153,9866096,6252112,8012358,11048548,10115664,9347768,12365462,4868690,7240810],_n=xa.map(e=>jt(J(e.c1),8421504,.15).getHex()),vn=(e,t)=>{let r=Math.sin(e*12.9898+t*78.233+(n.seed??7)*1.7)*43758.5453;return r-Math.floor(r)},yn=[15845792,14262899,11038794,8014381],bn=[],xn=[];{let e=o.halfAt(0),n=o.thetaAt(0),r=10133931,a=1185052,s=(e+2.55)*2;X.surface(.6,.38);for(let t of[1,-1]){let i=o.at(0,t*(e+2.55));X.box(i.x,i.y+4.7,i.z,.72,9.4,.72,n,r),X.box(i.x,i.y+.35,i.z,1.45,.7,1.45,n,a),X.box(i.x,i.y+9.28,i.z,1.05,.55,1.05,n,a)}let c=o.at(0,0);X.box(c.x,c.y+9.72,c.z,s+1.1,.55,.95,n,r),X.box(c.x,c.y+10.08,c.z,s+1.35,.16,1.15,n,14146530),X.box(c.x,c.y+9.32,c.z,s,.18,1.2,n,a);let l=[],u=[],d=0,f=new t(Math.sin(n),0,Math.cos(n));for(let e=0;e<5;e++){let t=(e-2)*2.55,i=o.at(-.15,t);X.box(i.x,i.y+8.58,i.z,1.85,1.28,.38,n,460812),X.box(i.x,i.y+9.18,i.z,2,.08,.48,n,r);let a=H(Xe,i.x,i.y+8.58,i.z,16777215,n,1.15,.82,.1),s=H(Xe,i.x,i.y+8.58,i.z,16777215,n,1.5,1.08,.05);a.translate(-f.x*.26,0,-f.z*.26),s.translate(-f.x*.32,0,-f.z*.32);let c=a.attributes.position.count,p=s.attributes.position.count;u.push({c0:d,cn:c,h0:d+c,hn:p}),d+=c+p,l.push(a,s)}X.surface();let p=K(xt(l)),m=K(new _t({vertexColors:!0,fog:!1,toneMapped:!1})),h=new B(p,m);h.name=`startlights`,h.frustumCulled=!1,i.add(h),v={geo:p,pods:u,mat:m},on(0)}let Sn=0;function Cn(e,t,n,i,a,s=null){let c=1.15,l=o.at(e,t),u=o.thetaAt(e),d=Math.cos(u),f=-Math.sin(u),p=Math.sin(u),m=Math.cos(u),h=i*2;if(!U(`stand`,l.x+d*(h/2+1)*a,l.z+f*(h/2+1)*a,h+5,n+3,u))return!1;let g=r.standPalettes?r.standPalettes[Sn++%r.standPalettes.length]:null;if(l.y=Ae.hi,s!=null&&s>l.y){l.y=s;let e=s-Ae.lo+.8;X.box(l.x+d*(h/2+.5)*a,Ae.lo-.8+e/2,l.z+f*(h/2+.5)*a,h+1.5,e,n+1,u,g?g.wall:9277593)}else Me(X,l.x+d*(h/2+.5)*a,l.z+f*(h/2+.5)*a,h+5,n+3,u,9277593);let _=(e,t,n)=>[l.x+d*e*a+p*n,l.y+t,l.z+f*e*a+m*n];for(let t=0;t<i;t++){let r=t*2;X.box(l.x+d*(r+1)*a,l.y+(t+1)*c/2,l.z+f*(r+1)*a,2,(t+1)*c,n,u,e=>e===4?t&1?12764362:11843262:g?g.risers[t&1]:t&1?4872824:4082792,32);for(let i=.5;i<n-.5;i+=1.05){if(Math.abs((i+6)%12-6)<.9){i%12<1.05&&X.box(l.x+d*(r+1)*a+p*(i-n/2),l.y+(t+1)*c+.03,l.z+f*(r+1)*a+m*(i-n/2),2,.06,1.3,u,7238268,32);continue}if(I()<.07)continue;let o=_(r+1,(t+1)*c,i-n/2),s=Math.floor(i/7),h=Math.floor(t/3),g=vn(s+e*.01,h)<.2,v=I()<.5?gn[Math.floor(I()*gn.length)]:g?_n[Math.floor(vn(h,s+e*.01)*_n.length)]:gn[(Math.floor(i/6)*5+t*3)%gn.length];bn.push([o[0],o[1],o[2],u,v,yn[Math.floor(I()*yn.length)]])}}let v=i*2,y=i*c+3.6;X.box(l.x+d*(v+.35)*a,l.y+(y-.4)/2,l.z+f*(v+.35)*a,.5,y-.4,n+.6,u,g?g.wall:8225420);for(let e of[-1,1]){let t=e*(n/2+.15),r=i*c+1.1;X.quad(_(0,0,t),_(v+.3,0,t),_(v+.3,r,t),_(0,1.1,t),g?g.wall:9080472)}let b=v+1.4,x=v*.18,S=y,C=y+1.5;X.quad(_(b,S,-n/2-1),_(b,S,n/2+1),_(x,C,n/2+1),_(x,C,-n/2-1),g?g.roof:14277600),X.quad(_(b,S+.3,-n/2-1),_(b,S+.3,n/2+1),_(x,C+.3,n/2+1),_(x,C+.3,-n/2-1),g?g.roof:12896464),X.quad(_(x,C-.35,-n/2-1),_(x,C-.35,n/2+1),_(x,C+.45,n/2+1),_(x,C+.45,-n/2-1),g?g.fascia:2777016),X.quad(_(b,S-.6,-n/2-1),_(b,S-.6,n/2+1),_(b,S+.3,n/2+1),_(b,S+.3,-n/2-1),10330538);let w=Math.max(2,Math.round(n/10));for(let e=0;e<=w;e++){let t=-n/2+e/w*n;if(X.box(l.x+d*(v+.5)*a+p*t,l.y+y/2,l.z+f*(v+.5)*a+m*t,.45,y,.45,u,5593702),X.quad(_(v+.5,S-2.4,t),_(v+.5,S-.05,t),_(x+.6,C-.1,t),_(x+.6,C-.45,t),4869978),e<w){let r=-n/2+(e+1)/w*n,i=v+.78;X.quad(_(i,.4,t),_(i,.75,t),_(i,y-.6,r),_(i,y-.95,r),5922666)}}for(let e=-n/2+12;e<n/2-4;e+=24)X.quad(_(v+.08,i*c,e-1),_(v+.08,i*c,e+1),_(v+.08,i*c+2.2,e+1),_(v+.08,i*c+2.2,e-1),1447966),X.quad(_(v+.62,0,e-1),_(v+.62,0,e+1),_(v+.62,2.4,e+1),_(v+.62,2.4,e-1),1447966);X.box(l.x+d*-.75*a,l.y+1.25,l.z+f*-.75*a,.08,.08,n,u,10133672);for(let e=-n/2;e<=n/2+.01;e+=n/Math.max(2,Math.round(n/6)))X.box(l.x+d*-.75*a+p*e,l.y+.65,l.z+f*-.75*a+m*e,.08,1.3,.08,u,10133672,32);for(let e=-n/2+4;e<n/2-4;e+=8){let t=xa[Math.floor(I()*xa.length)];X.box(l.x+d*-.3*a+p*e,l.y+1.6,l.z+f*-.3*a+m*e,.3,1.3,7,u,t.c1),X.box(l.x+d*-.35*a+p*e,l.y+1.6,l.z+f*-.35*a+m*e,.3,.4,7,u,t.c2)}let T=l.x+v/2*d*a,E=l.z+v/2*f*a;ve(T,l.y,E,v+3,n+2,u,1.4),Te(T,E,n/2+v);for(let e=-n/2+3;e<n/2;e+=14)xn.push([l.x+d*(v+1.2)*a+p*e,l.y+y+.3,l.z+f*(v+1.2)*a+m*e,u,I()]);return!0}Cn(-30,-(o.halfAt(0)+18),140,7,-1),Cn(60,-(o.halfAt(0)+18),70,5,-1);for(let[e,t,n]of[[600,1,60],[1470,-1,50]]){let r=Math.floor(e/o.ds)%s;for(let i of[14,20,28,40])if(Cn(e,t*((t>0?o.leftWall[r]:o.rightWall[r])+i),n,4,t))break}{let e=po(r),t=o.halfAt(0),n=t+19,i=o.at(-10,n+9),a=o.thetaAt(0);Ee.push({kind:`pitbuilding`,x:i.x,z:i.z,w:20,l:217,yaw:a,exempt:!0});let s=o.at(-10,n),c=Math.hypot(s.x-i.x,s.z-i.z)||1,l=(s.x-i.x)/c,u=(s.z-i.z)/c,d=Math.sin(a),f=Math.cos(a),p=(e,t,n)=>[i.x+l*e+d*n,i.y+t,i.z+u*e+f*n],m=(e,t,n,r,i,o,s,c,l)=>{let u=p(t,n,r);e.box(u[0],u[1],u[2],i,o,s,a,c,l)},h=e=>{let t=o.at(e,n);return(t.x-i.x)*d+(t.z-i.z)*f};m(Z,0,3,0,18,6,215,e.wall),m(Z,0,.3,0,18.3,.6,215.3,e.plinth),X.box(i.x,i.y+6.3,i.z,20,.6,217,a,e.roof);let g=xa.map((e,t)=>h(o.boxU(t))).sort((e,t)=>e-t),_=[-107.2,107.2];for(let e=0;e+1<g.length;e++)_.push((g[e]+g[e+1])/2);for(let t of _)m(Z,9.2,3,t,.5,6,.6,e.trim,32);if(m(Z,0,8.1,0,12,3,211,e.upper),cn)for(let e=-102;e<=102.1;e+=3){let t=p(6.04,8.1,e);mn(t[0],t[1],t[2],.06,1.9,2.84,a)}else m(sn,6.04,8.1,0,.06,1.9,209,16777215,48);ln.surface(.6,.35),Z.surface(.6,.35);for(let t=-103.5;t<=103.6;t+=3)m(ln,6.08,8.1,t,.12,2,.16,e.fascia,48);Z.surface(),m(Z,.6,9.75,0,14.4,.3,213.4,e.roof),m(Z,7.75,9.65,0,.3,.6,213.4,e.fascia),Z.surface(.6,.35),m(Z,8.8,7.65,0,.08,.08,213,e.trim);for(let t=-106;t<=106.1;t+=4)m(ln,8.8,7.12,t,.08,1.05,.08,e.trim,48);Z.surface(),ln.surface();for(let t of[-1,1])m(Z,6.2,1.15,t*107.55,1.3,2.3,.1,e.door),m(Z,6.2,2.4,t*107.6,1.7,.16,.2,e.trim),hn(p,a,`f`,t*107.5,-7,3.5,3.4,1.5,1.3,3),m(Z,-7.6,3,t*107.53,1,6,.06,e.trim),hn(p,a,`f`,t*105.5,-4.5,4.5,8.1,1.6,1.4,2);hn(p,a,`a`,-9,-100,100,4.6,1.4,1,24);for(let t of[-80,-40,0,40,80])m(Z,-9.05,1.8,t,.1,3.6,5,e.door),m(Z,-9.1,3.75,t,.2,.3,5.4,e.fascia);ve(i.x,i.y,i.z,20,217,a,2),Te(i.x,i.z,120);let v=o.at(-10,n+12),y=(v.x-i.x)*d+(v.z-i.z)*f;if(m(Z,3,9.5,y,12,5,40,e.upper),cn)for(let e=-17.5;e<=17.6;e+=2.5){let t=p(9.04,9.9,y+e);mn(t[0],t[1],t[2],.06,3.4,2.34,a)}else m(sn,9.04,9.9,y,.06,3.4,39.2,16777215,48);ln.surface(.6,.35);for(let t=-18.75;t<=18.8;t+=2.5)m(ln,9.08,9.9,y+t,.12,3.5,.16,e.fascia,48);ln.surface(),m(Z,3.6,12.2,y,14.4,.4,42,e.roof),m(Z,3.6,12.55,y,14.6,.3,4,e.accent),Z.surface(.6,.35);for(let t of[-1,1])m(Z,0,14.6,y+t*15,.16,4.4,.16,e.trim),m(Z,0,16.9,y+t*15,.3,.2,.3,e.accent);if(Z.surface(),xa.forEach((r,i)=>{let s=o.boxU(i),c=o.at(s,n-.15);X.box(c.x,c.y+1.9,c.z,.4,3.8,11.5,a,e.door),X.box(c.x,c.y+4.2,c.z,.5,.9,11.5,a,r.c1),X.box(c.x,c.y+4.9,c.z,.55,.3,11.5,a,r.c2);let l=h(s);m(Z,10.55,4.15,l,1.7,.14,10.6,e.awning),m(Z,10.7,3.95,l,1.35,.1,10.4,r.c1);let u=o.at(s,t+12.5);X.box(u.x,u.y+.4,u.z,1.4,.8,1.4,a,r.c1);let d=o.at(s,n+9);X.box(d.x,d.y+10.6,d.z,3,1.4,4,a,e.trim),X.box(d.x,d.y+11.5,d.z,1.2,.4,1.2,a,r.c2),xn.push([o.at(s,n-1).x,o.at(s,n-1).y+6.6,o.at(s,n-1).z,a,i/10])}),m(Z,10.35,5.22,0,2.6,.22,214,e.canopy),m(Z,11.5,4.95,0,.16,.46,214,e.fascia),e.snow&&(m(Z,.2,9.98,0,13.8,.32,212,16054267),m(Z,9.15,6.58,0,2.4,.22,214,16251903)),e.glow&&cn){if(e.neon)m(cn,11.58,4.7,0,.06,.1,208,e.glow);else for(let t=-90;t<=90.1;t+=18)m(cn,10.15,4.55,t,.22,.22,.22,e.glow)}if(e.crenel)for(let t=-100;t<=100.1;t+=8)m(ln,8.55,6.55,t,.85,.55,1.45,e.trim);for(let e of[-98,98]){let t=p(11.5,0,e);for(let e=0;e<3;e++)X.box(t[0],t[1]+.32+e*.5,t[2],1.05,.46,1.05,a+.35,e===1?15921910:1842210)}for(let t=0;t<7;t++){let r=-80+t*38,i=o.at(r,n+32+t%2*8),s=xa[t%xa.length];U(`tent`,i.x,i.z,10,15,a)&&(i.y=Ae.hi,Me(X,i.x,i.z,10,15,a,e.plinth),X.box(i.x,i.y+1.6,i.z,9,3.2,14,a,e.wall),X.box(i.x,i.y+3.5,i.z,10,.8,15,a,s.c1),ve(i.x,i.y,i.z,9,14,a,1.3))}let b=o.at(150,n+13);Ee.push({kind:`tower`,x:b.x,z:b.z,w:9,l:9,yaw:a,exempt:!0});{let e=Math.cos(a),t=-Math.sin(a),n=(n,r,i)=>[b.x+e*n+d*i,b.y+r,b.z+t*n+f*i],r=(e,t,r,i,o,s,c,l,u)=>{let d=n(t,r,i);e.box(d[0],d[1],d[2],o,s,c,a,l,u)};r(Z,0,.75,0,5.8,1.5,5.8,10133158);for(let e of[{y:3.65,h:4.3,w:5.2},{y:8.15,h:4.3,w:4.9},{y:12.65,h:4.3,w:4.6},{y:17.05,h:4.1,w:4.3}]){r(Z,0,e.y,0,e.w,e.h,e.w,14343910),r(Z,0,e.y+e.h/2+.08,0,e.w+.34,.26,e.w+.34,9344158);for(let[t,n]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Z,t*(e.w/2-.16),e.y,n*(e.w/2-.16),.38,e.h*.92,.38,12896204,32);let t=e.w/2+.03,n=e.w*.34,i=e.h*.55;for(let a of[-1,1])r(Z,a*t,e.y+.15,0,.08,i,n,2896960,48),r(Z,0,e.y+.15,a*t,n,i,.08,2896960,48),r(sn,a*(t+.05),e.y+.15,0,.04,i*.72,n*.62,16777215,48),r(sn,0,e.y+.15,a*(t+.05),n*.62,i*.72,.04,16777215,48)}r(Z,0,19.7,0,8.4,.4,8.4,5264991),r(cn||sn,0,21.4,0,7.4,3,7.4,cn?9071684:16777215,32),Z.surface(.6,.35),ln.surface(.6,.35);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Z,e*3.65,21.4,t*3.65,.3,3,.3,2764600);r(ln,0,20.15,0,7.5,.5,7.5,2764600);for(let e of[-1.85,0,1.85])for(let t of[-1,1])r(ln,t*3.67,21.4,e,.12,3,.12,2764600,32),r(ln,e,21.4,t*3.67,.12,3,.12,2764600,32);Z.surface(),ln.surface(),r(Z,0,23.2,0,8.6,.6,8.6,15083039),Z.surface(.6,.35);for(let e of[-1,1])r(Z,e*4.1,20.95,0,.07,.07,8.3,11844288),r(Z,0,20.95,e*4.1,8.3,.07,.07,11844288);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])r(Z,e*4.1,20.45,t*4.1,.07,1,.07,11844288);r(Z,1.5,25.1,1.5,.15,3.2,.15,10133672),Z.surface(),r(Z,1.5,26.85,1.5,.35,.35,.35,15083039)}ve(b.x,b.y,b.z,8,8,a,1.4)}{let e=-1,t=0;for(let t=0;t<s;t++)if(o.sectionName(t)===`Citadel Squeeze`){e=t;break}if(e>=0){for(let n=e;n<s;n++)if(o.sectionName(n)!==`Citadel Squeeze`){t=n;break}let n=e*o.ds+18,r=o.thetaAt(n),i=o.halfAt(n)+1.1,a=i+2.5;for(let e of[1,-1])for(let t of[3.2,4.5,6,8,11]){let c=Math.max(e>0?o.leftWall[Math.floor(n/o.ds)%s]:o.rightWall[Math.floor(n/o.ds)%s],i)+t,l=o.at(n,e*c);if(U(`gatehouse`,l.x,l.z,5,5,r)){a=Math.max(a,c),l.y=Ae.hi,Me(X,l.x,l.z,5,5,r,Jt[1]),X.box(l.x,l.y+6,l.z,5,12,5,r,Jt[0]);for(let e=-1;e<=1;e+=2)for(let t=-1;t<=1;t+=2)X.box(l.x+Math.cos(r)*e*1.9+Math.sin(r)*t*1.9,l.y+12.6,l.z-Math.sin(r)*e*1.9+Math.cos(r)*t*1.9,1.1,1.2,1.1,r,Jt[2]);break}}let c=o.at(n,0);X.box(c.x,c.y+10.6,c.z,a*2,2.4,4.4,r,Jt[1]),X.box(c.x,c.y+12.1,c.z,a*2,.7,4.8,r,Jt[3]);let l=Math.floor((e+t)/2),u=null;for(let e=-140;e<=140;e+=8)for(let t=-140;t<=140;t+=8){let n=o.px[l]+e,r=o.pz[l]+t,i=o.clearance(n,r),a=i-Math.hypot(e,t)*.08;i>=24&&(!u||a>u.score)&&(u={x:n,z:r,c:i,score:a})}if(u&&U(`keep`,u.x,u.z,30,30,0)){let e={x:u.x,y:Ae.hi,z:u.z};Me(X,e.x,e.z,30,30,0,Jt[3]),X.box(e.x,e.y+8,e.z,22,16,22,0,Jt[0]),X.box(e.x,e.y+16.4,e.z,24,.8,24,0,Jt[2]);for(let t of[-1,1])for(let n of[-6,0,6])for(let r of[6.5,12])Z.box(e.x+t*11.03,e.y+r,e.z+n,.08,1.7,.35,0,1381914),Z.box(e.x+n,e.y+r,e.z+t*11.03,.35,1.7,.08,0,1381914);Z.box(e.x,e.y+2.1,e.z+11.04,3,4.2,.1,0,1841688),Z.box(e.x,e.y+4.5,e.z+11.15,3.8,.6,.3,0,Jt[3]),ve(e.x,e.y,e.z,24,24,0,3),Te(e.x,e.z,36);for(let[t,n]of[[-1,-1],[-1,1],[1,-1],[1,1]]){let r=e.x+t*12,i=e.z+n*12;X.box(r,e.y+11,i,6,22,6,Math.PI/4,Jt[1]),X.box(r,e.y+22.5,i,7,1.2,7,Math.PI/4,Jt[3]),X.box(r,e.y+24.2,i,1.2,2.2,1.2,0,11550768),xn.push([r,e.y+25.3,i,0,.05])}for(let t=-9;t<=9;t+=3)for(let n of[-1,1]){let r=t/3&1?2:1.4;X.box(e.x+n*11.6,e.y+16.7+r/2,e.z+t,1.4,r,1.4,0,Jt[3]),X.box(e.x+t,e.y+16.7+r/2,e.z+n*11.6,1.4,r,1.4,0,Jt[3])}for(let t=0;t<12;t++){let n=t/12*Math.PI*2,r=e.x+Math.cos(n)*26,i=e.z+Math.sin(n)*26,a=-n;if(!U(`wallseg`,r,i,3,9,a))continue;let o=Ae.hi,s=3+t%3*1.2,c=o-Ae.lo+.8;X.box(r,o+s/2-c/2,i,3,s+c,9,a,Jt[t%4])}}}}for(let e=0;e<11;e++){let t=(e+.5)/11*E,n=Math.floor(t/o.ds)%s;if(o.pitTaper[n]>.02||t<330&&t>E-260)continue;let r=o.kappaS[n]>0?-1:1,i=(r>0?o.leftWall[n]:o.rightWall[n])+5.2;if(r>0&&o.pitTaper[n]>.02)continue;let a=o.at(t,r*i),c=o.thetaAt(t);U(`marshal`,a.x,a.z,7,4,c)&&(a.y=Ae.hi,Me(X,a.x,a.z,7,4,c,14343651),X.box(a.x,a.y+1.1,a.z,2.4,2.2,2.2,c,16250871),X.box(a.x,a.y+2.35,a.z,3,.4,2.8,c,16742938),X.box(a.x-Math.cos(c)*r*2.2,a.y+.9,a.z+Math.sin(c)*r*2.2,.5,1.8,.5,c,16742938),X.box(a.x-Math.cos(c)*r*2.2,a.y+2.05,a.z+Math.sin(c)*r*2.2,.45,.45,.45,c,15845792),X.box(a.x-Math.cos(c)*r*2.9,a.y+1.7,a.z+Math.sin(c)*r*2.9,.3,.3,1.6,c,5593702),X.box(a.x-Math.cos(c)*r*2.9,a.y+2.3,a.z+Math.sin(c)*r*2.9,.3,.9,.9,c,16765471),ve(a.x,a.y,a.z,2.4,2.2,c,.8),Te(a.x,a.z,5))}let wn=[];{let e=0;for(let t=0;t<26&&e<16;t++){let n=(t+.3)*(E/26),r=Math.floor(n/o.ds)%s;if(o.pitTaper[r]>.02||o.runoff[r]<6)continue;let i=t&1?1:-1;if(i>0&&o.pitTaper[r]>.02)continue;let a=(i>0?o.leftWall[r]:o.rightWall[r])+5.5,c=o.at(n,i*a),l=o.thetaAt(n);if(!Se(c.x,c.z,8))continue;let u=4.8,d=3.6;if(!U(`billboard`,c.x,c.z,2,16,l))continue;c.y=Ae.hi,Me(X,c.x,c.z,2,16,l,5593702),X.box(c.x,c.y+d+u/2,c.z,.5,5.6,15.8,l,2106155);let f=[Math.sin(l),Math.cos(l)];for(let e of[-1,1])X.box(c.x+f[0]*e*(15/2-1.2),c.y+d/2,c.z+f[1]*e*(15/2-1.2),.6,d,.6,l,5593702);wn.push({x:c.x,y:c.y+d+u/2,z:c.z,ry:l+(i>0?-Math.PI/2:Math.PI/2),w:15,h:u,id:e}),ve(c.x,c.y,c.z,.6,15,l,.8),Te(c.x,c.z,10),e++}}if(r.houses){let e=Fe((n.seed??7)*7+31),t={farm:{wall:[14209732,11028538,13221800,9071178],roof:[6961710,4869718,8014390],trim:15789282},chalet:{wall:[7029288,8015408,5912610],roof:[15265524,14542574],trim:15260872},villa:{wall:[15920352,15392712,16184042],roof:[12083258,11031866,12873800],trim:3828378},pueblo:{wall:[14247484,2072218,15246380,13780602,15852228],roof:[9059368,11029552],trim:16182488,flat:!0},adobe:{wall:[12094048,11041362,12884592],roof:[6965814,8018500],trim:3811872,flat:!0},cabin:{wall:[4863526,5915184,4075042],roof:[2767408,3422778],trim:13156512}}[r.houses]||null;for(let n=0,i=0;t&&n<160&&i<12;n++){let n=Math.floor(e()*s),a=e()<.5?1:-1,c=a*((a>0?o.leftWall[n]:o.rightWall[n])+16+e()*80),l=o.px[n]+o.nx[n]*c,u=o.pz[n]+o.nz[n]*c,d=6+e()*3,f=9+e()*6,p=3.1+e()*1.6,m=o.theta[n]+(e()-.5)*.9+(e()<.4?Math.PI/2:0);if(l<-720||l>800||u<-480||u>960||!Se(l,u,10)||r.sea&&r.sea.mask(l,u)>.02||!U(`house`,l,u,d+1,f+1,m,2))continue;if(Ae.hi-Ae.lo>2.6){Ee.pop();continue}let h=Ae.hi;Me(X,l,u,d+.6,f+.6,m,9077880);let g=t.wall[Math.floor(e()*t.wall.length)],_=t.roof[Math.floor(e()*t.roof.length)],v=Math.cos(m),y=-Math.sin(m),b=Math.sin(m),x=Math.cos(m),S=(e,t,n)=>[l+v*e+b*n,h+t,u+y*e+x*n],C=r.houses,w=C===`farm`&&fn()<.3,T=w?p*1.8:p,E=(e,t,n,r,i,a,o,s,c)=>{let l=S(t,n,r);e.box(l[0],l[1],l[2],i,a,o,m,s,c)};E(Z,0,T/2,0,d,T,f,g,32),(C===`farm`||C===`cabin`||C===`chalet`)&&E(Z,0,.25,0,d+.16,.5,f+.16,9077880,32);let D=0;if(t.flat){Z.box(l,h+T+.2,u,d+.5,.4,f+.5,m,_);for(let e of[-1,1])E(Z,e*(d/2+.1),T+.7,0,.3,.6,f+.5,g),E(Z,0,T+.7,e*(f/2+.1),d+.2,.6,.3,g);for(let e=0;e<6;e++){let t=(e+.5)/6*f-f/2;E(Z,d/2+.45,T-.3,t,.9,.22,.22,5914154)}if(fn()<.5){let e=fn()<.5?-1:1;E(Z,0,.8,e*(f/2+2.6),d,1.6,.35,g);for(let t of[-1,1])E(Z,t*(d/2-.17),.8,e*(f/2+1.3),.35,1.6,2.6,g)}}else if(C===`villa`){D=d*(.3+e()*.1),e();let t=.6,n=d/2+t,r=f/2+t,i=Math.max(0,r-n);Z.quad(S(-n,T-.15,-r),S(-n,T-.15,r),S(0,T+D,i),S(0,T+D,-i),_),Z.quad(S(n,T-.15,r),S(n,T-.15,-r),S(0,T+D,-i),S(0,T+D,i),_);for(let e of[-1,1])Z.tri(S(-n,T-.15,e*r),S(n,T-.15,e*r),S(0,T+D,e*i),jt(_,0,.12));if(fn()<.5){let e=fn()<.5?-1:1,t=d/2+2.4;for(let n of[-f*.3,f*.3])E(Z,e*t,1.2,n,.18,2.4,.18,15261904,32);E(Z,e*t,2.45,0,.2,.18,f*.66,15261904);for(let t=0;t<5;t++)E(Z,e*(d/2+1.25),2.6,(t/4-.5)*f*.6,2.7,.12,.14,14208180)}}else{D=d*(.34+e()*.14);let t=C===`chalet`?1.1:.55,n=d/2+t,r=f/2+t;Z.quad(S(-n,T-.15,-r),S(-n,T-.15,r),S(0,T+D,r),S(0,T+D,-r),_),Z.quad(S(n,T-.15,r),S(n,T-.15,-r),S(0,T+D,-r),S(0,T+D,r),_);for(let e of[-1,1])Z.tri(S(-d/2,T,e*f/2),S(d/2,T,e*f/2),S(0,T+d/2*D/n,e*f/2),g);if(e()<.7&&C!==`cabin`&&X.box(...S(d*.22,T+D*.75,f*.2),.9,D*.9+.8,.9,m,5917248),C===`chalet`){for(let e of[-1,1])E(Z,e*(n-.1),T-.05,0,.3,.25,2*r,16054524);let e=fn()<.5?-1:1,t=e*(f/2+.6);E(Z,0,T-.6,t,d*.8,.16,1.2,5912610),E(Z,0,T+.35,e*(f/2+1.15),d*.8,.1,.08,5912610);for(let t=0;t<=6;t++)E(Z,(t/6-.5)*d*.78,T-.1,e*(f/2+1.15),.08,.9,.08,5912610,48)}if(C===`farm`&&fn()<.4){let e=fn()<.5?-1:1,t=T*.55,n=f*.5;E(Z,e*(d/2+1.1),t/2,0,2.2,t,n,jt(g,0,.1),32),Z.quad(S(d/2*e,t+.9,-n/2-.2),S(d/2*e,t+.9,n/2+.2),S(e*(d/2+2.5),t-.1,n/2+.2),S(e*(d/2+2.5),t-.1,-n/2-.2),_)}if(C===`cabin`){let e=fn()<.5?-1:1;E(Z,d*.2,(T+D+1.2)/2,e*(f/2+.55),1.2,T+D+1.2,1.1,7762538),Z.quad(S(d/2,T-.3,-f*.4),S(d/2,T-.3,f*.4),S(d/2+2.2,T-.9,f*.4),S(d/2+2.2,T-.9,-f*.4),_);for(let e of[-f*.38,0,f*.38])E(Z,d/2+2.05,(T-.9)/2,e,.2,T-.9,.2,4863526,32)}}for(let e of[-1,1]){let n=Math.max(2,Math.round(f/3.2));for(let r=0;r<n;r++){let i=(r+.5)/n*f-f/2;if(e>0&&r===Math.floor(n/2))E(Z,e*(d/2+.04),1.05,i,.1,2.1,1.1,t.trim,48);else for(let n of w?[1.75,1.75+p*.8]:[1.75])if(hn(S,m,`a`,e*d/2,i-.5,i+.5,n,1.1,1.15,1,!0,C===`villa`||C===`adobe`?15789282:t.trim),C===`villa`)for(let r of[-1,1])E(Z,e*(d/2+.05),n,i+r*.85,.06,1.3,.45,t.trim,48)}}ve(l,h,u,d,f,m,1.2),Te(l,u,Math.max(d,f)*.75),i++}}let Tn=[];if(r.buildings===`block`){let e=[2765124,1844278,3420234,2371652,3811904],t=[16722902,2617599,11992892,16769354,16734780];for(let n=0,r=0;n<56&&r<18;n++){let i=(n+.37)*(E/56)%E,a=Math.floor(i/o.ds)%s;if(o.pitTaper[a]>.04||o.runoff[a]>11)continue;let c=n%3==0?1:-1;if(c>0&&o.pitTaper[a]>.02)continue;let l=(c>0?o.leftWall[a]:o.rightWall[a])+7.5,u=o.at(i,c*l),d=o.thetaAt(i),f=11+n%4*3,p=7+n%5*2.4;if(!Se(u.x,u.z,6)||!U(`block`,u.x,u.z,10,f+1,d))continue;u.y=Ae.hi,Me(X,u.x,u.z,9,f,d,1711656);let m=e[n%e.length],h=o.at(i,c*(l+1)),g=Math.hypot(h.x-u.x,h.z-u.z)||1,_=(h.x-u.x)/g,v=(h.z-u.z)/g,y=Math.sin(d),b=Math.cos(d),x=(e,t,n)=>[u.x+_*e+y*n,u.y+t,u.z+v*e+b*n],S=(e,t,n,r,i,a,o,s,c)=>{let l=x(t,n,r);e.box(l[0],l[1],l[2],i,a,o,d,s,c)};S(Z,0,p/2,0,9,p,f,m,32),X.box(u.x,u.y+p+.35,u.z,9.5,.7,f+.5,d,1185052);let C=p*(.4+.5*fn()),w=9*.15,T=6.3,D=f*.7;S(Z,w,p+C/2,0,T,C,D,jt(m,16777215,.06),32),S(Z,w,p+C+.3,0,6.6,.6,D+.3,1185052);let O=-9/2,k=Math.max(2,Math.round(f/2.5));hn(x,d,`a`,O,-f*.46,f*.46,1.8,f*.92/k-.2,2.8,k,!1);for(let e=0;e<=k;e++)S(ln,-4.58,1.8,(e/k-.5)*f*.92,.14,2.8,.18,1053208,48);S(Z,-5.1,3.4,0,1.2,.25,f*.92,jt(m,0,.1));let A=Math.max(1,Math.floor(f/2.6));for(let e=5.2;e<p-.9;e+=3.2){hn(x,d,`a`,O,-A*1.3,A*1.3,e,1.3,1.6,A,!1);for(let t of[-1,1])hn(x,d,`f`,t*f/2,-3*1.3,3*1.3,e,1.3,1.6,3,!1,0,!0)}let j=Math.max(1,Math.floor(D/2.6));for(let e=p+1.8;e<p+C-.9;e+=3.2)hn(x,d,`a`,w-T/2,-j*1.3,j*1.3,e,1.3,1.6,j,!1,0,!0);for(let e=0;e<1+(n&1);e++)S(ln,-3,p+.7+.45,(e-.5*(n&1))*3.2,1.4,.9,1.8,6975610);if(n%3==0){if(n%2){S(ln,w,p+C+2,0,2.2,2.4,2.2,4864560);for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]])S(ln,w+e*.9,p+C+.6+.2,t*.9,.14,.8,.14,2764084)}else{S(ln,w,p+C+2.4,0,.2,2.8,D*.7,2764084);for(let e of[-1,1])S(ln,w,p+C+1,e*D*.33,.16,2,.16,2764084)}}ve(u.x,u.y,u.z,9,f,d,1.1),Te(u.x,u.z,Math.max(f,9)*.55),Tn.push([u.x,u.y+p*.72,u.z,d,9.35,.42,f*.82,t[n%t.length]]),Tn.push([u.x,u.y+1.5,u.z,d,9.25,.32,f*.66,t[(n+2)%t.length]]),r++}}if(r.scenery||typeof n.def.scenery==`function`){let e={T:o,S:r,group:i,keep:K,std:Ne,addMesh:st,stand:Cn,sectorize:ho,site:(e,t,n,r,i=!1)=>!i&&!Se(t,n,r*.8)||!U(e,t,n,null,r)?null:(Te(t,n,r*.8),Ae.lo),free:Se,groundAt:vt},t=[r.scenery,n.def.scenery].filter(e=>typeof e==`function`).map(t=>t(e)).filter(Boolean);N=t.length?{update(e){for(let n of t)n.update?.(e)}}:null}if(st(X,T.walls,`props`,!0,!0),Tn.length){let e=new tt(Xe,K(new _t({color:new j(3.2,3.2,3.2)})),Tn.length),t=new j;Tn.forEach(([n,r,i,a,o,s,c,l],u)=>{e.setMatrixAt(u,lt.compose(pt.set(n,r,i),De.setFromEuler($e.set(0,a,0)),We.set(o,s,c))),e.setColorAt(u,t.setHex(l))}),e.frustumCulled=!1,e.name=`neon`,i.add(e)}for(let e of wn){let t=K(nt(e.id)),n=K(r.neon?new _t({map:t,color:new j(1.15,1.15,1.15)}):Ne({map:t})),a=K(new A(e.w,e.h));for(let t of[0,1]){let r=new B(a,n);r.position.set(e.x,e.y,e.z),r.rotation.y=e.ry+(t?Math.PI:0),r.translateZ(.3),r.castShadow=!1,r.receiveShadow=!0,i.add(r)}}{let e=K(new le(.6,.94,.46).translate(0,.47,0)),n=K(new le(.38,.38,.38).translate(0,1.14,0)),r=new tt(e,K(Ze(Ne({roughness:.88}),!0)),bn.length),a=new tt(n,K(Ze(Ne({roughness:.85}),!1)),bn.length),o=new Ie,s=new x,c=new t(1,1,1),l=new t,u=new t(0,1,0),d=new j;bn.forEach(([e,t,n,i,f,p],m)=>{let h=.92+m*37%17*.01;o.compose(l.set(e,t,n),s.setFromAxisAngle(u,i),c.set(1,h,1)),r.setMatrixAt(m,o),a.setMatrixAt(m,o),r.setColorAt(m,d.setHex(f)),a.setColorAt(m,d.setHex(p))});for(let e of[r,a])e.name=`crowd`,e.computeBoundingSphere(),e.frustumCulled=!0,e.castShadow=!0,e.receiveShadow=!0,i.add(e),(i.userData.lowNoCast||=[]).push(e)}{for(let e=-90;e<150;e+=30){let t=o.at(e,-(o.halfAt(e)+o.runR[Math.floor((e%E+E)%E/o.ds)%s]+3.6));U(`flag`,t.x,t.z,null,1.2)&&xn.push([t.x,vt(t.x,t.z),t.z,o.thetaAt(e),I()])}let e=K(new le(.32,9,.32).translate(0,4.5,0)),t=K(new A(2.2,1.28,6,1).translate(1.1,0,0)),n=new tt(e,K(Ne({color:14212066,metalness:.35,roughness:.45})),xn.length);ue=new tt(t,K(et(Ne({side:2,roughness:.72}))),xn.length);let a=new Ie,c=new j,l=r.flagColors||[15083039,16765471,2912224,16777215,3523690,16742938];de=xn.map(([e,t,r,i,o],s)=>(n.setMatrixAt(s,a.makeTranslation(e,t,r)),ue.setColorAt(s,c.setHex(l[Math.floor(o*997)%l.length])),{x:e,y:t+7.9,z:r,yaw:i+Math.PI/2,ph:o*6.28})),n.frustumCulled=!1,ue.frustumCulled=!1,n.castShadow=!0,ue.castShadow=!0,i.add(n,ue)}let En=(e,t)=>{if(t&&o.clearance(t[0],t[1])>=e+Oe&&Se(t[0],t[1],e))return t;let n=0,i=0;for(let e=0;e<s;e++)n+=o.px[e],i+=o.pz[e];n/=s,i/=s;let a=null;for(let t=-300;t<=300;t+=10)for(let s=-300;s<=300;s+=10){let c=n+t,l=i+s,u=o.clearance(c,l);if(u<e+Oe+2||!Se(c,l,e)||r.sea&&r.sea.mask(c,l)>.05)continue;let d=-Math.abs(u-e-12)-Math.hypot(t,s)*.05;(!a||d>a.sc)&&(a={x:c,z:l,sc:d})}return a&&[a.x,a.z]};if(r.landmark===`ferris`){let e=En(35,[55,135])||[55,135],n=e[0],r=e[1],a=mt(n,r,{}),o=a+27+6;U(`ferris`,n,r,null,35),fe=new Qe,fe.position.set(n,0,r),fe.rotation.y=.55;let s=[],c=[],l=(e,n,r)=>new t(e,n,r);for(let e of[-1.4,1.4]){for(let t=0;t<24;t++){let n=t/24*Math.PI*2,r=(t+1)/24*Math.PI*2;s.push(W(l(Math.cos(n)*27,Math.sin(n)*27,e),l(Math.cos(r)*27,Math.sin(r)*27,e),.7,t&1?16250871:15083039)),s.push(W(l(Math.cos(n)*27*.55,Math.sin(n)*27*.55,e),l(Math.cos(r)*27*.55,Math.sin(r)*27*.55,e),.45,16765471))}for(let t=0;t<12;t++){let n=t/12*Math.PI*2;s.push(W(l(0,0,e),l(Math.cos(n)*27,Math.sin(n)*27,e),.4,16250871))}}s.push(W(l(0,0,-2.2),l(0,0,2.2),2.2,16765471));let u=new B(K(xt(s)),K(Ne({vertexColors:!0})));u.position.y=o,u.castShadow=!0,u.receiveShadow=!1,u.frustumCulled=!1,fe.add(u),fe.userData.wheel=u;for(let e of[-3.2,3.2])c.push(W(l(0,o,e*.7),l(-27*.55,a-.2,e*2.2),.9,2912224),W(l(0,o,e*.7),l(27*.55,a-.2,e*2.2),.9,2912224));c.push(W(l(-27*.55,a+.6,-7),l(-27*.55,a+.6,7),1,5593702),W(l(27*.55,a+.6,-7),l(27*.55,a+.6,7),1,5593702));let d=new B(K(xt(c)),u.material);d.castShadow=!0,d.receiveShadow=!0,d.frustumCulled=!1,fe.add(d);let f=xt([H(Xe,0,0,0,16777215,0,2.8,2,2.4),H(Xe,0,1.25,0,2238513,0,3.2,.5,2.8)]);pe=new tt(K(f),K(Ne({vertexColors:!0})),16);let p=[15083039,16765471,2912224,3523690,16742938,16736162],m=new j;for(let e=0;e<16;e++)pe.setColorAt(e,m.setHex(p[e%p.length]));pe.userData={hubY:o,Rw:27,NG:16,rot:0},pe.frustumCulled=!1,pe.castShadow=!0,fe.add(pe),i.add(fe),Te(n,r,45),ve(n,a,r,3.8,18,.55+Math.PI/2,1.5),ve(n,a,r,32,12,.55,2);let h=new ot;for(let e=0;e<5;e++){let t=n+Math.cos(e*1.3)*30+6,i=r+18+Math.sin(e*1.3)*10+e*3,a=mt(t,i,{});U(`stall`,t,i,null,3.5)&&(h.box(t,a+1.3,i,4,2.6,3,e,[15083039,16765471,2912224,3523690,16742938][e]),h.box(t,a+2.9,i,4.8,.5,3.8,e,16250871),ve(t,a,i,4,3,e,.8))}st(h,T.deco,`stalls`,!0,!0)}if(r.landmark===`lighthouse`){let e=En(12,r.lighthouseAt),t=new ot;if(e&&U(`lighthouse`,e[0],e[1],null,12)){let[n,o]=e,s=Ae.hi,c=[];for(let e=0;e<6;e++)c.push(H(new Dt(3.4-e*.22,3.6-e*.22,34/6,10),n,s+(e+.5)*(34/6),o,e&1?15083039:16250871));c.push(H(new Dt(3.4,3.4,.8,10),n,s+34+.4,o,2764086)),c.push(H(new Dt(2.2,2.2,3,8),n,s+34+2.3,o,16773288)),c.push(H(new p(2.8,2.6,8),n,s+34+5.1,o,2764086)),c.push(H(new a(3.3,.06,4,24).rotateX(Math.PI/2),n,s+34+1.8,o,2764086));for(let e=0;e<12;e++){let r=e/12*Math.PI*2;t.box(n+Math.cos(r)*3.3,s+34+1.3,o+Math.sin(r)*3.3,.08,1,.08,0,2764086,48)}t.box(n+3.62,s+1.2,o,.14,2.4,1.3,0,3811872),t.box(n+3.7,s+2.55,o,.3,.25,1.7,0,16250871);let l=new B(K(xt(c)),K(Ne({vertexColors:!0})));l.castShadow=!0,l.receiveShadow=!0,l.frustumCulled=!1,i.add(l),t.box(n+8,s+2,o+2,7,4,9,.3,15921126),t.box(n+8,s+4.6,o+2,8,1.2,10,.3,3824266),st(t,T.deco,`cottage`,!0,!0);let u=K(new p(4,60,6,1,!0).translate(0,-30,0).rotateZ(Math.PI/2)),d=new B(u,K(new _t({color:16774336,transparent:!0,opacity:r.night?.22:.07,depthWrite:!1,side:2,fog:!1})));d.position.set(n,s+34+2.3,o),d.frustumCulled=!1,i.add(d),fe=null,i.userData.beacon=d,ve(n,s,o,8,8,0,2),Te(n,o,22)}}if(r.landmark===`lodge`){let e=En(14,r.lodgeAt);if(e&&U(`lodge`,e[0],e[1],16,22,.4)){let[t,n]=e,r=Ae.hi,i=new ot;Z.box(t,r+2.2,n,14,4.4,18,.4,7027236,32),i.box(t,r+5.1,n,17.2,1.5,21.2,.4,16054267);{let e=Math.cos(.4),a=-Math.sin(.4),o=Math.sin(.4),s=Math.cos(.4),c=(i,c,l)=>[t+e*i+o*l,r+c,n+a*i+s*l];for(let e of[-1,1])hn(c,.4,`a`,e*7,-7.5,7.5,2.6,1.3,1.4,5,!0,15260872);let l=c(0,3.6,10.2);i.box(l[0],l[1],l[2],7,.25,2.6,.4,4860444);for(let e of[-1,1]){let t=c(e*3.2,1.75,11.2);i.box(t[0],t[1],t[2],.25,3.5,.25,.4,4860444,32)}}i.box(t,r+5.9,n,15,.35,19,.4,14017264),i.box(t+5,r+7.4,n-3,2.1,3.6,2.1,.4,4860444),i.box(t+5,r+9.5,n-3,2.6,.55,2.6,.4,2763310),i.box(t-2.2,r+3.1,n+9.1,2.4,1.8,.35,.4,16765562),i.box(t+2.4,r+3.1,n+9.1,2.4,1.8,.35,.4,16765562),st(i,T.deco,`lodge`,!0,!0),ve(t,r,n,16,20,.4,2),Te(t,n,18)}}if(r.landmark===`tower`){let e=En(8,r.towerAt);if(e&&U(`tower`,e[0],e[1],null,7)){let[t,n]=e,r=Ae.hi,i=new ot;for(let e=0;e<4;e++)i.box(t+(e<2?-1:1)*1.3,r+7,n+(e%2?-1:1)*1.3,.45,14,.45,0,4863012);i.box(t,r+14.6,n,5.6,.45,5.6,.2,3811872);let a=4074526;for(let[e,o]of[[1,7],[7,13.5]])for(let s of[-1,1])i.quad([t+s*1.32,r+e,n-1.3],[t+s*1.32,r+e+.25,n-1.3],[t+s*1.32,r+o+.25,n+1.3],[t+s*1.32,r+o,n+1.3],a),i.quad([t+s*1.32,r+e,n+1.3],[t+s*1.32,r+e+.25,n+1.3],[t+s*1.32,r+o+.25,n-1.3],[t+s*1.32,r+o,n-1.3],a),i.quad([t-1.3,r+e,n+s*1.32],[t-1.3,r+e+.25,n+s*1.32],[t+1.3,r+o+.25,n+s*1.32],[t+1.3,r+o,n+s*1.32],a),i.quad([t+1.3,r+e,n+s*1.32],[t+1.3,r+e+.25,n+s*1.32],[t-1.3,r+o+.25,n+s*1.32],[t-1.3,r+o,n+s*1.32],a);for(let e of[-1,1])i.box(t+e*.3,r+7.2,n+1.75,.08,14.4,.08,0,5917242);for(let e=.4;e<14.4;e+=.45)i.quad([t-.3,r+e,n+1.75],[t+.3,r+e,n+1.75],[t+.3,r+e+.06,n+1.75],[t-.3,r+e+.06,n+1.75],5917242);let o=(e,r)=>[t+Math.cos(.2)*e+Math.sin(.2)*r,n-Math.sin(.2)*e+Math.cos(.2)*r];for(let e of[-1,1]){let t=o(e*2.7,0);i.box(t[0],r+15.8,t[1],.08,.08,5.4,.2,3811872),t=o(0,e*2.7),i.box(t[0],r+15.8,t[1],5.4,.08,.08,.2,3811872)}for(let[e,t]of[[-1,-1],[-1,1],[1,-1],[1,1]]){let n=o(e*2.7,t*2.7);i.box(n[0],r+15.3,n[1],.1,1,.1,.2,3811872)}i.box(t,r+16.4,n,4.4,2.8,4.4,.2,6964786),i.box(t,r+18.4,n,6.2,.55,6.2,.2,1454626),i.box(t,r+15.2,n+2.3,1.1,1.3,.2,.2,13164704),st(i,T.deco,`tower`,!0,!0),ve(t,r,n,6,6,0,1.2),Te(t,n,10)}}if(r.landmark===`arch`){let e=En(12,r.archAt),t=.3;if(e&&U(`arch`,e[0],e[1],8,22,t)){let[n,r]=e,a=Ae.hi,o=new ot,s=Math.sin(t),c=Math.cos(t);for(let e of[-1,1]){let i=n+s*e*8,l=r+c*e*8;o.box(i,a+8,l,2.2,16,2.2,t,1447970),o.box(i,a+16.5,l,2.8,1.1,2.8,t,16722902)}o.box(n,a+15.2,r,1.6,1.3,18.2,t,1184796),st(o,T.deco,`arch`,!0,!0);let l=new B(K(new le(1.1,.55,16)),K(new _t({color:new j(2617599).multiplyScalar(3)})));l.position.set(n,a+15.2,r),l.rotation.y=t,l.frustumCulled=!1,l.name=`archglow`,i.add(l),ve(n,a,r,6,16,t,1.4),Te(n,r,14)}}st(Z,T.facade,`facades`,!0,!0),st(sn,T.glass,`glass`,!1,!0),cn&&st(cn,T.glow,`glow`,!1,!1),i.userData.hiDetail=[[ln,T.facade,`facadesHi`,!0],[un,T.glass,`glassHi`,!1],[dn,T.glow,`glowHi`,!1]].filter(([e])=>e&&e.p.length).map(([e,t,n,r])=>st(e,t,n,r,!0));{let e=r.treePalettes||(r.trees===`desert`?[[6060626,6718554,5271628,7309920],[8222288,9076824,7105098,9866340]]:r.trees===`coastal`?[[3508794,4496448,5679688,2782778],[5020230,6465618,3440450,8041568],[4166232,3508794,5809766,2519612]]:r.trees===`alpine`?[[1862456,3050054,1332012,3971669],[2383412,1723948,3111488,1457958]]:r.trees===`forest`?[[1326626,1858096,995352,2386744],[1722920,1193500,2779704,796692],[1987120,1459240,2910272,1058840]]:r.trees===`street`?[[3500860,4160070,2906676,4884048]]:[[3832368,4885560,5937726,3041836],[4490287,6067766,7774778,3501868],[3106352,4028982,2644524,4885052],[12884532,13807172,10134074,12092974],[12084266,10767910,13138992,12884532],[3832368,12884532,12084266,5937726]]),a=[],c=(e,t,n,i)=>{if(e<-730||e>810||t<-490||t>970||!Se(e,t,3)||ht(e,t)<7)return!1;let o=mt(e,t,ft),s=ft.e;if(o>(r.treeMaxH??26)||r.sea&&o<r.sea.level+1.2)return!1;let c=r.trees===`desert`?n===0?.7+I()*.45:.6+I()*.7:(.8+I()*1.1)*(r.treeScale||1);return U(`tree`,e,t,null,2.6*c)?(a.push({x:e,y:o,z:t,s:c,kind:n,col:i[Math.floor(I()*i.length)],yaw:I()*6.28,variant:Math.floor(I()*3),far:s>110}),!0):!1},l=(t,n)=>{let i=e[Math.floor(I()*e.length)],a=r.trees===`desert`||r.trees===`street`,o=(a?14:6)+I()*12,s=a?4+Math.floor(I()*7):14+Math.floor(I()*(r.trees===`forest`?26:32)),l=I()<(r.trees===`alpine`?.46:r.trees===`forest`?.62:r.trees===`street`?.12:.38),u=0;for(let e=0;e<s*2&&u<s;e++){let e=I()*6.28,r=Math.sqrt(I())*o;c(t+Math.cos(e)*r,n+Math.sin(e)*r,I()<(l?.8:.25)?0:1,i)&&u++}return u},u=r.treeNear??130,d=r.treeFar??60;for(let e=0,t=0;e<1500&&t<u;e++){let e=Math.floor(I()*s),n=I()<.5?1:-1,r=n*((n>0?o.leftWall[e]:o.rightWall[e])+11+I()*55),i=o.px[e]+o.nx[e]*r,a=o.pz[e]+o.nz[e]*r;!Se(i,a,4)||ht(i,a)<9||l(i,a)&&t++}for(let e=0,t=0;e<900&&t<d;e++){let e=-710+I()*1500,n=-470+I()*1420;!Se(e,n,4)||ht(e,n)<9||l(e,n)&&t++}let f=Fe((n.seed??7)*31+17),p=()=>Math.floor(f()*1e6),m={temperate:[[ro(p(),{h:8.2,r:1.8,droop:.32}),ro(p(),{h:7.4,r:2.3,droop:.38}),ro(p(),{h:5.6,r:1.7,droop:.28})],[no(p(),{h:7.4,r:2.6,squash:.85}),no(p(),{h:8.2,r:2.1,squash:1.2}),no(p(),{h:6.8,r:3,squash:.7})]],alpine:[[ro(p(),{h:8.4,r:1.9,droop:.4,snow:!0}),ro(p(),{h:7.4,r:2.3,droop:.45,snow:!0}),ro(p(),{h:6.4,r:2,droop:.36,snow:!0})],[ro(p(),{h:5.4,r:2.1,droop:.42,snow:!0}),ro(p(),{h:4.8,r:2.2,droop:.48,snow:!0}),no(p(),{h:6.6,r:2.2,squash:.95,shade:.8,cards:18})]],forest:[[ro(p(),{h:9.4,r:2,droop:.45}),ro(p(),{h:8.6,r:2.4,droop:.5}),ro(p(),{h:7.2,r:1.9,droop:.42})],[no(p(),{h:7.8,r:2.7,squash:.95,shade:.88}),no(p(),{h:8.4,r:2.3,squash:1.15,shade:.85}),no(p(),{h:7,r:2.9,squash:.8,shade:.9})]],coastal:[[io(p(),{h:8.2,bend:1.1}),io(p(),{h:7.2,bend:.6}),io(p(),{h:8.8,bend:1.5})],[ao(p(),{r:2.2,h:2.4}),ao(p(),{r:1.8,h:1.9}),no(p(),{h:3.6,r:1.8,squash:.8,cards:18})]],desert:[[oo(p()),oo(p()),oo(p())],[ao(p(),{r:2,h:1.2,tuftMix:.5}),ao(p(),{r:2.4,h:1,tuftMix:.4}),ao(p(),{r:1.7,h:1.3,tuftMix:.6})]],street:[[no(p(),{h:6.8,r:2.2,squash:.95}),no(p(),{h:7.4,r:2,squash:1.1})],[no(p(),{h:6.4,r:2.4,squash:.85}),no(p(),{h:7,r:2.1,squash:1})]],autumn:[[no(p(),{h:6.2,r:2.9,squash:.72}),no(p(),{h:7.2,r:2.7,squash:.85}),no(p(),{h:5.4,r:2.4,squash:.8})],[no(p(),{h:8,r:2.4,squash:1.1}),no(p(),{h:7,r:3,squash:.7}),no(p(),{h:6.4,r:2.2,squash:1})]]}[r.trees]||null,h=r.trees===`temperate`||r.trees===`autumn`||r.trees===`alpine`||r.trees===`forest`?new Map(m.flat().map((e,t)=>[e,co(e.species,{...e.dims,seed:t+1})])):null,g=[],_=new Ie,v=new x,y=new t,b=new t,S=new t(0,1,0),C=new j,w=(e,t,n,r)=>{let a=new tt(K(e),t,Math.max(1,n));return a.name=r.name||`trees`,a.frustumCulled=!0,a.castShadow=!!r.cast,a.receiveShadow=!0,r.noAO&&(a.userData.noAO=!0),i.add(a),a},E=(e,t,n,r=null)=>{let i=r===`conifer`;e.forEach((e,r)=>{_.compose(y.set(e.x,e.y,e.z),v.setFromAxisAngle(S,e.yaw),b.set(e.s,e.s*(.9+r%5*.06),e.s)),C.setHex(e.col).offsetHSL((e.yaw*613%1-.5)*.05+(i?.035:0),i?-.06:0,(e.yaw*977%1-.5)*.06-(i?.015:0));for(let e of t)e.setMatrixAt(r,_),n.includes(e)&&e.setColorAt(r,C)});for(let n of t)n.count=e.length,n.instanceColor&&(n.instanceColor.needsUpdate=!0),n.computeBoundingSphere()},D=e=>m[e.kind][e.variant%m[e.kind].length];if(m&&m.forEach((e,t)=>e.forEach((n,i)=>ho(a.filter(n=>n.kind===t&&n.variant%e.length===i&&!(h&&n.far)),200,16).forEach(e=>{let i=e=>e&&e.attributes.position.count>3,a=[],o=[];if(i(n.cards)){let t=w(n.cards,T.leaf,e.length,{noAO:!0});a.push(t),o.push(t)}if(n.core){let t=w(n.core,T.foliage,e.length,{cast:!0});a.push(t),o.push(t)}if(i(n.trunk)){let i=r.trees===`desert`&&t===0,s=w(n.trunk,i?T.foliage:T.trunk,e.length,{cast:i,noAO:!i});a.push(s),i&&o.push(s)}n.snow&&a.push(w(n.snow,T.leafSnow,e.length,{noAO:!0})),E(e,a,o,n.species);let s={meshes:a,n:e.length,spots:e,v:n};if(h){let t=w(h.get(n).cards,T.leaf,e.length,{noAO:!0,name:`treesFar`});E(e,[t],[t],n.species),t.visible=!1,s.lod=t}g.push(s)}))),h)for(let[e,t]of h){let n=a.filter(t=>t.far&&D(t)===e),r=e.species;if(!n.length)continue;let i=w(t.cards,T.leaf,n.length,{noAO:!0,name:`treesFar`});E(n,[i],[i],r),g.push({meshes:[i],n:n.length,spots:n,v:t,far:!0})}let O=K(new ze(2.8,8).rotateX(-Math.PI/2)),k=(e,t)=>{let n=new tt(O,T.aoInst,Math.max(1,e.length));return e.forEach((e,t)=>{_.compose(y.set(e.x+.8*e.s,e.y+.18,e.z+.6*e.s),v.identity(),b.set(e.s,1,e.s)),n.setMatrixAt(t,_)}),n.count=e.length,n.name=t,n.computeBoundingSphere(),n.renderOrder=1,n.userData.noAO=!0,i.add(n),n},A=ho(a,200,40).map(e=>k(e,`treeAO`));i.userData.trees=g;let ee=g.flatMap(e=>e.spots.slice(0,Math.floor(e.n*.4))),M=k(ee,`treeAO`);if(M.frustumCulled=!1,i.userData.treeAO={hi:A,low:M},h){let e=new Map;for(let t of ee){let n=D(t);e.has(n)||e.set(n,[]),e.get(n).push(t)}i.userData.lowTreeSrc=[...e].map(([e,t])=>{let n=new tt(h.get(e).cards,T.leaf,t.length);return n.userData.noAO=!0,E(t,[n],[n],e.species),n})}}{let e={temperate:2600,autumn:2400,coastal:2e3,forest:2600,alpine:700,desert:900,street:0}[r.trees]??0;if(e){T.grass=K(Ye(Ra(we(Ne({vertexColors:!0,map:Ia(),alphaTest:.4,roughness:.9}),{fine:.18,fineScale:4.7,mid:.2,midScale:9.1,coarse:.12,coarseScale:37,vertical:!0})),{amp:.11,h0:.04,h1:.72,freq:2.35,tag:`grass`}));let a=new tt(K(so((n.seed??7)*5+1).cards),T.grass,e),c=new Ie,l=new x,u=new t,d=new t,f=new t(0,1,0),p=new j,m=J(r.ground.g1),h=J(r.ground.g2),g=r.ground.patch,_=r.trees===`alpine`?J(9077864):r.trees===`desert`?J(9405016):null,v=g?new j(m.r*g[0]*2,m.g*g[1]*2,m.b*g[2]*2):m,y=0;for(let t=0;t<e*4&&y<e;t++){let e=Math.floor(I()*s),t=I()<.5?1:-1,n=t>0?o.leftWall[e]:o.rightWall[e];if(t>0&&o.pitTaper[e]>.02)continue;let i=t*(n+.8+33*I()*I()),g=o.px[e]+o.nx[e]*i,b=o.pz[e]+o.nz[e]*i;if(!Se(g,b,1)||ht(g,b)<.6)continue;let x=mt(g,b,{});if(r.sea&&x<r.sea.level+.6)continue;let S=.7+I()*1.1;c.compose(u.set(g,x-.03,b),l.setFromAxisAngle(f,I()*6.28),d.set(S,S*(.8+I()*.4),S)),a.setMatrixAt(y,c),_?p.copy(_).offsetHSL(0,0,(I()-.5)*.08):y%5==4?p.copy(v).multiplyScalar(1.1+I()*.15):p.copy(m).lerp(h,I()).multiplyScalar(1.1+I()*.15),a.setColorAt(y,p),y++}a.count=y,a.frustumCulled=!1,a.castShadow=!1,a.receiveShadow=!0,a.userData.noAO=!0,a.name=`tufts`,a.instanceColor&&(a.instanceColor.needsUpdate=!0),i.add(a),i.userData.tufts={mesh:a,n:y}}}{let e=[],n=r.trees===`street`?24:r.trees===`desert`?70:110;for(let t=0;t<500&&0<n;t++){let t=Math.floor(I()*s),n=I()<.5?1:-1,r=n*((n>0?o.leftWall[t]:o.rightWall[t])+5+I()*48),i=o.px[t]+o.nx[t]*r,a=o.pz[t]+o.nz[t]*r,c=.5+I()*1.1;i<-740||i>820||a<-500||a>980||U(`rock`,i,a,null,1.3*c)&&e.push({x:i,y:Ae.hi-.3*c,z:a,s:c,yaw:I()*6.28,tilt:(I()-.5)*.5,slab:I()<.4,tint:I()})}let a=(e,t)=>{let n=new Ce(1,1);n.deleteAttribute(`normal`),n.deleteAttribute(`uv`),n=se(n);let i=n.attributes.position,a=new Float32Array(i.count*3);for(let n=0;n<i.count;n++){let o=i.getX(n),s=i.getY(n),c=i.getZ(n),l=.75+.5*(wt(o*1.3+e,c*1.3+s*.9)*.7+wt(o*3.1-e,s*3.1+c*.7)*.3),u=s*l;u<-.33&&(u=-.33+(u+.33)*.2),i.setXYZ(n,o*l,u*t,c*l);let d=.7+.35*((s+1)/2)+(r.snowbanks&&s>.45?.35:0);a[n*3]=a[n*3+1]=a[n*3+2]=d}return n.setAttribute(`color`,new u(a,3)),n.computeVertexNormals(),n},c=K(we(Ne({vertexColors:!0,roughness:.95}),{fine:.3,fineScale:1.3,mid:.25,midScale:4.1,coarse:.1,coarseScale:19,bump:.5,vertical:!0})),l=new Ie,d=new x,f=new t,p=new t,m=new at,h=new j,g=r.trees===`desert`?11830106:r.trees===`alpine`?9275008:r.night?6968132:8222060,_=[],v=[];[[!1,a(3.7,1)],[!0,a(8.1,.45)]].forEach(([t,n])=>ho(e.filter(e=>e.slab===t),600,24).forEach(e=>{let r=new tt(K(n),c,e.length||1);e.forEach((e,n)=>{l.compose(f.set(e.x,e.y,e.z),d.setFromEuler(m.set(e.tilt,e.yaw,0,`YXZ`)),p.set(e.s*(t?1.3:1),e.s,e.s*(.8+n%4*.08)*(t?1.2:1))),r.setMatrixAt(n,l),r.setColorAt(n,h.setHex(g).offsetHSL(0,0,(e.tint-.5)*.18))}),r.count=e.length,r.computeBoundingSphere(),r.frustumCulled=!0,r.castShadow=!0,r.receiveShadow=!0,r.name=`rocks`,i.add(r),_.push(r),v.push(e.length)})),i.userData.rocks={meshes:_,n:v}}{let e=(e,t)=>{if(!e||t<=0)return null;let n=e.geometry.index?e.geometry.toNonIndexed():e.geometry,r=n.attributes.position,i=n.attributes.normal,a=n.attributes.uv,o=n.attributes.color,s=r.count,l=new Float32Array(t*s*3),d=i?new Float32Array(t*s*3):null,f=a?new Float32Array(t*s*2):null,p=new Float32Array(t*s*3),m=new Ie,h=new q;for(let n=0;n<t;n++){e.getMatrixAt(n,m),h.getNormalMatrix(m);let t=m.elements,c=h.elements,u=1,g=1,_=1;e.instanceColor&&(u=e.instanceColor.getX(n),g=e.instanceColor.getY(n),_=e.instanceColor.getZ(n));for(let e=0;e<s;e++){let m=r.getX(e),h=r.getY(e),v=r.getZ(e),y=(n*s+e)*3;if(l[y]=t[0]*m+t[4]*h+t[8]*v+t[12],l[y+1]=t[1]*m+t[5]*h+t[9]*v+t[13],l[y+2]=t[2]*m+t[6]*h+t[10]*v+t[14],d){let t=i.getX(e),n=i.getY(e),r=i.getZ(e);d[y]=c[0]*t+c[3]*n+c[6]*r,d[y+1]=c[1]*t+c[4]*n+c[7]*r,d[y+2]=c[2]*t+c[5]*n+c[8]*r}if(f){let t=(n*s+e)*2;f[t]=a.getX(e),f[t+1]=a.getY(e)}p[y]=(o?o.getX(e):1)*u,p[y+1]=(o?o.getY(e):1)*g,p[y+2]=(o?o.getZ(e):1)*_}}let g=new c;return g.setAttribute(`position`,new u(l,3)),d&&g.setAttribute(`normal`,new u(d,3)),f&&g.setAttribute(`uv`,new u(f,2)),g.setAttribute(`color`,new u(p,3)),g},t=new Map,n=(n,r,i=!!n?.castShadow,a=`rocks`)=>{let o=Math.floor((n?.count||0)*r),s=e(n,o);if(!s)return;let c=n.material.uuid+(i?`:s`:``)+(s.attributes.uv?`:u`:``)+(s.attributes.normal?`:n`:``),l=t.get(c);l||t.set(c,l={mat:n.material,cast:i,kind:a,noAO:!!n.userData.noAO,geos:[]}),l.geos.push(s)};if(i.userData.lowTreeSrc)for(let e of i.userData.lowTreeSrc)n(e,1,!1,`foliage`);else for(let e of i.userData.trees||[])for(let t of e.meshes)n(t,.4,!1,`foliage`);delete i.userData.lowTreeSrc;for(let e of i.userData.rocks?.meshes||[])n(e,.3);let r=[];for(let e of t.values()){let t=K(xt(e.geos));if(!t)continue;t.computeBoundingSphere();let n=K(e.mat.clone());e.mat.userData.cardSided!=null&&Ra(n,e.mat.userData.cardSided);let a=new B(t,n);a.name=`lowBake`,a.castShadow=e.cast,a.receiveShadow=!0,a.frustumCulled=!1,a.visible=!1,a.userData.bake=e.kind,e.noAO&&(a.userData.noAO=!0),i.add(a),r.push(a)}i.userData.lowBake=r}{let e=e=>{let t=e.count;return{mesh:e,n:t,mats:new Float32Array(e.instanceMatrix.array.subarray(0,t*16)),cols:e.instanceColor?new Float32Array(e.instanceColor.array.subarray(0,t*3)):null}},t=[];for(let n of i.userData.trees||[])t.push({t:n,parts:n.meshes.map(e),lod:n.lod?e(n.lod):null});let n=new Map,r=e=>{let r=e.geometry.uuid+`|`+e.material.uuid+`|`+ +!!e.castShadow,a=n.get(r);if(a)return a;let o=0;for(let n of t){for(let t of n.parts)t.mesh.geometry===e.geometry&&t.mesh.material===e.material&&t.mesh.castShadow===e.castShadow&&(o+=t.n);n.lod&&n.lod.mesh.geometry===e.geometry&&n.lod.mesh.material===e.material&&n.lod.mesh.castShadow===e.castShadow&&(o+=n.lod.n)}return a=new tt(e.geometry,e.material,Math.max(1,o)),a.count=0,a.visible=!1,a.name=e.name,a.frustumCulled=!0,a.castShadow=e.castShadow,a.receiveShadow=!0,a.boundingSphere=new b,e.userData.noAO&&(a.userData.noAO=!0),e.instanceColor&&a.setColorAt(0,new j),i.add(a),n.set(r,a),a};for(let e of t){for(let t of e.parts)t.pool=r(t.mesh);e.lod&&(e.lod.pool=r(e.lod.mesh))}i.userData.treeDraw=t,i.userData.treePool=[...n.values()]}st(z,T.ao,`ao`,!1,!1).renderOrder=1;{let e=r.horizon||(r.trees===`alpine`?`peaks`:r.neon?`city`:r.trees===`desert`?`mesa`:`hills`),t=0,a=0;for(let e=0;e<s;e++)t+=o.px[e],a+=o.pz[e];t/=s,a/=s;let l=J(r.sky.bot),u=new j,d=[],f=[],p=[],m=(e,t,n,r,i=0,a=0)=>{d.push(e,t,n),f.push(r[0],r[1],r[2]),p.push(i,a)},h=(e,t)=>r.sea&&r.sea.mask(e,t)>.25;if(typeof e==`function`)e(dt({T:o,keep:K,std:Ne,group:i}).ring,(e,t,n,r)=>m(e,t,n,r),t,a,l);else if(e===`volcano`)Ea((e,t,n,r)=>m(e,t,n,r),t,a,l);else if(e===`city`){let e=Fe(91),n=J(r.sky.bot),i=(e,t,r,i,a,o,s,c)=>{let l=[Q(a[0],n.r,.5),Q(a[1],n.g,.5),Q(a[2],n.b,.5)],u=[a[0]*.35,a[1]*.35,a[2]*.35],d=r+i;m(e[0],r,e[1],l,o,0),m(t[0],r,t[1],l,o+s,0),m(t[0],d,t[1],a,o+s,c),m(e[0],r,e[1],l,o,0),m(t[0],d,t[1],a,o+s,c),m(e[0],d,e[1],a,o,c),m(e[0],d,e[1],u,.004,.004),m(t[0],d,t[1],u,.004,.004),m(t[0],d+2.2,t[1],u,.004,.004),m(e[0],d,e[1],u,.004,.004),m(t[0],d+2.2,t[1],u,.004,.004),m(e[0],d+2.2,e[1],u,.004,.004)};for(let n=0;n<150;n++){let r=n/150*Math.PI*2+e()*.02,o=760+e()*220,s=t+Math.cos(r)*o,c=a+Math.sin(r)*o,l=34+e()*50,u=50+e()*e()*190,d=-Math.sin(r),f=Math.cos(r),p=.8-(o-760)/220*.3,m=[p*[.9,1,.85][n%3],p*.9,p],h=e(),g=l/120,_=u/120;i([s-d*l/2,c-f*l/2],[s+d*l/2,c+f*l/2],-30,u,m,h,g,_)}for(let n=0;n<90;n++){let r=n/90*Math.PI*2+e()*.03,s=560+e()*140,c=t+Math.cos(r)*s,l=a+Math.sin(r)*s,u=26+e()*36,d=30+e()*80,f=-Math.sin(r),p=Math.cos(r),m=e();if(o.clearance(c,l)<u/2+60)continue;let h=.55,g=[h*[.9,1,.85][n%3],h*.9,h];i([c-f*u/2,l-p*u/2],[c+f*u/2,l+p*u/2],-20,d,g,m,u/120,d/120)}}else{let i=[[1010,.62,1],[900,.42,.72],[800,.24,.5]],o=e===`peaks`?3951198:e===`mesa`?r.night?1183522:10510394:r.trees===`forest`?1849898:4155962,s=e===`peaks`?15265526:e===`mesa`?r.night?5915750:12615760:r.trees===`forest`?2771508:5933642,c=e===`peaks`?5399162:s,d=e===`peaks`?1977386:e===`hills`?r.trees===`forest`?1190430:2904112:o,f=g.userData.dir,p=Math.hypot(f.x,f.z)||1,_=f.x/p,v=f.z/p,y=J(r.hemi.sky),b=(e,t,n,r)=>(u.setHex(e).multiplyScalar(n),r&&(u.r*=.86,u.g*=.94,u.b=Math.min(1,u.b*1.12),u.lerp(y.clone().multiplyScalar(u.getHSL({}).l*1.2),.12)),u.lerp(l,Math.min(1,t)),[u.r,u.g,u.b]),x=k===0?180:360;i.forEach(([i,l,u],f)=>{let p=f*2.1+(n.seed??7)*.37,g=e=>{let t=0,n=Math.cos(e),r=Math.sin(e);for(let[e,i]of[[3,.5],[7,.25],[15,.15],[31,.1]])t+=i*(1-Math.abs(2*wt(n*e+p,r*e+p+f*7.3)-1));return t},y=t=>{let n=g(t);if(e===`peaks`)return 40+260*u*n**1.6;if(e===`mesa`){let e=Qi(.42,.55,n);return 10+100*u*e+e*5*wt(Math.cos(t)*60+p,Math.sin(t)*60)}return 18+85*u*n},S=e=>120+60*wt(Math.cos(e)*20+p*3,Math.sin(e)*20+f),C=2*Math.PI/x,w=e=>(y(e+3*C)-y(e-3*C))*(-Math.sin(e)*_+Math.cos(e)*v),T=e=>Math.max(-1,Math.min(1,-w(e)/12)),E=new Uint8Array(x);if(e===`peaks`)for(let e=0;e<x;e++){let t=e/x*Math.PI*2;E[e]=+(y(t)>S(t))}let D=e=>{let t=0;for(let n=-2;n<=2;n++)t+=E[(e+n+x)%x];return t>=3},O=e===`hills`&&f===2;for(let n=0;n<x;n++){let u=n/x*Math.PI*2,p=(n+1)/x*Math.PI*2,g=(u+p)/2,_=[t+Math.cos(u)*i,a+Math.sin(u)*i],v=[t+Math.cos(p)*i,a+Math.sin(p)*i],C=y(u),w=y(p),E=h(_[0],_[1]),k=h(v[0],v[1]);E&&(C=-12),k&&(w=-12);let A=D(n),j=D((n+1)%x),ee=(t,n,i,a=!1)=>{let u=T(i),p=e===`hills`?.97+.16*u:.9+.28*u,m=u<-.2;if(t===0)return b(d,l+.3,1,!1);if(t===1)return b(e===`peaks`&&f>0||e===`hills`?d:o,l+.1,(e===`hills`?1.1:1)*(1+.12*u),m);let h=t===2?n*(e===`mesa`?.9:.7):n;if(e===`mesa`)return t===2?b(o,l,p*1.25,m):b(r.night?9073824:13671012,l*.6,p,m);let g=e===`peaks`?a&&h>S(i)?s:c:t===3?s:e===`hills`?d:c;return b(g,t===3?l*.72:l*.9,p*(e===`hills`&&t===2?1.2:1),m)},M=e===`mesa`?.9:.7,te=[-45,C*.35,C*M,C],N=[-45,w*.35,w*M,w],P=[0,1,2,3].map(e=>ee(e,C,u,A)),ne=[0,1,2,3].map(e=>ee(e,w,p,j)),re=O?2:3;for(let e=0;e<re;e++)m(_[0],te[e],_[1],P[e]),m(v[0],N[e],v[1],ne[e]),m(v[0],N[e+1],v[1],ne[e+1]),m(_[0],te[e],_[1],P[e]),m(v[0],N[e+1],v[1],ne[e+1]),m(_[0],te[e+1],_[1],P[e+1]);if(O){let e=[t+Math.cos(g)*i,a+Math.sin(g)*i],n=E||k?Math.min(C,w):y(g),r=ee(2,n,g),o=ee(3,n,g),s=C+(E?0:3),c=n-(E||k?0:3),l=w+(k?0:3),u=(e,t,n,r,i,a,o,s,c,l)=>{m(e[0],t,e[1],r),m(a[0],o,a[1],c),m(a[0],s,a[1],l),m(e[0],t,e[1],r),m(a[0],s,a[1],l),m(e[0],n,e[1],i)};u(_,te[2],s,P[2],P[3],e,n*.7,c,r,o),u(e,n*.7,c,r,o,v,N[2],l,ne[2],ne[3])}}})}let _=K(new c);_.setAttribute(`position`,new R(d,3)),_.setAttribute(`color`,new R(f,3)),_.setAttribute(`uv`,new R(p,2));let v=K(new _t({vertexColors:!0,fog:!1,side:2,map:e===`city`?K(mo()):null})),y=new B(_,v);y.name=`horizon`,y.frustumCulled=!1,y.renderOrder=-9,i.add(y)}if(r.sea&&(r.sea.color=new j(r.sea.water),F=new B(K(new A(4e3,4e3).rotateX(-Math.PI/2)),K(Ne({color:r.sea.color,roughness:.18,metalness:.1,envMapIntensity:1.4}))),F.position.y=r.sea.level,F.receiveShadow=!0,F.frustumCulled=!1,F.name=`sea`,i.add(F)),r.night){let e=[],t=[];for(let n=0;n<700;n++){let n=I()*2-1,r=I()*Math.PI*2,i=Math.abs(n)*.9+.08,a=Math.sqrt(1-i*i);e.push(Math.cos(r)*a*900,i*900,Math.sin(r)*a*900);let o=.55+I()*.45;t.push(o,o,o*(.9+I()*.1))}let n=K(new c);n.setAttribute(`position`,new R(e,3)),n.setAttribute(`color`,new R(t,3)),ie=new ne(n,K(new m({size:2,sizeAttenuation:!1,vertexColors:!0,fog:!1,depthWrite:!1}))),ie.frustumCulled=!1,ie.renderOrder=-9,i.add(ie);let a=new ot,l=[],d=[];for(let e=0,t=0;e<60&&t<34;e++){let n=(e+.5)*(E/60),r=Math.floor(n/o.ds)%s,i=e&1?1:-1;if(i>0&&o.pitTaper[r]>.02)continue;let c=(i>0?o.leftWall[r]:o.rightWall[r])+4,u=o.at(n,i*c),f=o.thetaAt(n);if(!Se(u.x,u.z,2)||!U(`floodlight`,u.x,u.z,null,1.2))continue;let p=Ae.hi;a.box(u.x,p+9,u.z,.6,18,.6,f,7173248),a.box(u.x-Math.cos(f)*i*.6,p+18,u.z+Math.sin(f)*i*.6,.7,1.6,4.2,f,2764086),l.push([u.x-Math.cos(f)*i*1,p+18,u.z+Math.sin(f)*i*1,f]);{let e=o.at(n,i*Math.max(0,c-9));d.push([e.x,e.y+.09,e.z])}Te(u.x,u.z,3),t++}st(a,T.deco,`floodmasts`,!0,!0),ae=new tt(Xe,K(new _t({color:new j(16774872).multiplyScalar(3),fog:!1})),Math.max(1,l.length));let f=new Ie;l.forEach(([e,t,n,r],i)=>ae.setMatrixAt(i,f.compose(pt.set(e,t,n),De.setFromEuler($e.set(0,r,0)),We.set(.3,1.2,3.8)))),ae.count=l.length,ae.frustumCulled=!1,i.add(ae);let p=K(new ze(1,24).rotateX(-Math.PI/2)),h=new Float32Array(p.attributes.position.count*3);for(let e=0;e<p.attributes.position.count;e++){let t=p.attributes.position.getX(e),n=p.attributes.position.getZ(e),r=Math.max(0,1-Math.hypot(t,n));h.set([r,r*.95,r*.82],e*3)}p.setAttribute(`color`,new u(h,3));let g=new tt(p,K(new _t({vertexColors:!0,color:new j(...r.pool?.color??(r.neon?[.11,.1,.12]:[.15,.14,.12])),transparent:!0,blending:2,depthWrite:!1,fog:!1,polygonOffset:!0,polygonOffsetFactor:-7,polygonOffsetUnits:-7})),Math.max(1,d.length));d.forEach(([e,t,n],i)=>g.setMatrixAt(i,f.compose(pt.set(e,t,n),De.identity(),We.set(r.pool?.r??16,1,r.pool?.r??16)))),g.count=d.length,g.frustumCulled=!1,g.renderOrder=2,g.name=`floodpools`,i.add(g)}{let e=K(new d(.45,1,4,1).rotateX(-Math.PI/2));L=new tt(e,K(new _t({color:15135487,transparent:!0,opacity:.8,depthWrite:!1,fog:!1})),320),L.frustumCulled=!1,L.visible=!1,L.count=0,L.userData.max=320;for(let e=0;e<320;e++)me.push({x:0,y:-999,z:0,age:I(),life:.35+I()*.3,size:.3+I()*.4});i.add(L)}if(r.rainParticles){let e=new le(.016,.95,.016);e.translate(0,.35,0),e.rotateX(.42),oe=new tt(K(e),K(new _t({color:14018294,transparent:!0,opacity:.45,depthWrite:!1})),180),oe.frustumCulled=!1,oe.count=Math.floor(180*M),oe.name=`rainbits`;for(let e=0;e<180;e++)ce.push({x:0,y:-999,z:0,v:16+I()*14,age:1});i.add(oe)}l.add(i),Y(C);let Dn=K(new Et),On=K(new Et);i.traverse(e=>{e.isInstancedMesh&&e.castShadow&&(e.customDepthMaterial=e.instanceColor?On:Dn)}),qt(k)}function bt(e){for(let e of[_e,he,ge])e&&(i.remove(e),e.geometry.dispose?.());ve=e.filter(Boolean);let t=ve.length,n=[],r=[],a=5.2,o=(e,t,i)=>{n.push(e,.03,t),r.push(i*.16,i*.145,i*.09)};for(let e=0;e<6;e++){let t=e/6*20,n=(e+1)/6*20,r=.35+t/20*a,i=.35+n/20*a,s=(1-e/6)**1.7,c=(1-(e+1)/6)**1.7,l=s*.05,u=c*.05,d=(e,t,n,r,i,a,s,c,l)=>{o(e,t,n),o(r,i,a),o(s,c,l)};d(-r,t,l,0,t,s,0,n,c),d(-r,t,l,0,n,c,-i,n,u),d(0,t,s,r,t,l,i,n,u),d(0,t,s,i,n,u,0,n,c)}let s=new c;s.setAttribute(`position`,new R(n,3)),s.setAttribute(`color`,new R(r,3)),_e=new tt(s,new _t({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,fog:!1,side:2,forceSinglePass:!0,polygonOffset:!0,polygonOffsetFactor:-6,polygonOffsetUnits:-6}),t),_e.name=`headlights`,_e.frustumCulled=!1,_e.visible=!1,_e.renderOrder=2,he=new tt(Xe,new _t({color:new j(16774336).multiplyScalar(2.4),fog:!1}),t*2),ge=new tt(Xe,new _t({color:new j(16722458).multiplyScalar(3),fog:!1}),t*2);for(let e of[he,ge])e.frustumCulled=!1,e.visible=!1;i.add(_e,he,ge)}let St=new Ie,Ct=new Ie;function Tt(e,t){if(_e.visible=he.visible=ge.visible=e,e){_e.material.color.setScalar(.35+.65*t),ve.forEach((e,t)=>{e.pivot.updateWorldMatrix(!0,!1);let n=e.pivot.matrixWorld;_e.setMatrixAt(t,St.copy(n).multiply(Ct.makeTranslation(0,.1-e.pivot.position.y,3.1)));for(let[e,r]of[[0,-.36],[1,.36]])he.setMatrixAt(t*2+e,St.copy(n).multiply(Ct.compose(pt.set(r,.62,1.15),De.identity(),We.set(.2,.16,.12)))),ge.setMatrixAt(t*2+e,St.copy(n).multiply(Ct.compose(pt.set(r*.6,.55,-2.4),De.identity(),We.set(.18,.14,.1))))});for(let e of[_e,he,ge])e.instanceMatrix.needsUpdate=!0}}let Ot=null,kt=null,At=null;function jt(){if(z)return;let e=xt([H(new p(2.2,3.4,4).rotateX(Math.PI),0,1.7,0,16769354),H(Xe,0,5,0,16769354,0,1.5,3.2,1.5)]);kt=new B(K(e),K(new _t({vertexColors:!0,fog:!1}))),kt.visible=!1,kt.frustumCulled=!1,kt.renderOrder=5,i.add(kt);let t=xt([H(Xe,0,0,5.3,16769354,0,11,.06,.6),H(Xe,0,0,-5.3,16769354,0,11,.06,.6),H(Xe,5.3,0,0,16769354,0,.6,.06,11),H(Xe,-5.3,0,0,16769354,0,.6,.06,11)]);At=new B(K(t),K(new _t({vertexColors:!0,fog:!1}))),At.visible=!1,At.frustumCulled=!1,i.add(At);let n=(e,t)=>xt([H(Xe,0,.45,0,2237741,0,.55,.9,.35),H(Xe,0,1.15,0,e,0,.7,.8,.4),H(Xe,.45,1.2,0,t,0,.2,.7,.25),H(Xe,-.45,1.2,0,t,0,.2,.7,.25),H(Xe,0,1.85,0,16053492,0,.5,.45,.5)]),r=K(Ne({vertexColors:!0})),a=xa[0];z={group:new Qe,people:[],tires:[],jacks:[],sign:null,teamMat:r,ready:!1};for(let e=0;e<7;e++){let e=new B(K(n(a.c1,a.c2)),r);e.castShadow=!0,e.frustumCulled=!1,z.group.add(e),z.people.push(e)}for(let e=0;e<4;e++){let e=new B(K(xt([H(new Dt(.45,.45,.5,8).rotateZ(Math.PI/2),0,0,0,1710622),H(new Dt(.47,.47,.12,8).rotateZ(Math.PI/2),0,0,0,16777215)])),K(Ne({vertexColors:!0})));e.castShadow=!0,e.visible=!1,e.frustumCulled=!1,z.group.add(e),z.tires.push(e)}for(let e=0;e<2;e++){let e=new B(K(xt([H(Xe,0,.25,0,16765471,0,.8,.5,.8),H(Xe,0,.9,0,5593702,0,.25,1,.25)])),K(Ne({vertexColors:!0})));e.castShadow=!0,e.frustumCulled=!1,z.group.add(e),z.jacks.push(e)}let o=new B(K(xt([H(Xe,0,1.4,0,5593702,0,.3,2.8,.3),H(Xe,0,2.9,0,16777215,0,1.3,1.3,.1)])),K(new _t({vertexColors:!0})));o.frustumCulled=!1,z.group.add(o),z.sign=o;let s=new B(K(new le(1,1,.14)),K(new _t({color:15083039})));s.position.set(0,2.9,.07),o.add(s),z.signLamp=s,z.group.visible=!1,i.add(z.group)}function Mt(e){Ot=e}let Nt=new t,Pt=(e,t,n)=>Qi(e,t,n);function Ft(e,n){jt();let r=Ot,i=f.length,a=!1,o=!1,s=0;if(r&&r.teamIndex!=null){let e=(f.boxU(r.teamIndex)%i+i)%i,c=Math.floor(e/f.ds)%f.n,l=f.boxD(c),u=f.at(e-.6,l),d=f.thetaAt(e-.6);a=r.request&&r.stage===0||r.stage===1||r.stage===2&&!r.choice;let p=r.car?Math.hypot(r.car.group.position.x-u.x,r.car.group.position.z-u.z):99;if(o=r.stage===1&&p<70||r.stage===2||r.stage===3&&p<16,At.visible=a||o,a){kt.position.set(u.x,u.y+3.5+Math.sin(n*5)*.9,u.z),kt.rotation.y=n*1.8,kt.visible=!0;let e=1+.12*Math.sin(n*5);kt.scale.setScalar(e)}else kt.visible=!1;At.visible&&(At.position.set(u.x,u.y+.12,u.z),At.rotation.y=d,At.scale.setScalar(1+.04*Math.sin(n*6)));let m=u.x,h=u.y,g=u.z,_=d;r.car&&r.stage===2&&(m=r.car.group.position.x,h=r.car.group.position.y,g=r.car.group.position.z,_=r.car.group.rotation.y);let v=Math.cos(_),y=Math.sin(_),b=(e,t,n)=>n.set(m+v*e+y*t,h,g-y*e+v*t);if(z.group.visible=o,o){let e=r.choice&&r.serv||0,n=Pt(0,.35,e)*(1-Pt(2.05,2.4,e));s=.42*Pt(.25,.6,e)*(1-Pt(1.95,2.35,e));let i=r.stage!==2,a=r.colors||xa[r.teamIndex%xa.length],o=r.teamIndex+`:`+a.c1+`:`+a.c2;z.teamKey!==o&&(z.teamKey=o,z.people.forEach(e=>{e.geometry.dispose(),e.geometry=xt([H(Xe,0,.45,0,2237741,0,.55,.9,.35),H(Xe,0,1.15,0,a.c1,0,.7,.8,.4),H(Xe,.45,1.2,0,a.c2,0,.2,.7,.25),H(Xe,-.45,1.2,0,a.c2,0,.2,.7,.25),H(Xe,0,1.85,0,16053492,0,.5,.45,.5)])}));let c=[1.05,-1.05,1.15,-1.15],l=[1.9,1.9,-1.65,-1.65];for(let t=0;t<4;t++){let a=Math.sign(c[t]),o=[a*4.3,l[t]],s=[a*2.1,l[t]],u=Q(o[0],s[0],n),d=Q(o[1],s[1],n),f=z.people[t];b(u,d,Nt),f.position.copy(Nt),f.rotation.y=_+(a>0?-Math.PI/2:Math.PI/2),f.scale.y=1-.28*n+(n>.9?Math.sin(e*28+t)*.03:0);let p=z.tires[t],m=e<1.15?Pt(.6,1,e):1-Pt(1.2,1.7,e);p.visible=!i&&e>.6&&e<1.75,b(a*(1.1+m*1.7),l[t],Nt),p.position.copy(Nt).setY(h+.4+m*.35),p.rotation.y=_;let g=p.geometry.attributes.color,v=r.choice===`wet`?[.3,.65,1]:[1,.85,.2],y=e<1.15?[.6,.6,.6]:v;for(let e=g.count>>1;e<g.count;e++)g.setXYZ(e,y[0],y[1],y[2]);g.needsUpdate=!0}r.car&&r.car.wheels.forEach(t=>{t.visible=!(r.stage===2&&e>.65&&e<1.7)});let u=[4.7,-4.2];for(let e=0;e<2;e++){let t=z.people[4+e];b(0,Q(u[e]*1.5,u[e],n)*1,Nt),t.position.copy(Nt),t.rotation.y=_+(e?0:Math.PI),t.scale.y=1-.18*n;let r=z.jacks[e];b(0,e?-2.3:3,Nt),r.position.copy(Nt),r.rotation.y=_,r.scale.y=.2+s*2.2,r.visible=s>.01}let d=z.people[6];b(-1.4,7.4,Nt),d.position.copy(Nt),d.rotation.y=_+Math.PI,d.scale.y=1,z.sign.position.copy(Nt).add(new t(0,.2,0)),z.sign.rotation.y=_,z.signLamp.material.color.setHex(r.stage===3?3804170:15083039),z.sign.position.add(new t(Math.cos(_)*.9,0,-Math.sin(_)*.9)),E.signT=e}else r.car&&r.car.wheels.forEach(e=>{e.visible=!0})}else kt.visible=!1,At.visible=!1,z.group.visible=!1;E.lift=s}let It=[new j(r.sky.top),new j(r.sky.rainTop)],Lt=[new j(r.sky.bot),new j(r.sky.rainBot)],Rt=new j,zt=null,Bt=null,Vt=!0,Ht=null;function Ut(e){e=!!e,e!==Vt&&(Vt=e,Y({}))}function Y(e){if(C.rain=Zi(e.rain??C.rain,0,1),C.wet=Zi(e.wetness??C.wet,0,1),!l)return;let t=Math.max(C.rain,Vt&&r.ambientRain||0),n=Math.max(C.wet,Vt&&r.ambientWet||0);Ht&&(Ht.visible=Vt||n>.05),I=t,h.material.uniforms.top.value.copy(It[0]).lerp(It[1],t),h.material.uniforms.bot.value.copy(Lt[0]).lerp(Lt[1],t),h.material.uniforms.sunAmt.value=r.sky.sunGlow*(1-t),l.fog.color.copy(h.material.uniforms.bot.value),l.background.copy(l.fog.color),O.fogNear=Q(r.fog[0],Math.max(Math.min(r.fog[0],250),r.fog[0]*.75),t),O.fogFar=Q(r.fog[1],r.fog[1]*.77,t),l.fog.near=O.fogNear,l.fog.far=Math.max(l.fog.near+50,O.fogFar*te),g.intensity=Q(r.sun.intensity,r.sun.rainIntensity,t),it(),_.intensity=Q(r.hemi.intensity,r.night?r.hemi.intensity*.92:Math.max(r.hemi.intensity,.6),t),g.color.setHex(r.sun.color).lerp(Rt.setHex(r.sun.rainColor),t),_.color.setHex(r.hemi.sky).lerp(Rt.setHex(9676480),t*(r.night?.3:1)),_.groundColor.setHex(r.hemi.ground).lerp(Rt.setHex(4151882),t*(r.night?.3:1)),T.asphalt.color.setRGB(1,1,1).lerp(Rt.setRGB(.56,.6,.67),n),T.asphalt.roughness=T.pit.roughness=Q(r.mood.asphalt,Math.min(r.mood.asphalt,.42),n),T.asphalt.envMapIntensity=T.pit.envMapIntensity=Q(r.mood.asphaltEnv,r.mood.asphaltEnv+.55,n),T.pit.color.copy(T.asphalt.color),T.terrain.color.setRGB(1,1,1).lerp(Rt.setRGB(.85,.9,.92),t),T.verge.color.copy(T.terrain.color),T.asphalt.userData.uWet.value=n,T.kerb.roughness=Q(.58,.3,n),h.material.uniforms.cRain.value=t,T.gravel.color.setRGB(1,1,1).lerp(Rt.setRGB(.7,.7,.72),n),T.ao.opacity=T.aoInst.opacity=.26+.03*t;let i=r.fx.tint,a=r.night?.45:1;E.rain=t,E.sat=r.fx.sat*(1-.25*t*a),E.tint=[i[0]*(1-.13*t*a),i[1]*(1-.08*t*a),i[2]*(1-.02*t*a)],L&&(L.visible=t>.03&&M>0,L.visible||(L.count=0)),Je(),X()}function Wt(e){if(M=Zi(Number.isFinite(e)?e:1,0,1),L&&(L.visible=I>.03&&M>0,L.visible||(L.count=0)),oe){let e=Math.floor(ce.length*M);oe.visible=I>.04&&e>0,oe.count=oe.visible?e:0}}function Gt(e){te=Zi(Number.isFinite(e)?e:1,.5,2),l?.fog&&(l.fog.far=Math.max(l.fog.near+50,O.fogFar*te))}function Kt(e){for(let t of i.userData.lowNoCast||[])t.castShadow=!e}function qt(e,t=k>=2?2048:1024,n=null){if(k=Zi(Math.round(e),0,2),!l)return;t<=0?(g.castShadow=!1,ee!==0&&(ee=0,g.shadow.map?.dispose(),g.shadow.map=null)):(g.shadow.radius=n??[1,2,2.5][k],g.castShadow=!0,t!==ee&&(ee=t,g.shadow.mapSize.set(t,t),g.shadow.map?.dispose(),g.shadow.map=null));let r=k===0,a=i.userData.trees||[];if(i.userData.treePool)for(let e of i.userData.treePool)e.visible=!1,e.count=0;for(let e of a){for(let t of e.meshes)t.visible=!r,r||(t.count=Math.floor(e.n*(k>=2?1:.7)));e.lod&&(e.lod.visible=!1,e.near=!0,r||(e.lod.count=Math.floor(e.n*(k>=2?1:.7))))}if(i.userData.rocks){let e=i.userData.rocks;e.meshes.forEach((t,n)=>{t.visible=!r,r||(t.count=Math.floor(e.n[n]*(k>=2?1:.6)))})}if(i.userData.lowBake)for(let e of i.userData.lowBake)e.visible=r;if(i.userData.treeAO){for(let e of i.userData.treeAO.hi)e.visible=!r;i.userData.treeAO.low.visible=r}if(i.userData.hiDetail)for(let e of i.userData.hiDetail)e.visible=k>=1;if(i.userData.tufts){let e=i.userData.tufts;e.mesh.count=k>=2?e.n:k===1?Math.floor(e.n/2):0,e.mesh.visible=k>=1}L&&(L.userData.cap=k>=2?L.userData.max:k===1?160:70),h.material.uniforms.cOct.value=k===0?1:3,T.asphalt?.userData.setRoadBump?.(k>=1),Je()}let Jt=0,Yt=new t,Xt=new t,Zt=new t,Qt=new t(0,1,0),$t=new e,en=new Ie,tn=new Ie,nn=new t(1,1,1);function rn(e,t,n=null){if(!l)return;Jt+=e,E.time=Jt,Ve.value=Jt,Ue.value=Jt;let a=n||{x:t.position.x,y:0,z:t.position.z,half:90,dist:40};if(Ke.value.set(a.x,a.y,a.z),T.asphalt?.userData?.uTime&&(T.asphalt.userData.uTime.value=Jt,T.asphalt.userData.uRain.value=I),h.position.copy(t.position),N?.update(Jt),h.material.uniforms.cTime.value=Jt,F&&(F.position.x=t.position.x,F.position.z=t.position.z,F.material.color.copy(r.sea.color).offsetHSL(0,0,Math.sin(Jt*.7)*.012)),ie&&ie.position.copy(t.position),i.userData.beacon&&(i.userData.beacon.rotation.y=Jt*.9),k>=1&&i.userData.treeDraw){t.updateMatrixWorld(),en.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),$t.setFromProjectionMatrix(en);let e=i.userData.treePool;for(let t of e)t.count=0,t.visible=!1,t.userData.sph=!1;let n=e=>{let t=Math.min(e.mesh.count,e.n),n=e.pool;t<=0||n.count+t>n.instanceMatrix.count||(n.instanceMatrix.array.set(e.mats.subarray(0,t*16),n.count*16),e.cols&&n.instanceColor&&n.instanceColor.array.set(e.cols.subarray(0,t*3),n.count*3),n.count+=t)},r=(e,t)=>{let n=e.boundingSphere;if(!e.userData.sph){n.center.copy(t.center),n.radius=t.radius,e.userData.sph=!0;return}let r=n.center.distanceTo(t.center);if(r+t.radius<=n.radius)return;if(r+n.radius<=t.radius){n.center.copy(t.center),n.radius=t.radius;return}let i=(r+n.radius+t.radius)*.5;n.center.lerp(t.center,(i-n.radius)/r),n.radius=i};for(let e of i.userData.treeDraw){let i=e.t,a=i.lod?i.lod.boundingSphere:i.meshes[0]?.boundingSphere;for(let e of i.meshes)e.visible=!1;if(i.lod&&(i.lod.visible=!1),!a)continue;let o=!i.lod||t.position.distanceTo(a.center)-a.radius<70;if(i.lod&&(i.near=o),$t.intersectsSphere(a)){if(i.lod&&!o)n(e.lod),r(e.lod.pool,a);else for(let t of e.parts)n(t),r(t.pool,a)}}for(let t of e)t.count>0&&(t.visible=!0,t.instanceMatrix.needsUpdate=!0,t.instanceColor&&(t.instanceColor.needsUpdate=!0))}if(l.fog.near=O.fogNear+a.dist*.9,l.fog.far=Math.max(l.fog.near+50,O.fogFar*te+a.dist*1.6),g.castShadow&&ee>0){let e=a.half,t=e*2/ee,n=g.userData.dir,r=a.sx??a.x,i=a.sz??a.z;Xt.crossVectors(Qt,n).normalize(),Zt.crossVectors(n,Xt);let o=Math.round((r*Xt.x+a.y*Xt.y+i*Xt.z)/t)*t,s=Math.round((r*Zt.x+a.y*Zt.y+i*Zt.z)/t)*t,c=r*n.x+a.y*n.y+i*n.z;Yt.set(0,0,0).addScaledVector(Xt,o).addScaledVector(Zt,s).addScaledVector(n,c),g.target.position.copy(Yt),g.position.copy(Yt).addScaledVector(n,300);let l=g.shadow.camera;l.right!==e&&(l.left=-e,l.right=e,l.top=e,l.bottom=-e,l.updateProjectionMatrix()),g.shadow.normalBias=t*1.4,g.target.updateMatrixWorld()}else{let e=g.userData.dir;g.target.position.set(a.x,a.y,a.z),g.position.copy(g.target.position).addScaledVector(e,300),g.target.updateMatrixWorld()}let o=1.9+I*1.3,s=.26+I*.22;for(let e=0;e<de.length;e++){let t=de[e];tn.compose(pt.set(t.x,t.y,t.z),De.setFromEuler($e.set(Math.sin(Jt*2.4+t.ph)*.08,t.yaw+Math.sin(Jt*o+t.ph)*s,0)),nn),ue.setMatrixAt(e,tn)}if(ue.instanceMatrix.needsUpdate=!0,fe){let t=pe.userData;t.rot-=e*.045,fe.userData.wheel.rotation.z=t.rot;for(let e=0;e<t.NG;e++){let n=t.rot+e/t.NG*Math.PI*2;pe.setMatrixAt(e,tn.makeTranslation(Math.cos(n)*t.Rw,t.hubY+Math.sin(n)*t.Rw-2,0))}pe.instanceMatrix.needsUpdate=!0}if(L&&L.visible){let t=Math.min(L.userData.cap??L.userData.max,Math.floor(L.userData.max*Qi(.03,.8,I))),n=Math.floor(t*M);if(L.count=n,n>0){let t=Zi(a.dist*.55,22,90);for(let r=0;r<n;r++){let n=me[r];if(n.age+=e/n.life,n.age>=1){--n.age;let e=Math.random()*6.283,r=Math.sqrt(Math.random())*t;n.x=a.x+Math.cos(e)*r,n.z=a.z+Math.sin(e)*r*.8,n.y=mt(n.x,n.z,ft)+.14}let i=[.35,.65,.95,1.2][Math.min(3,Math.floor(n.age*4))]*n.size;tn.compose(pt.set(n.x,n.y,n.z),De.identity(),We.set(i,1,i)),L.setMatrixAt(r,tn)}L.instanceMatrix.needsUpdate=!0}}if(oe){let r=Math.floor(ce.length*M),i=I>.04&&r>0;if(oe.visible=i,oe.count=i?r:0,i){let i=Zi((n?n.dist:40)*.65,16,64),a=n||{x:t.position.x,y:t.position.y,z:t.position.z};for(let t=0;t<r;t++){let n=ce[t];n.y-=n.v*e,n.age+=e;let r=n.x-a.x,o=n.z-a.z;if(n.y<a.y-4||r*r+o*o<49){let e=Math.random()*6.283,t=7+Math.sqrt(Math.random())*Math.max(1,i-7);n.x=a.x+Math.cos(e)*t,n.z=a.z+Math.sin(e)*t,n.y=a.y+6+Math.random()*18,n.age=0}tn.makeTranslation(n.x,n.y,n.z),oe.setMatrixAt(t,tn)}oe.instanceMatrix.needsUpdate=!0}}_e&&Tt((r.night||C.rain>.05)&&ve.length>0,r.night?1:Qi(.05,.4,C.rain)),Ft(e,Jt)}function an(e){if(!l||!e)return;let t=r.mood;e.setMood({exposure:t.exposure,bloom:t.bloom,aoBlend:t.ao,contrast:t.contrast,sat:t.sat,vignette:t.vignette}),l.environmentIntensity=t.env,zt=e,Bt=null,X()}function X(){if(!l||!zt)return;let e=r.mood,t=e.envKind===`sky`?Math.round(I*4)/4:0,n=r.name+`:`+t;if(n===Bt)return;Bt=n;let i=null;if(e.envKind===`sky`){let a=e.envGain??1.35,o=(e,t=1)=>[e.r*t,e.g*t,e.b*t],s=(e,t)=>{let n=e[0]*.2126+e[1]*.7152+e[2]*.0722;return e.map(e=>e+(n-e)*t)},c=Rt.copy(It[0]).lerp(It[1],t),l=s([c.r*.62,c.g*.76,c.b],.35).map(e=>e*a*1.25),u=o(Rt.copy(Lt[0]).lerp(Lt[1],t),a),d=Rt.setHex(r.hemi.ground),f=[d.r,d.g,d.b].map(e=>(.07+e*1.5)*(1-.3*t)),p=o(Rt.setHex(r.sun.color),.6*(1-t)*Math.min(1,r.sky.sunGlow)),m=r.cloudTint??.92,h=[Q(.86,.52,t),Q(.87,.55,t),Q(.9,.6,t)].map(e=>e*m*a);i={key:n,top:l,bot:u,gnd:f,sunDir:r.sun.dir,sunCol:p,cloudCol:h,cover:r.clouds?Q(r.cloudCover??.42,.95,t):0,strips:.85*(1-t)*Math.min(1,r.sky.sunGlow*1.2)}}l.environment=zt.env(e.envKind,i),T.asphalt.envMap=T.pit.envMap=l.environment,T.glass.envMap=l.environment}function on(e){if(!v)return;let{geo:t,pods:n,mat:r}=v,i=t.attributes.color,a=Math.max(0,Math.min(n.length,e|0)),o=a>0,s=(e,t,n)=>{for(let r=e;r<e+t;r++)i.setXYZ(r,n[0],n[1],n[2])};for(let e=0;e<n.length;e++){let t=fo(e<a,o),r=[t[0]*.42,t[1]*.42,t[2]*.42];s(n[e].c0,n[e].cn,t),s(n[e].h0,n[e].hn,r)}i.needsUpdate=!0,r.color.setRGB(1,1,1)}function Z(){l&&(l.remove(i),l.fog=y,l.background=S);for(let e of o)e.dispose?.();g?.shadow.map?.dispose(),i.clear(),N=null,v=null,o.length=0,Ee.length=0,ye.length=0,l=null,z=null,de=[],me=[],be.length=0,F=ie=ae=fe=pe=ue=L=oe=_e=he=ge=null,ce=[],I=0,ve=[],i.userData={}}return{name:r.name,style:r,group:i,placements:Ee,groundAt:vt,build:yt,dispose:Z,setWeather:Y,setAmbientWeather:Ut,update:rn,setStartLights:on,setCars:bt,setPit:Mt,setQuality:qt,setShadowLite:Kt,setRainScale:Wt,setDrawScale:Gt,applyMood:an,getSunInfo:()=>g?{dir:g.userData.dir,color:g.color,night:!!r.night,sunGlow:r.sky.sunGlow??0}:null,fx:E,get quality(){return k}}}var vo={name:`desertNight`,sky:{top:395810,bot:2893138,rainTop:1053738,rainBot:2500156,sunGlow:.2},fog:[280,1300],sun:{color:11122943,intensity:1.6,dir:[.42,.78,-.32],rainColor:9082032,rainIntensity:1.5},hemi:{sky:7108800,ground:5914154,intensity:.85},pool:{color:[.34,.26,.15],r:24},ground:{g1:13212250,g2:12554322,far:12027210,rock:10115642,amp:38,rockFrom:30,patch:[.42,.4,.38],patchAmt:.5,patch2:[.56,.54,.48],patch2Amt:.45,hills:{n:10,h:[18,40],r:[80,150],flat:!0},slope:{color:10115642,from:.09,to:.22,amt:.95},strata:{scale:1.8,amt:.5}},road:{color:4672082,rubber:1,dust:[.9,.72,.45],dustAmt:.6,bump:.5},houses:`adobe`,facade:{h:.45,amt:.08},gravel:[14727288,13937516],trees:`desert`,clouds:!1,night:!0,landmark:`ferris`,fx:{sat:1,tint:[.97,.98,1.04]},cloudTint:.3,mood:{exposure:1.15,bloom:.95,env:.3,envKind:`night`,asphalt:.75,asphaltEnv:.35,ao:.65,contrast:1.16,sat:1.14,vignette:.24}};function yo(){return _o(vo)}var bo={name:`coastal`,sky:{top:809154,bot:10277621,rainTop:5664908,rainBot:10136509,sunGlow:1.1},fog:[340,1600],sun:{color:16772296,intensity:3.9,dir:[.5,.78,.38]},hemi:{sky:12115199,ground:5933636,intensity:.32},ground:{g1:6523970,g2:5799740,far:5075514,rock:11049080,amp:20,rockFrom:30,patch:[.66,.6,.36],patchAmt:.6,patch2:[.42,.48,.36],patch2Amt:.4,hills:{n:9,h:[10,24],r:[70,120]},slope:{color:11575168,from:.1,to:.24,amt:.9},strata:{scale:2.2,amt:.3}},road:{color:3487547,rubber:.95,dust:[.85,.75,.55],dustAmt:.42,bump:.5},houses:`villa`,facade:{h:.6,amt:.05},gravel:[14863512,14073994],trees:`coastal`,treeNear:130,treeFar:16,clouds:!0,cloudCover:.32,landmark:`lighthouse`,lighthouseAt:[495,360],sea:{level:0,water:1734840,sand:15127198,mask:(e,t)=>Math.max(Qi(590,650,t),Qi(500,560,e))},fx:{sat:1.05,tint:[1,1,1]},mood:{exposure:.9,bloom:.5,env:.21,contrast:1.66,sat:1.24}};function xo(){return _o(bo)}var So={name:`alpine`,sky:{top:1594556,bot:10274540,rainTop:7375010,rainBot:12175574,sunGlow:.9},fog:[320,1500],sun:{color:16774372,intensity:3.6,dir:[.25,.74,.48]},hemi:{sky:11061503,ground:8228516,intensity:.31},ground:{g1:14936818,g2:14279662,far:13030370,rock:9211282,amp:46,rockFrom:68,patch:[.44,.47,.53],patchAmt:.55,patch2:[.47,.45,.42],patch2Amt:.22,hills:{n:13,h:[30,80],r:[90,170]},slope:{color:7236198,from:.16,to:.34,amt:1},strata:{scale:3.4,amt:.16}},road:{color:3948356,rubber:.85,dust:[.9,.93,1],dustAmt:.5,bump:.5},houses:`chalet`,facade:{h:.22,amt:.2},gravel:[14673904,13227748],trees:`alpine`,treeNear:120,treeFar:48,treeMaxH:96,snowbanks:!0,clouds:!0,cloudCover:.4,landmark:`lodge`,fx:{sat:1.02,tint:[.98,.99,1.02]},mood:{exposure:.8,bloom:.4,env:.2,ao:.6,contrast:1.66,sat:1.18}};function Co(){return _o(So)}var wo={name:`forest`,sky:{top:4744318,bot:9413556,rainTop:3821668,rainBot:8360611,sunGlow:.3},fog:[300,1e3],sun:{color:14673390,intensity:2.9,dir:[-.35,.8,.3],rainColor:10925510,rainIntensity:2},hemi:{sky:11123917,ground:2771506,intensity:.42},ground:{g1:2054704,g2:1591848,far:1062430,rock:4871752,amp:16,rockFrom:40,patch:[.56,.47,.32],patchAmt:.6,patch2:[.4,.52,.34],patch2Amt:.5,hills:{n:12,h:[12,28],r:[70,130]},slope:{color:4871752,from:.14,to:.3,amt:.7},strata:{scale:2.6,amt:.2}},road:{color:3685184,rubber:.8,dust:[.36,.34,.24],dustAmt:.45,bump:.6},houses:`cabin`,facade:{h:.24,amt:.22},gravel:[6968374,5785134],trees:`forest`,treeNear:150,treeFar:64,treeMaxH:36,treeScale:1.12,puddles:!0,ambientRain:.72,ambientWet:.66,rainParticles:!0,clouds:!0,cloudCover:.97,landmark:`tower`,fx:{sat:1.12,tint:[.97,1,1]},cloudTint:.7,mood:{exposure:1.08,bloom:.5,env:.25,asphalt:.85,ao:.65,contrast:1.28,sat:1.14}};function To(){return _o(wo)}var Eo={name:`neonStreet`,sky:{top:459540,bot:2232384,rainTop:656658,rainBot:1969200,sunGlow:.08},fog:[250,1100],sun:{color:12108031,intensity:1.1,dir:[.35,.82,-.25],rainColor:9075370,rainIntensity:1},hemi:{sky:3423320,ground:1316382,intensity:.8},ground:{g1:2896188,g2:2567221,far:1711656,rock:3817548,amp:8,rockFrom:40,patch:[.6,.6,.62],patchAmt:.35,patch2:[.38,.38,.4],patch2Amt:.5,hills:null,slope:null,strata:null,grid:{size:3,amt:.3}},road:{color:4211532,rubber:.75,dust:[.5,.5,.56],dustAmt:.22,bump:.6},barrier:`concrete`,houses:null,facade:{h:.9,amt:.1},gravel:[3817548,3028030],trees:`street`,treeNear:28,treeFar:8,treeMaxH:20,treeScale:.85,night:!0,neon:!0,wall:`city`,buildings:`block`,clouds:!1,landmark:`arch`,fx:{sat:1.05,tint:[1.02,.97,1.04]},mood:{exposure:1.16,bloom:1.1,env:.45,envKind:`neon`,asphalt:.55,asphaltEnv:.42,ao:.65,contrast:1.1,sat:1.18,vignette:.24}};function Do(){return _o(Eo)}var Oo={name:`fiesta`,sky:{top:2780356,bot:15911066,rainTop:6974086,rainBot:11838618,sunGlow:1.35},fog:[360,1700],sun:{color:16764810,intensity:4,dir:[-.62,.5,-.46]},hemi:{sky:12896511,ground:8022580,intensity:.34},ground:{g1:9146174,g2:8226360,far:9076292,rock:9271924,amp:16,rockFrom:34,patch:[.7,.58,.26],patchAmt:.6,patch2:[.44,.52,.34],patch2Amt:.5,hills:{n:8,h:[8,20],r:[70,120]},slope:{color:9271904,from:.12,to:.28,amt:.7},strata:null},road:{color:3881533,rubber:1,dust:[.62,.48,.3],dustAmt:.3,bump:.5},gravel:[14264436,13211236],houses:`pueblo`,facade:{h:.5,amt:.06},trees:`temperate`,treePalettes:[[9067716,10251986,8015024,11108312],[6456378,7705668,5403696,8822860],[6456378,7705668,5403696,8822860],[14196776,15119412,12880416,7705668]],treeNear:70,treeFar:28,clouds:!0,cloudCover:.24,landmark:null,horizon:`volcano`,standPalettes:[{risers:[13131836,11553840],roof:14706746,fascia:16773328,wall:13660234},{risers:[2270110,1804936],roof:2409144,fascia:16773328,wall:2929836}],flagColors:[16751135,15218319,1487784,16765471,8015044,15026220],scenery:Ta,fx:{sat:1.04,tint:[1.03,1,.95]},mood:{exposure:.9,bloom:.45,env:.22,contrast:1.5,sat:1.28}};function ko(){return _o(Oo)}var Ao=[[478,126],[546,156],[606,125],[657,157],[699,127]],jo={5:`afgcd`,4:`fgbc`,3:`abgcd`,2:`abged`,1:`bc`},Mo={a:[0,1,1,0],g:[0,0,1,0],d:[0,-1,1,0],b:[.55,.5,0,1],c:[.55,-.5,0,1],f:[-.55,.5,0,1],e:[-.55,-.5,0,1]};function No(e){let{T:t,group:n,keep:r,std:i}=e,a=dt(e),{R:o,N:s}=a,c=[];{let e=a.solids();Ao.forEach(([n,r],i)=>{let o=a.sampleAt(n,r),c=t.kappa[o]<0?1:-1,l=(o-6+s)%s,u=a.beside(l,c,2.4),d=t.py[l],f=u.th,p=Math.cos(f),m=-Math.sin(f),h=Math.sin(f),g=Math.cos(f);e.box(u.x,d+1.6,u.z,.3,3.2,.3,4870240,f),e.box(u.x,d+4.6,u.z,3.4,3.8,.24,1777720,f);for(let t of jo[5-i]){let[n,r,i,a]=Mo[t];e.box(u.x-p*n*1.5-h*.18,d+4.6+r*1.25,u.z-m*n*1.5-g*.18,i?1.7:.38,a?1.3:.38,.1,16747044,f)}}),e.mesh(`countdown`,r(new _t({vertexColors:!0})))}let l=a.solids(),u=a.claim(`launchpad`,300,70,26,200);if(u){let{x:e,z:t,y:n}=u;l.cyl(e,n+.8,t,22,20,1.6,12170926,20);for(let[r,i]of[[-4,-4],[4,-4],[-4,4],[4,4]])l.box(e+r,n+4,t+i,1.6,5,1.6,5659752);l.cyl(e,n+33,t,4.4,4.4,52,16052714,18);for(let r of[20,44])l.cyl(e,n+r,t,4.5,4.5,1.8,2369596,18);l.cyl(e,n+65,t,4.4,.4,12,15229484,18);for(let r of[-1,1])l.cyl(e+r*6.2,n+22,t,1.9,1.9,32,14999766,12),l.cyl(e+r*6.2,n+40.5,t,1.9,.2,5,15229484,12);let r=e,i=t+13;for(let[e,t]of[[-3,-3],[3,-3],[-3,3],[3,3]])l.box(r+e,n+37,i+t,.7,72,.7,12731180);for(let e=8;e<=72;e+=8){for(let t of[-3,3])l.box(r,n+e,i+t,6.6,.45,.45,12731180);for(let t of[-3,3])l.box(r+t,n+e,i,.45,.45,6.6,12731180)}for(let r of[30,52])l.box(e,n+r,t+7.5,1.6,1,8,14210252);l.cyl(r,n+79,i,.4,.1,12,10133674,6)}for(let[e,t,n]of[[-250,38,0],[-190,40,0],[-245,120,0],[-240,300,0],[-120,295,0],[60,300,0],[150,-75,0],[-60,-70,0],[-440,130,Math.PI/2],[520,290,0]]){let r=a.claim(`hangar`,e,t,15,70);if(!r)continue;l.box(r.x,r.y+4,r.z,22,8,16,15657696,n);let i=new Dt(8,8,22.4,18,1,!1,0,Math.PI).rotateZ(Math.PI/2);l.geo(i,r.x,r.y+8,r.z,14211806,n,1,.55,1);for(let e of[-1,1])l.box(r.x+Math.sin(n)*8.06*e,r.y+3.2,r.z+Math.cos(n)*8.06*e,15,6.4,.12,3752282,n);l.box(r.x,r.y+7.2,r.z,22.2,.5,16.2,15229484,n)}for(let[e,t]of[[640,62],[676,62],[712,66],[-60,305],[-30,330],[800,90]]){let n=a.claim(`tank`,e,t,9,80);if(n){l.ball(n.x,n.y+10,n.z,7,15921386),l.cyl(n.x,n.y+10,n.z,7.12,7.12,.5,11054518,24);for(let e=0;e<6;e++)l.box(n.x+Math.cos(e)*5.4,n.y+4,n.z+Math.sin(e)*5.4,.6,9,.6,9080988)}}for(let[e,t]of[[120,70],[-80,190],[330,290],[560,70],[-420,260],[30,-45]]){let n=a.claim(`mast`,e,t,2.5,60);n&&(l.cyl(n.x,n.y+13,n.z,.4,.25,26,10133674,8),l.box(n.x,n.y+26.5,n.z,3.6,1.2,.8,16773320))}l.mesh(`spaceport`);let d=r(i({vertexColors:!0,roughness:.6,side:2}));for(let[e,t,n]of[[840,230,1.4],[-430,40,1.1],[200,305,1],[620,-10,.9]]){let r=a.claim(`dish`,e,t,8*n,90);if(!r)continue;let i=a.solids();i.cyl(r.x,r.y+4*n,r.z,2.2*n,1.2*n,8*n,14210252,10),i.mesh(`dishBase`);let s=a.solids();s.geo(new D(7,20,6,0,Math.PI*2,0,.85).rotateX(-Math.PI/2-.5),0,4.2,2.2,16052972),s.box(0,1.4,-.6,1.4,2.8,1.4,9080988);let l=s.mesh(`dish`,d);l.position.set(r.x,r.y+8*n,r.z),l.scale.setScalar(n),c.push({m:l,ph:o()*6.28})}{let t=[],n=a.solids();for(let r=0,i=0;r<700&&i<46;r++){let r=Math.floor(o()*s),c=o()<.5?1:-1,l=a.beside(r,c,16+o()*70),u=5+o()*8,d=e.site(`marsh`,l.x,l.z,u);if(d!=null){i++,e.groundAt(l.x,l.z)-d<.7&&n.cyl(l.x,d+.12,l.z,u*.75,u*.75,.06,8160948,14);for(let n=0;n<60;n++){let r=o()*6.28,i=u*(.55+o()*.5),a=l.x+Math.cos(r)*i,s=l.z+Math.sin(r)*i;t.push({x:a,y:e.groundAt(a,s),z:s,s:.7+o()*.7,sy:.8+o(),yaw:o()*6.28,col:[12098136,13151338,9407052,11045968][n%4]})}}}n.parts.length&&n.mesh(`marsh`,r(i({vertexColors:!0,roughness:.15,metalness:.2})),!1),a.scatter(`reeds`,new p(.32,1.8,4).translate(0,.9,0),t)}return{update(e){for(let t of c)t.m.rotation.y=t.ph+Math.sin(e*.12+t.ph)*1.4}}}function Po(e,t,n,r,i){let a=(e,t,n)=>Math.abs(Math.atan2(Math.sin(e-t),Math.cos(e-t)))<n;e(t,n,r,i,1010,e=>a(e,1.1,.045)?95:a(e,4.2,.03)?70:14+5*Math.sin(e*9),4867192,6049410,.42),e(t,n,r,i,860,e=>11+5*Math.sin(e*13+2)+3*Math.sin(e*37),5001280,6972488,.3)}var Fo={name:`spaceport`,sky:{top:2830200,bot:16168078,rainTop:4868716,rainBot:11049632,sunGlow:1.5},fog:[420,1900],sun:{color:16765104,intensity:3.9,dir:[-.66,.5,-.5]},hemi:{sky:11844863,ground:9472128,intensity:.55},ground:{g1:12368562,g2:11447462,far:9210482,rock:9209984,amp:3,rockFrom:40,patch:[.45,.52,.36],patchAmt:.65,patch2:[.56,.55,.52],patch2Amt:.55,hills:{n:0,h:[1,2],r:[60,80]},slope:null,strata:null},road:{color:4540238,rubber:.9,dust:[.62,.58,.5],dustAmt:.28,bump:.4},gravel:[12892320,11839632],barrier:`mixed`,houses:null,trees:`street`,treePalettes:[[6056508,6977604,5135412,7766092]],treeNear:6,treeFar:18,treeScale:.7,clouds:!0,cloudCover:.3,landmark:null,horizon:Po,standPalettes:[{risers:[3818104,3028580],roof:15657696,fascia:15229484,wall:13158080}],flagColors:[15229484,16052714,3818104,16761418],pit:{wall:15131610,plinth:8028044,upper:15921128,roof:3817568,fascia:2370120,accent:15229484,door:2764872,trim:9080988,awning:15229484,canopy:14210768,crenel:!1,snow:!1,neon:!1,glow:0},scenery:No,fx:{sat:1.02,tint:[1.02,.99,.99]},mood:{exposure:1.02,bloom:.45,env:.26,contrast:1.34,sat:1.16}};function Io(){return _o(Fo)}var Lo=[14258716,12728866,14726184,14180376,10234908,9212976],Ro=[15239452,13122592,15776810,11028508];function zo(e){let{T:t,keep:n,std:r}=e,i=dt(e),{R:o,N:s}=i,c=(n,r,i)=>e.free(n,r,i)&&t.clearance(n,r)>i+2.5,l=i.solids(),u=(e,t,n,r=80)=>{let a=i.claim(`barn`,e,t,10,r);if(!a)return;let o=Math.cos(n),s=-Math.sin(n),u=Math.sin(n),d=Math.cos(n),f=(e,t)=>[a.x+o*e+u*t,a.z+s*e+d*t],p=(e,t,r,i,o,s,c)=>{let[u,d]=f(e,r);l.box(u,a.y+t,d,i,o,s,c,n)};p(0,.4,0,10.4,1.4,14.4,9076852),p(0,3.4,0,10,5.6,14,11021346),p(0,6.9,0,8.4,1.6,14.1,11021346),p(0,8.2,0,5.6,1.2,14.2,4864566),p(0,9,0,2.6,.7,14.4,4864566);for(let e of[-1,1]){p(e*4.8,6.9,0,.9,1.2,14.5,4864566),p(0,2.6,e*7.05,4.4,4,.1,15919316),p(0,2.5,e*7.12,3.8,3.6,.1,9052184),p(0,2.5,e*7.18,.28,3.6,.08,15919316),p(0,7,e*7.12,1.7,1.4,.1,15919316);for(let t of[-5,5])p(t,3.4,e*7,.34,5.7,.34,15919316)}let[m,h]=f(8.2,-2);c(m,h,-3)&&(l.cyl(m,a.y+5.5,h,2.4,2.4,11,14209212,14),l.ball(m,a.y+11,h,2.4,9052184,.7))};u(60,320,.3),u(-100,255,1.5),u(-35,160,.1),u(380,190,1.7),u(-330,-45,.2),u(160,400,1.4);let d=null,f=i.claim(`mill`,-95,170,13,120);if(f){let{x:e,y:t,z:n}=f;l.box(e,t+.14,n+5.5,15,.1,7,4880532),l.box(e,t+4,n-1,11,8,8,12100228);for(let r of[-1,1])l.geo(new le(11.8,.4,5.6).rotateX(r*.7),e,t+9.7,n-1+r*2.1,6961704);for(let r of[-3.4,0,3.4])l.box(e+r,t+5.6,n+3.06,1.3,1.6,.1,15919316);let r=i.solids();for(let e of[-.7,.7])r.geo(new a(4,.22,6,28),0,0,e,5913124);for(let e=0;e<14;e++){let t=e/14*Math.PI*2;r.geo(new le(1.3,.2,1.7).rotateZ(t),Math.cos(t)*4,Math.sin(t)*4,0,8015920),e<7&&r.geo(new le(8,.24,.24).rotateZ(t),0,0,0,5913124)}d=r.mesh(`millwheel`),d.position.set(e+2.5,t+4.1,n+4.2)}l.mesh(`barns`);{let t=[],a=[],l=[];for(let n=0,r=0;n<600&&r<30;n++){let n=Math.floor(o()*s),u=o()<.5?1:-1,d=i.beside(n,u,10+o()*40),f=d.th,p=Lo[r%Lo.length],m=0;for(let n=0;n<4;n++)for(let r=0;r<7;r++){let i=(n-1.5)*7,s=(r-3)*4.6,u=d.x+Math.cos(f)*i+Math.sin(f)*s,h=d.z-Math.sin(f)*i+Math.cos(f)*s;if(!c(u,h,2.2))continue;let g=e.site(`appletree`,u,h,1.9);if(g==null)continue;m++;let _=.85+o()*.3;a.push({x:u,y:g,z:h,s:_,col:5913640}),t.push({x:u,y:g+2.5*_,z:h,s:_,yaw:o()*6.28,col:p});for(let e=0;e<6;e++){let t=o()*6.28,n=o()*1.5-.5,r=1.68*_*Math.sqrt(1-n*n/3);l.push({x:u+Math.cos(t)*r,y:g+2.5*_+n*_,z:h+Math.sin(t)*r,s:1,col:e%3?14162964:16040992})}}m>8&&r++}i.scatter(`appletrunks`,new Dt(.2,.28,1.8,5).translate(0,.9,0),a),i.scatter(`applecrowns`,new Ce(1.75,1).scale(1,.82,1),t,n(r({roughness:.95,flatShading:!0})),!0),i.scatter(`apples`,new Ce(.17,0),l)}{let t=[];for(let n=0,r=0;n<400&&r<16;n++){let a=n<120?i.sampleAt(333,214)+n%40-20:Math.floor(o()*s),l=i.beside((a+s)%s,o()<.5?1:-1,8+o()*24);if(c(l.x,l.z,8)&&e.site(`pumpkins`,l.x,l.z,8)!=null){r++;for(let n=-3;n<=3;n++)for(let r=-4;r<=4;r++){let i=n*1.9+(o()-.5),a=r*1.5+(o()-.5),s=l.x+Math.cos(l.th)*i+Math.sin(l.th)*a,c=l.z-Math.sin(l.th)*i+Math.cos(l.th)*a,u=.5+o()*.7;t.push({x:s,y:e.groundAt(s,c)+.3*u,z:c,s:u,yaw:o()*6.28,col:[15759380,14705164,16290848][(r+4)%3]})}}}i.scatter(`pumpkins`,new Ce(.55,1).scale(1,.72,1),t)}{let e=[];for(let n=0;n<s;n+=2){if(Math.abs(t.kappa[n])<.012)continue;let r=t.kappa[n]<0?1:-1;if(r>0&&t.pitTaper[n]>.02)continue;let i=r*((r>0?t.leftWall[n]:t.rightWall[n])-.75);e.push({x:t.px[n]+t.nx[n]*i,y:t.py[n]+.62,z:t.pz[n]+t.nz[n]*i,s:1,yaw:t.theta[n],col:n%6?14199884:12883514})}i.scatter(`haybales`,new Dt(.66,.66,1.4,12).rotateX(Math.PI/2),e,n(r({roughness:1})),!0)}{let t=n(new _t({color:16052198,transparent:!0,opacity:.11,depthWrite:!1})),r=n(new ze(1,28).rotateX(-Math.PI/2));for(let[n,i,a]of[[-110,363,58],[-75,395,38],[-250,160,70],[-90,110,55],[240,300,45],[-470,250,80]]){let o=e.groundAt(n,i);for(let s=0;s<3;s++){let c=new B(r,t);c.name=`mist`,c.userData.noAO=!0,c.position.set(n+(s-1)*9,o+.7+s*.6,i+(s-1)*6),c.scale.set(a*(1-s*.16),1,a*.7*(1-s*.16)),c.renderOrder=2,e.group.add(c)}}}let p=i.flutter(`leaves`,Array.from({length:12},(e,n)=>[n/12*t.length,80]),Ro,.26);return{update(e){d&&(d.rotation.z=-e*.55),p(e)}}}function Bo(e,t,n,r,i){let a=(e,t,n)=>r=>e+t*(.55*Math.sin(r*5+n)+.3*Math.sin(r*11+n*2)+.15*Math.sin(r*29+n))+2.5*Math.abs(Math.sin(r*140+n));e(t,n,r,i,1010,a(95,34,1),4872832,6451354,.45),e(t,n,r,i,900,a(62,24,3),6965818,10118208,.34),e(t,n,r,i,790,a(38,16,5),6962208,12614696,.22)}var Vo={name:`orchard`,sky:{top:3110088,bot:12901616,rainTop:5662844,rainBot:10135216,sunGlow:1},fog:[300,1500],sun:{color:16769716,intensity:3.9,dir:[-.56,.52,-.6]},hemi:{sky:12375295,ground:8018476,intensity:.36},ground:{g1:7310388,g2:8161840,far:9073712,rock:8155232,amp:20,rockFrom:40,patch:[.74,.5,.26],patchAmt:.6,patch2:[.46,.52,.3],patch2Amt:.55,hills:{n:14,h:[10,26],r:[60,120]},slope:{color:8022592,from:.14,to:.3,amt:.6},strata:null},road:{color:3815996,rubber:1,dust:[.56,.4,.2],dustAmt:.34,bump:.5},gravel:[12095584,11042382],houses:null,trees:`autumn`,treePalettes:[[13123612,14178332,11022364,14708764],[15247392,15776812,13667352,13136920],[11023392,9184280,12602400,14186528],[13669408,10128420,14724136,7767084]],treeNear:80,treeFar:50,treeMaxH:40,clouds:!0,cloudCover:.22,landmark:null,horizon:Bo,standPalettes:[{risers:[10105894,8661534],roof:4864560,fascia:15919316,wall:11037252}],flagColors:[15239452,13122592,15776810,15919316],pit:{wall:11024936,plinth:8024164,upper:15919316,roof:4864048,fascia:3811874,accent:15243804,door:5906968,trim:15919316,awning:13131800,canopy:14207140,crenel:!1,snow:!1,neon:!1,glow:0},scenery:zo,fx:{sat:1.04,tint:[1.02,1,.96]},mood:{exposure:.94,bloom:.4,env:.22,contrast:1.42,sat:1.24}};function Ho(){return _o(Vo)}var Uo=[16052454,15327954,16447472,14998992],Wo=[16762074,16767208,16295108,16773364];function Go(e){let{T:t,keep:n,std:r,stand:i}=e,a=dt(e),{N:o}=a,s=a.solids(),c=a.claim(`obelisk`,392,315,16,60);if(c){let{x:e,y:t,z:n}=c;s.cyl(e,t+.4,n,15,15,1.4,14209216,32),s.cyl(e,t+1.5,n,9,8.6,1.2,15327954,32),s.box(e,t+3.6,n,8,3.2,8,16052454),s.geo(new Dt(2.1,3.4,52,4).rotateY(Math.PI/4),e,t+31,n,16447472),s.geo(new p(2.1,5,4).rotateY(Math.PI/4),e,t+59.5,n,15252556)}let l=a.claim(`assembly`,300,345,30,200);if(l){let{x:e,y:t,z:n}=l;s.box(e,t+2,n,44,5,26,14998992),s.box(e,t+9,n,36,10,18,16052454),s.box(e,t+15,n,40,1.6,22,16447472);for(let r=-8;r<=8;r++)for(let i of[-1,1])s.cyl(e+r*2.3,t+9.4,n+i*10.2,.55,.48,9.8,16447472,8);s.cyl(e,t+19,n,10,10,7,16052454,28);for(let r=0;r<20;r++)s.cyl(e+Math.cos(r/20*6.283)*10.4,t+19,n+Math.sin(r/20*6.283)*10.4,.4,.4,7,16447472,6);s.ball(e,t+22.5,n,10,15327954,1.15),s.cyl(e,t+35.5,n,1.8,1.6,4,16447472,12),s.cyl(e,t+40,n,1.4,.1,5,15252556,10)}let u=(n,r,i)=>{let o=20+i%3*4,c=8+i%4*1.6,l=a.beside(n,r,10.5),u=l.th,d=Math.cos(u)*r,f=-Math.sin(u)*r,p=Math.sin(u),m=Math.cos(u),h=[-o/3,0,o/3].map(e=>[l.x+p*e,l.z+m*e]);if(!h.every(([n,r])=>e.free(n,r,11/2)&&t.clearance(n,r)>8.1))return;let g=h.map(([t,n])=>e.site(`hall`,t,n,6.7,!0));if(g.some(e=>e==null))return;let _=Math.min(...g),v=Math.max(e.groundAt(l.x,l.z),_)+1,y=(e,t,n,r,i,a,o)=>s.box(l.x+d*e+p*n,t+i/2,l.z+f*e+m*n,r,i,a,o,u),b=Uo[i%Uo.length];y(0,_-.6,0,12,v-_+.6,o+1,13616820),y(1.4,v,0,8.2,c,o,b);let x=Math.floor(o/2.6);for(let e=0;e<=x;e++){let t=-o/2+.7+e*(o-1.4)/x;if(s.cyl(l.x-d*(11/2-.8)+p*t,v+c/2,l.z-f*(11/2-.8)+m*t,.52,.44,c,16447472,8),e<x)for(let e=1;e<c-2.4;e+=3.2)y(-2.72,v+e,t+(o-1.4)/x/2,.12,2.1,1.2,5003890)}if(y(0,v+c,0,11.5,1.3,o+.5,16447472),y(.6,v+c+1.3,0,9,1.1,o-1.6,i%3?14209212:7250060),i%4==0){let e=l.x+d*1.5,t=l.z+f*1.5;s.ball(e,v+c+2.4,t,3.4,7250060,.85),s.cyl(e,v+c+6,t,.3,.05,2.4,15252556,6)}};for(let e=-30;e<=130;e+=40){let n=Math.floor((e+t.length)%t.length/t.ds)%o;i(e,-(t.rightWall[n]+3),30,4,-1)}{let e=Math.max(1,Math.round(26/t.ds));for(let n=0,r=0;n<o;n+=e)for(let i of[1,-1])i>0&&(t.pitTaper[n]>.02||t.pitTaper[(n+e)%o]>.02)||Math.abs(t.pz[n]-445)<20&&t.px[n]>-140&&t.px[n]<240||u(n,i,r++)}let d=a.solids();for(let[n,r]of[[-135,-20],[90,225]])for(let i of[470,474,420,416]){let a=[];for(let e=n+8;e<=r-8;e+=12)a.push(e);if(!a.every(n=>t.clearance(n,i)>11&&e.free(n,i,9)))continue;let o=Math.max(...a.map(t=>e.site(`pool`,t,i,9,!0)??-1e9),e.groundAt((n+r)/2,i)),c=(n+r)/2,l=r-n;d.box(c,o-.25,i,l,.7,14,7115460);for(let e of[-1,1])s.box(c,o-.1,i+e*7.4,l+1.6,1.2,.9,16052454),s.box(c+e*(l/2+.4),o-.1,i,.9,1.2,15.6,16052454);break}d.parts.length&&d.mesh(`pool`,n(r({vertexColors:!0,roughness:.06,metalness:.55})),!1);for(let e=20;e<t.length;e+=46){let n=Math.floor(e/t.ds)%o;if(t.pitTaper[n]>.02)continue;let r=a.beside(n,-1,1.1);if(t.clearance(r.x,r.z)<.8)continue;let i=t.py[n];s.cyl(r.x,i+3.2,r.z,.2,.14,6.4,2896960,6),s.ball(r.x,i+6.7,r.z,.45,16773316),s.box(r.x,i+4.7,r.z,.08,2.2,1.1,Math.floor(e/46)%2?2375788:14181004,r.th)}s.mesh(`marble`);let f=a.flutter(`petals`,Array.from({length:12},(e,n)=>[n/12*t.length,90]),Wo,.2);return{update(e){f(e)}}}function Ko(e,t,n,r,i){let a=(e,t,n)=>{let r=Math.sin(Math.floor(e/(Math.PI*2)*t)*91.7+n)*43758.5453;return r-Math.floor(r)},o=e=>Math.max(0,...[.7,2.6,4.5].map(t=>{let n=Math.atan2(Math.sin(e-t),Math.cos(e-t))/.07;return Math.abs(n)<1?48+36*Math.sqrt(1-n*n):0}));e(t,n,r,i,1010,e=>Math.max(o(e),26+40*a(e,130,3)),9081004,12894408,.45),e(t,n,r,i,880,e=>18+20*a(e,190,11),11051156,14472388,.34),e(t,n,r,i,780,e=>14+5*Math.abs(Math.sin(e*60))+3*Math.sin(e*17),10252420,15248068,.26)}var qo={name:`capital`,sky:{top:4884180,bot:14214388,rainTop:6714508,rainBot:11186876,sunGlow:.9},fog:[340,1600],sun:{color:16773340,intensity:3.8,dir:[-.44,.7,-.52]},hemi:{sky:12900607,ground:9076848,intensity:.42},ground:{g1:6986310,g2:6196800,far:8030818,rock:11840668,amp:6,rockFrom:40,patch:[.72,.66,.62],patchAmt:.6,patch2:[.66,.6,.6],patch2Amt:.35,hills:{n:0,h:[1,2],r:[60,80]},slope:null,strata:null},road:{color:4342600,rubber:1,dust:[.74,.6,.62],dustAmt:.22,bump:.35},gravel:[13946044,12893356],barrier:`conc`,houses:null,trees:`street`,treePalettes:[[16165062,16564438,15633588,16766180],[16566490,16768232,16035020,16773364],[16165062,16564438,15633588,16766180],[6065216,6986310,5143608,7906894]],treeNear:90,treeFar:56,treeScale:.85,clouds:!0,cloudCover:.34,landmark:null,horizon:Ko,standPalettes:[{risers:[2902136,2374758],roof:16052454,fascia:14181004,wall:14998992}],flagColors:[2375788,16052454,14181004,15252556],pit:{wall:15525592,plinth:11840150,upper:16315884,roof:7250060,fascia:2375788,accent:14181004,door:2898516,trim:14208168,awning:2375788,canopy:15327954,crenel:!1,snow:!1,neon:!1,glow:0},scenery:Go,fx:{sat:1,tint:[1.01,1,1.01]},mood:{exposure:.9,bloom:.4,env:.24,contrast:1.4,sat:1.18}};function Jo(){return _o(qo)}var Yo={circuitDay:_o,desertNight:yo,coastal:xo,alpine:Co,forest:To,neonStreet:Do,fiesta:ko,spaceport:Io,orchard:Ho,capital:Jo};function Xo(e){return(Yo[e]||_o)()}var Zo={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`},Qo=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},$o=new Ue(-1,1,1,-1,0,1),es=new class extends c{constructor(){super(),this.setAttribute(`position`,new R([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new R([0,2,0,0,2,0],2))}},ts=class{constructor(e){this._mesh=new B(es,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,$o)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},ns=class extends Qo{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof P?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=fe.clone(e.uniforms),this.material=new P({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new ts(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},rs=class extends Qo{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,4294967295),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,4294967295),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},is=class extends Qo{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},as=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new F);this._width=n.width,this._height=n.height,t=new Ze(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ct}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ns(Zo),this.copyPass.material.blending=0,this.timer=new Ot}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,4294967295)}this.swapBuffers()}rs!==void 0&&(r instanceof rs?n=!0:r instanceof is&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new F);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},os=class extends Qo{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new j}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},ss={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`},cs=class e extends Qo{constructor(e,n=1,r,i){super(),this.strength=n,this.radius=r,this.threshold=i,this.resolution=e===void 0?new F(256,256):new F(e.x,e.y),this.clearColor=new j(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Ze(a,o,{type:ct,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Ze(a,o,{type:ct,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Ze(a,o,{type:ct,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),a=Math.round(a/2),o=Math.round(o/2)}let s=ss;this.highPassUniforms=fe.clone(s.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new P({uniforms:this.highPassUniforms,vertexShader:s.vertexShader,fragmentShader:s.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];a=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new F(1/a,1/o),a=Math.round(a/2),o=Math.round(o/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=n,this.compositeMaterial.uniforms.bloomRadius.value=.1;let l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new t(1,1,1),new t(1,1,1),new t(1,1,1),new t(1,1,1),new t(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=fe.clone(Zo.uniforms),this.blendMaterial=new P({uniforms:this.copyUniforms,vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new j,this._oldClearAlpha=1,this._basic=new _t,this._fsQuad=new ts(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new F(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new P({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new F(.5,.5)},direction:{value:new F(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new P({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};cs.BlurDirectionX=new F(1,0),cs.BlurDirectionY=new F(0,1);var ls={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`},us=class extends Qo{constructor(){super(),this.isOutputPass=!0,this.uniforms=fe.clone(ls.uniforms),this.material=new St({name:ls.name,uniforms:this.uniforms,vertexShader:ls.vertexShader,fragmentShader:ls.fragmentShader}),this._fsQuad=new ts(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},N.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},ds={name:`SMAAEdgesShader`,defines:{SMAA_THRESHOLD:`0.1`},uniforms:{tDiffuse:{value:null},resolution:{value:new F(1/1024,1/512)}},vertexShader:`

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

		}`},fs={name:`SMAAWeightsShader`,defines:{SMAA_MAX_SEARCH_STEPS:`8`,SMAA_AREATEX_MAX_DISTANCE:`16`,SMAA_AREATEX_PIXEL_SIZE:`( 1.0 / vec2( 160.0, 560.0 ) )`,SMAA_AREATEX_SUBTEX_SIZE:`( 1.0 / 7.0 )`},uniforms:{tDiffuse:{value:null},tArea:{value:null},tSearch:{value:null},resolution:{value:new F(1/1024,1/512)}},vertexShader:`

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

		}`},ps={name:`SMAABlendShader`,uniforms:{tDiffuse:{value:null},tColor:{value:null},resolution:{value:new F(1/1024,1/512)}},vertexShader:`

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

		}`},ms=class extends Qo{constructor(){super(),this._edgesRT=new Ze(1,1,{depthBuffer:!1,type:ct}),this._edgesRT.texture.name=`SMAAPass.edges`,this._weightsRT=new Ze(1,1,{depthBuffer:!1,type:ct}),this._weightsRT.texture.name=`SMAAPass.weights`;let e=this,t=new Image;t.src=this._getAreaTexture(),t.onload=function(){e._areaTexture.needsUpdate=!0},this._areaTexture=new ae,this._areaTexture.name=`SMAAPass.area`,this._areaTexture.image=t,this._areaTexture.minFilter=ht,this._areaTexture.generateMipmaps=!1,this._areaTexture.flipY=!1;let n=new Image;n.src=this._getSearchTexture(),n.onload=function(){e._searchTexture.needsUpdate=!0},this._searchTexture=new ae,this._searchTexture.name=`SMAAPass.search`,this._searchTexture.image=n,this._searchTexture.magFilter=ue,this._searchTexture.minFilter=ue,this._searchTexture.generateMipmaps=!1,this._searchTexture.flipY=!1,this._uniformsEdges=fe.clone(ds.uniforms),this._materialEdges=new P({defines:Object.assign({},ds.defines),uniforms:this._uniformsEdges,vertexShader:ds.vertexShader,fragmentShader:ds.fragmentShader}),this._uniformsWeights=fe.clone(fs.uniforms),this._uniformsWeights.tDiffuse.value=this._edgesRT.texture,this._uniformsWeights.tArea.value=this._areaTexture,this._uniformsWeights.tSearch.value=this._searchTexture,this._materialWeights=new P({defines:Object.assign({},fs.defines),uniforms:this._uniformsWeights,vertexShader:fs.vertexShader,fragmentShader:fs.fragmentShader}),this._uniformsBlend=fe.clone(ps.uniforms),this._uniformsBlend.tDiffuse.value=this._weightsRT.texture,this._materialBlend=new P({uniforms:this._uniformsBlend,vertexShader:ps.vertexShader,fragmentShader:ps.fragmentShader}),this._fsQuad=new ts(null)}render(e,t,n){this._uniformsEdges.tDiffuse.value=n.texture,this._fsQuad.material=this._materialEdges,e.setRenderTarget(this._edgesRT),this.clear&&e.clear(),this._fsQuad.render(e),this._fsQuad.material=this._materialWeights,e.setRenderTarget(this._weightsRT),this.clear&&e.clear(),this._fsQuad.render(e),this._uniformsBlend.tColor.value=n.texture,this._fsQuad.material=this._materialBlend,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(),this._fsQuad.render(e))}setSize(e,t){this._edgesRT.setSize(e,t),this._weightsRT.setSize(e,t),this._materialEdges.uniforms.resolution.value.set(1/e,1/t),this._materialWeights.uniforms.resolution.value.set(1/e,1/t),this._materialBlend.uniforms.resolution.value.set(1/e,1/t)}dispose(){this._edgesRT.dispose(),this._weightsRT.dispose(),this._areaTexture.dispose(),this._searchTexture.dispose(),this._materialEdges.dispose(),this._materialWeights.dispose(),this._materialBlend.dispose(),this._fsQuad.dispose()}_getAreaTexture(){return`data:image/png;base64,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`}_getSearchTexture(){return`data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEIAAAAhCAAAAABIXyLAAAAAOElEQVRIx2NgGAWjYBSMglEwEICREYRgFBZBqDCSLA2MGPUIVQETE9iNUAqLR5gIeoQKRgwXjwAAGn4AtaFeYLEAAAAASUVORK5CYII=`}},hs={name:`FXAAShader`,uniforms:{tDiffuse:{value:null},resolution:{value:new F(1/1024,1/512)}},vertexShader:`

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

		}`},gs=class extends ns{constructor(){super(hs)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}},_s={name:`GTAOShader`,defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new F},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new Ie},cameraProjectionMatrixInverse:{value:new Ie},cameraWorldMatrix:{value:new Ie},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new t(-1,-1,-1)},sceneBoxMax:{value:new t(1,1,1)}},vertexShader:`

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
		}`},vs={name:`GTAODepthShader`,defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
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

		}`},ys={name:`GTAOBlendShader`,uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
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
		}`};function bs(e=5){let n=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),r=xs(n),i=r.length,a=new Uint8Array(i*4);for(let e=0;e<i;++e){let n=r[e],o=2*Math.PI*n/i,s=new t(Math.cos(o),Math.sin(o),0).normalize();a[e*4]=(s.x*.5+.5)*255,a[e*4+1]=(s.y*.5+.5)*255,a[e*4+2]=127,a[e*4+3]=255}let o=new g(a,n,n);return o.wrapS=yt,o.wrapT=yt,o.needsUpdate=!0,o}function xs(e){let t=Math.floor(e)%2==0?Math.floor(e)+1:Math.floor(e),n=t*t,r=Array(n).fill(0),i=Math.floor(t/2),a=t-1;for(let e=1;e<=n;)i===-1&&a===t?(a=t-2,i=0):(a===t&&(a=0),i<0&&(i=t-1)),r[i*t+a]===0?(r[i*t+a]=e++,a++,i--):(a-=2,i++);return r}var Ss={name:`PoissonDenoiseShader`,defines:{SAMPLES:16,SAMPLE_VECTORS:Cs(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new F},cameraProjectionMatrixInverse:{value:new Ie},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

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
		}`};function Cs(e,t,n){let r=ws(e,t,n),i=`vec3[SAMPLES](`;for(let t=0;t<e;t++){let n=r[t];i+=`vec3(${n.x}, ${n.y}, ${n.z})${t<e-1?`,`:`)`}`}return i}function ws(e,n,r){let i=[];for(let a=0;a<e;a++){let o=2*Math.PI*n*a/e,s=(a/(e-1))**r;i.push(new t(Math.cos(o),Math.sin(o),s))}return i}var Ts=class{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let e=0;e<512;e++)this.perm[e]=this.p[e&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let n,r,i,a=.5*(Math.sqrt(3)-1),o=(e+t)*a,s=Math.floor(e+o),c=Math.floor(t+o),l=(3-Math.sqrt(3))/6,u=(s+c)*l,d=s-u,f=c-u,p=e-d,m=t-f,h,g;p>m?(h=1,g=0):(h=0,g=1);let _=p-h+l,v=m-g+l,y=p-1+2*l,b=m-1+2*l,x=s&255,S=c&255,C=this.perm[x+this.perm[S]]%12,w=this.perm[x+h+this.perm[S+g]]%12,T=this.perm[x+1+this.perm[S+1]]%12,E=.5-p*p-m*m;E<0?n=0:(E*=E,n=E*E*this._dot(this.grad3[C],p,m));let D=.5-_*_-v*v;D<0?r=0:(D*=D,r=D*D*this._dot(this.grad3[w],_,v));let O=.5-y*y-b*b;return O<0?i=0:(O*=O,i=O*O*this._dot(this.grad3[T],y,b)),70*(n+r+i)}noise3d(e,t,n){let r,i,a,o,s=(e+t+n)*(1/3),c=Math.floor(e+s),l=Math.floor(t+s),u=Math.floor(n+s),d=1/6,f=(c+l+u)*d,p=c-f,m=l-f,h=u-f,g=e-p,_=t-m,v=n-h,y,b,x,S,C,w;g>=_?_>=v?(y=1,b=0,x=0,S=1,C=1,w=0):g>=v?(y=1,b=0,x=0,S=1,C=0,w=1):(y=0,b=0,x=1,S=1,C=0,w=1):_<v?(y=0,b=0,x=1,S=0,C=1,w=1):g<v?(y=0,b=1,x=0,S=0,C=1,w=1):(y=0,b=1,x=0,S=1,C=1,w=0);let T=g-y+d,E=_-b+d,D=v-x+d,O=g-S+2*d,k=_-C+2*d,A=v-w+2*d,j=g-1+3*d,ee=_-1+3*d,M=v-1+3*d,te=c&255,N=l&255,P=u&255,ne=this.perm[te+this.perm[N+this.perm[P]]]%12,re=this.perm[te+y+this.perm[N+b+this.perm[P+x]]]%12,F=this.perm[te+S+this.perm[N+C+this.perm[P+w]]]%12,ie=this.perm[te+1+this.perm[N+1+this.perm[P+1]]]%12,ae=.6-g*g-_*_-v*v;ae<0?r=0:(ae*=ae,r=ae*ae*this._dot3(this.grad3[ne],g,_,v));let oe=.6-T*T-E*E-D*D;oe<0?i=0:(oe*=oe,i=oe*oe*this._dot3(this.grad3[re],T,E,D));let se=.6-O*O-k*k-A*A;se<0?a=0:(se*=se,a=se*se*this._dot3(this.grad3[F],O,k,A));let ce=.6-j*j-ee*ee-M*M;return ce<0?o=0:(ce*=ce,o=ce*ce*this._dot3(this.grad3[ie],j,ee,M)),32*(r+i+a+o)}noise4d(e,t,n,r){let i=this.grad4,a=this.simplex,o=this.perm,s=(Math.sqrt(5)-1)/4,c=(5-Math.sqrt(5))/20,l,u,d,f,p,m=(e+t+n+r)*s,h=Math.floor(e+m),g=Math.floor(t+m),_=Math.floor(n+m),v=Math.floor(r+m),y=(h+g+_+v)*c,b=h-y,x=g-y,S=_-y,C=v-y,w=e-b,T=t-x,E=n-S,D=r-C,O=w>T?32:0,k=w>E?16:0,A=T>E?8:0,j=w>D?4:0,ee=T>D?2:0,M=+(E>D),te=O+k+A+j+ee+M,N=+(a[te][0]>=3),P=+(a[te][1]>=3),ne=+(a[te][2]>=3),re=+(a[te][3]>=3),F=+(a[te][0]>=2),ie=+(a[te][1]>=2),ae=+(a[te][2]>=2),oe=+(a[te][3]>=2),se=+(a[te][0]>=1),ce=+(a[te][1]>=1),le=+(a[te][2]>=1),I=+(a[te][3]>=1),ue=w-N+c,de=T-P+c,fe=E-ne+c,pe=D-re+c,L=w-F+2*c,me=T-ie+2*c,he=E-ae+2*c,ge=D-oe+2*c,R=w-se+3*c,_e=T-ce+3*c,z=E-le+3*c,ve=D-I+3*c,ye=w-1+4*c,be=T-1+4*c,xe=E-1+4*c,B=D-1+4*c,V=h&255,Se=g&255,Ce=_&255,we=v&255,Te=o[V+o[Se+o[Ce+o[we]]]]%32,Ee=o[V+N+o[Se+P+o[Ce+ne+o[we+re]]]]%32,De=o[V+F+o[Se+ie+o[Ce+ae+o[we+oe]]]]%32,Oe=o[V+se+o[Se+ce+o[Ce+le+o[we+I]]]]%32,ke=o[V+1+o[Se+1+o[Ce+1+o[we+1]]]]%32,H=.6-w*w-T*T-E*E-D*D;H<0?l=0:(H*=H,l=H*H*this._dot4(i[Te],w,T,E,D));let Ae=.6-ue*ue-de*de-fe*fe-pe*pe;Ae<0?u=0:(Ae*=Ae,u=Ae*Ae*this._dot4(i[Ee],ue,de,fe,pe));let je=.6-L*L-me*me-he*he-ge*ge;je<0?d=0:(je*=je,d=je*je*this._dot4(i[De],L,me,he,ge));let U=.6-R*R-_e*_e-z*z-ve*ve;U<0?f=0:(U*=U,f=U*U*this._dot4(i[Oe],R,_e,z,ve));let Me=.6-ye*ye-be*be-xe*xe-B*B;return Me<0?p=0:(Me*=Me,p=Me*Me*this._dot4(i[ke],ye,be,xe,B)),27*(l+u+d+f+p)}_dot(e,t,n){return e[0]*t+e[1]*n}_dot3(e,t,n,r){return e[0]*t+e[1]*n+e[2]*r}_dot4(e,t,n,r,i){return e[0]*t+e[1]*n+e[2]*r+e[3]*i}},Es=class e extends Qo{constructor(e,t,n=512,r=512,i,a,o){super(),this.width=n,this.height=r,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=bs(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Ze(this.width,this.height,{type:ct,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new P({defines:Object.assign({},_s.defines),uniforms:fe.clone(_s.uniforms),vertexShader:_s.vertexShader,fragmentShader:_s.fragmentShader,blending:0,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=+!!this.camera.isPerspectiveCamera,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new ce,this.normalMaterial.blending=0,this.pdMaterial=new P({defines:Object.assign({},Ss.defines),uniforms:fe.clone(Ss.uniforms),vertexShader:Ss.vertexShader,fragmentShader:Ss.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new P({defines:Object.assign({},vs.defines),uniforms:fe.clone(vs.uniforms),vertexShader:vs.vertexShader,fragmentShader:vs.fragmentShader,blending:0}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new P({uniforms:fe.clone(Zo.uniforms),vertexShader:Zo.vertexShader,fragmentShader:Zo.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this.blendMaterial=new P({uniforms:fe.clone(ys.uniforms),vertexShader:ys.vertexShader,fragmentShader:ys.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:5,blendSrc:208,blendDst:200,blendEquation:100,blendSrcAlpha:206,blendDstAlpha:200,blendEquationAlpha:100}),this._fsQuad=new ts(null),this._originalClearColor=new j,this.setGBuffer(i?i.depthTexture:void 0,i?i.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){let e=new h;e.format=he,e.type=T,this.normalRenderTarget=new Ze(this.width,this.height,{minFilter:ue,magFilter:ue,type:ct,depthTexture:e})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}let n=+!!this.normalTexture;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=n,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=n,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&+!!e.screenSpaceRadius!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=+!!e.screenSpaceRadius,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Cs(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(t,n,r){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(t,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(t,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(t,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case e.OUTPUT.Off:break;case e.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(t,this.depthRenderMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n);break;case e.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=r.texture,this.copyMaterial.blending=0,this._renderPass(t,this.copyMaterial,this.renderToScreen?null:n),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(t,this.blendMaterial,this.renderToScreen?null:n);break;default:console.warn(`THREE.GTAOPass: Unknown output type.`)}}_renderPass(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,n,r,i){e.getClearColor(this._originalClearColor);let a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(n),e.autoClear=!1,r=t.clearColor||r,i=t.clearAlpha||i,r!=null&&(e.setClearColor(r),e.setClearAlpha(i||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){let e=this.scene,t=this._visibilityCache;e.traverse(function(e){(e.isPoints||e.isLine||e.isLine2)&&e.visible&&(e.visible=!1,t.push(e))})}_restoreVisibility(){let e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){let t=new Ts,n=e*e*4,r=new Uint8Array(n);for(let n=0;n<e;n++)for(let i=0;i<e;i++){let a=n,o=i;r[(n*e+i)*4]=(t.noise(a,o)*.5+.5)*255,r[(n*e+i)*4+1]=(t.noise(a+e,o)*.5+.5)*255,r[(n*e+i)*4+2]=(t.noise(a,o+e)*.5+.5)*255,r[(n*e+i)*4+3]=(t.noise(a+e,o+e)*.5+.5)*255}let i=new g(r,e,e,v,ge);return i.wrapS=yt,i.wrapT=yt,i.needsUpdate=!0,i}};Es.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};var Ds=class extends ee{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new le;e.deleteAttribute(`uv`);let t=new s({side:1}),n=new s,r=new M(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new B(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new tt(e,n,6),o=new te;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let c=new B(e,Os(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new B(e,Os(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let u=new B(e,Os(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new B(e,Os(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new B(e,Os(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new B(e,Os(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Os(e){return new Ct({color:0,emissive:16777215,emissiveIntensity:e})}var ks={low:{dprCap:1,shadow:1024,shadowHalf:50,shadowRadius:1,shadowHz:30,wheelLod:1,bodyLod:1,bloomMin:.15,ao:`none`,aoScale:0,bloom:{strength:.32,radius:.2,threshold:1,scale:.35},aa:`fxaa`,props:0},medium:{dprCap:1.5,shadow:1536,shadowHalf:45,shadowRadius:2,shadowHz:60,wheelLod:0,bodyLod:0,bloomMin:.15,ao:`gtao`,aoScale:.5,bloom:{strength:.36,radius:.28,threshold:1,scale:.5},aa:`smaa`,props:1},high:{dprCap:2,shadow:2048,shadowHalf:38,shadowRadius:2.5,shadowHz:60,wheelLod:0,bodyLod:0,bloomMin:.15,ao:`gtao`,aoScale:1,bloom:{strength:.4,radius:.32,threshold:1,scale:1},aa:`smaa`,props:2}},As={uniforms:{tDiffuse:{value:null},res:{value:new F(1280,720)},rain:{value:0},time:{value:0},sat:{value:1},contrast:{value:1},vignette:{value:.18},tint:{value:new t(1,1,1)},speed:{value:0},blurQuality:{value:2},boost:{value:0},sunPos:{value:new F(.5,.5)},sunVis:{value:0},sunCol:{value:new t(1,.85,.65)}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform sampler2D tDiffuse; uniform vec2 res; uniform float rain, time, sat, speed, contrast, vignette, blurQuality, boost, sunVis;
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
    }`},js=class extends Es{_overrideVisibility(){let e=this._visibilityCache;this.scene.traverse(t=>{if(!t.visible)return;let n=t.material;(t.isPoints||t.isLine||n&&!Array.isArray(n)&&(n.transparent||n.isShaderMaterial||n.isMeshBasicMaterial)||t.userData.noAO)&&(t.visible=!1,e.push(t))})}};function Ms(e,n=`room`,r=null){if(n===`neon`){let t=new ee;t.background=new j(525330);let n=(e,n,r,i,a,o,s=4.6)=>{let c=new B(new A(a,o),new _t({color:new j(e).multiplyScalar(s),side:2}));c.position.set(n,r,i),c.lookAt(0,0,0),t.add(c)},r=[16722902,2617599,16753183,16722902,4877311,2617599,16730730,3604392];for(let e=0;e<18;e++){let t=(e-4+.22*Math.sin(e*2.4))/18*Math.PI*2,i=13+e%3,a=e%5==0;n(r[e*3%r.length],Math.cos(t)*i,2+e*5%7*.95,Math.sin(t)*i,a?6:2.8+e%4*.55,a?3.8:1.5+e%3*.6)}for(let e=0;e<4;e++){let t=e/4*Math.PI*2+.4;n(e%2?10475775:16743142,Math.cos(t)*10,12.5,Math.sin(t)*10,10,1.4,2.4)}let i=new B(new A(44,44),new _t({color:2955346,side:2}));i.position.y=15,i.rotation.x=Math.PI/2,t.add(i);let a=new B(new A(44,44),new _t({color:1444900,side:2}));return a.position.y=-8,a.rotation.x=Math.PI/2,t.add(a),e.fromScene(t,.025).texture}if(n===`night`){let t=new ee;t.background=new j(395542);for(let e=0;e<8;e++){let n=e/8*Math.PI*2,r=e%2==0,i=new B(new A(5.5,2.4),new _t({color:r?new j(3.8,3.3,2.5):new j(2.4,2.7,3.6),side:2}));i.position.set(Math.cos(n)*14,6.5+e%2*2.5,Math.sin(n)*14),i.lookAt(0,0,0),t.add(i)}let n=new B(new Dt(18,18,4.5,24,1,!0),new _t({color:2498628,side:1}));n.position.y=1.2,t.add(n);let r=new B(new A(44,44),new _t({color:1450052,side:2}));r.position.y=15,r.rotation.x=Math.PI/2,t.add(r);let i=new B(new A(44,44),new _t({color:1577484,side:2}));return i.position.y=-8,i.rotation.x=Math.PI/2,t.add(i),e.fromScene(t,.025).texture}if(n===`sky`){let n={top:[.16,.33,.78],bot:[.5,.66,.86],gnd:[.2,.22,.18],sunDir:[-.5,.7,.45],sunCol:[1.9,1.78,1.54],cloudCol:[.84,.84,.84],cover:.35,strips:.95,...r||{}},i=new ee,a=new B(new D(20,24,14),new P({side:1,uniforms:{top:{value:new t(...n.top)},bot:{value:new t(...n.bot)},gnd:{value:new t(...n.gnd)},sunDir:{value:new t(...n.sunDir).normalize()},sunCol:{value:new t(...n.sunCol)},cloudCol:{value:new t(...n.cloudCol)},cover:{value:n.cover}},vertexShader:`varying vec3 vP; void main(){ vP = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,fragmentShader:`varying vec3 vP; uniform vec3 top, bot, gnd, sunDir, sunCol, cloudCol; uniform float cover;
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
        }`}));if(i.add(a),n.strips>.01)for(let[e,t,r,a,o]of[[0,14,0,16,3.2],[11,6.5,-8,13,2.6],[-11,5.5,9,12,2.2]]){let s=new B(new A(a,o),new _t({color:new j().setScalar(n.strips*1.05),side:2}));s.position.set(e,t,r),s.lookAt(0,0,0),i.add(s)}let o=e.fromScene(i,.018);return a.geometry.dispose(),a.material.dispose(),o.texture}return e.fromScene(new Ds,.04).texture}var Ns=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.preset=null,this.gfx=null,this.config=null,this._topo=null,this.w=1,this.h=1,this.dpr=1,this.ao=null,this.bloom=null,this.grade=null,this.aaPass=null,this.fx={rain:0,time:0,sat:1,tint:[1,1,1],speed:0,boost:0,blurQuality:2,sunX:.5,sunY:.5,sunVis:0,sunCol:[1,.85,.65]},this.mood={exposure:1,bloom:1,aoBlend:.6,contrast:1.12,sat:1.1,vignette:.18,threshold:1},this.pmrem=new sn(e),this.envs={}}env(e=`room`,t=null){if(!t)return this.envs[e]||(this.envs[e]=Ms(this.pmrem,e)),this.envs[e];let n=this.wxEnvs||=new Map,r=n.get(t.key);if(r)return n.delete(t.key),n.set(t.key,r),r;r=Ms(this.pmrem,e,t),n.set(t.key,r);for(let[e,t]of n){if(n.size<=3)break;t!==this.scene.environment&&t!==r&&((t.renderTarget||t).dispose(),n.delete(e))}return r}setConfig(e={}){let t=e.aa===`off`||e.aa===`fxaa`||e.aa===`smaa`?e.aa:`smaa`,n=e.ao===`off`||e.ao===`half`||e.ao===`full`?e.ao:`full`,r=e.bloom===`off`||e.bloom===`low`||e.bloom===`high`?e.bloom:`high`,i=r===`off`?null:r===`high`?ks.high.bloom:e.preset===`low`?ks.low.bloom:ks.medium.bloom,a=n===`full`?1:n===`half`?.5:0,o=this.config,s=`${n===`off`?0:1}:${r===`off`?0:1}:${t}`,c=!!(this.composer&&this._topo===s);if(this.config={aa:t,ao:n,bloom:r,aoScale:a,bloomSpec:i},this.preset={ao:n===`off`?`none`:`gtao`,aoScale:a,aa:t,bloom:i,bloomMin:ks.high.bloomMin},c)o&&o.aoScale===a&&o.bloomSpec===i||(this.bloom&&i&&(this.bloom.radius=i.radius),this.applySize(),this.setMood(this.mood));else{this.dispose(),this._topo=s;let e=this.renderer,r=new Ze(this.w,this.h,{type:ct});this.composer=new as(e,r),this.composer.setPixelRatio(this.dpr),this.composer.addPass(new os(this.scene,this.camera)),this.ao=null,n!==`off`&&(this.ao=new js(this.scene,this.camera,this.w,this.h),this.ao.updateGtaoMaterial({radius:.72,distanceExponent:1.6,thickness:1,scale:1,samples:12,distanceFallOff:.5,screenSpaceRadius:!1}),this.ao.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,rings:2,samples:12}),this.ao.blendIntensity=this.mood.aoBlend,this.composer.addPass(this.ao)),this.bloom=null,i&&(this.bloom=new cs(new F(Math.max(1,Math.round(this.w*i.scale)),Math.max(1,Math.round(this.h*i.scale))),i.strength,i.radius,i.threshold),this.composer.addPass(this.bloom)),this.composer.addPass(new us),this.grade=new ns(As),this.composer.addPass(this.grade),this.aaPass=t===`smaa`?new ms:t===`fxaa`?new gs:null,this.aaPass&&this.composer.addPass(this.aaPass),this.applySize(),this.setMood(this.mood)}}setGfx(e){let t=ks[e]||ks.high;this.gfx=e,this.setConfig({preset:e,aa:t.aa,ao:t.ao===`none`?`off`:t.aoScale<1?`half`:`full`,bloom:t.bloom.scale>=1?`high`:`low`})}setSize(e,t,n){this.w=Math.max(1,e),this.h=Math.max(1,t),this.dpr=n,this.composer&&(this.composer.setPixelRatio(n),this.applySize())}applySize(){if(this.composer.setSize(this.w,this.h),this.ao&&this.preset.aoScale<1){let e=this.preset.aoScale,t=Math.max(1,Math.round(this.w*this.dpr*e)),n=Math.max(1,Math.round(this.h*this.dpr*e));this.ao.setSize(t,n)}if(this.bloom&&this.preset.bloom&&this.preset.bloom.scale<1){let e=this.preset.bloom.scale,t=Math.max(1,Math.round(this.w*this.dpr*e)),n=Math.max(1,Math.round(this.h*this.dpr*e));this.bloom.setSize(t,n)}this.grade.uniforms.res.value.set(this.w*this.dpr,this.h*this.dpr)}setMood(e={}){let t=this.mood={...this.mood,...e};if(this.renderer.toneMappingExposure=t.exposure,this.bloom&&this.preset?.bloom&&(this.bloom.strength=this.preset.bloom.strength*t.bloom,this.bloom.enabled=this.bloom.strength>=(this.preset.bloomMin??0),this.bloom.threshold=this.preset.bloom.threshold*(t.threshold??1)/Math.max(.05,t.exposure)),this.ao&&(this.ao.blendIntensity=t.aoBlend),this.grade){let e=this.grade.uniforms;e.contrast.value=t.contrast,e.vignette.value=t.vignette}}render(e){let t=this.grade.uniforms,n=this.fx;t.rain.value=n.rain,t.time.value=n.time,t.sat.value=n.sat*this.mood.sat,t.tint.value.set(n.tint[0],n.tint[1],n.tint[2]),t.speed.value=n.speed,t.boost.value=n.boost??0,t.blurQuality.value=n.blurQuality??2,t.sunPos.value.set(n.sunX??.5,n.sunY??.5),t.sunVis.value=n.sunVis??0,n.sunCol&&t.sunCol.value.set(n.sunCol[0],n.sunCol[1],n.sunCol[2]),this.composer.render(e)}dispose(){if(this.composer){for(let e of this.composer.passes)e.dispose?.();this.composer.renderTarget1.dispose(),this.composer.renderTarget2.dispose(),this.composer=null,this.ao=null,this.bloom=null,this.grade=null,this.aaPass=null,this._topo=null}}},Ps=1.9,Fs=-1.65;function Is(e,t,n={y:0,pitch:0,roll:0},r=0){let i=!!e.bank,a=i?e.surfaceY(t+Ps,r):e.yAt(t+Ps),o=i?e.surfaceY(t+Fs,r):e.yAt(t+Fs),s=(a-o)/3.55;n.y=o+s*1.65,n.pitch=Math.atan(s);let c=e.bankAt?e.bankAt(t):0;return n.roll=c&&(c>0?r:-r)>-e.halfAt(t)?Math.atan(c):0,n}function Ls(e,t,n,r,i){let a=e-n,o=(t+r*a)*i,s=Math.exp(-r*i);return[n+(a+o)*s,(t-r*o)*s]}function Rs(e,t,n,r,i){let a=Ls(e[t],e[t+`V`]||0,n,r,i);return e[t]=a[0],e[t+`V`]=a[1],e[t]}var zs=e=>e.twist===`dry`&&Lt(e.trackId)?.theme===`forest`?`DRY GRIP`:Ft[e.twist].label,Bs=(e,t,n,r,i,a)=>new le(e,t,n).translate(r,i,a),Vs=(e,t,n,r,i,a)=>new le(e,.06,t).rotateY(a).translate(n,r,i),Hs={stripes:()=>[Bs(.16,.06,2,-.15,.74,1.9),Bs(.16,.06,2,.15,.74,1.9),Bs(.22,.06,3,-.45,.94,-.35),Bs(.22,.06,3,.45,.94,-.35)],chevrons:()=>[.4,-.7].flatMap(e=>[Vs(.8,.28,-.33,.94,e,-.6),Vs(.8,.28,.33,.94,e,.6)]),split:()=>[Bs(1.34,.06,1.7,0,.94,-1),Bs(.54,.06,.92,0,1.22,-.6)],fade:()=>[Bs(1.34,.06,.8,0,.94,-1.45),Bs(1.34,.06,.3,0,.94,-.6),Bs(1.34,.06,.12,0,.94,-.1)],flash:()=>[Vs(.3,2.4,-.2,.94,-.3,.35),Vs(.14,2,.35,.94,-.6,.35)],hoops:()=>[Bs(1.34,.06,.35,0,.94,.55),Bs(1.34,.06,.35,0,.94,-1.4)],checker:()=>[0,1,2,3].flatMap(e=>[0,1].map(t=>Bs(.33,.06,.4,-.495+(t*2+e%2)*.33,.94,-1.65+e*.4))),pinstripe:()=>[-.55,-.35,.35,.55].map(e=>Bs(.07,.06,3,e,.94,-.35)),halves:()=>[Bs(.67,.06,3,-.335,.94,-.35),Bs(.28,.06,2,-.14,.74,1.9)],sash:()=>[Vs(.55,1.9,0,.94,-.4,.65)],dart:()=>[Vs(.28,1.6,-.3,.94,-.2,.4),Vs(.28,1.6,.3,.94,-.2,-.4),Bs(.4,.06,1.2,0,.74,2.2)],blocks:()=>[0,1,2,3].map(e=>Bs(.6,.06,.55,e&1?.33:-.33,.94,.7-e*.7)),tips:()=>[Bs(.55,.06,.8,0,.74,2.5),Bs(1.34,.06,.5,0,.94,-1.6)]};function Us(e){let t=xt([Bs(1.3,.55,3,0,.65,-.35),Bs(.55,.35,2,0,.55,1.9),Bs(.5,.3,.9,0,1.05,-.6)]),n=xt([...[[-1,1.55],[1,1.55],[-1,-1.6],[1,-1.6]].map(([e,t])=>Bs(.45,.75,.95,e*.95,.4,t)),Bs(2,.18,.55,0,.35,2.65),Bs(1.7,.18,.5,0,1.15,-2.2)]),r=(e,t,n)=>{let r=new tt(e,new _t({color:t,fog:!1}),Math.max(1,n));return r.count=n,r.frustumCulled=!1,r},i=r(t,16777215,e.length),a=r(n,724240,e.length),o=new j;e.forEach(({color:{h:e,s:t,l:n}},r)=>i.setColorAt(r,o.setHSL(e,t,n,Be)));let s=[],c=[];for(let[t,n]of Object.entries(Hs)){let i=e.map((e,t)=>t).filter(n=>(e[n].livery?.p2||e[n].livery?.pattern)===t);if(!i.length)continue;let a=r(xt(n()),16777215,i.length);i.forEach((t,n)=>{a.setColorAt(n,o.setHex(e[t].livery.c2)),c[t]=[a,n]}),s.push(a)}let l=[i,a,...s],u=new Qe;u.add(...l);let d=new te;return d.rotation.order=`YXZ`,{group:u,set(e,t,n){t?(d.position.set(t.x,t.y,t.z),d.rotation.set(-t.pitch,t.theta,0),d.scale.setScalar(n)):d.scale.setScalar(0),d.updateMatrix(),i.setMatrixAt(e,d.matrix),a.setMatrixAt(e,d.matrix),c[e]&&c[e][0].setMatrixAt(c[e][1],d.matrix)},commit(){for(let e of l)e.instanceMatrix.needsUpdate=!0},dispose(){for(let e of l)e.geometry.dispose(),e.material.dispose(),e.dispose()}}}var Ws=`"Arial Narrow", "Roboto Condensed", "Liberation Sans Narrow", Arial, sans-serif`,Gs=`rgba(9, 12, 18, 0.82)`,Ks=`#ffe14a`,qs=42,Js=400,Ys=32,Xs=(e,t,n,r,i,a)=>{e.fillStyle=a,e.fillRect(t,n,r,i)};function Zs(e,t,n,r,i,{color:a=`#fff`,align:o=`left`,max:s}={}){e.font=`700 ${i}px ${Ws}`,e.fillStyle=a,e.textAlign=o,e.textBaseline=`middle`,e.fillText(t,n,r,s)}function Qs(e,t,{info:n,runs:r,t:i,leader:a,labels:o}){let s=[];e.font=`700 20px ${Ws}`;for(let t of[...o].sort((e,t)=>e.i-t.i)){let n=r[t.i],i=e.measureText(n.name).width+18,a=t.x-i/2,o=t.y-30;s.some(e=>a<e.x+e.w&&a+i>e.x&&o<e.y+28&&o+28>e.y)||(s.push({x:a,y:o,w:i}),Xs(e,a,o,i,26,Gs),Xs(e,a,o+23,i,3,It(n.color)),Zs(e,n.name,t.x,o+12,20,{align:`center`}))}e.font=`700 38px ${Ws}`;let c=Math.min(760,Math.max(Js,e.measureText(n.title).width+40));Xs(e,Ys,28,c,54,Gs),Xs(e,Ys,28,8,54,Ks),Zs(e,n.title,56,56,38,{max:c-40}),Xs(e,Ys,82,c,34,Ks),Zs(e,n.subtitle,56,100,22,{color:`#101218`,max:c-40}),Xs(e,Ys,128,Js,36,Gs),Zs(e,`TOP ${r.length}  ·  FASTEST LAPS`,46,147,19,{color:Ks}),r.forEach((t,n)=>{let r=166+n*qs,o=r+qs/2;Xs(e,Ys,r,Js,40,n===a?`rgba(52, 64, 92, 0.92)`:Gs),Xs(e,Ys,r,40,40,n===a?Ks:`#e9edf3`),Zs(e,String(t.rank),52,o,24,{color:`#101218`,align:`center`}),Xs(e,80,r+9,6,22,It(t.color)),Zs(e,t.name,96,o,25,{max:210}),Zs(e,t.label,420,o,25,{align:`right`,color:i>=t.time?Ks:`#fff`})}),Xs(e,t-Ys-250,28,250,62,Gs),Zs(e,Mt(Math.max(0,Math.min(i,r[a].time))),t-Ys-125,60,40,{align:`center`}),Xs(e,t-Ys-250,90,250,34,Gs),Xs(e,t-Ys-250,90,6,34,It(r[a].color)),Zs(e,`ON CAMERA  ·  P${r[a].rank}`,t-Ys-125,108,20,{align:`center`})}var $s=1280,ec=720,tc=30,nc=8e6,rc=`medium`,ic=58,ac=30,oc=17,sc=6.2,cc=7,lc=.6,uc=3;function dc(e,{dayId:n,map:i,def:a,runs:o}){let s=new Xi({canvas:document.createElement(`canvas`),antialias:!1,powerPreference:`high-performance`});s.outputColorSpace=Be,s.toneMapping=4,s.shadowMap.enabled=!0,s.shadowMap.type=1,s.setPixelRatio(1),s.setSize($s,720,!1);let c=new ee,l=new r(ic,$s/720,.5,3200),u=new Ns(s,c,l);c.environment=u.env(`room`),u.setSize($s,720,1),u.setGfx(rc);let d=ks[rc],f=new ba(a),p=Xo(a.theme);p.build(c,f),p.setQuality(2,d.shadow,d.shadowRadius),p.applyMood?.(u),p.setWeather({rain:0,wetness:+(i.twist===`rain`)}),p.setStartLights(0,!1),p.setPit(null);let m=Us(o);c.add(m.group);let h={title:a.name.toUpperCase(),subtitle:[Nt(n)>=1?`DAILY #${Nt(n)}`:`DAILY`,`${jt(n)}, ${n.slice(0,4)}`,zs(i)].join(`  ·  `)},g=o.map(()=>0),_={y:0,pitch:0,roll:0},v={},y=new t,b={d:null},x=new t,S=new t,C=new t,w=new t,T=new t,E=-1;function D(e,t){let n=Rt(o[e],t,v);if(!n)return null;let r=f.locate(n.x,n.z,g[e],void 0,30);Math.hypot(n.x-f.px[r.i],n.z-f.pz[r.i])>ac&&(r=f.locateGlobal(n.x,n.z)),g[e]=r.i;let{x:i,z:a,theta:s}=n,{s:c,d:l,i:u}=r;return Is(f,c,_,l),{x:i,y:_.y,z:a,theta:s,pitch:_.pitch,s:c,d:l}}return{draw(t,n){let r=Math.max(0,t-2),i=zt(o,r),a=o.map((e,t)=>D(t,t===i?Math.min(r,e.time-.001):r));a.forEach((e,t)=>m.set(t,e,1)),m.commit();let c=a[i];b.d===null?b.d=c.d:Rs(b,`d`,c.d,3,n),f.at(c.s-oc,b.d*.6,x).y+=sc,f.at(c.s+cc,b.d*.5,S).y+=lc,E>=0&&E!==i&&(C.copy(l.position).sub(x),w.copy(T).sub(S)),E=i;let g=Math.exp(-n*uc);x.add(C.multiplyScalar(g)),S.add(w.multiplyScalar(g)),l.position.copy(x),l.lookAt(T.copy(S)),l.updateMatrixWorld(),p.update(n,l,{x:c.x,y:c.y,z:c.z,sx:c.x,sz:c.z,half:d.shadowHalf,dist:x.distanceTo(S)});let _=p.fx,v=u.fx;v.speed=0,v.rain=_.rain,v.time=_.time,v.sat=_.sat,v.tint=_.tint,s.shadowMap.needsUpdate=!0,u.render(n),e.drawImage(s.domElement,0,0,$s,720);let O=[];a.forEach((e,t)=>{e&&(y.set(e.x,e.y+1.7,e.z),y.distanceTo(l.position)>160||(y.project(l),y.z<1&&Math.abs(y.x)<.96&&Math.abs(y.y)<.9&&O.push({i:t,x:(y.x+1)*$s/2,y:(1-y.y)*720/2})))}),Qs(e,$s,{info:h,runs:o,t:r,leader:i,labels:O})},dispose(){c.remove(m.group),m.dispose(),p.dispose(),u.dispose(),s.dispose(),s.forceContextLoss()}}}function fc(e,t,n,r,{signal:i,onTime:a}){return new Promise((o,s)=>{let c=e.captureStream(tc),l,u=0,d=0,f=null,p=!1,m=[],h=e=>{if(!p){p=!0,cancelAnimationFrame(u),document.removeEventListener(`visibilitychange`,_),i?.removeEventListener(`abort`,g),l&&l.state!==`inactive`&&l.stop();for(let e of c.getTracks())e.stop();e&&s(e)}},g=()=>h(new DOMException(`Recording cancelled`,`AbortError`)),_=()=>{document.hidden&&l.state===`recording`?l.pause():!document.hidden&&l.state===`paused`&&(f=null,l.resume()),a(d,document.hidden)},v=e=>{if(!p)try{let r=f===null?0:Math.max(0,(e-f)/1e3);f=e,d=Math.min(n,d+r),t.draw(d,Math.min(r,.1)),a(d,!1),u=requestAnimationFrame(d<n?v:()=>l.stop())}catch(e){h(e)}};try{if(t.draw(0,0),l=new MediaRecorder(c,{mimeType:r,videoBitsPerSecond:nc}),l.ondataavailable=e=>{e.data.size&&m.push(e.data)},l.onerror=e=>h(Error(`The browser's recorder failed: ${e.error?.message||`unknown error`}`)),l.onstop=()=>{if(p)return;if(d<n){h(Error(`The browser stopped recording early.`));return}h();let e=new Blob(m,{type:(l.mimeType||r).split(`;`)[0]});e.size?o(e):s(Error(`The browser recorded an empty file.`))},i?.aborted){g();return}i?.addEventListener(`abort`,g),document.addEventListener(`visibilitychange`,_),l.start(1e3),document.hidden&&l.pause(),u=requestAnimationFrame(v)}catch(e){h(e)}})}async function pc({canvas:e,dayId:t,rows:n,type:r,signal:i,onTime:a=()=>{}}){let o=Bt(t);Pt.has(o.trackId)&&await Pt.load(o.trackId);let s=Lt(o.trackId);if(!s)throw Error(`Couldn't load the track "${o.trackId}".`);let{runs:c,duration:l}=At(n,s.id);if(!c.length)throw Error(`No readable laps on this day's track.`);i?.throwIfAborted(),e.width=$s,e.height=720;let u=dc(e.getContext(`2d`),{dayId:t,map:o,def:s,runs:c});try{return await fc(e,u,l,r,{signal:i,onTime:(e,t)=>a(e,l,t)})}finally{u.dispose()}}export{ec as HEIGHT,$s as WIDTH,dc as createStage,pc as recordDayVideo};