(()=>{var r_=Object.defineProperty;var xp=(i,t)=>{for(var e in t)r_(i,e,{get:t[e],enumerable:!0})};var sm=0,Jh=1,om=2;var ia=1,am=2,Ps=3,Ln=0,Ve=1,En=2,Rr=0,Ns=1,Kh=2,Qh=3,jh=4,cm=5;var Ir=100,lm=101,um=102,hm=103,fm=104,dm=200,pm=201,mm=202,gm=203,tf=204,ef=205,xm=206,_m=207,ym=208,vm=209,Sm=210,Mm=211,bm=212,Tm=213,wm=214,Dc=0,Lc=1,Uc=2,ps=3,Bc=4,Fc=5,Oc=6,zc=7,pl=0,Em=1,Am=2,xi=0,nf=1,rf=2,sf=3,ra=4,of=5,af=6,cf=7;var lf=300,Cr=301,Ds=302,ml=303,gl=304,ms=1e3,ei=1001,Vc=1002,Ce=1003,Rm=1004;var sa=1005;var _n=1006,xl=1007;var Ui=1008;var on=1009,Ls=1010,oa=1011,ir=1012,Bi=1013,Je=1014,ze=1015,ii=1016,_l=1017,yl=1018,Pr=1020,uf=35902,hf=35899,ff=1021,df=1022,Ze=1023,Ni=1026,Fi=1027,Us=1028,Nr=1029,_i=1030,rr=1031;var sr=1033,aa=33776,ca=33777,la=33778,ua=33779,vl=35840,Sl=35841,Ml=35842,bl=35843,Tl=36196,wl=37492,El=37496,Al=37488,Rl=37489,ha=37490,Il=37491,Cl=37808,Pl=37809,Nl=37810,Dl=37811,Ll=37812,Ul=37813,Bl=37814,Fl=37815,Ol=37816,zl=37817,Vl=37818,Hl=37819,kl=37820,Gl=37821,Wl=36492,Xl=36494,ql=36495,Yl=36283,Zl=36284,fa=36285,$l=36286;var wo=2300,Hc=2301,Pc=2302,Fh=2303,Oh=2400,zh=2401,Vh=2402;var Im=3200;var da=0,Cm=1,Oi="",xn="srgb",Eo="srgb-linear",Ao="linear",Me="srgb";var Nc=7680;var Pm=519,Nm=512,Dm=513,Lm=514,pf=515,Um=516,Bm=517,mf=518,gf=519,Fm=35044;var xf="300 es",Hn=2e3,gs=2001;function s_(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function o_(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function Ro(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Om(){let i=Ro("canvas");return i.style.display="block",i}var _p={},xs=null;function _f(...i){let t="THREE."+i.shift();xs?xs("log",t,...i):console.log(t,...i)}function zm(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function qt(...i){i=zm(i);let t="THREE."+i.shift();if(xs)xs("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Jt(...i){i=zm(i);let t="THREE."+i.shift();if(xs)xs("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function vo(...i){let t=i.join(" ");t in _p||(_p[t]=!0,qt(...i))}function Vm(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var Hm={[Dc]:Dc,[Uc]:Oc,[Bc]:Bc,[ps]:Fc,[Lc]:Lc,[Oc]:Uc,[zc]:zc,[Fc]:ps},mi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yp=1234567,So=Math.PI/180,_s=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function jt(i,t,e){return Math.max(t,Math.min(e,i))}function yf(i,t){return(i%t+t)%t}function a_(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function c_(i,t,e){return i!==t?(e-i)/(t-i):0}function Mo(i,t,e){return(1-e)*i+e*t}function l_(i,t,e,n){return Mo(i,t,1-Math.exp(-e*n))}function u_(i,t=1){return t-Math.abs(yf(i,t*2)-t)}function h_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function f_(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function d_(i,t){return i+Math.floor(Math.random()*(t-i+1))}function p_(i,t){return i+Math.random()*(t-i)}function m_(i){return i*(.5-Math.random())}function g_(i){i!==void 0&&(yp=i);let t=yp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function x_(i){return i*So}function __(i){return i*_s}function y_(i){return i>0&&Number.isInteger(i)&&2**Math.round(Math.log2(i))===i}function v_(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function vf(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function S_(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),c=o(e/2),l=s((t+n)/2),h=o((t+n)/2),d=s((t-n)/2),p=o((t-n)/2),g=s((n-t)/2),x=o((n-t)/2);switch(r){case"XYX":i.set(a*h,c*d,c*p,a*l);break;case"YZY":i.set(c*p,a*h,c*d,a*l);break;case"ZXZ":i.set(c*d,c*p,a*h,a*l);break;case"XZX":i.set(a*h,c*x,c*g,a*l);break;case"YXY":i.set(c*g,a*h,c*x,a*l);break;case"ZYZ":i.set(c*x,c*g,a*h,a*l);break;default:qt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Sf(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function km(i,t){if(t.constructor===Float32Array)return i;let e=Sf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function Gm(i,t){if(t.constructor===Float32Array)return i;let e=Sf(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var pa={DEG2RAD:So,RAD2DEG:_s,generateUUID:Dr,clamp:jt,euclideanModulo:yf,mapLinear:a_,inverseLerp:c_,lerp:Mo,damp:l_,pingpong:u_,smoothstep:h_,smootherstep:f_,randInt:d_,randFloat:p_,randFloatSpread:m_,seededRandom:g_,degToRad:x_,radToDeg:__,isPowerOfTwo:y_,ceilPowerOfTwo:v_,floorPowerOfTwo:vf,setQuaternionFromProperEuler:S_,normalize:Gm,denormalize:km},ut=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let c=n[r+0],l=n[r+1],h=n[r+2],d=n[r+3],p=s[o+0],g=s[o+1],x=s[o+2],S=s[o+3];if(d!==S||c!==p||l!==g||h!==x){let _=c*p+l*g+h*x+d*S;_<0&&(p=-p,g=-g,x=-x,S=-S,_=-_);let y=1-a;if(_<.9995){let M=Math.acos(_),m=Math.sin(M);y=Math.sin(y*M)/m,a=Math.sin(a*M)/m,c=c*y+p*a,l=l*y+g*a,h=h*y+x*a,d=d*y+S*a}else{c=c*y+p*a,l=l*y+g*a,h=h*y+x*a,d=d*y+S*a;let M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],c=n[r+1],l=n[r+2],h=n[r+3],d=s[o],p=s[o+1],g=s[o+2],x=s[o+3];return t[e]=a*x+h*d+c*g-l*p,t[e+1]=c*x+h*p+l*d-a*g,t[e+2]=l*x+h*g+a*p-c*d,t[e+3]=h*x-a*d-c*p-l*g,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),h=a(r/2),d=a(s/2),p=c(n/2),g=c(r/2),x=c(s/2);switch(o){case"XYZ":this._x=p*h*d+l*g*x,this._y=l*g*d-p*h*x,this._z=l*h*x+p*g*d,this._w=l*h*d-p*g*x;break;case"YXZ":this._x=p*h*d+l*g*x,this._y=l*g*d-p*h*x,this._z=l*h*x-p*g*d,this._w=l*h*d+p*g*x;break;case"ZXY":this._x=p*h*d-l*g*x,this._y=l*g*d+p*h*x,this._z=l*h*x+p*g*d,this._w=l*h*d-p*g*x;break;case"ZYX":this._x=p*h*d-l*g*x,this._y=l*g*d+p*h*x,this._z=l*h*x-p*g*d,this._w=l*h*d+p*g*x;break;case"YZX":this._x=p*h*d+l*g*x,this._y=l*g*d+p*h*x,this._z=l*h*x-p*g*d,this._w=l*h*d-p*g*x;break;case"XZY":this._x=p*h*d-l*g*x,this._y=l*g*d-p*h*x,this._z=l*h*x+p*g*d,this._w=l*h*d+p*g*x;break;default:qt("Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],c=e[9],l=e[2],h=e[6],d=e[10],p=n+a+d;if(p>0){let g=.5/Math.sqrt(p+1);this._w=.25/g,this._x=(h-c)*g,this._y=(s-l)*g,this._z=(o-r)*g}else if(n>a&&n>d){let g=2*Math.sqrt(1+n-a-d);this._w=(h-c)/g,this._x=.25*g,this._y=(r+o)/g,this._z=(s+l)/g}else if(a>d){let g=2*Math.sqrt(1+a-n-d);this._w=(s-l)/g,this._x=(r+o)/g,this._y=.25*g,this._z=(c+h)/g}else{let g=2*Math.sqrt(1+d-n-a);this._w=(o-r)/g,this._x=(s+l)/g,this._y=(c+h)/g,this._z=.25*g}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(jt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+o*a+r*l-s*c,this._y=r*h+o*c+s*a-n*l,this._z=s*h+o*l+n*c-r*a,this._w=o*h-n*a-r*c-s*l,this._onChangeCallback(),this}slerp(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=this.dot(t);a<0&&(n=-n,r=-r,s=-s,o=-o,a=-a);let c=1-e;if(a<.9995){let l=Math.acos(a),h=Math.sin(l);c=Math.sin(c*l)/h,e=Math.sin(e*l)/h,this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this._onChangeCallback()}else this._x=this._x*c+n*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+o*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(vp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(vp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*r-a*n),h=2*(a*e-s*r),d=2*(s*n-o*e);return this.x=e+c*l+o*d-a*h,this.y=n+c*h+a*l-s*d,this.z=r+c*d+s*h-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,c=e.z;return this.x=r*c-s*a,this.y=s*o-n*c,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return lh.copy(this).projectOnVector(t),this.sub(lh)}reflect(t){return this.sub(lh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(jt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},lh=new D,vp=new kn,Zt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,r,s,o,a,c,l){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l)}set(t,e,n,r,s,o,a,c,l){let h=this.elements;return h[0]=t,h[1]=r,h[2]=a,h[3]=e,h[4]=s,h[5]=c,h[6]=n,h[7]=o,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],h=n[4],d=n[7],p=n[2],g=n[5],x=n[8],S=r[0],_=r[3],y=r[6],M=r[1],m=r[4],u=r[7],v=r[2],f=r[5],T=r[8];return s[0]=o*S+a*M+c*v,s[3]=o*_+a*m+c*f,s[6]=o*y+a*u+c*T,s[1]=l*S+h*M+d*v,s[4]=l*_+h*m+d*f,s[7]=l*y+h*u+d*T,s[2]=p*S+g*M+x*v,s[5]=p*_+g*m+x*f,s[8]=p*y+g*u+x*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8];return e*o*h-e*a*l-n*s*h+n*a*c+r*s*l-r*o*c}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=h*o-a*l,p=a*c-h*s,g=l*s-o*c,x=e*d+n*p+r*g;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let S=1/x;return t[0]=d*S,t[1]=(r*l-h*n)*S,t[2]=(a*n-r*o)*S,t[3]=p*S,t[4]=(h*e-r*c)*S,t[5]=(r*s-a*e)*S,t[6]=g*S,t[7]=(n*c-l*e)*S,t[8]=(o*e-n*s)*S,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let c=Math.cos(s),l=Math.sin(s);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-r*l,r*c,-r*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return vo("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(uh.makeScale(t,e)),this}rotate(t){return vo("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(uh.makeRotation(-t)),this}translate(t,e){return vo("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(uh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},uh=new Zt,Sp=new Zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Mp=new Zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function M_(){let i={enabled:!0,workingColorSpace:Eo,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===Me&&(r.r=Pi(r.r),r.g=Pi(r.g),r.b=Pi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===Me&&(r.r=ds(r.r),r.g=ds(r.g),r.b=ds(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Oi?Ao:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[o].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[Eo]:{primaries:t,whitePoint:n,transfer:Ao,toXYZ:Sp,fromXYZ:Mp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:xn},outputColorSpaceConfig:{drawingBufferColorSpace:xn}},[xn]:{primaries:t,whitePoint:n,transfer:Me,toXYZ:Sp,fromXYZ:Mp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:xn}}}),i}var ce=M_();function Pi(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ds(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Kr,kc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Kr===void 0&&(Kr=Ro("canvas")),Kr.width=t.width,Kr.height=t.height;let r=Kr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=Kr}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Pi(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pi(e[n]/255)*255):e[n]=Pi(e[n]);return{data:e,width:t.width,height:t.height}}else return qt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},b_=0,ys=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:b_++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(hh(r[o].image)):s.push(hh(r[o]))}else s=hh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function hh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?kc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(qt("Texture: Unable to serialize Texture."),{})}var T_=0,fh=new D,yn=class i extends mi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ei,r=ei,s=_n,o=Ui,a=Ze,c=on,l=i.DEFAULT_ANISOTROPY,h=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:T_++}),this.uuid=Dr(),this.name="",this.source=new ys(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new ut(0,0),this.repeat=new ut(1,1),this.center=new ut(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Zt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(fh).x}get height(){return this.source.getSize(fh).y}get depth(){return this.source.getSize(fh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){qt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){qt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==lf)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ms:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Vc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ms:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Vc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=lf;yn.DEFAULT_ANISOTROPY=1;var de=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,r=1){this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,c=t.elements,l=c[0],h=c[4],d=c[8],p=c[1],g=c[5],x=c[9],S=c[2],_=c[6],y=c[10];if(Math.abs(h-p)<.01&&Math.abs(d-S)<.01&&Math.abs(x-_)<.01){if(Math.abs(h+p)<.1&&Math.abs(d+S)<.1&&Math.abs(x+_)<.1&&Math.abs(l+g+y-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let m=(l+1)/2,u=(g+1)/2,v=(y+1)/2,f=(h+p)/4,T=(d+S)/4,b=(x+_)/4;return m>u&&m>v?m<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(m),r=f/n,s=T/n):u>v?u<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(u),n=f/r,s=b/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=T/s,r=b/s),this.set(n,r,s,e),this}let M=Math.sqrt((_-x)*(_-x)+(d-S)*(d-S)+(p-h)*(p-h));return Math.abs(M)<.001&&(M=1),this.x=(_-x)/M,this.y=(d-S)/M,this.z=(p-h)/M,this.w=Math.acos((l+g+y-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=jt(this.x,t.x,e.x),this.y=jt(this.y,t.y,e.y),this.z=jt(this.z,t.z,e.z),this.w=jt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=jt(this.x,t,e),this.y=jt(this.y,t,e),this.z=jt(this.z,t,e),this.w=jt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(jt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends mi{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e),this.textures=[];let r=n.count;for(let s=0;s<r;s++)this.textures[s]=new yn({width:t,height:e,depth:n.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:_n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new ys(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Nn=class extends Gc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Io=class extends yn{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wc=class extends yn{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=Ce,this.minFilter=Ce,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Nt=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,r,s,o,a,c,l,h,d,p,g,x,S,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,c,l,h,d,p,g,x,S,_)}set(t,e,n,r,s,o,a,c,l,h,d,p,g,x,S,_){let y=this.elements;return y[0]=t,y[4]=e,y[8]=n,y[12]=r,y[1]=s,y[5]=o,y[9]=a,y[13]=c,y[2]=l,y[6]=h,y[10]=d,y[14]=p,y[3]=g,y[7]=x,y[11]=S,y[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,r=1/Qr.setFromMatrixColumn(t,0).length(),s=1/Qr.setFromMatrixColumn(t,1).length(),o=1/Qr.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let p=o*h,g=o*d,x=a*h,S=a*d;e[0]=c*h,e[4]=-c*d,e[8]=l,e[1]=g+x*l,e[5]=p-S*l,e[9]=-a*c,e[2]=S-p*l,e[6]=x+g*l,e[10]=o*c}else if(t.order==="YXZ"){let p=c*h,g=c*d,x=l*h,S=l*d;e[0]=p+S*a,e[4]=x*a-g,e[8]=o*l,e[1]=o*d,e[5]=o*h,e[9]=-a,e[2]=g*a-x,e[6]=S+p*a,e[10]=o*c}else if(t.order==="ZXY"){let p=c*h,g=c*d,x=l*h,S=l*d;e[0]=p-S*a,e[4]=-o*d,e[8]=x+g*a,e[1]=g+x*a,e[5]=o*h,e[9]=S-p*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let p=o*h,g=o*d,x=a*h,S=a*d;e[0]=c*h,e[4]=x*l-g,e[8]=p*l+S,e[1]=c*d,e[5]=S*l+p,e[9]=g*l-x,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let p=o*c,g=o*l,x=a*c,S=a*l;e[0]=c*h,e[4]=S-p*d,e[8]=x*d+g,e[1]=d,e[5]=o*h,e[9]=-a*h,e[2]=-l*h,e[6]=g*d+x,e[10]=p-S*d}else if(t.order==="XZY"){let p=o*c,g=o*l,x=a*c,S=a*l;e[0]=c*h,e[4]=-d,e[8]=l*h,e[1]=p*d+S,e[5]=o*h,e[9]=g*d-x,e[2]=x*d-g,e[6]=a*h,e[10]=S*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(w_,t,E_)}lookAt(t,e,n){let r=this.elements;return In.subVectors(t,e),In.lengthSq()===0&&(In.z=1),In.normalize(),qi.crossVectors(n,In),qi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),qi.crossVectors(n,In)),qi.normalize(),ec.crossVectors(In,qi),r[0]=qi.x,r[4]=ec.x,r[8]=In.x,r[1]=qi.y,r[5]=ec.y,r[9]=In.y,r[2]=qi.z,r[6]=ec.z,r[10]=In.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],h=n[1],d=n[5],p=n[9],g=n[13],x=n[2],S=n[6],_=n[10],y=n[14],M=n[3],m=n[7],u=n[11],v=n[15],f=r[0],T=r[4],b=r[8],E=r[12],w=r[1],A=r[5],R=r[9],I=r[13],N=r[2],U=r[6],B=r[10],F=r[14],W=r[3],z=r[7],J=r[11],q=r[15];return s[0]=o*f+a*w+c*N+l*W,s[4]=o*T+a*A+c*U+l*z,s[8]=o*b+a*R+c*B+l*J,s[12]=o*E+a*I+c*F+l*q,s[1]=h*f+d*w+p*N+g*W,s[5]=h*T+d*A+p*U+g*z,s[9]=h*b+d*R+p*B+g*J,s[13]=h*E+d*I+p*F+g*q,s[2]=x*f+S*w+_*N+y*W,s[6]=x*T+S*A+_*U+y*z,s[10]=x*b+S*R+_*B+y*J,s[14]=x*E+S*I+_*F+y*q,s[3]=M*f+m*w+u*N+v*W,s[7]=M*T+m*A+u*U+v*z,s[11]=M*b+m*R+u*B+v*J,s[15]=M*E+m*I+u*F+v*q,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],c=t[9],l=t[13],h=t[2],d=t[6],p=t[10],g=t[14],x=t[3],S=t[7],_=t[11],y=t[15],M=c*g-l*p,m=a*g-l*d,u=a*p-c*d,v=o*g-l*h,f=o*p-c*h,T=o*d-a*h;return e*(S*M-_*m+y*u)-n*(x*M-_*v+y*f)+r*(x*m-S*v+y*T)-s*(x*u-S*f+_*T)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[1],o=t[5],a=t[9],c=t[2],l=t[6],h=t[10];return e*(o*h-a*l)-n*(s*h-a*c)+r*(s*l-o*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],c=t[6],l=t[7],h=t[8],d=t[9],p=t[10],g=t[11],x=t[12],S=t[13],_=t[14],y=t[15],M=e*a-n*o,m=e*c-r*o,u=e*l-s*o,v=n*c-r*a,f=n*l-s*a,T=r*l-s*c,b=h*S-d*x,E=h*_-p*x,w=h*y-g*x,A=d*_-p*S,R=d*y-g*S,I=p*y-g*_,N=M*I-m*R+u*A+v*w-f*E+T*b;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let U=1/N;return t[0]=(a*I-c*R+l*A)*U,t[1]=(r*R-n*I-s*A)*U,t[2]=(S*T-_*f+y*v)*U,t[3]=(p*f-d*T-g*v)*U,t[4]=(c*w-o*I-l*E)*U,t[5]=(e*I-r*w+s*E)*U,t[6]=(_*u-x*T-y*m)*U,t[7]=(h*T-p*u+g*m)*U,t[8]=(o*R-a*w+l*b)*U,t[9]=(n*w-e*R-s*b)*U,t[10]=(x*f-S*u+y*M)*U,t[11]=(d*u-h*f-g*M)*U,t[12]=(a*E-o*A-c*b)*U,t[13]=(e*A-n*E+r*b)*U,t[14]=(S*m-x*v-_*M)*U,t[15]=(h*v-d*m+p*M)*U,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,c=t.z,l=s*o,h=s*a;return this.set(l*o+n,l*a-r*c,l*c+r*a,0,l*a+r*c,h*a+n,h*c-r*o,0,l*c-r*a,h*c+r*o,s*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,c=e._w,l=s+s,h=o+o,d=a+a,p=s*l,g=s*h,x=s*d,S=o*h,_=o*d,y=a*d,M=c*l,m=c*h,u=c*d,v=n.x,f=n.y,T=n.z;return r[0]=(1-(S+y))*v,r[1]=(g+u)*v,r[2]=(x-m)*v,r[3]=0,r[4]=(g-u)*f,r[5]=(1-(p+y))*f,r[6]=(_+M)*f,r[7]=0,r[8]=(x+m)*T,r[9]=(_-M)*T,r[10]=(1-(p+S))*T,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return n.set(1,1,1),e.identity(),this;let o=Qr.set(r[0],r[1],r[2]).length(),a=Qr.set(r[4],r[5],r[6]).length(),c=Qr.set(r[8],r[9],r[10]).length();s<0&&(o=-o),Qn.copy(this);let l=1/o,h=1/a,d=1/c;return Qn.elements[0]*=l,Qn.elements[1]*=l,Qn.elements[2]*=l,Qn.elements[4]*=h,Qn.elements[5]*=h,Qn.elements[6]*=h,Qn.elements[8]*=d,Qn.elements[9]*=d,Qn.elements[10]*=d,e.setFromRotationMatrix(Qn),n.x=o,n.y=a,n.z=c,this}makePerspective(t,e,n,r,s,o,a=Hn,c=!1){let l=this.elements,h=2*s/(e-t),d=2*s/(n-r),p=(e+t)/(e-t),g=(n+r)/(n-r),x,S;if(c)x=s/(o-s),S=o*s/(o-s);else if(a===Hn)x=-(o+s)/(o-s),S=-2*o*s/(o-s);else if(a===gs)x=-o/(o-s),S=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=d,l[9]=g,l[13]=0,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Hn,c=!1){let l=this.elements,h=2/(e-t),d=2/(n-r),p=-(e+t)/(e-t),g=-(n+r)/(n-r),x,S;if(c)x=1/(o-s),S=o/(o-s);else if(a===Hn)x=-2/(o-s),S=-(o+s)/(o-s);else if(a===gs)x=-1/(o-s),S=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=h,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=d,l[9]=0,l[13]=g,l[2]=0,l[6]=0,l[10]=x,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Qr=new D,Qn=new Nt,w_=new D(0,0,0),E_=new D(1,1,1),qi=new D,ec=new D,In=new D,bp=new Nt,Tp=new kn,Gn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],c=r[1],l=r[5],h=r[9],d=r[2],p=r[6],g=r[10];switch(e){case"XYZ":this._y=Math.asin(jt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,g),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-jt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(a,g),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(jt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,g),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-jt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,g),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(jt(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(a,g));break;case"XZY":this._z=Math.asin(-jt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-h,g),this._y=0);break;default:qt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return bp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(bp,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Tp.setFromEuler(this),this.setFromQuaternion(Tp,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var Co=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},A_=0,wp=new D,jr=new kn,Ei=new Nt,nc=new D,ho=new D,R_=new D,I_=new kn,Ep=new D(1,0,0),Ap=new D(0,1,0),Rp=new D(0,0,1),Ip={type:"added"},C_={type:"removed"},ts={type:"childadded",child:null},dh={type:"childremoved",child:null},Ue=class i extends mi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:A_++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Gn,n=new kn,r=new D(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Nt},normalMatrix:{value:new Zt}}),this.matrix=new Nt,this.matrixWorld=new Nt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Co,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.multiply(jr),this}rotateOnWorldAxis(t,e){return jr.setFromAxisAngle(t,e),this.quaternion.premultiply(jr),this}rotateX(t){return this.rotateOnAxis(Ep,t)}rotateY(t){return this.rotateOnAxis(Ap,t)}rotateZ(t){return this.rotateOnAxis(Rp,t)}translateOnAxis(t,e){return wp.copy(t).applyQuaternion(this.quaternion),this.position.add(wp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ep,t)}translateY(t){return this.translateOnAxis(Ap,t)}translateZ(t){return this.translateOnAxis(Rp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ei.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?nc.copy(t):nc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ho.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ei.lookAt(ho,nc,this.up):Ei.lookAt(nc,ho,this.up),this.quaternion.setFromRotationMatrix(Ei),r&&(Ei.extractRotation(r.matrixWorld),jr.setFromRotationMatrix(Ei),this.quaternion.premultiply(jr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Jt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Ip),ts.child=t,this.dispatchEvent(ts),ts.child=null):Jt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(C_),dh.child=t,this.dispatchEvent(dh),dh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ei.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ei.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ei),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Ip),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,t,R_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ho,I_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*n-s[8]*r,s[13]+=n-s[1]*e-s[5]*n-s[9]*r,s[14]+=r-s[2]*e-s[6]*n-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let s=this.children;for(let o=0,a=s.length;o<a;o++)s[o].updateWorldMatrix(!1,!0,n)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let d=c[l];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(s(t.materials,this.material[c]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];r.animations.push(s(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),h=o(t.images),d=o(t.shapes),p=o(t.skeletons),g=o(t.animations),x=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),g.length>0&&(n.animations=g),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let c=[];for(let l in a){let h=a[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Ue.DEFAULT_UP=new D(0,1,0);Ue.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ue.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ne=class extends Ue{constructor(){super(),this.isGroup=!0,this.type="Group"}},P_={type:"move"},vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let S of t.hand.values()){let _=e.getJointPose(S,n),y=this._getHandJoint(l,S);_!==null&&(y.matrix.fromArray(_.transform.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=_.radius),y.visible=_!==null}let h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],p=h.position.distanceTo(d.position),g=.02,x=.005;l.inputState.pinching&&p>g+x?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&p<=g-x&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.quaternion,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(P_)))}return a!==null&&(a.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ne;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Wm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},ic={h:0,s:0,l:0};function ph(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var ee=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ce.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=ce.workingColorSpace){return this.r=t,this.g=e,this.b=n,ce.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=ce.workingColorSpace){if(t=yf(t,1),e=jt(e,0,1),n=jt(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=ph(o,s,t+1/3),this.g=ph(o,s,t),this.b=ph(o,s,t-1/3)}return ce.colorSpaceToWorking(this,r),this}setStyle(t,e=xn){function n(s){s!==void 0&&parseFloat(s)<1&&qt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:qt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);qt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xn){let n=Wm[t.toLowerCase()];return n!==void 0?this.setHex(n,e):qt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pi(t.r),this.g=Pi(t.g),this.b=Pi(t.b),this}copyLinearToSRGB(t){return this.r=ds(t.r),this.g=ds(t.g),this.b=ds(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xn){return ce.workingToColorSpace(hn.copy(this),t),Math.round(jt(hn.r*255,0,255))*65536+Math.round(jt(hn.g*255,0,255))*256+Math.round(jt(hn.b*255,0,255))}getHexString(t=xn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ce.workingColorSpace){ce.workingToColorSpace(hn.copy(this),e);let n=hn.r,r=hn.g,s=hn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),c,l,h=(a+o)/2;if(a===o)c=0,l=0;else{let d=o-a;switch(l=h<=.5?d/(o+a):d/(2-o-a),o){case n:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-n)/d+2;break;case s:c=(n-r)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=ce.workingColorSpace){return ce.workingToColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=xn){ce.workingToColorSpace(hn.copy(this),t);let e=hn.r,n=hn.g,r=hn.b;return t!==xn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(Yi),this.setHSL(Yi.h+t,Yi.s+e,Yi.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Yi),t.getHSL(ic);let n=Mo(Yi.h,ic.h,e),r=Mo(Yi.s,ic.s,e),s=Mo(Yi.l,ic.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new ee;ee.NAMES=Wm;var br=class extends Ue{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},jn=new D,Ai=new D,mh=new D,Ri=new D,es=new D,ns=new D,Cp=new D,gh=new D,xh=new D,_h=new D,yh=new de,vh=new de,Sh=new de,ae=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),jn.subVectors(t,e),r.cross(jn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){jn.subVectors(r,e),Ai.subVectors(n,e),mh.subVectors(t,e);let o=jn.dot(jn),a=jn.dot(Ai),c=jn.dot(mh),l=Ai.dot(Ai),h=Ai.dot(mh),d=o*l-a*a;if(d===0)return s.set(0,0,0),null;let p=1/d,g=(l*c-a*h)*p,x=(o*h-a*c)*p;return s.set(1-g-x,x,g)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ri)===null?!1:Ri.x>=0&&Ri.y>=0&&Ri.x+Ri.y<=1}static getInterpolation(t,e,n,r,s,o,a,c){return this.getBarycoord(t,e,n,r,Ri)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Ri.x),c.addScaledVector(o,Ri.y),c.addScaledVector(a,Ri.z),c)}static getInterpolatedAttribute(t,e,n,r,s,o){return yh.setScalar(0),vh.setScalar(0),Sh.setScalar(0),yh.fromBufferAttribute(t,e),vh.fromBufferAttribute(t,n),Sh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(yh,s.x),o.addScaledVector(vh,s.y),o.addScaledVector(Sh,s.z),o}static isFrontFacing(t,e,n,r){return jn.subVectors(n,e),Ai.subVectors(t,e),jn.cross(Ai).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),Ai.subVectors(this.a,this.b),jn.cross(Ai).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;es.subVectors(r,n),ns.subVectors(s,n),gh.subVectors(t,n);let c=es.dot(gh),l=ns.dot(gh);if(c<=0&&l<=0)return e.copy(n);xh.subVectors(t,r);let h=es.dot(xh),d=ns.dot(xh);if(h>=0&&d<=h)return e.copy(r);let p=c*d-h*l;if(p<=0&&c>=0&&h<=0&&c-h>0)return o=c/(c-h),e.copy(n).addScaledVector(es,o);_h.subVectors(t,s);let g=es.dot(_h),x=ns.dot(_h);if(x>=0&&g<=x)return e.copy(s);let S=g*l-c*x;if(S<=0&&l>=0&&x<=0)return a=l/(l-x),e.copy(n).addScaledVector(ns,a);let _=h*x-g*d;if(_<=0&&d-h>=0&&g-x>=0)return Cp.subVectors(s,r),a=(d-h)/(d-h+(g-x)),e.copy(r).addScaledVector(Cp,a);let y=1/(_+S+p);return o=S*y,a=p*y,e.copy(n).addScaledVector(es,o).addScaledVector(ns,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},ne=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,ti):ti.fromBufferAttribute(s,o),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),rc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),rc.copy(n.boundingBox)),rc.applyMatrix4(t.matrixWorld),this.union(rc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fo),sc.subVectors(this.max,fo),is.subVectors(t.a,fo),rs.subVectors(t.b,fo),ss.subVectors(t.c,fo),Zi.subVectors(rs,is),$i.subVectors(ss,rs),xr.subVectors(is,ss);let e=[0,-Zi.z,Zi.y,0,-$i.z,$i.y,0,-xr.z,xr.y,Zi.z,0,-Zi.x,$i.z,0,-$i.x,xr.z,0,-xr.x,-Zi.y,Zi.x,0,-$i.y,$i.x,0,-xr.y,xr.x,0];return!Mh(e,is,rs,ss,sc)||(e=[1,0,0,0,1,0,0,0,1],!Mh(e,is,rs,ss,sc))?!1:(oc.crossVectors(Zi,$i),e=[oc.x,oc.y,oc.z],Mh(e,is,rs,ss,sc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ii),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ii=[new D,new D,new D,new D,new D,new D,new D,new D],ti=new D,rc=new ne,is=new D,rs=new D,ss=new D,Zi=new D,$i=new D,xr=new D,fo=new D,sc=new D,oc=new D,_r=new D;function Mh(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){_r.fromArray(i,s);let a=r.x*Math.abs(_r.x)+r.y*Math.abs(_r.y)+r.z*Math.abs(_r.z),c=t.dot(_r),l=e.dot(_r),h=n.dot(_r);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>a)return!1}return!0}var We=new D,ac=new ut,N_=0,ye=class extends mi{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:N_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Fm,this.updateRanges=[],this.gpuType=ze,this.version=0,this._normalizationScale=t!==void 0?Sf(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ac.fromBufferAttribute(this,e),ac.applyMatrix3(t),this.setXY(e,ac.x,ac.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):km(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):Gm(t,this.array)}};var Po=class extends ye{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var No=class extends ye{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ee=class extends ye{constructor(t,e,n){super(new Float32Array(t),e,n)}},D_=new ne,po=new D,bh=new D,nn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):D_.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;po.subVectors(t,this.center);let e=po.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(po,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(bh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(po.copy(t.center).add(bh)),this.expandByPoint(po.copy(t.center).sub(bh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},L_=0,Vn=new Nt,Th=new Ue,os=new D,Cn=new ne,mo=new ne,en=new D,Ae=class i extends mi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:L_++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(s_(t)?No:Po)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new Zt().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Vn.makeRotationFromQuaternion(t),this.applyMatrix4(Vn),this}rotateX(t){return Vn.makeRotationX(t),this.applyMatrix4(Vn),this}rotateY(t){return Vn.makeRotationY(t),this.applyMatrix4(Vn),this}rotateZ(t){return Vn.makeRotationZ(t),this.applyMatrix4(Vn),this}translate(t,e,n){return Vn.makeTranslation(t,e,n),this.applyMatrix4(Vn),this}scale(t,e,n){return Vn.makeScale(t,e,n),this.applyMatrix4(Vn),this}lookAt(t){return Th.lookAt(t),Th.updateMatrix(),this.applyMatrix4(Th.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(os).negate(),this.translate(os.x,os.y,os.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ee(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&qt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ne);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];Cn.setFromBufferAttribute(s),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Cn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Cn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Cn.min),this.boundingBox.expandByPoint(Cn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Jt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Jt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Cn.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];mo.setFromBufferAttribute(a),this.morphTargetsRelative?(en.addVectors(Cn.min,mo.min),Cn.expandByPoint(en),en.addVectors(Cn.max,mo.max),Cn.expandByPoint(en)):(Cn.expandByPoint(mo.min),Cn.expandByPoint(mo.max))}Cn.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)en.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(en));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],c=this.morphTargetsRelative;for(let l=0,h=a.count;l<h;l++)en.fromBufferAttribute(a,l),c&&(os.fromBufferAttribute(t,l),en.add(os)),r=Math.max(r,n.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Jt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Jt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv,o=this.getAttribute("tangent");(o===void 0||o.count!==n.count)&&(o=new ye(new Float32Array(4*n.count),4),this.setAttribute("tangent",o));let a=[],c=[],l=new Uint8Array(n.count);for(let E=0;E<n.count;E++)a[E]=new D,c[E]=new D;let h=new D,d=new D,p=new D,g=new ut,x=new ut,S=new ut,_=new D,y=new D;function M(E,w,A){l[E]=l[w]=l[A]=1,h.fromBufferAttribute(n,E),d.fromBufferAttribute(n,w),p.fromBufferAttribute(n,A),g.fromBufferAttribute(s,E),x.fromBufferAttribute(s,w),S.fromBufferAttribute(s,A),d.sub(h),p.sub(h),x.sub(g),S.sub(g);let R=1/(x.x*S.y-S.x*x.y);isFinite(R)&&(_.copy(d).multiplyScalar(S.y).addScaledVector(p,-x.y).multiplyScalar(R),y.copy(p).multiplyScalar(x.x).addScaledVector(d,-S.x).multiplyScalar(R),a[E].add(_),a[w].add(_),a[A].add(_),c[E].add(y),c[w].add(y),c[A].add(y))}let m=this.groups;m.length===0&&(m=[{start:0,count:t.count}]);for(let E=0,w=m.length;E<w;++E){let A=m[E],R=A.start,I=A.count;for(let N=R,U=R+I;N<U;N+=3)M(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let u=new D,v=new D,f=new D,T=new D;function b(E){f.fromBufferAttribute(r,E),T.copy(f);let w=a[E];u.copy(w),u.sub(f.multiplyScalar(f.dot(w))).normalize(),v.crossVectors(T,w);let R=v.dot(c[E])<0?-1:1;o.setXYZW(E,u.x,u.y,u.z,R)}for(let E=0,w=n.count;E<w;++E)l[E]&&b(E);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new ye(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,g=n.count;p<g;p++)n.setXYZ(p,0,0,0);let r=new D,s=new D,o=new D,a=new D,c=new D,l=new D,h=new D,d=new D;if(t)for(let p=0,g=t.count;p<g;p+=3){let x=t.getX(p+0),S=t.getX(p+1),_=t.getX(p+2);r.fromBufferAttribute(e,x),s.fromBufferAttribute(e,S),o.fromBufferAttribute(e,_),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),a.fromBufferAttribute(n,x),c.fromBufferAttribute(n,S),l.fromBufferAttribute(n,_),a.add(h),c.add(h),l.add(h),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(S,c.x,c.y,c.z),n.setXYZ(_,l.x,l.y,l.z)}else for(let p=0,g=e.count;p<g;p+=3)r.fromBufferAttribute(e,p+0),s.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),h.subVectors(o,s),d.subVectors(r,s),h.cross(d),n.setXYZ(p+0,h.x,h.y,h.z),n.setXYZ(p+1,h.x,h.y,h.z),n.setXYZ(p+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(a,c){let l=a.array,h=a.itemSize,d=a.normalized,p=new l.constructor(c.length*h),g=0,x=0;for(let S=0,_=c.length;S<_;S++){a.isInterleavedBufferAttribute?g=c[S]*a.data.stride+a.offset:g=c[S]*h;for(let y=0;y<h;y++)p[x++]=l[g++]}return new ye(p,h,d)}if(this.index===null)return qt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let c=r[a],l=t(c,n);e.setAttribute(a,l)}let s=this.morphAttributes;for(let a in s){let c=[],l=s[a];for(let h=0,d=l.length;h<d;h++){let p=l[h],g=t(p,n);c.push(g)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let d=0,p=l.length;d<p;d++){let g=l[d];h.push(g.toJSON(t.data))}h.length>0&&(r[c]=h,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let l in r){let h=r[l];this.setAttribute(l,h.clone(e))}let s=t.morphAttributes;for(let l in s){let h=[],d=s[l];for(let p=0,g=d.length;p<g;p++)h.push(d[p].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,h=o.length;l<h;l++){let d=o[l];this.addGroup(d.start,d.count,d.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var wh=new D,U_=new D,B_=new Zt,Ye=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=wh.subVectors(n,e).cross(U_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let r=t.delta(wh),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let o=-(t.start.dot(this.normal)+this.constant)/s;return n===!0&&(o<0||o>1)?null:e.copy(t.start).addScaledVector(r,o)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||B_.getNormalMatrix(t),r=this.coplanarPoint(wh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},F_=0,ni=class extends mi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:F_++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Ns,this.side=Ln,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tf,this.blendDst=ef,this.blendEquation=Ir,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pm,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Nc,this.stencilZFail=Nc,this.stencilZPass=Nc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){qt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){qt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let c=s[a];delete c.metadata,o.push(c)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ee().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Ye().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new ut().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new ut().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var Ci=new D,Eh=new D,cc=new D,lc=new D,Xe=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ci)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ci.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ci.copy(this.origin).addScaledVector(this.direction,e),Ci.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){Eh.copy(t).add(e).multiplyScalar(.5),cc.copy(e).sub(t).normalize(),lc.copy(this.origin).sub(Eh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(cc),a=lc.dot(this.direction),c=-lc.dot(cc),l=lc.lengthSq(),h=Math.abs(1-o*o),d,p,g,x;if(h>0)if(d=o*c-a,p=o*a-c,x=s*h,d>=0)if(p>=-x)if(p<=x){let S=1/h;d*=S,p*=S,g=d*(d+o*p+2*a)+p*(o*d+p+2*c)+l}else p=s,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+l;else p=-s,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+l;else p<=-x?(d=Math.max(0,-(-o*s+a)),p=d>0?-s:Math.min(Math.max(-s,-c),s),g=-d*d+p*(p+2*c)+l):p<=x?(d=0,p=Math.min(Math.max(-s,-c),s),g=p*(p+2*c)+l):(d=Math.max(0,-(o*s+a)),p=d>0?s:Math.min(Math.max(-s,-c),s),g=-d*d+p*(p+2*c)+l);else p=o>0?-s:s,d=Math.max(0,-(o*p+a)),g=-d*d+p*(p+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Eh).addScaledVector(cc,p),g}intersectSphere(t,e){if(t.radius<0)return null;Ci.subVectors(t.center,this.origin);let n=Ci.dot(this.direction),r=Ci.dot(Ci)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,c,l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,p=this.origin;return l>=0?(n=(t.min.x-p.x)*l,r=(t.max.x-p.x)*l):(n=(t.max.x-p.x)*l,r=(t.min.x-p.x)*l),h>=0?(s=(t.min.y-p.y)*h,o=(t.max.y-p.y)*h):(s=(t.max.y-p.y)*h,o=(t.min.y-p.y)*h),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),d>=0?(a=(t.min.z-p.z)*d,c=(t.max.z-p.z)*d):(a=(t.max.z-p.z)*d,c=(t.min.z-p.z)*d),n>c||a>r)||((a>n||n!==n)&&(n=a),(c<r||r!==r)&&(r=c),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Ci)!==null}intersectTriangle(t,e,n,r,s){let o=this.origin,a=this.direction,c=a.x,l=a.y,h=a.z,d=t.x-o.x,p=t.y-o.y,g=t.z-o.z,x=e.x-o.x,S=e.y-o.y,_=e.z-o.z,y=n.x-o.x,M=n.y-o.y,m=n.z-o.z,u=Math.abs(c),v=Math.abs(l),f=Math.abs(h),T,b,E,w,A,R,I,N,U,B,F,W;if(u>=v&&u>=f?(E=c,R=d,U=x,W=y,c>=0?(T=l,b=h,w=p,A=g,I=S,N=_,B=M,F=m):(T=h,b=l,w=g,A=p,I=_,N=S,B=m,F=M)):v>=f?(E=l,R=p,U=S,W=M,l>=0?(T=h,b=c,w=g,A=d,I=_,N=x,B=m,F=y):(T=c,b=h,w=d,A=g,I=x,N=_,B=y,F=m)):(E=h,R=g,U=_,W=m,h>=0?(T=c,b=l,w=d,A=p,I=x,N=S,B=y,F=M):(T=l,b=c,w=p,A=d,I=S,N=x,B=M,F=y)),E===0)return null;let z=T/E,J=b/E,q=1/E,G=w-z*R,j=A-J*R,V=I-z*U,$=N-J*U,it=B-z*W,ot=F-J*W,et=it*$-ot*V,ht=G*ot-j*it,At=V*j-$*G;if(r){if(et<0||ht<0||At<0)return null}else if((et<0||ht<0||At<0)&&(et>0||ht>0||At>0))return null;let gt=et+ht+At;if(gt===0)return null;let Ut=q*(et*R+ht*U+At*W);return(gt>0?Ut<0:Ut>0)?null:this.at(Ut/gt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ss=class extends ni{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=pl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Pp=new Nt,yr=new Xe,uc=new nn,Np=new D,hc=new D,fc=new D,dc=new D,Ah=new D,pc=new D,Dp=new D,mc=new D,pe=class extends Ue{constructor(t=new Ae,e=new Ss){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){pc.set(0,0,0);for(let c=0,l=s.length;c<l;c++){let h=a[c],d=s[c];h!==0&&(Ah.fromBufferAttribute(d,t),o?pc.addScaledVector(Ah,h):pc.addScaledVector(Ah.sub(e),h))}e.add(pc)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uc.copy(n.boundingSphere),uc.applyMatrix4(s),yr.copy(t.ray).recast(t.near),!(uc.containsPoint(yr.origin)===!1&&(yr.intersectSphere(uc,Np)===null||yr.origin.distanceToSquared(Np)>(t.far-t.near)**2))&&(Pp.copy(s).invert(),yr.copy(t.ray).applyMatrix4(Pp),!(n.boundingBox!==null&&yr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,yr)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,p=s.groups,g=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,S=p.length;x<S;x++){let _=p[x],y=o[_.materialIndex],M=Math.max(_.start,g.start),m=Math.min(a.count,Math.min(_.start+_.count,g.start+g.count));for(let u=M,v=m;u<v;u+=3){let f=a.getX(u),T=a.getX(u+1),b=a.getX(u+2);r=gc(this,y,t,n,l,h,d,f,T,b),r&&(r.faceIndex=Math.floor(u/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let x=Math.max(0,g.start),S=Math.min(a.count,g.start+g.count);for(let _=x,y=S;_<y;_+=3){let M=a.getX(_),m=a.getX(_+1),u=a.getX(_+2);r=gc(this,o,t,n,l,h,d,M,m,u),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(o))for(let x=0,S=p.length;x<S;x++){let _=p[x],y=o[_.materialIndex],M=Math.max(_.start,g.start),m=Math.min(c.count,Math.min(_.start+_.count,g.start+g.count));for(let u=M,v=m;u<v;u+=3){let f=u,T=u+1,b=u+2;r=gc(this,y,t,n,l,h,d,f,T,b),r&&(r.faceIndex=Math.floor(u/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let x=Math.max(0,g.start),S=Math.min(c.count,g.start+g.count);for(let _=x,y=S;_<y;_+=3){let M=_,m=_+1,u=_+2;r=gc(this,o,t,n,l,h,d,M,m,u),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}};function O_(i,t,e,n,r,s,o,a){let c;if(t.side===Ve?c=n.intersectTriangle(o,s,r,!0,a):c=n.intersectTriangle(r,s,o,t.side===Ln,a),c===null)return null;mc.copy(a),mc.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(mc);return l<e.near||l>e.far?null:{distance:l,point:mc.clone(),object:i}}function gc(i,t,e,n,r,s,o,a,c,l){i.getVertexPosition(a,hc),i.getVertexPosition(c,fc),i.getVertexPosition(l,dc);let h=O_(i,t,e,n,hc,fc,dc,Dp);if(h){let d=new D;ae.getBarycoord(Dp,hc,fc,dc,d),r&&(h.uv=ae.getInterpolatedAttribute(r,a,c,l,d,new ut)),s&&(h.uv1=ae.getInterpolatedAttribute(s,a,c,l,d,new ut)),o&&(h.normal=ae.getInterpolatedAttribute(o,a,c,l,d,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let p={a,b:c,c:l,normal:new D,materialIndex:0};ae.getNormal(hc,fc,dc,p.normal),h.face=p,h.barycoord=d}return h}var Pn=class extends yn{constructor(t=null,e=1,n=1,r,s,o,a,c,l=Ce,h=Ce,d,p){super(null,o,a,c,l,h,r,s,d,p),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ms=class extends ye{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},as=new Nt,Lp=new Nt,xc=[],Up=new ne,z_=new Nt,go=new pe,xo=new nn,Do=class extends pe{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Ms(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,z_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ne),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),Up.copy(t.boundingBox).applyMatrix4(as),this.boundingBox.union(Up)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,as),xo.copy(t.boundingSphere).applyMatrix4(as),this.boundingSphere.union(xo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(go.geometry=this.geometry,go.material=this.material,go.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),xo.copy(this.boundingSphere),xo.applyMatrix4(n),t.ray.intersectsSphere(xo)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,as),Lp.multiplyMatrices(n,as),go.matrixWorld=Lp,go.raycast(t,xc);for(let o=0,a=xc.length;o<a;o++){let c=xc[o];c.instanceId=s,c.object=this,e.push(c)}xc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Ms(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(r*this.count),r,this.count,Us,ze));let s=this.morphTexture.source.data.data,o=0;for(let l=0;l<n.length;l++)o+=n[l];let a=this.geometry.morphTargetsRelative?1:1-o,c=r*t;return s[c]=a,s.set(n,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},vr=new nn,V_=new ut(.5,.5),_c=new D,Di=class{constructor(t=new Ye,e=new Ye,n=new Ye,r=new Ye,s=new Ye,o=new Ye){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],c=s[2],l=s[3],h=s[4],d=s[5],p=s[6],g=s[7],x=s[8],S=s[9],_=s[10],y=s[11],M=s[12],m=s[13],u=s[14],v=s[15];if(r[0].setComponents(l-o,g-h,y-x,v-M).normalize(),r[1].setComponents(l+o,g+h,y+x,v+M).normalize(),r[2].setComponents(l+a,g+d,y+S,v+m).normalize(),r[3].setComponents(l-a,g-d,y-S,v-m).normalize(),n)r[4].setComponents(c,p,_,u).normalize(),r[5].setComponents(l-c,g-p,y-_,v-u).normalize();else if(r[4].setComponents(l-c,g-p,y-_,v-u).normalize(),e===Hn)r[5].setComponents(l+c,g+p,y+_,v+u).normalize();else if(e===gs)r[5].setComponents(c,p,_,u).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),vr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),vr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(vr)}intersectsSprite(t){vr.center.set(0,0,0);let e=V_.distanceTo(t.center);return vr.radius=.7071067811865476+e,vr.applyMatrix4(t.matrixWorld),this.intersectsSphere(vr)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(_c.x=r.normal.x>0?t.max.x:t.min.x,_c.y=r.normal.y>0?t.max.y:t.min.y,_c.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(_c)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Bp=new Nt,Lo=class i{constructor(){this.coordinateSystem=Hn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Bp.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),n[r]===void 0&&(n[r]=new Di),n[r].setFromProjectionMatrix(Bp,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new Di),e[r].copy(n[r]);return this._count=t._count,this}clone(){return new i().copy(this)}};function Rh(i,t){return i-t}function H_(i,t){return i.z-t.z}function k_(i,t){return t.z-i.z}var Hh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(t,e,n,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=t,a.count=e,a.z=n,a.index=r}reset(){this.list.length=0,this.index=0}},wn=new Nt,G_=new ee(1,1,1),W_=new Di,X_=new Lo,yc=new ne,Sr=new nn,Ih=new D,Fp=new D,Op=new D,q_=new D,Ch=new Hh,fn=new pe,vc=[];function Y_(i,t,e=0){let n=t.itemSize;if(i.isInterleavedBufferAttribute||i.array.constructor!==t.array.constructor){let r=i.count;for(let s=0;s<r;s++)for(let o=0;o<n;o++)t.setComponent(s+e,o,i.getComponent(s,o))}else t.array.set(i.array,e*n);t.needsUpdate=!0}function di(i,t){if(i.constructor!==t.constructor){let e=Math.min(i.length,t.length);for(let n=0;n<e;n++)t[n]=i[n]}else{let e=Math.min(i.length,t.length);t.set(new i.constructor(i.buffer,0,e))}}var Uo=class extends pe{constructor(t,e,n=e*2,r){super(new Ae,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=t,this._maxVertexCount=e,this._maxIndexCount=n,this._multiDrawCounts=new Int32Array(t),this._multiDrawStarts=new Int32Array(t),this._multiDrawCount=0,this._multiDrawBytesPerElement=1,this._mergedDrawCounts=new Int32Array(t),this._mergedDrawStarts=new Int32Array(t),this._mergedDrawInstanceCounts=new Int32Array(t),this._mergedDrawCount=0,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._previousMatricesTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let t=Math.sqrt(this._maxInstanceCount*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);let e=new Float32Array(t*t*4),n=new Pn(e,t,t,Ze,ze);this._matricesTexture=n}_initIndirectTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Uint32Array(t*t),n=new Pn(e,t,t,Nr,Je);this._indirectTexture=n}_initColorsTexture(){let t=Math.sqrt(this._maxInstanceCount);t=Math.ceil(t);let e=new Float32Array(t*t*4).fill(1),n=new Pn(e,t,t,Ze,ze);n.colorSpace=ce.workingColorSpace,this._colorsTexture=n}_initializeGeometry(t){let e=this.geometry,n=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in t.attributes){let o=t.getAttribute(s),{array:a,itemSize:c,normalized:l}=o,h=new a.constructor(n*c),d=new ye(h,c,l);e.setAttribute(s,d)}if(t.getIndex()!==null){let s=n>65535?new Uint32Array(r):new Uint16Array(r);e.setIndex(new ye(s,1))}this._geometryInitialized=!0}}_validateGeometry(t){let e=this.geometry;if(!!t.getIndex()!=!!e.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let n in e.attributes){if(!t.hasAttribute(n))throw new Error(`THREE.BatchedMesh: Added geometry missing "${n}". All geometries must have consistent attributes.`);let r=t.getAttribute(n),s=e.getAttribute(n);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error(`THREE.BatchedMesh: Added geometry attribute "${n}" has an inconsistent itemSize or normalized value.`)}}validateInstanceId(t){let e=this._instanceInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${t}. Instance is either out of range or has been deleted.`)}validateGeometryId(t){let e=this._geometryInfo;if(t<0||t>=e.length||e[t].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${t}. Geometry is either out of range or has been deleted.`)}setCustomSort(t){return this.customSort=t,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ne);let t=this.boundingBox,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,wn),this.getBoundingBoxAt(s,yc).applyMatrix4(wn),t.union(yc)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let t=this.boundingSphere,e=this._instanceInfo;t.makeEmpty();for(let n=0,r=e.length;n<r;n++){if(e[n].active===!1)continue;let s=e[n].geometryIndex;this.getMatrixAt(n,wn),this.getBoundingSphereAt(s,Sr).applyMatrix4(wn),t.union(Sr)}}addInstance(t){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let n={visible:!0,active:!0,geometryIndex:t},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Rh),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=n):(r=this._instanceInfo.length,this._instanceInfo.push(n));let s=this._matricesTexture;wn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(G_.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(t,e=-1,n=-1){this._initializeGeometry(t),this._validateGeometry(t);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=e===-1?t.getAttribute("position").count:e;let o=t.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=n===-1?o.count:n),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let c;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Rh),c=this._availableGeometryIds.shift(),s[c]=r):(c=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(c,t),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,c}setGeometryAt(t,e){if(t>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(e);let n=this.geometry,r=n.getIndex()!==null,s=n.getIndex(),o=e.getIndex(),a=this._geometryInfo[t];if(r&&o.count>a.reservedIndexCount||e.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let c=a.vertexStart,l=a.reservedVertexCount;a.vertexCount=e.getAttribute("position").count;for(let h in n.attributes){let d=e.getAttribute(h),p=n.getAttribute(h);Y_(d,p,c);let g=d.itemSize;for(let x=d.count,S=l;x<S;x++){let _=c+x;for(let y=0;y<g;y++)p.setComponent(_,y,0)}p.needsUpdate=!0,p.addUpdateRange(c*g,l*g)}if(r){let h=a.indexStart,d=a.reservedIndexCount;a.indexCount=e.getIndex().count;for(let p=0;p<o.count;p++)s.setX(h+p,c+o.getX(p));for(let p=o.count,g=d;p<g;p++)s.setX(h+p,c);s.needsUpdate=!0,s.addUpdateRange(h,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,e.boundingBox!==null&&(a.boundingBox=e.boundingBox.clone()),a.boundingSphere=null,e.boundingSphere!==null&&(a.boundingSphere=e.boundingSphere.clone()),this._visibilityChanged=!0,t}deleteGeometry(t){let e=this._geometryInfo;if(t>=e.length||e[t].active===!1)return this;let n=this._instanceInfo;for(let r=0,s=n.length;r<s;r++)n[r].active&&n[r].geometryIndex===t&&this.deleteInstance(r);return e[t].active=!1,this._availableGeometryIds.push(t),this._visibilityChanged=!0,this}deleteInstance(t){return this.validateInstanceId(t),this._instanceInfo[t].active=!1,this._availableInstanceIds.push(t),this._visibilityChanged=!0,this}optimize(){let t=0,e=0,n=this._geometryInfo,r=n.map((o,a)=>a).sort((o,a)=>n[o].vertexStart-n[a].vertexStart),s=this.geometry;for(let o=0,a=n.length;o<a;o++){let c=r[o],l=n[c];if(l.active!==!1){if(s.index!==null){if(l.indexStart!==e){let{indexStart:h,vertexStart:d,reservedIndexCount:p}=l,g=s.index,x=g.array,S=t-d;for(let _=h;_<h+p;_++)x[_]=x[_]+S;g.array.copyWithin(e,h,h+p),g.addUpdateRange(e,p),g.needsUpdate=!0,l.indexStart=e}e+=l.reservedIndexCount}if(l.vertexStart!==t){let{vertexStart:h,reservedVertexCount:d}=l,p=s.attributes;for(let g in p){let x=p[g],{array:S,itemSize:_}=x;S.copyWithin(t*_,h*_,(h+d)*_),x.addUpdateRange(t*_,d*_),x.needsUpdate=!0}l.vertexStart=t}t+=l.reservedVertexCount,l.start=s.index?l.indexStart:l.vertexStart}}return this._nextIndexStart=e,this._nextVertexStart=t,this._visibilityChanged=!0,this}getBoundingBoxAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingBox===null){let s=new ne,o=n.index,a=n.attributes.position;for(let c=r.start,l=r.start+r.count;c<l;c++){let h=c;o&&(h=o.getX(h)),s.expandByPoint(Ih.fromBufferAttribute(a,h))}r.boundingBox=s}return e.copy(r.boundingBox),e}getBoundingSphereAt(t,e){if(t>=this._geometryCount)return null;let n=this.geometry,r=this._geometryInfo[t];if(r.boundingSphere===null){let s=new nn;this.getBoundingBoxAt(t,yc),yc.getCenter(s.center);let o=n.index,a=n.attributes.position,c=0;for(let l=r.start,h=r.start+r.count;l<h;l++){let d=l;o&&(d=o.getX(d)),Ih.fromBufferAttribute(a,d),c=Math.max(c,s.center.distanceToSquared(Ih))}s.radius=Math.sqrt(c),r.boundingSphere=s}return e.copy(r.boundingSphere),e}setMatrixAt(t,e){this.validateInstanceId(t);let n=this._matricesTexture,r=this._matricesTexture.image.data;return e.toArray(r,t*16),n.needsUpdate=!0,this}getMatrixAt(t,e){return this.validateInstanceId(t),e.fromArray(this._matricesTexture.image.data,t*16)}setColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null&&this._initColorsTexture(),e.toArray(this._colorsTexture.image.data,t*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(t,e){return this.validateInstanceId(t),this._colorsTexture===null?e.isVector4?e.set(1,1,1,1):e.setRGB(1,1,1):e.fromArray(this._colorsTexture.image.data,t*4)}setVisibleAt(t,e){return this.validateInstanceId(t),this._instanceInfo[t].visible===e?this:(this._instanceInfo[t].visible=e,this._visibilityChanged=!0,this)}getVisibleAt(t){return this.validateInstanceId(t),this._instanceInfo[t].visible}setGeometryIdAt(t,e){return this.validateInstanceId(t),this.validateGeometryId(e),this._instanceInfo[t].geometryIndex=e,this._visibilityChanged=!0,this}getGeometryIdAt(t){return this.validateInstanceId(t),this._instanceInfo[t].geometryIndex}getGeometryRangeAt(t,e={}){this.validateGeometryId(t);let n=this._geometryInfo[t];return e.vertexStart=n.vertexStart,e.vertexCount=n.vertexCount,e.reservedVertexCount=n.reservedVertexCount,e.indexStart=n.indexStart,e.indexCount=n.indexCount,e.reservedIndexCount=n.reservedIndexCount,e.start=n.start,e.count=n.count,e}setInstanceCount(t){let e=this._availableInstanceIds,n=this._instanceInfo;for(e.sort(Rh);e[e.length-1]===n.length-1;)n.pop(),e.pop();if(t<n.length)throw new Error(`THREE.BatchedMesh: Instance ids outside the range ${t} are being used. Cannot shrink instance count.`);let r=new Int32Array(t),s=new Int32Array(t);di(this._multiDrawCounts,r),di(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s;let o=new Int32Array(t),a=new Int32Array(t),c=new Int32Array(t);di(this._mergedDrawCounts,o),di(this._mergedDrawStarts,a),di(this._mergedDrawInstanceCounts,c),this._mergedDrawCounts=o,this._mergedDrawStarts=a,this._mergedDrawInstanceCounts=c,this._maxInstanceCount=t;let l=this._indirectTexture,h=this._matricesTexture,d=this._colorsTexture;l.dispose(),this._initIndirectTexture(),di(l.image.data,this._indirectTexture.image.data),h.dispose(),this._initMatricesTexture(),di(h.image.data,this._matricesTexture.image.data),d&&(d.dispose(),this._initColorsTexture(),di(d.image.data,this._colorsTexture.image.data)),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}setGeometrySize(t,e){let n=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...n.map(a=>a.vertexStart+a.reservedVertexCount))>t)throw new Error(`THREE.BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...n.map(c=>c.indexStart+c.reservedIndexCount))>e)throw new Error(`THREE.BatchedMesh: Geometry index values are being used outside the range ${e}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=t,this._maxIndexCount=e,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Ae,this._initializeGeometry(s));let o=this.geometry;s.index&&di(s.index.array,o.index.array);for(let a in s.attributes)di(s.attributes[a].array,o.attributes[a].array);this._visibilityChanged=!0}raycast(t,e){let n=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;fn.material=this.material,fn.geometry.index=o.index,fn.geometry.attributes=o.attributes,fn.geometry.boundingBox===null&&(fn.geometry.boundingBox=new ne),fn.geometry.boundingSphere===null&&(fn.geometry.boundingSphere=new nn);for(let a=0,c=n.length;a<c;a++){if(!n[a].visible||!n[a].active)continue;let l=n[a].geometryIndex,h=r[l];fn.geometry.setDrawRange(h.start,h.count),this.getMatrixAt(a,fn.matrixWorld).premultiply(s),this.getBoundingBoxAt(l,fn.geometry.boundingBox),this.getBoundingSphereAt(l,fn.geometry.boundingSphere),fn.raycast(t,vc);for(let d=0,p=vc.length;d<p;d++){let g=vc[d];g.object=this,g.batchId=a,e.push(g)}vc.length=0}fn.material=null,fn.geometry.index=null,fn.geometry.attributes={},fn.geometry.setDrawRange(0,1/0)}copy(t){return super.copy(t),this.geometry=t.geometry.clone(),this.perObjectFrustumCulled=t.perObjectFrustumCulled,this.sortObjects=t.sortObjects,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this._geometryInfo=t._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox!==null?e.boundingBox.clone():null,boundingSphere:e.boundingSphere!==null?e.boundingSphere.clone():null})),this._instanceInfo=t._instanceInfo.map(e=>({...e})),this._availableInstanceIds=t._availableInstanceIds.slice(),this._availableGeometryIds=t._availableGeometryIds.slice(),this._nextIndexStart=t._nextIndexStart,this._nextVertexStart=t._nextVertexStart,this._geometryCount=t._geometryCount,this._maxInstanceCount=t._maxInstanceCount,this._maxVertexCount=t._maxVertexCount,this._maxIndexCount=t._maxIndexCount,this._geometryInitialized=t._geometryInitialized,this._multiDrawCounts=t._multiDrawCounts.slice(),this._multiDrawStarts=t._multiDrawStarts.slice(),this._multiDrawBytesPerElement=t._multiDrawBytesPerElement,this._mergedDrawCounts=t._mergedDrawCounts.slice(),this._mergedDrawStarts=t._mergedDrawStarts.slice(),this._mergedDrawInstanceCounts=t._mergedDrawInstanceCounts.slice(),this._indirectTexture=t._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=t._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),t._colorsTexture!==null?(this._colorsTexture=t._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()):this._colorsTexture=null,this}dispose(){super.dispose(),this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null),this._previousMatricesTexture!==null&&(this._previousMatricesTexture.dispose(),this._previousMatricesTexture=null)}_updateDrawParameters(t,e,n,r="multiDraw"){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let s=e.getIndex(),o=s===null?1:s.array.BYTES_PER_ELEMENT,a=1;n.wireframe&&(a=2,o=e.attributes.position.count>65535?4:2);let c=this._instanceInfo,l=this._multiDrawStarts,h=this._multiDrawCounts,d=this._mergedDrawStarts,p=this._mergedDrawCounts,g=this._mergedDrawInstanceCounts,x=this._geometryInfo,S=this.perObjectFrustumCulled,_=this._indirectTexture,y=_.image.data,M=t.isArrayCamera?X_:W_;S&&(t.isArrayCamera?M.setFromArrayCamera(t):(wn.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse).multiply(this.matrixWorld),M.setFromProjectionMatrix(wn,t.coordinateSystem,t.reversedDepth)));let m=0,u=0;if(this.sortObjects){wn.copy(this.matrixWorld).invert(),Fp.setFromMatrixPosition(t.matrixWorld).applyMatrix4(wn),Op.set(0,0,-1).transformDirection(t.matrixWorld).transformDirection(wn);for(let T=0,b=c.length;T<b;T++)if(c[T].visible&&c[T].active){let E=c[T].geometryIndex;this.getMatrixAt(T,wn),this.getBoundingSphereAt(E,Sr).applyMatrix4(wn);let w=!1;if(S&&(w=!M.intersectsSphere(Sr)),!w){let A=x[E],R=q_.subVectors(Sr.center,Fp).dot(Op);Ch.push(A.start,A.count,R,T)}}let v=Ch.list,f=this.customSort;f===null?v.sort(n.transparent?k_:H_):f.call(this,v,t);for(let T=0,b=v.length;T<b;T++){let E=v[T],w=E.start*o*a,A=E.count*a;r==="merged"?u>0&&d[u-1]===w&&p[u-1]===A?g[u-1]++:(d[u]=w,p[u]=A,g[u]=1,u++):(l[m]=w,h[m]=A),y[m]=E.index,m++}Ch.reset()}else for(let v=0,f=c.length;v<f;v++)if(c[v].visible&&c[v].active){let T=c[v].geometryIndex,b=!1;if(S&&(this.getMatrixAt(v,wn),this.getBoundingSphereAt(T,Sr).applyMatrix4(wn),b=!M.intersectsSphere(Sr)),!b){let E=x[T],w=E.start*o*a,A=E.count*a;r==="merged"?u>0&&d[u-1]===w&&p[u-1]===A?g[u-1]++:(d[u]=w,p[u]=A,g[u]=1,u++):(l[m]=w,h[m]=A),y[m]=v,m++}}_.needsUpdate=!0,this._multiDrawCount=m,this._mergedDrawCount=u,this._multiDrawBytesPerElement=o,this._visibilityChanged=!1}onBeforeRender(t,e,n,r,s){t.isWebGPURenderer===!0?(this._visibilityChanged||this.perObjectFrustumCulled||this.sortObjects)&&(this._indirectTexture.needsUpdate=!0):this._updateDrawParameters(n,r,s)}onBeforeShadow(t,e,n,r,s,o){t.isWebGPURenderer!==!0&&this._updateDrawParameters(r,s,o)}},bs=class extends ni{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Xc=new D,qc=new D,zp=new Nt,_o=new Xe,Sc=new nn,Ph=new D,Vp=new D,Ki=class extends Ue{constructor(t=new Ae,e=new bs){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)Xc.fromBufferAttribute(e,r-1),qc.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=Xc.distanceTo(qc);t.setAttribute("lineDistance",new Ee(n,1))}else qt("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Sc.copy(n.boundingSphere),Sc.applyMatrix4(r),Sc.radius+=s,t.ray.intersectsSphere(Sc)===!1)return;zp.copy(r).invert(),_o.copy(t.ray).applyMatrix4(zp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=this.isLineSegments?2:1,h=n.index,p=n.attributes.position;if(h!==null){let g=Math.max(0,o.start),x=Math.min(h.count,o.start+o.count);for(let S=g,_=x-1;S<_;S+=l){let y=h.getX(S),M=h.getX(S+1),m=Mc(this,t,_o,c,y,M,S);m&&e.push(m)}if(this.isLineLoop){let S=h.getX(x-1),_=h.getX(g),y=Mc(this,t,_o,c,S,_,x-1);y&&e.push(y)}}else{let g=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let S=g,_=x-1;S<_;S+=l){let y=Mc(this,t,_o,c,S,S+1,S);y&&e.push(y)}if(this.isLineLoop){let S=Mc(this,t,_o,c,x-1,g,x-1);S&&e.push(S)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Mc(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(Xc.fromBufferAttribute(a,r),qc.fromBufferAttribute(a,s),e.distanceSqToSegment(Xc,qc,Ph,Vp)>n)return;Ph.applyMatrix4(i.matrixWorld);let l=t.ray.origin.distanceTo(Ph);if(!(l<t.near||l>t.far))return{distance:l,point:Vp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Hp=new D,kp=new D,Ts=class extends Ki{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Hp.fromBufferAttribute(e,r),kp.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Hp.distanceTo(kp);t.setAttribute("lineDistance",new Ee(n,1))}else qt("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ws=class extends Ki{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}},Yc=class extends ni{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ee(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Gp=new Nt,kh=new Xe,bc=new nn,Tc=new D,Es=class extends Ue{constructor(t=new Ae,e=new Yc){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),bc.copy(n.boundingSphere),bc.applyMatrix4(r),bc.radius+=s,t.ray.intersectsSphere(bc)===!1)return;Gp.copy(r).invert(),kh.copy(t.ray).applyMatrix4(Gp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=a*a,l=n.index,d=n.attributes.position;if(l!==null){let p=Math.max(0,o.start),g=Math.min(l.count,o.start+o.count);for(let x=p,S=g;x<S;x++){let _=l.getX(x);Tc.fromBufferAttribute(d,_),Wp(Tc,_,c,r,t,e,this)}}else{let p=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let x=p,S=g;x<S;x++)Tc.fromBufferAttribute(d,x),Wp(Tc,x,c,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Wp(i,t,e,n,r,s,o){let a=kh.distanceSqToPoint(i);if(a<e){let c=new D;kh.closestPointToPoint(i,c),c.applyMatrix4(n);let l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(a),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Bo=class extends yn{constructor(t=[],e=Cr,n,r,s,o,a,c,l,h){super(t,e,n,r,s,o,a,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fo=class extends yn{constructor(t,e,n,r,s,o,a,c,l){super(t,e,n,r,s,o,a,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Li=class extends yn{constructor(t,e,n=Je,r,s,o,a=Ce,c=Ce,l,h=Ni,d=1){if(h!==Ni&&h!==Fi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:t,height:e,depth:d};super(p,r,s,o,a,c,h,n,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new ys(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Oo=class extends Li{constructor(t,e=Je,n=Cr,r,s,o=Ce,a=Ce,c,l=Ni){let h={width:t,height:t,depth:1},d=[h,h,h,h,h,h];super(t,t,e,n,r,s,o,a,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},zo=class extends yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Wn=class i extends Ae{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let c=[],l=[],h=[],d=[],p=0,g=0;x("z","y","x",-1,-1,n,e,t,o,s,0),x("z","y","x",1,-1,n,e,-t,o,s,1),x("x","z","y",1,1,t,n,e,r,o,2),x("x","z","y",1,-1,t,n,-e,r,o,3),x("x","y","z",1,-1,t,e,n,r,s,4),x("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(c),this.setAttribute("position",new Ee(l,3)),this.setAttribute("normal",new Ee(h,3)),this.setAttribute("uv",new Ee(d,2));function x(S,_,y,M,m,u,v,f,T,b,E){let w=u/T,A=v/b,R=u/2,I=v/2,N=f/2,U=T+1,B=b+1,F=0,W=0,z=new D;for(let J=0;J<B;J++){let q=J*A-I;for(let G=0;G<U;G++){let j=G*w-R;z[S]=j*M,z[_]=q*m,z[y]=N,l.push(z.x,z.y,z.z),z[S]=0,z[_]=0,z[y]=f>0?1:-1,h.push(z.x,z.y,z.z),d.push(G/T),d.push(1-J/b),F+=1}}for(let J=0;J<b;J++)for(let q=0;q<T;q++){let G=p+q+U*J,j=p+q+U*(J+1),V=p+(q+1)+U*(J+1),$=p+(q+1)+U*J;c.push(G,j,$),c.push(j,V,$),W+=6}a.addGroup(g,W,E),g+=W,p+=F}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Qi=class i extends Ae{constructor(t=1,e=32,n=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:r},e=Math.max(3,e);let s=[],o=[],a=[],c=[],l=new D,h=new ut;o.push(0,0,0),a.push(0,0,1),c.push(.5,.5);for(let d=0,p=3;d<=e;d++,p+=3){let g=n+d/e*r;l.x=t*Math.cos(g),l.y=t*Math.sin(g),o.push(l.x,l.y,l.z),a.push(0,0,1),h.x=(o[p]/t+1)/2,h.y=(o[p+1]/t+1)/2,c.push(h.x,h.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new Ee(o,3)),this.setAttribute("normal",new Ee(a,3)),this.setAttribute("uv",new Ee(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Xn=class i extends Ae{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:c};let l=this;r=Math.floor(r),s=Math.floor(s);let h=[],d=[],p=[],g=[],x=0,S=[],_=n/2,y=0;M(),o===!1&&(t>0&&m(!0),e>0&&m(!1)),this.setIndex(h),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(g,2));function M(){let u=new D,v=new D,f=0,T=(e-t)/n;for(let b=0;b<=s;b++){let E=[],w=b/s,A=w*(e-t)+t;for(let R=0;R<=r;R++){let I=R/r,N=I*c+a,U=Math.sin(N),B=Math.cos(N);v.x=A*U,v.y=-w*n+_,v.z=A*B,d.push(v.x,v.y,v.z),u.set(U,T,B).normalize(),p.push(u.x,u.y,u.z),g.push(I,1-w),E.push(x++)}S.push(E)}for(let b=0;b<r;b++)for(let E=0;E<s;E++){let w=S[E][b],A=S[E+1][b],R=S[E+1][b+1],I=S[E][b+1];(t>0||E!==0)&&(h.push(w,A,I),f+=3),(e>0||E!==s-1)&&(h.push(A,R,I),f+=3)}l.addGroup(y,f,0),y+=f}function m(u){let v=x,f=new ut,T=new D,b=0,E=u===!0?t:e,w=u===!0?1:-1;for(let R=1;R<=r;R++)d.push(0,_*w,0),p.push(0,w,0),g.push(.5,.5),x++;let A=x;for(let R=0;R<=r;R++){let N=R/r*c+a,U=Math.cos(N),B=Math.sin(N);T.x=E*B,T.y=_*w,T.z=E*U,d.push(T.x,T.y,T.z),p.push(0,w,0),f.x=U*.5+.5,f.y=B*.5*w+.5,g.push(f.x,f.y),x++}for(let R=0;R<r;R++){let I=v+R,N=A+R;u===!0?h.push(N,N+1,I):h.push(N+1,N,I),b+=3}l.addGroup(y,b,u===!0?1:2),y+=b}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){qt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,c=s-1,l;for(;a<=c;)if(r=Math.floor(a+(c-a)/2),l=n[r]-o,l<0)a=r+1;else if(l>0)c=r-1;else{c=r;break}if(r=c,n[r]===o)return r/(s-1);let h=n[r],p=n[r+1]-h,g=(o-h)/p;return(r+g)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),c=e||(o.isVector2?new ut:new D);return c.copy(a).sub(o).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new D,r=[],s=[],o=[],a=new D,c=new Nt;for(let g=0;g<=t;g++){let x=g/t;r[g]=this.getTangentAt(x,new D)}s[0]=new D,o[0]=new D;let l=Number.MAX_VALUE,h=Math.abs(r[0].x),d=Math.abs(r[0].y),p=Math.abs(r[0].z);h<=l&&(l=h,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),p<=l&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let g=1;g<=t;g++){if(s[g]=s[g-1].clone(),o[g]=o[g-1].clone(),a.crossVectors(r[g-1],r[g]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(jt(r[g-1].dot(r[g]),-1,1));s[g].applyMatrix4(c.makeRotationAxis(a,x))}o[g].crossVectors(r[g],s[g])}if(e===!0){let g=Math.acos(jt(s[0].dot(s[t]),-1,1));g/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(g=-g);for(let x=1;x<=t;x++)s[x].applyMatrix4(c.makeRotationAxis(r[x],g*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},As=class extends vn{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=c}getPoint(t,e=new ut){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,c=this.aX+this.xRadius*Math.cos(a),l=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=c-this.aX,g=l-this.aY;c=p*h-g*d+this.aX,l=p*d+g*h+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Zc=class extends As{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Mf(){let i=0,t=0,e=0,n=0;function r(s,o,a,c){i=s,t=a,e=-3*s+3*o-2*a-c,n=2*s-2*o+a+c}return{initCatmullRom:function(s,o,a,c,l){r(o,a,l*(a-s),l*(c-o))},initNonuniformCatmullRom:function(s,o,a,c,l,h,d){let p=(o-s)/l-(a-s)/(l+h)+(a-o)/h,g=(a-o)/h-(c-o)/(h+d)+(c-a)/d;p*=h,g*=h,r(o,a,p,g)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Xp=new D,qp=new D,Nh=new Mf,Dh=new Mf,Lh=new Mf,$c=class extends vn{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new D){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),c=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:c===0&&a===s-1&&(a=s-2,c=1);let l,h;this.closed||a>0?l=r[(a-1)%s]:(qp.subVectors(r[0],r[1]).add(r[0]),l=qp);let d=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?h=r[(a+2)%s]:(Xp.subVectors(r[s-1],r[s-2]).add(r[s-1]),h=Xp),this.curveType==="centripetal"||this.curveType==="chordal"){let g=this.curveType==="chordal"?.5:.25,x=Math.pow(l.distanceToSquared(d),g),S=Math.pow(d.distanceToSquared(p),g),_=Math.pow(p.distanceToSquared(h),g);S<1e-4&&(S=1),x<1e-4&&(x=S),_<1e-4&&(_=S),Nh.initNonuniformCatmullRom(l.x,d.x,p.x,h.x,x,S,_),Dh.initNonuniformCatmullRom(l.y,d.y,p.y,h.y,x,S,_),Lh.initNonuniformCatmullRom(l.z,d.z,p.z,h.z,x,S,_)}else this.curveType==="catmullrom"&&(Nh.initCatmullRom(l.x,d.x,p.x,h.x,this.tension),Dh.initCatmullRom(l.y,d.y,p.y,h.y,this.tension),Lh.initCatmullRom(l.z,d.z,p.z,h.z,this.tension));return n.set(Nh.calc(c),Dh.calc(c),Lh.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new D().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Yp(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,c=i*a;return(2*e-2*n+s+o)*c+(-3*e+3*n-2*s-o)*a+s*i+e}function Z_(i,t){let e=1-i;return e*e*t}function $_(i,t){return 2*(1-i)*i*t}function J_(i,t){return i*i*t}function bo(i,t,e,n){return Z_(i,t)+$_(i,e)+J_(i,n)}function K_(i,t){let e=1-i;return e*e*e*t}function Q_(i,t){let e=1-i;return 3*e*e*i*t}function j_(i,t){return 3*(1-i)*i*i*t}function ty(i,t){return i*i*i*t}function To(i,t,e,n,r){return K_(i,t)+Q_(i,e)+j_(i,n)+ty(i,r)}var Vo=class extends vn{constructor(t=new ut,e=new ut,n=new ut,r=new ut){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new ut){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(To(t,r.x,s.x,o.x,a.x),To(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Jc=class extends vn{constructor(t=new D,e=new D,n=new D,r=new D){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new D){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(To(t,r.x,s.x,o.x,a.x),To(t,r.y,s.y,o.y,a.y),To(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Ho=class extends vn{constructor(t=new ut,e=new ut){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ut){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ut){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Kc=class extends vn{constructor(t=new D,e=new D){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new D){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new D){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends vn{constructor(t=new ut,e=new ut,n=new ut){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new ut){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(bo(t,r.x,s.x,o.x),bo(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Go=class extends vn{constructor(t=new D,e=new D,n=new D){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new D){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(bo(t,r.x,s.x,o.x),bo(t,r.y,s.y,o.y),bo(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Wo=class extends vn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ut){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,c=r[o===0?o:o-1],l=r[o],h=r[o>r.length-2?r.length-1:o+1],d=r[o>r.length-3?r.length-1:o+2];return n.set(Yp(a,c.x,l.x,h.x,d.x),Yp(a,c.y,l.y,h.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new ut().fromArray(r))}return this}},Qc=Object.freeze({__proto__:null,ArcCurve:Zc,CatmullRomCurve3:$c,CubicBezierCurve:Vo,CubicBezierCurve3:Jc,EllipseCurve:As,LineCurve:Ho,LineCurve3:Kc,QuadraticBezierCurve:ko,QuadraticBezierCurve3:Go,SplineCurve:Wo}),jc=class extends vn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Qc[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),r=this.getCurveLengths(),s=0;for(;s<r.length;){if(r[s]>=n){let o=r[s]-n,a=this.curves[s],c=a.getLength(),l=c===0?0:1-o/c;return a.getPointAt(l,e)}s++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,r=this.curves.length;n<r;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let r=0,s=this.curves;r<s.length;r++){let o=s[r],a=o.isEllipseCurve?t*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?t*o.points.length:t,c=o.getPoints(a);for(let l=0;l<c.length;l++){let h=c[l];n&&n.equals(h)||(e.push(h),n=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(r.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let r=this.curves[e];t.curves.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let r=t.curves[e];this.curves.push(new Qc[r.type]().fromJSON(r))}return this.cacheLengths=null,this}},Tr=class extends jc{constructor(t){super(),this.type="Path",this.currentPoint=new ut,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Ho(this.currentPoint.clone(),new ut(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,r){let s=new ko(this.currentPoint.clone(),new ut(t,e),new ut(n,r));return this.curves.push(s),this.currentPoint.set(n,r),this}bezierCurveTo(t,e,n,r,s,o){let a=new Vo(this.currentPoint.clone(),new ut(t,e),new ut(n,r),new ut(s,o));return this.curves.push(a),this.currentPoint.set(s,o),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Wo(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,r,s,o){let a=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+a,e+c,n,r,s,o),this}absarc(t,e,n,r,s,o){return this.absellipse(t,e,n,n,r,s,o),this}ellipse(t,e,n,r,s,o,a,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,n,r,s,o,a,c),this}absellipse(t,e,n,r,s,o,a,c){let l=new As(t,e,n,r,s,o,a,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},ji=class extends Tr{constructor(t){super(t),this.uuid=Dr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,r=this.holes.length;n<r;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let r=this.holes[e];t.holes.push(r.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let r=t.holes[e];this.holes.push(new Tr().fromJSON(r))}return this}};function ey(i,t,e=2){let n=t&&t.length,r=n?t[0]*e:i.length,s=Xm(i,0,r,e,!0),o=[];if(!s||s.next===s.prev)return o;let a,c,l;if(n&&(s=oy(i,t,s,e)),i.length>80*e){a=i[0],c=i[1];let h=a,d=c;for(let p=e;p<r;p+=e){let g=i[p],x=i[p+1];g<a&&(a=g),x<c&&(c=x),g>h&&(h=g),x>d&&(d=x)}l=Math.max(h-a,d-c),l=l!==0?32767/l:0}return Xo(s,o,e,a,c,l,0),o}function Xm(i,t,e,n,r){let s;if(r===xy(i,t,e,n)>0)for(let o=t;o<e;o+=n)s=Zp(o/n|0,i[o],i[o+1],s);else for(let o=e-n;o>=t;o-=n)s=Zp(o/n|0,i[o],i[o+1],s);return s&&Rs(s,s.next)&&(Yo(s),s=s.next),s}function wr(i,t){if(!i)return i;t||(t=i);let e=i,n;do if(n=!1,!e.steiner&&(Rs(e,e.next)||Fe(e.prev,e,e.next)===0)){if(Yo(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function Xo(i,t,e,n,r,s,o){if(!i)return;!o&&s&&hy(i,n,r,s);let a=i;for(;i.prev!==i.next;){let c=i.prev,l=i.next;if(s?iy(i,n,r,s):ny(i)){t.push(c.i,i.i,l.i),Yo(i),i=l.next,a=l.next;continue}if(i=l,i===a){o?o===1?(i=ry(wr(i),t),Xo(i,t,e,n,r,s,2)):o===2&&sy(i,t,e,n,r,s):Xo(wr(i),t,e,n,r,s,1);break}}}function ny(i){let t=i.prev,e=i,n=i.next;if(Fe(t,e,n)>=0)return!1;let r=t.x,s=e.x,o=n.x,a=t.y,c=e.y,l=n.y,h=Math.min(r,s,o),d=Math.min(a,c,l),p=Math.max(r,s,o),g=Math.max(a,c,l),x=n.next;for(;x!==t;){if(x.x>=h&&x.x<=p&&x.y>=d&&x.y<=g&&yo(r,a,s,c,o,l,x.x,x.y)&&Fe(x.prev,x,x.next)>=0)return!1;x=x.next}return!0}function iy(i,t,e,n){let r=i.prev,s=i,o=i.next;if(Fe(r,s,o)>=0)return!1;let a=r.x,c=s.x,l=o.x,h=r.y,d=s.y,p=o.y,g=Math.min(a,c,l),x=Math.min(h,d,p),S=Math.max(a,c,l),_=Math.max(h,d,p),y=Gh(g,x,t,e,n),M=Gh(S,_,t,e,n),m=i.prevZ,u=i.nextZ;for(;m&&m.z>=y&&u&&u.z<=M;){if(m.x>=g&&m.x<=S&&m.y>=x&&m.y<=_&&m!==r&&m!==o&&yo(a,h,c,d,l,p,m.x,m.y)&&Fe(m.prev,m,m.next)>=0||(m=m.prevZ,u.x>=g&&u.x<=S&&u.y>=x&&u.y<=_&&u!==r&&u!==o&&yo(a,h,c,d,l,p,u.x,u.y)&&Fe(u.prev,u,u.next)>=0))return!1;u=u.nextZ}for(;m&&m.z>=y;){if(m.x>=g&&m.x<=S&&m.y>=x&&m.y<=_&&m!==r&&m!==o&&yo(a,h,c,d,l,p,m.x,m.y)&&Fe(m.prev,m,m.next)>=0)return!1;m=m.prevZ}for(;u&&u.z<=M;){if(u.x>=g&&u.x<=S&&u.y>=x&&u.y<=_&&u!==r&&u!==o&&yo(a,h,c,d,l,p,u.x,u.y)&&Fe(u.prev,u,u.next)>=0)return!1;u=u.nextZ}return!0}function ry(i,t){let e=i;do{let n=e.prev,r=e.next.next;!Rs(n,r)&&Ym(n,e,e.next,r)&&qo(n,r)&&qo(r,n)&&(t.push(n.i,e.i,r.i),Yo(e),Yo(e.next),e=i=r),e=e.next}while(e!==i);return wr(e)}function sy(i,t,e,n,r,s){let o=i;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&py(o,a)){let c=Zm(o,a);o=wr(o,o.next),c=wr(c,c.next),Xo(o,t,e,n,r,s,0),Xo(c,t,e,n,r,s,0);return}a=a.next}o=o.next}while(o!==i)}function oy(i,t,e,n){let r=[];for(let s=0,o=t.length;s<o;s++){let a=t[s]*n,c=s<o-1?t[s+1]*n:i.length,l=Xm(i,a,c,n,!1);l===l.next&&(l.steiner=!0),r.push(dy(l))}r.sort(ay);for(let s=0;s<r.length;s++)e=cy(r[s],e);return e}function ay(i,t){let e=i.x-t.x;if(e===0&&(e=i.y-t.y,e===0)){let n=(i.next.y-i.y)/(i.next.x-i.x),r=(t.next.y-t.y)/(t.next.x-t.x);e=n-r}return e}function cy(i,t){let e=ly(i,t);if(!e)return t;let n=Zm(e,i);return wr(n,n.next),wr(e,e.next)}function ly(i,t){let e=t,n=i.x,r=i.y,s=-1/0,o;if(Rs(i,e))return e;do{if(Rs(i,e.next))return e.next;if(r<=e.y&&r>=e.next.y&&e.next.y!==e.y){let d=e.x+(r-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=n&&d>s&&(s=d,o=e.x<e.next.x?e:e.next,d===n))return o}e=e.next}while(e!==t);if(!o)return null;let a=o,c=o.x,l=o.y,h=1/0;e=o;do{if(n>=e.x&&e.x>=c&&n!==e.x&&qm(r<l?n:s,r,c,l,r<l?s:n,r,e.x,e.y)){let d=Math.abs(r-e.y)/(n-e.x);qo(e,i)&&(d<h||d===h&&(e.x>o.x||e.x===o.x&&uy(o,e)))&&(o=e,h=d)}e=e.next}while(e!==a);return o}function uy(i,t){return Fe(i.prev,i,t.prev)<0&&Fe(t.next,i,i.next)<0}function hy(i,t,e,n){let r=i;do r.z===0&&(r.z=Gh(r.x,r.y,t,e,n)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==i);r.prevZ.nextZ=null,r.prevZ=null,fy(r)}function fy(i){let t,e=1;do{let n=i,r;i=null;let s=null;for(t=0;n;){t++;let o=n,a=0;for(let l=0;l<e&&(a++,o=o.nextZ,!!o);l++);let c=e;for(;a>0||c>0&&o;)a!==0&&(c===0||!o||n.z<=o.z)?(r=n,n=n.nextZ,a--):(r=o,o=o.nextZ,c--),s?s.nextZ=r:i=r,r.prevZ=s,s=r;n=o}s.nextZ=null,e*=2}while(t>1);return i}function Gh(i,t,e,n,r){return i=(i-e)*r|0,t=(t-n)*r|0,i=(i|i<<8)&16711935,i=(i|i<<4)&252645135,i=(i|i<<2)&858993459,i=(i|i<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,i|t<<1}function dy(i){let t=i,e=i;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==i);return e}function qm(i,t,e,n,r,s,o,a){return(r-o)*(t-a)>=(i-o)*(s-a)&&(i-o)*(n-a)>=(e-o)*(t-a)&&(e-o)*(s-a)>=(r-o)*(n-a)}function yo(i,t,e,n,r,s,o,a){return!(i===o&&t===a)&&qm(i,t,e,n,r,s,o,a)}function py(i,t){return i.next.i!==t.i&&i.prev.i!==t.i&&!my(i,t)&&(qo(i,t)&&qo(t,i)&&gy(i,t)&&(Fe(i.prev,i,t.prev)||Fe(i,t.prev,t))||Rs(i,t)&&Fe(i.prev,i,i.next)>0&&Fe(t.prev,t,t.next)>0)}function Fe(i,t,e){return(t.y-i.y)*(e.x-t.x)-(t.x-i.x)*(e.y-t.y)}function Rs(i,t){return i.x===t.x&&i.y===t.y}function Ym(i,t,e,n){let r=Ec(Fe(i,t,e)),s=Ec(Fe(i,t,n)),o=Ec(Fe(e,n,i)),a=Ec(Fe(e,n,t));return!!(r!==s&&o!==a||r===0&&wc(i,e,t)||s===0&&wc(i,n,t)||o===0&&wc(e,i,n)||a===0&&wc(e,t,n))}function wc(i,t,e){return t.x<=Math.max(i.x,e.x)&&t.x>=Math.min(i.x,e.x)&&t.y<=Math.max(i.y,e.y)&&t.y>=Math.min(i.y,e.y)}function Ec(i){return i>0?1:i<0?-1:0}function my(i,t){let e=i;do{if(e.i!==i.i&&e.next.i!==i.i&&e.i!==t.i&&e.next.i!==t.i&&Ym(e,e.next,i,t))return!0;e=e.next}while(e!==i);return!1}function qo(i,t){return Fe(i.prev,i,i.next)<0?Fe(i,t,i.next)>=0&&Fe(i,i.prev,t)>=0:Fe(i,t,i.prev)<0||Fe(i,i.next,t)<0}function gy(i,t){let e=i,n=!1,r=(i.x+t.x)/2,s=(i.y+t.y)/2;do e.y>s!=e.next.y>s&&e.next.y!==e.y&&r<(e.next.x-e.x)*(s-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==i);return n}function Zm(i,t){let e=Wh(i.i,i.x,i.y),n=Wh(t.i,t.x,t.y),r=i.next,s=t.prev;return i.next=t,t.prev=i,e.next=r,r.prev=e,n.next=e,e.prev=n,s.next=n,n.prev=s,n}function Zp(i,t,e,n){let r=Wh(i,t,e);return n?(r.next=n.next,r.prev=n,n.next.prev=r,n.next=r):(r.prev=r,r.next=r),r}function Yo(i){i.next.prev=i.prev,i.prev.next=i.next,i.prevZ&&(i.prevZ.nextZ=i.nextZ),i.nextZ&&(i.nextZ.prevZ=i.prevZ)}function Wh(i,t,e){return{i,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function xy(i,t,e,n){let r=0;for(let s=t,o=e-n;s<e;s+=n)r+=(i[o]-i[s])*(i[s+1]+i[o+1]),o=s;return r}var Xh=class{static triangulate(t,e,n=2){return ey(t,e,n)}},Mr=class i{static area(t){let e=t.length,n=0;for(let r=e-1,s=0;s<e;r=s++)n+=t[r].x*t[s].y-t[s].x*t[r].y;return n*.5}static isClockWise(t){return i.area(t)<0}static triangulateShape(t,e){let n=[],r=[],s=[];$p(t),Jp(n,t);let o=t.length;e.forEach($p);for(let c=0;c<e.length;c++)r.push(o),o+=e[c].length,Jp(n,e[c]);let a=Xh.triangulate(n,r);for(let c=0;c<a.length;c+=3)s.push(a.slice(c,c+3));return s}};function $p(i){let t=i.length;t>2&&i[t-1].equals(i[0])&&i.pop()}function Jp(i,t){for(let e=0;e<t.length;e++)i.push(t[e].x),i.push(t[e].y)}var Er=class i extends Ae{constructor(t=new ji([new ut(.5,.5),new ut(-.5,.5),new ut(-.5,-.5),new ut(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,r=[],s=[];for(let a=0,c=t.length;a<c;a++){let l=t[a];o(l)}this.setAttribute("position",new Ee(r,3)),this.setAttribute("uv",new Ee(s,2)),this.computeVertexNormals();function o(a){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,p=e.bevelEnabled!==void 0?e.bevelEnabled:!0,g=e.bevelThickness!==void 0?e.bevelThickness:.2,x=e.bevelSize!==void 0?e.bevelSize:g-.1,S=e.bevelOffset!==void 0?e.bevelOffset:0,_=e.bevelSegments!==void 0?e.bevelSegments:3,y=e.extrudePath,M=e.UVGenerator!==void 0?e.UVGenerator:_y,m,u=!1,v,f,T,b;if(y){m=y.getSpacedPoints(h),u=!0,p=!1;let K=y.isCatmullRomCurve3?y.closed:!1;v=y.computeFrenetFrames(h,K),f=new D,T=new D,b=new D}p||(_=0,g=0,x=0,S=0);let E=a.extractPoints(l),w=E.shape,A=E.holes;if(!Mr.isClockWise(w)){w=w.reverse();for(let K=0,ct=A.length;K<ct;K++){let at=A[K];Mr.isClockWise(at)&&(A[K]=at.reverse())}}function I(K){let at=10000000000000001e-36,dt=K[0];for(let pt=1;pt<=K.length;pt++){let Ct=pt%K.length,yt=K[Ct],zt=yt.x-dt.x,Vt=yt.y-dt.y,kt=zt*zt+Vt*Vt,H=Math.max(Math.abs(yt.x),Math.abs(yt.y),Math.abs(dt.x),Math.abs(dt.y)),Qt=at*H*H;if(kt<=Qt){K.splice(Ct,1),pt--;continue}dt=yt}}I(w),A.forEach(I);let N=A.length,U=w;for(let K=0;K<N;K++){let ct=A[K];w=w.concat(ct)}function B(K,ct,at){return ct||Jt("ExtrudeGeometry: vec does not exist"),K.clone().addScaledVector(ct,at)}let F=w.length;function W(K,ct,at){let dt,pt,Ct,yt=K.x-ct.x,zt=K.y-ct.y,Vt=at.x-K.x,kt=at.y-K.y,H=yt*yt+zt*zt,Qt=yt*kt-zt*Vt;if(Math.abs(Qt)>Number.EPSILON){let Bt=Math.sqrt(H),Yt=Math.sqrt(Vt*Vt+kt*kt),ft=ct.x-zt/Bt,Kt=ct.y+yt/Bt,Wt=at.x-kt/Yt,$t=at.y+Vt/Yt,L=((Wt-ft)*kt-($t-Kt)*Vt)/(yt*kt-zt*Vt);dt=ft+yt*L-K.x,pt=Kt+zt*L-K.y;let C=dt*dt+pt*pt;if(C<=2)return new ut(dt,pt);Ct=Math.sqrt(C/2)}else{let Bt=!1;yt>Number.EPSILON?Vt>Number.EPSILON&&(Bt=!0):yt<-Number.EPSILON?Vt<-Number.EPSILON&&(Bt=!0):Math.sign(zt)===Math.sign(kt)&&(Bt=!0),Bt?(dt=-zt,pt=yt,Ct=Math.sqrt(H)):(dt=yt,pt=zt,Ct=Math.sqrt(H/2))}return new ut(dt/Ct,pt/Ct)}let z=[];for(let K=0,ct=U.length,at=ct-1,dt=K+1;K<ct;K++,at++,dt++)at===ct&&(at=0),dt===ct&&(dt=0),z[K]=W(U[K],U[at],U[dt]);let J=[],q,G=z.concat();for(let K=0,ct=N;K<ct;K++){let at=A[K];q=[];for(let dt=0,pt=at.length,Ct=pt-1,yt=dt+1;dt<pt;dt++,Ct++,yt++)Ct===pt&&(Ct=0),yt===pt&&(yt=0),q[dt]=W(at[dt],at[Ct],at[yt]);J.push(q),G=G.concat(q)}let j;if(_===0)j=Mr.triangulateShape(U,A);else{let K=[],ct=[];for(let at=0;at<_;at++){let dt=at/_,pt=g*Math.cos(dt*Math.PI/2),Ct=x*Math.sin(dt*Math.PI/2)+S;for(let yt=0,zt=U.length;yt<zt;yt++){let Vt=B(U[yt],z[yt],Ct);ht(Vt.x,Vt.y,-pt),dt===0&&K.push(Vt)}for(let yt=0,zt=N;yt<zt;yt++){let Vt=A[yt];q=J[yt];let kt=[];for(let H=0,Qt=Vt.length;H<Qt;H++){let Bt=B(Vt[H],q[H],Ct);ht(Bt.x,Bt.y,-pt),dt===0&&kt.push(Bt)}dt===0&&ct.push(kt)}}j=Mr.triangulateShape(K,ct)}let V=j.length,$=x+S;for(let K=0;K<F;K++){let ct=p?B(w[K],G[K],$):w[K];u?(T.copy(v.normals[0]).multiplyScalar(ct.x),f.copy(v.binormals[0]).multiplyScalar(ct.y),b.copy(m[0]).add(T).add(f),ht(b.x,b.y,b.z)):ht(ct.x,ct.y,0)}for(let K=1;K<=h;K++)for(let ct=0;ct<F;ct++){let at=p?B(w[ct],G[ct],$):w[ct];u?(T.copy(v.normals[K]).multiplyScalar(at.x),f.copy(v.binormals[K]).multiplyScalar(at.y),b.copy(m[K]).add(T).add(f),ht(b.x,b.y,b.z)):ht(at.x,at.y,d/h*K)}for(let K=_-1;K>=0;K--){let ct=K/_,at=g*Math.cos(ct*Math.PI/2),dt=x*Math.sin(ct*Math.PI/2)+S;for(let pt=0,Ct=U.length;pt<Ct;pt++){let yt=B(U[pt],z[pt],dt);ht(yt.x,yt.y,d+at)}for(let pt=0,Ct=A.length;pt<Ct;pt++){let yt=A[pt];q=J[pt];for(let zt=0,Vt=yt.length;zt<Vt;zt++){let kt=B(yt[zt],q[zt],dt);u?ht(kt.x,kt.y+m[h-1].y,m[h-1].x+at):ht(kt.x,kt.y,d+at)}}}it(),ot();function it(){let K=r.length/3;if(p){let ct=0,at=F*ct;for(let dt=0;dt<V;dt++){let pt=j[dt];At(pt[2]+at,pt[1]+at,pt[0]+at)}ct=h+_*2,at=F*ct;for(let dt=0;dt<V;dt++){let pt=j[dt];At(pt[0]+at,pt[1]+at,pt[2]+at)}}else{for(let ct=0;ct<V;ct++){let at=j[ct];At(at[2],at[1],at[0])}for(let ct=0;ct<V;ct++){let at=j[ct];At(at[0]+F*h,at[1]+F*h,at[2]+F*h)}}n.addGroup(K,r.length/3-K,0)}function ot(){let K=r.length/3,ct=0;et(U,ct),ct+=U.length;for(let at=0,dt=A.length;at<dt;at++){let pt=A[at];et(pt,ct),ct+=pt.length}n.addGroup(K,r.length/3-K,1)}function et(K,ct){let at=K.length;for(;--at>=0;){let dt=at,pt=at-1;pt<0&&(pt=K.length-1);for(let Ct=0,yt=h+_*2;Ct<yt;Ct++){let zt=F*Ct,Vt=F*(Ct+1),kt=ct+dt+zt,H=ct+pt+zt,Qt=ct+pt+Vt,Bt=ct+dt+Vt;gt(kt,H,Qt,Bt)}}}function ht(K,ct,at){c.push(K),c.push(ct),c.push(at)}function At(K,ct,at){Ut(K),Ut(ct),Ut(at);let dt=r.length/3,pt=M.generateTopUV(n,r,dt-3,dt-2,dt-1);Dt(pt[0]),Dt(pt[1]),Dt(pt[2])}function gt(K,ct,at,dt){Ut(K),Ut(ct),Ut(dt),Ut(ct),Ut(at),Ut(dt);let pt=r.length/3,Ct=M.generateSideWallUV(n,r,pt-6,pt-3,pt-2,pt-1);Dt(Ct[0]),Dt(Ct[1]),Dt(Ct[3]),Dt(Ct[1]),Dt(Ct[2]),Dt(Ct[3])}function Ut(K){r.push(c[K*3+0]),r.push(c[K*3+1]),r.push(c[K*3+2])}function Dt(K){s.push(K.x),s.push(K.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return yy(e,n,t)}static fromJSON(t,e){let n=[];for(let s=0,o=t.shapes.length;s<o;s++){let a=e[t.shapes[s]];n.push(a)}let r=t.options.extrudePath;return r!==void 0&&(t.options.extrudePath=new Qc[r.type]().fromJSON(r)),new i(n,t.options)}},_y={generateTopUV:function(i,t,e,n,r){let s=t[e*3],o=t[e*3+1],a=t[n*3],c=t[n*3+1],l=t[r*3],h=t[r*3+1];return[new ut(s,o),new ut(a,c),new ut(l,h)]},generateSideWallUV:function(i,t,e,n,r,s){let o=t[e*3],a=t[e*3+1],c=t[e*3+2],l=t[n*3],h=t[n*3+1],d=t[n*3+2],p=t[r*3],g=t[r*3+1],x=t[r*3+2],S=t[s*3],_=t[s*3+1],y=t[s*3+2];return Math.abs(a-h)<Math.abs(o-l)?[new ut(o,1-c),new ut(l,1-d),new ut(p,1-x),new ut(S,1-y)]:[new ut(a,1-c),new ut(h,1-d),new ut(g,1-x),new ut(_,1-y)]}};function yy(i,t,e){if(e.shapes=[],Array.isArray(i))for(let n=0,r=i.length;n<r;n++){let s=i[n];e.shapes.push(s.uuid)}else e.shapes.push(i.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Is=class i extends Ae{constructor(t=[new ut(0,-.5),new ut(.5,0),new ut(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=jt(r,0,Math.PI*2);let s=[],o=[],a=[],c=[],l=[],h=1/e,d=new D,p=new ut,g=new D,x=new D,S=new D,_=0,y=0;for(let M=0;M<=t.length-1;M++)switch(M){case 0:_=t[M+1].x-t[M].x,y=t[M+1].y-t[M].y,g.x=y*1,g.y=-_,g.z=y*0,S.copy(g),g.normalize(),c.push(g.x,g.y,g.z);break;case t.length-1:S.normalize(),c.push(S.x,S.y,S.z);break;default:_=t[M+1].x-t[M].x,y=t[M+1].y-t[M].y,g.x=y*1,g.y=-_,g.z=y*0,x.copy(g),g.x+=S.x,g.y+=S.y,g.z+=S.z,g.normalize(),c.push(g.x,g.y,g.z),S.copy(x)}for(let M=0;M<=e;M++){let m=n+M*h*r,u=Math.sin(m),v=Math.cos(m);for(let f=0;f<=t.length-1;f++){d.x=t[f].x*u,d.y=t[f].y,d.z=t[f].x*v,o.push(d.x,d.y,d.z),p.x=M/e,p.y=f/(t.length-1),a.push(p.x,p.y);let T=c[3*f+0]*u,b=c[3*f+1],E=c[3*f+0]*v;l.push(T,b,E)}}for(let M=0;M<e;M++)for(let m=0;m<t.length-1;m++){let u=m+M*t.length,v=u,f=u+t.length,T=u+t.length+1,b=u+1;s.push(v,f,b),s.push(T,b,f)}this.setIndex(s),this.setAttribute("position",new Ee(o,3)),this.setAttribute("uv",new Ee(a,2)),this.setAttribute("normal",new Ee(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Zo=class i extends Ae{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),c=Math.floor(r),l=a+1,h=c+1,d=t/a,p=e/c,g=[],x=[],S=[],_=[];for(let y=0;y<h;y++){let M=y*p-o;for(let m=0;m<l;m++){let u=m*d-s;x.push(u,-M,0),S.push(0,0,1),_.push(m/a),_.push(1-y/c)}}for(let y=0;y<c;y++)for(let M=0;M<a;M++){let m=M+l*y,u=M+l*(y+1),v=M+1+l*(y+1),f=M+1+l*y;g.push(m,u,f),g.push(u,v,f)}this.setIndex(g),this.setAttribute("position",new Ee(x,3)),this.setAttribute("normal",new Ee(S,3)),this.setAttribute("uv",new Ee(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var $o=class i extends Ae{constructor(t=new Go(new D(-1,-1,0),new D(-1,1,0),new D(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new D,c=new D,l=new ut,h=new D,d=[],p=[],g=[],x=[];S(),this.setIndex(x),this.setAttribute("position",new Ee(d,3)),this.setAttribute("normal",new Ee(p,3)),this.setAttribute("uv",new Ee(g,2));function S(){for(let m=0;m<e;m++)_(m);_(s===!1?e:0),M(),y()}function _(m){h=t.getPointAt(m/e,h);let u=o.normals[m],v=o.binormals[m];for(let f=0;f<=r;f++){let T=f/r*Math.PI*2,b=Math.sin(T),E=-Math.cos(T);c.x=E*u.x+b*v.x,c.y=E*u.y+b*v.y,c.z=E*u.z+b*v.z,c.normalize(),p.push(c.x,c.y,c.z),a.x=h.x+n*c.x,a.y=h.y+n*c.y,a.z=h.z+n*c.z,d.push(a.x,a.y,a.z)}}function y(){for(let m=1;m<=e;m++)for(let u=1;u<=r;u++){let v=(r+1)*(m-1)+(u-1),f=(r+1)*m+(u-1),T=(r+1)*m+u,b=(r+1)*(m-1)+u;x.push(v,f,b),x.push(f,T,b)}}function M(){for(let m=0;m<=e;m++)for(let u=0;u<=r;u++)l.x=m/e,l.y=u/r,g.push(l.x,l.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new Qc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Lr(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];if(Kp(r))r.isRenderTargetTexture?(qt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone();else if(Array.isArray(r))if(Kp(r[0])){let s=[];for(let o=0,a=r.length;o<a;o++)s[o]=r[o].clone();t[e][n]=s}else t[e][n]=r.slice();else t[e][n]=r}}return t}function pn(i){let t={};for(let e=0;e<i.length;e++){let n=Lr(i[e]);for(let r in n)t[r]=n[r]}return t}function Kp(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function vy(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bf(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ce.workingColorSpace}var $m={clone:Lr,merge:pn},Sy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,My=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends ni{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Sy,this.fragmentShader=My,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Lr(t.uniforms),this.uniformsGroups=vy(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let r=t.uniforms[n];switch(this.uniforms[n]={},r.type){case"t":this.uniforms[n].value=e[r.value]||null;break;case"c":this.uniforms[n].value=new ee().setHex(r.value);break;case"v2":this.uniforms[n].value=new ut().fromArray(r.value);break;case"v3":this.uniforms[n].value=new D().fromArray(r.value);break;case"v4":this.uniforms[n].value=new de().fromArray(r.value);break;case"m3":this.uniforms[n].value=new Zt().fromArray(r.value);break;case"m4":this.uniforms[n].value=new Nt().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},tl=class extends gi{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},$e=class extends ni{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ee(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Jo=class extends ni{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ee(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=da,this.normalScale=new ut(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=pl,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},el=class extends ni{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Im,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},nl=class extends ni{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function cs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ac(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var tr=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let c=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},il=class extends tr{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Oh,endingEnd:Oh}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],c=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case zh:s=t,a=2*e-n;break;case Vh:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case zh:o=t,c=2*n-e;break;case Vh:o=1,c=n+r[1]-r[0];break;default:o=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=s*h,this._offsetNext=o*h}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this._offsetPrev,d=this._offsetNext,p=this._weightPrev,g=this._weightNext,x=(n-e)/(r-e),S=x*x,_=S*x,y=-p*_+2*p*S-p*x,M=(1+p)*_+(-1.5-2*p)*S+(-.5+p)*x+1,m=(-1-g)*_+(1.5+g)*S+.5*x,u=g*_-g*S;for(let v=0;v!==a;++v)s[v]=y*o[h+v]+M*o[l+v]+m*o[c+v]+u*o[d+v];return s}},rl=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=(n-e)/(r-e),d=1-h;for(let p=0;p!==a;++p)s[p]=o[l+p]*d+o[c+p]*h;return s}},sl=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},ol=class extends tr{interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,h=this.inTangents,d=this.outTangents;if(!h||!d){let x=(n-e)/(r-e),S=1-x;for(let _=0;_!==a;++_)s[_]=o[l+_]*S+o[c+_]*x;return s}let p=a*2,g=t-1;for(let x=0;x!==a;++x){let S=o[l+x],_=o[c+x],y=g*p+x*2,M=d[y],m=d[y+1],u=t*p+x*2,v=h[u],f=h[u+1],T=Ty(n,e,M,v,r);s[x]=Jm(T,S,m,f,_)}return s}};function Jm(i,t,e,n,r){let s=1-i;return s*s*s*t+3*s*s*i*e+3*s*i*i*n+i*i*i*r}function by(i,t,e,n,r){let s=1-i;return 3*s*s*(e-t)+6*s*i*(n-e)+3*i*i*(r-n)}function Ty(i,t,e,n,r){let s=(i-t)/(r-t);for(let o=0;o<8;o++){let a=Jm(s,t,e,n,r)-i;if(Math.abs(a)<1e-10)break;let c=by(s,t,e,n,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-a/c))}return s}var Dn=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=cs(e,this.TimeBufferType),this.values=cs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:cs(t.times,Array),values:cs(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r),Ac(t.settings)&&(n.settings={inTangents:cs(t.settings.inTangents,Array),outTangents:cs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new rl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new ol(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case Hc:e=this.InterpolantFactoryMethodLinear;break;case Pc:e=this.InterpolantFactoryMethodSmooth;break;case Fh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return qt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Hc;case this.InterpolantFactoryMethodSmooth:return Pc;case this.InterpolantFactoryMethodBezier:return Fh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t;Ac(this.settings)&&(Qp(this.settings.inTangents,t),Qp(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t;Ac(this.settings)&&(jp(this.settings.inTangents,t),jp(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Jt("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(Jt("KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){Jt("KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){Jt("KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(r!==void 0&&o_(r))for(let a=0,c=r.length;a!==c;++a){let l=r[a];if(isNaN(l)){Jt("KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Pc,s=t.length-1,o=1;for(let a=1;a<s;++a){let c=!1,l=t[a],h=t[a+1];if(l!==h&&(a!==1||l!==t[0]))if(r)c=!0;else{let d=a*n,p=d-n,g=d+n;for(let x=0;x!==n;++x){let S=e[d+x];if(S!==e[p+x]||S!==e[g+x]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let d=a*n,p=o*n;for(let g=0;g!==n;++g)e[p+g]=e[d+g]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,Ac(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Qp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function jp(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}Dn.prototype.ValueTypeName="";Dn.prototype.TimeBufferType=Float32Array;Dn.prototype.ValueBufferType=Float32Array;Dn.prototype.DefaultInterpolation=Hc;var er=class extends Dn{constructor(t,e,n){super(t,e,n)}};er.prototype.ValueTypeName="bool";er.prototype.ValueBufferType=Array;er.prototype.DefaultInterpolation=wo;er.prototype.InterpolantFactoryMethodLinear=void 0;er.prototype.InterpolantFactoryMethodSmooth=void 0;var al=class extends Dn{constructor(t,e,n,r){super(t,e,n,r)}};al.prototype.ValueTypeName="color";var cl=class extends Dn{constructor(t,e,n,r){super(t,e,n,r)}};cl.prototype.ValueTypeName="number";var ll=class extends tr{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(r-e),l=t*a;for(let h=l+a;l!==h;l+=4)kn.slerpFlat(s,0,o,l-a,o,l,c);return s}},Ko=class extends Dn{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new ll(this.times,this.values,this.getValueSize(),t)}};Ko.prototype.ValueTypeName="quaternion";Ko.prototype.InterpolantFactoryMethodSmooth=void 0;var nr=class extends Dn{constructor(t,e,n){super(t,e,n)}};nr.prototype.ValueTypeName="string";nr.prototype.ValueBufferType=Array;nr.prototype.DefaultInterpolation=wo;nr.prototype.InterpolantFactoryMethodLinear=void 0;nr.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends Dn{constructor(t,e,n,r){super(t,e,n,r)}};ul.prototype.ValueTypeName="vector";var hl=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(h){a++,s===!1&&r.onStart!==void 0&&r.onStart(h,o,a),s=!0},this.itemEnd=function(h){o++,r.onProgress!==void 0&&r.onProgress(h,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){let d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,p=l.length;d<p;d+=2){let g=l[d],x=l[d+1];if(g.global&&(g.lastIndex=0),g.test(h))return x}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Km=new hl,fl=class{constructor(t){this.manager=t!==void 0?t:Km,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};fl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qo=class extends Ue{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ee(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}};var Uh=new Nt,tm=new D,em=new D,jo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ut(512,512),this.mapType=on,this.map=null,this.mapPass=null,this.matrix=new Nt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Di,this._frameExtents=new ut(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;tm.setFromMatrixPosition(t.matrixWorld),e.position.copy(tm),em.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(em),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,n,r){Uh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),n.setFromProjectionMatrix(Uh,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,o=r?r.z/s.x:1,a=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;t.coordinateSystem===gs||t.reversedDepth?e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,1,0,0,0,0,1):e.set(.5*o,0,0,.5*o+c,0,.5*a,0,.5*a+l,0,0,.5,.5,0,0,0,1),e.multiply(Uh)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},Rc=new D,Ic=new kn,pi=new D,ta=class extends Ue{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Nt,this.projectionMatrix=new Nt,this.projectionMatrixInverse=new Nt,this.coordinateSystem=Hn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Rc,Ic,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Ic,pi.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){super.updateWorldMatrix(t,e,n),this.matrixWorld.decompose(Rc,Ic,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Rc,Ic,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Ji=new D,nm=new ut,im=new ut,dn=class extends ta{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=_s*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return _s*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ji.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z),Ji.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ji.x,Ji.y).multiplyScalar(-t/Ji.z)}getViewSize(t,e){return this.getViewBounds(t,nm,im),e.subVectors(im,nm)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(So*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;s+=o.offsetX*r/c,e-=o.offsetY*n/l,r*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var qh=class extends jo{constructor(){super(new dn(90,1,.5,500)),this.isPointLightShadow=!0}},Ar=class extends Qo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new qh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ea=class extends ta{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,o=s+l*this.view.width,a-=h*this.view.offsetY,c=a-h*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Yh=class extends jo{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ue.DEFAULT_UP),this.updateMatrix(),this.target=new Ue,this.shadow=new Yh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var ls=-90,us=1,Cs=class extends Ue{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new dn(ls,us,t,e);r.layers=this.layers,this.add(r);let s=new dn(ls,us,t,e);s.layers=this.layers,this.add(s);let o=new dn(ls,us,t,e);o.layers=this.layers,this.add(o);let a=new dn(ls,us,t,e);a.layers=this.layers,this.add(a);let c=new dn(ls,us,t,e);c.layers=this.layers,this.add(c);let l=new dn(ls,us,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,c]=e;for(let l of e)this.remove(l);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===gs)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,c,l,h]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),g=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let S=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(n,0,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(n,1,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,2,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,3,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(n,4,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),n.texture.mipmapsAutoUpdate=S,t.setRenderTarget(n,5,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(d,p,g),t.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},dl=class extends dn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Tf="\\[\\]\\.:\\/",wy=new RegExp("["+Tf+"]","g"),wf="[^"+Tf+"]",Ey="[^"+Tf.replace("\\.","")+"]",Ay=/((?:WC+[\/:])*)/.source.replace("WC",wf),Ry=/(WCOD+)?/.source.replace("WCOD",Ey),Iy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wf),Cy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wf),Py=new RegExp("^"+Ay+Ry+Iy+Cy+"$"),Ny=["material","materials","bones","map"],Zh=class{constructor(t,e,n){let r=n||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(wy,"")}static parseTrackName(t){let e=Py.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Ny.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){qt("PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Jt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Jt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Jt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Jt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Jt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){Jt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[r];if(o===void 0){let l=e.nodeName;Jt("PropertyBinding: Trying to update property for track: "+l+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Jt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=Zh;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var iw=new Float32Array(1);var $h=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=n,s[3]=r,this}};var rm=new D,Cc=new D,hs=new D,fs=new D,Bh=new D,Dy=new D,Ly=new D,be=class{constructor(t=new D,e=new D){this.start=t,this.end=e}set(t,e){return this.start.copy(t),this.end.copy(e),this}copy(t){return this.start.copy(t.start),this.end.copy(t.end),this}getCenter(t){return t.addVectors(this.start,this.end).multiplyScalar(.5)}delta(t){return t.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(t,e){return this.delta(e).multiplyScalar(t).add(this.start)}closestPointToPointParameter(t,e){rm.subVectors(t,this.start),Cc.subVectors(this.end,this.start);let n=Cc.dot(Cc);if(n===0)return 0;let s=Cc.dot(rm)/n;return e&&(s=jt(s,0,1)),s}closestPointToPoint(t,e,n){let r=this.closestPointToPointParameter(t,e);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(t,e=Dy,n=Ly){let r=10000000000000001e-32,s,o,a=this.start,c=t.start,l=this.end,h=t.end;hs.subVectors(l,a),fs.subVectors(h,c),Bh.subVectors(a,c);let d=hs.dot(hs),p=fs.dot(fs),g=fs.dot(Bh);if(d<=r&&p<=r)return e.copy(a),n.copy(c),e.distanceToSquared(n);if(d<=r)s=0,o=g/p,o=jt(o,0,1);else{let x=hs.dot(Bh);if(p<=r)o=0,s=jt(-x/d,0,1);else{let S=hs.dot(fs),_=d*p-S*S;_!==0?s=jt((S*g-x*p)/_,0,1):s=0,o=(S*s+g)/p,o<0?(o=0,s=jt(-x/d,0,1)):o>1&&(o=1,s=jt((S-x)/d,0,1))}}return e.copy(a).addScaledVector(hs,s),n.copy(c).addScaledVector(fs,o),e.distanceToSquared(n)}applyMatrix4(t){return this.start.applyMatrix4(t),this.end.applyMatrix4(t),this}equals(t){return t.start.equals(this.start)&&t.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function Ef(i,t,e,n){let r=Uy(n);switch(e){case ff:return i*t;case Us:return i*t/r.components*r.byteLength;case Nr:return i*t/r.components*r.byteLength;case _i:return i*t*2/r.components*r.byteLength;case rr:return i*t*2/r.components*r.byteLength;case df:return i*t*3/r.components*r.byteLength;case Ze:return i*t*4/r.components*r.byteLength;case sr:return i*t*4/r.components*r.byteLength;case aa:case ca:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case la:case ua:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Sl:case bl:return Math.max(i,16)*Math.max(t,8)/4;case vl:case Ml:return Math.max(i,8)*Math.max(t,8)/2;case Tl:case wl:case Al:case Rl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case ha:case Il:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Pl:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Nl:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Dl:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ll:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ul:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Bl:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Fl:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ol:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zl:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Vl:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hl:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case kl:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Gl:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wl:case Xl:case ql:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yl:case Zl:return Math.ceil(i/4)*Math.ceil(t/4)*8;case fa:case $l:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Uy(i){switch(i){case on:case Ls:return{byteLength:1,components:1};case ir:case oa:case ii:return{byteLength:2,components:1};case _l:case yl:return{byteLength:2,components:4};case Je:case Bi:case ze:return{byteLength:4,components:1};case uf:case hf:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?qt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function y0(){let i=null,t=!1,e=null,n=null;function r(s,o){n=i.requestAnimationFrame(r),e(s,o)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function Hy(i){let t=new WeakMap;function e(a,c){let l=a.array,h=a.usage,d=l.byteLength,p=i.createBuffer();i.bindBuffer(c,p),i.bufferData(c,l,h),a.onUploadCallback();let g;if(l instanceof Float32Array)g=i.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)g=i.HALF_FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?g=i.HALF_FLOAT:g=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)g=i.SHORT;else if(l instanceof Uint32Array)g=i.UNSIGNED_INT;else if(l instanceof Int32Array)g=i.INT;else if(l instanceof Int8Array)g=i.BYTE;else if(l instanceof Uint8Array)g=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)g=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:g,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:d}}function n(a,c,l){let h=c.array,d=c.updateRanges;if(i.bindBuffer(l,a),d.length===0)i.bufferSubData(l,0,h);else{d.sort((g,x)=>g.start-x.start);let p=0;for(let g=1;g<d.length;g++){let x=d[p],S=d[g];S.start<=x.start+x.count+1?x.count=Math.max(x.count,S.start+S.count-x.start):(++p,d[p]=S)}d.length=p+1;for(let g=0,x=d.length;g<x;g++){let S=d[g];i.bufferSubData(l,S.start*h.BYTES_PER_ELEMENT,h,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let h=t.get(a);(!h||h.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:r,remove:s,update:o}}var ky=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gy=`#ifdef USE_ALPHAHASH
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
#endif`,Wy=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Xy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,qy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Yy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Zy=`#ifdef USE_AOMAP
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
#endif`,$y=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Jy=`#ifdef USE_BATCHING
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
#endif`,Ky=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qy=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,jy=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tv=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ev=`#ifdef USE_IRIDESCENCE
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
#endif`,nv=`#ifdef USE_BUMPMAP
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
#endif`,iv=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,rv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,sv=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ov=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,av=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,cv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,uv=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hv=`#define PI 3.141592653589793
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
} // validated`,fv=`vec3 transformedNormal = objectNormal;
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
#endif`,dv=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,pv=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,mv=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,gv=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,xv="gl_FragColor = linearToOutputTexel( gl_FragColor );",_v=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yv=`#ifdef USE_ENVMAP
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
#endif`,vv=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Sv=`#ifdef USE_ENVMAP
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
#endif`,Mv=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,bv=`#ifdef USE_ENVMAP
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
#endif`,Tv=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,wv=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ev=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Av=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rv=`#ifdef USE_GRADIENTMAP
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
}`,Iv=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cv=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Nv=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dv=`#ifdef USE_ENVMAP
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
#endif`,Lv=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Uv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Bv=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fv=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ov=`PhysicalMaterial material;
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
#endif`,zv=`uniform sampler2D dfgLUT;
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
}`,Vv=`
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
#endif`,Hv=`#if defined( RE_IndirectDiffuse )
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
#endif`,kv=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Gv=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Wv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Xv=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yv=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Zv=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$v=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jv=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kv=`#if defined( USE_POINTS_UV )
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
#endif`,Qv=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,jv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tS=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eS=`#if defined( USE_MORPHCOLORS )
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
#endif`,nS=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iS=`#ifdef USE_MORPHTARGETS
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
#endif`,rS=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sS=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,oS=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,aS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cS=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lS=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,uS=`#ifdef USE_NORMALMAP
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
#endif`,hS=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,fS=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dS=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pS=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mS=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gS=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,xS=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_S=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yS=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vS=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,SS=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,MS=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,bS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TS=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,wS=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ES=`float getShadowMask() {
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
}`,AS=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,RS=`#ifdef USE_SKINNING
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
#endif`,IS=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,CS=`#ifdef USE_SKINNING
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
#endif`,PS=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NS=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DS=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,LS=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,US=`#ifdef USE_TRANSMISSION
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
#endif`,BS=`#ifdef USE_TRANSMISSION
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
#endif`,FS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,OS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zS=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,VS=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,HS=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,kS=`uniform sampler2D t2D;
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
}`,GS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,WS=`uniform float backgroundBlurriness;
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
}`,XS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,qS=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,YS=`#include <common>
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
}`,ZS=`#if DEPTH_PACKING == 3200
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
}`,$S=`#define DISTANCE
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
}`,JS=`#define DISTANCE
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
}`,KS=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,QS=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,jS=`uniform float scale;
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
}`,tM=`uniform vec3 diffuse;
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
}`,eM=`#include <common>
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
}`,nM=`uniform vec3 diffuse;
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
}`,iM=`#define LAMBERT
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
}`,rM=`#define LAMBERT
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
}`,sM=`#define MATCAP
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
}`,oM=`#define MATCAP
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
}`,aM=`#define NORMAL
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
}`,cM=`#define NORMAL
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
}`,lM=`#define PHONG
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
}`,uM=`#define PHONG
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
}`,hM=`#define STANDARD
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
}`,fM=`#define STANDARD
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
}`,dM=`#define TOON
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
}`,pM=`#define TOON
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
}`,mM=`uniform float size;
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
}`,gM=`uniform vec3 diffuse;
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
}`,xM=`#include <common>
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
}`,_M=`uniform vec3 color;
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
}`,yM=`uniform float rotation;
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
}`,vM=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:ky,alphahash_pars_fragment:Gy,alphamap_fragment:Wy,alphamap_pars_fragment:Xy,alphatest_fragment:qy,alphatest_pars_fragment:Yy,aomap_fragment:Zy,aomap_pars_fragment:$y,batching_pars_vertex:Jy,batching_vertex:Ky,begin_vertex:Qy,beginnormal_vertex:jy,bsdfs:tv,iridescence_fragment:ev,bumpmap_pars_fragment:nv,clipping_planes_fragment:iv,clipping_planes_pars_fragment:rv,clipping_planes_pars_vertex:sv,clipping_planes_vertex:ov,color_fragment:av,color_pars_fragment:cv,color_pars_vertex:lv,color_vertex:uv,common:hv,defaultnormal_vertex:fv,displacementmap_pars_vertex:dv,displacementmap_vertex:pv,emissivemap_fragment:mv,emissivemap_pars_fragment:gv,colorspace_fragment:xv,colorspace_pars_fragment:_v,envmap_fragment:yv,envmap_common_pars_fragment:vv,envmap_pars_fragment:Sv,envmap_pars_vertex:Mv,envmap_physical_pars_fragment:Dv,envmap_vertex:bv,fog_vertex:Tv,fog_pars_vertex:wv,fog_fragment:Ev,fog_pars_fragment:Av,gradientmap_pars_fragment:Rv,lightmap_pars_fragment:Iv,lights_lambert_fragment:Cv,lights_lambert_pars_fragment:Pv,lights_pars_begin:Nv,lights_toon_fragment:Lv,lights_toon_pars_fragment:Uv,lights_phong_fragment:Bv,lights_phong_pars_fragment:Fv,lights_physical_fragment:Ov,lights_physical_pars_fragment:zv,lights_fragment_begin:Vv,lights_fragment_maps:Hv,lights_fragment_end:kv,lightprobes_pars_fragment:Gv,logdepthbuf_fragment:Wv,logdepthbuf_pars_fragment:Xv,logdepthbuf_pars_vertex:qv,logdepthbuf_vertex:Yv,map_fragment:Zv,map_pars_fragment:$v,map_particle_fragment:Jv,map_particle_pars_fragment:Kv,metalnessmap_fragment:Qv,metalnessmap_pars_fragment:jv,morphinstance_vertex:tS,morphcolor_vertex:eS,morphnormal_vertex:nS,morphtarget_pars_vertex:iS,morphtarget_vertex:rS,normal_fragment_begin:sS,normal_fragment_maps:oS,normal_pars_fragment:aS,normal_pars_vertex:cS,normal_vertex:lS,normalmap_pars_fragment:uS,clearcoat_normal_fragment_begin:hS,clearcoat_normal_fragment_maps:fS,clearcoat_pars_fragment:dS,iridescence_pars_fragment:pS,opaque_fragment:mS,packing:gS,premultiplied_alpha_fragment:xS,project_vertex:_S,dithering_fragment:yS,dithering_pars_fragment:vS,roughnessmap_fragment:SS,roughnessmap_pars_fragment:MS,shadowmap_pars_fragment:bS,shadowmap_pars_vertex:TS,shadowmap_vertex:wS,shadowmask_pars_fragment:ES,skinbase_vertex:AS,skinning_pars_vertex:RS,skinning_vertex:IS,skinnormal_vertex:CS,specularmap_fragment:PS,specularmap_pars_fragment:NS,tonemapping_fragment:DS,tonemapping_pars_fragment:LS,transmission_fragment:US,transmission_pars_fragment:BS,uv_pars_fragment:FS,uv_pars_vertex:OS,uv_vertex:zS,worldpos_vertex:VS,background_vert:HS,background_frag:kS,backgroundCube_vert:GS,backgroundCube_frag:WS,cube_vert:XS,cube_frag:qS,depth_vert:YS,depth_frag:ZS,distance_vert:$S,distance_frag:JS,equirect_vert:KS,equirect_frag:QS,linedashed_vert:jS,linedashed_frag:tM,meshbasic_vert:eM,meshbasic_frag:nM,meshlambert_vert:iM,meshlambert_frag:rM,meshmatcap_vert:sM,meshmatcap_frag:oM,meshnormal_vert:aM,meshnormal_frag:cM,meshphong_vert:lM,meshphong_frag:uM,meshphysical_vert:hM,meshphysical_frag:fM,meshtoon_vert:dM,meshtoon_frag:pM,points_vert:mM,points_frag:gM,shadow_vert:xM,shadow_frag:_M,sprite_vert:yM,sprite_frag:vM},It={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Zt}},envmap:{envMap:{value:null},envMapRotation:{value:new Zt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Zt},normalScale:{value:new ut(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0},uvTransform:{value:new Zt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new ut(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Zt},alphaMap:{value:null},alphaMapTransform:{value:new Zt},alphaTest:{value:0}}},vi={basic:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ee(0)},envMapIntensity:{value:1}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:pn([It.common,It.specularmap,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.fog,It.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:pn([It.common,It.envmap,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.roughnessmap,It.metalnessmap,It.fog,It.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:pn([It.common,It.aomap,It.lightmap,It.emissivemap,It.bumpmap,It.normalmap,It.displacementmap,It.gradientmap,It.fog,It.lights,{emissive:{value:new ee(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,It.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:pn([It.points,It.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:pn([It.common,It.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:pn([It.common,It.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:pn([It.common,It.bumpmap,It.normalmap,It.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:pn([It.sprite,It.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new Zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Zt}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distance:{uniforms:pn([It.common,It.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distance_vert,fragmentShader:se.distance_frag},shadow:{uniforms:pn([It.lights,It.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};vi.physical={uniforms:pn([vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Zt},clearcoatNormalScale:{value:new ut(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Zt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Zt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Zt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Zt},transmissionSamplerSize:{value:new ut},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Zt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Zt},anisotropyVector:{value:new ut},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Zt}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var Jl={r:0,b:0,g:0},SM=new Nt,v0=new Zt;v0.set(-1,0,0,0,1,0,0,0,1);function MM(i,t,e,n,r,s){let o=new ee(0),a=r===!0?0:1,c,l,h=null,d=0,p=null;function g(M){let m=M.isScene===!0?M.background:null;if(m&&m.isTexture){let u=M.backgroundBlurriness>0;m=t.get(m,u)}return m}function x(M){let m=!1,u=g(M);u===null?_(o,a):u&&u.isColor&&(_(u,1),m=!0);let v=i.xr.getEnvironmentBlendMode();v==="additive"?e.buffers.color.setClear(0,0,0,1,s):v==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(i.autoClear||m)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(M,m){let u=g(m);u&&u.isCubeTexture?(l===void 0&&(l=new pe(new Wn(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:Lr(vi.backgroundCube.uniforms),vertexShader:vi.backgroundCube.vertexShader,fragmentShader:vi.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(v,f,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(l)),l.material.uniforms.envMap.value=u,l.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(SM.makeRotationFromEuler(m.backgroundRotation)).transpose(),u.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(v0),l.material.toneMapped=ce.getTransfer(u.colorSpace)!==Me,(h!==u||d!==u.version||p!==i.toneMapping)&&(l.material.needsUpdate=!0,h=u,d=u.version,p=i.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):u&&u.isTexture&&(c===void 0&&(c=new pe(new Zo(2,2),new gi({name:"BackgroundMaterial",uniforms:Lr(vi.background.uniforms),vertexShader:vi.background.vertexShader,fragmentShader:vi.background.fragmentShader,side:Ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=u,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=ce.getTransfer(u.colorSpace)!==Me,u.matrixAutoUpdate===!0&&u.updateMatrix(),c.material.uniforms.uvTransform.value.copy(u.matrix),(h!==u||d!==u.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,h=u,d=u.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function _(M,m){M.getRGB(Jl,bf(i)),e.buffers.color.setClear(Jl.r,Jl.g,Jl.b,m,s)}function y(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(M,m=1){o.set(M),a=m,_(o,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,_(o,a)},render:x,addToRenderList:S,dispose:y}}function bM(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(A,R,I,N,U){let B=!1,F=d(A,N,I,R);s!==F&&(s=F,l(s.object)),B=g(A,N,I,U),B&&x(A,N,I,U),U!==null&&t.update(U,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,u(A,R,I,N),U!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(U).buffer))}function c(){return i.createVertexArray()}function l(A){return i.bindVertexArray(A)}function h(A){return i.deleteVertexArray(A)}function d(A,R,I,N){let U=N.wireframe===!0,B=n[R.id];B===void 0&&(B={},n[R.id]=B);let F=A.isInstancedMesh===!0?A.id:0,W=B[F];W===void 0&&(W={},B[F]=W);let z=W[I.id];z===void 0&&(z={},W[I.id]=z);let J=z[U];return J===void 0&&(J=p(c()),z[U]=J),J}function p(A){let R=[],I=[],N=[];for(let U=0;U<e;U++)R[U]=0,I[U]=0,N[U]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:N,object:A,attributes:{},index:null}}function g(A,R,I,N){let U=s.attributes,B=R.attributes,F=0,W=I.getAttributes();for(let z in W)if(W[z].location>=0){let q=U[z],G=B[z];if(G===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(G=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(G=A.instanceColor)),q===void 0||q.attribute!==G||G&&q.data!==G.data)return!0;F++}return s.attributesNum!==F||s.index!==N}function x(A,R,I,N){let U={},B=R.attributes,F=0,W=I.getAttributes();for(let z in W)if(W[z].location>=0){let q=B[z];q===void 0&&(z==="instanceMatrix"&&A.instanceMatrix&&(q=A.instanceMatrix),z==="instanceColor"&&A.instanceColor&&(q=A.instanceColor));let G={};G.attribute=q,q&&q.data&&(G.data=q.data),U[z]=G,F++}s.attributes=U,s.attributesNum=F,s.index=N}function S(){let A=s.newAttributes;for(let R=0,I=A.length;R<I;R++)A[R]=0}function _(A){y(A,0)}function y(A,R){let I=s.newAttributes,N=s.enabledAttributes,U=s.attributeDivisors;I[A]=1,N[A]===0&&(i.enableVertexAttribArray(A),N[A]=1),U[A]!==R&&(i.vertexAttribDivisor(A,R),U[A]=R)}function M(){let A=s.newAttributes,R=s.enabledAttributes;for(let I=0,N=R.length;I<N;I++)R[I]!==A[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function m(A,R,I,N,U,B,F){F===!0?i.vertexAttribIPointer(A,R,I,U,B):i.vertexAttribPointer(A,R,I,N,U,B)}function u(A,R,I,N){S();let U=N.attributes,B=I.getAttributes(),F=R.defaultAttributeValues;for(let W in B){let z=B[W];if(z.location>=0){let J=U[W];if(J===void 0&&(W==="instanceMatrix"&&A.instanceMatrix&&(J=A.instanceMatrix),W==="instanceColor"&&A.instanceColor&&(J=A.instanceColor)),J!==void 0){let q=J.normalized,G=J.itemSize,j=t.get(J);if(j===void 0)continue;let V=j.buffer,$=j.type,it=j.bytesPerElement,ot=$===i.INT||$===i.UNSIGNED_INT||J.gpuType===Bi;if(J.isInterleavedBufferAttribute){let et=J.data,ht=et.isInterleavedBuffer===!0?et.stride:et.itemSize,At=J.offset;if(et.isInstancedInterleavedBuffer||et.isInstancedBufferAttribute){for(let gt=0;gt<z.locationSize;gt++)y(z.location+gt,et.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let gt=0;gt<z.locationSize;gt++)_(z.location+gt);i.bindBuffer(i.ARRAY_BUFFER,V);for(let gt=0;gt<z.locationSize;gt++)m(z.location+gt,G/z.locationSize,$,q,ht*it,(At+G/z.locationSize*gt)*it,ot)}else{if(J.isInstancedBufferAttribute){for(let et=0;et<z.locationSize;et++)y(z.location+et,J.meshPerAttribute);A.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let et=0;et<z.locationSize;et++)_(z.location+et);i.bindBuffer(i.ARRAY_BUFFER,V);for(let et=0;et<z.locationSize;et++)m(z.location+et,G/z.locationSize,$,q,G*it,G/z.locationSize*et*it,ot)}}else if(F!==void 0){let q=F[W];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(z.location,q);break;case 3:i.vertexAttrib3fv(z.location,q);break;case 4:i.vertexAttrib4fv(z.location,q);break;default:i.vertexAttrib1fv(z.location,q)}}}}M()}function v(){E();for(let A in n){let R=n[A];for(let I in R){let N=R[I];for(let U in N){let B=N[U];for(let F in B)h(B[F].object),delete B[F];delete N[U]}}delete n[A]}}function f(A){if(n[A.id]===void 0)return;let R=n[A.id];for(let I in R){let N=R[I];for(let U in N){let B=N[U];for(let F in B)h(B[F].object),delete B[F];delete N[U]}}delete n[A.id]}function T(A){for(let R in n){let I=n[R];for(let N in I){let U=I[N];if(U[A.id]===void 0)continue;let B=U[A.id];for(let F in B)h(B[F].object),delete B[F];delete U[A.id]}}}function b(A){for(let R in n){let I=n[R],N=A.isInstancedMesh===!0?A.id:0,U=I[N];if(U!==void 0){for(let B in U){let F=U[B];for(let W in F)h(F[W].object),delete F[W];delete U[B]}delete I[N],Object.keys(I).length===0&&delete n[R]}}}function E(){w(),o=!0,s!==r&&(s=r,l(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:v,releaseStatesOfGeometry:f,releaseStatesOfObject:b,releaseStatesOfProgram:T,initAttributes:S,enableAttribute:_,disableUnusedAttributes:M}}function TM(i,t,e){let n;function r(c){n=c}function s(c,l){i.drawArrays(n,c,l),e.update(l,n,1)}function o(c,l,h){h!==0&&(i.drawArraysInstanced(n,c,l,h),e.update(l,n,h))}function a(c,l,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,l,0,h);let p=0;for(let g=0;g<h;g++)p+=l[g];e.update(p,n,1)}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a}function wM(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(T){return!(T!==Ze&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(T){let b=T===ii&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==on&&T!==ze&&!b&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function c(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(qt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&qt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&qt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let g=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=i.getParameter(i.MAX_TEXTURE_SIZE),_=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),m=i.getParameter(i.MAX_VARYING_VECTORS),u=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=i.getParameter(i.MAX_SAMPLES),f=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:p,reversedDepthBuffer:d,maxTextures:g,maxVertexTextures:x,maxTextureSize:S,maxCubemapSize:_,maxAttributes:y,maxVertexUniforms:M,maxVaryings:m,maxFragmentUniforms:u,maxSamples:v,samples:f}}function EM(i){let t=this,e=null,n=0,r=!1,s=!1,o=new Ye,a=new Zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){let g=d.length!==0||p||n!==0||r;return r=p,n=d.length,g},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,p){e=h(d,p,0)},this.setState=function(d,p,g){let x=d.clippingPlanes,S=d.clipIntersection,_=d.clipShadows,y=i.get(d);if(!r||x===null||x.length===0||s&&!_)s?h(null):l();else{let M=s?0:n,m=M*4,u=y.clippingState||null;c.value=u,u=h(x,p,m,g);for(let v=0;v!==m;++v)u[v]=e[v];y.clippingState=u,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(d,p,g,x){let S=d!==null?d.length:0,_=null;if(S!==0){if(_=c.value,x!==!0||_===null){let y=g+S*4,M=p.matrixWorldInverse;a.getNormalMatrix(M),(_===null||_.length<y)&&(_=new Float32Array(y));for(let m=0,u=g;m!==S;++m,u+=4)o.copy(d[m]).applyMatrix4(M,a),o.normal.toArray(_,u),_[u+3]=o.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=S,t.numIntersection=0,_}}var xa=class extends Nn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new Bo(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Wn(5,5,5),s=new gi({name:"CubemapFromEquirect",uniforms:Lr(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ve,blending:Rr});s.uniforms.tEquirect.value=e;let o=new pe(r,s),a=e.minFilter;return e.minFilter===Ui&&(e.minFilter=_n),new Cs(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Qm=256,AM=3,RM=20,S0=256,M0=16,IM=3,CM=new D,PM=new ee,Fs=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Cs(1,10,null),this._boxMesh=new pe(new Wn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=CM}=s,c=this._renderer;this._setSize(o);let l=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,p=c.autoClearColor,g=c.autoClearDepth,x=c.autoClearStencil,S=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(t.background=c.getClearColor(PM));let _=new Cs(n,r,h);return _.position.copy(a),_.update(c,t),c.autoClear=d,c.autoClearColor=p,c.autoClearDepth=g,c.autoClearStencil=x,t.background=S,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,e)),this._applyPMREM(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=t0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Qm,vf(t))}_fromTexture(t,e){t.mapping===Cr||t.mapping===Ds?this._setSize(t.image.length===0?Qm:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=jm(t,!1,!1),n=Math.log2(t)-AM;for(let r=0;r<=n;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=jm(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,n){let r=this._boxMesh,s=this._cubeCamera;r.material=n,s.renderTarget=t,s.activeMipmapLevel=e;let o=t.width>>e;t.viewport.set(0,0,o,o),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===Cr||t.mapping===Ds?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=t0()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=NM(),this._integrationMaterial=DM());let e=this._cubeSize,n=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/M0);for(let o=0;o<=n;o++){let a=i.lodToRoughness(o,n);if(o>n-IM)s.roughness.value=a,this._renderCube(t,o,this._integrationMaterial);else{let c=a>0?Math.log2(e)+.5*Math.log2(6/(S0*Math.pow(a,4)))+.5:0;r.roughness.value=a,r.lodBias.value=c,this._renderCube(t,o,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=LM());let n=this._blurMaterial,r=n.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,n),r.envMap.value=t.texture,this._renderCube(s,0,n)}};function jm(i,t,e){return new xa(i,{minFilter:Ui,generateMipmaps:t,type:ii,colorSpace:Eo,depthBuffer:e})}function _a(i,t,e){return new gi({name:i,uniforms:t,vertexShader:se.cube_vert,fragmentShader:e,side:Ve,blending:Rr,depthTest:!1,depthWrite:!1})}function NM(){return _a("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${S0}u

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
	`)}function DM(){return _a("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:M0}},`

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
	`)}function LM(){return _a("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${RM}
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
	`)}function t0(){return _a("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function e0(){return _a("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function UM(i){let t=new WeakMap,e=new WeakMap,n=null;function r(p,g=!1){return p==null?null:g?o(p):s(p)}function s(p){if(p&&p.isTexture){let g=p.mapping;if(g===ml||g===gl)if(t.has(p)){let x=t.get(p).texture;return a(x,p.mapping)}else{let x=p.image;if(x&&x.height>0){let S=new xa(x.height);return S.fromEquirectangularTexture(i,p),t.set(p,S),p.addEventListener("dispose",l),a(S.texture,p.mapping)}else return null}}return p}function o(p){if(p&&p.isTexture&&p.isPMREMTexture!==!0){let g=p.mapping,x=g===ml||g===gl,S=g===Cr||g===Ds;if(x||S){let _=e.get(p),y=_!==void 0?_.texture.pmremVersion:0;if(p.isRenderTargetTexture&&p.pmremVersion!==y)return n===null&&(n=new Fs(i)),_=x?n.fromEquirectangular(p,_):n.fromCubemap(p,_),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),_.texture;if(_!==void 0)return _.texture;{let M=p.image;return x&&M&&M.height>0||S&&M&&c(M)?(n===null&&(n=new Fs(i)),_=x?n.fromEquirectangular(p):n.fromCubemap(p),_.texture.pmremVersion=p.pmremVersion,e.set(p,_),p.addEventListener("dispose",h),_.texture):null}}}return p}function a(p,g){return g===ml?p.mapping=Cr:g===gl&&(p.mapping=Ds),p}function c(p){let g=0,x=6;for(let S=0;S<x;S++)p[S]!==void 0&&g++;return g===x}function l(p){let g=p.target;g.removeEventListener("dispose",l);let x=t.get(g);x!==void 0&&(t.delete(g),x.dispose())}function h(p){let g=p.target;g.removeEventListener("dispose",h);let x=e.get(g);x!==void 0&&(e.delete(g),x.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:r,dispose:d}}function BM(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r=i.getExtension(n);return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&vo("WebGLRenderer: "+n+" extension not supported."),r}}}function FM(i,t,e,n){let r={},s=new WeakMap,o=new FinalizationRegistry(x=>delete r[x]);function a(x){c(x.target)}function c(x){x.index!==null&&t.remove(x.index);for(let _ in x.attributes)t.remove(x.attributes[_]);x.removeEventListener("dispose",a),delete r[x.id],o.unregister(x);let S=s.get(x);S&&(t.remove(S),s.delete(x)),n.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,e.memory.geometries--}function l(x,S){return r[S.id]!==void 0||(S.addEventListener("dispose",a),r[S.id]=new WeakRef(S),o.register(S,S.id,S),e.memory.geometries++),S}function h(x){let S=x.attributes;for(let _ in S)t.update(S[_],i.ARRAY_BUFFER)}function d(x){let S=x.index,_=x.attributes.position,y=0;if(_===void 0)return;let M=S!==null?S.array.length:_.array.length/3-1,m=_.count>=65535?No:Po,u=new m(Math.ceil(M/3)*6,1),v=u.array;if(S!==null){let T=S.array;y=S.version;for(let b=0,E=0;b<M;b+=3){let w=T[b+0],A=T[b+1],R=T[b+2];v[E++]=w,v[E++]=A,v[E++]=A,v[E++]=R,v[E++]=R,v[E++]=w}}else{y=_.version;for(let T=0,b=0;T<M;T+=3){let E=T+0,w=T+1,A=T+2;v[b++]=E,v[b++]=w,v[b++]=w,v[b++]=A,v[b++]=A,v[b++]=E}}u.version=y;let f=s.get(x);f&&t.remove(f),s.set(x,u)}function p(x){let S=s.get(x);if(S){let _=x.index;_!==null&&S.version<_.version&&d(x)}else d(x);return s.get(x)}function g(){for(let x in r){let S=r[x].deref();S!==void 0&&c(S)}}return{get:l,update:h,getWireframeAttribute:p,dispose:g}}function OM(i,t,e){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function c(d,p){i.drawElements(n,p,s,d*o),e.update(p,n,1)}function l(d,p,g){g!==0&&(i.drawElementsInstanced(n,p,s,d*o,g),e.update(p,n,g))}function h(d,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,g);let S=0;for(let _=0;_<g;_++)S+=p[_];e.update(S,n,1)}this.setMode=r,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function zM(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:Jt("WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function VM(i,t,e){let n=new WeakMap,r=new de;function s(o,a,c){let l=o.morphTargetInfluences,h=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,d=h!==void 0?h.length:0,p=n.get(a);if(p===void 0||p.count!==d){let E=function(){T.dispose(),n.delete(a),a.removeEventListener("dispose",E)};p!==void 0&&p.texture.dispose();let g=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,S=a.morphAttributes.color!==void 0,_=a.morphAttributes.position||[],y=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],m=0;g===!0&&(m=1),x===!0&&(m=2),S===!0&&(m=3);let u=a.attributes.position.count*m,v=1;u>t.maxTextureSize&&(v=Math.ceil(u/t.maxTextureSize),u=t.maxTextureSize);let f=new Float32Array(u*v*4*d),T=new Io(f,u,v,d);T.type=ze,T.needsUpdate=!0;let b=m*4;for(let w=0;w<d;w++){let A=_[w],R=y[w],I=M[w],N=u*v*4*w;for(let U=0;U<A.count;U++){let B=U*b;g===!0&&(r.fromBufferAttribute(A,U),f[N+B+0]=r.x,f[N+B+1]=r.y,f[N+B+2]=r.z,f[N+B+3]=0),x===!0&&(r.fromBufferAttribute(R,U),f[N+B+4]=r.x,f[N+B+5]=r.y,f[N+B+6]=r.z,f[N+B+7]=0),S===!0&&(r.fromBufferAttribute(I,U),f[N+B+8]=r.x,f[N+B+9]=r.y,f[N+B+10]=r.z,f[N+B+11]=I.itemSize===4?r.w:1)}}p={count:d,texture:T,size:new ut(u,v)},n.set(a,p),a.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let g=0;for(let S=0;S<l.length;S++)g+=l[S];let x=a.morphTargetsRelative?1:1-g;c.getUniforms().setValue(i,"morphTargetBaseInfluence",x),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function HM(i,t,e,n,r){let s=new WeakMap;function o(l){let h=r.render.frame,d=l.geometry,p=t.get(l,d);if(s.get(p)!==h&&(t.update(p),s.set(p,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let g=l.skeleton;s.get(g)!==h&&(g.update(),s.set(g,h))}return p}function a(){s=new WeakMap}function c(l){let h=l.target;h.removeEventListener("dispose",c),n.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:o,dispose:a}}var kM={[nf]:"LINEAR_TONE_MAPPING",[rf]:"REINHARD_TONE_MAPPING",[sf]:"CINEON_TONE_MAPPING",[ra]:"ACES_FILMIC_TONE_MAPPING",[af]:"AGX_TONE_MAPPING",[cf]:"NEUTRAL_TONE_MAPPING",[of]:"CUSTOM_TONE_MAPPING"};function GM(i,t,e,n,r,s){let o=new Nn(t,e,{type:i,depthBuffer:r,stencilBuffer:s,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),a=null,c=null,l=null,h=new Ae;h.setAttribute("position",new Ee([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new Ee([0,2,0,0,2,0],2));let d=new tl({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),p=new pe(h,d),g=new ea(-1,1,1,-1,0,1),x=null,S=null,_=!1,y,M=null,m=[],u=!1;this.setSize=function(v,f){o.setSize(v,f),a!==null&&a.setSize(v,f),c!==null&&c.setSize(v,f);for(let T=0;T<m.length;T++){let b=m[T];b.setSize&&b.setSize(v,f)}},this.setEffects=function(v){m=v,u=m.length>0&&m[0].isRenderPass===!0;let f=o.width,T=o.height;m.length>0&&a===null&&(a=new Nn(f,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}),c=new Nn(f,T,{type:ii,depthBuffer:!1,stencilBuffer:!1}));let b=r===!0&&m.some(E=>E.needsDepthTexture===!0);b!==(o.depthTexture!==null)&&(b===!0&&l===null&&(l=new Li(f,T),s===!0&&(l.format=Fi,l.type=Pr)),o.dispose(),o.depthTexture=b?l:null,o.resolveDepthBuffer=b,o.storeMultisampledDepthBuffer=b);for(let E=0;E<m.length;E++){let w=m[E];w.setSize&&w.setSize(f,T),b&&w.needsDepthTexture===!0&&w.setDepthTexture&&w.setDepthTexture(l)}},this.begin=function(v,f){if(_||v.toneMapping===xi&&m.length===0)return!1;if(M=f,f!==null){let T=f.width,b=f.height;(o.width!==T||o.height!==b)&&this.setSize(T,b)}return u===!1&&v.setRenderTarget(o),y=v.toneMapping,v.toneMapping=xi,!0},this.hasRenderPass=function(){return u},this.end=function(v,f){v.toneMapping=y,_=!0;let T=o,b=a;for(let E=0;E<m.length;E++){let w=m[E];w.enabled!==!1&&(w.render(v,b,T,f),w.needsSwap!==!1&&(T=b,b=b===a?c:a))}if(x!==v.outputColorSpace||S!==v.toneMapping){x=v.outputColorSpace,S=v.toneMapping,d.defines={},ce.getTransfer(x)===Me&&(d.defines.SRGB_TRANSFER="");let E=kM[S];E&&(d.defines[E]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=T.texture,v.setRenderTarget(M),v.render(p,g),M=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){o.dispose(),a!==null&&a.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}var b0=new yn,T0=new Li(1,1),w0=new Oo(1),E0=new Io,A0=new Wc,R0=new Bo,n0=[],i0=[],r0=new Float32Array(16),s0=new Float32Array(9),o0=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=n0[r];if(s===void 0&&(s=new Float32Array(r),n0[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function Ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Qe(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function jl(i,t){let e=i0[t];e===void 0&&(e=new Int32Array(t),i0[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function WM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function XM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2fv(this.addr,t),Qe(e,t)}}function qM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;i.uniform3fv(this.addr,t),Qe(e,t)}}function YM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4fv(this.addr,t),Qe(e,t)}}function ZM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;o0.set(n),i.uniformMatrix2fv(this.addr,!1,o0),Qe(e,n)}}function $M(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;s0.set(n),i.uniformMatrix3fv(this.addr,!1,s0),Qe(e,n)}}function JM(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(Ke(e,n))return;r0.set(n),i.uniformMatrix4fv(this.addr,!1,r0),Qe(e,n)}}function KM(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function QM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2iv(this.addr,t),Qe(e,t)}}function jM(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3iv(this.addr,t),Qe(e,t)}}function tb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4iv(this.addr,t),Qe(e,t)}}function eb(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function nb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;i.uniform2uiv(this.addr,t),Qe(e,t)}}function ib(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;i.uniform3uiv(this.addr,t),Qe(e,t)}}function rb(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;i.uniform4uiv(this.addr,t),Qe(e,t)}}function tu(i){return i.version===0&&(i.compareFunction=gf,i.needsUpdate=!0),i}function sb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?s=tu(T0):s=b0,e.setTexture2D(t||s,r)}function ob(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||A0,r)}function ab(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_CUBE_SHADOW?s=tu(w0):s=R0,e.setTextureCube(t||s,r)}function cb(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||E0,r)}function lb(i){switch(i){case 5126:return WM;case 35664:return XM;case 35665:return qM;case 35666:return YM;case 35674:return ZM;case 35675:return $M;case 35676:return JM;case 5124:case 35670:return KM;case 35667:case 35671:return QM;case 35668:case 35672:return jM;case 35669:case 35673:return tb;case 5125:return eb;case 36294:return nb;case 36295:return ib;case 36296:return rb;case 35678:case 36198:case 36298:case 36306:case 35682:return sb;case 35679:case 36299:case 36307:return ob;case 35680:case 36300:case 36308:case 36293:return ab;case 36289:case 36303:case 36311:case 36292:return cb}}function ub(i,t){i.uniform1fv(this.addr,t)}function hb(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function fb(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function db(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function pb(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function mb(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function gb(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function xb(i,t){i.uniform1iv(this.addr,t)}function _b(i,t){i.uniform2iv(this.addr,t)}function yb(i,t){i.uniform3iv(this.addr,t)}function vb(i,t){i.uniform4iv(this.addr,t)}function Sb(i,t){i.uniform1uiv(this.addr,t)}function Mb(i,t){i.uniform2uiv(this.addr,t)}function bb(i,t){i.uniform3uiv(this.addr,t)}function Tb(i,t){i.uniform4uiv(this.addr,t)}function wb(i,t,e){let n=this.cache,r=t.length,s=jl(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Qe(n,s));let o;this.type===i.SAMPLER_2D_SHADOW?o=tu(T0):o=b0;for(let a=0;a!==r;++a)e.setTexture2D(t[a]||o,s[a])}function Eb(i,t,e){let n=this.cache,r=t.length,s=jl(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Qe(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||A0,s[o])}function Ab(i,t,e){let n=this.cache,r=t.length,s=jl(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Qe(n,s));let o;this.type===i.SAMPLER_CUBE_SHADOW?o=tu(w0):o=R0;for(let a=0;a!==r;++a)e.setTextureCube(t[a]||o,s[a])}function Rb(i,t,e){let n=this.cache,r=t.length,s=jl(e,r);Ke(n,s)||(i.uniform1iv(this.addr,s),Qe(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||E0,s[o])}function Ib(i){switch(i){case 5126:return ub;case 35664:return hb;case 35665:return fb;case 35666:return db;case 35674:return pb;case 35675:return mb;case 35676:return gb;case 5124:case 35670:return xb;case 35667:case 35671:return _b;case 35668:case 35672:return yb;case 35669:case 35673:return vb;case 5125:return Sb;case 36294:return Mb;case 36295:return bb;case 36296:return Tb;case 35678:case 36198:case 36298:case 36306:case 35682:return wb;case 35679:case 36299:case 36307:return Eb;case 35680:case 36300:case 36308:case 36293:return Ab;case 36289:case 36303:case 36311:case 36292:return Rb}}var If=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=lb(e.type)}},Cf=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ib(e.type)}},Pf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},Af=/(\w+)(\])?(\[|\.)?/g;function a0(i,t){i.seq.push(t),i.map[t.id]=t}function Cb(i,t,e){let n=i.name,r=n.length;for(Af.lastIndex=0;;){let s=Af.exec(n),o=Af.lastIndex,a=s[1],c=s[2]==="]",l=s[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===r){a0(e,l===void 0?new If(a,i,t):new Cf(a,i,t));break}else{let d=e.map[a];d===void 0&&(d=new Pf(a),a0(e,d)),e=d}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let o=0;o<n;++o){let a=t.getActiveUniform(e,o),c=t.getUniformLocation(e,a.name);Cb(a,c,this)}let r=[],s=[];for(let o of this.seq)o.type===t.SAMPLER_2D_SHADOW||o.type===t.SAMPLER_CUBE_SHADOW||o.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(o):s.push(o);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function c0(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Pb=37297,Nb=0;function Db(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var l0=new Zt;function Lb(i){ce._getMatrix(l0,ce.workingColorSpace,i);let t=`mat3( ${l0.elements.map(e=>e.toFixed(4))} )`;switch(ce.getTransfer(i)){case Ao:return[t,"LinearTransferOETF"];case Me:return[t,"sRGBTransferOETF"];default:return qt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function u0(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+Db(i.getShaderSource(t),a)}else return s}function Ub(i,t){let e=Lb(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Bb={[nf]:"Linear",[rf]:"Reinhard",[sf]:"Cineon",[ra]:"ACESFilmic",[af]:"AgX",[cf]:"Neutral",[of]:"Custom"};function Fb(i,t){let e=Bb[t];return e===void 0?(qt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Kl=new D;function Ob(){ce.getLuminanceCoefficients(Kl);let i=Kl.x.toFixed(4),t=Kl.y.toFixed(4),e=Kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function zb(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ga).join(`
`)}function Vb(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Hb(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function ga(i){return i!==""}function h0(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function f0(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var kb=/^[ \t]*#include +<([\w\d./]+)>/gm;function Nf(i){return i.replace(kb,Gb)}function Gb(i,t){let e=se[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Nf(e)}var Wb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d0(i){return i.replace(Wb,Xb)}function Xb(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function p0(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var qb={[ia]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function Yb(i){return qb[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Zb={[Ds]:"ENVMAP_MODE_REFRACTION"};function $b(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":Zb[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Jb={[pl]:"ENVMAP_BLENDING_MULTIPLY",[Em]:"ENVMAP_BLENDING_MIX",[Am]:"ENVMAP_BLENDING_ADD"};function Kb(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Jb[i.combine]||"ENVMAP_BLENDING_NONE"}function Qb(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Yb(e),l=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$b(e),d=Kb(e),p=zb(e),g=Vb(s),x=r.createProgram(),S,_,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(S=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ga).join(`
`),S.length>0&&(S+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ga).join(`
`),_.length>0&&(_+=`
`)):(S=[p0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ga).join(`
`),_=[p0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==xi?"#define TONE_MAPPING":"",e.toneMapping!==xi?se.tonemapping_pars_fragment:"",e.toneMapping!==xi?Fb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,Ub("linearToOutputTexel",e.outputColorSpace),Ob(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ga).join(`
`)),o=Nf(o),o=h0(o,e),o=f0(o,e),a=Nf(a),a=h0(a,e),a=f0(a,e),o=d0(o),a=d0(a),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,S=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,_=["#define varying in",e.glslVersion===xf?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===xf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let M=y+S+o,m=y+_+a,u=c0(r,r.VERTEX_SHADER,M),v=c0(r,r.FRAGMENT_SHADER,m);r.attachShader(x,u),r.attachShader(x,v),e.index0AttributeName!==void 0?r.bindAttribLocation(x,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function f(w){if(i.debug.checkShaderErrors){let A=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(u)||"",I=r.getShaderInfoLog(v)||"",N=A.trim(),U=R.trim(),B=I.trim(),F=!0,W=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(F=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,x,u,v);else{let z=u0(r,u,"vertex"),J=u0(r,v,"fragment");Jt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+z+`
`+J)}else N!==""?qt("WebGLProgram: Program Info Log:",N):(U===""||B==="")&&(W=!1);W&&(w.diagnostics={runnable:F,programLog:N,vertexShader:{log:U,prefix:S},fragmentShader:{log:B,prefix:_}})}r.deleteShader(u),r.deleteShader(v),T=new Bs(r,x),b=Hb(r,x)}let T;this.getUniforms=function(){return T===void 0&&f(this),T};let b;this.getAttributes=function(){return b===void 0&&f(this),b};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=r.getProgramParameter(x,Pb)),E},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Nb++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=u,this.fragmentShader=v,this}var jb=0,Df=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Lf(t),e.set(t,n)),n}},Lf=class{constructor(t){this.id=jb++,this.code=t,this.usedTimes=0}};function t1(i){return i===_i||i===ha||i===fa}function e1(i,t,e,n,r,s){let o=new Co,a=new Df,c=new Set,l=[],h=new Map,d=n.logarithmicDepthBuffer,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(T){return c.add(T),T===0?"uv":`uv${T}`}function x(T,b,E,w,A,R){let I=w.fog,N=A.geometry,U=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?w.environment:null,B=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap,F=t.get(T.envMap||U,B),W=p[T.type],z=n.precision;T.precision!==null&&(z=n.getMaxPrecision(T.precision),z!==T.precision&&qt("WebGLProgram.getParameters:",T.precision,"not supported, using",z,"instead."));let J=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,q=J!==void 0?J.length:0,G=0;N.morphAttributes.position!==void 0&&(G=1),N.morphAttributes.normal!==void 0&&(G=2),N.morphAttributes.color!==void 0&&(G=3);let j,V,$,it;if(W){let Rt=vi[W];j=Rt.vertexShader,V=Rt.fragmentShader}else{j=T.vertexShader,V=T.fragmentShader;let Rt=a.getVertexShaderStage(T),we=a.getFragmentShaderStage(T);a.update(T,Rt,we),$=Rt.id,it=we.id}let ot=i.getRenderTarget(),et=i.state.buffers.depth.getReversed(),ht=A.isInstancedMesh===!0,At=A.isBatchedMesh===!0,gt=!!T.map,Ut=!!T.matcap,Dt=!!F,K=Dt&&F.isPMREMTexture===!0,ct=!!T.aoMap,at=!!T.lightMap,dt=!!T.bumpMap&&T.wireframe===!1,pt=!!T.normalMap,Ct=!!T.displacementMap,yt=!!T.emissiveMap,zt=!!T.metalnessMap,Vt=!!T.roughnessMap,kt=T.anisotropy>0,H=T.clearcoat>0,Qt=T.diffuseRoughness>0,Bt=T.dispersion>0,Yt=T.retroreflectivity>0,ft=T.iridescence>0,Kt=T.sheen>0,Wt=T.transmission>0,$t=kt&&!!T.anisotropyMap,L=H&&!!T.clearcoatMap,C=H&&!!T.clearcoatNormalMap,Y=H&&!!T.clearcoatRoughnessMap,mt=Qt&&!!T.diffuseRoughnessMap,lt=ft&&!!T.iridescenceMap,vt=ft&&!!T.iridescenceThicknessMap,wt=Kt&&!!T.sheenColorMap,nt=Kt&&!!T.sheenRoughnessMap,rt=!!T.specularMap,Mt=!!T.specularColorMap,O=!!T.specularIntensityMap,st=Wt&&!!T.transmissionMap,tt=Wt&&!!T.thicknessMap,bt=!!T.gradientMap,_t=!!T.alphaMap,St=T.alphaTest>0,Gt=!!T.alphaHash,re=!!T.extensions,xt=xi;T.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(xt=i.toneMapping);let Xt=K?F.isCompressedCubeTexture?F.image[0].mipmaps:F.mipmaps:null,ie={shaderID:W,shaderType:T.type,shaderName:T.name,vertexShader:j,fragmentShader:V,defines:T.defines,customVertexShaderID:$,customFragmentShaderID:it,isRawShaderMaterial:T.isRawShaderMaterial===!0,glslVersion:T.glslVersion,precision:z,batching:At,batchingColor:At&&A._colorsTexture!==null,instancing:ht,instancingColor:ht&&A.instanceColor!==null,instancingMorph:ht&&A.morphTexture!==null,outputColorSpace:ot===null?i.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:ce.workingColorSpace,alphaToCoverage:!!T.alphaToCoverage,map:gt,matcap:Ut,envMap:Dt,envMapMode:Dt&&F.mapping,envMapPMREM:K,envMapMaxLod:K?Xt.length-1:null,envMapSize:K?Xt[0].width:null,aoMap:ct,lightMap:at,bumpMap:dt,normalMap:pt,displacementMap:Ct,emissiveMap:yt,normalMapObjectSpace:pt&&T.normalMapType===Cm,normalMapTangentSpace:pt&&T.normalMapType===da,packedNormalMap:pt&&T.normalMapType===da&&t1(T.normalMap.format),metalnessMap:zt,roughnessMap:Vt,anisotropy:kt,anisotropyMap:$t,clearcoat:H,clearcoatMap:L,clearcoatNormalMap:C,clearcoatRoughnessMap:Y,diffuseRoughness:Qt,diffuseRoughnessMap:mt,dispersion:Bt,retroreflection:Yt,iridescence:ft,iridescenceMap:lt,iridescenceThicknessMap:vt,sheen:Kt,sheenColorMap:wt,sheenRoughnessMap:nt,specularMap:rt,specularColorMap:Mt,specularIntensityMap:O,transmission:Wt,transmissionMap:st,thicknessMap:tt,gradientMap:bt,opaque:T.transparent===!1&&T.blending===Ns&&T.alphaToCoverage===!1,alphaMap:_t,alphaTest:St,alphaHash:Gt,combine:T.combine,mapUv:gt&&g(T.map.channel),aoMapUv:ct&&g(T.aoMap.channel),lightMapUv:at&&g(T.lightMap.channel),bumpMapUv:dt&&g(T.bumpMap.channel),normalMapUv:pt&&g(T.normalMap.channel),displacementMapUv:Ct&&g(T.displacementMap.channel),emissiveMapUv:yt&&g(T.emissiveMap.channel),metalnessMapUv:zt&&g(T.metalnessMap.channel),roughnessMapUv:Vt&&g(T.roughnessMap.channel),anisotropyMapUv:$t&&g(T.anisotropyMap.channel),clearcoatMapUv:L&&g(T.clearcoatMap.channel),clearcoatNormalMapUv:C&&g(T.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&g(T.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:mt&&g(T.diffuseRoughnessMap.channel),iridescenceMapUv:lt&&g(T.iridescenceMap.channel),iridescenceThicknessMapUv:vt&&g(T.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&g(T.sheenColorMap.channel),sheenRoughnessMapUv:nt&&g(T.sheenRoughnessMap.channel),specularMapUv:rt&&g(T.specularMap.channel),specularColorMapUv:Mt&&g(T.specularColorMap.channel),specularIntensityMapUv:O&&g(T.specularIntensityMap.channel),transmissionMapUv:st&&g(T.transmissionMap.channel),thicknessMapUv:tt&&g(T.thicknessMap.channel),alphaMapUv:_t&&g(T.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(pt||kt),vertexNormals:!!N.attributes.normal,vertexColors:T.vertexColors,vertexAlphas:T.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!N.attributes.uv&&(gt||_t),fog:!!I,useFog:T.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:T.wireframe===!1&&(T.flatShading===!0||N.attributes.normal===void 0&&pt===!1&&(T.isMeshLambertMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isMeshPhysicalMaterial)),sizeAttenuation:T.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:et,skinning:A.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:G,numSunLights:b.sun.length,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numSunLightShadows:b.sunShadowMap.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numLightProbeGrids:R.filter(Rt=>Rt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:T.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:xt,decodeVideoTexture:gt&&T.map.isVideoTexture===!0&&ce.getTransfer(T.map.colorSpace)===Me,decodeVideoTextureEmissive:yt&&T.emissiveMap.isVideoTexture===!0&&ce.getTransfer(T.emissiveMap.colorSpace)===Me,premultipliedAlpha:T.premultipliedAlpha,doubleSided:T.side===En,flipSided:T.side===Ve,useDepthPacking:T.depthPacking>=0,depthPacking:T.depthPacking||0,index0AttributeName:T.index0AttributeName,extensionClipCullDistance:re&&T.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&T.extensions.multiDraw===!0||At)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:T.customProgramCacheKey()};return ie.vertexUv1s=c.has(1),ie.vertexUv2s=c.has(2),ie.vertexUv3s=c.has(3),c.clear(),ie}function S(T){let b=[];if(T.shaderID?b.push(T.shaderID):(b.push(T.customVertexShaderID),b.push(T.customFragmentShaderID)),T.defines!==void 0)for(let E in T.defines)b.push(E),b.push(T.defines[E]);return T.isRawShaderMaterial===!1&&(_(b,T),y(b,T),b.push(i.outputColorSpace)),b.push(T.customProgramCacheKey),b.join()}function _(T,b){T.push(b.precision),T.push(b.outputColorSpace),T.push(b.envMapMode),T.push(b.envMapPMREM),T.push(b.envMapMaxLod),T.push(b.envMapSize),T.push(b.mapUv),T.push(b.alphaMapUv),T.push(b.lightMapUv),T.push(b.aoMapUv),T.push(b.bumpMapUv),T.push(b.normalMapUv),T.push(b.displacementMapUv),T.push(b.emissiveMapUv),T.push(b.metalnessMapUv),T.push(b.roughnessMapUv),T.push(b.anisotropyMapUv),T.push(b.clearcoatMapUv),T.push(b.clearcoatNormalMapUv),T.push(b.clearcoatRoughnessMapUv),T.push(b.diffuseRoughnessMapUv),T.push(b.iridescenceMapUv),T.push(b.iridescenceThicknessMapUv),T.push(b.sheenColorMapUv),T.push(b.sheenRoughnessMapUv),T.push(b.specularMapUv),T.push(b.specularColorMapUv),T.push(b.specularIntensityMapUv),T.push(b.transmissionMapUv),T.push(b.thicknessMapUv),T.push(b.combine),T.push(b.fogExp2),T.push(b.sizeAttenuation),T.push(b.morphTargetsCount),T.push(b.numSunLights),T.push(b.numDirLights),T.push(b.numPointLights),T.push(b.numSpotLights),T.push(b.numSpotLightMaps),T.push(b.numHemiLights),T.push(b.numRectAreaLights),T.push(b.numSunLightShadows),T.push(b.numDirLightShadows),T.push(b.numPointLightShadows),T.push(b.numSpotLightShadows),T.push(b.numSpotLightShadowsWithMaps),T.push(b.numLightProbes),T.push(b.numLightProbeGrids),T.push(b.shadowMapType),T.push(b.toneMapping),T.push(b.numClippingPlanes),T.push(b.numClipIntersection),T.push(b.depthPacking)}function y(T,b){o.disableAll(),b.instancing&&o.enable(0),b.instancingColor&&o.enable(1),b.instancingMorph&&o.enable(2),b.matcap&&o.enable(3),b.envMap&&o.enable(4),b.normalMapObjectSpace&&o.enable(5),b.normalMapTangentSpace&&o.enable(6),b.clearcoat&&o.enable(7),b.iridescence&&o.enable(8),b.alphaTest&&o.enable(9),b.vertexColors&&o.enable(10),b.vertexAlphas&&o.enable(11),b.vertexUv1s&&o.enable(12),b.vertexUv2s&&o.enable(13),b.vertexUv3s&&o.enable(14),b.vertexTangents&&o.enable(15),b.anisotropy&&o.enable(16),b.alphaHash&&o.enable(17),b.batching&&o.enable(18),b.dispersion&&o.enable(19),b.retroreflection&&o.enable(24),b.diffuseRoughness&&o.enable(25),b.batchingColor&&o.enable(20),b.gradientMap&&o.enable(21),b.packedNormalMap&&o.enable(22),b.vertexNormals&&o.enable(23),T.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reversedDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),b.numLightProbeGrids>0&&o.enable(22),b.hasPositionAttribute&&o.enable(23),T.push(o.mask)}function M(T){let b=p[T.type],E;if(b){let w=vi[b];E=$m.clone(w.uniforms)}else E=T.uniforms;return E}function m(T,b){let E=h.get(b);return E!==void 0?++E.usedTimes:(E=new Qb(i,b,T,r),l.push(E),h.set(b,E)),E}function u(T){if(--T.usedTimes===0){let b=l.indexOf(T);l[b]=l[l.length-1],l.pop(),h.delete(T.cacheKey),T.destroy()}}function v(T){a.remove(T)}function f(){a.dispose()}return{getParameters:x,getProgramCacheKey:S,getUniforms:M,acquireProgram:m,releaseProgram:u,releaseShaderCache:v,programs:l,dispose:f}}function n1(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,c){i.get(o)[a]=c}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function i1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function m0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function g0(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(p){let g=0;return p.isInstancedMesh&&(g+=2),p.isSkinnedMesh&&(g+=1),g}function a(p,g,x,S,_,y){let M=i[t];return M===void 0?(M={id:p.id,object:p,geometry:g,material:x,materialVariant:o(p),groupOrder:S,renderOrder:p.renderOrder,z:_,group:y},i[t]=M):(M.id=p.id,M.object=p,M.geometry=g,M.material=x,M.materialVariant=o(p),M.groupOrder=S,M.renderOrder=p.renderOrder,M.z=_,M.group=y),t++,M}function c(p,g,x,S,_,y,M){M.reversedDepth===!0&&(_=-_);let m=a(p,g,x,S,_,y);x.transmission>0?n.push(m):x.transparent===!0?r.push(m):e.push(m)}function l(p,g,x,S,_,y){let M=a(p,g,x,S,_,y);x.transmission>0?n.unshift(M):x.transparent===!0?r.unshift(M):e.unshift(M)}function h(p,g){e.length>1&&e.sort(p||i1),n.length>1&&n.sort(g||m0),r.length>1&&r.sort(g||m0)}function d(){for(let p=t,g=i.length;p<g;p++){let x=i[p];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:c,unshift:l,finish:d,sort:h}}function r1(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new g0,i.set(n,[o])):r>=s.length?(o=new g0,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function s1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new D,color:new ee};break;case"SpotLight":e={position:new D,direction:new D,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function o1(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ut,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var a1=0;function c1(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function l1(i){let t=new s1,e=o1(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let r=new D,s=new Nt,o=new Nt;function a(l){let h=0,d=0,p=0;for(let R=0;R<9;R++)n.probe[R].set(0,0,0);let g=0,x=0,S=0,_=0,y=0,M=0,m=0,u=0,v=0,f=0,T=0,b=0,E=0,w=0;l.sort(c1);for(let R=0,I=l.length;R<I;R++){let N=l[R],U=N.color,B=N.intensity,F=N.distance,W=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===_i?W=N.shadow.map.texture:W=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)h+=U.r*B,d+=U.g*B,p+=U.b*B;else if(N.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(N.sh.coefficients[z],B);w++}else if(N.isSunLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,q=e.get(N);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize.copy(J.mapSize).multiply(J.getFrameExtents()),n.sunShadow[x]=q,n.sunShadowMap[x]=W;let G=J.getViewportCount();for(let j=0;j<G;j++)n.sunShadowMatrix[S+j]=J.getMatrix(j),n.sunShadowCascade[S+j]=J._cascadeData[j];S+=G,x++}n.sun[g]=z,g++}else if(N.isDirectionalLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let J=N.shadow,q=e.get(N);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.directionalShadow[_]=q,n.directionalShadowMap[_]=W,n.directionalShadowMatrix[_]=N.shadow.matrix,v++}n.directional[_]=z,_++}else if(N.isSpotLight){let z=t.get(N);z.position.setFromMatrixPosition(N.matrixWorld),z.color.copy(U).multiplyScalar(B),z.distance=F,z.coneCos=Math.cos(N.angle),z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),z.decay=N.decay,n.spot[M]=z;let J=N.shadow;if(N.map&&(n.spotLightMap[b]=N.map,b++,J.updateMatrices(N),N.castShadow&&E++),n.spotLightMatrix[M]=J.matrix,N.castShadow){let q=e.get(N);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,n.spotShadow[M]=q,n.spotShadowMap[M]=W,T++}M++}else if(N.isRectAreaLight){let z=t.get(N);z.color.copy(U).multiplyScalar(B),z.halfWidth.set(N.width*.5,0,0),z.halfHeight.set(0,N.height*.5,0),n.rectArea[m]=z,m++}else if(N.isPointLight){let z=t.get(N);if(z.color.copy(N.color).multiplyScalar(N.intensity),z.distance=N.distance,z.decay=N.decay,N.castShadow){let J=N.shadow,q=e.get(N);q.shadowIntensity=J.intensity,q.shadowBias=J.bias,q.shadowNormalBias=J.normalBias,q.shadowRadius=J.radius,q.shadowMapSize=J.mapSize,q.shadowCameraNear=J.camera.near,q.shadowCameraFar=J.camera.far,n.pointShadow[y]=q,n.pointShadowMap[y]=W,n.pointShadowMatrix[y]=N.shadow.matrix,f++}n.point[y]=z,y++}else if(N.isHemisphereLight){let z=t.get(N);z.skyColor.copy(N.color).multiplyScalar(B),z.groundColor.copy(N.groundColor).multiplyScalar(B),n.hemi[u]=z,u++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=It.LTC_FLOAT_1,n.rectAreaLTC2=It.LTC_FLOAT_2):(n.rectAreaLTC1=It.LTC_HALF_1,n.rectAreaLTC2=It.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=d,n.ambient[2]=p;let A=n.hash;(A.sunLength!==g||A.directionalLength!==_||A.pointLength!==y||A.spotLength!==M||A.rectAreaLength!==m||A.hemiLength!==u||A.numSunShadows!==x||A.numDirectionalShadows!==v||A.numPointShadows!==f||A.numSpotShadows!==T||A.numSpotMaps!==b||A.numLightProbes!==w)&&(n.sun.length=g,n.directional.length=_,n.spot.length=M,n.rectArea.length=m,n.point.length=y,n.hemi.length=u,n.sunShadow.length=x,n.sunShadowMap.length=x,n.sunShadowMatrix.length=S,n.sunShadowCascade.length=S,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.directionalShadowMatrix.length=v,n.pointShadow.length=f,n.pointShadowMap.length=f,n.pointShadowMatrix.length=f,n.spotShadow.length=T,n.spotShadowMap.length=T,n.spotLightMatrix.length=T+b-E,n.spotLightMap.length=b,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,A.sunLength=g,A.directionalLength=_,A.pointLength=y,A.spotLength=M,A.rectAreaLength=m,A.hemiLength=u,A.numSunShadows=x,A.numDirectionalShadows=v,A.numPointShadows=f,A.numSpotShadows=T,A.numSpotMaps=b,A.numLightProbes=w,n.version=a1++)}function c(l,h){let d=0,p=0,g=0,x=0,S=0,_=0,y=h.matrixWorldInverse;for(let M=0,m=l.length;M<m;M++){let u=l[M];if(u.isSunLight){let v=n.sun[d];v.direction.setFromMatrixPosition(u.matrixWorld),v.direction.transformDirection(y),d++}else if(u.isDirectionalLight){let v=n.directional[p];v.direction.setFromMatrixPosition(u.matrixWorld),r.setFromMatrixPosition(u.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),p++}else if(u.isSpotLight){let v=n.spot[x];v.position.setFromMatrixPosition(u.matrixWorld),v.position.applyMatrix4(y),v.direction.setFromMatrixPosition(u.matrixWorld),r.setFromMatrixPosition(u.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(y),x++}else if(u.isRectAreaLight){let v=n.rectArea[S];v.position.setFromMatrixPosition(u.matrixWorld),v.position.applyMatrix4(y),o.identity(),s.copy(u.matrixWorld),s.premultiply(y),o.extractRotation(s),v.halfWidth.set(u.width*.5,0,0),v.halfHeight.set(0,u.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),S++}else if(u.isPointLight){let v=n.point[g];v.position.setFromMatrixPosition(u.matrixWorld),v.position.applyMatrix4(y),g++}else if(u.isHemisphereLight){let v=n.hemi[_];v.direction.setFromMatrixPosition(u.matrixWorld),v.direction.transformDirection(y),_++}}}return{setup:a,setupView:c,state:n}}function x0(i){let t=new l1(i),e=[],n=[],r=[];function s(d){h.camera=d,e.length=0,n.length=0,r.length=0}function o(d){d.isLightProbeGrid?r.push(d):e.push(d)}function a(d){n.push(d)}function c(){t.setup(e),r.sort((d,p)=>d.priority-p.priority||d.id-p.id)}function l(d){t.setupView(e,d)}let h={lightsArray:e,shadowsArray:n,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:a}}function u1(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new x0(i),t.set(r,[a])):s>=o.length?(a=new x0(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var h1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,f1=`uniform sampler2D shadow_pass;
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
}`,d1=[new D(1,0,0),new D(-1,0,0),new D(0,1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1)],p1=[new D(0,-1,0),new D(0,-1,0),new D(0,0,1),new D(0,0,-1),new D(0,-1,0),new D(0,-1,0)],_0=new Nt,ma=new D,Rf=new D;function m1(i,t,e){let n=new Di,r=new ut,s=new ut,o=new de,a=new el,c=new nl,l={},h=e.maxTextureSize,d={[Ln]:Ve,[Ve]:Ln,[En]:En},p=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ut},radius:{value:4}},vertexShader:h1,fragmentShader:f1}),g=p.clone();g.defines.HORIZONTAL_PASS=1;let x=new Ae;x.setAttribute("position",new ye(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let S=new pe(x,p),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ia;let y=this.type;this.render=function(f,T,b){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||f.length===0)return;this.type===am&&(qt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=ia);let E=i.getRenderTarget(),w=i.getActiveCubeFace(),A=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Rr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let I=y!==this.type;I&&T.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(U=>U.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,U=f.length;N<U;N++){let B=f[N],F=B.shadow;if(F===void 0){qt("WebGLShadowMap:",B,"has no shadow.");continue}if(F.autoUpdate===!1&&F.needsUpdate===!1)continue;r.copy(F.mapSize);let W=F.getFrameExtents();r.multiply(W),s.copy(F.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/W.x),r.x=s.x*W.x,F.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/W.y),r.y=s.y*W.y,F.mapSize.y=s.y));let z=i.state.buffers.depth.getReversed();if(F.camera._reversedDepth=z,F.map===null||I===!0){if(F.map!==null&&(F.map.depthTexture!==null&&(F.map.depthTexture.dispose(),F.map.depthTexture=null),F.map.dispose()),this.type===Ps){if(B.isPointLight){qt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}F.map=new Nn(r.x,r.y,{format:_i,type:ii,minFilter:_n,magFilter:_n,generateMipmaps:!1}),F.map.texture.name=B.name+".shadowMap",F.map.depthTexture=new Li(r.x,r.y,ze),F.map.depthTexture.name=B.name+".shadowMapDepth",F.map.depthTexture.format=Ni,F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ce,F.map.depthTexture.magFilter=Ce}else B.isPointLight?(F.map=new xa(r.x),F.map.depthTexture=new Oo(r.x,Je)):(F.map=new Nn(r.x,r.y),F.map.depthTexture=new Li(r.x,r.y,Je)),F.map.depthTexture.name=B.name+".shadowMap",F.map.depthTexture.format=Ni,this.type===ia?(F.map.depthTexture.compareFunction=z?mf:pf,F.map.depthTexture.minFilter=_n,F.map.depthTexture.magFilter=_n):(F.map.depthTexture.compareFunction=null,F.map.depthTexture.minFilter=Ce,F.map.depthTexture.magFilter=Ce);F.camera.updateProjectionMatrix()}F.map.isWebGLCubeRenderTarget!==!0&&(F.map.width!==r.x||F.map.height!==r.y)&&F.map.setSize(r.x,r.y);let J=F.map.isWebGLCubeRenderTarget?6:F.getViewportCount();B.isPointLight!==!0&&F.updateMatrices(B,b);let q=(F.camera.layers.mask&4294967294)!==0?F.camera.layers:b.layers;for(let G=0;G<J;G++){let j=F.getCamera(G);if(B.isPointLight){let V=F.camera,$=F.matrix,it=B.distance||V.far;it!==V.far&&(V.far=it,V.updateProjectionMatrix()),ma.setFromMatrixPosition(B.matrixWorld),V.position.copy(ma),Rf.copy(V.position),Rf.add(d1[G]),V.up.copy(p1[G]),V.lookAt(Rf),V.updateMatrixWorld(),$.makeTranslation(-ma.x,-ma.y,-ma.z),_0.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),F._frustum.setFromProjectionMatrix(_0,V.coordinateSystem,V.reversedDepth)}if(F.map.isWebGLCubeRenderTarget)i.setRenderTarget(F.map,G),i.clear();else{G===0&&(i.setRenderTarget(F.map),i.clear());let V=F.getViewport(G);o.set(s.x*V.x,s.y*V.y,s.x*V.z,s.y*V.w),R.viewport(o)}n=F.getFrustum(G),u(T,b,j,B,q,this.type)}F.isPointLightShadow!==!0&&this.type===Ps&&M(F,b),F.needsUpdate=!1}y=this.type,_.needsUpdate=!1,i.setRenderTarget(E,w,A)};function M(f,T){let b=t.update(S);p.defines.VSM_SAMPLES!==f.blurSamples&&(p.defines.VSM_SAMPLES=f.blurSamples,g.defines.VSM_SAMPLES=f.blurSamples,p.needsUpdate=!0,g.needsUpdate=!0),f.mapPass===null?f.mapPass=new Nn(r.x,r.y,{format:_i,type:ii}):(f.mapPass.width!==f.map.width||f.mapPass.height!==f.map.height)&&f.mapPass.setSize(f.map.width,f.map.height),p.uniforms.shadow_pass.value=f.map.depthTexture,p.uniforms.resolution.value.set(f.map.width,f.map.height),p.uniforms.radius.value=f.radius,i.setRenderTarget(f.mapPass),i.clear(),i.renderBufferDirect(T,null,b,p,S,null),g.uniforms.shadow_pass.value=f.mapPass.texture,g.uniforms.resolution.value.set(f.map.width,f.map.height),g.uniforms.radius.value=f.radius,i.setRenderTarget(f.map),i.clear(),i.renderBufferDirect(T,null,b,g,S,null)}function m(f,T,b,E){let w=null,A=b.isPointLight===!0?f.customDistanceMaterial:f.customDepthMaterial;if(A!==void 0)w=A;else if(w=b.isPointLight===!0?c:a,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0||T.alphaToCoverage===!0){let R=w.uuid,I=T.uuid,N=l[R];N===void 0&&(N={},l[R]=N);let U=N[I];U===void 0&&(U=w.clone(),N[I]=U,T.addEventListener("dispose",v)),w=U}if(w.visible=T.visible,w.wireframe=T.wireframe,E===Ps?w.side=T.shadowSide!==null?T.shadowSide:T.side:w.side=T.shadowSide!==null?T.shadowSide:d[T.side],w.alphaMap=T.alphaMap,w.alphaTest=T.alphaToCoverage===!0?.5:T.alphaTest,w.map=T.map,w.clipShadows=T.clipShadows,w.clippingPlanes=T.clippingPlanes,w.clipIntersection=T.clipIntersection,w.displacementMap=T.displacementMap,w.displacementScale=T.displacementScale,w.displacementBias=T.displacementBias,w.wireframeLinewidth=T.wireframeLinewidth,w.linewidth=T.linewidth,b.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let R=i.properties.get(w);R.light=b}return w}function u(f,T,b,E,w,A){if(f.visible===!1)return;if(f.layers.test(w)&&(f.isMesh||f.isLine||f.isPoints)&&(f.castShadow||f.receiveShadow&&A===Ps)&&(!f.frustumCulled||f.intersectsFrustum(n))){f.modelViewMatrix.multiplyMatrices(b.matrixWorldInverse,f.matrixWorld);let N=t.update(f),U=f.material;if(Array.isArray(U)){let B=N.groups;for(let F=0,W=B.length;F<W;F++){let z=B[F],J=U[z.materialIndex];if(J&&J.visible){let q=m(f,J,E,A);f.onBeforeShadow(i,f,T,b,N,q,z),i.renderBufferDirect(b,null,N,q,f,z),f.onAfterShadow(i,f,T,b,N,q,z)}}}else if(U.visible){let B=m(f,U,E,A);f.onBeforeShadow(i,f,T,b,N,B,null),i.renderBufferDirect(b,null,N,B,f,null),f.onAfterShadow(i,f,T,b,N,B,null)}}let I=f.children;for(let N=0,U=I.length;N<U;N++)u(I[N],T,b,E,w,A)}function v(f){f.target.removeEventListener("dispose",v);for(let b in l){let E=l[b],w=f.target.uuid;w in E&&(E[w].dispose(),delete E[w])}}}function g1(i,t){function e(){let O=!1,st=new de,tt=null,bt=new de(0,0,0,0);return{setMask:function(_t){tt!==_t&&!O&&(i.colorMask(_t,_t,_t,_t),tt=_t)},setLocked:function(_t){O=_t},setClear:function(_t,St,Gt,re,xt){xt===!0&&(_t*=re,St*=re,Gt*=re),st.set(_t,St,Gt,re),bt.equals(st)===!1&&(i.clearColor(_t,St,Gt,re),bt.copy(st))},reset:function(){O=!1,tt=null,bt.set(-1,0,0,0)}}}function n(){let O=!1,st=!1,tt=null,bt=null,_t=null;return{setReversed:function(St){if(st!==St){let Gt=t.get("EXT_clip_control");St?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT),st=St;let re=_t;_t=null,this.setClear(re)}},getReversed:function(){return st},setTest:function(St){St?et(i.DEPTH_TEST):ht(i.DEPTH_TEST)},setMask:function(St){tt!==St&&!O&&(i.depthMask(St),tt=St)},setFunc:function(St){if(st&&(St=Hm[St]),bt!==St){switch(St){case Dc:i.depthFunc(i.NEVER);break;case Lc:i.depthFunc(i.ALWAYS);break;case Uc:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case Fc:i.depthFunc(i.GEQUAL);break;case Oc:i.depthFunc(i.GREATER);break;case zc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}bt=St}},setLocked:function(St){O=St},setClear:function(St){_t!==St&&(_t=St,st&&(St=1-St),i.clearDepth(St))},reset:function(){O=!1,tt=null,bt=null,_t=null,st=!1}}}function r(){let O=!1,st=null,tt=null,bt=null,_t=null,St=null,Gt=null,re=null,xt=null;return{setTest:function(Xt){O||(Xt?et(i.STENCIL_TEST):ht(i.STENCIL_TEST))},setMask:function(Xt){st!==Xt&&!O&&(i.stencilMask(Xt),st=Xt)},setFunc:function(Xt,ie,Rt){(tt!==Xt||bt!==ie||_t!==Rt)&&(i.stencilFunc(Xt,ie,Rt),tt=Xt,bt=ie,_t=Rt)},setOp:function(Xt,ie,Rt){(St!==Xt||Gt!==ie||re!==Rt)&&(i.stencilOp(Xt,ie,Rt),St=Xt,Gt=ie,re=Rt)},setLocked:function(Xt){O=Xt},setClear:function(Xt){xt!==Xt&&(i.clearStencil(Xt),xt=Xt)},reset:function(){O=!1,st=null,tt=null,bt=null,_t=null,St=null,Gt=null,re=null,xt=null}}}let s=new e,o=new n,a=new r,c={},l=new WeakMap,h={},d={},p={},g=new WeakMap,x=[],S=null,_=!1,y=null,M=null,m=null,u=null,v=null,f=null,T=null,b=new ee(0,0,0),E=0,w=!1,A=null,R=null,I=null,N=null,U=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),F=!1,W=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(z)[1]),F=W>=1):z.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),F=W>=2);let J=null,q={},G=i.getParameter(i.SCISSOR_BOX),j=i.getParameter(i.VIEWPORT),V=new de().fromArray(G),$=new de().fromArray(j);function it(O,st,tt,bt){let _t=new Uint8Array(4),St=i.createTexture();i.bindTexture(O,St),i.texParameteri(O,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(O,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<tt;Gt++)O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,bt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(st+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return St}let ot={};ot[i.TEXTURE_2D]=it(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=it(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=it(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=it(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),et(i.DEPTH_TEST),o.setFunc(ps),dt(!1),pt(Jh),et(i.CULL_FACE),ct(Rr);function et(O){h[O]!==!0&&(i.enable(O),h[O]=!0)}function ht(O){h[O]!==!1&&(i.disable(O),h[O]=!1)}function At(O,st){return p[O]!==st?(i.bindFramebuffer(O,st),p[O]=st,O===i.DRAW_FRAMEBUFFER&&(p[i.FRAMEBUFFER]=st),O===i.FRAMEBUFFER&&(p[i.DRAW_FRAMEBUFFER]=st),!0):!1}function gt(O,st){let tt=x,bt=!1;if(O){tt=g.get(st),tt===void 0&&(tt=[],g.set(st,tt));let _t=O.textures;if(tt.length!==_t.length||tt[0]!==i.COLOR_ATTACHMENT0){for(let St=0,Gt=_t.length;St<Gt;St++)tt[St]=i.COLOR_ATTACHMENT0+St;tt.length=_t.length,bt=!0}}else tt[0]!==i.BACK&&(tt[0]=i.BACK,bt=!0);bt&&i.drawBuffers(tt)}function Ut(O){return S!==O?(i.useProgram(O),S=O,!0):!1}let Dt={[Ir]:i.FUNC_ADD,[lm]:i.FUNC_SUBTRACT,[um]:i.FUNC_REVERSE_SUBTRACT};Dt[hm]=i.MIN,Dt[fm]=i.MAX;let K={[dm]:i.ZERO,[pm]:i.ONE,[mm]:i.SRC_COLOR,[tf]:i.SRC_ALPHA,[Sm]:i.SRC_ALPHA_SATURATE,[ym]:i.DST_COLOR,[xm]:i.DST_ALPHA,[gm]:i.ONE_MINUS_SRC_COLOR,[ef]:i.ONE_MINUS_SRC_ALPHA,[vm]:i.ONE_MINUS_DST_COLOR,[_m]:i.ONE_MINUS_DST_ALPHA,[Mm]:i.CONSTANT_COLOR,[bm]:i.ONE_MINUS_CONSTANT_COLOR,[Tm]:i.CONSTANT_ALPHA,[wm]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(O,st,tt,bt,_t,St,Gt,re,xt,Xt){if(O===Rr){_===!0&&(ht(i.BLEND),_=!1);return}if(_===!1&&(et(i.BLEND),_=!0),O!==cm){if(O!==y||Xt!==w){if((M!==Ir||v!==Ir)&&(i.blendEquation(i.FUNC_ADD),M=Ir,v=Ir),Xt)switch(O){case Ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFunc(i.ONE,i.ONE);break;case Qh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case jh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Jt("WebGLState: Invalid blending: ",O);break}else switch(O){case Ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Kh:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qh:Jt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case jh:Jt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Jt("WebGLState: Invalid blending: ",O);break}m=null,u=null,f=null,T=null,b.set(0,0,0),E=0,y=O,w=Xt}return}_t=_t||st,St=St||tt,Gt=Gt||bt,(st!==M||_t!==v)&&(i.blendEquationSeparate(Dt[st],Dt[_t]),M=st,v=_t),(tt!==m||bt!==u||St!==f||Gt!==T)&&(i.blendFuncSeparate(K[tt],K[bt],K[St],K[Gt]),m=tt,u=bt,f=St,T=Gt),(re.equals(b)===!1||xt!==E)&&(i.blendColor(re.r,re.g,re.b,xt),b.copy(re),E=xt),y=O,w=!1}function at(O,st){O.side===En?ht(i.CULL_FACE):et(i.CULL_FACE);let tt=O.side===Ve;st&&(tt=!tt),dt(tt),O.blending===Ns&&O.transparent===!1?ct(Rr):ct(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),o.setFunc(O.depthFunc),o.setTest(O.depthTest),o.setMask(O.depthWrite),s.setMask(O.colorWrite);let bt=O.stencilWrite;a.setTest(bt),bt&&(a.setMask(O.stencilWriteMask),a.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),a.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),yt(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?et(i.SAMPLE_ALPHA_TO_COVERAGE):ht(i.SAMPLE_ALPHA_TO_COVERAGE)}function dt(O){A!==O&&(O?i.frontFace(i.CW):i.frontFace(i.CCW),A=O)}function pt(O){O!==sm?(et(i.CULL_FACE),O!==R&&(O===Jh?i.cullFace(i.BACK):O===om?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ht(i.CULL_FACE),R=O}function Ct(O){O!==I&&(F&&i.lineWidth(O),I=O)}function yt(O,st,tt){O?(et(i.POLYGON_OFFSET_FILL),(N!==st||U!==tt)&&(N=st,U=tt,o.getReversed()&&(st=-st,tt=-tt),i.polygonOffset(st,tt))):ht(i.POLYGON_OFFSET_FILL)}function zt(O){O?et(i.SCISSOR_TEST):ht(i.SCISSOR_TEST)}function Vt(O){O===void 0&&(O=i.TEXTURE0+B-1),J!==O&&(i.activeTexture(O),J=O)}function kt(O,st,tt){tt===void 0&&(J===null?tt=i.TEXTURE0+B-1:tt=J);let bt=q[tt];bt===void 0&&(bt={type:void 0,texture:void 0},q[tt]=bt),(bt.type!==O||bt.texture!==st)&&(J!==tt&&(i.activeTexture(tt),J=tt),i.bindTexture(O,st||ot[O]),bt.type=O,bt.texture=st)}function H(){let O=q[J];O!==void 0&&O.type!==void 0&&(i.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function Qt(){try{i.compressedTexImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function Bt(){try{i.compressedTexImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function Yt(){try{i.texSubImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function ft(){try{i.texSubImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function Kt(){try{i.compressedTexSubImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function Wt(){try{i.compressedTexSubImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function $t(){try{i.texStorage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function L(){try{i.texStorage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function C(){try{i.texImage2D(...arguments)}catch(O){Jt("WebGLState:",O)}}function Y(){try{i.texImage3D(...arguments)}catch(O){Jt("WebGLState:",O)}}function mt(O){return d[O]!==void 0?d[O]:i.getParameter(O)}function lt(O,st){d[O]!==st&&(i.pixelStorei(O,st),d[O]=st)}function vt(O){V.equals(O)===!1&&(i.scissor(O.x,O.y,O.z,O.w),V.copy(O))}function wt(O){$.equals(O)===!1&&(i.viewport(O.x,O.y,O.z,O.w),$.copy(O))}function nt(O,st){let tt=l.get(st);tt===void 0&&(tt=new WeakMap,l.set(st,tt));let bt=tt.get(O);bt===void 0&&(bt=i.getUniformBlockIndex(st,O.name),i.uniformBlockBinding(st,bt,bt),tt.set(O,bt))}function rt(O,st,tt){let _t=l.get(st).get(O);c[_t]!==tt&&(i.bindBufferBase(i.UNIFORM_BUFFER,_t,tt),c[_t]=tt)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),h={},d={},J=null,q={},p={},c={},g=new WeakMap,x=[],S=null,_=!1,y=null,M=null,m=null,u=null,v=null,f=null,T=null,b=new ee(0,0,0),E=0,w=!1,A=null,R=null,I=null,N=null,U=null,V.set(0,0,i.canvas.width,i.canvas.height),$.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:et,disable:ht,bindFramebuffer:At,drawBuffers:gt,useProgram:Ut,setBlending:ct,setMaterial:at,setFlipSided:dt,setCullFace:pt,setLineWidth:Ct,setPolygonOffset:yt,setScissorTest:zt,activeTexture:Vt,bindTexture:kt,unbindTexture:H,compressedTexImage2D:Qt,compressedTexImage3D:Bt,texImage2D:C,texImage3D:Y,pixelStorei:lt,getParameter:mt,updateUBOMapping:nt,uniformBlockBinding:rt,texStorage2D:$t,texStorage3D:L,texSubImage2D:Yt,texSubImage3D:ft,compressedTexSubImage2D:Kt,compressedTexSubImage3D:Wt,scissor:vt,viewport:wt,reset:Mt}}function x1(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ut,h=new WeakMap,d=new Set,p,g=new WeakMap,x=new Set,S=new FinalizationRegistry(L=>x.delete(L)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function y(L,C){return _?new OffscreenCanvas(L,C):Ro("canvas")}function M(L,C,Y){let mt=1,lt=$t(L);if((lt.width>Y||lt.height>Y)&&(mt=Y/Math.max(lt.width,lt.height)),mt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){let vt=Math.floor(mt*lt.width),wt=Math.floor(mt*lt.height);p===void 0&&(p=y(vt,wt));let nt=C?y(vt,wt):p;return nt.width=vt,nt.height=wt,nt.getContext("2d").drawImage(L,0,0,vt,wt),qt("WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+vt+"x"+wt+")."),nt}else return"data"in L&&qt("WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),L;return L}function m(L){return L.generateMipmaps}function u(L){i.generateMipmap(L)}function v(L){return L.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?i.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function f(L,C,Y,mt,lt,vt=!1){if(L!==null){if(i[L]!==void 0)return i[L];qt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let wt;mt&&(wt=t.get("EXT_texture_norm16"),wt||qt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let nt=C;if(C===i.RED&&(Y===i.FLOAT&&(nt=i.R32F),Y===i.HALF_FLOAT&&(nt=i.R16F),Y===i.UNSIGNED_BYTE&&(nt=i.R8),Y===i.UNSIGNED_SHORT&&wt&&(nt=wt.R16_EXT),Y===i.SHORT&&wt&&(nt=wt.R16_SNORM_EXT)),C===i.RED_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.R8UI),Y===i.UNSIGNED_SHORT&&(nt=i.R16UI),Y===i.UNSIGNED_INT&&(nt=i.R32UI),Y===i.BYTE&&(nt=i.R8I),Y===i.SHORT&&(nt=i.R16I),Y===i.INT&&(nt=i.R32I)),C===i.RG&&(Y===i.FLOAT&&(nt=i.RG32F),Y===i.HALF_FLOAT&&(nt=i.RG16F),Y===i.UNSIGNED_BYTE&&(nt=i.RG8),Y===i.UNSIGNED_SHORT&&wt&&(nt=wt.RG16_EXT),Y===i.SHORT&&wt&&(nt=wt.RG16_SNORM_EXT)),C===i.RG_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RG8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RG16UI),Y===i.UNSIGNED_INT&&(nt=i.RG32UI),Y===i.BYTE&&(nt=i.RG8I),Y===i.SHORT&&(nt=i.RG16I),Y===i.INT&&(nt=i.RG32I)),C===i.RGB_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGB8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGB16UI),Y===i.UNSIGNED_INT&&(nt=i.RGB32UI),Y===i.BYTE&&(nt=i.RGB8I),Y===i.SHORT&&(nt=i.RGB16I),Y===i.INT&&(nt=i.RGB32I)),C===i.RGBA_INTEGER&&(Y===i.UNSIGNED_BYTE&&(nt=i.RGBA8UI),Y===i.UNSIGNED_SHORT&&(nt=i.RGBA16UI),Y===i.UNSIGNED_INT&&(nt=i.RGBA32UI),Y===i.BYTE&&(nt=i.RGBA8I),Y===i.SHORT&&(nt=i.RGBA16I),Y===i.INT&&(nt=i.RGBA32I)),C===i.RGB&&(Y===i.UNSIGNED_SHORT&&wt&&(nt=wt.RGB16_EXT),Y===i.SHORT&&wt&&(nt=wt.RGB16_SNORM_EXT),Y===i.UNSIGNED_INT_5_9_9_9_REV&&(nt=i.RGB9_E5),Y===i.UNSIGNED_INT_10F_11F_11F_REV&&(nt=i.R11F_G11F_B10F)),C===i.RGBA){let rt=vt?Ao:ce.getTransfer(lt);Y===i.FLOAT&&(nt=i.RGBA32F),Y===i.HALF_FLOAT&&(nt=i.RGBA16F),Y===i.UNSIGNED_BYTE&&(nt=rt===Me?i.SRGB8_ALPHA8:i.RGBA8),Y===i.UNSIGNED_SHORT&&wt&&(nt=wt.RGBA16_EXT),Y===i.SHORT&&wt&&(nt=wt.RGBA16_SNORM_EXT),Y===i.UNSIGNED_SHORT_4_4_4_4&&(nt=i.RGBA4),Y===i.UNSIGNED_SHORT_5_5_5_1&&(nt=i.RGB5_A1)}return(nt===i.R16F||nt===i.R32F||nt===i.RG16F||nt===i.RG32F||nt===i.RGBA16F||nt===i.RGBA32F)&&t.get("EXT_color_buffer_float"),nt}function T(L,C){let Y;return L?C===null||C===Je||C===Pr?Y=i.DEPTH24_STENCIL8:C===ze?Y=i.DEPTH32F_STENCIL8:C===ir&&(Y=i.DEPTH24_STENCIL8,qt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===Je||C===Pr?Y=i.DEPTH_COMPONENT24:C===ze?Y=i.DEPTH_COMPONENT32F:C===ir&&(Y=i.DEPTH_COMPONENT16),Y}function b(L,C){return m(L)===!0||L.isFramebufferTexture&&L.minFilter!==Ce&&L.minFilter!==_n?Math.log2(Math.max(C.width,C.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?C.mipmaps.length:1}function E(L){let C=new WeakRef(L);n.get(L).__ref=C,x.add(C),S.register(L,C,C)}function w(L){let C=n.get(L).__ref;C!==void 0&&(x.delete(C),S.unregister(C))}function A(L){I(L.target)}function R(L){N(L.target)}function I(L){L.removeEventListener("dispose",A),w(L),B(L),L.isVideoTexture&&h.delete(L),L.isHTMLTexture&&d.delete(L)}function N(L){L.removeEventListener("dispose",R),w(L),W(L)}function U(){for(let L of x){let C=L.deref();C!==void 0&&(C.isRenderTarget===!0?N(C):I(C))}x.clear(),d.clear()}function B(L){let C=n.get(L);if(C.__webglInit===void 0)return;let Y=L.source,mt=g.get(Y);if(mt){let lt=mt[C.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&F(L),Object.keys(mt).length===0&&g.delete(Y)}n.remove(L)}function F(L){let C=n.get(L);i.deleteTexture(C.__webglTexture);let Y=L.source,mt=g.get(Y);delete mt[C.__cacheKey],o.memory.textures--}function W(L){let C=n.get(L);C.__depthDisposeCallback&&C.__depthDisposeCallback();let Y=L.depthTexture;if(Y&&Y.renderTarget===L&&I(Y),L.isWebGLCubeRenderTarget)for(let lt=0;lt<6;lt++){if(Array.isArray(C.__webglFramebuffer[lt]))for(let vt=0;vt<C.__webglFramebuffer[lt].length;vt++)i.deleteFramebuffer(C.__webglFramebuffer[lt][vt]);else i.deleteFramebuffer(C.__webglFramebuffer[lt]);C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer[lt])}else{if(Array.isArray(C.__webglFramebuffer))for(let lt=0;lt<C.__webglFramebuffer.length;lt++)i.deleteFramebuffer(C.__webglFramebuffer[lt]);else i.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&i.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&i.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let lt=0;lt<C.__webglColorRenderbuffer.length;lt++)C.__webglColorRenderbuffer[lt]&&i.deleteRenderbuffer(C.__webglColorRenderbuffer[lt]);C.__webglDepthRenderbuffer&&i.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let mt=L.textures;for(let lt=0,vt=mt.length;lt<vt;lt++){let wt=n.get(mt[lt]);wt.__webglTexture&&(i.deleteTexture(wt.__webglTexture),o.memory.textures--),n.remove(mt[lt])}n.remove(L)}let z=0;function J(){z=0}function q(){return z}function G(L){z=L}function j(){let L=z;return L>=r.maxTextures&&qt("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+r.maxTextures),z+=1,L}function V(L){let C=[];return C.push(L.wrapS),C.push(L.wrapT),C.push(L.wrapR||0),C.push(L.magFilter),C.push(L.minFilter),C.push(L.anisotropy),C.push(L.internalFormat),C.push(L.format),C.push(L.type),C.push(L.generateMipmaps),C.push(L.mipmapsAutoUpdate),C.push(L.premultiplyAlpha),C.push(L.flipY),C.push(L.unpackAlignment),C.push(L.colorSpace),C.join()}function $(L,C){let Y=n.get(L);if(L.isVideoTexture&&Kt(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&Y.__version!==L.version){let mt=L.image;if(mt===null)qt("WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)qt("WebGLRenderer: Texture marked for update but image is incomplete");else{at(Y,L,C);return}}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,Y.__webglTexture,i.TEXTURE0+C)}function it(L,C){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){at(Y,L,C);return}else L.isExternalTexture&&(Y.__webglTexture=L.sourceTexture?L.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,Y.__webglTexture,i.TEXTURE0+C)}function ot(L,C){let Y=n.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&Y.__version!==L.version){at(Y,L,C);return}e.bindTexture(i.TEXTURE_3D,Y.__webglTexture,i.TEXTURE0+C)}function et(L,C){let Y=n.get(L);if(L.version>0&&Y.__version!==L.version){dt(Y,L,C);return}e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture,i.TEXTURE0+C)}let ht={[ms]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[Vc]:i.MIRRORED_REPEAT},At={[Ce]:i.NEAREST,[Rm]:i.NEAREST_MIPMAP_NEAREST,[sa]:i.NEAREST_MIPMAP_LINEAR,[_n]:i.LINEAR,[xl]:i.LINEAR_MIPMAP_NEAREST,[Ui]:i.LINEAR_MIPMAP_LINEAR},gt={[Nm]:i.NEVER,[gf]:i.ALWAYS,[Dm]:i.LESS,[pf]:i.LEQUAL,[Lm]:i.EQUAL,[mf]:i.GEQUAL,[Um]:i.GREATER,[Bm]:i.NOTEQUAL};function Ut(L,C){if(C.type===ze&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===_n||C.magFilter===xl||C.magFilter===sa||C.magFilter===Ui||C.minFilter===_n||C.minFilter===xl||C.minFilter===sa||C.minFilter===Ui)&&qt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(L,i.TEXTURE_WRAP_S,ht[C.wrapS]),i.texParameteri(L,i.TEXTURE_WRAP_T,ht[C.wrapT]),(L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY)&&i.texParameteri(L,i.TEXTURE_WRAP_R,ht[C.wrapR]),i.texParameteri(L,i.TEXTURE_MAG_FILTER,At[C.magFilter]),i.texParameteri(L,i.TEXTURE_MIN_FILTER,At[C.minFilter]),C.compareFunction&&(i.texParameteri(L,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(L,i.TEXTURE_COMPARE_FUNC,gt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===Ce||C.minFilter!==sa&&C.minFilter!==Ui||C.type===ze&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||n.get(C).__currentAnisotropy){let Y=t.get("EXT_texture_filter_anisotropic");i.texParameterf(L,Y.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,r.getMaxAnisotropy())),n.get(C).__currentAnisotropy=C.anisotropy}}}function Dt(L,C){let Y=!1;L.__webglInit===void 0&&(L.__webglInit=!0,C.addEventListener("dispose",A),E(C));let mt=C.source,lt=g.get(mt);lt===void 0&&(lt={},g.set(mt,lt));let vt=V(C);if(vt!==L.__cacheKey){lt[vt]===void 0&&(lt[vt]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,Y=!0),lt[vt].usedTimes++;let wt=lt[L.__cacheKey];wt!==void 0&&(lt[L.__cacheKey].usedTimes--,wt.usedTimes===0&&F(C)),L.__cacheKey=vt,L.__webglTexture=lt[vt].texture}return Y}function K(L,C,Y){return Math.floor(Math.floor(L/Y)/C)}function ct(L,C,Y,mt){let vt=L.updateRanges;if(vt.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,C.width,C.height,Y,mt,C.data);else{vt.sort((O,st)=>O.start-st.start);let wt=0;for(let O=1;O<vt.length;O++){let st=vt[wt],tt=vt[O],bt=st.start+st.count,_t=K(tt.start,C.width,4),St=K(st.start,C.width,4);tt.start<=bt+1&&_t===St&&K(tt.start+tt.count-1,C.width,4)===_t?st.count=Math.max(st.count,tt.start+tt.count-st.start):(++wt,vt[wt]=tt)}vt.length=wt+1;let nt=e.getParameter(i.UNPACK_ROW_LENGTH),rt=e.getParameter(i.UNPACK_SKIP_PIXELS),Mt=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,C.width);for(let O=0,st=vt.length;O<st;O++){let tt=vt[O],bt=Math.floor(tt.start/4),_t=Math.ceil(tt.count/4),St=bt%C.width,Gt=Math.floor(bt/C.width),re=_t,xt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,St),e.pixelStorei(i.UNPACK_SKIP_ROWS,Gt),e.texSubImage2D(i.TEXTURE_2D,0,St,Gt,re,xt,Y,mt,C.data)}L.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,nt),e.pixelStorei(i.UNPACK_SKIP_PIXELS,rt),e.pixelStorei(i.UNPACK_SKIP_ROWS,Mt)}}function at(L,C,Y){let mt=i.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(mt=i.TEXTURE_2D_ARRAY),C.isData3DTexture&&(mt=i.TEXTURE_3D);let lt=Dt(L,C),vt=C.source;e.bindTexture(mt,L.__webglTexture,i.TEXTURE0+Y);let wt=n.get(vt);if(vt.version!==wt.__version||lt===!0){if(e.activeTexture(i.TEXTURE0+Y),(typeof ImageBitmap<"u"&&C.image instanceof ImageBitmap)===!1){let xt=ce.getPrimaries(ce.workingColorSpace),Xt=C.colorSpace===Oi?null:ce.getPrimaries(C.colorSpace),ie=C.colorSpace===Oi||xt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ie)}e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment);let rt=M(C.image,!1,r.maxTextureSize);rt=Wt(C,rt);let Mt=s.convert(C.format,C.colorSpace),O=s.convert(C.type),st=f(C.internalFormat,Mt,O,C.normalized,C.colorSpace,C.isVideoTexture);Ut(mt,C);let tt,bt=C.mipmaps,_t=C.isVideoTexture!==!0,St=wt.__version===void 0||lt===!0,Gt=vt.dataReady,re=b(C,rt);if(C.isDepthTexture)st=T(C.format===Fi,C.type),St&&(_t?e.texStorage2D(i.TEXTURE_2D,1,st,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,st,rt.width,rt.height,0,Mt,O,null));else if(C.isDataTexture)if(bt.length>0){_t&&St&&e.texStorage2D(i.TEXTURE_2D,re,st,bt[0].width,bt[0].height);for(let xt=0,Xt=bt.length;xt<Xt;xt++)tt=bt[xt],_t?Gt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,tt.width,tt.height,Mt,O,tt.data):e.texImage2D(i.TEXTURE_2D,xt,st,tt.width,tt.height,0,Mt,O,tt.data);C.generateMipmaps=!1}else _t?(St&&e.texStorage2D(i.TEXTURE_2D,re,st,rt.width,rt.height),Gt&&ct(C,rt,Mt,O)):e.texImage2D(i.TEXTURE_2D,0,st,rt.width,rt.height,0,Mt,O,rt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){_t&&St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,st,bt[0].width,bt[0].height,rt.depth);for(let xt=0,Xt=bt.length;xt<Xt;xt++)if(tt=bt[xt],C.format!==Ze)if(Mt!==null)if(_t){if(Gt)if(C.layerUpdates.size>0){let ie=Ef(tt.width,tt.height,C.format,C.type);for(let Rt of C.layerUpdates){let we=tt.data.subarray(Rt*ie/tt.data.BYTES_PER_ELEMENT,(Rt+1)*ie/tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,Rt,tt.width,tt.height,1,Mt,we)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,tt.width,tt.height,rt.depth,Mt,tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,xt,st,tt.width,tt.height,rt.depth,0,tt.data,0,0);else qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else _t?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,xt,0,0,0,tt.width,tt.height,rt.depth,Mt,O,tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,xt,st,tt.width,tt.height,rt.depth,0,Mt,O,tt.data);C.layerUpdates.size>0&&C.clearLayerUpdates()}else{_t&&St&&e.texStorage2D(i.TEXTURE_2D,re,st,bt[0].width,bt[0].height);for(let xt=0,Xt=bt.length;xt<Xt;xt++)tt=bt[xt],C.format!==Ze?Mt!==null?_t?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,xt,0,0,tt.width,tt.height,Mt,tt.data):e.compressedTexImage2D(i.TEXTURE_2D,xt,st,tt.width,tt.height,0,tt.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):_t?Gt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,tt.width,tt.height,Mt,O,tt.data):e.texImage2D(i.TEXTURE_2D,xt,st,tt.width,tt.height,0,Mt,O,tt.data)}else if(C.isDataArrayTexture)if(_t){if(St&&e.texStorage3D(i.TEXTURE_2D_ARRAY,re,st,rt.width,rt.height,rt.depth),Gt)if(C.layerUpdates.size>0){let xt=Ef(rt.width,rt.height,C.format,C.type);for(let Xt of C.layerUpdates){let ie=rt.data.subarray(Xt*xt/rt.data.BYTES_PER_ELEMENT,(Xt+1)*xt/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,rt.width,rt.height,1,Mt,O,ie)}C.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Mt,O,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,st,rt.width,rt.height,rt.depth,0,Mt,O,rt.data);else if(C.isData3DTexture)_t?(St&&e.texStorage3D(i.TEXTURE_3D,re,st,rt.width,rt.height,rt.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Mt,O,rt.data)):e.texImage3D(i.TEXTURE_3D,0,st,rt.width,rt.height,rt.depth,0,Mt,O,rt.data);else if(C.isFramebufferTexture){if(St)if(_t)e.texStorage2D(i.TEXTURE_2D,re,st,rt.width,rt.height);else{let xt=rt.width,Xt=rt.height;for(let ie=0;ie<re;ie++)e.texImage2D(i.TEXTURE_2D,ie,st,xt,Xt,0,Mt,O,null),xt>>=1,Xt>>=1}}else if(C.isHTMLTexture){if("texElementImage2D"in i){let xt=i.canvas;if(xt.hasAttribute("layoutsubtree")||xt.setAttribute("layoutsubtree","true"),rt.parentNode!==xt){xt.appendChild(rt),d.add(C),xt.onpaint=Xt=>{let ie=Xt.changedElements;for(let Rt of d)ie.includes(Rt.image)&&(Rt.needsUpdate=!0)},xt.requestPaint();return}if(i.texElementImage2D.length===3)i.texElementImage2D(i.TEXTURE_2D,i.RGBA8,rt);else{let ie=i.RGBA,Rt=i.RGBA,we=i.UNSIGNED_BYTE;i.texElementImage2D(i.TEXTURE_2D,0,ie,Rt,we,rt)}i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(bt.length>0){if(_t&&St){let xt=$t(bt[0]);e.texStorage2D(i.TEXTURE_2D,re,st,xt.width,xt.height)}for(let xt=0,Xt=bt.length;xt<Xt;xt++)tt=bt[xt],_t?Gt&&e.texSubImage2D(i.TEXTURE_2D,xt,0,0,Mt,O,tt):e.texImage2D(i.TEXTURE_2D,xt,st,Mt,O,tt);C.generateMipmaps=!1}else if(_t){if(St){let xt=$t(rt);e.texStorage2D(i.TEXTURE_2D,re,st,xt.width,xt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Mt,O,rt)}else e.texImage2D(i.TEXTURE_2D,0,st,Mt,O,rt);m(C)&&C.mipmapsAutoUpdate===!0&&u(mt),wt.__version=vt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function dt(L,C,Y){if(C.image.length!==6)return;let mt=Dt(L,C),lt=C.source;e.bindTexture(i.TEXTURE_CUBE_MAP,L.__webglTexture,i.TEXTURE0+Y);let vt=n.get(lt);if(lt.version!==vt.__version||mt===!0){e.activeTexture(i.TEXTURE0+Y);let wt=ce.getPrimaries(ce.workingColorSpace),nt=C.colorSpace===Oi?null:ce.getPrimaries(C.colorSpace),rt=C.colorSpace===Oi||wt===nt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,C.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,C.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,rt);let Mt=C.isCompressedTexture||C.image[0].isCompressedTexture,O=C.image[0]&&C.image[0].isDataTexture,st=[];for(let Rt=0;Rt<6;Rt++)!Mt&&!O?st[Rt]=M(C.image[Rt],!0,r.maxCubemapSize):st[Rt]=O?C.image[Rt].image:C.image[Rt],st[Rt]=Wt(C,st[Rt]);let tt=st[0],bt=s.convert(C.format,C.colorSpace),_t=s.convert(C.type),St=f(C.internalFormat,bt,_t,C.normalized,C.colorSpace),Gt=C.isVideoTexture!==!0,re=vt.__version===void 0||mt===!0,xt=lt.dataReady,Xt=b(C,tt);Ut(i.TEXTURE_CUBE_MAP,C);let ie;if(C.isDepthTexture){if(St=T(C.format===Fi,C.type),re)if(Gt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,St,tt.width,tt.height);else for(let Rt=0;Rt<6;Rt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,tt.width,tt.height,0,bt,_t,null)}else if(Mt){Gt&&re&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,St,tt.width,tt.height);for(let Rt=0;Rt<6;Rt++){ie=st[Rt].mipmaps;for(let we=0;we<ie.length;we++){let je=ie[we];C.format!==Ze?bt!==null?Gt?xt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,we,0,0,je.width,je.height,bt,je.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,we,St,je.width,je.height,0,je.data):qt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,we,0,0,je.width,je.height,bt,_t,je.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,we,St,je.width,je.height,0,bt,_t,je.data)}}}else{if(ie=C.mipmaps,Gt&&re){ie.length>0&&Xt++;let Rt=$t(st[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,St,Rt.width,Rt.height)}for(let Rt=0;Rt<6;Rt++)if(O){Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,st[Rt].width,st[Rt].height,bt,_t,st[Rt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,st[Rt].width,st[Rt].height,0,bt,_t,st[Rt].data);for(let we=0;we<ie.length;we++){let Wi=ie[we].image[Rt].image;Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,we+1,0,0,Wi.width,Wi.height,bt,_t,Wi.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,we+1,St,Wi.width,Wi.height,0,bt,_t,Wi.data)}}else{Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,0,0,bt,_t,st[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,0,St,bt,_t,st[Rt]);for(let we=0;we<ie.length;we++){let je=ie[we];Gt?xt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,we+1,0,0,bt,_t,je.image[Rt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Rt,we+1,St,bt,_t,je.image[Rt])}}}m(C)&&C.mipmapsAutoUpdate===!0&&u(i.TEXTURE_CUBE_MAP),vt.__version=lt.version,C.onUpdate&&C.onUpdate(C)}L.__version=C.version}function pt(L,C,Y,mt,lt,vt){let wt=s.convert(Y.format,Y.colorSpace),nt=s.convert(Y.type),rt=f(Y.internalFormat,wt,nt,Y.normalized,Y.colorSpace),Mt=n.get(C),O=n.get(Y);if(O.__renderTarget=C,!Mt.__hasExternalTextures){let st=Math.max(1,C.width>>vt),tt=Math.max(1,C.height>>vt);lt===i.TEXTURE_3D||lt===i.TEXTURE_2D_ARRAY?e.texImage3D(lt,vt,rt,st,tt,C.depth,0,wt,nt,null):e.texImage2D(lt,vt,rt,st,tt,0,wt,nt,null)}e.bindFramebuffer(i.FRAMEBUFFER,L),ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,mt,lt,O.__webglTexture,0,Yt(C)):(lt===i.TEXTURE_2D||lt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,mt,lt,O.__webglTexture,vt),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ct(L,C,Y){if(i.bindRenderbuffer(i.RENDERBUFFER,L),C.depthBuffer){let mt=C.depthTexture,lt=mt&&mt.isDepthTexture?mt.type:null,vt=T(C.stencilBuffer,lt),wt=C.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;ft(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(C),vt,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(C),vt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,vt,C.width,C.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,L)}else{let mt=C.textures;for(let lt=0;lt<mt.length;lt++){let vt=mt[lt],wt=s.convert(vt.format,vt.colorSpace),nt=s.convert(vt.type),rt=f(vt.internalFormat,wt,nt,vt.normalized,vt.colorSpace);ft(C)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt(C),rt,C.width,C.height):Y?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt(C),rt,C.width,C.height):i.renderbufferStorage(i.RENDERBUFFER,rt,C.width,C.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(L,C,Y){let mt=C.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,L),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let lt=n.get(C.depthTexture);lt.__renderTarget=C;let vt=mt?C.depthTexture.image[0]:C.depthTexture.image;(!lt.__webglTexture||vt.width!==C.width||vt.height!==C.height)&&(vt.width=C.width,vt.height=C.height,C.depthTexture.needsUpdate=!0),mt?et(C.depthTexture,0):$(C.depthTexture,0);let wt=lt.__webglTexture,nt=Yt(C),rt=mt?i.TEXTURE_CUBE_MAP_POSITIVE_X+Y:i.TEXTURE_2D,Mt=C.depthTexture.format===Fi?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(C.depthTexture.format===Ni)ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,rt,wt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,rt,wt,0);else if(C.depthTexture.format===Fi)ft(C)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Mt,rt,wt,0,nt):i.framebufferTexture2D(i.FRAMEBUFFER,Mt,rt,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function zt(L){let C=n.get(L),Y=L.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==L.depthTexture){let mt=L.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),mt){let lt=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,mt.removeEventListener("dispose",lt)};mt.addEventListener("dispose",lt),C.__depthDisposeCallback=lt}C.__boundDepthTexture=mt}if(L.depthTexture&&!C.__autoAllocateDepthBuffer)if(Y)for(let mt=0;mt<6;mt++)yt(C.__webglFramebuffer[mt],L,mt);else L.texture.mipmaps.length>0?yt(C.__webglFramebuffer[0],L,0):yt(C.__webglFramebuffer,L,0);else if(Y){C.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[mt]),C.__webglDepthbuffer[mt]===void 0)C.__webglDepthbuffer[mt]=i.createRenderbuffer(),Ct(C.__webglDepthbuffer[mt],L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer[mt];i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}}else if(L.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=i.createRenderbuffer(),Ct(C.__webglDepthbuffer,L,!1);else{let lt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,vt=C.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,vt),i.framebufferRenderbuffer(i.FRAMEBUFFER,lt,i.RENDERBUFFER,vt)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Vt(L,C,Y){let mt=n.get(L);C!==void 0&&pt(mt.__webglFramebuffer,L,L.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),Y!==void 0&&zt(L)}function kt(L){let C=L.texture,Y=n.get(L),mt=n.get(C);L.addEventListener("dispose",R),E(L);let lt=L.textures,vt=L.isWebGLCubeRenderTarget===!0,wt=lt.length>1;if(wt||(mt.__webglTexture===void 0&&(mt.__webglTexture=i.createTexture()),mt.__version=C.version,o.memory.textures++),vt){Y.__webglFramebuffer=[];for(let nt=0;nt<6;nt++)if(C.mipmaps.length>0){Y.__webglFramebuffer[nt]=[];for(let rt=0;rt<C.mipmaps.length;rt++)Y.__webglFramebuffer[nt][rt]=i.createFramebuffer()}else Y.__webglFramebuffer[nt]=i.createFramebuffer()}else{if(C.mipmaps.length>0){Y.__webglFramebuffer=[];for(let nt=0;nt<C.mipmaps.length;nt++)Y.__webglFramebuffer[nt]=i.createFramebuffer()}else Y.__webglFramebuffer=i.createFramebuffer();if(wt)for(let nt=0,rt=lt.length;nt<rt;nt++){let Mt=n.get(lt[nt]);Mt.__webglTexture===void 0&&(Mt.__webglTexture=i.createTexture(),o.memory.textures++)}if(L.samples>0&&ft(L)===!1){Y.__webglMultisampledFramebuffer=i.createFramebuffer(),Y.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,Y.__webglMultisampledFramebuffer);for(let nt=0;nt<lt.length;nt++){let rt=lt[nt];Y.__webglColorRenderbuffer[nt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,Y.__webglColorRenderbuffer[nt]);let Mt=s.convert(rt.format,rt.colorSpace),O=s.convert(rt.type),st=f(rt.internalFormat,Mt,O,rt.normalized,rt.colorSpace,L.isXRRenderTarget===!0),tt=Yt(L);i.renderbufferStorageMultisample(i.RENDERBUFFER,tt,st,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+nt,i.RENDERBUFFER,Y.__webglColorRenderbuffer[nt])}i.bindRenderbuffer(i.RENDERBUFFER,null),L.depthBuffer&&(Y.__webglDepthRenderbuffer=i.createRenderbuffer(),Ct(Y.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(vt){e.bindTexture(i.TEXTURE_CUBE_MAP,mt.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,C);for(let nt=0;nt<6;nt++)if(C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)pt(Y.__webglFramebuffer[nt][rt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,rt);else pt(Y.__webglFramebuffer[nt],L,C,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0);m(C)?u(i.TEXTURE_CUBE_MAP):C.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let nt=0,rt=lt.length;nt<rt;nt++){let Mt=lt[nt],O=n.get(Mt),st=i.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(st=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(st,O.__webglTexture),Ut(st,Mt),pt(Y.__webglFramebuffer,L,Mt,i.COLOR_ATTACHMENT0+nt,st,0),m(Mt)&&u(st)}e.unbindTexture()}else{let nt=i.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(nt=L.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(nt,mt.__webglTexture),Ut(nt,C),C.mipmaps.length>0)for(let rt=0;rt<C.mipmaps.length;rt++)pt(Y.__webglFramebuffer[rt],L,C,i.COLOR_ATTACHMENT0,nt,rt);else pt(Y.__webglFramebuffer,L,C,i.COLOR_ATTACHMENT0,nt,0);m(C)?u(nt):C.mipmaps.length>0&&i.texParameteri(nt,i.TEXTURE_MAX_LEVEL,C.mipmaps.length-1),e.unbindTexture()}L.depthBuffer&&zt(L)}function H(L){let C=L.textures;for(let Y=0,mt=C.length;Y<mt;Y++){let lt=C[Y];if(m(lt)&&lt.mipmapsAutoUpdate===!0){let vt=v(L),wt=n.get(lt).__webglTexture;e.bindTexture(vt,wt),u(vt),e.unbindTexture()}}}let Qt=[];function Bt(L){if(L.samples>0){if(ft(L)===!1){let C=L.textures,Y=L.width,mt=L.height,lt=i.COLOR_BUFFER_BIT,vt=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(L),nt=C.length>1;if(nt)for(let Mt=0;Mt<C.length;Mt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Mt=0;Mt<C.length;Mt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(lt|=i.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(lt|=i.STENCIL_BUFFER_BIT)),nt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let O=n.get(C[Mt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,Y,mt,0,0,Y,mt,lt,i.NEAREST),c===!0&&(Qt.length=0,Qt.push(i.COLOR_ATTACHMENT0+Mt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Qt.push(vt),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Qt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),nt)for(let Mt=0;Mt<C.length;Mt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[Mt]);let O=n.get(C[Mt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Mt,i.TEXTURE_2D,O,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&c){let C=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[C])}}}function Yt(L){return Math.min(r.maxSamples,L.samples)}function ft(L){let C=n.get(L);return L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function Kt(L){let C=o.render.frame;h.get(L)!==C&&(h.set(L,C),L.update())}function Wt(L,C){let Y=L.colorSpace,mt=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||Y!==Eo&&Y!==Oi&&(ce.getTransfer(Y)===Me?(mt!==Ze||lt!==on)&&qt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Jt("WebGLTextures: Unsupported texture color space:",Y)),C}function $t(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(l.width=L.naturalWidth||L.width,l.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(l.width=L.displayWidth,l.height=L.displayHeight):(l.width=L.width,l.height=L.height),l}this.allocateTextureUnit=j,this.resetTextureUnits=J,this.getTextureUnits=q,this.setTextureUnits=G,this.setTexture2D=$,this.setTexture2DArray=it,this.setTexture3D=ot,this.setTextureCube=et,this.rebindTextures=Vt,this.setupRenderTarget=kt,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=Bt,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=ft,this.dispose=U}function _1(i,t){function e(n,r=Oi){let s,o=ce.getTransfer(r);if(n===on)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===yl)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===hf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ls)return i.BYTE;if(n===oa)return i.SHORT;if(n===ir)return i.UNSIGNED_SHORT;if(n===Bi)return i.INT;if(n===Je)return i.UNSIGNED_INT;if(n===ze)return i.FLOAT;if(n===ii)return i.HALF_FLOAT;if(n===ff)return i.ALPHA;if(n===df)return i.RGB;if(n===Ze)return i.RGBA;if(n===Ni)return i.DEPTH_COMPONENT;if(n===Fi)return i.DEPTH_STENCIL;if(n===Us)return i.RED;if(n===Nr)return i.RED_INTEGER;if(n===_i)return i.RG;if(n===rr)return i.RG_INTEGER;if(n===sr)return i.RGBA_INTEGER;if(n===aa||n===ca||n===la||n===ua)if(o===Me)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===aa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===aa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ca)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===la)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ua)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vl||n===Sl||n===Ml||n===bl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===vl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Sl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ml)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Tl||n===wl||n===El||n===Al||n===Rl||n===ha||n===Il)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Tl||n===wl)return o===Me?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===El)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(n===Al)return s.COMPRESSED_R11_EAC;if(n===Rl)return s.COMPRESSED_SIGNED_R11_EAC;if(n===ha)return s.COMPRESSED_RG11_EAC;if(n===Il)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Cl||n===Pl||n===Nl||n===Dl||n===Ll||n===Ul||n===Bl||n===Fl||n===Ol||n===zl||n===Vl||n===Hl||n===kl||n===Gl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Cl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Pl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Nl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Dl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ll)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ul)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Bl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Fl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ol)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Vl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===kl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Gl)return o===Me?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wl||n===Xl||n===ql)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Wl)return o===Me?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xl)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ql)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yl||n===Zl||n===fa||n===$l)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===Yl)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Zl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fa)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===$l)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Pr?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var y1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,v1=`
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

}`,Uf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new zo(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new gi({vertexShader:y1,fragmentShader:v1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new pe(new Zo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Bf=class extends mi{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",c=1,l=null,h=null,d=null,p=null,g=null,x=null,S=typeof XRWebGLBinding<"u",_=new Uf,y={},M=e.getContextAttributes(),m=null,u=null,v=[],f=[],T=new ut,b=null,E=null,w=new dn;w.viewport=new de;let A=new dn;A.viewport=new de;let R=[w,A],I=new dl,N=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=v[V];return $===void 0&&($=new vs,v[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=v[V];return $===void 0&&($=new vs,v[V]=$),$.getGripSpace()},this.getHand=function(V){let $=v[V];return $===void 0&&($=new vs,v[V]=$),$.getHandSpace()};function B(V){let $=f.indexOf(V.inputSource);if($===-1)return;let it=v[$];it!==void 0&&(it.update(V.inputSource,V.frame,l||o),it.dispatchEvent({type:V.type,data:V.inputSource}))}function F(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",F),r.removeEventListener("inputsourceschange",W);for(let V=0;V<v.length;V++){let $=f[V];$!==null&&(f[V]=null,v[V].disconnect($))}N=null,U=null,_.reset();for(let V in y)delete y[V];if(t.setRenderTarget(m),g=null,p=null,d=null,r=null,u=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(T.width,T.height,!1),E!==null){let V=E.camera;V.fov=E.fov,V.zoom=E.zoom,V.updateProjectionMatrix(),E=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,n.isPresenting===!0&&qt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){a=V,n.isPresenting===!0&&qt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return p!==null?p:g},this.getBinding=function(){return d===null&&S&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(m=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",F),r.addEventListener("inputsourceschange",W),M.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(T),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let it=null,ot=null,et=null;M.depth&&(et=M.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=M.stencil?Fi:Ni,ot=M.stencil?Pr:Je);let ht={colorFormat:e.RGBA8,depthFormat:et,scaleFactor:s};d=this.getBinding(),p=d.createProjectionLayer(ht),r.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),u=new Nn(p.textureWidth,p.textureHeight,{format:Ze,type:on,depthTexture:new Li(p.textureWidth,p.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:M.stencil,colorSpace:t.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}else{let it={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};g=new XRWebGLLayer(r,e,it),r.updateRenderState({baseLayer:g}),t.setPixelRatio(1),t.setSize(g.framebufferWidth,g.framebufferHeight,!1),u=new Nn(g.framebufferWidth,g.framebufferHeight,{format:Ze,type:on,colorSpace:t.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:g.ignoreDepthValues===!1,resolveStencilBuffer:g.ignoreDepthValues===!1,storeMultisampledDepthBuffer:g.ignoreDepthValues===!1,storeMultisampledStencilBuffer:g.ignoreDepthValues===!1})}u.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await r.requestReferenceSpace(a),j.setContext(r),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function W(V){for(let $=0;$<V.removed.length;$++){let it=V.removed[$],ot=f.indexOf(it);ot>=0&&(f[ot]=null,v[ot].disconnect(it))}for(let $=0;$<V.added.length;$++){let it=V.added[$],ot=f.indexOf(it);if(ot===-1){for(let ht=0;ht<v.length;ht++)if(ht>=f.length){f.push(it),ot=ht;break}else if(f[ht]===null){f[ht]=it,ot=ht;break}if(ot===-1)break}let et=v[ot];et&&et.connect(it)}}function z(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let $=V.near,it=V.far;_.texture!==null&&(_.depthNear>0&&($=_.depthNear),_.depthFar>0&&(it=_.depthFar)),I.near=A.near=w.near=$,I.far=A.far=w.far=it,(N!==I.near||U!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),N=I.near,U=I.far),I.layers.mask=V.layers.mask|6,w.layers.mask=I.layers.mask&-5,A.layers.mask=I.layers.mask&-3;let ot=V.parent,et=I.cameras;z(I,ot);for(let ht=0;ht<et.length;ht++)z(et[ht],ot);I.projectionMatrix.copy(w.projectionMatrix),I.projectionMatrixInverse.copy(w.projectionMatrixInverse),E===null&&V.isPerspectiveCamera&&(E={camera:V,fov:V.fov,zoom:V.zoom}),J(V,I,ot)};function J(V,$,it){it===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(it.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=_s*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(p===null&&g===null))return c},this.setFoveation=function(V){c=V,p!==null&&(p.fixedFoveation=V),g!==null&&g.fixedFoveation!==void 0&&(g.fixedFoveation=V)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(I)},this.getCameraTexture=function(V){return y[V]};let q=null;function G(V,$){if(h=$.getViewerPose(l||o),x=$,h!==null){let it=h.views;g!==null&&(t.setRenderTargetFramebuffer(u,g.framebuffer),t.setRenderTarget(u));let ot=!1;it.length!==I.cameras.length&&(I.cameras.length=0,ot=!0);for(let gt=0;gt<it.length;gt++){let Ut=it[gt],Dt=null;if(g!==null)Dt=g.getViewport(Ut);else{let ct=d.getViewSubImage(p,Ut);Dt=ct.viewport,gt===0&&(t.setRenderTargetTextures(u,ct.colorTexture,ct.depthStencilTexture),t.setRenderTarget(u))}let K=R[gt];K===void 0&&(K=new dn,K.layers.enable(gt),K.viewport=new de,R[gt]=K),K.matrix.fromArray(Ut.transform.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale),K.projectionMatrix.fromArray(Ut.projectionMatrix),K.projectionMatrixInverse.copy(K.projectionMatrix).invert(),K.viewport.set(Dt.x,Dt.y,Dt.width,Dt.height),gt===0&&(I.matrix.copy(K.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ot===!0&&I.cameras.push(K)}let et=r.enabledFeatures;if(et&&et.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){d=n.getBinding();let gt=d.getDepthInformation(it[0]);gt&&gt.isValid&&gt.texture&&_.init(gt,r.renderState)}if(et&&et.includes("camera-access")&&S){t.state.unbindTexture(),d=n.getBinding();for(let gt=0;gt<it.length;gt++){let Ut=it[gt].camera;if(Ut){let Dt=y[Ut];Dt||(Dt=new zo,y[Ut]=Dt);let K=d.getCameraImage(Ut);Dt.sourceTexture=K}}}}for(let it=0;it<v.length;it++){let ot=f[it],et=v[it];ot!==null&&et!==void 0&&et.update(ot,$,l||o)}q&&q(V,$),$.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:$}),x=null}let j=new y0;j.setAnimationLoop(G),this.setAnimationLoop=function(V){q=V},this.dispose=function(){}}},S1=new Nt,I0=new Zt;I0.set(-1,0,0,0,1,0,0,0,1);function M1(i,t){function e(_,y){_.matrixAutoUpdate===!0&&_.updateMatrix(),y.value.copy(_.matrix)}function n(_,y){y.color.getRGB(_.fogColor.value,bf(i)),y.isFog?(_.fogNear.value=y.near,_.fogFar.value=y.far):y.isFogExp2&&(_.fogDensity.value=y.density)}function r(_,y,M,m,u){y.isNodeMaterial?y.uniformsNeedUpdate=!1:y.isMeshBasicMaterial?s(_,y):y.isMeshLambertMaterial?(s(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshToonMaterial?(s(_,y),d(_,y)):y.isMeshPhongMaterial?(s(_,y),h(_,y),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)):y.isMeshStandardMaterial?(s(_,y),p(_,y),y.isMeshPhysicalMaterial&&g(_,y,u)):y.isMeshMatcapMaterial?(s(_,y),x(_,y)):y.isMeshDepthMaterial?s(_,y):y.isMeshDistanceMaterial?(s(_,y),S(_,y)):y.isMeshNormalMaterial?s(_,y):y.isLineBasicMaterial?(o(_,y),y.isLineDashedMaterial&&a(_,y)):y.isPointsMaterial?c(_,y,M,m):y.isSpriteMaterial?l(_,y):y.isShadowMaterial?(_.color.value.copy(y.color),_.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function s(_,y){_.opacity.value=y.opacity,y.color&&_.diffuse.value.copy(y.color),y.emissive&&_.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(_.map.value=y.map,e(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.bumpMap&&(_.bumpMap.value=y.bumpMap,e(y.bumpMap,_.bumpMapTransform),_.bumpScale.value=y.bumpScale,y.side===Ve&&(_.bumpScale.value*=-1)),y.normalMap&&(_.normalMap.value=y.normalMap,e(y.normalMap,_.normalMapTransform),_.normalScale.value.copy(y.normalScale),y.side===Ve&&_.normalScale.value.negate()),y.displacementMap&&(_.displacementMap.value=y.displacementMap,e(y.displacementMap,_.displacementMapTransform),_.displacementScale.value=y.displacementScale,_.displacementBias.value=y.displacementBias),y.emissiveMap&&(_.emissiveMap.value=y.emissiveMap,e(y.emissiveMap,_.emissiveMapTransform)),y.specularMap&&(_.specularMap.value=y.specularMap,e(y.specularMap,_.specularMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest);let M=t.get(y),m=M.envMap,u=M.envMapRotation;m&&(_.envMap.value=m,_.envMapRotation.value.setFromMatrix4(S1.makeRotationFromEuler(u)).transpose(),m.isCubeTexture&&m.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(I0),_.reflectivity.value=y.reflectivity,_.ior.value=y.ior,_.refractionRatio.value=y.refractionRatio),y.lightMap&&(_.lightMap.value=y.lightMap,_.lightMapIntensity.value=y.lightMapIntensity,e(y.lightMap,_.lightMapTransform)),y.aoMap&&(_.aoMap.value=y.aoMap,_.aoMapIntensity.value=y.aoMapIntensity,e(y.aoMap,_.aoMapTransform))}function o(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,y.map&&(_.map.value=y.map,e(y.map,_.mapTransform))}function a(_,y){_.dashSize.value=y.dashSize,_.totalSize.value=y.dashSize+y.gapSize,_.scale.value=y.scale}function c(_,y,M,m){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.size.value=y.size*M,_.scale.value=m*.5,y.map&&(_.map.value=y.map,e(y.map,_.uvTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function l(_,y){_.diffuse.value.copy(y.color),_.opacity.value=y.opacity,_.rotation.value=y.rotation,y.map&&(_.map.value=y.map,e(y.map,_.mapTransform)),y.alphaMap&&(_.alphaMap.value=y.alphaMap,e(y.alphaMap,_.alphaMapTransform)),y.alphaTest>0&&(_.alphaTest.value=y.alphaTest)}function h(_,y){_.specular.value.copy(y.specular),_.shininess.value=Math.max(y.shininess,1e-4)}function d(_,y){y.gradientMap&&(_.gradientMap.value=y.gradientMap)}function p(_,y){_.metalness.value=y.metalness,y.metalnessMap&&(_.metalnessMap.value=y.metalnessMap,e(y.metalnessMap,_.metalnessMapTransform)),_.roughness.value=y.roughness,y.roughnessMap&&(_.roughnessMap.value=y.roughnessMap,e(y.roughnessMap,_.roughnessMapTransform)),y.envMap&&(_.envMapIntensity.value=y.envMapIntensity)}function g(_,y,M){_.ior.value=y.ior,y.diffuseRoughness>0&&(_.diffuseRoughness.value=y.diffuseRoughness,y.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=y.diffuseRoughnessMap,e(y.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),y.sheen>0&&(_.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),_.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(_.sheenColorMap.value=y.sheenColorMap,e(y.sheenColorMap,_.sheenColorMapTransform)),y.sheenRoughnessMap&&(_.sheenRoughnessMap.value=y.sheenRoughnessMap,e(y.sheenRoughnessMap,_.sheenRoughnessMapTransform))),y.clearcoat>0&&(_.clearcoat.value=y.clearcoat,_.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(_.clearcoatMap.value=y.clearcoatMap,e(y.clearcoatMap,_.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,e(y.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(_.clearcoatNormalMap.value=y.clearcoatNormalMap,e(y.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Ve&&_.clearcoatNormalScale.value.negate())),y.dispersion>0&&(_.dispersion.value=y.dispersion),y.retroreflectivity>0&&(_.retroreflectivity.value=y.retroreflectivity),y.iridescence>0&&(_.iridescence.value=y.iridescence,_.iridescenceIOR.value=y.iridescenceIOR,_.iridescenceThicknessMinimum.value=y.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=y.iridescenceThicknessMaximum,y.iridescenceMap&&(_.iridescenceMap.value=y.iridescenceMap,e(y.iridescenceMap,_.iridescenceMapTransform)),y.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=y.iridescenceThicknessMap,e(y.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),y.transmission>0&&(_.transmission.value=y.transmission,_.transmissionSamplerMap.value=M.texture,_.transmissionSamplerSize.value.set(M.width,M.height),y.transmissionMap&&(_.transmissionMap.value=y.transmissionMap,e(y.transmissionMap,_.transmissionMapTransform)),_.thickness.value=y.thickness,y.thicknessMap&&(_.thicknessMap.value=y.thicknessMap,e(y.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=y.attenuationDistance,_.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(_.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(_.anisotropyMap.value=y.anisotropyMap,e(y.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=y.specularIntensity,_.specularColor.value.copy(y.specularColor),y.specularColorMap&&(_.specularColorMap.value=y.specularColorMap,e(y.specularColorMap,_.specularColorMapTransform)),y.specularIntensityMap&&(_.specularIntensityMap.value=y.specularIntensityMap,e(y.specularIntensityMap,_.specularIntensityMapTransform))}function x(_,y){y.matcap&&(_.matcap.value=y.matcap)}function S(_,y){let M=t.get(y).light;_.referencePosition.value.setFromMatrixPosition(M.matrixWorld),_.nearDistance.value=M.shadow.camera.near,_.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function b1(i,t,e,n){let r={},s={};function o(M,m){let u=m.program;n.uniformBlockBinding(M,u,r[M.id])}function a(M,m){let u=r[M.id];u===void 0&&(x(M),u=c(M),r[M.id]=u,M.addEventListener("dispose",_));let v=m.program;n.updateUBOMapping(M,v);let f=t.render.frame;s[M.id]!==f&&(l(M),s[M.id]=f)}function c(M){let m=i.createBuffer(),u=M.__size,v=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,u,v),i.bindBuffer(i.UNIFORM_BUFFER,null),m}function l(M){let m=r[M.id],u=M.uniforms,v=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,m);for(let f=0,T=u.length;f<T;f++){let b=u[f];if(Array.isArray(b))for(let E=0,w=b.length;E<w;E++)h(b[E],f,E,v);else h(b,f,0,v)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(M,m,u,v){if(p(M,m,u,v)===!0){let f=M.__offset,T=M.value;if(Array.isArray(T)){let b=0;for(let E=0;E<T.length;E++){let w=T[E],A=S(w,!0);d(w,M.__data,b),b+=A.storage/Float32Array.BYTES_PER_ELEMENT}}else d(T,M.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,f,M.__data)}}function d(M,m,u){typeof M=="number"||typeof M=="boolean"?m[u]=M:M.isMatrix3?(m[u]=M.elements[0],m[u+1]=M.elements[1],m[u+2]=M.elements[2],m[u+3]=0,m[u+4]=M.elements[3],m[u+5]=M.elements[4],m[u+6]=M.elements[5],m[u+7]=0,m[u+8]=M.elements[6],m[u+9]=M.elements[7],m[u+10]=M.elements[8],m[u+11]=0):ArrayBuffer.isView(M)?m.set(M.subarray(0,m.length-u),u):M.toArray(m,u)}function p(M,m,u,v){let f=M.value,T=m+"_"+u;if(Array.isArray(f)){v[T]===void 0&&(v[T]=[]);let b=v[T],E=!1;for(let w=0;w<f.length;w++)g(f[w],b,w)===!0&&(E=!0);return E}return g(f,v,T)}function g(M,m,u){if(m[u]===void 0)return typeof M=="number"||typeof M=="boolean"?m[u]=M:ArrayBuffer.isView(M)?m[u]=M.slice():m[u]=M.clone(),!0;{let v=m[u];if(typeof M=="number"||typeof M=="boolean"){if(v!==M)return m[u]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(v.equals(M)===!1)return v.copy(M),!0}}return!1}function x(M){let m=M.uniforms,u=0,v=16;for(let T=0,b=m.length;T<b;T++){let E=Array.isArray(m[T])?m[T]:[m[T]];for(let w=0,A=E.length;w<A;w++){let R=E[w],I=Array.isArray(R.value)?R.value:[R.value],N=Array.isArray(m[T])||Array.isArray(R.value),U=u;for(let F=0,W=I.length;F<W;F++){let z=I[F],J=S(z,N),q=u%v,G=q%J.boundary,j=q+G;u+=G,j!==0&&v-j<J.storage&&(u+=v-j),F===0&&(U=u),u+=J.storage}let B=R.type==="int"?Int32Array:R.type==="uint"?Uint32Array:Float32Array;R.__data=new B((u-U)/Float32Array.BYTES_PER_ELEMENT),R.__offset=U}}let f=u%v;return f>0&&(u+=v-f),M.__size=u,M.__cache={},this}function S(M,m){let u={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(u.boundary=4,u.storage=4):M.isVector2?(u.boundary=8,u.storage=8):M.isVector3||M.isColor?(u.boundary=16,u.storage=12):M.isVector4?(u.boundary=16,u.storage=16):M.isMatrix3?(u.boundary=16,u.storage=48):M.isMatrix4?(u.boundary=16,u.storage=64):M.isTexture?qt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(u.boundary=16,u.storage=M.byteLength):qt("WebGLRenderer: Unsupported uniform value type.",M),m===!0&&(u.boundary=16,u.storage=Math.ceil(u.storage/16)*16),u}function _(M){let m=M.target;m.removeEventListener("dispose",_),i.deleteBuffer(r[m.id]),delete r[m.id],delete s[m.id]}function y(){for(let M in r)i.deleteBuffer(r[M]);r={},s={}}return{bind:o,update:a,dispose:y}}var T1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),yi=null;function w1(){return yi===null&&(yi=new Pn(T1,16,16,_i,ii),yi.name="DFG_LUT",yi.minFilter=_n,yi.magFilter=_n,yi.wrapS=ei,yi.wrapT=ei,yi.generateMipmaps=!1,yi.needsUpdate=!0),yi}var Ql=class{constructor(t={}){let{canvas:e=Om(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:p=!1,outputBufferType:g=on}=t;this.isWebGLRenderer=!0;let x;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=n.getContextAttributes().alpha}else x=o;let S=g,_=new Set([sr,rr,Nr]),y=new Set([on,Je,ir,Pr,_l,yl]),M=new Uint32Array(4),m=new Int32Array(4),u={textures:[],min:[],max:[],resolution:[]},v=null,f=null,T=[],b=[],E=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=xi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let w=this,A=!1,R=null,I=null,N=null,U=null;this._outputColorSpace=xn;let B=0,F=0,W=null,z=-1,J=null,q=new de,G=new de,j=null,V=new ee(0),$=0,it=e.width,ot=e.height,et=1,ht=null,At=null,gt=new de(0,0,it,ot),Ut=new de(0,0,it,ot),Dt=!1,K=new Di,ct=new Lo,at=!1,dt=!1,pt=new Nt,Ct=new D,yt=new de,zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Vt=!1;function kt(){return W===null?et:1}let H=n;function Qt(P,k){return e.getContext(P,k)}let Bt,Yt,ft,Kt,Wt,$t,L,C,Y,mt,lt,vt,wt,nt,rt,Mt,O,st,tt,bt,_t,St,Gt;try{let P={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",ie,!1),e.addEventListener("webglcontextcreationerror",Rt,!1),H===null){let k="webgl2";if(H=Qt(k,P),H===null)throw Qt(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}re()}catch(P){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),Jt("WebGLRenderer: "+P.message),P}function re(){Bt=new BM(H),Bt.init(),_t=new _1(H,Bt),Yt=new wM(H,Bt,t,_t),ft=new g1(H,Bt),Yt.reversedDepthBuffer&&p&&ft.buffers.depth.setReversed(!0),I=H.createFramebuffer(),N=H.createFramebuffer(),U=H.createFramebuffer(),Kt=new zM(H),Wt=new n1,$t=new x1(H,Bt,ft,Wt,Yt,_t,Kt),L=new UM(w),C=new Hy(H),St=new bM(H,C),Y=new FM(H,C,Kt,St),mt=new HM(H,Y,C,St,Kt),st=new VM(H,Yt,$t),rt=new EM(Wt),lt=new e1(w,L,Bt,Yt,St,rt),vt=new M1(w,Wt),wt=new r1,nt=new u1(Bt),O=new MM(w,L,ft,mt,x,c),Mt=new m1(w,mt,Yt),Gt=new b1(H,Kt,Yt,ft),tt=new TM(H,Bt,Kt),bt=new OM(H,Bt,Kt),Kt.programs=lt.programs,w.capabilities=Yt,w.extensions=Bt,w.properties=Wt,w.renderLists=wt,w.shadowMap=Mt,w.state=ft,w.info=Kt}S!==on&&(E=new GM(S,e.width,e.height,a,r,s));let xt=new Bf(w,H);this.xr=xt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let P=Bt.get("WEBGL_lose_context");P&&P.loseContext()},this.forceContextRestore=function(){let P=Bt.get("WEBGL_lose_context");P&&P.restoreContext()},this.getPixelRatio=function(){return et},this.setPixelRatio=function(P){P!==void 0&&(et=P,this.setSize(it,ot,!1))},this.getSize=function(P){return P.set(it,ot)},this.setSize=function(P,k,Q=!0){if(xt.isPresenting){qt("WebGLRenderer: Can't change size while VR device is presenting.");return}it=P,ot=k,e.width=Math.floor(P*et),e.height=Math.floor(k*et),Q===!0&&(e.style.width=P+"px",e.style.height=k+"px"),E!==null&&E.setSize(e.width,e.height),this.setViewport(0,0,P,k)},this.getDrawingBufferSize=function(P){return P.set(it*et,ot*et).floor()},this.setDrawingBufferSize=function(P,k,Q){it=P,ot=k,et=Q,e.width=Math.floor(P*Q),e.height=Math.floor(k*Q),this.setViewport(0,0,P,k)},this.setEffects=function(P){if(S===on){Jt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(P){for(let k=0;k<P.length;k++)if(P[k].isOutputPass===!0){qt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}E.setEffects(P||[])},this.getCurrentViewport=function(P){return P.copy(q)},this.getViewport=function(P){return P.copy(gt)},this.setViewport=function(P,k,Q,X){P.isVector4?gt.set(P.x,P.y,P.z,P.w):gt.set(P,k,Q,X),ft.viewport(q.copy(gt).multiplyScalar(kt()).round())},this.getScissor=function(P){return P.copy(Ut)},this.setScissor=function(P,k,Q,X){P.isVector4?Ut.set(P.x,P.y,P.z,P.w):Ut.set(P,k,Q,X),ft.scissor(G.copy(Ut).multiplyScalar(kt()).round())},this.getScissorTest=function(){return Dt},this.setScissorTest=function(P){ft.setScissorTest(Dt=P)},this.setOpaqueSort=function(P){ht=P},this.setTransparentSort=function(P){At=P},this.getClearColor=function(P){return P.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(P=!0,k=!0,Q=!0){let X=0;if(P){let Z=!1;if(W!==null){let Et=W.texture.format;Z=_.has(Et)}if(Z){let Et=W.texture.type,Lt=y.has(Et),Tt=O.getClearColor(),Pt=O.getClearAlpha(),Ht=Tt.r,te=Tt.g,ue=Tt.b;Lt?(M[0]=Ht,M[1]=te,M[2]=ue,M[3]=Pt,H.clearBufferuiv(H.COLOR,0,M)):(m[0]=Ht,m[1]=te,m[2]=ue,m[3]=Pt,H.clearBufferiv(H.COLOR,0,m))}else X|=H.COLOR_BUFFER_BIT}k&&(X|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Q&&(X|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),X!==0&&H.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(P){P.setRenderer(this),R=P},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",ie,!1),e.removeEventListener("webglcontextcreationerror",Rt,!1),O.dispose(),wt.dispose(),nt.dispose(),$t.dispose(),Wt.dispose(),L.dispose(),mt.dispose(),Y.dispose(),St.dispose(),Gt.dispose(),lt.dispose(),xt.dispose(),xt.removeEventListener("sessionstart",ap),xt.removeEventListener("sessionend",cp),pr.stop()};function Xt(P){P.preventDefault(),_f("WebGLRenderer: Context Lost."),A=!0}function ie(){_f("WebGLRenderer: Context Restored."),A=!1;let P=Kt.autoReset,k=Mt.enabled,Q=Mt.autoUpdate,X=Mt.needsUpdate,Z=Mt.type;re(),Kt.autoReset=P,Mt.enabled=k,Mt.autoUpdate=Q,Mt.needsUpdate=X,Mt.type=Z}function Rt(P){Jt("WebGLRenderer: A WebGL context could not be created. Reason: ",P.statusMessage)}function we(P){let k=P.target;k.removeEventListener("dispose",we),je(k)}function je(P){Wi(P),Wt.remove(P)}function Wi(P){let k=Wt.get(P).programs;k!==void 0&&(k.forEach(function(Q){lt.releaseProgram(Q)}),P.isShaderMaterial&&lt.releaseShaderCache(P))}this.renderBufferDirect=function(P,k,Q,X,Z,Et){k===null&&(k=zt);let Lt=Z.isMesh&&Z.matrixWorld.determinantAffine()<0,Tt=e_(P,k,Q,X,Z);ft.setMaterial(X,Lt);let Pt=Q.index,Ht=1;if(X.wireframe===!0){if(Pt=Y.getWireframeAttribute(Q),Pt===void 0)return;Ht=2}let te=Q.drawRange,ue=Q.attributes.position,Ft=te.start*Ht,he=(te.start+te.count)*Ht;Et!==null&&(Ft=Math.max(Ft,Et.start*Ht),he=Math.min(he,(Et.start+Et.count)*Ht)),Pt!==null?(Ft=Math.max(Ft,0),he=Math.min(he,Pt.count)):ue!=null&&(Ft=Math.max(Ft,0),he=Math.min(he,ue.count));let Ge=he-Ft;if(Ge<0||Ge===1/0)return;St.setup(Z,X,Tt,Q,Pt);let Ie,Re=tt;if(Pt!==null&&(Ie=C.get(Pt),Re=bt,Re.setIndex(Ie)),Z.isMesh)X.wireframe===!0?(ft.setLineWidth(X.wireframeLinewidth*kt()),Re.setMode(H.LINES)):Re.setMode(H.TRIANGLES);else if(Z.isLine){let cn=X.linewidth;cn===void 0&&(cn=1),ft.setLineWidth(cn*kt()),Z.isLineSegments?Re.setMode(H.LINES):Z.isLineLoop?Re.setMode(H.LINE_LOOP):Re.setMode(H.LINE_STRIP)}else Z.isPoints?Re.setMode(H.POINTS):Z.isSprite&&Re.setMode(H.TRIANGLES);if(Z.isBatchedMesh)if(Bt.get("WEBGL_multi_draw"))Re.renderMultiDraw(Z._multiDrawStarts,Z._multiDrawCounts,Z._multiDrawCount);else{let cn=Z._multiDrawStarts,Ot=Z._multiDrawCounts,gn=Z._multiDrawCount,_e=Pt?C.get(Pt).bytesPerElement:1,mr=Wt.get(X).currentProgram.getUniforms();for(let ln=0;ln<gn;ln++)mr.setValue(H,"_gl_DrawID",ln),Re.render(cn[ln]/_e,Ot[ln])}else if(Z.isInstancedMesh)Re.renderInstances(Ft,Ge,Z.count);else if(Q.isInstancedBufferGeometry){let cn=Q._maxInstanceCount!==void 0?Q._maxInstanceCount:1/0,Ot=Math.min(Q.instanceCount,cn);Re.renderInstances(Ft,Ge,Ot)}else Re.render(Ft,Ge)};function op(P,k,Q,X){R!==null&&P.isNodeMaterial&&R.setObject(X,P),at===!0&&rt.setState(P,Q,!1),P.transparent===!0&&P.side===En&&P.forceSinglePass===!1?(P.side=Ve,P.needsUpdate=!0,uo(P,k,X),P.side=Ln,P.needsUpdate=!0,uo(P,k,X),P.side=En):uo(P,k,X)}this.compile=function(P,k,Q=null){Q===null&&(Q=P),R!==null&&R.renderStart(P,k,Q),f=nt.get(Q),f.init(k),b.push(f),Q.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),P!==Q&&P.traverseVisible(function(Z){Z.isLight&&Z.layers.test(k.layers)&&(f.pushLight(Z),Z.castShadow&&f.pushShadow(Z))}),f.setupLights(),R!==null&&R.updateLights(f.state.lightsArray),dt=this.localClippingEnabled,at=rt.init(this.clippingPlanes,dt),at===!0&&rt.setGlobalState(this.clippingPlanes,k),R!==null&&Mt.render(f.state.shadowsArray,Q,k);let X=new Set;return P.traverse(function(Z){if(!(Z.isMesh||Z.isPoints||Z.isLine||Z.isSprite))return;let Et=Z.material;if(Et)if(Array.isArray(Et))for(let Lt=0;Lt<Et.length;Lt++){let Tt=Et[Lt];op(Tt,Q,k,Z),X.add(Tt)}else op(Et,Q,k,Z),X.add(Et)}),f=b.pop(),R!==null&&R.renderEnd(),X},this.compileAsync=function(P,k,Q=null){let X=this.compile(P,k,Q);return new Promise(Z=>{function Et(){if(X.forEach(function(Lt){let Pt=Wt.get(Lt).currentProgram;(Pt===void 0||Pt.isReady())&&X.delete(Lt)}),X.size===0){Z(P);return}setTimeout(Et,10)}Bt.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ah=null;function jx(P){ah&&ah(P)}function ap(){pr.stop()}function cp(){pr.start()}let pr=new y0;pr.setAnimationLoop(jx),typeof self<"u"&&pr.setContext(self),this.setAnimationLoop=function(P){ah=P,xt.setAnimationLoop(P),P===null?pr.stop():pr.start()},xt.addEventListener("sessionstart",ap),xt.addEventListener("sessionend",cp),this.render=function(P,k){if(k!==void 0&&k.isCamera!==!0){Jt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(A===!0)return;R!==null&&R.renderStart(P,k);let Q=xt.enabled===!0&&xt.isPresenting===!0,X=E!==null&&(W===null||Q)&&E.begin(w,W);if(P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),xt.enabled===!0&&xt.isPresenting===!0&&(E===null||E.isCompositing()===!1)&&(xt.cameraAutoUpdate===!0&&xt.updateCamera(k),k=xt.getCamera()),P.isScene===!0&&P.onBeforeRender(w,P,k,W),f=nt.get(P,b.length),f.init(k),f.state.textureUnits=$t.getTextureUnits(),b.push(f),pt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?ct.setFromArrayCamera(k):K.setFromProjectionMatrix(pt,Hn,k.reversedDepth),dt=this.localClippingEnabled,at=rt.init(this.clippingPlanes,dt),v=wt.get(P,T.length),v.init(),T.push(v),this.info.render.frame++,xt.enabled===!0&&xt.isPresenting===!0){let Lt=w.xr.getDepthSensingMesh();Lt!==null&&ch(Lt,k,-1/0,w.sortObjects)}ch(P,k,0,w.sortObjects),v.finish(),R!==null&&R.updateLights(f.state.lightsArray),w.sortObjects===!0&&v.sort(ht,At),Vt=xt.enabled===!1||xt.isPresenting===!1||xt.hasDepthSensing()===!1,Vt&&O.addToRenderList(v,P),this.info.autoReset===!0&&this.info.reset(),at===!0&&rt.beginShadows();let Z=f.state.shadowsArray;if(Mt.render(Z,P,k),at===!0&&rt.endShadows(),(X&&E.hasRenderPass())===!1){let Lt=v.opaque,Tt=v.transmissive;if(f.setupLights(),k.isArrayCamera){let Pt=k.cameras;if(Tt.length>0)for(let Ht=0,te=Pt.length;Ht<te;Ht++){let ue=Pt[Ht];up(Lt,Tt,P,ue)}Vt&&O.render(P);for(let Ht=0,te=Pt.length;Ht<te;Ht++){let ue=Pt[Ht];lp(v,P,ue,ue.viewport)}}else Tt.length>0&&up(Lt,Tt,P,k),Vt&&O.render(P),lp(v,P,k)}W!==null&&F===0&&($t.updateMultisampleRenderTarget(W),$t.updateRenderTargetMipmap(W)),X&&E.end(w),P.isScene===!0&&P.onAfterRender(w,P,k),St.resetDefaultState(),z=-1,J=null,b.pop(),b.length>0?(f=b[b.length-1],$t.setTextureUnits(f.state.textureUnits),at===!0&&rt.setGlobalState(w.clippingPlanes,f.state.camera)):f=null,T.pop(),T.length>0?v=T[T.length-1]:v=null,R!==null&&R.renderEnd()};function ch(P,k,Q,X){if(P.visible===!1)return;if(P.layers.test(k.layers)){if(P.isGroup)Q=P.renderOrder;else if(P.isLOD)P.autoUpdate===!0&&P.update(k);else if(P.isLight)f.pushLight(P),P.castShadow&&f.pushShadow(P);else if(P.isSprite){let Lt=k.isArrayCamera?ct:K;if(!P.frustumCulled||P.intersectsFrustum(Lt)){X&&yt.setFromMatrixPosition(P.matrixWorld).applyMatrix4(pt);let Tt=mt.update(P),Pt=P.material;Pt.visible&&v.push(P,Tt,Pt,Q,yt.z,null,k)}}else if(P.isMesh||P.isLine||P.isPoints){let Lt=k.isArrayCamera?ct:K;if(!P.frustumCulled||P.intersectsFrustum(Lt)){let Tt=mt.update(P),Pt=P.material;if(X&&(P.boundingSphere!==void 0?(P.boundingSphere===null&&P.computeBoundingSphere(),yt.copy(P.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),yt.copy(Tt.boundingSphere.center)),yt.applyMatrix4(P.matrixWorld).applyMatrix4(pt)),Array.isArray(Pt)){let Ht=Tt.groups;for(let te=0,ue=Ht.length;te<ue;te++){let Ft=Ht[te],he=Pt[Ft.materialIndex];he&&he.visible&&v.push(P,Tt,he,Q,yt.z,Ft,k)}}else Pt.visible&&v.push(P,Tt,Pt,Q,yt.z,null,k)}}}let Et=P.children;for(let Lt=0,Tt=Et.length;Lt<Tt;Lt++)ch(Et[Lt],k,Q,X)}function lp(P,k,Q,X){let{opaque:Z,transmissive:Et,transparent:Lt}=P;f.setupLightsView(Q),at===!0&&rt.setGlobalState(w.clippingPlanes,Q),X&&ft.viewport(q.copy(X)),Z.length>0&&ja(Z,k,Q),Et.length>0&&ja(Et,k,Q),Lt.length>0&&ja(Lt,k,Q),ft.buffers.depth.setTest(!0),ft.buffers.depth.setMask(!0),ft.buffers.color.setMask(!0),ft.setPolygonOffset(!1)}function up(P,k,Q,X){if((Q.isScene===!0?Q.overrideMaterial:null)!==null)return;if(f.state.transmissionRenderTarget[X.id]===void 0){let Ft=Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float");f.state.transmissionRenderTarget[X.id]=new Nn(1,1,{generateMipmaps:!0,type:Ft?ii:on,minFilter:Ui,samples:Math.max(4,Yt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ce.workingColorSpace})}let Et=f.state.transmissionRenderTarget[X.id],Lt=X.viewport||q;Et.setSize(Lt.z*w.transmissionResolutionScale,Lt.w*w.transmissionResolutionScale);let Tt=w.getRenderTarget(),Pt=w.getActiveCubeFace(),Ht=w.getActiveMipmapLevel();w.setRenderTarget(Et),w.getClearColor(V),$=w.getClearAlpha(),$<1&&w.setClearColor(16777215,.5),w.clear(),Vt&&O.render(Q);let te=w.toneMapping;w.toneMapping=xi;let ue=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),at===!0&&rt.setGlobalState(w.clippingPlanes,X),ja(P,Q,X),$t.updateMultisampleRenderTarget(Et),$t.updateRenderTargetMipmap(Et),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let he=0,Ge=k.length;he<Ge;he++){let Ie=k[he],{object:Re,geometry:cn,material:Ot,group:gn}=Ie;if(Ot.side===En&&Re.layers.test(X.layers)){let _e=Ot.side;Ot.side=Ve,Ot.needsUpdate=!0,hp(Re,Q,X,cn,Ot,gn),Ot.side=_e,Ot.needsUpdate=!0,Ft=!0}}Ft===!0&&($t.updateMultisampleRenderTarget(Et),$t.updateRenderTargetMipmap(Et))}w.setRenderTarget(Tt,Pt,Ht),w.setClearColor(V,$),ue!==void 0&&(X.viewport=ue),w.toneMapping=te}function ja(P,k,Q){let X=k.isScene===!0?k.overrideMaterial:null;for(let Z=0,Et=P.length;Z<Et;Z++){let Lt=P[Z],{object:Tt,geometry:Pt,group:Ht}=Lt,te=Lt.material;te.allowOverride===!0&&X!==null&&(te=X),Tt.layers.test(Q.layers)&&hp(Tt,k,Q,Pt,te,Ht)}}function hp(P,k,Q,X,Z,Et){R!==null&&Z.isNodeMaterial&&R.setObject(P,Z),P.onBeforeRender(w,k,Q,X,Z,Et),P.modelViewMatrix.multiplyMatrices(Q.matrixWorldInverse,P.matrixWorld),P.normalMatrix.getNormalMatrix(P.modelViewMatrix),Z.onBeforeRender(w,k,Q,X,P,Et),Z.transparent===!0&&Z.side===En&&Z.forceSinglePass===!1?(Z.side=Ve,Z.needsUpdate=!0,w.renderBufferDirect(Q,k,X,Z,P,Et),Z.side=Ln,Z.needsUpdate=!0,w.renderBufferDirect(Q,k,X,Z,P,Et),Z.side=En):w.renderBufferDirect(Q,k,X,Z,P,Et),P.onAfterRender(w,k,Q,X,Z,Et)}function fp(P){let k=0;for(let Q of P)Q.texture!==null&&k++;return k}function uo(P,k,Q){k.isScene!==!0&&(k=zt);let X=Wt.get(P),Z=f.state.lights,Et=f.state.shadowsArray,Lt=Z.state.version,Tt=lt.getParameters(P,Z.state,Et,k,Q,f.state.lightProbeGridArray),Pt=lt.getProgramCacheKey(Tt),Ht=X.programs;X.environment=P.isMeshStandardMaterial||P.isMeshLambertMaterial||P.isMeshPhongMaterial?k.environment:null,X.fog=k.fog;let te=P.isMeshStandardMaterial||P.isMeshLambertMaterial&&!P.envMap||P.isMeshPhongMaterial&&!P.envMap;X.envMap=L.get(P.envMap||X.environment,te),X.envMapRotation=X.environment!==null&&P.envMap===null?k.environmentRotation:P.envMapRotation,Ht===void 0&&(P.addEventListener("dispose",we),Ht=new Map,X.programs=Ht,X.programVariants=new Map);let ue=Ht.get(Pt);if(ue!==void 0){if(X.currentProgram===ue&&X.lightsStateVersion===Lt)return pp(P,Tt),ue}else Tt.uniforms=lt.getUniforms(P),R!==null&&P.isNodeMaterial&&R.build(P,Q,Tt),P.onBeforeCompile(Tt,w),ue=lt.acquireProgram(Tt,Pt),Ht.set(Pt,ue),X.uniforms=Tt.uniforms;let Ft=X.uniforms;return(!P.isShaderMaterial&&!P.isRawShaderMaterial||P.clipping===!0)&&(Ft.clippingPlanes=rt.uniform),pp(P,Tt),X.needsLights=i_(P),X.lightsStateVersion=Lt,X.needsLights&&(Ft.ambientLightColor.value=Z.state.ambient,Ft.lightProbe.value=Z.state.probe,Ft.sunLights.value=Z.state.sun,Ft.sunLightShadows.value=Z.state.sunShadow,Ft.directionalLights.value=Z.state.directional,Ft.directionalLightShadows.value=Z.state.directionalShadow,Ft.spotLights.value=Z.state.spot,Ft.spotLightShadows.value=Z.state.spotShadow,Ft.rectAreaLights.value=Z.state.rectArea,Ft.ltc_1.value=Z.state.rectAreaLTC1,Ft.ltc_2.value=Z.state.rectAreaLTC2,Ft.pointLights.value=Z.state.point,Ft.pointLightShadows.value=Z.state.pointShadow,Ft.hemisphereLights.value=Z.state.hemi,Ft.sunShadowMatrix.value=Z.state.sunShadowMatrix,Ft.sunShadowCascade.value=Z.state.sunShadowCascade,Ft.directionalShadowMatrix.value=Z.state.directionalShadowMatrix,Ft.spotLightMatrix.value=Z.state.spotLightMatrix,Ft.spotLightMap.value=Z.state.spotLightMap,Ft.pointShadowMatrix.value=Z.state.pointShadowMatrix),X.numLightProbeGrids=fp(f.state.lightProbeGridArray),X.currentProgram=ue,X.uniformsList=null,ue}function t_(P,k,Q,X,Z){let Et=Wt.get(P),Lt=Et.currentProgram.id+","+X+","+Z,Tt=Et.programVariants.get(Lt);return Tt===void 0?(Tt=uo(P,k,Q),Et.programVariants.set(Lt,Tt)):(Et.currentProgram=Tt,Et.uniformsList=null,Et.outputColorSpace=X,Et.toneMapping=Z),Tt}function dp(P){if(P.uniformsList===null){let k=P.currentProgram.getUniforms();P.uniformsList=Bs.seqWithValue(k.seq,P.uniforms)}return P.uniformsList}function pp(P,k){let Q=Wt.get(P);Q.outputColorSpace=k.outputColorSpace,Q.batching=k.batching,Q.batchingColor=k.batchingColor,Q.instancing=k.instancing,Q.instancingColor=k.instancingColor,Q.instancingMorph=k.instancingMorph,Q.skinning=k.skinning,Q.morphTargets=k.morphTargets,Q.morphNormals=k.morphNormals,Q.morphColors=k.morphColors,Q.morphTargetsCount=k.morphTargetsCount,Q.numClippingPlanes=k.numClippingPlanes,Q.numIntersection=k.numClipIntersection,Q.vertexAlphas=k.vertexAlphas,Q.vertexTangents=k.vertexTangents,Q.toneMapping=k.toneMapping}function e_(P,k,Q,X,Z){k.isScene!==!0&&(k=zt),$t.resetTextureUnits();let Et=k.fog,Lt=X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial?k.environment:null,Tt=W===null?w.outputColorSpace:W.isXRRenderTarget===!0?W.texture.colorSpace:ce.workingColorSpace,Pt=X.isMeshStandardMaterial||X.isMeshLambertMaterial&&!X.envMap||X.isMeshPhongMaterial&&!X.envMap,Ht=L.get(X.envMap||Lt,Pt),te=X.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,ue=!!Q.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ft=!!Q.morphAttributes.position,he=!!Q.morphAttributes.normal,Ge=!!Q.morphAttributes.color,Ie=xi;X.toneMapped&&(W===null||W.isXRRenderTarget===!0)&&(Ie=w.toneMapping);let Re=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,cn=Re!==void 0?Re.length:0,Ot=Wt.get(X),gn=f.state.lights;if(at===!0&&(dt===!0||P!==J)){let Be=P===J&&X.id===z;rt.setState(X,P,Be)}let _e=!1,mr=!1;X.version===Ot.__version?Ot.needsLights&&Ot.lightsStateVersion!==gn.state.version||Z.isBatchedMesh&&Ot.batching===!1||!Z.isBatchedMesh&&Ot.batching===!0||Z.isBatchedMesh&&Ot.batchingColor===!0&&Z._colorsTexture===null||Z.isBatchedMesh&&Ot.batchingColor===!1&&Z._colorsTexture!==null||Z.isInstancedMesh&&Ot.instancing===!1||!Z.isInstancedMesh&&Ot.instancing===!0||Z.isSkinnedMesh&&Ot.skinning===!1||!Z.isSkinnedMesh&&Ot.skinning===!0||Z.isInstancedMesh&&Ot.instancingColor===!0&&Z.instanceColor===null||Z.isInstancedMesh&&Ot.instancingColor===!1&&Z.instanceColor!==null||Z.isInstancedMesh&&Ot.instancingMorph===!0&&Z.morphTexture===null||Z.isInstancedMesh&&Ot.instancingMorph===!1&&Z.morphTexture!==null||Ot.envMap!==Ht||X.fog===!0&&Ot.fog!==Et||Ot.numClippingPlanes!==void 0&&(Ot.numClippingPlanes!==rt.numPlanes||Ot.numIntersection!==rt.numIntersection)||Ot.vertexAlphas!==te||Ot.vertexTangents!==ue||Ot.morphTargets!==Ft||Ot.morphNormals!==he||Ot.morphColors!==Ge||Ot.morphTargetsCount!==cn||Ot.numLightProbeGrids!==fp(f.state.lightProbeGridArray)?_e=!0:(Ot.outputColorSpace!==Tt||Ot.toneMapping!==Ie)&&(mr=!0):(_e=!0,Ot.__version=X.version);let ln=Ot.currentProgram;(_e===!0||mr===!0)&&(ln=mr===!0?t_(X,k,Z,Tt,Ie):uo(X,k,Z),R&&X.isNodeMaterial&&R.onUpdateProgram(X,ln,Ot));let tc=!1,Xi=!1,gr=!1,ge=ln.getUniforms(),sn=Ot.uniforms;if(ft.useProgram(ln.program)&&(tc=!0,Xi=!0,gr=!0),X.id!==z&&(z=X.id,Xi=!0),tc||J!==P){ft.buffers.depth.getReversed()&&P.reversedDepth!==!0&&(P._reversedDepth=!0,P.updateProjectionMatrix()),ge.setValue(H,"projectionMatrix",P.projectionMatrix),ge.setValue(H,"viewMatrix",P.matrixWorldInverse);let tn=ge.map.cameraPosition;tn!==void 0&&tn.setValue(H,Ct.setFromMatrixPosition(P.matrixWorld)),Yt.logarithmicDepthBuffer&&ge.setValue(H,"logDepthBufFC",2/(Math.log(P.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ge.setValue(H,"isOrthographic",P.isOrthographicCamera===!0),J!==P&&(J=P,Xi=!0,gr=!0)}if(Ot.needsLights&&(gn.state.sunShadowMap.length>0&&ge.setValue(H,"sunShadowMap",gn.state.sunShadowMap,$t),gn.state.directionalShadowMap.length>0&&ge.setValue(H,"directionalShadowMap",gn.state.directionalShadowMap,$t),gn.state.spotShadowMap.length>0&&ge.setValue(H,"spotShadowMap",gn.state.spotShadowMap,$t),gn.state.pointShadowMap.length>0&&ge.setValue(H,"pointShadowMap",gn.state.pointShadowMap,$t)),Z.isSkinnedMesh){ge.setOptional(H,Z,"bindMatrix"),ge.setOptional(H,Z,"bindMatrixInverse");let Be=Z.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ge.setValue(H,"boneTexture",Be.boneTexture,$t))}Z.isBatchedMesh&&(ge.setOptional(H,Z,"batchingTexture"),ge.setValue(H,"batchingTexture",Z._matricesTexture,$t),ge.setOptional(H,Z,"batchingIdTexture"),ge.setValue(H,"batchingIdTexture",Z._indirectTexture,$t),ge.setOptional(H,Z,"batchingColorTexture"),Z._colorsTexture!==null&&ge.setValue(H,"batchingColorTexture",Z._colorsTexture,$t));let Kn=Q.morphAttributes;if((Kn.position!==void 0||Kn.normal!==void 0||Kn.color!==void 0)&&st.update(Z,Q,ln),(Xi||Ot.receiveShadow!==Z.receiveShadow)&&(Ot.receiveShadow=Z.receiveShadow,ge.setValue(H,"receiveShadow",Z.receiveShadow)),(X.isMeshStandardMaterial||X.isMeshLambertMaterial||X.isMeshPhongMaterial)&&X.envMap===null&&k.environment!==null&&(sn.envMapIntensity.value=k.environmentIntensity),sn.dfgLUT!==void 0&&(sn.dfgLUT.value=w1()),Xi){if(ge.setValue(H,"toneMappingExposure",w.toneMappingExposure),Ot.needsLights&&n_(sn,gr),Et&&X.fog===!0&&vt.refreshFogUniforms(sn,Et),vt.refreshMaterialUniforms(sn,X,et,ot,f.state.transmissionRenderTarget[P.id]),Ot.needsLights&&Ot.numLightProbeGrids>0){let Be=u,tn=0;for(let wi of f.state.lightProbeGridArray)wi.texture!==null&&(Be.textures[tn]=wi.texture,Be.min[tn]=wi.boundingBox.min,Be.max[tn]=wi.boundingBox.max,Be.resolution[tn]=wi.resolution,tn++);for(let wi in Be)Be[wi].length=tn;sn.probesSH.value=Be.textures,sn.probesMin.value=Be.min,sn.probesMax.value=Be.max,sn.probesResolution.value=Be.resolution}Bs.upload(H,dp(Ot),sn,$t)}if(X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(Bs.upload(H,dp(Ot),sn,$t),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ge.setValue(H,"center",Z.center),ge.setValue(H,"modelViewMatrix",Z.modelViewMatrix),ge.setValue(H,"normalMatrix",Z.normalMatrix),ge.setValue(H,"modelMatrix",Z.matrixWorld),X.uniformsGroups!==void 0){let Be=X.uniformsGroups;for(let tn=0,wi=Be.length;tn<wi;tn++){let gp=Be[tn];Gt.update(gp,ln),Gt.bind(gp,ln)}}return ln}function n_(P,k){P.ambientLightColor.needsUpdate=k,P.lightProbe.needsUpdate=k,P.sunLights.needsUpdate=k,P.sunLightShadows.needsUpdate=k,P.directionalLights.needsUpdate=k,P.directionalLightShadows.needsUpdate=k,P.pointLights.needsUpdate=k,P.pointLightShadows.needsUpdate=k,P.spotLights.needsUpdate=k,P.spotLightShadows.needsUpdate=k,P.rectAreaLights.needsUpdate=k,P.hemisphereLights.needsUpdate=k}function i_(P){return P.isMeshLambertMaterial||P.isMeshToonMaterial||P.isMeshPhongMaterial||P.isMeshStandardMaterial||P.isShadowMaterial||P.isShaderMaterial&&P.lights===!0}this.getActiveCubeFace=function(){return B},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return W},this.setRenderTargetTextures=function(P,k,Q){let X=Wt.get(P);X.__autoAllocateDepthBuffer=P.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),Wt.get(P.texture).__webglTexture=k,Wt.get(P.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:Q,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(P,k){let Q=Wt.get(P);Q.__webglFramebuffer=k,Q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(P,k=0,Q=0){W=P,B=k,F=Q;let X=null,Z=!1,Et=!1;if(P){let Tt=Wt.get(P);if(Tt.__useDefaultFramebuffer!==void 0){ft.bindFramebuffer(H.FRAMEBUFFER,Tt.__webglFramebuffer),q.copy(P.viewport),G.copy(P.scissor),j=P.scissorTest,ft.viewport(q),ft.scissor(G),ft.setScissorTest(j),z=-1;return}else if(Tt.__webglFramebuffer===void 0)$t.setupRenderTarget(P);else if(Tt.__hasExternalTextures)$t.rebindTextures(P,Wt.get(P.texture).__webglTexture,Wt.get(P.depthTexture).__webglTexture);else if(P.depthBuffer){let te=P.depthTexture;if(Tt.__boundDepthTexture!==te){if(te!==null&&Wt.has(te)&&(P.width!==te.image.width||P.height!==te.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");$t.setupDepthRenderbuffer(P)}}let Pt=P.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(Et=!0);let Ht=Wt.get(P).__webglFramebuffer;P.isWebGLCubeRenderTarget?(Array.isArray(Ht[k])?X=Ht[k][Q]:X=Ht[k],Z=!0):P.samples>0&&$t.useMultisampledRTT(P)===!1?X=Wt.get(P).__webglMultisampledFramebuffer:Array.isArray(Ht)?X=Ht[Q]:X=Ht,q.copy(P.viewport),G.copy(P.scissor),j=P.scissorTest}else q.copy(gt).multiplyScalar(et).floor(),G.copy(Ut).multiplyScalar(et).floor(),j=Dt;if(Q!==0&&(X=I),ft.bindFramebuffer(H.FRAMEBUFFER,X)&&ft.drawBuffers(P,X),ft.viewport(q),ft.scissor(G),ft.setScissorTest(j),Z){let Tt=Wt.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Tt.__webglTexture,Q)}else if(Et){let Tt=k;for(let Pt=0;Pt<P.textures.length;Pt++){let Ht=Wt.get(P.textures[Pt]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Pt,Ht.__webglTexture,Q,Tt)}}else if(P!==null&&Q!==0){let Tt=Wt.get(P.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Tt.__webglTexture,Q)}z=-1};function mp(P){let k=Wt.get(P);return(k.__readFormat!==P.format||k.__readType!==P.type)&&(k.__readFormat=P.format,k.__readType=P.type,k.__formatReadable=Yt.textureFormatReadable(P.format),k.__typeReadable=Yt.textureTypeReadable(P.type)),k}this.readRenderTargetPixels=function(P,k,Q,X,Z,Et,Lt,Tt=0){if(!(P&&P.isWebGLRenderTarget)){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Pt=Pt[Lt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt){ft.bindFramebuffer(H.FRAMEBUFFER,Pt);try{let Ht=P.textures[Tt],te=Ht.format,ue=Ht.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let Ft=mp(Ht);if(Ft.__formatReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ft.__typeReadable===!1){Jt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=P.width-X&&Q>=0&&Q<=P.height-Z&&H.readPixels(k,Q,X,Z,_t.convert(te),_t.convert(ue),Et)}finally{let Ht=W!==null?Wt.get(W).__webglFramebuffer:null;ft.bindFramebuffer(H.FRAMEBUFFER,Ht)}}},this.readRenderTargetPixelsAsync=async function(P,k,Q,X,Z,Et,Lt,Tt=0){if(!(P&&P.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=Wt.get(P).__webglFramebuffer;if(P.isWebGLCubeRenderTarget&&Lt!==void 0&&(Pt=Pt[Lt],Array.isArray(Pt)&&(Pt=Pt[0])),Pt)if(k>=0&&k<=P.width-X&&Q>=0&&Q<=P.height-Z){ft.bindFramebuffer(H.FRAMEBUFFER,Pt);let Ht=P.textures[Tt],te=Ht.format,ue=Ht.type;P.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+Tt);let Ft=mp(Ht);if(Ft.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ft.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let he=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,he),H.bufferData(H.PIXEL_PACK_BUFFER,Et.byteLength,H.STREAM_READ),H.readPixels(k,Q,X,Z,_t.convert(te),_t.convert(ue),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);let Ge=W!==null?Wt.get(W).__webglFramebuffer:null;ft.bindFramebuffer(H.FRAMEBUFFER,Ge);let Ie=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Vm(H,Ie,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,he),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,Et),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(he),H.deleteSync(Ie),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(P,k=null,Q=0){let X=Math.pow(2,-Q),Z=Math.floor(P.image.width*X),Et=Math.floor(P.image.height*X),Lt=k!==null?k.x:0,Tt=k!==null?k.y:0;$t.setTexture2D(P,0),H.copyTexSubImage2D(H.TEXTURE_2D,Q,0,0,Lt,Tt,Z,Et),ft.unbindTexture()},this.copyTextureToTexture=function(P,k,Q=null,X=null,Z=0,Et=0){let Lt,Tt,Pt,Ht,te,ue,Ft,he,Ge,Ie=P.isCompressedTexture?P.mipmaps[Et]:P.image;if(Q!==null)Lt=Q.max.x-Q.min.x,Tt=Q.max.y-Q.min.y,Pt=Q.isBox3?Q.max.z-Q.min.z:1,Ht=Q.min.x,te=Q.min.y,ue=Q.isBox3?Q.min.z:0;else{let ge=Math.pow(2,-Z);Lt=Math.floor(Ie.width*ge),Tt=Math.floor(Ie.height*ge),P.isDataArrayTexture?Pt=Ie.depth:P.isData3DTexture?Pt=Math.floor(Ie.depth*ge):Pt=1,Ht=0,te=0,ue=0}X!==null?(Ft=X.x,he=X.y,Ge=X.z):(Ft=0,he=0,Ge=0);let Re=_t.convert(k.format),cn=_t.convert(k.type),Ot;k.isData3DTexture?($t.setTexture3D(k,0),Ot=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?($t.setTexture2DArray(k,0),Ot=H.TEXTURE_2D_ARRAY):($t.setTexture2D(k,0),Ot=H.TEXTURE_2D),ft.activeTexture(H.TEXTURE0),ft.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),ft.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),ft.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);let gn=ft.getParameter(H.UNPACK_ROW_LENGTH),_e=ft.getParameter(H.UNPACK_IMAGE_HEIGHT),mr=ft.getParameter(H.UNPACK_SKIP_PIXELS),ln=ft.getParameter(H.UNPACK_SKIP_ROWS),tc=ft.getParameter(H.UNPACK_SKIP_IMAGES);ft.pixelStorei(H.UNPACK_ROW_LENGTH,Ie.width),ft.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Ie.height),ft.pixelStorei(H.UNPACK_SKIP_PIXELS,Ht),ft.pixelStorei(H.UNPACK_SKIP_ROWS,te),ft.pixelStorei(H.UNPACK_SKIP_IMAGES,ue);let Xi=P.isDataArrayTexture||P.isData3DTexture,gr=k.isDataArrayTexture||k.isData3DTexture;if(P.isDepthTexture){let ge=Wt.get(P),sn=Wt.get(k),Kn=Wt.get(ge.__renderTarget),Be=Wt.get(sn.__renderTarget);ft.bindFramebuffer(H.READ_FRAMEBUFFER,Kn.__webglFramebuffer),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,Be.__webglFramebuffer);for(let tn=0;tn<Pt;tn++)Xi&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.get(P).__webglTexture,Z,ue+tn),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Wt.get(k).__webglTexture,Et,Ge+tn)),H.blitFramebuffer(Ht,te,Ht+Lt,te+Tt,Ft,he,Ft+Lt,he+Tt,H.DEPTH_BUFFER_BIT,H.NEAREST);ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if(Z!==0||P.isRenderTargetTexture||Wt.has(P)){let ge=Wt.get(P),sn=Wt.get(k);ft.bindFramebuffer(H.READ_FRAMEBUFFER,N),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,U);for(let Kn=0;Kn<Pt;Kn++)Xi?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,ge.__webglTexture,Z,ue+Kn):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,ge.__webglTexture,Z),gr?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,sn.__webglTexture,Et,Ge+Kn):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,sn.__webglTexture,Et),Z!==0?H.blitFramebuffer(Ht,te,Ht+Lt,te+Tt,Ft,he,Ft+Lt,he+Tt,H.COLOR_BUFFER_BIT,H.NEAREST):gr?H.copyTexSubImage3D(Ot,Et,Ft,he,Ge+Kn,Ht,te,Lt,Tt):H.copyTexSubImage2D(Ot,Et,Ft,he,Ht,te,Lt,Tt);ft.bindFramebuffer(H.READ_FRAMEBUFFER,null),ft.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else gr?P.isDataTexture||P.isData3DTexture?H.texSubImage3D(Ot,Et,Ft,he,Ge,Lt,Tt,Pt,Re,cn,Ie.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Ot,Et,Ft,he,Ge,Lt,Tt,Pt,Re,Ie.data):H.texSubImage3D(Ot,Et,Ft,he,Ge,Lt,Tt,Pt,Re,cn,Ie):P.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Et,Ft,he,Lt,Tt,Re,cn,Ie.data):P.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Et,Ft,he,Ie.width,Ie.height,Re,Ie.data):H.texSubImage2D(H.TEXTURE_2D,Et,Ft,he,Lt,Tt,Re,cn,Ie);ft.pixelStorei(H.UNPACK_ROW_LENGTH,gn),ft.pixelStorei(H.UNPACK_IMAGE_HEIGHT,_e),ft.pixelStorei(H.UNPACK_SKIP_PIXELS,mr),ft.pixelStorei(H.UNPACK_SKIP_ROWS,ln),ft.pixelStorei(H.UNPACK_SKIP_IMAGES,tc),Et===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Ot),ft.unbindTexture()},this.initRenderTarget=function(P){Wt.get(P).__webglFramebuffer===void 0&&$t.setupRenderTarget(P)},this.initTexture=function(P){P.isCubeTexture?$t.setTextureCube(P,0):P.isData3DTexture?$t.setTexture3D(P,0):P.isDataArrayTexture||P.isCompressedArrayTexture?$t.setTexture2DArray(P,0):$t.setTexture2D(P,0),ft.unbindTexture()},this.resetState=function(){B=0,F=0,W=null,ft.reset(),St.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ce._getDrawingBufferColorSpace(t),e.unpackColorSpace=ce._getUnpackColorSpace()}};var Ld={};xp(Ld,{AVERAGE:()=>zf,BVH:()=>Ur,BVHHelper:()=>Md,BVHShaderGLSL:()=>Bu,CENTER:()=>Of,CONTAINED:()=>eu,ExtendedTriangle:()=>De,FloatVertexAttributeTexture:()=>Oa,GeometryBVH:()=>ai,INTERSECTED:()=>ri,IntVertexAttributeTexture:()=>Td,LineBVH:()=>fd,LineLoopBVH:()=>Au,LineSegmentsBVH:()=>Eu,MeshBVH:()=>ci,MeshBVHUniformStruct:()=>wd,NOT_INTERSECTED:()=>Sn,ObjectBVH:()=>La,OrientedBox:()=>Oe,PointsBVH:()=>pd,REVISION:()=>hu,SAH:()=>Vf,SKIP_GENERATION:()=>Si,STOP_TRAVERSAL:()=>C0,SkinnedMeshBVH:()=>yd,StaticGeometryGenerator:()=>Id,UIntVertexAttributeTexture:()=>Fa,VertexAttributeTexture:()=>eo,acceleratedRaycast:()=>sT,computeBatchedBoundsTree:()=>lT,computeBoundsTree:()=>aT,disposeBatchedBoundsTree:()=>uT,disposeBoundsTree:()=>cT,estimateMemoryInBytes:()=>kg,generateIndirectBuffer:()=>H0,getBVHExtremes:()=>Hg,getJSONStructure:()=>Wg,getTriangleHitPointInfo:()=>j0,shaderDistanceFunction:()=>vT,shaderIntersectFunction:()=>ST,shaderStructs:()=>yT,validateBounds:()=>Gg});var Of=0,zf=1,Vf=2,Sn=0,ri=1,eu=2,C0=3;var zs=Math.pow(2,-24),Si=Symbol("SKIP_GENERATION"),nu={strategy:0,maxDepth:40,targetLeafSize:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null,[Si]:!1};function me(i,t,e){return e.min.x=t[i],e.min.y=t[i+1],e.min.z=t[i+2],e.max.x=t[i+3],e.max.y=t[i+4],e.max.z=t[i+5],e}function ya(i){let t=-1,e=-1/0;for(let n=0;n<3;n++){let r=i[n+3]-i[n];r>e&&(e=r,t=n)}return t}function Hf(i,t,e){for(let n=0;n<3;n++){let r=t[i+2*n],s=t[i+2*n+1],o=r-s,a=r+s;o<e[n]&&(e[n]=o),a>e[n+3]&&(e[n+3]=a)}}function iu(i){let t=i[3]-i[0],e=i[4]-i[1],n=i[5]-i[2];return 2*(t*e+e*n+n*t)}function fe(i,t){return t[i+15]===65535}function xe(i,t){return t[i+6]}function Te(i,t){return t[i+14]}function ve(i){return i+8}function Se(i,t){let e=t[i+6];return i+e*8}function or(i,t){return t[i+7]}function ru(i,t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0,d=1/0,p=1/0,g=1/0,x=-1/0,S=-1/0,_=-1/0,y=i.offset||0;for(let M=(t-y)*6,m=(t+e-y)*6;M<m;M+=6){let u=i[M+0],v=i[M+1],f=u-v,T=u+v;f<s&&(s=f),T>c&&(c=T),u<d&&(d=u),u>x&&(x=u);let b=i[M+2],E=i[M+3],w=b-E,A=b+E;w<o&&(o=w),A>l&&(l=A),b<p&&(p=b),b>S&&(S=b);let R=i[M+4],I=i[M+5],N=R-I,U=R+I;N<a&&(a=N),U>h&&(h=U),R<g&&(g=R),R>_&&(_=R)}n[0]=s,n[1]=o,n[2]=a,n[3]=c,n[4]=l,n[5]=h,r[0]=d,r[1]=p,r[2]=g,r[3]=x,r[4]=S,r[5]=_}var bi=8,Wf=8,Gf=new Int32Array(bi),Mi=new Float32Array(bi*6),Vs=new Float32Array(bi*6),si=new Float32Array(6),su=new Float32Array(6),ar=new Int32Array(Wf),N0=new Float32Array(Wf*6);function A1(i,t,e,n){for(let r=0;r<3;r++){let s=t[i+2*r],o=t[i+2*r+1],a=s-o,c=s+o;a<e[n+r]&&(e[n+r]=a),c>e[n+r+3]&&(e[n+r+3]=c)}}function D0(i,t){let e=i[t+3]-i[t],n=i[t+4]-i[t+1],r=i[t+5]-i[t+2];return 2*(e*n+n*r+r*e)}function L0(i,t,e,n,r,s){let o=-1,a=0;if(s===0)o=ya(t),o!==-1&&(a=(t[o]+t[o+3])/2);else if(s===1)o=ya(i),o!==-1&&(a=R1(e,n,r,o));else if(s===2){let c=iu(i),l=1.25*r,h=e.offset||0,d=(n-h)*6,p=(n+r-h)*6;for(let g=0;g<3;g++){let x=t[g],y=(t[g+3]-x)/bi;if(r<Wf){for(let M=0;M<r;M++){let m=d+M*6,u=e[m+2*g],v=M;for(;v>0&&e[ar[v-1]+2*g]>u;)ar[v]=ar[v-1],v--;ar[v]=m}for(let M=0;M<3;M++)si[M]=1/0,si[M+3]=-1/0,su[M]=1/0,su[M+3]=-1/0;for(let M=r-1;M>=0;M--)Hf(ar[M],e,su),N0.set(su,M*6);for(let M=0;M<r-1;M++){Hf(ar[M],e,si);let m=e[ar[M+1]+2*g];if(e[ar[M]+2*g]===m)continue;let u=M+1,v=r-u,f=iu(si)/c,T=D0(N0,u*6)/c,b=1+1.25*(f*u+T*v);b<l&&(o=g,l=b,a=m)}}else{for(let u=0;u<bi;u++){Gf[u]=0;for(let v=0;v<3;v++)Mi[u*6+v]=1/0,Mi[u*6+v+3]=-1/0}for(let u=d;u<p;u+=6){let T=~~((e[u+2*g]-x)/y);T>=bi&&(T=bi-1),Gf[T]++,A1(u,e,Mi,T*6)}let M=(bi-1)*6;for(let u=0;u<6;u++)Vs[M+u]=Mi[M+u];for(let u=bi-2;u>=0;u--){let v=u*6,f=v+6;for(let T=0;T<3;T++)Vs[v+T]=Math.min(Mi[v+T],Vs[f+T]),Vs[v+T+3]=Math.max(Mi[v+T+3],Vs[f+T+3])}let m=0;for(let u=0;u<bi-1;u++){let v=u*6,f=Gf[u];if(f!==0)for(let A=0;A<3;A++)m===0?(si[A]=Mi[v+A],si[A+3]=Mi[v+A+3]):(si[A]=Math.min(si[A],Mi[v+A]),si[A+3]=Math.max(si[A+3],Mi[v+A+3]));m+=f;let T=0,b=0;m!==0&&(T=iu(si)/c);let E=r-m;E!==0&&(b=D0(Vs,v+6)/c);let w=1+1.25*(T*m+b*E);w<l&&(o=g,l=w,a=x+y+u*y)}}}}else typeof s=="function"?{axis:o,pos:a}=s(i,t,e,n,r,e.offset):console.warn(`BVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function R1(i,t,e,n){let r=0,s=i.offset;for(let o=t,a=t+e;o<a;o++)r+=i[(o-s)*6+n*2];return r/e}function U0(i,t,e,n,r,s){let o=n,a=n+r-1,c=s.pos,l=s.axis*2,h=e.offset||0;for(;;){for(;o<=a&&e[(o-h)*6+l]<c;)o++;for(;o<=a&&e[(a-h)*6+l]>=c;)a--;if(o<a){for(let d=0;d<t;d++){let p=i[o*t+d];i[o*t+d]=i[a*t+d],i[a*t+d]=p}for(let d=0;d<6;d++){let p=o-h,g=a-h,x=e[p*6+d];e[p*6+d]=e[g*6+d],e[g*6+d]=x}o++,a--}else return o}}var I1=Math.pow(2,32),Hs=new Float32Array(6),ou=new Float32Array(6);function C1(i,t,e,n,r,s){let{maxDepth:o,verbose:a,targetLeafSize:c,_strictLeafSize:l=1/0,strategy:h,onProgress:d,useSharedArrayBuffer:p=!1}=r,g=i.primitiveBuffer,x=i.primitiveBufferStride,S=p?SharedArrayBuffer:ArrayBuffer,_=new S(32*Math.max(1,2*Math.ceil(n)-1)),y=new Float32Array(_),M=new Uint32Array(_),m=new Uint16Array(_),u=0,v=!1;return ru(t,e,n,Hs,ou),b(e,n,0),_.slice(0,u*32);function f(E){d&&d((E-s.offset)/s.count)}function T(E,w,A){let R=E*2;M[E+6]=w,m[R+14]=A,m[R+15]=65535,f(w+A)}function b(E,w,A){let R=u++,I=R*8;y.set(Hs,I),!v&&A>=o&&(v=!0,a&&console.warn(`BVH: Max depth of ${o} reached when generating BVH. Consider increasing maxDepth.`));let N=w>l;if(w<=c&&!N||A>=o){T(I,E,w);return}let U=L0(Hs,ou,t,E,w,h),B=U.axis===-1?-1:U0(g,x,t,E,w,U);if(U.axis===-1||B===E||B===E+w){if(!N){T(I,E,w);return}U.axis=Math.max(0,ya(Hs)),B=E+Math.max(1,Math.floor(w/2))}M[I+7]=U.axis;let F=B-E;ru(t,E,F,Hs,ou),b(E,F,A+1);let W=u-R;if(W>I1)throw new Error("MeshBVH: Cannot store relative child node offset greater than 32 bits.");M[I+6]=W;let z=w-F;ru(t,B,z,Hs,ou),b(B,z,A+1)}}function B0(i,t){let e=i.getRootRanges(t.range),n=e[0],r=e[e.length-1],s={offset:n.offset,count:r.offset+r.count-n.offset},o=new Float32Array(6*s.count);o.offset=s.offset,i.computePrimitiveBounds(s.offset,s.count,o),i._roots=e.map(a=>C1(i,o,a.offset,a.count,t,s))}var qn=class{constructor(t){this._getNewPrimitive=t,this._primitives=[]}getPrimitive(){let t=this._primitives;return t.length===0?this._getNewPrimitive():t.pop()}releasePrimitive(t){this._primitives.push(t)}};var Xf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let t=[],e=null;this.setBuffer=n=>{e&&t.push(e),e=n,this.float32Array=new Float32Array(n),this.uint16Array=new Uint16Array(n),this.uint32Array=new Uint32Array(n)},this.clearBuffer=()=>{e=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,t.length!==0&&this.setBuffer(t.pop())}}},le=new Xf;var cr,Gs,ks=[],au=new qn(()=>new ne);function F0(i,t,e,n,r,s){cr=au.getPrimitive(),Gs=au.getPrimitive(),ks.push(cr,Gs),le.setBuffer(i._roots[t]);let o=qf(0,i.geometry,e,n,r,s);le.clearBuffer(),au.releasePrimitive(cr),au.releasePrimitive(Gs),ks.pop(),ks.pop();let a=ks.length;return a>0&&(Gs=ks[a-1],cr=ks[a-2]),o}function qf(i,t,e,n,r=null,s=0,o=0){let{float32Array:a,uint16Array:c,uint32Array:l}=le,h=i*2;if(fe(h,c)){let p=xe(i,l),g=Te(h,c);return me(i,a,cr),n(p,g,!1,o,s+i/8,cr)}else{let w=function(R){let{uint16Array:I,uint32Array:N}=le,U=R*2;for(;!fe(U,I);)R=ve(R),U=R*2;return xe(R,N)},A=function(R){let{uint16Array:I,uint32Array:N}=le,U=R*2;for(;!fe(U,I);)R=Se(R,N),U=R*2;return xe(R,N)+Te(U,I)},p=ve(i),g=Se(i,l),x=p,S=g,_,y,M,m;if(r&&(M=cr,m=Gs,me(x,a,M),me(S,a,m),_=r(M),y=r(m),y<_)){x=g,S=p;let R=_;_=y,y=R,M=m}M||(M=cr,me(x,a,M));let u=fe(x*2,c),v=e(M,u,_,o+1,s+x/8),f;if(v===2){let R=w(x),N=A(x)-R;f=n(R,N,!0,o+1,s+x/8,M)}else f=v&&qf(x,t,e,n,r,s,o+1);if(f)return!0;m=Gs,me(S,a,m);let T=fe(S*2,c),b=e(m,T,y,o+1,s+S/8),E;if(b===2){let R=w(S),N=A(S)-R;E=n(R,N,!0,o+1,s+S/8,m)}else E=b&&qf(S,t,e,n,r,s,o+1);return!!E}}var va=new le.constructor,lu=new le.constructor,lr=new qn(()=>new ne),Ws=new ne,Xs=new ne,Yf=new ne,Zf=new ne,$f=!1;function O0(i,t,e,n){if($f)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");$f=!0;let r=i._roots,s=t._roots,o,a=0,c=0,l=new Nt().copy(e).invert();for(let h=0,d=r.length;h<d;h++){va.setBuffer(r[h]),c=0;let p=lr.getPrimitive();me(0,va.float32Array,p),p.applyMatrix4(l);for(let g=0,x=s.length;g<x&&(lu.setBuffer(s[g]),o=oi(0,0,e,l,n,a,c,0,0,p),lu.clearBuffer(),c+=s[g].byteLength/32,!o);g++);if(lr.releasePrimitive(p),va.clearBuffer(),a+=r[h].byteLength/32,o)break}return $f=!1,o}function oi(i,t,e,n,r,s=0,o=0,a=0,c=0,l=null,h=!1){let d,p;h?(d=lu,p=va):(d=va,p=lu);let g=d.float32Array,x=d.uint32Array,S=d.uint16Array,_=p.float32Array,y=p.uint32Array,M=p.uint16Array,m=i*2,u=t*2,v=fe(m,S),f=fe(u,M),T=!1;if(f&&v)h?T=r(xe(t,y),Te(t*2,M),xe(i,x),Te(i*2,S),c,o+t/8,a,s+i/8):T=r(xe(i,x),Te(i*2,S),xe(t,y),Te(t*2,M),a,s+i/8,c,o+t/8);else if(f){let b=lr.getPrimitive();me(t,_,b),b.applyMatrix4(e);let E=ve(i),w=Se(i,x);me(E,g,Ws),me(w,g,Xs);let A=b.intersectsBox(Ws),R=b.intersectsBox(Xs);T=A&&oi(t,E,n,e,r,o,s,c,a+1,b,!h)||R&&oi(t,w,n,e,r,o,s,c,a+1,b,!h),lr.releasePrimitive(b)}else{let b=ve(t),E=Se(t,y);me(b,_,Yf),me(E,_,Zf);let w=l.intersectsBox(Yf),A=l.intersectsBox(Zf);if(w&&A)T=oi(i,b,e,n,r,s,o,a,c+1,l,h)||oi(i,E,e,n,r,s,o,a,c+1,l,h);else if(w)if(v)T=oi(i,b,e,n,r,s,o,a,c+1,l,h);else{let R=lr.getPrimitive();R.copy(Yf).applyMatrix4(e);let I=ve(i),N=Se(i,x);me(I,g,Ws),me(N,g,Xs);let U=R.intersectsBox(Ws),B=R.intersectsBox(Xs);T=U&&oi(b,I,n,e,r,o,s,c,a+1,R,!h)||B&&oi(b,N,n,e,r,o,s,c,a+1,R,!h),lr.releasePrimitive(R)}else if(A)if(v)T=oi(i,E,e,n,r,s,o,a,c+1,l,h);else{let R=lr.getPrimitive();R.copy(Zf).applyMatrix4(e);let I=ve(i),N=Se(i,x);me(I,g,Ws),me(N,g,Xs);let U=R.intersectsBox(Ws),B=R.intersectsBox(Xs);T=U&&oi(E,I,n,e,r,o,s,c,a+1,R,!h)||B&&oi(E,N,n,e,r,o,s,c,a+1,R,!h),lr.releasePrimitive(R)}}return T}var uu=new class{constructor(){let i=null,t=null,e=null,n=!1;this.root=null,this.buffer=null,this.uint32Array=null,this.uint16Array=null,this.setBVH=(s,o)=>{if(n)throw new Error("BVHTraversalHelper: cannot call setBVH during an active traversal.");this.root=o,this.buffer=i=s._roots[o],this.uint16Array=e=new Uint16Array(i),this.uint32Array=t=new Uint32Array(i)},this.reset=()=>{this.root=null,this.buffer=i=null,this.uint16Array=e=null,this.uint32Array=t=null},this.getRangeStart=s=>{let o=s*2;for(;!fe(o,e);)s=ve(s),o=s*2;return xe(s,t)},this.getRangeEnd=s=>{let o=s*2;for(;!fe(o,e);)s=Se(s,t),o=s*2;return xe(s,t)+Te(o,e)};let r=(s,o,a)=>{let c=o*2,l=fe(c,e);if(!s(a,l,o)&&!l){let d=ve(o),p=Se(o,t);r(s,d,a+1),r(s,p,a+1)}};this.traverseBuffer=s=>{if(n)throw new Error("BVHTraversalHelper: cannot start a traversal during an active traversal.");n=!0;try{r(s,0,0)}finally{n=!1}},this.traverse=s=>{this.traverseBuffer((o,a,c)=>{if(a){let l=c*2,h=t[c+6],d=e[l+14];return s(o,a,new Float32Array(i,c*4,6),h,d)}else{let l=or(c,t);return s(o,a,new Float32Array(i,c*4,6),l)}})}}};var hu="0.10.0";var z0=new ne,qs=new Float32Array(6);typeof window<"u"&&(window.__THREE_MESH_BVH__?console.warn("three-mesh-bvh: Multiple instances of three-mesh-bvh being imported."):window.__THREE_MESH_BVH__=hu);var Ur=class{constructor(){this._roots=null,this.primitiveBuffer=null,this.primitiveBufferStride=null}init(t){t={...nu,...t},B0(this,t)}getRootRanges(){throw new Error("BVH: getRootRanges() not implemented")}writePrimitiveBounds(){throw new Error("BVH: writePrimitiveBounds() not implemented")}writePrimitiveRangeBounds(t,e,n,r){let s=1/0,o=1/0,a=1/0,c=-1/0,l=-1/0,h=-1/0;for(let d=t,p=t+e;d<p;d++){this.writePrimitiveBounds(d,qs,0);let[g,x,S,_,y,M]=qs;g<s&&(s=g),_>c&&(c=_),x<o&&(o=x),y>l&&(l=y),S<a&&(a=S),M>h&&(h=M)}return n[r+0]=s,n[r+1]=o,n[r+2]=a,n[r+3]=c,n[r+4]=l,n[r+5]=h,n}computePrimitiveBounds(t,e,n){let r=n.offset||0;for(let s=t,o=t+e;s<o;s++){this.writePrimitiveBounds(s,qs,0);let[a,c,l,h,d,p]=qs,g=(a+h)/2,x=(c+d)/2,S=(l+p)/2,_=(h-a)/2,y=(d-c)/2,M=(p-l)/2,m=(s-r)*6;n[m+0]=g,n[m+1]=_+(Math.abs(g)+_)*zs,n[m+2]=x,n[m+3]=y+(Math.abs(x)+y)*zs,n[m+4]=S,n[m+5]=M+(Math.abs(S)+M)*zs}return n}shiftPrimitiveOffsets(t){let e=this._indirectBuffer;if(e){if(e.BYTES_PER_ELEMENT===2&&e.some(n=>n+t>=2**16)){let n=e.buffer.constructor;e=new Uint32Array(new n(4*e.length)),e.set(this._indirectBuffer),this._indirectBuffer=e}for(let n=0,r=e.length;n<r;n++)e[n]+=t}else{let n=this._roots;for(let r=0;r<n.length;r++){let s=n[r],o=new Uint32Array(s),a=new Uint16Array(s),c=s.byteLength/32;for(let l=0;l<c;l++){let h=8*l,d=2*h;fe(d,a)&&(o[h+6]+=t)}}}}traverse(t,e=0){uu.setBVH(this,e),uu.traverse(t),uu.reset()}refit(){let t=this._roots;for(let e=0,n=t.length;e<n;e++){let r=t[e],s=new Uint32Array(r),o=new Uint16Array(r),a=new Float32Array(r),c=r.byteLength/32;for(let l=c-1;l>=0;l--){let h=l*8,d=h*2;if(fe(d,o)){let g=xe(h,s),x=Te(d,o);this.writePrimitiveRangeBounds(g,x,qs,0),a.set(qs,h)}else{let g=ve(h),x=Se(h,s);for(let S=0;S<3;S++){let _=a[g+S],y=a[g+S+3],M=a[x+S],m=a[x+S+3];a[h+S]=_<M?_:M,a[h+S+3]=y>m?y:m}}}}}getBoundingBox(t){return t.makeEmpty(),this._roots.forEach(n=>{me(0,new Float32Array(n),z0),t.union(z0)}),t}shapecast(t){let{boundsTraverseOrder:e,intersectsBounds:n,intersectsRange:r,intersectsPrimitive:s,scratchPrimitive:o,iterate:a}=t;if(r&&s){let d=r;r=(p,g,x,S,_)=>d(p,g,x,S,_)?!0:a(p,g,this,s,x,S,o)}else r||(s?r=(d,p,g,x)=>a(d,p,this,s,g,x,o):r=(d,p,g)=>g);let c=!1,l=0,h=this._roots;for(let d=0,p=h.length;d<p;d++){let g=h[d];if(c=F0(this,d,n,r,e,l),c)break;l+=g.byteLength/32}return c}bvhcast(t,e,n){let{intersectsRanges:r}=n;return O0(this,t,e,r)}};function fu(){return typeof SharedArrayBuffer<"u"}function Sa(i){return i.index?i.index.count:i.attributes.position.count}function ur(i){return Sa(i)/3}function Jf(i,t=ArrayBuffer){return i>65535?new Uint32Array(new t(4*i)):new Uint16Array(new t(2*i))}function V0(i,t){if(!i.index){let e=i.attributes.position.count,n=t.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=Jf(e,n);i.setIndex(new ye(r,1));for(let s=0;s<e;s++)r[s]=s}}function P1(i,t,e){let n=Sa(i)/e,r=t||i.drawRange,s=r.start/e,o=(r.start+r.count)/e,a=Math.max(0,s),c=Math.min(n,o)-a;return{offset:Math.floor(a),count:Math.floor(c)}}function N1(i,t){return i.groups.map(e=>({offset:e.start/t,count:e.count/t}))}function Kf(i,t,e){let n=P1(i,t,e),r=N1(i,e);if(!r.length)return[n];let s=[],o=n.offset,a=n.offset+n.count,c=Sa(i)/e,l=[];for(let p of r){let{offset:g,count:x}=p,S=g,_=isFinite(x)?x:c-g,y=g+_;S<a&&y>o&&(l.push({pos:Math.max(o,S),isStart:!0}),l.push({pos:Math.min(a,y),isStart:!1}))}l.sort((p,g)=>p.pos!==g.pos?p.pos-g.pos:p.type==="end"?-1:1);let h=0,d=null;for(let p of l){let g=p.pos;h!==0&&g!==d&&s.push({offset:d,count:g-d}),h+=p.isStart?1:-1,d=g}return s}function H0(i,t){let e=i[i.length-1],n=e.offset+e.count>2**16,r=i.reduce((l,h)=>l+h.count,0),s=n?4:2,o=t?new SharedArrayBuffer(r*s):new ArrayBuffer(r*s),a=n?new Uint32Array(o):new Uint16Array(o),c=0;for(let l=0;l<i.length;l++){let{offset:h,count:d}=i[l];for(let p=0;p<d;p++)a[c+p]=h+p;c+=d}return a}var ai=class extends Ur{get indirect(){return!!this._indirectBuffer}get primitiveStride(){return null}get primitiveBufferStride(){return this.indirect?1:this.primitiveStride}set primitiveBufferStride(t){}get primitiveBuffer(){return this.indirect?this._indirectBuffer:this.geometry.index.array}set primitiveBuffer(t){}constructor(t,e={}){if(t.isBufferGeometry){if(t.index&&t.index.isInterleavedBufferAttribute)throw new Error("BVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("BVH: Only BufferGeometries are supported.");if(e.useSharedArrayBuffer&&!fu())throw new Error("BVH: SharedArrayBuffer is not available.");super(),this.geometry=t,this.resolvePrimitiveIndex=e.indirect?n=>this._indirectBuffer[n]:n=>n,this.primitiveBuffer=null,this.primitiveBufferStride=null,this._indirectBuffer=null,e={...nu,...e},e[Si]||this.init(e)}init(t){let{geometry:e,primitiveStride:n}=this;if(t.indirect){let r=Kf(e,t.range,n),s=H0(r,t.useSharedArrayBuffer);this._indirectBuffer=s}else V0(e,t);super.init(t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ne))}getRootRanges(t){return this.indirect?[{offset:0,count:this._indirectBuffer.length}]:Kf(this.geometry,t,this.primitiveStride)}raycastObject3D(){throw new Error("BVH: raycastObject3D() not implemented")}};var Bn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(t,e){let n=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let c=t[s][e];n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}setFromPoints(t,e){let n=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=t.dot(a);n=c<n?c:n,r=c>r?c:r}this.min=n,this.max=r}isSeparated(t){return this.min>t.max||t.min>this.max}};Bn.prototype.setFromBox=(function(){let i=new D;return function(e,n){let r=n.min,s=n.max,o=1/0,a=-1/0;for(let c=0;c<=1;c++)for(let l=0;l<=1;l++)for(let h=0;h<=1;h++){i.x=r.x*c+s.x*(1-c),i.y=r.y*l+s.y*(1-l),i.z=r.z*h+s.z*(1-h);let d=e.dot(i);o=Math.min(d,o),a=Math.max(d,a)}this.min=o,this.max=a}})();var D1=(function(){let i=new D,t=new D,e=new D;return function(r,s,o){let a=r.start,c=i,l=s.start,h=t;e.subVectors(a,l),i.subVectors(r.end,r.start),t.subVectors(s.end,s.start);let d=e.dot(h),p=h.dot(c),g=h.dot(h),x=e.dot(c),_=c.dot(c)*g-p*p,y,M;_!==0?y=(d*p-x*g)/_:y=0,M=(d+y*p)/g,o.x=y,o.y=M}})(),Ma=(function(){let i=new ut,t=new D,e=new D;return function(r,s,o,a){D1(r,s,i);let c=i.x,l=i.y;if(c>=0&&c<=1&&l>=0&&l<=1){r.at(c,o),s.at(l,a);return}else if(c>=0&&c<=1){l<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(l>=0&&l<=1){c<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let h;c<0?h=r.start:h=r.end;let d;l<0?d=s.start:d=s.end;let p=t,g=e;if(r.closestPointToPoint(d,!0,t),s.closestPointToPoint(h,!0,e),p.distanceToSquared(d)<=g.distanceToSquared(h)){o.copy(p),a.copy(d);return}else{o.copy(h),a.copy(g);return}}}})(),k0=(function(){let i=new D,t=new D,e=new Ye,n=new be;return function(s,o){let{radius:a,center:c}=s,{a:l,b:h,c:d}=o;if(n.start=l,n.end=h,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a||(n.start=l,n.end=d,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a)||(n.start=h,n.end=d,n.closestPointToPoint(c,!0,i).distanceTo(c)<=a))return!0;let S=o.getPlane(e);if(Math.abs(S.distanceToPoint(c))<=a){let y=S.projectPoint(c,t);if(o.containsPoint(y))return!0}return!1}})();var L1=["x","y","z"],zi=1e-15,G0=zi*zi;function Yn(i){return Math.abs(i)<zi}var De=class extends ae{constructor(...t){super(...t),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Bn),this.points=[this.a,this.b,this.c],this.plane=new Ye,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new be,this.needsUpdate=!0}intersectsSphere(t){return k0(t,this)}update(){let t=this.a,e=this.b,n=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],c=o[0];this.getNormal(a),c.setFromPoints(a,r);let l=s[1],h=o[1];l.subVectors(t,e),h.setFromPoints(l,r);let d=s[2],p=o[2];d.subVectors(e,n),p.setFromPoints(d,r);let g=s[3],x=o[3];g.subVectors(n,t),x.setFromPoints(g,r);let S=l.length(),_=d.length(),y=g.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,S<zi?_<zi||y<zi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(n)):_<zi?y<zi?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(t)):y<zi&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(n),this.degenerateSegment.end.copy(e)),this.plane.setFromNormalAndCoplanarPoint(a,t),this.needsUpdate=!1}};De.prototype.closestPointToSegment=(function(){let i=new D,t=new D,e=new be;return function(r,s=null,o=null){this.needsUpdate&&this.update();let{start:a,end:c}=r,l=this.points,h,d=1/0,p=this.plane.distanceToPoint(a),g=this.plane.distanceToPoint(c);if(p*g<0&&this.plane.intersectLine(r,i)!==null&&this.containsPoint(i))return s&&s.copy(i),o&&o.copy(i),0;for(let x=0;x<3;x++){let S=(x+1)%3;e.start.copy(l[x]),e.end.copy(l[S]),Ma(e,r,i,t),h=i.distanceToSquared(t),h<d&&(d=h,s&&s.copy(i),o&&o.copy(t))}return this.closestPointToPoint(a,i),h=a.distanceToSquared(i),h<d&&(d=h,s&&s.copy(i),o&&o.copy(a)),this.closestPointToPoint(c,i),h=c.distanceToSquared(i),h<d&&(d=h,s&&s.copy(i),o&&o.copy(c)),Math.sqrt(d)}})();De.prototype.intersectsTriangle=(function(){let i=new De,t=new Bn,e=new Bn,n=new D,r=new D,s=new D,o=new D,a=new be,c=new be,l=new D,h=new ut,d=new ut;function p(m,u,v,f){let T=n;!m.isDegenerateIntoPoint&&!m.isDegenerateIntoSegment?T.copy(m.plane.normal):T.copy(u.plane.normal);let b=m.satBounds,E=m.satAxes;for(let R=1;R<4;R++){let I=b[R],N=E[R];if(t.setFromPoints(N,u.points),I.isSeparated(t)||(o.copy(T).cross(N),t.setFromPoints(o,m.points),e.setFromPoints(o,u.points),t.isSeparated(e)))return!1}let w=u.satBounds,A=u.satAxes;for(let R=1;R<4;R++){let I=w[R],N=A[R];if(t.setFromPoints(N,m.points),I.isSeparated(t)||(o.crossVectors(T,N),t.setFromPoints(o,m.points),e.setFromPoints(o,u.points),t.isSeparated(e)))return!1}return v&&(f||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),v.start.set(0,0,0),v.end.set(0,0,0)),!0}function g(m,u,v,f,T,b,E,w,A,R,I){let N=E/(E-w);R.x=f+(T-f)*N,I.start.subVectors(u,m).multiplyScalar(N).add(m),N=E/(E-A),R.y=f+(b-f)*N,I.end.subVectors(v,m).multiplyScalar(N).add(m)}function x(m,u,v,f,T,b,E,w,A,R,I){if(T>0)g(m.c,m.a,m.b,f,u,v,A,E,w,R,I);else if(b>0)g(m.b,m.a,m.c,v,u,f,w,E,A,R,I);else if(w*A>0||E!=0)g(m.a,m.b,m.c,u,v,f,E,w,A,R,I);else if(w!=0)g(m.b,m.a,m.c,v,u,f,w,E,A,R,I);else if(A!=0)g(m.c,m.a,m.b,f,u,v,A,E,w,R,I);else return!0;return!1}function S(m,u,v,f){let T=u.degenerateSegment,b=m.plane.distanceToPoint(T.start),E=m.plane.distanceToPoint(T.end);return Yn(b)?Yn(E)?p(m,u,v,f):(v&&(v.start.copy(T.start),v.end.copy(T.start)),m.containsPoint(T.start)):Yn(E)?(v&&(v.start.copy(T.end),v.end.copy(T.end)),m.containsPoint(T.end)):m.plane.intersectLine(T,n)!=null?(v&&(v.start.copy(n),v.end.copy(n)),m.containsPoint(n)):!1}function _(m,u,v){let f=u.a;return Yn(m.plane.distanceToPoint(f))&&m.containsPoint(f)?(v&&(v.start.copy(f),v.end.copy(f)),!0):!1}function y(m,u,v){let f=m.degenerateSegment,T=u.a;return f.closestPointToPoint(T,!0,n),T.distanceToSquared(n)<G0?(v&&(v.start.copy(T),v.end.copy(T)),!0):!1}function M(m,u,v,f){if(m.isDegenerateIntoSegment)if(u.isDegenerateIntoSegment){let T=m.degenerateSegment,b=u.degenerateSegment,E=r,w=s;T.delta(E),b.delta(w);let A=n.subVectors(b.start,T.start),R=E.x*w.y-E.y*w.x;if(Yn(R))return!1;let I=(A.x*w.y-A.y*w.x)/R,N=-(E.x*A.y-E.y*A.x)/R;if(I<0||I>1||N<0||N>1)return!1;let U=T.start.z+E.z*I,B=b.start.z+w.z*N;return Yn(U-B)?(v&&(v.start.copy(T.start).addScaledVector(E,I),v.end.copy(T.start).addScaledVector(E,I)),!0):!1}else return u.isDegenerateIntoPoint?y(m,u,v):S(u,m,v,f);else{if(m.isDegenerateIntoPoint)return u.isDegenerateIntoPoint?u.a.distanceToSquared(m.a)<G0?(v&&(v.start.copy(m.a),v.end.copy(m.a)),!0):!1:u.isDegenerateIntoSegment?y(u,m,v):_(u,m,v);if(u.isDegenerateIntoPoint)return _(m,u,v);if(u.isDegenerateIntoSegment)return S(m,u,v,f)}}return function(u,v=null,f=!1){this.needsUpdate&&this.update(),u.isExtendedTriangle?u.needsUpdate&&u.update():(i.copy(u),i.update(),u=i);let T=M(this,u,v,f);if(T!==void 0)return T;let b=this.plane,E=u.plane,w=E.distanceToPoint(this.a),A=E.distanceToPoint(this.b),R=E.distanceToPoint(this.c);Yn(w)&&(w=0),Yn(A)&&(A=0),Yn(R)&&(R=0);let I=w*A,N=w*R;if(I>0&&N>0)return!1;let U=b.distanceToPoint(u.a),B=b.distanceToPoint(u.b),F=b.distanceToPoint(u.c);Yn(U)&&(U=0),Yn(B)&&(B=0),Yn(F)&&(F=0);let W=U*B,z=U*F;if(W>0&&z>0)return!1;r.copy(b.normal),s.copy(E.normal);let J=r.cross(s),q=0,G=Math.abs(J.x),j=Math.abs(J.y);j>G&&(G=j,q=1),Math.abs(J.z)>G&&(q=2);let $=L1[q],it=this.a[$],ot=this.b[$],et=this.c[$],ht=u.a[$],At=u.b[$],gt=u.c[$];if(x(this,it,ot,et,I,N,w,A,R,h,a))return p(this,u,v,f);if(x(u,ht,At,gt,W,z,U,B,F,d,c))return p(this,u,v,f);if(h.y<h.x){let Ut=h.y;h.y=h.x,h.x=Ut,l.copy(a.start),a.start.copy(a.end),a.end.copy(l)}if(d.y<d.x){let Ut=d.y;d.y=d.x,d.x=Ut,l.copy(c.start),c.start.copy(c.end),c.end.copy(l)}return h.y<d.x||d.y<h.x?!1:(v&&(d.x>h.x?v.start.copy(c.start):v.start.copy(a.start),d.y<h.y?v.end.copy(c.end):v.end.copy(a.end)),!0)}})();De.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();De.prototype.distanceToTriangle=(function(){let i=new D,t=new D,e=["a","b","c"],n=new be,r=new be;return function(o,a=null,c=null){let l=a||c?n:null;if(this.intersectsTriangle(o,l,!0))return(a||c)&&(a&&l.getCenter(a),c&&l.getCenter(c)),0;let h=1/0;for(let d=0;d<3;d++){let p,g=e[d],x=o[g];this.closestPointToPoint(x,i),p=x.distanceToSquared(i),p<h&&(h=p,a&&a.copy(i),c&&c.copy(x));let S=this[g];o.closestPointToPoint(S,i),p=S.distanceToSquared(i),p<h&&(h=p,a&&a.copy(S),c&&c.copy(i))}for(let d=0;d<3;d++){let p=e[d],g=e[(d+1)%3];n.set(this[p],this[g]);for(let x=0;x<3;x++){let S=e[x],_=e[(x+1)%3];r.set(o[S],o[_]),Ma(n,r,i,t);let y=i.distanceToSquared(t);y<h&&(h=y,a&&a.copy(i),c&&c.copy(t))}}return Math.sqrt(h)}})();var Oe=class{constructor(t,e,n){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Nt,this.invMatrix=new Nt,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Bn),this.alignedSatBounds=new Array(3).fill().map(()=>new Bn),this.needsUpdate=!1,t&&this.min.copy(t),e&&this.max.copy(e),n&&this.matrix.copy(n)}set(t,e,n){this.min.copy(t),this.max.copy(e),this.matrix.copy(n),this.needsUpdate=!0}copy(t){this.min.copy(t.min),this.max.copy(t.max),this.matrix.copy(t.matrix),this.needsUpdate=!0}};Oe.prototype.update=(function(){return function(){let t=this.matrix,e=this.min,n=this.max,r=this.points;for(let l=0;l<=1;l++)for(let h=0;h<=1;h++)for(let d=0;d<=1;d++){let p=1*l|2*h|4*d,g=r[p];g.x=l?n.x:e.x,g.y=h?n.y:e.y,g.z=d?n.z:e.z,g.applyMatrix4(t)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let l=0;l<3;l++){let h=o[l],d=s[l],p=1<<l,g=r[p];h.subVectors(a,g),d.setFromPoints(h,r)}let c=this.alignedSatBounds;c[0].setFromPointsField(r,"x"),c[1].setFromPointsField(r,"y"),c[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Oe.prototype.intersectsBox=(function(){let i=new Bn;return function(e){this.needsUpdate&&this.update();let n=e.min,r=e.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(i.min=n.x,i.max=r.x,a[0].isSeparated(i)||(i.min=n.y,i.max=r.y,a[1].isSeparated(i))||(i.min=n.z,i.max=r.z,a[2].isSeparated(i)))return!1;for(let c=0;c<3;c++){let l=o[c],h=s[c];if(i.setFromBox(l,e),h.isSeparated(i))return!1}return!0}})();Oe.prototype.intersectsTriangle=(function(){let i=new De,t=new Array(3),e=new Bn,n=new Bn,r=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(i.copy(o),i.update(),o=i);let a=this.satBounds,c=this.satAxes;t[0]=o.a,t[1]=o.b,t[2]=o.c;for(let p=0;p<3;p++){let g=a[p],x=c[p];if(e.setFromPoints(x,t),g.isSeparated(e))return!1}let l=o.satBounds,h=o.satAxes,d=this.points;for(let p=0;p<3;p++){let g=l[p],x=h[p];if(e.setFromPoints(x,d),g.isSeparated(e))return!1}for(let p=0;p<3;p++){let g=c[p];for(let x=0;x<4;x++){let S=h[x];if(r.crossVectors(g,S),e.setFromPoints(r,t),n.setFromPoints(r,d),e.isSeparated(n))return!1}}return!0}})();Oe.prototype.closestPointToPoint=(function(){return function(t,e){return this.needsUpdate&&this.update(),e.copy(t).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),e}})();Oe.prototype.distanceToPoint=(function(){let i=new D;return function(e){return this.closestPointToPoint(e,i),e.distanceTo(i)}})();Oe.prototype.distanceToBox=(function(){let i=["x","y","z"],t=new Array(12).fill().map(()=>new be),e=new Array(12).fill().map(()=>new be),n=new D,r=new D;return function(o,a=0,c=null,l=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(c||l)&&(o.getCenter(r),this.closestPointToPoint(r,n),o.clampPoint(n,r),c&&c.copy(n),l&&l.copy(r)),0;let h=a*a,d=o.min,p=o.max,g=this.points,x=1/0;for(let _=0;_<8;_++){let y=g[_];r.copy(y).clamp(d,p);let M=y.distanceToSquared(r);if(M<x&&(x=M,c&&c.copy(y),l&&l.copy(r),M<h))return Math.sqrt(M)}let S=0;for(let _=0;_<3;_++)for(let y=0;y<=1;y++)for(let M=0;M<=1;M++){let m=(_+1)%3,u=(_+2)%3,v=y<<m|M<<u,f=1<<_|y<<m|M<<u,T=g[v],b=g[f];t[S].set(T,b);let w=i[_],A=i[m],R=i[u],I=e[S],N=I.start,U=I.end;N[w]=d[w],N[A]=y?d[A]:p[A],N[R]=M?d[R]:p[R],U[w]=p[w],U[A]=y?d[A]:p[A],U[R]=M?d[R]:p[R],S++}for(let _=0;_<=1;_++)for(let y=0;y<=1;y++)for(let M=0;M<=1;M++){r.x=_?p.x:d.x,r.y=y?p.y:d.y,r.z=M?p.z:d.z,this.closestPointToPoint(r,n);let m=r.distanceToSquared(n);if(m<x&&(x=m,c&&c.copy(n),l&&l.copy(r),m<h))return Math.sqrt(m)}for(let _=0;_<12;_++){let y=t[_];for(let M=0;M<12;M++){let m=e[M];Ma(y,m,n,r);let u=n.distanceToSquared(r);if(u<x&&(x=u,c&&c.copy(n),l&&l.copy(r),u<h))return Math.sqrt(u)}}return Math.sqrt(x)}})();var Qf=class extends qn{constructor(){super(()=>new De)}},bn=new Qf;var ba=new D,jf=new D;function W0(i,t,e={},n=0,r=1/0){let s=n*n,o=r*r,a=1/0,c=null;if(i.shapecast({boundsTraverseOrder:h=>(ba.copy(t).clamp(h.min,h.max),ba.distanceToSquared(t)),intersectsBounds:(h,d,p)=>p<a&&p<o,intersectsTriangle:(h,d)=>{h.closestPointToPoint(t,ba);let p=t.distanceToSquared(ba);return p<a&&(jf.copy(ba),a=p,c=d),p<s}}),a===1/0)return null;let l=Math.sqrt(a);return e.point?e.point.copy(jf):e.point=jf.clone(),e.distance=l,e.faceIndex=c,e}var du=parseInt("187")>=169,U1=parseInt("187")<=161,Br=new D,Fr=new D,Or=new D,pu=new ut,mu=new ut,gu=new ut,X0=new D,q0=new D,Y0=new D,Ta=new D;function B1(i,t,e,n,r,s,o,a){let c;if(s===Ve?c=i.intersectTriangle(n,e,t,!0,r):c=i.intersectTriangle(t,e,n,s!==En,r),c===null)return null;let l=i.origin.distanceTo(r);return l<o||l>a?null:{distance:l,point:r.clone()}}function Z0(i,t,e,n,r,s,o,a,c,l,h){Br.fromBufferAttribute(t,s),Fr.fromBufferAttribute(t,o),Or.fromBufferAttribute(t,a);let d=B1(i,Br,Fr,Or,Ta,c,l,h);if(d){if(n){pu.fromBufferAttribute(n,s),mu.fromBufferAttribute(n,o),gu.fromBufferAttribute(n,a),d.uv=new ut;let g=ae.getInterpolation(Ta,Br,Fr,Or,pu,mu,gu,d.uv);du||(d.uv=g)}if(r){pu.fromBufferAttribute(r,s),mu.fromBufferAttribute(r,o),gu.fromBufferAttribute(r,a),d.uv1=new ut;let g=ae.getInterpolation(Ta,Br,Fr,Or,pu,mu,gu,d.uv1);du||(d.uv1=g),U1&&(d.uv2=d.uv1)}if(e){X0.fromBufferAttribute(e,s),q0.fromBufferAttribute(e,o),Y0.fromBufferAttribute(e,a),d.normal=new D;let g=ae.getInterpolation(Ta,Br,Fr,Or,X0,q0,Y0,d.normal);d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1),du||(d.normal=g)}let p={a:s,b:o,c:a,normal:new D,materialIndex:0};if(ae.getNormal(Br,Fr,Or,p.normal),d.face=p,d.faceIndex=s,du){let g=new D;ae.getBarycoord(Ta,Br,Fr,Or,g),d.barycoord=g}}return d}function $0(i){return i&&i.isMaterial?i.side:i}function Ys(i,t,e,n,r,s,o){let a=n*3,c=a+0,l=a+1,h=a+2,{index:d,groups:p}=i;i.index&&(c=d.getX(c),l=d.getX(l),h=d.getX(h));let{position:g,normal:x,uv:S,uv1:_}=i.attributes;if(Array.isArray(t)){let y=n*3;for(let M=0,m=p.length;M<m;M++){let{start:u,count:v,materialIndex:f}=p[M];if(y>=u&&y<u+v){let T=$0(t[f]),b=Z0(e,g,x,S,_,c,l,h,T,s,o);if(b)if(b.faceIndex=n,b.face.materialIndex=f,r)r.push(b);else return b}}}else{let y=$0(t),M=Z0(e,g,x,S,_,c,l,h,y,s,o);if(M)if(M.faceIndex=n,M.face.materialIndex=0,r)r.push(M);else return M}return null}function Le(i,t,e,n){let r=i.a,s=i.b,o=i.c,a=t,c=t+1,l=t+2;e&&(a=e.getX(a),c=e.getX(c),l=e.getX(l)),r.x=n.getX(a),r.y=n.getY(a),r.z=n.getZ(a),s.x=n.getX(c),s.y=n.getY(c),s.z=n.getZ(c),o.x=n.getX(l),o.y=n.getY(l),o.z=n.getZ(l)}var wa=new D,Ea=new D,Aa=new D,J0=new ut,K0=new ut,Q0=new ut;function j0(i,t,e,n){let r=t.getIndex().array,s=t.getAttribute("position"),o=t.getAttribute("uv"),a=r[e*3],c=r[e*3+1],l=r[e*3+2];wa.fromBufferAttribute(s,a),Ea.fromBufferAttribute(s,c),Aa.fromBufferAttribute(s,l);let h=0,d=t.groups,p=e*3;for(let S=0,_=d.length;S<_;S++){let y=d[S],{start:M,count:m}=y;if(p>=M&&p<M+m){h=y.materialIndex;break}}let g=n&&n.barycoord?n.barycoord:new D;ae.getBarycoord(i,wa,Ea,Aa,g);let x=null;return o&&(J0.fromBufferAttribute(o,a),K0.fromBufferAttribute(o,c),Q0.fromBufferAttribute(o,l),n&&n.uv?x=n.uv:x=new ut,ae.getInterpolation(i,wa,Ea,Aa,J0,K0,Q0,x)),n?(n.face||(n.face={}),n.face.a=a,n.face.b=c,n.face.c=l,n.face.materialIndex=h,n.face.normal||(n.face.normal=new D),ae.getNormal(wa,Ea,Aa,n.face.normal),x&&(n.uv=x),n.barycoord=g,n):{face:{a,b:c,c:l,materialIndex:h,normal:ae.getNormal(wa,Ea,Aa,new D)},uv:x,barycoord:g}}function tg(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let h=n,d=n+r;h<d;h++)Ys(c,t,e,h,s,o,a)}function eg(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,h=null;for(let d=n,p=n+r;d<p;d++){let g;g=Ys(a,t,e,d,null,s,o),g&&g.distance<l&&(h=g,l=g.distance)}return h}function ng(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let p;if(p=h,Le(o,p*3,c,l),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function ig(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,h=i._roots;for(let p=0,g=h.length;p<g;p++)s=h[p],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),d(0,l),l+=s.byteLength;function d(p,g,x=!1){let S=p*2;if(fe(S,a)){let _=xe(p,o),y=Te(S,a),M=1/0,m=1/0,u=1/0,v=-1/0,f=-1/0,T=-1/0;for(let b=3*_,E=3*(_+y);b<E;b++){let w=n[b],A=r.getX(w),R=r.getY(w),I=r.getZ(w);A<M&&(M=A),A>v&&(v=A),R<m&&(m=R),R>f&&(f=R),I<u&&(u=I),I>T&&(T=I)}return c[p+0]!==M||c[p+1]!==m||c[p+2]!==u||c[p+3]!==v||c[p+4]!==f||c[p+5]!==T?(c[p+0]=M,c[p+1]=m,c[p+2]=u,c[p+3]=v,c[p+4]=f,c[p+5]=T,!0):!1}else{let _=ve(p),y=Se(p,o),M=x,m=!1,u=!1;if(t){if(!M){let w=_/8+g/32,A=y/8+g/32;m=t.has(w),u=t.has(A),M=!m&&!u}}else m=!0,u=!0;let v=M||m,f=M||u,T=!1;v&&(T=d(_,g,M));let b=!1;f&&(b=d(y,g,M));let E=T||b;if(E)for(let w=0;w<3;w++){let A=_+w,R=y+w,I=c[A],N=c[A+3],U=c[R],B=c[R+3];c[p+w]=I<U?I:U,c[p+w+3]=N>B?N:B}return E}}}function mn(i,t,e,n,r){let s,o,a,c,l,h,d=1/e.direction.x,p=1/e.direction.y,g=1/e.direction.z,x=e.origin.x,S=e.origin.y,_=e.origin.z,y=t[i],M=t[i+3],m=t[i+1],u=t[i+3+1],v=t[i+2],f=t[i+3+2];return d>=0?(s=(y-x)*d,o=(M-x)*d):(s=(M-x)*d,o=(y-x)*d),p>=0?(a=(m-S)*p,c=(u-S)*p):(a=(u-S)*p,c=(m-S)*p),s>c||a>o||((a>s||isNaN(s))&&(s=a),(c<o||isNaN(o))&&(o=c),g>=0?(l=(v-_)*g,h=(f-_)*g):(l=(f-_)*g,h=(v-_)*g),s>h||l>o)?!1:((l>s||s!==s)&&(s=l),(h<o||o!==o)&&(o=h),s<=r&&o>=n)}function rg(i,t,e,n,r,s,o,a){let{geometry:c,_indirectBuffer:l}=i;for(let h=n,d=n+r;h<d;h++){let p=l?l[h]:h;Ys(c,t,e,p,s,o,a)}}function sg(i,t,e,n,r,s,o){let{geometry:a,_indirectBuffer:c}=i,l=1/0,h=null;for(let d=n,p=n+r;d<p;d++){let g;g=Ys(a,t,e,c?c[d]:d,null,s,o),g&&g.distance<l&&(h=g,l=g.distance)}return h}function og(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let p;if(p=e.resolveTriangleIndex(h),Le(o,p*3,c,l),o.needsUpdate=!0,n(o,p,r,s))return!0}return!1}function ag(i,t,e,n,r,s,o){le.setBuffer(i._roots[t]),mn(0,le.float32Array,n,s,o)&&td(0,i,e,n,r,s,o),le.clearBuffer()}function td(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=le,h=i*2;if(fe(h,c)){let p=xe(i,l),g=Te(h,c);tg(t,e,n,p,g,r,s,o)}else{let p=ve(i);mn(p,a,n,s,o)&&td(p,t,e,n,r,s,o);let g=Se(i,l);mn(g,a,n,s,o)&&td(g,t,e,n,r,s,o)}}var F1=["x","y","z"];function cg(i,t,e,n,r,s){le.setBuffer(i._roots[t]);let o=null;return mn(0,le.float32Array,n,r,s)&&(o=ed(0,i,e,n,r,s)),le.clearBuffer(),o}function ed(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=le,l=i*2;if(fe(l,a)){let d=xe(i,c),p=Te(l,a);return eg(t,e,n,d,p,r,s)}else{let d=or(i,c),p=F1[d],x=n.direction[p]>=0,S,_;x?(S=ve(i),_=Se(i,c)):(S=Se(i,c),_=ve(i));let M=mn(S,o,n,r,s)?ed(S,t,e,n,r,s):null;if(M){let v=M.point[p];if(x?v<=o[_+d]:v>=o[_+d+3])return M}let u=mn(_,o,n,r,s)?ed(_,t,e,n,r,s):null;return M&&u?M.distance<=u.distance?M:u:M||u||null}}var xu=new ne,Zs=new De,$s=new De,Ra=new Nt,lg=new Oe,_u=new Oe;function ug(i,t,e,n){le.setBuffer(i._roots[t]);let r=nd(0,i,e,n);return le.clearBuffer(),r}function nd(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=le,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),lg.set(e.boundingBox.min,e.boundingBox.max,n),r=lg),fe(c,o)){let h=t.geometry,d=h.index,p=h.attributes.position,g=e.index,x=e.attributes.position,S=xe(i,a),_=Te(c,o);if(Ra.copy(n).invert(),e.boundsTree)return me(i,s,_u),_u.matrix.copy(Ra),_u.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:M=>_u.intersectsBox(M),intersectsTriangle:M=>{M.a.applyMatrix4(n),M.b.applyMatrix4(n),M.c.applyMatrix4(n),M.needsUpdate=!0;for(let m=S*3,u=(_+S)*3;m<u;m+=3)if(Le($s,m,d,p),$s.needsUpdate=!0,M.intersectsTriangle($s))return!0;return!1}});{let y=ur(e);for(let M=S*3,m=(_+S)*3;M<m;M+=3){Le(Zs,M,d,p),Zs.a.applyMatrix4(Ra),Zs.b.applyMatrix4(Ra),Zs.c.applyMatrix4(Ra),Zs.needsUpdate=!0;for(let u=0,v=y*3;u<v;u+=3)if(Le($s,u,g,x),$s.needsUpdate=!0,Zs.intersectsTriangle($s))return!0}}}else{let h=ve(i),d=Se(i,a);return me(h,s,xu),!!(r.intersectsBox(xu)&&nd(h,t,e,n,r)||(me(d,s,xu),r.intersectsBox(xu)&&nd(d,t,e,n,r)))}}var yu=new Nt,id=new Oe,Ia=new Oe,O1=new D,z1=new D,V1=new D,H1=new D;function hg(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),id.set(t.boundingBox.min,t.boundingBox.max,e),id.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,d=t.index,p=bn.getPrimitive(),g=bn.getPrimitive(),x=O1,S=z1,_=null,y=null;r&&(_=V1,y=H1);let M=1/0,m=null,u=null;return yu.copy(e).invert(),Ia.matrix.copy(yu),i.shapecast({boundsTraverseOrder:v=>id.distanceToBox(v),intersectsBounds:(v,f,T)=>T<M&&T<o?(f&&(Ia.min.copy(v.min),Ia.max.copy(v.max),Ia.needsUpdate=!0),!0):!1,intersectsRange:(v,f)=>{if(t.boundsTree)return t.boundsTree.shapecast({boundsTraverseOrder:b=>Ia.distanceToBox(b),intersectsBounds:(b,E,w)=>w<M&&w<o,intersectsRange:(b,E)=>{for(let w=b,A=b+E;w<A;w++){Le(g,3*w,d,h),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let R=v,I=v+f;R<I;R++){Le(p,3*R,l,c),p.needsUpdate=!0;let N=p.distanceToTriangle(g,x,_);if(N<M&&(S.copy(x),y&&y.copy(_),M=N,m=R,u=w),N<s)return!0}}}});{let T=ur(t);for(let b=0,E=T;b<E;b++){Le(g,3*b,d,h),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let w=v,A=v+f;w<A;w++){Le(p,3*w,l,c),p.needsUpdate=!0;let R=p.distanceToTriangle(g,x,_);if(R<M&&(S.copy(x),y&&y.copy(_),M=R,m=w,u=b),R<s)return!0}}}}}),bn.releasePrimitive(p),bn.releasePrimitive(g),M===1/0?null:(n.point?n.point.copy(S):n.point=S.clone(),n.distance=M,n.faceIndex=m,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(yu),S.applyMatrix4(yu),r.distance=S.sub(r.point).length(),r.faceIndex=u),n)}function fg(i,t=null){t&&Array.isArray(t)&&(t=new Set(t));let e=i.geometry,n=e.index?e.index.array:null,r=e.attributes.position,s,o,a,c,l=0,h=i._roots;for(let p=0,g=h.length;p<g;p++)s=h[p],o=new Uint32Array(s),a=new Uint16Array(s),c=new Float32Array(s),d(0,l),l+=s.byteLength;function d(p,g,x=!1){let S=p*2;if(fe(S,a)){let _=xe(p,o),y=Te(S,a),M=1/0,m=1/0,u=1/0,v=-1/0,f=-1/0,T=-1/0;for(let b=_,E=_+y;b<E;b++){let w=3*i.resolveTriangleIndex(b);for(let A=0;A<3;A++){let R=w+A;R=n?n[R]:R;let I=r.getX(R),N=r.getY(R),U=r.getZ(R);I<M&&(M=I),I>v&&(v=I),N<m&&(m=N),N>f&&(f=N),U<u&&(u=U),U>T&&(T=U)}}return c[p+0]!==M||c[p+1]!==m||c[p+2]!==u||c[p+3]!==v||c[p+4]!==f||c[p+5]!==T?(c[p+0]=M,c[p+1]=m,c[p+2]=u,c[p+3]=v,c[p+4]=f,c[p+5]=T,!0):!1}else{let _=ve(p),y=Se(p,o),M=x,m=!1,u=!1;if(t){if(!M){let w=_/8+g/32,A=y/8+g/32;m=t.has(w),u=t.has(A),M=!m&&!u}}else m=!0,u=!0;let v=M||m,f=M||u,T=!1;v&&(T=d(_,g,M));let b=!1;f&&(b=d(y,g,M));let E=T||b;if(E)for(let w=0;w<3;w++){let A=_+w,R=y+w,I=c[A],N=c[A+3],U=c[R],B=c[R+3];c[p+w]=I<U?I:U,c[p+w+3]=N>B?N:B}return E}}}function dg(i,t,e,n,r,s,o){le.setBuffer(i._roots[t]),mn(0,le.float32Array,n,s,o)&&rd(0,i,e,n,r,s,o),le.clearBuffer()}function rd(i,t,e,n,r,s,o){let{float32Array:a,uint16Array:c,uint32Array:l}=le,h=i*2;if(fe(h,c)){let p=xe(i,l),g=Te(h,c);rg(t,e,n,p,g,r,s,o)}else{let p=ve(i);mn(p,a,n,s,o)&&rd(p,t,e,n,r,s,o);let g=Se(i,l);mn(g,a,n,s,o)&&rd(g,t,e,n,r,s,o)}}var k1=["x","y","z"];function pg(i,t,e,n,r,s){le.setBuffer(i._roots[t]);let o=null;return mn(0,le.float32Array,n,r,s)&&(o=sd(0,i,e,n,r,s)),le.clearBuffer(),o}function sd(i,t,e,n,r,s){let{float32Array:o,uint16Array:a,uint32Array:c}=le,l=i*2;if(fe(l,a)){let d=xe(i,c),p=Te(l,a);return sg(t,e,n,d,p,r,s)}else{let d=or(i,c),p=k1[d],x=n.direction[p]>=0,S,_;x?(S=ve(i),_=Se(i,c)):(S=Se(i,c),_=ve(i));let M=mn(S,o,n,r,s)?sd(S,t,e,n,r,s):null;if(M){let v=M.point[p];if(x?v<=o[_+d]:v>=o[_+d+3])return M}let u=mn(_,o,n,r,s)?sd(_,t,e,n,r,s):null;return M&&u?M.distance<=u.distance?M:u:M||u||null}}var vu=new ne,Js=new De,Ks=new De,Ca=new Nt,mg=new Oe,Su=new Oe;function gg(i,t,e,n){le.setBuffer(i._roots[t]);let r=od(0,i,e,n);return le.clearBuffer(),r}function od(i,t,e,n,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=le,c=i*2;if(r===null&&(e.boundingBox||e.computeBoundingBox(),mg.set(e.boundingBox.min,e.boundingBox.max,n),r=mg),fe(c,o)){let h=t.geometry,d=h.index,p=h.attributes.position,g=e.index,x=e.attributes.position,S=xe(i,a),_=Te(c,o);if(Ca.copy(n).invert(),e.boundsTree)return me(i,s,Su),Su.matrix.copy(Ca),Su.needsUpdate=!0,e.boundsTree.shapecast({intersectsBounds:M=>Su.intersectsBox(M),intersectsTriangle:M=>{M.a.applyMatrix4(n),M.b.applyMatrix4(n),M.c.applyMatrix4(n),M.needsUpdate=!0;for(let m=S,u=_+S;m<u;m++)if(Le(Ks,3*t.resolveTriangleIndex(m),d,p),Ks.needsUpdate=!0,M.intersectsTriangle(Ks))return!0;return!1}});{let y=ur(e);for(let M=S,m=_+S;M<m;M++){let u=t.resolveTriangleIndex(M);Le(Js,3*u,d,p),Js.a.applyMatrix4(Ca),Js.b.applyMatrix4(Ca),Js.c.applyMatrix4(Ca),Js.needsUpdate=!0;for(let v=0,f=y*3;v<f;v+=3)if(Le(Ks,v,g,x),Ks.needsUpdate=!0,Js.intersectsTriangle(Ks))return!0}}}else{let h=ve(i),d=Se(i,a);return me(h,s,vu),!!(r.intersectsBox(vu)&&od(h,t,e,n,r)||(me(d,s,vu),r.intersectsBox(vu)&&od(d,t,e,n,r)))}}var Mu=new Nt,ad=new Oe,Pa=new Oe,G1=new D,W1=new D,X1=new D,q1=new D;function xg(i,t,e,n={},r={},s=0,o=1/0){t.boundingBox||t.computeBoundingBox(),ad.set(t.boundingBox.min,t.boundingBox.max,e),ad.needsUpdate=!0;let a=i.geometry,c=a.attributes.position,l=a.index,h=t.attributes.position,d=t.index,p=bn.getPrimitive(),g=bn.getPrimitive(),x=G1,S=W1,_=null,y=null;r&&(_=X1,y=q1);let M=1/0,m=null,u=null;return Mu.copy(e).invert(),Pa.matrix.copy(Mu),i.shapecast({boundsTraverseOrder:v=>ad.distanceToBox(v),intersectsBounds:(v,f,T)=>T<M&&T<o?(f&&(Pa.min.copy(v.min),Pa.max.copy(v.max),Pa.needsUpdate=!0),!0):!1,intersectsRange:(v,f)=>{if(t.boundsTree){let T=t.boundsTree;return T.shapecast({boundsTraverseOrder:b=>Pa.distanceToBox(b),intersectsBounds:(b,E,w)=>w<M&&w<o,intersectsRange:(b,E)=>{for(let w=b,A=b+E;w<A;w++){let R=T.resolveTriangleIndex(w);Le(g,3*R,d,h),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let I=v,N=v+f;I<N;I++){let U=i.resolveTriangleIndex(I);Le(p,3*U,l,c),p.needsUpdate=!0;let B=p.distanceToTriangle(g,x,_);if(B<M&&(S.copy(x),y&&y.copy(_),M=B,m=I,u=w),B<s)return!0}}}})}else{let T=ur(t);for(let b=0,E=T;b<E;b++){Le(g,3*b,d,h),g.a.applyMatrix4(e),g.b.applyMatrix4(e),g.c.applyMatrix4(e),g.needsUpdate=!0;for(let w=v,A=v+f;w<A;w++){let R=i.resolveTriangleIndex(w);Le(p,3*R,l,c),p.needsUpdate=!0;let I=p.distanceToTriangle(g,x,_);if(I<M&&(S.copy(x),y&&y.copy(_),M=I,m=w,u=b),I<s)return!0}}}}}),bn.releasePrimitive(p),bn.releasePrimitive(g),M===1/0?null:(n.point?n.point.copy(S):n.point=S.clone(),n.distance=M,n.faceIndex=m,r&&(r.point?r.point.copy(y):r.point=y.clone(),r.point.applyMatrix4(Mu),S.applyMatrix4(Mu),r.distance=S.sub(r.point).length(),r.faceIndex=u),n)}function cd(i,t,e){return i===null?null:(i.point.applyMatrix4(t.matrixWorld),i.distance=i.point.distanceTo(e.ray.origin),i.object=t,i)}var bu=new Oe,Tu=new Xe,_g=new D,yg=new Nt,vg=new D,ld=["getX","getY","getZ"],ci=class i extends ai{static serialize(t,e={}){e={cloneBuffers:!0,...e};let n=t.geometry,r=t._roots,s=t._indirectBuffer,o=n.getIndex(),a={version:1,roots:null,index:null,indirectBuffer:null};return e.cloneBuffers?(a.roots=r.map(c=>c.slice()),a.index=o?o.array.slice():null,a.indirectBuffer=s?s.slice():null):(a.roots=r,a.index=o?o.array:null,a.indirectBuffer=s),a}static deserialize(t,e,n={}){n={setIndex:!0,indirect:!!t.indirectBuffer,...n};let{index:r,roots:s,indirectBuffer:o}=t;t.version||(console.warn("MeshBVH.deserialize: Serialization format has been changed and will be fixed up. It is recommended to regenerate any stored serialized data."),c(s));let a=new i(e,{...n,[Si]:!0});if(a._roots=s,a._indirectBuffer=o||null,n.setIndex){let l=e.getIndex();if(l===null){let h=new ye(t.index,1,!1);e.setIndex(h)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a;function c(l){for(let h=0;h<l.length;h++){let d=l[h],p=new Uint32Array(d),g=new Uint16Array(d);for(let x=0,S=d.byteLength/32;x<S;x++){let _=8*x,y=2*_;fe(y,g)||(p[_+6]=p[_+6]/8-x)}}}}get primitiveStride(){return 3}get resolveTriangleIndex(){return this.resolvePrimitiveIndex}shiftTriangleOffsets(t){return super.shiftPrimitiveOffsets(t)}writePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,l=(s?s[t]:t)*3,h=l+0,d=l+1,p=l+2;a&&(h=a[h],d=a[d],p=a[p]);for(let g=0;g<3;g++){let x=o[ld[g]](h),S=o[ld[g]](d),_=o[ld[g]](p),y=x;S<y&&(y=S),_<y&&(y=_);let M=x;S>M&&(M=S),_>M&&(M=_),e[n+g]=y,e[n+g+3]=M}return e}computePrimitiveBounds(t,e,n){let r=this.geometry,s=this._indirectBuffer,o=r.attributes.position,a=r.index?r.index.array:null,c=o.normalized;if(t<0||e+t-n.offset>n.length/6)throw new Error("MeshBVH: compute triangle bounds range is invalid.");let l=o.array,h=o.offset||0,d=3;o.isInterleavedBufferAttribute&&(d=o.data.stride);let p=["getX","getY","getZ"],g=n.offset;for(let x=t,S=t+e;x<S;x++){let y=(s?s[x]:x)*3,M=(x-g)*6,m=y+0,u=y+1,v=y+2;a&&(m=a[m],u=a[u],v=a[v]),c||(m=m*d+h,u=u*d+h,v=v*d+h);for(let f=0;f<3;f++){let T,b,E;c?(T=o[p[f]](m),b=o[p[f]](u),E=o[p[f]](v)):(T=l[m+f],b=l[u+f],E=l[v+f]);let w=T;b<w&&(w=b),E<w&&(w=E);let A=T;b>A&&(A=b),E>A&&(A=E);let R=(A-w)/2,I=f*2;n[M+I+0]=w+R,n[M+I+1]=R+(Math.abs(w)+R)*zs}}return n}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;yg.copy(t.matrixWorld).invert(),Tu.copy(e.ray).applyMatrix4(yg),vg.setFromMatrixScale(t.matrixWorld),_g.copy(Tu.direction).multiply(vg);let s=_g.length(),o=e.near/s,a=e.far/s;if(e.firstHitOnly===!0){let c=this.raycastFirst(Tu,r,o,a);c=cd(c,t,e),c&&n.push(c)}else{let c=this.raycast(Tu,r,o,a);for(let l=0,h=c.length;l<h;l++){let d=cd(c[l],t,e);d&&n.push(d)}}return n}refit(t=null){return(this.indirect?fg:ig)(this,t)}raycast(t,e=Ln,n=0,r=1/0){let s=this._roots,o=[],a=this.indirect?dg:ag;for(let c=0,l=s.length;c<l;c++)a(this,c,e,t,o,n,r);return o}raycastFirst(t,e=Ln,n=0,r=1/0){let s=this._roots,o=null,a=this.indirect?pg:cg;for(let c=0,l=s.length;c<l;c++){let h=a(this,c,e,t,n,r);h!=null&&(o==null||h.distance<o.distance)&&(o=h)}return o}intersectsGeometry(t,e){let n=!1,r=this._roots,s=this.indirect?gg:ug;for(let o=0,a=r.length;o<a&&(n=s(this,o,t,e),!n);o++);return n}shapecast(t){let e=bn.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:this.indirect?og:ng});return bn.releasePrimitive(e),n}bvhcast(t,e,n){let{intersectsRanges:r,intersectsTriangles:s}=n,o=bn.getPrimitive(),a=this.geometry.index,c=this.geometry.attributes.position,l=bn.getPrimitive(),h=t.geometry.index,d=t.geometry.attributes.position;if(s){if(!(t instanceof i))throw new Error('MeshBVH: "intersectsTriangles" callback can only be used with another MeshBVH.');let p=(g,x,S,_,y,M,m,u)=>{for(let v=S,f=S+_;v<f;v++){let T=t.resolveTriangleIndex(v);Le(l,T*3,h,d),l.a.applyMatrix4(e),l.b.applyMatrix4(e),l.c.applyMatrix4(e),l.needsUpdate=!0;for(let b=g,E=g+x;b<E;b++){let w=this.resolveTriangleIndex(b);if(Le(o,w*3,a,c),o.needsUpdate=!0,s(o,l,w,T,y,M,m,u))return!0}}return!1};if(r){let g=r;r=function(x,S,_,y,M,m,u,v){return g(x,S,_,y,M,m,u,v)?!0:p(x,S,_,y,M,m,u,v)}}else r=p}return super.bvhcast(t,e,{intersectsRanges:r})}intersectsBox(t,e){return bu.set(t.min,t.max,e),bu.needsUpdate=!0,this.shapecast({intersectsBounds:n=>bu.intersectsBox(n),intersectsTriangle:n=>bu.intersectsTriangle(n)})}intersectsSphere(t){return this.shapecast({intersectsBounds:e=>t.intersectsBox(e),intersectsTriangle:e=>e.intersectsSphere(t)})}closestPointToGeometry(t,e,n={},r={},s=0,o=1/0){return(this.indirect?xg:hg)(this,t,e,n,r,s,o)}closestPointToPoint(t,e={},n=0,r=1/0){return W0(this,t,e,n,r)}};var Y1=parseInt("187")>=188,Sg=new Nt,Qs=new Xe,Mg=new qn(()=>new be),ud=new D,bg=new D,wu=new ne,hd=new D,Tg=["getX","getY","getZ"],Eu=class extends ai{get primitiveStride(){return 2}writePrimitiveBounds(t,e,n){let r=this._indirectBuffer,{geometry:s,primitiveStride:o}=this,a=s.attributes.position,c=s.index,l=c?c.count:a.count,d=(r?r[t]:t)*o,p=(d+1)%l;c&&(d=c.getX(d),p=c.getX(p));for(let g=0;g<3;g++){let x=a[Tg[g]](d),S=a[Tg[g]](p),_=x<S?x:S,y=x>S?x:S;e[n+g]=_,e[n+g+3]=y}return e}shapecast(t){let e=Mg.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsLine,scratchPrimitive:e,iterate:Z1});return Mg.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{matrixWorld:r}=t,{firstHitOnly:s}=e;Sg.copy(r).invert(),Qs.copy(e.ray).applyMatrix4(Sg);let o=e.params.Line.threshold,a=Y1?r.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,c=o/a,l=c*c,h=null,d=1/0;return this.shapecast({boundsTraverseOrder:p=>p.distanceToPoint(Qs.origin),intersectsBounds:p=>{if(wu.copy(p).expandByScalar(c),s){if(!Qs.intersectBox(wu,hd))return 0;let g;return wu.containsPoint(Qs.origin)?g=0:(hd.applyMatrix4(r),g=e.ray.origin.distanceTo(hd)),g<d?1:0}else return Qs.intersectsBox(wu)?1:0},intersectsLine:(p,g)=>{if(Qs.distanceSqToSegment(p.start,p.end,ud,bg)>l)return;ud.applyMatrix4(t.matrixWorld);let S=e.ray.origin.distanceTo(ud);S<e.near||S>e.far||s&&S>=d||(d=S,g=this.resolvePrimitiveIndex(g),h={distance:S,point:bg.clone().applyMatrix4(r),index:g*this.primitiveStride,face:null,faceIndex:null,barycoord:null,object:t},s||n.push(h))}}),s&&h&&n.push(h),n}},Au=class extends Eu{get primitiveStride(){return 1}constructor(t,e={}){e={...e,indirect:!0},super(t,e)}},fd=class extends Au{getRootRanges(...t){let e=super.getRootRanges(...t);return e.forEach(n=>n.count--),e}};function Z1(i,t,e,n,r,s,o){let{geometry:a,primitiveStride:c}=e,{index:l}=a,h=a.attributes.position,d=l?l.count:h.count;for(let p=i,g=t+i;p<g;p++){let S=e.resolvePrimitiveIndex(p)*c,_=(S+1)%d;if(l&&(S=l.getX(S),_=l.getX(_)),o.start.fromBufferAttribute(h,S),o.end.fromBufferAttribute(h,_),n(o,p,r,s))return!0}return!1}var $1=parseInt("187")>=188,wg=new Nt,zr=new Xe,Eg=new qn(()=>new D),Ru=new ne,dd=new D,pd=class extends ai{get primitiveStride(){return 1}writePrimitiveBounds(t,e,n){let r=this._indirectBuffer,{geometry:s}=this,o=s.attributes.position,a=s.index,c=r?r[t]:t;a&&(c=a.getX(c));let l=o.getX(c),h=o.getY(c),d=o.getZ(c);return e[n+0]=l,e[n+1]=h,e[n+2]=d,e[n+3]=l,e[n+4]=h,e[n+5]=d,e}shapecast(t){let e=Eg.getPrimitive(),n=super.shapecast({...t,intersectsPrimitive:t.intersectsPoint,scratchPrimitive:e,iterate:J1});return Eg.releasePrimitive(e),n}raycastObject3D(t,e,n=[]){let{geometry:r}=this,{matrixWorld:s}=t,{firstHitOnly:o}=e;wg.copy(s).invert(),zr.copy(e.ray).applyMatrix4(wg);let a=e.params.Points.threshold,c=$1?s.getMaxScaleOnAxis():(t.scale.x+t.scale.y+t.scale.z)/3,l=a/c,h=l*l,d=null,p=1/0;return this.shapecast({boundsTraverseOrder:g=>g.distanceToPoint(zr.origin),intersectsBounds:g=>{if(Ru.copy(g).expandByScalar(l),o){if(!zr.intersectBox(Ru,dd))return 0;let x;return Ru.containsPoint(zr.origin)?x=0:(dd.applyMatrix4(s),x=e.ray.origin.distanceTo(dd)),x<p?1:0}else return zr.intersectsBox(Ru)?1:0},intersectsPoint:(g,x)=>{let S=zr.distanceSqToPoint(g);if(S<h){let _=new D;zr.closestPointToPoint(g,_),_.applyMatrix4(s);let y=e.ray.origin.distanceTo(_);if(y<e.near||y>e.far||o&&y>=p)return;p=y,x=this.resolvePrimitiveIndex(x),d={distance:y,distanceToRay:Math.sqrt(S),point:_,index:r.index?r.index.getX(x):x,face:null,faceIndex:null,barycoord:null,object:t},o||n.push(d)}}}),o&&d&&n.push(d),n}};function J1(i,t,e,n,r,s,o){let{geometry:a}=e,{index:c}=a,l=a.attributes.position;for(let h=i,d=t+i;h<d;h++){let p=e.resolvePrimitiveIndex(h),g=c?c.array[p]:p;if(o.fromBufferAttribute(l,g),n(o,h,r,s))return!0}return!1}function Ag(i,t){if(i.isInstancedMesh)for(let e=0,n=i.count;e<n;e++)t(e);else if(i.isBatchedMesh){let{instanceCount:e,maxInstanceCount:n}=i,r=0;for(let s=0;s<n&&r<e;s++)K1(i,s)&&(t(s),r++)}else t(0)}function K1(i,t){try{return i.getVisibleAt(t),!0}catch{return!1}}var Zn=new Ae,rn=new Nt,Na=new Nt,Rg=new ne,js=new nn,Vi=new D,Da=new Xe,$n=new pe,Ig={},La=class extends Ur{constructor(t,e={}){e={precise:!1,includeInstances:!0,matrixWorld:Array.isArray(t)?new Nt:t.matrixWorld,targetLeafSize:1,...e},super();let n=new Set;Pg(t,n);let r=Array.from(n),s=Math.ceil(Math.log2(r.length)),o=(1<<s)-1;this.objects=r,this.idBits=s,this.idMask=o,this.primitiveBuffer=null,this.primitiveBufferStride=1,this.precise=e.precise,this.includeInstances=e.includeInstances,this.matrixWorld=e.matrixWorld,this.init(e)}getObjectFromId(t){let{idMask:e,objects:n}=this,r=gd(t,e);return n[r]}getInstanceFromId(t){let{idMask:e,idBits:n}=this;return xd(t,n,e)}init(t){let{objects:e,idBits:n,matrixWorld:r}=this;Na.copy(r).invert(),this.primitiveBuffer=new Uint32Array(this._countPrimitives(e)),this._fillPrimitiveBuffer(e,n,this.primitiveBuffer),super.init(t)}refit(...t){Na.copy(this.matrixWorld).invert(),super.refit(...t)}writePrimitiveBounds(t,e,n){let{primitiveBuffer:r}=this;this._getPrimitiveBoundingBox(r[t],Na,Rg);let{min:s,max:o}=Rg;e[n+0]=s.x,e[n+1]=s.y,e[n+2]=s.z,e[n+3]=o.x,e[n+4]=o.y,e[n+5]=o.z}getRootRanges(){return[{offset:0,count:this.primitiveBuffer.length}]}shapecast(t){return super.shapecast({...t,intersectsPrimitive:t.intersectsObject,scratchPrimitive:null,iterate:Q1})}raycast(t,e=[]){let{matrixWorld:n,includeInstances:r}=this,{firstHitOnly:s}=t,o=[];Na.copy(n).invert(),Da.copy(t.ray).applyMatrix4(Na);let a=1/0,c=null;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(Da.origin),intersectsBounds:l=>{if(s){if(!Da.intersectBox(l,Vi))return 0;let h;return l.containsPoint(Da.origin)?h=0:(Vi.applyMatrix4(n),h=t.ray.origin.distanceTo(Vi)),h<a?1:0}else return Da.intersectsBox(l)?1:0},intersectsObject(l,h){if(l.visible){if(o.length=0,l.isInstancedMesh&&r)$n.geometry=l.geometry,$n.material=l.material,l.getMatrixAt(h,$n.matrixWorld),$n.matrixWorld.premultiply(l.matrixWorld),$n.raycast(t,o),o.forEach(d=>{d.object=l,d.instanceId=h}),$n.material=null;else if(l.isBatchedMesh&&r){if(!l.getVisibleAt(h))return;let d=l.getGeometryIdAt(h),p=l.getGeometryRangeAt(d,Ig);Zn.index=l.geometry.index,Zn.attributes=l.geometry.attributes,Zn.setDrawRange(p.start,p.count),$n.geometry=Zn,$n.material=l.material,l.getMatrixAt(h,$n.matrixWorld),$n.matrixWorld.premultiply(l.matrixWorld),$n.raycast(t,o),o.forEach(g=>{g.object=l,g.batchId=h}),$n.material=null,Zn.index=null,Zn.attributes=null,Zn.setDrawRange(0,1/0)}else l.raycast(t,o);s?o.forEach(d=>{d.distance<a&&(a=d.distance,c=d)}):e.push(...o)}}}),s&&c&&e.push(c),e}_getPrimitiveBoundingBox(t,e,n){let{objects:r,idMask:s,idBits:o,precise:a,includeInstances:c}=this,l=gd(t,s),h=xd(t,o,s),d=r[l];if(!c&&(d.isInstancedMesh||d.isBatchedMesh))d.boundingBox||d.computeBoundingBox(),d.boundingSphere||d.computeBoundingSphere(),rn.copy(d.matrixWorld).premultiply(e),js.copy(d.boundingSphere).applyMatrix4(rn),n.copy(d.boundingBox).applyMatrix4(rn),md(n,js);else if(a)if(d.isInstancedMesh)d.getMatrixAt(h,rn),rn.premultiply(d.matrixWorld).premultiply(e),Cg(d.geometry,rn,n);else if(d.isBatchedMesh){let p=d.getGeometryIdAt(h),g=d.getGeometryRangeAt(p,Ig);Zn.index=d.geometry.index,Zn.attributes=d.geometry.attributes,Zn.setDrawRange(g.start,g.count),d.getMatrixAt(h,rn),rn.premultiply(d.matrixWorld).premultiply(e),Cg(Zn,rn,n),Zn.attributes=null}else rn.copy(d.matrixWorld).premultiply(e),n.setFromObject(d,!0).applyMatrix4(e);else if(d.isInstancedMesh)d.geometry.boundingBox||d.geometry.computeBoundingBox(),d.geometry.boundingSphere||d.geometry.computeBoundingSphere(),d.getMatrixAt(h,rn),rn.premultiply(d.matrixWorld).premultiply(e),js.copy(d.geometry.boundingSphere).applyMatrix4(rn),n.copy(d.geometry.boundingBox).applyMatrix4(rn),md(n,js);else if(d.isBatchedMesh){let p=d.getGeometryIdAt(h);d.getMatrixAt(h,rn),rn.premultiply(d.matrixWorld).premultiply(e),d.getBoundingSphereAt(p,js).applyMatrix4(rn),d.getBoundingBoxAt(p,n).applyMatrix4(rn),md(n,js)}else n.setFromObject(d,!1).applyMatrix4(e)}_countPrimitives(t){let{includeInstances:e}=this,n=0;return t.forEach(r=>{if(r.isInstancedMesh&&e)n+=r.count;else if(r.isBatchedMesh&&e){if(!("instanceCount"in r))throw new Error("ObjectBVH: Three.js revision >= r169 is required to use BatchedMesh.");n+=r.instanceCount}else n++}),n}_fillPrimitiveBuffer(t,e,n){let{includeInstances:r}=this,s=0;t.forEach((o,a)=>{r?Ag(o,c=>{n[s]=c<<e|a,s++}):(n[s]=a,s++)})}};function gd(i,t){return i&t}function xd(i,t,e){return(i&~e)>>>t}function Pg(i,t=new Set){Array.isArray(i)?i.forEach(e=>Pg(e,t)):i.traverse(e=>{(e.isMesh||e.isLine||e.isPoints)&&t.add(e)})}function Cg(i,t,e){e.makeEmpty();let n=i.drawRange,r=i.index,s=i.attributes.position,o=n.start,a=r?r.count:s.count,c=Math.min(a-o,n.count);for(let l=o,h=o+c;l<h;l++){let d=l;r&&(d=r.getX(d)),Vi.fromBufferAttribute(s,d).applyMatrix4(t),e.expandByPoint(Vi)}return e}function Q1(i,t,e,n,r,s){let{primitiveBuffer:o,objects:a,idMask:c,idBits:l}=e;for(let h=i,d=t+i;h<d;h++){let p=o[h],g=gd(p,c),x=xd(p,l,c),S=a[g];if(n(S,x,r,s))return!0}return!1}function md(i,t){Vi.copy(t.center).addScalar(-t.radius),i.min.max(Vi),Vi.copy(t.center).addScalar(t.radius),i.max.min(Vi)}var Ng=new D,Dg=new D,Lg=new D,Hi=new Xe,Ug=new Nt,Vr=new D,_d=new D,j1=["x","y","z"],Iu=parseInt("187")>=169,tT=parseInt("187")<=161,Cu=new ut,Pu=new ut,Nu=new ut,Bg=new D,Fg=new D,Og=new D,yd=class extends ai{get primitiveStride(){return 3}constructor(t,e={}){if(!t.isMesh)throw new Error("SkinnedMeshBVH: First argument must be a Mesh.");super(t.geometry,{...e,[Si]:!0}),this.mesh=t,e[Si]||this.init(e)}writePrimitiveBounds(t,e,n){let{mesh:r,geometry:s}=this,o=this._indirectBuffer,a=s.index?s.index.array:null,l=(o?o[t]:t)*3,h=l+0,d=l+1,p=l+2;a&&(h=a[h],d=a[d],p=a[p]),r.getVertexPosition(h,Ng),r.getVertexPosition(d,Dg),r.getVertexPosition(p,Lg);for(let g=0;g<3;g++){let x=j1[g],S=Ng[x],_=Dg[x],y=Lg[x],M=S;_<M&&(M=_),y<M&&(M=y);let m=S;_>m&&(m=_),y>m&&(m=y),e[n+g]=M,e[n+g+3]=m}return e}shapecast(t){let e=new De;return super.shapecast({...t,intersectsPrimitive:t.intersectsTriangle,scratchPrimitive:e,iterate:eT})}raycastObject3D(t,e,n=[]){let{material:r}=t;if(r===void 0)return;let{matrixWorld:s}=t,{firstHitOnly:o}=e;Ug.copy(s).invert(),Hi.copy(e.ray).applyMatrix4(Ug);let a=null,c=1/0;return this.shapecast({boundsTraverseOrder:l=>l.distanceToPoint(Hi.origin),intersectsBounds:l=>{if(o){if(!Hi.intersectBox(l,_d))return 0;let h;return l.containsPoint(Hi.origin)?h=0:(_d.applyMatrix4(s),h=e.ray.origin.distanceTo(_d)),h<c?1:0}else return Hi.intersectsBox(l)?1:0},intersectsTriangle:(l,h)=>{let d=null;if(r.side===Ln?d=Hi.intersectTriangle(l.a,l.b,l.c,!0,Vr):r.side===Ve?d=Hi.intersectTriangle(l.c,l.b,l.a,!0,Vr):d=Hi.intersectTriangle(l.a,l.b,l.c,!1,Vr),!d)return;d=d.clone().applyMatrix4(s);let p=e.ray.origin.distanceTo(d);if(p>=e.near&&p<=e.far){if(o&&p>=c)return;let{geometry:g}=this,{index:x}=g,S=this.resolvePrimitiveIndex(h),_=S*3,y=_+0,M=_+1,m=_+2;x&&(y=x.array[y],M=x.array[M],m=x.array[m]);let u={distance:p,point:d.clone(),object:t,uv:null,uv1:null,normal:null,face:{a:y,b:M,c:m,normal:ae.getNormal(l.a,l.b,l.c,new D),materialIndex:0},faceIndex:S};if(Iu){let b=new D;ae.getBarycoord(Vr,l.a,l.b,l.c,b),u.barycoord=b}let v=g.attributes.uv,f=g.attributes.uv1,T=g.attributes.normal;if(v){Cu.fromBufferAttribute(v,y),Pu.fromBufferAttribute(v,M),Nu.fromBufferAttribute(v,m),u.uv=new ut;let b=ae.getInterpolation(Vr,l.a,l.b,l.c,Cu,Pu,Nu,u.uv);Iu||(u.uv=b)}if(f){Cu.fromBufferAttribute(f,y),Pu.fromBufferAttribute(f,M),Nu.fromBufferAttribute(f,m),u.uv1=new ut;let b=ae.getInterpolation(Vr,l.a,l.b,l.c,Cu,Pu,Nu,u.uv1);Iu||(u.uv1=b),tT&&(u.uv2=u.uv1)}if(T){Bg.fromBufferAttribute(T,y),Fg.fromBufferAttribute(T,M),Og.fromBufferAttribute(T,m),u.normal=new D;let b=ae.getInterpolation(Vr,l.a,l.b,l.c,Bg,Fg,Og,u.normal);u.normal.dot(Hi.direction)>0&&u.normal.multiplyScalar(-1),Iu||(u.normal=b)}c=u.distance,a=u,o||n.push(u)}}}),o&&a&&n.push(a),n}};function eT(i,t,e,n,r,s,o){let{mesh:a,geometry:c}=e,l=c.index?c.index.array:null;for(let h=i,d=t+i;h<d;h++){let p=e.resolvePrimitiveIndex(h),g=3*p+0,x=3*p+1,S=3*p+2;if(l&&(g=l[g],x=l[x],S=l[S]),a.getVertexPosition(g,o.a),a.getVertexPosition(x,o.b),a.getVertexPosition(S,o.c),o.needsUpdate=!0,n(o,h,r,s))return!0}return!1}var Ua=new ne,zg=new Nt,vd=new D,Sd=class extends Ue{get isMesh(){return!this.displayEdges}get isLineSegments(){return this.displayEdges}get isLine(){return this.displayEdges}getVertexPosition(...t){return pe.prototype.getVertexPosition.call(this,...t)}constructor(t,e,n=10,r=0){super(),this.material=e,this.geometry=new Ae,this.name="BVHRootHelper",this.depth=n,this.displayParents=!1,this.bvh=t,this.displayEdges=!0,this._group=r}raycast(){}intersectsFrustum(t){return t.intersectsObject(this)}update(){let t=this.bvh;this.geometry.dispose(),this.visible=!1,t&&(this.geometry=this.getGeometry(t),this.visible=!0)}getGeometry(t){let e=this._group,n=null;if(e!==-1)n=this.getBVHBoundPositions(t,e);else{let o=t._roots.map((l,h)=>this.getBVHBoundPositions(t,h)),a=o.reduce((l,h)=>l+h.length,0);n=new Float32Array(a);let c=0;o.forEach(l=>{n.set(l,c),c+=l.length})}let r=this.getBVHBoundIndices(n),s=new Ae;return s.setIndex(new ye(r,1,!1)),s.setAttribute("position",new ye(n,3,!1)),s}getBVHBoundIndices(t){let e=t.length/24,n,r;this.displayEdges?r=new Uint8Array([0,4,1,5,2,6,3,7,0,2,1,3,4,6,5,7,0,1,2,3,4,5,6,7]):r=new Uint8Array([0,1,2,2,1,3,4,6,5,6,7,5,1,4,5,0,4,1,2,3,6,3,7,6,0,2,4,2,6,4,1,5,3,3,5,7]),t.length>65535?n=new Uint32Array(r.length*e):n=new Uint16Array(r.length*e);let s=r.length;for(let o=0;o<e;o++){let a=o*8,c=o*s;for(let l=0;l<s;l++)n[c+l]=a+r[l]}return n}getBVHBoundPositions(t,e=0,n=null){let r=this.depth-1,s=this.displayParents,o=0;t.traverse((l,h,d)=>{if(me(0,d,Ua),Ua.isEmpty())return!0;if(l>=r||h)return o++,!0;s&&o++},e);let a=0,c=new Float32Array(24*o);return t.traverse((l,h,d)=>{if(me(0,d,Ua),Ua.isEmpty())return!0;let p=l>=r||h;if(p||s){let{min:g,max:x}=Ua;for(let S=-1;S<=1;S+=2){let _=S<0?g.x:x.x;for(let y=-1;y<=1;y+=2){let M=y<0?g.y:x.y;for(let m=-1;m<=1;m+=2){let u=m<0?g.z:x.z;vd.set(_,M,u),n&&vd.applyMatrix4(n),vd.toArray(c,a),a+=3}}}return p}},e),c}},Md=class i extends Ne{get color(){return this.edgeMaterial.color}get opacity(){return this.edgeMaterial.opacity}set opacity(t){this.edgeMaterial.opacity=t,this.meshMaterial.opacity=t}get objectIndex(){return console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId}set objectIndex(t){console.warn('BVHHelper: "objectIndex" has been renamed "instanceId".'),this.instanceId=t}constructor(t=null,e=null,n=10){t instanceof ci&&(n=e||10,e=t,t=null),typeof e=="number"&&(n=e,e=null),super(),this.name="BVHHelper",this.depth=n,this.mesh=t,this.bvh=e,this.displayParents=!1,this.displayEdges=!0,this.instanceId=0,this.displayChildBVHs=!1,this._roots=[],this._childHelpers=[];let r=new bs({color:65416,transparent:!0,opacity:.3,depthWrite:!1}),s=new Ss({color:65416,transparent:!0,opacity:.3,depthWrite:!1});s.color=r.color,this.edgeMaterial=r,this.meshMaterial=s,this.update()}update(){let t=this.mesh,e=this.instanceId,n=this.bvh||t.boundsTree||t.geometry&&t.geometry.boundsTree||null;if(t&&t.isBatchedMesh&&t.boundsTrees&&!n&&e>=0){let c=(t._drawInfo||t._instanceInfo)[e];c&&(n=t.boundsTrees[c.geometryIndex]||n)}let r=n?n._roots.length:0;for(;this._roots.length>r;){let c=this._roots.pop();c.geometry.dispose(),this.remove(c)}for(let c=0;c<r;c++){let{depth:l,edgeMaterial:h,meshMaterial:d,displayParents:p,displayEdges:g}=this;if(c>=this._roots.length){let S=new Sd(n,h,l,c);this.add(S),this._roots.push(S)}let x=this._roots[c];x.bvh=n,x.depth=l,x.displayParents=p,x.displayEdges=g,x.material=g?h:d,x.update()}let s=this._childHelpers,o=this.displayChildBVHs&&n instanceof La?n.primitiveBuffer:[],a=o.length;for(;s.length>a;){let c=s.pop();c._disposeGeometry(),this.remove(c)}for(let c=0;c<a;c++){let l=n.getObjectFromId(o[c]);if(c>=s.length){let d=new i(l,this.depth);d.edgeMaterial.dispose(),d.meshMaterial.dispose(),d.edgeMaterial=this.edgeMaterial,d.meshMaterial=this.meshMaterial,this.add(d),s.push(d)}let h=s[c];h.mesh=l,h.instanceId=n.getInstanceFromId(o[c]),h.depth=this.depth,h.displayParents=this.displayParents,h.displayEdges=this.displayEdges,h.update()}}updateMatrixWorld(...t){let e=this.mesh,n=this.parent,r=this.instanceId;e!==null&&(e.updateWorldMatrix(!0,!1),n?this.matrix.copy(n.matrixWorld).invert().multiply(e.matrixWorld):this.matrix.copy(e.matrixWorld),(e.isInstancedMesh||e.isBatchedMesh)&&r>=0&&(e.getMatrixAt(r,zg),this.matrix.multiply(zg)),this.matrix.decompose(this.position,this.quaternion,this.scale)),super.updateMatrixWorld(...t)}copy(t){this.depth=t.depth,this.mesh=t.mesh,this.bvh=t.bvh,this.opacity=t.opacity,this.color.copy(t.color)}clone(){return new i().copy(this)}dispose(){this.edgeMaterial.dispose(),this.meshMaterial.dispose(),this._disposeGeometry()}_disposeGeometry(){this._roots.forEach(t=>t.geometry.dispose()),this._childHelpers.forEach(t=>t._disposeGeometry())}};var bd=new ne,Ba=new ne;function Vg(i){switch(typeof i){case"number":return 8;case"string":return i.length*2;case"boolean":return 4;default:return 0}}function nT(i){return/(Uint|Int|Float)(8|16|32)Array/.test(i.constructor.name)}function iT(i,t){let e={nodeCount:0,leafNodeCount:0,depth:{min:1/0,max:-1/0},primitives:{min:1/0,max:-1/0},splits:[0,0,0],surfaceAreaScore:0};return i.traverse((n,r,s,o,a)=>{let c=s[3]-s[0],l=s[4]-s[1],h=s[5]-s[2],d=2*(c*l+l*h+h*c);e.nodeCount++,r?(e.leafNodeCount++,e.depth.min=Math.min(n,e.depth.min),e.depth.max=Math.max(n,e.depth.max),e.primitives.min=Math.min(a,e.primitives.min),e.primitives.max=Math.max(a,e.primitives.max),e.surfaceAreaScore+=d*1.25*a):(e.splits[o]++,e.surfaceAreaScore+=d*1)},t),e.primitives.min===1/0&&(e.primitives.min=0,e.primitives.max=0),e.depth.min===1/0&&(e.depth.min=0,e.depth.max=0),e}function Hg(i){return i._roots.map((t,e)=>iT(i,e))}function kg(i){let t=new Set,e=[i],n=0;for(;e.length;){let r=e.pop();if(!t.has(r)){t.add(r);for(let s in r){if(!Object.hasOwn(r,s))continue;n+=Vg(s);let o=r[s];o&&(typeof o=="object"||typeof o=="function")?nT(o)||fu()&&o instanceof SharedArrayBuffer||o instanceof ArrayBuffer?n+=o.byteLength:e.push(o):n+=Vg(o)}}}return n}function Gg(i){let t=[],e=new Float32Array(6),n=!0;return i.traverse((r,s,o,a,c)=>{let l={depth:r,isLeaf:s,boundingData:o,offset:a,count:c};t[r]=l,me(0,o,bd);let h=t[r-1];if(s){i.writePrimitiveRangeBounds(a,c,e,0),Ba.min.set(e[0],e[1],e[2]),Ba.max.set(e[3],e[4],e[5]);let d=bd.containsBox(Ba);console.assert(d,"Leaf bounds does not fully contain primitives."),n=n&&d}if(h){me(0,h.boundingData,Ba);let d=Ba.containsBox(bd);console.assert(d,"Parent bounds does not fully contain child."),n=n&&d}}),n}function Wg(i){let t=[];return i.traverse((e,n,r,s,o)=>{let a={bounds:me(0,r,new ne)};n?(a.count=o,a.offset=s):(a.left=null,a.right=null),t[e]=a;let c=t[e-1];c&&(c.left===null?c.left=a:c.right=a)}),t[0]}var rT=parseInt("187")>=166,to={Mesh:pe.prototype.raycast,Line:Ki.prototype.raycast,LineSegments:Ts.prototype.raycast,LineLoop:ws.prototype.raycast,Points:Es.prototype.raycast,BatchedMesh:Uo.prototype.raycast},an=new pe,Du=[];function sT(i,t){if(this.isBatchedMesh)oT.call(this,i,t);else{let{geometry:e}=this;if(e.boundsTree)e.boundsTree.raycastObject3D(this,i,t);else{let n;if(this instanceof pe)n=to.Mesh;else if(this instanceof Ts)n=to.LineSegments;else if(this instanceof ws)n=to.LineLoop;else if(this instanceof Ki)n=to.Line;else if(this instanceof Es)n=to.Points;else throw new Error("BVH: Fallback raycast function not found.");n.call(this,i,t)}}}function oT(i,t){if(this.boundsTrees){let e=this.boundsTrees,n=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;an.material=this.material,an.geometry=this.geometry;let o=an.geometry.boundsTree,a=an.geometry.drawRange;an.geometry.boundingSphere===null&&(an.geometry.boundingSphere=new nn);for(let c=0,l=n.length;c<l;c++){if(!this.getVisibleAt(c))continue;let h=n[c].geometryIndex;if(an.geometry.boundsTree=e[h],this.getMatrixAt(c,an.matrixWorld).premultiply(s),!an.geometry.boundsTree){this.getBoundingBoxAt(h,an.geometry.boundingBox),this.getBoundingSphereAt(h,an.geometry.boundingSphere);let d=r[h];an.geometry.setDrawRange(d.start,d.count)}an.raycast(i,Du);for(let d=0,p=Du.length;d<p;d++){let g=Du[d];g.object=this,g.batchId=c,t.push(g)}Du.length=0}an.geometry.boundsTree=o,an.geometry.drawRange=a,an.material=null,an.geometry=null}else to.BatchedMesh.call(this,i,t)}function aT(i={}){let{type:t=ci}=i;return this.boundsTree=new t(this,i),this.boundsTree}function cT(){this.boundsTree=null}function lT(i=-1,t={}){if(!rT)throw new Error("BatchedMesh: Three r166+ is required to compute bounds trees.");t={...t,range:null};let e=this._drawRanges||this._geometryInfo,n=this._geometryCount;this.boundsTrees||(this.boundsTrees=new Array(n).fill(null));let r=this.boundsTrees;for(;r.length<n;)r.push(null);if(i<0){for(let s=0;s<n;s++)t.range=e[s],r[s]=new ci(this.geometry,t);return r}else return i<e.length&&(t.range=e[i],r[i]=new ci(this.geometry,t)),r[i]||null}function uT(i=-1){i<0?this.boundsTrees.fill(null):i<this.boundsTrees.length&&(this.boundsTrees[i]=null)}function hT(i){switch(i){case 1:return"R";case 2:return"RG";case 3:return"RGBA";case 4:return"RGBA"}throw new Error}function fT(i){switch(i){case 1:return Us;case 2:return _i;case 3:return Ze;case 4:return Ze}}function Xg(i){switch(i){case 1:return Nr;case 2:return rr;case 3:return sr;case 4:return sr}}var eo=class extends Pn{constructor(){super(),this.minFilter=Ce,this.magFilter=Ce,this.generateMipmaps=!1,this.overrideItemSize=null,this._forcedType=null}updateFrom(t){let e=this.overrideItemSize,n=t.itemSize,r=t.count;if(e!==null){if(n*r%e!==0)throw new Error("VertexAttributeTexture: overrideItemSize must divide evenly into buffer length.");t.itemSize=e,t.count=r*n/e}let s=t.itemSize,o=t.count,a=t.normalized,c=t.array.constructor,l=c.BYTES_PER_ELEMENT,h=this._forcedType,d=s;if(h===null)switch(c){case Float32Array:h=ze;break;case Uint8Array:case Uint16Array:case Uint32Array:h=Je;break;case Int8Array:case Int16Array:case Int32Array:h=Bi;break}let p,g,x,S,_=hT(s);switch(h){case ze:x=1,g=fT(s),a&&l===1?(S=c,_+="8",c===Uint8Array?p=on:(p=Ls,_+="_SNORM")):(S=Float32Array,_+="32F",p=ze);break;case Bi:_+=l*8+"I",x=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=Xg(s),l===1?(S=Int8Array,p=Ls):l===2?(S=Int16Array,p=oa):(S=Int32Array,p=Bi);break;case Je:_+=l*8+"UI",x=a?Math.pow(2,c.BYTES_PER_ELEMENT*8-1):1,g=Xg(s),l===1?(S=Uint8Array,p=on):l===2?(S=Uint16Array,p=ir):(S=Uint32Array,p=Je);break}d===3&&(g===Ze||g===sr)&&(d=4);let y=Math.ceil(Math.sqrt(o))||1,M=d*y*y,m=new S(M),u=t.normalized;t.normalized=!1;for(let v=0;v<o;v++){let f=d*v;m[f]=t.getX(v)/x,s>=2&&(m[f+1]=t.getY(v)/x),s>=3&&(m[f+2]=t.getZ(v)/x,d===4&&(m[f+3]=1)),s>=4&&(m[f+3]=t.getW(v)/x)}t.normalized=u,this.internalFormat=_,this.format=g,this.type=p,this.image.width=y,this.image.height=y,this.image.data=m,this.needsUpdate=!0,this.dispose(),t.itemSize=n,t.count=r}},Fa=class extends eo{constructor(){super(),this._forcedType=Je}},Td=class extends eo{constructor(){super(),this._forcedType=Bi}},Oa=class extends eo{constructor(){super(),this._forcedType=ze}};var wd=class{constructor(){this.index=new Fa,this.position=new Oa,this.bvhBounds=new Pn,this.bvhContents=new Pn,this._cachedIndexAttr=null,this.index.overrideItemSize=3}updateFrom(t){let{geometry:e}=t;if(pT(t,this.bvhBounds,this.bvhContents),this.position.updateFrom(e.attributes.position),t.indirect){let n=t._indirectBuffer;if(this._cachedIndexAttr===null||this._cachedIndexAttr.count!==n.length)if(e.index)this._cachedIndexAttr=e.index.clone();else{let r=Jf(Sa(e));this._cachedIndexAttr=new ye(r,1,!1)}dT(e,n,this._cachedIndexAttr),this.index.updateFrom(this._cachedIndexAttr)}else this.index.updateFrom(e.index)}dispose(){let{index:t,position:e,bvhBounds:n,bvhContents:r}=this;t&&t.dispose(),e&&e.dispose(),n&&n.dispose(),r&&r.dispose()}};function dT(i,t,e){let n=e.array,r=i.index?i.index.array:null;for(let s=0,o=t.length;s<o;s++){let a=3*s,c=3*t[s];for(let l=0;l<3;l++)n[a+l]=r?r[c+l]:c+l}}function pT(i,t,e){let n=i._roots;if(n.length!==1)throw new Error("MeshBVHUniformStruct: Multi-root BVHs not supported.");let r=n[0],s=new Uint16Array(r),o=new Uint32Array(r),a=new Float32Array(r),c=r.byteLength/32,l=2*Math.ceil(Math.sqrt(c/2)),h=new Float32Array(4*l*l),d=Math.ceil(Math.sqrt(c)),p=new Uint32Array(2*d*d);for(let g=0;g<c;g++){let x=g*32/4,S=x*2,_=x;for(let y=0;y<3;y++)h[8*g+0+y]=a[_+0+y],h[8*g+4+y]=a[_+3+y];if(fe(S,s)){let y=Te(S,s),M=xe(x,o),m=-65536|y;p[g*2+0]=m,p[g*2+1]=M}else{let y=o[x+6],M=or(x,o);p[g*2+0]=M,p[g*2+1]=y}}t.image.data=h,t.image.width=l,t.image.height=l,t.format=Ze,t.type=ze,t.internalFormat="RGBA32F",t.minFilter=Ce,t.magFilter=Ce,t.generateMipmaps=!1,t.needsUpdate=!0,t.dispose(),e.image.data=p,e.image.width=d,e.image.height=d,e.format=rr,e.type=Je,e.internalFormat="RG32UI",e.minFilter=Ce,e.magFilter=Ce,e.generateMipmaps=!1,e.needsUpdate=!0,e.dispose()}var Hr=new D,kr=new D,Gr=new D,qg=new de,Lu=new D,Ed=new D,Yg=new de,Zg=new de,Uu=new Nt,$g=new Nt;function za(i,t){if(!i&&!t)return;let e=i.count===t.count,n=i.normalized===t.normalized,r=i.array.constructor===t.array.constructor,s=i.itemSize===t.itemSize;if(!e||!n||!r||!s)throw new Error}function Va(i,t=null){let e=i.array.constructor,n=i.normalized,r=i.itemSize,s=t===null?i.count:t;return new ye(new e(r*s),r,n)}function Kg(i,t,e=0){if(i.isInterleavedBufferAttribute){let n=i.itemSize;for(let r=0,s=i.count;r<s;r++){let o=r+e;t.setX(o,i.getX(r)),n>=2&&t.setY(o,i.getY(r)),n>=3&&t.setZ(o,i.getZ(r)),n>=4&&t.setW(o,i.getW(r))}}else{let n=t.array,r=n.constructor,s=n.BYTES_PER_ELEMENT*i.itemSize*e;new r(n.buffer,s,i.array.length).set(i.array)}}function mT(i,t,e){let n=i.elements,r=t.elements;for(let s=0,o=r.length;s<o;s++)n[s]+=r[s]*e}function Jg(i,t,e){let n=i.skeleton,r=i.geometry,s=n.bones,o=n.boneInverses;Yg.fromBufferAttribute(r.attributes.skinIndex,t),Zg.fromBufferAttribute(r.attributes.skinWeight,t),Uu.elements.fill(0);for(let a=0;a<4;a++){let c=Zg.getComponent(a);if(c!==0){let l=Yg.getComponent(a);$g.multiplyMatrices(s[l].matrixWorld,o[l]),mT(Uu,$g,c)}}return Uu.multiply(i.bindMatrix).premultiply(i.bindMatrixInverse),e.transformDirection(Uu),e}function Ad(i,t,e,n,r){Lu.set(0,0,0);for(let s=0,o=i.length;s<o;s++){let a=t[s],c=i[s];a!==0&&(Ed.fromBufferAttribute(c,n),e?Lu.addScaledVector(Ed,a):Lu.addScaledVector(Ed.sub(r),a))}r.add(Lu)}function gT(i,t={useGroups:!1,updateIndex:!1,skipAttributes:[]},e=new Ae){let n=i[0].index!==null,{useGroups:r=!1,updateIndex:s=!1,skipAttributes:o=[]}=t,a=new Set(Object.keys(i[0].attributes)),c={},l=0;e.clearGroups();for(let h=0;h<i.length;++h){let d=i[h],p=0;if(n!==(d.index!==null))throw new Error("StaticGeometryGenerator: All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.");for(let g in d.attributes){if(!a.has(g))throw new Error('StaticGeometryGenerator: All geometries must have compatible attributes; make sure "'+g+'" attribute exists among all geometries, or in none of them.');c[g]===void 0&&(c[g]=[]),c[g].push(d.attributes[g]),p++}if(p!==a.size)throw new Error("StaticGeometryGenerator: Make sure all geometries have the same number of attributes.");if(r){let g;if(n)g=d.index.count;else if(d.attributes.position!==void 0)g=d.attributes.position.count;else throw new Error("StaticGeometryGenerator: The geometry must have either an index or a position attribute");e.addGroup(l,g,h),l+=g}}if(n){let h=!1;if(!e.index){let d=0;for(let p=0;p<i.length;++p)d+=i[p].index.count;e.setIndex(new ye(new Uint32Array(d),1,!1)),h=!0}if(s||h){let d=e.index,p=0,g=0;for(let x=0;x<i.length;++x){let S=i[x],_=S.index;if(o[x]!==!0)for(let y=0;y<_.count;++y)d.setX(p,_.getX(y)+g),p++;g+=S.attributes.position.count}}}for(let h in c){let d=c[h];if(!(h in e.attributes)){let x=0;for(let S in d)x+=d[S].count;e.setAttribute(h,Va(c[h][0],x))}let p=e.attributes[h],g=0;for(let x=0,S=d.length;x<S;x++){let _=d[x];o[x]!==!0&&Kg(_,p,g),g+=_.count}}return e}function xT(i,t){if(i===null||t===null)return i===t;if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function _T(i){let{index:t,attributes:e}=i;if(t)for(let n=0,r=t.count;n<r;n+=3){let s=t.getX(n),o=t.getX(n+2);t.setX(n,o),t.setX(n+2,s)}else for(let n in e){let r=e[n],s=r.itemSize;for(let o=0,a=r.count;o<a;o+=3)for(let c=0;c<s;c++){let l=r.getComponent(o,c),h=r.getComponent(o+2,c);r.setComponent(o,c,h),r.setComponent(o+2,c,l)}}return i}var Rd=class{constructor(t){this.matrixWorld=new Nt,this.geometryHash=null,this.boneMatrices=null,this.primitiveCount=-1,this.mesh=t,this.update()}update(){let t=this.mesh,e=t.geometry,n=t.skeleton,r=(e.index?e.index.count:e.attributes.position.count)/3;if(this.matrixWorld.copy(t.matrixWorld),this.geometryHash=e.attributes.position.version,this.primitiveCount=r,n){n.boneTexture||n.computeBoneTexture(),n.update();let s=n.boneMatrices;!this.boneMatrices||this.boneMatrices.length!==s.length?this.boneMatrices=s.slice():this.boneMatrices.set(s)}else this.boneMatrices=null}didChange(){let t=this.mesh,e=t.geometry,n=(e.index?e.index.count:e.attributes.position.count)/3;return!(this.matrixWorld.equals(t.matrixWorld)&&this.geometryHash===e.attributes.position.version&&xT(t.skeleton&&t.skeleton.boneMatrices||null,this.boneMatrices)&&this.primitiveCount===n)}},Id=class{constructor(t){Array.isArray(t)||(t=[t]);let e=[];t.forEach(n=>{n.traverseVisible(r=>{r.isMesh&&e.push(r)})}),this.meshes=e,this.useGroups=!0,this.applyWorldTransforms=!0,this.attributes=["position","normal","color","tangent","uv","uv2"],this._intermediateGeometry=new Array(e.length).fill().map(()=>new Ae),this._diffMap=new WeakMap}getMaterials(){let t=[];return this.meshes.forEach(e=>{Array.isArray(e.material)?t.push(...e.material):t.push(e.material)}),t}generate(t=new Ae){let e=[],{meshes:n,useGroups:r,_intermediateGeometry:s,_diffMap:o}=this;for(let a=0,c=n.length;a<c;a++){let l=n[a],h=s[a],d=o.get(l);!d||d.didChange(l)?(this._convertToStaticGeometry(l,h),e.push(!1),d?d.update():o.set(l,new Rd(l))):e.push(!0)}if(s.length===0){t.setIndex(null);let a=t.attributes;for(let c in a)t.deleteAttribute(c);for(let c in this.attributes)t.setAttribute(this.attributes[c],new ye(new Float32Array(0),4,!1))}else gT(s,{useGroups:r,skipAttributes:e},t);for(let a in t.attributes)t.attributes[a].needsUpdate=!0;return t}_convertToStaticGeometry(t,e=new Ae){let n=t.geometry,r=this.applyWorldTransforms,s=this.attributes.includes("normal"),o=this.attributes.includes("tangent"),a=n.attributes,c=e.attributes;!e.index&&n.index&&(e.index=n.index.clone()),c.position||e.setAttribute("position",Va(a.position)),s&&!c.normal&&a.normal&&e.setAttribute("normal",Va(a.normal)),o&&!c.tangent&&a.tangent&&e.setAttribute("tangent",Va(a.tangent)),za(n.index,e.index),za(a.position,c.position),s&&za(a.normal,c.normal),o&&za(a.tangent,c.tangent);let l=a.position,h=s?a.normal:null,d=o?a.tangent:null,p=n.morphAttributes.position,g=n.morphAttributes.normal,x=n.morphAttributes.tangent,S=n.morphTargetsRelative,_=t.morphTargetInfluences,y=new Zt;y.getNormalMatrix(t.matrixWorld),n.index&&e.index.array.set(n.index.array);for(let M=0,m=a.position.count;M<m;M++)Hr.fromBufferAttribute(l,M),h&&kr.fromBufferAttribute(h,M),d&&(qg.fromBufferAttribute(d,M),Gr.fromBufferAttribute(d,M)),_&&(p&&Ad(p,_,S,M,Hr),g&&Ad(g,_,S,M,kr),x&&Ad(x,_,S,M,Gr)),t.isSkinnedMesh&&(t.applyBoneTransform(M,Hr),h&&Jg(t,M,kr),d&&Jg(t,M,Gr)),r&&Hr.applyMatrix4(t.matrixWorld),c.position.setXYZ(M,Hr.x,Hr.y,Hr.z),h&&(r&&kr.applyNormalMatrix(y),c.normal.setXYZ(M,kr.x,kr.y,kr.z)),d&&(r&&Gr.transformDirection(t.matrixWorld),c.tangent.setXYZW(M,Gr.x,Gr.y,Gr.z,qg.w));for(let M in this.attributes){let m=this.attributes[M];m==="position"||m==="tangent"||m==="normal"||!(m in a)||(c[m]||e.setAttribute(m,Va(a[m])),za(a[m],c[m]),Kg(a[m],c[m]))}return t.matrixWorld.determinant()<0&&_T(e),e}};var Bu={};xp(Bu,{bvh_distance_functions:()=>Pd,bvh_ray_functions:()=>Nd,bvh_struct_definitions:()=>Dd,common_functions:()=>Cd});var Cd=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var Pd=`

float dot2( vec3 v ) {

	return dot( v, v );

}

// implementation from https://www.shadertoy.com/view/ttfGWl, though method 2 has been removed
// and is now available at this fork: https://www.shadertoy.com/view/WlB3zW
vec3 closestPointToTriangle( vec3 p, vec3 v0, vec3 v1, vec3 v2, out vec3 barycoord ) {

    vec3 v10 = v1 - v0;
    vec3 v21 = v2 - v1;
    vec3 v02 = v0 - v2;

	vec3 p0 = p - v0;
	vec3 p1 = p - v1;
	vec3 p2 = p - v2;

    vec3 nor = cross( v10, v02 );

    // method 2, in barycentric space
    vec3  q = cross( nor, p0 );
    float d = 1.0 / dot2( nor );
    float u = d * dot( q, v02 );
    float v = d * dot( q, v10 );
    float w = 1.0 - u - v;

	if( u < 0.0 ) {

		w = clamp( dot( p2, v02 ) / dot2( v02 ), 0.0, 1.0 );
		u = 0.0;
		v = 1.0 - w;

	} else if( v < 0.0 ) {

		u = clamp( dot( p0, v10 ) / dot2( v10 ), 0.0, 1.0 );
		v = 0.0;
		w = 1.0 - u;

	} else if( w < 0.0 ) {

		v = clamp( dot( p1, v21 ) / dot2( v21 ), 0.0, 1.0 );
		w = 0.0;
		u = 1.0 - v;

	}

	// output the barycoord in v0, v1, v2 weight order
	barycoord = vec3( w, u, v );
    return u * v1 + v * v2 + w * v0;

}

float distanceToTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// point and cut off range
	vec3 point, float closestDistanceSquared,

	// outputs
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord, inout float side, inout vec3 outPoint
) {

	bool found = false;
	vec3 localBarycoord;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		// get the closest point and barycoord
		vec3 closestPoint = closestPointToTriangle( point, a, b, c, localBarycoord );
		vec3 delta = point - closestPoint;
		float sqDist = dot2( delta );
		if ( sqDist < closestDistanceSquared ) {

			// set the output results
			closestDistanceSquared = sqDist;
			faceIndices = uvec4( indices.xyz, i );
			faceNormal = normalize( cross( a - b, b - c ) );
			barycoord = localBarycoord;
			outPoint = closestPoint;
			side = sign( dot( faceNormal, delta ) );

		}

	}

	return closestDistanceSquared;

}

float distanceSqToBounds( vec3 point, vec3 boundsMin, vec3 boundsMax ) {

	vec3 clampedPoint = clamp( point, boundsMin, boundsMax );
	vec3 delta = point - clampedPoint;
	return dot( delta, delta );

}

float distanceSqToBVHNodeBoundsPoint( vec3 point, sampler2D bvhBounds, uint currNodeIndex ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return distanceSqToBounds( point, boundsMin, boundsMax );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhClosestPointToPoint(		bvh,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)	_bvhClosestPointToPoint(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		point, maxDistance, faceIndices, faceNormal, barycoord, side, outPoint	)

float _bvhClosestPointToPoint(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// point to check
	vec3 point, float maxDistance,

	// output variables
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout vec3 outPoint
 ) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float closestDistanceSquared = maxDistance * maxDistance;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, currNodeIndex );
		if ( boundsHitDistance > closestDistanceSquared ) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );
		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;
			closestDistanceSquared = distanceToTriangles(
				bvh_position, bvh_index, offset, count, point, closestDistanceSquared,

				// outputs
				faceIndices, faceNormal, barycoord, side, outPoint
			);

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;
			bool leftToRight = distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, leftIndex ) < distanceSqToBVHNodeBoundsPoint( point, bvh_bvhBounds, rightIndex );//rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;
			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return sqrt( closestDistanceSquared );

}
`;var Nd=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int pointer = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( pointer > - 1 && pointer < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ pointer ];
		pointer --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = currNodeIndex + boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			pointer ++;
			stack[ pointer ] = c2;

			pointer ++;
			stack[ pointer ] = c1;

		}

	}

	return found;

}
`;var Dd=`
struct BVH {

	usampler2D index;
	sampler2D position;

	sampler2D bvhBounds;
	usampler2D bvhContents;

};
`;var yT=Dd,vT=Pd,ST=`
	${Cd}
	${Nd}
`;var Qg=Math.pow(10,-Math.log10(1e-6)),MT=5e-7*Qg;function li(i){return~~(i*Qg+MT)}function jg(i){return`${li(i.x)},${li(i.y)}`}function Ud(i){return`${li(i.x)},${li(i.y)},${li(i.z)}`}function tx(i){return`${li(i.x)},${li(i.y)},${li(i.z)},${li(i.w)}`}function ex(i,t,e){e.direction.subVectors(t,i).normalize();let n=i.dot(e.direction);return e.origin.copy(i).addScaledVector(e.direction,-n),e}function Fu(){return typeof SharedArrayBuffer<"u"}function nx(i){if(i.buffer instanceof SharedArrayBuffer)return i;let t=i.constructor,e=i.buffer,n=new SharedArrayBuffer(e.byteLength),r=new Uint8Array(e);return new Uint8Array(n).set(r,0),new t(n)}function bT(i){return i.index?i.index.count:i.attributes.position.count}function no(i){return bT(i)/3}var TT=1e-8,wT=new D;function rx(i){return~~(i/3)}function sx(i){return i%3}function ix(i,t){return i.start-t.start}function Bd(i,t){return wT.subVectors(t,i.origin).dot(i.direction)}function ox(i,t,e,n=TT){i.sort(ix),t.sort(ix);for(let a=0;a<i.length;a++){let c=i[a];for(let l=0;l<t.length;l++){let h=t[l];if(!(h.start>c.end)){if(c.end<h.start||h.end<c.start)continue;if(c.start<=h.start&&c.end>=h.end)s(h.end,c.end)||i.splice(a+1,0,{start:h.end,end:c.end,index:c.index}),c.end=h.start,h.start=0,h.end=0;else if(c.start>=h.start&&c.end<=h.end)s(c.end,h.end)||t.splice(l+1,0,{start:c.end,end:h.end,index:h.index}),h.end=c.start,c.start=0,c.end=0;else if(c.start<=h.start&&c.end<=h.end){let d=c.end;c.end=h.start,h.start=d}else if(c.start>=h.start&&c.end>=h.end){let d=h.end;h.end=c.start,c.start=d}else throw new Error}if(e.has(c.index)||e.set(c.index,[]),e.has(h.index)||e.set(h.index,[]),e.get(c.index).push(h.index),e.get(h.index).push(c.index),o(h)&&(t.splice(l,1),l--),o(c)){i.splice(a,1),a--;break}}}r(i),r(t);function r(a){for(let c=0;c<a.length;c++)o(a[c])&&(a.splice(c,1),c--)}function s(a,c){return Math.abs(c-a)<n}function o(a){return Math.abs(a.end-a.start)<n}}var Ou=class{constructor(){this._rays=[]}addRay(t){this._rays.push(t)}findClosestRay(t){let e=this._rays,n=t.clone();n.direction.multiplyScalar(-1);let r=1/0,s=null;for(let c=0,l=e.length;c<l;c++){let h=e[c];if(o(h,t)&&o(h,n))continue;let d=a(h,t),p=a(h,n),g=Math.min(d,p);g<r&&(r=g,s=h)}return s;function o(c,l){let h=c.origin.distanceTo(l.origin)>1e-5;return c.direction.angleTo(l.direction)>1e-4||h}function a(c,l){let h=c.origin.distanceTo(l.origin),d=c.direction.angleTo(l.direction);return h/1e-5+d/1e-4}}};var Fd=new D,Od=new D,zu=new Xe;function ax(i,t,e){let n=i.attributes,r=i.index,s=n.position,o=new Map,a=new Map,c=Array.from(t),l=new Ou;for(let h=0,d=c.length;h<d;h++){let p=c[h],g=rx(p),x=sx(p),S=3*g+x,_=3*g+(x+1)%3;r&&(S=r.getX(S),_=r.getX(_)),Fd.fromBufferAttribute(s,S),Od.fromBufferAttribute(s,_),ex(Fd,Od,zu);let y,M=l.findClosestRay(zu);M===null&&(M=zu.clone(),l.addRay(M)),a.has(M)||a.set(M,{forward:[],reverse:[],ray:M}),y=a.get(M);let m=Bd(M,Fd),u=Bd(M,Od);m>u&&([m,u]=[u,m]),zu.direction.dot(M.direction)<0?y.reverse.push({start:m,end:u,index:p}):y.forward.push({start:m,end:u,index:p})}return a.forEach(({forward:h,reverse:d},p)=>{ox(h,d,o,e),h.length===0&&d.length===0&&a.delete(p)}),{disjointConnectivityMap:o,fragmentMap:a}}var ET=new ut,zd=new D,AT=new de,Vd=["","",""],Vu=class{constructor(){this.data=null,this.disjointConnections=null,this.unmatchedDisjointEdges=null,this.unmatchedEdges=-1,this.matchedEdges=-1,this.useDrawRange=!0,this.useAllAttributes=!1,this.matchDisjointEdges=!1,this.degenerateEpsilon=1e-8}getSiblingTriangleIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:~~(n/3)}getSiblingEdgeIndex(t,e){let n=this.data[t*3+e];return n===-1?-1:n%3}getDisjointSiblingTriangleIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>~~(s/3)):[]}getDisjointSiblingEdgeIndices(t,e){let n=t*3+e,r=this.disjointConnections.get(n);return r?r.map(s=>s%3):[]}isFullyConnected(){return this.unmatchedEdges===0}updateFrom(t){let{useAllAttributes:e,useDrawRange:n,matchDisjointEdges:r,degenerateEpsilon:s}=this,o=e?m:M,a=new Map,{attributes:c}=t,l=e?Object.keys(c):null,h=t.index,d=c.position,p=no(t),g=p,x=0;n&&(x=t.drawRange.start,t.drawRange.count!==1/0&&(p=~~(t.drawRange.count/3)));let S=this.data;(!S||S.length<3*g)&&(S=new Int32Array(3*g)),S.fill(-1);let _=0,y=new Set;for(let u=x,v=p*3+x;u<v;u+=3){let f=u;for(let T=0;T<3;T++){let b=f+T;h&&(b=h.getX(b)),Vd[T]=o(b)}for(let T=0;T<3;T++){let b=(T+1)%3,E=Vd[T],w=Vd[b],A=`${w}_${E}`;if(a.has(A)){let R=f+T,I=a.get(A);S[R]=I,S[I]=R,a.delete(A),_+=2,y.delete(I)}else{let R=`${E}_${w}`,I=f+T;a.set(R,I),y.add(I)}}}if(r){let{fragmentMap:u,disjointConnectivityMap:v}=ax(t,y,s);y.clear(),u.forEach(({forward:f,reverse:T})=>{f.forEach(({index:b})=>y.add(b)),T.forEach(({index:b})=>y.add(b))}),this.unmatchedDisjointEdges=u,this.disjointConnections=v,_=p*3-y.size}this.matchedEdges=_,this.unmatchedEdges=y.size,this.data=S;function M(u){return zd.fromBufferAttribute(d,u),Ud(zd)}function m(u){let v="";for(let f=0,T=l.length;f<T;f++){let b=c[l[f]],E;switch(b.itemSize){case 1:E=li(b.getX(u));break;case 2:E=jg(ET.fromBufferAttribute(b,u));break;case 3:E=Ud(zd.fromBufferAttribute(b,u));break;case 4:E=tx(AT.fromBufferAttribute(b,u));break}v!==""&&(v+="|"),v+=E}return v}}};var hr=class extends pe{constructor(...t){super(...t),this.isBrush=!0,this._previousMatrix=new Nt,this._previousMatrix.elements.fill(0),this._halfEdges=null,this._boundsTree=null,this._groupIndices=null,this._hash=null}markUpdated(){this._previousMatrix.copy(this.matrix)}isDirty(){let{matrix:t,_previousMatrix:e}=this,n=t.elements,r=e.elements;for(let s=0;s<16;s++)if(n[s]!==r[s])return!0;return!1}prepareGeometry(){let t=this.geometry,e=t.attributes,n=Fu(),r=t.index,s=t.attributes.position,o=r?`${r.uuid}_${r.count}_${r.version}`:"-1_-1_-1",a=`${s.uuid}_${s.count}_${s.version}`,c=`${t.uuid}_${o}_${a}`;if(this._hash===c)return;if(this._hash=c,n)for(let p in e){let g=e[p];if(g.isInterleavedBufferAttribute)throw new Error("Brush: InterleavedBufferAttributes are not supported.");g.array=nx(g.array)}t.boundsTree=new ci(t,{targetLeafSize:3,indirect:!0,useSharedArrayBuffer:n}),t.halfEdges||(t.halfEdges=new Vu),t.halfEdges.updateFrom(t);let l=no(t);(!t.groupIndices||t.groupIndices.length!==l)&&(t.groupIndices=new Uint16Array(l));let h=t.groupIndices,d=t.groups;for(let p=0,g=d.length;p<g;p++){let{start:x,count:S}=d[p];for(let _=x/3,y=(x+S)/3;_<y;_++)h[_]=p}}disposeCacheData(){let{geometry:t}=this;t.halfEdges=null,t.boundsTree=null,t.groupIndices=null}};var RT=Object.getOwnPropertyNames,Fn=(i,t)=>function(){return t||(0,i[RT(i)[0]])((t={exports:{}}).exports,t),t.exports},Hu=Fn({"node_modules/binary-search-bounds/search-bounds.js"(i,t){"use strict";function e(c,l,h,d,p){for(var g=p+1;d<=p;){var x=d+p>>>1,S=c[x],_=h!==void 0?h(S,l):S-l;_>=0?(g=x,p=x-1):d=x+1}return g}function n(c,l,h,d,p){for(var g=p+1;d<=p;){var x=d+p>>>1,S=c[x],_=h!==void 0?h(S,l):S-l;_>0?(g=x,p=x-1):d=x+1}return g}function r(c,l,h,d,p){for(var g=d-1;d<=p;){var x=d+p>>>1,S=c[x],_=h!==void 0?h(S,l):S-l;_<0?(g=x,d=x+1):p=x-1}return g}function s(c,l,h,d,p){for(var g=d-1;d<=p;){var x=d+p>>>1,S=c[x],_=h!==void 0?h(S,l):S-l;_<=0?(g=x,d=x+1):p=x-1}return g}function o(c,l,h,d,p){for(;d<=p;){var g=d+p>>>1,x=c[g],S=h!==void 0?h(x,l):x-l;if(S===0)return g;S<=0?d=g+1:p=g-1}return-1}function a(c,l,h,d,p,g){return typeof h=="function"?g(c,l,h,d===void 0?0:d|0,p===void 0?c.length-1:p|0):g(c,l,void 0,h===void 0?0:h|0,d===void 0?c.length-1:d|0)}t.exports={ge:function(c,l,h,d,p){return a(c,l,h,d,p,e)},gt:function(c,l,h,d,p){return a(c,l,h,d,p,n)},lt:function(c,l,h,d,p){return a(c,l,h,d,p,r)},le:function(c,l,h,d,p){return a(c,l,h,d,p,s)},eq:function(c,l,h,d,p){return a(c,l,h,d,p,o)}}}}),Hd=Fn({"node_modules/two-product/two-product.js"(i,t){"use strict";t.exports=n;var e=+(Math.pow(2,27)+1);function n(r,s,o){var a=r*s,c=e*r,l=c-r,h=c-l,d=r-h,p=e*s,g=p-s,x=p-g,S=s-x,_=a-h*x,y=_-d*x,M=y-h*S,m=d*S-M;return o?(o[0]=m,o[1]=a,o):[m,a]}}}),cx=Fn({"node_modules/robust-sum/robust-sum.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,c=o-a,l=s-a,h=r-c,d=h+l;return d?[d,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],s[0]);var c=o+a,l=new Array(c),h=0,d=0,p=0,g=Math.abs,x=r[d],S=g(x),_=s[p],y=g(_),M,m;S<y?(m=x,d+=1,d<o&&(x=r[d],S=g(x))):(m=_,p+=1,p<a&&(_=s[p],y=g(_))),d<o&&S<y||p>=a?(M=x,d+=1,d<o&&(x=r[d],S=g(x))):(M=_,p+=1,p<a&&(_=s[p],y=g(_)));for(var u=M+m,v=u-M,f=m-v,T=f,b=u,E,w,A,R,I;d<o&&p<a;)S<y?(M=x,d+=1,d<o&&(x=r[d],S=g(x))):(M=_,p+=1,p<a&&(_=s[p],y=g(_))),m=T,u=M+m,v=u-M,f=m-v,f&&(l[h++]=f),E=b+u,w=E-b,A=E-w,R=u-w,I=b-A,T=I+R,b=E;for(;d<o;)M=x,m=T,u=M+m,v=u-M,f=m-v,f&&(l[h++]=f),E=b+u,w=E-b,A=E-w,R=u-w,I=b-A,T=I+R,b=E,d+=1,d<o&&(x=r[d]);for(;p<a;)M=_,m=T,u=M+m,v=u-M,f=m-v,f&&(l[h++]=f),E=b+u,w=E-b,A=E-w,R=u-w,I=b-A,T=I+R,b=E,p+=1,p<a&&(_=s[p]);return T&&(l[h++]=T),b&&(l[h++]=b),h||(l[h++]=0),l.length=h,l}}}),IT=Fn({"node_modules/two-sum/two-sum.js"(i,t){"use strict";t.exports=e;function e(n,r,s){var o=n+r,a=o-n,c=o-a,l=r-a,h=n-c;return s?(s[0]=h+l,s[1]=o,s):[h+l,o]}}}),lx=Fn({"node_modules/robust-scale/robust-scale.js"(i,t){"use strict";var e=Hd(),n=IT();t.exports=r;function r(s,o){var a=s.length;if(a===1){var c=e(s[0],o);return c[0]?c:[c[1]]}var l=new Array(2*a),h=[.1,.1],d=[.1,.1],p=0;e(s[0],o,h),h[0]&&(l[p++]=h[0]);for(var g=1;g<a;++g){e(s[g],o,d);var x=h[1];n(x,d[0],h),h[0]&&(l[p++]=h[0]);var S=d[1],_=h[1],y=S+_,M=y-S,m=_-M;h[1]=y,m&&(l[p++]=m)}return h[1]&&(l[p++]=h[1]),p===0&&(l[p++]=0),l.length=p,l}}}),ux=Fn({"node_modules/robust-subtract/robust-diff.js"(i,t){"use strict";t.exports=n;function e(r,s){var o=r+s,a=o-r,c=o-a,l=s-a,h=r-c,d=h+l;return d?[d,o]:[o]}function n(r,s){var o=r.length|0,a=s.length|0;if(o===1&&a===1)return e(r[0],-s[0]);var c=o+a,l=new Array(c),h=0,d=0,p=0,g=Math.abs,x=r[d],S=g(x),_=-s[p],y=g(_),M,m;S<y?(m=x,d+=1,d<o&&(x=r[d],S=g(x))):(m=_,p+=1,p<a&&(_=-s[p],y=g(_))),d<o&&S<y||p>=a?(M=x,d+=1,d<o&&(x=r[d],S=g(x))):(M=_,p+=1,p<a&&(_=-s[p],y=g(_)));for(var u=M+m,v=u-M,f=m-v,T=f,b=u,E,w,A,R,I;d<o&&p<a;)S<y?(M=x,d+=1,d<o&&(x=r[d],S=g(x))):(M=_,p+=1,p<a&&(_=-s[p],y=g(_))),m=T,u=M+m,v=u-M,f=m-v,f&&(l[h++]=f),E=b+u,w=E-b,A=E-w,R=u-w,I=b-A,T=I+R,b=E;for(;d<o;)M=x,m=T,u=M+m,v=u-M,f=m-v,f&&(l[h++]=f),E=b+u,w=E-b,A=E-w,R=u-w,I=b-A,T=I+R,b=E,d+=1,d<o&&(x=r[d]);for(;p<a;)M=_,m=T,u=M+m,v=u-M,f=m-v,f&&(l[h++]=f),E=b+u,w=E-b,A=E-w,R=u-w,I=b-A,T=I+R,b=E,p+=1,p<a&&(_=-s[p]);return T&&(l[h++]=T),b&&(l[h++]=b),h||(l[h++]=0),l.length=h,l}}}),CT=Fn({"node_modules/robust-orientation/orientation.js"(i,t){"use strict";var e=Hd(),n=cx(),r=lx(),s=ux(),o=5,a=11102230246251565e-32,c=(3+16*a)*a,l=(7+56*a)*a;function h(u,v,f,T){return function(E,w,A){var R=u(u(v(w[1],A[0]),v(-A[1],w[0])),u(v(E[1],w[0]),v(-w[1],E[0]))),I=u(v(E[1],A[0]),v(-A[1],E[0])),N=T(R,I);return N[N.length-1]}}function d(u,v,f,T){return function(E,w,A,R){var I=u(u(f(u(v(A[1],R[0]),v(-R[1],A[0])),w[2]),u(f(u(v(w[1],R[0]),v(-R[1],w[0])),-A[2]),f(u(v(w[1],A[0]),v(-A[1],w[0])),R[2]))),u(f(u(v(w[1],R[0]),v(-R[1],w[0])),E[2]),u(f(u(v(E[1],R[0]),v(-R[1],E[0])),-w[2]),f(u(v(E[1],w[0]),v(-w[1],E[0])),R[2])))),N=u(u(f(u(v(A[1],R[0]),v(-R[1],A[0])),E[2]),u(f(u(v(E[1],R[0]),v(-R[1],E[0])),-A[2]),f(u(v(E[1],A[0]),v(-A[1],E[0])),R[2]))),u(f(u(v(w[1],A[0]),v(-A[1],w[0])),E[2]),u(f(u(v(E[1],A[0]),v(-A[1],E[0])),-w[2]),f(u(v(E[1],w[0]),v(-w[1],E[0])),A[2])))),U=T(I,N);return U[U.length-1]}}function p(u,v,f,T){return function(E,w,A,R,I){var N=u(u(u(f(u(f(u(v(R[1],I[0]),v(-I[1],R[0])),A[2]),u(f(u(v(A[1],I[0]),v(-I[1],A[0])),-R[2]),f(u(v(A[1],R[0]),v(-R[1],A[0])),I[2]))),w[3]),u(f(u(f(u(v(R[1],I[0]),v(-I[1],R[0])),w[2]),u(f(u(v(w[1],I[0]),v(-I[1],w[0])),-R[2]),f(u(v(w[1],R[0]),v(-R[1],w[0])),I[2]))),-A[3]),f(u(f(u(v(A[1],I[0]),v(-I[1],A[0])),w[2]),u(f(u(v(w[1],I[0]),v(-I[1],w[0])),-A[2]),f(u(v(w[1],A[0]),v(-A[1],w[0])),I[2]))),R[3]))),u(f(u(f(u(v(A[1],R[0]),v(-R[1],A[0])),w[2]),u(f(u(v(w[1],R[0]),v(-R[1],w[0])),-A[2]),f(u(v(w[1],A[0]),v(-A[1],w[0])),R[2]))),-I[3]),u(f(u(f(u(v(R[1],I[0]),v(-I[1],R[0])),w[2]),u(f(u(v(w[1],I[0]),v(-I[1],w[0])),-R[2]),f(u(v(w[1],R[0]),v(-R[1],w[0])),I[2]))),E[3]),f(u(f(u(v(R[1],I[0]),v(-I[1],R[0])),E[2]),u(f(u(v(E[1],I[0]),v(-I[1],E[0])),-R[2]),f(u(v(E[1],R[0]),v(-R[1],E[0])),I[2]))),-w[3])))),u(u(f(u(f(u(v(w[1],I[0]),v(-I[1],w[0])),E[2]),u(f(u(v(E[1],I[0]),v(-I[1],E[0])),-w[2]),f(u(v(E[1],w[0]),v(-w[1],E[0])),I[2]))),R[3]),u(f(u(f(u(v(w[1],R[0]),v(-R[1],w[0])),E[2]),u(f(u(v(E[1],R[0]),v(-R[1],E[0])),-w[2]),f(u(v(E[1],w[0]),v(-w[1],E[0])),R[2]))),-I[3]),f(u(f(u(v(A[1],R[0]),v(-R[1],A[0])),w[2]),u(f(u(v(w[1],R[0]),v(-R[1],w[0])),-A[2]),f(u(v(w[1],A[0]),v(-A[1],w[0])),R[2]))),E[3]))),u(f(u(f(u(v(A[1],R[0]),v(-R[1],A[0])),E[2]),u(f(u(v(E[1],R[0]),v(-R[1],E[0])),-A[2]),f(u(v(E[1],A[0]),v(-A[1],E[0])),R[2]))),-w[3]),u(f(u(f(u(v(w[1],R[0]),v(-R[1],w[0])),E[2]),u(f(u(v(E[1],R[0]),v(-R[1],E[0])),-w[2]),f(u(v(E[1],w[0]),v(-w[1],E[0])),R[2]))),A[3]),f(u(f(u(v(w[1],A[0]),v(-A[1],w[0])),E[2]),u(f(u(v(E[1],A[0]),v(-A[1],E[0])),-w[2]),f(u(v(E[1],w[0]),v(-w[1],E[0])),A[2]))),-R[3]))))),U=u(u(u(f(u(f(u(v(R[1],I[0]),v(-I[1],R[0])),A[2]),u(f(u(v(A[1],I[0]),v(-I[1],A[0])),-R[2]),f(u(v(A[1],R[0]),v(-R[1],A[0])),I[2]))),E[3]),f(u(f(u(v(R[1],I[0]),v(-I[1],R[0])),E[2]),u(f(u(v(E[1],I[0]),v(-I[1],E[0])),-R[2]),f(u(v(E[1],R[0]),v(-R[1],E[0])),I[2]))),-A[3])),u(f(u(f(u(v(A[1],I[0]),v(-I[1],A[0])),E[2]),u(f(u(v(E[1],I[0]),v(-I[1],E[0])),-A[2]),f(u(v(E[1],A[0]),v(-A[1],E[0])),I[2]))),R[3]),f(u(f(u(v(A[1],R[0]),v(-R[1],A[0])),E[2]),u(f(u(v(E[1],R[0]),v(-R[1],E[0])),-A[2]),f(u(v(E[1],A[0]),v(-A[1],E[0])),R[2]))),-I[3]))),u(u(f(u(f(u(v(A[1],I[0]),v(-I[1],A[0])),w[2]),u(f(u(v(w[1],I[0]),v(-I[1],w[0])),-A[2]),f(u(v(w[1],A[0]),v(-A[1],w[0])),I[2]))),E[3]),f(u(f(u(v(A[1],I[0]),v(-I[1],A[0])),E[2]),u(f(u(v(E[1],I[0]),v(-I[1],E[0])),-A[2]),f(u(v(E[1],A[0]),v(-A[1],E[0])),I[2]))),-w[3])),u(f(u(f(u(v(w[1],I[0]),v(-I[1],w[0])),E[2]),u(f(u(v(E[1],I[0]),v(-I[1],E[0])),-w[2]),f(u(v(E[1],w[0]),v(-w[1],E[0])),I[2]))),A[3]),f(u(f(u(v(w[1],A[0]),v(-A[1],w[0])),E[2]),u(f(u(v(E[1],A[0]),v(-A[1],E[0])),-w[2]),f(u(v(E[1],w[0]),v(-w[1],E[0])),A[2]))),-I[3])))),B=T(N,U);return B[B.length-1]}}function g(u){var v=u===3?h:u===4?d:p;return v(n,e,r,s)}var x=g(3),S=g(4),_=[function(){return 0},function(){return 0},function(v,f){return f[0]-v[0]},function(v,f,T){var b=(v[1]-T[1])*(f[0]-T[0]),E=(v[0]-T[0])*(f[1]-T[1]),w=b-E,A;if(b>0){if(E<=0)return w;A=b+E}else if(b<0){if(E>=0)return w;A=-(b+E)}else return w;var R=c*A;return w>=R||w<=-R?w:x(v,f,T)},function(v,f,T,b){var E=v[0]-b[0],w=f[0]-b[0],A=T[0]-b[0],R=v[1]-b[1],I=f[1]-b[1],N=T[1]-b[1],U=v[2]-b[2],B=f[2]-b[2],F=T[2]-b[2],W=w*N,z=A*I,J=A*R,q=E*N,G=E*I,j=w*R,V=U*(W-z)+B*(J-q)+F*(G-j),$=(Math.abs(W)+Math.abs(z))*Math.abs(U)+(Math.abs(J)+Math.abs(q))*Math.abs(B)+(Math.abs(G)+Math.abs(j))*Math.abs(F),it=l*$;return V>it||-V>it?V:S(v,f,T,b)}];function y(u){var v=_[u.length];return v||(v=_[u.length]=g(u.length)),v.apply(void 0,u)}function M(u,v,f,T,b,E,w){return function(R,I,N,U,B){switch(arguments.length){case 0:case 1:return 0;case 2:return T(R,I);case 3:return b(R,I,N);case 4:return E(R,I,N,U);case 5:return w(R,I,N,U,B)}for(var F=new Array(arguments.length),W=0;W<arguments.length;++W)F[W]=arguments[W];return u(F)}}function m(){for(;_.length<=o;)_.push(g(_.length));t.exports=M.apply(void 0,[y].concat(_));for(var u=0;u<=o;++u)t.exports[u]=_[u]}m()}}),PT=Fn({"node_modules/cdt2d/lib/monotone.js"(i,t){"use strict";var e=Hu(),n=CT()[3],r=0,s=1,o=2;t.exports=S;function a(_,y,M,m,u){this.a=_,this.b=y,this.idx=M,this.lowerIds=m,this.upperIds=u}function c(_,y,M,m){this.a=_,this.b=y,this.type=M,this.idx=m}function l(_,y){var M=_.a[0]-y.a[0]||_.a[1]-y.a[1]||_.type-y.type;return M||_.type!==r&&(M=n(_.a,_.b,y.b),M)?M:_.idx-y.idx}function h(_,y){return n(_.a,_.b,y)}function d(_,y,M,m,u){for(var v=e.lt(y,m,h),f=e.gt(y,m,h),T=v;T<f;++T){for(var b=y[T],E=b.lowerIds,A=E.length;A>1&&n(M[E[A-2]],M[E[A-1]],m)>0;)_.push([E[A-1],E[A-2],u]),A-=1;E.length=A,E.push(u);for(var w=b.upperIds,A=w.length;A>1&&n(M[w[A-2]],M[w[A-1]],m)<0;)_.push([w[A-2],w[A-1],u]),A-=1;w.length=A,w.push(u)}}function p(_,y){var M;return _.a[0]<y.a[0]?M=n(_.a,_.b,y.a):M=n(y.b,y.a,_.a),M||(y.b[0]<_.b[0]?M=n(_.a,_.b,y.b):M=n(y.b,y.a,_.b),M||_.idx-y.idx)}function g(_,y,M){var m=e.le(_,M,p),u=_[m],v=u.upperIds,f=v[v.length-1];u.upperIds=[f],_.splice(m+1,0,new a(M.a,M.b,M.idx,[f],v))}function x(_,y,M){var m=M.a;M.a=M.b,M.b=m;var u=e.eq(_,M,p),v=_[u],f=_[u-1];f.upperIds=v.upperIds,_.splice(u,1)}function S(_,y){for(var M=_.length,m=y.length,u=[],v=0;v<M;++v)u.push(new c(_[v],null,r,v));for(var v=0;v<m;++v){var f=y[v],T=_[f[0]],b=_[f[1]];T[0]<b[0]?u.push(new c(T,b,o,v),new c(b,T,s,v)):T[0]>b[0]&&u.push(new c(b,T,o,v),new c(T,b,s,v))}u.sort(l);for(var E=u[0].a[0]-(1+Math.abs(u[0].a[0]))*Math.pow(2,-52),w=[new a([E,1],[E,0],-1,[],[],[],[])],A=[],v=0,R=u.length;v<R;++v){var I=u[v],N=I.type;N===r?d(A,w,_,I.a,I.idx):N===o?g(w,_,I):x(w,_,I)}return A}}}),NT=Fn({"node_modules/cdt2d/lib/triangulation.js"(i,t){"use strict";var e=Hu();t.exports=o;function n(a,c){this.stars=a,this.edges=c}var r=n.prototype;function s(a,c,l){for(var h=1,d=a.length;h<d;h+=2)if(a[h-1]===c&&a[h]===l){a[h-1]=a[d-2],a[h]=a[d-1],a.length=d-2;return}}r.isConstraint=(function(){var a=[0,0];function c(l,h){return l[0]-h[0]||l[1]-h[1]}return function(l,h){return a[0]=Math.min(l,h),a[1]=Math.max(l,h),e.eq(this.edges,a,c)>=0}})(),r.removeTriangle=function(a,c,l){var h=this.stars;s(h[a],c,l),s(h[c],l,a),s(h[l],a,c)},r.addTriangle=function(a,c,l){var h=this.stars;h[a].push(c,l),h[c].push(l,a),h[l].push(a,c)},r.opposite=function(a,c){for(var l=this.stars[c],h=1,d=l.length;h<d;h+=2)if(l[h]===a)return l[h-1];return-1},r.flip=function(a,c){var l=this.opposite(a,c),h=this.opposite(c,a);this.removeTriangle(a,c,l),this.removeTriangle(c,a,h),this.addTriangle(a,h,l),this.addTriangle(c,l,h)},r.edges=function(){for(var a=this.stars,c=[],l=0,h=a.length;l<h;++l)for(var d=a[l],p=0,g=d.length;p<g;p+=2)c.push([d[p],d[p+1]]);return c},r.cells=function(){for(var a=this.stars,c=[],l=0,h=a.length;l<h;++l)for(var d=a[l],p=0,g=d.length;p<g;p+=2){var x=d[p],S=d[p+1];l<Math.min(x,S)&&c.push([l,x,S])}return c};function o(a,c){for(var l=new Array(a),h=0;h<a;++h)l[h]=[];return new n(l,c)}}}),DT=Fn({"node_modules/robust-in-sphere/in-sphere.js"(i,t){"use strict";var e=Hd(),n=cx(),r=ux(),s=lx(),o=6;function a(m){var u=m===3?d:m===4?p:m===5?g:x;return u(n,r,e,s)}function c(){return 0}function l(){return 0}function h(){return 0}function d(m,u,v,f){function T(b,E,w){var A=v(b[0],b[0]),R=f(A,E[0]),I=f(A,w[0]),N=v(E[0],E[0]),U=f(N,b[0]),B=f(N,w[0]),F=v(w[0],w[0]),W=f(F,b[0]),z=f(F,E[0]),J=m(u(z,B),u(U,R)),q=u(W,I),G=u(J,q);return G[G.length-1]}return T}function p(m,u,v,f){function T(b,E,w,A){var R=m(v(b[0],b[0]),v(b[1],b[1])),I=f(R,E[0]),N=f(R,w[0]),U=f(R,A[0]),B=m(v(E[0],E[0]),v(E[1],E[1])),F=f(B,b[0]),W=f(B,w[0]),z=f(B,A[0]),J=m(v(w[0],w[0]),v(w[1],w[1])),q=f(J,b[0]),G=f(J,E[0]),j=f(J,A[0]),V=m(v(A[0],A[0]),v(A[1],A[1])),$=f(V,b[0]),it=f(V,E[0]),ot=f(V,w[0]),et=m(m(f(u(ot,j),E[1]),m(f(u(it,z),-w[1]),f(u(G,W),A[1]))),m(f(u(it,z),b[1]),m(f(u($,U),-E[1]),f(u(F,I),A[1])))),ht=m(m(f(u(ot,j),b[1]),m(f(u($,U),-w[1]),f(u(q,N),A[1]))),m(f(u(G,W),b[1]),m(f(u(q,N),-E[1]),f(u(F,I),w[1])))),At=u(et,ht);return At[At.length-1]}return T}function g(m,u,v,f){function T(b,E,w,A,R){var I=m(v(b[0],b[0]),m(v(b[1],b[1]),v(b[2],b[2]))),N=f(I,E[0]),U=f(I,w[0]),B=f(I,A[0]),F=f(I,R[0]),W=m(v(E[0],E[0]),m(v(E[1],E[1]),v(E[2],E[2]))),z=f(W,b[0]),J=f(W,w[0]),q=f(W,A[0]),G=f(W,R[0]),j=m(v(w[0],w[0]),m(v(w[1],w[1]),v(w[2],w[2]))),V=f(j,b[0]),$=f(j,E[0]),it=f(j,A[0]),ot=f(j,R[0]),et=m(v(A[0],A[0]),m(v(A[1],A[1]),v(A[2],A[2]))),ht=f(et,b[0]),At=f(et,E[0]),gt=f(et,w[0]),Ut=f(et,R[0]),Dt=m(v(R[0],R[0]),m(v(R[1],R[1]),v(R[2],R[2]))),K=f(Dt,b[0]),ct=f(Dt,E[0]),at=f(Dt,w[0]),dt=f(Dt,A[0]),pt=m(m(m(f(m(f(u(dt,Ut),w[1]),m(f(u(at,ot),-A[1]),f(u(gt,it),R[1]))),E[2]),m(f(m(f(u(dt,Ut),E[1]),m(f(u(ct,G),-A[1]),f(u(At,q),R[1]))),-w[2]),f(m(f(u(at,ot),E[1]),m(f(u(ct,G),-w[1]),f(u($,J),R[1]))),A[2]))),m(f(m(f(u(gt,it),E[1]),m(f(u(At,q),-w[1]),f(u($,J),A[1]))),-R[2]),m(f(m(f(u(dt,Ut),E[1]),m(f(u(ct,G),-A[1]),f(u(At,q),R[1]))),b[2]),f(m(f(u(dt,Ut),b[1]),m(f(u(K,F),-A[1]),f(u(ht,B),R[1]))),-E[2])))),m(m(f(m(f(u(ct,G),b[1]),m(f(u(K,F),-E[1]),f(u(z,N),R[1]))),A[2]),m(f(m(f(u(At,q),b[1]),m(f(u(ht,B),-E[1]),f(u(z,N),A[1]))),-R[2]),f(m(f(u(gt,it),E[1]),m(f(u(At,q),-w[1]),f(u($,J),A[1]))),b[2]))),m(f(m(f(u(gt,it),b[1]),m(f(u(ht,B),-w[1]),f(u(V,U),A[1]))),-E[2]),m(f(m(f(u(At,q),b[1]),m(f(u(ht,B),-E[1]),f(u(z,N),A[1]))),w[2]),f(m(f(u($,J),b[1]),m(f(u(V,U),-E[1]),f(u(z,N),w[1]))),-A[2]))))),Ct=m(m(m(f(m(f(u(dt,Ut),w[1]),m(f(u(at,ot),-A[1]),f(u(gt,it),R[1]))),b[2]),f(m(f(u(dt,Ut),b[1]),m(f(u(K,F),-A[1]),f(u(ht,B),R[1]))),-w[2])),m(f(m(f(u(at,ot),b[1]),m(f(u(K,F),-w[1]),f(u(V,U),R[1]))),A[2]),f(m(f(u(gt,it),b[1]),m(f(u(ht,B),-w[1]),f(u(V,U),A[1]))),-R[2]))),m(m(f(m(f(u(at,ot),E[1]),m(f(u(ct,G),-w[1]),f(u($,J),R[1]))),b[2]),f(m(f(u(at,ot),b[1]),m(f(u(K,F),-w[1]),f(u(V,U),R[1]))),-E[2])),m(f(m(f(u(ct,G),b[1]),m(f(u(K,F),-E[1]),f(u(z,N),R[1]))),w[2]),f(m(f(u($,J),b[1]),m(f(u(V,U),-E[1]),f(u(z,N),w[1]))),-R[2])))),yt=u(pt,Ct);return yt[yt.length-1]}return T}function x(m,u,v,f){function T(b,E,w,A,R,I){var N=m(m(v(b[0],b[0]),v(b[1],b[1])),m(v(b[2],b[2]),v(b[3],b[3]))),U=f(N,E[0]),B=f(N,w[0]),F=f(N,A[0]),W=f(N,R[0]),z=f(N,I[0]),J=m(m(v(E[0],E[0]),v(E[1],E[1])),m(v(E[2],E[2]),v(E[3],E[3]))),q=f(J,b[0]),G=f(J,w[0]),j=f(J,A[0]),V=f(J,R[0]),$=f(J,I[0]),it=m(m(v(w[0],w[0]),v(w[1],w[1])),m(v(w[2],w[2]),v(w[3],w[3]))),ot=f(it,b[0]),et=f(it,E[0]),ht=f(it,A[0]),At=f(it,R[0]),gt=f(it,I[0]),Ut=m(m(v(A[0],A[0]),v(A[1],A[1])),m(v(A[2],A[2]),v(A[3],A[3]))),Dt=f(Ut,b[0]),K=f(Ut,E[0]),ct=f(Ut,w[0]),at=f(Ut,R[0]),dt=f(Ut,I[0]),pt=m(m(v(R[0],R[0]),v(R[1],R[1])),m(v(R[2],R[2]),v(R[3],R[3]))),Ct=f(pt,b[0]),yt=f(pt,E[0]),zt=f(pt,w[0]),Vt=f(pt,A[0]),kt=f(pt,I[0]),H=m(m(v(I[0],I[0]),v(I[1],I[1])),m(v(I[2],I[2]),v(I[3],I[3]))),Qt=f(H,b[0]),Bt=f(H,E[0]),Yt=f(H,w[0]),ft=f(H,A[0]),Kt=f(H,R[0]),Wt=m(m(m(f(m(m(f(m(f(u(Kt,kt),A[1]),m(f(u(ft,dt),-R[1]),f(u(Vt,at),I[1]))),w[2]),f(m(f(u(Kt,kt),w[1]),m(f(u(Yt,gt),-R[1]),f(u(zt,At),I[1]))),-A[2])),m(f(m(f(u(ft,dt),w[1]),m(f(u(Yt,gt),-A[1]),f(u(ct,ht),I[1]))),R[2]),f(m(f(u(Vt,at),w[1]),m(f(u(zt,At),-A[1]),f(u(ct,ht),R[1]))),-I[2]))),E[3]),m(f(m(m(f(m(f(u(Kt,kt),A[1]),m(f(u(ft,dt),-R[1]),f(u(Vt,at),I[1]))),E[2]),f(m(f(u(Kt,kt),E[1]),m(f(u(Bt,$),-R[1]),f(u(yt,V),I[1]))),-A[2])),m(f(m(f(u(ft,dt),E[1]),m(f(u(Bt,$),-A[1]),f(u(K,j),I[1]))),R[2]),f(m(f(u(Vt,at),E[1]),m(f(u(yt,V),-A[1]),f(u(K,j),R[1]))),-I[2]))),-w[3]),f(m(m(f(m(f(u(Kt,kt),w[1]),m(f(u(Yt,gt),-R[1]),f(u(zt,At),I[1]))),E[2]),f(m(f(u(Kt,kt),E[1]),m(f(u(Bt,$),-R[1]),f(u(yt,V),I[1]))),-w[2])),m(f(m(f(u(Yt,gt),E[1]),m(f(u(Bt,$),-w[1]),f(u(et,G),I[1]))),R[2]),f(m(f(u(zt,At),E[1]),m(f(u(yt,V),-w[1]),f(u(et,G),R[1]))),-I[2]))),A[3]))),m(m(f(m(m(f(m(f(u(ft,dt),w[1]),m(f(u(Yt,gt),-A[1]),f(u(ct,ht),I[1]))),E[2]),f(m(f(u(ft,dt),E[1]),m(f(u(Bt,$),-A[1]),f(u(K,j),I[1]))),-w[2])),m(f(m(f(u(Yt,gt),E[1]),m(f(u(Bt,$),-w[1]),f(u(et,G),I[1]))),A[2]),f(m(f(u(ct,ht),E[1]),m(f(u(K,j),-w[1]),f(u(et,G),A[1]))),-I[2]))),-R[3]),f(m(m(f(m(f(u(Vt,at),w[1]),m(f(u(zt,At),-A[1]),f(u(ct,ht),R[1]))),E[2]),f(m(f(u(Vt,at),E[1]),m(f(u(yt,V),-A[1]),f(u(K,j),R[1]))),-w[2])),m(f(m(f(u(zt,At),E[1]),m(f(u(yt,V),-w[1]),f(u(et,G),R[1]))),A[2]),f(m(f(u(ct,ht),E[1]),m(f(u(K,j),-w[1]),f(u(et,G),A[1]))),-R[2]))),I[3])),m(f(m(m(f(m(f(u(Kt,kt),A[1]),m(f(u(ft,dt),-R[1]),f(u(Vt,at),I[1]))),E[2]),f(m(f(u(Kt,kt),E[1]),m(f(u(Bt,$),-R[1]),f(u(yt,V),I[1]))),-A[2])),m(f(m(f(u(ft,dt),E[1]),m(f(u(Bt,$),-A[1]),f(u(K,j),I[1]))),R[2]),f(m(f(u(Vt,at),E[1]),m(f(u(yt,V),-A[1]),f(u(K,j),R[1]))),-I[2]))),b[3]),f(m(m(f(m(f(u(Kt,kt),A[1]),m(f(u(ft,dt),-R[1]),f(u(Vt,at),I[1]))),b[2]),f(m(f(u(Kt,kt),b[1]),m(f(u(Qt,z),-R[1]),f(u(Ct,W),I[1]))),-A[2])),m(f(m(f(u(ft,dt),b[1]),m(f(u(Qt,z),-A[1]),f(u(Dt,F),I[1]))),R[2]),f(m(f(u(Vt,at),b[1]),m(f(u(Ct,W),-A[1]),f(u(Dt,F),R[1]))),-I[2]))),-E[3])))),m(m(m(f(m(m(f(m(f(u(Kt,kt),E[1]),m(f(u(Bt,$),-R[1]),f(u(yt,V),I[1]))),b[2]),f(m(f(u(Kt,kt),b[1]),m(f(u(Qt,z),-R[1]),f(u(Ct,W),I[1]))),-E[2])),m(f(m(f(u(Bt,$),b[1]),m(f(u(Qt,z),-E[1]),f(u(q,U),I[1]))),R[2]),f(m(f(u(yt,V),b[1]),m(f(u(Ct,W),-E[1]),f(u(q,U),R[1]))),-I[2]))),A[3]),f(m(m(f(m(f(u(ft,dt),E[1]),m(f(u(Bt,$),-A[1]),f(u(K,j),I[1]))),b[2]),f(m(f(u(ft,dt),b[1]),m(f(u(Qt,z),-A[1]),f(u(Dt,F),I[1]))),-E[2])),m(f(m(f(u(Bt,$),b[1]),m(f(u(Qt,z),-E[1]),f(u(q,U),I[1]))),A[2]),f(m(f(u(K,j),b[1]),m(f(u(Dt,F),-E[1]),f(u(q,U),A[1]))),-I[2]))),-R[3])),m(f(m(m(f(m(f(u(Vt,at),E[1]),m(f(u(yt,V),-A[1]),f(u(K,j),R[1]))),b[2]),f(m(f(u(Vt,at),b[1]),m(f(u(Ct,W),-A[1]),f(u(Dt,F),R[1]))),-E[2])),m(f(m(f(u(yt,V),b[1]),m(f(u(Ct,W),-E[1]),f(u(q,U),R[1]))),A[2]),f(m(f(u(K,j),b[1]),m(f(u(Dt,F),-E[1]),f(u(q,U),A[1]))),-R[2]))),I[3]),f(m(m(f(m(f(u(ft,dt),w[1]),m(f(u(Yt,gt),-A[1]),f(u(ct,ht),I[1]))),E[2]),f(m(f(u(ft,dt),E[1]),m(f(u(Bt,$),-A[1]),f(u(K,j),I[1]))),-w[2])),m(f(m(f(u(Yt,gt),E[1]),m(f(u(Bt,$),-w[1]),f(u(et,G),I[1]))),A[2]),f(m(f(u(ct,ht),E[1]),m(f(u(K,j),-w[1]),f(u(et,G),A[1]))),-I[2]))),b[3]))),m(m(f(m(m(f(m(f(u(ft,dt),w[1]),m(f(u(Yt,gt),-A[1]),f(u(ct,ht),I[1]))),b[2]),f(m(f(u(ft,dt),b[1]),m(f(u(Qt,z),-A[1]),f(u(Dt,F),I[1]))),-w[2])),m(f(m(f(u(Yt,gt),b[1]),m(f(u(Qt,z),-w[1]),f(u(ot,B),I[1]))),A[2]),f(m(f(u(ct,ht),b[1]),m(f(u(Dt,F),-w[1]),f(u(ot,B),A[1]))),-I[2]))),-E[3]),f(m(m(f(m(f(u(ft,dt),E[1]),m(f(u(Bt,$),-A[1]),f(u(K,j),I[1]))),b[2]),f(m(f(u(ft,dt),b[1]),m(f(u(Qt,z),-A[1]),f(u(Dt,F),I[1]))),-E[2])),m(f(m(f(u(Bt,$),b[1]),m(f(u(Qt,z),-E[1]),f(u(q,U),I[1]))),A[2]),f(m(f(u(K,j),b[1]),m(f(u(Dt,F),-E[1]),f(u(q,U),A[1]))),-I[2]))),w[3])),m(f(m(m(f(m(f(u(Yt,gt),E[1]),m(f(u(Bt,$),-w[1]),f(u(et,G),I[1]))),b[2]),f(m(f(u(Yt,gt),b[1]),m(f(u(Qt,z),-w[1]),f(u(ot,B),I[1]))),-E[2])),m(f(m(f(u(Bt,$),b[1]),m(f(u(Qt,z),-E[1]),f(u(q,U),I[1]))),w[2]),f(m(f(u(et,G),b[1]),m(f(u(ot,B),-E[1]),f(u(q,U),w[1]))),-I[2]))),-A[3]),f(m(m(f(m(f(u(ct,ht),E[1]),m(f(u(K,j),-w[1]),f(u(et,G),A[1]))),b[2]),f(m(f(u(ct,ht),b[1]),m(f(u(Dt,F),-w[1]),f(u(ot,B),A[1]))),-E[2])),m(f(m(f(u(K,j),b[1]),m(f(u(Dt,F),-E[1]),f(u(q,U),A[1]))),w[2]),f(m(f(u(et,G),b[1]),m(f(u(ot,B),-E[1]),f(u(q,U),w[1]))),-A[2]))),I[3]))))),$t=m(m(m(f(m(m(f(m(f(u(Kt,kt),A[1]),m(f(u(ft,dt),-R[1]),f(u(Vt,at),I[1]))),w[2]),f(m(f(u(Kt,kt),w[1]),m(f(u(Yt,gt),-R[1]),f(u(zt,At),I[1]))),-A[2])),m(f(m(f(u(ft,dt),w[1]),m(f(u(Yt,gt),-A[1]),f(u(ct,ht),I[1]))),R[2]),f(m(f(u(Vt,at),w[1]),m(f(u(zt,At),-A[1]),f(u(ct,ht),R[1]))),-I[2]))),b[3]),m(f(m(m(f(m(f(u(Kt,kt),A[1]),m(f(u(ft,dt),-R[1]),f(u(Vt,at),I[1]))),b[2]),f(m(f(u(Kt,kt),b[1]),m(f(u(Qt,z),-R[1]),f(u(Ct,W),I[1]))),-A[2])),m(f(m(f(u(ft,dt),b[1]),m(f(u(Qt,z),-A[1]),f(u(Dt,F),I[1]))),R[2]),f(m(f(u(Vt,at),b[1]),m(f(u(Ct,W),-A[1]),f(u(Dt,F),R[1]))),-I[2]))),-w[3]),f(m(m(f(m(f(u(Kt,kt),w[1]),m(f(u(Yt,gt),-R[1]),f(u(zt,At),I[1]))),b[2]),f(m(f(u(Kt,kt),b[1]),m(f(u(Qt,z),-R[1]),f(u(Ct,W),I[1]))),-w[2])),m(f(m(f(u(Yt,gt),b[1]),m(f(u(Qt,z),-w[1]),f(u(ot,B),I[1]))),R[2]),f(m(f(u(zt,At),b[1]),m(f(u(Ct,W),-w[1]),f(u(ot,B),R[1]))),-I[2]))),A[3]))),m(m(f(m(m(f(m(f(u(ft,dt),w[1]),m(f(u(Yt,gt),-A[1]),f(u(ct,ht),I[1]))),b[2]),f(m(f(u(ft,dt),b[1]),m(f(u(Qt,z),-A[1]),f(u(Dt,F),I[1]))),-w[2])),m(f(m(f(u(Yt,gt),b[1]),m(f(u(Qt,z),-w[1]),f(u(ot,B),I[1]))),A[2]),f(m(f(u(ct,ht),b[1]),m(f(u(Dt,F),-w[1]),f(u(ot,B),A[1]))),-I[2]))),-R[3]),f(m(m(f(m(f(u(Vt,at),w[1]),m(f(u(zt,At),-A[1]),f(u(ct,ht),R[1]))),b[2]),f(m(f(u(Vt,at),b[1]),m(f(u(Ct,W),-A[1]),f(u(Dt,F),R[1]))),-w[2])),m(f(m(f(u(zt,At),b[1]),m(f(u(Ct,W),-w[1]),f(u(ot,B),R[1]))),A[2]),f(m(f(u(ct,ht),b[1]),m(f(u(Dt,F),-w[1]),f(u(ot,B),A[1]))),-R[2]))),I[3])),m(f(m(m(f(m(f(u(Kt,kt),w[1]),m(f(u(Yt,gt),-R[1]),f(u(zt,At),I[1]))),E[2]),f(m(f(u(Kt,kt),E[1]),m(f(u(Bt,$),-R[1]),f(u(yt,V),I[1]))),-w[2])),m(f(m(f(u(Yt,gt),E[1]),m(f(u(Bt,$),-w[1]),f(u(et,G),I[1]))),R[2]),f(m(f(u(zt,At),E[1]),m(f(u(yt,V),-w[1]),f(u(et,G),R[1]))),-I[2]))),b[3]),f(m(m(f(m(f(u(Kt,kt),w[1]),m(f(u(Yt,gt),-R[1]),f(u(zt,At),I[1]))),b[2]),f(m(f(u(Kt,kt),b[1]),m(f(u(Qt,z),-R[1]),f(u(Ct,W),I[1]))),-w[2])),m(f(m(f(u(Yt,gt),b[1]),m(f(u(Qt,z),-w[1]),f(u(ot,B),I[1]))),R[2]),f(m(f(u(zt,At),b[1]),m(f(u(Ct,W),-w[1]),f(u(ot,B),R[1]))),-I[2]))),-E[3])))),m(m(m(f(m(m(f(m(f(u(Kt,kt),E[1]),m(f(u(Bt,$),-R[1]),f(u(yt,V),I[1]))),b[2]),f(m(f(u(Kt,kt),b[1]),m(f(u(Qt,z),-R[1]),f(u(Ct,W),I[1]))),-E[2])),m(f(m(f(u(Bt,$),b[1]),m(f(u(Qt,z),-E[1]),f(u(q,U),I[1]))),R[2]),f(m(f(u(yt,V),b[1]),m(f(u(Ct,W),-E[1]),f(u(q,U),R[1]))),-I[2]))),w[3]),f(m(m(f(m(f(u(Yt,gt),E[1]),m(f(u(Bt,$),-w[1]),f(u(et,G),I[1]))),b[2]),f(m(f(u(Yt,gt),b[1]),m(f(u(Qt,z),-w[1]),f(u(ot,B),I[1]))),-E[2])),m(f(m(f(u(Bt,$),b[1]),m(f(u(Qt,z),-E[1]),f(u(q,U),I[1]))),w[2]),f(m(f(u(et,G),b[1]),m(f(u(ot,B),-E[1]),f(u(q,U),w[1]))),-I[2]))),-R[3])),m(f(m(m(f(m(f(u(zt,At),E[1]),m(f(u(yt,V),-w[1]),f(u(et,G),R[1]))),b[2]),f(m(f(u(zt,At),b[1]),m(f(u(Ct,W),-w[1]),f(u(ot,B),R[1]))),-E[2])),m(f(m(f(u(yt,V),b[1]),m(f(u(Ct,W),-E[1]),f(u(q,U),R[1]))),w[2]),f(m(f(u(et,G),b[1]),m(f(u(ot,B),-E[1]),f(u(q,U),w[1]))),-R[2]))),I[3]),f(m(m(f(m(f(u(Vt,at),w[1]),m(f(u(zt,At),-A[1]),f(u(ct,ht),R[1]))),E[2]),f(m(f(u(Vt,at),E[1]),m(f(u(yt,V),-A[1]),f(u(K,j),R[1]))),-w[2])),m(f(m(f(u(zt,At),E[1]),m(f(u(yt,V),-w[1]),f(u(et,G),R[1]))),A[2]),f(m(f(u(ct,ht),E[1]),m(f(u(K,j),-w[1]),f(u(et,G),A[1]))),-R[2]))),b[3]))),m(m(f(m(m(f(m(f(u(Vt,at),w[1]),m(f(u(zt,At),-A[1]),f(u(ct,ht),R[1]))),b[2]),f(m(f(u(Vt,at),b[1]),m(f(u(Ct,W),-A[1]),f(u(Dt,F),R[1]))),-w[2])),m(f(m(f(u(zt,At),b[1]),m(f(u(Ct,W),-w[1]),f(u(ot,B),R[1]))),A[2]),f(m(f(u(ct,ht),b[1]),m(f(u(Dt,F),-w[1]),f(u(ot,B),A[1]))),-R[2]))),-E[3]),f(m(m(f(m(f(u(Vt,at),E[1]),m(f(u(yt,V),-A[1]),f(u(K,j),R[1]))),b[2]),f(m(f(u(Vt,at),b[1]),m(f(u(Ct,W),-A[1]),f(u(Dt,F),R[1]))),-E[2])),m(f(m(f(u(yt,V),b[1]),m(f(u(Ct,W),-E[1]),f(u(q,U),R[1]))),A[2]),f(m(f(u(K,j),b[1]),m(f(u(Dt,F),-E[1]),f(u(q,U),A[1]))),-R[2]))),w[3])),m(f(m(m(f(m(f(u(zt,At),E[1]),m(f(u(yt,V),-w[1]),f(u(et,G),R[1]))),b[2]),f(m(f(u(zt,At),b[1]),m(f(u(Ct,W),-w[1]),f(u(ot,B),R[1]))),-E[2])),m(f(m(f(u(yt,V),b[1]),m(f(u(Ct,W),-E[1]),f(u(q,U),R[1]))),w[2]),f(m(f(u(et,G),b[1]),m(f(u(ot,B),-E[1]),f(u(q,U),w[1]))),-R[2]))),-A[3]),f(m(m(f(m(f(u(ct,ht),E[1]),m(f(u(K,j),-w[1]),f(u(et,G),A[1]))),b[2]),f(m(f(u(ct,ht),b[1]),m(f(u(Dt,F),-w[1]),f(u(ot,B),A[1]))),-E[2])),m(f(m(f(u(K,j),b[1]),m(f(u(Dt,F),-E[1]),f(u(q,U),A[1]))),w[2]),f(m(f(u(et,G),b[1]),m(f(u(ot,B),-E[1]),f(u(q,U),w[1]))),-A[2]))),R[3]))))),L=u(Wt,$t);return L[L.length-1]}return T}var S=[c,l,h];function _(m){var u=S[m.length];return u||(u=S[m.length]=a(m.length)),u.apply(void 0,m)}function y(m,u,v,f,T,b,E,w){function A(R,I,N,U,B,F){switch(arguments.length){case 0:case 1:return 0;case 2:return f(R,I);case 3:return T(R,I,N);case 4:return b(R,I,N,U);case 5:return E(R,I,N,U,B);case 6:return w(R,I,N,U,B,F)}for(var W=new Array(arguments.length),z=0;z<arguments.length;++z)W[z]=arguments[z];return m(W)}return A}function M(){for(;S.length<=o;)S.push(a(S.length));t.exports=y.apply(void 0,[_].concat(S));for(var m=0;m<=o;++m)t.exports[m]=S[m]}M()}}),LT=Fn({"node_modules/cdt2d/lib/delaunay.js"(i,t){"use strict";var e=DT()[4],n=Hu();t.exports=s;function r(o,a,c,l,h,d){var p=a.opposite(l,h);if(!(p<0)){if(h<l){var g=l;l=h,h=g,g=d,d=p,p=g}a.isConstraint(l,h)||e(o[l],o[h],o[d],o[p])<0&&c.push(l,h)}}function s(o,a){for(var c=[],l=o.length,h=a.stars,d=0;d<l;++d)for(var p=h[d],g=1;g<p.length;g+=2){var x=p[g];if(!(x<d)&&!a.isConstraint(d,x)){for(var S=p[g-1],_=-1,y=1;y<p.length;y+=2)if(p[y-1]===x){_=p[y];break}_<0||e(o[d],o[x],o[S],o[_])<0&&c.push(d,x)}}for(;c.length>0;){for(var x=c.pop(),d=c.pop(),S=-1,_=-1,p=h[d],M=1;M<p.length;M+=2){var m=p[M-1],u=p[M];m===x?_=u:u===x&&(S=m)}S<0||_<0||e(o[d],o[x],o[S],o[_])>=0||(a.flip(d,x),r(o,a,c,S,d,_),r(o,a,c,d,_,S),r(o,a,c,_,x,S),r(o,a,c,x,S,_))}}}}),UT=Fn({"node_modules/cdt2d/lib/filter.js"(i,t){"use strict";var e=Hu();t.exports=c;function n(l,h,d,p,g,x,S){this.cells=l,this.neighbor=h,this.flags=p,this.constraint=d,this.active=g,this.next=x,this.boundary=S}var r=n.prototype;function s(l,h){return l[0]-h[0]||l[1]-h[1]||l[2]-h[2]}r.locate=(function(){var l=[0,0,0];return function(h,d,p){var g=h,x=d,S=p;return d<p?d<h&&(g=d,x=p,S=h):p<h&&(g=p,x=h,S=d),g<0?-1:(l[0]=g,l[1]=x,l[2]=S,e.eq(this.cells,l,s))}})();function o(l,h){for(var d=l.cells(),p=d.length,g=0;g<p;++g){var x=d[g],S=x[0],_=x[1],y=x[2];_<y?_<S&&(x[0]=_,x[1]=y,x[2]=S):y<S&&(x[0]=y,x[1]=S,x[2]=_)}d.sort(s);for(var M=new Array(p),g=0;g<M.length;++g)M[g]=0;var m=[],u=[],v=new Array(3*p),f=new Array(3*p),T=null;h&&(T=[]);for(var b=new n(d,v,f,M,m,u,T),g=0;g<p;++g)for(var x=d[g],E=0;E<3;++E){var S=x[E],_=x[(E+1)%3],w=v[3*g+E]=b.locate(_,S,l.opposite(_,S)),A=f[3*g+E]=l.isConstraint(S,_);w<0&&(A?u.push(g):(m.push(g),M[g]=1),h&&T.push([_,S,-1]))}return b}function a(l,h,d){for(var p=0,g=0;g<l.length;++g)h[g]===d&&(l[p++]=l[g]);return l.length=p,l}function c(l,h,d){var p=o(l,d);if(h===0)return d?p.cells.concat(p.boundary):p.cells;for(var g=1,x=p.active,S=p.next,_=p.flags,y=p.cells,M=p.constraint,m=p.neighbor;x.length>0||S.length>0;){for(;x.length>0;){var u=x.pop();if(_[u]!==-g){_[u]=g;for(var v=y[u],f=0;f<3;++f){var T=m[3*u+f];T>=0&&_[T]===0&&(M[3*u+f]?S.push(T):(x.push(T),_[T]=g))}}}var b=S;S=x,x=b,S.length=0,g=-g}var E=a(y,_,h);return d?E.concat(p.boundary):E}}}),BT=Fn({"node_modules/cdt2d/cdt2d.js"(i,t){var e=PT(),n=NT(),r=LT(),s=UT();t.exports=h;function o(d){return[Math.min(d[0],d[1]),Math.max(d[0],d[1])]}function a(d,p){return d[0]-p[0]||d[1]-p[1]}function c(d){return d.map(o).sort(a)}function l(d,p,g){return p in d?d[p]:g}function h(d,p,g){Array.isArray(p)?(g=g||{},p=p||[]):(g=p||{},p=[]);var x=!!l(g,"delaunay",!0),S=!!l(g,"interior",!0),_=!!l(g,"exterior",!0),y=!!l(g,"infinity",!1);if(!S&&!_||d.length===0)return[];var M=e(d,p);if(x||S!==_||y){for(var m=n(d.length,c(p)),u=0;u<M.length;++u){var v=M[u];m.addTriangle(v[0],v[1],v[2])}return x&&r(d,m),_?S?y?s(m,0,y):m.cells():s(m,1,y):s(m,-1)}else return M}}}),hx=BT();var On=class{constructor(t){this.createFn=t,this._pool=[],this._index=0}getInstance(){return this._index>=this._pool.length&&this._pool.push(this.createFn()),this._pool[this._index++]}clear(){this._index=0}reset(){this._pool.length=0,this._index=0}};var fx=1e-16,FT=1e-16,Wr=new D,dx=new D,px=new On(()=>({param:0,index:0})),OT=new On(()=>new D);function zT(i,t,e,n){px.clear(),t.length=0,e.length=0;for(let l=0,h=i.length;l<h;l++){let d=i[l];c(d.start),c(d.end)}for(let l=0,h=i.length;l<h;l++){let d=i[l];for(let p=l+1;p<h;p++){let g=i[p];d.distanceSqToLine3(g,Wr,dx)<fx*n&&c(dx)}}let r=[];for(let l=0,h=i.length;l<h;l++){r.length=0;let d=i[l];for(let p=0,g=t.length;p<g;p++){let x=t[p],S=d.closestPointToPointParameter(x,!0);if(d.at(S,Wr),x.distanceToSquared(Wr)<fx*n){let _=px.getInstance();_.param=S,_.index=p,r.push(_)}}r.sort(a);for(let p=0,g=r.length-1;p<g;p++){let x=r[p].index,S=r[p+1].index;x!==S&&e.push([x,S])}}let s=new Set,o=0;for(let l=0,h=e.length;l<h;l++){let d=e[l],p=Math.min(d[0],d[1]),g=Math.max(d[0],d[1]),x=p+","+g;s.has(x)||(s.add(x),e[o++]=d)}e.length=o;function a(l,h){return l.param-h.param}function c(l){for(let h=0;h<t.length;h++){let d=t[h];if(l===d||l.distanceToSquared(d)<FT*n)return h}return t.push(OT.getInstance().copy(l)),t.length-1}}var Ha=class{constructor(){this.trianglePool=new On(()=>new De),this.linePool=new On(()=>new be),this.triangles=[],this.triangleIndices=[],this.constrainedEdges=[],this.triangleConnectivity=[],this.normal=new D,this.projOrigin=new D,this.projU=new D,this.projV=new D,this.baseTri=new De,this.baseIndices=new Array(3)}initialize(t,e=null,n=null,r=null){this.reset();let{normal:s,baseTri:o,projU:a,projV:c,projOrigin:l,constrainedEdges:h,linePool:d,baseIndices:p}=this;t.getNormal(s),o.copy(t),o.update(),p[0]=e,p[1]=n,p[2]=r,h.length=0;let g=d.getInstance();g.start.copy(o.a),g.end.copy(o.b);let x=d.getInstance();x.start.copy(o.b),x.end.copy(o.c);let S=d.getInstance();S.start.copy(o.c),S.end.copy(o.a),h.push(g,x,S),l.copy(o.a),a.subVectors(o.b,o.a).normalize(),c.crossVectors(s,a).normalize()}addConstraintEdge(t){let{constrainedEdges:e,linePool:n}=this,r=n.getInstance().copy(t);e.push(r)}_to2D(t,e){let{projOrigin:n,projU:r,projV:s}=this;return Wr.subVectors(t,n),e.set(Wr.dot(r),Wr.dot(s),0)}_from2D(t,e,n){let{projOrigin:r,projU:s,projV:o}=this;return n.copy(r).addScaledVector(s,t).addScaledVector(o,e),n}triangulate(){let{triangles:t,trianglePool:e,triangleConnectivity:n,triangleIndices:r,linePool:s,baseTri:o,constrainedEdges:a,baseIndices:c}=this;t.length=0,e.clear();let l=[];for(let y=0,M=a.length;y<M;y++){let m=a[y],u=s.getInstance();this._to2D(m.start,u.start),this._to2D(m.end,u.end),l.push(u)}let h=0;for(let y=0;y<3;y++){let M=this._to2D(o.points[y],Wr);h=Math.max(h,Math.abs(M.x),Math.abs(M.y))}let d=[],p=[];zT(l,d,p,h);let g=[];for(let y=0,M=d.length;y<M;y++){let m=d[y];g.push([m.x,m.y])}let x=hx(g,p,{exterior:!1}),S=new Map;for(let y=0,M=p.length;y<M;y++){let m=p[y];S.set(`${m[0]}_${m[1]}`,-1),S.set(`${m[1]}_${m[0]}`,-1)}let _=`${c[0]}_${c[1]}_${c[2]}_`;for(let y=0,M=x.length;y<M;y++){let m=x[y],[u,v,f]=m,T=e.getInstance();this._from2D(g[u][0],g[u][1],T.a),this._from2D(g[v][0],g[v][1],T.b),this._from2D(g[f][0],g[f][1],T.c),t.push(T);let b=[];n.push(b);let E=[];r.push(E);for(let w=0;w<3;w++){let A=m[w];E.push(A<3?c[A]:_+A);let R=m[(w+1)%3],I=`${A}_${R}`;if(S.has(I)){let N=S.get(I);N!==-1&&(b.push(N),n[N].push(y))}else{let N=`${R}_${A}`;S.set(N,y)}}}}reset(){this.trianglePool.clear(),this.linePool.clear(),this.triangles.length=0,this.triangleIndices.length=0,this.triangleConnectivity.length=0,this.constrainedEdges.length=0}};var VT=1e-14,kd=new D,mx=new D,gx=new D;function ui(i,t=VT){kd.subVectors(i.b,i.a),mx.subVectors(i.c,i.a),gx.subVectors(i.b,i.c);let e=kd.angleTo(mx),n=kd.angleTo(gx),r=Math.PI-e-n;return Math.abs(e)<t||Math.abs(n)<t||Math.abs(r)<t||i.a.distanceToSquared(i.b)<t||i.a.distanceToSquared(i.c)<t||i.b.distanceToSquared(i.c)<t}var Gd=1e-10,ka=1e-10,ki=new be,ke=new be,Gi=new D,xx=new D,_x=new D,ku=new Ye,Wd=new De,Ga=class{constructor(){this.trianglePool=new On(()=>new ae),this.triangles=[],this.normal=new D}initialize(t){this.reset();let{triangles:e,trianglePool:n,normal:r}=this;if(Array.isArray(t))for(let s=0,o=t.length;s<o;s++){let a=t[s];if(s===0)a.getNormal(r);else if(Math.abs(1-a.getNormal(Gi).dot(r))>Gd)throw new Error("Triangle Splitter: Cannot initialize with triangles that have different normals.");let c=n.getInstance();c.copy(a),e.push(c)}else{t.getNormal(r);let s=n.getInstance();s.copy(t),e.push(s)}}splitByTriangle(t,e){let{triangles:n}=this;if(e){for(let s=0,o=n.length;s<o;s++){let a=n[s];a.coplanarCount=0}let r=[t.a,t.b,t.c];for(let s=0;s<3;s++){let o=(s+1)%3,a=r[s],c=r[o];t.getNormal(xx).normalize(),Gi.subVectors(c,a).normalize(),_x.crossVectors(xx,Gi),ku.setFromNormalAndCoplanarPoint(_x,a),this.splitByPlane(ku,t)}}else t.getPlane(ku),this.splitByPlane(ku,t)}splitByPlane(t,e){let{triangles:n,trianglePool:r}=this;Wd.copy(e),Wd.needsUpdate=!0;for(let s=0,o=n.length;s<o;s++){let a=n[s];if(!Wd.intersectsTriangle(a,ki,!0))continue;let{a:c,b:l,c:h}=a,d=0,p=-1,g=!1,x=[],S=[],_=[c,l,h];for(let y=0;y<3;y++){let M=(y+1)%3;ki.start.copy(_[y]),ki.end.copy(_[M]);let m=t.distanceToPoint(ki.start),u=t.distanceToPoint(ki.end);if(Math.abs(m)<ka&&Math.abs(u)<ka){g=!0;break}if(m>0?x.push(y):S.push(y),Math.abs(m)<ka)continue;let v=!!t.intersectLine(ki,Gi);!v&&Math.abs(u)<ka&&(Gi.copy(ki.end),v=!0),v&&!(Gi.distanceTo(ki.start)<Gd)&&(Gi.distanceTo(ki.end)<Gd&&(p=y),d===0?ke.start.copy(Gi):ke.end.copy(Gi),d++)}if(!g&&d===2&&ke.distance()>ka)if(p!==-1){p=(p+1)%3;let y=0;y===p&&(y=(y+1)%3);let M=y+1;M===p&&(M=(M+1)%3);let m=r.getInstance();m.a.copy(_[M]),m.b.copy(ke.end),m.c.copy(ke.start),ui(m)||n.push(m),a.a.copy(_[y]),a.b.copy(ke.start),a.c.copy(ke.end),ui(a)&&(n.splice(s,1),s--,o--)}else{let y=x.length>=2?S[0]:x[0];if(y===0){let f=ke.start;ke.start=ke.end,ke.end=f}let M=(y+1)%3,m=(y+2)%3,u=r.getInstance(),v=r.getInstance();_[M].distanceToSquared(ke.start)<_[m].distanceToSquared(ke.end)?(u.a.copy(_[M]),u.b.copy(ke.start),u.c.copy(ke.end),v.a.copy(_[M]),v.b.copy(_[m]),v.c.copy(ke.start)):(u.a.copy(_[m]),u.b.copy(ke.start),u.c.copy(ke.end),v.a.copy(_[M]),v.b.copy(_[m]),v.c.copy(ke.end)),a.a.copy(_[y]),a.b.copy(ke.end),a.c.copy(ke.start),ui(u)||n.push(u),ui(v)||n.push(v),ui(a)&&(n.splice(s,1),s--,o--)}else d===3&&console.warn("TriangleClipper: Coplanar clip not handled")}}reset(){this.triangles.length=0,this.trianglePool.clear()}};var Wa=class{constructor(){this.coplanarSet=new Map,this.intersectionSet=new Map,this.edgeSet=new Map,this.ids=[]}add(t,e,n=!1){let{intersectionSet:r,coplanarSet:s,ids:o}=this;r.has(t)||(r.set(t,[]),o.push(t)),r.get(t).push(e),n&&(s.has(t)||s.set(t,new Set),s.get(t).add(e))}addIntersectionEdge(t,e){let{edgeSet:n}=this;n.has(t)||n.set(t,new Set),n.get(t).add(e)}getIntersectionEdges(t){return this.edgeSet.get(t)||null}};var Xd=1e-10,HT=1e-15,kT=1e-10,GT=1e-10,yx=new be,io=new be,vx=new D,Sx=new D,Mx=new D,qd=new Ye,ro=new D,Gu=new D;function Tx(i,t){i.getNormal(ro),t.getNormal(Gu);let e=ro.dot(Gu);if(Math.abs(1-Math.abs(e))>=kT)return!1;let n=ro.dot(i.a),r=ro.dot(t.a);return Math.abs(n-r)<GT}function bx(i,t,e,n){let r=0,s=1;i.delta(vx);let o=[t.a,t.b,t.c];for(let a=0;a<3;a++){let c=o[a],l=o[(a+1)%3];Sx.subVectors(l,c),Mx.crossVectors(e,Sx),qd.setFromNormalAndCoplanarPoint(Mx,c);let h=qd.distanceToPoint(i.start),d=qd.normal.dot(vx);if(Math.abs(d)<HT){if(h<-Xd)return null;continue}let p=-h/d;if(d>0?r=Math.max(r,p):s=Math.min(s,p),r>s+Xd)return null}return s-r<Xd?null:(i.at(r,n.start),i.at(s,n.end),n)}function Yd(i,t,e){let n=0;i.getNormal(ro),t.getNormal(Gu);let r=[t.a,t.b,t.c];for(let o=0;o<3;o++){io.start.copy(r[o]),io.end.copy(r[(o+1)%3]);let a=bx(io,i,ro,yx);a!==null&&(n>=e.length&&e.push(new be),e[n].copy(a),n++)}let s=[i.a,i.b,i.c];for(let o=0;o<3;o++){io.start.copy(s[o]),io.end.copy(s[(o+1)%3]);let a=bx(io,t,Gu,yx);a!==null&&(n>=e.length&&e.push(new be),e[n].copy(a),n++)}return n}var wx=!("REVISION"in Ld),so=new Xe,Ex=new Nt,Wu=new be,Zd=[],Xu=new On(()=>new be),oo=-1,ao=1,Xa=-2,qa=2,co=0,Xr=1,Yu=2,qu=null;function $d(i){qu=i}function Jd(i,t,e=null){i.getMidpoint(so.origin),i.getNormal(so.direction),e&&(so.origin.applyMatrix4(e),so.direction.transformDirection(e));let n=t.raycastFirst(so,En);return!!(n&&so.direction.dot(n.face.normal)>0)?oo:ao}function Rx(i,t){let e=new Wa,n=new Wa;return Xu.clear(),Ex.copy(i.matrixWorld).invert().multiply(t.matrixWorld),i.geometry.boundsTree.bvhcast(t.geometry.boundsTree,Ex,{intersectsTriangles(r,s,o,a){if(!ui(r)&&!ui(s)){let l=(Tx(r,s)?Yd(r,s,Zd):0)>2;if(l||r.intersectsTriangle(s,Wu,!0)){let d=wx?i.geometry.boundsTree.resolveTriangleIndex(o):o,p=wx?t.geometry.boundsTree.resolveTriangleIndex(a):a;if(e.add(d,p,l),n.add(p,d,l),l){let g=Yd(r,s,Zd);for(let x=0;x<g;x++){let S=Xu.getInstance().copy(Zd[x]);e.addIntersectionEdge(d,S),n.addIntersectionEdge(p,S)}}else{let g=Xu.getInstance().copy(Wu),x=Xu.getInstance().copy(Wu);e.addIntersectionEdge(d,g),n.addIntersectionEdge(p,x)}qu&&(qu.addEdge(Wu),qu.addIntersectingTriangles(o,r,a,s))}}return!1}}),{aIntersections:e,bIntersections:n}}function Kd(i,t,e=!1){switch(i){case 0:if(t===ao||t===qa&&!e)return Xr;break;case 1:if(e){if(t===oo)return co}else if(t===ao||t===Xa)return Xr;break;case 2:if(e){if(t===ao||t===Xa)return Xr}else if(t===oo)return co;break;case 4:if(t===oo)return co;if(t===ao)return Xr;break;case 3:if(t===oo||t===qa&&!e)return Xr;break;case 5:if(!e&&(t===ao||t===Xa))return Xr;break;case 6:if(!e&&(t===oo||t===qa))return Xr;break;default:throw new Error(`Unrecognized CSG operation enum "${i}".`)}return Yu}var Qd=class{constructor(t){this.triangle=new ae().copy(t),this.intersects={}}addTriangle(t,e){this.intersects[t]=new ae().copy(e)}getIntersectArray(){let t=[],{intersects:e}=this;for(let n in e)t.push(e[n]);return t}},Zu=class{constructor(){this.data={}}addTriangleIntersection(t,e,n,r){let{data:s}=this;s[t]||(s[t]=new Qd(e)),s[t].addTriangle(n,r)}getTrianglesAsArray(t=null){let{data:e}=this,n=[];if(t!==null)t in e&&n.push(e[t].triangle);else for(let r in e)n.push(e[r].triangle);return n}getTriangleIndices(){return Object.keys(this.data).map(t=>parseInt(t))}getIntersectionIndices(t){let{data:e}=this;return e[t]?Object.keys(e[t].intersects).map(n=>parseInt(n)):[]}getIntersectionsAsArray(t=null,e=null){let{data:n}=this,r=new Set,s=[],o=a=>{if(n[a])if(e!==null)n[a].intersects[e]&&s.push(n[a].intersects[e]);else{let c=n[a].intersects;for(let l in c)r.has(l)||(r.add(l),s.push(c[l]))}};if(t!==null)o(t);else for(let a in n)o(a);return s}reset(){this.data={}}},$u=class{constructor(){this.enabled=!1,this.triangleIntersectsA=new Zu,this.triangleIntersectsB=new Zu,this.intersectionEdges=[]}addIntersectingTriangles(t,e,n,r){let{triangleIntersectsA:s,triangleIntersectsB:o}=this;s.addTriangleIntersection(t,e,n,r),o.addTriangleIntersection(n,r,t,e)}addEdge(t){this.intersectionEdges.push(t.clone())}reset(){this.triangleIntersectsA.reset(),this.triangleIntersectsB.reset(),this.intersectionEdges=[]}init(){this.enabled&&(this.reset(),$d(this))}complete(){this.enabled&&$d(null)}};var zn=new Nt,qr=new Nt,An=new Nt,dr=new Zt,hi=new ae,Yr=new ae,fi=new ae,fr=new ae,Zr=[],Ti=[],Ju=new Set,Ix=new D,Cx=new D,Px=new On(()=>new ae),Nx=new D,Ku=[];function Ux(i,t,e,n,r,s={}){let{useGroups:o=!0}=s,{aIntersections:a,bIntersections:c}=Rx(i,t),l=[],h=null,d;return d=o?0:-1,Lx(i,t,a,e,!1,r,d),Dx(i,t,a,e,!1,n,r,d),e.findIndex(g=>g!==6&&g!==5)!==-1&&(r.forEach(g=>g.clearIndexMap()),d=o?i.geometry.groups.length||1:-1,Lx(t,i,c,e,!0,r,d),Dx(t,i,c,e,!0,n,r,d)),r.forEach(g=>g.clearIndexMap()),Zr.length=0,{groups:l,materials:h}}function Dx(i,t,e,n,r,s,o,a=0){zn.copy(t.matrixWorld).invert().multiply(i.matrixWorld),qr.copy(zn).invert(),r?An.copy(zn):An.identity();let c=An.determinant()<0;dr.getNormalMatrix(An).multiplyScalar(c?-1:1);let l=i.geometry.groupIndices,h=i.geometry.index,d=i.geometry.attributes.position,p=t.geometry.boundsTree,g=t.geometry.index,x=t.geometry.attributes.position,S=e.ids;for(let _=0,y=S.length;_<y;_++){let M=S[_],m=a===-1?0:l[M]+a,u=3*M,v=u+0,f=u+1,T=u+2;h&&(v=h.getX(v),f=h.getX(f),T=h.getX(T)),hi.a.fromBufferAttribute(d,v),hi.b.fromBufferAttribute(d,f),hi.c.fromBufferAttribute(d,T),r&&(hi.a.applyMatrix4(zn),hi.b.applyMatrix4(zn),hi.c.applyMatrix4(zn)),s.reset(),s.initialize(hi,v,f,T),Ku.length=0,Px.clear(),hi.getNormal(Cx);let b=e.coplanarSet.get(M);if(b)for(let R of b){let I=3*R,N=I+0,U=I+1,B=I+2;g&&(N=g.getX(N),U=g.getX(U),B=g.getX(B));let F=Px.getInstance();F.a.fromBufferAttribute(x,N),F.b.fromBufferAttribute(x,U),F.c.fromBufferAttribute(x,B),r||(F.a.applyMatrix4(qr),F.b.applyMatrix4(qr),F.c.applyMatrix4(qr)),Ku.push(F)}if(s.addConstraintEdge){let R=e.getIntersectionEdges(M);if(R)for(let I of R)s.addConstraintEdge(I);s.triangulate()}else{let I=e.intersectionSet.get(M);for(let N=0,U=I.length;N<U;N++){let B=I[N],F=b&&b.has(B),W=3*B,z=W+0,J=W+1,q=W+2;g&&(z=g.getX(z),J=g.getX(J),q=g.getX(q)),Yr.a.fromBufferAttribute(x,z),Yr.b.fromBufferAttribute(x,J),Yr.c.fromBufferAttribute(x,q),r||(Yr.a.applyMatrix4(qr),Yr.b.applyMatrix4(qr),Yr.c.applyMatrix4(qr)),s.splitByTriangle(Yr,F)}}let{triangles:E,triangleIndices:w=[],triangleConnectivity:A=[]}=s;for(let R=0,I=o.length;R<I;R++)o[R].initInterpolatedAttributeData(i.geometry,An,dr,v,f,T);Ju.clear();for(let R=0,I=E.length;R<I;R++){if(Ju.has(R))continue;let N=E[R],U=r?null:zn,B=null;N.getMidpoint(Ix);for(let F=0,W=Ku.length;F<W;F++){let z=Ku[F];if(z.containsPoint(Ix)){z.getNormal(Nx),B=Cx.dot(Nx)>0?qa:Xa;break}}B===null&&(B=Jd(N,p,U)),Zr.length=0,Ti.length=0;for(let F=0,W=n.length;F<W;F++){let z=Kd(n[F],B,r);z!==Yu&&(Zr.push(z),Ti.push(o[F]))}if(Ti.length!==0){let F=[R];for(;F.length>0;){let W=F.pop();if(Ju.has(W))continue;Ju.add(W);let z=w[W],J=null,q=null,G=null;z&&(J=z[0],q=z[1],G=z[2]);let j=E[W];hi.getBarycoord(j.a,fr.a),hi.getBarycoord(j.b,fr.b),hi.getBarycoord(j.c,fr.c);for(let V=0,$=Ti.length;V<$;V++){let it=Ti[V],et=Zr[V]===co,ht=c!==et;it.appendInterpolatedAttributeData(m,fr.a,J,ht),ht?(it.appendInterpolatedAttributeData(m,fr.c,G,ht),it.appendInterpolatedAttributeData(m,fr.b,q,ht)):(it.appendInterpolatedAttributeData(m,fr.b,q,ht),it.appendInterpolatedAttributeData(m,fr.c,G,ht))}}}}}return S.length}function Lx(i,t,e,n,r,s,o=0){zn.copy(t.matrixWorld).invert().multiply(i.matrixWorld),r?An.copy(zn):An.identity();let a=An.determinant()<0;dr.getNormalMatrix(An).multiplyScalar(a?-1:1);let c=t.geometry.boundsTree,l=i.geometry.groupIndices,h=i.geometry.index,p=i.geometry.attributes.position,g=[],x=i.geometry.halfEdges,S=new Set(e.ids),_=no(i.geometry);for(let y=0;y<_&&S.size!==_;y++){if(S.has(y))continue;S.add(y),g.push(y);let M=3*y,m=M+0,u=M+1,v=M+2;h&&(m=h.getX(m),u=h.getX(u),v=h.getX(v)),fi.a.fromBufferAttribute(p,m),fi.b.fromBufferAttribute(p,u),fi.c.fromBufferAttribute(p,v),r&&(fi.a.applyMatrix4(zn),fi.b.applyMatrix4(zn),fi.c.applyMatrix4(zn));let f=Jd(fi,c,r?null:zn);Zr.length=0,Ti.length=0;for(let T=0,b=n.length;T<b;T++){let E=Kd(n[T],f,r);E!==Yu&&(Zr.push(E),Ti.push(s[T]))}for(;g.length>0;){let T=g.pop();for(let b=0;b<3;b++){let E=x.getSiblingTriangleIndex(T,b);E!==-1&&!S.has(E)&&(g.push(E),S.add(E))}if(Ti.length!==0){let b=3*T,E=b+0,w=b+1,A=b+2;h&&(E=h.getX(E),w=h.getX(w),A=h.getX(A));let R=o===-1?0:l[T]+o;if(fi.a.fromBufferAttribute(p,E),fi.b.fromBufferAttribute(p,w),fi.c.fromBufferAttribute(p,A),!ui(fi))for(let I=0,N=Ti.length;I<N;I++){let U=Ti[I],W=Zr[I]===co!==a;U.appendIndexFromGeometry(i.geometry,An,dr,R,E,W),W?(U.appendIndexFromGeometry(i.geometry,An,dr,R,A,W),U.appendIndexFromGeometry(i.geometry,An,dr,R,w,W)):(U.appendIndexFromGeometry(i.geometry,An,dr,R,w,W),U.appendIndexFromGeometry(i.geometry,An,dr,R,A,W))}}}}}function qT(i){return i=~~i,i+4-i%4}var Qu=class{constructor(t,e=500){this.expansionFactor=1.5,this.type=t,this.length=0,this.array=null,this.setSize(e)}setType(t){if(t===this.type)return;if(this.length!==0)throw new Error("TypeBackedArray: Cannot change the type while there is used data in the buffer.");let e=this.array.buffer;this.array=new t(e),this.type=t}setSize(t){if(this.array&&t===this.array.length)return;let e=this.type,n=Fu()?SharedArrayBuffer:ArrayBuffer,r=new e(new n(qT(t*e.BYTES_PER_ELEMENT)));this.array&&r.set(this.array,0),this.array=r}expand(){let{array:t,expansionFactor:e}=this;this.setSize(t.length*e)}push(...t){let{array:e,length:n}=this;n+t.length>e.length&&(this.expand(),e=this.array);for(let r=0,s=t.length;r<s;r++)e[n+r]=t[r];this.length+=t.length}clear(){this.length=0}};var Rn=new D,jd=new D,tp=new D,ep=new D,ju=new de,YT=new de,ZT=new de,$T=new de;function JT(i,t,e,n,r,s=!1,o=!1){return r.set(0,0,0,0).addScaledVector(i,n.x).addScaledVector(t,n.y).addScaledVector(e,n.z),s&&r.normalize(),o&&r.multiplyScalar(-1),r}function Bx(i,t,e){switch(t){case 1:e.push(i.x);break;case 2:e.push(i.x,i.y);break;case 3:e.push(i.x,i.y,i.z);break;case 4:e.push(i.x,i.y,i.z,i.w);break}}var Ya=class extends Qu{get count(){return this.length/this.itemSize}constructor(...t){super(...t),this.itemSize=1,this.normalized=!1}},th=class{constructor(){this.attributeData={},this.groupIndices=[],this.forwardIndexMap=new Map,this.invertedIndexMap=new Map,this.interpolatedFields={}}initFromGeometry(t,e){this.clear();let{attributeData:n}=this,r=t.attributes;for(let s=0,o=e.length;s<o;s++){let a=e[s],c=r[a],l=c.array.constructor;n[a]||(n[a]=new Ya(l)),n[a].setType(l),n[a].itemSize=c.itemSize,n[a].normalized=c.normalized}for(let s in n)e.includes(s)||delete n[s]}initInterpolatedAttributeData(t,e,n,r,s,o){let{attributeData:a,interpolatedFields:c}=this,{attributes:l}=t;for(let h in a){let d=l[h];if(!d)throw new Error(`CSG Operations: Attribute ${h} not available on geometry.`);let p,g,x;if(h==="position"?(p=jd.fromBufferAttribute(d,r).applyMatrix4(e),g=tp.fromBufferAttribute(d,s).applyMatrix4(e),x=ep.fromBufferAttribute(d,o).applyMatrix4(e)):h==="normal"?(p=jd.fromBufferAttribute(d,r).applyNormalMatrix(n),g=tp.fromBufferAttribute(d,s).applyNormalMatrix(n),x=ep.fromBufferAttribute(d,o).applyNormalMatrix(n)):h==="tangent"?(p=jd.fromBufferAttribute(d,r).transformDirection(e),g=tp.fromBufferAttribute(d,s).transformDirection(e),x=ep.fromBufferAttribute(d,o).transformDirection(e)):(p=YT.fromBufferAttribute(d,r),g=ZT.fromBufferAttribute(d,s),x=$T.fromBufferAttribute(d,o)),!c[h])c[h]=[p.clone(),g.clone(),x.clone()];else{let S=c[h];S[0].copy(p),S[1].copy(g),S[2].copy(x)}}}appendInterpolatedAttributeData(t,e,n=null,r=!1){let{groupIndices:s,attributeData:o,interpolatedFields:a,forwardIndexMap:c,invertedIndexMap:l}=this;for(;s.length<=t;)s.push(new Ya(Uint32Array));let h=r?l:c,d=s[t];if(n!==null&&h.has(n))d.push(h.get(n));else{h.set(n,o.position.count),d.push(o.position.count);for(let p in a){let g=o[p],x=p==="normal"||p==="tangent",S=r&&x,_=g.itemSize,[y,M,m]=a[p];JT(y,M,m,e,ju,x,S),Bx(ju,_,g)}}}appendIndexFromGeometry(t,e,n,r,s,o=!1){let{groupIndices:a,attributeData:c,forwardIndexMap:l,invertedIndexMap:h}=this;for(;a.length<=r;)a.push(new Ya(Uint32Array));let d=o?h:l,p=a[r];if(s!==null&&d.has(s))p.push(d.get(s));else{d.set(s,c.position.count),p.push(c.position.count);let{attributes:g}=t;for(let x in c){let S=c[x],_=g[x];if(!_)throw new Error(`CSG Operations: Attribute ${x} not available on geometry.`);let y=_.itemSize;x==="position"?(Rn.fromBufferAttribute(_,s).applyMatrix4(e),S.push(Rn.x,Rn.y,Rn.z)):x==="normal"?(Rn.fromBufferAttribute(_,s).applyNormalMatrix(n),o&&Rn.multiplyScalar(-1),S.push(Rn.x,Rn.y,Rn.z)):x==="tangent"?(Rn.fromBufferAttribute(_,s).transformDirection(e),o&&Rn.multiplyScalar(-1),S.push(Rn.x,Rn.y,Rn.z)):(ju.fromBufferAttribute(_,s),Bx(ju,y,S))}}}buildGeometry(t,e){let n=!1,{groupIndices:r,attributeData:s}=this,{attributes:o,index:a}=t;for(let h in s){let d=s[h],{type:p,itemSize:g,normalized:x,length:S,count:_}=d,y=d.array.buffer,M=o[h];(!M||M.count<_||M.array.type!==p)&&(M=new ye(new p(S),g,x),t.setAttribute(h,M),n=!0),M.array.set(new p(y,0,S),0),M.needsUpdate=!0}let c=r.reduce((h,d)=>d.count+h,0);(!t.index||a.count<c||a.array.type!==Uint32Array)&&(t.setIndex(new ye(new Uint32Array(c),1)),n=!0),t.clearGroups();let l=0;for(let h=0,d=Math.min(e.length,r.length);h<d;h++){let{index:p,materialIndex:g}=e[h],{count:x}=r[p],S=r[p].array.buffer;x!==0&&(t.index.array.set(new Uint32Array(S,0,x),l),t.addGroup(l,x,g),l+=x)}t.setDrawRange(0,l),t.boundsTree=null,t.boundingBox=null,t.boundingSphere=null,n&&t.dispose()}clearIndexMap(){this.forwardIndexMap.clear(),this.invertedIndexMap.clear()}clear(){let{groupIndices:t,attributeData:e}=this;this.interpolatedFields={};for(let n in e)e[n].clear();t.forEach(n=>{n.clear()}),this.clearIndexMap()}};function Fx(i,t){for(let e in i.attributes)t.includes(e)||(i.deleteAttribute(e),i.dispose());return i}function Ox(i,t){let e=[];for(let n=0,r=i.length;n<r;n++){let s=i[n],o=t[s.materialIndex];e.push({...s,materialIndex:t.indexOf(o)})}return e}function zx(i,t){let e=[],n=new Map;for(let r=0,s=i.length;r<s;r++){let o=i[r];n.has(o.materialIndex)||(n.set(o.materialIndex,e.length),e.push(t[o.materialIndex])),o.materialIndex=n.get(o.materialIndex)}return e}function Vx(i){for(let t=0;t<i.length-1;t++){let e=i[t],n=i[t+1];if(e.materialIndex===n.materialIndex){let r=e.start,s=n.start+n.count;n.start=r,n.count=s-r,i.splice(t,1),t--}}}function np(i,t){let e=t;return Array.isArray(t)||(e=[],i.forEach(n=>{e[n.materialIndex]=t})),e}var eh=class{get useCDTClipping(){return this.triangleSplitter instanceof Ha}set useCDTClipping(t){t!==this.useCDTClipping&&(this.triangleSplitter=t?new Ha:new Ga)}constructor(){this.triangleSplitter=new Ga,this.geometryBuilders=[],this.attributes=["position","uv","normal"],this.useGroups=!0,this.consolidateGroups=!0,this.removeUnusedMaterials=!0,this.debug=new $u}getGroupRanges(t){return!this.useGroups||t.groups.length===0?[{start:0,count:1/0,materialIndex:0}]:t.groups.map(n=>({...n}))}evaluate(t,e,n,r=new hr){let s=!0;if(Array.isArray(n)||(n=[n]),Array.isArray(r)||(r=[r],s=!1),r.length!==n.length)throw new Error("Evaluator: operations and target array passed as different sizes.");t.prepareGeometry(),e.prepareGeometry();let{triangleSplitter:o,geometryBuilders:a,attributes:c,useGroups:l,consolidateGroups:h,removeUnusedMaterials:d,debug:p}=this;for(;a.length<r.length;)a.push(new th);r.forEach((m,u)=>{a[u].initFromGeometry(t.geometry,c),Fx(m.geometry,c)}),p.init(),Ux(t,e,n,o,a,{useGroups:l}),p.complete();let g=this.getGroupRanges(t.geometry),x=np(g,t.material),S=this.getGroupRanges(e.geometry),_=np(S,e.material);S.forEach(m=>m.materialIndex+=x.length);let y=[...x,..._],M=[...g,...S].map((m,u)=>({...m,index:u}));return l?l&&h&&(M=Ox(M,y),M.sort((m,u)=>m.materialIndex-u.materialIndex)):M=[{start:0,count:1/0,index:0,materialIndex:0}],r.forEach((m,u)=>{let v=m.geometry;a[u].buildGeometry(v,M),t.matrixWorld.decompose(m.position,m.quaternion,m.scale),m.updateMatrix(),m.matrixWorld.copy(t.matrixWorld),l?(m.material=y,h&&Vx(v.groups),d&&(m.material=zx(v.groups,y))):m.material=y[0]}),s?r:r[0]}evaluateHierarchy(t,e=new hr){t.updateMatrixWorld(!0);let n=(s,o)=>{let a=s.children;for(let c=0,l=a.length;c<l;c++){let h=a[c];h.isOperationGroup?n(h,o):o(h)}},r=s=>{let o=s.children,a=!1;for(let l=0,h=o.length;l<h;l++){let d=o[l];a=r(d)||a}let c=s.isDirty();if(c&&s.markUpdated(),a&&!s.isOperationGroup){let l;return n(s,h=>{l?l=this.evaluate(l,h,h.operation):l=this.evaluate(s,h,h.operation)}),s._cachedGeometry=l.geometry,s._cachedMaterials=l.material,!0}else return a||c};return r(t),e.geometry=t._cachedGeometry,e.material=t._cachedMaterials,e}reset(){this.triangleSplitter.reset()}};function kx(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,c=new Ae;c.morphTargetsRelative=a;let l=0;for(let h=0;h<i.length;++h){let d=i[h],p=0,g=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let x in d.attributes){if(!n.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+x+'" attribute exists among all geometries, or in none of them.'),null;s[x]===void 0&&(s[x]=[]),s[x].push(d.attributes[x]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(a!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let x in d.morphAttributes){if(!r.has(x))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;if(d.morphAttributes[x].length!==i[0].morphAttributes[x].length)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have the same number of morph targets for the "'+x+'" morph attribute.'),null;o[x]===void 0&&(o[x]=[]),o[x].push(d.morphAttributes[x]),g++}if(g!==r.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of morph attributes."),null;if(t){let x;if(e)x=d.index.count;else if(d.attributes.position!==void 0)x=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;c.addGroup(l,x,h),l+=x}}if(e){let h=0,d=[];for(let p=0;p<i.length;++p){let g=i[p].index;for(let x=0;x<g.count;++x)d.push(g.getX(x)+h);h+=i[p].attributes.position.count}c.setIndex(d)}for(let h in s){let d=Hx(s[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;c.setAttribute(h,d)}for(let h in o){let d=o[h][0].length;if(d!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[h]=[];for(let p=0;p<d;++p){let g=[];for(let S=0;S<o[h].length;++S)g.push(o[h][S][p]);let x=Hx(g);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;c.morphAttributes[h].push(x)}}}return c}function Hx(i){let t,e,n,r=-1,s=0;for(let l=0;l<i.length;++l){let h=i[l];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=h.normalized),n!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=h.gpuType),r!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=h.count*e}let o=new t(s),a=new ye(o,e,n),c=0;for(let l=0;l<i.length;++l){let h=i[l];if(h.isInterleavedBufferAttribute){let d=c/e;for(let p=0,g=h.count;p<g;p++)for(let x=0;x<e;x++){let S=h.getComponent(p,x);a.setComponent(p+d,x,S)}}else o.set(h.array,c);c+=h.count*e}return r!==void 0&&(a.gpuType=r),a}var Za=new D;function Jn(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),c=Math.PI/4;Za.copy(t),Za[n]=0,Za.normalize();let l=.5*o/(o+a),h=1-Za.angleTo(i)/c;return Math.sign(Za[e])===1?h*l:a/(o+a)+l+l*(1-h)}var Tn=class i extends Wn{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let c=new D,l=new D,h=new D(t,e,n).divideScalar(2).subScalar(s),d=this.attributes.position.array,p=this.attributes.normal.array,g=this.attributes.uv.array,x=d.length/6,S=new D,_=.5/o;for(let y=0,M=0;y<d.length;y+=3,M+=2)switch(c.fromArray(d,y),l.copy(c),l.x-=Math.sign(l.x)*_,l.y-=Math.sign(l.y)*_,l.z-=Math.sign(l.z)*_,l.normalize(),d[y+0]=h.x*Math.sign(c.x)+l.x*s,d[y+1]=h.y*Math.sign(c.y)+l.y*s,d[y+2]=h.z*Math.sign(c.z)+l.z*s,p[y+0]=l.x,p[y+1]=l.y,p[y+2]=l.z,Math.floor(y/x)){case 0:S.set(1,0,0),g[M+0]=Jn(S,l,"z","y",s,n),g[M+1]=1-Jn(S,l,"y","z",s,e);break;case 1:S.set(-1,0,0),g[M+0]=1-Jn(S,l,"z","y",s,n),g[M+1]=1-Jn(S,l,"y","z",s,e);break;case 2:S.set(0,1,0),g[M+0]=1-Jn(S,l,"x","z",s,t),g[M+1]=Jn(S,l,"z","x",s,n);break;case 3:S.set(0,-1,0),g[M+0]=1-Jn(S,l,"x","z",s,t),g[M+1]=1-Jn(S,l,"z","x",s,n);break;case 4:S.set(0,0,1),g[M+0]=1-Jn(S,l,"x","y",s,t),g[M+1]=1-Jn(S,l,"y","x",s,e);break;case 5:S.set(0,0,-1),g[M+0]=Jn(S,l,"x","y",s,t),g[M+1]=1-Jn(S,l,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};function Gx(i,t){let e=document.createElement("canvas");return e.width=i,e.height=t,[e,e.getContext("2d")]}function Wx(i=1){let t=i>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function Xx(i,t=!0,e=1){let n=new Fo(i);return t&&(n.colorSpace=xn),n.wrapS=n.wrapT=ms,n.repeat.set(e,e),n.anisotropy=8,n}function qx(){let[t,e]=Gx(256,256);e.fillStyle="#808080",e.fillRect(0,0,256,256);let n=Wx(3);for(let r=0;r<2600;r++){let s=n()*256,o=n()*256,a=1+n()*2.2,c=n()<.5?40:210;e.fillStyle=`rgb(${c},${c},${c})`;for(let l of[-256,0,256])for(let h of[-256,0,256])e.beginPath(),e.arc(s+l,o+h,a,0,Math.PI*2),e.fill()}return Xx(t,!1)}function Yx(){let[t,e]=Gx(256,256),n=Wx(11);e.fillStyle="#7a7a7a",e.fillRect(0,0,256,256);for(let r=0;r<1400;r++){let s=n()*256,o=90+n()*80;e.strokeStyle=`rgba(${o},${o},${o},0.35)`,e.beginPath(),e.moveTo(0,s),e.lineTo(256,s+(n()-.5)*2),e.stroke()}return Xx(t,!1)}var Jr=21*Math.PI/180,QT=17,Zx=.0197,$a=new ut(.0305,-.0165),$r=new ut(-Math.sin(Jr),-Math.cos(Jr)),Jx=new eh;Jx.useGroups=!1;function ip(i,t){let e=new hr(i);e.updateMatrixWorld();for(let n of t){let r=new hr(n.geom);n.pos&&r.position.set(...n.pos),n.rot&&r.rotation.set(...n.rot),r.updateMatrixWorld(),e=Jx.evaluate(e,r,1)}return e.geometry}var qe=(i,t,e)=>new Wn(i,t,e);function $x(i,t,e){let n=i.clone(),r=new Nt().compose(new D(...t),new kn().setFromEuler(new Gn(...e||[0,0,0])),new D(1,1,1));return n.applyMatrix4(r),n}function oe(i,t,e=!0){let n=new pe(i,t);return n.castShadow=e,n.receiveShadow=!0,n}function jT(){let i=qx();i.repeat.set(220,220);let t=Yx();return t.repeat.set(30,30),{slide:new $e({color:2039843,metalness:.82,roughness:.36,roughnessMap:t,envMapIntensity:1.1}),frame:new $e({color:1579034,metalness:0,roughness:.78,bumpMap:i,bumpScale:1.2}),polymer:new $e({color:1776413,metalness:.05,roughness:.6}),barrel:new $e({color:5592923,metalness:.9,roughness:.28,envMapIntensity:1.2}),steel:new $e({color:9212054,metalness:1,roughness:.3}),dark:new $e({color:328965,roughness:.9}),white:new $e({color:16053488,roughness:.5,emissive:3355443}),brass:new $e({color:13805390,metalness:1,roughness:.28}),copper:new $e({color:12085310,metalness:1,roughness:.32}),follower:new $e({color:14182685,roughness:.55}),glove:new $e({color:2828839,roughness:.85}),sleeve:new $e({color:9075292,roughness:.95})}}var nh=null;function tw(){if(nh)return nh;let i=[[0,0],[.0048,0],[.00495,6e-4],[.0041,.0012],[.0041,.0018],[.00488,.0024],[.00482,.0192],[.0045,.0192],[.0045,.003],[0,.003]].map(([r,s])=>new ut(r,s)),t=[[0,.0135],[.00451,.0135],[.00451,.0215],[.0042,.0245],[.0032,.0272],[.0016,.029],[0,.0294]].map(([r,s])=>new ut(r,s)),e=new Is(i,16);e.rotateZ(-Math.PI/2);let n=new Is(t,16);return n.rotateZ(-Math.PI/2),nh={case:e,bullet:n},nh}function ih(i,t=!1){let e=new Ne,n=tw();return e.add(oe(n.case,i.brass)),t||e.add(oe(n.bullet,i.copper)),e}function Kx(i=jT()){let t=new Ne,e=new Ne,n=new Ne;n.rotation.y=Math.PI/2,t.add(e),e.add(n);let r={},s=new Ne;n.add(s),r.frame=s;{let G=new ji;G.moveTo(0,-.0175),G.lineTo(.175,-.0175),G.lineTo(.1775,-.0195),G.lineTo(.1775,-.03),G.lineTo(.098,-.031),G.quadraticCurveTo(.0915,-.0315,.0905,-.038),G.lineTo(.0895,-.0585),G.lineTo(.0925,-.0605),G.lineTo(.0905,-.0645),G.quadraticCurveTo(.088,-.0665,.083,-.0665),G.lineTo(.054,-.0665),G.quadraticCurveTo(.0475,-.066,.0445,-.0605),G.quadraticCurveTo(.0425,-.07,.0395,-.078),G.lineTo(.0235,-.116),G.quadraticCurveTo(.0215,-.1195,.0175,-.1195),G.lineTo(-.0295,-.116),G.quadraticCurveTo(-.0335,-.115,-.032,-.111),G.lineTo(-.004,-.042),G.quadraticCurveTo(-.002,-.0335,-.0105,-.0285),G.quadraticCurveTo(-.015,-.0255,-.0125,-.0215),G.lineTo(-.003,-.018),G.closePath();let j=new Tr;j.moveTo(.0835,-.0345),j.lineTo(.0835,-.0575),j.quadraticCurveTo(.0835,-.0615,.0795,-.0615),j.lineTo(.056,-.0615),j.quadraticCurveTo(.0505,-.061,.05,-.056),j.lineTo(.0505,-.042),j.quadraticCurveTo(.0515,-.0345,.058,-.0345),j.closePath(),G.holes.push(j);let V=.0235,$=new Er(G,{depth:V,bevelEnabled:!0,bevelThickness:.0015,bevelSize:.0012,bevelSegments:2,curveSegments:8});$.translate(0,0,-V/2);let it=$a.clone().addScaledVector($r,.058),ot=[{geom:qe(.0325,.12,.0215),pos:[it.x,it.y,0],rot:[0,0,-Jr]}];for(let At of[.118,.131,.144,.157])ot.push({geom:qe(.0035,.004,.04),pos:[At,-.0312,0]});ot.push({geom:qe(.012,.006,.008),pos:[.066,-.032,0]}),$=ip($,ot),s.add(oe($,i.frame));let et=oe(qe(.022,.0025,.022),i.steel);et.position.set(.012,-.0165,0),s.add(et);let ht=oe(qe(.02,.0025,.022),i.steel);ht.position.set(.112,-.0165,0),s.add(ht)}let o=new Ne;o.position.set(.067,-.033,0),s.add(o),r.trigger=o;{let G=new ji;G.moveTo(.0015,.002),G.quadraticCurveTo(.0045,-.012,-5e-4,-.0225),G.lineTo(-.0045,-.0215),G.quadraticCurveTo(-5e-4,-.011,-.0035,.002),G.closePath();let j=new Er(G,{depth:.0045,bevelEnabled:!0,bevelThickness:6e-4,bevelSize:5e-4,bevelSegments:1,curveSegments:8});j.translate(0,0,-.00225),o.add(oe(j,i.polymer));let V=oe(qe(.0025,.012,.0018),i.dark);V.position.set(.0012,-.012,0),o.add(V)}let a=new Ne;a.position.set(.06,-.0185,-.0138),s.add(a),r.slideStop=a;{let G=oe(new Tn(.016,.0032,.0022,1,7e-4),i.steel);G.position.x=-.006,a.add(G)}let c=oe(qe(.0045,.0065,.0292),i.steel);c.position.set(.1015,-.0205,0),s.add(c),r.takedown=c;let l=oe(new Tn(.007,.0095,.003,1,.001),i.polymer);l.position.set(.0455,-.0415,-.0136),s.add(l);let h=new Ne;n.add(h),r.spring=h;let d=.052,p=.1795,g=p-d,x=new Ne;x.position.set(d,-.0108,0),h.add(x);{let G=oe(new Xn(.0016,.0016,.131,10),i.steel);G.rotation.z=Math.PI/2,G.position.set(d+.0655,-.0108,0),h.add(G);let j=oe(new Xn(.0045,.0045,.002,16),i.polymer);j.rotation.z=Math.PI/2,j.position.set(d-.001,-.0108,0),h.add(j);class V extends vn{getPoint(ot,et=new D){let ht=ot*Math.PI*2*22;return et.set(ot*g,Math.cos(ht)*.0032,Math.sin(ht)*.0032)}}let $=oe(new $o(new V,440,65e-5,5,!1),i.steel,!1);x.add($)}let S=new Ne;n.add(S),r.barrel=S;let _=new Ne;_.position.set(.17,0,0),S.add(_);let y=new Ne;y.position.set(-.17,0,0),_.add(y);{let G=oe(new Xn(.0064,.0064,.112,20),i.barrel);G.rotation.z=Math.PI/2,G.position.set(.1295,0,0),y.add(G);let j=oe(new Tn(.046,.0142,.0172,2,.0015),i.barrel);j.position.set(.0525,3e-4,0),y.add(j);let V=oe(qe(.022,.009,.01),i.barrel);V.position.set(.048,-.0105,0),y.add(V);let $=oe(new Qi(.0047,20),i.dark,!1);$.rotation.y=Math.PI/2,$.position.set(.18565,0,0),y.add($);let it=oe(new Qi(.0052,20),i.dark,!1);it.rotation.y=-Math.PI/2,it.position.set(.0293,0,0),y.add(it)}let M=ih(i);M.position.set(.0302,0,0),y.add(M);let m=new Ue;m.position.set(.19,0,0),y.add(m);let u=new Ne;n.add(u),r.slide=u;{let V=new ji;V.moveTo(.0012,-.015+.0012),V.lineTo(.186-.0012,-.015+.0012),V.lineTo(.186-.0012,.0085),V.lineTo(.1785,.016-.0012),V.lineTo(.0045,.016-.0012),V.lineTo(.0012,.0125),V.closePath();let $=new Er(V,{depth:.0255-2*.0012,bevelEnabled:!0,bevelThickness:.0012,bevelSize:.0012,bevelSegments:2,curveSegments:4});$.translate(0,0,-(.0255-2*.0012)/2);let it=[];for(let pt=0;pt<8;pt++)for(let Ct of[-.0136,.0136])it.push($x(qe(.0013,.017,.0036),[.009+pt*.0042,-.0035,Ct]));for(let pt=0;pt<7;pt++)for(let Ct of[-.0136,.0136])it.push($x(qe(.0013,.017,.0036),[.137+pt*.0042,-.0035,Ct]));let ot=kx(it.map(pt=>pt.toNonIndexed()));$=ip($,[{geom:qe(.166,.0245,.0186),pos:[.0945,-.0048,0]},{geom:new Xn(.0068,.0068,.03,20),pos:[.185,0,0],rot:[0,0,Math.PI/2]},{geom:new Xn(.0034,.0034,.03,12),pos:[.185,-.0108,0],rot:[0,0,Math.PI/2]},{geom:qe(.052,.014,.0175),pos:[.0725,.0138,.0062]},{geom:qe(.0045,.006,.006),pos:[.002,.004,0]},{geom:(ot.toNonIndexed,ot)}]),u.add(oe($,i.slide));let et=oe(qe(.004,.0215,.0186),i.slide);et.position.set(.0135,-.004,0),u.add(et);let ht=oe(new Tn(.0016,.015,.017,1,6e-4),i.dark);ht.position.set(4e-4,0,0),u.add(ht);let At=oe(qe(.024,.0035,.0012),i.steel);At.position.set(.052,.0055,.0131),u.add(At);let gt=oe(ip(qe(.0095,.0058,.0165),[{geom:qe(.012,.004,.0034),pos:[0,.0021,0]}]),i.polymer);gt.position.set(.0115,.0165+.0029-.0011,0),u.add(gt);let Ut=i.white,Dt=oe(qe(4e-4,.003,7e-4),Ut,!1);Dt.position.set(.0067,.0192,-.0022),u.add(Dt);let K=Dt.clone();K.position.z=.0022,u.add(K);let ct=oe(qe(4e-4,7e-4,.0051),Ut,!1);ct.position.set(.0067,.0178,0),u.add(ct);let at=oe(new Tn(.0055,.0042,.0034,1,6e-4),i.polymer);at.position.set(.1755,Zx-.0021,0),u.add(at);let dt=oe(new Qi(85e-5,14),i.white,!1);dt.rotation.y=-Math.PI/2,dt.position.set(.17265,Zx-.0012,0),u.add(dt)}let v=new Ue;v.position.set(.07,.012,.009),u.add(v);let f=ih(i,!0);f.position.set(.062,.006,.006),f.rotation.set(.5,0,1.15),u.add(f);let T=ih(i);T.position.set(.036,-.008,0),T.rotation.z=.25,n.add(T);let b=new Ne;n.add(b),r.mag=b,b.position.set($a.x,$a.y,0),b.rotation.z=-Jr;let E=[];{let G=new Tn(.031,.1035,.0215,2,.0025),j=oe(G,i.polymer);j.position.set(0,-.0535,0),b.add(j);let V=oe(new Tn(.036,.0085,.0265,2,.002),i.polymer);V.position.set(.0012,-.1075,0),b.add(V);for(let it=0;it<6;it++){let ot=oe(new Qi(.0011,10),i.dark,!1);ot.rotation.y=-Math.PI/2,ot.position.set(-.0156,-.03-it*.012,0),b.add(ot)}let $=oe(qe(.027,.004,.017),i.follower);$.position.set(0,-.0025,0),b.add($),r.follower=$;for(let it=0;it<2;it++){let ot=ih(i);ot.position.set(-.0125,-.0045-it*.0085,it?-.0035:.0035),b.add(ot),E.push(ot)}}let w=b.position.clone(),A=new Ne;n.add(A),r.hands=A;{let G=$a.clone().addScaledVector($r,.06),j=oe(new Tn(.058,.082,.04,3,.012),i.glove,!1);j.position.set(G.x-.004,G.y-.004,.003),j.rotation.z=-Jr,A.add(j);let V=oe(new Tn(.03,.06,.05,3,.012),i.glove,!1);V.position.set(G.x+.03,G.y-.012,-.002),V.rotation.z=-Jr,A.add(V);let $=oe(new Tn(.05,.016,.016,2,.006),i.glove,!1);$.position.set(.028,-.032,-.019),$.rotation.z=-.15,A.add($);let it=oe(new Tn(.07,.07,.03,3,.012),i.glove,!1);it.position.set(G.x+.002,G.y-.006,-.032),it.rotation.z=-Jr-.1,A.add(it);let ot=oe(new Tn(.055,.016,.016,2,.006),i.glove,!1);ot.position.set(.04,-.026,-.0205),ot.rotation.z=-.1,A.add(ot);let et=new Xn(.033,.04,.38,12),ht=oe(et,i.sleeve,!1);ht.position.set(-.16,-.16,.06),ht.rotation.set(.35,0,1),A.add(ht);let At=oe(et,i.sleeve,!1);At.position.set(-.15,-.16,-.13),At.rotation.set(-.55,0,1),A.add(At);let gt=oe(new Xn(.03,.033,.06,12),i.glove,!1);gt.position.set(-.04,-.095,.02),gt.rotation.set(.35,0,1),A.add(gt);let Ut=oe(new Xn(.03,.033,.06,12),i.glove,!1);Ut.position.set(-.035,-.095,-.06),Ut.rotation.set(-.55,0,1),A.add(Ut)}let R=new Ar(16773597,0,.8,1.5);R.position.set(0,.12,.15),e.add(R);let I={slide:0,trigger:0,slideStop:0,magOut:0,magInserted:!0,magCount:QT,chamber:!0,stovepipe:!1,doubleFeed:!1,strip:0,handsVisible:!0},N=(G,j,V=0)=>new D(G,j,V),U=new D($r.x,$r.y,0).multiplyScalar(.12),B=[{name:"Assembled",mag:N(0,0),slide:N(0,0),barrel:N(0,0),spring:N(0,0),take:0,trig:0},{name:"Magazine removed",mag:U.clone(),slide:N(0,0),barrel:N(0,0),spring:N(0,0),take:0,trig:0},{name:"Trigger pulled \xB7 slide back \xB7 takedown lever down",mag:U.clone(),slide:N(-.004,0),barrel:N(-.004,0),spring:N(-.004,0),take:1,trig:1},{name:"Slide removed from frame",mag:U.clone(),slide:N(.15,.03),barrel:N(.15,.03),spring:N(.15,.03),take:1,trig:1},{name:"Recoil spring assembly removed",mag:U.clone(),slide:N(.15,.03),barrel:N(.15,.03),spring:N(.15,-.025,0),take:1,trig:1},{name:"Barrel removed \u2014 fully field stripped",mag:U.clone().add(N(0,0,0)),slide:N(.15,.075),barrel:N(.15,.03,0),spring:N(.15,-.025),take:1,trig:1}],F=G=>G*G*(3-2*G),W=new D;function z(G){let j=pa.clamp(I.strip,0,B.length-1),V=Math.min(Math.floor(j),B.length-2),$=F(j-V),it=B[V][G],ot=B[V+1][G];return typeof it=="number"?it+(ot-it)*$:W.copy(it).lerp(ot,$)}function J(){let G=I.strip>.001,j=G?0:I.slide,V=z("slide");u.position.set(-j+V.x,V.y,V.z);let $=z("barrel"),it=Math.min(j,.0035);S.position.set(-it+$.x,$.y,$.z);let ot=pa.clamp((j-.002)/.008,0,1);_.rotation.z=ot*.035;let et=z("spring");h.position.set(et.x,et.y,et.z);let ht=g-j;x.scale.x=ht/g,o.rotation.z=-.32*Math.max(I.trigger,z("trig")),a.rotation.z=.14*I.slideStop,a.position.y=-.0185+.0012*I.slideStop,c.position.y=-.0205-.0028*z("take");let At=z("mag");b.visible=I.magInserted,b.position.set(w.x+$r.x*I.magOut+At.x,w.y+$r.y*I.magOut+At.y,At.z),E[0].visible=I.magCount>=1,E[1].visible=I.magCount>=2,r.follower.position.y=I.magCount>0?-.0125:-.0025,M.visible=I.chamber,f.visible=I.stovepipe&&!G,T.visible=I.doubleFeed&&!G,A.visible=I.handsVisible&&!G}J();let q=new D(.075,-.045,0);return{root:t,spin:e,model:n,parts:r,state:I,update:J,mats:i,anchors:{muzzle:m,ejectPort:v,mag:b},stripSteps:B,center:q,inspectLight:R,magTop:$a,magDir:$r,setShadows(G){t.traverse(j=>{j.isMesh&&(j.castShadow=G&&j.userData.cast!==!1)})}}}var rh=class extends br{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Wn;t.deleteAttribute("uv");let e=new $e({side:Ve}),n=new $e,r=new Ar(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new pe(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let o=new Do(t,n,6),a=new Ue;a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),a.updateMatrix(),o.setMatrixAt(0,a.matrix),a.position.set(-5.607,-.754,-.758),a.rotation.set(0,.994,0),a.scale.set(1.97,1.534,3.955),a.updateMatrix(),o.setMatrixAt(1,a.matrix),a.position.set(6.167,.857,7.803),a.rotation.set(0,.561,0),a.scale.set(3.927,6.285,3.687),a.updateMatrix(),o.setMatrixAt(2,a.matrix),a.position.set(-2.017,.018,6.124),a.rotation.set(0,.333,0),a.scale.set(2.002,4.566,2.064),a.updateMatrix(),o.setMatrixAt(3,a.matrix),a.position.set(2.291,-.756,-2.621),a.rotation.set(0,-.286,0),a.scale.set(1.546,1.552,1.496),a.updateMatrix(),o.setMatrixAt(4,a.matrix),a.position.set(-2.193,-.369,-5.547),a.rotation.set(0,.516,0),a.scale.set(3.875,3.487,2.986),a.updateMatrix(),o.setMatrixAt(5,a.matrix),this.add(o);let c=new pe(t,lo(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let l=new pe(t,lo(50));l.position.set(-16.109,18.021,-8.207),l.scale.set(.1,2.425,2.751),this.add(l);let h=new pe(t,lo(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let d=new pe(t,lo(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let p=new pe(t,lo(20));p.position.set(3.235,11.486,-12.541),p.scale.set(2.5,2,.1),this.add(p);let g=new pe(t,lo(100));g.position.set(0,20,0),g.scale.set(1,.1,1),this.add(g)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function lo(i){return new Jo({color:0,emissive:16777215,emissiveIntensity:i})}var Ja=new Ql({antialias:!0,preserveDrawingBuffer:!0});Ja.setSize(1200,800);document.body.appendChild(Ja.domElement);Ja.toneMapping=ra;var Ka=new br;Ka.background=new ee(10134701);Ka.environment=new Fs(Ja).fromScene(new rh,.04).texture;var Qx=new na(16777215,2.5);Qx.position.set(1,2,2);Ka.add(Qx);var sh=new dn(35,1.5,.01,10),Qa=Kx();Ka.add(Qa.root);var oh=new URLSearchParams(location.search),sp=oh.get("v")||"persp";Qa.state.slide=parseFloat(oh.get("slide")||"0");Qa.state.strip=parseFloat(oh.get("strip")||"0");Qa.state.handsVisible=oh.get("hands")==="1";Qa.update();var ew=new D(0,-.045,-.08),rp={right:[.42,0,-.08],left:[-.42,0,-.08],top:[.05,.45,-.08],persp:[.3,.15,.2],rear:[0,.03,.25],fp:[0,.0197,.15]}[sp];sh.position.set(rp[0],rp[1]+(sp==="fp"?0:-.045),rp[2]);sp==="fp"?sh.lookAt(0,.0197,-1):sh.lookAt(ew);Ja.render(Ka,sh);window.__done=!0;})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
