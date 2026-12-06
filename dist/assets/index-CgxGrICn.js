(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cc="170",pd=0,fl=1,md=2,Vh=1,Wh=2,Yn=3,Ei=0,Qe=1,Ve=2,Mi=0,Vi=1,Da=2,pl=3,ml=4,gd=5,Bi=100,_d=101,xd=102,vd=103,Md=104,yd=200,Sd=201,wd=202,Ed=203,La=204,Ua=205,bd=206,Td=207,Ad=208,Rd=209,Cd=210,Pd=211,Id=212,Dd=213,Ld=214,Na=0,Fa=1,Oa=2,Rs=3,za=4,Ba=5,ka=6,Ha=7,Xh=0,Ud=1,Nd=2,yi=0,Fd=1,Od=2,zd=3,Yh=4,Bd=5,kd=6,Hd=7,qh=300,Cs=301,Ps=302,Ga=303,Va=304,Lo=306,Xi=1e3,Hi=1001,Wa=1002,pn=1003,Gd=1004,Ir=1005,Dn=1006,Wo=1007,Gi=1008,jn=1009,Zh=1010,Kh=1011,mr=1012,Pc=1013,Yi=1014,Ln=1015,wr=1016,Ic=1017,Dc=1018,Is=1020,$h=35902,Jh=1021,jh=1022,bn=1023,Qh=1024,tu=1025,ws=1026,Ds=1027,Lc=1028,Uc=1029,eu=1030,Nc=1031,Fc=1033,uo=33776,fo=33777,po=33778,mo=33779,Xa=35840,Ya=35841,qa=35842,Za=35843,Ka=36196,$a=37492,Ja=37496,ja=37808,Qa=37809,tc=37810,ec=37811,nc=37812,ic=37813,sc=37814,rc=37815,oc=37816,ac=37817,cc=37818,lc=37819,hc=37820,uc=37821,go=36492,dc=36494,fc=36495,nu=36283,pc=36284,mc=36285,gc=36286,Vd=3200,Wd=3201,iu=0,Xd=1,mi="",Ce="srgb",Ns="srgb-linear",Uo="linear",ge="srgb",es=7680,gl=519,Yd=512,qd=513,Zd=514,su=515,Kd=516,$d=517,Jd=518,jd=519,_l=35044,Qs=35048,xl="300 es",qn=2e3,wo=2001;class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let vl=1234567;const sr=Math.PI/180,gr=180/Math.PI;function $i(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]).toLowerCase()}function Oe(n,t,e){return Math.max(t,Math.min(e,n))}function Oc(n,t){return(n%t+t)%t}function Qd(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function tf(n,t,e){return n!==t?(e-n)/(t-n):0}function rr(n,t,e){return(1-e)*n+e*t}function ef(n,t,e,i){return rr(n,t,1-Math.exp(-e*i))}function nf(n,t=1){return t-Math.abs(Oc(n,t*2)-t)}function sf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function rf(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function of(n,t){return n+Math.floor(Math.random()*(t-n+1))}function af(n,t){return n+Math.random()*(t-n)}function cf(n){return n*(.5-Math.random())}function lf(n){n!==void 0&&(vl=n);let t=vl+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function hf(n){return n*sr}function uf(n){return n*gr}function df(n){return(n&n-1)===0&&n!==0}function ff(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function pf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mf(n,t,e,i,s){const r=Math.cos,o=Math.sin,a=r(e/2),c=o(e/2),l=r((t+i)/2),h=o((t+i)/2),d=r((t-i)/2),u=o((t-i)/2),f=r((i-t)/2),g=o((i-t)/2);switch(s){case"XYX":n.set(a*h,c*d,c*u,a*l);break;case"YZY":n.set(c*u,a*h,c*d,a*l);break;case"ZXZ":n.set(c*d,c*u,a*h,a*l);break;case"XZX":n.set(a*h,c*g,c*f,a*l);break;case"YXY":n.set(c*f,a*h,c*g,a*l);break;case"ZYZ":n.set(c*g,c*f,a*h,a*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function xs(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ze(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Kn={DEG2RAD:sr,RAD2DEG:gr,generateUUID:$i,clamp:Oe,euclideanModulo:Oc,mapLinear:Qd,inverseLerp:tf,lerp:rr,damp:ef,pingpong:nf,smoothstep:sf,smootherstep:rf,randInt:of,randFloat:af,randFloatSpread:cf,seededRandom:lf,degToRad:hf,radToDeg:uf,isPowerOfTwo:df,ceilPowerOfTwo:ff,floorPowerOfTwo:pf,setQuaternionFromProperEuler:mf,normalize:Ze,denormalize:xs};class It{constructor(t=0,e=0){It.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ne{constructor(t,e,i,s,r,o,a,c,l){ne.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l)}set(t,e,i,s,r,o,a,c,l){const h=this.elements;return h[0]=t,h[1]=s,h[2]=a,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],v=s[0],m=s[3],p=s[6],b=s[1],w=s[4],M=s[7],U=s[2],P=s[5],D=s[8];return r[0]=o*v+a*b+c*U,r[3]=o*m+a*w+c*P,r[6]=o*p+a*M+c*D,r[1]=l*v+h*b+d*U,r[4]=l*m+h*w+d*P,r[7]=l*p+h*M+d*D,r[2]=u*v+f*b+g*U,r[5]=u*m+f*w+g*P,r[8]=u*p+f*M+g*D,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-i*r*h+i*a*c+s*r*l-s*o*c}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,u=a*c-h*r,f=l*r-o*c,g=e*d+i*u+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=d*v,t[1]=(s*l-h*i)*v,t[2]=(a*i-s*o)*v,t[3]=u*v,t[4]=(h*e-s*c)*v,t[5]=(s*r-a*e)*v,t[6]=f*v,t[7]=(i*c-l*e)*v,t[8]=(o*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Xo=new ne;function ru(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Eo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function gf(){const n=Eo("canvas");return n.style.display="block",n}const Ml={};function tr(n){n in Ml||(Ml[n]=!0,console.warn(n))}function _f(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function xf(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function vf(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const le={enabled:!0,workingColorSpace:Ns,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(n.r=$n(n.r),n.g=$n(n.g),n.b=$n(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(n.r=Es(n.r),n.g=Es(n.g),n.b=Es(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mi?Uo:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function $n(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const yl=[.64,.33,.3,.6,.15,.06],Sl=[.2126,.7152,.0722],wl=[.3127,.329],El=new ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),bl=new ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[Ns]:{primaries:yl,whitePoint:wl,transfer:Uo,toXYZ:El,fromXYZ:bl,luminanceCoefficients:Sl,workingColorSpaceConfig:{unpackColorSpace:Ce},outputColorSpaceConfig:{drawingBufferColorSpace:Ce}},[Ce]:{primaries:yl,whitePoint:wl,transfer:ge,toXYZ:El,fromXYZ:bl,luminanceCoefficients:Sl,outputColorSpaceConfig:{drawingBufferColorSpace:Ce}}});let ns;class Mf{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ns===void 0&&(ns=Eo("canvas")),ns.width=t.width,ns.height=t.height;const i=ns.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ns}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Eo("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=$n(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor($n(e[i]/255)*255):e[i]=$n(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let yf=0;class ou{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(Yo(s[o].image)):r.push(Yo(s[o]))}else r=Yo(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Yo(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Mf.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Sf=0;class Xe extends Fs{constructor(t=Xe.DEFAULT_IMAGE,e=Xe.DEFAULT_MAPPING,i=Hi,s=Hi,r=Dn,o=Gi,a=bn,c=jn,l=Xe.DEFAULT_ANISOTROPY,h=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=$i(),this.name="",this.source=new ou(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new It(0,0),this.repeat=new It(1,1),this.center=new It(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xi:t.x=t.x-Math.floor(t.x);break;case Hi:t.x=t.x<0?0:1;break;case Wa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xi:t.y=t.y-Math.floor(t.y);break;case Hi:t.y=t.y<0?0:1;break;case Wa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Xe.DEFAULT_IMAGE=null;Xe.DEFAULT_MAPPING=qh;Xe.DEFAULT_ANISOTROPY=1;class Ae{constructor(t=0,e=0,i=0,s=1){Ae.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const c=t.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],v=c[2],m=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const w=(l+1)/2,M=(f+1)/2,U=(p+1)/2,P=(h+u)/4,D=(d+v)/4,S=(g+m)/4;return w>M&&w>U?w<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(w),s=P/i,r=D/i):M>U?M<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(M),i=P/s,r=S/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=D/r,s=S/r),this.set(i,s,r,e),this}let b=Math.sqrt((m-g)*(m-g)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(d-v)/b,this.z=(u-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class wf extends Fs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Ae(0,0,t,e),this.scissorTest=!1,this.viewport=new Ae(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Dn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new Xe(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new ou(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class qi extends wf{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class au extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ef extends Xe{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=pn,this.minFilter=pn,this.wrapR=Hi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class bi{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3];const u=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d;return}if(a===1){t[e+0]=u,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(d!==v||c!==u||l!==f||h!==g){let m=1-a;const p=c*u+l*f+h*g+d*v,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){const U=Math.sqrt(w),P=Math.atan2(U,p*b);m=Math.sin(m*P)/U,a=Math.sin(a*P)/U}const M=a*b;if(c=c*m+u*M,l=l*m+f*M,h=h*m+g*M,d=d*m+v*M,m===1-a){const U=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=U,l*=U,h*=U,d*=U}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[o],u=r[o+1],f=r[o+2],g=r[o+3];return t[e]=a*g+h*d+c*f-l*u,t[e+1]=c*g+h*u+l*d-a*f,t[e+2]=l*g+h*f+a*u-c*d,t[e+3]=h*g-a*d-c*u-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(i/2),h=a(s/2),d=a(r/2),u=c(i/2),f=c(s/2),g=c(r/2);switch(o){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],u=i+a+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(o-s)*f}else if(i>a&&i>d){const f=2*Math.sqrt(1+i-a-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+o)/f,this._z=(r+l)/f}else if(a>d){const f=2*Math.sqrt(1+a-i-d);this._w=(r-l)/f,this._x=(s+o)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-a);this._w=(o-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+o*a+s*l-r*c,this._y=s*h+o*c+r*a-i*l,this._z=r*h+o*l+i*c-s*a,this._w=o*h-i*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const c=1-a*a;if(c<=Number.EPSILON){const f=1-e;return this._w=f*o+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}const l=Math.sqrt(c),h=Math.atan2(l,a),d=Math.sin((1-e)*h)/l,u=Math.sin(e*h)/l;return this._w=o*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class L{constructor(t=0,e=0,i=0){L.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tl.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*i),h=2*(a*e-r*s),d=2*(r*i-o*e);return this.x=e+c*l+o*d-a*h,this.y=i+c*h+a*l-r*d,this.z=s+c*d+r*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-i*c,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return qo.copy(this).projectOnVector(t),this.sub(qo)}reflect(t){return this.sub(qo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new L,Tl=new bi;class ii{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,vn):vn.fromBufferAttribute(r,o),vn.applyMatrix4(t.matrixWorld),this.expandByPoint(vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Dr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Dr.copy(i.boundingBox)),Dr.applyMatrix4(t.matrixWorld),this.union(Dr)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,vn),vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gs),Lr.subVectors(this.max,Gs),is.subVectors(t.a,Gs),ss.subVectors(t.b,Gs),rs.subVectors(t.c,Gs),ci.subVectors(ss,is),li.subVectors(rs,ss),Ri.subVectors(is,rs);let e=[0,-ci.z,ci.y,0,-li.z,li.y,0,-Ri.z,Ri.y,ci.z,0,-ci.x,li.z,0,-li.x,Ri.z,0,-Ri.x,-ci.y,ci.x,0,-li.y,li.x,0,-Ri.y,Ri.x,0];return!Zo(e,is,ss,rs,Lr)||(e=[1,0,0,0,1,0,0,0,1],!Zo(e,is,ss,rs,Lr))?!1:(Ur.crossVectors(ci,li),e=[Ur.x,Ur.y,Ur.z],Zo(e,is,ss,rs,Lr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(zn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),zn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),zn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),zn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),zn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),zn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),zn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),zn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(zn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const zn=[new L,new L,new L,new L,new L,new L,new L,new L],vn=new L,Dr=new ii,is=new L,ss=new L,rs=new L,ci=new L,li=new L,Ri=new L,Gs=new L,Lr=new L,Ur=new L,Ci=new L;function Zo(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){Ci.fromArray(n,r);const a=s.x*Math.abs(Ci.x)+s.y*Math.abs(Ci.y)+s.z*Math.abs(Ci.z),c=t.dot(Ci),l=e.dot(Ci),h=i.dot(Ci);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}const bf=new ii,Vs=new L,Ko=new L;class Ji{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):bf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Vs.subVectors(t,this.center);const e=Vs.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Vs,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ko.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Vs.copy(t.center).add(Ko)),this.expandByPoint(Vs.copy(t.center).sub(Ko))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Bn=new L,$o=new L,Nr=new L,hi=new L,Jo=new L,Fr=new L,jo=new L;class cu{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Bn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Bn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Bn.copy(this.origin).addScaledVector(this.direction,e),Bn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){$o.copy(t).add(e).multiplyScalar(.5),Nr.copy(e).sub(t).normalize(),hi.copy(this.origin).sub($o);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Nr),a=hi.dot(this.direction),c=-hi.dot(Nr),l=hi.lengthSq(),h=Math.abs(1-o*o);let d,u,f,g;if(h>0)if(d=o*c-a,u=o*a-c,g=r*h,d>=0)if(u>=-g)if(u<=g){const v=1/h;d*=v,u*=v,f=d*(d+o*u+2*a)+u*(o*d+u+2*c)+l}else u=r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-o*r+a)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(o*r+a)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=o>0?-r:r,d=Math.max(0,-(o*u+a)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy($o).addScaledVector(Nr,u),f}intersectSphere(t,e){Bn.subVectors(t.center,this.origin);const i=Bn.dot(this.direction),s=Bn.dot(Bn)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,c=i+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(t.min.x-u.x)*l,s=(t.max.x-u.x)*l):(i=(t.max.x-u.x)*l,s=(t.min.x-u.x)*l),h>=0?(r=(t.min.y-u.y)*h,o=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,o=(t.min.y-u.y)*h),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),d>=0?(a=(t.min.z-u.z)*d,c=(t.max.z-u.z)*d):(a=(t.max.z-u.z)*d,c=(t.min.z-u.z)*d),i>c||a>s)||((a>i||i!==i)&&(i=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Bn)!==null}intersectTriangle(t,e,i,s,r){Jo.subVectors(e,t),Fr.subVectors(i,t),jo.crossVectors(Jo,Fr);let o=this.direction.dot(jo),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;hi.subVectors(this.origin,t);const c=a*this.direction.dot(Fr.crossVectors(hi,Fr));if(c<0)return null;const l=a*this.direction.dot(Jo.cross(hi));if(l<0||c+l>o)return null;const h=-a*hi.dot(jo);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ue{constructor(t,e,i,s,r,o,a,c,l,h,d,u,f,g,v,m){ue.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,c,l,h,d,u,f,g,v,m)}set(t,e,i,s,r,o,a,c,l,h,d,u,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=o,p[9]=a,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ue().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/os.setFromMatrixColumn(t,0).length(),r=1/os.setFromMatrixColumn(t,1).length(),o=1/os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=f+g*l,e[5]=u-v*l,e[9]=-a*c,e[2]=v-u*l,e[6]=g+f*l,e[10]=o*c}else if(t.order==="YXZ"){const u=c*h,f=c*d,g=l*h,v=l*d;e[0]=u+v*a,e[4]=g*a-f,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=f*a-g,e[6]=v+u*a,e[10]=o*c}else if(t.order==="ZXY"){const u=c*h,f=c*d,g=l*h,v=l*d;e[0]=u-v*a,e[4]=-o*d,e[8]=g+f*a,e[1]=f+g*a,e[5]=o*h,e[9]=v-u*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){const u=o*h,f=o*d,g=a*h,v=a*d;e[0]=c*h,e[4]=g*l-f,e[8]=u*l+v,e[1]=c*d,e[5]=v*l+u,e[9]=f*l-g,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){const u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=v-u*d,e[8]=g*d+f,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=f*d+g,e[10]=u-v*d}else if(t.order==="XZY"){const u=o*c,f=o*l,g=a*c,v=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=u*d+v,e[5]=o*h,e[9]=f*d-g,e[2]=g*d-f,e[6]=a*h,e[10]=v*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Tf,t,Af)}lookAt(t,e,i){const s=this.elements;return ln.subVectors(t,e),ln.lengthSq()===0&&(ln.z=1),ln.normalize(),ui.crossVectors(i,ln),ui.lengthSq()===0&&(Math.abs(i.z)===1?ln.x+=1e-4:ln.z+=1e-4,ln.normalize(),ui.crossVectors(i,ln)),ui.normalize(),Or.crossVectors(ln,ui),s[0]=ui.x,s[4]=Or.x,s[8]=ln.x,s[1]=ui.y,s[5]=Or.y,s[9]=ln.y,s[2]=ui.z,s[6]=Or.z,s[10]=ln.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],w=i[7],M=i[11],U=i[15],P=s[0],D=s[4],S=s[8],_=s[12],x=s[1],R=s[5],N=s[9],H=s[13],Q=s[2],ct=s[6],q=s[10],nt=s[14],Z=s[3],St=s[7],Ft=s[11],Ht=s[15];return r[0]=o*P+a*x+c*Q+l*Z,r[4]=o*D+a*R+c*ct+l*St,r[8]=o*S+a*N+c*q+l*Ft,r[12]=o*_+a*H+c*nt+l*Ht,r[1]=h*P+d*x+u*Q+f*Z,r[5]=h*D+d*R+u*ct+f*St,r[9]=h*S+d*N+u*q+f*Ft,r[13]=h*_+d*H+u*nt+f*Ht,r[2]=g*P+v*x+m*Q+p*Z,r[6]=g*D+v*R+m*ct+p*St,r[10]=g*S+v*N+m*q+p*Ft,r[14]=g*_+v*H+m*nt+p*Ht,r[3]=b*P+w*x+M*Q+U*Z,r[7]=b*D+w*R+M*ct+U*St,r[11]=b*S+w*N+M*q+U*Ft,r[15]=b*_+w*H+M*nt+U*Ht,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],u=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*c*d-s*l*d-r*a*u+i*l*u+s*a*f-i*c*f)+v*(+e*c*f-e*l*u+r*o*u-s*o*f+s*l*h-r*c*h)+m*(+e*l*d-e*a*f-r*o*d+i*o*f+r*a*h-i*l*h)+p*(-s*a*h-e*c*d+e*a*u+s*o*d-i*o*u+i*c*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],u=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=d*m*l-v*u*l+v*c*f-a*m*f-d*c*p+a*u*p,w=g*u*l-h*m*l-g*c*f+o*m*f+h*c*p-o*u*p,M=h*v*l-g*d*l+g*a*f-o*v*f-h*a*p+o*d*p,U=g*d*c-h*v*c-g*a*u+o*v*u+h*a*m-o*d*m,P=e*b+i*w+s*M+r*U;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const D=1/P;return t[0]=b*D,t[1]=(v*u*r-d*m*r-v*s*f+i*m*f+d*s*p-i*u*p)*D,t[2]=(a*m*r-v*c*r+v*s*l-i*m*l-a*s*p+i*c*p)*D,t[3]=(d*c*r-a*u*r-d*s*l+i*u*l+a*s*f-i*c*f)*D,t[4]=w*D,t[5]=(h*m*r-g*u*r+g*s*f-e*m*f-h*s*p+e*u*p)*D,t[6]=(g*c*r-o*m*r-g*s*l+e*m*l+o*s*p-e*c*p)*D,t[7]=(o*u*r-h*c*r+h*s*l-e*u*l-o*s*f+e*c*f)*D,t[8]=M*D,t[9]=(g*d*r-h*v*r-g*i*f+e*v*f+h*i*p-e*d*p)*D,t[10]=(o*v*r-g*a*r+g*i*l-e*v*l-o*i*p+e*a*p)*D,t[11]=(h*a*r-o*d*r-h*i*l+e*d*l+o*i*f-e*a*f)*D,t[12]=U*D,t[13]=(h*v*s-g*d*s+g*i*u-e*v*u-h*i*m+e*d*m)*D,t[14]=(g*a*s-o*v*s-g*i*c+e*v*c+o*i*m-e*a*m)*D,t[15]=(o*d*s-h*a*s+h*i*c-e*d*c-o*i*u+e*a*u)*D,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,c=t.z,l=r*o,h=r*a;return this.set(l*o+i,l*a-s*c,l*c+s*a,0,l*a+s*c,h*a+i,h*c-s*o,0,l*c-s*a,h*c+s*o,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,h=o+o,d=a+a,u=r*l,f=r*h,g=r*d,v=o*h,m=o*d,p=a*d,b=c*l,w=c*h,M=c*d,U=i.x,P=i.y,D=i.z;return s[0]=(1-(v+p))*U,s[1]=(f+M)*U,s[2]=(g-w)*U,s[3]=0,s[4]=(f-M)*P,s[5]=(1-(u+p))*P,s[6]=(m+b)*P,s[7]=0,s[8]=(g+w)*D,s[9]=(m-b)*D,s[10]=(1-(u+v))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=os.set(s[0],s[1],s[2]).length();const o=os.set(s[4],s[5],s[6]).length(),a=os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);const l=1/r,h=1/o,d=1/a;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,e.setFromRotationMatrix(Mn),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=qn){const c=this.elements,l=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s);let f,g;if(a===qn)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===wo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=h,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=qn){const c=this.elements,l=1/(e-t),h=1/(i-s),d=1/(o-r),u=(e+t)*l,f=(i+s)*h;let g,v;if(a===qn)g=(o+r)*d,v=-2*d;else if(a===wo)g=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-u,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=v,c[14]=-g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const os=new L,Mn=new ue,Tf=new L(0,0,0),Af=new L(1,1,1),ui=new L,Or=new L,ln=new L,Al=new ue,Rl=new bi;class An{constructor(t=0,e=0,i=0,s=An.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Oe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(Oe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Al.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Al,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rl.setFromEuler(this),this.setFromQuaternion(Rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}An.DEFAULT_ORDER="XYZ";class lu{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Rf=0;const Cl=new L,as=new bi,kn=new ue,zr=new L,Ws=new L,Cf=new L,Pf=new bi,Pl=new L(1,0,0),Il=new L(0,1,0),Dl=new L(0,0,1),Ll={type:"added"},If={type:"removed"},cs={type:"childadded",child:null},Qo={type:"childremoved",child:null};class Ee extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Rf++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ee.DEFAULT_UP.clone();const t=new L,e=new An,i=new bi,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new ne}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=Ee.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new lu,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.multiply(as),this}rotateOnWorldAxis(t,e){return as.setFromAxisAngle(t,e),this.quaternion.premultiply(as),this}rotateX(t){return this.rotateOnAxis(Pl,t)}rotateY(t){return this.rotateOnAxis(Il,t)}rotateZ(t){return this.rotateOnAxis(Dl,t)}translateOnAxis(t,e){return Cl.copy(t).applyQuaternion(this.quaternion),this.position.add(Cl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pl,t)}translateY(t){return this.translateOnAxis(Il,t)}translateZ(t){return this.translateOnAxis(Dl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?zr.copy(t):zr.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Ws.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Ws,zr,this.up):kn.lookAt(zr,Ws,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),as.setFromRotationMatrix(kn),this.quaternion.premultiply(as.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ll),cs.child=t,this.dispatchEvent(cs),cs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(If),Qo.child=t,this.dispatchEvent(Qo),Qo.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ll),cs.child=t,this.dispatchEvent(cs),cs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,t,Cf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ws,Pf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){const a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),u=o(t.skeletons),f=o(t.animations),g=o(t.nodes);a.length>0&&(i.geometries=a),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function o(a){const c=[];for(const l in a){const h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Ee.DEFAULT_UP=new L(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const yn=new L,Hn=new L,ta=new L,Gn=new L,ls=new L,hs=new L,Ul=new L,ea=new L,na=new L,ia=new L,sa=new Ae,ra=new Ae,oa=new Ae;class En{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),yn.subVectors(t,e),s.cross(yn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){yn.subVectors(s,e),Hn.subVectors(i,e),ta.subVectors(t,e);const o=yn.dot(yn),a=yn.dot(Hn),c=yn.dot(ta),l=Hn.dot(Hn),h=Hn.dot(ta),d=o*l-a*a;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-a*h)*u,g=(o*h-a*c)*u;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Gn)===null?!1:Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getInterpolation(t,e,i,s,r,o,a,c){return this.getBarycoord(t,e,i,s,Gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Gn.x),c.addScaledVector(o,Gn.y),c.addScaledVector(a,Gn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,o){return sa.setScalar(0),ra.setScalar(0),oa.setScalar(0),sa.fromBufferAttribute(t,e),ra.fromBufferAttribute(t,i),oa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(sa,r.x),o.addScaledVector(ra,r.y),o.addScaledVector(oa,r.z),o}static isFrontFacing(t,e,i,s){return yn.subVectors(i,e),Hn.subVectors(t,e),yn.cross(Hn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return yn.subVectors(this.c,this.b),Hn.subVectors(this.a,this.b),yn.cross(Hn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return En.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return En.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return En.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return En.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return En.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;ls.subVectors(s,i),hs.subVectors(r,i),ea.subVectors(t,i);const c=ls.dot(ea),l=hs.dot(ea);if(c<=0&&l<=0)return e.copy(i);na.subVectors(t,s);const h=ls.dot(na),d=hs.dot(na);if(h>=0&&d<=h)return e.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0)return o=c/(c-h),e.copy(i).addScaledVector(ls,o);ia.subVectors(t,r);const f=ls.dot(ia),g=hs.dot(ia);if(g>=0&&f<=g)return e.copy(r);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return a=l/(l-g),e.copy(i).addScaledVector(hs,a);const m=h*g-f*d;if(m<=0&&d-h>=0&&f-g>=0)return Ul.subVectors(r,s),a=(d-h)/(d-h+(f-g)),e.copy(s).addScaledVector(Ul,a);const p=1/(m+v+u);return o=v*p,a=u*p,e.copy(i).addScaledVector(ls,o).addScaledVector(hs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const hu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},di={h:0,s:0,l:0},Br={h:0,s:0,l:0};function aa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Wt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ce){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=i,le.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=le.workingColorSpace){if(t=Oc(t,1),e=Oe(e,0,1),i=Oe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=aa(o,r,t+1/3),this.g=aa(o,r,t),this.b=aa(o,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=Ce){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ce){const i=hu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=$n(t.r),this.g=$n(t.g),this.b=$n(t.b),this}copyLinearToSRGB(t){return this.r=Es(t.r),this.g=Es(t.g),this.b=Es(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ce){return le.fromWorkingColorSpace(He.copy(this),t),Math.round(Oe(He.r*255,0,255))*65536+Math.round(Oe(He.g*255,0,255))*256+Math.round(Oe(He.b*255,0,255))}getHexString(t=Ce){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(He.copy(this),e);const i=He.r,s=He.g,r=He.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let c,l;const h=(a+o)/2;if(a===o)c=0,l=0;else{const d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(He.copy(this),e),t.r=He.r,t.g=He.g,t.b=He.b,t}getStyle(t=Ce){le.fromWorkingColorSpace(He.copy(this),t);const e=He.r,i=He.g,s=He.b;return t!==Ce?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(di),this.setHSL(di.h+t,di.s+e,di.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(di),t.getHSL(Br);const i=rr(di.h,Br.h,e),s=rr(di.s,Br.s,e),r=rr(di.l,Br.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const He=new Wt;Wt.NAMES=hu;let Df=0;class ji extends Fs{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Df++}),this.uuid=$i(),this.name="",this.blending=Vi,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=La,this.blendDst=Ua,this.blendEquation=Bi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Vi&&(i.blending=this.blending),this.side!==Ei&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==La&&(i.blendSrc=this.blendSrc),this.blendDst!==Ua&&(i.blendDst=this.blendDst),this.blendEquation!==Bi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Rs&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==gl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const c=r[a];delete c.metadata,o.push(c)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Wi extends ji{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.combine=Xh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const Re=new L,kr=new It;class We{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=_l,this.updateRanges=[],this.gpuType=Ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)kr.fromBufferAttribute(this,e),kr.applyMatrix3(t),this.setXY(e,kr.x,kr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix3(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyMatrix4(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.applyNormalMatrix(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Re.fromBufferAttribute(this,e),Re.transformDirection(t),this.setXYZ(e,Re.x,Re.y,Re.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=xs(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ze(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=xs(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=xs(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=xs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=xs(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ze(e,this.array),i=Ze(i,this.array),s=Ze(s,this.array),r=Ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==_l&&(t.usage=this.usage),t}}class uu extends We{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class du extends We{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class xe extends We{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Lf=0;const _n=new ue,ca=new Ee,us=new L,hn=new ii,Xs=new ii,Fe=new L;class ze extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Lf++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ru(t)?du:uu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ne().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,i){return _n.makeTranslation(t,e,i),this.applyMatrix4(_n),this}scale(t,e,i){return _n.makeScale(t,e,i),this.applyMatrix4(_n),this}lookAt(t){return ca.lookAt(t),ca.updateMatrix(),this.applyMatrix4(ca.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(us).negate(),this.translate(us.x,us.y,us.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const o=t[s];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xe(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ii);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];hn.setFromBufferAttribute(r),this.morphTargetsRelative?(Fe.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Fe),Fe.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Fe)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ji);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];Xs.setFromBufferAttribute(a),this.morphTargetsRelative?(Fe.addVectors(hn.min,Xs.min),hn.expandByPoint(Fe),Fe.addVectors(hn.max,Xs.max),hn.expandByPoint(Fe)):(hn.expandByPoint(Xs.min),hn.expandByPoint(Xs.max))}hn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)Fe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Fe));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)Fe.fromBufferAttribute(a,l),c&&(us.fromBufferAttribute(t,l),Fe.add(us)),s=Math.max(s,i.distanceToSquared(Fe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new We(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],c=[];for(let S=0;S<i.count;S++)a[S]=new L,c[S]=new L;const l=new L,h=new L,d=new L,u=new It,f=new It,g=new It,v=new L,m=new L;function p(S,_,x){l.fromBufferAttribute(i,S),h.fromBufferAttribute(i,_),d.fromBufferAttribute(i,x),u.fromBufferAttribute(r,S),f.fromBufferAttribute(r,_),g.fromBufferAttribute(r,x),h.sub(l),d.sub(l),f.sub(u),g.sub(u);const R=1/(f.x*g.y-g.x*f.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(R),a[S].add(v),a[_].add(v),a[x].add(v),c[S].add(m),c[_].add(m),c[x].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let S=0,_=b.length;S<_;++S){const x=b[S],R=x.start,N=x.count;for(let H=R,Q=R+N;H<Q;H+=3)p(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const w=new L,M=new L,U=new L,P=new L;function D(S){U.fromBufferAttribute(s,S),P.copy(U);const _=a[S];w.copy(_),w.sub(U.multiplyScalar(U.dot(_))).normalize(),M.crossVectors(P,_);const R=M.dot(c[S])<0?-1:1;o.setXYZW(S,w.x,w.y,w.z,R)}for(let S=0,_=b.length;S<_;++S){const x=b[S],R=x.start,N=x.count;for(let H=R,Q=R+N;H<Q;H+=3)D(t.getX(H+0)),D(t.getX(H+1)),D(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new We(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new L,r=new L,o=new L,a=new L,c=new L,l=new L,h=new L,d=new L;if(t)for(let u=0,f=t.count;u<f;u+=3){const g=t.getX(u+0),v=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),o.fromBufferAttribute(e,m),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),a.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),a.add(h),c.add(h),l.add(h),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),o.fromBufferAttribute(e,u+2),h.subVectors(o,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Fe.fromBufferAttribute(t,e),Fe.normalize(),t.setXYZ(e,Fe.x,Fe.y,Fe.z)}toNonIndexed(){function t(a,c){const l=a.array,h=a.itemSize,d=a.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let v=0,m=c.length;v<m;v++){a.isInterleavedBufferAttribute?f=c[v]*a.data.stride+a.offset:f=c[v]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new We(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ze,i=this.index.array,s=this.attributes;for(const a in s){const c=s[a],l=t(c,i);e.setAttribute(a,l)}const r=this.morphAttributes;for(const a in r){const c=[],l=r[a];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=t(u,i);c.push(f)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,c=o.length;a<c;a++){const l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const c in i){const l=i[c];t.data.attributes[c]=l.toJSON(t.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(e))}const r=t.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let l=0,h=o.length;l<h;l++){const d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Nl=new ue,Pi=new cu,Hr=new Ji,Fl=new L,Gr=new L,Vr=new L,Wr=new L,la=new L,Xr=new L,Ol=new L,Yr=new L;class dt extends Ee{constructor(t=new ze,e=new Wi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){Xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=a[c],d=r[c];h!==0&&(la.fromBufferAttribute(d,t),o?Xr.addScaledVector(la,h):Xr.addScaledVector(la.sub(e),h))}e.add(Xr)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Hr.copy(i.boundingSphere),Hr.applyMatrix4(r),Pi.copy(t.ray).recast(t.near),!(Hr.containsPoint(Pi.origin)===!1&&(Pi.intersectSphere(Hr,Fl)===null||Pi.origin.distanceToSquared(Fl)>(t.far-t.near)**2))&&(Nl.copy(r).invert(),Pi.copy(t.ray).applyMatrix4(Nl),!(i.boundingBox!==null&&Pi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Pi)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,U=w;M<U;M+=3){const P=a.getX(M),D=a.getX(M+1),S=a.getX(M+2);s=qr(this,p,t,i,l,h,d,P,D,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=a.getX(m),w=a.getX(m+1),M=a.getX(m+2);s=qr(this,o,t,i,l,h,d,b,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let g=0,v=u.length;g<v;g++){const m=u[g],p=o[m.materialIndex],b=Math.max(m.start,f.start),w=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let M=b,U=w;M<U;M+=3){const P=M,D=M+1,S=M+2;s=qr(this,p,t,i,l,h,d,P,D,S),s&&(s.faceIndex=Math.floor(M/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=m,w=m+1,M=m+2;s=qr(this,o,t,i,l,h,d,b,w,M),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function Uf(n,t,e,i,s,r,o,a){let c;if(t.side===Qe?c=i.intersectTriangle(o,r,s,!0,a):c=i.intersectTriangle(s,r,o,t.side===Ei,a),c===null)return null;Yr.copy(a),Yr.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(Yr);return l<e.near||l>e.far?null:{distance:l,point:Yr.clone(),object:n}}function qr(n,t,e,i,s,r,o,a,c,l){n.getVertexPosition(a,Gr),n.getVertexPosition(c,Vr),n.getVertexPosition(l,Wr);const h=Uf(n,t,e,i,Gr,Vr,Wr,Ol);if(h){const d=new L;En.getBarycoord(Ol,Gr,Vr,Wr,d),s&&(h.uv=En.getInterpolatedAttribute(s,a,c,l,d,new It)),r&&(h.uv1=En.getInterpolatedAttribute(r,a,c,l,d,new It)),o&&(h.normal=En.getInterpolatedAttribute(o,a,c,l,d,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a,b:c,c:l,normal:new L,materialIndex:0};En.getNormal(Gr,Vr,Wr,u.normal),h.face=u,h.barycoord=d}return h}class at extends ze{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,e,t,o,r,0),g("z","y","x",1,-1,i,e,-t,o,r,1),g("x","z","y",1,1,t,i,e,s,o,2),g("x","z","y",1,-1,t,i,-e,s,o,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new xe(l,3)),this.setAttribute("normal",new xe(h,3)),this.setAttribute("uv",new xe(d,2));function g(v,m,p,b,w,M,U,P,D,S,_){const x=M/D,R=U/S,N=M/2,H=U/2,Q=P/2,ct=D+1,q=S+1;let nt=0,Z=0;const St=new L;for(let Ft=0;Ft<q;Ft++){const Ht=Ft*R-H;for(let Jt=0;Jt<ct;Jt++){const re=Jt*x-N;St[v]=re*b,St[m]=Ht*w,St[p]=Q,l.push(St.x,St.y,St.z),St[v]=0,St[m]=0,St[p]=P>0?1:-1,h.push(St.x,St.y,St.z),d.push(Jt/D),d.push(1-Ft/S),nt+=1}}for(let Ft=0;Ft<S;Ft++)for(let Ht=0;Ht<D;Ht++){const Jt=u+Ht+ct*Ft,re=u+Ht+ct*(Ft+1),ut=u+(Ht+1)+ct*(Ft+1),yt=u+(Ht+1)+ct*Ft;c.push(Jt,re,yt),c.push(re,ut,yt),Z+=6}a.addGroup(f,Z,_),f+=Z,u+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new at(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ls(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ke(n){const t={};for(let e=0;e<n.length;e++){const i=Ls(n[e]);for(const s in i)t[s]=i[s]}return t}function Nf(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}const Ff={clone:Ls,merge:Ke};var Of=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Qn extends ji{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Of,this.fragmentShader=zf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ls(t.uniforms),this.uniformsGroups=Nf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class pu extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=qn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const fi=new L,zl=new It,Bl=new It;class dn extends pu{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=gr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return gr*2*Math.atan(Math.tan(sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){fi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(fi.x,fi.y).multiplyScalar(-t/fi.z),fi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(fi.x,fi.y).multiplyScalar(-t/fi.z)}getViewSize(t,e){return this.getViewBounds(t,zl,Bl),e.subVectors(Bl,zl)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(sr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*i/l,s*=o.width/c,i*=o.height/l}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const ds=-90,fs=1;class Bf extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new dn(ds,fs,t,e);s.layers=this.layers,this.add(s);const r=new dn(ds,fs,t,e);r.layers=this.layers,this.add(r);const o=new dn(ds,fs,t,e);o.layers=this.layers,this.add(o);const a=new dn(ds,fs,t,e);a.layers=this.layers,this.add(a);const c=new dn(ds,fs,t,e);c.layers=this.layers,this.add(c);const l=new dn(ds,fs,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,c]=e;for(const l of e)this.remove(l);if(t===qn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===wo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,c,l,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class mu extends Xe{constructor(t,e,i,s,r,o,a,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Cs,super(t,e,i,s,r,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class kf extends qi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new mu(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Dn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new at(5,5,5),r=new Qn({name:"CubemapFromEquirect",uniforms:Ls(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Qe,blending:Mi});r.uniforms.tEquirect.value=e;const o=new dt(s,r),a=e.minFilter;return e.minFilter===Gi&&(e.minFilter=Dn),new Bf(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const ha=new L,Hf=new L,Gf=new ne;class Fi{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=ha.subVectors(i,e).cross(Hf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(ha),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Gf.getNormalMatrix(t),s=this.coplanarPoint(ha).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ii=new Ji,Zr=new L;class zc{constructor(t=new Fi,e=new Fi,i=new Fi,s=new Fi,r=new Fi,o=new Fi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=qn){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],h=s[5],d=s[6],u=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],b=s[13],w=s[14],M=s[15];if(i[0].setComponents(c-r,u-l,m-f,M-p).normalize(),i[1].setComponents(c+r,u+l,m+f,M+p).normalize(),i[2].setComponents(c+o,u+h,m+g,M+b).normalize(),i[3].setComponents(c-o,u-h,m-g,M-b).normalize(),i[4].setComponents(c-a,u-d,m-v,M-w).normalize(),e===qn)i[5].setComponents(c+a,u+d,m+v,M+w).normalize();else if(e===wo)i[5].setComponents(a,d,v,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ii.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ii.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ii)}intersectsSprite(t){return Ii.center.set(0,0,0),Ii.radius=.7071067811865476,Ii.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ii)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(Zr.x=s.normal.x>0?t.max.x:t.min.x,Zr.y=s.normal.y>0?t.max.y:t.min.y,Zr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Zr)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function gu(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Vf(n){const t=new WeakMap;function e(a,c){const l=a.array,h=a.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),a.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function i(a,c,l){const h=c.array,d=c.updateRanges;if(n.bindBuffer(l,a),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],v=d[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const v=d[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);const c=t.get(a);c&&(n.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){const h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}const l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}class si extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),c=Math.floor(s),l=a+1,h=c+1,d=t/a,u=e/c,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const b=p*u-o;for(let w=0;w<l;w++){const M=w*d-r;g.push(M,-b,0),v.push(0,0,1),m.push(w/a),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<a;b++){const w=b+l*p,M=b+l*(p+1),U=b+1+l*(p+1),P=b+1+l*p;f.push(w,M,P),f.push(M,U,P)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new si(t.width,t.height,t.widthSegments,t.heightSegments)}}var Wf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Xf=`#ifdef USE_ALPHAHASH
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
#endif`,Yf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,$f=`#ifdef USE_AOMAP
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
#endif`,Jf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,jf=`#ifdef USE_BATCHING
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
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Qf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,tp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ep=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ip=`#ifdef USE_IRIDESCENCE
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
#endif`,rp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ap=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,up=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,dp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,fp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,pp=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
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
} // validated`,mp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,gp=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,vp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,yp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Ep=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bp=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Rp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Cp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ip=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Dp=`#ifdef USE_GRADIENTMAP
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
}`,Lp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Up=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fp=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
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
#endif`,Op=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,Vp=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Wp=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Xp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,qp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$p=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Qp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,t0=`#if defined( USE_POINTS_UV )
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
#endif`,e0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,n0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,i0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,s0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,r0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,o0=`#ifdef USE_MORPHTARGETS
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
#endif`,a0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,c0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,l0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,h0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,u0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,f0=`#ifdef USE_NORMALMAP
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
#endif`,p0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,m0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,g0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,x0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,v0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,M0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,y0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,S0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,w0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,E0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,b0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,T0=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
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
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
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
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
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
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,A0=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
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
#endif`,R0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,C0=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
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
	#if NUM_POINT_LIGHT_SHADOWS > 0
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
}`,P0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,I0=`#ifdef USE_SKINNING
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
#endif`,D0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,L0=`#ifdef USE_SKINNING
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
#endif`,U0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,N0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,F0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,O0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,z0=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,B0=`#ifdef USE_TRANSMISSION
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,G0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,V0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const W0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,X0=`uniform sampler2D t2D;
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,q0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,K0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$0=`#include <common>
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
}`,J0=`#if DEPTH_PACKING == 3200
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
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j0=`#define DISTANCE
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
}`,Q0=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,tm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,em=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nm=`uniform float scale;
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
}`,im=`uniform vec3 diffuse;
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
}`,sm=`#include <common>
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
}`,rm=`uniform vec3 diffuse;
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
}`,om=`#define LAMBERT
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
}`,am=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,cm=`#define MATCAP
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
}`,lm=`#define MATCAP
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
}`,hm=`#define NORMAL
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
}`,um=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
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
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,dm=`#define PHONG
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
}`,fm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
}`,pm=`#define STANDARD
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
}`,mm=`#define STANDARD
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
#ifdef USE_DISPERSION
	uniform float dispersion;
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,gm=`#define TOON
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
}`,_m=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
}`,xm=`uniform float size;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,ym=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,Sm=`uniform float rotation;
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
}`,wm=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:Wf,alphahash_pars_fragment:Xf,alphamap_fragment:Yf,alphamap_pars_fragment:qf,alphatest_fragment:Zf,alphatest_pars_fragment:Kf,aomap_fragment:$f,aomap_pars_fragment:Jf,batching_pars_vertex:jf,batching_vertex:Qf,begin_vertex:tp,beginnormal_vertex:ep,bsdfs:np,iridescence_fragment:ip,bumpmap_pars_fragment:rp,clipping_planes_fragment:op,clipping_planes_pars_fragment:ap,clipping_planes_pars_vertex:cp,clipping_planes_vertex:lp,color_fragment:hp,color_pars_fragment:up,color_pars_vertex:dp,color_vertex:fp,common:pp,cube_uv_reflection_fragment:mp,defaultnormal_vertex:gp,displacementmap_pars_vertex:_p,displacementmap_vertex:xp,emissivemap_fragment:vp,emissivemap_pars_fragment:Mp,colorspace_fragment:yp,colorspace_pars_fragment:Sp,envmap_fragment:wp,envmap_common_pars_fragment:Ep,envmap_pars_fragment:bp,envmap_pars_vertex:Tp,envmap_physical_pars_fragment:Op,envmap_vertex:Ap,fog_vertex:Rp,fog_pars_vertex:Cp,fog_fragment:Pp,fog_pars_fragment:Ip,gradientmap_pars_fragment:Dp,lightmap_pars_fragment:Lp,lights_lambert_fragment:Up,lights_lambert_pars_fragment:Np,lights_pars_begin:Fp,lights_toon_fragment:zp,lights_toon_pars_fragment:Bp,lights_phong_fragment:kp,lights_phong_pars_fragment:Hp,lights_physical_fragment:Gp,lights_physical_pars_fragment:Vp,lights_fragment_begin:Wp,lights_fragment_maps:Xp,lights_fragment_end:Yp,logdepthbuf_fragment:qp,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:$p,map_fragment:Jp,map_pars_fragment:jp,map_particle_fragment:Qp,map_particle_pars_fragment:t0,metalnessmap_fragment:e0,metalnessmap_pars_fragment:n0,morphinstance_vertex:i0,morphcolor_vertex:s0,morphnormal_vertex:r0,morphtarget_pars_vertex:o0,morphtarget_vertex:a0,normal_fragment_begin:c0,normal_fragment_maps:l0,normal_pars_fragment:h0,normal_pars_vertex:u0,normal_vertex:d0,normalmap_pars_fragment:f0,clearcoat_normal_fragment_begin:p0,clearcoat_normal_fragment_maps:m0,clearcoat_pars_fragment:g0,iridescence_pars_fragment:_0,opaque_fragment:x0,packing:v0,premultiplied_alpha_fragment:M0,project_vertex:y0,dithering_fragment:S0,dithering_pars_fragment:w0,roughnessmap_fragment:E0,roughnessmap_pars_fragment:b0,shadowmap_pars_fragment:T0,shadowmap_pars_vertex:A0,shadowmap_vertex:R0,shadowmask_pars_fragment:C0,skinbase_vertex:P0,skinning_pars_vertex:I0,skinning_vertex:D0,skinnormal_vertex:L0,specularmap_fragment:U0,specularmap_pars_fragment:N0,tonemapping_fragment:F0,tonemapping_pars_fragment:O0,transmission_fragment:z0,transmission_pars_fragment:B0,uv_pars_fragment:k0,uv_pars_vertex:H0,uv_vertex:G0,worldpos_vertex:V0,background_vert:W0,background_frag:X0,backgroundCube_vert:Y0,backgroundCube_frag:q0,cube_vert:Z0,cube_frag:K0,depth_vert:$0,depth_frag:J0,distanceRGBA_vert:j0,distanceRGBA_frag:Q0,equirect_vert:tm,equirect_frag:em,linedashed_vert:nm,linedashed_frag:im,meshbasic_vert:sm,meshbasic_frag:rm,meshlambert_vert:om,meshlambert_frag:am,meshmatcap_vert:cm,meshmatcap_frag:lm,meshnormal_vert:hm,meshnormal_frag:um,meshphong_vert:dm,meshphong_frag:fm,meshphysical_vert:pm,meshphysical_frag:mm,meshtoon_vert:gm,meshtoon_frag:_m,points_vert:xm,points_frag:vm,shadow_vert:Mm,shadow_frag:ym,sprite_vert:Sm,sprite_frag:wm},Ut={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ne}},envmap:{envMap:{value:null},envMapRotation:{value:new ne},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ne},normalScale:{value:new It(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0},uvTransform:{value:new ne}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new It(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ne},alphaMap:{value:null},alphaMapTransform:{value:new ne},alphaTest:{value:0}}},In={basic:{uniforms:Ke([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:Ke([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:Ke([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:Ke([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:Ke([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new Wt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:Ke([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:Ke([Ut.points,Ut.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:Ke([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:Ke([Ut.common,Ut.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:Ke([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:Ke([Ut.sprite,Ut.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ne}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:Ke([Ut.common,Ut.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:Ke([Ut.lights,Ut.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};In.physical={uniforms:Ke([In.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ne},clearcoatNormalScale:{value:new It(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ne},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ne},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ne},transmissionSamplerSize:{value:new It},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ne},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ne},anisotropyVector:{value:new It},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ne}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};const Kr={r:0,b:0,g:0},Di=new An,Em=new ue;function bm(n,t,e,i,s,r,o){const a=new Wt(0);let c=r===!0?0:1,l,h,d=null,u=0,f=null;function g(b){let w=b.isScene===!0?b.background:null;return w&&w.isTexture&&(w=(b.backgroundBlurriness>0?e:t).get(w)),w}function v(b){let w=!1;const M=g(b);M===null?p(a,c):M&&M.isColor&&(p(M,1),w=!0);const U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||w)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,w){const M=g(w);M&&(M.isCubeTexture||M.mapping===Lo)?(h===void 0&&(h=new dt(new at(1,1,1),new Qn({name:"BackgroundCubeMaterial",uniforms:Ls(In.backgroundCube.uniforms),vertexShader:In.backgroundCube.vertexShader,fragmentShader:In.backgroundCube.fragmentShader,side:Qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,P,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Di.copy(w.backgroundRotation),Di.x*=-1,Di.y*=-1,Di.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Di.y*=-1,Di.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Em.makeRotationFromEuler(Di)),h.material.toneMapped=le.getTransfer(M.colorSpace)!==ge,(d!==M||u!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(l===void 0&&(l=new dt(new si(2,2),new Qn({name:"BackgroundMaterial",uniforms:Ls(In.background.uniforms),vertexShader:In.background.vertexShader,fragmentShader:In.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=M,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=le.getTransfer(M.colorSpace)!==ge,M.matrixAutoUpdate===!0&&M.updateMatrix(),l.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,d=M,u=M.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,w){b.getRGB(Kr,fu(n)),i.buffers.color.setClear(Kr.r,Kr.g,Kr.b,w,o)}return{getClearColor:function(){return a},setClearColor:function(b,w=1){a.set(b),c=w,p(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(a,c)},render:v,addToRenderList:m}}function Tm(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,o=!1;function a(x,R,N,H,Q){let ct=!1;const q=d(H,N,R);r!==q&&(r=q,l(r.object)),ct=f(x,H,N,Q),ct&&g(x,H,N,Q),Q!==null&&t.update(Q,n.ELEMENT_ARRAY_BUFFER),(ct||o)&&(o=!1,M(x,R,N,H),Q!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Q).buffer))}function c(){return n.createVertexArray()}function l(x){return n.bindVertexArray(x)}function h(x){return n.deleteVertexArray(x)}function d(x,R,N){const H=N.wireframe===!0;let Q=i[x.id];Q===void 0&&(Q={},i[x.id]=Q);let ct=Q[R.id];ct===void 0&&(ct={},Q[R.id]=ct);let q=ct[H];return q===void 0&&(q=u(c()),ct[H]=q),q}function u(x){const R=[],N=[],H=[];for(let Q=0;Q<e;Q++)R[Q]=0,N[Q]=0,H[Q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:N,attributeDivisors:H,object:x,attributes:{},index:null}}function f(x,R,N,H){const Q=r.attributes,ct=R.attributes;let q=0;const nt=N.getAttributes();for(const Z in nt)if(nt[Z].location>=0){const Ft=Q[Z];let Ht=ct[Z];if(Ht===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(Ht=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(Ht=x.instanceColor)),Ft===void 0||Ft.attribute!==Ht||Ht&&Ft.data!==Ht.data)return!0;q++}return r.attributesNum!==q||r.index!==H}function g(x,R,N,H){const Q={},ct=R.attributes;let q=0;const nt=N.getAttributes();for(const Z in nt)if(nt[Z].location>=0){let Ft=ct[Z];Ft===void 0&&(Z==="instanceMatrix"&&x.instanceMatrix&&(Ft=x.instanceMatrix),Z==="instanceColor"&&x.instanceColor&&(Ft=x.instanceColor));const Ht={};Ht.attribute=Ft,Ft&&Ft.data&&(Ht.data=Ft.data),Q[Z]=Ht,q++}r.attributes=Q,r.attributesNum=q,r.index=H}function v(){const x=r.newAttributes;for(let R=0,N=x.length;R<N;R++)x[R]=0}function m(x){p(x,0)}function p(x,R){const N=r.newAttributes,H=r.enabledAttributes,Q=r.attributeDivisors;N[x]=1,H[x]===0&&(n.enableVertexAttribArray(x),H[x]=1),Q[x]!==R&&(n.vertexAttribDivisor(x,R),Q[x]=R)}function b(){const x=r.newAttributes,R=r.enabledAttributes;for(let N=0,H=R.length;N<H;N++)R[N]!==x[N]&&(n.disableVertexAttribArray(N),R[N]=0)}function w(x,R,N,H,Q,ct,q){q===!0?n.vertexAttribIPointer(x,R,N,Q,ct):n.vertexAttribPointer(x,R,N,H,Q,ct)}function M(x,R,N,H){v();const Q=H.attributes,ct=N.getAttributes(),q=R.defaultAttributeValues;for(const nt in ct){const Z=ct[nt];if(Z.location>=0){let St=Q[nt];if(St===void 0&&(nt==="instanceMatrix"&&x.instanceMatrix&&(St=x.instanceMatrix),nt==="instanceColor"&&x.instanceColor&&(St=x.instanceColor)),St!==void 0){const Ft=St.normalized,Ht=St.itemSize,Jt=t.get(St);if(Jt===void 0)continue;const re=Jt.buffer,ut=Jt.type,yt=Jt.bytesPerElement,Vt=ut===n.INT||ut===n.UNSIGNED_INT||St.gpuType===Pc;if(St.isInterleavedBufferAttribute){const B=St.data,pt=B.stride,W=St.offset;if(B.isInstancedInterleavedBuffer){for(let Y=0;Y<Z.locationSize;Y++)p(Z.location+Y,B.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=B.meshPerAttribute*B.count)}else for(let Y=0;Y<Z.locationSize;Y++)m(Z.location+Y);n.bindBuffer(n.ARRAY_BUFFER,re);for(let Y=0;Y<Z.locationSize;Y++)w(Z.location+Y,Ht/Z.locationSize,ut,Ft,pt*yt,(W+Ht/Z.locationSize*Y)*yt,Vt)}else{if(St.isInstancedBufferAttribute){for(let B=0;B<Z.locationSize;B++)p(Z.location+B,St.meshPerAttribute);x.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let B=0;B<Z.locationSize;B++)m(Z.location+B);n.bindBuffer(n.ARRAY_BUFFER,re);for(let B=0;B<Z.locationSize;B++)w(Z.location+B,Ht/Z.locationSize,ut,Ft,Ht*yt,Ht/Z.locationSize*B*yt,Vt)}}else if(q!==void 0){const Ft=q[nt];if(Ft!==void 0)switch(Ft.length){case 2:n.vertexAttrib2fv(Z.location,Ft);break;case 3:n.vertexAttrib3fv(Z.location,Ft);break;case 4:n.vertexAttrib4fv(Z.location,Ft);break;default:n.vertexAttrib1fv(Z.location,Ft)}}}}b()}function U(){S();for(const x in i){const R=i[x];for(const N in R){const H=R[N];for(const Q in H)h(H[Q].object),delete H[Q];delete R[N]}delete i[x]}}function P(x){if(i[x.id]===void 0)return;const R=i[x.id];for(const N in R){const H=R[N];for(const Q in H)h(H[Q].object),delete H[Q];delete R[N]}delete i[x.id]}function D(x){for(const R in i){const N=i[R];if(N[x.id]===void 0)continue;const H=N[x.id];for(const Q in H)h(H[Q].object),delete H[Q];delete N[x.id]}}function S(){_(),o=!0,r!==s&&(r=s,l(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:S,resetDefaultState:_,dispose:U,releaseStatesOfGeometry:P,releaseStatesOfProgram:D,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function Am(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function o(l,h,d){d!==0&&(n.drawArraysInstanced(i,l,h,d),e.update(h,i,d))}function a(l,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,d);let f=0;for(let g=0;g<d;g++)f+=h[g];e.update(f,i,1)}function c(l,h,d,u){if(d===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)o(l[g],h[g],u[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,u,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v]*u[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function Rm(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const D=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(D){return!(D!==bn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(D){const S=D===wr&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(D!==jn&&i.convert(D)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&D!==Ln&&!S)}function c(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp";const h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),w=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=g>0,P=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:M,vertexTextures:U,maxSamples:P}}function Cm(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new Fi,a=new ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||g===null||g.length===0||r&&!m)r?h(null):l();else{const b=r?0:i,w=b*4;let M=p.clippingState||null;c.value=M,M=h(g,u,w,f);for(let U=0;U!==w;++U)M[U]=e[U];p.clippingState=M,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,g){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,g!==!0||m===null){const p=f+v*4,b=u.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let w=0,M=f;w!==v;++w,M+=4)o.copy(d[w]).applyMatrix4(b,a),o.normal.toArray(m,M),m[M+3]=o.constant}c.value=m,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function Pm(n){let t=new WeakMap;function e(o,a){return a===Ga?o.mapping=Cs:a===Va&&(o.mapping=Ps),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===Ga||a===Va)if(t.has(o)){const c=t.get(o).texture;return e(c,o.mapping)}else{const c=o.image;if(c&&c.height>0){const l=new kf(c.height);return l.fromEquirectangularTexture(n,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class _u extends pu{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const vs=4,kl=[.125,.215,.35,.446,.526,.582],ki=20,ua=new _u,Hl=new Wt;let da=null,fa=0,pa=0,ma=!1;const Oi=(1+Math.sqrt(5))/2,ps=1/Oi,Gl=[new L(-Oi,ps,0),new L(Oi,ps,0),new L(-ps,0,Oi),new L(ps,0,Oi),new L(0,Oi,-ps),new L(0,Oi,ps),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)];class Vl{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Yl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(da,fa,pa),this._renderer.xr.enabled=ma,t.scissorTest=!1,$r(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cs||t.mapping===Ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),da=this._renderer.getRenderTarget(),fa=this._renderer.getActiveCubeFace(),pa=this._renderer.getActiveMipmapLevel(),ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Dn,minFilter:Dn,generateMipmaps:!1,type:wr,format:bn,colorSpace:Ns,depthBuffer:!1},s=Wl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wl(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Im(r)),this._blurMaterial=Dm(r,t,e)}return s}_compileMaterial(t){const e=new dt(this._lodPlanes[0],t);this._renderer.compile(e,ua)}_sceneToCubeUV(t,e,i,s){const a=new dn(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Hl),h.toneMapping=yi,h.autoClear=!1;const f=new Wi({name:"PMREM.Background",side:Qe,depthWrite:!1,depthTest:!1}),g=new dt(new at,f);let v=!1;const m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Hl),v=!0);for(let p=0;p<6;p++){const b=p%3;b===0?(a.up.set(0,c[p],0),a.lookAt(l[p],0,0)):b===1?(a.up.set(0,0,c[p]),a.lookAt(0,l[p],0)):(a.up.set(0,c[p],0),a.lookAt(0,0,l[p]));const w=this._cubeSize;$r(s,b*w,p>2?w:0,w,w),h.setRenderTarget(s),v&&h.render(g,a),h.render(t,a)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Cs||t.mapping===Ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Yl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xl());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new dt(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const c=this._cubeSize;$r(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(o,ua)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=Gl[(s-r-1)%Gl.length];this._blur(t,r-1,r,o,a)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,d=new dt(this._lodPlanes[s],l),u=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*ki-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):ki;m>ki&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ki}`);const p=[];let b=0;for(let D=0;D<ki;++D){const S=D/v,_=Math.exp(-S*S/2);p.push(_),D===0?b+=_:D<m&&(b+=2*_)}for(let D=0;D<p.length;D++)p[D]=p[D]/b;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=o==="latitudinal",a&&(u.poleAxis.value=a);const{_lodMax:w}=this;u.dTheta.value=g,u.mipInt.value=w-i;const M=this._sizeLods[s],U=3*M*(s>w-vs?s-w+vs:0),P=4*(this._cubeSize-M);$r(e,U,P,3*M,2*M),c.setRenderTarget(e),c.render(d,ua)}}function Im(n){const t=[],e=[],i=[];let s=n;const r=n-vs+1+kl.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let c=1/a;o>n-vs?c=kl[o-n+vs-1]:o===0&&(c=0),i.push(c);const l=1/(a-2),h=-l,d=1+l,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),w=new Float32Array(m*g*f),M=new Float32Array(p*g*f);for(let P=0;P<f;P++){const D=P%3*2/3-1,S=P>2?0:-1,_=[D,S,0,D+2/3,S,0,D+2/3,S+1,0,D,S,0,D+2/3,S+1,0,D,S+1,0];b.set(_,v*g*P),w.set(u,m*g*P);const x=[P,P,P,P,P,P];M.set(x,p*g*P)}const U=new ze;U.setAttribute("position",new We(b,v)),U.setAttribute("uv",new We(w,m)),U.setAttribute("faceIndex",new We(M,p)),t.push(U),s>vs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Wl(n,t,e){const i=new qi(n,t,e);return i.texture.mapping=Lo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function $r(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Dm(n,t,e){const i=new Float32Array(ki),s=new L(0,1,0);return new Qn({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Xl(){return new Qn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Yl(){return new Qn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Bc(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Lm(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const c=a.mapping,l=c===Ga||c===Va,h=c===Cs||c===Ps;if(l||h){let d=t.get(a);const u=d!==void 0?d.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==u)return e===null&&(e=new Vl(n)),d=l?e.fromEquirectangular(a,d):e.fromCubemap(a,d),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),d.texture;if(d!==void 0)return d.texture;{const f=a.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new Vl(n)),d=l?e.fromEquirectangular(a):e.fromCubemap(a),d.texture.pmremVersion=a.pmremVersion,t.set(a,d),a.addEventListener("dispose",r),d.texture):null}}}return a}function s(a){let c=0;const l=6;for(let h=0;h<l;h++)a[h]!==void 0&&c++;return c===l}function r(a){const c=a.target;c.removeEventListener("dispose",r);const l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function Um(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&tr("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Nm(n,t,e,i){const s={},r=new WeakMap;function o(d){const u=d.target;u.index!==null&&t.remove(u.index);for(const g in u.attributes)t.remove(u.attributes[g]);for(const g in u.morphAttributes){const v=u.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}u.removeEventListener("dispose",o),delete s[u.id];const f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function a(d,u){return s[u.id]===!0||(u.addEventListener("dispose",o),s[u.id]=!0,e.memory.geometries++),u}function c(d){const u=d.attributes;for(const g in u)t.update(u[g],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const g in f){const v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function l(d){const u=[],f=d.index,g=d.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let w=0,M=b.length;w<M;w+=3){const U=b[w+0],P=b[w+1],D=b[w+2];u.push(U,P,P,D,D,U)}}else if(g!==void 0){const b=g.array;v=g.version;for(let w=0,M=b.length/3-1;w<M;w+=3){const U=w+0,P=w+1,D=w+2;u.push(U,P,P,D,D,U)}}else return;const m=new(ru(u)?du:uu)(u,1);m.version=v;const p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){const u=r.get(d);if(u){const f=d.index;f!==null&&u.version<f.version&&l(d)}else l(d);return r.get(d)}return{get:a,update:c,getWireframeAttribute:h}}function Fm(n,t,e){let i;function s(u){i=u}let r,o;function a(u){r=u.type,o=u.bytesPerElement}function c(u,f){n.drawElements(i,f,r,u*o),e.update(f,i,1)}function l(u,f,g){g!==0&&(n.drawElementsInstanced(i,f,r,u*o,g),e.update(f,i,g))}function h(u,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,u,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function d(u,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<u.length;p++)l(u[p]/o,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,r,u,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=d}function Om(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function zm(n,t,e){const i=new WeakMap,s=new Ae;function r(o,a,c){const l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(a);if(u===void 0||u.count!==d){let x=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",x)};var f=x;u!==void 0&&u.texture.dispose();const g=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,m=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],b=a.morphAttributes.normal||[],w=a.morphAttributes.color||[];let M=0;g===!0&&(M=1),v===!0&&(M=2),m===!0&&(M=3);let U=a.attributes.position.count*M,P=1;U>t.maxTextureSize&&(P=Math.ceil(U/t.maxTextureSize),U=t.maxTextureSize);const D=new Float32Array(U*P*4*d),S=new au(D,U,P,d);S.type=Ln,S.needsUpdate=!0;const _=M*4;for(let R=0;R<d;R++){const N=p[R],H=b[R],Q=w[R],ct=U*P*4*R;for(let q=0;q<N.count;q++){const nt=q*_;g===!0&&(s.fromBufferAttribute(N,q),D[ct+nt+0]=s.x,D[ct+nt+1]=s.y,D[ct+nt+2]=s.z,D[ct+nt+3]=0),v===!0&&(s.fromBufferAttribute(H,q),D[ct+nt+4]=s.x,D[ct+nt+5]=s.y,D[ct+nt+6]=s.z,D[ct+nt+7]=0),m===!0&&(s.fromBufferAttribute(Q,q),D[ct+nt+8]=s.x,D[ct+nt+9]=s.y,D[ct+nt+10]=s.z,D[ct+nt+11]=Q.itemSize===4?s.w:1)}}u={count:d,texture:S,size:new It(U,P)},i.set(a,u),a.addEventListener("dispose",x)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",o.morphTexture,e);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const v=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",v),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function Bm(n,t,e,i){let s=new WeakMap;function r(c){const l=i.render.frame,h=c.geometry,d=t.get(c,h);if(s.get(d)!==l&&(t.update(d),s.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){const u=c.skeleton;s.get(u)!==l&&(u.update(),s.set(u,l))}return d}function o(){s=new WeakMap}function a(c){const l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}class xu extends Xe{constructor(t,e,i,s,r,o,a,c,l,h=ws){if(h!==ws&&h!==Ds)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ws&&(i=Yi),i===void 0&&h===Ds&&(i=Is),super(null,s,r,o,a,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:pn,this.minFilter=c!==void 0?c:pn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const vu=new Xe,ql=new xu(1,1),Mu=new au,yu=new Ef,Su=new mu,Zl=[],Kl=[],$l=new Float32Array(16),Jl=new Float32Array(9),jl=new Float32Array(4);function Os(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Zl[s];if(r===void 0&&(r=new Float32Array(s),Zl[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Ue(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ne(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function No(n,t){let e=Kl[t];e===void 0&&(e=new Int32Array(t),Kl[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function km(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Hm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2fv(this.addr,t),Ne(e,t)}}function Gm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ue(e,t))return;n.uniform3fv(this.addr,t),Ne(e,t)}}function Vm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4fv(this.addr,t),Ne(e,t)}}function Wm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;jl.set(i),n.uniformMatrix2fv(this.addr,!1,jl),Ne(e,i)}}function Xm(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;Jl.set(i),n.uniformMatrix3fv(this.addr,!1,Jl),Ne(e,i)}}function Ym(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Ue(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ne(e,t)}else{if(Ue(e,i))return;$l.set(i),n.uniformMatrix4fv(this.addr,!1,$l),Ne(e,i)}}function qm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Zm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2iv(this.addr,t),Ne(e,t)}}function Km(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3iv(this.addr,t),Ne(e,t)}}function $m(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4iv(this.addr,t),Ne(e,t)}}function Jm(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function jm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ue(e,t))return;n.uniform2uiv(this.addr,t),Ne(e,t)}}function Qm(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ue(e,t))return;n.uniform3uiv(this.addr,t),Ne(e,t)}}function tg(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ue(e,t))return;n.uniform4uiv(this.addr,t),Ne(e,t)}}function eg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(ql.compareFunction=su,r=ql):r=vu,e.setTexture2D(t||r,s)}function ng(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yu,s)}function ig(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Su,s)}function sg(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Mu,s)}function rg(n){switch(n){case 5126:return km;case 35664:return Hm;case 35665:return Gm;case 35666:return Vm;case 35674:return Wm;case 35675:return Xm;case 35676:return Ym;case 5124:case 35670:return qm;case 35667:case 35671:return Zm;case 35668:case 35672:return Km;case 35669:case 35673:return $m;case 5125:return Jm;case 36294:return jm;case 36295:return Qm;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}function og(n,t){n.uniform1fv(this.addr,t)}function ag(n,t){const e=Os(t,this.size,2);n.uniform2fv(this.addr,e)}function cg(n,t){const e=Os(t,this.size,3);n.uniform3fv(this.addr,e)}function lg(n,t){const e=Os(t,this.size,4);n.uniform4fv(this.addr,e)}function hg(n,t){const e=Os(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function ug(n,t){const e=Os(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function dg(n,t){const e=Os(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function fg(n,t){n.uniform1iv(this.addr,t)}function pg(n,t){n.uniform2iv(this.addr,t)}function mg(n,t){n.uniform3iv(this.addr,t)}function gg(n,t){n.uniform4iv(this.addr,t)}function _g(n,t){n.uniform1uiv(this.addr,t)}function xg(n,t){n.uniform2uiv(this.addr,t)}function vg(n,t){n.uniform3uiv(this.addr,t)}function Mg(n,t){n.uniform4uiv(this.addr,t)}function yg(n,t,e){const i=this.cache,s=t.length,r=No(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||vu,r[o])}function Sg(n,t,e){const i=this.cache,s=t.length,r=No(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||yu,r[o])}function wg(n,t,e){const i=this.cache,s=t.length,r=No(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Su,r[o])}function Eg(n,t,e){const i=this.cache,s=t.length,r=No(e,s);Ue(i,r)||(n.uniform1iv(this.addr,r),Ne(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Mu,r[o])}function bg(n){switch(n){case 5126:return og;case 35664:return ag;case 35665:return cg;case 35666:return lg;case 35674:return hg;case 35675:return ug;case 35676:return dg;case 5124:case 35670:return fg;case 35667:case 35671:return pg;case 35668:case 35672:return mg;case 35669:case 35673:return gg;case 5125:return _g;case 36294:return xg;case 36295:return vg;case 36296:return Mg;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return Sg;case 35680:case 36300:case 36308:case 36293:return wg;case 36289:case 36303:case 36311:case 36292:return Eg}}class Tg{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=rg(e.type)}}class Ag{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=bg(e.type)}}class Rg{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const ga=/(\w+)(\])?(\[|\.)?/g;function Ql(n,t){n.seq.push(t),n.map[t.id]=t}function Cg(n,t,e){const i=n.name,s=i.length;for(ga.lastIndex=0;;){const r=ga.exec(i),o=ga.lastIndex;let a=r[1];const c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Ql(e,l===void 0?new Tg(a,n,t):new Ag(a,n,t));break}else{let d=e.map[a];d===void 0&&(d=new Rg(a),Ql(e,d)),e=d}}}class _o{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);Cg(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],c=i[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function th(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const Pg=37297;let Ig=0;function Dg(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}const eh=new ne;function Lg(n){le._getMatrix(eh,le.workingColorSpace,n);const t=`mat3( ${eh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(n)){case Uo:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function nh(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Dg(n.getShaderSource(t),o)}else return s}function Ug(n,t){const e=Lg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ng(n,t){let e;switch(t){case Fd:e="Linear";break;case Od:e="Reinhard";break;case zd:e="Cineon";break;case Yh:e="ACESFilmic";break;case kd:e="AgX";break;case Hd:e="Neutral";break;case Bd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Jr=new L;function Fg(){le.getLuminanceCoefficients(Jr);const n=Jr.x.toFixed(4),t=Jr.y.toFixed(4),e=Jr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Og(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function zg(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Bg(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function er(n){return n!==""}function ih(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function sh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const kg=/^[ \t]*#include +<([\w\d./]+)>/gm;function _c(n){return n.replace(kg,Gg)}const Hg=new Map;function Gg(n,t){let e=ie[t];if(e===void 0){const i=Hg.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _c(e)}const Vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function rh(n){return n.replace(Vg,Wg)}function Wg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function oh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Xg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Wh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Yn&&(t="SHADOWMAP_TYPE_VSM"),t}function Yg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cs:case Ps:t="ENVMAP_TYPE_CUBE";break;case Lo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function qg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Ps:t="ENVMAP_MODE_REFRACTION";break}return t}function Zg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Xh:t="ENVMAP_BLENDING_MULTIPLY";break;case Ud:t="ENVMAP_BLENDING_MIX";break;case Nd:t="ENVMAP_BLENDING_ADD";break}return t}function Kg(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function $g(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const c=Xg(e),l=Yg(e),h=qg(e),d=Zg(e),u=Kg(e),f=Og(e),g=zg(r),v=s.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(er).join(`
`),p.length>0&&(p+=`
`)):(m=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),p=[oh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==yi?"#define TONE_MAPPING":"",e.toneMapping!==yi?ie.tonemapping_pars_fragment:"",e.toneMapping!==yi?Ng("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),o=_c(o),o=ih(o,e),o=sh(o,e),a=_c(a),a=ih(a,e),a=sh(a,e),o=rh(o),a=rh(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const w=b+m+o,M=b+p+a,U=th(s,s.VERTEX_SHADER,w),P=th(s,s.FRAGMENT_SHADER,M);s.attachShader(v,U),s.attachShader(v,P),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function D(R){if(n.debug.checkShaderErrors){const N=s.getProgramInfoLog(v).trim(),H=s.getShaderInfoLog(U).trim(),Q=s.getShaderInfoLog(P).trim();let ct=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(ct=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,U,P);else{const nt=nh(s,U,"vertex"),Z=nh(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+N+`
`+nt+`
`+Z)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(H===""||Q==="")&&(q=!1);q&&(R.diagnostics={runnable:ct,programLog:N,vertexShader:{log:H,prefix:m},fragmentShader:{log:Q,prefix:p}})}s.deleteShader(U),s.deleteShader(P),S=new _o(s,v),_=Bg(s,v)}let S;this.getUniforms=function(){return S===void 0&&D(this),S};let _;this.getAttributes=function(){return _===void 0&&D(this),_};let x=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return x===!1&&(x=s.getProgramParameter(v,Pg)),x},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ig++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=U,this.fragmentShader=P,this}let Jg=0;class jg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Qg(t),e.set(t,i)),i}}class Qg{constructor(t){this.id=Jg++,this.code=t,this.usedTimes=0}}function t_(n,t,e,i,s,r,o){const a=new lu,c=new jg,l=new Set,h=[],d=s.logarithmicDepthBuffer,u=s.vertexTextures;let f=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return l.add(_),_===0?"uv":`uv${_}`}function m(_,x,R,N,H){const Q=N.fog,ct=H.geometry,q=_.isMeshStandardMaterial?N.environment:null,nt=(_.isMeshStandardMaterial?e:t).get(_.envMap||q),Z=nt&&nt.mapping===Lo?nt.image.height:null,St=g[_.type];_.precision!==null&&(f=s.getMaxPrecision(_.precision),f!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",f,"instead."));const Ft=ct.morphAttributes.position||ct.morphAttributes.normal||ct.morphAttributes.color,Ht=Ft!==void 0?Ft.length:0;let Jt=0;ct.morphAttributes.position!==void 0&&(Jt=1),ct.morphAttributes.normal!==void 0&&(Jt=2),ct.morphAttributes.color!==void 0&&(Jt=3);let re,ut,yt,Vt;if(St){const oe=In[St];re=oe.vertexShader,ut=oe.fragmentShader}else re=_.vertexShader,ut=_.fragmentShader,c.update(_),yt=c.getVertexShaderID(_),Vt=c.getFragmentShaderID(_);const B=n.getRenderTarget(),pt=n.state.buffers.depth.getReversed(),W=H.isInstancedMesh===!0,Y=H.isBatchedMesh===!0,Lt=!!_.map,tt=!!_.matcap,rt=!!nt,A=!!_.aoMap,Mt=!!_.lightMap,it=!!_.bumpMap,wt=!!_.normalMap,mt=!!_.displacementMap,Bt=!!_.emissiveMap,At=!!_.metalnessMap,T=!!_.roughnessMap,y=_.anisotropy>0,z=_.clearcoat>0,ot=_.dispersion>0,ft=_.iridescence>0,lt=_.sheen>0,Gt=_.transmission>0,bt=y&&!!_.anisotropyMap,Dt=z&&!!_.clearcoatMap,Qt=z&&!!_.clearcoatNormalMap,C=z&&!!_.clearcoatRoughnessMap,G=ft&&!!_.iridescenceMap,k=ft&&!!_.iridescenceThicknessMap,K=lt&&!!_.sheenColorMap,j=lt&&!!_.sheenRoughnessMap,Et=!!_.specularMap,xt=!!_.specularColorMap,Pt=!!_.specularIntensityMap,I=Gt&&!!_.transmissionMap,vt=Gt&&!!_.thicknessMap,X=!!_.gradientMap,et=!!_.alphaMap,_t=_.alphaTest>0,Rt=!!_.alphaHash,jt=!!_.extensions;let ae=yi;_.toneMapped&&(B===null||B.isXRRenderTarget===!0)&&(ae=n.toneMapping);const Pe={shaderID:St,shaderType:_.type,shaderName:_.name,vertexShader:re,fragmentShader:ut,defines:_.defines,customVertexShaderID:yt,customFragmentShaderID:Vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:f,batching:Y,batchingColor:Y&&H._colorsTexture!==null,instancing:W,instancingColor:W&&H.instanceColor!==null,instancingMorph:W&&H.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:B===null?n.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:Ns,alphaToCoverage:!!_.alphaToCoverage,map:Lt,matcap:tt,envMap:rt,envMapMode:rt&&nt.mapping,envMapCubeUVHeight:Z,aoMap:A,lightMap:Mt,bumpMap:it,normalMap:wt,displacementMap:u&&mt,emissiveMap:Bt,normalMapObjectSpace:wt&&_.normalMapType===Xd,normalMapTangentSpace:wt&&_.normalMapType===iu,metalnessMap:At,roughnessMap:T,anisotropy:y,anisotropyMap:bt,clearcoat:z,clearcoatMap:Dt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:C,dispersion:ot,iridescence:ft,iridescenceMap:G,iridescenceThicknessMap:k,sheen:lt,sheenColorMap:K,sheenRoughnessMap:j,specularMap:Et,specularColorMap:xt,specularIntensityMap:Pt,transmission:Gt,transmissionMap:I,thicknessMap:vt,gradientMap:X,opaque:_.transparent===!1&&_.blending===Vi&&_.alphaToCoverage===!1,alphaMap:et,alphaTest:_t,alphaHash:Rt,combine:_.combine,mapUv:Lt&&v(_.map.channel),aoMapUv:A&&v(_.aoMap.channel),lightMapUv:Mt&&v(_.lightMap.channel),bumpMapUv:it&&v(_.bumpMap.channel),normalMapUv:wt&&v(_.normalMap.channel),displacementMapUv:mt&&v(_.displacementMap.channel),emissiveMapUv:Bt&&v(_.emissiveMap.channel),metalnessMapUv:At&&v(_.metalnessMap.channel),roughnessMapUv:T&&v(_.roughnessMap.channel),anisotropyMapUv:bt&&v(_.anisotropyMap.channel),clearcoatMapUv:Dt&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:C&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:G&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:k&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:K&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:j&&v(_.sheenRoughnessMap.channel),specularMapUv:Et&&v(_.specularMap.channel),specularColorMapUv:xt&&v(_.specularColorMap.channel),specularIntensityMapUv:Pt&&v(_.specularIntensityMap.channel),transmissionMapUv:I&&v(_.transmissionMap.channel),thicknessMapUv:vt&&v(_.thicknessMap.channel),alphaMapUv:et&&v(_.alphaMap.channel),vertexTangents:!!ct.attributes.tangent&&(wt||y),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!ct.attributes.color&&ct.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!ct.attributes.uv&&(Lt||et),fog:!!Q,useFog:_.fog===!0,fogExp2:!!Q&&Q.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:pt,skinning:H.isSkinnedMesh===!0,morphTargets:ct.morphAttributes.position!==void 0,morphNormals:ct.morphAttributes.normal!==void 0,morphColors:ct.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:Jt,numDirLights:x.directional.length,numPointLights:x.point.length,numSpotLights:x.spot.length,numSpotLightMaps:x.spotLightMap.length,numRectAreaLights:x.rectArea.length,numHemiLights:x.hemi.length,numDirLightShadows:x.directionalShadowMap.length,numPointLightShadows:x.pointShadowMap.length,numSpotLightShadows:x.spotShadowMap.length,numSpotLightShadowsWithMaps:x.numSpotLightShadowsWithMaps,numLightProbes:x.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&R.length>0,shadowMapType:n.shadowMap.type,toneMapping:ae,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&le.getTransfer(_.map.colorSpace)===ge,decodeVideoTextureEmissive:Bt&&_.emissiveMap.isVideoTexture===!0&&le.getTransfer(_.emissiveMap.colorSpace)===ge,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Ve,flipSided:_.side===Qe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:jt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(jt&&_.extensions.multiDraw===!0||Y)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Pe.vertexUv1s=l.has(1),Pe.vertexUv2s=l.has(2),Pe.vertexUv3s=l.has(3),l.clear(),Pe}function p(_){const x=[];if(_.shaderID?x.push(_.shaderID):(x.push(_.customVertexShaderID),x.push(_.customFragmentShaderID)),_.defines!==void 0)for(const R in _.defines)x.push(R),x.push(_.defines[R]);return _.isRawShaderMaterial===!1&&(b(x,_),w(x,_),x.push(n.outputColorSpace)),x.push(_.customProgramCacheKey),x.join()}function b(_,x){_.push(x.precision),_.push(x.outputColorSpace),_.push(x.envMapMode),_.push(x.envMapCubeUVHeight),_.push(x.mapUv),_.push(x.alphaMapUv),_.push(x.lightMapUv),_.push(x.aoMapUv),_.push(x.bumpMapUv),_.push(x.normalMapUv),_.push(x.displacementMapUv),_.push(x.emissiveMapUv),_.push(x.metalnessMapUv),_.push(x.roughnessMapUv),_.push(x.anisotropyMapUv),_.push(x.clearcoatMapUv),_.push(x.clearcoatNormalMapUv),_.push(x.clearcoatRoughnessMapUv),_.push(x.iridescenceMapUv),_.push(x.iridescenceThicknessMapUv),_.push(x.sheenColorMapUv),_.push(x.sheenRoughnessMapUv),_.push(x.specularMapUv),_.push(x.specularColorMapUv),_.push(x.specularIntensityMapUv),_.push(x.transmissionMapUv),_.push(x.thicknessMapUv),_.push(x.combine),_.push(x.fogExp2),_.push(x.sizeAttenuation),_.push(x.morphTargetsCount),_.push(x.morphAttributeCount),_.push(x.numDirLights),_.push(x.numPointLights),_.push(x.numSpotLights),_.push(x.numSpotLightMaps),_.push(x.numHemiLights),_.push(x.numRectAreaLights),_.push(x.numDirLightShadows),_.push(x.numPointLightShadows),_.push(x.numSpotLightShadows),_.push(x.numSpotLightShadowsWithMaps),_.push(x.numLightProbes),_.push(x.shadowMapType),_.push(x.toneMapping),_.push(x.numClippingPlanes),_.push(x.numClipIntersection),_.push(x.depthPacking)}function w(_,x){a.disableAll(),x.supportsVertexTextures&&a.enable(0),x.instancing&&a.enable(1),x.instancingColor&&a.enable(2),x.instancingMorph&&a.enable(3),x.matcap&&a.enable(4),x.envMap&&a.enable(5),x.normalMapObjectSpace&&a.enable(6),x.normalMapTangentSpace&&a.enable(7),x.clearcoat&&a.enable(8),x.iridescence&&a.enable(9),x.alphaTest&&a.enable(10),x.vertexColors&&a.enable(11),x.vertexAlphas&&a.enable(12),x.vertexUv1s&&a.enable(13),x.vertexUv2s&&a.enable(14),x.vertexUv3s&&a.enable(15),x.vertexTangents&&a.enable(16),x.anisotropy&&a.enable(17),x.alphaHash&&a.enable(18),x.batching&&a.enable(19),x.dispersion&&a.enable(20),x.batchingColor&&a.enable(21),_.push(a.mask),a.disableAll(),x.fog&&a.enable(0),x.useFog&&a.enable(1),x.flatShading&&a.enable(2),x.logarithmicDepthBuffer&&a.enable(3),x.reverseDepthBuffer&&a.enable(4),x.skinning&&a.enable(5),x.morphTargets&&a.enable(6),x.morphNormals&&a.enable(7),x.morphColors&&a.enable(8),x.premultipliedAlpha&&a.enable(9),x.shadowMapEnabled&&a.enable(10),x.doubleSided&&a.enable(11),x.flipSided&&a.enable(12),x.useDepthPacking&&a.enable(13),x.dithering&&a.enable(14),x.transmission&&a.enable(15),x.sheen&&a.enable(16),x.opaque&&a.enable(17),x.pointsUvs&&a.enable(18),x.decodeVideoTexture&&a.enable(19),x.decodeVideoTextureEmissive&&a.enable(20),x.alphaToCoverage&&a.enable(21),_.push(a.mask)}function M(_){const x=g[_.type];let R;if(x){const N=In[x];R=Ff.clone(N.uniforms)}else R=_.uniforms;return R}function U(_,x){let R;for(let N=0,H=h.length;N<H;N++){const Q=h[N];if(Q.cacheKey===x){R=Q,++R.usedTimes;break}}return R===void 0&&(R=new $g(n,x,_,r),h.push(R)),R}function P(_){if(--_.usedTimes===0){const x=h.indexOf(_);h[x]=h[h.length-1],h.pop(),_.destroy()}}function D(_){c.remove(_)}function S(){c.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:M,acquireProgram:U,releaseProgram:P,releaseShaderCache:D,programs:h,dispose:S}}function e_(){let n=new WeakMap;function t(o){return n.has(o)}function e(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function s(o,a,c){n.get(o)[a]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function n_(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ah(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ch(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(d,u,f,g,v,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:g,renderOrder:d.renderOrder,z:v,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=g,p.renderOrder=d.renderOrder,p.z=v,p.group=m),t++,p}function a(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(d,u,f,g,v,m){const p=o(d,u,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(d,u){e.length>1&&e.sort(d||n_),i.length>1&&i.sort(u||ah),s.length>1&&s.sort(u||ah)}function h(){for(let d=t,u=n.length;d<u;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:c,finish:h,sort:l}}function i_(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new ch,n.set(i,[o])):s>=r.length?(o=new ch,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function s_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Wt};break;case"SpotLight":e={position:new L,direction:new L,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function r_(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new It,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let o_=0;function a_(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function c_(n){const t=new s_,e=r_(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);const s=new L,r=new ue,o=new ue;function a(l){let h=0,d=0,u=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,w=0,M=0,U=0,P=0,D=0;l.sort(a_);for(let _=0,x=l.length;_<x;_++){const R=l[_],N=R.color,H=R.intensity,Q=R.distance,ct=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=N.r*H,d+=N.g*H,u+=N.b*H;else if(R.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(R.sh.coefficients[q],H);D++}else if(R.isDirectionalLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){const nt=R.shadow,Z=e.get(R);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,i.directionalShadow[f]=Z,i.directionalShadowMap[f]=ct,i.directionalShadowMatrix[f]=R.shadow.matrix,b++}i.directional[f]=q,f++}else if(R.isSpotLight){const q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(N).multiplyScalar(H),q.distance=Q,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,i.spot[v]=q;const nt=R.shadow;if(R.map&&(i.spotLightMap[U]=R.map,U++,nt.updateMatrices(R),R.castShadow&&P++),i.spotLightMatrix[v]=nt.matrix,R.castShadow){const Z=e.get(R);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,i.spotShadow[v]=Z,i.spotShadowMap[v]=ct,M++}v++}else if(R.isRectAreaLight){const q=t.get(R);q.color.copy(N).multiplyScalar(H),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),i.rectArea[m]=q,m++}else if(R.isPointLight){const q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){const nt=R.shadow,Z=e.get(R);Z.shadowIntensity=nt.intensity,Z.shadowBias=nt.bias,Z.shadowNormalBias=nt.normalBias,Z.shadowRadius=nt.radius,Z.shadowMapSize=nt.mapSize,Z.shadowCameraNear=nt.camera.near,Z.shadowCameraFar=nt.camera.far,i.pointShadow[g]=Z,i.pointShadowMap[g]=ct,i.pointShadowMatrix[g]=R.shadow.matrix,w++}i.point[g]=q,g++}else if(R.isHemisphereLight){const q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(H),q.groundColor.copy(R.groundColor).multiplyScalar(H),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ut.LTC_FLOAT_1,i.rectAreaLTC2=Ut.LTC_FLOAT_2):(i.rectAreaLTC1=Ut.LTC_HALF_1,i.rectAreaLTC2=Ut.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const S=i.hash;(S.directionalLength!==f||S.pointLength!==g||S.spotLength!==v||S.rectAreaLength!==m||S.hemiLength!==p||S.numDirectionalShadows!==b||S.numPointShadows!==w||S.numSpotShadows!==M||S.numSpotMaps!==U||S.numLightProbes!==D)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=M+U-P,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=P,i.numLightProbes=D,S.directionalLength=f,S.pointLength=g,S.spotLength=v,S.rectAreaLength=m,S.hemiLength=p,S.numDirectionalShadows=b,S.numPointShadows=w,S.numSpotShadows=M,S.numSpotMaps=U,S.numLightProbes=D,i.version=o_++)}function c(l,h){let d=0,u=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){const w=l[p];if(w.isDirectionalLight){const M=i.directional[d];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),d++}else if(w.isSpotLight){const M=i.spot[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(m),f++}else if(w.isRectAreaLight){const M=i.rectArea[g];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),o.identity(),r.copy(w.matrixWorld),r.premultiply(m),o.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(w.isPointLight){const M=i.point[u];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(m),u++}else if(w.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(m),v++}}}return{setup:a,setupView:c,state:i}}function lh(n){const t=new c_(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function o(h){i.push(h)}function a(){t.setup(e)}function c(h){t.setupView(e,h)}const l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function l_(n){let t=new WeakMap;function e(s,r=0){const o=t.get(s);let a;return o===void 0?(a=new lh(n),t.set(s,[a])):r>=o.length?(a=new lh(n),o.push(a)):a=o[r],a}function i(){t=new WeakMap}return{get:e,dispose:i}}class h_ extends ji{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class u_ extends ji{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const d_=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f_=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function p_(n,t,e){let i=new zc;const s=new It,r=new It,o=new Ae,a=new h_({depthPacking:Wd}),c=new u_,l={},h=e.maxTextureSize,d={[Ei]:Qe,[Qe]:Ei,[Ve]:Ve},u=new Qn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new It},radius:{value:4}},vertexShader:d_,fragmentShader:f_}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new ze;g.setAttribute("position",new We(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new dt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vh;let p=this.type;this.render=function(P,D,S){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||P.length===0)return;const _=n.getRenderTarget(),x=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),N=n.state;N.setBlending(Mi),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const H=p!==Yn&&this.type===Yn,Q=p===Yn&&this.type!==Yn;for(let ct=0,q=P.length;ct<q;ct++){const nt=P[ct],Z=nt.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;s.copy(Z.mapSize);const St=Z.getFrameExtents();if(s.multiply(St),r.copy(Z.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/St.x),s.x=r.x*St.x,Z.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/St.y),s.y=r.y*St.y,Z.mapSize.y=r.y)),Z.map===null||H===!0||Q===!0){const Ht=this.type!==Yn?{minFilter:pn,magFilter:pn}:{};Z.map!==null&&Z.map.dispose(),Z.map=new qi(s.x,s.y,Ht),Z.map.texture.name=nt.name+".shadowMap",Z.camera.updateProjectionMatrix()}n.setRenderTarget(Z.map),n.clear();const Ft=Z.getViewportCount();for(let Ht=0;Ht<Ft;Ht++){const Jt=Z.getViewport(Ht);o.set(r.x*Jt.x,r.y*Jt.y,r.x*Jt.z,r.y*Jt.w),N.viewport(o),Z.updateMatrices(nt,Ht),i=Z.getFrustum(),M(D,S,Z.camera,nt,this.type)}Z.isPointLightShadow!==!0&&this.type===Yn&&b(Z,S),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(_,x,R)};function b(P,D){const S=t.update(v);u.defines.VSM_SAMPLES!==P.blurSamples&&(u.defines.VSM_SAMPLES=P.blurSamples,f.defines.VSM_SAMPLES=P.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new qi(s.x,s.y)),u.uniforms.shadow_pass.value=P.map.texture,u.uniforms.resolution.value=P.mapSize,u.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(D,null,S,u,v,null),f.uniforms.shadow_pass.value=P.mapPass.texture,f.uniforms.resolution.value=P.mapSize,f.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(D,null,S,f,v,null)}function w(P,D,S,_){let x=null;const R=S.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(R!==void 0)x=R;else if(x=S.isPointLight===!0?c:a,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){const N=x.uuid,H=D.uuid;let Q=l[N];Q===void 0&&(Q={},l[N]=Q);let ct=Q[H];ct===void 0&&(ct=x.clone(),Q[H]=ct,D.addEventListener("dispose",U)),x=ct}if(x.visible=D.visible,x.wireframe=D.wireframe,_===Yn?x.side=D.shadowSide!==null?D.shadowSide:D.side:x.side=D.shadowSide!==null?D.shadowSide:d[D.side],x.alphaMap=D.alphaMap,x.alphaTest=D.alphaTest,x.map=D.map,x.clipShadows=D.clipShadows,x.clippingPlanes=D.clippingPlanes,x.clipIntersection=D.clipIntersection,x.displacementMap=D.displacementMap,x.displacementScale=D.displacementScale,x.displacementBias=D.displacementBias,x.wireframeLinewidth=D.wireframeLinewidth,x.linewidth=D.linewidth,S.isPointLight===!0&&x.isMeshDistanceMaterial===!0){const N=n.properties.get(x);N.light=S}return x}function M(P,D,S,_,x){if(P.visible===!1)return;if(P.layers.test(D.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&x===Yn)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(S.matrixWorldInverse,P.matrixWorld);const H=t.update(P),Q=P.material;if(Array.isArray(Q)){const ct=H.groups;for(let q=0,nt=ct.length;q<nt;q++){const Z=ct[q],St=Q[Z.materialIndex];if(St&&St.visible){const Ft=w(P,St,_,x);P.onBeforeShadow(n,P,D,S,H,Ft,Z),n.renderBufferDirect(S,null,H,Ft,P,Z),P.onAfterShadow(n,P,D,S,H,Ft,Z)}}}else if(Q.visible){const ct=w(P,Q,_,x);P.onBeforeShadow(n,P,D,S,H,ct,null),n.renderBufferDirect(S,null,H,ct,P,null),P.onAfterShadow(n,P,D,S,H,ct,null)}}const N=P.children;for(let H=0,Q=N.length;H<Q;H++)M(N[H],D,S,_,x)}function U(P){P.target.removeEventListener("dispose",U);for(const S in l){const _=l[S],x=P.target.uuid;x in _&&(_[x].dispose(),delete _[x])}}}const m_={[Na]:Fa,[Oa]:ka,[za]:Ha,[Rs]:Ba,[Fa]:Na,[ka]:Oa,[Ha]:za,[Ba]:Rs};function g_(n,t){function e(){let I=!1;const vt=new Ae;let X=null;const et=new Ae(0,0,0,0);return{setMask:function(_t){X!==_t&&!I&&(n.colorMask(_t,_t,_t,_t),X=_t)},setLocked:function(_t){I=_t},setClear:function(_t,Rt,jt,ae,Pe){Pe===!0&&(_t*=ae,Rt*=ae,jt*=ae),vt.set(_t,Rt,jt,ae),et.equals(vt)===!1&&(n.clearColor(_t,Rt,jt,ae),et.copy(vt))},reset:function(){I=!1,X=null,et.set(-1,0,0,0)}}}function i(){let I=!1,vt=!1,X=null,et=null,_t=null;return{setReversed:function(Rt){if(vt!==Rt){const jt=t.get("EXT_clip_control");vt?jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.ZERO_TO_ONE_EXT):jt.clipControlEXT(jt.LOWER_LEFT_EXT,jt.NEGATIVE_ONE_TO_ONE_EXT);const ae=_t;_t=null,this.setClear(ae)}vt=Rt},getReversed:function(){return vt},setTest:function(Rt){Rt?B(n.DEPTH_TEST):pt(n.DEPTH_TEST)},setMask:function(Rt){X!==Rt&&!I&&(n.depthMask(Rt),X=Rt)},setFunc:function(Rt){if(vt&&(Rt=m_[Rt]),et!==Rt){switch(Rt){case Na:n.depthFunc(n.NEVER);break;case Fa:n.depthFunc(n.ALWAYS);break;case Oa:n.depthFunc(n.LESS);break;case Rs:n.depthFunc(n.LEQUAL);break;case za:n.depthFunc(n.EQUAL);break;case Ba:n.depthFunc(n.GEQUAL);break;case ka:n.depthFunc(n.GREATER);break;case Ha:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}et=Rt}},setLocked:function(Rt){I=Rt},setClear:function(Rt){_t!==Rt&&(vt&&(Rt=1-Rt),n.clearDepth(Rt),_t=Rt)},reset:function(){I=!1,X=null,et=null,_t=null,vt=!1}}}function s(){let I=!1,vt=null,X=null,et=null,_t=null,Rt=null,jt=null,ae=null,Pe=null;return{setTest:function(oe){I||(oe?B(n.STENCIL_TEST):pt(n.STENCIL_TEST))},setMask:function(oe){vt!==oe&&!I&&(n.stencilMask(oe),vt=oe)},setFunc:function(oe,Be,mn){(X!==oe||et!==Be||_t!==mn)&&(n.stencilFunc(oe,Be,mn),X=oe,et=Be,_t=mn)},setOp:function(oe,Be,mn){(Rt!==oe||jt!==Be||ae!==mn)&&(n.stencilOp(oe,Be,mn),Rt=oe,jt=Be,ae=mn)},setLocked:function(oe){I=oe},setClear:function(oe){Pe!==oe&&(n.clearStencil(oe),Pe=oe)},reset:function(){I=!1,vt=null,X=null,et=null,_t=null,Rt=null,jt=null,ae=null,Pe=null}}}const r=new e,o=new i,a=new s,c=new WeakMap,l=new WeakMap;let h={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,w=null,M=null,U=null,P=null,D=new Wt(0,0,0),S=0,_=!1,x=null,R=null,N=null,H=null,Q=null;const ct=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,nt=0;const Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(Z)[1]),q=nt>=1):Z.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),q=nt>=2);let St=null,Ft={};const Ht=n.getParameter(n.SCISSOR_BOX),Jt=n.getParameter(n.VIEWPORT),re=new Ae().fromArray(Ht),ut=new Ae().fromArray(Jt);function yt(I,vt,X,et){const _t=new Uint8Array(4),Rt=n.createTexture();n.bindTexture(I,Rt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let jt=0;jt<X;jt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(vt,0,n.RGBA,1,1,et,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(vt+jt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return Rt}const Vt={};Vt[n.TEXTURE_2D]=yt(n.TEXTURE_2D,n.TEXTURE_2D,1),Vt[n.TEXTURE_CUBE_MAP]=yt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Vt[n.TEXTURE_2D_ARRAY]=yt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Vt[n.TEXTURE_3D]=yt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),B(n.DEPTH_TEST),o.setFunc(Rs),it(!1),wt(fl),B(n.CULL_FACE),A(Mi);function B(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function pt(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function W(I,vt){return d[I]!==vt?(n.bindFramebuffer(I,vt),d[I]=vt,I===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=vt),I===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=vt),!0):!1}function Y(I,vt){let X=f,et=!1;if(I){X=u.get(vt),X===void 0&&(X=[],u.set(vt,X));const _t=I.textures;if(X.length!==_t.length||X[0]!==n.COLOR_ATTACHMENT0){for(let Rt=0,jt=_t.length;Rt<jt;Rt++)X[Rt]=n.COLOR_ATTACHMENT0+Rt;X.length=_t.length,et=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,et=!0);et&&n.drawBuffers(X)}function Lt(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const tt={[Bi]:n.FUNC_ADD,[_d]:n.FUNC_SUBTRACT,[xd]:n.FUNC_REVERSE_SUBTRACT};tt[vd]=n.MIN,tt[Md]=n.MAX;const rt={[yd]:n.ZERO,[Sd]:n.ONE,[wd]:n.SRC_COLOR,[La]:n.SRC_ALPHA,[Cd]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[bd]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[Ua]:n.ONE_MINUS_SRC_ALPHA,[Rd]:n.ONE_MINUS_DST_COLOR,[Td]:n.ONE_MINUS_DST_ALPHA,[Pd]:n.CONSTANT_COLOR,[Id]:n.ONE_MINUS_CONSTANT_COLOR,[Dd]:n.CONSTANT_ALPHA,[Ld]:n.ONE_MINUS_CONSTANT_ALPHA};function A(I,vt,X,et,_t,Rt,jt,ae,Pe,oe){if(I===Mi){v===!0&&(pt(n.BLEND),v=!1);return}if(v===!1&&(B(n.BLEND),v=!0),I!==gd){if(I!==m||oe!==_){if((p!==Bi||M!==Bi)&&(n.blendEquation(n.FUNC_ADD),p=Bi,M=Bi),oe)switch(I){case Vi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Da:n.blendFunc(n.ONE,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ml:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Vi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Da:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case pl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ml:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,w=null,U=null,P=null,D.set(0,0,0),S=0,m=I,_=oe}return}_t=_t||vt,Rt=Rt||X,jt=jt||et,(vt!==p||_t!==M)&&(n.blendEquationSeparate(tt[vt],tt[_t]),p=vt,M=_t),(X!==b||et!==w||Rt!==U||jt!==P)&&(n.blendFuncSeparate(rt[X],rt[et],rt[Rt],rt[jt]),b=X,w=et,U=Rt,P=jt),(ae.equals(D)===!1||Pe!==S)&&(n.blendColor(ae.r,ae.g,ae.b,Pe),D.copy(ae),S=Pe),m=I,_=!1}function Mt(I,vt){I.side===Ve?pt(n.CULL_FACE):B(n.CULL_FACE);let X=I.side===Qe;vt&&(X=!X),it(X),I.blending===Vi&&I.transparent===!1?A(Mi):A(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),o.setFunc(I.depthFunc),o.setTest(I.depthTest),o.setMask(I.depthWrite),r.setMask(I.colorWrite);const et=I.stencilWrite;a.setTest(et),et&&(a.setMask(I.stencilWriteMask),a.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),a.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Bt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?B(n.SAMPLE_ALPHA_TO_COVERAGE):pt(n.SAMPLE_ALPHA_TO_COVERAGE)}function it(I){x!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),x=I)}function wt(I){I!==pd?(B(n.CULL_FACE),I!==R&&(I===fl?n.cullFace(n.BACK):I===md?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pt(n.CULL_FACE),R=I}function mt(I){I!==N&&(q&&n.lineWidth(I),N=I)}function Bt(I,vt,X){I?(B(n.POLYGON_OFFSET_FILL),(H!==vt||Q!==X)&&(n.polygonOffset(vt,X),H=vt,Q=X)):pt(n.POLYGON_OFFSET_FILL)}function At(I){I?B(n.SCISSOR_TEST):pt(n.SCISSOR_TEST)}function T(I){I===void 0&&(I=n.TEXTURE0+ct-1),St!==I&&(n.activeTexture(I),St=I)}function y(I,vt,X){X===void 0&&(St===null?X=n.TEXTURE0+ct-1:X=St);let et=Ft[X];et===void 0&&(et={type:void 0,texture:void 0},Ft[X]=et),(et.type!==I||et.texture!==vt)&&(St!==X&&(n.activeTexture(X),St=X),n.bindTexture(I,vt||Vt[I]),et.type=I,et.texture=vt)}function z(){const I=Ft[St];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ot(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ft(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function lt(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Gt(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Dt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Qt(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function C(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function G(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function k(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function K(I){re.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),re.copy(I))}function j(I){ut.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),ut.copy(I))}function Et(I,vt){let X=l.get(vt);X===void 0&&(X=new WeakMap,l.set(vt,X));let et=X.get(I);et===void 0&&(et=n.getUniformBlockIndex(vt,I.name),X.set(I,et))}function xt(I,vt){const et=l.get(vt).get(I);c.get(vt)!==et&&(n.uniformBlockBinding(vt,et,I.__bindingPointIndex),c.set(vt,et))}function Pt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},St=null,Ft={},d={},u=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,w=null,M=null,U=null,P=null,D=new Wt(0,0,0),S=0,_=!1,x=null,R=null,N=null,H=null,Q=null,re.set(0,0,n.canvas.width,n.canvas.height),ut.set(0,0,n.canvas.width,n.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:B,disable:pt,bindFramebuffer:W,drawBuffers:Y,useProgram:Lt,setBlending:A,setMaterial:Mt,setFlipSided:it,setCullFace:wt,setLineWidth:mt,setPolygonOffset:Bt,setScissorTest:At,activeTexture:T,bindTexture:y,unbindTexture:z,compressedTexImage2D:ot,compressedTexImage3D:ft,texImage2D:G,texImage3D:k,updateUBOMapping:Et,uniformBlockBinding:xt,texStorage2D:Qt,texStorage3D:C,texSubImage2D:lt,texSubImage3D:Gt,compressedTexSubImage2D:bt,compressedTexSubImage3D:Dt,scissor:K,viewport:j,reset:Pt}}function hh(n,t,e,i){const s=__(i);switch(e){case Jh:return n*t;case Qh:return n*t;case tu:return n*t*2;case Lc:return n*t/s.components*s.byteLength;case Uc:return n*t/s.components*s.byteLength;case eu:return n*t*2/s.components*s.byteLength;case Nc:return n*t*2/s.components*s.byteLength;case jh:return n*t*3/s.components*s.byteLength;case bn:return n*t*4/s.components*s.byteLength;case Fc:return n*t*4/s.components*s.byteLength;case uo:case fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case po:case mo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ya:case Za:return Math.max(n,16)*Math.max(t,8)/4;case Xa:case qa:return Math.max(n,8)*Math.max(t,8)/2;case Ka:case $a:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case tc:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case nc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case ic:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case sc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case rc:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case oc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case ac:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case cc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case lc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case hc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case uc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case go:case dc:case fc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case nu:case pc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case mc:case gc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function __(n){switch(n){case jn:case Zh:return{byteLength:1,components:1};case mr:case Kh:case wr:return{byteLength:2,components:1};case Ic:case Dc:return{byteLength:2,components:4};case Yi:case Pc:case Ln:return{byteLength:4,components:1};case $h:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function x_(n,t,e,i,s,r,o){const a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new It,h=new WeakMap;let d;const u=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,y){return f?new OffscreenCanvas(T,y):Eo("canvas")}function v(T,y,z){let ot=1;const ft=At(T);if((ft.width>z||ft.height>z)&&(ot=z/Math.max(ft.width,ft.height)),ot<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const lt=Math.floor(ot*ft.width),Gt=Math.floor(ot*ft.height);d===void 0&&(d=g(lt,Gt));const bt=y?g(lt,Gt):d;return bt.width=lt,bt.height=Gt,bt.getContext("2d").drawImage(T,0,0,lt,Gt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ft.width+"x"+ft.height+") to ("+lt+"x"+Gt+")."),bt}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ft.width+"x"+ft.height+")."),T;return T}function m(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function b(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(T,y,z,ot,ft=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let lt=y;if(y===n.RED&&(z===n.FLOAT&&(lt=n.R32F),z===n.HALF_FLOAT&&(lt=n.R16F),z===n.UNSIGNED_BYTE&&(lt=n.R8)),y===n.RED_INTEGER&&(z===n.UNSIGNED_BYTE&&(lt=n.R8UI),z===n.UNSIGNED_SHORT&&(lt=n.R16UI),z===n.UNSIGNED_INT&&(lt=n.R32UI),z===n.BYTE&&(lt=n.R8I),z===n.SHORT&&(lt=n.R16I),z===n.INT&&(lt=n.R32I)),y===n.RG&&(z===n.FLOAT&&(lt=n.RG32F),z===n.HALF_FLOAT&&(lt=n.RG16F),z===n.UNSIGNED_BYTE&&(lt=n.RG8)),y===n.RG_INTEGER&&(z===n.UNSIGNED_BYTE&&(lt=n.RG8UI),z===n.UNSIGNED_SHORT&&(lt=n.RG16UI),z===n.UNSIGNED_INT&&(lt=n.RG32UI),z===n.BYTE&&(lt=n.RG8I),z===n.SHORT&&(lt=n.RG16I),z===n.INT&&(lt=n.RG32I)),y===n.RGB_INTEGER&&(z===n.UNSIGNED_BYTE&&(lt=n.RGB8UI),z===n.UNSIGNED_SHORT&&(lt=n.RGB16UI),z===n.UNSIGNED_INT&&(lt=n.RGB32UI),z===n.BYTE&&(lt=n.RGB8I),z===n.SHORT&&(lt=n.RGB16I),z===n.INT&&(lt=n.RGB32I)),y===n.RGBA_INTEGER&&(z===n.UNSIGNED_BYTE&&(lt=n.RGBA8UI),z===n.UNSIGNED_SHORT&&(lt=n.RGBA16UI),z===n.UNSIGNED_INT&&(lt=n.RGBA32UI),z===n.BYTE&&(lt=n.RGBA8I),z===n.SHORT&&(lt=n.RGBA16I),z===n.INT&&(lt=n.RGBA32I)),y===n.RGB&&z===n.UNSIGNED_INT_5_9_9_9_REV&&(lt=n.RGB9_E5),y===n.RGBA){const Gt=ft?Uo:le.getTransfer(ot);z===n.FLOAT&&(lt=n.RGBA32F),z===n.HALF_FLOAT&&(lt=n.RGBA16F),z===n.UNSIGNED_BYTE&&(lt=Gt===ge?n.SRGB8_ALPHA8:n.RGBA8),z===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),z===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function M(T,y){let z;return T?y===null||y===Yi||y===Is?z=n.DEPTH24_STENCIL8:y===Ln?z=n.DEPTH32F_STENCIL8:y===mr&&(z=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Yi||y===Is?z=n.DEPTH_COMPONENT24:y===Ln?z=n.DEPTH_COMPONENT32F:y===mr&&(z=n.DEPTH_COMPONENT16),z}function U(T,y){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==pn&&T.minFilter!==Dn?Math.log2(Math.max(y.width,y.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?y.mipmaps.length:1}function P(T){const y=T.target;y.removeEventListener("dispose",P),S(y),y.isVideoTexture&&h.delete(y)}function D(T){const y=T.target;y.removeEventListener("dispose",D),x(y)}function S(T){const y=i.get(T);if(y.__webglInit===void 0)return;const z=T.source,ot=u.get(z);if(ot){const ft=ot[y.__cacheKey];ft.usedTimes--,ft.usedTimes===0&&_(T),Object.keys(ot).length===0&&u.delete(z)}i.remove(T)}function _(T){const y=i.get(T);n.deleteTexture(y.__webglTexture);const z=T.source,ot=u.get(z);delete ot[y.__cacheKey],o.memory.textures--}function x(T){const y=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let ot=0;ot<6;ot++){if(Array.isArray(y.__webglFramebuffer[ot]))for(let ft=0;ft<y.__webglFramebuffer[ot].length;ft++)n.deleteFramebuffer(y.__webglFramebuffer[ot][ft]);else n.deleteFramebuffer(y.__webglFramebuffer[ot]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[ot])}else{if(Array.isArray(y.__webglFramebuffer))for(let ot=0;ot<y.__webglFramebuffer.length;ot++)n.deleteFramebuffer(y.__webglFramebuffer[ot]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let ot=0;ot<y.__webglColorRenderbuffer.length;ot++)y.__webglColorRenderbuffer[ot]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[ot]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const z=T.textures;for(let ot=0,ft=z.length;ot<ft;ot++){const lt=i.get(z[ot]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),o.memory.textures--),i.remove(z[ot])}i.remove(T)}let R=0;function N(){R=0}function H(){const T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function Q(T){const y=[];return y.push(T.wrapS),y.push(T.wrapT),y.push(T.wrapR||0),y.push(T.magFilter),y.push(T.minFilter),y.push(T.anisotropy),y.push(T.internalFormat),y.push(T.format),y.push(T.type),y.push(T.generateMipmaps),y.push(T.premultiplyAlpha),y.push(T.flipY),y.push(T.unpackAlignment),y.push(T.colorSpace),y.join()}function ct(T,y){const z=i.get(T);if(T.isVideoTexture&&mt(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){const ot=T.image;if(ot===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ut(z,T,y);return}}e.bindTexture(n.TEXTURE_2D,z.__webglTexture,n.TEXTURE0+y)}function q(T,y){const z=i.get(T);if(T.version>0&&z.__version!==T.version){ut(z,T,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,z.__webglTexture,n.TEXTURE0+y)}function nt(T,y){const z=i.get(T);if(T.version>0&&z.__version!==T.version){ut(z,T,y);return}e.bindTexture(n.TEXTURE_3D,z.__webglTexture,n.TEXTURE0+y)}function Z(T,y){const z=i.get(T);if(T.version>0&&z.__version!==T.version){yt(z,T,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+y)}const St={[Xi]:n.REPEAT,[Hi]:n.CLAMP_TO_EDGE,[Wa]:n.MIRRORED_REPEAT},Ft={[pn]:n.NEAREST,[Gd]:n.NEAREST_MIPMAP_NEAREST,[Ir]:n.NEAREST_MIPMAP_LINEAR,[Dn]:n.LINEAR,[Wo]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},Ht={[Yd]:n.NEVER,[jd]:n.ALWAYS,[qd]:n.LESS,[su]:n.LEQUAL,[Zd]:n.EQUAL,[Jd]:n.GEQUAL,[Kd]:n.GREATER,[$d]:n.NOTEQUAL};function Jt(T,y){if(y.type===Ln&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===Dn||y.magFilter===Wo||y.magFilter===Ir||y.magFilter===Gi||y.minFilter===Dn||y.minFilter===Wo||y.minFilter===Ir||y.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,St[y.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,St[y.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,St[y.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,Ft[y.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,Ft[y.minFilter]),y.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,Ht[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===pn||y.minFilter!==Ir&&y.minFilter!==Gi||y.type===Ln&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const z=t.get("EXT_texture_filter_anisotropic");n.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function re(T,y){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,y.addEventListener("dispose",P));const ot=y.source;let ft=u.get(ot);ft===void 0&&(ft={},u.set(ot,ft));const lt=Q(y);if(lt!==T.__cacheKey){ft[lt]===void 0&&(ft[lt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,z=!0),ft[lt].usedTimes++;const Gt=ft[T.__cacheKey];Gt!==void 0&&(ft[T.__cacheKey].usedTimes--,Gt.usedTimes===0&&_(y)),T.__cacheKey=lt,T.__webglTexture=ft[lt].texture}return z}function ut(T,y,z){let ot=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(ot=n.TEXTURE_3D);const ft=re(T,y),lt=y.source;e.bindTexture(ot,T.__webglTexture,n.TEXTURE0+z);const Gt=i.get(lt);if(lt.version!==Gt.__version||ft===!0){e.activeTexture(n.TEXTURE0+z);const bt=le.getPrimaries(le.workingColorSpace),Dt=y.colorSpace===mi?null:le.getPrimaries(y.colorSpace),Qt=y.colorSpace===mi||bt===Dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let C=v(y.image,!1,s.maxTextureSize);C=Bt(y,C);const G=r.convert(y.format,y.colorSpace),k=r.convert(y.type);let K=w(y.internalFormat,G,k,y.colorSpace,y.isVideoTexture);Jt(ot,y);let j;const Et=y.mipmaps,xt=y.isVideoTexture!==!0,Pt=Gt.__version===void 0||ft===!0,I=lt.dataReady,vt=U(y,C);if(y.isDepthTexture)K=M(y.format===Ds,y.type),Pt&&(xt?e.texStorage2D(n.TEXTURE_2D,1,K,C.width,C.height):e.texImage2D(n.TEXTURE_2D,0,K,C.width,C.height,0,G,k,null));else if(y.isDataTexture)if(Et.length>0){xt&&Pt&&e.texStorage2D(n.TEXTURE_2D,vt,K,Et[0].width,Et[0].height);for(let X=0,et=Et.length;X<et;X++)j=Et[X],xt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,j.width,j.height,G,k,j.data):e.texImage2D(n.TEXTURE_2D,X,K,j.width,j.height,0,G,k,j.data);y.generateMipmaps=!1}else xt?(Pt&&e.texStorage2D(n.TEXTURE_2D,vt,K,C.width,C.height),I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,C.width,C.height,G,k,C.data)):e.texImage2D(n.TEXTURE_2D,0,K,C.width,C.height,0,G,k,C.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){xt&&Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,K,Et[0].width,Et[0].height,C.depth);for(let X=0,et=Et.length;X<et;X++)if(j=Et[X],y.format!==bn)if(G!==null)if(xt){if(I)if(y.layerUpdates.size>0){const _t=hh(j.width,j.height,y.format,y.type);for(const Rt of y.layerUpdates){const jt=j.data.subarray(Rt*_t/j.data.BYTES_PER_ELEMENT,(Rt+1)*_t/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,Rt,j.width,j.height,1,G,jt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,j.width,j.height,C.depth,G,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,K,j.width,j.height,C.depth,0,j.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xt?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,j.width,j.height,C.depth,G,k,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,K,j.width,j.height,C.depth,0,G,k,j.data)}else{xt&&Pt&&e.texStorage2D(n.TEXTURE_2D,vt,K,Et[0].width,Et[0].height);for(let X=0,et=Et.length;X<et;X++)j=Et[X],y.format!==bn?G!==null?xt?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,j.width,j.height,G,j.data):e.compressedTexImage2D(n.TEXTURE_2D,X,K,j.width,j.height,0,j.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,j.width,j.height,G,k,j.data):e.texImage2D(n.TEXTURE_2D,X,K,j.width,j.height,0,G,k,j.data)}else if(y.isDataArrayTexture)if(xt){if(Pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,vt,K,C.width,C.height,C.depth),I)if(y.layerUpdates.size>0){const X=hh(C.width,C.height,y.format,y.type);for(const et of y.layerUpdates){const _t=C.data.subarray(et*X/C.data.BYTES_PER_ELEMENT,(et+1)*X/C.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,et,C.width,C.height,1,G,k,_t)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,C.width,C.height,C.depth,G,k,C.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,K,C.width,C.height,C.depth,0,G,k,C.data);else if(y.isData3DTexture)xt?(Pt&&e.texStorage3D(n.TEXTURE_3D,vt,K,C.width,C.height,C.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,C.width,C.height,C.depth,G,k,C.data)):e.texImage3D(n.TEXTURE_3D,0,K,C.width,C.height,C.depth,0,G,k,C.data);else if(y.isFramebufferTexture){if(Pt)if(xt)e.texStorage2D(n.TEXTURE_2D,vt,K,C.width,C.height);else{let X=C.width,et=C.height;for(let _t=0;_t<vt;_t++)e.texImage2D(n.TEXTURE_2D,_t,K,X,et,0,G,k,null),X>>=1,et>>=1}}else if(Et.length>0){if(xt&&Pt){const X=At(Et[0]);e.texStorage2D(n.TEXTURE_2D,vt,K,X.width,X.height)}for(let X=0,et=Et.length;X<et;X++)j=Et[X],xt?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,G,k,j):e.texImage2D(n.TEXTURE_2D,X,K,G,k,j);y.generateMipmaps=!1}else if(xt){if(Pt){const X=At(C);e.texStorage2D(n.TEXTURE_2D,vt,K,X.width,X.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,G,k,C)}else e.texImage2D(n.TEXTURE_2D,0,K,G,k,C);m(y)&&p(ot),Gt.__version=lt.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function yt(T,y,z){if(y.image.length!==6)return;const ot=re(T,y),ft=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+z);const lt=i.get(ft);if(ft.version!==lt.__version||ot===!0){e.activeTexture(n.TEXTURE0+z);const Gt=le.getPrimaries(le.workingColorSpace),bt=y.colorSpace===mi?null:le.getPrimaries(y.colorSpace),Dt=y.colorSpace===mi||Gt===bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Dt);const Qt=y.isCompressedTexture||y.image[0].isCompressedTexture,C=y.image[0]&&y.image[0].isDataTexture,G=[];for(let et=0;et<6;et++)!Qt&&!C?G[et]=v(y.image[et],!0,s.maxCubemapSize):G[et]=C?y.image[et].image:y.image[et],G[et]=Bt(y,G[et]);const k=G[0],K=r.convert(y.format,y.colorSpace),j=r.convert(y.type),Et=w(y.internalFormat,K,j,y.colorSpace),xt=y.isVideoTexture!==!0,Pt=lt.__version===void 0||ot===!0,I=ft.dataReady;let vt=U(y,k);Jt(n.TEXTURE_CUBE_MAP,y);let X;if(Qt){xt&&Pt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Et,k.width,k.height);for(let et=0;et<6;et++){X=G[et].mipmaps;for(let _t=0;_t<X.length;_t++){const Rt=X[_t];y.format!==bn?K!==null?xt?I&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,Rt.width,Rt.height,K,Rt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,Et,Rt.width,Rt.height,0,Rt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):xt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,0,0,Rt.width,Rt.height,K,j,Rt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t,Et,Rt.width,Rt.height,0,K,j,Rt.data)}}}else{if(X=y.mipmaps,xt&&Pt){X.length>0&&vt++;const et=At(G[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,vt,Et,et.width,et.height)}for(let et=0;et<6;et++)if(C){xt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,G[et].width,G[et].height,K,j,G[et].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Et,G[et].width,G[et].height,0,K,j,G[et].data);for(let _t=0;_t<X.length;_t++){const jt=X[_t].image[et].image;xt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,jt.width,jt.height,K,j,jt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,Et,jt.width,jt.height,0,K,j,jt.data)}}else{xt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,0,0,K,j,G[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,0,Et,K,j,G[et]);for(let _t=0;_t<X.length;_t++){const Rt=X[_t];xt?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,0,0,K,j,Rt.image[et]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+et,_t+1,Et,K,j,Rt.image[et])}}}m(y)&&p(n.TEXTURE_CUBE_MAP),lt.__version=ft.version,y.onUpdate&&y.onUpdate(y)}T.__version=y.version}function Vt(T,y,z,ot,ft,lt){const Gt=r.convert(z.format,z.colorSpace),bt=r.convert(z.type),Dt=w(z.internalFormat,Gt,bt,z.colorSpace),Qt=i.get(y),C=i.get(z);if(C.__renderTarget=y,!Qt.__hasExternalTextures){const G=Math.max(1,y.width>>lt),k=Math.max(1,y.height>>lt);ft===n.TEXTURE_3D||ft===n.TEXTURE_2D_ARRAY?e.texImage3D(ft,lt,Dt,G,k,y.depth,0,Gt,bt,null):e.texImage2D(ft,lt,Dt,G,k,0,Gt,bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,T),wt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,ft,C.__webglTexture,0,it(y)):(ft===n.TEXTURE_2D||ft>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ft<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,ft,C.__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function B(T,y,z){if(n.bindRenderbuffer(n.RENDERBUFFER,T),y.depthBuffer){const ot=y.depthTexture,ft=ot&&ot.isDepthTexture?ot.type:null,lt=M(y.stencilBuffer,ft),Gt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,bt=it(y);wt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,bt,lt,y.width,y.height):z?n.renderbufferStorageMultisample(n.RENDERBUFFER,bt,lt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,lt,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Gt,n.RENDERBUFFER,T)}else{const ot=y.textures;for(let ft=0;ft<ot.length;ft++){const lt=ot[ft],Gt=r.convert(lt.format,lt.colorSpace),bt=r.convert(lt.type),Dt=w(lt.internalFormat,Gt,bt,lt.colorSpace),Qt=it(y);z&&wt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Qt,Dt,y.width,y.height):wt(y)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Qt,Dt,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Dt,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pt(T,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,T),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ot=i.get(y.depthTexture);ot.__renderTarget=y,(!ot.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),ct(y.depthTexture,0);const ft=ot.__webglTexture,lt=it(y);if(y.depthTexture.format===ws)wt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ft,0);else if(y.depthTexture.format===Ds)wt(y)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ft,0);else throw new Error("Unknown depthTexture format")}function W(T){const y=i.get(T),z=T.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==T.depthTexture){const ot=T.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),ot){const ft=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,ot.removeEventListener("dispose",ft)};ot.addEventListener("dispose",ft),y.__depthDisposeCallback=ft}y.__boundDepthTexture=ot}if(T.depthTexture&&!y.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");pt(y.__webglFramebuffer,T)}else if(z){y.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[ot]),y.__webglDepthbuffer[ot]===void 0)y.__webglDepthbuffer[ot]=n.createRenderbuffer(),B(y.__webglDepthbuffer[ot],T,!1);else{const ft=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,lt=y.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,lt),n.framebufferRenderbuffer(n.FRAMEBUFFER,ft,n.RENDERBUFFER,lt)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),B(y.__webglDepthbuffer,T,!1);else{const ot=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,ot,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Y(T,y,z){const ot=i.get(T);y!==void 0&&Vt(ot.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),z!==void 0&&W(T)}function Lt(T){const y=T.texture,z=i.get(T),ot=i.get(y);T.addEventListener("dispose",D);const ft=T.textures,lt=T.isWebGLCubeRenderTarget===!0,Gt=ft.length>1;if(Gt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=y.version,o.memory.textures++),lt){z.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer[bt]=[];for(let Dt=0;Dt<y.mipmaps.length;Dt++)z.__webglFramebuffer[bt][Dt]=n.createFramebuffer()}else z.__webglFramebuffer[bt]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){z.__webglFramebuffer=[];for(let bt=0;bt<y.mipmaps.length;bt++)z.__webglFramebuffer[bt]=n.createFramebuffer()}else z.__webglFramebuffer=n.createFramebuffer();if(Gt)for(let bt=0,Dt=ft.length;bt<Dt;bt++){const Qt=i.get(ft[bt]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=n.createTexture(),o.memory.textures++)}if(T.samples>0&&wt(T)===!1){z.__webglMultisampledFramebuffer=n.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let bt=0;bt<ft.length;bt++){const Dt=ft[bt];z.__webglColorRenderbuffer[bt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,z.__webglColorRenderbuffer[bt]);const Qt=r.convert(Dt.format,Dt.colorSpace),C=r.convert(Dt.type),G=w(Dt.internalFormat,Qt,C,Dt.colorSpace,T.isXRRenderTarget===!0),k=it(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,k,G,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+bt,n.RENDERBUFFER,z.__webglColorRenderbuffer[bt])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=n.createRenderbuffer(),B(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,y);for(let bt=0;bt<6;bt++)if(y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)Vt(z.__webglFramebuffer[bt][Dt],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Dt);else Vt(z.__webglFramebuffer[bt],T,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);m(y)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Gt){for(let bt=0,Dt=ft.length;bt<Dt;bt++){const Qt=ft[bt],C=i.get(Qt);e.bindTexture(n.TEXTURE_2D,C.__webglTexture),Jt(n.TEXTURE_2D,Qt),Vt(z.__webglFramebuffer,T,Qt,n.COLOR_ATTACHMENT0+bt,n.TEXTURE_2D,0),m(Qt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let bt=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(bt=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(bt,ot.__webglTexture),Jt(bt,y),y.mipmaps&&y.mipmaps.length>0)for(let Dt=0;Dt<y.mipmaps.length;Dt++)Vt(z.__webglFramebuffer[Dt],T,y,n.COLOR_ATTACHMENT0,bt,Dt);else Vt(z.__webglFramebuffer,T,y,n.COLOR_ATTACHMENT0,bt,0);m(y)&&p(bt),e.unbindTexture()}T.depthBuffer&&W(T)}function tt(T){const y=T.textures;for(let z=0,ot=y.length;z<ot;z++){const ft=y[z];if(m(ft)){const lt=b(T),Gt=i.get(ft).__webglTexture;e.bindTexture(lt,Gt),p(lt),e.unbindTexture()}}}const rt=[],A=[];function Mt(T){if(T.samples>0){if(wt(T)===!1){const y=T.textures,z=T.width,ot=T.height;let ft=n.COLOR_BUFFER_BIT;const lt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Gt=i.get(T),bt=y.length>1;if(bt)for(let Dt=0;Dt<y.length;Dt++)e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Gt.__webglFramebuffer);for(let Dt=0;Dt<y.length;Dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(ft|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(ft|=n.STENCIL_BUFFER_BIT)),bt){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Gt.__webglColorRenderbuffer[Dt]);const Qt=i.get(y[Dt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Qt,0)}n.blitFramebuffer(0,0,z,ot,0,0,z,ot,ft,n.NEAREST),c===!0&&(rt.length=0,A.length=0,rt.push(n.COLOR_ATTACHMENT0+Dt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(rt.push(lt),A.push(lt),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,A)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),bt)for(let Dt=0;Dt<y.length;Dt++){e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.RENDERBUFFER,Gt.__webglColorRenderbuffer[Dt]);const Qt=i.get(y[Dt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Dt,n.TEXTURE_2D,Qt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Gt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&c){const y=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function it(T){return Math.min(s.maxSamples,T.samples)}function wt(T){const y=i.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function mt(T){const y=o.render.frame;h.get(T)!==y&&(h.set(T,y),T.update())}function Bt(T,y){const z=T.colorSpace,ot=T.format,ft=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==Ns&&z!==mi&&(le.getTransfer(z)===ge?(ot!==bn||ft!==jn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),y}function At(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(l.width=T.naturalWidth||T.width,l.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(l.width=T.displayWidth,l.height=T.displayHeight):(l.width=T.width,l.height=T.height),l}this.allocateTextureUnit=H,this.resetTextureUnits=N,this.setTexture2D=ct,this.setTexture2DArray=q,this.setTexture3D=nt,this.setTextureCube=Z,this.rebindTextures=Y,this.setupRenderTarget=Lt,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=Mt,this.setupDepthRenderbuffer=W,this.setupFrameBufferTexture=Vt,this.useMultisampledRTT=wt}function v_(n,t){function e(i,s=mi){let r;const o=le.getTransfer(s);if(i===jn)return n.UNSIGNED_BYTE;if(i===Ic)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Dc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===$h)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Zh)return n.BYTE;if(i===Kh)return n.SHORT;if(i===mr)return n.UNSIGNED_SHORT;if(i===Pc)return n.INT;if(i===Yi)return n.UNSIGNED_INT;if(i===Ln)return n.FLOAT;if(i===wr)return n.HALF_FLOAT;if(i===Jh)return n.ALPHA;if(i===jh)return n.RGB;if(i===bn)return n.RGBA;if(i===Qh)return n.LUMINANCE;if(i===tu)return n.LUMINANCE_ALPHA;if(i===ws)return n.DEPTH_COMPONENT;if(i===Ds)return n.DEPTH_STENCIL;if(i===Lc)return n.RED;if(i===Uc)return n.RED_INTEGER;if(i===eu)return n.RG;if(i===Nc)return n.RG_INTEGER;if(i===Fc)return n.RGBA_INTEGER;if(i===uo||i===fo||i===po||i===mo)if(o===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===uo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===uo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===fo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===po)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===mo)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Xa||i===Ya||i===qa||i===Za)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Xa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ya)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Za)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ka||i===$a||i===Ja)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ka||i===$a)return o===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Ja)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===ja||i===Qa||i===tc||i===ec||i===nc||i===ic||i===sc||i===rc||i===oc||i===ac||i===cc||i===lc||i===hc||i===uc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===ja)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Qa)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===tc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ec)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===nc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ic)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===sc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===rc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===oc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ac)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===cc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===hc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uc)return o===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===go||i===dc||i===fc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===go)return o===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===dc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===fc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nu||i===pc||i===mc||i===gc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===go)return r.COMPRESSED_RED_RGTC1_EXT;if(i===pc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===mc)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===gc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Is?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class M_ extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class zt extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}}const y_={type:"move"};class _a{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(l,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(y_)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new zt;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const S_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,w_=`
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

}`;class E_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new Xe,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new Qn({vertexShader:S_,fragmentShader:w_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new dt(new si(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class b_ extends Fs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const v=new E_,m=e.getContextAttributes();let p=null,b=null;const w=[],M=[],U=new It;let P=null;const D=new dn;D.viewport=new Ae;const S=new dn;S.viewport=new Ae;const _=[D,S],x=new M_;let R=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ut){let yt=w[ut];return yt===void 0&&(yt=new _a,w[ut]=yt),yt.getTargetRaySpace()},this.getControllerGrip=function(ut){let yt=w[ut];return yt===void 0&&(yt=new _a,w[ut]=yt),yt.getGripSpace()},this.getHand=function(ut){let yt=w[ut];return yt===void 0&&(yt=new _a,w[ut]=yt),yt.getHandSpace()};function H(ut){const yt=M.indexOf(ut.inputSource);if(yt===-1)return;const Vt=w[yt];Vt!==void 0&&(Vt.update(ut.inputSource,ut.frame,l||o),Vt.dispatchEvent({type:ut.type,data:ut.inputSource}))}function Q(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",Q),s.removeEventListener("inputsourceschange",ct);for(let ut=0;ut<w.length;ut++){const yt=M[ut];yt!==null&&(M[ut]=null,w[ut].disconnect(yt))}R=null,N=null,v.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,b=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ut){r=ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ut){a=ut,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(ut){l=ut},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(ut){if(s=ut,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",Q),s.addEventListener("inputsourceschange",ct),m.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){const yt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,yt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new qi(f.framebufferWidth,f.framebufferHeight,{format:bn,type:jn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let yt=null,Vt=null,B=null;m.depth&&(B=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,yt=m.stencil?Ds:ws,Vt=m.stencil?Is:Yi);const pt={colorFormat:e.RGBA8,depthFormat:B,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(pt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),b=new qi(u.textureWidth,u.textureHeight,{format:bn,type:jn,depthTexture:new xu(u.textureWidth,u.textureHeight,Vt,void 0,void 0,void 0,void 0,void 0,void 0,yt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),re.setContext(s),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function ct(ut){for(let yt=0;yt<ut.removed.length;yt++){const Vt=ut.removed[yt],B=M.indexOf(Vt);B>=0&&(M[B]=null,w[B].disconnect(Vt))}for(let yt=0;yt<ut.added.length;yt++){const Vt=ut.added[yt];let B=M.indexOf(Vt);if(B===-1){for(let W=0;W<w.length;W++)if(W>=M.length){M.push(Vt),B=W;break}else if(M[W]===null){M[W]=Vt,B=W;break}if(B===-1)break}const pt=w[B];pt&&pt.connect(Vt)}}const q=new L,nt=new L;function Z(ut,yt,Vt){q.setFromMatrixPosition(yt.matrixWorld),nt.setFromMatrixPosition(Vt.matrixWorld);const B=q.distanceTo(nt),pt=yt.projectionMatrix.elements,W=Vt.projectionMatrix.elements,Y=pt[14]/(pt[10]-1),Lt=pt[14]/(pt[10]+1),tt=(pt[9]+1)/pt[5],rt=(pt[9]-1)/pt[5],A=(pt[8]-1)/pt[0],Mt=(W[8]+1)/W[0],it=Y*A,wt=Y*Mt,mt=B/(-A+Mt),Bt=mt*-A;if(yt.matrixWorld.decompose(ut.position,ut.quaternion,ut.scale),ut.translateX(Bt),ut.translateZ(mt),ut.matrixWorld.compose(ut.position,ut.quaternion,ut.scale),ut.matrixWorldInverse.copy(ut.matrixWorld).invert(),pt[10]===-1)ut.projectionMatrix.copy(yt.projectionMatrix),ut.projectionMatrixInverse.copy(yt.projectionMatrixInverse);else{const At=Y+mt,T=Lt+mt,y=it-Bt,z=wt+(B-Bt),ot=tt*Lt/T*At,ft=rt*Lt/T*At;ut.projectionMatrix.makePerspective(y,z,ot,ft,At,T),ut.projectionMatrixInverse.copy(ut.projectionMatrix).invert()}}function St(ut,yt){yt===null?ut.matrixWorld.copy(ut.matrix):ut.matrixWorld.multiplyMatrices(yt.matrixWorld,ut.matrix),ut.matrixWorldInverse.copy(ut.matrixWorld).invert()}this.updateCamera=function(ut){if(s===null)return;let yt=ut.near,Vt=ut.far;v.texture!==null&&(v.depthNear>0&&(yt=v.depthNear),v.depthFar>0&&(Vt=v.depthFar)),x.near=S.near=D.near=yt,x.far=S.far=D.far=Vt,(R!==x.near||N!==x.far)&&(s.updateRenderState({depthNear:x.near,depthFar:x.far}),R=x.near,N=x.far),D.layers.mask=ut.layers.mask|2,S.layers.mask=ut.layers.mask|4,x.layers.mask=D.layers.mask|S.layers.mask;const B=ut.parent,pt=x.cameras;St(x,B);for(let W=0;W<pt.length;W++)St(pt[W],B);pt.length===2?Z(x,D,S):x.projectionMatrix.copy(D.projectionMatrix),Ft(ut,x,B)};function Ft(ut,yt,Vt){Vt===null?ut.matrix.copy(yt.matrixWorld):(ut.matrix.copy(Vt.matrixWorld),ut.matrix.invert(),ut.matrix.multiply(yt.matrixWorld)),ut.matrix.decompose(ut.position,ut.quaternion,ut.scale),ut.updateMatrixWorld(!0),ut.projectionMatrix.copy(yt.projectionMatrix),ut.projectionMatrixInverse.copy(yt.projectionMatrixInverse),ut.isPerspectiveCamera&&(ut.fov=gr*2*Math.atan(1/ut.projectionMatrix.elements[5]),ut.zoom=1)}this.getCamera=function(){return x},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(ut){c=ut,u!==null&&(u.fixedFoveation=ut),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ut)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(x)};let Ht=null;function Jt(ut,yt){if(h=yt.getViewerPose(l||o),g=yt,h!==null){const Vt=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let B=!1;Vt.length!==x.cameras.length&&(x.cameras.length=0,B=!0);for(let W=0;W<Vt.length;W++){const Y=Vt[W];let Lt=null;if(f!==null)Lt=f.getViewport(Y);else{const rt=d.getViewSubImage(u,Y);Lt=rt.viewport,W===0&&(t.setRenderTargetTextures(b,rt.colorTexture,u.ignoreDepthValues?void 0:rt.depthStencilTexture),t.setRenderTarget(b))}let tt=_[W];tt===void 0&&(tt=new dn,tt.layers.enable(W),tt.viewport=new Ae,_[W]=tt),tt.matrix.fromArray(Y.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(Y.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Lt.x,Lt.y,Lt.width,Lt.height),W===0&&(x.matrix.copy(tt.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale)),B===!0&&x.cameras.push(tt)}const pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){const W=d.getDepthInformation(Vt[0]);W&&W.isValid&&W.texture&&v.init(t,W,s.renderState)}}for(let Vt=0;Vt<w.length;Vt++){const B=M[Vt],pt=w[Vt];B!==null&&pt!==void 0&&pt.update(B,yt,l||o)}Ht&&Ht(ut,yt),yt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:yt}),g=null}const re=new gu;re.setAnimationLoop(Jt),this.setAnimationLoop=function(ut){Ht=ut},this.dispose=function(){}}}const Li=new An,T_=new ue;function A_(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,fu(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,b,w,M){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,M)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?c(m,p,b,w):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Qe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Qe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),w=b.envMap,M=b.envMapRotation;w&&(m.envMap.value=w,Li.copy(M),Li.x*=-1,Li.y*=-1,Li.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Li.y*=-1,Li.z*=-1),m.envMapRotation.value.setFromMatrix4(T_.makeRotationFromEuler(Li)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,b,w){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=w*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Qe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function R_(n,t,e,i){let s={},r={},o=[];const a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,w){const M=w.program;i.uniformBlockBinding(b,M)}function l(b,w){let M=s[b.id];M===void 0&&(g(b),M=h(b),s[b.id]=M,b.addEventListener("dispose",m));const U=w.program;i.updateUBOMapping(b,U);const P=t.render.frame;r[b.id]!==P&&(u(b),r[b.id]=P)}function h(b){const w=d();b.__bindingPointIndex=w;const M=n.createBuffer(),U=b.__size,P=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,U,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,w,M),M}function d(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(b){const w=s[b.id],M=b.uniforms,U=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,w);for(let P=0,D=M.length;P<D;P++){const S=Array.isArray(M[P])?M[P]:[M[P]];for(let _=0,x=S.length;_<x;_++){const R=S[_];if(f(R,P,_,U)===!0){const N=R.__offset,H=Array.isArray(R.value)?R.value:[R.value];let Q=0;for(let ct=0;ct<H.length;ct++){const q=H[ct],nt=v(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,N+Q,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,Q),Q+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,w,M,U){const P=b.value,D=w+"_"+M;if(U[D]===void 0)return typeof P=="number"||typeof P=="boolean"?U[D]=P:U[D]=P.clone(),!0;{const S=U[D];if(typeof P=="number"||typeof P=="boolean"){if(S!==P)return U[D]=P,!0}else if(S.equals(P)===!1)return S.copy(P),!0}return!1}function g(b){const w=b.uniforms;let M=0;const U=16;for(let D=0,S=w.length;D<S;D++){const _=Array.isArray(w[D])?w[D]:[w[D]];for(let x=0,R=_.length;x<R;x++){const N=_[x],H=Array.isArray(N.value)?N.value:[N.value];for(let Q=0,ct=H.length;Q<ct;Q++){const q=H[Q],nt=v(q),Z=M%U,St=Z%nt.boundary,Ft=Z+St;M+=St,Ft!==0&&U-Ft<nt.storage&&(M+=U-Ft),N.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=M,M+=nt.storage}}}const P=M%U;return P>0&&(M+=U-P),b.__size=M,b.__cache={},this}function v(b){const w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){const w=b.target;w.removeEventListener("dispose",m);const M=o.indexOf(w.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(s[w.id]),delete s[w.id],delete r[w.id]}function p(){for(const b in s)n.deleteBuffer(s[b]);o=[],s={},r={}}return{bind:c,update:l,dispose:p}}class C_{constructor(t={}){const{canvas:e=gf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=o;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ce,this.toneMapping=yi,this.toneMappingExposure=1;const M=this;let U=!1,P=0,D=0,S=null,_=-1,x=null;const R=new Ae,N=new Ae;let H=null;const Q=new Wt(0);let ct=0,q=e.width,nt=e.height,Z=1,St=null,Ft=null;const Ht=new Ae(0,0,q,nt),Jt=new Ae(0,0,q,nt);let re=!1;const ut=new zc;let yt=!1,Vt=!1;const B=new ue,pt=new ue,W=new L,Y=new Ae,Lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let tt=!1;function rt(){return S===null?Z:1}let A=i;function Mt(E,F){return e.getContext(E,F)}try{const E={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Cc}`),e.addEventListener("webglcontextlost",et,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),A===null){const F="webgl2";if(A=Mt(F,E),A===null)throw Mt(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let it,wt,mt,Bt,At,T,y,z,ot,ft,lt,Gt,bt,Dt,Qt,C,G,k,K,j,Et,xt,Pt,I;function vt(){it=new Um(A),it.init(),xt=new v_(A,it),wt=new Rm(A,it,t,xt),mt=new g_(A,it),wt.reverseDepthBuffer&&u&&mt.buffers.depth.setReversed(!0),Bt=new Om(A),At=new e_,T=new x_(A,it,mt,At,wt,xt,Bt),y=new Pm(M),z=new Lm(M),ot=new Vf(A),Pt=new Tm(A,ot),ft=new Nm(A,ot,Bt,Pt),lt=new Bm(A,ft,ot,Bt),K=new zm(A,wt,T),C=new Cm(At),Gt=new t_(M,y,z,it,wt,Pt,C),bt=new A_(M,At),Dt=new i_,Qt=new l_(it),k=new bm(M,y,z,mt,lt,f,c),G=new p_(M,lt,wt),I=new R_(A,Bt,wt,mt),j=new Am(A,it,Bt),Et=new Fm(A,it,Bt),Bt.programs=Gt.programs,M.capabilities=wt,M.extensions=it,M.properties=At,M.renderLists=Dt,M.shadowMap=G,M.state=mt,M.info=Bt}vt();const X=new b_(M,A);this.xr=X,this.getContext=function(){return A},this.getContextAttributes=function(){return A.getContextAttributes()},this.forceContextLoss=function(){const E=it.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=it.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Z},this.setPixelRatio=function(E){E!==void 0&&(Z=E,this.setSize(q,nt,!1))},this.getSize=function(E){return E.set(q,nt)},this.setSize=function(E,F,$=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=E,nt=F,e.width=Math.floor(E*Z),e.height=Math.floor(F*Z),$===!0&&(e.style.width=E+"px",e.style.height=F+"px"),this.setViewport(0,0,E,F)},this.getDrawingBufferSize=function(E){return E.set(q*Z,nt*Z).floor()},this.setDrawingBufferSize=function(E,F,$){q=E,nt=F,Z=$,e.width=Math.floor(E*$),e.height=Math.floor(F*$),this.setViewport(0,0,E,F)},this.getCurrentViewport=function(E){return E.copy(R)},this.getViewport=function(E){return E.copy(Ht)},this.setViewport=function(E,F,$,J){E.isVector4?Ht.set(E.x,E.y,E.z,E.w):Ht.set(E,F,$,J),mt.viewport(R.copy(Ht).multiplyScalar(Z).round())},this.getScissor=function(E){return E.copy(Jt)},this.setScissor=function(E,F,$,J){E.isVector4?Jt.set(E.x,E.y,E.z,E.w):Jt.set(E,F,$,J),mt.scissor(N.copy(Jt).multiplyScalar(Z).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(E){mt.setScissorTest(re=E)},this.setOpaqueSort=function(E){St=E},this.setTransparentSort=function(E){Ft=E},this.getClearColor=function(E){return E.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor.apply(k,arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha.apply(k,arguments)},this.clear=function(E=!0,F=!0,$=!0){let J=0;if(E){let O=!1;if(S!==null){const Tt=S.texture.format;O=Tt===Fc||Tt===Nc||Tt===Uc}if(O){const Tt=S.texture.type,Ot=Tt===jn||Tt===Yi||Tt===mr||Tt===Is||Tt===Ic||Tt===Dc,Xt=k.getClearColor(),Yt=k.getClearAlpha(),te=Xt.r,ee=Xt.g,qt=Xt.b;Ot?(g[0]=te,g[1]=ee,g[2]=qt,g[3]=Yt,A.clearBufferuiv(A.COLOR,0,g)):(v[0]=te,v[1]=ee,v[2]=qt,v[3]=Yt,A.clearBufferiv(A.COLOR,0,v))}else J|=A.COLOR_BUFFER_BIT}F&&(J|=A.DEPTH_BUFFER_BIT),$&&(J|=A.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),A.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",et,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Dt.dispose(),Qt.dispose(),At.dispose(),y.dispose(),z.dispose(),lt.dispose(),Pt.dispose(),I.dispose(),Gt.dispose(),X.dispose(),X.removeEventListener("sessionstart",se),X.removeEventListener("sessionend",de),Ie.stop()};function et(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;const E=Bt.autoReset,F=G.enabled,$=G.autoUpdate,J=G.needsUpdate,O=G.type;vt(),Bt.autoReset=E,G.enabled=F,G.autoUpdate=$,G.needsUpdate=J,G.type=O}function Rt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function jt(E){const F=E.target;F.removeEventListener("dispose",jt),ae(F)}function ae(E){Pe(E),At.remove(E)}function Pe(E){const F=At.get(E).programs;F!==void 0&&(F.forEach(function($){Gt.releaseProgram($)}),E.isShaderMaterial&&Gt.releaseShaderCache(E))}this.renderBufferDirect=function(E,F,$,J,O,Tt){F===null&&(F=Lt);const Ot=O.isMesh&&O.matrixWorld.determinant()<0,Xt=ud(E,F,$,J,O);mt.setMaterial(J,Ot);let Yt=$.index,te=1;if(J.wireframe===!0){if(Yt=ft.getWireframeAttribute($),Yt===void 0)return;te=2}const ee=$.drawRange,qt=$.attributes.position;let he=ee.start*te,ve=(ee.start+ee.count)*te;Tt!==null&&(he=Math.max(he,Tt.start*te),ve=Math.min(ve,(Tt.start+Tt.count)*te)),Yt!==null?(he=Math.max(he,0),ve=Math.min(ve,Yt.count)):qt!=null&&(he=Math.max(he,0),ve=Math.min(ve,qt.count));const ye=ve-he;if(ye<0||ye===1/0)return;Pt.setup(O,J,Xt,$,Yt);let en,fe=j;if(Yt!==null&&(en=ot.get(Yt),fe=Et,fe.setIndex(en)),O.isMesh)J.wireframe===!0?(mt.setLineWidth(J.wireframeLinewidth*rt()),fe.setMode(A.LINES)):fe.setMode(A.TRIANGLES);else if(O.isLine){let Zt=J.linewidth;Zt===void 0&&(Zt=1),mt.setLineWidth(Zt*rt()),O.isLineSegments?fe.setMode(A.LINES):O.isLineLoop?fe.setMode(A.LINE_LOOP):fe.setMode(A.LINE_STRIP)}else O.isPoints?fe.setMode(A.POINTS):O.isSprite&&fe.setMode(A.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)fe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(it.get("WEBGL_multi_draw"))fe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Zt=O._multiDrawStarts,On=O._multiDrawCounts,pe=O._multiDrawCount,xn=Yt?ot.get(Yt).bytesPerElement:1,ts=At.get(J).currentProgram.getUniforms();for(let cn=0;cn<pe;cn++)ts.setValue(A,"_gl_DrawID",cn),fe.render(Zt[cn]/xn,On[cn])}else if(O.isInstancedMesh)fe.renderInstances(he,ye,O.count);else if($.isInstancedBufferGeometry){const Zt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,On=Math.min($.instanceCount,Zt);fe.renderInstances(he,ye,On)}else fe.render(he,ye)};function oe(E,F,$){E.transparent===!0&&E.side===Ve&&E.forceSinglePass===!1?(E.side=Qe,E.needsUpdate=!0,Pr(E,F,$),E.side=Ei,E.needsUpdate=!0,Pr(E,F,$),E.side=Ve):Pr(E,F,$)}this.compile=function(E,F,$=null){$===null&&($=E),p=Qt.get($),p.init(F),w.push(p),$.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==$&&E.traverseVisible(function(O){O.isLight&&O.layers.test(F.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const J=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const Tt=O.material;if(Tt)if(Array.isArray(Tt))for(let Ot=0;Ot<Tt.length;Ot++){const Xt=Tt[Ot];oe(Xt,$,O),J.add(Xt)}else oe(Tt,$,O),J.add(Tt)}),w.pop(),p=null,J},this.compileAsync=function(E,F,$=null){const J=this.compile(E,F,$);return new Promise(O=>{function Tt(){if(J.forEach(function(Ot){At.get(Ot).currentProgram.isReady()&&J.delete(Ot)}),J.size===0){O(E);return}setTimeout(Tt,10)}it.get("KHR_parallel_shader_compile")!==null?Tt():setTimeout(Tt,10)})};let Be=null;function mn(E){Be&&Be(E)}function se(){Ie.stop()}function de(){Ie.start()}const Ie=new gu;Ie.setAnimationLoop(mn),typeof self<"u"&&Ie.setContext(self),this.setAnimationLoop=function(E){Be=E,X.setAnimationLoop(E),E===null?Ie.stop():Ie.start()},X.addEventListener("sessionstart",se),X.addEventListener("sessionend",de),this.render=function(E,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(F),F=X.getCamera()),E.isScene===!0&&E.onBeforeRender(M,E,F,S),p=Qt.get(E,w.length),p.init(F),w.push(p),pt.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ut.setFromProjectionMatrix(pt),Vt=this.localClippingEnabled,yt=C.init(this.clippingPlanes,Vt),m=Dt.get(E,b.length),m.init(),b.push(m),X.enabled===!0&&X.isPresenting===!0){const Tt=M.xr.getDepthSensingMesh();Tt!==null&&an(Tt,F,-1/0,M.sortObjects)}an(E,F,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(St,Ft),tt=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,tt&&k.addToRenderList(m,E),this.info.render.frame++,yt===!0&&C.beginShadows();const $=p.state.shadowsArray;G.render($,E,F),yt===!0&&C.endShadows(),this.info.autoReset===!0&&this.info.reset();const J=m.opaque,O=m.transmissive;if(p.setupLights(),F.isArrayCamera){const Tt=F.cameras;if(O.length>0)for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){const Yt=Tt[Ot];cl(J,O,E,Yt)}tt&&k.render(E);for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++){const Yt=Tt[Ot];al(m,E,Yt,Yt.viewport)}}else O.length>0&&cl(J,O,E,F),tt&&k.render(E),al(m,E,F);S!==null&&(T.updateMultisampleRenderTarget(S),T.updateRenderTargetMipmap(S)),E.isScene===!0&&E.onAfterRender(M,E,F),Pt.resetDefaultState(),_=-1,x=null,w.pop(),w.length>0?(p=w[w.length-1],yt===!0&&C.setGlobalState(M.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function an(E,F,$,J){if(E.visible===!1)return;if(E.layers.test(F.layers)){if(E.isGroup)$=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(F);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||ut.intersectsSprite(E)){J&&Y.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pt);const Ot=lt.update(E),Xt=E.material;Xt.visible&&m.push(E,Ot,Xt,$,Y.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||ut.intersectsObject(E))){const Ot=lt.update(E),Xt=E.material;if(J&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Y.copy(E.boundingSphere.center)):(Ot.boundingSphere===null&&Ot.computeBoundingSphere(),Y.copy(Ot.boundingSphere.center)),Y.applyMatrix4(E.matrixWorld).applyMatrix4(pt)),Array.isArray(Xt)){const Yt=Ot.groups;for(let te=0,ee=Yt.length;te<ee;te++){const qt=Yt[te],he=Xt[qt.materialIndex];he&&he.visible&&m.push(E,Ot,he,$,Y.z,qt)}}else Xt.visible&&m.push(E,Ot,Xt,$,Y.z,null)}}const Tt=E.children;for(let Ot=0,Xt=Tt.length;Ot<Xt;Ot++)an(Tt[Ot],F,$,J)}function al(E,F,$,J){const O=E.opaque,Tt=E.transmissive,Ot=E.transparent;p.setupLightsView($),yt===!0&&C.setGlobalState(M.clippingPlanes,$),J&&mt.viewport(R.copy(J)),O.length>0&&Cr(O,F,$),Tt.length>0&&Cr(Tt,F,$),Ot.length>0&&Cr(Ot,F,$),mt.buffers.depth.setTest(!0),mt.buffers.depth.setMask(!0),mt.buffers.color.setMask(!0),mt.setPolygonOffset(!1)}function cl(E,F,$,J){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[J.id]===void 0&&(p.state.transmissionRenderTarget[J.id]=new qi(1,1,{generateMipmaps:!0,type:it.has("EXT_color_buffer_half_float")||it.has("EXT_color_buffer_float")?wr:jn,minFilter:Gi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));const Tt=p.state.transmissionRenderTarget[J.id],Ot=J.viewport||R;Tt.setSize(Ot.z,Ot.w);const Xt=M.getRenderTarget();M.setRenderTarget(Tt),M.getClearColor(Q),ct=M.getClearAlpha(),ct<1&&M.setClearColor(16777215,.5),M.clear(),tt&&k.render($);const Yt=M.toneMapping;M.toneMapping=yi;const te=J.viewport;if(J.viewport!==void 0&&(J.viewport=void 0),p.setupLightsView(J),yt===!0&&C.setGlobalState(M.clippingPlanes,J),Cr(E,$,J),T.updateMultisampleRenderTarget(Tt),T.updateRenderTargetMipmap(Tt),it.has("WEBGL_multisampled_render_to_texture")===!1){let ee=!1;for(let qt=0,he=F.length;qt<he;qt++){const ve=F[qt],ye=ve.object,en=ve.geometry,fe=ve.material,Zt=ve.group;if(fe.side===Ve&&ye.layers.test(J.layers)){const On=fe.side;fe.side=Qe,fe.needsUpdate=!0,ll(ye,$,J,en,fe,Zt),fe.side=On,fe.needsUpdate=!0,ee=!0}}ee===!0&&(T.updateMultisampleRenderTarget(Tt),T.updateRenderTargetMipmap(Tt))}M.setRenderTarget(Xt),M.setClearColor(Q,ct),te!==void 0&&(J.viewport=te),M.toneMapping=Yt}function Cr(E,F,$){const J=F.isScene===!0?F.overrideMaterial:null;for(let O=0,Tt=E.length;O<Tt;O++){const Ot=E[O],Xt=Ot.object,Yt=Ot.geometry,te=J===null?Ot.material:J,ee=Ot.group;Xt.layers.test($.layers)&&ll(Xt,F,$,Yt,te,ee)}}function ll(E,F,$,J,O,Tt){E.onBeforeRender(M,F,$,J,O,Tt),E.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(M,F,$,J,E,Tt),O.transparent===!0&&O.side===Ve&&O.forceSinglePass===!1?(O.side=Qe,O.needsUpdate=!0,M.renderBufferDirect($,F,J,O,E,Tt),O.side=Ei,O.needsUpdate=!0,M.renderBufferDirect($,F,J,O,E,Tt),O.side=Ve):M.renderBufferDirect($,F,J,O,E,Tt),E.onAfterRender(M,F,$,J,O,Tt)}function Pr(E,F,$){F.isScene!==!0&&(F=Lt);const J=At.get(E),O=p.state.lights,Tt=p.state.shadowsArray,Ot=O.state.version,Xt=Gt.getParameters(E,O.state,Tt,F,$),Yt=Gt.getProgramCacheKey(Xt);let te=J.programs;J.environment=E.isMeshStandardMaterial?F.environment:null,J.fog=F.fog,J.envMap=(E.isMeshStandardMaterial?z:y).get(E.envMap||J.environment),J.envMapRotation=J.environment!==null&&E.envMap===null?F.environmentRotation:E.envMapRotation,te===void 0&&(E.addEventListener("dispose",jt),te=new Map,J.programs=te);let ee=te.get(Yt);if(ee!==void 0){if(J.currentProgram===ee&&J.lightsStateVersion===Ot)return ul(E,Xt),ee}else Xt.uniforms=Gt.getUniforms(E),E.onBeforeCompile(Xt,M),ee=Gt.acquireProgram(Xt,Yt),te.set(Yt,ee),J.uniforms=Xt.uniforms;const qt=J.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(qt.clippingPlanes=C.uniform),ul(E,Xt),J.needsLights=fd(E),J.lightsStateVersion=Ot,J.needsLights&&(qt.ambientLightColor.value=O.state.ambient,qt.lightProbe.value=O.state.probe,qt.directionalLights.value=O.state.directional,qt.directionalLightShadows.value=O.state.directionalShadow,qt.spotLights.value=O.state.spot,qt.spotLightShadows.value=O.state.spotShadow,qt.rectAreaLights.value=O.state.rectArea,qt.ltc_1.value=O.state.rectAreaLTC1,qt.ltc_2.value=O.state.rectAreaLTC2,qt.pointLights.value=O.state.point,qt.pointLightShadows.value=O.state.pointShadow,qt.hemisphereLights.value=O.state.hemi,qt.directionalShadowMap.value=O.state.directionalShadowMap,qt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,qt.spotShadowMap.value=O.state.spotShadowMap,qt.spotLightMatrix.value=O.state.spotLightMatrix,qt.spotLightMap.value=O.state.spotLightMap,qt.pointShadowMap.value=O.state.pointShadowMap,qt.pointShadowMatrix.value=O.state.pointShadowMatrix),J.currentProgram=ee,J.uniformsList=null,ee}function hl(E){if(E.uniformsList===null){const F=E.currentProgram.getUniforms();E.uniformsList=_o.seqWithValue(F.seq,E.uniforms)}return E.uniformsList}function ul(E,F){const $=At.get(E);$.outputColorSpace=F.outputColorSpace,$.batching=F.batching,$.batchingColor=F.batchingColor,$.instancing=F.instancing,$.instancingColor=F.instancingColor,$.instancingMorph=F.instancingMorph,$.skinning=F.skinning,$.morphTargets=F.morphTargets,$.morphNormals=F.morphNormals,$.morphColors=F.morphColors,$.morphTargetsCount=F.morphTargetsCount,$.numClippingPlanes=F.numClippingPlanes,$.numIntersection=F.numClipIntersection,$.vertexAlphas=F.vertexAlphas,$.vertexTangents=F.vertexTangents,$.toneMapping=F.toneMapping}function ud(E,F,$,J,O){F.isScene!==!0&&(F=Lt),T.resetTextureUnits();const Tt=F.fog,Ot=J.isMeshStandardMaterial?F.environment:null,Xt=S===null?M.outputColorSpace:S.isXRRenderTarget===!0?S.texture.colorSpace:Ns,Yt=(J.isMeshStandardMaterial?z:y).get(J.envMap||Ot),te=J.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,ee=!!$.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),qt=!!$.morphAttributes.position,he=!!$.morphAttributes.normal,ve=!!$.morphAttributes.color;let ye=yi;J.toneMapped&&(S===null||S.isXRRenderTarget===!0)&&(ye=M.toneMapping);const en=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,fe=en!==void 0?en.length:0,Zt=At.get(J),On=p.state.lights;if(yt===!0&&(Vt===!0||E!==x)){const gn=E===x&&J.id===_;C.setState(J,E,gn)}let pe=!1;J.version===Zt.__version?(Zt.needsLights&&Zt.lightsStateVersion!==On.state.version||Zt.outputColorSpace!==Xt||O.isBatchedMesh&&Zt.batching===!1||!O.isBatchedMesh&&Zt.batching===!0||O.isBatchedMesh&&Zt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Zt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Zt.instancing===!1||!O.isInstancedMesh&&Zt.instancing===!0||O.isSkinnedMesh&&Zt.skinning===!1||!O.isSkinnedMesh&&Zt.skinning===!0||O.isInstancedMesh&&Zt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Zt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Zt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Zt.instancingMorph===!1&&O.morphTexture!==null||Zt.envMap!==Yt||J.fog===!0&&Zt.fog!==Tt||Zt.numClippingPlanes!==void 0&&(Zt.numClippingPlanes!==C.numPlanes||Zt.numIntersection!==C.numIntersection)||Zt.vertexAlphas!==te||Zt.vertexTangents!==ee||Zt.morphTargets!==qt||Zt.morphNormals!==he||Zt.morphColors!==ve||Zt.toneMapping!==ye||Zt.morphTargetsCount!==fe)&&(pe=!0):(pe=!0,Zt.__version=J.version);let xn=Zt.currentProgram;pe===!0&&(xn=Pr(J,F,O));let ts=!1,cn=!1,ks=!1;const Se=xn.getUniforms(),Rn=Zt.uniforms;if(mt.useProgram(xn.program)&&(ts=!0,cn=!0,ks=!0),J.id!==_&&(_=J.id,cn=!0),ts||x!==E){mt.buffers.depth.getReversed()?(B.copy(E.projectionMatrix),xf(B),vf(B),Se.setValue(A,"projectionMatrix",B)):Se.setValue(A,"projectionMatrix",E.projectionMatrix),Se.setValue(A,"viewMatrix",E.matrixWorldInverse);const oi=Se.map.cameraPosition;oi!==void 0&&oi.setValue(A,W.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&Se.setValue(A,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&Se.setValue(A,"isOrthographic",E.isOrthographicCamera===!0),x!==E&&(x=E,cn=!0,ks=!0)}if(O.isSkinnedMesh){Se.setOptional(A,O,"bindMatrix"),Se.setOptional(A,O,"bindMatrixInverse");const gn=O.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),Se.setValue(A,"boneTexture",gn.boneTexture,T))}O.isBatchedMesh&&(Se.setOptional(A,O,"batchingTexture"),Se.setValue(A,"batchingTexture",O._matricesTexture,T),Se.setOptional(A,O,"batchingIdTexture"),Se.setValue(A,"batchingIdTexture",O._indirectTexture,T),Se.setOptional(A,O,"batchingColorTexture"),O._colorsTexture!==null&&Se.setValue(A,"batchingColorTexture",O._colorsTexture,T));const Hs=$.morphAttributes;if((Hs.position!==void 0||Hs.normal!==void 0||Hs.color!==void 0)&&K.update(O,$,xn),(cn||Zt.receiveShadow!==O.receiveShadow)&&(Zt.receiveShadow=O.receiveShadow,Se.setValue(A,"receiveShadow",O.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(Rn.envMap.value=Yt,Rn.flipEnvMap.value=Yt.isCubeTexture&&Yt.isRenderTargetTexture===!1?-1:1),J.isMeshStandardMaterial&&J.envMap===null&&F.environment!==null&&(Rn.envMapIntensity.value=F.environmentIntensity),cn&&(Se.setValue(A,"toneMappingExposure",M.toneMappingExposure),Zt.needsLights&&dd(Rn,ks),Tt&&J.fog===!0&&bt.refreshFogUniforms(Rn,Tt),bt.refreshMaterialUniforms(Rn,J,Z,nt,p.state.transmissionRenderTarget[E.id]),_o.upload(A,hl(Zt),Rn,T)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(_o.upload(A,hl(Zt),Rn,T),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&Se.setValue(A,"center",O.center),Se.setValue(A,"modelViewMatrix",O.modelViewMatrix),Se.setValue(A,"normalMatrix",O.normalMatrix),Se.setValue(A,"modelMatrix",O.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){const gn=J.uniformsGroups;for(let oi=0,ai=gn.length;oi<ai;oi++){const dl=gn[oi];I.update(dl,xn),I.bind(dl,xn)}}return xn}function dd(E,F){E.ambientLightColor.needsUpdate=F,E.lightProbe.needsUpdate=F,E.directionalLights.needsUpdate=F,E.directionalLightShadows.needsUpdate=F,E.pointLights.needsUpdate=F,E.pointLightShadows.needsUpdate=F,E.spotLights.needsUpdate=F,E.spotLightShadows.needsUpdate=F,E.rectAreaLights.needsUpdate=F,E.hemisphereLights.needsUpdate=F}function fd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return S},this.setRenderTargetTextures=function(E,F,$){At.get(E.texture).__webglTexture=F,At.get(E.depthTexture).__webglTexture=$;const J=At.get(E);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=$===void 0,J.__autoAllocateDepthBuffer||it.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,F){const $=At.get(E);$.__webglFramebuffer=F,$.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(E,F=0,$=0){S=E,P=F,D=$;let J=!0,O=null,Tt=!1,Ot=!1;if(E){const Yt=At.get(E);if(Yt.__useDefaultFramebuffer!==void 0)mt.bindFramebuffer(A.FRAMEBUFFER,null),J=!1;else if(Yt.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(Yt.__hasExternalTextures)T.rebindTextures(E,At.get(E.texture).__webglTexture,At.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const qt=E.depthTexture;if(Yt.__boundDepthTexture!==qt){if(qt!==null&&At.has(qt)&&(E.width!==qt.image.width||E.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const te=E.texture;(te.isData3DTexture||te.isDataArrayTexture||te.isCompressedArrayTexture)&&(Ot=!0);const ee=At.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ee[F])?O=ee[F][$]:O=ee[F],Tt=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?O=At.get(E).__webglMultisampledFramebuffer:Array.isArray(ee)?O=ee[$]:O=ee,R.copy(E.viewport),N.copy(E.scissor),H=E.scissorTest}else R.copy(Ht).multiplyScalar(Z).floor(),N.copy(Jt).multiplyScalar(Z).floor(),H=re;if(mt.bindFramebuffer(A.FRAMEBUFFER,O)&&J&&mt.drawBuffers(E,O),mt.viewport(R),mt.scissor(N),mt.setScissorTest(H),Tt){const Yt=At.get(E.texture);A.framebufferTexture2D(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,A.TEXTURE_CUBE_MAP_POSITIVE_X+F,Yt.__webglTexture,$)}else if(Ot){const Yt=At.get(E.texture),te=F||0;A.framebufferTextureLayer(A.FRAMEBUFFER,A.COLOR_ATTACHMENT0,Yt.__webglTexture,$||0,te)}_=-1},this.readRenderTargetPixels=function(E,F,$,J,O,Tt,Ot){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Xt=At.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Xt=Xt[Ot]),Xt){mt.bindFramebuffer(A.FRAMEBUFFER,Xt);try{const Yt=E.texture,te=Yt.format,ee=Yt.type;if(!wt.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(ee)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=E.width-J&&$>=0&&$<=E.height-O&&A.readPixels(F,$,J,O,xt.convert(te),xt.convert(ee),Tt)}finally{const Yt=S!==null?At.get(S).__webglFramebuffer:null;mt.bindFramebuffer(A.FRAMEBUFFER,Yt)}}},this.readRenderTargetPixelsAsync=async function(E,F,$,J,O,Tt,Ot){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Xt=At.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Ot!==void 0&&(Xt=Xt[Ot]),Xt){const Yt=E.texture,te=Yt.format,ee=Yt.type;if(!wt.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(ee))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(F>=0&&F<=E.width-J&&$>=0&&$<=E.height-O){mt.bindFramebuffer(A.FRAMEBUFFER,Xt);const qt=A.createBuffer();A.bindBuffer(A.PIXEL_PACK_BUFFER,qt),A.bufferData(A.PIXEL_PACK_BUFFER,Tt.byteLength,A.STREAM_READ),A.readPixels(F,$,J,O,xt.convert(te),xt.convert(ee),0);const he=S!==null?At.get(S).__webglFramebuffer:null;mt.bindFramebuffer(A.FRAMEBUFFER,he);const ve=A.fenceSync(A.SYNC_GPU_COMMANDS_COMPLETE,0);return A.flush(),await _f(A,ve,4),A.bindBuffer(A.PIXEL_PACK_BUFFER,qt),A.getBufferSubData(A.PIXEL_PACK_BUFFER,0,Tt),A.deleteBuffer(qt),A.deleteSync(ve),Tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,F=null,$=0){E.isTexture!==!0&&(tr("WebGLRenderer: copyFramebufferToTexture function signature has changed."),F=arguments[0]||null,E=arguments[1]);const J=Math.pow(2,-$),O=Math.floor(E.image.width*J),Tt=Math.floor(E.image.height*J),Ot=F!==null?F.x:0,Xt=F!==null?F.y:0;T.setTexture2D(E,0),A.copyTexSubImage2D(A.TEXTURE_2D,$,0,0,Ot,Xt,O,Tt),mt.unbindTexture()},this.copyTextureToTexture=function(E,F,$=null,J=null,O=0){E.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture function signature has changed."),J=arguments[0]||null,E=arguments[1],F=arguments[2],O=arguments[3]||0,$=null);let Tt,Ot,Xt,Yt,te,ee,qt,he,ve;const ye=E.isCompressedTexture?E.mipmaps[O]:E.image;$!==null?(Tt=$.max.x-$.min.x,Ot=$.max.y-$.min.y,Xt=$.isBox3?$.max.z-$.min.z:1,Yt=$.min.x,te=$.min.y,ee=$.isBox3?$.min.z:0):(Tt=ye.width,Ot=ye.height,Xt=ye.depth||1,Yt=0,te=0,ee=0),J!==null?(qt=J.x,he=J.y,ve=J.z):(qt=0,he=0,ve=0);const en=xt.convert(F.format),fe=xt.convert(F.type);let Zt;F.isData3DTexture?(T.setTexture3D(F,0),Zt=A.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(T.setTexture2DArray(F,0),Zt=A.TEXTURE_2D_ARRAY):(T.setTexture2D(F,0),Zt=A.TEXTURE_2D),A.pixelStorei(A.UNPACK_FLIP_Y_WEBGL,F.flipY),A.pixelStorei(A.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),A.pixelStorei(A.UNPACK_ALIGNMENT,F.unpackAlignment);const On=A.getParameter(A.UNPACK_ROW_LENGTH),pe=A.getParameter(A.UNPACK_IMAGE_HEIGHT),xn=A.getParameter(A.UNPACK_SKIP_PIXELS),ts=A.getParameter(A.UNPACK_SKIP_ROWS),cn=A.getParameter(A.UNPACK_SKIP_IMAGES);A.pixelStorei(A.UNPACK_ROW_LENGTH,ye.width),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,ye.height),A.pixelStorei(A.UNPACK_SKIP_PIXELS,Yt),A.pixelStorei(A.UNPACK_SKIP_ROWS,te),A.pixelStorei(A.UNPACK_SKIP_IMAGES,ee);const ks=E.isDataArrayTexture||E.isData3DTexture,Se=F.isDataArrayTexture||F.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Rn=At.get(E),Hs=At.get(F),gn=At.get(Rn.__renderTarget),oi=At.get(Hs.__renderTarget);mt.bindFramebuffer(A.READ_FRAMEBUFFER,gn.__webglFramebuffer),mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,oi.__webglFramebuffer);for(let ai=0;ai<Xt;ai++)ks&&A.framebufferTextureLayer(A.READ_FRAMEBUFFER,A.COLOR_ATTACHMENT0,At.get(E).__webglTexture,O,ee+ai),E.isDepthTexture?(Se&&A.framebufferTextureLayer(A.DRAW_FRAMEBUFFER,A.COLOR_ATTACHMENT0,At.get(F).__webglTexture,O,ve+ai),A.blitFramebuffer(Yt,te,Tt,Ot,qt,he,Tt,Ot,A.DEPTH_BUFFER_BIT,A.NEAREST)):Se?A.copyTexSubImage3D(Zt,O,qt,he,ve+ai,Yt,te,Tt,Ot):A.copyTexSubImage2D(Zt,O,qt,he,ve+ai,Yt,te,Tt,Ot);mt.bindFramebuffer(A.READ_FRAMEBUFFER,null),mt.bindFramebuffer(A.DRAW_FRAMEBUFFER,null)}else Se?E.isDataTexture||E.isData3DTexture?A.texSubImage3D(Zt,O,qt,he,ve,Tt,Ot,Xt,en,fe,ye.data):F.isCompressedArrayTexture?A.compressedTexSubImage3D(Zt,O,qt,he,ve,Tt,Ot,Xt,en,ye.data):A.texSubImage3D(Zt,O,qt,he,ve,Tt,Ot,Xt,en,fe,ye):E.isDataTexture?A.texSubImage2D(A.TEXTURE_2D,O,qt,he,Tt,Ot,en,fe,ye.data):E.isCompressedTexture?A.compressedTexSubImage2D(A.TEXTURE_2D,O,qt,he,ye.width,ye.height,en,ye.data):A.texSubImage2D(A.TEXTURE_2D,O,qt,he,Tt,Ot,en,fe,ye);A.pixelStorei(A.UNPACK_ROW_LENGTH,On),A.pixelStorei(A.UNPACK_IMAGE_HEIGHT,pe),A.pixelStorei(A.UNPACK_SKIP_PIXELS,xn),A.pixelStorei(A.UNPACK_SKIP_ROWS,ts),A.pixelStorei(A.UNPACK_SKIP_IMAGES,cn),O===0&&F.generateMipmaps&&A.generateMipmap(Zt),mt.unbindTexture()},this.copyTextureToTexture3D=function(E,F,$=null,J=null,O=0){return E.isTexture!==!0&&(tr("WebGLRenderer: copyTextureToTexture3D function signature has changed."),$=arguments[0]||null,J=arguments[1]||null,E=arguments[2],F=arguments[3],O=arguments[4]||0),tr('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,F,$,J,O)},this.initRenderTarget=function(E){At.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),mt.unbindTexture()},this.resetState=function(){P=0,D=0,S=null,mt.reset(),Pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return qn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}}class kc{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new Wt(t),this.density=e}clone(){return new kc(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class P_ extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new An,this.environmentIntensity=1,this.environmentRotation=new An,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class I_ extends Xe{constructor(t=null,e=1,i=1,s,r,o,a,c,l=pn,h=pn,d,u){super(null,o,a,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class uh extends We{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const ms=new ue,dh=new ue,jr=[],fh=new ii,D_=new ue,Ys=new dt,qs=new Ji;class _i extends dt{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new uh(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,D_)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ii),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ms),fh.copy(t.boundingBox).applyMatrix4(ms),this.boundingBox.union(fh)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ji),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,ms),qs.copy(t.boundingSphere).applyMatrix4(ms),this.boundingSphere.union(qs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,o=t*r+1;for(let a=0;a<i.length;a++)i[a]=s[o+a]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(Ys.geometry=this.geometry,Ys.material=this.material,Ys.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),qs.copy(this.boundingSphere),qs.applyMatrix4(i),t.ray.intersectsSphere(qs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,ms),dh.multiplyMatrices(i,ms),Ys.matrixWorld=dh,Ys.raycast(t,jr);for(let o=0,a=jr.length;o<a;o++){const c=jr[o];c.instanceId=r,c.object=this,e.push(c)}jr.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new uh(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new I_(new Float32Array(s*this.count),s,this.count,Lc,Ln));const r=this.morphTexture.source.data.data;let o=0;for(let l=0;l<i.length;l++)o+=i[l];const a=this.geometry.morphTargetsRelative?1:1-o,c=s*t;r[c]=a,r.set(i,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class L_ extends ji{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}class U_ extends ji{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Wt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const ph=new ue,xc=new cu,Qr=new Ji,to=new L;class N_ extends Ee{constructor(t=new ze,e=new U_){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere),Qr.applyMatrix4(s),Qr.radius+=r,t.ray.intersectsSphere(Qr)===!1)return;ph.copy(s).invert(),xc.copy(t.ray).applyMatrix4(ph);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,o.start),f=Math.min(l.count,o.start+o.count);for(let g=u,v=f;g<v;g++){const m=l.getX(g);to.fromBufferAttribute(d,m),mh(to,m,c,s,t,e,this)}}else{const u=Math.max(0,o.start),f=Math.min(d.count,o.start+o.count);for(let g=u,v=f;g<v;g++)to.fromBufferAttribute(d,g),mh(to,g,c,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function mh(n,t,e,i,s,r,o){const a=xc.distanceSqToPoint(n);if(a<e){const c=new L;xc.closestPointToPoint(n,c),c.applyMatrix4(i);const l=s.ray.origin.distanceTo(c);if(l<s.near||l>s.far)return;r.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class ri extends Xe{constructor(t,e,i,s,r,o,a,c,l){super(t,e,i,s,r,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let o=1;o<=t;o++)i=this.getPoint(o/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let o;e?o=e:o=t*i[r-1];let a=0,c=r-1,l;for(;a<=c;)if(s=Math.floor(a+(c-a)/2),l=i[s]-o,l<0)a=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===o)return s/(r-1);const h=i[s],u=i[s+1]-h,f=(o-h)/u;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const o=this.getPoint(s),a=this.getPoint(r),c=e||(o.isVector2?new It:new L);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new L,s=[],r=[],o=[],a=new L,c=new ue;for(let f=0;f<=t;f++){const g=f/t;s[f]=this.getTangentAt(g,new L)}r[0]=new L,o[0]=new L;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),a.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],a),o[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(s[f-1],s[f]),a.length()>Number.EPSILON){a.normalize();const g=Math.acos(Oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(a,g))}o[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(Oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(a.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(c.makeRotationAxis(s[g],f*g)),o[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Hc extends Fn{constructor(t=0,e=0,i=1,s=1,r=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new It){const i=e,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(o?r=0:r=s),this.aClockwise===!0&&!o&&(r===s?r=-s:r=r-s);const a=this.aStartAngle+t*r;let c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class F_ extends Hc{constructor(t,e,i,s,r,o){super(t,e,i,i,s,r,o),this.isArcCurve=!0,this.type="ArcCurve"}}function Gc(){let n=0,t=0,e=0,i=0;function s(r,o,a,c){n=r,t=a,e=-3*r+3*o-2*a-c,i=2*r-2*o+a+c}return{initCatmullRom:function(r,o,a,c,l){s(o,a,l*(a-r),l*(c-o))},initNonuniformCatmullRom:function(r,o,a,c,l,h,d){let u=(o-r)/l-(a-r)/(l+h)+(a-o)/h,f=(a-o)/h-(c-o)/(h+d)+(c-a)/d;u*=h,f*=h,s(o,a,u,f)},calc:function(r){const o=r*r,a=o*r;return n+t*r+e*o+i*a}}}const eo=new L,xa=new Gc,va=new Gc,Ma=new Gc;class O_ extends Fn{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){const i=e,s=this.points,r=s.length,o=(r-(this.closed?0:1))*t;let a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:c===0&&a===r-1&&(a=r-2,c=1);let l,h;this.closed||a>0?l=s[(a-1)%r]:(eo.subVectors(s[0],s[1]).add(s[0]),l=eo);const d=s[a%r],u=s[(a+1)%r];if(this.closed||a+2<r?h=s[(a+2)%r]:(eo.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=eo),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let g=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),xa.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,g,v,m),va.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,g,v,m),Ma.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(xa.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),va.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Ma.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(xa.calc(c),va.calc(c),Ma.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function gh(n,t,e,i,s){const r=(i-t)*.5,o=(s-e)*.5,a=n*n,c=n*a;return(2*e-2*i+r+o)*c+(-3*e+3*i-2*r-o)*a+r*n+e}function z_(n,t){const e=1-n;return e*e*t}function B_(n,t){return 2*(1-n)*n*t}function k_(n,t){return n*n*t}function or(n,t,e,i){return z_(n,t)+B_(n,e)+k_(n,i)}function H_(n,t){const e=1-n;return e*e*e*t}function G_(n,t){const e=1-n;return 3*e*e*n*t}function V_(n,t){return 3*(1-n)*n*n*t}function W_(n,t){return n*n*n*t}function ar(n,t,e,i,s){return H_(n,t)+G_(n,e)+V_(n,i)+W_(n,s)}class wu extends Fn{constructor(t=new It,e=new It,i=new It,s=new It){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new It){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class X_ extends Fn{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2,a=this.v3;return i.set(ar(t,s.x,r.x,o.x,a.x),ar(t,s.y,r.y,o.y,a.y),ar(t,s.z,r.z,o.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class Eu extends Fn{constructor(t=new It,e=new It){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new It){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new It){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Y_ extends Fn{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){const i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class bu extends Fn{constructor(t=new It,e=new It,i=new It){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new It){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class q_ extends Fn{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){const i=e,s=this.v0,r=this.v1,o=this.v2;return i.set(or(t,s.x,r.x,o.x),or(t,s.y,r.y,o.y),or(t,s.z,r.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Tu extends Fn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new It){const i=e,s=this.points,r=(s.length-1)*t,o=Math.floor(r),a=r-o,c=s[o===0?o:o-1],l=s[o],h=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return i.set(gh(a,c.x,l.x,h.x,d.x),gh(a,c.y,l.y,h.y,d.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new It().fromArray(s))}return this}}var vc=Object.freeze({__proto__:null,ArcCurve:F_,CatmullRomCurve3:O_,CubicBezierCurve:wu,CubicBezierCurve3:X_,EllipseCurve:Hc,LineCurve:Eu,LineCurve3:Y_,QuadraticBezierCurve:bu,QuadraticBezierCurve3:q_,SplineCurve:Tu});class Z_ extends Fn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){const t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){const i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new vc[i](e,t))}return this}getPoint(t,e){const i=t*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const o=s[r]-i,a=this.curves[r],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}r++}return null}getLength(){const t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const t=[];let e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){const e=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const o=r[s],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){const t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){const s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){const s=t.curves[e];this.curves.push(new vc[s.type]().fromJSON(s))}return this}}class _h extends Z_{constructor(t){super(),this.type="Path",this.currentPoint=new It,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){const i=new Eu(this.currentPoint.clone(),new It(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){const r=new bu(this.currentPoint.clone(),new It(t,e),new It(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,o){const a=new wu(this.currentPoint.clone(),new It(t,e),new It(i,s),new It(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(t){const e=[this.currentPoint.clone()].concat(t),i=new Tu(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,o){const a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,i,s,r,o),this}absarc(t,e,i,s,r,o){return this.absellipse(t,e,i,i,s,r,o),this}ellipse(t,e,i,s,r,o,a,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,o,a,c),this}absellipse(t,e,i,s,r,o,a,c){const l=new Hc(t,e,i,s,r,o,a,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){const t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}}class Fo extends ze{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);const r=[],o=[],a=[],c=[],l=new L,h=new It;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=e;d++,u+=3){const f=i+d/e*s;l.x=t*Math.cos(f),l.y=t*Math.sin(f),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[u]/t+1)/2,h.y=(o[u+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new xe(o,3)),this.setAttribute("normal",new xe(a,3)),this.setAttribute("uv",new xe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Fo(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class st extends ze{constructor(t=1,e=1,i=1,s=32,r=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let g=0;const v=[],m=i/2;let p=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(h),this.setAttribute("position",new xe(d,3)),this.setAttribute("normal",new xe(u,3)),this.setAttribute("uv",new xe(f,2));function b(){const M=new L,U=new L;let P=0;const D=(e-t)/i;for(let S=0;S<=r;S++){const _=[],x=S/r,R=x*(e-t)+t;for(let N=0;N<=s;N++){const H=N/s,Q=H*c+a,ct=Math.sin(Q),q=Math.cos(Q);U.x=R*ct,U.y=-x*i+m,U.z=R*q,d.push(U.x,U.y,U.z),M.set(ct,D,q).normalize(),u.push(M.x,M.y,M.z),f.push(H,1-x),_.push(g++)}v.push(_)}for(let S=0;S<s;S++)for(let _=0;_<r;_++){const x=v[_][S],R=v[_+1][S],N=v[_+1][S+1],H=v[_][S+1];(t>0||_!==0)&&(h.push(x,R,H),P+=3),(e>0||_!==r-1)&&(h.push(R,N,H),P+=3)}l.addGroup(p,P,0),p+=P}function w(M){const U=g,P=new It,D=new L;let S=0;const _=M===!0?t:e,x=M===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,m*x,0),u.push(0,x,0),f.push(.5,.5),g++;const R=g;for(let N=0;N<=s;N++){const Q=N/s*c+a,ct=Math.cos(Q),q=Math.sin(Q);D.x=_*q,D.y=m*x,D.z=_*ct,d.push(D.x,D.y,D.z),u.push(0,x,0),P.x=ct*.5+.5,P.y=q*.5*x+.5,f.push(P.x,P.y),g++}for(let N=0;N<s;N++){const H=U+N,Q=R+N;M===!0?h.push(Q,Q+1,H):h.push(Q+1,Q,H),S+=3}l.addGroup(p,S,M===!0?1:2),p+=S}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new st(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Er extends st{constructor(t=1,e=1,i=32,s=1,r=!1,o=0,a=Math.PI*2){super(0,t,e,i,s,r,o,a),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:o,thetaLength:a}}static fromJSON(t){return new Er(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Vc extends ze{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],o=[];a(s),l(i),h(),this.setAttribute("position",new xe(r,3)),this.setAttribute("normal",new xe(r.slice(),3)),this.setAttribute("uv",new xe(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function a(b){const w=new L,M=new L,U=new L;for(let P=0;P<e.length;P+=3)f(e[P+0],w),f(e[P+1],M),f(e[P+2],U),c(w,M,U,b)}function c(b,w,M,U){const P=U+1,D=[];for(let S=0;S<=P;S++){D[S]=[];const _=b.clone().lerp(M,S/P),x=w.clone().lerp(M,S/P),R=P-S;for(let N=0;N<=R;N++)N===0&&S===P?D[S][N]=_:D[S][N]=_.clone().lerp(x,N/R)}for(let S=0;S<P;S++)for(let _=0;_<2*(P-S)-1;_++){const x=Math.floor(_/2);_%2===0?(u(D[S][x+1]),u(D[S+1][x]),u(D[S][x])):(u(D[S][x+1]),u(D[S+1][x+1]),u(D[S+1][x]))}}function l(b){const w=new L;for(let M=0;M<r.length;M+=3)w.x=r[M+0],w.y=r[M+1],w.z=r[M+2],w.normalize().multiplyScalar(b),r[M+0]=w.x,r[M+1]=w.y,r[M+2]=w.z}function h(){const b=new L;for(let w=0;w<r.length;w+=3){b.x=r[w+0],b.y=r[w+1],b.z=r[w+2];const M=m(b)/2/Math.PI+.5,U=p(b)/Math.PI+.5;o.push(M,1-U)}g(),d()}function d(){for(let b=0;b<o.length;b+=6){const w=o[b+0],M=o[b+2],U=o[b+4],P=Math.max(w,M,U),D=Math.min(w,M,U);P>.9&&D<.1&&(w<.2&&(o[b+0]+=1),M<.2&&(o[b+2]+=1),U<.2&&(o[b+4]+=1))}}function u(b){r.push(b.x,b.y,b.z)}function f(b,w){const M=b*3;w.x=t[M+0],w.y=t[M+1],w.z=t[M+2]}function g(){const b=new L,w=new L,M=new L,U=new L,P=new It,D=new It,S=new It;for(let _=0,x=0;_<r.length;_+=9,x+=6){b.set(r[_+0],r[_+1],r[_+2]),w.set(r[_+3],r[_+4],r[_+5]),M.set(r[_+6],r[_+7],r[_+8]),P.set(o[x+0],o[x+1]),D.set(o[x+2],o[x+3]),S.set(o[x+4],o[x+5]),U.copy(b).add(w).add(M).divideScalar(3);const R=m(U);v(P,x+0,b,R),v(D,x+2,w,R),v(S,x+4,M,R)}}function v(b,w,M,U){U<0&&b.x===1&&(o[w]=b.x-1),M.x===0&&M.z===0&&(o[w]=U/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Vc(t.vertices,t.indices,t.radius,t.details)}}class Wc extends Vc{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Wc(t.radius,t.detail)}}class Xc extends _h{constructor(t){super(t),this.uuid=$i(),this.type="Shape",this.holes=[]}getPointsHoles(t){const e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){const s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){const s=t.holes[e];this.holes.push(new _h().fromJSON(s))}return this}}const K_={triangulate:function(n,t,e=2){const i=t&&t.length,s=i?t[0]*e:n.length;let r=Au(n,0,s,e,!0);const o=[];if(!r||r.next===r.prev)return o;let a,c,l,h,d,u,f;if(i&&(r=tx(n,t,r,e)),n.length>80*e){a=l=n[0],c=h=n[1];for(let g=e;g<s;g+=e)d=n[g],u=n[g+1],d<a&&(a=d),u<c&&(c=u),d>l&&(l=d),u>h&&(h=u);f=Math.max(l-a,h-c),f=f!==0?32767/f:0}return _r(r,o,e,a,c,f,0),o}};function Au(n,t,e,i,s){let r,o;if(s===ux(n,t,e,i)>0)for(r=t;r<e;r+=i)o=xh(r,n[r],n[r+1],o);else for(r=e-i;r>=t;r-=i)o=xh(r,n[r],n[r+1],o);return o&&Oo(o,o.next)&&(vr(o),o=o.next),o}function Zi(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Oo(e,e.next)||Te(e.prev,e,e.next)===0)){if(vr(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function _r(n,t,e,i,s,r,o){if(!n)return;!o&&r&&rx(n,i,s,r);let a=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?J_(n,i,s,r):$_(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),vr(n),n=l.next,a=l.next;continue}if(n=l,n===a){o?o===1?(n=j_(Zi(n),t,e),_r(n,t,e,i,s,r,2)):o===2&&Q_(n,t,e,i,s,r):_r(Zi(n),t,e,i,s,r,1);break}}}function $_(n){const t=n.prev,e=n,i=n.next;if(Te(t,e,i)>=0)return!1;const s=t.x,r=e.x,o=i.x,a=t.y,c=e.y,l=i.y,h=s<r?s<o?s:o:r<o?r:o,d=a<c?a<l?a:l:c<l?c:l,u=s>r?s>o?s:o:r>o?r:o,f=a>c?a>l?a:l:c>l?c:l;let g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=u&&g.y>=d&&g.y<=f&&Ms(s,a,r,c,o,l,g.x,g.y)&&Te(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function J_(n,t,e,i){const s=n.prev,r=n,o=n.next;if(Te(s,r,o)>=0)return!1;const a=s.x,c=r.x,l=o.x,h=s.y,d=r.y,u=o.y,f=a<c?a<l?a:l:c<l?c:l,g=h<d?h<u?h:u:d<u?d:u,v=a>c?a>l?a:l:c>l?c:l,m=h>d?h>u?h:u:d>u?d:u,p=Mc(f,g,t,e,i),b=Mc(v,m,t,e,i);let w=n.prevZ,M=n.nextZ;for(;w&&w.z>=p&&M&&M.z<=b;){if(w.x>=f&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Ms(a,h,c,d,l,u,w.x,w.y)&&Te(w.prev,w,w.next)>=0||(w=w.prevZ,M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ms(a,h,c,d,l,u,M.x,M.y)&&Te(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;w&&w.z>=p;){if(w.x>=f&&w.x<=v&&w.y>=g&&w.y<=m&&w!==s&&w!==o&&Ms(a,h,c,d,l,u,w.x,w.y)&&Te(w.prev,w,w.next)>=0)return!1;w=w.prevZ}for(;M&&M.z<=b;){if(M.x>=f&&M.x<=v&&M.y>=g&&M.y<=m&&M!==s&&M!==o&&Ms(a,h,c,d,l,u,M.x,M.y)&&Te(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function j_(n,t,e){let i=n;do{const s=i.prev,r=i.next.next;!Oo(s,r)&&Ru(s,i,i.next,r)&&xr(s,r)&&xr(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),vr(i),vr(i.next),i=n=r),i=i.next}while(i!==n);return Zi(i)}function Q_(n,t,e,i,s,r){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&cx(o,a)){let c=Cu(o,a);o=Zi(o,o.next),c=Zi(c,c.next),_r(o,t,e,i,s,r,0),_r(c,t,e,i,s,r,0);return}a=a.next}o=o.next}while(o!==n)}function tx(n,t,e,i){const s=[];let r,o,a,c,l;for(r=0,o=t.length;r<o;r++)a=t[r]*i,c=r<o-1?t[r+1]*i:n.length,l=Au(n,a,c,i,!1),l===l.next&&(l.steiner=!0),s.push(ax(l));for(s.sort(ex),r=0;r<s.length;r++)e=nx(s[r],e);return e}function ex(n,t){return n.x-t.x}function nx(n,t){const e=ix(n,t);if(!e)return t;const i=Cu(e,n);return Zi(i,i.next),Zi(e,e.next)}function ix(n,t){let e=t,i=-1/0,s;const r=n.x,o=n.y;do{if(o<=e.y&&o>=e.next.y&&e.next.y!==e.y){const u=e.x+(o-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=r&&u>i&&(i=u,s=e.x<e.next.x?e:e.next,u===r))return s}e=e.next}while(e!==t);if(!s)return null;const a=s,c=s.x,l=s.y;let h=1/0,d;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Ms(o<l?r:i,o,c,l,o<l?i:r,o,e.x,e.y)&&(d=Math.abs(o-e.y)/(r-e.x),xr(e,n)&&(d<h||d===h&&(e.x>s.x||e.x===s.x&&sx(s,e)))&&(s=e,h=d)),e=e.next;while(e!==a);return s}function sx(n,t){return Te(n.prev,n,t.prev)<0&&Te(t.next,n,n.next)<0}function rx(n,t,e,i){let s=n;do s.z===0&&(s.z=Mc(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,ox(s)}function ox(n){let t,e,i,s,r,o,a,c,l=1;do{for(e=n,n=null,r=null,o=0;e;){for(o++,i=e,a=0,t=0;t<l&&(a++,i=i.nextZ,!!i);t++);for(c=l;a>0||c>0&&i;)a!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,a--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(o>1);return n}function Mc(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function ax(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Ms(n,t,e,i,s,r,o,a){return(s-o)*(t-a)>=(n-o)*(r-a)&&(n-o)*(i-a)>=(e-o)*(t-a)&&(e-o)*(r-a)>=(s-o)*(i-a)}function cx(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!lx(n,t)&&(xr(n,t)&&xr(t,n)&&hx(n,t)&&(Te(n.prev,n,t.prev)||Te(n,t.prev,t))||Oo(n,t)&&Te(n.prev,n,n.next)>0&&Te(t.prev,t,t.next)>0)}function Te(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Oo(n,t){return n.x===t.x&&n.y===t.y}function Ru(n,t,e,i){const s=io(Te(n,t,e)),r=io(Te(n,t,i)),o=io(Te(e,i,n)),a=io(Te(e,i,t));return!!(s!==r&&o!==a||s===0&&no(n,e,t)||r===0&&no(n,i,t)||o===0&&no(e,n,i)||a===0&&no(e,t,i))}function no(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function io(n){return n>0?1:n<0?-1:0}function lx(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Ru(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function xr(n,t){return Te(n.prev,n,n.next)<0?Te(n,t,n.next)>=0&&Te(n,n.prev,t)>=0:Te(n,t,n.prev)<0||Te(n,n.next,t)<0}function hx(n,t){let e=n,i=!1;const s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Cu(n,t){const e=new yc(n.i,n.x,n.y),i=new yc(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function xh(n,t,e,i){const s=new yc(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function vr(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function yc(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function ux(n,t,e,i){let s=0;for(let r=t,o=e-i;r<e;r+=i)s+=(n[o]-n[r])*(n[r+1]+n[o+1]),o=r;return s}class cr{static area(t){const e=t.length;let i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return cr.area(t)<0}static triangulateShape(t,e){const i=[],s=[],r=[];vh(t),Mh(i,t);let o=t.length;e.forEach(vh);for(let c=0;c<e.length;c++)s.push(o),o+=e[c].length,Mh(i,e[c]);const a=K_.triangulate(i,s);for(let c=0;c<a.length;c+=3)r.push(a.slice(c,c+3));return r}}function vh(n){const t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Mh(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}class zo extends ze{constructor(t=new Xc([new It(.5,.5),new It(-.5,.5),new It(-.5,-.5),new It(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];const i=this,s=[],r=[];for(let a=0,c=t.length;a<c;a++){const l=t[a];o(l)}this.setAttribute("position",new xe(s,3)),this.setAttribute("uv",new xe(r,2)),this.computeVertexNormals();function o(a){const c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1;let u=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,v=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3;const p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:dx;let w,M=!1,U,P,D,S;p&&(w=p.getSpacedPoints(h),M=!0,u=!1,U=p.computeFrenetFrames(h,!1),P=new L,D=new L,S=new L),u||(m=0,f=0,g=0,v=0);const _=a.extractPoints(l);let x=_.shape;const R=_.holes;if(!cr.isClockWise(x)){x=x.reverse();for(let tt=0,rt=R.length;tt<rt;tt++){const A=R[tt];cr.isClockWise(A)&&(R[tt]=A.reverse())}}const H=cr.triangulateShape(x,R),Q=x;for(let tt=0,rt=R.length;tt<rt;tt++){const A=R[tt];x=x.concat(A)}function ct(tt,rt,A){return rt||console.error("THREE.ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(rt,A)}const q=x.length,nt=H.length;function Z(tt,rt,A){let Mt,it,wt;const mt=tt.x-rt.x,Bt=tt.y-rt.y,At=A.x-tt.x,T=A.y-tt.y,y=mt*mt+Bt*Bt,z=mt*T-Bt*At;if(Math.abs(z)>Number.EPSILON){const ot=Math.sqrt(y),ft=Math.sqrt(At*At+T*T),lt=rt.x-Bt/ot,Gt=rt.y+mt/ot,bt=A.x-T/ft,Dt=A.y+At/ft,Qt=((bt-lt)*T-(Dt-Gt)*At)/(mt*T-Bt*At);Mt=lt+mt*Qt-tt.x,it=Gt+Bt*Qt-tt.y;const C=Mt*Mt+it*it;if(C<=2)return new It(Mt,it);wt=Math.sqrt(C/2)}else{let ot=!1;mt>Number.EPSILON?At>Number.EPSILON&&(ot=!0):mt<-Number.EPSILON?At<-Number.EPSILON&&(ot=!0):Math.sign(Bt)===Math.sign(T)&&(ot=!0),ot?(Mt=-Bt,it=mt,wt=Math.sqrt(y)):(Mt=mt,it=Bt,wt=Math.sqrt(y/2))}return new It(Mt/wt,it/wt)}const St=[];for(let tt=0,rt=Q.length,A=rt-1,Mt=tt+1;tt<rt;tt++,A++,Mt++)A===rt&&(A=0),Mt===rt&&(Mt=0),St[tt]=Z(Q[tt],Q[A],Q[Mt]);const Ft=[];let Ht,Jt=St.concat();for(let tt=0,rt=R.length;tt<rt;tt++){const A=R[tt];Ht=[];for(let Mt=0,it=A.length,wt=it-1,mt=Mt+1;Mt<it;Mt++,wt++,mt++)wt===it&&(wt=0),mt===it&&(mt=0),Ht[Mt]=Z(A[Mt],A[wt],A[mt]);Ft.push(Ht),Jt=Jt.concat(Ht)}for(let tt=0;tt<m;tt++){const rt=tt/m,A=f*Math.cos(rt*Math.PI/2),Mt=g*Math.sin(rt*Math.PI/2)+v;for(let it=0,wt=Q.length;it<wt;it++){const mt=ct(Q[it],St[it],Mt);B(mt.x,mt.y,-A)}for(let it=0,wt=R.length;it<wt;it++){const mt=R[it];Ht=Ft[it];for(let Bt=0,At=mt.length;Bt<At;Bt++){const T=ct(mt[Bt],Ht[Bt],Mt);B(T.x,T.y,-A)}}}const re=g+v;for(let tt=0;tt<q;tt++){const rt=u?ct(x[tt],Jt[tt],re):x[tt];M?(D.copy(U.normals[0]).multiplyScalar(rt.x),P.copy(U.binormals[0]).multiplyScalar(rt.y),S.copy(w[0]).add(D).add(P),B(S.x,S.y,S.z)):B(rt.x,rt.y,0)}for(let tt=1;tt<=h;tt++)for(let rt=0;rt<q;rt++){const A=u?ct(x[rt],Jt[rt],re):x[rt];M?(D.copy(U.normals[tt]).multiplyScalar(A.x),P.copy(U.binormals[tt]).multiplyScalar(A.y),S.copy(w[tt]).add(D).add(P),B(S.x,S.y,S.z)):B(A.x,A.y,d/h*tt)}for(let tt=m-1;tt>=0;tt--){const rt=tt/m,A=f*Math.cos(rt*Math.PI/2),Mt=g*Math.sin(rt*Math.PI/2)+v;for(let it=0,wt=Q.length;it<wt;it++){const mt=ct(Q[it],St[it],Mt);B(mt.x,mt.y,d+A)}for(let it=0,wt=R.length;it<wt;it++){const mt=R[it];Ht=Ft[it];for(let Bt=0,At=mt.length;Bt<At;Bt++){const T=ct(mt[Bt],Ht[Bt],Mt);M?B(T.x,T.y+w[h-1].y,w[h-1].x+A):B(T.x,T.y,d+A)}}}ut(),yt();function ut(){const tt=s.length/3;if(u){let rt=0,A=q*rt;for(let Mt=0;Mt<nt;Mt++){const it=H[Mt];pt(it[2]+A,it[1]+A,it[0]+A)}rt=h+m*2,A=q*rt;for(let Mt=0;Mt<nt;Mt++){const it=H[Mt];pt(it[0]+A,it[1]+A,it[2]+A)}}else{for(let rt=0;rt<nt;rt++){const A=H[rt];pt(A[2],A[1],A[0])}for(let rt=0;rt<nt;rt++){const A=H[rt];pt(A[0]+q*h,A[1]+q*h,A[2]+q*h)}}i.addGroup(tt,s.length/3-tt,0)}function yt(){const tt=s.length/3;let rt=0;Vt(Q,rt),rt+=Q.length;for(let A=0,Mt=R.length;A<Mt;A++){const it=R[A];Vt(it,rt),rt+=it.length}i.addGroup(tt,s.length/3-tt,1)}function Vt(tt,rt){let A=tt.length;for(;--A>=0;){const Mt=A;let it=A-1;it<0&&(it=tt.length-1);for(let wt=0,mt=h+m*2;wt<mt;wt++){const Bt=q*wt,At=q*(wt+1),T=rt+Mt+Bt,y=rt+it+Bt,z=rt+it+At,ot=rt+Mt+At;W(T,y,z,ot)}}}function B(tt,rt,A){c.push(tt),c.push(rt),c.push(A)}function pt(tt,rt,A){Y(tt),Y(rt),Y(A);const Mt=s.length/3,it=b.generateTopUV(i,s,Mt-3,Mt-2,Mt-1);Lt(it[0]),Lt(it[1]),Lt(it[2])}function W(tt,rt,A,Mt){Y(tt),Y(rt),Y(Mt),Y(rt),Y(A),Y(Mt);const it=s.length/3,wt=b.generateSideWallUV(i,s,it-6,it-3,it-2,it-1);Lt(wt[0]),Lt(wt[1]),Lt(wt[3]),Lt(wt[1]),Lt(wt[2]),Lt(wt[3])}function Y(tt){s.push(c[tt*3+0]),s.push(c[tt*3+1]),s.push(c[tt*3+2])}function Lt(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return fx(e,i,t)}static fromJSON(t,e){const i=[];for(let r=0,o=t.shapes.length;r<o;r++){const a=e[t.shapes[r]];i.push(a)}const s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new vc[s.type]().fromJSON(s)),new zo(i,t.options)}}const dx={generateTopUV:function(n,t,e,i,s){const r=t[e*3],o=t[e*3+1],a=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new It(r,o),new It(a,c),new It(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){const o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],d=t[i*3+2],u=t[s*3],f=t[s*3+1],g=t[s*3+2],v=t[r*3],m=t[r*3+1],p=t[r*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new It(o,1-c),new It(l,1-d),new It(u,1-g),new It(v,1-p)]:[new It(a,1-c),new It(h,1-d),new It(f,1-g),new It(m,1-p)]}};function fx(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}class Bo extends ze{constructor(t=.5,e=1,i=32,s=1,r=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:o},i=Math.max(3,i),s=Math.max(1,s);const a=[],c=[],l=[],h=[];let d=t;const u=(e-t)/s,f=new L,g=new It;for(let v=0;v<=s;v++){for(let m=0;m<=i;m++){const p=r+m/i*o;f.x=d*Math.cos(p),f.y=d*Math.sin(p),c.push(f.x,f.y,f.z),l.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}d+=u}for(let v=0;v<s;v++){const m=v*(i+1);for(let p=0;p<i;p++){const b=p+m,w=b,M=b+i+1,U=b+i+2,P=b+1;a.push(w,M,P),a.push(M,U,P)}}this.setIndex(a),this.setAttribute("position",new xe(c,3)),this.setAttribute("normal",new xe(l,3)),this.setAttribute("uv",new xe(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bo(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class rn extends ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const c=Math.min(o+a,Math.PI);let l=0;const h=[],d=new L,u=new L,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const b=[],w=p/i;let M=0;p===0&&o===0?M=.5/e:p===i&&c===Math.PI&&(M=-.5/e);for(let U=0;U<=e;U++){const P=U/e;d.x=-t*Math.cos(s+P*r)*Math.sin(o+w*a),d.y=t*Math.cos(o+w*a),d.z=t*Math.sin(s+P*r)*Math.sin(o+w*a),g.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(P+M,1-w),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const w=h[p][b+1],M=h[p][b],U=h[p+1][b],P=h[p+1][b+1];(p!==0||o>0)&&f.push(w,M,P),(p!==i-1||c<Math.PI)&&f.push(M,U,P)}this.setIndex(f),this.setAttribute("position",new xe(g,3)),this.setAttribute("normal",new xe(v,3)),this.setAttribute("uv",new xe(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new rn(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Sn extends ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);const o=[],a=[],c=[],l=[],h=new L,d=new L,u=new L;for(let f=0;f<=i;f++)for(let g=0;g<=s;g++){const v=g/s*r,m=f/i*Math.PI*2;d.x=(t+e*Math.cos(m))*Math.cos(v),d.y=(t+e*Math.cos(m))*Math.sin(v),d.z=e*Math.sin(m),a.push(d.x,d.y,d.z),h.x=t*Math.cos(v),h.y=t*Math.sin(v),u.subVectors(d,h).normalize(),c.push(u.x,u.y,u.z),l.push(g/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=s;g++){const v=(s+1)*f+g-1,m=(s+1)*(f-1)+g-1,p=(s+1)*(f-1)+g,b=(s+1)*f+g;o.push(v,m,b),o.push(m,p,b)}this.setIndex(o),this.setAttribute("position",new xe(a,3)),this.setAttribute("normal",new xe(c,3)),this.setAttribute("uv",new xe(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Sn(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class ht extends ji{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=iu,this.normalScale=new It(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new An,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class px extends ht{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new It(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Oe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Yc extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class mx extends Yc{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const ya=new ue,yh=new L,Sh=new L;class gx{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new It(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zc,this._frameExtents=new It(1,1),this._viewportCount=1,this._viewports=[new Ae(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;yh.setFromMatrixPosition(t.matrixWorld),e.position.copy(yh),Sh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Sh),e.updateMatrixWorld(),ya.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ya),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ya)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class _x extends gx{constructor(){super(new _u(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pu extends Yc{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new _x}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class xx extends Yc{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cc);function zi(n,t=!1){const e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},o={},a=n[0].morphTargetsRelative,c=new ze;let l=0;for(let h=0;h<n.length;++h){const d=n[h];let u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(const f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(const f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;o[f]===void 0&&(o[f]=[]),o[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,f,h),l+=f}}if(e){let h=0;const d=[];for(let u=0;u<n.length;++u){const f=n[u].index;for(let g=0;g<f.count;++g)d.push(f.getX(g)+h);h+=n[u].attributes.position.count}c.setIndex(d)}for(const h in r){const d=wh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(const h in o){const d=o[h][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let u=0;u<d;++u){const f=[];for(let v=0;v<o[h].length;++v)f.push(o[h][v][u]);const g=wh(f);if(!g)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(g)}}return c}function wh(n){let t,e,i,s=-1,r=0;for(let l=0;l<n.length;++l){const h=n[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}const o=new t(r),a=new We(o,e,i);let c=0;for(let l=0;l<n.length;++l){const h=n[l];if(h.isInterleavedBufferAttribute){const d=c/e;for(let u=0,f=h.count;u<f;u++)for(let g=0;g<e;g++){const v=h.getComponent(u,g);a.setComponent(u+d,g,v)}}else o.set(h.array,c);c+=h.count*e}return s!==void 0&&(a.gpuType=s),a}function vx(n=512,t=4){const e=document.createElement("canvas");e.width=e.height=n;const i=e.getContext("2d");i.fillStyle="#9a9a9a",i.fillRect(0,0,n,n);for(let r=0;r<2400;r++){const o=Math.random()*n,a=Math.random()*n,c=2+Math.random()*26,l=Math.floor(110+Math.random()*90),h=i.createRadialGradient(o,a,0,o,a,c);h.addColorStop(0,`rgba(${l},${l},${l},0.45)`),h.addColorStop(1,"rgba(0,0,0,0)"),i.fillStyle=h,i.beginPath(),i.arc(o,a,c,0,Math.PI*2),i.fill()}i.strokeStyle="rgba(120,120,120,0.3)",i.lineWidth=1;for(let r=0;r<160;r++){const o=Math.random()*n;i.beginPath(),i.moveTo(0,o),i.lineTo(n,o),i.stroke()}const s=new ri(e);return s.wrapS=s.wrapT=Xi,s.repeat.set(t,t),s.anisotropy=4,s}const Vn=vx(),V={armor:new ht({color:3028012,roughness:.78,metalness:.15,roughnessMap:Vn,bumpMap:Vn,bumpScale:.015}),armorMid:new ht({color:3489584,roughness:.72,metalness:.18,roughnessMap:Vn,bumpMap:Vn,bumpScale:.015}),armorDark:new ht({color:2106648,roughness:.8,metalness:.12,roughnessMap:Vn,bumpMap:Vn,bumpScale:.015}),armorLight:new ht({color:4213310,roughness:.68,metalness:.2,roughnessMap:Vn,bumpMap:Vn,bumpScale:.015}),rubber:new ht({color:1382164,roughness:.96,metalness:.02}),track:new ht({color:2632488,roughness:.62,metalness:.75,roughnessMap:Vn}),metal:new ht({color:9804709,roughness:.38,metalness:.9}),metalDark:new ht({color:4738118,roughness:.45,metalness:.75}),gun:new ht({color:4869441,roughness:.45,metalness:.65}),dark:new ht({color:987410,roughness:.78,metalness:.25}),glass:new ht({color:528405,roughness:.08,metalness:.88,transmissive:.3}),lens:new ht({color:1186334,roughness:.12,metalness:.65}),lamp:new ht({color:14083296,emissive:16774597,emissiveIntensity:.25,roughness:.12,metalness:.2}),amber:new ht({color:16762967,emissive:16752666,emissiveIntensity:1.8,roughness:.35,metalness:.08}),red:new ht({color:5379342,emissive:12590858,emissiveIntensity:.7,roughness:.35}),hub:new ht({color:4003082,roughness:.5,metalness:.32}),radar:new ht({color:1580066,emissive:2767440,emissiveIntensity:.5,roughness:.55,metalness:.35})};function kt(n,t,e,i,s){const r=new dt(t,e);return i&&r.position.set(i[0],i[1],i[2]),s&&r.rotation.set(s[0],s[1],s[2]),r.castShadow=!0,r.receiveShadow=!0,n.add(r),r}function Nt(n,t,e,i,s,r,o){return kt(n,new at(t,e,i),s,r,o)}function Wn(n,t,e,i,s,r,o=16){return kt(n,new st(t,t,e,o),i,s,r)}function Eh(n,t,e=.03){const i=new Xc(n.map(r=>new It(r[0],r[1]))),s=new zo(i,{depth:t,bevelEnabled:!0,bevelSize:e,bevelThickness:e,bevelSegments:2,steps:1,curveSegments:2});return s.rotateY(-Math.PI/2),s.translate(t/2,0,0),s}function Mx(n,t,e){const i=n/2,s=t/2,r=new Xc;return r.moveTo(-i+e,-s),r.lineTo(i-e,-s),r.lineTo(i,-s+e),r.lineTo(i,s-e),r.lineTo(i-e,s),r.lineTo(-i+e,s),r.lineTo(-i,s-e),r.lineTo(-i,-s+e),r.closePath(),r}function yx(n,t,e,i=.03){const s=Math.min(i*.5,.015),r=new zo(Mx(n,t,i),{depth:e,bevelEnabled:!0,bevelSize:s,bevelThickness:s,bevelSegments:1,steps:1,curveSegments:1});return r.translate(0,0,-e/2),r}function De(n,t,e,i,s,r,o,a){return kt(n,yx(t,e,i,s),r,o,a)}function Sc(n,t,e,i,s=.018,r=.02){return kt(n,new st(s,s,r,6),V.metalDark,[t,e,i],[Math.PI/2,0,0])}let so=null;function Sx(){if(so)return so;const n=[new at(.5,.07,.24)];for(const e of[-.07,.07]){const i=new at(.36,.05,.055);i.translate(0,-.058,e),n.push(i)}const t=new at(.11,.09,.13);t.translate(0,.075,0),n.push(t);for(const e of[-.2,.2]){const i=new at(.07,.13,.11);i.translate(e,.01,.03),n.push(i)}return so=zi(n,!1),so}function Zs(n,t,e,i,s,r,o=.015,a=V.metalDark){const c=new st(o,o,.022,6);for(let l=i;l<=s+1e-6;l+=r)t==="x"?kt(n,c,a,[l,e[0],e[1]],[0,0,Math.PI/2]):t==="y"?kt(n,c,a,[e[0],l,e[1]],[0,0,0]):kt(n,c,a,[e[0],e[1],l],[Math.PI/2,0,0])}function bh(n,t,e,i,s=.28,r="z"){const o=new Sn(s/2,.014,6,10,Math.PI),a=new dt(o,V.metalDark);return a.castShadow=!0,a.position.set(t,e,i),r==="z"?a.rotation.set(0,Math.PI/2,0):r==="x"&&a.rotation.set(Math.PI/2,0,0),n.add(a),a}const Pn=.6,Iu=6.2,Ks=2*Iu+2*Math.PI*Pn,Sa=96,wx=.62;function Ex(n){const t=Iu,e=Math.PI*Pn;if(n<t)return{z:-t/2+n,y:-Pn,ang:0};if(n<t+e){const s=-Math.PI/2+(n-t)/Pn;return{z:t/2+Pn*Math.cos(s),y:Pn*Math.sin(s),ang:-Math.atan2(Math.cos(s),-Math.sin(s))}}if(n<2*t+e)return{z:t/2-(n-t-e),y:Pn,ang:Math.PI};const i=Math.PI/2+(n-2*t-e)/Pn;return{z:-t/2+Pn*Math.cos(i),y:Pn*Math.sin(i),ang:-Math.atan2(Math.cos(i),-Math.sin(i))}}function gs(){const n=new zt;De(n,.82,.84,.28,.05,V.armorDark,[0,0,.02]),De(n,.74,.76,.07,.03,V.armor,[0,0,.17]),De(n,.66,.68,.03,.02,V.armorDark,[0,0,.2]);const t=.225,e=.245,i=[];for(let r=0;r<2;r++)for(let o=0;o<3;o++){const a=(o-1)*t,c=(r===0?1:-1)*(e/2),l=V.metalDark,h=[];h.push(kt(n,new st(.106,.112,.1,8),l,[a,c,.23],[Math.PI/2,0,Math.PI/8])),h.push(kt(n,new st(.086,.078,.16,12),V.dark,[a,c,.25],[Math.PI/2,0,0])),h.push(kt(n,new st(.074,.078,.045,12),V.metal,[a,c,.31],[Math.PI/2,0,0])),h.push(kt(n,new st(.048,.048,.045,12),V.metalDark,[a,c,.336],[Math.PI/2,0,0])),h.push(kt(n,new st(.022,.022,.03,10),V.dark,[a,c,.356],[Math.PI/2,0,0])),i.push({meshes:h,used:!1})}for(const r of[-1,1])for(const o of[-1,1])for(let a=0;a<3;a++)Nt(n,.032,.016,.012,V.amber,[r*(.285-a*.042),o*.345,.202]);const s=-.415;Nt(n,.016,.66,.075,V.armorDark,[s,0,.02],[.62,0,0]),Nt(n,.016,.66,.075,V.armorDark,[s,0,.02],[-.62,0,0]),Nt(n,.5,.05,.16,V.armorDark,[0,.435,.08]),Nt(n,.42,.04,.05,V.metalDark,[0,.46,.02]);for(const r of[-1,1])for(const o of[-1,1])Sc(n,r*.34,o*.36,.22,.016,.03);return n.cylinders=i,n}function Du(n={}){const t=!!n.wheels,e=new zt,i=new zt;e.add(i);const s=[],r=[],o=[];kt(i,Eh([[-3.95,.56],[2.75,.56],[3.92,1],[3.82,1.44],[2.55,1.86],[-1.05,1.96],[-3.5,1.95],[-3.95,1.76],[-3.95,.56]],2.44,.04),V.armor);const a=Math.atan2(.44,1.3);Nt(i,2.32,.09,1.36,V.armorMid,[0,1.512,3.2],[a,0,0]);for(let S=0;S<2;S++){const _=.24+S*.42,x=3.85-_*1.3,R=1.43+_*.44;for(let N=0;N<4;N++){const H=-.87+N*.58;De(i,.52,.34,.07,.02,V.armor,[H,R+.045,x],[a,0,0])}}Nt(i,2.5,.24,.34,V.armorDark,[0,.86,3.62],[-.45,0,0]),Nt(i,2.4,.2,.3,V.armorDark,[0,.66,3.55]);for(const S of[-1.02,1.02])Nt(i,.16,.22,.5,V.metalDark,[S,.8,3.68],[-.35,0,0]),kt(i,new Sn(.09,.035,8,14),V.metal,[S,.72,3.95],[0,0,0]);for(const S of[-1,1])De(i,.44,.34,.2,.04,V.armorDark,[S,1.3,3.6],[-.16,0,0]),kt(i,new st(.13,.14,.16,18),V.metalDark,[S,1.3,3.72],[Math.PI/2,0,0]),kt(i,new st(.104,.104,.06,18),V.lamp,[S,1.3,3.8],[Math.PI/2,0,0]),Nt(i,.5,.05,.24,V.armorDark,[S,1.48,3.6],[-.2,0,0]),Nt(i,.16,.07,.06,V.amber,[S*1.16,1.2,3.6]);Nt(i,.9,.06,.5,V.armorLight,[0,1.9,1.5],[.05,0,0]);for(let S=0;S<3;S++)Nt(i,.16,.1,.12,V.glass,[-.26+S*.26,1.94,1.62]),Nt(i,.2,.03,.16,V.armorDark,[-.26+S*.26,2,1.6],[-.3,0,0]);for(const S of[-1,1]){Nt(i,.1,.5,6.6,V.armorMid,[S*1.24,1.62,-.15]);for(let _=0;_<5;_++)Nt(i,.06,.4,1.1,V.armor,[S*1.3,1.66,2.2-_*1.3]),Nt(i,.02,.26,.9,V.armorDark,[S*1.33,1.66,2.2-_*1.3])}for(const S of[-1,1]){Nt(i,.8,.08,7.3,V.armorDark,[S*1.2,1.6,-.1]),Nt(i,.07,.96,6.9,V.armor,[S*1.27,1.08,-.1]),Nt(i,.12,.08,6.9,V.armorDark,[S*1.27,.62,-.1]);for(let _=0;_<4;_++)Nt(i,.04,.86,1.5,V.armorMid,[S*1.3,1.08,2.4-_*1.6]);Nt(i,.76,.42,.06,V.armorDark,[S*1.2,.86,3.62],[0,0,0]),Nt(i,.76,.5,.06,V.armorDark,[S*1.2,.92,-3.62])}for(const S of[-1,1])for(const _ of[1.75,-.95]){const x=gs();x.position.set(S*1.52,1.28,_),x.rotation.y=S*(Math.PI/2),i.add(x),Nt(i,.16,.52,.62,V.armorDark,[S*1.33,1.28,_]),s.push({group:x,cylinders:x.cylinders,side:S<0?"left":"right"})}{const S=gs();S.position.set(0,1.28,3.85),S.rotation.y=0,i.add(S),Nt(i,.95,.1,.22,V.armorDark,[0,.85,3.78]),s.push({group:S,cylinders:S.cylinders,side:"front"})}for(const S of[-1,1]){const _=gs();_.position.set(S*.95,1.28,-3.85),_.rotation.y=Math.PI,i.add(_),Nt(i,.62,.1,.22,V.armorDark,[S*.95,.85,-3.78]),s.push({group:_,cylinders:_.cylinders,side:"rear"})}Nt(i,.12,.1,.06,V.dark,[0,1.02,3.92],[-.1,0,0]);for(let S=0;S<4;S++)Nt(i,.05,.03,.03,V.amber,[-.13+S*.09,.92,3.94],[-.1,0,0]);{const S=new ht({color:16777215,roughness:.35,metalness:.05}),_=new zt;_.position.set(-1.55,1.32,2.55),_.rotation.x=-.32,Nt(_,.52,.022,.055,S,[0,0,0]),Nt(_,.055,.022,.52,S,[0,0,0]);const x=new zt;x.rotation.z=Math.PI/4,Nt(x,.38,.022,.045,S,[0,0,0]),_.add(x);const R=new zt;R.rotation.z=-Math.PI/4,Nt(R,.38,.022,.045,S,[0,0,0]),_.add(R);for(const[N,H,Q]of[[0,.28,0],[Math.PI/2,0,.28],[Math.PI/4,.19,.19],[-Math.PI/4,.19,-.19]]){const ct=new zt;ct.rotation.z=N,Nt(ct,.06,.022,.02,S,[H,0,Q]),_.add(ct)}i.add(_)}for(const S of[-.95,.95]){const _=gs();_.position.set(S,1.3,-4.08),_.rotation.y=Math.PI,i.add(_),Nt(i,.5,.3,.1,V.armorDark,[S,1.3,-3.99]),s.push({group:_,cylinders:_.cylinders,side:S<0?"left":"right"})}Nt(i,2.2,.08,2,V.armorDark,[0,1.96,-2.5]);for(let S=0;S<12;S++)Nt(i,.09,.06,1.86,V.dark,[-1+S*.18,2.01,-2.5]);for(const S of[-.95,.95])De(i,.6,.18,1.1,.03,V.armorLight,[S,2.06,-3.4]);De(i,2.3,1.1,.16,.03,V.armorDark,[0,1.2,-3.98]);for(let S=0;S<6;S++)Nt(i,1.9,.05,.07,V.dark,[0,1+S*.1,-4.06]);for(const S of[-1.22,1.22])Nt(i,.2,.16,.08,V.red,[S,1.5,-4.06]),Nt(i,.1,.1,.06,V.amber,[S-.16,1.5,-4.06]);if(Wn(i,.14,.45,V.metalDark,[-1.05,1.32,-4.08],[Math.PI/2,0,0],14),Wn(i,.1,.1,V.dark,[-1.05,1.32,-4.3],[Math.PI/2,0,0],12),t)for(const S of[-1,1])for(const _ of[2.5,.85,-.85,-2.5]){const x=new zt;x.position.set(S*1.34,.74,_),kt(x,new st(.74,.74,.5,22),V.rubber,[0,0,0],[0,0,Math.PI/2]),kt(x,new st(.4,.4,.54,18),V.armorDark,[0,0,0],[0,0,Math.PI/2]),kt(x,new st(.16,.16,.58,12),V.metalDark,[0,0,0],[0,0,Math.PI/2]),kt(x,new st(.06,.06,.6,10),V.hub,[0,0,0],[0,0,Math.PI/2]);for(let R=0;R<24;R++){const N=R/24*Math.PI*2;kt(x,new at(.12,.09,.16),V.rubber,[0,Math.sin(N)*.78,Math.cos(N)*.78],[N,0,0])}for(let R=0;R<6;R++){const N=R/6*Math.PI*2;kt(x,new st(.03,.03,.56,6),V.metalDark,[0,Math.sin(N)*.32,Math.cos(N)*.32],[0,0,Math.PI/2])}i.add(x),r.push({obj:x,r:.74})}else for(const S of[-1,1]){const _=S*1.3;for(let q=0;q<7;q++){const nt=new zt;nt.position.set(_,.45,-2.4+q*.8),kt(nt,new st(.42,.42,.4,24),V.rubber,[0,0,0],[0,0,Math.PI/2]),kt(nt,new st(.33,.33,.42,22),V.armorDark,[0,0,0],[0,0,Math.PI/2]),kt(nt,new st(.26,.26,.44,20),V.armorMid,[0,0,0],[0,0,Math.PI/2]),kt(nt,new st(.12,.12,.46,14),V.metalDark,[0,0,0],[0,0,Math.PI/2]),kt(nt,new st(.042,.042,.47,10),V.hub,[0,0,0],[0,0,Math.PI/2]);for(let Z=0;Z<8;Z++){const St=Z/8*Math.PI*2;kt(nt,new st(.022,.022,.46,6),V.metalDark,[0,Math.sin(St)*.19,Math.cos(St)*.19],[0,0,Math.PI/2])}i.add(nt),r.push({obj:nt,r:.42})}const x=new zt;x.position.set(_,.62,-3.1),kt(x,new st(.3,.3,.4,20),V.metalDark,[0,0,0],[0,0,Math.PI/2]),kt(x,new st(.12,.12,.44,12),V.metal,[0,0,0],[0,0,Math.PI/2]);for(let q=0;q<14;q++){const nt=q/14*Math.PI*2;kt(x,new at(.4,.1,.14),V.metalDark,[0,Math.sin(nt)*.34,Math.cos(nt)*.34],[nt,0,0])}i.add(x),r.push({obj:x,r:.34});const R=new zt;R.position.set(_,.62,3.1),kt(R,new st(.36,.36,.4,22),V.rubber,[0,0,0],[0,0,Math.PI/2]),kt(R,new st(.24,.24,.44,16),V.armorMid,[0,0,0],[0,0,Math.PI/2]),kt(R,new st(.1,.1,.46,12),V.metal,[0,0,0],[0,0,Math.PI/2]),i.add(R),r.push({obj:R,r:.36});for(let q=0;q<3;q++){const nt=new zt;nt.position.set(_,1.06,-1.4+q*1.4),kt(nt,new st(.16,.16,.3,16),V.rubber,[0,0,0],[0,0,Math.PI/2]),kt(nt,new st(.09,.09,.34,10),V.metalDark,[0,0,0],[0,0,Math.PI/2]),i.add(nt),r.push({obj:nt,r:.16})}const N=new _i(Sx(),V.track,Sa);N.castShadow=!0,N.receiveShadow=!0,N.frustumCulled=!1;const H=new zt;H.position.set(_,wx,0),H.add(N),i.add(H);const Q={inst:N,offset:0},ct=new Ee;Q.update=q=>{Q.offset=(Q.offset+q)%Ks;for(let nt=0;nt<Sa;nt++){let Z=nt*Ks/Sa+Q.offset;Z<0&&(Z+=Ks),Z>=Ks&&(Z-=Ks);const St=Ex(Z);ct.position.set(0,St.y,St.z),ct.rotation.set(St.ang,0,0),ct.updateMatrix(),N.setMatrixAt(nt,ct.matrix)}N.instanceMatrix.needsUpdate=!0},Q.update(0),o.push(Q)}Nt(i,2.05,.016,.024,V.dark,[0,1.962,1.12]),Nt(i,2.1,.016,.024,V.dark,[0,1.905,-1.07]),Nt(i,.024,.016,1.5,V.dark,[.72,1.972,.05]);const c=new zt;c.position.set(0,1.94,-.12),t&&(c.scale.set(.72,.72,.72),c.position.y=1.62),e.add(c);for(const S of[-1,1]){const _=gs();_.position.set(S*.55,.92,-.35),_.rotation.x=-Math.PI/2,c.add(_),s.push({group:_,cylinders:_.cylinders,side:"top"})}kt(c,new st(1.12,1.18,.2,34),V.armorDark,[0,0,0]),kt(c,Eh([[-2,.02],[1.15,.02],[1.92,.3],[1.72,.58],[.5,.78],[-.8,.8],[-2,.64]],2.14,.04),V.armor);for(const S of[-1,1]){for(const _ of[-.85,-.2,.55])Nt(c,.02,.42,.026,V.dark,[S*1.145,.36,_]);kt(c,new Sn(.05,.016,6,12),V.metalDark,[S*.95,.8,.4],[0,Math.PI/2,0]),kt(c,new Sn(.05,.016,6,12),V.metalDark,[S*.95,.8,-.45],[0,Math.PI/2,0])}for(const S of[-1,1]){const _=new zt;_.position.set(S*.62,.36,1.42),_.rotation.y=S*-.34,De(_,.9,.62,.2,.03,V.armorMid,[0,0,0]),De(_,.66,.42,.06,.02,V.armorDark,[0,.02,.11]),Nt(_,.56,.32,.02,V.glass,[0,.02,.15]),Nt(_,.62,.04,.04,V.metalDark,[0,.24,.13]),Nt(_,.62,.04,.04,V.metalDark,[0,-.2,.13]),c.add(_)}for(const S of[-1,1])De(c,.26,.48,1.55,.03,V.armor,[S*1,.4,.1]),De(c,.09,.34,1.22,.02,V.armorDark,[S*1.13,.4,.08]),Nt(c,.05,.05,.26,V.metalDark,[S*1.16,.63,-.42]),Nt(c,.03,.11,.03,V.metalDark,[S*1.16,.575,-.31]),Nt(c,.03,.11,.03,V.metalDark,[S*1.16,.575,-.53]),Nt(c,.03,.03,1.5,V.metalDark,[S*1.14,.62,.1]);De(c,2.02,.64,1.25,.05,V.armor,[0,.38,-1.62]),De(c,1.9,.1,1.1,.03,V.armorLight,[0,.73,-1.62]);for(const S of[-1,1])Nt(c,.06,.5,1,V.armorDark,[S*1.02,.38,-1.62]),Nt(c,.1,.12,.7,V.armorMid,[S*1.06,.55,-1.55]);De(c,1.8,.5,.08,.02,V.armorDark,[0,.38,-2.26]);for(let S=0;S<5;S++)Nt(c,1.55,.03,.05,V.dark,[0,.2+S*.09,-2.31]);for(const S of[-1,1]){const _=gs();_.position.set(S*.62,.78,-.52),_.rotation.x=-Math.PI/2,_.scale.setScalar(.86),c.add(_),Nt(c,.78,.12,.86,V.armorDark,[S*.62,.72,-.52]),s.push({group:_,cylinders:_.cylinders,side:S<0?"left":"right"})}Nt(c,.3,.22,.3,V.armorDark,[-.72,.82,.42]);const l=new zt;l.position.set(-.45,.86,.5),kt(l,new st(.16,.19,.18,16),V.armorDark,[0,0,0]),De(l,.36,.3,.38,.03,V.armor,[0,.22,0]),Nt(l,.24,.16,.04,V.glass,[0,.22,.2]),Nt(l,.4,.03,.3,V.armorDark,[0,.39,.02],[-.22,0,0]),Wn(l,.014,.24,V.metal,[.1,.44,0],[0,0,0],6),c.add(l);const h=new zt;h.position.set(.52,.82,.34),kt(h,new st(.14,.16,.14,14),V.armorDark,[0,0,0]),De(h,.34,.26,.34,.03,V.armorMid,[0,.19,0]),Nt(h,.22,.13,.04,V.glass,[0,.19,.18]),c.add(h);const d=new zt;d.position.set(.04,.79,.12),kt(d,new st(.12,.15,.1,14),V.armorDark,[0,.05,0]),De(d,.3,.22,.32,.02,V.armor,[0,.2,0]),Nt(d,.19,.13,.04,V.glass,[0,.2,.17]),Nt(d,.14,.12,.3,V.metalDark,[-.02,.24,.24]),Wn(d,.026,.66,V.dark,[.03,.25,.68],[Math.PI/2,0,0],8),c.add(d);for(const S of[-1,1]){const _=new zt;_.position.set(S*1.16,.44,-.2),_.rotation.y=S*1.25;const x=new zt;x.rotation.x=-.5,De(x,.4,.34,.1,.02,V.armorDark,[0,0,-.02]);for(let R=0;R<2;R++)for(let N=0;N<3;N++)kt(x,new st(.052,.056,.3,10),V.dark,[(N-1)*.115,(R===0?1:-1)*.085,.14],[Math.PI/2,0,0]),kt(x,new st(.04,.04,.04,10),V.metalDark,[(N-1)*.115,(R===0?1:-1)*.085,.29],[Math.PI/2,0,0]);_.add(x),c.add(_)}for(const[S,_,x]of[[-.86,-1.15,1.35],[.9,-1.25,1.25]])Wn(c,.016,x,V.dark,[S,.7+x/2,_],[0,0,0],6),Wn(c,.042,.1,V.metalDark,[S,.74,_],[0,0,0],8);Nt(c,.12,.12,.12,V.armorDark,[-.95,.66,.9]),Nt(c,.06,.06,.02,V.glass,[-.95,.66,.97]),Nt(c,.5,.05,.6,V.armorLight,[.05,.8,-.95]),Nt(c,.34,.05,.34,V.armorLight,[-.4,.81,-.9]);for(const S of[-1,1]){Zs(i,"z",[S*1.315,1.5],-3.3,3.3,.33),Zs(i,"z",[S*1.315,.72],-3.3,3.3,.4);for(const _ of[-2.2,-.4,1.5])bh(i,S*1.34,1.18,_,.34,"z");Zs(c,"z",[S*1.18,.6],-.8,.8,.26),Zs(c,"z",[S*1.18,.2],-.8,.8,.26);for(const _ of[-.5,.45])bh(c,S*1.19,.48,_,.26,"z")}Zs(i,"x",[1.94,1.2],-1.02,1.02,.29);for(const S of[-1,1])kt(i,new Sn(.2,.016,6,16),V.metalDark,[S,1.3,3.86],[0,0,0]),Nt(i,.4,.016,.016,V.metalDark,[S,1.3,3.87]),Nt(i,.016,.4,.016,V.metalDark,[S,1.3,3.87]);for(let S=0;S<3;S++)Nt(i,.08,.06,2,V.armorDark,[0,1.62,2.8+S*.15],[.15,0,0]);for(const S of[-1,1])for(let _=0;_<8;_++)Sc(i,S*1.28,1.5,-3.2+_*.85,.02,.03);for(const S of[-1,1])Nt(i,.06,.04,6.8,V.metalDark,[S*1.26,.7,-.1]);Nt(i,2,.04,.5,V.armorDark,[0,.58,3.35]),Nt(i,2,.04,.5,V.armorDark,[0,.58,-3.35]);for(const S of[-1,1]){Nt(c,.12,.08,.16,V.metalDark,[S*.85,.86,1.1]),Nt(c,.08,.06,.12,V.glass,[S*.85,.88,1.18]);for(let _=0;_<4;_++)Sc(c,S*1.12,.3,-.6+_*.4,.015,.025)}Nt(c,.3,.04,.3,V.metalDark,[0,.82,0]),Nt(c,.2,.04,.2,V.metalDark,[.4,.82,-.3]),Nt(c,.2,.04,.2,V.metalDark,[-.4,.82,-.3]);for(const[S,_]of[[-.86,-1.15],[.9,-1.25]])Wn(c,.012,.15,V.metal,[S,.7+1.35,_],[0,0,0],6),Wn(c,.008,.1,V.metal,[S,.7+1.35+.075,_],[0,0,0],6);const u=new zt;u.position.set(0,.36,1.05),c.add(u);const f=new zt;u.add(f);const g=t?.38:1;kt(f,new st(.3*g,.32*g,.5*g,8),V.armorDark,[0,0,.28*g],[Math.PI/2,0,Math.PI/8]),De(f,.7*g,.5*g,.3*g,.04,V.armorMid,[0,0,.18*g]),kt(f,new st(.34*g,.3*g,.36*g,14),V.dark,[0,0,.46*g],[Math.PI/2,0,0]),kt(f,new Sn(.31*g,.022,6,16),V.metalDark,[0,0,.62*g],[0,0,0]),kt(f,new st(.19*g,.2*g,.9*g,20),V.gun,[0,0,.5*g],[Math.PI/2,0,0]),kt(f,new st(.145*g,.148*g,1.7*g,20),V.armorDark,[0,0,1.75*g],[Math.PI/2,0,0]),kt(f,new st(.18*g,.18*g,.5*g,20),V.gun,[0,0,2.85*g],[Math.PI/2,0,0]),kt(f,new Sn(.18*g,.022,8,20),V.metalDark,[0,0,3.08*g],[0,0,0]),kt(f,new st(.145*g,.148*g,1.3*g,20),V.armorDark,[0,0,3.75*g],[Math.PI/2,0,0]);const v=t?.08:.12;kt(f,new st(v,v*1.1,t?2.6:1.2,24),V.gun,[0,0,t?2.6:4.95],[Math.PI/2,0,0]),kt(f,new st(.15*g,.14*g,.5*g,20),V.metal,[0,0,5.5*g],[Math.PI/2,0,0]),kt(f,new st(.112*g,.112*g,.06*g,20),V.metal,[0,0,5.62*g],[Math.PI/2,0,0]),kt(f,new st(.072*g,.072*g,.1*g,16),V.dark,[0,0,5.64*g],[Math.PI/2,0,0]);for(let S=0;S<4;S++)kt(f,new Sn(.152,.014,6,18),V.metalDark,[0,0,1.05+S*.42],[0,0,0]);const m=new Ee;m.position.set(0,0,t?3.9:5.72),f.add(m),Wn(u,.028,.7,V.dark,[.26,-.06,.9],[Math.PI/2,0,0],8);let p=0;function b(S,_,x){const R=(_+x)/2;for(const N of r)N.obj.rotation.x+=R/N.r*S;o.length===2&&(o[0].update(-_*S),o[1].update(-x*S)),p>.001?(p*=Math.exp(-7*S),f.position.z=-.55*p):f.position.z=0}function w(){p=1}const M=new zt;M.position.set(0,.95,-1.55),c.add(M),kt(M,new st(.18,.18,.04,24),V.metalDark,[0,0,0]),kt(M,new st(.16,.16,.02,24),V.radar,[0,.05,0]);const U=new zt;U.position.set(0,.05,0),M.add(U),kt(U,new st(.012,.014,.42,10),V.metal,[0,.22,0]),kt(U,new Sn(.05,.012,10,24),V.radar,[0,.42,0]),kt(U,new rn(.022,10,10),new ht({color:16726554,emissive:16726554,emissiveIntensity:.9,roughness:.4}),[0,.42,0]);const P=new zt;return P.position.set(0,.42,0),U.add(P),kt(P,new at(.46,.018,.02),V.radar,[0,0,0]),kt(P,new at(.02,.018,.02),V.radar,[.24,0,0]),kt(P,new at(.02,.018,.02),V.radar,[-.24,0,0]),{group:e,turret:c,gunPitch:u,muzzle:m,update:b,recoilNow:w,radar:{pivot:M,rot:U},eye:new L(0,2.3,0),apsModules:s,mark:t?{half:1.34,z:-2.5}:{half:1.3,z:-3.6}}}function bx(n=1024){const t=document.createElement("canvas");t.width=t.height=n;const e=t.getContext("2d");e.clearRect(0,0,n,n),e.strokeStyle="rgba(150, 235, 255, 0.5)",e.lineWidth=1.4,e.lineJoin="round";const i=30,s=Math.sqrt(3)*i,r=1.5*i;for(let a=-1;a*r<n+r;a++)for(let c=-1;c*s<n+s;c++){const l=c*s+(a%2?s/2:0),h=a*r;e.beginPath();for(let d=0;d<6;d++){const u=Math.PI/3*d-Math.PI/2,f=l+i*Math.cos(u),g=h+i*Math.sin(u);d===0?e.moveTo(f,g):e.lineTo(f,g)}e.closePath(),e.stroke()}const o=new ri(t);return o.wrapS=o.wrapT=Xi,o.repeat.set(18,10),o.anisotropy=4,o}function Tx(n){const t=new zt;t.name="droneDome";const e=new rn(n,72,36,0,Math.PI*2,0,Math.PI/2),i=new dt(e,new px({color:10478335,transparent:!0,opacity:.06,roughness:.1,metalness:0,side:Ve,depthWrite:!1}));i.renderOrder=2,t.add(i);const s=new dt(new rn(n*.996,48,24,0,Math.PI*2,0,Math.PI/2),new Wi({color:6539519,transparent:!0,opacity:.03,side:Qe,depthWrite:!1}));s.renderOrder=1,t.add(s);const r=new dt(new rn(n*1.002,72,36,0,Math.PI*2,0,Math.PI/2),new Wi({map:bx(),transparent:!0,opacity:.55,side:Ve,depthWrite:!1}));r.renderOrder=3,t.add(r);const o=new dt(new Bo(n*.985,n,96),new Wi({color:9430783,transparent:!0,opacity:.7,side:Ve,depthWrite:!1}));return o.rotation.x=-Math.PI/2,o.position.y=.06,o.renderOrder=3,t.add(o),t.traverse(a=>{a.isMesh&&(a.castShadow=!1,a.receiveShadow=!1,a.frustumCulled=!1)}),t}const Ui={arm:new ht({color:1315860,roughness:.55,metalness:.45}),body:new ht({color:2302755,roughness:.5,metalness:.6}),bat:new ht({color:5659488,roughness:.7,metalness:.25}),patch:new ht({color:14202170,roughness:.6,metalness:.2}),payload:new ht({color:3756074,roughness:.8,metalness:.1}),lens:new ht({color:329738,roughness:.12,metalness:.9}),lensHouse:new ht({color:1052688,roughness:.5,metalness:.5}),cmUsed:new ht({color:2236962,roughness:.9,metalness:.1})},Ax=[16724787,6750105,16777215,3837951].map(n=>new ht({color:n,emissive:n,emissiveIntensity:1.5,roughness:.2,metalness:.1})),xo=new Wt(16757854),vo=new Wt(16766106),Th=new Wt(13617856),Ah=new Wt(16742954),Rh=26,Rx=6,Cx=2.4,$s=17,wa=70*Math.PI/180,Px=7,Ix=5.5,Dx=240,wc=26,Lu=7,Ch=2.4,Mo=9.8,Lx=.32,Ph=.62,Ea=1200,Ih=4.2,Ux=6.5,Uu=5,Nx=.05,Cn=new L,Ye=new L,Fx=new L,ro=new L,ba=new L,qe=new L;let Ta=null;function Ox(n,t){const e=Math.random()*2-1,i=Math.random()*Math.PI*2,s=Uu*Math.cbrt(Math.random()),r=Math.sqrt(Math.max(0,1-e*e)),o=n.x+r*Math.cos(i)*s,a=n.y+e*s,c=n.z+r*Math.sin(i)*s,l=o-n.x,h=a-n.y,d=c-n.z,u=Math.hypot(l,h,d)||.001,f=wc+(Math.random()*2-1)*Lu,g=Math.max(.06,u/f),v=l/g,m=d/g,p=h/g+.5*Mo*g,b=.058+Math.random()*.05,w=freeFrag.length?freeFrag.pop():-1;return w>=0&&(fragMesh.setColorAt(w,FRAG_COLORS[Math.random()*FRAG_COLORS.length|0]),fragMesh.instanceColor&&(fragMesh.instanceColor.needsUpdate=!0)),shrapnel.push({px:n.x,py:n.y,pz:n.z,vx:v,vy:p,vz:m,life:g+1.8,ox:n.x,oz:n.z,sid:-1,owner:null,hit:!1,grounded:!1,idx:w,size:b,rx:Math.random()*Math.PI*2,ry:Math.random()*Math.PI*2,rz:Math.random()*Math.PI*2,wx:(Math.random()-.5)*26,wy:(Math.random()-.5)*26,wz:(Math.random()-.5)*26}),sp&&sp.spawn&&sp.spawn(n.x,n.y,n.z,v,p,m,.26+Math.random()*.18,Math.min(.95,g+.3),Math.random()<.5?xo:vo,-.02,0,0,1),shrapnel[shrapnel.length-1]}function Dh(n,t){if(!n)return t.set(0,0,0);const e=n.group;return e&&typeof e.getWorldPosition=="function"?e.getWorldPosition(t):e&&e.position?t.copy(e.position):t.set(0,0,0)}function zx(n){n.traverse(t=>{t.isMesh&&t.geometry&&t.geometry.dispose()})}function Bx(n,t,e,i,s=[],r={}){const o=[],a=r.optik||null;let c=Array.isArray(t)?t.slice():[],l=.8,h=!1;const d=e&&e>0?e:16,u=[];let f=0;const g=typeof r.terrainHeight=="function"?r.terrainHeight:()=>0,v=new rn(.5,6,4),m=new ht({color:16777215,roughness:.5,metalness:.35,emissive:16738834,emissiveIntensity:1.5}),p=[new Wt(16773312),new Wt(16761962),new Wt(16747050),new Wt(16731924)];let b=Math.random()*Math.PI*2;const w=new _i(v,m,Ea);w.instanceMatrix.setUsage(Qs),w.frustumCulled=!1,n.add(w);const M=new ue,U=new bi,P=new An,D=new L,S=new L;for(let B=0;B<Ea;B++)M.makeScale(0,0,0),w.setMatrixAt(B,M);w.instanceMatrix.needsUpdate=!0;const _=[];for(let B=Ea-1;B>=0;B--)_.push(B);const x=new rn(.5,10,8),R=new ht({color:2367259,roughness:.9,metalness:.3,emissive:8004608,emissiveIntensity:.22}),N=[];function H(B,pt,W){for(let Y=0;Y<pt;Y++){const Lt=new dt(x,R);Lt.position.copy(B),Lt.scale.setScalar(.22+Math.random()*.3),Lt.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),n.add(Lt),N.push({mesh:Lt,vx:(Math.random()-.5)*W,vy:1.5+Math.random()*W*.6,vz:(Math.random()-.5)*W,wx:(Math.random()-.5)*9,wy:(Math.random()-.5)*9,t:2.6+Math.random()*.9})}}function Q(B,pt){if(!B)return;const W={group:B,apsModules:pt||[],name:"FAOL"};c=[W];for(let Y=0;Y<o.length;Y++){const Lt=o[Y];Lt.remove||(Lt.assignedTarget=W,Lt.apsModules=W.apsModules)}}function ct(B){c=Array.isArray(B)?B.slice():[]}function q(){return h}function nt(B){if(h=!!B,h)l>.6&&(l=.6);else{for(let pt=0;pt<o.length;pt++)St(o[pt],.15);l=.8}}function Z(B){const pt=Dh(B,Cn);b+=2.39996323+(Math.random()-.5)*.4;const W=b,Y=52+Math.random()*26,Lt=.08+Math.random()*.27,tt=Y*Math.cos(Lt),rt=new L(pt.x+Math.cos(W)*tt,pt.y+6+Math.sin(Lt)*Y,pt.z+Math.sin(W)*tt),A=new zt;A.name="drone";const Mt=Math.random()/4*Math.PI*2+Math.PI/4,it=new dt(new at(.62,.035,.035),Ui.arm);it.rotation.x=Math.PI/2,it.position.set(Math.cos(Mt)*.62,.07,Math.sin(Mt)*.62),A.add(it);const wt=new dt(new at(.24,.1,.24),Ui.body);A.add(wt);const mt=new dt(new at(.18,.08,.22),Ui.bat);mt.position.set(0,.095,0),A.add(mt);const Bt=new dt(new at(.06,.04,.02),Ui.patch);Bt.position.set(.1,.1,.06),A.add(Bt);const At=new dt(new Er(.038,.11,10),new ht({color:1843230,roughness:.5,metalness:.55}));At.position.set(0,.13,.1),At.rotation.x=Math.PI/2+.18,A.add(At);const T=new dt(new st(.011,.014,.15,7),new ht({color:3357250,roughness:.6,metalness:.5}));T.position.set(0,.08,.1),T.rotation.x=Math.PI/2,A.add(T);const y=a?a.clone():new zt;y.scale.setScalar(.22),y.position.set(0,.04,0),A.add(y);const z=y.clone();z.scale.setScalar(.6),z.position.set(0,.6,0),z.rotation.x=Math.PI/2,A.add(z),A.userData.optikBurn=z;const ot=new dt(new st(.028,.025,.16,10),new ht({color:1843230,roughness:.5,metalness:.5,emissive:16731413,emissiveIntensity:0}));ot.position.set(0,-.03,0),ot.rotation.x=Math.PI/2,A.add(ot),A.userData.burnRear=ot;const ft=new dt(new rn(.08,8,8),Ui.lens);ft.position.set(0,.15,.12),A.add(ft);const lt=new dt(new at(.15,.05,.1),Ui.lensHouse);lt.position.set(0,.18,.2),A.add(lt);const Gt=[];for(let Dt=0;Dt<2;Dt++){const Qt=new dt(new rn(.032,8,8),Ax[Dt]);Qt.position.set((Math.random()-.5)*.2,(Math.random()-.5)*.1,(Math.random()-.5)*.2),Gt.push(Qt),A.add(Qt)}A.scale.setScalar(.9),A.position.copy(rt),n.add(A);const bt={mesh:A,pos:rt,velocity:new L(0,0,0),lights:Gt,triggered:!1,destroyed:!1,pendingDestroy:!1,destroyTimer:0,remove:!1,assignedTarget:B||null,meetInset:Ih+Math.random()*Ux,apsModules:B&&B.apsModules?B.apsModules:[]};return o.push(bt),bt}function St(B,pt){B.pendingDestroy||B.remove||(B.pendingDestroy=!0,B.destroyTimer=pt)}function Ft(B,pt,W,Y,Lt){if(!i)return;const tt=Lt!==void 0?Lt:wa,rt=i.spark,A=i.smoke,Mt=pt?pt.x:0,it=pt?pt.z:1;for(let wt=0;wt<W;wt++){const mt=(Math.random()-.5)*tt,Bt=Math.cos(mt),At=Math.sin(mt),T=Mt*Bt-it*At,y=Mt*At+it*Bt,z=14+Math.random()*16;rt.spawn(B.x,B.y,B.z,T*z,(.35+Math.random()*.7)*z*.55,y*z,.34+Math.random()*.4,.5+Math.random()*.45,Math.random()<.5?xo:vo,-.2,.5,1.4,1)}if(A)for(let wt=0;wt<Y;wt++){const mt=(Math.random()-.5)*tt,Bt=Math.cos(mt),At=Math.sin(mt),T=Mt*Bt-it*At,y=Mt*At+it*Bt,z=6+Math.random()*6;A.spawn(B.x,B.y,B.z,T*z,(.6+Math.random()*.8)*z,y*z,.8+Math.random()*.9,1.2+Math.random()*.9,wt%3===0?Ah:Th,1.3,1.1,2.6,.75)}}function Ht(B,pt,W){Ta=null;let Y=null,Lt=-1/0;for(let tt=0;tt<B.length;tt++){const rt=B[tt];if(!rt||!rt.group||!rt.cylinders)continue;let A=null;for(let mt=0;mt<rt.cylinders.length;mt++)if(!rt.cylinders[mt].used){A=rt.cylinders[mt];break}if(!A)continue;const Mt=rt.group.getWorldPosition(Fx).sub(pt),it=Mt.length();if(it<1e-4)continue;Mt.multiplyScalar(1/it);const wt=Mt.dot(W);wt>Lt&&(Lt=wt,Y=rt,Ta=A)}return Y?(Y.group.getWorldPosition(qe),!0):!1}function Jt(B,pt){let W=B.pos.x-pt.x,Y=B.pos.z-pt.z;const Lt=Math.hypot(W,Y);Lt>.001?(W/=Lt,Y/=Lt):(W=0,Y=1);const tt=B.meetInset>0?B.meetInset:Ih,rt=Math.max(1.5,d-tt),A=Lt>rt?(Lt-rt)/$s:0,Mt=pt.y+1.5,it=Math.max(Mt,B.pos.y-$s*.9*A);return ba.set(pt.x+W*rt,it,pt.z+Y*rt),A}function re(B,pt,W,Y){const Lt=++f;B.used=!0;const tt=B.meshes||[];for(let Mt=0;Mt<tt.length;Mt++){const it=tt[Mt];it.userData._origMat||(it.userData._origMat=it.material),it.material=Ui.cmUsed}setTimeout(()=>{B.used=!1;for(let Mt=0;Mt<tt.length;Mt++){const it=tt[Mt];it.userData._origMat&&(it.material=it.userData._origMat,delete it.userData._origMat)}},Px*1e3),ro.copy(pt).sub(qe);const rt=ro.length()||1;ro.multiplyScalar(1/rt),Ft(qe,ro,26,6,wa*.5);const A=i&&i.spark;for(let Mt=0;Mt<Dx;Mt++){const it=Math.random()*2-1,wt=Math.random()*Math.PI*2,mt=Uu*Math.cbrt(Math.random()),Bt=Math.sqrt(Math.max(0,1-it*it)),At=pt.x+Bt*Math.cos(wt)*mt,T=pt.y+it*mt,y=pt.z+Bt*Math.sin(wt)*mt,z=At-qe.x,ot=T-qe.y,ft=y-qe.z,lt=Math.hypot(z,ot,ft)||.001,Gt=wc+(Math.random()*2-1)*Lu,bt=Math.max(.06,lt/Gt),Dt=z/bt,Qt=ft/bt,C=ot/bt+.5*Mo*bt,G=.058+Math.random()*.05,k=_.length?_.pop():-1;k>=0&&(w.setColorAt(k,p[Math.random()*p.length|0]),w.instanceColor&&(w.instanceColor.needsUpdate=!0)),u.push({px:qe.x,py:qe.y,pz:qe.z,vx:Dt,vy:C,vz:Qt,life:bt+1.8,ox:qe.x,oz:qe.z,sid:Lt,owner:Y||null,hit:!1,grounded:!1,idx:k,size:G,rx:Math.random()*Math.PI*2,ry:Math.random()*Math.PI*2,rz:Math.random()*Math.PI*2,wx:(Math.random()-.5)*26,wy:(Math.random()-.5)*26,wz:(Math.random()-.5)*26}),A&&A.spawn(qe.x,qe.y,qe.z,Dt,C,Qt,.26+Math.random()*.18,Math.min(.95,bt+.3),Math.random()<.5?xo:vo,-.02,0,0,1)}return!0}function ut(B){for(let pt=0;pt<u.length;pt++){const W=u[pt];W.sid!==B||W.hit||(W.hit=!0,W.life=Math.max(W.life,1.2+Math.random()*.8),W.vx*=.14,W.vy*=.14,W.vz*=.14)}}function yt(B){if(!i)return;const pt=i.spark,W=i.smoke;if(pt)for(let Y=0;Y<30;Y++){const Lt=Math.random()*Math.PI*2,tt=3+Math.random()*7;pt.spawn(B.x,B.y,B.z,Math.cos(Lt)*tt,Math.random()*4-.5,Math.sin(Lt)*tt,.22+Math.random()*.16,1.1+Math.random()*1.2,Math.random()<.5?xo:vo,-.03,.45,0,1)}if(W)for(let Y=0;Y<10;Y++)W.spawn(B.x,B.y,B.z,(Math.random()-.5)*4,.8+Math.random()*2.2,(Math.random()-.5)*4,.5+Math.random()*.6,1.3+Math.random()*1.1,Y%3===0?Ah:Th,.7,.6,1.6,.55)}function Vt(B){if(B>0||(B=1/60),B>.05&&(B=.05),h&&(l-=B,l<=0&&o.length<Rh)){const pt=Math.min(Rx,Rh-o.length);for(let W=0;W<pt;W++){const Y=c.length?c[W%c.length]:null;Z(Y)}l=Cx}if(u.length){const pt=Ch*Ch;for(let W=u.length-1;W>=0;W--){const Y=u[W];if(Y.life-=B,!Y.grounded){const Lt=Math.exp(-.07*B);if(Y.vx*=Lt,Y.vz*=Lt,Y.vy=Y.vy*Lt-Mo*B,Y.px+=Y.vx*B,Y.py+=Y.vy*B,Y.pz+=Y.vz*B,Y.rx+=Y.wx*B,Y.ry+=Y.wy*B,Y.rz+=Y.wz*B,!Y.hit)for(let rt=0;rt<o.length;rt++){const A=o[rt];if(A.remove||A.pendingDestroy||Y.owner&&A.assignedTarget!==Y.owner)continue;const Mt=A.pos.x-Y.px,it=A.pos.y-Y.py,wt=A.pos.z-Y.pz;if(Mt*Mt+it*it+wt*wt<=pt){Y.hit=!0,Ye.copy(A.pos),Ft(Ye,null,14,4,Math.PI*2),yt(Ye),H(Ye,1,5),St(A,.35),ut(Y.sid);break}}const tt=g(Y.px,Y.pz)+Y.size*.5;Y.py<=tt&&(Y.py=tt,Y.vy=-Y.vy*Lx,Y.vx*=Ph,Y.vz*=Ph,Y.wx*=.45,Y.wy*=.45,Y.wz*=.45,Y.vy<.8&&(Y.vy=0,Y.grounded=!0))}Y.idx>=0&&(Y.life>0?(P.set(Y.rx,Y.ry,Y.rz),U.setFromEuler(P),D.setScalar(Y.size),S.set(Y.px,Y.py,Y.pz),M.compose(S,U,D),w.setMatrixAt(Y.idx,M)):(M.makeScale(0,0,0),w.setMatrixAt(Y.idx,M))),Y.life<=0&&(Y.idx>=0&&_.push(Y.idx),u.splice(W,1))}w.instanceMatrix.needsUpdate=!0}if(N.length)for(let pt=N.length-1;pt>=0;pt--){const W=N[pt];W.t-=B,W.vy-=Mo*B,W.mesh.position.x+=W.vx*B,W.mesh.position.y+=W.vy*B,W.mesh.position.z+=W.vz*B;const Y=g(W.mesh.position.x,W.mesh.position.z)+.1;W.mesh.position.y<=Y&&(W.mesh.position.y=Y,W.vy=0,W.vx*=.35,W.vz*=.35,W.wx*=.3,W.wy*=.3),W.mesh.rotation.x+=W.wx*B,W.mesh.rotation.y+=W.wy*B,W.t<.7&&W.mesh.scale.multiplyScalar(Math.max(0,1-B*2.6)),W.t<=0&&(n.remove(W.mesh),N.splice(pt,1))}for(let pt=o.length-1;pt>=0;pt--){const W=o[pt];if(W.lights&&W.lights.length){const tt=performance.now();for(let rt=0;rt<W.lights.length;rt++)W.lights[rt].material.emissiveIntensity=Math.sin(tt*.012+rt*1.7)>0?2.2:.2}const Y=W.assignedTarget;if(Dh(Y,Cn),!W.pendingDestroy){const tt=Cn.x-W.pos.x,rt=Cn.z-W.pos.z,A=Math.hypot(tt,rt);A>.001&&(W.pos.x+=tt/A*$s*B,W.pos.z+=rt/A*$s*B);const Mt=Cn.y+1.5;W.pos.y>Mt&&(W.pos.y=Math.max(Mt,W.pos.y-$s*.9*B))}if(!W.triggered){const tt=W.apsModules&&W.apsModules.length?W.apsModules:Y&&Y.apsModules||[];if(tt.length){const rt=Jt(W,Cn);if(Ye.copy(W.pos).sub(Cn),Ye.lengthSq()<1e-6&&Ye.set(0,1,0),Ye.normalize(),Ht(tt,Cn,Ye)){const A=ba.distanceTo(qe)/wc;rt<=A+Nx&&re(Ta,ba,A,W.assignedTarget)&&(W.triggered=!0)}}}if(W.pos.distanceTo(Cn)<=Ix&&(Ye.copy(W.pos).sub(Cn),Ye.y=0,Ye.lengthSq()<1e-4&&Ye.set(0,0,1),Ye.normalize(),Ft(W.pos,Ye,40,12,wa),yt(W.pos),H(W.pos,3,7),St(W,.25)),W.pendingDestroy&&(W.destroyTimer-=B,W.destroyTimer<=0&&(W.remove=!0)),W.remove){n.remove(W.mesh),zx(W.mesh),o.splice(pt,1);continue}W.mesh.position.copy(W.pos),W.mesh.rotation.y+=B*1.1}}return{drones:o,update:Vt,spawnDrone:Z,setAttack:nt,isAttackActive:q,retarget:Q,setTargets:ct}}const be=130,Xn=6,Js=3.2,Lh=[-180,-90,0,90,180],kx=-432,Hx=432,Uh=[{x:-380,half:15},{x:380,half:15}];function Gx(){const n=document.createElement("canvas");n.width=480,n.height=320;const t=n.getContext("2d");t.fillStyle="#0099b5",t.fillRect(0,0,480,110),t.fillStyle="#ffffff",t.fillRect(0,110,480,60),t.fillStyle="#1eb53a",t.fillRect(0,170,480,150),t.fillStyle="#ce1126",t.fillRect(0,107,480,7),t.fillRect(0,166,480,7),t.fillStyle="#ffffff",t.beginPath(),t.arc(80,58,34,0,Math.PI*2),t.fill(),t.fillStyle="#0099b5",t.beginPath(),t.arc(96,48,30,0,Math.PI*2),t.fill();const e=(s,r,o)=>{t.beginPath();for(let a=0;a<10;a++){const c=a*Math.PI/5-Math.PI/2,l=a%2===0?o:o*.42,h=s+Math.cos(c)*l,d=r+Math.sin(c)*l;a===0?t.moveTo(h,d):t.lineTo(h,d)}t.closePath(),t.fill()};t.fillStyle="#ffffff";for(let s=0;s<3;s++)for(let r=0;r<4;r++)e(150+r*26,30+s*24,7);const i=new ri(n);return i.colorSpace=Ce,i.anisotropy=4,i}function Vx(n,{terrainHeight:t,particles:e}){const i=new zt;i.name="chegara",n.add(i);const s=[],r=[],o=[],a=[],c=[],l=[],h=[],d=new ht({color:10132626,roughness:.9,metalness:.06,bumpScale:.02,bumpMap:null}),u=new ht({color:6842976,roughness:.92,metalness:.04});new ht({color:9605250,roughness:.95});const f=new ht({color:4872248,roughness:.78,metalness:.1}),g=new ht({color:3292197,roughness:.85}),v=new ht({color:7501952,roughness:.4,metalness:.88}),m=new ht({color:3422526,roughness:.55,metalness:.72}),p=new ht({color:1780275,roughness:.16,metalness:.65,emissive:660506,emissiveIntensity:.7}),b=new ht({color:7895920,roughness:.9}),w=new ht({color:10194540,roughness:1}),M=new ht({color:11544094,roughness:.6}),U=new ht({color:14200874,roughness:.6}),P=new ht({color:16774864,emissive:16770202,emissiveIntensity:1.8,roughness:.4}),D=new ht({color:7105378,roughness:1});new ht({color:5919556,roughness:1}),new ht({color:4868679,roughness:.95,metalness:.03});const S=Gx();new ht({map:S,side:Ve,roughness:.85});const _=new at(.42,.34,.36),x=new ue().makeScale(0,0,0);function R(C,G,k,K,j,Et,xt={}){const Pt={minX:C-K/2,maxX:C+K/2,minY:G,maxY:G+j,minZ:k-Et/2,maxZ:k+Et/2,hp:xt.hp||0,maxHp:xt.hp||0,destructible:!!xt.hp,isWall:!!xt.isWall,label:xt.label||"bino",instance:xt.instance||null,mesh:xt.mesh||null,destroyed:!1};return s.push(Pt),Pt}function N(C,G,k,K,j,Et,xt,Pt={}){const I=new dt(new at(C,G,k),xt);return I.position.set(K,j+G/2,Et),I.castShadow=!0,I.receiveShadow=!0,Pt.rotY&&(I.rotation.y=Pt.rotY),(Pt.parent||i).add(I),I}function H(C,G,k,K,j,Et,xt,Pt={}){const I=N(C,G,k,K,j,Et,xt,Pt);return R(K,j,Et,C,G,k,{...Pt,mesh:I}),I}function Q(C,G,k,K,j,Et,xt,Pt={}){const I=new dt(new st(C,G,k,Pt.seg||14),xt);return I.position.set(K,j+k/2,Et),I.castShadow=!0,I.receiveShadow=!0,(Pt.parent||i).add(I),I}function ct(C,G,k,K=0){const j=new dt(new at(1.15,.42,.62),w);return j.position.set(C,G+.21,k),j.rotation.y=K,j.castShadow=!0,j.receiveShadow=!0,i.add(j),j}function q(C){const G=be,k=t(C,G),K=15.5,j=3.1,Et=.62;for(const se of[-1,1])for(const de of[-1,1])H(Et,K,Et,C+se*j,k-.4,G+de*j,d,{hp:1100,label:"minora oyog'i"});for(const se of[5.2,10.2])N(j*2,.26,.26,C,k+se,G-j,m),N(j*2,.26,.26,C,k+se,G+j,m),N(.26,.26,j*2,C-j,k+se,G,m),N(.26,.26,j*2,C+j,k+se,G,m);H(8,.55,8,C,k+K,G,d,{hp:1400,label:"minora maydonchasi"});const xt=k+K+.55;H(5.8,3.4,5.8,C,xt,G,f,{hp:800,label:"minora kabinasi"}),N(4.8,1.05,.1,C,xt+1.15,G+2.94,p),N(4.8,1.05,.1,C,xt+1.15,G-2.94,p),N(.1,1.05,4.8,C+2.94,xt+1.15,G,p),N(.1,1.05,4.8,C-2.94,xt+1.15,G,p),N(1.1,2.1,.12,C-1.4,xt+.02,G+2.93,m),H(6.3,.3,6.3,C,xt+3.4,G,b,{hp:900,label:"minora tomi"});for(const[se,de,Ie,an]of[[0,3,6.3,.08],[0,-3,6.3,.08],[3,0,.08,6.3],[-3,0,.08,6.3]])N(Ie,.9,an,C+se,xt+3.7,G+de,v);const Pt=xt+3.7;Q(.34,.42,.55,C,Pt,G,m);const I=new zt;I.position.set(C,Pt+.55,G),i.add(I);const vt=new dt(new at(2.3,1,.08),g);vt.position.set(0,.5,.05),vt.rotation.x=-.2,vt.castShadow=!0,I.add(vt);for(let se=0;se<5;se++){const de=new dt(new at(2.1,.03,.12),v);de.position.set(0,.2+se*.16,.09),de.rotation.x=-.2,I.add(de)}const X=new dt(new at(.06,.5,.22),v);X.position.set(0,.5,-.09),I.add(X);const et=new dt(new rn(.07,8,8),new ht({color:16728632,emissive:10227466,emissiveIntensity:1.2}));et.position.set(0,1.08,0),I.add(et);const _t=new zt;_t.position.set(C,xt+3.7,G+3.1),i.add(_t);const Rt=new dt(new st(.24,.3,.55,12),m);Rt.rotation.x=Math.PI/2,Rt.position.z=.2,_t.add(Rt);const jt=new dt(new Fo(.22,12),P);jt.position.z=.48,_t.add(jt);for(const se of[-1,1]){const de=new dt(new at(.1,.5,.5),v);de.position.set(se*.22,-.1,0),_t.add(de)}const ae=new zt;ae.position.set(C+2.1,xt+3.7,G-2.1),i.add(ae);const Pe=new dt(new at(1,.28,1),m);Pe.castShadow=!0,ae.add(Pe);const oe=new dt(new at(.8,.4,.7),f);oe.position.y=.34,oe.rotation.x=-.55,oe.castShadow=!0,ae.add(oe);for(let se=0;se<3;se++){const de=new dt(new st(.09,.09,.62,10),M);de.rotation.x=Math.PI/2-.55,de.position.set((se-1)*.22,.38,-.2),ae.add(de);const Ie=new dt(new st(.095,.095,.07,10),U);Ie.rotation.x=Math.PI/2-.55,Ie.position.set((se-1)*.22,.48,-.46),ae.add(Ie)}const Be=new zt;Be.position.set(C,xt+4.5,G),i.add(Be);for(let se=0;se<6;se++){const de=se*Math.PI/3-Math.PI/6,Ie=.3,an=new dt(new st(Ie,Ie,.8,12),new ht({color:8359053,roughness:.5,metalness:.9}));an.rotation.x=Math.PI/2,an.rotation.z=de,an.position.set(0,.3,0),Be.add(an)}const mn=new dt(new at(.6,.2,.1),new ht({color:4016708,roughness:.7,metalness:.6}));mn.position.set(0,.15,0),Be.add(mn);for(const se of[-1,1]){const de=new dt(new at(.09,K,.09),v);de.position.set(C+3.5+se*.32,k+K/2,G-3.3),de.castShadow=!0,i.add(de)}for(let se=0;se<9;se++){const de=new dt(new at(.72,.06,.06),v);de.position.set(C+3.5,k+1.2+se*1.65,G-3.3),i.add(de)}for(let se=0;se<14;se++){const de=se/14*Math.PI*2,Ie=C+Math.cos(de)*5.4,an=G+Math.sin(de)*5.4;ct(Ie,t(Ie,an),an,-de)}r.push({x:C,z:G,gy:k,spin:I,lightGroup:_t,phase:Math.random()*Math.PI*2})}const nt=[],Z=[],St=[],Ft=new at(.94,.3,.28),Ht=new at(.2,.24,.24),Jt=new at(.16,.36,.32),re=new ht({color:3753006,roughness:.72,metalness:.3}),ut=new ht({color:11544094,roughness:.5,metalness:.35,emissive:2294787,emissiveIntensity:.8}),yt=new ht({color:14200874,roughness:.6});new ue;function Vt(){const C=(G,k,K)=>{const j=new _i(G,k,K.length);j.receiveShadow=!0,K.forEach((Et,xt)=>j.setMatrixAt(xt,Et)),j.instanceMatrix.needsUpdate=!0,i.add(j)};nt.length&&(C(Ft,re,nt),C(Ht,ut,Z),C(Jt,yt,St))}function B(C){const G=document.createElement("canvas");G.width=1024,G.height=160;const k=G.getContext("2d");k.fillStyle="#1d3b2a",k.fillRect(0,0,1024,160),k.strokeStyle="#d8b02a",k.lineWidth=10,k.strokeRect(8,8,1008,144),k.fillStyle="#f2f6ef",k.font="bold 72px system-ui, sans-serif",k.textAlign="center",k.textBaseline="middle",k.fillText(C,512,86);const K=new ri(G);return K.colorSpace=Ce,K.anisotropy=4,K}function pt(C,G,k,K,j,Et,xt){const Pt=new zt;Pt.position.set(k,K,j),i.add(Pt);const I=new dt(new at(Et+.4,xt+.4,.18),m);I.castShadow=!0,Pt.add(I);const vt=(X,et,_t)=>{const Rt=new dt(new si(Et,xt),new ht({map:B(X),roughness:.82}));Rt.rotation.y=et,Rt.position.z=_t,Pt.add(Rt)};return vt(C,Math.PI,-.1),vt(G,0,.1),Pt}const W=[];for(let C=kx;C<Hx;C+=Xn){const G=C+Xn/2;Lh.some(k=>Math.abs(G-k)<9)||Uh.some(k=>Math.abs(G-k.x)<k.half)||W.push(G)}const Y=new at(Xn-.06,Js,.3),Lt=new _i(Y,d,W.length);Lt.castShadow=!0,Lt.receiveShadow=!0,i.add(Lt);const tt=new at(.42,Js+.55,.42),rt=new _i(tt,u,W.length);rt.castShadow=!0,i.add(rt);const A=new st(.055,.055,Xn-.2,6);A.rotateZ(Math.PI/2);const Mt=new _i(A,m,W.length);i.add(Mt);const it=new ue,wt=new bi,mt=new L(1,1,1),Bt=new L;function At(C){const G=t(C-Xn/2,be),k=t(C+Xn/2,be),K=Math.min(G,k)-.5,j=Math.max(G,k)+Js-.1;return{base:K,top:j,h:j-K}}W.forEach((C,G)=>{const k=At(C);Bt.set(C,k.base+k.h/2,be),mt.set(1,k.h/Js,1),it.compose(Bt,wt,mt),Lt.setMatrixAt(G,it);const K=At(C-Xn/2);Bt.set(C-Xn/2,K.base+(K.h+.55)/2,be),mt.set(1,(K.h+.55)/(Js+.55),1),it.compose(Bt,wt,mt),rt.setMatrixAt(G,it),Bt.set(C,k.top+.4,be),mt.set(1,1,1),it.compose(Bt,wt,mt),Mt.setMatrixAt(G,it),R(C,k.base,be,Xn,k.h,.34,{hp:320,isWall:!0,label:"chegara paneli",instance:{mesh:Lt,index:G}})}),Lt.instanceMatrix.needsUpdate=!0,rt.instanceMatrix.needsUpdate=!0,Mt.instanceMatrix.needsUpdate=!0;function T(C,G){for(let xt=-3;xt<=3;xt++){const Pt=be+xt*7,I=t(C,Pt);N(G*2+8,.14,7.4,C,I-.06,Pt,u)}for(const xt of[-1,1]){const Pt=C+xt*(G+3.4),I=t(Pt,be+4);H(3.4,3.2,3.4,Pt,I-.3,be+4,d,{hp:900,label:"chegara posti"}),H(4,.35,4,Pt,I+2.9,be+4,b,{hp:800,label:"post tomi"}),N(2.2,1,.12,Pt,I+1.5,be+2.24,p),N(.5,.24,.3,Pt,I+3.4,be+2.6,P),l.push({x:Pt+xt*2.6,z:be-3,rot:Math.PI}),l.push({x:Pt,z:be+6.2,rot:0})}const k=C-G-1.2,K=new zt;K.position.set(k,t(k,be-4)+1.55,be-4),K.rotation.z=1.12,i.add(K);const j=new dt(new at(9,.17,.17),M);j.position.x=4.5,j.castShadow=!0,K.add(j);for(let xt=1;xt<5;xt++){const Pt=new dt(new at(.9,.19,.19),U);Pt.position.x=xt*1.85,K.add(Pt)}H(.3,1.6,.3,k,t(k,be-4),be-4,m,{hp:600,label:"shlagbaum"});const Et=t(C,be-9);Q(.16,.2,5.4,C,Et,be-9,u),pt("O'ZBEKISTON CHEGARASI","O'ZBEKISTON CHEGARASI",C,Et+5,be-9,9,1.4)}for(const C of Uh)T(C.x,C.half);for(const C of Lh)q(C);for(const[C,G]of[[-16,26],[-9,31],[9,31],[16,26],[-13,36],[13,36]])l.push({x:C,z:G,rot:0});Vt();function y(C,G,k,K=0){let j=!1;for(const Et of s){if(Et.destroyed||Et.maxY<K+.6||Et.minY>K+3.4)continue;const xt=Math.min(Math.max(C,Et.minX),Et.maxX),Pt=Math.min(Math.max(G,Et.minZ),Et.maxZ);let I=C-xt,vt=G-Pt;const X=I*I+vt*vt;if(!(X>k*k)){if(X>1e-6){const et=Math.sqrt(X),_t=k-et;C+=I/et*_t,G+=vt/et*_t}else{const et=C-Et.minX,_t=Et.maxX-C,Rt=G-Et.minZ,jt=Et.maxZ-G,ae=Math.min(et,_t,Rt,jt);ae===et?C=Et.minX-k:ae===_t?C=Et.maxX+k:ae===Rt?G=Et.minZ-k:G=Et.maxZ+k}j=!0}}return{x:C,z:G,hit:j}}function z(C,G){const k=G.x-C.x,K=G.y-C.y,j=G.z-C.z;let Et=null,xt=1.0001;for(const Pt of s){if(Pt.destroyed)continue;let I=0,vt=1,X=!1;if(Math.abs(k)<1e-8)(C.x<Pt.minX||C.x>Pt.maxX)&&(X=!0);else{let et=(Pt.minX-C.x)/k,_t=(Pt.maxX-C.x)/k;et>_t&&([et,_t]=[_t,et]),I=Math.max(I,et),vt=Math.min(vt,_t),I>vt&&(X=!0)}if(!X)if(Math.abs(K)<1e-8)(C.y<Pt.minY||C.y>Pt.maxY)&&(X=!0);else{let et=(Pt.minY-C.y)/K,_t=(Pt.maxY-C.y)/K;et>_t&&([et,_t]=[_t,et]),I=Math.max(I,et),vt=Math.min(vt,_t),I>vt&&(X=!0)}if(!X)if(Math.abs(j)<1e-8)(C.z<Pt.minZ||C.z>Pt.maxZ)&&(X=!0);else{let et=(Pt.minZ-C.z)/j,_t=(Pt.maxZ-C.z)/j;et>_t&&([et,_t]=[_t,et]),I=Math.max(I,et),vt=Math.min(vt,_t),I>vt&&(X=!0)}X||I>xt||(xt=I,Et={collider:Pt,point:new L(C.x+k*I,C.y+K*I,C.z+j*I)})}return Et}function ot(C,G,k){const K=C.clone().addScaledVector(G,k),j=z(C,K);return j?{point:j.point,distance:C.distanceTo(j.point),collider:j.collider}:null}function ft(C,G=7,k=3.4){for(let K=0;K<G;K++){const j=new dt(_,D);j.position.copy(C),j.scale.setScalar(.6+Math.random()*.8),j.castShadow=!0,n.add(j),c.push({mesh:j,vel:new L((Math.random()-.5)*k*2,2+Math.random()*k,(Math.random()-.5)*k*2),spin:new L(Math.random()*4,Math.random()*4,Math.random()*4),life:5+Math.random()*3,rest:!1})}if(c.length>70){for(let K=0;K<c.length-70;K++)n.remove(c[K].mesh);c.splice(0,c.length-70)}}function lt(C,G){if(C.destroyed)return;C.destroyed=!0,C.instance&&(C.instance.mesh.setMatrixAt(C.instance.index,x),C.instance.mesh.instanceMatrix.needsUpdate=!0),C.mesh&&(C.mesh.visible=!1);const k=G.clone();if(ft(k,10,4.2),C.isWall){const K=new dt(new at(Math.min(4.5,C.maxX-C.minX),.5,.9),D);K.position.set((C.minX+C.maxX)/2,t((C.minX+C.maxX)/2,(C.minZ+C.maxZ)/2)+.2,(C.minZ+C.maxZ)/2),K.castShadow=!0,K.receiveShadow=!0,n.add(K)}if(e&&e.smoke){for(let K=0;K<30;K++)e.smoke.spawn(k.x,k.y,k.z,(Math.random()-.5)*7,1.5+Math.random()*5,(Math.random()-.5)*7,1+Math.random()*1.2,1.6+Math.random()*1.4,new Wt(10131340),1,1.1,3,.75);for(let K=0;K<16;K++)e.spark.spawn(k.x,k.y,k.z,(Math.random()-.5)*9,Math.random()*6,(Math.random()-.5)*9,.4+Math.random()*.5,.8+Math.random()*.6,new Wt(16760944),-.6,1.2,4)}}function Gt(C,G,k){return!C||!C.destructible||C.destroyed?!1:(C.hp-=G,C.hp<=0?(lt(C,k),!0):!1)}function bt(C,G){C.cooldown=C.cooling;const k=C.pos.clone(),K=G.pos.clone();for(let j=1;j<=16;j++){const Et=k.clone().lerp(K,j/16);e&&e.spark&&e.spark.spawn(Et.x,Et.y,Et.z,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2,(Math.random()-.5)*1.2,.3,.7,new Wt(16767392),-.15,.5,2)}if(e&&e.smoke)for(let j=0;j<22;j++)e.smoke.spawn(k.x,k.y,k.z,(Math.random()-.5)*6,1+Math.random()*4,(Math.random()-.5)*6,.7+Math.random()*.8,1.2+Math.random()*1,new Wt(14210508),1.1,1,2.6,.7);!G.destroyed&&!G.pendingDestroy&&(G.pendingDestroy=!0,G.destroyTimer=.28)}let Dt=0;function Qt(C,G={}){Dt+=C;for(const k of r)k.spin.rotation.y+=C*2.1,k.lightGroup.rotation.y=Math.sin(Dt*.45+k.phase)*.85;for(const k of a){if(k.cooldown=Math.max(0,k.cooldown-C),k.turret&&(k.turret.rotation.y+=C*.55),!G.drones||k.cooldown>0)continue;let K=null,j=k.range;for(const Et of G.drones){if(Et.destroyed||Et.pendingDestroy||Et.remove)continue;const xt=Et.pos.distanceTo(k.pos);xt<j&&(j=xt,K=Et)}K&&bt(k,K)}for(let k=c.length-1;k>=0;k--){const K=c[k];if(K.life-=C,!K.rest){K.vel.y-=9.81*C,K.mesh.position.addScaledVector(K.vel,C),K.mesh.rotation.x+=K.spin.x*C,K.mesh.rotation.y+=K.spin.y*C,K.mesh.rotation.z+=K.spin.z*C;const j=t(K.mesh.position.x,K.mesh.position.z);K.mesh.position.y<=j+.18&&(K.mesh.position.y=j+.18,K.rest=!0)}K.life<=0&&(n.remove(K.mesh),c.splice(k,1))}}for(const C of a){const G=new zt,k=new Wi({color:5224191,transparent:!0,opacity:.18,side:Ve}),K=new dt(new rn(22,24,12,0,Math.PI*2,0,Math.PI/2),k);K.position.copy(C.pos),K.position.y-=2,G.add(K),new L_({color:9427199,transparent:!0,opacity:.35});for(let j=0;j<8;j++){const Et=22*(j/8+.1),xt=new dt(new Bo(Et,Et+.08,48),new Wi({color:9427199,transparent:!0,opacity:.25,side:Ve}));xt.rotation.x=-Math.PI/2,xt.position.copy(C.pos),xt.position.y-=2,G.add(xt)}i.add(G)}return{group:i,colliders:s,towers:r,compounds:o,defenses:a,resolveCircle:y,hitSegment:z,raycast:ot,damage:Gt,update:Qt,soldierSpots:l,vehicleSpots:h,borderZ:be}}const Ct={olive:new ht({color:4608568,roughness:.75,metalness:.14}),oliveDark:new ht({color:3029030,roughness:.82}),oliveLight:new ht({color:5661762,roughness:.68,metalness:.18}),steel:new ht({color:7502466,roughness:.4,metalness:.85}),dark:new ht({color:1843236,roughness:.75}),rubber:new ht({color:1316376,roughness:.97}),glass:new ht({color:1977910,roughness:.12,metalness:.65}),canvas:new ht({color:5396024,roughness:.96}),skin:new ht({color:11043424,roughness:.85}),uniform:new ht({color:4477490,roughness:.92}),uniformDark:new ht({color:2897952,roughness:.92}),helmet:new ht({color:3686954,roughness:.88}),black:new ht({color:1053461,roughness:.65,metalness:.32}),red:new ht({color:9181714,roughness:.65})};function Kt(n,t,e,i,s,r=0,o=0,a=0,c=0){const l=new dt(new at(e,i,s),t);return l.position.set(r,o,a),c&&(l.rotation.x=c),l.castShadow=!0,l.receiveShadow=!0,n.add(l),l}function Ec(n,t,e,i,s,r,o,a="z"){const c=new dt(new st(e,e,i,10),t);return a==="z"&&(c.rotation.x=Math.PI/2),a==="x"&&(c.rotation.z=Math.PI/2),c.position.set(s,r,o),c.castShadow=!0,n.add(c),c}function zs(n,t,e,i,s,r,o,a=0){const c=new zt;c.position.set(s,r,o),c.rotation.x=-a,n.add(c);const l=new dt(new st(e,e*1.1,i,10),t);l.rotation.x=Math.PI/2,l.position.z=i/2,l.castShadow=!0,c.add(l);const h=new dt(new st(e*1.6,e*1.6,i*.12,10),Ct.dark);return h.rotation.x=Math.PI/2,h.position.z=i*.96,c.add(h),c}function Jn(n,t,e,i,s,r){const o=new dt(new st(t,t,e,12),Ct.rubber);o.rotation.z=Math.PI/2,o.position.set(i,s,r),o.castShadow=!0,o.receiveShadow=!0,n.add(o);const a=new dt(new st(t*.45,t*.45,e+.04,10),Ct.oliveDark);return a.rotation.z=Math.PI/2,a.position.set(i,s,r),n.add(a),o}function br(n,t,e,i,s){for(const r of[-1,1]){Kt(n,Ct.dark,.72,s,t,r*i,e,0);for(let o=0;o<5;o++){const a=-t/2+.8+o*(t-1.6)/4;Kt(n,Ct.steel,.78,s*.45,.34,r*i,e-s*.05,a)}Jn(n,s*.34,.8,r*i,e-s*.12,-t/2+.5),Jn(n,s*.34,.8,r*i,e-s*.12,t/2-.5)}}function Wx(){const n=new zt;br(n,6.6,.62,1.45,1.05),Kt(n,Ct.olive,6.2,.85,2.9,0,1.25,0),Kt(n,Ct.olive,2.9,.55,1.1,0,1.42,2.55,-.42),Kt(n,Ct.oliveDark,2.9,.32,.5,0,1.62,2.95,-.42);const t=new dt(new st(1.55,1.8,.8,12),Ct.olive);t.position.set(0,2,-.1),t.castShadow=!0,n.add(t);for(let e=0;e<3;e++)Kt(n,Ct.oliveDark,1.95,.2,.42,0,1.82+e*.06,1.3-e*.16);return zs(n,Ct.steel,.1,4.2,0,2.02,1.5),Ec(n,Ct.dark,.2,.55,.75,2.4,-.3,"y"),Kt(n,Ct.oliveDark,.5,.4,.9,-1.6,2.25,-1),Ec(n,Ct.steel,.02,1.6,1,2.6,-1.2,"y"),Kt(n,Ct.oliveDark,2.6,.5,.4,0,1,-3.15),{group:n,w:3.9,d:7.4,h:2.7,label:"T-72 tanki"}}function Xx(){const n=new zt;br(n,6.4,.6,1.36,.95),Kt(n,Ct.olive,6,1,2.8,0,1.2,-.1),Kt(n,Ct.olive,2.8,.55,1.2,0,1.42,2.5,-.5),Kt(n,Ct.oliveDark,2.9,.3,.6,0,1.68,2.9,-.5);const t=new dt(new st(1.15,1.32,.72,10),Ct.oliveLight);t.position.set(0,1.95,-.2),t.castShadow=!0,n.add(t),zs(n,Ct.steel,.075,2.9,0,2,.9,.06);const e=Kt(n,Ct.oliveDark,.26,.24,1.5,.85,2.35,.4);e.rotation.x=-.1,Kt(n,Ct.dark,.6,.4,.3,-.9,2.3,.2),Kt(n,Ct.oliveDark,2.6,.35,.32,0,.98,-3);for(let i=0;i<3;i++)Kt(n,Ct.glass,.4,.34,.06,-.6+i*.6,1.75,2.05);return{group:n,w:3.6,d:7,h:2.6,label:"BMP-2 piyoda jang mashinasi"}}function Yx(){const n=new zt;Kt(n,Ct.olive,7.2,1.25,2.9,0,1.15,0),Kt(n,Ct.olive,2.9,.85,1.2,0,1.35,3,-.55),Kt(n,Ct.oliveDark,3,.25,.5,0,1.7,3.35,-.55);for(const e of[-1,1])for(const i of[-2.4,-.85,.85,2.4])Jn(n,.62,.42,e*1.5,.62,i);const t=new dt(new st(1.1,1.25,.66,10),Ct.oliveLight);t.position.set(0,1.95,-.3),t.castShadow=!0,n.add(t),zs(n,Ct.steel,.08,2.5,0,2,.8,.08),Kt(n,Ct.dark,.5,.36,.3,-.75,2.25,-.1);for(const e of[-1,1])Kt(n,Ct.glass,.34,.32,.06,e*.7,1.55,2.85);return Kt(n,Ct.oliveDark,.9,.5,.5,0,1.9,-2.7,0),{group:n,w:3.7,d:7.6,h:2.6,label:"BTR-82A zirhli transportyori"}}function qx(){const n=new zt;return br(n,6.5,.66,1.42,1),Kt(n,Ct.olive,6,.95,2.95,0,1.2,0),Kt(n,Ct.olive,3,.6,1.2,0,1.42,2.6,-.45),Kt(n,Ct.olive,3.5,1.4,3.2,0,1.95,-.3),Kt(n,Ct.oliveDark,3.6,.3,3.3,0,2.7,-.3),zs(n,Ct.steel,.13,4.4,0,2.15,1.2,.12),Kt(n,Ct.oliveDark,.7,.5,.5,.9,2.8,-.4),Ec(n,Ct.steel,.02,1.4,-.9,3,-.6,"y"),{group:n,w:3.9,d:7.6,h:3,label:"2S1 «Gvozdika» o'ziyurar dastasi"}}function Zx(){const n=new zt;Kt(n,Ct.oliveDark,7.8,.45,2.3,0,.95,0),Kt(n,Ct.olive,2.5,1.7,2.3,0,1.75,2.6),Kt(n,Ct.olive,2.3,.8,1,0,1.4,3.7),Kt(n,Ct.glass,2.1,.7,.08,0,2.05,3.78);for(const i of[-1,1])Jn(n,.58,.4,i*1.25,.6,3.2),Jn(n,.58,.4,i*1.25,.6,-.2),Jn(n,.58,.4,i*1.25,.6,-2.9);Kt(n,Ct.oliveDark,5.4,.4,2.3,0,1.25,-1.2),Kt(n,Ct.oliveDark,3,.5,1.4,0,1.6,-3.6);const t=new zt;t.position.set(0,2.15,-1.3),t.rotation.x=-.42,n.add(t);const e=new st(.075,.075,3.1,8);for(let i=0;i<10;i++)for(let s=0;s<4;s++){const r=new dt(e,Ct.oliveDark);r.rotation.x=Math.PI/2,r.position.set((s-1.5)*.19,(i-4.5)*.19,0),r.castShadow=!0,t.add(r)}return Kt(n,Ct.olive,1,.3,.5,0,2.3,-3.4),Kt(n,Ct.dark,.5,.4,.3,-1,2.5,2.4),{group:n,w:3.4,d:8.4,h:3.2,label:"BM-21 «Grad» raketa tizimi"}}function Kx(){const n=new zt;n.name="heavyLauncher",Kt(n,Ct.oliveDark,9,.5,2.5,0,0,0),Kt(n,Ct.olive,2.5,2,2.3,0,1.8,3),Kt(n,Ct.olive,2.1,.7,.08,0,2.05,3.78);const t=new zt;t.position.set(0,2.5,0),t.rotation.x=-.3,n.add(t);const e=.9;for(let h=0;h<3;h++){const d=h*(Math.PI*2/3),u=Math.sin(d)*e,f=Math.cos(d)*e,g=new ht({color:5926488,roughness:.6,metalness:.4}),v=new dt(new st(.22,.28,3.5,16),g);v.rotation.x=Math.PI/2,v.position.set(u,0,f),t.add(v);const m=new ht({color:4872248,roughness:.7,metalness:.3}),p=new dt(new st(.22,.22,.1,16),m);p.rotation.x=Math.PI/2,p.position.set(u,1.75,f),t.add(p);const b=new dt(new st(.22,.22,.1,16),m);b.rotation.x=Math.PI/2,b.position.set(u,.25,f),t.add(b);const w=new ht({color:4082742,roughness:.8,metalness:.5});for(let U=0;U<4;U++){const P=U*Math.PI/2,D=new dt(new st(.012,.012,.3,8),w);D.rotation.x=Math.PI/2;const S=Math.sin(P)*.22,_=Math.cos(P)*.22;D.position.set(u+S,.8+U*.4,f+_),t.add(D)}const M=new dt(new at(.08,.04,.02),new ht({color:2964004,roughness:.9,metalness:.8}));M.position.set(u,1.6,f),t.add(M)}const i=new zt;i.position.set(0,-.3,0);for(let h=0;h<6;h++){const d=h*Math.PI/3-Math.PI/6,u=.14,f=new dt(new st(u,u,.6,12),new ht({color:8359053,roughness:.5,metalness:.9}));f.rotation.x=Math.PI/2,f.rotation.z=d,f.position.set(0,.3,0),i.add(f)}const s=new dt(new at(.8,.3,.2),new ht({color:4016708,roughness:.7,metalness:.6}));s.position.set(0,.15,0),t.add(s),t.add(i);const r=new dt(new at(3.5,.3,2.2),new ht({color:5926488,roughness:.8,metalness:.3}));r.position.set(0,.15,0),n.add(r);for(const h of[-1,1])for(const d of[-1,1]){const u=new dt(new st(.45,.45,.8,12),Ct.rubber);u.rotation.z=Math.PI/2,u.position.set(h*1.1,.4,d*.9),n.add(u);const f=new dt(new st(.2,.2,.85,10),Ct.oliveDark);f.rotation.z=Math.PI/2,f.position.set(h*1.1,.4,d*.9),n.add(f)}for(const h of[-1,1]){const d=new dt(new at(.3,.1,1.8),new ht({color:4082742,roughness:.9,metalness:.7}));d.position.set(0,.05,h*.6),n.add(d)}const o=new dt(new st(.15,.15,1.2,12),new ht({color:8359053,roughness:.6,metalness:.9}));o.rotation.x=Math.PI/2,o.position.set(0,.6,0),n.add(o);const a=new dt(new at(.1,.05,1.5),new ht({color:5926488,roughness:.9,metalness:.3}));a.rotation.x=Math.PI/2,a.position.set(0,1.6,0),n.add(a);const c=new dt(new st(.08,.08,.6,12),new ht({color:8359053,roughness:.7,metalness:.9}));c.rotation.x=Math.PI/2,c.position.set(0,1.1,0),n.add(c);const l=new dt(new si(4,4),new ht({color:0,transparent:!0,opacity:.2}));return l.rotation.x=-Math.PI/2,l.position.set(0,.01,0),n.add(l),{group:n,w:4,d:4.5,h:3,label:"Yuqori kuchli raketka launcher BM-30 Smerch"}}function $x(){const n=new zt;br(n,6.4,.62,1.4,1.02),Kt(n,Ct.olive,6,.95,2.9,0,1.2,0),Kt(n,Ct.olive,2.9,.6,1.1,0,1.42,2.5,-.45),Kt(n,Ct.olive,3.3,1.5,3.4,0,1.95,-.2),Kt(n,Ct.oliveDark,3.4,.3,3.5,0,2.75,-.2);for(let e=0;e<4;e++)zs(n,Ct.steel,.05,2.4,-.9+e*.6,2.2,1.4,.22);const t=Kt(n,Ct.oliveDark,1.6,.12,1,0,3.05,-1.5);return t.rotation.x=.35,Kt(n,Ct.dark,.3,.5,.3,0,2.9,-1.5),{group:n,w:3.8,d:7.4,h:3.2,label:"ZSU-23-4 «Shilka» zenit qurilmasi"}}function Jx(){const n=new zt;br(n,6.2,.6,1.32,.95),Kt(n,Ct.olive,6,1.15,2.7,0,1.2,0),Kt(n,Ct.olive,2.7,.5,.9,0,1.42,2.6,-.35),Kt(n,Ct.oliveDark,2.7,.3,.4,0,1.62,2.95,-.35);const t=new dt(new st(.7,.8,.55,10),Ct.oliveDark);t.position.set(.4,2,-.4),t.castShadow=!0,n.add(t),zs(n,Ct.steel,.055,1.3,.4,2.05,.2);for(const e of[-1,1])Kt(n,Ct.glass,.3,.3,.06,e*.75,1.75,2.55);return{group:n,w:3.5,d:6.8,h:2.5,label:"MT-LB zirhli tyagachi"}}function jx(){const n=new zt;Kt(n,Ct.oliveDark,8,.45,2.3,0,.95,0),Kt(n,Ct.olive,2.4,1.8,2.3,0,1.8,2.7),Kt(n,Ct.olive,2.2,.9,1.1,0,1.45,3.9),Kt(n,Ct.glass,2,.75,.08,0,2.1,3.88),Kt(n,Ct.canvas,5.2,2.2,2.35,0,2.35,-1.5),Kt(n,Ct.dark,5.2,.12,2.4,0,3.45,-1.5);for(const t of[-1,1])Jn(n,.6,.42,t*1.25,.62,3.2),Jn(n,.6,.42,t*1.25,.62,-.4),Jn(n,.6,.42,t*1.25,.62,-3);return Kt(n,Ct.steel,.3,.3,.2,-1,1.4,3.95),Kt(n,Ct.oliveDark,.6,.4,.3,1,2.4,2.4),{group:n,w:3.4,d:8.6,h:3.5,label:"Ural-4320 yuk mashinasi"}}const Qx={t72:Wx,bmp2:Xx,btr82a:Yx,"2s1":qx,bm21:Zx,heavyLauncher:Kx,shilka:$x,mtlb:Jx,ural:jx};function tv(){const n=(e,i,s,r,o,a)=>{const c=new at(e,i,s);return c.translate(r,o,a),c},t=(e,i,s,r,o=Math.PI)=>{const a=new rn(e,10,8,0,Math.PI*2,0,o);return a.translate(i,s,r),a};return{uniform:zi([n(.17,.64,.19,-.11,.48,0),n(.17,.64,.19,.11,.48,0),n(.44,.64,.24,0,1.1,0),n(.13,.58,.17,-.28,1.08,.02),n(.13,.58,.17,.28,1.08,.02)]),uniformDark:zi([n(.48,.46,.3,0,1.18,0)]),skin:zi([t(.11,0,1.56,.01)]),helmet:zi([t(.135,0,1.58,.005,Math.PI*.62)]),black:zi([n(.06,.1,.72,.29,1.04,.24),n(.07,.24,.1,.29,.92,.12),n(.11,.15,.2,.29,1.1,-.12)]),dark:zi([n(.16,.15,.3,-.11,.08,.03),n(.16,.15,.3,.11,.08,.03)])}}function ev(n,{terrainHeight:t,vehicleSpots:e=[],soldierSpots:i=[]}){const s=new zt;s.name="garnizon",n.add(s);const r=[],o=[];let a=0;for(const m of e){const p=Qx[m.type];if(!p)continue;const b=p(),w=t(m.x,m.z);b.group.position.set(m.x,w,m.z),b.group.rotation.y=m.rot,s.add(b.group);const M=Math.abs(Math.sin(m.rot))>.7,U=M?b.d:b.w,P=M?b.w:b.d;r.push({minX:m.x-U/2,maxX:m.x+U/2,minY:w,maxY:w+b.h,minZ:m.z-P/2,maxZ:m.z+P/2,hp:520,maxHp:520,destructible:!0,isWall:!1,label:b.label,instance:null,mesh:b.group,destroyed:!1})}const c=[];if(i.length){const m=tv(),p={uniform:Ct.uniform,uniformDark:Ct.uniformDark,skin:Ct.skin,helmet:Ct.helmet,black:Ct.black,dark:Ct.dark};for(const b of Object.keys(m)){const w=new _i(m[b],p[b],i.length);w.castShadow=!0,w.receiveShadow=!0,w.frustumCulled=!1,s.add(w),c.push(w)}}for(const m of i)o.push({x:m.x,z:m.z,y:t(m.x,m.z),rot:m.rot,phase:Math.random()*Math.PI*2});const l=new ue,h=new bi,d=new L,u=new L(1,1,1),f=new L(0,1,0);function g(m){for(let p=0;p<o.length;p++){const b=o[p],w=m*.6+b.phase;d.set(b.x,b.y+Math.sin(w*1.4)*.012,b.z),h.setFromAxisAngle(f,b.rot+Math.sin(w*.35)*.16),l.compose(d,h,u);for(const M of c)M.setMatrixAt(p,l)}for(const p of c)p.instanceMatrix.needsUpdate=!0}g(0);function v(m){a+=m,g(a)}return{group:s,colliders:r,update:v,soldiers:o}}function nv(){return Du({wheels:!0})}const iv=3489584,sv=2106648,rv=4213310;function ov(){const t=document.createElement("canvas");t.width=t.height=256;const e=t.getContext("2d");e.fillStyle="#2e342c",e.fillRect(0,0,256,256);const i=(r,o,a,c)=>{e.fillStyle=r;for(let l=0;l<o;l++){const h=Math.random()*256,d=Math.random()*256,u=a+Math.random()*(c-a);e.beginPath();const f=7+Math.floor(Math.random()*4);for(let g=0;g<=f;g++){const v=g/f*Math.PI*2,m=u*(.62+Math.random()*.55),p=h+Math.cos(v)*m,b=d+Math.sin(v)*m;g===0?e.moveTo(p,b):e.lineTo(p,b)}e.closePath(),e.fill()}};i("#353f30",26,14,34),i("#202518",20,10,26),i("#3d4a35",16,8,20),i("#3b3226",10,6,16);for(let r=0;r<900;r++)e.fillStyle=Math.random()<.5?"rgba(120,126,104,0.10)":"rgba(16,18,14,0.12)",e.fillRect(Math.random()*256,Math.random()*256,1+Math.random()*2,1+Math.random()*2);const s=new ri(t);return s.wrapS=s.wrapT=Xi,s.repeat.set(2,2),s.colorSpace=Ce,s}const Nu=ov(),Nh=new ht({color:1382164,roughness:.96,metalness:.02}),wn=new ht({color:9804709,roughness:.38,metalness:.9}),Je=new ht({color:4738118,roughness:.45,metalness:.75}),lr=new ht({color:857620,roughness:.12,metalness:.8}),Fu=new ht({color:15262404,emissive:16773824,emissiveIntensity:.55,roughness:.15,metalness:.1}),Ou=new ht({color:4853514,emissive:12590858,emissiveIntensity:.7,roughness:.4}),bc=new ht({color:1316890,roughness:.6,metalness:.3}),bs=new ht({color:16777215,map:Nu,roughness:.78,metalness:.16}),nn=new ht({color:12173485,map:Nu,roughness:.72,metalness:.18}),ce=new ht({color:sv,roughness:.8,metalness:.12}),sn=new ht({color:rv,roughness:.68,metalness:.2});new ht({color:iv,roughness:.74,metalness:.2});function xi(n,t,e,i,s,r){const o=new zt,a=.26,c=.26,l=t*a+.12,h=n*c+.12;o.add(new dt(new at(l,h,.14),e)),o.add(new dt(new at(l-.04,h-.04,.04),i)),o.add(new dt(new at(l-.1,h-.1,.02),e));const d=[];for(let u=0;u<n;u++)for(let f=0;f<t;f++){const g=(f-(t-1)/2)*a,v=(u-(n-1)/2)*c,m=[new dt(new st(.12,.12,.08,10),r),new dt(new st(.072,.072,.13,10),s),new dt(new st(.028,.028,.1,8),e)],p=[.01,.03,.06];for(let b=0;b<m.length;b++){const w=m[b];w.position.set(g,v,p[b]),w.rotation.x=Math.PI/2,o.add(w)}d.push({used:!1,meshes:m})}return o.cylinders=d,o}function zu(){return{housing:new ht({color:3357740,roughness:.78,metalness:.18}),face:new ht({color:2501920,roughness:.74,metalness:.2}),tube:new ht({color:1053200,roughness:.7,metalness:.3}),rim:new ht({color:7305064,roughness:.45,metalness:.8})}}function av(){const n=new zt;n.name="QALQON";const t=zu();for(const h of[-.92,.92])gt(n,new at(5,.3,.28),ce,.1,.98,h);gt(n,new at(5.25,.86,2.4),bs,.05,1.4,0),gt(n,new at(1.5,.78,2.34),bs,2,1.62,0),gt(n,new at(.9,.1,2.36),sn,2.62,1.98,0,0,0,-.24),gt(n,new at(1.75,.12,2.42),sn,1.42,2.02,0,0,0,-.55),gt(n,new at(3.3,1.12,2.36),bs,-.72,2.06,0),gt(n,new at(3.34,.1,2.4),sn,-.72,2.66,0);for(const h of[-1,1])gt(n,new at(3.6,.6,.09),sn,-.6,1.62,h*1.22),gt(n,new at(1.28,1,.08),nn,-.35,2.02,h*1.21),gt(n,new at(.1,.06,.1),wn,-.34,1.92,h*1.27),gt(n,new at(.06,.24,.05),Je,-1,2.02,h*1.24),gt(n,new at(.26,.2,.07),lr,.22,2.34,h*1.22),gt(n,new at(1.7,.09,.52),ce,1.58,1.16,h*1.08),gt(n,new at(1.7,.09,.52),ce,-1.55,1.16,h*1.08),gt(n,new at(.4,.05,.16),Je,-1.15,1,h*1.26),gt(n,new st(.014,.018,1.3,6),Je,-2.1,3.3,h*.82);gt(n,new at(.14,.86,2.3),nn,2.78,1.5,0);for(let h=0;h<5;h++)gt(n,new at(.06,.07,1.5),ce,2.85,1.2+h*.14,0);for(const h of[-.78,.78])gt(n,new st(.15,.15,.1,14),ce,2.9,1.86,h,0,0,Math.PI/2),gt(n,new st(.12,.12,.04,14),Fu,2.95,1.86,h,0,0,Math.PI/2),gt(n,new at(.07,.1,.16),bc,2.9,1.56,h*1.05);gt(n,new at(.34,.42,2.46),ce,3,1.02,0),gt(n,new st(.11,.11,.5,12),Je,3.14,1.06,0,0,0,Math.PI/2),gt(n,new st(.05,.05,.26,8),wn,3.18,.86,0,0,0,Math.PI/2);for(const h of[-.86,.86])gt(n,new at(.14,.22,.1),wn,3.16,.88,h);gt(n,new at(.1,.78,2.16),nn,1.28,2.42,0,0,0,.36);for(const h of[-.7,0,.7])gt(n,new at(.06,.6,.62),lr,1.24,2.44,h,0,0,.36);for(const h of[-.36,.36])gt(n,new at(.05,.44,.05),ce,1.19,2.05,h,0,0,.36);for(const h of[-1,1])gt(n,new at(.72,.5,.07),lr,.55,2.4,h*1.2);gt(n,new st(.42,.44,.1,18),sn,-1.25,2.73,-.45),gt(n,new st(.4,.4,.06,18),ce,-1.25,2.8,-.45),gt(n,new at(.3,.05,.05),wn,-1.25,2.85,-.05),gt(n,new at(1.1,.09,.9),nn,-.1,2.74,.55),gt(n,new st(.03,.03,.5,6),wn,-.1,2.78,.1,0,0,Math.PI/2);const e=new zt;e.position.set(.15,2.76,-.5),n.add(e),e.add(gt(e,new st(.5,.54,.3,18),nn,0,.16,0)),e.add(gt(e,new st(.44,.44,.06,18),ce,0,.33,0));for(const h of[-.42,.42])e.add(gt(e,new at(.62,.42,.05),sn,.16,.5,h));const i=new zt;i.position.set(.04,.5,0),e.add(i);const s=new zt;i.add(s),s.add(gt(s,new at(.26,.3,.26),ce,0,-.02,0)),s.add(gt(s,new at(.5,.22,.2),Je,.34,0,0)),s.add(gt(s,new st(.045,.05,1.05,12),Je,1.02,0,0,0,0,Math.PI/2)),s.add(gt(s,new st(.075,.075,.16,12),wn,1.56,0,0,0,0,Math.PI/2)),s.add(gt(s,new at(.34,.26,.2),nn,-.22,-.02,.3)),s.add(gt(s,new at(.2,.12,.16),bc,.06,.2,0));for(const h of[-.36,.36])e.add(gt(e,new st(.018,.018,.24,6),wn,-.05,.5,h,0,0,Math.PI/2));const r=new Ee;r.position.set(1.66,0,0),s.add(r);let o=0;const a=[],c=(h,d)=>(n.add(h),a.push({group:h,cylinders:h.cylinders,side:d}),h);for(const h of[-.72,.72]){const d=xi(2,3,t.housing,t.face,t.tube,t.rim);d.position.set(2.92,1.22,h),d.rotation.y=Math.PI/2,d.scale.setScalar(1.05),c(d,h>0?"right":"left")}for(const h of[-1,1])for(const d of[-1.5,-.2]){const u=xi(2,3,t.housing,t.face,t.tube,t.rim);u.position.set(d,1.72,h*1.3),u.rotation.y=h>0?0:Math.PI,c(u,h>0?"right":"left")}for(const h of[-.6,.6]){const d=xi(2,3,t.housing,t.face,t.tube,t.rim);d.position.set(-2.52,1.86,h),d.rotation.y=-Math.PI/2,d.scale.setScalar(.95),c(d,"rear")}const l=xi(2,3,t.housing,t.face,t.tube,t.rim);l.position.set(1,2.86,.42),l.rotation.y=Math.PI/2,l.scale.setScalar(.95),c(l,"top"),gt(n,new st(.22,.24,.16,12),ce,1,2.74,.42);for(const h of[-1,1])for(let d=0;d<3;d++){const u=gt(n,new st(.07,.07,.26,10),ce,-2.35+d*.2,2.5,h*1.1);u.rotation.set(0,0,-1.1),u.rotation.z=-1.15}gt(n,new at(.12,1.05,1.5),nn,-2.4,2.06,0),gt(n,new at(.07,.1,.28),wn,-2.46,2.06,.35);for(const h of[-.85,.85])gt(n,new at(.07,.18,.2),Ou,-2.44,1.42,h);bo(n,-2.35,1.55,1.16,.5,.3);for(const h of[-.45,-.05])gt(n,new at(.26,.42,.34),sn,-2.1,1.32,h),gt(n,new at(.28,.05,.36),ce,-2.1,1.54,h);gt(n,new st(.16,.16,1.3,10),nn,-1.9,2.76,.72,0,0,Math.PI/2),gt(n,new st(.07,.07,1.1,8),Je,-1.6,2.4,-1.16);for(const h of[1.62,-1.6])for(const d of[-1.06,1.06])bo(n,h,.68,d,.68,.5);for(const h of[1.62,-1.6])for(const d of[-1.06,1.06])gt(n,new at(1.5,.06,.5),ce,h,1.34,d*1);return{group:n,turret:e,gunPitch:i,muzzle:r,apsModules:a,update(h){o>.001?(o*=Math.exp(-16*h),s.position.x=-.15*o):s.position.x=0},recoilNow(){o=1}}}function cv(){const n=new zt;n.name="S-400";const t=zu();for(const u of[-.98,.98])gt(n,new at(10.4,.34,.34),ce,0,1,u);gt(n,new at(9.6,.28,2.5),bs,-.1,1.34,0);for(const u of[-1,1])gt(n,new at(9.4,.5,.16),nn,-.1,1.14,u*1.22);gt(n,new at(1,.9,2.44),ce,-4.95,1.5,0),gt(n,new at(2.55,1.72,2.5),bs,3.85,2.2,0),gt(n,new at(2.62,.12,2.56),sn,3.85,3.08,0),gt(n,new at(.12,.86,2.16),lr,5.05,2.56,0,0,0,.12);for(const u of[-.5,.5])gt(n,new at(.05,.5,.05),ce,5,2.16,u,0,0,.35);for(const u of[-1,1])gt(n,new at(.9,.56,.08),lr,4.3,2.5,u*1.26),gt(n,new st(.022,.022,.44,6),Je,4.75,2.86,u*1.42),gt(n,new at(.08,.3,.16),ce,4.75,3.12,u*1.46);for(let u=0;u<5;u++)gt(n,new at(.08,.075,1.9),ce,5.1,1.5+u*.14,0);for(const u of[-.86,.86])gt(n,new st(.16,.16,.1,14),ce,5.12,1.24,u,0,0,Math.PI/2),gt(n,new st(.13,.13,.05,14),Fu,5.17,1.24,u,0,0,Math.PI/2);gt(n,new at(.36,.5,2.6),ce,5.2,1.02,0),gt(n,new st(.3,.32,.12,14),sn,3.9,3.16,-.6),gt(n,new st(.018,.022,1.7,6),Je,3.2,3.9,.9),gt(n,new at(2,1.05,2.4),nn,-4.05,1.95,0),gt(n,new at(2.02,.1,2.42),sn,-4.05,2.5,0);for(let u=0;u<4;u++)gt(n,new at(.07,.42,1.9),ce,-3.9-u*.16,1.95,0);for(const u of[-1,1])gt(n,new st(.34,.34,.3,14),Je,-4.4,2,u*1.3,0,0,Math.PI/2),gt(n,new st(.16,.16,.34,12),ce,-4.4,2,u*1.3,0,0,Math.PI/2);gt(n,new st(.09,.09,1.3,8),Je,2.3,2.1,-1.3),bo(n,-5.6,1.36,0,.5,.28);const e=new zt;e.position.set(-3.35,1.85,0),e.rotation.z=1.33,n.add(e),e.add(gt(e,new at(7,.22,2.72),ce,3.35,-.9,0));for(const u of[-1.3,1.3]){e.add(gt(e,new at(7,.18,.18),sn,3.35,.9,u));for(let f=0;f<4;f++)e.add(gt(e,new at(.14,1.95,.14),nn,.4+f*2,0,u))}for(let u=0;u<4;u++)e.add(gt(e,new at(.16,.16,2.78),nn,.4+u*2,.9,0));e.add(gt(e,new st(.16,.16,2.7,12),Je,0,-.95,0,0,0,Math.PI/2));const i=(u,f)=>{e.add(gt(e,new st(.62,.62,6.3,20),bs,3.4,u,f,0,0,Math.PI/2)),e.add(gt(e,new st(.36,.62,.85,20),sn,6.95,u,f,0,0,Math.PI/2)),e.add(gt(e,new st(.2,.36,.18,18),Ou,7.4,u,f,0,0,Math.PI/2)),e.add(gt(e,new st(.64,.64,.22,20),ce,.25,u,f,0,0,Math.PI/2));for(const g of[1.6,3.4,5.6])e.add(gt(e,new st(.645,.645,.1,20),ce,g,u,f,0,0,Math.PI/2));e.add(gt(e,new at(4.6,.06,.04),sn,3.6,u+.6,f+.4))};for(const u of[-.66,.66])for(const f of[-.72,.72])i(u,f);const s=new Ee;s.position.set(7.55,0,0),e.add(s);const r=Math.cos(1.33),o=Math.sin(1.33);for(const u of[-1,1]){const f=new L(.2,1.5,u*1.12),g=new L(-3.35+2.5*r- -.95*o,1.85+2.5*o+-.95*r,u*1.12);Fh(n,f,g,.11,wn);const v=f.clone().lerp(g,.32);Fh(n,f,v,.15,ce)}for(const u of[3.4,-3.2])for(const f of[-1.3,1.3])gt(n,new st(.12,.12,.9,10),wn,u,.9,f),gt(n,new st(.11,.11,.7,8),Je,u,.42,f),gt(n,new at(.5,.1,.5),ce,u,.12,f);const a=new zt;a.position.set(-4.9,1.5,0),n.add(a),a.add(gt(a,new st(.1,.12,2.4,10),ce,0,1.2,0)),a.add(gt(a,new at(.34,.5,.9),sn,0,2.4,0)),a.add(gt(a,new at(.08,.34,.7),ce,.2,2.4,0));const c=new dt(new at(.1,.42,.86),nn);c.position.set(.26,2.42,0),a.add(c);for(const u of[-.3,0,.3])a.add(gt(a,new at(.04,.3,.1),bc,.32,2.42,u));for(const u of[-.5,.5])a.add(gt(a,new st(.016,.02,1.5,6),Je,0,3.2,u));const l=[],h=(u,f,g)=>(f.add(u),l.push({group:u,cylinders:u.cylinders,side:g}),u);for(const u of[-1,1]){const f=xi(2,3,t.housing,t.face,t.tube,t.rim);f.position.set(3.45,2.16,u*1.38),f.rotation.y=u>0?0:Math.PI,h(f,n,u>0?"right":"left");for(const g of[-.4,-2.8]){const v=xi(2,3,t.housing,t.face,t.tube,t.rim);v.position.set(g,1.5,u*1.34),v.rotation.y=u>0?0:Math.PI,v.scale.setScalar(.92),h(v,n,u>0?"right":"left")}}gt(n,new at(.7,.32,.94),ce,3.85,3.28,0);const d=xi(2,2,t.housing,t.face,t.tube,t.rim);d.position.set(3.85,3.56,0),d.rotation.y=Math.PI/2,h(d,n,"top");for(const u of[1.2,4.4])for(const f of[-1,1]){const g=xi(2,3,t.housing,t.face,t.tube,t.rim);g.position.set(u,.02,f*1.46),g.rotation.y=f>0?0:Math.PI,g.scale.setScalar(.9),e.add(gt(e,new at(.12,.44,.14),ce,u,.02,f*1.37)),h(g,e,f>0?"raised-right":"raised-left")}for(const u of[3.35,1.55,-1.35,-3.35])for(const f of[-1.26,1.26])bo(n,u,.7,f,.7,.56),gt(n,new at(1.6,.07,.6),ce,u,1.5,f);return{group:n,turret:null,gunPitch:null,steerPart:e,muzzle:s,apsModules:l,update(){},recoilNow(){}}}function Fh(n,t,e,i,s){const r=new L().subVectors(e,t),o=r.length();if(o<.001)return null;const a=new dt(new st(i,i,o,10),s);return a.position.copy(t).addScaledVector(r,.5),a.quaternion.setFromUnitVectors(new L(0,1,0),r.normalize()),a.castShadow=!0,a.receiveShadow=!0,n.add(a),a}function gt(n,t,e,i=0,s=0,r=0,o=0,a=0,c=0){const l=new dt(t,e);return l.position.set(i,s,r),(o||a||c)&&l.rotation.set(o,a,c),l.castShadow=!0,l.receiveShadow=!0,n.add(l),l}function bo(n,t,e,i,s,r){const o=new zt;o.position.set(t,e,i),n.add(o),o.add(gt(o,new st(s,s,r,20),Nh,0,0,0,Math.PI/2));for(let a=0;a<16;a++){const c=a/16*Math.PI*2,l=s-.012,h=gt(o,new at(.085,.055,r*.88),Nh,Math.cos(c)*l,Math.sin(c)*l,0);h.rotation.z=c}o.add(gt(o,new st(s*.55,s*.55,r+.03,16),nn,0,0,0,Math.PI/2)),o.add(gt(o,new st(s*.22,s*.22,r+.07,10),Je,0,0,0,Math.PI/2));for(let a=0;a<6;a++){const c=a/6*Math.PI*2;gt(o,new st(.035,.035,r+.09,6),wn,Math.cos(c)*s*.3,Math.sin(c)*s*.3,0,Math.PI/2)}return o}const ti=document.getElementById("scene"),Me=new C_({canvas:ti,antialias:!0,powerPreference:"high-performance"});Me.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Me.setSize(window.innerWidth,window.innerHeight);Me.shadowMap.enabled=!0;Me.shadowMap.type=Wh;Me.shadowMap.autoUpdate=!0;Me.toneMapping=Yh;Me.toneMappingExposure=1.15;Me.outputColorSpace=Ce;Me.useLegacyLights=!1;const _e=new P_;_e.background=new Wt(8900331);_e.environment=new Wt(8900331);_e.fog=new kc(14273970,8e-4);const me=new dn(46,window.innerWidth/window.innerHeight,.2,5200);me.position.set(0,6,-18);(function(){const t=document.createElement("canvas");t.width=512,t.height=512;const e=t.getContext("2d"),i=e.createLinearGradient(0,0,0,512);i.addColorStop(0,"#4a78a8"),i.addColorStop(.25,"#7ba8cc"),i.addColorStop(.5,"#b8d0e0"),i.addColorStop(.7,"#d8d8c8"),i.addColorStop(.85,"#e8e0c8"),i.addColorStop(1,"#f0e8d0"),e.fillStyle=i,e.fillRect(0,0,512,512);for(let r=0;r<8;r++){const o=Math.random()*512,a=50+Math.random()*120,c=60+Math.random()*80,l=e.createRadialGradient(o,a,0,o,a,c);l.addColorStop(0,"rgba(255,255,255,0.5)"),l.addColorStop(.5,"rgba(255,255,255,0.25)"),l.addColorStop(1,"rgba(255,255,255,0)"),e.fillStyle=l,e.beginPath(),e.arc(o,a,c,0,Math.PI*2),e.fill()}const s=new ri(t);s.colorSpace=Ce,_e.background=s,_e.environment=s})();const lv=new mx(9028834,5938892,.6);_e.add(lv);const hv=new xx(10466760,.25);_e.add(hv);const qc=new Pu(10466760,.4);qc.position.set(38,26,-46);qc.castShadow=!1;_e.add(qc);const on=new Pu(16774886,1.8);on.position.set(-38,48,20);on.castShadow=!0;on.shadow.mapSize.set(4096,4096);on.shadow.camera.left=-120;on.shadow.camera.right=120;on.shadow.camera.top=120;on.shadow.camera.bottom=-120;on.shadow.camera.near=1;on.shadow.camera.far=320;on.shadow.bias=-4e-4;on.shadow.normalBias=.025;on.shadow.radius=2;_e.add(on);_e.add(on.target);function uv(){const t=document.createElement("canvas");t.width=t.height=1024;const e=t.getContext("2d");e.fillStyle="#b4976b",e.fillRect(0,0,1024,1024);for(let s=0;s<2200;s++){const r=Math.random()*1024,o=Math.random()*1024,a=8+Math.random()*60,c=e.createRadialGradient(r,o,0,r,o,a),l=Math.random()<.5?"rgba(206,183,142,0.55)":"rgba(139,115,82,0.45)";c.addColorStop(0,l),c.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=c,e.beginPath(),e.arc(r,o,a,0,Math.PI*2),e.fill()}e.strokeStyle="rgba(150,128,92,0.5)",e.lineWidth=1.2;for(let s=0;s<3200;s++){const r=Math.random()*1024,o=Math.random()*1024,a=4+Math.random()*12;e.beginPath(),e.moveTo(r,o),e.lineTo(r+(Math.random()-.5)*4,o-a),e.stroke()}for(let s=0;s<800;s++){const r=Math.random()*1024,o=Math.random()*1024;e.fillStyle=Math.random()<.5?"rgba(96,84,66,0.55)":"rgba(214,196,160,0.5)",e.fillRect(r,o,1.4,1.4)}const i=new ri(t);return i.wrapS=i.wrapT=Xi,i.repeat.set(130,130),i.colorSpace=Ce,i.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()),i}function Le(n,t){return Math.sin(n*.004)*.15+Math.sin(t*.003)*.1+Math.sin((n+t)*.002)*.08}const dv=uv(),Zc=new si(4200,4200,220,220),oo=Zc.attributes.position;for(let n=0;n<oo.count;n++){const t=oo.getX(n),e=oo.getY(n);oo.setZ(n,Le(t,-e))}Zc.computeVertexNormals();const ko=new dt(Zc,new ht({map:dv,color:16248022,roughness:.9,metalness:0}));ko.rotation.x=-Math.PI/2;ko.receiveShadow=!0;ko.visible=!0;_e.add(ko);(function(){const r=document.createElement("canvas");r.width=1024,r.height=540;const o=r.getContext("2d");o.fillStyle="#6d6f6a",o.fillRect(0,0,1024,540);for(let d=0;d<1400;d++){const u=Math.random()*1024,f=Math.random()*540,g=4+Math.random()*40,v=90+Math.floor(Math.random()*40),m=o.createRadialGradient(u,f,0,u,f,g);m.addColorStop(0,`rgba(${v},${v},${v},0.16)`),m.addColorStop(1,"rgba(0,0,0,0)"),o.fillStyle=m,o.beginPath(),o.arc(u,f,g,0,Math.PI*2),o.fill()}o.strokeStyle="rgba(42,46,46,0.55)",o.lineWidth=2;for(let d=0;d<=4;d++){const u=d/4*540;o.beginPath(),o.moveTo(0,u),o.lineTo(1024,u),o.stroke()}for(let d=0;d<=6;d++){const u=d/6*1024;o.beginPath(),o.moveTo(u,0),o.lineTo(u,540),o.stroke()}o.strokeStyle="#e6e2d0",o.lineWidth=8;for(const d of[346,678])o.strokeRect(d-150,78,300,380);const a=new ri(r);a.colorSpace=Ce,a.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy());const c=new si(34,18,24,14),l=c.attributes.position;for(let d=0;d<l.count;d++){const u=l.getX(d),f=l.getY(d);l.setZ(d,Le(0+u,-4-f)+.035)}c.computeVertexNormals();const h=new dt(c,new ht({map:a,roughness:.95,metalness:.02,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}));h.rotation.x=-Math.PI/2,h.position.set(0,0,-4),h.receiveShadow=!0,_e.add(h)})();(function(){const t=new Wc(.7,0),e=new ht({color:9206366,roughness:1}),i=new _i(t,e,260),s=new Ee;for(let r=0;r<260;r++){const o=(Math.random()-.5)*4200,a=(Math.random()-.5)*4200;s.position.set(o,Le(o,a)+.1,a),s.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),s.scale.setScalar(.4+Math.random()*1.8),s.updateMatrix(),i.setMatrixAt(r,s.matrix)}i.instanceMatrix.needsUpdate=!0,i.castShadow=!0,_e.add(i)})();(function(){const t=new ht({color:7035974,roughness:.98,metalness:.02}),e=180,i=72;for(let s=0;s<i;s++){const r=s/i*Math.PI*2,o=(s+1)/i*Math.PI*2,a=(Math.cos(r)+Math.cos(o))/2*e,c=(Math.sin(r)+Math.sin(o))/2*e,l=2*Math.PI*e/i,h=new dt(new at(6,.08,l+.5),t);h.position.set(a,Le(a,c)+.04,c),h.rotation.y=-r-Math.PI/2,h.receiveShadow=!0,_e.add(h)}})();(function(){const t=new ht({color:3820090,roughness:1});for(let e=0;e<6;e++){const i=e/6*Math.PI*2,s=120,r=Math.cos(i)*s,o=Math.sin(i)*s,a=new dt(new at(2.5,.6,40),t);a.position.set(r,Le(r,o)-.2,o),a.rotation.y=i+Math.PI/2,a.receiveShadow=!0,_e.add(a)}})();(function(){const t=new Fo(34,40),e=new ht({color:14207660,roughness:1}),i=new dt(t,e);i.rotation.x=-Math.PI/2,i.position.set(360,Le(360,240)+.04,240),_e.add(i)})();const Bu={uScale:{value:1}};class ku{constructor(t,e){this.max=t,this.items=[],this._cursor=0,this.pos=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.col=new Float32Array(t*3);const i=new ze;i.setAttribute("position",new We(this.pos,3).setUsage(Qs)),i.setAttribute("aSize",new We(this.size,1).setUsage(Qs)),i.setAttribute("aAlpha",new We(this.alpha,1).setUsage(Qs)),i.setAttribute("aColor",new We(this.col,3).setUsage(Qs)),i.setDrawRange(0,0),i.boundingSphere=new Ji(new L,5e3),this.geo=i;const s=new Qn({transparent:!0,depthWrite:!1,blending:e?Da:Vi,uniforms:Bu,vertexShader:`
        uniform float uScale;
        attribute float aSize;
        attribute float aAlpha;
        attribute vec3 aColor;
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vAlpha = aAlpha;
          vColor = aColor;
          vec4 mv = modelViewMatrix * vec4(position, 1.0);
          gl_PointSize = clamp(aSize * uScale / max(-mv.z, 0.15), 1.0, 260.0);
          gl_Position = projectionMatrix * mv;
        }
      `,fragmentShader:`
        varying float vAlpha;
        varying vec3 vColor;
        void main() {
          vec2 d = gl_PointCoord - 0.5;
          float r = length(d);
          if (r > 0.5) discard;
          float a = vAlpha * smoothstep(0.5, 0.1, r);
          gl_FragColor = vec4(vColor, a);
          #include <colorspace_fragment>
        }
      `});this.points=new N_(i,s),this.points.frustumCulled=!1,this.points.renderOrder=3,_e.add(this.points)}spawn(t,e,i,s,r,o,a,c,l,h=0,d=1.4,u=0,f=1){const g={x:t,y:e,z:i,vx:s,vy:r,vz:o,size:a,life:c,maxLife:c,color:l,grow:h,drag:d,gravity:u,opacity:f};this.items.length<this.max?this.items.push(g):(this.items[this._cursor]=g,this._cursor=(this._cursor+1)%this.max)}update(t){const e=this.items;for(let s=e.length-1;s>=0;s--){const r=e[s];if(r.life-=t,r.life<=0){e[s]=e[e.length-1],e.pop();continue}const o=Math.exp(-r.drag*t);r.vx*=o,r.vz*=o,r.vy=r.vy*o-r.gravity*t,r.x+=r.vx*t,r.y+=r.vy*t,r.z+=r.vz*t,r.size+=r.grow*t,r.y<.03&&(r.y=.03,r.vy*=-.18)}const i=e.length;for(let s=0;s<i;s++){const r=e[s];this.pos[s*3]=r.x,this.pos[s*3+1]=r.y,this.pos[s*3+2]=r.z,this.size[s]=r.size,this.alpha[s]=Math.max(0,Math.min(1,r.life/r.maxLife))*r.opacity,this.col[s*3]=r.color.r,this.col[s*3+1]=r.color.g,this.col[s*3+2]=r.color.b}this.geo.setDrawRange(0,i),this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.aSize.needsUpdate=!0,this.geo.attributes.aAlpha.needsUpdate=!0,this.geo.attributes.aColor.needsUpdate=!0}}const Us=new ku(900,!1),Tr=new ku(800,!0),Si={snow:new Wt(15923196),snowShade:new Wt(13885678),dirt:new Wt(7103317),smoke:new Wt(12173252),darkSmoke:new Wt(7304570),fire:new Wt(16757854),spark:new Wt(16766106)},Ho=Vx(_e,{terrainHeight:Le,particles:{smoke:Us,spark:Tr}}),Hu=ev(_e,{terrainHeight:Le,vehicleSpots:Ho.vehicleSpots,soldierSpots:[]});Ho.colliders.push(...Hu.colliders);const Gu=(Ho.towers||[]).map((n,t)=>({id:"tower-"+t,type:"tower",name:"KUZATUV MINORASI "+(t+1),role:"Chegara kuzatuv minorasi",weapon:"Kamera / proyektor",tower:n,state:{x:n.x,z:n.z,y:n.gy+15.5+.55+1.7,heading:0}})),Vu=Du();_e.add(Vu.group);const Kc=nv();_e.add(Kc.group);const Wu=av(),Bs=Wu.group;Bs.position.set(34,Le(34,44),44);Bs.rotation.y=.42;Bs.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)});_e.add(Bs);const Xu=cv(),Ar=Xu.group;Ar.position.set(82,Le(82,-16),-16);Ar.rotation.y=-.42;Ar.traverse(n=>{n.isMesh&&(n.castShadow=!0,n.receiveShadow=!0)});_e.add(Ar);function ao(n,t,e=0){return{x:n,z:t,heading:e,speed:0,pitch:0,roll:0}}const Zn=[{id:"t14",name:"T-14 ARMATA",role:"Asosiy jangovar tank",weapon:"125 mm 2A82-1M",model:Vu,state:ao(-70,-20)},{id:"btr",name:"BTR-82A",role:"Zirhli transportyor (8x8)",weapon:"30 mm 2A72",model:Kc,state:ao(-18,46)},{id:"qalqon",name:"QALQON",role:"Yengil zirhli avtomobil (4x4), 12.7 mm",weapon:"12.7 mm pulemyot + antidron modullar",forwardAxis:"x",model:Wu,state:ao(34,44,-.62)},{id:"s400",name:"S-400 TRIUMF",role:"Zenit-raketa kompleksi (8x8, 4 konteyner)",weapon:"4 × 40N6 raketasi, jang holatida",forwardAxis:"x",model:Xu,state:ao(82,-16,.85)}];for(const n of Zn){const t=n.forwardAxis==="x"?n.state.heading-Math.PI/2:n.state.heading;n.model.group.position.set(n.state.x,Le(n.state.x,n.state.z),n.state.z),n.model.group.rotation.set(0,t,0,"YXZ")}const vi={x:0,z:0,y:0,heading:0};let Tn=!1,tn=Zn[0],we=tn.model,je=tn.state;const ei=[...Zn,...Gu],Aa={t14:"/assets/cards/t14.jpg",btr:"/assets/cards/btr.jpg",qalqon:"/assets/cards/qalqon.jpg",s400:"/assets/cards/s400.jpg",tower:"/assets/cards/tower.jpg"};for(const n of ei)n.img=n.type==="tower"?Aa.tower:Aa[n.id]||Aa.t14;const fv=new ii().setFromObject(we.group),Oh=fv.getSize(new L),Yu=Math.max(Oh.x,Oh.z)*2.5,qu=13.5,Ts=Tx(Yu);we.group.add(Ts);function pv(){const e=document.createElement("canvas");e.width=512,e.height=300;const i=e.getContext("2d");i.fillStyle="#0099b5",i.fillRect(0,0,512,300*.4),i.fillStyle="#ce1126",i.fillRect(0,300*.4,512,6),i.fillStyle="#ffffff",i.fillRect(0,300*.4+6,512,300*.2-12),i.fillStyle="#ce1126",i.fillRect(0,300*.6-6,512,6),i.fillStyle="#1eb53a",i.fillRect(0,300*.6,512,300*.4);const s=96,r=300*.2,o=46;i.fillStyle="#ffffff",i.beginPath(),i.arc(s,r,o,0,Math.PI*2),i.fill(),i.fillStyle="#0099b5",i.beginPath(),i.arc(s+20,r,o,0,Math.PI*2),i.fill();const a=(l,h,d)=>{i.beginPath();for(let u=0;u<10;u++){const f=Math.PI/5*u-Math.PI/2,g=u%2===0?d:d*.45,v=l+Math.cos(f)*g,m=h+Math.sin(f)*g;u===0?i.moveTo(v,m):i.lineTo(v,m)}i.closePath(),i.fill()};i.fillStyle="#ffffff";for(let l=0;l<3;l++)for(let h=0;h<4;h++)a(176+h*64+(l===1?8:0),34+l*46,7);const c=new ri(e);return c.colorSpace=Ce,c.anisotropy=Math.min(8,Me.capabilities.getMaxAnisotropy()),c}const Ra=1.08,mv=.62,gv=pv(),Zu=[];function Go(n={}){const t=new zt;t.scale.setScalar(n.scale??1),t.rotation.x=n.tiltX??-.13,t.rotation.y=n.rotY??0;const e=new si(Ra,mv,24,8);e.translate(Ra/2,0,0);const i=new dt(e,new ht({map:gv,side:Ve,roughness:.8,metalness:.05}));i.castShadow=!0,i.position.set(0,1.44,0),i.rotation.y=n.yaw??Math.PI/2-.45;const s=new dt(new st(.022,.03,1.88,8),new ht({color:2830131,roughness:.45,metalness:.7}));s.position.set(0,.94,0),s.castShadow=!0,t.add(s),t.add(i);const r=Float32Array.from(e.attributes.position.array);let o=Math.random()*8;return Zu.push({update(a){o+=a;const c=e.attributes.position,l=c.array;for(let h=0;h<l.length;h+=3){const d=r[h],u=r[h+1],f=d/Ra;l[h]=d,l[h+1]=u+Math.sin(d*3-o*6)*.02*f,l[h+2]=Math.sin(d*4.2-o*7.5)*.11*f+Math.sin(d*8.4-o*11+u*3)*.035*f}c.needsUpdate=!0,e.computeVertexNormals()}}),t}const Ku=Go();Ku.position.set(-.96,.62,-1.82);we.turret.add(Ku);const $u=Go({scale:1.25});$u.position.set(-.85,.55,-1.45);Kc.turret.add($u);const Ju=Go({scale:.85,yaw:Math.PI-.35,tiltX:-.1});Ju.position.set(-1.75,2.7,.85);Bs.add(Ju);const ju=Go({scale:.5,yaw:Math.PI-.2,tiltX:-.08});ju.position.set(4.55,3.12,.95);Ar.add(ju);const $c=new ht({color:2369580,roughness:.7,metalness:.35}),_v=new ht({color:4870984,roughness:.66,metalness:.4}),Jc=new ht({color:9147547,roughness:.4,metalness:.85}),Rr=new zt;Rr.position.set(.88,.62,-1.82);we.turret.add(Rr);const jc=new dt(new st(.15,.17,.05,20),$c);jc.position.y=.025;jc.castShadow=!0;Rr.add(jc);const Qc=new dt(new st(.07,.09,.78,16),$c);Qc.position.y=.44;Qc.castShadow=!0;Rr.add(Qc);const Ki=new zt;Ki.position.y=.86;Rr.add(Ki);const tl=new dt(new st(.1,.11,.13,18),Jc);tl.position.y=.065;tl.castShadow=!0;Ki.add(tl);const xv=-.21,vv=2.4,Qi=new zt;Qi.position.set(0,.35,.03);Qi.rotation.x=xv;Ki.add(Qi);const Qu=.5,To=.28,td=.028,ed=new dt(new at(Qu,To,td),_v);ed.castShadow=!0;Qi.add(ed);for(let n=0;n<7;n++){const t=new dt(new at(Qu*.9,.011,td*1.3),$c);t.position.set(0,-To/2+.05+n*(To-.1)/6,.004),Qi.add(t)}for(const n of[-.2,.2]){const t=new dt(new at(.028,To*.86,.055),Jc);t.position.set(n,0,-.05),Qi.add(t)}const nd=new dt(new at(.05,.16,.05),Jc);nd.position.set(0,.06,-.035);Qi.add(nd);const id=new dt(new rn(.024,10,10),new ht({color:16731469,emissive:11145232,emissiveIntensity:.9,roughness:.4}));id.position.set(0,.145,0);Ki.add(id);const sd=Zn.map(n=>({group:n.model.group,apsModules:n.model.apsModules||[],name:n.name}));for(const n of Gu){const t=new L(n.state.x,n.state.y,n.state.z);sd.push({group:{position:t},apsModules:[],name:n.name})}const ni=Bx(_e,sd,Yu,{smoke:Us,spark:Tr},[],{optik:Mv(),terrainHeight:Le});ni.retarget(we.group,we.apsModules);function Mv(){const n=new zt;n.name="optik";const t=new ht({color:2896698,roughness:.62,metalness:.45}),e=new ht({color:1843230,roughness:.5,metalness:.55});new ht({color:2303782,roughness:.7,metalness:.5});const i=new ht({color:9081756,roughness:.48,metalness:.78});new ht({color:2370096,roughness:.85,metalness:.2});const s=new dt(new at(.42,.76,.12),t);s.position.set(0,0,0),n.add(s);const r=new dt(new at(.4,.72,.05),e);r.position.set(0,0,.08),n.add(r);for(const c of[-.12,.12])for(const l of[-.12,.12]){const h=new dt(new st(.05,.035,.06,10),i);h.position.set(l,.04,c),h.rotation.x=Math.PI/2,n.add(h);const d=new dt(new st(.075,.075,.05,10),t);d.position.set(l,-.01,c),d.rotation.x=Math.PI/2,n.add(d)}const o=new dt(new Er(.055,.16,12),new ht({color:1843230,roughness:.5,metalness:.55}));o.position.set(0,-.42,.1),o.rotation.x=Math.PI/2+.18,n.add(o);const a=new dt(new st(.016,.02,.22,8),new ht({color:3357250,roughness:.6,metalness:.5}));a.position.set(0,-.27,.1),a.rotation.x=Math.PI/2,n.add(a);for(const c of[-.12,.12]){const l=new dt(new st(.05,.035,.1,10),i);l.position.set(0,.1,c),l.rotation.x=Math.PI/2,n.add(l);const h=new dt(new st(.075,.075,.07,10),t);h.position.set(0,-.01,c),h.rotation.x=Math.PI/2,n.add(h)}return n}Bs.traverse(n=>{n.isMesh&&n.position.x>1&&Math.abs(n.position.z)<1.1&&n.position.y<2});const _s=new dn(116,1.6,.1,900),yv=[{key:"front",label:"OLD · 360°",fov:116,yaw:0,pitch:-.16},{key:"top",label:"YUQORI",fov:100,yaw:0,pitch:1.02},{key:"left",label:"CHAP",fov:96,yaw:-Math.PI/2,pitch:-.1},{key:"right",label:"O'NG",fov:96,yaw:Math.PI/2,pitch:-.1},{key:"rear",label:"ORQA",fov:96,yaw:Math.PI,pitch:-.1}],yo=yv.map(n=>{const t=document.createElement("div");return t.style.cssText=["position:fixed","left:12px","top:14px","width:160px","height:100px","z-index:6","pointer-events:none","border-radius:5px","overflow:hidden","border:1px solid rgba(130,215,255,0.5)","box-shadow:0 6px 18px rgba(0,0,0,0.38),inset 0 0 24px rgba(40,170,255,0.12)","font-family:ui-monospace,Menlo,monospace"].join(";"),t.innerHTML=['<div style="position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(150,220,255,0.055) 0 1px,rgba(0,0,0,0) 1px 3px);"></div>',`<div style="position:absolute;left:0;right:0;bottom:0;padding:2px 6px;font:bold 8px/1.4 monospace;letter-spacing:0.16em;color:#c6ecff;background:linear-gradient(rgba(5,14,22,0),rgba(5,14,22,0.85));display:flex;justify-content:space-between;"><span>${n.label}</span><span style="color:rgba(150,255,190,0.9);">●</span></div>`,'<div style="position:absolute;top:50%;left:50%;width:10px;height:10px;margin:-5px 0 0 -5px;border:1px solid rgba(170,235,255,0.5);border-radius:50%;"></div>'].join(""),document.body.appendChild(t),{...n,el:t,x:12,y:14,w:160,h:100}});function rd(){const t=Math.max(320,window.innerHeight-150),e=Math.min(200,Math.max(112,window.innerWidth*.17));let i=Math.min(e*.62,(t-7*(yo.length-1))/yo.length);i=Math.max(54,Math.round(i));let s=Math.round(Math.min(e,i/.62));s=Math.max(96,s),i=Math.round(s*.62);let r=14;for(const o of yo)o.x=12,o.y=r,o.w=s,o.h=i,o.el.style.left=o.x+"px",o.el.style.top=o.y+"px",o.el.style.width=s+"px",o.el.style.height=i+"px",r+=i+7}let Ti=!1,hr=0;const Sv=.45;let ur=15,wv=4.2,Ao=.25,dr=0;const fr=document.createElement("div");fr.style.cssText=["position:fixed","left:50%","bottom:96px","transform:translateX(-50%)","padding:7px 14px","border-radius:8px","border:1px solid rgba(130,215,255,0.45)","background:rgba(8,16,28,0.8)","color:#cbe9ff","font:600 11px/1 monospace","letter-spacing:0.18em","z-index:9","pointer-events:none","opacity:0","transition:opacity 0.25s"].join(";");document.body.appendChild(fr);let zh=0;function Bh(n){fr.textContent=n,fr.style.opacity="1",clearTimeout(zh),zh=setTimeout(()=>{fr.style.opacity="0"},1800)}function Ev(n){Ti=n,n?(hr=je.heading,Bh("KAMERA: 360° KUZATISH (C)")):Bh("KAMERA: STANDART (C)")}function bv(){const n=Tn?vi:je,t=Tn?vi.y+4:Le(n.x,n.z)+1.6;for(const e of yo){const i=$t.curYaw+e.yaw,s=e.pitch,r=new L(Math.sin(i)*Math.cos(s),Math.sin(s),Math.cos(i)*Math.cos(s)),o=Tn?2.4:1.6,a=n.x+r.x*o,c=t+(Tn?3.4:3),l=n.z+r.z*o;_s.position.set(a,c,l),_s.lookAt(a+r.x*50,c+r.y*50,l+r.z*50),_s.fov=e.fov,_s.aspect=e.w/e.h,_s.updateProjectionMatrix();const h=window.innerHeight-e.y-e.h;Me.setScissorTest(!0),Me.setScissor(e.x,h,e.w,e.h),Me.setViewport(e.x,h,e.w,e.h);const d=Me.shadowMap.autoUpdate;Me.shadowMap.autoUpdate=!1,Me.render(_e,_s),Me.shadowMap.autoUpdate=d,Me.setScissorTest(!1),Me.setViewport(0,0,window.innerWidth,window.innerHeight)}}const Nn=document.createElement("canvas");Nn.width=220;Nn.height=220;Nn.style.cssText="position:fixed;top:12px;right:12px;width:220px;height:220px;border:1px solid rgba(120,180,220,0.45);border-radius:8px;background:rgba(8,16,28,0.62);backdrop-filter:blur(4px);z-index:5;pointer-events:none;";document.body.appendChild(Nn);const Tv=Nn.getContext("2d"),Ni=Nn.width/2/50;let co=0;function od(){const n=Math.round(Math.min(200,Math.max(120,window.innerWidth*.16)));Nn.style.width=n+"px",Nn.style.height=n+"px"}od();rd();function Av(){const n=Tv,t=Nn.width,e=Nn.height,i=t/2,s=e/2;n.clearRect(0,0,t,e),n.fillStyle="rgba(6,14,26,0.55)",n.fillRect(0,0,t,e),n.strokeStyle="rgba(120,180,220,0.35)",n.lineWidth=1;for(let o=10;o<=50;o+=10)n.beginPath(),n.arc(i,s,o*Ni,0,Math.PI*2),n.stroke();n.strokeStyle="rgba(120,180,220,0.2)";for(let o=0;o<8;o++){const a=o*Math.PI/4;n.beginPath(),n.moveTo(i,s),n.lineTo(i+Math.cos(a)*50*Ni,s+Math.sin(a)*50*Ni),n.stroke()}n.fillStyle="#7cff8a",n.fillRect(i-4,s-4,8,8),n.strokeStyle="#7cff8a",n.lineWidth=1.5,n.strokeRect(i-6,s-6,12,12);for(const o of ni.drones||[]){if(o.remove)continue;const a=Tn?vi:je,c=o.pos.x-a.x,l=o.pos.z-a.z,h=i+c*Ni,d=s+l*Ni;if(h<-6||h>t+6||d<-6||d>e+6)continue;const u=Math.hypot(c,l),f=o.destroyed?"rgba(120,120,120,0.7)":o.pendingDestroy?"#ff9a3c":"#ff3b3b";n.fillStyle=o.destroyed?"rgba(120,120,120,0.15)":"rgba(255,60,60,0.25)",n.beginPath(),n.arc(h,d,o.destroyed?6:8,0,Math.PI*2),n.fill(),n.fillStyle=f,n.beginPath(),n.arc(h,d,o.destroyed?3:4.5,0,Math.PI*2),n.fill(),o.destroyed||(n.fillStyle="rgba(255,220,160,0.95)",n.font="bold 9px monospace",n.fillText(u.toFixed(0)+"m",h+6,d-6),n.fillStyle="rgba(150,200,255,0.85)",n.font="8px monospace",n.fillText("H"+(o.pos.y||0).toFixed(0),h+6,d+8))}n.fillStyle="rgba(180,220,255,0.9)",n.font="bold 10px monospace",n.fillText("RADAR",8,14),co=(co+.03)%(Math.PI*2);const r=n.createRadialGradient(i,s,0,i,s,50*Ni);r.addColorStop(0,"rgba(120,255,170,0.28)"),r.addColorStop(1,"rgba(120,255,170,0)"),n.fillStyle=r,n.beginPath(),n.moveTo(i,s),n.arc(i,s,50*Ni,co,co+.55),n.closePath(),n.fill()}let Ro=0,nr=0;const $t={yaw:0,pitch:0,dist:16,height:4.4,curYaw:0,curPitch:0,curDist:16,shake:0};$t.dist=qu;$t.curDist=qu;$t.height=5.6;const kh=-.3,Ca=.0026,Pa=.0019,Rv=-9*Math.PI/180,Cv=20*Math.PI/180,Co=document.getElementById("lock");let Tc=!1,Mr=!1,el=0,ys=0,Ss=0;function Vo(){return document.pointerLockElement===ti}function Pv(){if(Vo()||Tc||!ti.requestPointerLock)return;const n=ti.requestPointerLock();n&&typeof n.catch=="function"&&n.catch(()=>Tc=!0)}ti.addEventListener("click",()=>{cd(),Ti||Pv()});document.addEventListener("pointerlockchange",()=>{Co&&Co.classList.toggle("hidden",Vo())});document.addEventListener("pointerlockerror",()=>{Tc=!0,Co&&Co.classList.add("hidden")});window.addEventListener("mousemove",n=>{let t=0,e=0;Vo()?(t=n.movementX||0,e=n.movementY||0):Mr?(t=n.clientX-ys,e=n.clientY-Ss,el+=Math.abs(t)+Math.abs(e),ys=n.clientX,Ss=n.clientY):(t=n.movementX||n.clientX-ys,e=n.movementY||n.clientY-Ss,ys=n.clientX,Ss=n.clientY),yr?(Po-=t*Ca,As=Kn.clamp(As-e*Pa,-1.2,1.2)):Ti?(hr-=t*Ca,Ao=Kn.clamp(Ao-e*Pa,-.2,1.1),dr=2.5):($t.yaw-=t*Ca,$t.pitch=Kn.clamp($t.pitch-e*Pa,Rv,Cv))});ti.addEventListener("pointerdown",n=>{if(n.button===0){if(cd(),Ti){dr=2.5,ys=n.clientX,Ss=n.clientY;return}if(Vo()){ol();return}$t.curPitch<kh&&($t.curPitch=kh),Mr=!0,el=0,ys=n.clientX,Ss=n.clientY}});window.addEventListener("pointerup",()=>{!Ti&&Mr&&el<6&&ol(),Mr=!1});window.addEventListener("pointercancel",()=>Mr=!1);ti.addEventListener("wheel",n=>{n.preventDefault(),yr?pr=Kn.clamp(pr+n.deltaY*.012,4,80):Ti?ur=Kn.clamp(ur+n.deltaY*.02,6,80):$t.dist=Kn.clamp($t.dist+n.deltaY*.012,7,80)},{passive:!1});ti.addEventListener("contextmenu",n=>n.preventDefault());const un=new Set;let yr=!1,ir=new L(0,1.5,0),Po=0,As=.3,pr=14;const wi=document.createElement("button");wi.id="drone-btn";wi.type="button";wi.style.cssText=["position:fixed","left:16px","bottom:66px","padding:11px 16px","border-radius:10px","border:1px solid rgba(120,180,220,0.45)","background:rgba(8,16,28,0.72)","color:#dceaf7","font:600 12px/1 system-ui,sans-serif","letter-spacing:0.08em","cursor:pointer","z-index:8","backdrop-filter:blur(4px)"].join(";");document.body.appendChild(wi);function nl(n){const t=je.x,e=je.z;ni.setAttack(n,new L(t,Le(t,e),e)),wi.textContent=n?"DRONLAR HUJUMI: YONIQ (P)":"DRONLAR HUJUMI: O'CHIQ (P)",wi.style.background=n?"rgba(168,38,30,0.88)":"rgba(8,16,28,0.72)",wi.style.borderColor=n?"rgba(255,120,110,0.85)":"rgba(120,180,220,0.45)"}wi.addEventListener("click",n=>{n.stopPropagation(),nl(!ni.isAttackActive())});nl(!0);Zn.forEach(n=>{n.model.group.userData.destroyed=!1});function Iv(){const n=Zn.find(r=>!r.model.group.userData.destroyed);if(!n)return;new ii().setFromObject(n.model.group).getSize(new L);const e=n.model.group.getWorldPosition(_t1);Ox(e),n.model.group.userData.destroyed=!0;const s=(Zn.indexOf(tn)+1)%Zn.length;ad(Zn[s])}ti.addEventListener("keydown",n=>{n.key==="E"&&Iv()});const Ai=document.createElement("div");Ai.style.cssText=["position:fixed","inset:0","display:none","align-items:center","justify-content:center","z-index:14","pointer-events:none",'font-family:"Inter","Segoe UI",system-ui,sans-serif',"background:radial-gradient(circle at 50% 45%,rgba(8,20,30,0.38),rgba(4,10,16,0.82))"].join(";");Ai.innerHTML=`
  <div id="picker-panel" style="pointer-events:auto;padding:24px 28px 18px;border-radius:16px;border:1px solid rgba(120,200,240,0.42);background:linear-gradient(180deg,rgba(11,24,34,0.94),rgba(6,14,20,0.92));backdrop-filter:blur(8px);box-shadow:0 26px 90px rgba(0,0,0,0.62);max-width:min(1180px,94vw);">
    <div style="display:flex;align-items:baseline;justify-content:space-between;gap:20px;margin-bottom:16px;">
      <div style="font:600 11px/1 monospace;letter-spacing:0.32em;color:#a9d8f0;">HARBIY TEXNIKA TANLASH</div>
      <div id="picker-count" style="font:600 11px/1 monospace;letter-spacing:0.18em;color:#7e9aad;"></div>
    </div>
    <div id="picker-track" style="overflow:hidden;width:min(1080px,82vw);padding:6px 0 10px;">
      <div id="vehicle-list" style="display:flex;gap:16px;align-items:stretch;transition:transform 0.38s cubic-bezier(0.34,0.9,0.32,1);"></div>
    </div>
    <div style="display:flex;align-items:center;justify-content:space-between;gap:18px;margin-top:12px;font:11px/1.7 system-ui;color:#8fa8ba;letter-spacing:0.03em;">
      <span><b style="color:#cfeeff">CTRL+SHIFT</b> — keyingi texnika &nbsp;·&nbsp; <b style="color:#cfeeff">← →</b> — tanlash &nbsp;·&nbsp; <b style="color:#cfeeff">ENTER</b> — tasdiq</span>
      <span style="font:10px/1 monospace;letter-spacing:0.18em;color:#6f8a9c;">ESC — YOPISH</span>
    </div>
  </div>`;document.body.appendChild(Ai);const lo=Ai.querySelector("#vehicle-list");Ai.querySelector("#picker-panel").addEventListener("click",n=>{const t=n.target.closest("[data-idx]");t&&(Un=Number(t.dataset.idx)||0,sl(ei[Un]),Sr())});let fn=!1,Un=0;function il(){lo.innerHTML=ei.map((i,s)=>{const r=s===Un,o=i===tn;return[`<div data-idx="${s}" style="cursor:pointer;flex:0 0 208px;width:208px;border-radius:12px;overflow:hidden;`,`border:1px solid ${r?"rgba(150,235,255,0.95)":"rgba(120,160,190,0.28)"};`,`background:${r?"rgba(18,54,72,0.96)":"rgba(9,20,28,0.9)"};`,`box-shadow:${r?"0 0 0 1px rgba(150,235,255,0.3),0 16px 36px rgba(0,0,0,0.5),0 0 34px rgba(70,190,255,0.22)":"0 6px 18px rgba(0,0,0,0.35)"};`,`transform:translateY(${r?"-6px":"0"});`,'transition:transform .28s ease, box-shadow .28s ease, border-color .28s ease, background .28s ease;">','<div style="position:relative;height:120px;background:#08121a;overflow:hidden;">',`<img src="${i.img}" alt="${i.name}" draggable="false" onerror="this.style.opacity=0" `,`style="width:100%;height:100%;object-fit:cover;display:block;opacity:${r?1:.74};`,`transform:scale(${r?1.04:1});transition:opacity .3s ease, transform .5s ease;">`,'<div style="position:absolute;inset:0;background:linear-gradient(180deg,rgba(6,14,20,0) 42%,rgba(6,14,20,0.94));"></div>','<div style="position:absolute;left:0;right:0;bottom:0;padding:5px 9px;display:flex;justify-content:space-between;','font:700 9px/1.3 monospace;letter-spacing:0.16em;color:#bfe9ff;">',`<span>${String(s+1).padStart(2,"0")}</span>`,`<span style="color:${o?"#8affa8":"#7f93a3"}">${o?"FAOL":""}</span>`,"</div></div>",'<div style="padding:10px 11px 12px;">',`<div style="font:700 12.5px/1.25 monospace;letter-spacing:0.05em;color:${r?"#dcf6ff":"#dbe9f4"};">${i.name}</div>`,`<div style="margin-top:5px;font:10.5px/1.45 system-ui;color:#9fb6c8;min-height:29px;">${i.role}</div>`,'<div style="margin-top:7px;font:9.5px/1.4 monospace;color:#8fd8ff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">',`${i.weapon}</div>`,"</div></div>"].join("")}).join("");const n=lo.children[Un],t=lo.parentElement;if(n&&t){const i=t.clientWidth/2-(n.offsetLeft+n.offsetWidth/2);lo.style.transform=`translateX(${i}px)`}const e=Ai.querySelector("#picker-count");e&&(e.textContent=`${Un+1} / ${ei.length}`)}function Ia(){fn||(fn=!0,Un=ei.indexOf(tn),il(),Ai.style.display="flex")}function ad(n){if(!n||n===tn)return;tn.model.group.remove(Ts),n.model.group.add(Ts),ni.retarget(n.model.group,n.model.apsModules),tn=n,we=n.model,je=n.state,$t.yaw=n.state.heading,$t.curYaw=n.state.heading,Ro=n.state.heading,nr=0,$t.pitch=0,$t.curPitch=0,$t.shake=0,Rc=!0}function sl(n){if(n){if(n.type==="tower"){Tn=!0;const t=n.tower,e=t.gy+15.5+.55+1.7,i=n.state;i.x=t.x,i.z=t.z,i.y=e,i.heading=0,vi.x=t.x,vi.z=t.z,vi.y=e,vi.heading=0,tn.model.group.remove(Ts),window._towerDummy||(window._towerDummy=new Ee);const s=window._towerDummy;s.position.set(t.x,e,t.z),_e.add(s),s.add(Ts),Ts.position.set(0,0,0),ni.retarget(s,[]),$t.yaw=0,$t.curYaw=0,Rc=!0;return}Tn=!1,n!==tn&&ad(n),Rc=!0}}function Sr(){fn=!1,Ai.style.display="none"}function js(n){Un=(Un+n+ei.length)%ei.length,il()}window.addEventListener("keydown",n=>{if(un.add(n.code),n.ctrlKey&&n.shiftKey&&(n.code==="ArrowRight"||n.code==="ArrowLeft"||n.code==="ArrowDown"||n.code==="ArrowUp")){const t=n.code==="ArrowLeft"||n.code==="ArrowUp"?-1:1;fn||Ia(),js(t),n.preventDefault();return}if(n.code==="ControlLeft"||n.code==="ControlRight"){n.preventDefault(),n.shiftKey?(fn||Ia(),js(1)):Ia();return}if((n.code==="ShiftLeft"||n.code==="ShiftRight")&&fn&&(n.ctrlKey||un.has("ControlLeft")||un.has("ControlRight"))){js(1),n.preventDefault();return}if(fn){if(n.code==="ArrowRight"||n.code==="KeyD"){js(n.shiftKey?2:1),n.preventDefault();return}if(n.code==="ArrowLeft"||n.code==="KeyA"){js(n.shiftKey?-2:-1),n.preventDefault();return}if(n.code==="Enter"||n.code==="NumpadEnter"){sl(ei[Un]),Sr(),n.preventDefault();return}if(n.code==="Escape"){Sr(),n.preventDefault();return}}if(n.code==="KeyP"){nl(!ni.isAttackActive());return}if(n.code==="KeyC"){Ev(!Ti);return}if(n.code==="KeyF"){yr=!yr,ir.set(je.x,Le(je.x,je.z)+1.6,je.z),Po=$t.curYaw,As=.32;return}if(n.code==="KeyR"){ld();return}n.code==="Space"&&(n.preventDefault(),ol())});window.addEventListener("keyup",n=>{un.delete(n.code),(n.code==="ControlLeft"||n.code==="ControlRight")&&fn&&(sl(ei[Un]),Sr())});window.addEventListener("blur",()=>{un.clear(),fn&&Sr()});let $e=null;function cd(){if($e){$e.state==="suspended"&&$e.resume();return}const n=window.AudioContext||window.webkitAudioContext;n&&($e=new n)}function Dv(){if(!$e)return;const n=$e.currentTime,t=$e.createOscillator(),e=$e.createGain();t.type="triangle",t.frequency.setValueAtTime(180,n),t.frequency.exponentialRampToValueAtTime(42,n+.28),e.gain.setValueAtTime(.34,n),e.gain.exponentialRampToValueAtTime(.001,n+.34),t.connect(e).connect($e.destination),t.start(n),t.stop(n+.36);const i=Math.floor($e.sampleRate*.22),s=$e.createBuffer(1,i,$e.sampleRate),r=s.getChannelData(0);for(let c=0;c<i;c++)r[c]=(Math.random()*2-1)*(1-c/i)**2;const o=$e.createBufferSource();o.buffer=s;const a=$e.createGain();a.gain.value=.22,o.connect(a).connect($e.destination),o.start(n)}const Ac={t14:{reload:2.4,shake:.85,sparks:22,smoke:16,power:1},btr:{reload:.42,shake:.45,sparks:13,smoke:8,power:.7},qalqon:{reload:.11,shake:.16,sparks:7,smoke:4,power:.35},s400:{reload:6.5,shake:.6,sparks:0,smoke:34,power:1.6}};let rl=Ac.t14.reload,gi=0;const Io=document.getElementById("reload"),Do=document.getElementById("reload-fill");function ld(){gi>0||(gi=rl,Io&&Io.classList.remove("ready"),Do&&(Do.style.width="0%"))}const Lv=new ht({color:3817272,roughness:.6,metalness:.5});let Ge=null,So=0;function Uv(n){if(!Ge){Ge=new zt;const t=new ht({color:14473158,roughness:.55,metalness:.25}),e=new dt(new st(.22,.22,2.4,16),t);e.position.y=.2,Ge.add(e);const i=new dt(new Er(.24,.95,16),t);i.position.y=1.87,Ge.add(i);for(let s=0;s<4;s++){const r=s/4*Math.PI*2,o=new dt(new at(.5,.5,.05),Lv);o.position.set(Math.cos(r)*.3,-.78,Math.sin(r)*.3),o.rotation.y=-r,Ge.add(o)}Ge.visible=!1,_e.add(Ge)}Ge.position.set(n.x,n.y,n.z),Ge.rotation.set(0,$t.curYaw,0),Ge.visible=!0,So=3.4;for(let t=0;t<34;t++){const e=Math.random()*Math.PI*2,i=Math.random()*1.7;Us.spawn(n.x+Math.cos(e)*i,n.y-.3+Math.random()*.8,n.z+Math.sin(e)*i,Math.cos(e)*(2+Math.random()*3),2+Math.random()*5,Math.sin(e)*(2+Math.random()*3),1.1+Math.random()*.9,2.2+Math.random()*1.3,t%4===0?Si.fire:Si.smoke,1.6,.55,-.4,.75)}for(let t=0;t<16;t++)Tr.spawn(n.x,n.y,n.z,(Math.random()-.5)*6,7+Math.random()*10,(Math.random()-.5)*6,.18+Math.random()*.2,.5+Math.random()*.3,Si.fire,.2,1.2,9,1)}function ol(){if(gi>0||Tn||fn)return;const n=Ac[tn.id]||Ac.t14;rl=n.reload;const t=new L;if(we.muzzle&&we.muzzle.getWorldPosition?we.muzzle.getWorldPosition(t):t.set(je.x,2.2,je.z),we.recoilNow&&we.recoilNow(),$t.shake=Math.min(1.4,$t.shake+n.shake),Dv(),tn.id==="s400")Uv(t);else{const e=Math.sin(Ro),i=Math.cos(Ro),s=n.power;for(let r=0;r<n.sparks;r++)Tr.spawn(t.x+e*.35,t.y,t.z+i*.35,e*(15+Math.random()*24)*s+(Math.random()-.5)*4,(Math.random()-.35)*4,i*(15+Math.random()*24)*s+(Math.random()-.5)*4,(.12+Math.random()*.2)*(.6+s*.5),.18+Math.random()*.28,r%3===0?Si.fire:Si.spark,.4,3.2,2.2,1);for(let r=0;r<n.smoke;r++)Us.spawn(t.x+e*.55,t.y,t.z+i*.55,e*(2+Math.random()*5)*s+(Math.random()-.5)*2.4,.4+Math.random()*1.4,i*(2+Math.random()*5)*s+(Math.random()-.5)*2.4,(.4+Math.random()*.5)*(.7+s*.4),.9+Math.random()*.9,Si.smoke,.7*s,1.6,-.15,.55)}ld()}let Rc=!0;const Hh={last:performance.now()};function Nv(){return Tn?vi:je}function Fv(n){const t=je,e=un.has("KeyW")||un.has("ArrowUp"),i=un.has("KeyS")||un.has("ArrowDown"),s=un.has("KeyA")||un.has("ArrowLeft"),r=un.has("KeyD")||un.has("ArrowRight"),o=11,a=e?o:i?-o*.55:0;t.speed+=(a-t.speed)*Math.min(1,n*3.2),Math.abs(t.speed)<.02&&(t.speed=0);const c=t.heading,l=1.1*n*(.45+Math.min(1,Math.abs(t.speed)/o));s&&(t.heading+=l,$t.yaw+=l),r&&(t.heading-=l,$t.yaw-=l);const h=n>0?(t.heading-c)/n:0;if(t.speed!==0){const p=Math.sin(t.heading),b=Math.cos(t.heading);t.x+=p*t.speed*n,t.z+=b*t.speed*n;const w=900;t.x=Kn.clamp(t.x,-w,w),t.z=Kn.clamp(t.z,-w,w)}const d=Le(t.x,t.z),u=we.group;u.position.set(t.x,d,t.z);const f=tn.forwardAxis==="x"?Math.PI/2:0;u.rotation.set(0,t.heading-f,0,"YXZ"),we.update&&we.update(n,t.speed,t.speed),we.radar&&(we.radar.rot.rotation.y+=n*3.1);const v=tn.forwardAxis==="x"?Kn.clamp(h*.45,-.55,.55):0;nr+=(v-nr)*Math.min(1,n*6);const m=$t.yaw-t.heading+nr;Ro=t.heading+m,we.turret?we.turret.rotation.y=m:we.steerPart&&(we.steerPart.rotation.y=nr),we.gunPitch&&(tn.forwardAxis==="x"?we.gunPitch.rotation.z=Math.max(0,$t.curPitch):we.gunPitch.rotation.x=-$t.curPitch)}const Gh=new L,pi=new L,ho=me.fov;function Ov(n){const t=Nv(),e=Tn?t.y:Le(t.x,t.z);if(yr){pi.set(ir.x-Math.sin(Po)*Math.cos(As)*pr,ir.y+Math.sin(As)*pr+1.4,ir.z-Math.cos(Po)*Math.cos(As)*pr),me.position.copy(pi),me.lookAt(ir);return}if(Ti){me.fov!==ho&&(me.fov=ho,me.updateProjectionMatrix()),dr>0?dr=Math.max(0,dr-n):hr+=n*Sv;const h=Math.cos(Ao);me.position.set(t.x-Math.sin(hr)*ur*h,e+wv+Math.sin(Ao)*ur,t.z-Math.cos(hr)*ur*h);const d=Le(me.position.x,me.position.z)+1.1;if(me.position.y<d&&(me.position.y=d),me.lookAt(t.x,e+1.8,t.z),$t.shake>.001){const u=$t.shake;me.position.x+=(Math.random()-.5)*u*.34,me.position.y+=(Math.random()-.5)*u*.26,me.position.z+=(Math.random()-.5)*u*.34,$t.shake*=Math.exp(-6*n)}else $t.shake=0;return}me.fov!==ho&&(me.fov=ho,me.updateProjectionMatrix());const i=Math.min(1,n*9);let s=$t.yaw-$t.curYaw;s=Math.atan2(Math.sin(s),Math.cos(s)),$t.curYaw+=s*i,$t.curPitch+=($t.pitch-$t.curPitch)*i,$t.curDist+=($t.dist-$t.curDist)*Math.min(1,n*6);const r=Math.sin($t.curYaw),o=Math.cos($t.curYaw),a=$t.curDist,c=$t.height+Math.sin(-$t.curPitch)*2.2;pi.set(t.x-r*a,e+c,t.z-o*a);const l=Le(pi.x,pi.z)+1.1;if(pi.y<l&&(pi.y=l),me.position.copy(pi),Gh.set(t.x+r*12,e+2.1,t.z+o*12),me.lookAt(Gh),$t.shake>.001){const h=$t.shake;me.position.x+=(Math.random()-.5)*h*.34,me.position.y+=(Math.random()-.5)*h*.26,me.position.z+=(Math.random()-.5)*h*.34,me.rotation.z+=(Math.random()-.5)*h*.012,$t.shake*=Math.exp(-6*n)}else $t.shake=0}function zv(n){if(!fn&&!Tn&&Fv(n),fn){const t=je;t.speed*=Math.exp(-6*n)}for(const t of Zu)t.update(n);if(ni.update(n),Ho.update(n,{drones:ni.drones}),Hu.update(n),Us.update(n),Tr.update(n),Ki&&(Ki.rotation.y+=vv*n),So>0&&Ge){So-=n,Ge.position.y+=36*n;for(let t=0;t<3;t++)Us.spawn(Ge.position.x+(Math.random()-.5)*.5,Ge.position.y-1.2,Ge.position.z+(Math.random()-.5)*.5,(Math.random()-.5)*1.4,-1-Math.random(),(Math.random()-.5)*1.4,.8+Math.random()*.6,1.6+Math.random()*.8,t===0?Si.fire:Si.smoke,1.3,.5,-.5,.6);So<=0&&(Ge.visible=!1)}gi>0&&(gi=Math.max(0,gi-n),Do&&(Do.style.width=`${Math.round((1-gi/rl)*100)}%`),gi===0&&Io&&Io.classList.add("ready")),Ov(n)}function hd(n){requestAnimationFrame(hd);const t=Math.min(.05,Math.max(1e-4,(n-Hh.last)/1e3));Hh.last=n,zv(t),Bu.uScale.value=Me.domElement.height/(8*Math.tan(me.fov*Math.PI/360)),Me.setScissorTest(!1),Me.setViewport(0,0,window.innerWidth,window.innerHeight),Me.render(_e,me),bv(),Av()}window.addEventListener("resize",()=>{me.aspect=window.innerWidth/window.innerHeight,me.updateProjectionMatrix(),Me.setSize(window.innerWidth,window.innerHeight),rd(),od(),fn&&il()});requestAnimationFrame(hd);
