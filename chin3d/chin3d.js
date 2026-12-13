/* のみゲーBOX チンチロ3D。three.js (MIT) と Rapier (Apache-2.0) を含む。ライセンスは chin3d/LICENSES.txt */
var Ld=0,bh=1,Fd=2;var $n=1,Ud=2,Or=3,Un=0,$e=1,tn=2,Qn=0,zr=1,yh=2,vh=3,xh=4,Bd=5;var tr=100,Od=101,zd=102,kd=103,Gd=104,Vd=200,Hd=201,Wd=202,Xd=203,Sh=204,Mh=205,qd=206,Yd=207,Jd=208,Zd=209,jd=210,Kd=211,$d=212,Qd=213,tf=214,xo=0,So=1,Mo=2,Cr=3,Eo=4,To=5,Ro=6,Ao=7,$o=0,ef=1,nf=2,en=0,Eh=1,Th=2,Rh=3,na=4,Ah=5,Ch=6,Ph=7;var Ih=300,er=301,kr=302,Qo=303,tl=304,Pr=1e3,qi=1001,Co=1002,Ye=1003,rf=1004;var ra=1005;var si=1006,el=1007;var mn=1008;var ui=1009,Dh=1010,Nh=1011,Gr=1012,il=1013,Fi=1014,Ri=1015,Ui=1016,nl=1017,rl=1018,ir=1020,Lh=35902,Fh=35899,Uh=1021,Bh=1022,Bi=1023,fn=1026,gn=1027,sl=1028,al=1029,Bn=1030,ol=1031;var ll=1033,sa=33776,aa=33777,oa=33778,la=33779,cl=35840,hl=35841,ul=35842,dl=35843,fl=36196,pl=37492,_l=37496,ml=37488,gl=37489,ca=37490,wl=37491,bl=37808,yl=37809,vl=37810,xl=37811,Sl=37812,Ml=37813,El=37814,Tl=37815,Rl=37816,Al=37817,Cl=37818,Pl=37819,Il=37820,Dl=37821,Nl=36492,Ll=36494,Fl=36495,Ul=36283,Bl=36284,ha=36285,Ol=36286;var Is=2300,Po=2301,yo=2302,hh=2303,uh=2400,dh=2401,fh=2402;var sf=3200;var ua=0,af=1,wn="",Xe="srgb",Ds="srgb-linear",Ns="linear",he="srgb";var vo=7680;var of=519,lf=512,cf=513,hf=514,Oh=515,uf=516,df=517,zh=518,kh=519,ff=35044;var Gh="300 es",Ei=2e3,Ir=2001;function e_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function i_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ls(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function pf(){let n=Ls("canvas");return n.style.display="block",n}var cd={},Dr=null;function Vh(...n){let t="THREE."+n.shift();Dr?Dr("log",t,...n):console.log(t,...n)}function _f(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function kt(...n){n=_f(n);let t="THREE."+n.shift();if(Dr)Dr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Gt(...n){n=_f(n);let t="THREE."+n.shift();if(Dr)Dr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Jn(...n){let t=n.join(" ");t in cd||(cd[t]=!0,kt(...n))}function mf(n,t,e){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:i()}}setTimeout(s,e)})}var gf={[xo]:xo,[Mo]:Ro,[Eo]:Eo,[Cr]:To,[So]:So,[Ro]:Mo,[Ao]:Ao,[To]:Cr},Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let r=i[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,t);t.target=null}}},ei=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vc=Math.PI/180,Fs=180/Math.PI;function da(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ei[n&255]+ei[n>>8&255]+ei[n>>16&255]+ei[n>>24&255]+"-"+ei[t&255]+ei[t>>8&255]+"-"+ei[t>>16&15|64]+ei[t>>24&255]+"-"+ei[e&63|128]+ei[e>>8&255]+"-"+ei[e>>16&255]+ei[e>>24&255]+ei[i&255]+ei[i>>8&255]+ei[i>>16&255]+ei[i>>24&255]).toLowerCase()}function ie(n,t,e){return Math.max(t,Math.min(e,n))}function n_(n,t){return(n%t+t)%t}function Hc(n,t,e){return(1-e)*n+e*t}function wf(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Hh(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function r_(n,t){if(t.constructor===Float32Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function s_(n,t){if(t.constructor===Float32Array)return n;let e=Hh(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Jh=class Jh{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6],this.y=r[1]*e+r[4]*i+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),r=Math.sin(e),s=this.x-t.x,a=this.y-t.y;return this.x=s*i-a*r+t.x,this.y=s*r+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jh.prototype.isVector2=!0;var Yt=Jh,Ti=class{constructor(t=0,e=0,i=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=r}static slerpFlat(t,e,i,r,s,a,l){let c=i[r+0],h=i[r+1],u=i[r+2],d=i[r+3],f=s[a+0],p=s[a+1],w=s[a+2],y=s[a+3];if(d!==y||c!==f||h!==p||u!==w){let _=c*f+h*p+u*w+d*y;_<0&&(f=-f,p=-p,w=-w,y=-y,_=-_);let m=1-l;if(_<.9995){let x=Math.acos(_),P=Math.sin(x);m=Math.sin(m*x)/P,l=Math.sin(l*x)/P,c=c*m+f*l,h=h*m+p*l,u=u*m+w*l,d=d*m+y*l}else{c=c*m+f*l,h=h*m+p*l,u=u*m+w*l,d=d*m+y*l;let x=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=x,h*=x,u*=x,d*=x}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,r,s,a){let l=i[r],c=i[r+1],h=i[r+2],u=i[r+3],d=s[a],f=s[a+1],p=s[a+2],w=s[a+3];return t[e]=l*w+u*d+c*p-h*f,t[e+1]=c*w+u*f+h*d-l*p,t[e+2]=h*w+u*p+l*f-c*d,t[e+3]=u*w-l*d-c*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,r){return this._x=t,this._y=e,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,r=t._y,s=t._z,a=t._order,l=Math.cos,c=Math.sin,h=l(i/2),u=l(r/2),d=l(s/2),f=c(i/2),p=c(r/2),w=c(s/2);switch(a){case"XYZ":this._x=f*u*d+h*p*w,this._y=h*p*d-f*u*w,this._z=h*u*w+f*p*d,this._w=h*u*d-f*p*w;break;case"YXZ":this._x=f*u*d+h*p*w,this._y=h*p*d-f*u*w,this._z=h*u*w-f*p*d,this._w=h*u*d+f*p*w;break;case"ZXY":this._x=f*u*d-h*p*w,this._y=h*p*d+f*u*w,this._z=h*u*w+f*p*d,this._w=h*u*d-f*p*w;break;case"ZYX":this._x=f*u*d-h*p*w,this._y=h*p*d+f*u*w,this._z=h*u*w-f*p*d,this._w=h*u*d+f*p*w;break;case"YZX":this._x=f*u*d+h*p*w,this._y=h*p*d+f*u*w,this._z=h*u*w-f*p*d,this._w=h*u*d-f*p*w;break;case"XZY":this._x=f*u*d-h*p*w,this._y=h*p*d-f*u*w,this._z=h*u*w+f*p*d,this._w=h*u*d+f*p*w;break;default:kt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,r=Math.sin(i);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],r=e[4],s=e[8],a=e[1],l=e[5],c=e[9],h=e[2],u=e[6],d=e[10],f=i+l+d;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-c)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>l&&i>d){let p=2*Math.sqrt(1+i-l-d);this._w=(u-c)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(l>d){let p=2*Math.sqrt(1+l-i-d);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-i-l);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ie(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let r=Math.min(1,e/i);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,l=e._x,c=e._y,h=e._z,u=e._w;return this._x=i*u+a*l+r*h-s*c,this._y=r*u+a*c+s*l-i*h,this._z=s*u+a*h+i*c-r*l,this._w=a*u-i*l-r*c-s*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,r=t._y,s=t._z,a=t._w,l=this.dot(t);l<0&&(i=-i,r=-r,s=-s,a=-a,l=-l);let c=1-e;if(l<.9995){let h=Math.acos(l),u=Math.sin(h);c=Math.sin(c*h)/u,e=Math.sin(e*h)/u,this._x=this._x*c+i*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this._onChangeCallback()}else this._x=this._x*c+i*e,this._y=this._y*c+r*e,this._z=this._z*c+s*e,this._w=this._w*c+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},Zh=class Zh{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hd.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hd.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6]*r,this.y=s[1]*e+s[4]*i+s[7]*r,this.z=s[2]*e+s[5]*i+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=t.elements,a=1/(s[3]*e+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*e+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*e+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,r=this.z,s=t.x,a=t.y,l=t.z,c=t.w,h=2*(a*r-l*i),u=2*(l*e-s*r),d=2*(s*i-a*e);return this.x=e+c*h+a*d-l*u,this.y=i+c*u+l*h-s*d,this.z=r+c*d+s*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*i+s[8]*r,this.y=s[1]*e+s[5]*i+s[9]*r,this.z=s[2]*e+s[6]*i+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,r=t.y,s=t.z,a=e.x,l=e.y,c=e.z;return this.x=r*c-s*l,this.y=s*a-i*c,this.z=i*l-r*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wc.copy(this).projectOnVector(t),this.sub(Wc)}reflect(t){return this.sub(Wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ie(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,r=this.z-t.z;return e*e+i*i+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let r=Math.sin(e)*t;return this.x=r*Math.sin(i),this.y=Math.cos(e)*t,this.z=r*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Zh.prototype.isVector3=!0;var z=Zh,Wc=new z,hd=new Ti,jh=class jh{constructor(t,e,i,r,s,a,l,c,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,l,c,h)}set(t,e,i,r,s,a,l,c,h){let u=this.elements;return u[0]=t,u[1]=r,u[2]=l,u[3]=e,u[4]=s,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],l=i[3],c=i[6],h=i[1],u=i[4],d=i[7],f=i[2],p=i[5],w=i[8],y=r[0],_=r[3],m=r[6],x=r[1],P=r[4],M=r[7],A=r[2],T=r[5],g=r[8];return s[0]=a*y+l*x+c*A,s[3]=a*_+l*P+c*T,s[6]=a*m+l*M+c*g,s[1]=h*y+u*x+d*A,s[4]=h*_+u*P+d*T,s[7]=h*m+u*M+d*g,s[2]=f*y+p*x+w*A,s[5]=f*_+p*P+w*T,s[8]=f*m+p*M+w*g,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*l*h-i*s*u+i*l*c+r*s*h-r*a*c}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8],d=u*a-l*h,f=l*c-u*s,p=h*s-a*c,w=e*d+i*f+r*p;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/w;return t[0]=d*y,t[1]=(r*h-u*i)*y,t[2]=(l*i-r*a)*y,t[3]=f*y,t[4]=(u*e-r*c)*y,t[5]=(r*s-l*e)*y,t[6]=p*y,t[7]=(i*c-h*e)*y,t[8]=(a*e-i*s)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,r,s,a,l){let c=Math.cos(s),h=Math.sin(s);return this.set(i*c,i*h,-i*(c*a+h*l)+a+t,-r*h,r*c,-r*(-h*a+c*l)+l+e,0,0,1),this}scale(t,e){return Jn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xc.makeScale(t,e)),this}rotate(t){return Jn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xc.makeRotation(-t)),this}translate(t,e){return Jn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<9;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};jh.prototype.isMatrix3=!0;var Vt=jh,Xc=new Vt,ud=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dd=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function a_(){let n={enabled:!0,workingColorSpace:Ds,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===he&&(r.r=dn(r.r),r.g=dn(r.g),r.b=dn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===he&&(r.r=Ar(r.r),r.g=Ar(r.g),r.b=Ar(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===wn?Ns:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ds]:{primaries:t,whitePoint:i,transfer:Ns,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Xe},outputColorSpaceConfig:{drawingBufferColorSpace:Xe}},[Xe]:{primaries:t,whitePoint:i,transfer:he,toXYZ:ud,fromXYZ:dd,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Xe}}}),n}var ae=a_();function dn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ar(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var pr,Io=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{pr===void 0&&(pr=Ls("canvas")),pr.width=t.width,pr.height=t.height;let r=pr.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),i=pr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ls("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let r=i.getImageData(0,0,t.width,t.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=dn(s[a]/255)*255;return i.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(dn(e[i]/255)*255):e[i]=dn(e[i]);return{data:e,width:t.width,height:t.height}}else return kt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},o_=0,Nr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:o_++}),this.uuid=da(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,l=r.length;a<l;a++)r[a].isDataTexture?s.push(qc(r[a].image)):s.push(qc(r[a]))}else s=qc(r);i.url=s}return e||(t.images[this.uuid]=i),i}};function qc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Io.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(kt("Texture: Unable to serialize Texture."),{})}var l_=0,Yc=new z,ai=class n extends Yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=qi,r=qi,s=si,a=mn,l=Bi,c=ui,h=n.DEFAULT_ANISOTROPY,u=wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:l_++}),this.uuid=da(),this.name="",this.source=new Nr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=l,this.internalFormat=null,this.type=c,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yc).x}get height(){return this.source.getSize(Yc).y}get depth(){return this.source.getSize(Yc).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){kt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){kt(`Texture.setValues(): property '${e}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ih)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Pr:t.x=t.x-Math.floor(t.x);break;case qi:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Pr:t.y=t.y-Math.floor(t.y);break;case qi:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};ai.DEFAULT_IMAGE=null;ai.DEFAULT_MAPPING=Ih;ai.DEFAULT_ANISOTROPY=1;var Kh=class Kh{constructor(t=0,e=0,i=0,r=1){this.x=t,this.y=e,this.z=i,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,r){return this.x=t,this.y=e,this.z=i,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,r=this.z,s=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*e+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*e+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*e+a[7]*i+a[11]*r+a[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,r,s,c=t.elements,h=c[0],u=c[4],d=c[8],f=c[1],p=c[5],w=c[9],y=c[2],_=c[6],m=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-y)<.01&&Math.abs(w-_)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+y)<.1&&Math.abs(w+_)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let P=(h+1)/2,M=(p+1)/2,A=(m+1)/2,T=(u+f)/4,g=(d+y)/4,E=(w+_)/4;return P>M&&P>A?P<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(P),r=T/i,s=g/i):M>A?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=T/r,s=E/r):A<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(A),i=g/s,r=E/s),this.set(i,r,s,e),this}let x=Math.sqrt((_-w)*(_-w)+(d-y)*(d-y)+(f-u)*(f-u));return Math.abs(x)<.001&&(x=1),this.x=(_-w)/x,this.y=(d-y)/x,this.z=(f-u)/x,this.w=Math.acos((h+p+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ie(this.x,t.x,e.x),this.y=ie(this.y,t.y,e.y),this.z=ie(this.z,t.z,e.z),this.w=ie(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ie(this.x,t,e),this.y=ie(this.y,t,e),this.z=ie(this.z,t,e),this.w=ie(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ie(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Kh.prototype.isVector4=!0;var Me=Kh,Do=class extends Yi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Me(0,0,t,e),this.scissorTest=!1,this.viewport=new Me(0,0,t,e),this.textures=[];let r=i.count;for(let s=0;s<r;s++)this.textures[s]=new ai({width:t,height:e,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:si,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Nr(r)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends Do{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Us=class extends ai{constructor(t=null,e=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var No=class extends ai{constructor(t=null,e=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:r},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=qi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var Ko=class Ko{constructor(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y,_)}set(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y,_){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=r,m[1]=s,m[5]=a,m[9]=l,m[13]=c,m[2]=h,m[6]=u,m[10]=d,m[14]=f,m[3]=p,m[7]=w,m[11]=y,m[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Ko().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,r=1/_r.setFromMatrixColumn(t,0).length(),s=1/_r.setFromMatrixColumn(t,1).length(),a=1/_r.setFromMatrixColumn(t,2).length();return e[0]=i[0]*r,e[1]=i[1]*r,e[2]=i[2]*r,e[3]=0,e[4]=i[4]*s,e[5]=i[5]*s,e[6]=i[6]*s,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,r=t.y,s=t.z,a=Math.cos(i),l=Math.sin(i),c=Math.cos(r),h=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(t.order==="XYZ"){let f=a*u,p=a*d,w=l*u,y=l*d;e[0]=c*u,e[4]=-c*d,e[8]=h,e[1]=p+w*h,e[5]=f-y*h,e[9]=-l*c,e[2]=y-f*h,e[6]=w+p*h,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,p=c*d,w=h*u,y=h*d;e[0]=f+y*l,e[4]=w*l-p,e[8]=a*h,e[1]=a*d,e[5]=a*u,e[9]=-l,e[2]=p*l-w,e[6]=y+f*l,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,p=c*d,w=h*u,y=h*d;e[0]=f-y*l,e[4]=-a*d,e[8]=w+p*l,e[1]=p+w*l,e[5]=a*u,e[9]=y-f*l,e[2]=-a*h,e[6]=l,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,p=a*d,w=l*u,y=l*d;e[0]=c*u,e[4]=w*h-p,e[8]=f*h+y,e[1]=c*d,e[5]=y*h+f,e[9]=p*h-w,e[2]=-h,e[6]=l*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,p=a*h,w=l*c,y=l*h;e[0]=c*u,e[4]=y-f*d,e[8]=w*d+p,e[1]=d,e[5]=a*u,e[9]=-l*u,e[2]=-h*u,e[6]=p*d+w,e[10]=f-y*d}else if(t.order==="XZY"){let f=a*c,p=a*h,w=l*c,y=l*h;e[0]=c*u,e[4]=-d,e[8]=h*u,e[1]=f*d+y,e[5]=a*u,e[9]=p*d-w,e[2]=w*d-p,e[6]=l*u,e[10]=y*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c_,t,h_)}lookAt(t,e,i){let r=this.elements;return pi.subVectors(t,e),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),Mn.crossVectors(i,pi),Mn.lengthSq()===0&&(Math.abs(i.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),Mn.crossVectors(i,pi)),Mn.normalize(),$a.crossVectors(pi,Mn),r[0]=Mn.x,r[4]=$a.x,r[8]=pi.x,r[1]=Mn.y,r[5]=$a.y,r[9]=pi.y,r[2]=Mn.z,r[6]=$a.z,r[10]=pi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,r=e.elements,s=this.elements,a=i[0],l=i[4],c=i[8],h=i[12],u=i[1],d=i[5],f=i[9],p=i[13],w=i[2],y=i[6],_=i[10],m=i[14],x=i[3],P=i[7],M=i[11],A=i[15],T=r[0],g=r[4],E=r[8],F=r[12],D=r[1],U=r[5],k=r[9],q=r[13],N=r[2],J=r[6],K=r[10],Y=r[14],at=r[3],Z=r[7],nt=r[11],st=r[15];return s[0]=a*T+l*D+c*N+h*at,s[4]=a*g+l*U+c*J+h*Z,s[8]=a*E+l*k+c*K+h*nt,s[12]=a*F+l*q+c*Y+h*st,s[1]=u*T+d*D+f*N+p*at,s[5]=u*g+d*U+f*J+p*Z,s[9]=u*E+d*k+f*K+p*nt,s[13]=u*F+d*q+f*Y+p*st,s[2]=w*T+y*D+_*N+m*at,s[6]=w*g+y*U+_*J+m*Z,s[10]=w*E+y*k+_*K+m*nt,s[14]=w*F+y*q+_*Y+m*st,s[3]=x*T+P*D+M*N+A*at,s[7]=x*g+P*U+M*J+A*Z,s[11]=x*E+P*k+M*K+A*nt,s[15]=x*F+P*q+M*Y+A*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[12],a=t[1],l=t[5],c=t[9],h=t[13],u=t[2],d=t[6],f=t[10],p=t[14],w=t[3],y=t[7],_=t[11],m=t[15],x=c*p-h*f,P=l*p-h*d,M=l*f-c*d,A=a*p-h*u,T=a*f-c*u,g=a*d-l*u;return e*(y*x-_*P+m*M)-i*(w*x-_*A+m*T)+r*(w*P-y*A+m*g)-s*(w*M-y*T+_*g)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],r=t[8],s=t[1],a=t[5],l=t[9],c=t[2],h=t[6],u=t[10];return e*(a*u-l*h)-i*(s*u-l*c)+r*(s*h-a*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],r=t[2],s=t[3],a=t[4],l=t[5],c=t[6],h=t[7],u=t[8],d=t[9],f=t[10],p=t[11],w=t[12],y=t[13],_=t[14],m=t[15],x=e*l-i*a,P=e*c-r*a,M=e*h-s*a,A=i*c-r*l,T=i*h-s*l,g=r*h-s*c,E=u*y-d*w,F=u*_-f*w,D=u*m-p*w,U=d*_-f*y,k=d*m-p*y,q=f*m-p*_,N=x*q-P*k+M*U+A*D-T*F+g*E;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let J=1/N;return t[0]=(l*q-c*k+h*U)*J,t[1]=(r*k-i*q-s*U)*J,t[2]=(y*g-_*T+m*A)*J,t[3]=(f*T-d*g-p*A)*J,t[4]=(c*D-a*q-h*F)*J,t[5]=(e*q-r*D+s*F)*J,t[6]=(_*M-w*g-m*P)*J,t[7]=(u*g-f*M+p*P)*J,t[8]=(a*k-l*D+h*E)*J,t[9]=(i*D-e*k-s*E)*J,t[10]=(w*T-y*M+m*x)*J,t[11]=(d*M-u*T-p*x)*J,t[12]=(l*F-a*U-c*E)*J,t[13]=(e*U-i*F+r*E)*J,t[14]=(y*P-w*A-_*x)*J,t[15]=(u*A-d*P+f*x)*J,this}scale(t){let e=this.elements,i=t.x,r=t.y,s=t.z;return e[0]*=i,e[4]*=r,e[8]*=s,e[1]*=i,e[5]*=r,e[9]*=s,e[2]*=i,e[6]*=r,e[10]*=s,e[3]*=i,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,r))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),r=Math.sin(e),s=1-i,a=t.x,l=t.y,c=t.z,h=s*a,u=s*l;return this.set(h*a+i,h*l-r*c,h*c+r*l,0,h*l+r*c,u*l+i,u*c-r*a,0,h*c-r*l,u*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,r,s,a){return this.set(1,i,s,0,t,1,a,0,e,r,1,0,0,0,0,1),this}compose(t,e,i){let r=this.elements,s=e._x,a=e._y,l=e._z,c=e._w,h=s+s,u=a+a,d=l+l,f=s*h,p=s*u,w=s*d,y=a*u,_=a*d,m=l*d,x=c*h,P=c*u,M=c*d,A=i.x,T=i.y,g=i.z;return r[0]=(1-(y+m))*A,r[1]=(p+M)*A,r[2]=(w-P)*A,r[3]=0,r[4]=(p-M)*T,r[5]=(1-(f+m))*T,r[6]=(_+x)*T,r[7]=0,r[8]=(w+P)*g,r[9]=(_-x)*g,r[10]=(1-(f+y))*g,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,i){let r=this.elements;t.x=r[12],t.y=r[13],t.z=r[14];let s=this.determinantAffine();if(s===0)return i.set(1,1,1),e.identity(),this;let a=_r.set(r[0],r[1],r[2]).length(),l=_r.set(r[4],r[5],r[6]).length(),c=_r.set(r[8],r[9],r[10]).length();s<0&&(a=-a),Pi.copy(this);let h=1/a,u=1/l,d=1/c;return Pi.elements[0]*=h,Pi.elements[1]*=h,Pi.elements[2]*=h,Pi.elements[4]*=u,Pi.elements[5]*=u,Pi.elements[6]*=u,Pi.elements[8]*=d,Pi.elements[9]*=d,Pi.elements[10]*=d,e.setFromRotationMatrix(Pi),i.x=a,i.y=l,i.z=c,this}makePerspective(t,e,i,r,s,a,l=Ei,c=!1){let h=this.elements,u=2*s/(e-t),d=2*s/(i-r),f=(e+t)/(e-t),p=(i+r)/(i-r),w,y;if(c)w=s/(a-s),y=a*s/(a-s);else if(l===Ei)w=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(l===Ir)w=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=f,h[12]=0,h[1]=0,h[5]=d,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=w,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,r,s,a,l=Ei,c=!1){let h=this.elements,u=2/(e-t),d=2/(i-r),f=-(e+t)/(e-t),p=-(i+r)/(i-r),w,y;if(c)w=1/(a-s),y=a/(a-s);else if(l===Ei)w=-2/(a-s),y=-(a+s)/(a-s);else if(l===Ir)w=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return h[0]=u,h[4]=0,h[8]=0,h[12]=f,h[1]=0,h[5]=d,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=w,h[14]=y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let r=0;r<16;r++)if(e[r]!==i[r])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};Ko.prototype.isMatrix4=!0;var me=Ko,_r=new z,Pi=new me,c_=new z(0,0,0),h_=new z(1,1,1),Mn=new z,$a=new z,pi=new z,fd=new me,pd=new Ti,Ji=class n{constructor(t=0,e=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,r=this._order){return this._x=t,this._y=e,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let r=t.elements,s=r[0],a=r[4],l=r[8],c=r[1],h=r[5],u=r[9],d=r[2],f=r[6],p=r[10];switch(e){case"XYZ":this._y=Math.asin(ie(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ie(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(ie(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-ie(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ie(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-ie(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(l,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:kt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return fd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(fd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return pd.setFromEuler(this),this.setFromQuaternion(pd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ji.DEFAULT_ORDER="XYZ";var Bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u_=0,_d=new z,mr=new Ti,on=new me,Qa=new z,Es=new z,d_=new z,f_=new Ti,md=new z(1,0,0),gd=new z(0,1,0),wd=new z(0,0,1),bd={type:"added"},p_={type:"removed"},gr={type:"childadded",child:null},Jc={type:"childremoved",child:null},Le=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u_++}),this.uuid=da(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new z,e=new Ji,i=new Ti,r=new z(1,1,1);function s(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new me},normalMatrix:{value:new Vt}}),this.matrix=new me,this.matrixWorld=new me,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.multiply(mr),this}rotateOnWorldAxis(t,e){return mr.setFromAxisAngle(t,e),this.quaternion.premultiply(mr),this}rotateX(t){return this.rotateOnAxis(md,t)}rotateY(t){return this.rotateOnAxis(gd,t)}rotateZ(t){return this.rotateOnAxis(wd,t)}translateOnAxis(t,e){return _d.copy(t).applyQuaternion(this.quaternion),this.position.add(_d.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(md,t)}translateY(t){return this.translateOnAxis(gd,t)}translateZ(t){return this.translateOnAxis(wd,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(on.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Qa.copy(t):Qa.set(t,e,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?on.lookAt(Es,Qa,this.up):on.lookAt(Qa,Es,this.up),this.quaternion.setFromRotationMatrix(on),r&&(on.extractRotation(r.matrixWorld),mr.setFromRotationMatrix(on),this.quaternion.premultiply(mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Gt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bd),gr.child=t,this.dispatchEvent(gr),gr.child=null):Gt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p_),Jc.child=t,this.dispatchEvent(Jc),Jc.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),on.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),on.multiply(t.parent.matrixWorld)),t.applyMatrix4(on),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bd),gr.child=t,this.dispatchEvent(gr),gr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,d_),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,f_,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,r=t.z,s=this.matrix.elements;s[12]+=e-s[0]*e-s[4]*i-s[8]*r,s[13]+=i-s[1]*e-s[5]*i-s[9]*r,s[14]+=r-s[2]*e-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,r=e.length;i<r;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let r=this.parent;if(t===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let s=this.children;for(let a=0,l=s.length;a<l;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(l=>({...l})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(l,c){return l[c.uuid]===void 0&&(l[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let c=l.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];s(t.shapes,d)}else s(t.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let c=0,h=this.material.length;c<h;c++)l.push(s(t.materials,this.material[c]));r.material=l}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let l=0;l<this.children.length;l++)r.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let l=0;l<this.animations.length;l++){let c=this.animations[l];r.animations.push(s(t.animations,c))}}if(e){let l=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),p=a(t.animations),w=a(t.nodes);l.length>0&&(i.geometries=l),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),w.length>0&&(i.nodes=w)}return i.object=r,i;function a(l){let c=[];for(let h in l){let u=l[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let r=t.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}};Le.DEFAULT_UP=new z(0,1,0);Le.DEFAULT_MATRIX_AUTO_UPDATE=!0;Le.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Yn=class extends Le{constructor(){super(),this.isGroup=!0,this.type="Group"}},__={type:"move"},Lr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new z,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new z),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new z,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new z,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let r=null,s=null,a=null,l=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let y of t.hand.values()){let _=e.getJointPose(y,i),m=this._getHandJoint(h,y);_!==null&&(m.matrix.fromArray(_.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=_.radius),m.visible=_!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),p=.02,w=.005;h.inputState.pinching&&f>p+w?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-w&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:t,target:this})));l!==null&&(r=e.getPose(t.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(__)))}return l!==null&&(l.visible=r!==null),c!==null&&(c.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Yn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},bf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},En={h:0,s:0,l:0},to={h:0,s:0,l:0};function Zc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Wt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,r=ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,ae.colorSpaceToWorking(this,r),this}setHSL(t,e,i,r=ae.workingColorSpace){if(t=n_(t,1),e=ie(e,0,1),i=ie(i,0,1),e===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+e):i+e-i*e,a=2*i-s;this.r=Zc(a,s,t+1/3),this.g=Zc(a,s,t),this.b=Zc(a,s,t-1/3)}return ae.colorSpaceToWorking(this,r),this}setStyle(t,e=Xe){function i(s){s!==void 0&&parseFloat(s)<1&&kt("Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,a=r[1],l=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,e);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(l))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:kt("Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(s,16),e);kt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Xe){let i=bf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):kt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dn(t.r),this.g=dn(t.g),this.b=dn(t.b),this}copyLinearToSRGB(t){return this.r=Ar(t.r),this.g=Ar(t.g),this.b=Ar(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Xe){return ae.workingToColorSpace(ii.copy(this),t),Math.round(ie(ii.r*255,0,255))*65536+Math.round(ie(ii.g*255,0,255))*256+Math.round(ie(ii.b*255,0,255))}getHexString(t=Xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ae.workingColorSpace){ae.workingToColorSpace(ii.copy(this),e);let i=ii.r,r=ii.g,s=ii.b,a=Math.max(i,r,s),l=Math.min(i,r,s),c,h,u=(l+a)/2;if(l===a)c=0,h=0;else{let d=a-l;switch(h=u<=.5?d/(a+l):d/(2-a-l),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=ae.workingColorSpace){return ae.workingToColorSpace(ii.copy(this),e),t.r=ii.r,t.g=ii.g,t.b=ii.b,t}getStyle(t=Xe){ae.workingToColorSpace(ii.copy(this),t);let e=ii.r,i=ii.g,r=ii.b;return t!==Xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(t,e,i){return this.getHSL(En),this.setHSL(En.h+t,En.s+e,En.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(En),t.getHSL(to);let i=Hc(En.h,to.h,e),r=Hc(En.s,to.s,e),s=Hc(En.l,to.l,e);return this.setHSL(i,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*i+s[6]*r,this.g=s[1]*e+s[4]*i+s[7]*r,this.b=s[2]*e+s[5]*i+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ii=new Wt;Wt.NAMES=bf;var Os=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Wt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Zn=class extends Le{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ji,this.environmentIntensity=1,this.environmentRotation=new Ji,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ii=new z,ln=new z,jc=new z,cn=new z,wr=new z,br=new z,yd=new z,Kc=new z,$c=new z,Qc=new z,th=new Me,eh=new Me,ih=new Me,Cn=class n{constructor(t=new z,e=new z,i=new z){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,r){r.subVectors(i,e),Ii.subVectors(t,e),r.cross(Ii);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,i,r,s){Ii.subVectors(r,e),ln.subVectors(i,e),jc.subVectors(t,e);let a=Ii.dot(Ii),l=Ii.dot(ln),c=Ii.dot(jc),h=ln.dot(ln),u=ln.dot(jc),d=a*h-l*l;if(d===0)return s.set(0,0,0),null;let f=1/d,p=(h*c-l*u)*f,w=(a*u-l*c)*f;return s.set(1-p-w,w,p)}static containsPoint(t,e,i,r){return this.getBarycoord(t,e,i,r,cn)===null?!1:cn.x>=0&&cn.y>=0&&cn.x+cn.y<=1}static getInterpolation(t,e,i,r,s,a,l,c){return this.getBarycoord(t,e,i,r,cn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,cn.x),c.addScaledVector(a,cn.y),c.addScaledVector(l,cn.z),c)}static getInterpolatedAttribute(t,e,i,r,s,a){return th.setScalar(0),eh.setScalar(0),ih.setScalar(0),th.fromBufferAttribute(t,e),eh.fromBufferAttribute(t,i),ih.fromBufferAttribute(t,r),a.setScalar(0),a.addScaledVector(th,s.x),a.addScaledVector(eh,s.y),a.addScaledVector(ih,s.z),a}static isFrontFacing(t,e,i,r){return Ii.subVectors(i,e),ln.subVectors(t,e),Ii.cross(ln).dot(r)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,r){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,i,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ii.subVectors(this.c,this.b),ln.subVectors(this.a,this.b),Ii.cross(ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,r,s){return n.getInterpolation(t,this.a,this.b,this.c,e,i,r,s)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,r=this.b,s=this.c,a,l;wr.subVectors(r,i),br.subVectors(s,i),Kc.subVectors(t,i);let c=wr.dot(Kc),h=br.dot(Kc);if(c<=0&&h<=0)return e.copy(i);$c.subVectors(t,r);let u=wr.dot($c),d=br.dot($c);if(u>=0&&d<=u)return e.copy(r);let f=c*d-u*h;if(f<=0&&c>=0&&u<=0&&c-u>0)return a=c/(c-u),e.copy(i).addScaledVector(wr,a);Qc.subVectors(t,s);let p=wr.dot(Qc),w=br.dot(Qc);if(w>=0&&p<=w)return e.copy(s);let y=p*h-c*w;if(y<=0&&h>=0&&w<=0)return l=h/(h-w),e.copy(i).addScaledVector(br,l);let _=u*w-p*d;if(_<=0&&d-u>=0&&p-w>=0)return yd.subVectors(s,r),l=(d-u)/(d-u+(p-w)),e.copy(r).addScaledVector(yd,l);let m=1/(_+y+f);return a=y*m,l=f*m,e.copy(i).addScaledVector(wr,a).addScaledVector(br,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Zi=class{constructor(t=new z(1/0,1/0,1/0),e=new z(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Di.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Di.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Di.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let s=i.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,l=s.count;a<l;a++)t.isMesh===!0?t.getVertexPosition(a,Di):Di.fromBufferAttribute(s,a),Di.applyMatrix4(t.matrixWorld),this.expandByPoint(Di);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),eo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),eo.copy(i.boundingBox)),eo.applyMatrix4(t.matrixWorld),this.union(eo)}let r=t.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Di),Di.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ts),io.subVectors(this.max,Ts),yr.subVectors(t.a,Ts),vr.subVectors(t.b,Ts),xr.subVectors(t.c,Ts),Tn.subVectors(vr,yr),Rn.subVectors(xr,vr),Hn.subVectors(yr,xr);let e=[0,-Tn.z,Tn.y,0,-Rn.z,Rn.y,0,-Hn.z,Hn.y,Tn.z,0,-Tn.x,Rn.z,0,-Rn.x,Hn.z,0,-Hn.x,-Tn.y,Tn.x,0,-Rn.y,Rn.x,0,-Hn.y,Hn.x,0];return!nh(e,yr,vr,xr,io)||(e=[1,0,0,0,1,0,0,0,1],!nh(e,yr,vr,xr,io))?!1:(no.crossVectors(Tn,Rn),e=[no.x,no.y,no.z],nh(e,yr,vr,xr,io))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Di).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Di).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},hn=[new z,new z,new z,new z,new z,new z,new z,new z],Di=new z,eo=new Zi,yr=new z,vr=new z,xr=new z,Tn=new z,Rn=new z,Hn=new z,Ts=new z,io=new z,no=new z,Wn=new z;function nh(n,t,e,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Wn.fromArray(n,s);let l=r.x*Math.abs(Wn.x)+r.y*Math.abs(Wn.y)+r.z*Math.abs(Wn.z),c=t.dot(Wn),h=e.dot(Wn),u=i.dot(Wn);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>l)return!1}return!0}var Ne=new z,ro=new Yt,m_=0,Li=class extends Yi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m_++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ff,this.updateRanges=[],this.gpuType=Ri,this.version=0,this._normalizationScale=t!==void 0?Hh(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[i+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix3(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyMatrix4(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.applyNormalMatrix(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ne.fromBufferAttribute(this,e),Ne.transformDirection(t),this.setXYZ(e,Ne.x,Ne.y,Ne.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this}setXYZW(t,e,i,r,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):r_(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):s_(t,this.array)}};var zs=class extends Li{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var ks=class extends Li{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var qe=class extends Li{constructor(t,e,i){super(new Float32Array(t),e,i)}},g_=new Zi,Rs=new z,rh=new z,Pn=class{constructor(t=new z,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):g_.setFromPoints(t).getCenter(i);let r=0;for(let s=0,a=t.length;s<a;s++)r=Math.max(r,i.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Rs.subVectors(t,this.center);let e=Rs.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),r=(i-this.radius)*.5;this.center.addScaledVector(Rs,r/i),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(rh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Rs.copy(t.center).add(rh)),this.expandByPoint(Rs.copy(t.center).sub(rh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},w_=0,Mi=new me,sh=new Le,Sr=new z,_i=new Zi,As=new Zi,We=new z,ji=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:w_++}),this.uuid=da(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(e_(t)?ks:zs)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Vt().getNormalMatrix(t);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Mi.makeRotationFromQuaternion(t),this.applyMatrix4(Mi),this}rotateX(t){return Mi.makeRotationX(t),this.applyMatrix4(Mi),this}rotateY(t){return Mi.makeRotationY(t),this.applyMatrix4(Mi),this}rotateZ(t){return Mi.makeRotationZ(t),this.applyMatrix4(Mi),this}translate(t,e,i){return Mi.makeTranslation(t,e,i),this.applyMatrix4(Mi),this}scale(t,e,i){return Mi.makeScale(t,e,i),this.applyMatrix4(Mi),this}lookAt(t){return sh.lookAt(t),sh.updateMatrix(),this.applyMatrix4(sh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let r=0,s=t.length;r<s;r++){let a=t[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new qe(i,3))}else{let i=Math.min(t.length,e.count);for(let r=0;r<i;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&kt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new z(-1/0,-1/0,-1/0),new z(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,r=e.length;i<r;i++){let s=e[i];_i.setFromBufferAttribute(s),this.morphTargetsRelative?(We.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(We),We.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(We)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Gt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Gt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new z,1/0);return}if(t){let i=this.boundingSphere.center;if(_i.setFromBufferAttribute(t),e)for(let s=0,a=e.length;s<a;s++){let l=e[s];As.setFromBufferAttribute(l),this.morphTargetsRelative?(We.addVectors(_i.min,As.min),_i.expandByPoint(We),We.addVectors(_i.max,As.max),_i.expandByPoint(We)):(_i.expandByPoint(As.min),_i.expandByPoint(As.max))}_i.getCenter(i);let r=0;for(let s=0,a=t.count;s<a;s++)We.fromBufferAttribute(t,s),r=Math.max(r,i.distanceToSquared(We));if(e)for(let s=0,a=e.length;s<a;s++){let l=e[s],c=this.morphTargetsRelative;for(let h=0,u=l.count;h<u;h++)We.fromBufferAttribute(l,h),c&&(Sr.fromBufferAttribute(t,h),We.add(Sr)),r=Math.max(r,i.distanceToSquared(We))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Gt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Gt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,r=e.normal,s=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Li(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let l=[],c=[],h=new Uint8Array(i.count);for(let F=0;F<i.count;F++)l[F]=new z,c[F]=new z;let u=new z,d=new z,f=new z,p=new Yt,w=new Yt,y=new Yt,_=new z,m=new z;function x(F,D,U){h[F]=h[D]=h[U]=1,u.fromBufferAttribute(i,F),d.fromBufferAttribute(i,D),f.fromBufferAttribute(i,U),p.fromBufferAttribute(s,F),w.fromBufferAttribute(s,D),y.fromBufferAttribute(s,U),d.sub(u),f.sub(u),w.sub(p),y.sub(p);let k=1/(w.x*y.y-y.x*w.y);isFinite(k)&&(_.copy(d).multiplyScalar(y.y).addScaledVector(f,-w.y).multiplyScalar(k),m.copy(f).multiplyScalar(w.x).addScaledVector(d,-y.x).multiplyScalar(k),l[F].add(_),l[D].add(_),l[U].add(_),c[F].add(m),c[D].add(m),c[U].add(m))}let P=this.groups;P.length===0&&(P=[{start:0,count:t.count}]);for(let F=0,D=P.length;F<D;++F){let U=P[F],k=U.start,q=U.count;for(let N=k,J=k+q;N<J;N+=3)x(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let M=new z,A=new z,T=new z,g=new z;function E(F){T.fromBufferAttribute(r,F),g.copy(T);let D=l[F];M.copy(D),M.sub(T.multiplyScalar(T.dot(D))).normalize(),A.crossVectors(g,D);let k=A.dot(c[F])<0?-1:1;a.setXYZW(F,M.x,M.y,M.z,k)}for(let F=0,D=i.count;F<D;++F)h[F]&&E(F);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Li(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new z,s=new z,a=new z,l=new z,c=new z,h=new z,u=new z,d=new z;if(t)for(let f=0,p=t.count;f<p;f+=3){let w=t.getX(f+0),y=t.getX(f+1),_=t.getX(f+2);r.fromBufferAttribute(e,w),s.fromBufferAttribute(e,y),a.fromBufferAttribute(e,_),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),l.fromBufferAttribute(i,w),c.fromBufferAttribute(i,y),h.fromBufferAttribute(i,_),l.add(u),c.add(u),h.add(u),i.setXYZ(w,l.x,l.y,l.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(_,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)r.fromBufferAttribute(e,f+0),s.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)We.fromBufferAttribute(t,e),We.normalize(),t.setXYZ(e,We.x,We.y,We.z)}toNonIndexed(){function t(l,c){let h=l.array,u=l.itemSize,d=l.normalized,f=new h.constructor(c.length*u),p=0,w=0;for(let y=0,_=c.length;y<_;y++){l.isInterleavedBufferAttribute?p=c[y]*l.data.stride+l.offset:p=c[y]*u;for(let m=0;m<u;m++)f[w++]=h[p++]}return new Li(f,u,d)}if(this.index===null)return kt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,r=this.attributes;for(let l in r){let c=r[l],h=t(c,i);e.setAttribute(l,h)}let s=this.morphAttributes;for(let l in s){let c=[],h=s[l];for(let u=0,d=h.length;u<d;u++){let f=h[u],p=t(f,i);c.push(p)}e.morphAttributes[l]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let l=0,c=a.length;l<c;l++){let h=a[l];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let r={},s=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){let p=h[d];u.push(p.toJSON(t.data))}u.length>0&&(r[c]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let r=t.attributes;for(let h in r){let u=r[h];this.setAttribute(h,u.clone(e))}let s=t.morphAttributes;for(let h in s){let u=[],d=s[h];for(let f=0,p=d.length;f<p;f++)u.push(d[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ah=new z,b_=new z,y_=new Vt,Ni=class{constructor(t=new z(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,r){return this.normal.set(t,e,i),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let r=ah.subVectors(i,e).cross(b_.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let r=t.delta(ah),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(r,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||y_.getNormalMatrix(t),r=this.coplanarPoint(ah).applyMatrix4(t),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},v_=0,pn=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:v_++}),this.uuid=da(),this.name="",this.type="Material",this.blending=zr,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sh,this.blendDst=Mh,this.blendEquation=tr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=Cr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=of,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=vo,this.stencilZFail=vo,this.stencilZPass=vo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){kt(`Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){kt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let a=[];for(let l in s){let c=s[l];delete c.metadata,a.push(c)}return a}if(e){let s=r(t.textures),a=r(t.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Wt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Ni().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Yt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Yt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let r=e.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=e[s].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var un=new z,oh=new z,so=new z,ao=new z,Lo=class{constructor(t=new z,e=new z(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,i,r){oh.copy(t).add(e).multiplyScalar(.5),so.copy(e).sub(t).normalize(),ao.copy(this.origin).sub(oh);let s=t.distanceTo(e)*.5,a=-this.direction.dot(so),l=ao.dot(this.direction),c=-ao.dot(so),h=ao.lengthSq(),u=Math.abs(1-a*a),d,f,p,w;if(u>0)if(d=a*c-l,f=a*l-c,w=s*u,d>=0)if(f>=-w)if(f<=w){let y=1/u;d*=y,f*=y,p=d*(d+a*f+2*l)+f*(a*d+f+2*c)+h}else f=s,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;else f=-s,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;else f<=-w?(d=Math.max(0,-(-a*s+l)),f=d>0?-s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+h):f<=w?(d=0,f=Math.min(Math.max(-s,-c),s),p=f*(f+2*c)+h):(d=Math.max(0,-(a*s+l)),f=d>0?s:Math.min(Math.max(-s,-c),s),p=-d*d+f*(f+2*c)+h);else f=a>0?-s:s,d=Math.max(0,-(a*f+l)),p=-d*d+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(oh).addScaledVector(so,f),p}intersectSphere(t,e){if(t.radius<0)return null;un.subVectors(t.center,this.origin);let i=un.dot(this.direction),r=un.dot(un)-i*i,s=t.radius*t.radius;if(r>s)return null;let a=Math.sqrt(s-r),l=i-a,c=i+a;return c<0?null:l<0?this.at(c,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,r,s,a,l,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,r=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,r=(t.min.x-f.x)*h),u>=0?(s=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(s=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(l=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(l=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||l>r)||((l>i||i!==i)&&(i=l),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,i,r,s){let a=this.origin,l=this.direction,c=l.x,h=l.y,u=l.z,d=t.x-a.x,f=t.y-a.y,p=t.z-a.z,w=e.x-a.x,y=e.y-a.y,_=e.z-a.z,m=i.x-a.x,x=i.y-a.y,P=i.z-a.z,M=Math.abs(c),A=Math.abs(h),T=Math.abs(u),g,E,F,D,U,k,q,N,J,K,Y,at;if(M>=A&&M>=T?(F=c,k=d,J=w,at=m,c>=0?(g=h,E=u,D=f,U=p,q=y,N=_,K=x,Y=P):(g=u,E=h,D=p,U=f,q=_,N=y,K=P,Y=x)):A>=T?(F=h,k=f,J=y,at=x,h>=0?(g=u,E=c,D=p,U=d,q=_,N=w,K=P,Y=m):(g=c,E=u,D=d,U=p,q=w,N=_,K=m,Y=P)):(F=u,k=p,J=_,at=P,u>=0?(g=c,E=h,D=d,U=f,q=w,N=y,K=m,Y=x):(g=h,E=c,D=f,U=d,q=y,N=w,K=x,Y=m)),F===0)return null;let Z=g/F,nt=E/F,st=1/F,Pt=D-Z*k,Xt=U-nt*k,tt=q-Z*J,St=N-nt*J,Rt=K-Z*at,Bt=Y-nt*at,Mt=Rt*St-Bt*tt,Jt=Pt*Bt-Xt*Rt,Ie=tt*Xt-St*Pt;if(r){if(Mt<0||Jt<0||Ie<0)return null}else if((Mt<0||Jt<0||Ie<0)&&(Mt>0||Jt>0||Ie>0))return null;let zt=Mt+Jt+Ie;if(zt===0)return null;let de=st*(Mt*k+Jt*J+Ie*at);return(zt>0?de<0:de>0)?null:this.at(de/zt,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fo=class extends pn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=$o,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vd=new me,Xn=new Lo,oo=new Pn,xd=new z,lo=new z,co=new z,ho=new z,lh=new z,uo=new z,Sd=new z,fo=new z,be=class extends Le{constructor(t=new ji,e=new Fo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let r=e[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){let l=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=s}}}}getVertexPosition(t,e){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(r,t);let l=this.morphTargetInfluences;if(s&&l){uo.set(0,0,0);for(let c=0,h=s.length;c<h;c++){let u=l[c],d=s[c];u!==0&&(lh.fromBufferAttribute(d,t),a?uo.addScaledVector(lh,u):uo.addScaledVector(lh.sub(e),u))}e.add(uo)}return e}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(s),Xn.copy(t.ray).recast(t.near),!(oo.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(oo,xd)===null||Xn.origin.distanceToSquared(xd)>(t.far-t.near)**2))&&(vd.copy(s).invert(),Xn.copy(t.ray).applyMatrix4(vd),!(i.boundingBox!==null&&Xn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,i){let r,s=this.geometry,a=this.material,l=s.index,c=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,f=s.groups,p=s.drawRange;if(l!==null)if(Array.isArray(a))for(let w=0,y=f.length;w<y;w++){let _=f[w],m=a[_.materialIndex],x=Math.max(_.start,p.start),P=Math.min(l.count,Math.min(_.start+_.count,p.start+p.count));for(let M=x,A=P;M<A;M+=3){let T=l.getX(M),g=l.getX(M+1),E=l.getX(M+2);r=po(this,m,t,i,h,u,d,T,g,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let w=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let _=w,m=y;_<m;_+=3){let x=l.getX(_),P=l.getX(_+1),M=l.getX(_+2);r=po(this,a,t,i,h,u,d,x,P,M),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let w=0,y=f.length;w<y;w++){let _=f[w],m=a[_.materialIndex],x=Math.max(_.start,p.start),P=Math.min(c.count,Math.min(_.start+_.count,p.start+p.count));for(let M=x,A=P;M<A;M+=3){let T=M,g=M+1,E=M+2;r=po(this,m,t,i,h,u,d,T,g,E),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=_.materialIndex,e.push(r))}}else{let w=Math.max(0,p.start),y=Math.min(c.count,p.start+p.count);for(let _=w,m=y;_<m;_+=3){let x=_,P=_+1,M=_+2;r=po(this,a,t,i,h,u,d,x,P,M),r&&(r.faceIndex=Math.floor(_/3),e.push(r))}}}};function x_(n,t,e,i,r,s,a,l){let c;if(t.side===$e?c=i.intersectTriangle(a,s,r,!0,l):c=i.intersectTriangle(r,s,a,t.side===Un,l),c===null)return null;fo.copy(l),fo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(fo);return h<e.near||h>e.far?null:{distance:h,point:fo.clone(),object:n}}function po(n,t,e,i,r,s,a,l,c,h){n.getVertexPosition(l,lo),n.getVertexPosition(c,co),n.getVertexPosition(h,ho);let u=x_(n,t,e,i,lo,co,ho,Sd);if(u){let d=new z;Cn.getBarycoord(Sd,lo,co,ho,d),r&&(u.uv=Cn.getInterpolatedAttribute(r,l,c,h,d,new Yt)),s&&(u.uv1=Cn.getInterpolatedAttribute(s,l,c,h,d,new Yt)),a&&(u.normal=Cn.getInterpolatedAttribute(a,l,c,h,d,new z),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:l,b:c,c:h,normal:new z,materialIndex:0};Cn.getNormal(lo,co,ho,f.normal),u.face=f,u.barycoord=d}return u}var Gs=class extends ai{constructor(t=null,e=1,i=1,r,s,a,l,c,h=Ye,u=Ye,d,f){super(null,a,l,c,h,u,r,s,d,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vs=class extends Li{constructor(t,e,i,r=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Mr=new me,Md=new me,_o=[],Ed=new Zi,S_=new me,Cs=new be,Ps=new Pn,Hs=class extends be{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Vs(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,S_)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Zi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mr),Ed.copy(t.boundingBox).applyMatrix4(Mr),this.boundingBox.union(Ed)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Mr),Ps.copy(t.boundingSphere).applyMatrix4(Mr),this.boundingSphere.union(Ps)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=t*s+1;for(let l=0;l<i.length;l++)i[l]=r[a+l]}raycast(t,e){let i=this.matrixWorld,r=this.count;if(Cs.geometry=this.geometry,Cs.material=this.material,Cs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ps.copy(this.boundingSphere),Ps.applyMatrix4(i),t.ray.intersectsSphere(Ps)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Mr),Md.multiplyMatrices(i,Mr),Cs.matrixWorld=Md,Cs.raycast(t,_o);for(let a=0,l=_o.length;a<l;a++){let c=_o[a];c.instanceId=s,c.object=this,e.push(c)}_o.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new Vs(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new Gs(new Float32Array(r*this.count),r,this.count,sl,Ri));let s=this.morphTexture.source.data.data,a=0;for(let h=0;h<i.length;h++)a+=i[h];let l=this.geometry.morphTargetsRelative?1:1-a,c=r*t;return s[c]=l,s.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},qn=new Pn,M_=new Yt(.5,.5),mo=new z,In=class{constructor(t=new Ni,e=new Ni,i=new Ni,r=new Ni,s=new Ni,a=new Ni){this.planes=[t,e,i,r,s,a]}set(t,e,i,r,s,a){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(i),l[3].copy(r),l[4].copy(s),l[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ei,i=!1){let r=this.planes,s=t.elements,a=s[0],l=s[1],c=s[2],h=s[3],u=s[4],d=s[5],f=s[6],p=s[7],w=s[8],y=s[9],_=s[10],m=s[11],x=s[12],P=s[13],M=s[14],A=s[15];if(r[0].setComponents(h-a,p-u,m-w,A-x).normalize(),r[1].setComponents(h+a,p+u,m+w,A+x).normalize(),r[2].setComponents(h+l,p+d,m+y,A+P).normalize(),r[3].setComponents(h-l,p-d,m-y,A-P).normalize(),i)r[4].setComponents(c,f,_,M).normalize(),r[5].setComponents(h-c,p-f,m-_,A-M).normalize();else if(r[4].setComponents(h-c,p-f,m-_,A-M).normalize(),e===Ei)r[5].setComponents(h+c,p+f,m+_,A+M).normalize();else if(e===Ir)r[5].setComponents(c,f,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),qn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),qn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(qn)}intersectsSprite(t){qn.center.set(0,0,0);let e=M_.distanceTo(t.center);return qn.radius=.7071067811865476+e,qn.applyMatrix4(t.matrixWorld),this.intersectsSphere(qn)}intersectsSphere(t){let e=this.planes,i=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let r=e[i];if(mo.x=r.normal.x>0?t.max.x:t.min.x,mo.y=r.normal.y>0?t.max.y:t.min.y,mo.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Td=new me,Uo=class n{constructor(){this.coordinateSystem=Ei,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let r=0;r<e.length;r++){let s=e[r];Td.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new In),i[r].setFromProjectionMatrix(Td,s.coordinateSystem,s.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let r=0;r<t._count;r++)e[r]===void 0&&(e[r]=new In),e[r].copy(i[r]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Ws=class extends ai{constructor(t=[],e=er,i,r,s,a,l,c,h,u){super(t,e,i,r,s,a,l,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Dn=class extends ai{constructor(t,e,i,r,s,a,l,c,h){super(t,e,i,r,s,a,l,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _n=class extends ai{constructor(t,e,i=Fi,r,s,a,l=Ye,c=Ye,h,u=fn,d=1){if(u!==fn&&u!==gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:t,height:e,depth:d};super(f,r,s,a,l,c,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Nr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Xs=class extends _n{constructor(t,e=Fi,i=er,r,s,a=Ye,l=Ye,c,h=fn){let u={width:t,height:t,depth:1},d=[u,u,u,u,u,u];super(t,t,e,i,r,s,a,l,c,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},qs=class extends ai{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ki=class n extends ji{constructor(t=1,e=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};let l=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);let c=[],h=[],u=[],d=[],f=0,p=0;w("z","y","x",-1,-1,i,e,t,a,s,0),w("z","y","x",1,-1,i,e,-t,a,s,1),w("x","z","y",1,1,t,i,e,r,a,2),w("x","z","y",1,-1,t,i,-e,r,a,3),w("x","y","z",1,-1,t,e,i,r,s,4),w("x","y","z",-1,-1,t,e,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new qe(h,3)),this.setAttribute("normal",new qe(u,3)),this.setAttribute("uv",new qe(d,2));function w(y,_,m,x,P,M,A,T,g,E,F){let D=M/g,U=A/E,k=M/2,q=A/2,N=T/2,J=g+1,K=E+1,Y=0,at=0,Z=new z;for(let nt=0;nt<K;nt++){let st=nt*U-q;for(let Pt=0;Pt<J;Pt++){let Xt=Pt*D-k;Z[y]=Xt*x,Z[_]=st*P,Z[m]=N,h.push(Z.x,Z.y,Z.z),Z[y]=0,Z[_]=0,Z[m]=T>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(Pt/g),d.push(1-nt/E),Y+=1}}for(let nt=0;nt<E;nt++)for(let st=0;st<g;st++){let Pt=f+st+J*nt,Xt=f+st+J*(nt+1),tt=f+(st+1)+J*(nt+1),St=f+(st+1)+J*nt;c.push(Pt,Xt,St),c.push(Xt,tt,St),at+=6}l.addGroup(p,at,F),p+=at,f+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Ys=class n extends ji{constructor(t=1,e=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:r},e=Math.max(3,e);let s=[],a=[],l=[],c=[],h=new z,u=new Yt;a.push(0,0,0),l.push(0,0,1),c.push(.5,.5);for(let d=0,f=3;d<=e;d++,f+=3){let p=i+d/e*r;h.x=t*Math.cos(p),h.y=t*Math.sin(p),a.push(h.x,h.y,h.z),l.push(0,0,1),u.x=(a[f]/t+1)/2,u.y=(a[f+1]/t+1)/2,c.push(u.x,u.y)}for(let d=1;d<=e;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("normal",new qe(l,3)),this.setAttribute("uv",new qe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}};var Js=class n extends ji{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,i=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:r},e=Math.floor(e),r=ie(r,0,Math.PI*2);let s=[],a=[],l=[],c=[],h=[],u=1/e,d=new z,f=new Yt,p=new z,w=new z,y=new z,_=0,m=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:_=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-_,p.z=m*0,y.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:y.normalize(),c.push(y.x,y.y,y.z);break;default:_=t[x+1].x-t[x].x,m=t[x+1].y-t[x].y,p.x=m*1,p.y=-_,p.z=m*0,w.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),c.push(p.x,p.y,p.z),y.copy(w)}for(let x=0;x<=e;x++){let P=i+x*u*r,M=Math.sin(P),A=Math.cos(P);for(let T=0;T<=t.length-1;T++){d.x=t[T].x*M,d.y=t[T].y,d.z=t[T].x*A,a.push(d.x,d.y,d.z),f.x=x/e,f.y=T/(t.length-1),l.push(f.x,f.y);let g=c[3*T+0]*M,E=c[3*T+1],F=c[3*T+0]*A;h.push(g,E,F)}}for(let x=0;x<e;x++)for(let P=0;P<t.length-1;P++){let M=P+x*t.length,A=M,T=M+t.length,g=M+t.length+1,E=M+1;s.push(A,T,E),s.push(g,E,T)}this.setIndex(s),this.setAttribute("position",new qe(a,3)),this.setAttribute("uv",new qe(l,2)),this.setAttribute("normal",new qe(h,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var jn=class n extends ji{constructor(t=1,e=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:r};let s=t/2,a=e/2,l=Math.floor(i),c=Math.floor(r),h=l+1,u=c+1,d=t/l,f=e/c,p=[],w=[],y=[],_=[];for(let m=0;m<u;m++){let x=m*f-a;for(let P=0;P<h;P++){let M=P*d-s;w.push(M,-x,0),y.push(0,0,1),_.push(P/l),_.push(1-m/c)}}for(let m=0;m<c;m++)for(let x=0;x<l;x++){let P=x+h*m,M=x+h*(m+1),A=x+1+h*(m+1),T=x+1+h*m;p.push(P,M,T),p.push(M,A,T)}this.setIndex(p),this.setAttribute("position",new qe(w,3)),this.setAttribute("normal",new qe(y,3)),this.setAttribute("uv",new qe(_,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function nr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let r=n[e][i];if(Rd(r))r.isRenderTargetTexture?(kt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=r.clone();else if(Array.isArray(r))if(Rd(r[0])){let s=[];for(let a=0,l=r.length;a<l;a++)s[a]=r[a].clone();t[e][i]=s}else t[e][i]=r.slice();else t[e][i]=r}}return t}function ni(n){let t={};for(let e=0;e<n.length;e++){let i=nr(n[e]);for(let r in i)t[r]=i[r]}return t}function Rd(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function E_(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Wh(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ae.workingColorSpace}var yf={clone:nr,merge:ni},T_=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,R_=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$i=class extends pn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=T_,this.fragmentShader=R_,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=nr(t.uniforms),this.uniformsGroups=E_(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let a=this.uniforms[r].value;a&&a.isTexture?e.uniforms[r]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[r]={type:"m4",value:a.toArray()}:e.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let r=t.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=e[r.value]||null;break;case"c":this.uniforms[i].value=new Wt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Yt().fromArray(r.value);break;case"v3":this.uniforms[i].value=new z().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Me().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(r.value);break;case"m4":this.uniforms[i].value=new me().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Bo=class extends $i{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Qi=class extends pn{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Wt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Fr=class extends Qi{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Yt(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return ie(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Wt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Wt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Wt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){Jn('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Zs=class extends pn{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Wt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ua,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ji,this.combine=$o,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Oo=class extends pn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},zo=class extends pn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Er(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function go(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Nn=class{constructor(t,e,i,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,r=e[i],s=e[i-1];i:{t:{let a;e:{n:if(!(t<r)){for(let l=i+2;;){if(r===void 0){if(t<s)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===l)break;if(s=r,r=e[++i],t<r)break t}a=e.length;break e}if(!(t>=s)){let l=e[1];t<l&&(i=2,s=l);for(let c=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(r=s,s=e[--i-1],t>=s)break t}a=i,i=0;break e}break i}for(;i<a;){let l=i+a>>>1;t<e[l]?a=l:i=l+1}if(r=e[i],s=e[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=t*r;for(let a=0;a!==r;++a)e[a]=i[s+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ko=class extends Nn{constructor(t,e,i,r){super(t,e,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:uh,endingEnd:uh}}intervalChanged_(t,e,i){let r=this.parameterPositions,s=t-2,a=t+1,l=r[s],c=r[a];if(l===void 0)switch(this.getSettings_().endingStart){case dh:s=t,l=2*e-i;break;case fh:s=r.length-2,l=e+r[s]-r[s+1];break;default:s=t,l=i}if(c===void 0)switch(this.getSettings_().endingEnd){case dh:a=t,c=2*i-e;break;case fh:a=1,c=i+r[1]-r[0];break;default:a=t-1,c=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-l),this._weightNext=h/(c-i),this._offsetPrev=s*u,this._offsetNext=a*u}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,p=this._weightNext,w=(i-e)/(r-e),y=w*w,_=y*w,m=-f*_+2*f*y-f*w,x=(1+f)*_+(-1.5-2*f)*y+(-.5+f)*w+1,P=(-1-p)*_+(1.5+p)*y+.5*w,M=p*_-p*y;for(let A=0;A!==l;++A)s[A]=m*a[u+A]+x*a[h+A]+P*a[c+A]+M*a[d+A];return s}},Go=class extends Nn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=(i-e)/(r-e),d=1-u;for(let f=0;f!==l;++f)s[f]=a[h+f]*d+a[c+f]*u;return s}},Vo=class extends Nn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Ho=class extends Nn{interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=t*l,h=c-l,u=this.inTangents,d=this.outTangents;if(!u||!d){let w=(i-e)/(r-e),y=1-w;for(let _=0;_!==l;++_)s[_]=a[h+_]*y+a[c+_]*w;return s}let f=l*2,p=t-1;for(let w=0;w!==l;++w){let y=a[h+w],_=a[c+w],m=p*f+w*2,x=d[m],P=d[m+1],M=t*f+w*2,A=u[M],T=u[M+1],g=C_(i,e,x,A,r);s[w]=vf(g,y,P,T,_)}return s}};function vf(n,t,e,i,r){let s=1-n;return s*s*s*t+3*s*s*n*e+3*s*n*n*i+n*n*n*r}function A_(n,t,e,i,r){let s=1-n;return 3*s*s*(e-t)+6*s*n*(i-e)+3*n*n*(r-i)}function C_(n,t,e,i,r){let s=(n-t)/(r-t);for(let a=0;a<8;a++){let l=vf(s,t,e,i,r)-n;if(Math.abs(l)<1e-10)break;let c=A_(s,t,e,i,r);if(Math.abs(c)<1e-10)break;s=Math.max(0,Math.min(1,s-l/c))}return s}var gi=class{constructor(t,e,i,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Er(e,this.TimeBufferType),this.values=Er(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Er(t.times,Array),values:Er(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(i.interpolation=r),go(t.settings)&&(i.settings={inTangents:Er(t.settings.inTangents,Array),outTangents:Er(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Ho(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Is:e=this.InterpolantFactoryMethodDiscrete;break;case Po:e=this.InterpolantFactoryMethodLinear;break;case yo:e=this.InterpolantFactoryMethodSmooth;break;case hh:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return kt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Is;case this.InterpolantFactoryMethodLinear:return Po;case this.InterpolantFactoryMethodSmooth:return yo;case this.InterpolantFactoryMethodBezier:return hh}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]+=t;go(this.settings)&&(Ad(this.settings.inTangents,t),Ad(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,r=e.length;i!==r;++i)e[i]*=t;go(this.settings)&&(Cd(this.settings.inTangents,t),Cd(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,r=i.length,s=0,a=r-1;for(;s!==r&&i[s]<t;)++s;for(;a!==-1&&i[a]>e;)--a;if(++a,s!==0||a!==r){s>=a&&(a=Math.max(a,1),s=a-1);let l=this.getValueSize();this.times=i.slice(s,a),this.values=this.values.slice(s*l,a*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Gt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,r=this.values,s=i.length;s===0&&(Gt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let l=0;l!==s;l++){let c=i[l];if(typeof c=="number"&&isNaN(c)){Gt("KeyframeTrack: Time is not a valid number.",this,l,c),t=!1;break}if(a!==null&&a>c){Gt("KeyframeTrack: Out of order keys.",this,l,c,a),t=!1;break}a=c}if(r!==void 0&&i_(r))for(let l=0,c=r.length;l!==c;++l){let h=r[l];if(isNaN(h)){Gt("KeyframeTrack: Value is not a valid number.",this,l,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===yo,s=t.length-1,a=1;for(let l=1;l<s;++l){let c=!1,h=t[l],u=t[l+1];if(h!==u&&(l!==1||h!==t[0]))if(r)c=!0;else{let d=l*i,f=d-i,p=d+i;for(let w=0;w!==i;++w){let y=e[d+w];if(y!==e[f+w]||y!==e[p+w]){c=!0;break}}}if(c){if(l!==a){t[a]=t[l];let d=l*i,f=a*i;for(let p=0;p!==i;++p)e[f+p]=e[d+p]}++a}}if(s>0){t[a]=t[s];for(let l=s*i,c=a*i,h=0;h!==i;++h)e[c+h]=e[l+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,r=new i(this.name,t,e);return r.createInterpolant=this.createInterpolant,go(this.settings)&&(r.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),r}};function Ad(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Cd(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}gi.prototype.ValueTypeName="";gi.prototype.TimeBufferType=Float32Array;gi.prototype.ValueBufferType=Float32Array;gi.prototype.DefaultInterpolation=Po;var Ln=class extends gi{constructor(t,e,i){super(t,e,i)}};Ln.prototype.ValueTypeName="bool";Ln.prototype.ValueBufferType=Array;Ln.prototype.DefaultInterpolation=Is;Ln.prototype.InterpolantFactoryMethodLinear=void 0;Ln.prototype.InterpolantFactoryMethodSmooth=void 0;var Wo=class extends gi{constructor(t,e,i,r){super(t,e,i,r)}};Wo.prototype.ValueTypeName="color";var Xo=class extends gi{constructor(t,e,i,r){super(t,e,i,r)}};Xo.prototype.ValueTypeName="number";var qo=class extends Nn{constructor(t,e,i,r){super(t,e,i,r)}interpolate_(t,e,i,r){let s=this.resultBuffer,a=this.sampleValues,l=this.valueSize,c=(i-e)/(r-e),h=t*l;for(let u=h+l;h!==u;h+=4)Ti.slerpFlat(s,0,a,h-l,a,h,c);return s}},js=class extends gi{constructor(t,e,i,r){super(t,e,i,r)}InterpolantFactoryMethodLinear(t){return new qo(this.times,this.values,this.getValueSize(),t)}};js.prototype.ValueTypeName="quaternion";js.prototype.InterpolantFactoryMethodSmooth=void 0;var Fn=class extends gi{constructor(t,e,i){super(t,e,i)}};Fn.prototype.ValueTypeName="string";Fn.prototype.ValueBufferType=Array;Fn.prototype.DefaultInterpolation=Is;Fn.prototype.InterpolantFactoryMethodLinear=void 0;Fn.prototype.InterpolantFactoryMethodSmooth=void 0;var Yo=class extends gi{constructor(t,e,i,r){super(t,e,i,r)}};Yo.prototype.ValueTypeName="vector";var Jo=class{constructor(t,e,i){let r=this,s=!1,a=0,l=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(u){l++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,l),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,l),a===l&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return u=u.normalize("NFC"),c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let p=h[d],w=h[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return w}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new Jo,Zo=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(r,s){i.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Zo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Kn=class extends Le{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Wt(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ks=class extends Kn{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Wt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ch=new me,Pd=new z,Id=new z,Ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=ui,this.map=null,this.mapPass=null,this.matrix=new me,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new In,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Me(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pd.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pd),Id.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Id),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,r){ch.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ch,t.coordinateSystem,t.reversedDepth);let s=this._frameExtents,a=r?r.z/s.x:1,l=r?r.w/s.y:1,c=r?r.x/s.x:0,h=r?r.y/s.y:0;t.coordinateSystem===Ir||t.reversedDepth?e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+c,0,.5*l,0,.5*l+h,0,0,.5,.5,0,0,0,1),e.multiply(ch)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},wo=new z,bo=new Ti,Xi=new z,$s=class extends Le{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new me,this.projectionMatrix=new me,this.projectionMatrixInverse=new me,this.coordinateSystem=Ei,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(wo,bo,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,bo,Xi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){super.updateWorldMatrix(t,e,i),this.matrixWorld.decompose(wo,bo,Xi),Xi.x===1&&Xi.y===1&&Xi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(wo,bo,Xi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},An=new z,Dd=new Yt,Nd=new Yt,Ke=class extends $s{constructor(t=50,e=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fs*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fs*2*Math.atan(Math.tan(Vc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){An.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(An.x,An.y).multiplyScalar(-t/An.z),An.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(An.x,An.y).multiplyScalar(-t/An.z)}getViewSize(t,e){return this.getViewBounds(t,Dd,Nd),e.subVectors(Nd,Dd)}setViewOffset(t,e,i,r,s,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vc*.5*this.fov)/this.zoom,i=2*e,r=this.aspect*i,s=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/c,e-=a.offsetY*i/h,r*=a.width/c,i*=a.height/h}let l=this.filmOffset;l!==0&&(s+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ph=class extends Ur{constructor(){super(new Ke(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(t){let e=this.camera,i=Fs*2*t.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,s=t.distance||e.far;(i!==e.fov||r!==e.aspect||s!==e.far)&&(e.fov=i,e.aspect=r,e.far=s,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this.aspect=t.aspect,this}toJSON(){let t=super.toJSON();return t.focus=this.focus,t.aspect=this.aspect,t}},Qs=class extends Kn{constructor(t,e,i=0,r=Math.PI/3,s=0,a=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.distance=i,this.angle=r,this.penumbra=s,this.decay=a,this.map=null,this.shadow=new ph}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.map=t.map,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.angle=this.angle,e.object.decay=this.decay,e.object.penumbra=this.penumbra,e.object.target=this.target.uuid,this.map&&this.map.isTexture&&(e.object.map=this.map.toJSON(t).uuid),e.object.shadow=this.shadow.toJSON(),e}},_h=class extends Ur{constructor(){super(new Ke(90,1,.5,500)),this.isPointLightShadow=!0}},ta=class extends Kn{constructor(t,e,i=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new _h}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},ea=class extends $s{constructor(t=-1,e=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-t,a=i+t,l=r+e,c=r-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,l-=u*this.view.offsetY,c=l-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,l,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mh=class extends Ur{constructor(){super(new ea(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ia=class extends Kn{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Le.DEFAULT_UP),this.updateMatrix(),this.target=new Le,this.shadow=new mh}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var Tr=-90,Rr=1,Br=class extends Le{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Ke(Tr,Rr,t,e);r.layers=this.layers,this.add(r);let s=new Ke(Tr,Rr,t,e);s.layers=this.layers,this.add(s);let a=new Ke(Tr,Rr,t,e);a.layers=this.layers,this.add(a);let l=new Ke(Tr,Rr,t,e);l.layers=this.layers,this.add(l);let c=new Ke(Tr,Rr,t,e);c.layers=this.layers,this.add(c);let h=new Ke(Tr,Rr,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,r,s,a,l,c]=e;for(let h of e)this.remove(h);if(t===Ei)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Ir)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,a,l,c,h,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),w=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;t.isWebGLRenderer===!0?_=t.state.buffers.depth.getReversed():_=t.reversedDepthBuffer,t.setRenderTarget(i,0,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,s),t.setRenderTarget(i,1,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,3,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),t.setRenderTarget(i,4,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,r),_&&t.autoClear===!1&&t.clearDepth(),t.render(e,u),t.setRenderTarget(d,f,p),t.xr.enabled=w,i.texture.needsPMREMUpdate=!0}},jo=class extends Ke{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Xh="\\[\\]\\.:\\/",P_=new RegExp("["+Xh+"]","g"),qh="[^"+Xh+"]",I_="[^"+Xh.replace("\\.","")+"]",D_=/((?:WC+[\/:])*)/.source.replace("WC",qh),N_=/(WCOD+)?/.source.replace("WCOD",I_),L_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qh),F_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qh),U_=new RegExp("^"+D_+N_+L_+F_+"$"),B_=["material","materials","bones","map"],gh=class{constructor(t,e,i){let r=i||we.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},we=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(P_,"")}static parseTrackName(t){let e=U_.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);B_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(s){for(let a=0;a<s.length;a++){let l=s[a];if(l.name===e||l.uuid===e)return l;let c=i(l.children);if(c)return c}return null},r=i(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)t[e++]=i[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){kt("PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Gt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Gt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Gt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Gt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Gt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){Gt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[r];if(a===void 0){let h=e.nodeName;Gt("PropertyBinding: Trying to update property for track: "+h+"."+r+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Gt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=s}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=r;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};we.Composite=gh;we.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};we.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};we.prototype.GetterByBindingType=[we.prototype._getValue_direct,we.prototype._getValue_array,we.prototype._getValue_arrayElement,we.prototype._getValue_toArray];we.prototype.SetterByBindingTypeAndVersioning=[[we.prototype._setValue_direct,we.prototype._setValue_direct_setNeedsUpdate,we.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[we.prototype._setValue_array,we.prototype._setValue_array_setNeedsUpdate,we.prototype._setValue_array_setMatrixWorldNeedsUpdate],[we.prototype._setValue_arrayElement,we.prototype._setValue_arrayElement_setNeedsUpdate,we.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[we.prototype._setValue_fromArray,we.prototype._setValue_fromArray_setNeedsUpdate,we.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qb=new Float32Array(1);var $h=class $h{constructor(t,e,i,r){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,r){let s=this.elements;return s[0]=t,s[2]=e,s[1]=i,s[3]=r,this}};$h.prototype.isMatrix2=!0;var wh=$h;function Yh(n,t,e,i){let r=O_(i);switch(e){case Uh:return n*t;case sl:return n*t/r.components*r.byteLength;case al:return n*t/r.components*r.byteLength;case Bn:return n*t*2/r.components*r.byteLength;case ol:return n*t*2/r.components*r.byteLength;case Bh:return n*t*3/r.components*r.byteLength;case Bi:return n*t*4/r.components*r.byteLength;case ll:return n*t*4/r.components*r.byteLength;case sa:case aa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case oa:case la:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hl:case dl:return Math.max(n,16)*Math.max(t,8)/4;case cl:case ul:return Math.max(n,8)*Math.max(t,8)/2;case fl:case pl:case ml:case gl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _l:case ca:case wl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case bl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case yl:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case vl:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case xl:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Sl:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ml:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case El:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Tl:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Rl:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Al:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Cl:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Pl:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Il:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Dl:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Nl:case Ll:case Fl:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Ul:case Bl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case ha:case Ol:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function O_(n){switch(n){case ui:case Dh:return{byteLength:1,components:1};case Gr:case Nh:case Ui:return{byteLength:2,components:1};case nl:case rl:return{byteLength:2,components:4};case Fi:case il:case Ri:return{byteLength:4,components:1};case Lh:case Fh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"187"}}));typeof window<"u"&&(window.__THREE__?kt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="187");function Wf(){let n=null,t=!1,e=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),e(s,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(r),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){n=s}}}function k_(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)l.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort((p,w)=>p.start-w.start);let f=0;for(let p=1;p<d.length;p++){let w=d[f],y=d[p];y.start<=w.start+w.count+1?w.count=Math.max(w.count,y.start+y.count-w.start):(++f,d[f]=y)}d.length=f+1;for(let p=0,w=d.length;p<w;p++){let y=d[p];n.bufferSubData(h,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function s(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function a(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:s,update:a}}var G_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,V_=`#ifdef USE_ALPHAHASH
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
#endif`,H_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,W_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,X_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,q_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Y_=`#ifdef USE_AOMAP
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
#endif`,J_=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Z_=`#ifdef USE_BATCHING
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
#endif`,j_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,K_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Q_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,tm=`#ifdef USE_IRIDESCENCE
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
#endif`,em=`#ifdef USE_BUMPMAP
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
#endif`,im=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,nm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,am=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,om=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,hm=`#define PI 3.141592653589793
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
} // validated`,um=`vec3 transformedNormal = objectNormal;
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
#endif`,dm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_m=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mm="gl_FragColor = linearToOutputTexel( gl_FragColor );",gm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wm=`#ifdef USE_ENVMAP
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
#endif`,bm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,ym=`#ifdef USE_ENVMAP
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
#endif`,vm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,xm=`#ifdef USE_ENVMAP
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
#endif`,Sm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mm=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Em=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Tm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Rm=`#ifdef USE_GRADIENTMAP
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
}`,Am=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Cm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Pm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Im=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Dm=`#ifdef USE_ENVMAP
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
#endif`,Nm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Lm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Fm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Um=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Bm=`PhysicalMaterial material;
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
#endif`,Om=`uniform sampler2D dfgLUT;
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
}`,zm=`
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
#endif`,km=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gm=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Vm=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,Hm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wm=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qm=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ym=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Jm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Zm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,jm=`#if defined( USE_POINTS_UV )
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
#endif`,Km=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Qm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,tg=`#if defined( USE_MORPHCOLORS )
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
#endif`,eg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ig=`#ifdef USE_MORPHTARGETS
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
#endif`,ng=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ag=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,og=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,cg=`#ifdef USE_NORMALMAP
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
#endif`,hg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ug=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,dg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,pg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_g=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,mg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,gg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,wg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,bg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,vg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Eg=`float getShadowMask() {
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
}`,Tg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Rg=`#ifdef USE_SKINNING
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
#endif`,Ag=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Cg=`#ifdef USE_SKINNING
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
#endif`,Pg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ig=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Dg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ng=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Lg=`#ifdef USE_TRANSMISSION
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
#endif`,Fg=`#ifdef USE_TRANSMISSION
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
#endif`,Ug=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Og=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,kg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gg=`uniform sampler2D t2D;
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
}`,Vg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hg=`uniform float backgroundBlurriness;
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
}`,Wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Xg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qg=`#include <common>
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
}`,Yg=`#if DEPTH_PACKING == 3200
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
}`,Jg=`#define DISTANCE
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
}`,Zg=`#define DISTANCE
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
}`,jg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Kg=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$g=`uniform float scale;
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
}`,Qg=`uniform vec3 diffuse;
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
}`,tw=`#include <common>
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
}`,ew=`uniform vec3 diffuse;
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
}`,iw=`#define LAMBERT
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
}`,nw=`#define LAMBERT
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
}`,rw=`#define MATCAP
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
}`,sw=`#define MATCAP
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
}`,aw=`#define NORMAL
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
}`,ow=`#define NORMAL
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
}`,lw=`#define PHONG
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
}`,cw=`#define PHONG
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
}`,hw=`#define STANDARD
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
}`,uw=`#define STANDARD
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
}`,dw=`#define TOON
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
}`,fw=`#define TOON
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
}`,pw=`uniform float size;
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
}`,_w=`uniform vec3 diffuse;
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
}`,mw=`#include <common>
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
}`,gw=`uniform vec3 color;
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
}`,ww=`uniform float rotation;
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
}`,bw=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:G_,alphahash_pars_fragment:V_,alphamap_fragment:H_,alphamap_pars_fragment:W_,alphatest_fragment:X_,alphatest_pars_fragment:q_,aomap_fragment:Y_,aomap_pars_fragment:J_,batching_pars_vertex:Z_,batching_vertex:j_,begin_vertex:K_,beginnormal_vertex:$_,bsdfs:Q_,iridescence_fragment:tm,bumpmap_pars_fragment:em,clipping_planes_fragment:im,clipping_planes_pars_fragment:nm,clipping_planes_pars_vertex:rm,clipping_planes_vertex:sm,color_fragment:am,color_pars_fragment:om,color_pars_vertex:lm,color_vertex:cm,common:hm,defaultnormal_vertex:um,displacementmap_pars_vertex:dm,displacementmap_vertex:fm,emissivemap_fragment:pm,emissivemap_pars_fragment:_m,colorspace_fragment:mm,colorspace_pars_fragment:gm,envmap_fragment:wm,envmap_common_pars_fragment:bm,envmap_pars_fragment:ym,envmap_pars_vertex:vm,envmap_physical_pars_fragment:Dm,envmap_vertex:xm,fog_vertex:Sm,fog_pars_vertex:Mm,fog_fragment:Em,fog_pars_fragment:Tm,gradientmap_pars_fragment:Rm,lightmap_pars_fragment:Am,lights_lambert_fragment:Cm,lights_lambert_pars_fragment:Pm,lights_pars_begin:Im,lights_toon_fragment:Nm,lights_toon_pars_fragment:Lm,lights_phong_fragment:Fm,lights_phong_pars_fragment:Um,lights_physical_fragment:Bm,lights_physical_pars_fragment:Om,lights_fragment_begin:zm,lights_fragment_maps:km,lights_fragment_end:Gm,lightprobes_pars_fragment:Vm,logdepthbuf_fragment:Hm,logdepthbuf_pars_fragment:Wm,logdepthbuf_pars_vertex:Xm,logdepthbuf_vertex:qm,map_fragment:Ym,map_pars_fragment:Jm,map_particle_fragment:Zm,map_particle_pars_fragment:jm,metalnessmap_fragment:Km,metalnessmap_pars_fragment:$m,morphinstance_vertex:Qm,morphcolor_vertex:tg,morphnormal_vertex:eg,morphtarget_pars_vertex:ig,morphtarget_vertex:ng,normal_fragment_begin:rg,normal_fragment_maps:sg,normal_pars_fragment:ag,normal_pars_vertex:og,normal_vertex:lg,normalmap_pars_fragment:cg,clearcoat_normal_fragment_begin:hg,clearcoat_normal_fragment_maps:ug,clearcoat_pars_fragment:dg,iridescence_pars_fragment:fg,opaque_fragment:pg,packing:_g,premultiplied_alpha_fragment:mg,project_vertex:gg,dithering_fragment:wg,dithering_pars_fragment:bg,roughnessmap_fragment:yg,roughnessmap_pars_fragment:vg,shadowmap_pars_fragment:xg,shadowmap_pars_vertex:Sg,shadowmap_vertex:Mg,shadowmask_pars_fragment:Eg,skinbase_vertex:Tg,skinning_pars_vertex:Rg,skinning_vertex:Ag,skinnormal_vertex:Cg,specularmap_fragment:Pg,specularmap_pars_fragment:Ig,tonemapping_fragment:Dg,tonemapping_pars_fragment:Ng,transmission_fragment:Lg,transmission_pars_fragment:Fg,uv_pars_fragment:Ug,uv_pars_vertex:Bg,uv_vertex:Og,worldpos_vertex:zg,background_vert:kg,background_frag:Gg,backgroundCube_vert:Vg,backgroundCube_frag:Hg,cube_vert:Wg,cube_frag:Xg,depth_vert:qg,depth_frag:Yg,distance_vert:Jg,distance_frag:Zg,equirect_vert:jg,equirect_frag:Kg,linedashed_vert:$g,linedashed_frag:Qg,meshbasic_vert:tw,meshbasic_frag:ew,meshlambert_vert:iw,meshlambert_frag:nw,meshmatcap_vert:rw,meshmatcap_frag:sw,meshnormal_vert:aw,meshnormal_frag:ow,meshphong_vert:lw,meshphong_frag:cw,meshphysical_vert:hw,meshphysical_frag:uw,meshtoon_vert:dw,meshtoon_frag:fw,points_vert:pw,points_frag:_w,shadow_vert:mw,shadow_frag:gw,sprite_vert:ww,sprite_frag:bw},xt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},rn={basic:{uniforms:ni([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:ni([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},envMapIntensity:{value:1}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:ni([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:ni([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:ni([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:ni([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:ni([xt.points,xt.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:ni([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:ni([xt.common,xt.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:ni([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:ni([xt.sprite,xt.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distance:{uniforms:ni([xt.common,xt.displacementmap,{referencePosition:{value:new z},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distance_vert,fragmentShader:$t.distance_frag},shadow:{uniforms:ni([xt.lights,xt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};rn.physical={uniforms:ni([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var zl={r:0,b:0,g:0},yw=new me,Xf=new Vt;Xf.set(-1,0,0,0,1,0,0,0,1);function vw(n,t,e,i,r,s){let a=new Wt(0),l=r===!0?0:1,c,h,u=null,d=0,f=null;function p(x){let P=x.isScene===!0?x.background:null;if(P&&P.isTexture){let M=x.backgroundBlurriness>0;P=t.get(P,M)}return P}function w(x){let P=!1,M=p(x);M===null?_(a,l):M&&M.isColor&&(_(M,1),P=!0);let A=n.xr.getEnvironmentBlendMode();A==="additive"?e.buffers.color.setClear(0,0,0,1,s):A==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,s),(n.autoClear||P)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(x,P){let M=p(P);M&&M.isCubeTexture?(h===void 0&&(h=new be(new Ki(1,1,1),new $i({name:"BackgroundCubeMaterial",uniforms:nr(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:$e,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,T,g){this.matrixWorld.copyPosition(g.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=M,h.material.uniforms.backgroundBlurriness.value=P.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yw.makeRotationFromEuler(P.backgroundRotation)).transpose(),M.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Xf),h.material.toneMapped=ae.getTransfer(M.colorSpace)!==he,(u!==M||d!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new be(new jn(2,2),new $i({name:"BackgroundMaterial",uniforms:nr(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=P.backgroundIntensity,c.material.toneMapped=ae.getTransfer(M.colorSpace)!==he,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(u!==M||d!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,u=M,d=M.version,f=n.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function _(x,P){x.getRGB(zl,Wh(n)),e.buffers.color.setClear(zl.r,zl.g,zl.b,P,s)}function m(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(x,P=1){a.set(x),l=P,_(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,_(a,l)},render:w,addToRenderList:y,dispose:m}}function xw(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,a=!1;function l(U,k,q,N,J){let K=!1,Y=d(U,N,q,k);s!==Y&&(s=Y,h(s.object)),K=p(U,N,q,J),K&&w(U,N,q,J),J!==null&&t.update(J,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,M(U,k,q,N),J!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(J).buffer))}function c(){return n.createVertexArray()}function h(U){return n.bindVertexArray(U)}function u(U){return n.deleteVertexArray(U)}function d(U,k,q,N){let J=N.wireframe===!0,K=i[k.id];K===void 0&&(K={},i[k.id]=K);let Y=U.isInstancedMesh===!0?U.id:0,at=K[Y];at===void 0&&(at={},K[Y]=at);let Z=at[q.id];Z===void 0&&(Z={},at[q.id]=Z);let nt=Z[J];return nt===void 0&&(nt=f(c()),Z[J]=nt),nt}function f(U){let k=[],q=[],N=[];for(let J=0;J<e;J++)k[J]=0,q[J]=0,N[J]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:q,attributeDivisors:N,object:U,attributes:{},index:null}}function p(U,k,q,N){let J=s.attributes,K=k.attributes,Y=0,at=q.getAttributes();for(let Z in at)if(at[Z].location>=0){let st=J[Z],Pt=K[Z];if(Pt===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(Pt=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(Pt=U.instanceColor)),st===void 0||st.attribute!==Pt||Pt&&st.data!==Pt.data)return!0;Y++}return s.attributesNum!==Y||s.index!==N}function w(U,k,q,N){let J={},K=k.attributes,Y=0,at=q.getAttributes();for(let Z in at)if(at[Z].location>=0){let st=K[Z];st===void 0&&(Z==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),Z==="instanceColor"&&U.instanceColor&&(st=U.instanceColor));let Pt={};Pt.attribute=st,st&&st.data&&(Pt.data=st.data),J[Z]=Pt,Y++}s.attributes=J,s.attributesNum=Y,s.index=N}function y(){let U=s.newAttributes;for(let k=0,q=U.length;k<q;k++)U[k]=0}function _(U){m(U,0)}function m(U,k){let q=s.newAttributes,N=s.enabledAttributes,J=s.attributeDivisors;q[U]=1,N[U]===0&&(n.enableVertexAttribArray(U),N[U]=1),J[U]!==k&&(n.vertexAttribDivisor(U,k),J[U]=k)}function x(){let U=s.newAttributes,k=s.enabledAttributes;for(let q=0,N=k.length;q<N;q++)k[q]!==U[q]&&(n.disableVertexAttribArray(q),k[q]=0)}function P(U,k,q,N,J,K,Y){Y===!0?n.vertexAttribIPointer(U,k,q,J,K):n.vertexAttribPointer(U,k,q,N,J,K)}function M(U,k,q,N){y();let J=N.attributes,K=q.getAttributes(),Y=k.defaultAttributeValues;for(let at in K){let Z=K[at];if(Z.location>=0){let nt=J[at];if(nt===void 0&&(at==="instanceMatrix"&&U.instanceMatrix&&(nt=U.instanceMatrix),at==="instanceColor"&&U.instanceColor&&(nt=U.instanceColor)),nt!==void 0){let st=nt.normalized,Pt=nt.itemSize,Xt=t.get(nt);if(Xt===void 0)continue;let tt=Xt.buffer,St=Xt.type,Rt=Xt.bytesPerElement,Bt=St===n.INT||St===n.UNSIGNED_INT||nt.gpuType===il;if(nt.isInterleavedBufferAttribute){let Mt=nt.data,Jt=Mt.isInterleavedBuffer===!0?Mt.stride:Mt.itemSize,Ie=nt.offset;if(Mt.isInstancedInterleavedBuffer||Mt.isInstancedBufferAttribute){for(let zt=0;zt<Z.locationSize;zt++)m(Z.location+zt,Mt.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let zt=0;zt<Z.locationSize;zt++)_(Z.location+zt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let zt=0;zt<Z.locationSize;zt++)P(Z.location+zt,Pt/Z.locationSize,St,st,Jt*Rt,(Ie+Pt/Z.locationSize*zt)*Rt,Bt)}else{if(nt.isInstancedBufferAttribute){for(let Mt=0;Mt<Z.locationSize;Mt++)m(Z.location+Mt,nt.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let Mt=0;Mt<Z.locationSize;Mt++)_(Z.location+Mt);n.bindBuffer(n.ARRAY_BUFFER,tt);for(let Mt=0;Mt<Z.locationSize;Mt++)P(Z.location+Mt,Pt/Z.locationSize,St,st,Pt*Rt,Pt/Z.locationSize*Mt*Rt,Bt)}}else if(Y!==void 0){let st=Y[at];if(st!==void 0)switch(st.length){case 2:n.vertexAttrib2fv(Z.location,st);break;case 3:n.vertexAttrib3fv(Z.location,st);break;case 4:n.vertexAttrib4fv(Z.location,st);break;default:n.vertexAttrib1fv(Z.location,st)}}}}x()}function A(){F();for(let U in i){let k=i[U];for(let q in k){let N=k[q];for(let J in N){let K=N[J];for(let Y in K)u(K[Y].object),delete K[Y];delete N[J]}}delete i[U]}}function T(U){if(i[U.id]===void 0)return;let k=i[U.id];for(let q in k){let N=k[q];for(let J in N){let K=N[J];for(let Y in K)u(K[Y].object),delete K[Y];delete N[J]}}delete i[U.id]}function g(U){for(let k in i){let q=i[k];for(let N in q){let J=q[N];if(J[U.id]===void 0)continue;let K=J[U.id];for(let Y in K)u(K[Y].object),delete K[Y];delete J[U.id]}}}function E(U){for(let k in i){let q=i[k],N=U.isInstancedMesh===!0?U.id:0,J=q[N];if(J!==void 0){for(let K in J){let Y=J[K];for(let at in Y)u(Y[at].object),delete Y[at];delete J[K]}delete q[N],Object.keys(q).length===0&&delete i[k]}}}function F(){D(),a=!0,s!==r&&(s=r,h(s.object))}function D(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:l,reset:F,resetDefaultState:D,dispose:A,releaseStatesOfGeometry:T,releaseStatesOfObject:E,releaseStatesOfProgram:g,initAttributes:y,enableAttribute:_,disableUnusedAttributes:x}}function Sw(n,t,e){let i;function r(c){i=c}function s(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function l(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let p=0;p<u;p++)f+=h[p];e.update(f,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=l}function Mw(n,t,e,i){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let g=t.get("EXT_texture_filter_anisotropic");r=n.getParameter(g.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(g){return!(g!==Bi&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(g){let E=g===Ui&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(g!==ui&&g!==Ri&&!E&&i.convert(g)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(g){if(g==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";g="mediump"}return g==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",u=c(h);u!==h&&(kt("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),f=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&kt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&kt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),w=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),x=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),P=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),A=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:l,precision:h,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:w,maxTextureSize:y,maxCubemapSize:_,maxAttributes:m,maxVertexUniforms:x,maxVaryings:P,maxFragmentUniforms:M,maxSamples:A,samples:T}}function Ew(n){let t=this,e=null,i=0,r=!1,s=!1,a=new Ni,l=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let p=d.length!==0||f||i!==0||r;return r=f,i=d.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,p){let w=d.clippingPlanes,y=d.clipIntersection,_=d.clipShadows,m=n.get(d);if(!r||w===null||w.length===0||s&&!_)s?u(null):h();else{let x=s?0:i,P=x*4,M=m.clippingState||null;c.value=M,M=u(w,f,P,p);for(let A=0;A!==P;++A)M[A]=e[A];m.clippingState=M,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=x}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,p,w){let y=d!==null?d.length:0,_=null;if(y!==0){if(_=c.value,w!==!0||_===null){let m=p+y*4,x=f.matrixWorldInverse;l.getNormalMatrix(x),(_===null||_.length<m)&&(_=new Float32Array(m));for(let P=0,M=p;P!==y;++P,M+=4)a.copy(d[P]).applyMatrix4(x,l),a.normal.toArray(_,M),_[M+3]=a.constant}c.value=_,c.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,_}}var _a=class extends mi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},r=[i,i,i,i,i,i];this.texture=new Ws(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ki(5,5,5),s=new $i({name:"CubemapFromEquirect",uniforms:nr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:$e,blending:Qn});s.uniforms.tEquirect.value=e;let a=new be(r,s),l=e.minFilter;return e.minFilter===mn&&(e.minFilter=si),new Br(1,10,this).update(t,a),e.minFilter=l,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,r=!0){let s=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,r);t.setRenderTarget(s)}},Sf=256,Tw=3,Rw=20,qf=256,Yf=16,Aw=3,Cw=new z,Pw=new Wt,Hr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Br(1,10,null),this._boxMesh=new be(new Ki(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,r=100,s={}){let{size:a=256,position:l=Cw}=s,c=this._renderer;this._setSize(a);let h=this._allocateTarget(),u=this._getSourceTarget(!0);e>0&&(u.texture.mipmapsAutoUpdate=!1);let d=c.autoClear,f=c.autoClearColor,p=c.autoClearDepth,w=c.autoClearStencil,y=t.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(t.background=c.getClearColor(Pw));let _=new Br(i,r,u);return _.position.copy(l),_.update(c,t),c.autoClear=d,c.autoClearColor=f,c.autoClearDepth=p,c.autoClearStencil=w,t.background=y,e>0&&(u.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ef(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sf,wf(t))}_fromTexture(t,e){t.mapping===er||t.mapping===kr?this._setSize(t.image.length===0?Sf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Mf(t,!1,!1),i=Math.log2(t)-Tw;for(let r=0;r<=i;r++)e.texture.mipmaps.push({width:t>>r,height:t>>r});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Mf(e,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,e,i){let r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=t,s.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),s.update(this._renderer,r),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let e;t.mapping===er||t.mapping===kr?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tf()),e=this._cubemapMaterial,e.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Ef()),e=this._equirectMaterial),e.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,e)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=Iw(),this._integrationMaterial=Dw());let e=this._cubeSize,i=t.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;let s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(e/Yf);for(let a=0;a<=i;a++){let l=n.lodToRoughness(a,i);if(a>i-Aw)s.roughness.value=l,this._renderCube(t,a,this._integrationMaterial);else{let c=l>0?Math.log2(e)+.5*Math.log2(6/(qf*Math.pow(l,4)))+.5:0;r.roughness.value=l,r.lodBias.value=c,this._renderCube(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=Nw());let i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(t,0,i),r.envMap.value=t.texture,this._renderCube(s,0,i)}};function Mf(n,t,e){return new _a(n,{minFilter:mn,generateMipmaps:t,type:Ui,colorSpace:Ds,depthBuffer:e})}function ma(n,t,e){return new $i({name:n,uniforms:t,vertexShader:$t.cube_vert,fragmentShader:e,side:$e,blending:Qn,depthTest:!1,depthWrite:!1})}function Iw(){return ma("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qf}u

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
	`)}function Dw(){return ma("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Yf}},`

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
	`)}function Nw(){return ma("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Rw}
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
	`)}function Ef(){return ma("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Tf(){return ma("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function Lw(n){let t=new WeakMap,e=new WeakMap,i=null;function r(f,p=!1){return f==null?null:p?a(f):s(f)}function s(f){if(f&&f.isTexture){let p=f.mapping;if(p===Qo||p===tl)if(t.has(f)){let w=t.get(f).texture;return l(w,f.mapping)}else{let w=f.image;if(w&&w.height>0){let y=new _a(w.height);return y.fromEquirectangularTexture(n,f),t.set(f,y),f.addEventListener("dispose",h),l(y.texture,f.mapping)}else return null}}return f}function a(f){if(f&&f.isTexture&&f.isPMREMTexture!==!0){let p=f.mapping,w=p===Qo||p===tl,y=p===er||p===kr;if(w||y){let _=e.get(f),m=_!==void 0?_.texture.pmremVersion:0;if(f.isRenderTargetTexture&&f.pmremVersion!==m)return i===null&&(i=new Hr(n)),_=w?i.fromEquirectangular(f,_):i.fromCubemap(f,_),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),_.texture;if(_!==void 0)return _.texture;{let x=f.image;return w&&x&&x.height>0||y&&x&&c(x)?(i===null&&(i=new Hr(n)),_=w?i.fromEquirectangular(f):i.fromCubemap(f),_.texture.pmremVersion=f.pmremVersion,e.set(f,_),f.addEventListener("dispose",u),_.texture):null}}}return f}function l(f,p){return p===Qo?f.mapping=er:p===tl&&(f.mapping=kr),f}function c(f){let p=0,w=6;for(let y=0;y<w;y++)f[y]!==void 0&&p++;return p===w}function h(f){let p=f.target;p.removeEventListener("dispose",h);let w=t.get(p);w!==void 0&&(t.delete(p),w.dispose())}function u(f){let p=f.target;p.removeEventListener("dispose",u);let w=e.get(p);w!==void 0&&(e.delete(p),w.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function Fw(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let r=n.getExtension(i);return t[i]=r,r}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let r=e(i);return r===null&&Jn("WebGLRenderer: "+i+" extension not supported."),r}}}function Uw(n,t,e,i){let r={},s=new WeakMap,a=new FinalizationRegistry(w=>delete r[w]);function l(w){c(w.target)}function c(w){w.index!==null&&t.remove(w.index);for(let _ in w.attributes)t.remove(w.attributes[_]);w.removeEventListener("dispose",l),delete r[w.id],a.unregister(w);let y=s.get(w);y&&(t.remove(y),s.delete(w)),i.releaseStatesOfGeometry(w),w.isInstancedBufferGeometry===!0&&delete w._maxInstanceCount,e.memory.geometries--}function h(w,y){return r[y.id]!==void 0||(y.addEventListener("dispose",l),r[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function u(w){let y=w.attributes;for(let _ in y)t.update(y[_],n.ARRAY_BUFFER)}function d(w){let y=w.index,_=w.attributes.position,m=0;if(_===void 0)return;let x=y!==null?y.array.length:_.array.length/3-1,P=_.count>=65535?ks:zs,M=new P(Math.ceil(x/3)*6,1),A=M.array;if(y!==null){let g=y.array;m=y.version;for(let E=0,F=0;E<x;E+=3){let D=g[E+0],U=g[E+1],k=g[E+2];A[F++]=D,A[F++]=U,A[F++]=U,A[F++]=k,A[F++]=k,A[F++]=D}}else{m=_.version;for(let g=0,E=0;g<x;g+=3){let F=g+0,D=g+1,U=g+2;A[E++]=F,A[E++]=D,A[E++]=D,A[E++]=U,A[E++]=U,A[E++]=F}}M.version=m;let T=s.get(w);T&&t.remove(T),s.set(w,M)}function f(w){let y=s.get(w);if(y){let _=w.index;_!==null&&y.version<_.version&&d(w)}else d(w);return s.get(w)}function p(){for(let w in r){let y=r[w].deref();y!==void 0&&c(y)}}return{get:h,update:u,getWireframeAttribute:f,dispose:p}}function Bw(n,t,e){let i;function r(d){i=d}let s,a;function l(d){s=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,s,d*a),e.update(f,i,1)}function h(d,f,p){p!==0&&(n.drawElementsInstanced(i,f,s,d*a,p),e.update(f,i,p))}function u(d,f,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,d,0,p);let y=0;for(let _=0;_<p;_++)y+=f[_];e.update(y,i,1)}this.setMode=r,this.setIndex=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=u}function Ow(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,l){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=l*(s/3);break;case n.LINES:e.lines+=l*(s/2);break;case n.LINE_STRIP:e.lines+=l*(s-1);break;case n.LINE_LOOP:e.lines+=l*s;break;case n.POINTS:e.points+=l*s;break;default:Gt("WebGLInfo: Unknown draw mode:",a);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:i}}function zw(n,t,e){let i=new WeakMap,r=new Me;function s(a,l,c){let h=a.morphTargetInfluences,u=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,d=u!==void 0?u.length:0,f=i.get(l);if(f===void 0||f.count!==d){let F=function(){g.dispose(),i.delete(l),l.removeEventListener("dispose",F)};f!==void 0&&f.texture.dispose();let p=l.morphAttributes.position!==void 0,w=l.morphAttributes.normal!==void 0,y=l.morphAttributes.color!==void 0,_=l.morphAttributes.position||[],m=l.morphAttributes.normal||[],x=l.morphAttributes.color||[],P=0;p===!0&&(P=1),w===!0&&(P=2),y===!0&&(P=3);let M=l.attributes.position.count*P,A=1;M>t.maxTextureSize&&(A=Math.ceil(M/t.maxTextureSize),M=t.maxTextureSize);let T=new Float32Array(M*A*4*d),g=new Us(T,M,A,d);g.type=Ri,g.needsUpdate=!0;let E=P*4;for(let D=0;D<d;D++){let U=_[D],k=m[D],q=x[D],N=M*A*4*D;for(let J=0;J<U.count;J++){let K=J*E;p===!0&&(r.fromBufferAttribute(U,J),T[N+K+0]=r.x,T[N+K+1]=r.y,T[N+K+2]=r.z,T[N+K+3]=0),w===!0&&(r.fromBufferAttribute(k,J),T[N+K+4]=r.x,T[N+K+5]=r.y,T[N+K+6]=r.z,T[N+K+7]=0),y===!0&&(r.fromBufferAttribute(q,J),T[N+K+8]=r.x,T[N+K+9]=r.y,T[N+K+10]=r.z,T[N+K+11]=q.itemSize===4?r.w:1)}}f={count:d,texture:g,size:new Yt(M,A)},i.set(l,f),l.addEventListener("dispose",F)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let y=0;y<h.length;y++)p+=h[y];let w=l.morphTargetsRelative?1:1-p;c.getUniforms().setValue(n,"morphTargetBaseInfluence",w),c.getUniforms().setValue(n,"morphTargetInfluences",h)}c.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function kw(n,t,e,i,r){let s=new WeakMap;function a(h){let u=r.render.frame,d=h.geometry,f=t.get(h,d);if(s.get(f)!==u&&(t.update(f),s.set(f,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",c)===!1&&h.addEventListener("dispose",c),s.get(h)!==u&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){let p=h.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return f}function l(){s=new WeakMap}function c(h){let u=h.target;u.removeEventListener("dispose",c),i.releaseStatesOfObject(u),e.remove(u.instanceMatrix),u.instanceColor!==null&&e.remove(u.instanceColor)}return{update:a,dispose:l}}var Gw={[Eh]:"LINEAR_TONE_MAPPING",[Th]:"REINHARD_TONE_MAPPING",[Rh]:"CINEON_TONE_MAPPING",[na]:"ACES_FILMIC_TONE_MAPPING",[Ch]:"AGX_TONE_MAPPING",[Ph]:"NEUTRAL_TONE_MAPPING",[Ah]:"CUSTOM_TONE_MAPPING"};function Vw(n,t,e,i,r,s){let a=new mi(t,e,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),l=null,c=null,h=null,u=new ji;u.setAttribute("position",new qe([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute("uv",new qe([0,2,0,0,2,0],2));let d=new Bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new be(u,d),p=new ea(-1,1,1,-1,0,1),w=null,y=null,_=!1,m,x=null,P=[],M=!1;this.setSize=function(A,T){a.setSize(A,T),l!==null&&l.setSize(A,T),c!==null&&c.setSize(A,T);for(let g=0;g<P.length;g++){let E=P[g];E.setSize&&E.setSize(A,T)}},this.setEffects=function(A){P=A,M=P.length>0&&P[0].isRenderPass===!0;let T=a.width,g=a.height;P.length>0&&l===null&&(l=new mi(T,g,{type:Ui,depthBuffer:!1,stencilBuffer:!1}),c=new mi(T,g,{type:Ui,depthBuffer:!1,stencilBuffer:!1}));let E=r===!0&&P.some(F=>F.needsDepthTexture===!0);E!==(a.depthTexture!==null)&&(E===!0&&h===null&&(h=new _n(T,g),s===!0&&(h.format=gn,h.type=ir)),a.dispose(),a.depthTexture=E?h:null,a.resolveDepthBuffer=E,a.storeMultisampledDepthBuffer=E);for(let F=0;F<P.length;F++){let D=P[F];D.setSize&&D.setSize(T,g),E&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(h)}},this.begin=function(A,T){if(_||A.toneMapping===en&&P.length===0)return!1;if(x=T,T!==null){let g=T.width,E=T.height;(a.width!==g||a.height!==E)&&this.setSize(g,E)}return M===!1&&A.setRenderTarget(a),m=A.toneMapping,A.toneMapping=en,!0},this.hasRenderPass=function(){return M},this.end=function(A,T){A.toneMapping=m,_=!0;let g=a,E=l;for(let F=0;F<P.length;F++){let D=P[F];D.enabled!==!1&&(D.render(A,E,g,T),D.needsSwap!==!1&&(g=E,E=E===l?c:l))}if(w!==A.outputColorSpace||y!==A.toneMapping){w=A.outputColorSpace,y=A.toneMapping,d.defines={},ae.getTransfer(w)===he&&(d.defines.SRGB_TRANSFER="");let F=Gw[y];F&&(d.defines[F]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=g.texture,A.setRenderTarget(x),A.render(f,p),x=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var Jf=new ai,Zf=new _n(1,1),jf=new Xs(1),Kf=new Us,$f=new No,Qf=new Ws,Rf=[],Af=[],Cf=new Float32Array(16),Pf=new Float32Array(9),If=new Float32Array(4);function Wr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let r=t*e,s=Rf[r];if(s===void 0&&(s=new Float32Array(r),Rf[r]=s),t!==0){i.toArray(s,0);for(let a=1,l=0;a!==t;++a)l+=e,n[a].toArray(s,l)}return s}function Oe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Vl(n,t){let e=Af[t];e===void 0&&(e=new Int32Array(t),Af[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Hw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Ww(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2fv(this.addr,t),ze(e,t)}}function Xw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Oe(e,t))return;n.uniform3fv(this.addr,t),ze(e,t)}}function qw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4fv(this.addr,t),ze(e,t)}}function Yw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,i))return;If.set(i),n.uniformMatrix2fv(this.addr,!1,If),ze(e,i)}}function Jw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,i))return;Pf.set(i),n.uniformMatrix3fv(this.addr,!1,Pf),ze(e,i)}}function Zw(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Oe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(Oe(e,i))return;Cf.set(i),n.uniformMatrix4fv(this.addr,!1,Cf),ze(e,i)}}function jw(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Kw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2iv(this.addr,t),ze(e,t)}}function $w(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3iv(this.addr,t),ze(e,t)}}function Qw(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4iv(this.addr,t),ze(e,t)}}function t0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function e0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Oe(e,t))return;n.uniform2uiv(this.addr,t),ze(e,t)}}function i0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Oe(e,t))return;n.uniform3uiv(this.addr,t),ze(e,t)}}function n0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Oe(e,t))return;n.uniform4uiv(this.addr,t),ze(e,t)}}function Hl(n){return n.version===0&&(n.compareFunction=kh,n.needsUpdate=!0),n}function r0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?s=Hl(Zf):s=Jf,e.setTexture2D(t||s,r)}function s0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture3D(t||$f,r)}function a0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_CUBE_SHADOW?s=Hl(jf):s=Qf,e.setTextureCube(t||s,r)}function o0(n,t,e){let i=this.cache,r=e.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),e.setTexture2DArray(t||Kf,r)}function l0(n){switch(n){case 5126:return Hw;case 35664:return Ww;case 35665:return Xw;case 35666:return qw;case 35674:return Yw;case 35675:return Jw;case 35676:return Zw;case 5124:case 35670:return jw;case 35667:case 35671:return Kw;case 35668:case 35672:return $w;case 35669:case 35673:return Qw;case 5125:return t0;case 36294:return e0;case 36295:return i0;case 36296:return n0;case 35678:case 36198:case 36298:case 36306:case 35682:return r0;case 35679:case 36299:case 36307:return s0;case 35680:case 36300:case 36308:case 36293:return a0;case 36289:case 36303:case 36311:case 36292:return o0}}function c0(n,t){n.uniform1fv(this.addr,t)}function h0(n,t){let e=Wr(t,this.size,2);n.uniform2fv(this.addr,e)}function u0(n,t){let e=Wr(t,this.size,3);n.uniform3fv(this.addr,e)}function d0(n,t){let e=Wr(t,this.size,4);n.uniform4fv(this.addr,e)}function f0(n,t){let e=Wr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function p0(n,t){let e=Wr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function _0(n,t){let e=Wr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function m0(n,t){n.uniform1iv(this.addr,t)}function g0(n,t){n.uniform2iv(this.addr,t)}function w0(n,t){n.uniform3iv(this.addr,t)}function b0(n,t){n.uniform4iv(this.addr,t)}function y0(n,t){n.uniform1uiv(this.addr,t)}function v0(n,t){n.uniform2uiv(this.addr,t)}function x0(n,t){n.uniform3uiv(this.addr,t)}function S0(n,t){n.uniform4uiv(this.addr,t)}function M0(n,t,e){let i=this.cache,r=t.length,s=Vl(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),ze(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=Hl(Zf):a=Jf;for(let l=0;l!==r;++l)e.setTexture2D(t[l]||a,s[l])}function E0(n,t,e){let i=this.cache,r=t.length,s=Vl(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),ze(i,s));for(let a=0;a!==r;++a)e.setTexture3D(t[a]||$f,s[a])}function T0(n,t,e){let i=this.cache,r=t.length,s=Vl(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),ze(i,s));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Hl(jf):a=Qf;for(let l=0;l!==r;++l)e.setTextureCube(t[l]||a,s[l])}function R0(n,t,e){let i=this.cache,r=t.length,s=Vl(e,r);Oe(i,s)||(n.uniform1iv(this.addr,s),ze(i,s));for(let a=0;a!==r;++a)e.setTexture2DArray(t[a]||Kf,s[a])}function A0(n){switch(n){case 5126:return c0;case 35664:return h0;case 35665:return u0;case 35666:return d0;case 35674:return f0;case 35675:return p0;case 35676:return _0;case 5124:case 35670:return m0;case 35667:case 35671:return g0;case 35668:case 35672:return w0;case 35669:case 35673:return b0;case 5125:return y0;case 36294:return v0;case 36295:return x0;case 36296:return S0;case 35678:case 36198:case 36298:case 36306:case 35682:return M0;case 35679:case 36299:case 36307:return E0;case 35680:case 36300:case 36308:case 36293:return T0;case 36289:case 36303:case 36311:case 36292:return R0}}var eu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=l0(e.type)}},iu=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=A0(e.type)}},nu=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let r=this.seq;for(let s=0,a=r.length;s!==a;++s){let l=r[s];l.setValue(t,e[l.id],i)}}},Qh=/(\w+)(\])?(\[|\.)?/g;function Df(n,t){n.seq.push(t),n.map[t.id]=t}function C0(n,t,e){let i=n.name,r=i.length;for(Qh.lastIndex=0;;){let s=Qh.exec(i),a=Qh.lastIndex,l=s[1],c=s[2]==="]",h=s[3];if(c&&(l=l|0),h===void 0||h==="["&&a+2===r){Df(e,h===void 0?new eu(l,n,t):new iu(l,n,t));break}else{let d=e.map[l];d===void 0&&(d=new nu(l),Df(e,d)),e=d}}}var Vr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let l=t.getActiveUniform(e,a),c=t.getUniformLocation(e,l.name);C0(l,c,this)}let r=[],s=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(t,e,i,r){let s=this.map[e];s!==void 0&&s.setValue(t,i,r)}setOptional(t,e,i){let r=e[i];r!==void 0&&this.setValue(t,i,r)}static upload(t,e,i,r){for(let s=0,a=e.length;s!==a;++s){let l=e[s],c=i[l.id];c.needsUpdate!==!1&&l.setValue(t,c.value,r)}}static seqWithValue(t,e){let i=[];for(let r=0,s=t.length;r!==s;++r){let a=t[r];a.id in e&&i.push(a)}return i}};function Nf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var P0=37297,I0=0;function D0(n,t){let e=n.split(`
`),i=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let a=r;a<s;a++){let l=a+1;i.push(`${l===t?">":" "} ${l}: ${e[a]}`)}return i.join(`
`)}var Lf=new Vt;function N0(n){ae._getMatrix(Lf,ae.workingColorSpace,n);let t=`mat3( ${Lf.elements.map(e=>e.toFixed(4))} )`;switch(ae.getTransfer(n)){case Ns:return[t,"LinearTransferOETF"];case he:return[t,"sRGBTransferOETF"];default:return kt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Ff(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=(n.getShaderInfoLog(t)||"").trim();if(i&&s==="")return"";let a=/ERROR: 0:(\d+)/.exec(s);if(a){let l=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+D0(n.getShaderSource(t),l)}else return s}function L0(n,t){let e=N0(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var F0={[Eh]:"Linear",[Th]:"Reinhard",[Rh]:"Cineon",[na]:"ACESFilmic",[Ch]:"AgX",[Ph]:"Neutral",[Ah]:"Custom"};function U0(n,t){let e=F0[t];return e===void 0?(kt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var kl=new z;function B0(){ae.getLuminanceCoefficients(kl);let n=kl.x.toFixed(4),t=kl.y.toFixed(4),e=kl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function O0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(pa).join(`
`)}function z0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function k0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(t,r),a=s.name,l=1;s.type===n.FLOAT_MAT2&&(l=2),s.type===n.FLOAT_MAT3&&(l=3),s.type===n.FLOAT_MAT4&&(l=4),e[a]={type:s.type,location:n.getAttribLocation(t,a),locationSize:l}}return e}function pa(n){return n!==""}function Uf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Bf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var G0=/^[ \t]*#include +<([\w\d./]+)>/gm;function ru(n){return n.replace(G0,V0)}function V0(n,t){let e=$t[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return ru(e)}var H0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Of(n){return n.replace(H0,W0)}function W0(n,t,e,i){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function zf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var X0={[$n]:"SHADOWMAP_TYPE_PCF",[Or]:"SHADOWMAP_TYPE_VSM"};function q0(n){return X0[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Y0={[kr]:"ENVMAP_MODE_REFRACTION"};function J0(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Y0[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Z0={[$o]:"ENVMAP_BLENDING_MULTIPLY",[ef]:"ENVMAP_BLENDING_MIX",[nf]:"ENVMAP_BLENDING_ADD"};function j0(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Z0[n.combine]||"ENVMAP_BLENDING_NONE"}function K0(n,t,e,i){let r=n.getContext(),s=e.defines,a=e.vertexShader,l=e.fragmentShader,c=q0(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",u=J0(e),d=j0(e),f=O0(e),p=z0(s),w=r.createProgram(),y,_,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pa).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(pa).join(`
`),_.length>0&&(_+=`
`)):(y=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(pa).join(`
`),_=[zf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==en?"#define TONE_MAPPING":"",e.toneMapping!==en?$t.tonemapping_pars_fragment:"",e.toneMapping!==en?U0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,L0("linearToOutputTexel",e.outputColorSpace),B0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(pa).join(`
`)),a=ru(a),a=Uf(a,e),a=Bf(a,e),l=ru(l),l=Uf(l,e),l=Bf(l,e),a=Of(a),l=Of(l),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,y=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",e.glslVersion===Gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let x=m+y+a,P=m+_+l,M=Nf(r,r.VERTEX_SHADER,x),A=Nf(r,r.FRAGMENT_SHADER,P);r.attachShader(w,M),r.attachShader(w,A),e.index0AttributeName!==void 0?r.bindAttribLocation(w,0,e.index0AttributeName):e.hasPositionAttribute===!0&&r.bindAttribLocation(w,0,"position"),r.linkProgram(w);function T(D){if(n.debug.checkShaderErrors){let U=r.getProgramInfoLog(w)||"",k=r.getShaderInfoLog(M)||"",q=r.getShaderInfoLog(A)||"",N=U.trim(),J=k.trim(),K=q.trim(),Y=!0,at=!0;if(r.getProgramParameter(w,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,w,M,A);else{let Z=Ff(r,M,"vertex"),nt=Ff(r,A,"fragment");Gt("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(w,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+N+`
`+Z+`
`+nt)}else N!==""?kt("WebGLProgram: Program Info Log:",N):(J===""||K==="")&&(at=!1);at&&(D.diagnostics={runnable:Y,programLog:N,vertexShader:{log:J,prefix:y},fragmentShader:{log:K,prefix:_}})}r.deleteShader(M),r.deleteShader(A),g=new Vr(r,w),E=k0(r,w)}let g;this.getUniforms=function(){return g===void 0&&T(this),g};let E;this.getAttributes=function(){return E===void 0&&T(this),E};let F=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return F===!1&&(F=r.getProgramParameter(w,P0)),F},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(w),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=I0++,this.cacheKey=t,this.usedTimes=1,this.program=w,this.vertexShader=M,this.fragmentShader=A,this}var $0=0,su=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let r=this._getShaderCacheForMaterial(t);return r.has(e)===!1&&(r.add(e),e.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new au(t),e.set(t,i)),i}},au=class{constructor(t){this.id=$0++,this.code=t,this.usedTimes=0}};function Q0(n){return n===Bn||n===ca||n===ha}function tb(n,t,e,i,r,s){let a=new Bs,l=new su,c=new Set,h=[],u=new Map,d=i.logarithmicDepthBuffer,f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function p(g){return c.add(g),g===0?"uv":`uv${g}`}function w(g,E,F,D,U,k){let q=D.fog,N=U.geometry,J=g.isMeshStandardMaterial||g.isMeshLambertMaterial||g.isMeshPhongMaterial?D.environment:null,K=g.isMeshStandardMaterial||g.isMeshLambertMaterial&&!g.envMap||g.isMeshPhongMaterial&&!g.envMap,Y=t.get(g.envMap||J,K),at=f[g.type],Z=i.precision;g.precision!==null&&(Z=i.getMaxPrecision(g.precision),Z!==g.precision&&kt("WebGLProgram.getParameters:",g.precision,"not supported, using",Z,"instead."));let nt=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,st=nt!==void 0?nt.length:0,Pt=0;N.morphAttributes.position!==void 0&&(Pt=1),N.morphAttributes.normal!==void 0&&(Pt=2),N.morphAttributes.color!==void 0&&(Pt=3);let Xt,tt,St,Rt;if(at){let vt=rn[at];Xt=vt.vertexShader,tt=vt.fragmentShader}else{Xt=g.vertexShader,tt=g.fragmentShader;let vt=l.getVertexShaderStage(g),fe=l.getFragmentShaderStage(g);l.update(g,vt,fe),St=vt.id,Rt=fe.id}let Bt=n.getRenderTarget(),Mt=n.state.buffers.depth.getReversed(),Jt=U.isInstancedMesh===!0,Ie=U.isBatchedMesh===!0,zt=!!g.map,de=!!g.matcap,pe=!!Y,ne=pe&&Y.isPMREMTexture===!0,Ze=!!g.aoMap,Ue=!!g.lightMap,hi=!!g.bumpMap&&g.wireframe===!1,Te=!!g.normalMap,Wi=!!g.displacementMap,Ge=!!g.emissiveMap,yi=!!g.metalnessMap,vi=!!g.roughnessMap,xi=g.anisotropy>0,B=g.clearcoat>0,Si=g.diffuseRoughness>0,xe=g.dispersion>0,Se=g.retroreflectivity>0,yt=g.iridescence>0,Be=g.sheen>0,Ot=g.transmission>0,Ht=xi&&!!g.anisotropyMap,R=B&&!!g.clearcoatMap,b=B&&!!g.clearcoatNormalMap,V=B&&!!g.clearcoatRoughnessMap,ot=Si&&!!g.diffuseRoughnessMap,it=yt&&!!g.iridescenceMap,ft=yt&&!!g.iridescenceThicknessMap,wt=Be&&!!g.sheenColorMap,$=Be&&!!g.sheenRoughnessMap,Q=!!g.specularMap,_t=!!g.specularColorMap,I=!!g.specularIntensityMap,et=Ot&&!!g.transmissionMap,j=Ot&&!!g.thicknessMap,mt=!!g.gradientMap,dt=!!g.alphaMap,pt=g.alphaTest>0,Nt=!!g.alphaHash,Kt=!!g.extensions,ct=en;g.toneMapped&&(Bt===null||Bt.isXRRenderTarget===!0)&&(ct=n.toneMapping);let Lt=ne?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,jt={shaderID:at,shaderType:g.type,shaderName:g.name,vertexShader:Xt,fragmentShader:tt,defines:g.defines,customVertexShaderID:St,customFragmentShaderID:Rt,isRawShaderMaterial:g.isRawShaderMaterial===!0,glslVersion:g.glslVersion,precision:Z,batching:Ie,batchingColor:Ie&&U._colorsTexture!==null,instancing:Jt,instancingColor:Jt&&U.instanceColor!==null,instancingMorph:Jt&&U.morphTexture!==null,outputColorSpace:Bt===null?n.outputColorSpace:Bt.isXRRenderTarget===!0?Bt.texture.colorSpace:ae.workingColorSpace,alphaToCoverage:!!g.alphaToCoverage,map:zt,matcap:de,envMap:pe,envMapMode:pe&&Y.mapping,envMapPMREM:ne,envMapMaxLod:ne?Lt.length-1:null,envMapSize:ne?Lt[0].width:null,aoMap:Ze,lightMap:Ue,bumpMap:hi,normalMap:Te,displacementMap:Wi,emissiveMap:Ge,normalMapObjectSpace:Te&&g.normalMapType===af,normalMapTangentSpace:Te&&g.normalMapType===ua,packedNormalMap:Te&&g.normalMapType===ua&&Q0(g.normalMap.format),metalnessMap:yi,roughnessMap:vi,anisotropy:xi,anisotropyMap:Ht,clearcoat:B,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:V,diffuseRoughness:Si,diffuseRoughnessMap:ot,dispersion:xe,retroreflection:Se,iridescence:yt,iridescenceMap:it,iridescenceThicknessMap:ft,sheen:Be,sheenColorMap:wt,sheenRoughnessMap:$,specularMap:Q,specularColorMap:_t,specularIntensityMap:I,transmission:Ot,transmissionMap:et,thicknessMap:j,gradientMap:mt,opaque:g.transparent===!1&&g.blending===zr&&g.alphaToCoverage===!1,alphaMap:dt,alphaTest:pt,alphaHash:Nt,combine:g.combine,mapUv:zt&&p(g.map.channel),aoMapUv:Ze&&p(g.aoMap.channel),lightMapUv:Ue&&p(g.lightMap.channel),bumpMapUv:hi&&p(g.bumpMap.channel),normalMapUv:Te&&p(g.normalMap.channel),displacementMapUv:Wi&&p(g.displacementMap.channel),emissiveMapUv:Ge&&p(g.emissiveMap.channel),metalnessMapUv:yi&&p(g.metalnessMap.channel),roughnessMapUv:vi&&p(g.roughnessMap.channel),anisotropyMapUv:Ht&&p(g.anisotropyMap.channel),clearcoatMapUv:R&&p(g.clearcoatMap.channel),clearcoatNormalMapUv:b&&p(g.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&p(g.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ot&&p(g.diffuseRoughnessMap.channel),iridescenceMapUv:it&&p(g.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&p(g.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&p(g.sheenColorMap.channel),sheenRoughnessMapUv:$&&p(g.sheenRoughnessMap.channel),specularMapUv:Q&&p(g.specularMap.channel),specularColorMapUv:_t&&p(g.specularColorMap.channel),specularIntensityMapUv:I&&p(g.specularIntensityMap.channel),transmissionMapUv:et&&p(g.transmissionMap.channel),thicknessMapUv:j&&p(g.thicknessMap.channel),alphaMapUv:dt&&p(g.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(Te||xi),vertexNormals:!!N.attributes.normal,vertexColors:g.vertexColors,vertexAlphas:g.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!N.attributes.uv&&(zt||dt),fog:!!q,useFog:g.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:g.wireframe===!1&&(g.flatShading===!0||N.attributes.normal===void 0&&Te===!1&&(g.isMeshLambertMaterial||g.isMeshPhongMaterial||g.isMeshStandardMaterial||g.isMeshPhysicalMaterial)),sizeAttenuation:g.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:Mt,skinning:U.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:Pt,numSunLights:E.sun.length,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numSunLightShadows:E.sunShadowMap.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numLightProbeGrids:k.filter(vt=>vt.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:g.dithering,shadowMapEnabled:n.shadowMap.enabled&&F.length>0,shadowMapType:n.shadowMap.type,toneMapping:ct,decodeVideoTexture:zt&&g.map.isVideoTexture===!0&&ae.getTransfer(g.map.colorSpace)===he,decodeVideoTextureEmissive:Ge&&g.emissiveMap.isVideoTexture===!0&&ae.getTransfer(g.emissiveMap.colorSpace)===he,premultipliedAlpha:g.premultipliedAlpha,doubleSided:g.side===tn,flipSided:g.side===$e,useDepthPacking:g.depthPacking>=0,depthPacking:g.depthPacking||0,index0AttributeName:g.index0AttributeName,extensionClipCullDistance:Kt&&g.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&g.extensions.multiDraw===!0||Ie)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:g.customProgramCacheKey()};return jt.vertexUv1s=c.has(1),jt.vertexUv2s=c.has(2),jt.vertexUv3s=c.has(3),c.clear(),jt}function y(g){let E=[];if(g.shaderID?E.push(g.shaderID):(E.push(g.customVertexShaderID),E.push(g.customFragmentShaderID)),g.defines!==void 0)for(let F in g.defines)E.push(F),E.push(g.defines[F]);return g.isRawShaderMaterial===!1&&(_(E,g),m(E,g),E.push(n.outputColorSpace)),E.push(g.customProgramCacheKey),E.join()}function _(g,E){g.push(E.precision),g.push(E.outputColorSpace),g.push(E.envMapMode),g.push(E.envMapPMREM),g.push(E.envMapMaxLod),g.push(E.envMapSize),g.push(E.mapUv),g.push(E.alphaMapUv),g.push(E.lightMapUv),g.push(E.aoMapUv),g.push(E.bumpMapUv),g.push(E.normalMapUv),g.push(E.displacementMapUv),g.push(E.emissiveMapUv),g.push(E.metalnessMapUv),g.push(E.roughnessMapUv),g.push(E.anisotropyMapUv),g.push(E.clearcoatMapUv),g.push(E.clearcoatNormalMapUv),g.push(E.clearcoatRoughnessMapUv),g.push(E.diffuseRoughnessMapUv),g.push(E.iridescenceMapUv),g.push(E.iridescenceThicknessMapUv),g.push(E.sheenColorMapUv),g.push(E.sheenRoughnessMapUv),g.push(E.specularMapUv),g.push(E.specularColorMapUv),g.push(E.specularIntensityMapUv),g.push(E.transmissionMapUv),g.push(E.thicknessMapUv),g.push(E.combine),g.push(E.fogExp2),g.push(E.sizeAttenuation),g.push(E.morphTargetsCount),g.push(E.numSunLights),g.push(E.numDirLights),g.push(E.numPointLights),g.push(E.numSpotLights),g.push(E.numSpotLightMaps),g.push(E.numHemiLights),g.push(E.numRectAreaLights),g.push(E.numSunLightShadows),g.push(E.numDirLightShadows),g.push(E.numPointLightShadows),g.push(E.numSpotLightShadows),g.push(E.numSpotLightShadowsWithMaps),g.push(E.numLightProbes),g.push(E.numLightProbeGrids),g.push(E.shadowMapType),g.push(E.toneMapping),g.push(E.numClippingPlanes),g.push(E.numClipIntersection),g.push(E.depthPacking)}function m(g,E){a.disableAll(),E.instancing&&a.enable(0),E.instancingColor&&a.enable(1),E.instancingMorph&&a.enable(2),E.matcap&&a.enable(3),E.envMap&&a.enable(4),E.normalMapObjectSpace&&a.enable(5),E.normalMapTangentSpace&&a.enable(6),E.clearcoat&&a.enable(7),E.iridescence&&a.enable(8),E.alphaTest&&a.enable(9),E.vertexColors&&a.enable(10),E.vertexAlphas&&a.enable(11),E.vertexUv1s&&a.enable(12),E.vertexUv2s&&a.enable(13),E.vertexUv3s&&a.enable(14),E.vertexTangents&&a.enable(15),E.anisotropy&&a.enable(16),E.alphaHash&&a.enable(17),E.batching&&a.enable(18),E.dispersion&&a.enable(19),E.retroreflection&&a.enable(24),E.diffuseRoughness&&a.enable(25),E.batchingColor&&a.enable(20),E.gradientMap&&a.enable(21),E.packedNormalMap&&a.enable(22),E.vertexNormals&&a.enable(23),g.push(a.mask),a.disableAll(),E.fog&&a.enable(0),E.useFog&&a.enable(1),E.flatShading&&a.enable(2),E.logarithmicDepthBuffer&&a.enable(3),E.reversedDepthBuffer&&a.enable(4),E.skinning&&a.enable(5),E.morphTargets&&a.enable(6),E.morphNormals&&a.enable(7),E.morphColors&&a.enable(8),E.premultipliedAlpha&&a.enable(9),E.shadowMapEnabled&&a.enable(10),E.doubleSided&&a.enable(11),E.flipSided&&a.enable(12),E.useDepthPacking&&a.enable(13),E.dithering&&a.enable(14),E.transmission&&a.enable(15),E.sheen&&a.enable(16),E.opaque&&a.enable(17),E.pointsUvs&&a.enable(18),E.decodeVideoTexture&&a.enable(19),E.decodeVideoTextureEmissive&&a.enable(20),E.alphaToCoverage&&a.enable(21),E.numLightProbeGrids>0&&a.enable(22),E.hasPositionAttribute&&a.enable(23),g.push(a.mask)}function x(g){let E=f[g.type],F;if(E){let D=rn[E];F=yf.clone(D.uniforms)}else F=g.uniforms;return F}function P(g,E){let F=u.get(E);return F!==void 0?++F.usedTimes:(F=new K0(n,E,g,r),h.push(F),u.set(E,F)),F}function M(g){if(--g.usedTimes===0){let E=h.indexOf(g);h[E]=h[h.length-1],h.pop(),u.delete(g.cacheKey),g.destroy()}}function A(g){l.remove(g)}function T(){l.dispose()}return{getParameters:w,getProgramCacheKey:y,getUniforms:x,acquireProgram:P,releaseProgram:M,releaseShaderCache:A,programs:h,dispose:T}}function eb(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let l=n.get(a);return l===void 0&&(l={},n.set(a,l)),l}function i(a){n.delete(a)}function r(a,l,c){n.get(a)[l]=c}function s(){n=new WeakMap}return{has:t,get:e,remove:i,update:r,dispose:s}}function ib(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function kf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Gf(){let n=[],t=0,e=[],i=[],r=[];function s(){t=0,e.length=0,i.length=0,r.length=0}function a(f){let p=0;return f.isInstancedMesh&&(p+=2),f.isSkinnedMesh&&(p+=1),p}function l(f,p,w,y,_,m){let x=n[t];return x===void 0?(x={id:f.id,object:f,geometry:p,material:w,materialVariant:a(f),groupOrder:y,renderOrder:f.renderOrder,z:_,group:m},n[t]=x):(x.id=f.id,x.object=f,x.geometry=p,x.material=w,x.materialVariant=a(f),x.groupOrder=y,x.renderOrder=f.renderOrder,x.z=_,x.group=m),t++,x}function c(f,p,w,y,_,m,x){x.reversedDepth===!0&&(_=-_);let P=l(f,p,w,y,_,m);w.transmission>0?i.push(P):w.transparent===!0?r.push(P):e.push(P)}function h(f,p,w,y,_,m){let x=l(f,p,w,y,_,m);w.transmission>0?i.unshift(x):w.transparent===!0?r.unshift(x):e.unshift(x)}function u(f,p){e.length>1&&e.sort(f||ib),i.length>1&&i.sort(p||kf),r.length>1&&r.sort(p||kf)}function d(){for(let f=t,p=n.length;f<p;f++){let w=n[f];if(w.id===null)break;w.id=null,w.object=null,w.geometry=null,w.material=null,w.group=null}}return{opaque:e,transmissive:i,transparent:r,init:s,push:c,unshift:h,finish:d,sort:u}}function nb(){let n=new WeakMap;function t(i,r){let s=n.get(i),a;return s===void 0?(a=new Gf,n.set(i,[a])):r>=s.length?(a=new Gf,s.push(a)):a=s[r],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function rb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new z,color:new Wt};break;case"SpotLight":e={position:new z,direction:new z,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new z,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new z,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new z,halfWidth:new z,halfHeight:new z};break}return n[t.id]=e,e}}}function sb(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var ab=0;function ob(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function lb(n){let t=new rb,e=sb(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new z);let r=new z,s=new me,a=new me;function l(h){let u=0,d=0,f=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let p=0,w=0,y=0,_=0,m=0,x=0,P=0,M=0,A=0,T=0,g=0,E=0,F=0,D=0;h.sort(ob);for(let k=0,q=h.length;k<q;k++){let N=h[k],J=N.color,K=N.intensity,Y=N.distance,at=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Bn?at=N.shadow.map.texture:at=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=J.r*K,d+=J.g*K,f+=J.b*K;else if(N.isLightProbe){for(let Z=0;Z<9;Z++)i.probe[Z].addScaledVector(N.sh.coefficients[Z],K);D++}else if(N.isSunLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let nt=N.shadow,st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize.copy(nt.mapSize).multiply(nt.getFrameExtents()),i.sunShadow[w]=st,i.sunShadowMap[w]=at;let Pt=nt.getViewportCount();for(let Xt=0;Xt<Pt;Xt++)i.sunShadowMatrix[y+Xt]=nt.getMatrix(Xt),i.sunShadowCascade[y+Xt]=nt._cascadeData[Xt];y+=Pt,w++}i.sun[p]=Z,p++}else if(N.isDirectionalLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){let nt=N.shadow,st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,i.directionalShadow[_]=st,i.directionalShadowMap[_]=at,i.directionalShadowMatrix[_]=N.shadow.matrix,A++}i.directional[_]=Z,_++}else if(N.isSpotLight){let Z=t.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(J).multiplyScalar(K),Z.distance=Y,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,i.spot[x]=Z;let nt=N.shadow;if(N.map&&(i.spotLightMap[E]=N.map,E++,nt.updateMatrices(N),N.castShadow&&F++),i.spotLightMatrix[x]=nt.matrix,N.castShadow){let st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,i.spotShadow[x]=st,i.spotShadowMap[x]=at,g++}x++}else if(N.isRectAreaLight){let Z=t.get(N);Z.color.copy(J).multiplyScalar(K),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),i.rectArea[P]=Z,P++}else if(N.isPointLight){let Z=t.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let nt=N.shadow,st=e.get(N);st.shadowIntensity=nt.intensity,st.shadowBias=nt.bias,st.shadowNormalBias=nt.normalBias,st.shadowRadius=nt.radius,st.shadowMapSize=nt.mapSize,st.shadowCameraNear=nt.camera.near,st.shadowCameraFar=nt.camera.far,i.pointShadow[m]=st,i.pointShadowMap[m]=at,i.pointShadowMatrix[m]=N.shadow.matrix,T++}i.point[m]=Z,m++}else if(N.isHemisphereLight){let Z=t.get(N);Z.skyColor.copy(N.color).multiplyScalar(K),Z.groundColor.copy(N.groundColor).multiplyScalar(K),i.hemi[M]=Z,M++}}P>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xt.LTC_FLOAT_1,i.rectAreaLTC2=xt.LTC_FLOAT_2):(i.rectAreaLTC1=xt.LTC_HALF_1,i.rectAreaLTC2=xt.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=f;let U=i.hash;(U.sunLength!==p||U.directionalLength!==_||U.pointLength!==m||U.spotLength!==x||U.rectAreaLength!==P||U.hemiLength!==M||U.numSunShadows!==w||U.numDirectionalShadows!==A||U.numPointShadows!==T||U.numSpotShadows!==g||U.numSpotMaps!==E||U.numLightProbes!==D)&&(i.sun.length=p,i.directional.length=_,i.spot.length=x,i.rectArea.length=P,i.point.length=m,i.hemi.length=M,i.sunShadow.length=w,i.sunShadowMap.length=w,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=A,i.directionalShadowMap.length=A,i.directionalShadowMatrix.length=A,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=g,i.spotShadowMap.length=g,i.spotLightMatrix.length=g+E-F,i.spotLightMap.length=E,i.numSpotLightShadowsWithMaps=F,i.numLightProbes=D,U.sunLength=p,U.directionalLength=_,U.pointLength=m,U.spotLength=x,U.rectAreaLength=P,U.hemiLength=M,U.numSunShadows=w,U.numDirectionalShadows=A,U.numPointShadows=T,U.numSpotShadows=g,U.numSpotMaps=E,U.numLightProbes=D,i.version=ab++)}function c(h,u){let d=0,f=0,p=0,w=0,y=0,_=0,m=u.matrixWorldInverse;for(let x=0,P=h.length;x<P;x++){let M=h[x];if(M.isSunLight){let A=i.sun[d];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),d++}else if(M.isDirectionalLight){let A=i.directional[f];A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),f++}else if(M.isSpotLight){let A=i.spot[w];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),A.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),A.direction.sub(r),A.direction.transformDirection(m),w++}else if(M.isRectAreaLight){let A=i.rectArea[y];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),a.identity(),s.copy(M.matrixWorld),s.premultiply(m),a.extractRotation(s),A.halfWidth.set(M.width*.5,0,0),A.halfHeight.set(0,M.height*.5,0),A.halfWidth.applyMatrix4(a),A.halfHeight.applyMatrix4(a),y++}else if(M.isPointLight){let A=i.point[p];A.position.setFromMatrixPosition(M.matrixWorld),A.position.applyMatrix4(m),p++}else if(M.isHemisphereLight){let A=i.hemi[_];A.direction.setFromMatrixPosition(M.matrixWorld),A.direction.transformDirection(m),_++}}}return{setup:l,setupView:c,state:i}}function Vf(n){let t=new lb(n),e=[],i=[],r=[];function s(d){u.camera=d,e.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):e.push(d)}function l(d){i.push(d)}function c(){t.setup(e),r.sort((d,f)=>d.priority-f.priority||d.id-f.id)}function h(d){t.setupView(e,d)}let u={lightsArray:e,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:u,setupLights:c,setupLightsView:h,pushLight:a,pushShadow:l}}function cb(n){let t=new WeakMap;function e(r,s=0){let a=t.get(r),l;return a===void 0?(l=new Vf(n),t.set(r,[l])):s>=a.length?(l=new Vf(n),a.push(l)):l=a[s],l}function i(){t=new WeakMap}return{get:e,dispose:i}}var hb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ub=`uniform sampler2D shadow_pass;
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
}`,db=[new z(1,0,0),new z(-1,0,0),new z(0,1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1)],fb=[new z(0,-1,0),new z(0,-1,0),new z(0,0,1),new z(0,0,-1),new z(0,-1,0),new z(0,-1,0)],Hf=new me,fa=new z,tu=new z;function pb(n,t,e){let i=new In,r=new Yt,s=new Yt,a=new Me,l=new Oo,c=new zo,h={},u=e.maxTextureSize,d={[Un]:$e,[$e]:Un,[tn]:tn},f=new $i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:hb,fragmentShader:ub}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let w=new ji;w.setAttribute("position",new Li(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new be(w,f),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=$n;let m=this.type;this.render=function(T,g,E){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||T.length===0)return;this.type===Ud&&(kt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=$n);let F=n.getRenderTarget(),D=n.getActiveCubeFace(),U=n.getActiveMipmapLevel(),k=n.state;k.setBlending(Qn),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let q=m!==this.type;q&&g.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(J=>J.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,J=T.length;N<J;N++){let K=T[N],Y=K.shadow;if(Y===void 0){kt("WebGLShadowMap:",K,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;r.copy(Y.mapSize);let at=Y.getFrameExtents();r.multiply(at),s.copy(Y.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/at.x),r.x=s.x*at.x,Y.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/at.y),r.y=s.y*at.y,Y.mapSize.y=s.y));let Z=n.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=Z,Y.map===null||q===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Or){if(K.isPointLight){kt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new mi(r.x,r.y,{format:Bn,type:Ui,minFilter:si,magFilter:si,generateMipmaps:!1}),Y.map.texture.name=K.name+".shadowMap",Y.map.depthTexture=new _n(r.x,r.y,Ri),Y.map.depthTexture.name=K.name+".shadowMapDepth",Y.map.depthTexture.format=fn,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ye,Y.map.depthTexture.magFilter=Ye}else K.isPointLight?(Y.map=new _a(r.x),Y.map.depthTexture=new Xs(r.x,Fi)):(Y.map=new mi(r.x,r.y),Y.map.depthTexture=new _n(r.x,r.y,Fi)),Y.map.depthTexture.name=K.name+".shadowMap",Y.map.depthTexture.format=fn,this.type===$n?(Y.map.depthTexture.compareFunction=Z?zh:Oh,Y.map.depthTexture.minFilter=si,Y.map.depthTexture.magFilter=si):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Ye,Y.map.depthTexture.magFilter=Ye);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==r.x||Y.map.height!==r.y)&&Y.map.setSize(r.x,r.y);let nt=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();K.isPointLight!==!0&&Y.updateMatrices(K,E);let st=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:E.layers;for(let Pt=0;Pt<nt;Pt++){let Xt=Y.getCamera(Pt);if(K.isPointLight){let tt=Y.camera,St=Y.matrix,Rt=K.distance||tt.far;Rt!==tt.far&&(tt.far=Rt,tt.updateProjectionMatrix()),fa.setFromMatrixPosition(K.matrixWorld),tt.position.copy(fa),tu.copy(tt.position),tu.add(db[Pt]),tt.up.copy(fb[Pt]),tt.lookAt(tu),tt.updateMatrixWorld(),St.makeTranslation(-fa.x,-fa.y,-fa.z),Hf.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(Hf,tt.coordinateSystem,tt.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)n.setRenderTarget(Y.map,Pt),n.clear();else{Pt===0&&(n.setRenderTarget(Y.map),n.clear());let tt=Y.getViewport(Pt);a.set(s.x*tt.x,s.y*tt.y,s.x*tt.z,s.y*tt.w),k.viewport(a)}i=Y.getFrustum(Pt),M(g,E,Xt,K,st,this.type)}Y.isPointLightShadow!==!0&&this.type===Or&&x(Y,E),Y.needsUpdate=!1}m=this.type,_.needsUpdate=!1,n.setRenderTarget(F,D,U)};function x(T,g){let E=t.update(y);f.defines.VSM_SAMPLES!==T.blurSamples&&(f.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new mi(r.x,r.y,{format:Bn,type:Ui}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),f.uniforms.shadow_pass.value=T.map.depthTexture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(g,null,E,f,y,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(g,null,E,p,y,null)}function P(T,g,E,F){let D=null,U=E.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(U!==void 0)D=U;else if(D=E.isPointLight===!0?c:l,n.localClippingEnabled&&g.clipShadows===!0&&Array.isArray(g.clippingPlanes)&&g.clippingPlanes.length!==0||g.displacementMap&&g.displacementScale!==0||g.alphaMap&&g.alphaTest>0||g.map&&g.alphaTest>0||g.alphaToCoverage===!0){let k=D.uuid,q=g.uuid,N=h[k];N===void 0&&(N={},h[k]=N);let J=N[q];J===void 0&&(J=D.clone(),N[q]=J,g.addEventListener("dispose",A)),D=J}if(D.visible=g.visible,D.wireframe=g.wireframe,F===Or?D.side=g.shadowSide!==null?g.shadowSide:g.side:D.side=g.shadowSide!==null?g.shadowSide:d[g.side],D.alphaMap=g.alphaMap,D.alphaTest=g.alphaToCoverage===!0?.5:g.alphaTest,D.map=g.map,D.clipShadows=g.clipShadows,D.clippingPlanes=g.clippingPlanes,D.clipIntersection=g.clipIntersection,D.displacementMap=g.displacementMap,D.displacementScale=g.displacementScale,D.displacementBias=g.displacementBias,D.wireframeLinewidth=g.wireframeLinewidth,D.linewidth=g.linewidth,E.isPointLight===!0&&D.isMeshDistanceMaterial===!0){let k=n.properties.get(D);k.light=E}return D}function M(T,g,E,F,D,U){if(T.visible===!1)return;if(T.layers.test(D)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&U===Or)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,T.matrixWorld);let N=t.update(T),J=T.material;if(Array.isArray(J)){let K=N.groups;for(let Y=0,at=K.length;Y<at;Y++){let Z=K[Y],nt=J[Z.materialIndex];if(nt&&nt.visible){let st=P(T,nt,F,U);T.onBeforeShadow(n,T,g,E,N,st,Z),n.renderBufferDirect(E,null,N,st,T,Z),T.onAfterShadow(n,T,g,E,N,st,Z)}}}else if(J.visible){let K=P(T,J,F,U);T.onBeforeShadow(n,T,g,E,N,K,null),n.renderBufferDirect(E,null,N,K,T,null),T.onAfterShadow(n,T,g,E,N,K,null)}}let q=T.children;for(let N=0,J=q.length;N<J;N++)M(q[N],g,E,F,D,U)}function A(T){T.target.removeEventListener("dispose",A);for(let E in h){let F=h[E],D=T.target.uuid;D in F&&(F[D].dispose(),delete F[D])}}}function _b(n,t){function e(){let I=!1,et=new Me,j=null,mt=new Me(0,0,0,0);return{setMask:function(dt){j!==dt&&!I&&(n.colorMask(dt,dt,dt,dt),j=dt)},setLocked:function(dt){I=dt},setClear:function(dt,pt,Nt,Kt,ct){ct===!0&&(dt*=Kt,pt*=Kt,Nt*=Kt),et.set(dt,pt,Nt,Kt),mt.equals(et)===!1&&(n.clearColor(dt,pt,Nt,Kt),mt.copy(et))},reset:function(){I=!1,j=null,mt.set(-1,0,0,0)}}}function i(){let I=!1,et=!1,j=null,mt=null,dt=null;return{setReversed:function(pt){if(et!==pt){let Nt=t.get("EXT_clip_control");pt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),et=pt;let Kt=dt;dt=null,this.setClear(Kt)}},getReversed:function(){return et},setTest:function(pt){pt?Mt(n.DEPTH_TEST):Jt(n.DEPTH_TEST)},setMask:function(pt){j!==pt&&!I&&(n.depthMask(pt),j=pt)},setFunc:function(pt){if(et&&(pt=gf[pt]),mt!==pt){switch(pt){case xo:n.depthFunc(n.NEVER);break;case So:n.depthFunc(n.ALWAYS);break;case Mo:n.depthFunc(n.LESS);break;case Cr:n.depthFunc(n.LEQUAL);break;case Eo:n.depthFunc(n.EQUAL);break;case To:n.depthFunc(n.GEQUAL);break;case Ro:n.depthFunc(n.GREATER);break;case Ao:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}mt=pt}},setLocked:function(pt){I=pt},setClear:function(pt){dt!==pt&&(dt=pt,et&&(pt=1-pt),n.clearDepth(pt))},reset:function(){I=!1,j=null,mt=null,dt=null,et=!1}}}function r(){let I=!1,et=null,j=null,mt=null,dt=null,pt=null,Nt=null,Kt=null,ct=null;return{setTest:function(Lt){I||(Lt?Mt(n.STENCIL_TEST):Jt(n.STENCIL_TEST))},setMask:function(Lt){et!==Lt&&!I&&(n.stencilMask(Lt),et=Lt)},setFunc:function(Lt,jt,vt){(j!==Lt||mt!==jt||dt!==vt)&&(n.stencilFunc(Lt,jt,vt),j=Lt,mt=jt,dt=vt)},setOp:function(Lt,jt,vt){(pt!==Lt||Nt!==jt||Kt!==vt)&&(n.stencilOp(Lt,jt,vt),pt=Lt,Nt=jt,Kt=vt)},setLocked:function(Lt){I=Lt},setClear:function(Lt){ct!==Lt&&(n.clearStencil(Lt),ct=Lt)},reset:function(){I=!1,et=null,j=null,mt=null,dt=null,pt=null,Nt=null,Kt=null,ct=null}}}let s=new e,a=new i,l=new r,c={},h=new WeakMap,u={},d={},f={},p=new WeakMap,w=[],y=null,_=!1,m=null,x=null,P=null,M=null,A=null,T=null,g=null,E=new Wt(0,0,0),F=0,D=!1,U=null,k=null,q=null,N=null,J=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Y=!1,at=0,Z=n.getParameter(n.VERSION);Z.indexOf("WebGL")!==-1?(at=parseFloat(/^WebGL (\d)/.exec(Z)[1]),Y=at>=1):Z.indexOf("OpenGL ES")!==-1&&(at=parseFloat(/^OpenGL ES (\d)/.exec(Z)[1]),Y=at>=2);let nt=null,st={},Pt=n.getParameter(n.SCISSOR_BOX),Xt=n.getParameter(n.VIEWPORT),tt=new Me().fromArray(Pt),St=new Me().fromArray(Xt);function Rt(I,et,j,mt){let dt=new Uint8Array(4),pt=n.createTexture();n.bindTexture(I,pt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Nt=0;Nt<j;Nt++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(et,0,n.RGBA,1,1,mt,0,n.RGBA,n.UNSIGNED_BYTE,dt):n.texImage2D(et+Nt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,dt);return pt}let Bt={};Bt[n.TEXTURE_2D]=Rt(n.TEXTURE_2D,n.TEXTURE_2D,1),Bt[n.TEXTURE_CUBE_MAP]=Rt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Bt[n.TEXTURE_2D_ARRAY]=Rt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Bt[n.TEXTURE_3D]=Rt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),l.setClear(0),Mt(n.DEPTH_TEST),a.setFunc(Cr),hi(!1),Te(bh),Mt(n.CULL_FACE),Ze(Qn);function Mt(I){u[I]!==!0&&(n.enable(I),u[I]=!0)}function Jt(I){u[I]!==!1&&(n.disable(I),u[I]=!1)}function Ie(I,et){return f[I]!==et?(n.bindFramebuffer(I,et),f[I]=et,I===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=et),I===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=et),!0):!1}function zt(I,et){let j=w,mt=!1;if(I){j=p.get(et),j===void 0&&(j=[],p.set(et,j));let dt=I.textures;if(j.length!==dt.length||j[0]!==n.COLOR_ATTACHMENT0){for(let pt=0,Nt=dt.length;pt<Nt;pt++)j[pt]=n.COLOR_ATTACHMENT0+pt;j.length=dt.length,mt=!0}}else j[0]!==n.BACK&&(j[0]=n.BACK,mt=!0);mt&&n.drawBuffers(j)}function de(I){return y!==I?(n.useProgram(I),y=I,!0):!1}let pe={[tr]:n.FUNC_ADD,[Od]:n.FUNC_SUBTRACT,[zd]:n.FUNC_REVERSE_SUBTRACT};pe[kd]=n.MIN,pe[Gd]=n.MAX;let ne={[Vd]:n.ZERO,[Hd]:n.ONE,[Wd]:n.SRC_COLOR,[Sh]:n.SRC_ALPHA,[jd]:n.SRC_ALPHA_SATURATE,[Jd]:n.DST_COLOR,[qd]:n.DST_ALPHA,[Xd]:n.ONE_MINUS_SRC_COLOR,[Mh]:n.ONE_MINUS_SRC_ALPHA,[Zd]:n.ONE_MINUS_DST_COLOR,[Yd]:n.ONE_MINUS_DST_ALPHA,[Kd]:n.CONSTANT_COLOR,[$d]:n.ONE_MINUS_CONSTANT_COLOR,[Qd]:n.CONSTANT_ALPHA,[tf]:n.ONE_MINUS_CONSTANT_ALPHA};function Ze(I,et,j,mt,dt,pt,Nt,Kt,ct,Lt){if(I===Qn){_===!0&&(Jt(n.BLEND),_=!1);return}if(_===!1&&(Mt(n.BLEND),_=!0),I!==Bd){if(I!==m||Lt!==D){if((x!==tr||A!==tr)&&(n.blendEquation(n.FUNC_ADD),x=tr,A=tr),Lt)switch(I){case zr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFunc(n.ONE,n.ONE);break;case vh:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xh:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Gt("WebGLState: Invalid blending: ",I);break}else switch(I){case zr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case yh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case vh:Gt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case xh:Gt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Gt("WebGLState: Invalid blending: ",I);break}P=null,M=null,T=null,g=null,E.set(0,0,0),F=0,m=I,D=Lt}return}dt=dt||et,pt=pt||j,Nt=Nt||mt,(et!==x||dt!==A)&&(n.blendEquationSeparate(pe[et],pe[dt]),x=et,A=dt),(j!==P||mt!==M||pt!==T||Nt!==g)&&(n.blendFuncSeparate(ne[j],ne[mt],ne[pt],ne[Nt]),P=j,M=mt,T=pt,g=Nt),(Kt.equals(E)===!1||ct!==F)&&(n.blendColor(Kt.r,Kt.g,Kt.b,ct),E.copy(Kt),F=ct),m=I,D=!1}function Ue(I,et){I.side===tn?Jt(n.CULL_FACE):Mt(n.CULL_FACE);let j=I.side===$e;et&&(j=!j),hi(j),I.blending===zr&&I.transparent===!1?Ze(Qn):Ze(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),s.setMask(I.colorWrite);let mt=I.stencilWrite;l.setTest(mt),mt&&(l.setMask(I.stencilWriteMask),l.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),l.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ge(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):Jt(n.SAMPLE_ALPHA_TO_COVERAGE)}function hi(I){U!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),U=I)}function Te(I){I!==Ld?(Mt(n.CULL_FACE),I!==k&&(I===bh?n.cullFace(n.BACK):I===Fd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Jt(n.CULL_FACE),k=I}function Wi(I){I!==q&&(Y&&n.lineWidth(I),q=I)}function Ge(I,et,j){I?(Mt(n.POLYGON_OFFSET_FILL),(N!==et||J!==j)&&(N=et,J=j,a.getReversed()&&(et=-et,j=-j),n.polygonOffset(et,j))):Jt(n.POLYGON_OFFSET_FILL)}function yi(I){I?Mt(n.SCISSOR_TEST):Jt(n.SCISSOR_TEST)}function vi(I){I===void 0&&(I=n.TEXTURE0+K-1),nt!==I&&(n.activeTexture(I),nt=I)}function xi(I,et,j){j===void 0&&(nt===null?j=n.TEXTURE0+K-1:j=nt);let mt=st[j];mt===void 0&&(mt={type:void 0,texture:void 0},st[j]=mt),(mt.type!==I||mt.texture!==et)&&(nt!==j&&(n.activeTexture(j),nt=j),n.bindTexture(I,et||Bt[I]),mt.type=I,mt.texture=et)}function B(){let I=st[nt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Si(){try{n.compressedTexImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function xe(){try{n.compressedTexImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Se(){try{n.texSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function yt(){try{n.texSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Be(){try{n.compressedTexSubImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function Ht(){try{n.texStorage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function R(){try{n.texStorage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function b(){try{n.texImage2D(...arguments)}catch(I){Gt("WebGLState:",I)}}function V(){try{n.texImage3D(...arguments)}catch(I){Gt("WebGLState:",I)}}function ot(I){return d[I]!==void 0?d[I]:n.getParameter(I)}function it(I,et){d[I]!==et&&(n.pixelStorei(I,et),d[I]=et)}function ft(I){tt.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),tt.copy(I))}function wt(I){St.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),St.copy(I))}function $(I,et){let j=h.get(et);j===void 0&&(j=new WeakMap,h.set(et,j));let mt=j.get(I);mt===void 0&&(mt=n.getUniformBlockIndex(et,I.name),n.uniformBlockBinding(et,mt,mt),j.set(I,mt))}function Q(I,et,j){let dt=h.get(et).get(I);c[dt]!==j&&(n.bindBufferBase(n.UNIFORM_BUFFER,dt,j),c[dt]=j)}function _t(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},d={},nt=null,st={},f={},c={},p=new WeakMap,w=[],y=null,_=!1,m=null,x=null,P=null,M=null,A=null,T=null,g=null,E=new Wt(0,0,0),F=0,D=!1,U=null,k=null,q=null,N=null,J=null,tt.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),l.reset()}return{buffers:{color:s,depth:a,stencil:l},enable:Mt,disable:Jt,bindFramebuffer:Ie,drawBuffers:zt,useProgram:de,setBlending:Ze,setMaterial:Ue,setFlipSided:hi,setCullFace:Te,setLineWidth:Wi,setPolygonOffset:Ge,setScissorTest:yi,activeTexture:vi,bindTexture:xi,unbindTexture:B,compressedTexImage2D:Si,compressedTexImage3D:xe,texImage2D:b,texImage3D:V,pixelStorei:it,getParameter:ot,updateUBOMapping:$,uniformBlockBinding:Q,texStorage2D:Ht,texStorage3D:R,texSubImage2D:Se,texSubImage3D:yt,compressedTexSubImage2D:Be,compressedTexSubImage3D:Ot,scissor:ft,viewport:wt,reset:_t}}function mb(n,t,e,i,r,s,a){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Yt,u=new WeakMap,d=new Set,f,p=new WeakMap,w=new Set,y=new FinalizationRegistry(R=>w.delete(R)),_=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(R,b){return _?new OffscreenCanvas(R,b):Ls("canvas")}function x(R,b,V){let ot=1,it=Ht(R);if((it.width>V||it.height>V)&&(ot=V/Math.max(it.width,it.height)),ot<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(ot*it.width),wt=Math.floor(ot*it.height);f===void 0&&(f=m(ft,wt));let $=b?m(ft,wt):f;return $.width=ft,$.height=wt,$.getContext("2d").drawImage(R,0,0,ft,wt),kt("WebGLRenderer: Texture has been resized from ("+it.width+"x"+it.height+") to ("+ft+"x"+wt+")."),$}else return"data"in R&&kt("WebGLRenderer: Image in DataTexture is too big ("+it.width+"x"+it.height+")."),R;return R}function P(R){return R.generateMipmaps}function M(R){n.generateMipmap(R)}function A(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(R,b,V,ot,it,ft=!1){if(R!==null){if(n[R]!==void 0)return n[R];kt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let wt;ot&&(wt=t.get("EXT_texture_norm16"),wt||kt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let $=b;if(b===n.RED&&(V===n.FLOAT&&($=n.R32F),V===n.HALF_FLOAT&&($=n.R16F),V===n.UNSIGNED_BYTE&&($=n.R8),V===n.UNSIGNED_SHORT&&wt&&($=wt.R16_EXT),V===n.SHORT&&wt&&($=wt.R16_SNORM_EXT)),b===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.R8UI),V===n.UNSIGNED_SHORT&&($=n.R16UI),V===n.UNSIGNED_INT&&($=n.R32UI),V===n.BYTE&&($=n.R8I),V===n.SHORT&&($=n.R16I),V===n.INT&&($=n.R32I)),b===n.RG&&(V===n.FLOAT&&($=n.RG32F),V===n.HALF_FLOAT&&($=n.RG16F),V===n.UNSIGNED_BYTE&&($=n.RG8),V===n.UNSIGNED_SHORT&&wt&&($=wt.RG16_EXT),V===n.SHORT&&wt&&($=wt.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RG8UI),V===n.UNSIGNED_SHORT&&($=n.RG16UI),V===n.UNSIGNED_INT&&($=n.RG32UI),V===n.BYTE&&($=n.RG8I),V===n.SHORT&&($=n.RG16I),V===n.INT&&($=n.RG32I)),b===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGB8UI),V===n.UNSIGNED_SHORT&&($=n.RGB16UI),V===n.UNSIGNED_INT&&($=n.RGB32UI),V===n.BYTE&&($=n.RGB8I),V===n.SHORT&&($=n.RGB16I),V===n.INT&&($=n.RGB32I)),b===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&($=n.RGBA8UI),V===n.UNSIGNED_SHORT&&($=n.RGBA16UI),V===n.UNSIGNED_INT&&($=n.RGBA32UI),V===n.BYTE&&($=n.RGBA8I),V===n.SHORT&&($=n.RGBA16I),V===n.INT&&($=n.RGBA32I)),b===n.RGB&&(V===n.UNSIGNED_SHORT&&wt&&($=wt.RGB16_EXT),V===n.SHORT&&wt&&($=wt.RGB16_SNORM_EXT),V===n.UNSIGNED_INT_5_9_9_9_REV&&($=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&($=n.R11F_G11F_B10F)),b===n.RGBA){let Q=ft?Ns:ae.getTransfer(it);V===n.FLOAT&&($=n.RGBA32F),V===n.HALF_FLOAT&&($=n.RGBA16F),V===n.UNSIGNED_BYTE&&($=Q===he?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT&&wt&&($=wt.RGBA16_EXT),V===n.SHORT&&wt&&($=wt.RGBA16_SNORM_EXT),V===n.UNSIGNED_SHORT_4_4_4_4&&($=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&($=n.RGB5_A1)}return($===n.R16F||$===n.R32F||$===n.RG16F||$===n.RG32F||$===n.RGBA16F||$===n.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function g(R,b){let V;return R?b===null||b===Fi||b===ir?V=n.DEPTH24_STENCIL8:b===Ri?V=n.DEPTH32F_STENCIL8:b===Gr&&(V=n.DEPTH24_STENCIL8,kt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Fi||b===ir?V=n.DEPTH_COMPONENT24:b===Ri?V=n.DEPTH_COMPONENT32F:b===Gr&&(V=n.DEPTH_COMPONENT16),V}function E(R,b){return P(R)===!0||R.isFramebufferTexture&&R.minFilter!==Ye&&R.minFilter!==si?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function F(R){let b=new WeakRef(R);i.get(R).__ref=b,w.add(b),y.register(R,b,b)}function D(R){let b=i.get(R).__ref;b!==void 0&&(w.delete(b),y.unregister(b))}function U(R){q(R.target)}function k(R){N(R.target)}function q(R){R.removeEventListener("dispose",U),D(R),K(R),R.isVideoTexture&&u.delete(R),R.isHTMLTexture&&d.delete(R)}function N(R){R.removeEventListener("dispose",k),D(R),at(R)}function J(){for(let R of w){let b=R.deref();b!==void 0&&(b.isRenderTarget===!0?N(b):q(b))}w.clear(),d.clear()}function K(R){let b=i.get(R);if(b.__webglInit===void 0)return;let V=R.source,ot=p.get(V);if(ot){let it=ot[b.__cacheKey];it.usedTimes--,it.usedTimes===0&&Y(R),Object.keys(ot).length===0&&p.delete(V)}i.remove(R)}function Y(R){let b=i.get(R);n.deleteTexture(b.__webglTexture);let V=R.source,ot=p.get(V);delete ot[b.__cacheKey],a.memory.textures--}function at(R){let b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();let V=R.depthTexture;if(V&&V.renderTarget===R&&q(V),R.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(b.__webglFramebuffer[it]))for(let ft=0;ft<b.__webglFramebuffer[it].length;ft++)n.deleteFramebuffer(b.__webglFramebuffer[it][ft]);else n.deleteFramebuffer(b.__webglFramebuffer[it]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[it])}else{if(Array.isArray(b.__webglFramebuffer))for(let it=0;it<b.__webglFramebuffer.length;it++)n.deleteFramebuffer(b.__webglFramebuffer[it]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let it=0;it<b.__webglColorRenderbuffer.length;it++)b.__webglColorRenderbuffer[it]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[it]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}let ot=R.textures;for(let it=0,ft=ot.length;it<ft;it++){let wt=i.get(ot[it]);wt.__webglTexture&&(n.deleteTexture(wt.__webglTexture),a.memory.textures--),i.remove(ot[it])}i.remove(R)}let Z=0;function nt(){Z=0}function st(){return Z}function Pt(R){Z=R}function Xt(){let R=Z;return R>=r.maxTextures&&kt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),Z+=1,R}function tt(R){let b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function St(R,b){let V=i.get(R);if(R.isVideoTexture&&Be(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let ot=R.image;if(ot===null)kt("WebGLRenderer: Texture marked for update but no image data found.");else if(ot.complete===!1)kt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ue(V,R,b);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+b)}function Rt(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Ue(V,R,b);return}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+b)}function Bt(R,b){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){Ue(V,R,b);return}e.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+b)}function Mt(R,b){let V=i.get(R);if(R.version>0&&V.__version!==R.version){hi(V,R,b);return}e.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+b)}let Jt={[Pr]:n.REPEAT,[qi]:n.CLAMP_TO_EDGE,[Co]:n.MIRRORED_REPEAT},Ie={[Ye]:n.NEAREST,[rf]:n.NEAREST_MIPMAP_NEAREST,[ra]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[el]:n.LINEAR_MIPMAP_NEAREST,[mn]:n.LINEAR_MIPMAP_LINEAR},zt={[lf]:n.NEVER,[kh]:n.ALWAYS,[cf]:n.LESS,[Oh]:n.LEQUAL,[hf]:n.EQUAL,[zh]:n.GEQUAL,[uf]:n.GREATER,[df]:n.NOTEQUAL};function de(R,b){if(b.type===Ri&&t.has("OES_texture_float_linear")===!1&&(b.magFilter===si||b.magFilter===el||b.magFilter===ra||b.magFilter===mn||b.minFilter===si||b.minFilter===el||b.minFilter===ra||b.minFilter===mn)&&kt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Jt[b.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Jt[b.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Jt[b.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,Ie[b.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,Ie[b.minFilter]),b.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,zt[b.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Ye||b.minFilter!==ra&&b.minFilter!==mn||b.type===Ri&&t.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function pe(R,b){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",U),F(b));let ot=b.source,it=p.get(ot);it===void 0&&(it={},p.set(ot,it));let ft=tt(b);if(ft!==R.__cacheKey){it[ft]===void 0&&(it[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,V=!0),it[ft].usedTimes++;let wt=it[R.__cacheKey];wt!==void 0&&(it[R.__cacheKey].usedTimes--,wt.usedTimes===0&&Y(b)),R.__cacheKey=ft,R.__webglTexture=it[ft].texture}return V}function ne(R,b,V){return Math.floor(Math.floor(R/V)/b)}function Ze(R,b,V,ot){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,V,ot,b.data);else{ft.sort((I,et)=>I.start-et.start);let wt=0;for(let I=1;I<ft.length;I++){let et=ft[wt],j=ft[I],mt=et.start+et.count,dt=ne(j.start,b.width,4),pt=ne(et.start,b.width,4);j.start<=mt+1&&dt===pt&&ne(j.start+j.count-1,b.width,4)===dt?et.count=Math.max(et.count,j.start+j.count-et.start):(++wt,ft[wt]=j)}ft.length=wt+1;let $=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),_t=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let I=0,et=ft.length;I<et;I++){let j=ft[I],mt=Math.floor(j.start/4),dt=Math.ceil(j.count/4),pt=mt%b.width,Nt=Math.floor(mt/b.width),Kt=dt,ct=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Nt),e.texSubImage2D(n.TEXTURE_2D,0,pt,Nt,Kt,ct,V,ot,b.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,$),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,_t)}}function Ue(R,b,V){let ot=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(ot=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(ot=n.TEXTURE_3D);let it=pe(R,b),ft=b.source;e.bindTexture(ot,R.__webglTexture,n.TEXTURE0+V);let wt=i.get(ft);if(ft.version!==wt.__version||it===!0){if(e.activeTexture(n.TEXTURE0+V),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){let ct=ae.getPrimaries(ae.workingColorSpace),Lt=b.colorSpace===wn?null:ae.getPrimaries(b.colorSpace),jt=b.colorSpace===wn||ct===Lt?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,jt)}e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let Q=x(b.image,!1,r.maxTextureSize);Q=Ot(b,Q);let _t=s.convert(b.format,b.colorSpace),I=s.convert(b.type),et=T(b.internalFormat,_t,I,b.normalized,b.colorSpace,b.isVideoTexture);de(ot,b);let j,mt=b.mipmaps,dt=b.isVideoTexture!==!0,pt=wt.__version===void 0||it===!0,Nt=ft.dataReady,Kt=E(b,Q);if(b.isDepthTexture)et=g(b.format===gn,b.type),pt&&(dt?e.texStorage2D(n.TEXTURE_2D,1,et,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,_t,I,null));else if(b.isDataTexture)if(mt.length>0){dt&&pt&&e.texStorage2D(n.TEXTURE_2D,Kt,et,mt[0].width,mt[0].height);for(let ct=0,Lt=mt.length;ct<Lt;ct++)j=mt[ct],dt?Nt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,_t,I,j.data):e.texImage2D(n.TEXTURE_2D,ct,et,j.width,j.height,0,_t,I,j.data);b.generateMipmaps=!1}else dt?(pt&&e.texStorage2D(n.TEXTURE_2D,Kt,et,Q.width,Q.height),Nt&&Ze(b,Q,_t,I)):e.texImage2D(n.TEXTURE_2D,0,et,Q.width,Q.height,0,_t,I,Q.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){dt&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,et,mt[0].width,mt[0].height,Q.depth);for(let ct=0,Lt=mt.length;ct<Lt;ct++)if(j=mt[ct],b.format!==Bi)if(_t!==null)if(dt){if(Nt)if(b.layerUpdates.size>0){let jt=Yh(j.width,j.height,b.format,b.type);for(let vt of b.layerUpdates){let fe=j.data.subarray(vt*jt/j.data.BYTES_PER_ELEMENT,(vt+1)*jt/j.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,vt,j.width,j.height,1,_t,fe)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,Q.depth,_t,j.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ct,et,j.width,j.height,Q.depth,0,j.data,0,0);else kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else dt?Nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ct,0,0,0,j.width,j.height,Q.depth,_t,I,j.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ct,et,j.width,j.height,Q.depth,0,_t,I,j.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{dt&&pt&&e.texStorage2D(n.TEXTURE_2D,Kt,et,mt[0].width,mt[0].height);for(let ct=0,Lt=mt.length;ct<Lt;ct++)j=mt[ct],b.format!==Bi?_t!==null?dt?Nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,_t,j.data):e.compressedTexImage2D(n.TEXTURE_2D,ct,et,j.width,j.height,0,j.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):dt?Nt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,j.width,j.height,_t,I,j.data):e.texImage2D(n.TEXTURE_2D,ct,et,j.width,j.height,0,_t,I,j.data)}else if(b.isDataArrayTexture)if(dt){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,et,Q.width,Q.height,Q.depth),Nt)if(b.layerUpdates.size>0){let ct=Yh(Q.width,Q.height,b.format,b.type);for(let Lt of b.layerUpdates){let jt=Q.data.subarray(Lt*ct/Q.data.BYTES_PER_ELEMENT,(Lt+1)*ct/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Lt,Q.width,Q.height,1,_t,I,jt)}b.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,_t,I,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,et,Q.width,Q.height,Q.depth,0,_t,I,Q.data);else if(b.isData3DTexture)dt?(pt&&e.texStorage3D(n.TEXTURE_3D,Kt,et,Q.width,Q.height,Q.depth),Nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,_t,I,Q.data)):e.texImage3D(n.TEXTURE_3D,0,et,Q.width,Q.height,Q.depth,0,_t,I,Q.data);else if(b.isFramebufferTexture){if(pt)if(dt)e.texStorage2D(n.TEXTURE_2D,Kt,et,Q.width,Q.height);else{let ct=Q.width,Lt=Q.height;for(let jt=0;jt<Kt;jt++)e.texImage2D(n.TEXTURE_2D,jt,et,ct,Lt,0,_t,I,null),ct>>=1,Lt>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){let ct=n.canvas;if(ct.hasAttribute("layoutsubtree")||ct.setAttribute("layoutsubtree","true"),Q.parentNode!==ct){ct.appendChild(Q),d.add(b),ct.onpaint=Lt=>{let jt=Lt.changedElements;for(let vt of d)jt.includes(vt.image)&&(vt.needsUpdate=!0)},ct.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,Q);else{let jt=n.RGBA,vt=n.RGBA,fe=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,jt,vt,fe,Q)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(mt.length>0){if(dt&&pt){let ct=Ht(mt[0]);e.texStorage2D(n.TEXTURE_2D,Kt,et,ct.width,ct.height)}for(let ct=0,Lt=mt.length;ct<Lt;ct++)j=mt[ct],dt?Nt&&e.texSubImage2D(n.TEXTURE_2D,ct,0,0,_t,I,j):e.texImage2D(n.TEXTURE_2D,ct,et,_t,I,j);b.generateMipmaps=!1}else if(dt){if(pt){let ct=Ht(Q);e.texStorage2D(n.TEXTURE_2D,Kt,et,ct.width,ct.height)}Nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,I,Q)}else e.texImage2D(n.TEXTURE_2D,0,et,_t,I,Q);P(b)&&b.mipmapsAutoUpdate===!0&&M(ot),wt.__version=ft.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function hi(R,b,V){if(b.image.length!==6)return;let ot=pe(R,b),it=b.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let ft=i.get(it);if(it.version!==ft.__version||ot===!0){e.activeTexture(n.TEXTURE0+V);let wt=ae.getPrimaries(ae.workingColorSpace),$=b.colorSpace===wn?null:ae.getPrimaries(b.colorSpace),Q=b.colorSpace===wn||wt===$?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let _t=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,et=[];for(let vt=0;vt<6;vt++)!_t&&!I?et[vt]=x(b.image[vt],!0,r.maxCubemapSize):et[vt]=I?b.image[vt].image:b.image[vt],et[vt]=Ot(b,et[vt]);let j=et[0],mt=s.convert(b.format,b.colorSpace),dt=s.convert(b.type),pt=T(b.internalFormat,mt,dt,b.normalized,b.colorSpace),Nt=b.isVideoTexture!==!0,Kt=ft.__version===void 0||ot===!0,ct=it.dataReady,Lt=E(b,j);de(n.TEXTURE_CUBE_MAP,b);let jt;if(b.isDepthTexture){if(pt=g(b.format===gn,b.type),Kt)if(Nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,j.width,j.height);else for(let vt=0;vt<6;vt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,j.width,j.height,0,mt,dt,null)}else if(_t){Nt&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,pt,j.width,j.height);for(let vt=0;vt<6;vt++){jt=et[vt].mipmaps;for(let fe=0;fe<jt.length;fe++){let Ve=jt[fe];b.format!==Bi?mt!==null?Nt?ct&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,0,0,Ve.width,Ve.height,mt,Ve.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,pt,Ve.width,Ve.height,0,Ve.data):kt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,0,0,Ve.width,Ve.height,mt,dt,Ve.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe,pt,Ve.width,Ve.height,0,mt,dt,Ve.data)}}}else{if(jt=b.mipmaps,Nt&&Kt){jt.length>0&&Lt++;let vt=Ht(et[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Lt,pt,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(I){Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et[vt].width,et[vt].height,mt,dt,et[vt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,et[vt].width,et[vt].height,0,mt,dt,et[vt].data);for(let fe=0;fe<jt.length;fe++){let xn=jt[fe].image[vt].image;Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,0,0,xn.width,xn.height,mt,dt,xn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,pt,xn.width,xn.height,0,mt,dt,xn.data)}}else{Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,mt,dt,et[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,pt,mt,dt,et[vt]);for(let fe=0;fe<jt.length;fe++){let Ve=jt[fe];Nt?ct&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,0,0,mt,dt,Ve.image[vt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+vt,fe+1,pt,mt,dt,Ve.image[vt])}}}P(b)&&b.mipmapsAutoUpdate===!0&&M(n.TEXTURE_CUBE_MAP),ft.__version=it.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Te(R,b,V,ot,it,ft){let wt=s.convert(V.format,V.colorSpace),$=s.convert(V.type),Q=T(V.internalFormat,wt,$,V.normalized,V.colorSpace),_t=i.get(b),I=i.get(V);if(I.__renderTarget=b,!_t.__hasExternalTextures){let et=Math.max(1,b.width>>ft),j=Math.max(1,b.height>>ft);it===n.TEXTURE_3D||it===n.TEXTURE_2D_ARRAY?e.texImage3D(it,ft,Q,et,j,b.depth,0,wt,$,null):e.texImage2D(it,ft,Q,et,j,0,wt,$,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),yt(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ot,it,I.__webglTexture,0,Se(b)):(it===n.TEXTURE_2D||it>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&it<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ot,it,I.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Wi(R,b,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),b.depthBuffer){let ot=b.depthTexture,it=ot&&ot.isDepthTexture?ot.type:null,ft=g(b.stencilBuffer,it),wt=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;yt(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(b),ft,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(b),ft,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ft,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,wt,n.RENDERBUFFER,R)}else{let ot=b.textures;for(let it=0;it<ot.length;it++){let ft=ot[it],wt=s.convert(ft.format,ft.colorSpace),$=s.convert(ft.type),Q=T(ft.internalFormat,wt,$,ft.normalized,ft.colorSpace);yt(b)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Se(b),Q,b.width,b.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,Se(b),Q,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,Q,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ge(R,b,V){let ot=b.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let it=i.get(b.depthTexture);it.__renderTarget=b;let ft=ot?b.depthTexture.image[0]:b.depthTexture.image;(!it.__webglTexture||ft.width!==b.width||ft.height!==b.height)&&(ft.width=b.width,ft.height=b.height,b.depthTexture.needsUpdate=!0),ot?Mt(b.depthTexture,0):St(b.depthTexture,0);let wt=it.__webglTexture,$=Se(b),Q=ot?n.TEXTURE_CUBE_MAP_POSITIVE_X+V:n.TEXTURE_2D,_t=b.depthTexture.format===gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===fn)yt(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,wt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,wt,0);else if(b.depthTexture.format===gn)yt(b)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,_t,Q,wt,0,$):n.framebufferTexture2D(n.FRAMEBUFFER,_t,Q,wt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function yi(R){let b=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){let ot=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),ot){let it=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,ot.removeEventListener("dispose",it)};ot.addEventListener("dispose",it),b.__depthDisposeCallback=it}b.__boundDepthTexture=ot}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(V)for(let ot=0;ot<6;ot++)Ge(b.__webglFramebuffer[ot],R,ot);else R.texture.mipmaps.length>0?Ge(b.__webglFramebuffer[0],R,0):Ge(b.__webglFramebuffer,R,0);else if(V){b.__webglDepthbuffer=[];for(let ot=0;ot<6;ot++)if(e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[ot]),b.__webglDepthbuffer[ot]===void 0)b.__webglDepthbuffer[ot]=n.createRenderbuffer(),Wi(b.__webglDepthbuffer[ot],R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer[ot];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),Wi(b.__webglDepthbuffer,R,!1);else{let it=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,it,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function vi(R,b,V){let ot=i.get(R);b!==void 0&&Te(ot.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&yi(R)}function xi(R){let b=R.texture,V=i.get(R),ot=i.get(b);R.addEventListener("dispose",k),F(R);let it=R.textures,ft=R.isWebGLCubeRenderTarget===!0,wt=it.length>1;if(wt||(ot.__webglTexture===void 0&&(ot.__webglTexture=n.createTexture()),ot.__version=b.version,a.memory.textures++),ft){V.__webglFramebuffer=[];for(let $=0;$<6;$++)if(b.mipmaps.length>0){V.__webglFramebuffer[$]=[];for(let Q=0;Q<b.mipmaps.length;Q++)V.__webglFramebuffer[$][Q]=n.createFramebuffer()}else V.__webglFramebuffer[$]=n.createFramebuffer()}else{if(b.mipmaps.length>0){V.__webglFramebuffer=[];for(let $=0;$<b.mipmaps.length;$++)V.__webglFramebuffer[$]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(wt)for(let $=0,Q=it.length;$<Q;$++){let _t=i.get(it[$]);_t.__webglTexture===void 0&&(_t.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&yt(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let $=0;$<it.length;$++){let Q=it[$];V.__webglColorRenderbuffer[$]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[$]);let _t=s.convert(Q.format,Q.colorSpace),I=s.convert(Q.type),et=T(Q.internalFormat,_t,I,Q.normalized,Q.colorSpace,R.isXRRenderTarget===!0),j=Se(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,j,et,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+$,n.RENDERBUFFER,V.__webglColorRenderbuffer[$])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),Wi(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,ot.__webglTexture),de(n.TEXTURE_CUBE_MAP,b);for(let $=0;$<6;$++)if(b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Te(V.__webglFramebuffer[$][Q],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Q);else Te(V.__webglFramebuffer[$],R,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0);P(b)?M(n.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}else if(wt){for(let $=0,Q=it.length;$<Q;$++){let _t=it[$],I=i.get(_t),et=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(et=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(et,I.__webglTexture),de(et,_t),Te(V.__webglFramebuffer,R,_t,n.COLOR_ATTACHMENT0+$,et,0),P(_t)&&M(et)}e.unbindTexture()}else{let $=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&($=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture($,ot.__webglTexture),de($,b),b.mipmaps.length>0)for(let Q=0;Q<b.mipmaps.length;Q++)Te(V.__webglFramebuffer[Q],R,b,n.COLOR_ATTACHMENT0,$,Q);else Te(V.__webglFramebuffer,R,b,n.COLOR_ATTACHMENT0,$,0);P(b)?M($):b.mipmaps.length>0&&n.texParameteri($,n.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&yi(R)}function B(R){let b=R.textures;for(let V=0,ot=b.length;V<ot;V++){let it=b[V];if(P(it)&&it.mipmapsAutoUpdate===!0){let ft=A(R),wt=i.get(it).__webglTexture;e.bindTexture(ft,wt),M(ft),e.unbindTexture()}}}let Si=[];function xe(R){if(R.samples>0){if(yt(R)===!1){let b=R.textures,V=R.width,ot=R.height,it=n.COLOR_BUFFER_BIT,ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,wt=i.get(R),$=b.length>1;if($)for(let _t=0;_t<b.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let _t=0;_t<b.length;_t++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(it|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(it|=n.STENCIL_BUFFER_BIT)),$){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let I=i.get(b[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,I,0)}n.blitFramebuffer(0,0,V,ot,0,0,V,ot,it,n.NEAREST),c===!0&&(Si.length=0,Si.push(n.COLOR_ATTACHMENT0+_t),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Si.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Si))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),$)for(let _t=0;_t<b.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,wt.__webglColorRenderbuffer[_t]);let I=i.get(b[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,wt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,I,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){let b=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function Se(R){return Math.min(r.maxSamples,R.samples)}function yt(R){let b=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Be(R){let b=a.render.frame;u.get(R)!==b&&(u.set(R,b),R.update())}function Ot(R,b){let V=R.colorSpace,ot=R.format,it=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==Ds&&V!==wn&&(ae.getTransfer(V)===he?(ot!==Bi||it!==ui)&&kt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Gt("WebGLTextures: Unsupported texture color space:",V)),b}function Ht(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(h.width=R.naturalWidth||R.width,h.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(h.width=R.displayWidth,h.height=R.displayHeight):(h.width=R.width,h.height=R.height),h}this.allocateTextureUnit=Xt,this.resetTextureUnits=nt,this.getTextureUnits=st,this.setTextureUnits=Pt,this.setTexture2D=St,this.setTexture2DArray=Rt,this.setTexture3D=Bt,this.setTextureCube=Mt,this.rebindTextures=vi,this.setupRenderTarget=xi,this.updateRenderTargetMipmap=B,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=yi,this.setupFrameBufferTexture=Te,this.useMultisampledRTT=yt,this.dispose=J}function gb(n,t){function e(i,r=wn){let s,a=ae.getTransfer(r);if(i===ui)return n.UNSIGNED_BYTE;if(i===nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===rl)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Lh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dh)return n.BYTE;if(i===Nh)return n.SHORT;if(i===Gr)return n.UNSIGNED_SHORT;if(i===il)return n.INT;if(i===Fi)return n.UNSIGNED_INT;if(i===Ri)return n.FLOAT;if(i===Ui)return n.HALF_FLOAT;if(i===Uh)return n.ALPHA;if(i===Bh)return n.RGB;if(i===Bi)return n.RGBA;if(i===fn)return n.DEPTH_COMPONENT;if(i===gn)return n.DEPTH_STENCIL;if(i===sl)return n.RED;if(i===al)return n.RED_INTEGER;if(i===Bn)return n.RG;if(i===ol)return n.RG_INTEGER;if(i===ll)return n.RGBA_INTEGER;if(i===sa||i===aa||i===oa||i===la)if(a===he)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===aa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===oa)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===la)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cl||i===hl||i===ul||i===dl)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===cl)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hl)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ul)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===dl)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fl||i===pl||i===_l||i===ml||i===gl||i===ca||i===wl)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(i===fl||i===pl)return a===he?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_l)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===ml)return s.COMPRESSED_R11_EAC;if(i===gl)return s.COMPRESSED_SIGNED_R11_EAC;if(i===ca)return s.COMPRESSED_RG11_EAC;if(i===wl)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===bl||i===yl||i===vl||i===xl||i===Sl||i===Ml||i===El||i===Tl||i===Rl||i===Al||i===Cl||i===Pl||i===Il||i===Dl)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(i===bl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===yl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===xl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Sl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ml)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===El)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Tl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Rl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Al)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Cl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Pl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Il)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Dl)return a===he?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Nl||i===Ll||i===Fl)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(i===Nl)return a===he?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ll)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fl)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ul||i===Bl||i===ha||i===Ol)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ul)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bl)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ha)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ol)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ir?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var wb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,bb=`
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

}`,ou=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new qs(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $i({vertexShader:wb,fragmentShader:bb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new be(new jn(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},lu=class extends Yi{constructor(t,e){super();let i=this,r=null,s=1,a=null,l="local-floor",c=1,h=null,u=null,d=null,f=null,p=null,w=null,y=typeof XRWebGLBinding<"u",_=new ou,m={},x=e.getContextAttributes(),P=null,M=null,A=[],T=[],g=new Yt,E=null,F=null,D=new Ke;D.viewport=new Me;let U=new Ke;U.viewport=new Me;let k=[D,U],q=new jo,N=null,J=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(tt){let St=A[tt];return St===void 0&&(St=new Lr,A[tt]=St),St.getTargetRaySpace()},this.getControllerGrip=function(tt){let St=A[tt];return St===void 0&&(St=new Lr,A[tt]=St),St.getGripSpace()},this.getHand=function(tt){let St=A[tt];return St===void 0&&(St=new Lr,A[tt]=St),St.getHandSpace()};function K(tt){let St=T.indexOf(tt.inputSource);if(St===-1)return;let Rt=A[St];Rt!==void 0&&(Rt.update(tt.inputSource,tt.frame,h||a),Rt.dispatchEvent({type:tt.type,data:tt.inputSource}))}function Y(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",Y),r.removeEventListener("inputsourceschange",at);for(let tt=0;tt<A.length;tt++){let St=T[tt];St!==null&&(T[tt]=null,A[tt].disconnect(St))}N=null,J=null,_.reset();for(let tt in m)delete m[tt];if(t.setRenderTarget(P),p=null,f=null,d=null,r=null,M=null,Xt.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(g.width,g.height,!1),F!==null){let tt=F.camera;tt.fov=F.fov,tt.zoom=F.zoom,tt.updateProjectionMatrix(),F=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(tt){s=tt,i.isPresenting===!0&&kt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(tt){l=tt,i.isPresenting===!0&&kt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(tt){h=tt},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,e)),d},this.getFrame=function(){return w},this.getSession=function(){return r},this.setSession=async function(tt){if(r=tt,r!==null){if(P=t.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",Y),r.addEventListener("inputsourceschange",at),x.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(g),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Rt=null,Bt=null,Mt=null;x.depth&&(Mt=x.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Rt=x.stencil?gn:fn,Bt=x.stencil?ir:Fi);let Jt={colorFormat:e.RGBA8,depthFormat:Mt,scaleFactor:s};d=this.getBinding(),f=d.createProjectionLayer(Jt),r.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new mi(f.textureWidth,f.textureHeight,{format:Bi,type:ui,depthTexture:new _n(f.textureWidth,f.textureHeight,Bt,void 0,void 0,void 0,void 0,void 0,void 0,Rt),stencilBuffer:x.stencil,colorSpace:t.outputColorSpace,samples:x.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}else{let Rt={antialias:x.antialias,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,e,Rt),r.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new mi(p.framebufferWidth,p.framebufferHeight,{format:Bi,type:ui,colorSpace:t.outputColorSpace,stencilBuffer:x.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await r.requestReferenceSpace(l),Xt.setContext(r),Xt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function at(tt){for(let St=0;St<tt.removed.length;St++){let Rt=tt.removed[St],Bt=T.indexOf(Rt);Bt>=0&&(T[Bt]=null,A[Bt].disconnect(Rt))}for(let St=0;St<tt.added.length;St++){let Rt=tt.added[St],Bt=T.indexOf(Rt);if(Bt===-1){for(let Jt=0;Jt<A.length;Jt++)if(Jt>=T.length){T.push(Rt),Bt=Jt;break}else if(T[Jt]===null){T[Jt]=Rt,Bt=Jt;break}if(Bt===-1)break}let Mt=A[Bt];Mt&&Mt.connect(Rt)}}function Z(tt,St){St===null?tt.matrixWorld.copy(tt.matrix):tt.matrixWorld.multiplyMatrices(St.matrixWorld,tt.matrix),tt.matrixWorldInverse.copy(tt.matrixWorld).invert()}this.updateCamera=function(tt){if(r===null)return;let St=tt.near,Rt=tt.far;_.texture!==null&&(_.depthNear>0&&(St=_.depthNear),_.depthFar>0&&(Rt=_.depthFar)),q.near=U.near=D.near=St,q.far=U.far=D.far=Rt,(N!==q.near||J!==q.far)&&(r.updateRenderState({depthNear:q.near,depthFar:q.far}),N=q.near,J=q.far),q.layers.mask=tt.layers.mask|6,D.layers.mask=q.layers.mask&-5,U.layers.mask=q.layers.mask&-3;let Bt=tt.parent,Mt=q.cameras;Z(q,Bt);for(let Jt=0;Jt<Mt.length;Jt++)Z(Mt[Jt],Bt);q.projectionMatrix.copy(D.projectionMatrix),q.projectionMatrixInverse.copy(D.projectionMatrixInverse),F===null&&tt.isPerspectiveCamera&&(F={camera:tt,fov:tt.fov,zoom:tt.zoom}),nt(tt,q,Bt)};function nt(tt,St,Rt){Rt===null?tt.matrix.copy(St.matrixWorld):(tt.matrix.copy(Rt.matrixWorld),tt.matrix.invert(),tt.matrix.multiply(St.matrixWorld)),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.updateMatrixWorld(!0),tt.projectionMatrix.copy(St.projectionMatrix),tt.projectionMatrixInverse.copy(St.projectionMatrixInverse),tt.isPerspectiveCamera&&(tt.fov=Fs*2*Math.atan(1/tt.projectionMatrix.elements[5]),tt.zoom=1)}this.getCamera=function(){return q},this.getFoveation=function(){if(!(f===null&&p===null))return c},this.setFoveation=function(tt){c=tt,f!==null&&(f.fixedFoveation=tt),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=tt)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(q)},this.getCameraTexture=function(tt){return m[tt]};let st=null;function Pt(tt,St){if(u=St.getViewerPose(h||a),w=St,u!==null){let Rt=u.views;p!==null&&(t.setRenderTargetFramebuffer(M,p.framebuffer),t.setRenderTarget(M));let Bt=!1;Rt.length!==q.cameras.length&&(q.cameras.length=0,Bt=!0);for(let zt=0;zt<Rt.length;zt++){let de=Rt[zt],pe=null;if(p!==null)pe=p.getViewport(de);else{let Ze=d.getViewSubImage(f,de);pe=Ze.viewport,zt===0&&(t.setRenderTargetTextures(M,Ze.colorTexture,Ze.depthStencilTexture),t.setRenderTarget(M))}let ne=k[zt];ne===void 0&&(ne=new Ke,ne.layers.enable(zt),ne.viewport=new Me,k[zt]=ne),ne.matrix.fromArray(de.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(de.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(pe.x,pe.y,pe.width,pe.height),zt===0&&(q.matrix.copy(ne.matrix),q.matrix.decompose(q.position,q.quaternion,q.scale)),Bt===!0&&q.cameras.push(ne)}let Mt=r.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();let zt=d.getDepthInformation(Rt[0]);zt&&zt.isValid&&zt.texture&&_.init(zt,r.renderState)}if(Mt&&Mt.includes("camera-access")&&y){t.state.unbindTexture(),d=i.getBinding();for(let zt=0;zt<Rt.length;zt++){let de=Rt[zt].camera;if(de){let pe=m[de];pe||(pe=new qs,m[de]=pe);let ne=d.getCameraImage(de);pe.sourceTexture=ne}}}}for(let Rt=0;Rt<A.length;Rt++){let Bt=T[Rt],Mt=A[Rt];Bt!==null&&Mt!==void 0&&Mt.update(Bt,St,h||a)}st&&st(tt,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),w=null}let Xt=new Wf;Xt.setAnimationLoop(Pt),this.setAnimationLoop=function(tt){st=tt},this.dispose=function(){}}},yb=new me,tp=new Vt;tp.set(-1,0,0,0,1,0,0,0,1);function vb(n,t){function e(_,m){_.matrixAutoUpdate===!0&&_.updateMatrix(),m.value.copy(_.matrix)}function i(_,m){m.color.getRGB(_.fogColor.value,Wh(n)),m.isFog?(_.fogNear.value=m.near,_.fogFar.value=m.far):m.isFogExp2&&(_.fogDensity.value=m.density)}function r(_,m,x,P,M){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?s(_,m):m.isMeshLambertMaterial?(s(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(s(_,m),d(_,m)):m.isMeshPhongMaterial?(s(_,m),u(_,m),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(s(_,m),f(_,m),m.isMeshPhysicalMaterial&&p(_,m,M)):m.isMeshMatcapMaterial?(s(_,m),w(_,m)):m.isMeshDepthMaterial?s(_,m):m.isMeshDistanceMaterial?(s(_,m),y(_,m)):m.isMeshNormalMaterial?s(_,m):m.isLineBasicMaterial?(a(_,m),m.isLineDashedMaterial&&l(_,m)):m.isPointsMaterial?c(_,m,x,P):m.isSpriteMaterial?h(_,m):m.isShadowMaterial?(_.color.value.copy(m.color),_.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function s(_,m){_.opacity.value=m.opacity,m.color&&_.diffuse.value.copy(m.color),m.emissive&&_.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.bumpMap&&(_.bumpMap.value=m.bumpMap,e(m.bumpMap,_.bumpMapTransform),_.bumpScale.value=m.bumpScale,m.side===$e&&(_.bumpScale.value*=-1)),m.normalMap&&(_.normalMap.value=m.normalMap,e(m.normalMap,_.normalMapTransform),_.normalScale.value.copy(m.normalScale),m.side===$e&&_.normalScale.value.negate()),m.displacementMap&&(_.displacementMap.value=m.displacementMap,e(m.displacementMap,_.displacementMapTransform),_.displacementScale.value=m.displacementScale,_.displacementBias.value=m.displacementBias),m.emissiveMap&&(_.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,_.emissiveMapTransform)),m.specularMap&&(_.specularMap.value=m.specularMap,e(m.specularMap,_.specularMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest);let x=t.get(m),P=x.envMap,M=x.envMapRotation;P&&(_.envMap.value=P,_.envMapRotation.value.setFromMatrix4(yb.makeRotationFromEuler(M)).transpose(),P.isCubeTexture&&P.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(tp),_.reflectivity.value=m.reflectivity,_.ior.value=m.ior,_.refractionRatio.value=m.refractionRatio),m.lightMap&&(_.lightMap.value=m.lightMap,_.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,_.lightMapTransform)),m.aoMap&&(_.aoMap.value=m.aoMap,_.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,_.aoMapTransform))}function a(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform))}function l(_,m){_.dashSize.value=m.dashSize,_.totalSize.value=m.dashSize+m.gapSize,_.scale.value=m.scale}function c(_,m,x,P){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.size.value=m.size*x,_.scale.value=P*.5,m.map&&(_.map.value=m.map,e(m.map,_.uvTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function h(_,m){_.diffuse.value.copy(m.color),_.opacity.value=m.opacity,_.rotation.value=m.rotation,m.map&&(_.map.value=m.map,e(m.map,_.mapTransform)),m.alphaMap&&(_.alphaMap.value=m.alphaMap,e(m.alphaMap,_.alphaMapTransform)),m.alphaTest>0&&(_.alphaTest.value=m.alphaTest)}function u(_,m){_.specular.value.copy(m.specular),_.shininess.value=Math.max(m.shininess,1e-4)}function d(_,m){m.gradientMap&&(_.gradientMap.value=m.gradientMap)}function f(_,m){_.metalness.value=m.metalness,m.metalnessMap&&(_.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,_.metalnessMapTransform)),_.roughness.value=m.roughness,m.roughnessMap&&(_.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,_.roughnessMapTransform)),m.envMap&&(_.envMapIntensity.value=m.envMapIntensity)}function p(_,m,x){_.ior.value=m.ior,m.diffuseRoughness>0&&(_.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),m.sheen>0&&(_.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),_.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(_.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,_.sheenColorMapTransform)),m.sheenRoughnessMap&&(_.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,_.sheenRoughnessMapTransform))),m.clearcoat>0&&(_.clearcoat.value=m.clearcoat,_.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(_.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,_.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(_.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===$e&&_.clearcoatNormalScale.value.negate())),m.dispersion>0&&(_.dispersion.value=m.dispersion),m.retroreflectivity>0&&(_.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(_.iridescence.value=m.iridescence,_.iridescenceIOR.value=m.iridescenceIOR,_.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(_.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,_.iridescenceMapTransform)),m.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),m.transmission>0&&(_.transmission.value=m.transmission,_.transmissionSamplerMap.value=x.texture,_.transmissionSamplerSize.value.set(x.width,x.height),m.transmissionMap&&(_.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,_.transmissionMapTransform)),_.thickness.value=m.thickness,m.thicknessMap&&(_.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=m.attenuationDistance,_.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(_.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(_.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=m.specularIntensity,_.specularColor.value.copy(m.specularColor),m.specularColorMap&&(_.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,_.specularColorMapTransform)),m.specularIntensityMap&&(_.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,_.specularIntensityMapTransform))}function w(_,m){m.matcap&&(_.matcap.value=m.matcap)}function y(_,m){let x=t.get(m).light;_.referencePosition.value.setFromMatrixPosition(x.matrixWorld),_.nearDistance.value=x.shadow.camera.near,_.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function xb(n,t,e,i){let r={},s={};function a(x,P){let M=P.program;i.uniformBlockBinding(x,M,r[x.id])}function l(x,P){let M=r[x.id];M===void 0&&(w(x),M=c(x),r[x.id]=M,x.addEventListener("dispose",_));let A=P.program;i.updateUBOMapping(x,A);let T=t.render.frame;s[x.id]!==T&&(h(x),s[x.id]=T)}function c(x){let P=n.createBuffer(),M=x.__size,A=x.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,M,A),n.bindBuffer(n.UNIFORM_BUFFER,null),P}function h(x){let P=r[x.id],M=x.uniforms,A=x.__cache;n.bindBuffer(n.UNIFORM_BUFFER,P);for(let T=0,g=M.length;T<g;T++){let E=M[T];if(Array.isArray(E))for(let F=0,D=E.length;F<D;F++)u(E[F],T,F,A);else u(E,T,0,A)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function u(x,P,M,A){if(f(x,P,M,A)===!0){let T=x.__offset,g=x.value;if(Array.isArray(g)){let E=0;for(let F=0;F<g.length;F++){let D=g[F],U=y(D,!0);d(D,x.__data,E),E+=U.storage/Float32Array.BYTES_PER_ELEMENT}}else d(g,x.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,x.__data)}}function d(x,P,M){typeof x=="number"||typeof x=="boolean"?P[M]=x:x.isMatrix3?(P[M]=x.elements[0],P[M+1]=x.elements[1],P[M+2]=x.elements[2],P[M+3]=0,P[M+4]=x.elements[3],P[M+5]=x.elements[4],P[M+6]=x.elements[5],P[M+7]=0,P[M+8]=x.elements[6],P[M+9]=x.elements[7],P[M+10]=x.elements[8],P[M+11]=0):ArrayBuffer.isView(x)?P.set(x.subarray(0,P.length-M),M):x.toArray(P,M)}function f(x,P,M,A){let T=x.value,g=P+"_"+M;if(Array.isArray(T)){A[g]===void 0&&(A[g]=[]);let E=A[g],F=!1;for(let D=0;D<T.length;D++)p(T[D],E,D)===!0&&(F=!0);return F}return p(T,A,g)}function p(x,P,M){if(P[M]===void 0)return typeof x=="number"||typeof x=="boolean"?P[M]=x:ArrayBuffer.isView(x)?P[M]=x.slice():P[M]=x.clone(),!0;{let A=P[M];if(typeof x=="number"||typeof x=="boolean"){if(A!==x)return P[M]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(A.equals(x)===!1)return A.copy(x),!0}}return!1}function w(x){let P=x.uniforms,M=0,A=16;for(let g=0,E=P.length;g<E;g++){let F=Array.isArray(P[g])?P[g]:[P[g]];for(let D=0,U=F.length;D<U;D++){let k=F[D],q=Array.isArray(k.value)?k.value:[k.value],N=Array.isArray(P[g])||Array.isArray(k.value),J=M;for(let Y=0,at=q.length;Y<at;Y++){let Z=q[Y],nt=y(Z,N),st=M%A,Pt=st%nt.boundary,Xt=st+Pt;M+=Pt,Xt!==0&&A-Xt<nt.storage&&(M+=A-Xt),Y===0&&(J=M),M+=nt.storage}let K=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new K((M-J)/Float32Array.BYTES_PER_ELEMENT),k.__offset=J}}let T=M%A;return T>0&&(M+=A-T),x.__size=M,x.__cache={},this}function y(x,P){let M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=16,M.storage=48):x.isMatrix4?(M.boundary=16,M.storage=64):x.isTexture?kt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(M.boundary=16,M.storage=x.byteLength):kt("WebGLRenderer: Unsupported uniform value type.",x),P===!0&&(M.boundary=16,M.storage=Math.ceil(M.storage/16)*16),M}function _(x){let P=x.target;P.removeEventListener("dispose",_),n.deleteBuffer(r[P.id]),delete r[P.id],delete s[P.id]}function m(){for(let x in r)n.deleteBuffer(r[x]);r={},s={}}return{bind:a,update:l,dispose:m}}var Sb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),nn=null;function Mb(){return nn===null&&(nn=new Gs(Sb,16,16,Bn,Ui),nn.name="DFG_LUT",nn.minFilter=si,nn.magFilter=si,nn.wrapS=qi,nn.wrapT=qi,nn.generateMipmaps=!1,nn.needsUpdate=!0),nn}var Gl=class{constructor(t={}){let{canvas:e=pf(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:l=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:f=!1,outputBufferType:p=ui}=t;this.isWebGLRenderer=!0;let w;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");w=i.getContextAttributes().alpha}else w=a;let y=p,_=new Set([ll,ol,al]),m=new Set([ui,Fi,Gr,ir,nl,rl]),x=new Uint32Array(4),P=new Int32Array(4),M={textures:[],min:[],max:[],resolution:[]},A=null,T=null,g=[],E=[],F=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=en,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let D=this,U=!1,k=null,q=null,N=null,J=null;this._outputColorSpace=Xe;let K=0,Y=0,at=null,Z=-1,nt=null,st=new Me,Pt=new Me,Xt=null,tt=new Wt(0),St=0,Rt=e.width,Bt=e.height,Mt=1,Jt=null,Ie=null,zt=new Me(0,0,Rt,Bt),de=new Me(0,0,Rt,Bt),pe=!1,ne=new In,Ze=new Uo,Ue=!1,hi=!1,Te=new me,Wi=new z,Ge=new Me,yi={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},vi=!1;function xi(){return at===null?Mt:1}let B=i;function Si(v,L){return e.getContext(v,L)}let xe,Se,yt,Be,Ot,Ht,R,b,V,ot,it,ft,wt,$,Q,_t,I,et,j,mt,dt,pt,Nt;try{let v={alpha:!0,depth:r,stencil:s,antialias:l,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"187"}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",jt,!1),e.addEventListener("webglcontextcreationerror",vt,!1),B===null){let L="webgl2";if(B=Si(L,v),B===null)throw Si(L)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(v){throw e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Gt("WebGLRenderer: "+v.message),v}function Kt(){xe=new Fw(B),xe.init(),dt=new gb(B,xe),Se=new Mw(B,xe,t,dt),yt=new _b(B,xe),Se.reversedDepthBuffer&&f&&yt.buffers.depth.setReversed(!0),q=B.createFramebuffer(),N=B.createFramebuffer(),J=B.createFramebuffer(),Be=new Ow(B),Ot=new eb,Ht=new mb(B,xe,yt,Ot,Se,dt,Be),R=new Lw(D),b=new k_(B),pt=new xw(B,b),V=new Uw(B,b,Be,pt),ot=new kw(B,V,b,pt,Be),et=new zw(B,Se,Ht),Q=new Ew(Ot),it=new tb(D,R,xe,Se,pt,Q),ft=new vb(D,Ot),wt=new nb,$=new cb(xe),I=new vw(D,R,yt,ot,w,c),_t=new pb(D,ot,Se),Nt=new xb(B,Be,Se,yt),j=new Sw(B,xe,Be),mt=new Bw(B,xe,Be),Be.programs=it.programs,D.capabilities=Se,D.extensions=xe,D.properties=Ot,D.renderLists=wt,D.shadowMap=_t,D.state=yt,D.info=Be}y!==ui&&(F=new Vw(y,e.width,e.height,l,r,s));let ct=new lu(D,B);this.xr=ct,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let v=xe.get("WEBGL_lose_context");v&&v.loseContext()},this.forceContextRestore=function(){let v=xe.get("WEBGL_lose_context");v&&v.restoreContext()},this.getPixelRatio=function(){return Mt},this.setPixelRatio=function(v){v!==void 0&&(Mt=v,this.setSize(Rt,Bt,!1))},this.getSize=function(v){return v.set(Rt,Bt)},this.setSize=function(v,L,X=!0){if(ct.isPresenting){kt("WebGLRenderer: Can't change size while VR device is presenting.");return}Rt=v,Bt=L,e.width=Math.floor(v*Mt),e.height=Math.floor(L*Mt),X===!0&&(e.style.width=v+"px",e.style.height=L+"px"),F!==null&&F.setSize(e.width,e.height),this.setViewport(0,0,v,L)},this.getDrawingBufferSize=function(v){return v.set(Rt*Mt,Bt*Mt).floor()},this.setDrawingBufferSize=function(v,L,X){Rt=v,Bt=L,Mt=X,e.width=Math.floor(v*X),e.height=Math.floor(L*X),this.setViewport(0,0,v,L)},this.setEffects=function(v){if(y===ui){Gt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(v){for(let L=0;L<v.length;L++)if(v[L].isOutputPass===!0){kt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}F.setEffects(v||[])},this.getCurrentViewport=function(v){return v.copy(st)},this.getViewport=function(v){return v.copy(zt)},this.setViewport=function(v,L,X,G){v.isVector4?zt.set(v.x,v.y,v.z,v.w):zt.set(v,L,X,G),yt.viewport(st.copy(zt).multiplyScalar(xi()).round())},this.getScissor=function(v){return v.copy(de)},this.setScissor=function(v,L,X,G){v.isVector4?de.set(v.x,v.y,v.z,v.w):de.set(v,L,X,G),yt.scissor(Pt.copy(de).multiplyScalar(xi()).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(v){yt.setScissorTest(pe=v)},this.setOpaqueSort=function(v){Jt=v},this.setTransparentSort=function(v){Ie=v},this.getClearColor=function(v){return v.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(v=!0,L=!0,X=!0){let G=0;if(v){let H=!1;if(at!==null){let bt=at.texture.format;H=_.has(bt)}if(H){let bt=at.texture.type,Tt=m.has(bt),gt=I.getClearColor(),Et=I.getClearAlpha(),It=gt.r,qt=gt.g,re=gt.b;Tt?(x[0]=It,x[1]=qt,x[2]=re,x[3]=Et,B.clearBufferuiv(B.COLOR,0,x)):(P[0]=It,P[1]=qt,P[2]=re,P[3]=Et,B.clearBufferiv(B.COLOR,0,P))}else G|=B.COLOR_BUFFER_BIT}L&&(G|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(G|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G!==0&&B.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(v){v.setRenderer(this),k=v},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",jt,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I.dispose(),wt.dispose(),$.dispose(),Ht.dispose(),Ot.dispose(),R.dispose(),ot.dispose(),V.dispose(),pt.dispose(),Nt.dispose(),it.dispose(),ct.dispose(),ct.removeEventListener("sessionstart",Qu),ct.removeEventListener("sessionend",td),kn.stop()};function Lt(v){v.preventDefault(),Vh("WebGLRenderer: Context Lost."),U=!0}function jt(){Vh("WebGLRenderer: Context Restored."),U=!1;let v=Be.autoReset,L=_t.enabled,X=_t.autoUpdate,G=_t.needsUpdate,H=_t.type;Kt(),Be.autoReset=v,_t.enabled=L,_t.autoUpdate=X,_t.needsUpdate=G,_t.type=H}function vt(v){Gt("WebGLRenderer: A WebGL context could not be created. Reason: ",v.statusMessage)}function fe(v){let L=v.target;L.removeEventListener("dispose",fe),Ve(L)}function Ve(v){xn(v),Ot.remove(v)}function xn(v){let L=Ot.get(v).programs;L!==void 0&&(L.forEach(function(X){it.releaseProgram(X)}),v.isShaderMaterial&&it.releaseShaderCache(v))}this.renderBufferDirect=function(v,L,X,G,H,bt){L===null&&(L=yi);let Tt=H.isMesh&&H.matrixWorld.determinantAffine()<0,gt=$p(v,L,X,G,H);yt.setMaterial(G,Tt);let Et=X.index,It=1;if(G.wireframe===!0){if(Et=V.getWireframeAttribute(X),Et===void 0)return;It=2}let qt=X.drawRange,re=X.attributes.position,At=qt.start*It,se=(qt.start+qt.count)*It;bt!==null&&(At=Math.max(At,bt.start*It),se=Math.min(se,(bt.start+bt.count)*It)),Et!==null?(At=Math.max(At,0),se=Math.min(se,Et.count)):re!=null&&(At=Math.max(At,0),se=Math.min(se,re.count));let De=se-At;if(De<0||De===1/0)return;pt.setup(H,G,gt,X,Et);let ge,_e=j;if(Et!==null&&(ge=b.get(Et),_e=mt,_e.setIndex(ge)),H.isMesh)G.wireframe===!0?(yt.setLineWidth(G.wireframeLinewidth*xi()),_e.setMode(B.LINES)):_e.setMode(B.TRIANGLES);else if(H.isLine){let Qe=G.linewidth;Qe===void 0&&(Qe=1),yt.setLineWidth(Qe*xi()),H.isLineSegments?_e.setMode(B.LINES):H.isLineLoop?_e.setMode(B.LINE_LOOP):_e.setMode(B.LINE_STRIP)}else H.isPoints?_e.setMode(B.POINTS):H.isSprite&&_e.setMode(B.TRIANGLES);if(H.isBatchedMesh)if(xe.get("WEBGL_multi_draw"))_e.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Qe=H._multiDrawStarts,Ct=H._multiDrawCounts,ri=H._multiDrawCount,le=Et?b.get(Et).bytesPerElement:1,Gn=Ot.get(G).currentProgram.getUniforms();for(let ti=0;ti<ri;ti++)Gn.setValue(B,"_gl_DrawID",ti),_e.render(Qe[ti]/le,Ct[ti])}else if(H.isInstancedMesh)_e.renderInstances(At,De,H.count);else if(X.isInstancedBufferGeometry){let Qe=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ct=Math.min(X.instanceCount,Qe);_e.renderInstances(At,De,Ct)}else _e.render(At,De)};function $u(v,L,X,G){k!==null&&v.isNodeMaterial&&k.setObject(G,v),Ue===!0&&Q.setState(v,X,!1),v.transparent===!0&&v.side===tn&&v.forceSinglePass===!1?(v.side=$e,v.needsUpdate=!0,Ms(v,L,G),v.side=Un,v.needsUpdate=!0,Ms(v,L,G),v.side=tn):Ms(v,L,G)}this.compile=function(v,L,X=null){X===null&&(X=v),k!==null&&k.renderStart(v,L,X),T=$.get(X),T.init(L),E.push(T),X.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),v!==X&&v.traverseVisible(function(H){H.isLight&&H.layers.test(L.layers)&&(T.pushLight(H),H.castShadow&&T.pushShadow(H))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),hi=this.localClippingEnabled,Ue=Q.init(this.clippingPlanes,hi),Ue===!0&&Q.setGlobalState(this.clippingPlanes,L),k!==null&&_t.render(T.state.shadowsArray,X,L);let G=new Set;return v.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let bt=H.material;if(bt)if(Array.isArray(bt))for(let Tt=0;Tt<bt.length;Tt++){let gt=bt[Tt];$u(gt,X,L,H),G.add(gt)}else $u(bt,X,L,H),G.add(bt)}),T=E.pop(),k!==null&&k.renderEnd(),G},this.compileAsync=function(v,L,X=null){let G=this.compile(v,L,X);return new Promise(H=>{function bt(){if(G.forEach(function(Tt){let Et=Ot.get(Tt).currentProgram;(Et===void 0||Et.isReady())&&G.delete(Tt)}),G.size===0){H(v);return}setTimeout(bt,10)}xe.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let kc=null;function jp(v){kc&&kc(v)}function Qu(){kn.stop()}function td(){kn.start()}let kn=new Wf;kn.setAnimationLoop(jp),typeof self<"u"&&kn.setContext(self),this.setAnimationLoop=function(v){kc=v,ct.setAnimationLoop(v),v===null?kn.stop():kn.start()},ct.addEventListener("sessionstart",Qu),ct.addEventListener("sessionend",td),this.render=function(v,L){if(L!==void 0&&L.isCamera!==!0){Gt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;k!==null&&k.renderStart(v,L);let X=ct.enabled===!0&&ct.isPresenting===!0,G=F!==null&&(at===null||X)&&F.begin(D,at);if(v.matrixWorldAutoUpdate===!0&&v.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),ct.enabled===!0&&ct.isPresenting===!0&&(F===null||F.isCompositing()===!1)&&(ct.cameraAutoUpdate===!0&&ct.updateCamera(L),L=ct.getCamera()),v.isScene===!0&&v.onBeforeRender(D,v,L,at),T=$.get(v,E.length),T.init(L),T.state.textureUnits=Ht.getTextureUnits(),E.push(T),Te.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),L.isArrayCamera?Ze.setFromArrayCamera(L):ne.setFromProjectionMatrix(Te,Ei,L.reversedDepth),hi=this.localClippingEnabled,Ue=Q.init(this.clippingPlanes,hi),A=wt.get(v,g.length),A.init(),g.push(A),this.info.render.frame++,ct.enabled===!0&&ct.isPresenting===!0){let Tt=D.xr.getDepthSensingMesh();Tt!==null&&Gc(Tt,L,-1/0,D.sortObjects)}Gc(v,L,0,D.sortObjects),A.finish(),k!==null&&k.updateLights(T.state.lightsArray),D.sortObjects===!0&&A.sort(Jt,Ie),vi=ct.enabled===!1||ct.isPresenting===!1||ct.hasDepthSensing()===!1,vi&&I.addToRenderList(A,v),this.info.autoReset===!0&&this.info.reset(),Ue===!0&&Q.beginShadows();let H=T.state.shadowsArray;if(_t.render(H,v,L),Ue===!0&&Q.endShadows(),(G&&F.hasRenderPass())===!1){let Tt=A.opaque,gt=A.transmissive;if(T.setupLights(),L.isArrayCamera){let Et=L.cameras;if(gt.length>0)for(let It=0,qt=Et.length;It<qt;It++){let re=Et[It];id(Tt,gt,v,re)}vi&&I.render(v);for(let It=0,qt=Et.length;It<qt;It++){let re=Et[It];ed(A,v,re,re.viewport)}}else gt.length>0&&id(Tt,gt,v,L),vi&&I.render(v),ed(A,v,L)}at!==null&&Y===0&&(Ht.updateMultisampleRenderTarget(at),Ht.updateRenderTargetMipmap(at)),G&&F.end(D),v.isScene===!0&&v.onAfterRender(D,v,L),pt.resetDefaultState(),Z=-1,nt=null,E.pop(),E.length>0?(T=E[E.length-1],Ht.setTextureUnits(T.state.textureUnits),Ue===!0&&Q.setGlobalState(D.clippingPlanes,T.state.camera)):T=null,g.pop(),g.length>0?A=g[g.length-1]:A=null,k!==null&&k.renderEnd()};function Gc(v,L,X,G){if(v.visible===!1)return;if(v.layers.test(L.layers)){if(v.isGroup)X=v.renderOrder;else if(v.isLOD)v.autoUpdate===!0&&v.update(L);else if(v.isLight)T.pushLight(v),v.castShadow&&T.pushShadow(v);else if(v.isSprite){let Tt=L.isArrayCamera?Ze:ne;if(!v.frustumCulled||v.intersectsFrustum(Tt)){G&&Ge.setFromMatrixPosition(v.matrixWorld).applyMatrix4(Te);let gt=ot.update(v),Et=v.material;Et.visible&&A.push(v,gt,Et,X,Ge.z,null,L)}}else if(v.isMesh||v.isLine||v.isPoints){let Tt=L.isArrayCamera?Ze:ne;if(!v.frustumCulled||v.intersectsFrustum(Tt)){let gt=ot.update(v),Et=v.material;if(G&&(v.boundingSphere!==void 0?(v.boundingSphere===null&&v.computeBoundingSphere(),Ge.copy(v.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),Ge.copy(gt.boundingSphere.center)),Ge.applyMatrix4(v.matrixWorld).applyMatrix4(Te)),Array.isArray(Et)){let It=gt.groups;for(let qt=0,re=It.length;qt<re;qt++){let At=It[qt],se=Et[At.materialIndex];se&&se.visible&&A.push(v,gt,se,X,Ge.z,At,L)}}else Et.visible&&A.push(v,gt,Et,X,Ge.z,null,L)}}}let bt=v.children;for(let Tt=0,gt=bt.length;Tt<gt;Tt++)Gc(bt[Tt],L,X,G)}function ed(v,L,X,G){let{opaque:H,transmissive:bt,transparent:Tt}=v;T.setupLightsView(X),Ue===!0&&Q.setGlobalState(D.clippingPlanes,X),G&&yt.viewport(st.copy(G)),H.length>0&&ja(H,L,X),bt.length>0&&ja(bt,L,X),Tt.length>0&&ja(Tt,L,X),yt.buffers.depth.setTest(!0),yt.buffers.depth.setMask(!0),yt.buffers.color.setMask(!0),yt.setPolygonOffset(!1)}function id(v,L,X,G){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[G.id]===void 0){let At=xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[G.id]=new mi(1,1,{generateMipmaps:!0,type:At?Ui:ui,minFilter:mn,samples:Math.max(4,Se.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ae.workingColorSpace})}let bt=T.state.transmissionRenderTarget[G.id],Tt=G.viewport||st;bt.setSize(Tt.z*D.transmissionResolutionScale,Tt.w*D.transmissionResolutionScale);let gt=D.getRenderTarget(),Et=D.getActiveCubeFace(),It=D.getActiveMipmapLevel();D.setRenderTarget(bt),D.getClearColor(tt),St=D.getClearAlpha(),St<1&&D.setClearColor(16777215,.5),D.clear(),vi&&I.render(X);let qt=D.toneMapping;D.toneMapping=en;let re=G.viewport;if(G.viewport!==void 0&&(G.viewport=void 0),T.setupLightsView(G),Ue===!0&&Q.setGlobalState(D.clippingPlanes,G),ja(v,X,G),Ht.updateMultisampleRenderTarget(bt),Ht.updateRenderTargetMipmap(bt),xe.has("WEBGL_multisampled_render_to_texture")===!1){let At=!1;for(let se=0,De=L.length;se<De;se++){let ge=L[se],{object:_e,geometry:Qe,material:Ct,group:ri}=ge;if(Ct.side===tn&&_e.layers.test(G.layers)){let le=Ct.side;Ct.side=$e,Ct.needsUpdate=!0,nd(_e,X,G,Qe,Ct,ri),Ct.side=le,Ct.needsUpdate=!0,At=!0}}At===!0&&(Ht.updateMultisampleRenderTarget(bt),Ht.updateRenderTargetMipmap(bt))}D.setRenderTarget(gt,Et,It),D.setClearColor(tt,St),re!==void 0&&(G.viewport=re),D.toneMapping=qt}function ja(v,L,X){let G=L.isScene===!0?L.overrideMaterial:null;for(let H=0,bt=v.length;H<bt;H++){let Tt=v[H],{object:gt,geometry:Et,group:It}=Tt,qt=Tt.material;qt.allowOverride===!0&&G!==null&&(qt=G),gt.layers.test(X.layers)&&nd(gt,L,X,Et,qt,It)}}function nd(v,L,X,G,H,bt){k!==null&&H.isNodeMaterial&&k.setObject(v,H),v.onBeforeRender(D,L,X,G,H,bt),v.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,v.matrixWorld),v.normalMatrix.getNormalMatrix(v.modelViewMatrix),H.onBeforeRender(D,L,X,G,v,bt),H.transparent===!0&&H.side===tn&&H.forceSinglePass===!1?(H.side=$e,H.needsUpdate=!0,D.renderBufferDirect(X,L,G,H,v,bt),H.side=Un,H.needsUpdate=!0,D.renderBufferDirect(X,L,G,H,v,bt),H.side=tn):D.renderBufferDirect(X,L,G,H,v,bt),v.onAfterRender(D,L,X,G,H,bt)}function rd(v){let L=0;for(let X of v)X.texture!==null&&L++;return L}function Ms(v,L,X){L.isScene!==!0&&(L=yi);let G=Ot.get(v),H=T.state.lights,bt=T.state.shadowsArray,Tt=H.state.version,gt=it.getParameters(v,H.state,bt,L,X,T.state.lightProbeGridArray),Et=it.getProgramCacheKey(gt),It=G.programs;G.environment=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?L.environment:null,G.fog=L.fog;let qt=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap;G.envMap=R.get(v.envMap||G.environment,qt),G.envMapRotation=G.environment!==null&&v.envMap===null?L.environmentRotation:v.envMapRotation,It===void 0&&(v.addEventListener("dispose",fe),It=new Map,G.programs=It,G.programVariants=new Map);let re=It.get(Et);if(re!==void 0){if(G.currentProgram===re&&G.lightsStateVersion===Tt)return ad(v,gt),re}else gt.uniforms=it.getUniforms(v),k!==null&&v.isNodeMaterial&&k.build(v,X,gt),v.onBeforeCompile(gt,D),re=it.acquireProgram(gt,Et),It.set(Et,re),G.uniforms=gt.uniforms;let At=G.uniforms;return(!v.isShaderMaterial&&!v.isRawShaderMaterial||v.clipping===!0)&&(At.clippingPlanes=Q.uniform),ad(v,gt),G.needsLights=t_(v),G.lightsStateVersion=Tt,G.needsLights&&(At.ambientLightColor.value=H.state.ambient,At.lightProbe.value=H.state.probe,At.sunLights.value=H.state.sun,At.sunLightShadows.value=H.state.sunShadow,At.directionalLights.value=H.state.directional,At.directionalLightShadows.value=H.state.directionalShadow,At.spotLights.value=H.state.spot,At.spotLightShadows.value=H.state.spotShadow,At.rectAreaLights.value=H.state.rectArea,At.ltc_1.value=H.state.rectAreaLTC1,At.ltc_2.value=H.state.rectAreaLTC2,At.pointLights.value=H.state.point,At.pointLightShadows.value=H.state.pointShadow,At.hemisphereLights.value=H.state.hemi,At.sunShadowMatrix.value=H.state.sunShadowMatrix,At.sunShadowCascade.value=H.state.sunShadowCascade,At.directionalShadowMatrix.value=H.state.directionalShadowMatrix,At.spotLightMatrix.value=H.state.spotLightMatrix,At.spotLightMap.value=H.state.spotLightMap,At.pointShadowMatrix.value=H.state.pointShadowMatrix),G.numLightProbeGrids=rd(T.state.lightProbeGridArray),G.currentProgram=re,G.uniformsList=null,re}function Kp(v,L,X,G,H){let bt=Ot.get(v),Tt=bt.currentProgram.id+","+G+","+H,gt=bt.programVariants.get(Tt);return gt===void 0?(gt=Ms(v,L,X),bt.programVariants.set(Tt,gt)):(bt.currentProgram=gt,bt.uniformsList=null,bt.outputColorSpace=G,bt.toneMapping=H),gt}function sd(v){if(v.uniformsList===null){let L=v.currentProgram.getUniforms();v.uniformsList=Vr.seqWithValue(L.seq,v.uniforms)}return v.uniformsList}function ad(v,L){let X=Ot.get(v);X.outputColorSpace=L.outputColorSpace,X.batching=L.batching,X.batchingColor=L.batchingColor,X.instancing=L.instancing,X.instancingColor=L.instancingColor,X.instancingMorph=L.instancingMorph,X.skinning=L.skinning,X.morphTargets=L.morphTargets,X.morphNormals=L.morphNormals,X.morphColors=L.morphColors,X.morphTargetsCount=L.morphTargetsCount,X.numClippingPlanes=L.numClippingPlanes,X.numIntersection=L.numClipIntersection,X.vertexAlphas=L.vertexAlphas,X.vertexTangents=L.vertexTangents,X.toneMapping=L.toneMapping}function $p(v,L,X,G,H){L.isScene!==!0&&(L=yi),Ht.resetTextureUnits();let bt=L.fog,Tt=G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial?L.environment:null,gt=at===null?D.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:ae.workingColorSpace,Et=G.isMeshStandardMaterial||G.isMeshLambertMaterial&&!G.envMap||G.isMeshPhongMaterial&&!G.envMap,It=R.get(G.envMap||Tt,Et),qt=G.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,re=!!X.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),At=!!X.morphAttributes.position,se=!!X.morphAttributes.normal,De=!!X.morphAttributes.color,ge=en;G.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(ge=D.toneMapping);let _e=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Qe=_e!==void 0?_e.length:0,Ct=Ot.get(G),ri=T.state.lights;if(Ue===!0&&(hi===!0||v!==nt)){let Re=v===nt&&G.id===Z;Q.setState(G,v,Re)}let le=!1,Gn=!1;G.version===Ct.__version?Ct.needsLights&&Ct.lightsStateVersion!==ri.state.version||H.isBatchedMesh&&Ct.batching===!1||!H.isBatchedMesh&&Ct.batching===!0||H.isBatchedMesh&&Ct.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ct.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ct.instancing===!1||!H.isInstancedMesh&&Ct.instancing===!0||H.isSkinnedMesh&&Ct.skinning===!1||!H.isSkinnedMesh&&Ct.skinning===!0||H.isInstancedMesh&&Ct.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ct.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ct.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ct.instancingMorph===!1&&H.morphTexture!==null||Ct.envMap!==It||G.fog===!0&&Ct.fog!==bt||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==Q.numPlanes||Ct.numIntersection!==Q.numIntersection)||Ct.vertexAlphas!==qt||Ct.vertexTangents!==re||Ct.morphTargets!==At||Ct.morphNormals!==se||Ct.morphColors!==De||Ct.morphTargetsCount!==Qe||Ct.numLightProbeGrids!==rd(T.state.lightProbeGridArray)?le=!0:(Ct.outputColorSpace!==gt||Ct.toneMapping!==ge)&&(Gn=!0):(le=!0,Ct.__version=G.version);let ti=Ct.currentProgram;(le===!0||Gn===!0)&&(ti=Gn===!0?Kp(G,L,H,gt,ge):Ms(G,L,H),k&&G.isNodeMaterial&&k.onUpdateProgram(G,ti,Ct));let Ka=!1,Sn=!1,Vn=!1,oe=ti.getUniforms(),je=Ct.uniforms;if(yt.useProgram(ti.program)&&(Ka=!0,Sn=!0,Vn=!0),G.id!==Z&&(Z=G.id,Sn=!0),Ka||nt!==v){yt.buffers.depth.getReversed()&&v.reversedDepth!==!0&&(v._reversedDepth=!0,v.updateProjectionMatrix()),oe.setValue(B,"projectionMatrix",v.projectionMatrix),oe.setValue(B,"viewMatrix",v.matrixWorldInverse);let He=oe.map.cameraPosition;He!==void 0&&He.setValue(B,Wi.setFromMatrixPosition(v.matrixWorld)),Se.logarithmicDepthBuffer&&oe.setValue(B,"logDepthBufFC",2/(Math.log(v.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&oe.setValue(B,"isOrthographic",v.isOrthographicCamera===!0),nt!==v&&(nt=v,Sn=!0,Vn=!0)}if(Ct.needsLights&&(ri.state.sunShadowMap.length>0&&oe.setValue(B,"sunShadowMap",ri.state.sunShadowMap,Ht),ri.state.directionalShadowMap.length>0&&oe.setValue(B,"directionalShadowMap",ri.state.directionalShadowMap,Ht),ri.state.spotShadowMap.length>0&&oe.setValue(B,"spotShadowMap",ri.state.spotShadowMap,Ht),ri.state.pointShadowMap.length>0&&oe.setValue(B,"pointShadowMap",ri.state.pointShadowMap,Ht)),H.isSkinnedMesh){oe.setOptional(B,H,"bindMatrix"),oe.setOptional(B,H,"bindMatrixInverse");let Re=H.skeleton;Re&&(Re.boneTexture===null&&Re.computeBoneTexture(),oe.setValue(B,"boneTexture",Re.boneTexture,Ht))}H.isBatchedMesh&&(oe.setOptional(B,H,"batchingTexture"),oe.setValue(B,"batchingTexture",H._matricesTexture,Ht),oe.setOptional(B,H,"batchingIdTexture"),oe.setValue(B,"batchingIdTexture",H._indirectTexture,Ht),oe.setOptional(B,H,"batchingColorTexture"),H._colorsTexture!==null&&oe.setValue(B,"batchingColorTexture",H._colorsTexture,Ht));let Ci=X.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&et.update(H,X,ti),(Sn||Ct.receiveShadow!==H.receiveShadow)&&(Ct.receiveShadow=H.receiveShadow,oe.setValue(B,"receiveShadow",H.receiveShadow)),(G.isMeshStandardMaterial||G.isMeshLambertMaterial||G.isMeshPhongMaterial)&&G.envMap===null&&L.environment!==null&&(je.envMapIntensity.value=L.environmentIntensity),je.dfgLUT!==void 0&&(je.dfgLUT.value=Mb()),Sn){if(oe.setValue(B,"toneMappingExposure",D.toneMappingExposure),Ct.needsLights&&Qp(je,Vn),bt&&G.fog===!0&&ft.refreshFogUniforms(je,bt),ft.refreshMaterialUniforms(je,G,Mt,Bt,T.state.transmissionRenderTarget[v.id]),Ct.needsLights&&Ct.numLightProbeGrids>0){let Re=M,He=0;for(let an of T.state.lightProbeGridArray)an.texture!==null&&(Re.textures[He]=an.texture,Re.min[He]=an.boundingBox.min,Re.max[He]=an.boundingBox.max,Re.resolution[He]=an.resolution,He++);for(let an in Re)Re[an].length=He;je.probesSH.value=Re.textures,je.probesMin.value=Re.min,je.probesMax.value=Re.max,je.probesResolution.value=Re.resolution}Vr.upload(B,sd(Ct),je,Ht)}if(G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(Vr.upload(B,sd(Ct),je,Ht),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&oe.setValue(B,"center",H.center),oe.setValue(B,"modelViewMatrix",H.modelViewMatrix),oe.setValue(B,"normalMatrix",H.normalMatrix),oe.setValue(B,"modelMatrix",H.matrixWorld),G.uniformsGroups!==void 0){let Re=G.uniformsGroups;for(let He=0,an=Re.length;He<an;He++){let ld=Re[He];Nt.update(ld,ti),Nt.bind(ld,ti)}}return ti}function Qp(v,L){v.ambientLightColor.needsUpdate=L,v.lightProbe.needsUpdate=L,v.sunLights.needsUpdate=L,v.sunLightShadows.needsUpdate=L,v.directionalLights.needsUpdate=L,v.directionalLightShadows.needsUpdate=L,v.pointLights.needsUpdate=L,v.pointLightShadows.needsUpdate=L,v.spotLights.needsUpdate=L,v.spotLightShadows.needsUpdate=L,v.rectAreaLights.needsUpdate=L,v.hemisphereLights.needsUpdate=L}function t_(v){return v.isMeshLambertMaterial||v.isMeshToonMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isShadowMaterial||v.isShaderMaterial&&v.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return at},this.setRenderTargetTextures=function(v,L,X){let G=Ot.get(v);G.__autoAllocateDepthBuffer=v.resolveDepthBuffer===!1,G.__autoAllocateDepthBuffer===!1&&(G.__useRenderToTexture=!1),Ot.get(v.texture).__webglTexture=L,Ot.get(v.depthTexture).__webglTexture=G.__autoAllocateDepthBuffer?void 0:X,G.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(v,L){let X=Ot.get(v);X.__webglFramebuffer=L,X.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(v,L=0,X=0){at=v,K=L,Y=X;let G=null,H=!1,bt=!1;if(v){let gt=Ot.get(v);if(gt.__useDefaultFramebuffer!==void 0){yt.bindFramebuffer(B.FRAMEBUFFER,gt.__webglFramebuffer),st.copy(v.viewport),Pt.copy(v.scissor),Xt=v.scissorTest,yt.viewport(st),yt.scissor(Pt),yt.setScissorTest(Xt),Z=-1;return}else if(gt.__webglFramebuffer===void 0)Ht.setupRenderTarget(v);else if(gt.__hasExternalTextures)Ht.rebindTextures(v,Ot.get(v.texture).__webglTexture,Ot.get(v.depthTexture).__webglTexture);else if(v.depthBuffer){let qt=v.depthTexture;if(gt.__boundDepthTexture!==qt){if(qt!==null&&Ot.has(qt)&&(v.width!==qt.image.width||v.height!==qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ht.setupDepthRenderbuffer(v)}}let Et=v.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(bt=!0);let It=Ot.get(v).__webglFramebuffer;v.isWebGLCubeRenderTarget?(Array.isArray(It[L])?G=It[L][X]:G=It[L],H=!0):v.samples>0&&Ht.useMultisampledRTT(v)===!1?G=Ot.get(v).__webglMultisampledFramebuffer:Array.isArray(It)?G=It[X]:G=It,st.copy(v.viewport),Pt.copy(v.scissor),Xt=v.scissorTest}else st.copy(zt).multiplyScalar(Mt).floor(),Pt.copy(de).multiplyScalar(Mt).floor(),Xt=pe;if(X!==0&&(G=q),yt.bindFramebuffer(B.FRAMEBUFFER,G)&&yt.drawBuffers(v,G),yt.viewport(st),yt.scissor(Pt),yt.setScissorTest(Xt),H){let gt=Ot.get(v.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+L,gt.__webglTexture,X)}else if(bt){let gt=L;for(let Et=0;Et<v.textures.length;Et++){let It=Ot.get(v.textures[Et]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+Et,It.__webglTexture,X,gt)}}else if(v!==null&&X!==0){let gt=Ot.get(v.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gt.__webglTexture,X)}Z=-1};function od(v){let L=Ot.get(v);return(L.__readFormat!==v.format||L.__readType!==v.type)&&(L.__readFormat=v.format,L.__readType=v.type,L.__formatReadable=Se.textureFormatReadable(v.format),L.__typeReadable=Se.textureTypeReadable(v.type)),L}this.readRenderTargetPixels=function(v,L,X,G,H,bt,Tt,gt=0){if(!(v&&v.isWebGLRenderTarget)){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=Ot.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Tt!==void 0&&(Et=Et[Tt],Array.isArray(Et)&&(Et=Et[0])),Et){yt.bindFramebuffer(B.FRAMEBUFFER,Et);try{let It=v.textures[gt],qt=It.format,re=It.type;v.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let At=od(It);if(At.__formatReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(At.__typeReadable===!1){Gt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=v.width-G&&X>=0&&X<=v.height-H&&B.readPixels(L,X,G,H,dt.convert(qt),dt.convert(re),bt)}finally{let It=at!==null?Ot.get(at).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,It)}}},this.readRenderTargetPixelsAsync=async function(v,L,X,G,H,bt,Tt,gt=0){if(!(v&&v.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=Ot.get(v).__webglFramebuffer;if(v.isWebGLCubeRenderTarget&&Tt!==void 0&&(Et=Et[Tt],Array.isArray(Et)&&(Et=Et[0])),Et)if(L>=0&&L<=v.width-G&&X>=0&&X<=v.height-H){yt.bindFramebuffer(B.FRAMEBUFFER,Et);let It=v.textures[gt],qt=It.format,re=It.type;v.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+gt);let At=od(It);if(At.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(At.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let se=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,se),B.bufferData(B.PIXEL_PACK_BUFFER,bt.byteLength,B.STREAM_READ),B.readPixels(L,X,G,H,dt.convert(qt),dt.convert(re),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);let De=at!==null?Ot.get(at).__webglFramebuffer:null;yt.bindFramebuffer(B.FRAMEBUFFER,De);let ge=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await mf(B,ge,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,se),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,bt),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(se),B.deleteSync(ge),bt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(v,L=null,X=0){let G=Math.pow(2,-X),H=Math.floor(v.image.width*G),bt=Math.floor(v.image.height*G),Tt=L!==null?L.x:0,gt=L!==null?L.y:0;Ht.setTexture2D(v,0),B.copyTexSubImage2D(B.TEXTURE_2D,X,0,0,Tt,gt,H,bt),yt.unbindTexture()},this.copyTextureToTexture=function(v,L,X=null,G=null,H=0,bt=0){let Tt,gt,Et,It,qt,re,At,se,De,ge=v.isCompressedTexture?v.mipmaps[bt]:v.image;if(X!==null)Tt=X.max.x-X.min.x,gt=X.max.y-X.min.y,Et=X.isBox3?X.max.z-X.min.z:1,It=X.min.x,qt=X.min.y,re=X.isBox3?X.min.z:0;else{let oe=Math.pow(2,-H);Tt=Math.floor(ge.width*oe),gt=Math.floor(ge.height*oe),v.isDataArrayTexture?Et=ge.depth:v.isData3DTexture?Et=Math.floor(ge.depth*oe):Et=1,It=0,qt=0,re=0}G!==null?(At=G.x,se=G.y,De=G.z):(At=0,se=0,De=0);let _e=dt.convert(L.format),Qe=dt.convert(L.type),Ct;L.isData3DTexture?(Ht.setTexture3D(L,0),Ct=B.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(Ht.setTexture2DArray(L,0),Ct=B.TEXTURE_2D_ARRAY):(Ht.setTexture2D(L,0),Ct=B.TEXTURE_2D),yt.activeTexture(B.TEXTURE0),yt.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,L.flipY),yt.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),yt.pixelStorei(B.UNPACK_ALIGNMENT,L.unpackAlignment);let ri=yt.getParameter(B.UNPACK_ROW_LENGTH),le=yt.getParameter(B.UNPACK_IMAGE_HEIGHT),Gn=yt.getParameter(B.UNPACK_SKIP_PIXELS),ti=yt.getParameter(B.UNPACK_SKIP_ROWS),Ka=yt.getParameter(B.UNPACK_SKIP_IMAGES);yt.pixelStorei(B.UNPACK_ROW_LENGTH,ge.width),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ge.height),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,It),yt.pixelStorei(B.UNPACK_SKIP_ROWS,qt),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,re);let Sn=v.isDataArrayTexture||v.isData3DTexture,Vn=L.isDataArrayTexture||L.isData3DTexture;if(v.isDepthTexture){let oe=Ot.get(v),je=Ot.get(L),Ci=Ot.get(oe.__renderTarget),Re=Ot.get(je.__renderTarget);yt.bindFramebuffer(B.READ_FRAMEBUFFER,Ci.__webglFramebuffer),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let He=0;He<Et;He++)Sn&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(v).__webglTexture,H,re+He),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ot.get(L).__webglTexture,bt,De+He)),B.blitFramebuffer(It,qt,It+Tt,qt+gt,At,se,At+Tt,se+gt,B.DEPTH_BUFFER_BIT,B.NEAREST);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(H!==0||v.isRenderTargetTexture||Ot.has(v)){let oe=Ot.get(v),je=Ot.get(L);yt.bindFramebuffer(B.READ_FRAMEBUFFER,N),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,J);for(let Ci=0;Ci<Et;Ci++)Sn?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,oe.__webglTexture,H,re+Ci):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,oe.__webglTexture,H),Vn?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,je.__webglTexture,bt,De+Ci):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,je.__webglTexture,bt),H!==0?B.blitFramebuffer(It,qt,It+Tt,qt+gt,At,se,At+Tt,se+gt,B.COLOR_BUFFER_BIT,B.NEAREST):Vn?B.copyTexSubImage3D(Ct,bt,At,se,De+Ci,It,qt,Tt,gt):B.copyTexSubImage2D(Ct,bt,At,se,It,qt,Tt,gt);yt.bindFramebuffer(B.READ_FRAMEBUFFER,null),yt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Vn?v.isDataTexture||v.isData3DTexture?B.texSubImage3D(Ct,bt,At,se,De,Tt,gt,Et,_e,Qe,ge.data):L.isCompressedArrayTexture?B.compressedTexSubImage3D(Ct,bt,At,se,De,Tt,gt,Et,_e,ge.data):B.texSubImage3D(Ct,bt,At,se,De,Tt,gt,Et,_e,Qe,ge):v.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,bt,At,se,Tt,gt,_e,Qe,ge.data):v.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,bt,At,se,ge.width,ge.height,_e,ge.data):B.texSubImage2D(B.TEXTURE_2D,bt,At,se,Tt,gt,_e,Qe,ge);yt.pixelStorei(B.UNPACK_ROW_LENGTH,ri),yt.pixelStorei(B.UNPACK_IMAGE_HEIGHT,le),yt.pixelStorei(B.UNPACK_SKIP_PIXELS,Gn),yt.pixelStorei(B.UNPACK_SKIP_ROWS,ti),yt.pixelStorei(B.UNPACK_SKIP_IMAGES,Ka),bt===0&&L.generateMipmaps===!0&&L.mipmapsAutoUpdate===!0&&B.generateMipmap(Ct),yt.unbindTexture()},this.initRenderTarget=function(v){Ot.get(v).__webglFramebuffer===void 0&&Ht.setupRenderTarget(v)},this.initTexture=function(v){v.isCubeTexture?Ht.setTextureCube(v,0):v.isData3DTexture?Ht.setTexture3D(v,0):v.isDataArrayTexture||v.isCompressedArrayTexture?Ht.setTexture2DArray(v,0):Ht.setTexture2D(v,0),yt.unbindTexture()},this.resetState=function(){K=0,Y=0,at=null,yt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=ae._getUnpackColorSpace()}};var ga=new z;function Ai(n,t,e,i,r,s){let a=2*Math.PI*r/4,l=Math.max(s-2*r,0),c=Math.PI/4;ga.copy(t),ga[i]=0,ga.normalize();let h=.5*a/(a+l),u=1-ga.angleTo(n)/c;return Math.sign(ga[e])===1?u*h:l/(a+l)+h+h*(1-u)}var Wl=class n extends Ki{constructor(t=1,e=1,i=1,r=2,s=.1){let a=r*2+1;if(s=Math.min(t/2,e/2,i/2,s),super(1,1,1,a,a,a),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:i,segments:r,radius:s},a===1)return;let l=this.toNonIndexed();this.index=null,this.attributes.position=l.attributes.position,this.attributes.normal=l.attributes.normal,this.attributes.uv=l.attributes.uv;let c=new z,h=new z,u=new z(t,e,i).divideScalar(2).subScalar(s),d=this.attributes.position.array,f=this.attributes.normal.array,p=this.attributes.uv.array,w=d.length/6,y=new z,_=.5/a;for(let m=0,x=0;m<d.length;m+=3,x+=2)switch(c.fromArray(d,m),h.copy(c),h.x-=Math.sign(h.x)*_,h.y-=Math.sign(h.y)*_,h.z-=Math.sign(h.z)*_,h.normalize(),d[m+0]=u.x*Math.sign(c.x)+h.x*s,d[m+1]=u.y*Math.sign(c.y)+h.y*s,d[m+2]=u.z*Math.sign(c.z)+h.z*s,f[m+0]=h.x,f[m+1]=h.y,f[m+2]=h.z,Math.floor(m/w)){case 0:y.set(1,0,0),p[x+0]=Ai(y,h,"z","y",s,i),p[x+1]=1-Ai(y,h,"y","z",s,e);break;case 1:y.set(-1,0,0),p[x+0]=1-Ai(y,h,"z","y",s,i),p[x+1]=1-Ai(y,h,"y","z",s,e);break;case 2:y.set(0,1,0),p[x+0]=1-Ai(y,h,"x","z",s,t),p[x+1]=Ai(y,h,"z","x",s,i);break;case 3:y.set(0,-1,0),p[x+0]=1-Ai(y,h,"x","z",s,t),p[x+1]=1-Ai(y,h,"z","x",s,i);break;case 4:y.set(0,0,1),p[x+0]=1-Ai(y,h,"x","y",s,t),p[x+1]=1-Ai(y,h,"y","x",s,e);break;case 5:y.set(0,0,-1),p[x+0]=Ai(y,h,"x","y",s,t),p[x+1]=1-Ai(y,h,"y","x",s,e);break}}static fromJSON(t){return new n(t.width,t.height,t.depth,t.segments,t.radius)}};var Xl=class extends Zn{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Ki;t.deleteAttribute("uv");let e=new Qi({side:$e}),i=new Qi,r=new ta(16777215,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let s=new be(t,e);s.position.set(-.757,13.219,.717),s.scale.set(31.713,28.305,28.591),this.add(s);let a=new Hs(t,i,6),l=new Le;l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),l.updateMatrix(),a.setMatrixAt(0,l.matrix),l.position.set(-5.607,-.754,-.758),l.rotation.set(0,.994,0),l.scale.set(1.97,1.534,3.955),l.updateMatrix(),a.setMatrixAt(1,l.matrix),l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),l.updateMatrix(),a.setMatrixAt(2,l.matrix),l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),l.updateMatrix(),a.setMatrixAt(3,l.matrix),l.position.set(2.291,-.756,-2.621),l.rotation.set(0,-.286,0),l.scale.set(1.546,1.552,1.496),l.updateMatrix(),a.setMatrixAt(4,l.matrix),l.position.set(-2.193,-.369,-5.547),l.rotation.set(0,.516,0),l.scale.set(3.875,3.487,2.986),l.updateMatrix(),a.setMatrixAt(5,l.matrix),this.add(a);let c=new be(t,Xr(50));c.position.set(-16.116,14.37,8.208),c.scale.set(.1,2.428,2.739),this.add(c);let h=new be(t,Xr(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);let u=new be(t,Xr(17));u.position.set(14.904,12.198,-1.832),u.scale.set(.15,4.265,6.331),this.add(u);let d=new be(t,Xr(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let f=new be(t,Xr(20));f.position.set(3.235,11.486,-12.541),f.scale.set(2.5,2,.1),this.add(f);let p=new be(t,Xr(100));p.position.set(0,20,0),p.scale.set(1,.1,1),this.add(p)}dispose(){let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Xr(n){return new Zs({color:0,emissive:16777215,emissiveIntensity:n})}var Vi=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,cu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,cu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawbroadphase_free(t,0)}castRayAndGetNormal(t,e,i,r,s,a,l,c,h,u,d,f){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O),S(s,O);let p=o.rawbroadphase_castRayAndGetNormal(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a,l,c,Dt(h)?Number.MAX_SAFE_INTEGER:h>>>0,!Dt(u),Dt(u)?0:u,!Dt(d),Dt(d)?0:d,ut(f));return p===0?void 0:ts.__wrap(p)}finally{rt[lt++]=void 0}}castRay(t,e,i,r,s,a,l,c,h,u,d,f){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O),S(s,O);let p=o.rawbroadphase_castRay(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a,l,c,Dt(h)?Number.MAX_SAFE_INTEGER:h>>>0,!Dt(u),Dt(u)?0:u,!Dt(d),Dt(d)?0:d,ut(f));return p===0?void 0:La.__wrap(p)}finally{rt[lt++]=void 0}}castShape(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O),S(s,Zt),S(a,O),S(l,te);let _=o.rawbroadphase_castShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l.__wbg_ptr,c,h,u,d,Dt(f)?Number.MAX_SAFE_INTEGER:f>>>0,!Dt(p),Dt(p)?0:p,!Dt(w),Dt(w)?0:w,ut(y));return _===0?void 0:jr.__wrap(_)}finally{rt[lt++]=void 0}}collidersWithAabbIntersectingAabb(t,e,i,r,s,a){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O),S(s,O),o.rawbroadphase_collidersWithAabbIntersectingAabb(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,ut(a))}finally{rt[lt++]=void 0}}intersectionWithShape(t,e,i,r,s,a,l,c,h,u,d){try{let w=o.__wbindgen_add_to_stack_pointer(-16);S(t,Pe),S(e,ee),S(i,ce),S(r,O),S(s,Zt),S(a,te),o.rawbroadphase_intersectionWithShape(w,this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l,Dt(c)?Number.MAX_SAFE_INTEGER:c>>>0,!Dt(h),Dt(h)?0:h,!Dt(u),Dt(u)?0:u,ut(d));var f=ht().getInt32(w+0,!0),p=ht().getFloat64(w+8,!0);return f===0?void 0:p}finally{o.__wbindgen_add_to_stack_pointer(16),rt[lt++]=void 0}}intersectionsWithPoint(t,e,i,r,s,a,l,c,h,u){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O),o.rawbroadphase_intersectionsWithPoint(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,ut(s),a,Dt(l)?Number.MAX_SAFE_INTEGER:l>>>0,!Dt(c),Dt(c)?0:c,!Dt(h),Dt(h)?0:h,ut(u))}finally{rt[lt++]=void 0,rt[lt++]=void 0}}intersectionsWithRay(t,e,i,r,s,a,l,c,h,u,d,f,p){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O),S(s,O),o.rawbroadphase_intersectionsWithRay(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a,l,ut(c),h,Dt(u)?Number.MAX_SAFE_INTEGER:u>>>0,!Dt(d),Dt(d)?0:d,!Dt(f),Dt(f)?0:f,ut(p))}finally{rt[lt++]=void 0,rt[lt++]=void 0}}intersectionsWithShape(t,e,i,r,s,a,l,c,h,u,d,f){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O),S(s,Zt),S(a,te),o.rawbroadphase_intersectionsWithShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,ut(l),c,Dt(h)?Number.MAX_SAFE_INTEGER:h>>>0,!Dt(u),Dt(u)?0:u,!Dt(d),Dt(d)?0:d,ut(f))}finally{rt[lt++]=void 0,rt[lt++]=void 0}}constructor(){let t=o.rawbroadphase_new();return this.__wbg_ptr=t,cu.register(this,this.__wbg_ptr,this),this}projectPointAndGetFeature(t,e,i,r,s,a,l,c,h){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O);let u=o.rawbroadphase_projectPointAndGetFeature(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,Dt(a)?Number.MAX_SAFE_INTEGER:a>>>0,!Dt(l),Dt(l)?0:l,!Dt(c),Dt(c)?0:c,ut(h));return u===0?void 0:$r.__wrap(u)}finally{rt[lt++]=void 0}}projectPoint(t,e,i,r,s,a,l,c,h,u){try{S(t,Pe),S(e,ee),S(i,ce),S(r,O);let d=o.rawbroadphase_projectPoint(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,a,Dt(l)?Number.MAX_SAFE_INTEGER:l>>>0,!Dt(c),Dt(c)?0:c,!Dt(h),Dt(h)?0:h,ut(u));return d===0?void 0:$r.__wrap(d)}finally{rt[lt++]=void 0}}};Symbol.dispose&&(Vi.prototype[Symbol.dispose]=Vi.prototype.free);var lr=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,ep.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawccdsolver_free(t,0)}constructor(){let t=o.rawccdsolver_new();return this.__wbg_ptr=t,ep.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(lr.prototype[Symbol.dispose]=lr.prototype.free);var Zr=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,ip.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawcharactercollision_free(t,0)}handle(){return o.rawcharactercollision_handle(this.__wbg_ptr)}constructor(){let t=o.rawcharactercollision_new();return this.__wbg_ptr=t,ip.register(this,this.__wbg_ptr,this),this}toi(){return o.rawcharactercollision_toi(this.__wbg_ptr)}translationDeltaApplied(t){try{o.rawcharactercollision_translationDeltaApplied(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}translationDeltaRemaining(t){try{o.rawcharactercollision_translationDeltaRemaining(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}worldNormal1(t){try{o.rawcharactercollision_worldNormal1(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}worldNormal2(t){try{o.rawcharactercollision_worldNormal2(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}worldWitness1(t){try{o.rawcharactercollision_worldWitness1(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}worldWitness2(t){try{o.rawcharactercollision_worldWitness2(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(Zr.prototype[Symbol.dispose]=Zr.prototype.free);var ce=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,hu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,hu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawcolliderset_free(t,0)}coActiveCollisionTypes(t){return o.rawcolliderset_coActiveCollisionTypes(this.__wbg_ptr,t)}coActiveEvents(t){return o.rawcolliderset_coActiveEvents(this.__wbg_ptr,t)>>>0}coActiveHooks(t){return o.rawcolliderset_coActiveHooks(this.__wbg_ptr,t)>>>0}coCastCollider(t,e,i,r,s,a,l){S(e,O),S(r,O);let c=o.rawcolliderset_coCastCollider(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s,a,l);return c===0?void 0:jr.__wrap(c)}coCastRayAndGetNormal(t,e,i,r,s){S(e,O),S(i,O);let a=o.rawcolliderset_coCastRayAndGetNormal(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r,s);return a===0?void 0:es.__wrap(a)}coCastRay(t,e,i,r,s){return S(e,O),S(i,O),o.rawcolliderset_coCastRay(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r,s)}coCastShape(t,e,i,r,s,a,l,c,h){S(e,O),S(i,te),S(r,O),S(s,Zt),S(a,O);let u=o.rawcolliderset_coCastShape(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l,c,h);return u===0?void 0:is.__wrap(u)}coCollisionGroups(t){return o.rawcolliderset_coCollisionGroups(this.__wbg_ptr,t)>>>0}coCombineVoxelStates(t,e,i,r,s){o.rawcolliderset_coCombineVoxelStates(this.__wbg_ptr,t,e,i,r,s)}coCompoundFlags(t){let e=o.rawcolliderset_coCompoundFlags(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coContactCollider(t,e,i){let r=o.rawcolliderset_coContactCollider(this.__wbg_ptr,t,e,i);return r===0?void 0:cr.__wrap(r)}coContactForceEventThreshold(t){return o.rawcolliderset_coContactForceEventThreshold(this.__wbg_ptr,t)}coContactShape(t,e,i,r,s){S(e,te),S(i,O),S(r,Zt);let a=o.rawcolliderset_coContactShape(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s);return a===0?void 0:cr.__wrap(a)}coContactSkin(t){return o.rawcolliderset_coContactSkin(this.__wbg_ptr,t)}coContainsPoint(t,e){return S(e,O),o.rawcolliderset_coContainsPoint(this.__wbg_ptr,t,e.__wbg_ptr)!==0}coDensity(t){return o.rawcolliderset_coDensity(this.__wbg_ptr,t)}coFrictionCombineRule(t){return o.rawcolliderset_coFrictionCombineRule(this.__wbg_ptr,t)>>>0}coFriction(t){return o.rawcolliderset_coFriction(this.__wbg_ptr,t)}coHalfExtents(t,e){try{return o.rawcolliderset_coHalfExtents(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coHalfHeight(t){let e=o.rawcolliderset_coHalfHeight(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coHalfspaceNormal(t,e){try{return o.rawcolliderset_coHalfspaceNormal(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coHeightFieldFlags(t){let e=o.rawcolliderset_coHeightFieldFlags(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coHeightfieldHeights(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawcolliderset_coHeightfieldHeights(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);let s;return e!==0&&(s=sn(e,i).slice(),o.__wbindgen_export2(e,4*i,4)),s}finally{o.__wbindgen_add_to_stack_pointer(16)}}coHeightfieldNCols(t){let e=o.rawcolliderset_coHeightfieldNCols(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coHeightfieldNRows(t){let e=o.rawcolliderset_coHeightfieldNRows(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coHeightfieldScale(t,e){try{return o.rawcolliderset_coHeightfieldScale(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coIndices(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawcolliderset_coIndices(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);let s;return e!==0&&(s=Fe(e,i).slice(),o.__wbindgen_export2(e,4*i,4)),s}finally{o.__wbindgen_add_to_stack_pointer(16)}}coIntersectsRay(t,e,i,r){return S(e,O),S(i,O),o.rawcolliderset_coIntersectsRay(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r)!==0}coIntersectsShape(t,e,i,r){return S(e,te),S(i,O),S(r,Zt),o.rawcolliderset_coIntersectsShape(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr)!==0}coIsDeformable(t){return o.rawcolliderset_coIsDeformable(this.__wbg_ptr,t)!==0}coIsEnabled(t){return o.rawcolliderset_coIsEnabled(this.__wbg_ptr,t)!==0}coIsSensor(t){return o.rawcolliderset_coIsSensor(this.__wbg_ptr,t)!==0}coMass(t){return o.rawcolliderset_coMass(this.__wbg_ptr,t)}coParent(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawcolliderset_coParent(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{o.__wbindgen_add_to_stack_pointer(16)}}coPolylineFlags(t){let e=o.rawcolliderset_coPolylineFlags(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coProjectPoint(t,e,i){S(e,O);let r=o.rawcolliderset_coProjectPoint(this.__wbg_ptr,t,e.__wbg_ptr,i);return Qr.__wrap(r)}coPropagateVoxelChange(t,e,i,r,s,a,l,c){o.rawcolliderset_coPropagateVoxelChange(this.__wbg_ptr,t,e,i,r,s,a,l,c)}coRadius(t){let e=o.rawcolliderset_coRadius(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coRestitutionCombineRule(t){return o.rawcolliderset_coRestitutionCombineRule(this.__wbg_ptr,t)>>>0}coRestitution(t){return o.rawcolliderset_coRestitution(this.__wbg_ptr,t)}coRotationWrtParent(t,e){try{return o.rawcolliderset_coRotationWrtParent(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coRotation(t,e){try{o.rawcolliderset_coRotation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}coRoundRadius(t){let e=o.rawcolliderset_coRoundRadius(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coSetActiveCollisionTypes(t,e){o.rawcolliderset_coSetActiveCollisionTypes(this.__wbg_ptr,t,e)}coSetActiveEvents(t,e){o.rawcolliderset_coSetActiveEvents(this.__wbg_ptr,t,e)}coSetActiveHooks(t,e){o.rawcolliderset_coSetActiveHooks(this.__wbg_ptr,t,e)}coSetCollisionGroups(t,e){o.rawcolliderset_coSetCollisionGroups(this.__wbg_ptr,t,e)}coSetContactForceEventThreshold(t,e){o.rawcolliderset_coSetContactForceEventThreshold(this.__wbg_ptr,t,e)}coSetContactSkin(t,e){o.rawcolliderset_coSetContactSkin(this.__wbg_ptr,t,e)}coSetDensity(t,e){o.rawcolliderset_coSetDensity(this.__wbg_ptr,t,e)}coSetEnabled(t,e){o.rawcolliderset_coSetEnabled(this.__wbg_ptr,t,e)}coSetFrictionCombineRule(t,e){o.rawcolliderset_coSetFrictionCombineRule(this.__wbg_ptr,t,e)}coSetFriction(t,e){o.rawcolliderset_coSetFriction(this.__wbg_ptr,t,e)}coSetHalfExtents(t,e){S(e,O),o.rawcolliderset_coSetHalfExtents(this.__wbg_ptr,t,e.__wbg_ptr)}coSetHalfHeight(t,e){o.rawcolliderset_coSetHalfHeight(this.__wbg_ptr,t,e)}coSetMassProperties(t,e,i,r,s){S(i,O),S(r,O),S(s,Zt),o.rawcolliderset_coSetMassProperties(this.__wbg_ptr,t,e,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr)}coSetMass(t,e){o.rawcolliderset_coSetMass(this.__wbg_ptr,t,e)}coSetRadius(t,e){o.rawcolliderset_coSetRadius(this.__wbg_ptr,t,e)}coSetRestitutionCombineRule(t,e){o.rawcolliderset_coSetRestitutionCombineRule(this.__wbg_ptr,t,e)}coSetRestitution(t,e){o.rawcolliderset_coSetRestitution(this.__wbg_ptr,t,e)}coSetRotationWrtParent(t,e,i,r,s){o.rawcolliderset_coSetRotationWrtParent(this.__wbg_ptr,t,e,i,r,s)}coSetRotation(t,e,i,r,s){o.rawcolliderset_coSetRotation(this.__wbg_ptr,t,e,i,r,s)}coSetRoundRadius(t,e){o.rawcolliderset_coSetRoundRadius(this.__wbg_ptr,t,e)}coSetSensor(t,e){o.rawcolliderset_coSetSensor(this.__wbg_ptr,t,e)}coSetShape(t,e){S(e,te),o.rawcolliderset_coSetShape(this.__wbg_ptr,t,e.__wbg_ptr)}coSetSolverGroups(t,e){o.rawcolliderset_coSetSolverGroups(this.__wbg_ptr,t,e)}coSetTranslationWrtParent(t,e,i,r){o.rawcolliderset_coSetTranslationWrtParent(this.__wbg_ptr,t,e,i,r)}coSetTranslation(t,e,i,r){o.rawcolliderset_coSetTranslation(this.__wbg_ptr,t,e,i,r)}coSetVoxel(t,e,i,r,s){o.rawcolliderset_coSetVoxel(this.__wbg_ptr,t,e,i,r,s)}coShapeType(t){return o.rawcolliderset_coShapeType(this.__wbg_ptr,t)}coShape(t){let e=o.rawcolliderset_coShape(this.__wbg_ptr,t);return te.__wrap(e)}coSoftBody(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawcolliderset_coSoftBody(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{o.__wbindgen_add_to_stack_pointer(16)}}coSolverGroups(t){return o.rawcolliderset_coSolverGroups(this.__wbg_ptr,t)>>>0}coTranslationWrtParent(t,e){try{return o.rawcolliderset_coTranslationWrtParent(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}coTranslation(t,e){try{o.rawcolliderset_coTranslation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}coTriMeshFlags(t){let e=o.rawcolliderset_coTriMeshFlags(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}coVertices(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawcolliderset_coVertices(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);let s;return e!==0&&(s=sn(e,i).slice(),o.__wbindgen_export2(e,4*i,4)),s}finally{o.__wbindgen_add_to_stack_pointer(16)}}coVolume(t){return o.rawcolliderset_coVolume(this.__wbg_ptr,t)}coVoxelData(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawcolliderset_coVoxelData(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);let s;return e!==0&&(s=Ip(e,i).slice(),o.__wbindgen_export2(e,4*i,4)),s}finally{o.__wbindgen_add_to_stack_pointer(16)}}coVoxelSize(t){let e=o.rawcolliderset_coVoxelSize(this.__wbg_ptr,t);return e===0?void 0:O.__wrap(e)}contains(t){return o.rawcolliderset_contains(this.__wbg_ptr,t)!==0}createCollider(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y,_,m,x,P,M,A,T,g,E,F){try{let k=o.__wbindgen_add_to_stack_pointer(-16);S(e,te),S(i,O),S(r,Zt),S(l,O),S(c,O),S(h,Zt),S(F,ee),o.rawcolliderset_createCollider(k,this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,a,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u,d,f,p,w,y,_,m,x,P,M,A,T,g,E,F.__wbg_ptr);var D=ht().getInt32(k+0,!0),U=ht().getFloat64(k+8,!0);return D===0?void 0:U}finally{o.__wbindgen_add_to_stack_pointer(16)}}createDeformableCollider(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y,_,m,x,P,M,A,T,g,E,F,D,U,k,q){try{let K=o.__wbindgen_add_to_stack_pointer(-16);S(e,te),S(i,O),S(r,Zt),S(l,O),S(c,O),S(h,Zt);let Y=ye(E,o.__wbindgen_export3),at=Ut;S(k,ee),S(q,bi),o.rawcolliderset_createDeformableCollider(K,this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,a,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u,d,f,p,w,y,_,m,x,P,M,A,T,g,Y,at,F,D,U,k.__wbg_ptr,q.__wbg_ptr);var N=ht().getInt32(K+0,!0),J=ht().getFloat64(K+8,!0);return N===0?void 0:J}finally{o.__wbindgen_add_to_stack_pointer(16)}}forEachColliderHandle(t){try{o.rawcolliderset_forEachColliderHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}isHandleValid(t){return o.rawcolliderset_isHandleValid(this.__wbg_ptr,t)!==0}len(){return o.rawcolliderset_len(this.__wbg_ptr)>>>0}constructor(){let t=o.rawcolliderset_new();return this.__wbg_ptr=t,hu.register(this,this.__wbg_ptr,this),this}remove(t,e,i,r,s){S(e,li),S(i,ee),S(r,bi),o.rawcolliderset_remove(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s)}};Symbol.dispose&&(ce.prototype[Symbol.dispose]=ce.prototype.free);var jr=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,np.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,np.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawcollidershapecasthit_free(t,0)}colliderHandle(){return o.rawcollidershapecasthit_colliderHandle(this.__wbg_ptr)}getComponents(t){try{o.rawcollidershapecasthit_getComponents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(jr.prototype[Symbol.dispose]=jr.prototype.free);var Ma=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,rp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,rp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawcontactforceevent_free(t,0)}collider1(){return o.rawcontactforceevent_collider1(this.__wbg_ptr)}collider2(){return o.rawcontactforceevent_collider2(this.__wbg_ptr)}max_force_direction(t){try{o.rawcontactforceevent_max_force_direction(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}max_force_magnitude(){return o.rawcontactforceevent_max_force_magnitude(this.__wbg_ptr)}total_force(t){try{o.rawcontactforceevent_total_force(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}total_force_magnitude(){return o.rawcontactforceevent_total_force_magnitude(this.__wbg_ptr)}};Symbol.dispose&&(Ma.prototype[Symbol.dispose]=Ma.prototype.free);var Ea=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,sp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,sp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawcontactmanifold_free(t,0)}contact_dist(t){return o.rawcontactmanifold_contact_dist(this.__wbg_ptr,t)}contact_fid1(t){return o.rawcontactmanifold_contact_fid1(this.__wbg_ptr,t)>>>0}contact_fid2(t){return o.rawcontactmanifold_contact_fid2(this.__wbg_ptr,t)>>>0}contact_impulse(t){return o.rawcontactmanifold_contact_impulse(this.__wbg_ptr,t)}contact_local_p1(t,e){try{return o.rawcontactmanifold_contact_local_p1(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}contact_local_p2(t,e){try{return o.rawcontactmanifold_contact_local_p2(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}contact_tangent_impulse_x(t){return o.rawcontactmanifold_contact_tangent_impulse_x(this.__wbg_ptr,t)}contact_tangent_impulse_y(t){return o.rawcontactmanifold_contact_tangent_impulse_y(this.__wbg_ptr,t)}friction(){return o.rawcontactmanifold_friction(this.__wbg_ptr)}local_n1(t){try{o.rawcontactmanifold_local_n1(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}local_n2(t){try{o.rawcontactmanifold_local_n2(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}normal(t){try{o.rawcontactmanifold_normal(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}num_contacts(){return o.rawcontactmanifold_num_contacts(this.__wbg_ptr)>>>0}num_solver_contacts(){return o.rawcontactmanifold_num_solver_contacts(this.__wbg_ptr)>>>0}restitution(){return o.rawcontactmanifold_restitution(this.__wbg_ptr)}solver_contact_dist(t){return o.rawcontactmanifold_solver_contact_dist(this.__wbg_ptr,t)}solver_contact_point(t,e,i){try{return S(t,ee),o.rawcontactmanifold_solver_contact_point(this.__wbg_ptr,t.__wbg_ptr,e,ut(i))!==0}finally{rt[lt++]=void 0}}solver_contact_tangent_velocity(t,e){try{o.rawcontactmanifold_solver_contact_tangent_velocity(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}subshape1(){return o.rawcontactmanifold_subshape1(this.__wbg_ptr)>>>0}subshape2(){return o.rawcontactmanifold_subshape2(this.__wbg_ptr)>>>0}};Symbol.dispose&&(Ea.prototype[Symbol.dispose]=Ea.prototype.free);var Ta=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,ap.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,ap.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawcontactpair_free(t,0)}collider1(){return o.rawcontactpair_collider1(this.__wbg_ptr)}collider2(){return o.rawcontactpair_collider2(this.__wbg_ptr)}contactManifold(t){let e=o.rawcontactpair_contactManifold(this.__wbg_ptr,t);return e===0?void 0:Ea.__wrap(e)}numContactManifolds(){return o.rawcontactpair_numContactManifolds(this.__wbg_ptr)>>>0}};Symbol.dispose&&(Ta.prototype[Symbol.dispose]=Ta.prototype.free);var Ra=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,op.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,op.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawconvexmeshdata_free(t,0)}get indices(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.__wbg_get_rawconvexmeshdata_indices(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}get vertices(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.__wbg_get_rawconvexmeshdata_vertices(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=sn(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}set indices(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.__wbg_set_rawconvexmeshdata_indices(this.__wbg_ptr,e,i)}set vertices(t){let e=Ae(t,o.__wbindgen_export3),i=Ut;o.__wbg_set_rawconvexmeshdata_vertices(this.__wbg_ptr,e,i)}};Symbol.dispose&&(Ra.prototype[Symbol.dispose]=Ra.prototype.free);var Aa=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,lp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawdebugrenderpipeline_free(t,0)}colors(){return Jl(o.rawdebugrenderpipeline_colors(this.__wbg_ptr))}constructor(){let t=o.rawdebugrenderpipeline_new();return this.__wbg_ptr=t,lp.register(this,this.__wbg_ptr,this),this}render(t,e,i,r,s,a,l,c){try{S(t,ee),S(e,ce),S(i,bi),S(r,oi),S(s,ci),S(a,Pe),o.rawdebugrenderpipeline_render(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l,ut(c))}finally{rt[lt++]=void 0}}vertices(){return Jl(o.rawdebugrenderpipeline_vertices(this.__wbg_ptr))}};Symbol.dispose&&(Aa.prototype[Symbol.dispose]=Aa.prototype.free);var Ca=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,cp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,cp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawdeserializedworld_free(t,0)}takeBodies(){let t=o.rawdeserializedworld_takeBodies(this.__wbg_ptr);return t===0?void 0:ee.__wrap(t)}takeBroadPhase(){let t=o.rawdeserializedworld_takeBroadPhase(this.__wbg_ptr);return t===0?void 0:Vi.__wrap(t)}takeColliders(){let t=o.rawdeserializedworld_takeColliders(this.__wbg_ptr);return t===0?void 0:ce.__wrap(t)}takeGravity(){let t=o.rawdeserializedworld_takeGravity(this.__wbg_ptr);return t===0?void 0:O.__wrap(t)}takeImpulseJoints(){let t=o.rawdeserializedworld_takeImpulseJoints(this.__wbg_ptr);return t===0?void 0:oi.__wrap(t)}takeIntegrationParameters(){let t=o.rawdeserializedworld_takeIntegrationParameters(this.__wbg_ptr);return t===0?void 0:bn.__wrap(t)}takeIslandManager(){let t=o.rawdeserializedworld_takeIslandManager(this.__wbg_ptr);return t===0?void 0:li.__wrap(t)}takeMultibodyJoints(){let t=o.rawdeserializedworld_takeMultibodyJoints(this.__wbg_ptr);return t===0?void 0:ci.__wrap(t)}takeNarrowPhase(){let t=o.rawdeserializedworld_takeNarrowPhase(this.__wbg_ptr);return t===0?void 0:Pe.__wrap(t)}takeSoftBodies(){let t=o.rawdeserializedworld_takeSoftBodies(this.__wbg_ptr);return t===0?void 0:bi.__wrap(t)}};Symbol.dispose&&(Ca.prototype[Symbol.dispose]=Ca.prototype.free);var Pa=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,hp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawdynamicraycastvehiclecontroller_free(t,0)}add_wheel(t,e,i,r,s){S(t,O),S(e,O),S(i,O),o.rawdynamicraycastvehiclecontroller_add_wheel(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r,s)}chassis(){return o.rawdynamicraycastvehiclecontroller_chassis(this.__wbg_ptr)}current_vehicle_speed(){return o.rawdynamicraycastvehiclecontroller_current_vehicle_speed(this.__wbg_ptr)}index_forward_axis(){return o.rawdynamicraycastvehiclecontroller_index_forward_axis(this.__wbg_ptr)>>>0}index_up_axis(){return o.rawdynamicraycastvehiclecontroller_index_up_axis(this.__wbg_ptr)>>>0}constructor(t){let e=o.rawdynamicraycastvehiclecontroller_new(t);return this.__wbg_ptr=e,hp.register(this,this.__wbg_ptr,this),this}num_wheels(){return o.rawdynamicraycastvehiclecontroller_num_wheels(this.__wbg_ptr)>>>0}set_index_forward_axis(t){o.rawdynamicraycastvehiclecontroller_set_index_forward_axis(this.__wbg_ptr,t)}set_index_up_axis(t){o.rawdynamicraycastvehiclecontroller_set_index_up_axis(this.__wbg_ptr,t)}set_wheel_axle_cs(t,e){S(e,O),o.rawdynamicraycastvehiclecontroller_set_wheel_axle_cs(this.__wbg_ptr,t,e.__wbg_ptr)}set_wheel_brake(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_brake(this.__wbg_ptr,t,e)}set_wheel_chassis_connection_point_cs(t,e){S(e,O),o.rawdynamicraycastvehiclecontroller_set_wheel_chassis_connection_point_cs(this.__wbg_ptr,t,e.__wbg_ptr)}set_wheel_direction_cs(t,e){S(e,O),o.rawdynamicraycastvehiclecontroller_set_wheel_direction_cs(this.__wbg_ptr,t,e.__wbg_ptr)}set_wheel_engine_force(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_engine_force(this.__wbg_ptr,t,e)}set_wheel_friction_slip(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_friction_slip(this.__wbg_ptr,t,e)}set_wheel_max_suspension_force(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_force(this.__wbg_ptr,t,e)}set_wheel_max_suspension_travel(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_max_suspension_travel(this.__wbg_ptr,t,e)}set_wheel_radius(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_radius(this.__wbg_ptr,t,e)}set_wheel_side_friction_stiffness(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_side_friction_stiffness(this.__wbg_ptr,t,e)}set_wheel_steering(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_steering(this.__wbg_ptr,t,e)}set_wheel_suspension_compression(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_suspension_compression(this.__wbg_ptr,t,e)}set_wheel_suspension_relaxation(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_suspension_relaxation(this.__wbg_ptr,t,e)}set_wheel_suspension_rest_length(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_suspension_rest_length(this.__wbg_ptr,t,e)}set_wheel_suspension_stiffness(t,e){o.rawdynamicraycastvehiclecontroller_set_wheel_suspension_stiffness(this.__wbg_ptr,t,e)}update_vehicle(t,e,i,r,s,a,l,c){try{S(e,Vi),S(i,Pe),S(r,ee),S(s,ce),o.rawdynamicraycastvehiclecontroller_update_vehicle(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a,Dt(l)?Number.MAX_SAFE_INTEGER:l>>>0,ut(c))}finally{rt[lt++]=void 0}}wheel_axle_cs(t,e){try{return o.rawdynamicraycastvehiclecontroller_wheel_axle_cs(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_brake(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_brake(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_chassis_connection_point_cs(t,e){try{return o.rawdynamicraycastvehiclecontroller_wheel_chassis_connection_point_cs(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_contact_normal_ws(t,e){try{return o.rawdynamicraycastvehiclecontroller_wheel_contact_normal_ws(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_contact_point_ws(t,e){try{return o.rawdynamicraycastvehiclecontroller_wheel_contact_point_ws(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_direction_cs(t,e){try{return o.rawdynamicraycastvehiclecontroller_wheel_direction_cs(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_engine_force(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_engine_force(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_forward_impulse(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_forward_impulse(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_friction_slip(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_friction_slip(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_ground_object(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawdynamicraycastvehiclecontroller_wheel_ground_object(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{o.__wbindgen_add_to_stack_pointer(16)}}wheel_hard_point_ws(t,e){try{return o.rawdynamicraycastvehiclecontroller_wheel_hard_point_ws(this.__wbg_ptr,t,ut(e))!==0}finally{rt[lt++]=void 0}}wheel_is_in_contact(t){return o.rawdynamicraycastvehiclecontroller_wheel_is_in_contact(this.__wbg_ptr,t)!==0}wheel_max_suspension_force(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_max_suspension_force(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_max_suspension_travel(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_max_suspension_travel(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_radius(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_radius(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_rotation(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_rotation(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_side_friction_stiffness(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_side_friction_stiffness(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_side_impulse(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_side_impulse(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_steering(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_steering(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_compression(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_suspension_compression(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_force(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_suspension_force(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_length(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_suspension_length(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_relaxation(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_suspension_relaxation(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_rest_length(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_suspension_rest_length(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}wheel_suspension_stiffness(t){let e=o.rawdynamicraycastvehiclecontroller_wheel_suspension_stiffness(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}};Symbol.dispose&&(Pa.prototype[Symbol.dispose]=Pa.prototype.free);var Kr=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,up.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_raweventqueue_free(t,0)}clear(){o.raweventqueue_clear(this.__wbg_ptr)}drainCollisionEvents(t){try{o.raweventqueue_drainCollisionEvents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}drainContactForceEvents(t){try{o.raweventqueue_drainContactForceEvents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}drainSoftBodyTearEvents(t){try{o.raweventqueue_drainSoftBodyTearEvents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}constructor(t){let e=o.raweventqueue_new(t);return this.__wbg_ptr=e,up.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(Kr.prototype[Symbol.dispose]=Kr.prototype.free),Object.freeze({Vertex:0,0:"Vertex",Edge:1,1:"Edge",Face:2,2:"Face",Unknown:3,3:"Unknown"});var fi=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,dp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,dp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawgenericjoint_free(t,0)}static fixed(t,e,i,r){S(t,O),S(e,Zt),S(i,O),S(r,Zt);let s=o.rawgenericjoint_fixed(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr);return n.__wrap(s)}static generic(t,e,i,r){S(t,O),S(e,O),S(i,O);let s=o.rawgenericjoint_generic(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r);return s===0?void 0:n.__wrap(s)}static prismatic(t,e,i,r,s,a){S(t,O),S(e,O),S(i,O);let l=o.rawgenericjoint_prismatic(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r,s,a);return l===0?void 0:n.__wrap(l)}static revoluteWithAxes(t,e,i,r){S(t,O),S(e,O),S(i,O),S(r,O);let s=o.rawgenericjoint_revoluteWithAxes(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr);return s===0?void 0:n.__wrap(s)}static revolute(t,e,i){S(t,O),S(e,O),S(i,O);let r=o.rawgenericjoint_revolute(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr);return r===0?void 0:n.__wrap(r)}static rope(t,e,i){S(e,O),S(i,O);let r=o.rawgenericjoint_rope(t,e.__wbg_ptr,i.__wbg_ptr);return n.__wrap(r)}static spherical(t,e){S(t,O),S(e,O);let i=o.rawgenericjoint_spherical(t.__wbg_ptr,e.__wbg_ptr);return n.__wrap(i)}static spring(t,e,i,r,s){S(r,O),S(s,O);let a=o.rawgenericjoint_spring(t,e,i,r.__wbg_ptr,s.__wbg_ptr);return n.__wrap(a)}};Symbol.dispose&&(fi.prototype[Symbol.dispose]=fi.prototype.free);var oi=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,uu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,uu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawimpulsejointset_free(t,0)}contains(t){return o.rawimpulsejointset_contains(this.__wbg_ptr,t)!==0}createJoint(t,e,i,r){return S(t,fi),o.rawimpulsejointset_createJoint(this.__wbg_ptr,t.__wbg_ptr,e,i,r)}forEachJointAttachedToRigidBody(t,e){try{o.rawimpulsejointset_forEachJointAttachedToRigidBody(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}forEachJointHandle(t){try{o.rawimpulsejointset_forEachJointHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}jointAnchor1(t,e){try{o.rawimpulsejointset_jointAnchor1(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}jointAnchor2(t,e){try{o.rawimpulsejointset_jointAnchor2(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}jointBodyHandle1(t){return o.rawimpulsejointset_jointBodyHandle1(this.__wbg_ptr,t)}jointBodyHandle2(t){return o.rawimpulsejointset_jointBodyHandle2(this.__wbg_ptr,t)}jointConfigureMotorModel(t,e,i){o.rawimpulsejointset_jointConfigureMotorModel(this.__wbg_ptr,t,e,i)}jointConfigureMotorPosition(t,e,i,r,s){o.rawimpulsejointset_jointConfigureMotorPosition(this.__wbg_ptr,t,e,i,r,s)}jointConfigureMotorVelocity(t,e,i,r){o.rawimpulsejointset_jointConfigureMotorVelocity(this.__wbg_ptr,t,e,i,r)}jointConfigureMotor(t,e,i,r,s,a){o.rawimpulsejointset_jointConfigureMotor(this.__wbg_ptr,t,e,i,r,s,a)}jointContactsEnabled(t){return o.rawimpulsejointset_jointContactsEnabled(this.__wbg_ptr,t)!==0}jointFrameX1(t,e){try{o.rawimpulsejointset_jointFrameX1(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}jointFrameX2(t,e){try{o.rawimpulsejointset_jointFrameX2(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}jointLimitsEnabled(t,e){return o.rawimpulsejointset_jointLimitsEnabled(this.__wbg_ptr,t,e)!==0}jointLimitsMax(t,e){return o.rawimpulsejointset_jointLimitsMax(this.__wbg_ptr,t,e)}jointLimitsMin(t,e){return o.rawimpulsejointset_jointLimitsMin(this.__wbg_ptr,t,e)}jointSetAnchor1(t,e){S(e,O),o.rawimpulsejointset_jointSetAnchor1(this.__wbg_ptr,t,e.__wbg_ptr)}jointSetAnchor2(t,e){S(e,O),o.rawimpulsejointset_jointSetAnchor2(this.__wbg_ptr,t,e.__wbg_ptr)}jointSetContactsEnabled(t,e){o.rawimpulsejointset_jointSetContactsEnabled(this.__wbg_ptr,t,e)}jointSetFrameX1(t,e){S(e,Zt),o.rawimpulsejointset_jointSetFrameX1(this.__wbg_ptr,t,e.__wbg_ptr)}jointSetFrameX2(t,e){S(e,Zt),o.rawimpulsejointset_jointSetFrameX2(this.__wbg_ptr,t,e.__wbg_ptr)}jointSetLimits(t,e,i,r){o.rawimpulsejointset_jointSetLimits(this.__wbg_ptr,t,e,i,r)}jointSetLocalFrame1(t,e,i){S(e,O),S(i,Zt),o.rawimpulsejointset_jointSetLocalFrame1(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr)}jointSetLocalFrame2(t,e,i){S(e,O),S(i,Zt),o.rawimpulsejointset_jointSetLocalFrame2(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr)}jointSetMotorMaxForce(t,e,i){o.rawimpulsejointset_jointSetMotorMaxForce(this.__wbg_ptr,t,e,i)}jointType(t){return o.rawimpulsejointset_jointType(this.__wbg_ptr,t)}len(){return o.rawimpulsejointset_len(this.__wbg_ptr)>>>0}constructor(){let t=o.rawimpulsejointset_new();return this.__wbg_ptr=t,uu.register(this,this.__wbg_ptr,this),this}remove(t,e){o.rawimpulsejointset_remove(this.__wbg_ptr,t,e)}};Symbol.dispose&&(oi.prototype[Symbol.dispose]=oi.prototype.free);var bn=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,du.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,du.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawintegrationparameters_free(t,0)}get contact_erp(){return o.rawintegrationparameters_contact_erp(this.__wbg_ptr)}get dt(){return o.rawintegrationparameters_dt(this.__wbg_ptr)}get lengthUnit(){return o.rawintegrationparameters_lengthUnit(this.__wbg_ptr)}get maxCcdSubsteps(){return o.rawintegrationparameters_maxCcdSubsteps(this.__wbg_ptr)>>>0}constructor(){let t=o.rawintegrationparameters_new();return this.__wbg_ptr=t,du.register(this,this.__wbg_ptr,this),this}get normalizedAllowedLinearError(){return o.rawintegrationparameters_normalizedAllowedLinearError(this.__wbg_ptr)}get normalizedPredictionDistance(){return o.rawintegrationparameters_normalizedPredictionDistance(this.__wbg_ptr)}get numInternalPgsIterations(){return o.rawintegrationparameters_numInternalPgsIterations(this.__wbg_ptr)>>>0}get numSolverIterations(){return o.rawintegrationparameters_numSolverIterations(this.__wbg_ptr)>>>0}set contact_natural_frequency(t){o.rawintegrationparameters_set_contact_natural_frequency(this.__wbg_ptr,t)}set dt(t){o.rawintegrationparameters_set_dt(this.__wbg_ptr,t)}set lengthUnit(t){o.rawintegrationparameters_set_lengthUnit(this.__wbg_ptr,t)}set maxCcdSubsteps(t){o.rawintegrationparameters_set_maxCcdSubsteps(this.__wbg_ptr,t)}set normalizedAllowedLinearError(t){o.rawintegrationparameters_set_normalizedAllowedLinearError(this.__wbg_ptr,t)}set normalizedPredictionDistance(t){o.rawintegrationparameters_set_normalizedPredictionDistance(this.__wbg_ptr,t)}set numInternalPgsIterations(t){o.rawintegrationparameters_set_numInternalPgsIterations(this.__wbg_ptr,t)}set numSolverIterations(t){o.rawintegrationparameters_set_numSolverIterations(this.__wbg_ptr,t)}set softBodiesContactStiffening(t){o.rawintegrationparameters_set_softBodiesContactStiffening(this.__wbg_ptr,t)}set softBodiesFemLinearTolerance(t){o.rawintegrationparameters_set_softBodiesFemLinearTolerance(this.__wbg_ptr,t)}set softBodiesFemMaxDenseDofs(t){o.rawintegrationparameters_set_softBodiesFemMaxDenseDofs(this.__wbg_ptr,t)}set softBodiesFemMaxLinearIterations(t){o.rawintegrationparameters_set_softBodiesFemMaxLinearIterations(this.__wbg_ptr,t)}set softBodiesMaxExtraSubsteps(t){o.rawintegrationparameters_set_softBodiesMaxExtraSubsteps(this.__wbg_ptr,t)}set softBodiesRecovery(t){S(t,On),o.rawintegrationparameters_set_softBodiesRecovery(this.__wbg_ptr,t.__wbg_ptr)}set softBodiesResweepStrain(t){o.rawintegrationparameters_set_softBodiesResweepStrain(this.__wbg_ptr,t)}get softBodiesContactStiffening(){return o.rawintegrationparameters_softBodiesContactStiffening(this.__wbg_ptr)}get softBodiesFemLinearTolerance(){return o.rawintegrationparameters_softBodiesFemLinearTolerance(this.__wbg_ptr)}get softBodiesFemMaxDenseDofs(){return o.rawintegrationparameters_softBodiesFemMaxDenseDofs(this.__wbg_ptr)>>>0}get softBodiesFemMaxLinearIterations(){return o.rawintegrationparameters_softBodiesFemMaxLinearIterations(this.__wbg_ptr)>>>0}get softBodiesMaxExtraSubsteps(){return o.rawintegrationparameters_softBodiesMaxExtraSubsteps(this.__wbg_ptr)>>>0}get softBodiesRecovery(){let t=o.rawintegrationparameters_softBodiesRecovery(this.__wbg_ptr);return On.__wrap(t)}get softBodiesResweepStrain(){return o.rawintegrationparameters_softBodiesResweepStrain(this.__wbg_ptr)}};Symbol.dispose&&(bn.prototype[Symbol.dispose]=bn.prototype.free);var li=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,fu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,fu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawislandmanager_free(t,0)}forEachActiveRigidBodyHandle(t){try{o.rawislandmanager_forEachActiveRigidBodyHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}constructor(){let t=o.rawislandmanager_new();return this.__wbg_ptr=t,fu.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(li.prototype[Symbol.dispose]=li.prototype.free);var Uc=Object.freeze({LinX:0,0:"LinX",LinY:1,1:"LinY",LinZ:2,2:"LinZ",AngX:3,3:"AngX",AngY:4,4:"AngY",AngZ:5,5:"AngZ"}),zi=Object.freeze({Revolute:0,0:"Revolute",Fixed:1,1:"Fixed",Prismatic:2,2:"Prismatic",Rope:3,3:"Rope",Spring:4,4:"Spring",Spherical:5,5:"Spherical",Generic:6,6:"Generic"}),Ia=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,fp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawkinematiccharactercontroller_free(t,0)}autostepEnabled(){return o.rawkinematiccharactercontroller_autostepEnabled(this.__wbg_ptr)!==0}autostepIncludesDynamicBodies(){let t=o.rawkinematiccharactercontroller_autostepIncludesDynamicBodies(this.__wbg_ptr);return t===16777215?void 0:t!==0}autostepMaxHeight(){let t=o.rawkinematiccharactercontroller_autostepMaxHeight(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}autostepMinWidth(){let t=o.rawkinematiccharactercontroller_autostepMinWidth(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}computeColliderMovement(t,e,i,r,s,a,l,c,h,u,d,f){try{S(e,Vi),S(i,Pe),S(r,ee),S(s,ce),S(l,O),o.rawkinematiccharactercontroller_computeColliderMovement(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a,l.__wbg_ptr,c,Dt(h)?Number.MAX_SAFE_INTEGER:Math.fround(h),u,Dt(d)?Number.MAX_SAFE_INTEGER:d>>>0,ut(f))}finally{rt[lt++]=void 0}}computedCollision(t,e){return S(e,Zr),o.rawkinematiccharactercontroller_computedCollision(this.__wbg_ptr,t,e.__wbg_ptr)!==0}computedGrounded(){return o.rawkinematiccharactercontroller_computedGrounded(this.__wbg_ptr)!==0}computedMovement(t){try{o.rawkinematiccharactercontroller_computedMovement(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}disableAutostep(){o.rawkinematiccharactercontroller_disableAutostep(this.__wbg_ptr)}disableSnapToGround(){o.rawkinematiccharactercontroller_disableSnapToGround(this.__wbg_ptr)}enableAutostep(t,e,i){o.rawkinematiccharactercontroller_enableAutostep(this.__wbg_ptr,t,e,i)}enableSnapToGround(t){o.rawkinematiccharactercontroller_enableSnapToGround(this.__wbg_ptr,t)}maxSlopeClimbAngle(){return o.rawkinematiccharactercontroller_maxSlopeClimbAngle(this.__wbg_ptr)}minSlopeSlideAngle(){return o.rawkinematiccharactercontroller_minSlopeSlideAngle(this.__wbg_ptr)}constructor(t){let e=o.rawkinematiccharactercontroller_new(t);return this.__wbg_ptr=e,fp.register(this,this.__wbg_ptr,this),this}normalNudgeFactor(){return o.rawkinematiccharactercontroller_normalNudgeFactor(this.__wbg_ptr)}numComputedCollisions(){return o.rawkinematiccharactercontroller_numComputedCollisions(this.__wbg_ptr)>>>0}offset(){return o.rawkinematiccharactercontroller_offset(this.__wbg_ptr)}setMaxSlopeClimbAngle(t){o.rawkinematiccharactercontroller_setMaxSlopeClimbAngle(this.__wbg_ptr,t)}setMinSlopeSlideAngle(t){o.rawkinematiccharactercontroller_setMinSlopeSlideAngle(this.__wbg_ptr,t)}setNormalNudgeFactor(t){o.rawkinematiccharactercontroller_setNormalNudgeFactor(this.__wbg_ptr,t)}setOffset(t){o.rawkinematiccharactercontroller_setOffset(this.__wbg_ptr,t)}setSlideEnabled(t){o.rawkinematiccharactercontroller_setSlideEnabled(this.__wbg_ptr,t)}setUp(t){S(t,O),o.rawkinematiccharactercontroller_setUp(this.__wbg_ptr,t.__wbg_ptr)}slideEnabled(){return o.rawkinematiccharactercontroller_slideEnabled(this.__wbg_ptr)!==0}snapToGroundDistance(){let t=o.rawkinematiccharactercontroller_snapToGroundDistance(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}snapToGroundEnabled(){return o.rawkinematiccharactercontroller_snapToGroundEnabled(this.__wbg_ptr)!==0}up(){let t=o.rawkinematiccharactercontroller_up(this.__wbg_ptr);return O.__wrap(t)}};Symbol.dispose&&(Ia.prototype[Symbol.dispose]=Ia.prototype.free),Object.freeze({AccelerationBased:0,0:"AccelerationBased",ForceBased:1,1:"ForceBased"});var ci=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,pu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,pu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawmultibodyjointset_free(t,0)}contains(t){return o.rawmultibodyjointset_contains(this.__wbg_ptr,t)!==0}createJoint(t,e,i,r){return S(t,fi),o.rawmultibodyjointset_createJoint(this.__wbg_ptr,t.__wbg_ptr,e,i,r)}forEachJointAttachedToRigidBody(t,e){try{o.rawmultibodyjointset_forEachJointAttachedToRigidBody(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}forEachJointHandle(t){try{o.rawmultibodyjointset_forEachJointHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}jointAnchor1(t){let e=o.rawmultibodyjointset_jointAnchor1(this.__wbg_ptr,t);return O.__wrap(e)}jointAnchor2(t){let e=o.rawmultibodyjointset_jointAnchor2(this.__wbg_ptr,t);return O.__wrap(e)}jointContactsEnabled(t){return o.rawmultibodyjointset_jointContactsEnabled(this.__wbg_ptr,t)!==0}jointFrameX1(t){let e=o.rawmultibodyjointset_jointFrameX1(this.__wbg_ptr,t);return Zt.__wrap(e)}jointFrameX2(t){let e=o.rawmultibodyjointset_jointFrameX2(this.__wbg_ptr,t);return Zt.__wrap(e)}jointLimitsEnabled(t,e){return o.rawmultibodyjointset_jointLimitsEnabled(this.__wbg_ptr,t,e)!==0}jointLimitsMax(t,e){return o.rawmultibodyjointset_jointLimitsMax(this.__wbg_ptr,t,e)}jointLimitsMin(t,e){return o.rawmultibodyjointset_jointLimitsMin(this.__wbg_ptr,t,e)}jointSetContactsEnabled(t,e){o.rawmultibodyjointset_jointSetContactsEnabled(this.__wbg_ptr,t,e)}jointType(t){return o.rawmultibodyjointset_jointType(this.__wbg_ptr,t)}constructor(){let t=o.rawmultibodyjointset_new();return this.__wbg_ptr=t,pu.register(this,this.__wbg_ptr,this),this}remove(t,e){o.rawmultibodyjointset_remove(this.__wbg_ptr,t,e)}};Symbol.dispose&&(ci.prototype[Symbol.dispose]=ci.prototype.free);var Pe=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,_u.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,_u.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawnarrowphase_free(t,0)}contact_pair(t,e){let i=o.rawnarrowphase_contact_pair(this.__wbg_ptr,t,e);return i===0?void 0:Ta.__wrap(i)}contact_pairs_with(t,e){o.rawnarrowphase_contact_pairs_with(this.__wbg_ptr,t,Ee(e))}intersection_pair(t,e){return o.rawnarrowphase_intersection_pair(this.__wbg_ptr,t,e)!==0}intersection_pairs_with(t,e){o.rawnarrowphase_intersection_pairs_with(this.__wbg_ptr,t,Ee(e))}constructor(){let t=o.rawnarrowphase_new();return this.__wbg_ptr=t,_u.register(this,this.__wbg_ptr,this),this}};Symbol.dispose&&(Pe.prototype[Symbol.dispose]=Pe.prototype.free);var Da=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,pp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawphysicspipeline_free(t,0)}is_profiler_enabled(){return o.rawphysicspipeline_is_profiler_enabled(this.__wbg_ptr)!==0}constructor(){let t=o.rawphysicspipeline_new();return this.__wbg_ptr=t,pp.register(this,this.__wbg_ptr,this),this}set_profiler_enabled(t){o.rawphysicspipeline_set_profiler_enabled(this.__wbg_ptr,t)}stepWithEvents(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y){S(t,O),S(e,bn),S(i,li),S(r,Vi),S(s,Pe),S(a,ee),S(l,ce),S(c,bi),S(h,oi),S(u,ci),S(d,lr),S(f,Kr),o.rawphysicspipeline_stepWithEvents(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u.__wbg_ptr,d.__wbg_ptr,f.__wbg_ptr,Ee(p),Ee(w),Ee(y))}step(t,e,i,r,s,a,l,c,h,u,d){S(t,O),S(e,bn),S(i,li),S(r,Vi),S(s,Pe),S(a,ee),S(l,ce),S(c,bi),S(h,oi),S(u,ci),S(d,lr),o.rawphysicspipeline_step(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u.__wbg_ptr,d.__wbg_ptr)}timing_broad_phase(){return o.rawphysicspipeline_timing_broad_phase(this.__wbg_ptr)}timing_ccd(){return o.rawphysicspipeline_timing_ccd(this.__wbg_ptr)}timing_ccd_broad_phase(){return o.rawphysicspipeline_timing_ccd_broad_phase(this.__wbg_ptr)}timing_ccd_narrow_phase(){return o.rawphysicspipeline_timing_ccd_narrow_phase(this.__wbg_ptr)}timing_ccd_solver(){return o.rawphysicspipeline_timing_ccd_solver(this.__wbg_ptr)}timing_ccd_toi_computation(){return o.rawphysicspipeline_timing_ccd_toi_computation(this.__wbg_ptr)}timing_collision_detection(){return o.rawphysicspipeline_timing_collision_detection(this.__wbg_ptr)}timing_island_construction(){return o.rawphysicspipeline_timing_island_construction(this.__wbg_ptr)}timing_narrow_phase(){return o.rawphysicspipeline_timing_narrow_phase(this.__wbg_ptr)}timing_solver(){return o.rawphysicspipeline_timing_solver(this.__wbg_ptr)}timing_step(){return o.rawphysicspipeline_timing_step(this.__wbg_ptr)}timing_user_changes(){return o.rawphysicspipeline_timing_user_changes(this.__wbg_ptr)}timing_velocity_assembly(){return o.rawphysicspipeline_timing_velocity_assembly(this.__wbg_ptr)}timing_velocity_resolution(){return o.rawphysicspipeline_timing_velocity_resolution(this.__wbg_ptr)}timing_velocity_update(){return o.rawphysicspipeline_timing_velocity_update(this.__wbg_ptr)}timing_velocity_writeback(){return o.rawphysicspipeline_timing_velocity_writeback(this.__wbg_ptr)}};Symbol.dispose&&(Da.prototype[Symbol.dispose]=Da.prototype.free);var Na=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,_p.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawpidcontroller_free(t,0)}angular_correction(t,e,i,r,s,a){try{S(e,ee),S(r,Zt),S(s,O),o.rawpidcontroller_angular_correction(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s.__wbg_ptr,ut(a))}finally{rt[lt++]=void 0}}apply_angular_correction(t,e,i,r,s){S(e,ee),S(r,Zt),S(s,O),o.rawpidcontroller_apply_angular_correction(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s.__wbg_ptr)}apply_linear_correction(t,e,i,r,s){S(e,ee),S(r,O),S(s,O),o.rawpidcontroller_apply_linear_correction(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s.__wbg_ptr)}linear_correction(t,e,i,r,s,a){try{S(e,ee),S(r,O),S(s,O),o.rawpidcontroller_linear_correction(this.__wbg_ptr,t,e.__wbg_ptr,i,r.__wbg_ptr,s.__wbg_ptr,ut(a))}finally{rt[lt++]=void 0}}constructor(t,e,i,r){let s=o.rawpidcontroller_new(t,e,i,r);return this.__wbg_ptr=s,_p.register(this,this.__wbg_ptr,this),this}reset_integrals(){o.rawpidcontroller_reset_integrals(this.__wbg_ptr)}set_axes_mask(t){o.rawpidcontroller_set_axes_mask(this.__wbg_ptr,t)}set_kd(t,e){o.rawpidcontroller_set_kd(this.__wbg_ptr,t,e)}set_ki(t,e){o.rawpidcontroller_set_ki(this.__wbg_ptr,t,e)}set_kp(t,e){o.rawpidcontroller_set_kp(this.__wbg_ptr,t,e)}};Symbol.dispose&&(Na.prototype[Symbol.dispose]=Na.prototype.free);var $r=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,mp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,mp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawpointcolliderprojection_free(t,0)}colliderHandle(){return o.rawpointcolliderprojection_colliderHandle(this.__wbg_ptr)}featureId(){let t=o.rawpointcolliderprojection_featureId(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}featureType(){return o.rawpointcolliderprojection_featureType(this.__wbg_ptr)}isInside(){return o.rawpointcolliderprojection_isInside(this.__wbg_ptr)!==0}point(t){try{o.rawpointcolliderprojection_point(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&($r.prototype[Symbol.dispose]=$r.prototype.free);var Qr=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,gp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,gp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawpointprojection_free(t,0)}isInside(){return o.rawpointprojection_isInside(this.__wbg_ptr)!==0}point(t){try{o.rawpointprojection_point(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(Qr.prototype[Symbol.dispose]=Qr.prototype.free);var La=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,wp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,wp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawraycolliderhit_free(t,0)}colliderHandle(){return o.rawraycolliderhit_colliderHandle(this.__wbg_ptr)}timeOfImpact(){return o.rawraycolliderhit_timeOfImpact(this.__wbg_ptr)}};Symbol.dispose&&(La.prototype[Symbol.dispose]=La.prototype.free);var ts=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,bp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,bp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawraycolliderintersection_free(t,0)}colliderHandle(){return o.rawraycolliderintersection_colliderHandle(this.__wbg_ptr)}featureId(){let t=o.rawraycolliderintersection_featureId(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}featureType(){return o.rawraycolliderintersection_featureType(this.__wbg_ptr)}normal(t){try{o.rawraycolliderintersection_normal(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}time_of_impact(){return o.rawraycolliderintersection_time_of_impact(this.__wbg_ptr)}};Symbol.dispose&&(ts.prototype[Symbol.dispose]=ts.prototype.free);var es=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,yp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,yp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawrayintersection_free(t,0)}featureId(){let t=o.rawrayintersection_featureId(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}featureType(){return o.rawrayintersection_featureType(this.__wbg_ptr)}normal(t){try{o.rawrayintersection_normal(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}time_of_impact(){return o.rawrayintersection_time_of_impact(this.__wbg_ptr)}};Symbol.dispose&&(es.prototype[Symbol.dispose]=es.prototype.free);var ee=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,mu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,mu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawrigidbodyset_free(t,0)}contains(t){return o.rawrigidbodyset_contains(this.__wbg_ptr,t)!==0}createRigidBody(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y,_,m,x,P,M,A,T,g,E,F,D,U){return S(e,O),S(i,Zt),S(l,O),S(c,O),S(h,O),S(u,O),S(d,Zt),o.rawrigidbodyset_createRigidBody(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r,s,a,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u.__wbg_ptr,d.__wbg_ptr,f,p,w,y,_,m,x,P,M,A,T,g,E,F,D,U)}forEachRigidBodyHandle(t){try{o.rawrigidbodyset_forEachRigidBodyHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}len(){return o.rawrigidbodyset_len(this.__wbg_ptr)>>>0}constructor(){let t=o.rawrigidbodyset_new();return this.__wbg_ptr=t,mu.register(this,this.__wbg_ptr,this),this}propagateModifiedBodyPositionsToColliders(t){S(t,ce),o.rawrigidbodyset_propagateModifiedBodyPositionsToColliders(this.__wbg_ptr,t.__wbg_ptr)}rbAddForceAtPoint(t,e,i,r){S(e,O),S(i,O),o.rawrigidbodyset_rbAddForceAtPoint(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r)}rbAddForce(t,e,i){S(e,O),o.rawrigidbodyset_rbAddForce(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbAddTorque(t,e,i){S(e,O),o.rawrigidbodyset_rbAddTorque(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbAdditionalPgsIterations(t){return o.rawrigidbodyset_rbAdditionalPgsIterations(this.__wbg_ptr,t)>>>0}rbAdditionalSolverIterations(t){return o.rawrigidbodyset_rbAdditionalSolverIterations(this.__wbg_ptr,t)>>>0}rbAngularDamping(t){return o.rawrigidbodyset_rbAngularDamping(this.__wbg_ptr,t)}rbAngvel(t,e){try{o.rawrigidbodyset_rbAngvel(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbApplyImpulseAtPoint(t,e,i,r){S(e,O),S(i,O),o.rawrigidbodyset_rbApplyImpulseAtPoint(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r)}rbApplyImpulse(t,e,i){S(e,O),o.rawrigidbodyset_rbApplyImpulse(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbApplyTorqueImpulse(t,e,i){S(e,O),o.rawrigidbodyset_rbApplyTorqueImpulse(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbBodyType(t){return o.rawrigidbodyset_rbBodyType(this.__wbg_ptr,t)}rbCollider(t,e){return o.rawrigidbodyset_rbCollider(this.__wbg_ptr,t,e)}rbDominanceGroup(t){return o.rawrigidbodyset_rbDominanceGroup(this.__wbg_ptr,t)}rbEffectiveAngularInertia(t,e){try{o.rawrigidbodyset_rbEffectiveAngularInertia(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbEffectiveInvMass(t,e){try{o.rawrigidbodyset_rbEffectiveInvMass(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbEffectiveWorldInvInertia(t,e){try{o.rawrigidbodyset_rbEffectiveWorldInvInertia(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbEnableCcd(t,e){o.rawrigidbodyset_rbEnableCcd(this.__wbg_ptr,t,e)}rbGravityScale(t){return o.rawrigidbodyset_rbGravityScale(this.__wbg_ptr,t)}rbInvMass(t){return o.rawrigidbodyset_rbInvMass(this.__wbg_ptr,t)}rbInvPrincipalInertia(t,e){try{o.rawrigidbodyset_rbInvPrincipalInertia(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbIsCcdEnabled(t){return o.rawrigidbodyset_rbIsCcdEnabled(this.__wbg_ptr,t)!==0}rbIsDynamic(t){return o.rawrigidbodyset_rbIsDynamic(this.__wbg_ptr,t)!==0}rbIsEnabled(t){return o.rawrigidbodyset_rbIsEnabled(this.__wbg_ptr,t)!==0}rbIsFixed(t){return o.rawrigidbodyset_rbIsFixed(this.__wbg_ptr,t)!==0}rbIsKinematic(t){return o.rawrigidbodyset_rbIsKinematic(this.__wbg_ptr,t)!==0}rbIsMoving(t){return o.rawrigidbodyset_rbIsMoving(this.__wbg_ptr,t)!==0}rbIsSleeping(t){return o.rawrigidbodyset_rbIsSleeping(this.__wbg_ptr,t)!==0}rbIsSoftFrame(t){return o.rawrigidbodyset_rbIsSoftFrame(this.__wbg_ptr,t)!==0}rbLinearDamping(t){return o.rawrigidbodyset_rbLinearDamping(this.__wbg_ptr,t)}rbLinvel(t,e){try{o.rawrigidbodyset_rbLinvel(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbLocalCom(t,e){try{o.rawrigidbodyset_rbLocalCom(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbLockRotations(t,e,i){o.rawrigidbodyset_rbLockRotations(this.__wbg_ptr,t,e,i)}rbLockTranslations(t,e,i){o.rawrigidbodyset_rbLockTranslations(this.__wbg_ptr,t,e,i)}rbMass(t){return o.rawrigidbodyset_rbMass(this.__wbg_ptr,t)}rbNextRotation(t,e){try{o.rawrigidbodyset_rbNextRotation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbNextTranslation(t,e){try{o.rawrigidbodyset_rbNextTranslation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbNumColliders(t){return o.rawrigidbodyset_rbNumColliders(this.__wbg_ptr,t)>>>0}rbPrincipalInertiaLocalFrame(t,e){try{o.rawrigidbodyset_rbPrincipalInertiaLocalFrame(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbPrincipalInertia(t,e){try{o.rawrigidbodyset_rbPrincipalInertia(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbRecomputeMassPropertiesFromColliders(t,e){S(e,ce),o.rawrigidbodyset_rbRecomputeMassPropertiesFromColliders(this.__wbg_ptr,t,e.__wbg_ptr)}rbResetForces(t,e){o.rawrigidbodyset_rbResetForces(this.__wbg_ptr,t,e)}rbResetTorques(t,e){o.rawrigidbodyset_rbResetTorques(this.__wbg_ptr,t,e)}rbRotation(t,e){try{o.rawrigidbodyset_rbRotation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbSetAdditionalMassProperties(t,e,i,r,s,a){S(i,O),S(r,O),S(s,Zt),o.rawrigidbodyset_rbSetAdditionalMassProperties(this.__wbg_ptr,t,e,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a)}rbSetAdditionalMass(t,e,i){o.rawrigidbodyset_rbSetAdditionalMass(this.__wbg_ptr,t,e,i)}rbSetAdditionalPgsIterations(t,e){o.rawrigidbodyset_rbSetAdditionalPgsIterations(this.__wbg_ptr,t,e)}rbSetAdditionalSolverIterations(t,e){o.rawrigidbodyset_rbSetAdditionalSolverIterations(this.__wbg_ptr,t,e)}rbSetAngularDamping(t,e){o.rawrigidbodyset_rbSetAngularDamping(this.__wbg_ptr,t,e)}rbSetAngvel(t,e,i){S(e,O),o.rawrigidbodyset_rbSetAngvel(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbSetBodyType(t,e,i){o.rawrigidbodyset_rbSetBodyType(this.__wbg_ptr,t,e,i)}rbSetDominanceGroup(t,e){o.rawrigidbodyset_rbSetDominanceGroup(this.__wbg_ptr,t,e)}rbSetEnabledRotations(t,e,i,r,s){o.rawrigidbodyset_rbSetEnabledRotations(this.__wbg_ptr,t,e,i,r,s)}rbSetEnabledTranslations(t,e,i,r,s){o.rawrigidbodyset_rbSetEnabledTranslations(this.__wbg_ptr,t,e,i,r,s)}rbSetEnabled(t,e){o.rawrigidbodyset_rbSetEnabled(this.__wbg_ptr,t,e)}rbSetGravityScale(t,e,i){o.rawrigidbodyset_rbSetGravityScale(this.__wbg_ptr,t,e,i)}rbSetLinearDamping(t,e){o.rawrigidbodyset_rbSetLinearDamping(this.__wbg_ptr,t,e)}rbSetLinvel(t,e,i){S(e,O),o.rawrigidbodyset_rbSetLinvel(this.__wbg_ptr,t,e.__wbg_ptr,i)}rbSetNextKinematicRotation(t,e,i,r,s){o.rawrigidbodyset_rbSetNextKinematicRotation(this.__wbg_ptr,t,e,i,r,s)}rbSetNextKinematicTranslation(t,e,i,r){o.rawrigidbodyset_rbSetNextKinematicTranslation(this.__wbg_ptr,t,e,i,r)}rbSetRotation(t,e,i,r,s,a){o.rawrigidbodyset_rbSetRotation(this.__wbg_ptr,t,e,i,r,s,a)}rbSetSoftCcdPrediction(t,e){o.rawrigidbodyset_rbSetSoftCcdPrediction(this.__wbg_ptr,t,e)}rbSetTranslation(t,e,i,r,s){o.rawrigidbodyset_rbSetTranslation(this.__wbg_ptr,t,e,i,r,s)}rbSetUserData(t,e){o.rawrigidbodyset_rbSetUserData(this.__wbg_ptr,t,e)}rbSleep(t){o.rawrigidbodyset_rbSleep(this.__wbg_ptr,t)}rbSoftBody(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawrigidbodyset_rbSoftBody(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{o.__wbindgen_add_to_stack_pointer(16)}}rbSoftCcdPrediction(t){return o.rawrigidbodyset_rbSoftCcdPrediction(this.__wbg_ptr,t)}rbSoftCluster(t){let e=o.rawrigidbodyset_rbSoftCluster(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}rbTranslation(t,e){try{o.rawrigidbodyset_rbTranslation(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbUserData(t){return o.rawrigidbodyset_rbUserData(this.__wbg_ptr,t)>>>0}rbUserForce(t,e){try{o.rawrigidbodyset_rbUserForce(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbUserTorque(t,e){try{o.rawrigidbodyset_rbUserTorque(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}rbVelocityAtPoint(t,e,i){try{S(e,O),o.rawrigidbodyset_rbVelocityAtPoint(this.__wbg_ptr,t,e.__wbg_ptr,ut(i))}finally{rt[lt++]=void 0}}rbWakeUp(t){o.rawrigidbodyset_rbWakeUp(this.__wbg_ptr,t)}rbWorldCom(t,e){try{o.rawrigidbodyset_rbWorldCom(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}remove(t,e,i,r,s,a){S(e,li),S(i,ce),S(r,bi),S(s,oi),S(a,ci),o.rawrigidbodyset_remove(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr)}};Symbol.dispose&&(ee.prototype[Symbol.dispose]=ee.prototype.free),Object.freeze({Dynamic:0,0:"Dynamic",Fixed:1,1:"Fixed",KinematicPositionBased:2,2:"KinematicPositionBased",KinematicVelocityBased:3,3:"KinematicVelocityBased",SoftFrame:4,4:"SoftFrame"});var Zt=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,gu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,gu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawrotation_free(t,0)}static identity(){let t=o.rawrotation_identity();return n.__wrap(t)}constructor(t,e,i,r){let s=o.rawrotation_new(t,e,i,r);return this.__wbg_ptr=s,gu.register(this,this.__wbg_ptr,this),this}get w(){return o.rawrotation_w(this.__wbg_ptr)}get x(){return o.rawrotation_x(this.__wbg_ptr)}get y(){return o.rawrotation_y(this.__wbg_ptr)}get z(){return o.rawrotation_z(this.__wbg_ptr)}};Symbol.dispose&&(Zt.prototype[Symbol.dispose]=Zt.prototype.free);var Fa=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,vp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawserializationpipeline_free(t,0)}deserializeAll(t){let e=o.rawserializationpipeline_deserializeAll(this.__wbg_ptr,Ee(t));return e===0?void 0:Ca.__wrap(e)}constructor(){let t=o.rawserializationpipeline_new();return this.__wbg_ptr=t,vp.register(this,this.__wbg_ptr,this),this}serializeAll(t,e,i,r,s,a,l,c,h,u){return S(t,O),S(e,bn),S(i,li),S(r,Vi),S(s,Pe),S(a,ee),S(l,ce),S(c,bi),S(h,oi),S(u,ci),Jl(o.rawserializationpipeline_serializeAll(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l.__wbg_ptr,c.__wbg_ptr,h.__wbg_ptr,u.__wbg_ptr))}};Symbol.dispose&&(Fa.prototype[Symbol.dispose]=Fa.prototype.free);var te=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,xp.register(e,e.__wbg_ptr,e),e}static __unwrap(t){return t instanceof n?t.__destroy_into_raw():0}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,xp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawshape_free(t,0)}static ball(t){let e=o.rawshape_ball(t);return n.__wrap(e)}static capsule(t,e){let i=o.rawshape_capsule(t,e);return n.__wrap(i)}castRayAndGetNormal(t,e,i,r,s,a){S(t,O),S(e,Zt),S(i,O),S(r,O);let l=o.rawshape_castRayAndGetNormal(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,a);return l===0?void 0:es.__wrap(l)}castRay(t,e,i,r,s,a){return S(t,O),S(e,Zt),S(i,O),S(r,O),o.rawshape_castRay(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s,a)}castShape(t,e,i,r,s,a,l,c,h,u){S(t,O),S(e,Zt),S(i,O),S(r,n),S(s,O),S(a,Zt),S(l,O);let d=o.rawshape_castShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l.__wbg_ptr,c,h,u);return d===0?void 0:is.__wrap(d)}compoundFlags(){let t=o.rawshape_compoundFlags(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}compoundLen(){let t=o.rawshape_compoundLen(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}compoundRotation(t){let e=o.rawshape_compoundRotation(this.__wbg_ptr,t);return e===0?void 0:Zt.__wrap(e)}compoundShape(t){let e=o.rawshape_compoundShape(this.__wbg_ptr,t);return e===0?void 0:n.__wrap(e)}compoundTranslation(t){let e=o.rawshape_compoundTranslation(this.__wbg_ptr,t);return e===0?void 0:O.__wrap(e)}static compound(t,e,i,r){let s=(function(f,p){let w=p(4*f.length,4)>>>0,y=ht();for(let _=0;_<f.length;_++)y.setUint32(w+4*_,Ee(f[_]),!0);return Ut=f.length,w})(t,o.__wbindgen_export3),a=Ut,l=Ae(e,o.__wbindgen_export3),c=Ut,h=Ae(i,o.__wbindgen_export3),u=Ut,d=o.rawshape_compound(s,a,l,c,h,u,r);return n.__wrap(d)}static cone(t,e){let i=o.rawshape_cone(t,e);return n.__wrap(i)}contactShape(t,e,i,r,s,a){S(t,O),S(e,Zt),S(i,n),S(r,O),S(s,Zt);let l=o.rawshape_contactShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a);return l===0?void 0:cr.__wrap(l)}containsPoint(t,e,i){return S(t,O),S(e,Zt),S(i,O),o.rawshape_containsPoint(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr)!==0}static convexDecompositionWithParams(t,e,i,r){let s=Ae(t,o.__wbindgen_export3),a=Ut,l=ye(e,o.__wbindgen_export3),c=Ut;S(i,ns);let h=o.rawshape_convexDecompositionWithParams(s,a,l,c,i.__wbg_ptr,r);return h===0?void 0:n.__wrap(h)}static convexDecomposition(t,e,i){let r=Ae(t,o.__wbindgen_export3),s=Ut,a=ye(e,o.__wbindgen_export3),l=Ut,c=o.rawshape_convexDecomposition(r,s,a,l,i);return c===0?void 0:n.__wrap(c)}static convexHull(t){let e=Ae(t,o.__wbindgen_export3),i=Ut,r=o.rawshape_convexHull(e,i);return r===0?void 0:n.__wrap(r)}convexMeshData(){let t=o.rawshape_convexMeshData(this.__wbg_ptr);return t===0?void 0:Ra.__wrap(t)}static convexMesh(t,e){let i=Ae(t,o.__wbindgen_export3),r=Ut,s=ye(e,o.__wbindgen_export3),a=Ut,l=o.rawshape_convexMesh(i,r,s,a);return l===0?void 0:n.__wrap(l)}static cuboid(t,e,i){let r=o.rawshape_cuboid(t,e,i);return n.__wrap(r)}static cylinder(t,e){let i=o.rawshape_cylinder(t,e);return n.__wrap(i)}halfExtents(){let t=o.rawshape_halfExtents(this.__wbg_ptr);return t===0?void 0:O.__wrap(t)}halfHeight(){let t=o.rawshape_halfHeight(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}halfspaceNormal(){let t=o.rawshape_halfspaceNormal(this.__wbg_ptr);return t===0?void 0:O.__wrap(t)}static halfspace(t){S(t,O);let e=o.rawshape_halfspace(t.__wbg_ptr);return n.__wrap(e)}heightFieldFlags(){let t=o.rawshape_heightFieldFlags(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}heightfieldHeights(){try{let i=o.__wbindgen_add_to_stack_pointer(-16);o.rawshape_heightfieldHeights(i,this.__wbg_ptr);var t=ht().getInt32(i+0,!0),e=ht().getInt32(i+4,!0);let r;return t!==0&&(r=sn(t,e).slice(),o.__wbindgen_export2(t,4*e,4)),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}heightfieldNCols(){let t=o.rawshape_heightfieldNCols(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}heightfieldNRows(){let t=o.rawshape_heightfieldNRows(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}heightfieldScale(){let t=o.rawshape_heightfieldScale(this.__wbg_ptr);return t===0?void 0:O.__wrap(t)}static heightfield(t,e,i,r,s){let a=Ae(i,o.__wbindgen_export3),l=Ut;S(r,O);let c=o.rawshape_heightfield(t,e,a,l,r.__wbg_ptr,s);return n.__wrap(c)}indices(){try{let i=o.__wbindgen_add_to_stack_pointer(-16);o.rawshape_indices(i,this.__wbg_ptr);var t=ht().getInt32(i+0,!0),e=ht().getInt32(i+4,!0);let r;return t!==0&&(r=Fe(t,e).slice(),o.__wbindgen_export2(t,4*e,4)),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}intersectsRay(t,e,i,r,s){return S(t,O),S(e,Zt),S(i,O),S(r,O),o.rawshape_intersectsRay(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s)!==0}intersectsShape(t,e,i,r,s){return S(t,O),S(e,Zt),S(i,n),S(r,O),S(s,Zt),o.rawshape_intersectsShape(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr)!==0}polylineFlags(){let t=o.rawshape_polylineFlags(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}static polyline(t,e,i){let r=Ae(t,o.__wbindgen_export3),s=Ut,a=ye(e,o.__wbindgen_export3),l=Ut,c=o.rawshape_polyline(r,s,a,l,i);return n.__wrap(c)}projectPoint(t,e,i,r){S(t,O),S(e,Zt),S(i,O);let s=o.rawshape_projectPoint(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r);return Qr.__wrap(s)}radius(){let t=o.rawshape_radius(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}static roundCone(t,e,i){let r=o.rawshape_roundCone(t,e,i);return n.__wrap(r)}static roundConvexHull(t,e){let i=Ae(t,o.__wbindgen_export3),r=Ut,s=o.rawshape_roundConvexHull(i,r,e);return s===0?void 0:n.__wrap(s)}static roundConvexMesh(t,e,i){let r=Ae(t,o.__wbindgen_export3),s=Ut,a=ye(e,o.__wbindgen_export3),l=Ut,c=o.rawshape_roundConvexMesh(r,s,a,l,i);return c===0?void 0:n.__wrap(c)}static roundCuboid(t,e,i,r){let s=o.rawshape_roundCuboid(t,e,i,r);return n.__wrap(s)}static roundCylinder(t,e,i){let r=o.rawshape_roundCylinder(t,e,i);return n.__wrap(r)}roundRadius(){let t=o.rawshape_roundRadius(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}static roundTriangle(t,e,i,r){S(t,O),S(e,O),S(i,O);let s=o.rawshape_roundTriangle(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r);return n.__wrap(s)}static segment(t,e){S(t,O),S(e,O);let i=o.rawshape_segment(t.__wbg_ptr,e.__wbg_ptr);return n.__wrap(i)}shapeType(){return o.rawshape_shapeType(this.__wbg_ptr)}triMeshFlags(){let t=o.rawshape_triMeshFlags(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}static triangle(t,e,i){S(t,O),S(e,O),S(i,O);let r=o.rawshape_triangle(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr);return n.__wrap(r)}static trimesh(t,e,i){let r=Ae(t,o.__wbindgen_export3),s=Ut,a=ye(e,o.__wbindgen_export3),l=Ut,c=o.rawshape_trimesh(r,s,a,l,i);return c===0?void 0:n.__wrap(c)}vertices(){try{let i=o.__wbindgen_add_to_stack_pointer(-16);o.rawshape_vertices(i,this.__wbg_ptr);var t=ht().getInt32(i+0,!0),e=ht().getInt32(i+4,!0);let r;return t!==0&&(r=sn(t,e).slice(),o.__wbindgen_export2(t,4*e,4)),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}voxelData(){try{let i=o.__wbindgen_add_to_stack_pointer(-16);o.rawshape_voxelData(i,this.__wbg_ptr);var t=ht().getInt32(i+0,!0),e=ht().getInt32(i+4,!0);let r;return t!==0&&(r=Ip(t,e).slice(),o.__wbindgen_export2(t,4*e,4)),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}voxelSize(){let t=o.rawshape_voxelSize(this.__wbg_ptr);return t===0?void 0:O.__wrap(t)}static voxelsFromPoints(t,e){S(t,O);let i=Ae(e,o.__wbindgen_export3),r=Ut,s=o.rawshape_voxelsFromPoints(t.__wbg_ptr,i,r);return n.__wrap(s)}static voxels(t,e){S(t,O);let i=ye(e,o.__wbindgen_export3),r=Ut,s=o.rawshape_voxels(t.__wbg_ptr,i,r);return n.__wrap(s)}};Symbol.dispose&&(te.prototype[Symbol.dispose]=te.prototype.free);var is=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Sp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Sp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawshapecasthit_free(t,0)}getComponents(t){try{o.rawshapecasthit_getComponents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(is.prototype[Symbol.dispose]=is.prototype.free);var cr=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Mp.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Mp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawshapecontact_free(t,0)}getComponents(t){try{o.rawshapecontact_getComponents(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}};Symbol.dispose&&(cr.prototype[Symbol.dispose]=cr.prototype.free);var Qt=Object.freeze({Ball:0,0:"Ball",Cuboid:1,1:"Cuboid",Capsule:2,2:"Capsule",Segment:3,3:"Segment",Polyline:4,4:"Polyline",Triangle:5,5:"Triangle",TriMesh:6,6:"TriMesh",HeightField:7,7:"HeightField",Compound:8,8:"Compound",ConvexPolyhedron:9,9:"ConvexPolyhedron",Cylinder:10,10:"Cylinder",Cone:11,11:"Cone",RoundCuboid:12,12:"RoundCuboid",RoundTriangle:13,13:"RoundTriangle",RoundCylinder:14,14:"RoundCylinder",RoundCone:15,15:"RoundCone",RoundConvexPolyhedron:16,16:"RoundConvexPolyhedron",HalfSpace:17,17:"HalfSpace",Voxels:18,18:"Voxels"}),di=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,wu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,wu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawsoftbodybuilder_free(t,0)}addEdges(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_addEdges(this.__wbg_ptr,e,i)}append(t){S(t,n),o.rawsoftbodybuilder_append(this.__wbg_ptr,t.__wbg_ptr)}cellEdges(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodybuilder_cellEdges(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}static clothAnisotropic(t,e,i,r,s,a,l,c,h,u,d){S(t,O),S(e,O),S(i,O);let f=o.rawsoftbodybuilder_clothAnisotropic(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r,s,a,l,c,h,u,d);return n.__wrap(f)}static clothTube(t,e,i,r,s,a){S(t,O),S(e,O);let l=o.rawsoftbodybuilder_clothTube(t.__wbg_ptr,e.__wbg_ptr,i,r,s,a);return n.__wrap(l)}static cloth(t,e,i,r,s){S(t,O),S(e,O),S(i,O);let a=o.rawsoftbodybuilder_cloth(t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr,r,s);return n.__wrap(a)}static cuboid(t,e,i,r,s){S(t,O),S(e,O);let a=o.rawsoftbodybuilder_cuboid(t.__wbg_ptr,e.__wbg_ptr,i,r,s);return n.__wrap(a)}material(){let t=o.rawsoftbodybuilder_material(this.__wbg_ptr);return Gi.__wrap(t)}constructor(t){let e=Ae(t,o.__wbindgen_export3),i=Ut,r=o.rawsoftbodybuilder_new(e,i);return this.__wbg_ptr=r,wu.register(this,this.__wbg_ptr,this),this}numParticles(){return o.rawsoftbodybuilder_numParticles(this.__wbg_ptr)>>>0}particlePositions(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodybuilder_particlePositions(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=sn(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}static rope(t,e,i){S(t,O),S(e,O);let r=o.rawsoftbodybuilder_rope(t.__wbg_ptr,e.__wbg_ptr,i);return n.__wrap(r)}setAdditionalPgsIterations(t){o.rawsoftbodybuilder_setAdditionalPgsIterations(this.__wbg_ptr,t)}setAdditionalSolverIterations(t){o.rawsoftbodybuilder_setAdditionalSolverIterations(this.__wbg_ptr,t)}setBendEdges(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setBendEdges(this.__wbg_ptr,e,i)}setCanSleep(t){o.rawsoftbodybuilder_setCanSleep(this.__wbg_ptr,t)}setCellModel(t){o.rawsoftbodybuilder_setCellModel(this.__wbg_ptr,t)}setCells(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setCells(this.__wbg_ptr,e,i)}setDihedrals(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setDihedrals(this.__wbg_ptr,e,i)}setDominanceGroup(t){o.rawsoftbodybuilder_setDominanceGroup(this.__wbg_ptr,t)}setEdgeSoftness(t,e,i){let r=ye(t,o.__wbindgen_export3),s=Ut,a=Ae(e,o.__wbindgen_export3),l=Ut,c=Ae(i,o.__wbindgen_export3),h=Ut;o.rawsoftbodybuilder_setEdgeSoftness(this.__wbg_ptr,r,s,a,l,c,h)}setEdgeTearResistance(t,e){let i=ye(t,o.__wbindgen_export3),r=Ut,s=Ae(e,o.__wbindgen_export3),a=Ut;o.rawsoftbodybuilder_setEdgeTearResistance(this.__wbg_ptr,i,r,s,a)}setEdges(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setEdges(this.__wbg_ptr,e,i)}setGravityScale(t){o.rawsoftbodybuilder_setGravityScale(this.__wbg_ptr,t)}setLinearDamping(t){o.rawsoftbodybuilder_setLinearDamping(this.__wbg_ptr,t)}setMass(t){o.rawsoftbodybuilder_setMass(this.__wbg_ptr,t)}setMasses(t){let e=Ae(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setMasses(this.__wbg_ptr,e,i)}setMaterial(t){S(t,Gi),o.rawsoftbodybuilder_setMaterial(this.__wbg_ptr,t.__wbg_ptr)}setNoSurfaceCollider(){o.rawsoftbodybuilder_setNoSurfaceCollider(this.__wbg_ptr)}setOriented(t){o.rawsoftbodybuilder_setOriented(this.__wbg_ptr,t)}setParticleMass(t){o.rawsoftbodybuilder_setParticleMass(this.__wbg_ptr,t)}setParticleRadius(t){o.rawsoftbodybuilder_setParticleRadius(this.__wbg_ptr,t)}setPinnedParticles(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setPinnedParticles(this.__wbg_ptr,e,i)}setPositions(t){let e=Ae(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setPositions(this.__wbg_ptr,e,i)}setSelfContacts(t){o.rawsoftbodybuilder_setSelfContacts(this.__wbg_ptr,t)}setShapeMatching(t){o.rawsoftbodybuilder_setShapeMatching(this.__wbg_ptr,t)}setSkinCollision(t){o.rawsoftbodybuilder_setSkinCollision(this.__wbg_ptr,t)}setSkin(t,e){let i=Ae(t,o.__wbindgen_export3),r=Ut,s=ye(e,o.__wbindgen_export3),a=Ut;o.rawsoftbodybuilder_setSkin(this.__wbg_ptr,i,r,s,a)}setSoftness(t,e){o.rawsoftbodybuilder_setSoftness(this.__wbg_ptr,t,e)}setSolver(t){o.rawsoftbodybuilder_setSolver(this.__wbg_ptr,t)}setSurfaceCollider(t,e,i,r,s,a,l,c,h,u,d,f){o.rawsoftbodybuilder_setSurfaceCollider(this.__wbg_ptr,t,e,i,r,s,a,l,c,h,u,d,f)}setSurface(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setSurface(this.__wbg_ptr,e,i)}setTensionOnly(){o.rawsoftbodybuilder_setTensionOnly(this.__wbg_ptr)}setVolumeFactor(t){o.rawsoftbodybuilder_setVolumeFactor(this.__wbg_ptr,t)}setVolumePreservation(t){o.rawsoftbodybuilder_setVolumePreservation(this.__wbg_ptr,t)}setWire(t){let e=ye(t,o.__wbindgen_export3),i=Ut;o.rawsoftbodybuilder_setWire(this.__wbg_ptr,e,i)}static sphere(t,e,i){S(t,O);let r=o.rawsoftbodybuilder_sphere(t.__wbg_ptr,e,i);return n.__wrap(r)}surfaceDihedrals(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodybuilder_surfaceDihedrals(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}surfaceEdges(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodybuilder_surfaceEdges(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}translated(t){S(t,O),o.rawsoftbodybuilder_translated(this.__wbg_ptr,t.__wbg_ptr)}static trimesh(t,e){let i=Ae(t,o.__wbindgen_export3),r=Ut,s=ye(e,o.__wbindgen_export3),a=Ut,l=o.rawsoftbodybuilder_trimesh(i,r,s,a);return l===0?void 0:n.__wrap(l)}static volumetric(t,e,i,r){let s=Ae(t,o.__wbindgen_export3),a=Ut,l=ye(e,o.__wbindgen_export3),c=Ut,h=o.rawsoftbodybuilder_volumetric(s,a,l,c,i,r);return h===0?void 0:n.__wrap(h)}};Symbol.dispose&&(di.prototype[Symbol.dispose]=di.prototype.free),Object.freeze({Volume:0,0:"Volume",Corotational:1,1:"Corotational",NeoHookean:2,2:"NeoHookean"});var Gi=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,bu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,bu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawsoftbodymaterial_free(t,0)}get bendDampingRatio(){return o.rawsoftbodymaterial_bendDampingRatio(this.__wbg_ptr)}get bendFrequency(){return o.rawsoftbodymaterial_bendFrequency(this.__wbg_ptr)}get deformationDamping(){return o.rawsoftbodymaterial_deformationDamping(this.__wbg_ptr)}get edgeDampingRatio(){return o.rawsoftbodymaterial_edgeDampingRatio(this.__wbg_ptr)}get edgeFrequency(){return o.rawsoftbodymaterial_edgeFrequency(this.__wbg_ptr)}get edgePlasticCreep(){return o.rawsoftbodymaterial_edgePlasticCreep(this.__wbg_ptr)}get edgePlasticFlow(){return o.rawsoftbodymaterial_edgePlasticFlow(this.__wbg_ptr)}get edgePlasticMax(){return o.rawsoftbodymaterial_edgePlasticMax(this.__wbg_ptr)}get edgePlasticYield(){return o.rawsoftbodymaterial_edgePlasticYield(this.__wbg_ptr)}get elasticDampingRatio(){return o.rawsoftbodymaterial_elasticDampingRatio(this.__wbg_ptr)}get interiorStrength(){return o.rawsoftbodymaterial_interiorStrength(this.__wbg_ptr)}get maxTearsPerStep(){return o.rawsoftbodymaterial_maxTearsPerStep(this.__wbg_ptr)>>>0}get minPiece(){let t=o.rawsoftbodymaterial_minPiece(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}constructor(){let t=o.rawsoftbodymaterial_new();return this.__wbg_ptr=t,bu.register(this,this.__wbg_ptr,this),this}get plasticCreep(){return o.rawsoftbodymaterial_plasticCreep(this.__wbg_ptr)}get plasticMax(){return o.rawsoftbodymaterial_plasticMax(this.__wbg_ptr)}get plasticYield(){return o.rawsoftbodymaterial_plasticYield(this.__wbg_ptr)}get poissonRatio(){return o.rawsoftbodymaterial_poissonRatio(this.__wbg_ptr)}set bendDampingRatio(t){o.rawsoftbodymaterial_set_bendDampingRatio(this.__wbg_ptr,t)}set bendFrequency(t){o.rawsoftbodymaterial_set_bendFrequency(this.__wbg_ptr,t)}set deformationDamping(t){o.rawsoftbodymaterial_set_deformationDamping(this.__wbg_ptr,t)}set edgeDampingRatio(t){o.rawsoftbodymaterial_set_edgeDampingRatio(this.__wbg_ptr,t)}set edgeFrequency(t){o.rawsoftbodymaterial_set_edgeFrequency(this.__wbg_ptr,t)}set edgePlasticCreep(t){o.rawsoftbodymaterial_set_edgePlasticCreep(this.__wbg_ptr,t)}set edgePlasticFlow(t){o.rawsoftbodymaterial_set_edgePlasticFlow(this.__wbg_ptr,t)}set edgePlasticMax(t){o.rawsoftbodymaterial_set_edgePlasticMax(this.__wbg_ptr,t)}set edgePlasticYield(t){o.rawsoftbodymaterial_set_edgePlasticYield(this.__wbg_ptr,t)}set elasticDampingRatio(t){o.rawsoftbodymaterial_set_elasticDampingRatio(this.__wbg_ptr,t)}set interiorStrength(t){o.rawsoftbodymaterial_set_interiorStrength(this.__wbg_ptr,t)}set maxTearsPerStep(t){o.rawsoftbodymaterial_set_maxTearsPerStep(this.__wbg_ptr,t)}set minPiece(t){o.rawsoftbodymaterial_set_minPiece(this.__wbg_ptr,Dt(t)?Number.MAX_SAFE_INTEGER:t>>>0)}set plasticCreep(t){o.rawsoftbodymaterial_set_plasticCreep(this.__wbg_ptr,t)}set plasticMax(t){o.rawsoftbodymaterial_set_plasticMax(this.__wbg_ptr,t)}set plasticYield(t){o.rawsoftbodymaterial_set_plasticYield(this.__wbg_ptr,t)}set poissonRatio(t){o.rawsoftbodymaterial_set_poissonRatio(this.__wbg_ptr,t)}set shapeMatchingDampingRatio(t){o.rawsoftbodymaterial_set_shapeMatchingDampingRatio(this.__wbg_ptr,t)}set shapeMatchingFrequency(t){o.rawsoftbodymaterial_set_shapeMatchingFrequency(this.__wbg_ptr,t)}set tearForce(t){o.rawsoftbodymaterial_set_tearForce(this.__wbg_ptr,Dt(t)?Number.MAX_SAFE_INTEGER:Math.fround(t))}set tearSmoothing(t){o.rawsoftbodymaterial_set_tearSmoothing(this.__wbg_ptr,t)}set tearStrain(t){o.rawsoftbodymaterial_set_tearStrain(this.__wbg_ptr,Dt(t)?Number.MAX_SAFE_INTEGER:Math.fround(t))}set volumeDampingRatio(t){o.rawsoftbodymaterial_set_volumeDampingRatio(this.__wbg_ptr,t)}set volumeFrequency(t){o.rawsoftbodymaterial_set_volumeFrequency(this.__wbg_ptr,t)}set youngModulus(t){o.rawsoftbodymaterial_set_youngModulus(this.__wbg_ptr,t)}get shapeMatchingDampingRatio(){return o.rawsoftbodymaterial_shapeMatchingDampingRatio(this.__wbg_ptr)}get shapeMatchingFrequency(){return o.rawsoftbodymaterial_shapeMatchingFrequency(this.__wbg_ptr)}get tearForce(){let t=o.rawsoftbodymaterial_tearForce(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}get tearSmoothing(){return o.rawsoftbodymaterial_tearSmoothing(this.__wbg_ptr)}get tearStrain(){let t=o.rawsoftbodymaterial_tearStrain(this.__wbg_ptr);return t===Number.MAX_SAFE_INTEGER?void 0:t}tears(){return o.rawsoftbodymaterial_tears(this.__wbg_ptr)!==0}static uniform(t,e){let i=o.rawsoftbodymaterial_uniform(t,e);return n.__wrap(i)}get volumeDampingRatio(){return o.rawsoftbodymaterial_volumeDampingRatio(this.__wbg_ptr)}get volumeFrequency(){return o.rawsoftbodymaterial_volumeFrequency(this.__wbg_ptr)}get youngModulus(){return o.rawsoftbodymaterial_youngModulus(this.__wbg_ptr)}};Symbol.dispose&&(Gi.prototype[Symbol.dispose]=Gi.prototype.free);var bi=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,yu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,yu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawsoftbodyset_free(t,0)}addCluster(t,e,i,r){let s=ye(e,o.__wbindgen_export3),a=Ut;S(i,ee),S(r,ce);let l=o.rawsoftbodyset_addCluster(this.__wbg_ptr,t,s,a,i.__wbg_ptr,r.__wbg_ptr);return l===Number.MAX_SAFE_INTEGER?void 0:l}contains(t){return o.rawsoftbodyset_contains(this.__wbg_ptr,t)!==0}cut(t,e,i,r,s,a,l){let c=Ae(e,o.__wbindgen_export3),h=Ut;S(i,li),S(r,ee),S(s,ce),S(a,oi),S(l,ci);let u=o.rawsoftbodyset_cut(this.__wbg_ptr,t,c,h,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l.__wbg_ptr);return u===0?void 0:hr.__wrap(u)}forEachSoftBodyHandle(t){try{o.rawsoftbodyset_forEachSoftBodyHandle(this.__wbg_ptr,ut(t))}finally{rt[lt++]=void 0}}insert(t,e,i){return S(t,di),S(e,ee),S(i,ce),o.rawsoftbodyset_insert(this.__wbg_ptr,t.__wbg_ptr,e.__wbg_ptr,i.__wbg_ptr)}len(){return o.rawsoftbodyset_len(this.__wbg_ptr)>>>0}constructor(){let t=o.rawsoftbodyset_new();return this.__wbg_ptr=t,yu.register(this,this.__wbg_ptr,this),this}removeCluster(t,e,i,r,s,a,l){return S(i,li),S(r,ee),S(s,ce),S(a,oi),S(l,ci),o.rawsoftbodyset_removeCluster(this.__wbg_ptr,t,e,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l.__wbg_ptr)!==0}remove(t,e,i,r,s,a){S(e,li),S(i,ee),S(r,ce),S(s,oi),S(a,ci),o.rawsoftbodyset_remove(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr)}sbAddForce(t,e,i){S(e,O),o.rawsoftbodyset_sbAddForce(this.__wbg_ptr,t,e.__wbg_ptr,i)}sbAddParticleForce(t,e,i,r){S(i,O),o.rawsoftbodyset_sbAddParticleForce(this.__wbg_ptr,t,e,i.__wbg_ptr,r)}sbApplyImpulseAtPoint(t,e,i,r,s){S(e,O),S(i,O),o.rawsoftbodyset_sbApplyImpulseAtPoint(this.__wbg_ptr,t,e.__wbg_ptr,i.__wbg_ptr,r,s)}sbApplyImpulse(t,e,i){S(e,O),o.rawsoftbodyset_sbApplyImpulse(this.__wbg_ptr,t,e.__wbg_ptr,i)}sbApplyParticleImpulse(t,e,i,r){S(i,O),o.rawsoftbodyset_sbApplyParticleImpulse(this.__wbg_ptr,t,e,i.__wbg_ptr,r)}sbApplyRadialImpulse(t,e,i,r,s){S(e,O),o.rawsoftbodyset_sbApplyRadialImpulse(this.__wbg_ptr,t,e.__wbg_ptr,i,r,s)}sbAttachParticle(t,e,i,r){S(r,ee),o.rawsoftbodyset_sbAttachParticle(this.__wbg_ptr,t,e,i,r.__wbg_ptr)}sbAttachmentBody(t,e){return o.rawsoftbodyset_sbAttachmentBody(this.__wbg_ptr,t,e)}sbAttachmentParticle(t,e){return o.rawsoftbodyset_sbAttachmentParticle(this.__wbg_ptr,t,e)>>>0}sbBoundary(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbBoundary(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Fe(e,i).slice();return o.__wbindgen_export2(e,4*i,4),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbCellModel(t){return o.rawsoftbodyset_sbCellModel(this.__wbg_ptr,t)}sbCellRestVolume(t,e){return o.rawsoftbodyset_sbCellRestVolume(this.__wbg_ptr,t,e)}sbCellStiffnessScale(t,e){return o.rawsoftbodyset_sbCellStiffnessScale(this.__wbg_ptr,t,e)}sbCellStress(t,e){return o.rawsoftbodyset_sbCellStress(this.__wbg_ptr,t,e)}sbCellTearResistance(t,e){return o.rawsoftbodyset_sbCellTearResistance(this.__wbg_ptr,t,e)}sbCells(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbCells(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Fe(e,i).slice();return o.__wbindgen_export2(e,4*i,4),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbCenterOfMass(t,e){try{o.rawsoftbodyset_sbCenterOfMass(this.__wbg_ptr,t,ut(e))}finally{rt[lt++]=void 0}}sbClusterParticles(t,e){try{let a=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbClusterParticles(a,this.__wbg_ptr,t,e);var i=ht().getInt32(a+0,!0),r=ht().getInt32(a+4,!0),s=Fe(i,r).slice();return o.__wbindgen_export2(i,4*r,4),s}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbClusterProxy(t,e){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbClusterProxy(s,this.__wbg_ptr,t,e);var i=ht().getInt32(s+0,!0),r=ht().getFloat64(s+8,!0);return i===0?void 0:r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbClusterShapeMatchingEnabled(t,e){return o.rawsoftbodyset_sbClusterShapeMatchingEnabled(this.__wbg_ptr,t,e)!==0}sbDetachParticle(t,e){return o.rawsoftbodyset_sbDetachParticle(this.__wbg_ptr,t,e)!==0}sbDihedralRestAngle(t,e){return o.rawsoftbodyset_sbDihedralRestAngle(this.__wbg_ptr,t,e)}sbDihedrals(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbDihedrals(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Fe(e,i).slice();return o.__wbindgen_export2(e,4*i,4),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbEdgeImpulse(t,e){return o.rawsoftbodyset_sbEdgeImpulse(this.__wbg_ptr,t,e)}sbEdgeIsBend(t,e){return o.rawsoftbodyset_sbEdgeIsBend(this.__wbg_ptr,t,e)!==0}sbEdgePlasticStrain(t,e){return o.rawsoftbodyset_sbEdgePlasticStrain(this.__wbg_ptr,t,e)}sbEdgeRestLength(t,e){return o.rawsoftbodyset_sbEdgeRestLength(this.__wbg_ptr,t,e)}sbEdgeStress(t,e){return o.rawsoftbodyset_sbEdgeStress(this.__wbg_ptr,t,e)}sbEdgeTearResistance(t,e){return o.rawsoftbodyset_sbEdgeTearResistance(this.__wbg_ptr,t,e)}sbEdges(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbEdges(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Fe(e,i).slice();return o.__wbindgen_export2(e,4*i,4),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbEnableClusterShapeMatching(t,e,i){o.rawsoftbodyset_sbEnableClusterShapeMatching(this.__wbg_ptr,t,e,i)}sbEnableVolumePreservation(t,e){o.rawsoftbodyset_sbEnableVolumePreservation(this.__wbg_ptr,t,e)}sbGravityScale(t){return o.rawsoftbodyset_sbGravityScale(this.__wbg_ptr,t)}sbHasPendingTears(t){return o.rawsoftbodyset_sbHasPendingTears(this.__wbg_ptr,t)!==0}sbIsClusterLive(t,e){return o.rawsoftbodyset_sbIsClusterLive(this.__wbg_ptr,t,e)!==0}sbIsEnabled(t){return o.rawsoftbodyset_sbIsEnabled(this.__wbg_ptr,t)!==0}sbIsParticleDamaged(t,e){return o.rawsoftbodyset_sbIsParticleDamaged(this.__wbg_ptr,t,e)!==0}sbIsParticleOnSurface(t,e){return o.rawsoftbodyset_sbIsParticleOnSurface(this.__wbg_ptr,t,e)!==0}sbIsParticlePinned(t,e){return o.rawsoftbodyset_sbIsParticlePinned(this.__wbg_ptr,t,e)!==0}sbIsSleeping(t){return o.rawsoftbodyset_sbIsSleeping(this.__wbg_ptr,t)!==0}sbLinearDamping(t){return o.rawsoftbodyset_sbLinearDamping(this.__wbg_ptr,t)}sbMass(t){return o.rawsoftbodyset_sbMass(this.__wbg_ptr,t)}sbMaterial(t){let e=o.rawsoftbodyset_sbMaterial(this.__wbg_ptr,t);return Gi.__wrap(e)}sbMeshCluster(t,e){let i=o.rawsoftbodyset_sbMeshCluster(this.__wbg_ptr,t,e);return i===Number.MAX_SAFE_INTEGER?void 0:i}sbMeshCollider(t,e){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbMeshCollider(s,this.__wbg_ptr,t,e);var i=ht().getInt32(s+0,!0),r=ht().getFloat64(s+8,!0);return i===0?void 0:r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbMeshCollisionEnabled(t,e){return o.rawsoftbodyset_sbMeshCollisionEnabled(this.__wbg_ptr,t,e)!==0}sbMeshIndices(t,e){try{let a=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbMeshIndices(a,this.__wbg_ptr,t,e);var i=ht().getInt32(a+0,!0),r=ht().getInt32(a+4,!0),s=Fe(i,r).slice();return o.__wbindgen_export2(i,4*r,4),s}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbMeshIsOriented(t,e){return o.rawsoftbodyset_sbMeshIsOriented(this.__wbg_ptr,t,e)!==0}sbMeshIsSkinned(t,e){return o.rawsoftbodyset_sbMeshIsSkinned(this.__wbg_ptr,t,e)!==0}sbMeshOfCollider(t,e){let i=o.rawsoftbodyset_sbMeshOfCollider(this.__wbg_ptr,t,e);return i===Number.MAX_SAFE_INTEGER?void 0:i}sbMeshVertices(t,e){try{let a=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbMeshVertices(a,this.__wbg_ptr,t,e);var i=ht().getInt32(a+0,!0),r=ht().getInt32(a+4,!0),s=sn(i,r).slice();return o.__wbindgen_export2(i,4*r,4),s}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbNumAttachments(t){return o.rawsoftbodyset_sbNumAttachments(this.__wbg_ptr,t)>>>0}sbNumCells(t){return o.rawsoftbodyset_sbNumCells(this.__wbg_ptr,t)>>>0}sbNumClusters(t){return o.rawsoftbodyset_sbNumClusters(this.__wbg_ptr,t)>>>0}sbNumDihedrals(t){return o.rawsoftbodyset_sbNumDihedrals(this.__wbg_ptr,t)>>>0}sbNumEdges(t){return o.rawsoftbodyset_sbNumEdges(this.__wbg_ptr,t)>>>0}sbNumMeshes(t){return o.rawsoftbodyset_sbNumMeshes(this.__wbg_ptr,t)>>>0}sbNumParticles(t){return o.rawsoftbodyset_sbNumParticles(this.__wbg_ptr,t)>>>0}sbOrigin(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbOrigin(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbParticleMass(t,e){return o.rawsoftbodyset_sbParticleMass(this.__wbg_ptr,t,e)}sbParticlePosition(t,e,i){try{o.rawsoftbodyset_sbParticlePosition(this.__wbg_ptr,t,e,ut(i))}finally{rt[lt++]=void 0}}sbParticlePositions(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbParticlePositions(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=sn(e,i).slice();return o.__wbindgen_export2(e,4*i,4),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbParticleRadius(t){return o.rawsoftbodyset_sbParticleRadius(this.__wbg_ptr,t)}sbParticleRestPosition(t,e,i){try{o.rawsoftbodyset_sbParticleRestPosition(this.__wbg_ptr,t,e,ut(i))}finally{rt[lt++]=void 0}}sbParticleVelocities(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbParticleVelocities(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=sn(e,i).slice();return o.__wbindgen_export2(e,4*i,4),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbParticleVelocity(t,e,i){try{o.rawsoftbodyset_sbParticleVelocity(this.__wbg_ptr,t,e,ut(i))}finally{rt[lt++]=void 0}}sbPieces(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodyset_sbPieces(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=(function(a,l){return a>>>=0,(function(){return ba!==null&&ba.byteLength!==0||(ba=new Float64Array(o.memory.buffer)),ba})().subarray(a/8,a/8+l)})(e,i).slice();return o.__wbindgen_export2(e,8*i,8),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}sbResetForces(t,e){o.rawsoftbodyset_sbResetForces(this.__wbg_ptr,t,e)}sbResetPlasticity(t){o.rawsoftbodyset_sbResetPlasticity(this.__wbg_ptr,t)}sbRestVolume(t){return o.rawsoftbodyset_sbRestVolume(this.__wbg_ptr,t)}sbRootBody(t){return o.rawsoftbodyset_sbRootBody(this.__wbg_ptr,t)}sbSetAdditionalPgsIterations(t,e){o.rawsoftbodyset_sbSetAdditionalPgsIterations(this.__wbg_ptr,t,e)}sbSetClusterEdgeSoftness(t,e,i,r){o.rawsoftbodyset_sbSetClusterEdgeSoftness(this.__wbg_ptr,t,e,Dt(i)?Number.MAX_SAFE_INTEGER:Math.fround(i),Dt(r)?Number.MAX_SAFE_INTEGER:Math.fround(r))}sbSetClusterKinematicTarget(t,e,i,r){S(i,O),S(r,Zt),o.rawsoftbodyset_sbSetClusterKinematicTarget(this.__wbg_ptr,t,e,i.__wbg_ptr,r.__wbg_ptr)}sbSetClusterPinned(t,e,i){o.rawsoftbodyset_sbSetClusterPinned(this.__wbg_ptr,t,e,i)}sbSetClusterStiffnessScale(t,e,i){o.rawsoftbodyset_sbSetClusterStiffnessScale(this.__wbg_ptr,t,e,i)}sbSetClusterTearResistance(t,e,i){o.rawsoftbodyset_sbSetClusterTearResistance(this.__wbg_ptr,t,e,i)}sbSetEnabled(t,e){o.rawsoftbodyset_sbSetEnabled(this.__wbg_ptr,t,e)}sbSetMaterial(t,e){S(e,Gi),o.rawsoftbodyset_sbSetMaterial(this.__wbg_ptr,t,e.__wbg_ptr)}sbSetParticleKinematicTarget(t,e,i){S(i,O),o.rawsoftbodyset_sbSetParticleKinematicTarget(this.__wbg_ptr,t,e,i.__wbg_ptr)}sbSetParticlePinned(t,e,i){o.rawsoftbodyset_sbSetParticlePinned(this.__wbg_ptr,t,e,i)}sbSetParticlePosition(t,e,i){S(i,O),o.rawsoftbodyset_sbSetParticlePosition(this.__wbg_ptr,t,e,i.__wbg_ptr)}sbSetParticleVelocity(t,e,i){S(i,O),o.rawsoftbodyset_sbSetParticleVelocity(this.__wbg_ptr,t,e,i.__wbg_ptr)}sbSetSolver(t,e){o.rawsoftbodyset_sbSetSolver(this.__wbg_ptr,t,e)}sbSetUserData(t,e){o.rawsoftbodyset_sbSetUserData(this.__wbg_ptr,t,e)}sbSetVolumeFactor(t,e){o.rawsoftbodyset_sbSetVolumeFactor(this.__wbg_ptr,t,e)}sbSolver(t){return o.rawsoftbodyset_sbSolver(this.__wbg_ptr,t)}sbTearCell(t,e){o.rawsoftbodyset_sbTearCell(this.__wbg_ptr,t,e)}sbTearEdge(t,e){o.rawsoftbodyset_sbTearEdge(this.__wbg_ptr,t,e)}sbTopologyVersion(t){return o.rawsoftbodyset_sbTopologyVersion(this.__wbg_ptr,t)>>>0}sbUserData(t){return o.rawsoftbodyset_sbUserData(this.__wbg_ptr,t)}sbVolumeFactor(t){return o.rawsoftbodyset_sbVolumeFactor(this.__wbg_ptr,t)}sbVolumePreservationEnabled(t){return o.rawsoftbodyset_sbVolumePreservationEnabled(this.__wbg_ptr,t)!==0}sbVolume(t){return o.rawsoftbodyset_sbVolume(this.__wbg_ptr,t)}sbWakeUp(t){o.rawsoftbodyset_sbWakeUp(this.__wbg_ptr,t)}tear(t,e,i,r,s,a,l,c){let h=ye(e,o.__wbindgen_export3),u=Ut,d=ye(i,o.__wbindgen_export3),f=Ut;S(r,li),S(s,ee),S(a,ce),S(l,oi),S(c,ci);let p=o.rawsoftbodyset_tear(this.__wbg_ptr,t,h,u,d,f,r.__wbg_ptr,s.__wbg_ptr,a.__wbg_ptr,l.__wbg_ptr,c.__wbg_ptr);return p===0?void 0:hr.__wrap(p)}wakeUp(t,e,i){S(e,ee),o.rawsoftbodyset_wakeUp(this.__wbg_ptr,t,e.__wbg_ptr,i)}};Symbol.dispose&&(bi.prototype[Symbol.dispose]=bi.prototype.free),Object.freeze({Constraints:0,0:"Constraints",Fem:1,1:"Fem"});var hr=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,Ep.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Ep.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawsoftbodytearevent_free(t,0)}clusterSplitCluster(t){return o.rawsoftbodytearevent_clusterSplitCluster(this.__wbg_ptr,t)>>>0}clusterSplitKeepsProxy(t){return o.rawsoftbodytearevent_clusterSplitKeepsProxy(this.__wbg_ptr,t)!==0}clusterSplitProxy(t){return o.rawsoftbodytearevent_clusterSplitProxy(this.__wbg_ptr,t)}clusterSplitSoftBody(t){return o.rawsoftbodytearevent_clusterSplitSoftBody(this.__wbg_ptr,t)}clusterSplitSource(t){return o.rawsoftbodytearevent_clusterSplitSource(this.__wbg_ptr,t)>>>0}insertedParticles(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_insertedParticles(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}movedJointFrom(t){return o.rawsoftbodytearevent_movedJointFrom(this.__wbg_ptr,t)}movedJointTo(t){return o.rawsoftbodytearevent_movedJointTo(this.__wbg_ptr,t)}movedJoint(t){return o.rawsoftbodytearevent_movedJoint(this.__wbg_ptr,t)}numClusterSplits(){return o.rawsoftbodytearevent_numClusterSplits(this.__wbg_ptr)>>>0}numMovedJoints(){return o.rawsoftbodytearevent_numMovedJoints(this.__wbg_ptr)>>>0}numPieces(){return o.rawsoftbodytearevent_numPieces(this.__wbg_ptr)>>>0}particleDestinationBody(t){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_particleDestinationBody(r,this.__wbg_ptr,t);var e=ht().getInt32(r+0,!0),i=ht().getFloat64(r+8,!0);return e===0?void 0:i}finally{o.__wbindgen_add_to_stack_pointer(16)}}particleDestinationIndex(t){let e=o.rawsoftbodytearevent_particleDestinationIndex(this.__wbg_ptr,t);return e===Number.MAX_SAFE_INTEGER?void 0:e}pieceClusters(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_pieceClusters(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Fe(e,i).slice();return o.__wbindgen_export2(e,4*i,4),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}pieceParticles(t){try{let s=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_pieceParticles(s,this.__wbg_ptr,t);var e=ht().getInt32(s+0,!0),i=ht().getInt32(s+4,!0),r=Fe(e,i).slice();return o.__wbindgen_export2(e,4*i,4),r}finally{o.__wbindgen_add_to_stack_pointer(16)}}pieceSoftBody(t){return o.rawsoftbodytearevent_pieceSoftBody(this.__wbg_ptr,t)}removedEdges(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_removedEdges(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}seeds(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_seeds(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}softBody(){return o.rawsoftbodytearevent_softBody(this.__wbg_ptr)}splitParticles(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_splitParticles(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}tornCells(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_tornCells(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}tornEdges(){try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.rawsoftbodytearevent_tornEdges(r,this.__wbg_ptr);var t=ht().getInt32(r+0,!0),e=ht().getInt32(r+4,!0),i=Fe(t,e).slice();return o.__wbindgen_export2(t,4*e,4),i}finally{o.__wbindgen_add_to_stack_pointer(16)}}};Symbol.dispose&&(hr.prototype[Symbol.dispose]=hr.prototype.free),Object.freeze({Both:0,0:"Both",Compression:1,1:"Compression",Tension:2,2:"Tension"}),Object.freeze({Direct:0,0:"Direct",DirectByPosition:1,1:"DirectByPosition",Skinned:2,2:"Skinned"}),Object.freeze({Keep:0,0:"Keep",StandDown:1,1:"StandDown",AlongNormal:2,2:"AlongNormal"});var On=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,vu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,vu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawsoftrecoverysettings_free(t,0)}get authoredVelocityMargin(){return o.rawsoftrecoverysettings_authoredVelocityMargin(this.__wbg_ptr)!==0}get crossBodyDetection(){return o.rawsoftrecoverysettings_crossBodyDetection(this.__wbg_ptr)!==0}get crossBodyExpelGate(){return o.rawsoftrecoverysettings_crossBodyExpelGate(this.__wbg_ptr)!==0}get crossingRepulsionGuide(){return o.rawsoftrecoverysettings_crossingRepulsionGuide(this.__wbg_ptr)!==0}get crossingRepulsionSelfGuide(){return o.rawsoftrecoverysettings_crossingRepulsionSelfGuide(this.__wbg_ptr)!==0}get crossingRepulsion(){return o.rawsoftrecoverysettings_crossingRepulsion(this.__wbg_ptr)!==0}get detectionMotionGating(){return o.rawsoftrecoverysettings_detectionMotionGating(this.__wbg_ptr)!==0}get edgeSpeculation(){return o.rawsoftrecoverysettings_edgeSpeculation(this.__wbg_ptr)!==0}get edgeStandDown(){return o.rawsoftrecoverysettings_edgeStandDown(this.__wbg_ptr)!==0}get invertedCellDetection(){return o.rawsoftrecoverysettings_invertedCellDetection(this.__wbg_ptr)!==0}constructor(){let t=o.rawsoftrecoverysettings_new();return this.__wbg_ptr=t,vu.register(this,this.__wbg_ptr,this),this}get overlapConstraintPace(){return o.rawsoftrecoverysettings_overlapConstraintPace(this.__wbg_ptr)}get overlapConstraints(){return o.rawsoftrecoverysettings_overlapConstraints(this.__wbg_ptr)!==0}get overlapEdgeStandDown(){return o.rawsoftrecoverysettings_overlapEdgeStandDown(this.__wbg_ptr)!==0}get overlapKeptDepth(){return o.rawsoftrecoverysettings_overlapKeptDepth(this.__wbg_ptr)}get overlapMultiVolume(){return o.rawsoftrecoverysettings_overlapMultiVolume(this.__wbg_ptr)!==0}get overlapNormalPush(){return o.rawsoftrecoverysettings_overlapNormalPush(this.__wbg_ptr)!==0}get overlapPatchConstraints(){return o.rawsoftrecoverysettings_overlapPatchConstraints(this.__wbg_ptr)}get overlapPatience(){return o.rawsoftrecoverysettings_overlapPatience(this.__wbg_ptr)>>>0}get overlapProgressMargin(){return o.rawsoftrecoverysettings_overlapProgressMargin(this.__wbg_ptr)}get overlapRigid(){return o.rawsoftrecoverysettings_overlapRigid(this.__wbg_ptr)!==0}get overlapSelfRegions(){return o.rawsoftrecoverysettings_overlapSelfRegions(this.__wbg_ptr)!==0}get overlapSkinVolume(){return o.rawsoftrecoverysettings_overlapSkinVolume(this.__wbg_ptr)!==0}get overlapSkipSelfTangled(){return o.rawsoftrecoverysettings_overlapSkipSelfTangled(this.__wbg_ptr)!==0}get overlapSplit(){return o.rawsoftrecoverysettings_overlapSplit(this.__wbg_ptr)>>>0}get recoveryPace(){return o.rawsoftrecoverysettings_recoveryPace(this.__wbg_ptr)}get selfCrossingDetection(){return o.rawsoftrecoverysettings_selfCrossingDetection(this.__wbg_ptr)!==0}get selfStandDown(){return o.rawsoftrecoverysettings_selfStandDown(this.__wbg_ptr)!==0}set authoredVelocityMargin(t){o.rawsoftrecoverysettings_set_authoredVelocityMargin(this.__wbg_ptr,t)}set crossBodyDetection(t){o.rawsoftrecoverysettings_set_crossBodyDetection(this.__wbg_ptr,t)}set crossBodyExpelGate(t){o.rawsoftrecoverysettings_set_crossBodyExpelGate(this.__wbg_ptr,t)}set crossingRepulsionGuide(t){o.rawsoftrecoverysettings_set_crossingRepulsionGuide(this.__wbg_ptr,t)}set crossingRepulsionSelfGuide(t){o.rawsoftrecoverysettings_set_crossingRepulsionSelfGuide(this.__wbg_ptr,t)}set crossingRepulsion(t){o.rawsoftrecoverysettings_set_crossingRepulsion(this.__wbg_ptr,t)}set detectionMotionGating(t){o.rawsoftrecoverysettings_set_detectionMotionGating(this.__wbg_ptr,t)}set edgeSpeculation(t){o.rawsoftrecoverysettings_set_edgeSpeculation(this.__wbg_ptr,t)}set edgeStandDown(t){o.rawsoftrecoverysettings_set_edgeStandDown(this.__wbg_ptr,t)}set invertedCellDetection(t){o.rawsoftrecoverysettings_set_invertedCellDetection(this.__wbg_ptr,t)}set overlapConstraintPace(t){o.rawsoftrecoverysettings_set_overlapConstraintPace(this.__wbg_ptr,t)}set overlapConstraints(t){o.rawsoftrecoverysettings_set_overlapConstraints(this.__wbg_ptr,t)}set overlapEdgeStandDown(t){o.rawsoftrecoverysettings_set_overlapEdgeStandDown(this.__wbg_ptr,t)}set overlapKeptDepth(t){o.rawsoftrecoverysettings_set_overlapKeptDepth(this.__wbg_ptr,t)}set overlapMultiVolume(t){o.rawsoftrecoverysettings_set_overlapMultiVolume(this.__wbg_ptr,t)}set overlapNormalPush(t){o.rawsoftrecoverysettings_set_overlapNormalPush(this.__wbg_ptr,t)}set overlapPatchConstraints(t){o.rawsoftrecoverysettings_set_overlapPatchConstraints(this.__wbg_ptr,t)}set overlapPatience(t){o.rawsoftrecoverysettings_set_overlapPatience(this.__wbg_ptr,t)}set overlapProgressMargin(t){o.rawsoftrecoverysettings_set_overlapProgressMargin(this.__wbg_ptr,t)}set overlapRigid(t){o.rawsoftrecoverysettings_set_overlapRigid(this.__wbg_ptr,t)}set overlapSelfRegions(t){o.rawsoftrecoverysettings_set_overlapSelfRegions(this.__wbg_ptr,t)}set overlapSkinVolume(t){o.rawsoftrecoverysettings_set_overlapSkinVolume(this.__wbg_ptr,t)}set overlapSkipSelfTangled(t){o.rawsoftrecoverysettings_set_overlapSkipSelfTangled(this.__wbg_ptr,t)}set overlapSplit(t){o.rawsoftrecoverysettings_set_overlapSplit(this.__wbg_ptr,t)}set recoveryPace(t){o.rawsoftrecoverysettings_set_recoveryPace(this.__wbg_ptr,t)}set selfCrossingDetection(t){o.rawsoftrecoverysettings_set_selfCrossingDetection(this.__wbg_ptr,t)}set selfStandDown(t){o.rawsoftrecoverysettings_set_selfStandDown(this.__wbg_ptr,t)}};Symbol.dispose&&(On.prototype[Symbol.dispose]=On.prototype.free);var ns=class{__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,Tp.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawvhacdparameters_free(t,0)}get alpha(){return o.rawvhacdparameters_alpha(this.__wbg_ptr)}get beta(){return o.rawvhacdparameters_beta(this.__wbg_ptr)}get concavity(){return o.rawvhacdparameters_concavity(this.__wbg_ptr)}get convex_hull_approximation(){return o.rawvhacdparameters_convex_hull_approximation(this.__wbg_ptr)!==0}get convex_hull_downsampling(){return o.rawvhacdparameters_convex_hull_downsampling(this.__wbg_ptr)>>>0}get max_convex_hulls(){return o.rawvhacdparameters_max_convex_hulls(this.__wbg_ptr)>>>0}constructor(){let t=o.rawvhacdparameters_new();return this.__wbg_ptr=t,Tp.register(this,this.__wbg_ptr,this),this}get plane_downsampling(){return o.rawvhacdparameters_plane_downsampling(this.__wbg_ptr)>>>0}get resolution(){return o.rawvhacdparameters_resolution(this.__wbg_ptr)>>>0}set alpha(t){o.rawvhacdparameters_set_alpha(this.__wbg_ptr,t)}set beta(t){o.rawvhacdparameters_set_beta(this.__wbg_ptr,t)}set concavity(t){o.rawvhacdparameters_set_concavity(this.__wbg_ptr,t)}set convex_hull_approximation(t){o.rawvhacdparameters_set_convex_hull_approximation(this.__wbg_ptr,t)}set convex_hull_downsampling(t){o.rawvhacdparameters_set_convex_hull_downsampling(this.__wbg_ptr,t)}set max_convex_hulls(t){o.rawvhacdparameters_set_max_convex_hulls(this.__wbg_ptr,t)}set plane_downsampling(t){o.rawvhacdparameters_set_plane_downsampling(this.__wbg_ptr,t)}set resolution(t){o.rawvhacdparameters_set_resolution(this.__wbg_ptr,t)}};Symbol.dispose&&(ns.prototype[Symbol.dispose]=ns.prototype.free);var O=class n{static __wrap(t){let e=Object.create(n.prototype);return e.__wbg_ptr=t,xu.register(e,e.__wbg_ptr,e),e}__destroy_into_raw(){let t=this.__wbg_ptr;return this.__wbg_ptr=0,xu.unregister(this),t}free(){let t=this.__destroy_into_raw();o.__wbg_rawvector_free(t,0)}constructor(t,e,i){let r=o.rawvector_new(t,e,i);return this.__wbg_ptr=r,xu.register(this,this.__wbg_ptr,this),this}set x(t){o.rawvector_set_x(this.__wbg_ptr,t)}set y(t){o.rawvector_set_y(this.__wbg_ptr,t)}set z(t){o.rawvector_set_z(this.__wbg_ptr,t)}get x(){return o.rawvector_x(this.__wbg_ptr)}xyz(){let t=o.rawvector_xyz(this.__wbg_ptr);return n.__wrap(t)}xzy(){let t=o.rawvector_xzy(this.__wbg_ptr);return n.__wrap(t)}get y(){return o.rawvector_y(this.__wbg_ptr)}yxz(){let t=o.rawvector_yxz(this.__wbg_ptr);return n.__wrap(t)}yzx(){let t=o.rawvector_yzx(this.__wbg_ptr);return n.__wrap(t)}get z(){return o.rawvector_z(this.__wbg_ptr)}static zero(){let t=o.rawvector_zero();return n.__wrap(t)}zxy(){let t=o.rawvector_zxy(this.__wbg_ptr);return n.__wrap(t)}zyx(){let t=o.rawvector_zyx(this.__wbg_ptr);return n.__wrap(t)}};Symbol.dispose&&(O.prototype[Symbol.dispose]=O.prototype.free);var cu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawbroadphase_free(n,1))),ep=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawccdsolver_free(n,1))),ip=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawcharactercollision_free(n,1))),hu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawcolliderset_free(n,1))),np=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawcollidershapecasthit_free(n,1))),rp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawcontactforceevent_free(n,1))),sp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawcontactmanifold_free(n,1))),ap=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawcontactpair_free(n,1))),op=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawconvexmeshdata_free(n,1))),lp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawdebugrenderpipeline_free(n,1))),cp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawdeserializedworld_free(n,1))),hp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawdynamicraycastvehiclecontroller_free(n,1))),up=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_raweventqueue_free(n,1))),dp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawgenericjoint_free(n,1))),uu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawimpulsejointset_free(n,1))),du=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawintegrationparameters_free(n,1))),fu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawislandmanager_free(n,1))),fp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawkinematiccharactercontroller_free(n,1))),pu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawmultibodyjointset_free(n,1))),_u=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawnarrowphase_free(n,1))),pp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawphysicspipeline_free(n,1))),_p=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawpidcontroller_free(n,1))),mp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawpointcolliderprojection_free(n,1))),gp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawpointprojection_free(n,1))),wp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawraycolliderhit_free(n,1))),bp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawraycolliderintersection_free(n,1))),yp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawrayintersection_free(n,1))),mu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawrigidbodyset_free(n,1))),gu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawrotation_free(n,1)));typeof FinalizationRegistry>"u"||new FinalizationRegistry((n=>o.__wbg_rawsdpmatrix3_free(n,1)));var vp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawserializationpipeline_free(n,1))),xp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawshape_free(n,1))),Sp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawshapecasthit_free(n,1))),Mp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawshapecontact_free(n,1))),wu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawsoftbodybuilder_free(n,1))),bu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawsoftbodymaterial_free(n,1))),yu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawsoftbodyset_free(n,1))),Ep=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawsoftbodytearevent_free(n,1))),vu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawsoftrecoverysettings_free(n,1))),Tp=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawvhacdparameters_free(n,1))),xu=typeof FinalizationRegistry>"u"?{register:()=>{},unregister:()=>{}}:new FinalizationRegistry((n=>o.__wbg_rawvector_free(n,1)));function Ee(n){Sa===rt.length&&rt.push(rt.length+1);let t=Sa;return Sa=rt[t],rt[t]=n,t}function S(n,t){if(!(n instanceof t))throw new Error(`expected instance of ${t.name}`)}function ut(n){if(lt==1)throw new Error("out of js stack");return rt[--lt]=n,lt}function sn(n,t){return n>>>=0,Dp().subarray(n/4,n/4+t)}function Ip(n,t){return n>>>=0,(function(){return ya!==null&&ya.byteLength!==0||(ya=new Int32Array(o.memory.buffer)),ya})().subarray(n/4,n/4+t)}function Fe(n,t){return n>>>=0,Lp().subarray(n/4,n/4+t)}function Rp(n,t){return n>>>=0,Fp().subarray(n/1,n/1+t)}var sr=null;function ht(){return(sr===null||sr.buffer.detached===!0||sr.buffer.detached===void 0&&sr.buffer!==o.memory.buffer)&&(sr=new DataView(o.memory.buffer)),sr}var wa=null;function Dp(){return wa!==null&&wa.byteLength!==0||(wa=new Float32Array(o.memory.buffer)),wa}var ba=null,ya=null;function Np(n,t){return(function(e,i){return Mu+=i,Mu>=2146435072&&(Yl=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0}),Yl.decode(),Mu=i),Yl.decode(Fp().subarray(e,e+i))})(n>>>0,t)}var va=null;function Lp(){return va!==null&&va.byteLength!==0||(va=new Uint32Array(o.memory.buffer)),va}var xa=null;function Fp(){return xa!==null&&xa.byteLength!==0||(xa=new Uint8Array(o.memory.buffer)),xa}function ue(n){return rt[n]}function Su(n,t){try{return n.apply(this,t)}catch(e){o.__wbindgen_export(Ee(e))}}var rt=new Array(1024).fill(void 0);rt.push(void 0,null,!0,!1);var Sa=rt.length;function Dt(n){return n==null}function ye(n,t){let e=t(4*n.length,4)>>>0;return Lp().set(n,e/4),Ut=n.length,e}function Ae(n,t){let e=t(4*n.length,4)>>>0;return Dp().set(n,e/4),Ut=n.length,e}var lt=1024;function Jl(n){let t=ue(n);return(function(e){e<1028||(rt[e]=Sa,Sa=e)})(n),t}var Yl=new TextDecoder("utf-8",{ignoreBOM:!0,fatal:!0});Yl.decode();var Mu=0,o,Ut=0;async function Eb(n){if(o!==void 0)return o;n!==void 0&&(Object.getPrototypeOf(n)===Object.prototype?{module_or_path:n}=n:console.warn("using deprecated parameters for the initialization function; pass a single object instead")),n===void 0&&(n=new URL("rapier_wasm3d_bg.wasm","<deleted>"));let t=(function(){return{__proto__:null,"./rapier_wasm3d_bg.js":{__proto__:null,__wbg___wbindgen_boolean_get_5b446f51afd21013:function(s){let a=ue(s),l=typeof a=="boolean"?a:void 0;return Dt(l)?16777215:l?1:0},__wbg___wbindgen_is_function_1f9d30630b8b1d3d:function(s){return typeof ue(s)=="function"},__wbg___wbindgen_is_undefined_8865fb403f8fe9d8:function(s){return ue(s)===void 0},__wbg___wbindgen_number_get_2e0e7dee9f701a71:function(s,a){let l=ue(a),c=typeof l=="number"?l:void 0;ht().setFloat64(s+8,Dt(c)?0:c,!0),ht().setInt32(s+0,!Dt(c),!0)},__wbg___wbindgen_throw_41e9ee4f547fc59a:function(s,a){throw new Error(Np(s,a))},__wbg_bind_e7f12e49a3040c89:function(s,a,l,c){return Ee(ue(s).bind(ue(a),ue(l),ue(c)))},__wbg_call_1875a20c43a36133:function(){return Su((function(s,a,l,c){return Ee(ue(s).call(ue(a),ue(l),ue(c)))}),arguments)},__wbg_call_187d372bd5fdd4aa:function(){return Su((function(s,a,l){return Ee(ue(s).call(ue(a),ue(l)))}),arguments)},__wbg_call_939a2607c4484b0b:function(){return Su((function(s,a,l,c,h){return Ee(ue(s).call(ue(a),ue(l),ue(c),ue(h)))}),arguments)},__wbg_length_58572db4c38f3c3e:function(s){return ue(s).length},__wbg_length_7f3c00c40364105e:function(s){return ue(s).length},__wbg_new_from_slice_9a868026ffa4208a:function(s,a){return Ee(new Uint8Array(Rp(s,a)))},__wbg_new_with_length_cc0362bfe8499e5a:function(s){return Ee(new Float32Array(s>>>0))},__wbg_now_e7c6795a7f81e10f:function(s){return ue(s).now()},__wbg_performance_3fcf6e32a7e1ed0a:function(s){return Ee(ue(s).performance)},__wbg_prototypesetcall_bc27214492979395:function(s,a,l){Uint8Array.prototype.set.call(Rp(s,a),ue(l))},__wbg_rawcontactforceevent_new:function(s){return Ee(Ma.__wrap(s))},__wbg_rawraycolliderintersection_new:function(s){return Ee(ts.__wrap(s))},__wbg_rawshape_unwrap:function(s){return te.__unwrap(ue(s))},__wbg_rawsoftbodytearevent_new:function(s){return Ee(hr.__wrap(s))},__wbg_set_070bd465f1c195a4:function(s,a,l){ue(s).set(sn(a,l))},__wbg_set_index_3a9fd81ba7ece0c0:function(s,a,l){ue(s)[a>>>0]=l},__wbg_static_accessor_GLOBAL_266715b9d96ba635:function(){let s=typeof global>"u"?null:global;return Dt(s)?0:Ee(s)},__wbg_static_accessor_GLOBAL_THIS_10fb7dc1ae063179:function(){let s=typeof globalThis>"u"?null:globalThis;return Dt(s)?0:Ee(s)},__wbg_static_accessor_SELF_0b583911f537483a:function(){let s=typeof self>"u"?null:self;return Dt(s)?0:Ee(s)},__wbg_static_accessor_WINDOW_d7f903d1508cbdc4:function(){let s=typeof window>"u"?null:window;return Dt(s)?0:Ee(s)},__wbindgen_generic_0000000000000001:function(s){return Ee(s)},__wbindgen_object_clone_ref:function(s){return Ee(ue(s))},__wbindgen_object_drop_ref:function(s){Jl(s)}}}})();(typeof n=="string"||typeof Request=="function"&&n instanceof Request||typeof URL=="function"&&n instanceof URL)&&(n=fetch(n));let{instance:e,module:i}=await(async function(r,s){if(typeof Response=="function"&&r instanceof Response){if(!r.ok)throw new Error(`failed to fetch Wasm: ${r.status} ${r.statusText} fetching '${r.url}'`);if(typeof WebAssembly.instantiateStreaming=="function")try{return await WebAssembly.instantiateStreaming(r,s)}catch(l){if(!(function(c){switch(c){case"basic":case"cors":case"default":return!0}return!1})(r.type)||r.headers.get("Content-Type")==="application/wasm")throw l;console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n",l)}let a=await r.arrayBuffer();return await WebAssembly.instantiate(a,s)}{let a=await WebAssembly.instantiate(r,s);return a instanceof WebAssembly.Instance?{instance:a,module:r}:a}})(await n,t);return(function(r,s){return o=r.exports,sr=null,wa=null,ba=null,ya=null,va=null,xa=null,o})(e)}var W=new Float32Array(16),Zl=class{constructor(t,e,i){this.x=t,this.y=e,this.z=i}},C=class n{static new(t,e,i){return new Zl(t,e,i)}static intoRaw(t){return new O(t.x,t.y,t.z)}static zeros(){return n.new(0,0,0)}static fromBuffer(t,e){return t?(e!=null||(e=n.zeros()),e.x=t[0],e.y=t[1],e.z=t[2],e):null}static fromRaw(t){if(!t)return null;let e=n.new(t.x,t.y,t.z);return t.free(),e}static copy(t,e){t.x=e.x,t.y=e.y,t.z=e.z}},Ua=class{constructor(t,e,i,r){this.x=t,this.y=e,this.z=i,this.w=r}},Ft=class n{static identity(){return new Ua(0,0,0,1)}static fromBuffer(t,e){return t?(e!=null||(e=n.identity()),e.x=t[0],e.y=t[1],e.z=t[2],e.w=t[3],e):null}static fromRaw(t){if(!t)return null;let e=new Ua(t.x,t.y,t.z,t.w);return t.free(),e}static intoRaw(t){return new Zt(t.x,t.y,t.z,t.w)}static copy(t,e){t.x=e.x,t.y=e.y,t.z=e.z,t.w=e.w}},Ba=class{constructor(t){this.elements=t}get m11(){return this.elements[0]}get m12(){return this.elements[1]}get m21(){return this.m12}get m13(){return this.elements[2]}get m31(){return this.m13}get m22(){return this.elements[3]}get m23(){return this.elements[4]}get m32(){return this.m23}get m33(){return this.elements[5]}},Oa=class{static fromBuffer(t,e){return t?(e!=null||(e=new Ba(t)),e.elements[0]=t[0],e.elements[1]=t[1],e.elements[2]=t[2],e.elements[3]=t[3],e.elements[4]=t[4],e.elements[5]=t[5],e):null}static fromRaw(t){let e=new Ba(t.elements());return t.free(),e}},Oi,rs,Ce,Eu,Tu,Ru,Au,Cu,jl,Kl,Pu,Iu,$l,ar,Ql,Du,tc,Nu,qr,Je,Lu,Fu,Uu,za;(function(n){n[n.Dynamic=0]="Dynamic",n[n.Fixed=1]="Fixed",n[n.KinematicPositionBased=2]="KinematicPositionBased",n[n.KinematicVelocityBased=3]="KinematicVelocityBased",n[n.SoftFrame=4]="SoftFrame"})(Oi||(Oi={}));var Yr=class{constructor(t,e,i){this.rawSet=t,this.colliderSet=e,this.handle=i}finalizeDeserialization(t){this.colliderSet=t}isValid(){return this.rawSet.contains(this.handle)}lockTranslations(t,e){return this.rawSet.rbLockTranslations(this.handle,t,e)}lockRotations(t,e){return this.rawSet.rbLockRotations(this.handle,t,e)}setEnabledTranslations(t,e,i,r){return this.rawSet.rbSetEnabledTranslations(this.handle,t,e,i,r)}restrictTranslations(t,e,i,r){this.setEnabledTranslations(t,e,i,r)}setEnabledRotations(t,e,i,r){return this.rawSet.rbSetEnabledRotations(this.handle,t,e,i,r)}restrictRotations(t,e,i,r){this.setEnabledRotations(t,e,i,r)}dominanceGroup(){return this.rawSet.rbDominanceGroup(this.handle)}setDominanceGroup(t){this.rawSet.rbSetDominanceGroup(this.handle,t)}additionalSolverIterations(){return this.rawSet.rbAdditionalSolverIterations(this.handle)}additionalPgsIterations(){return this.rawSet.rbAdditionalPgsIterations(this.handle)}setAdditionalPgsIterations(t){this.rawSet.rbSetAdditionalPgsIterations(this.handle,t)}isSoftFrame(){return this.rawSet.rbIsSoftFrame(this.handle)}softBody(){let t=this.rawSet.rbSoftBody(this.handle);return t===void 0?null:t}softCluster(){let t=this.rawSet.rbSoftCluster(this.handle);return t===void 0?null:t}setAdditionalSolverIterations(t){this.rawSet.rbSetAdditionalSolverIterations(this.handle,t)}enableCcd(t){this.rawSet.rbEnableCcd(this.handle,t)}setSoftCcdPrediction(t){this.rawSet.rbSetSoftCcdPrediction(this.handle,t)}softCcdPrediction(){return this.rawSet.rbSoftCcdPrediction(this.handle)}translation(t){return this.rawSet.rbTranslation(this.handle,W),C.fromBuffer(W,t)}rotation(t){return this.rawSet.rbRotation(this.handle,W),Ft.fromBuffer(W,t)}nextTranslation(t){return this.rawSet.rbNextTranslation(this.handle,W),C.fromBuffer(W,t)}nextRotation(t){return this.rawSet.rbNextRotation(this.handle,W),Ft.fromBuffer(W,t)}setTranslation(t,e){this.rawSet.rbSetTranslation(this.handle,t.x,t.y,t.z,e)}setLinvel(t,e){let i=C.intoRaw(t);this.rawSet.rbSetLinvel(this.handle,i,e),i.free()}gravityScale(){return this.rawSet.rbGravityScale(this.handle)}setGravityScale(t,e){this.rawSet.rbSetGravityScale(this.handle,t,e)}setRotation(t,e){this.rawSet.rbSetRotation(this.handle,t.x,t.y,t.z,t.w,e)}setAngvel(t,e){let i=C.intoRaw(t);this.rawSet.rbSetAngvel(this.handle,i,e),i.free()}setNextKinematicTranslation(t){this.rawSet.rbSetNextKinematicTranslation(this.handle,t.x,t.y,t.z)}setNextKinematicRotation(t){this.rawSet.rbSetNextKinematicRotation(this.handle,t.x,t.y,t.z,t.w)}linvel(t){return this.rawSet.rbLinvel(this.handle,W),C.fromBuffer(W,t)}velocityAtPoint(t,e){let i=C.intoRaw(t);return this.rawSet.rbVelocityAtPoint(this.handle,i,W),i.free(),C.fromBuffer(W,e)}angvel(t){return this.rawSet.rbAngvel(this.handle,W),C.fromBuffer(W,t)}mass(){return this.rawSet.rbMass(this.handle)}effectiveInvMass(t){return this.rawSet.rbEffectiveInvMass(this.handle,W),C.fromBuffer(W,t)}invMass(){return this.rawSet.rbInvMass(this.handle)}localCom(t){return this.rawSet.rbLocalCom(this.handle,W),C.fromBuffer(W,t)}worldCom(t){return this.rawSet.rbWorldCom(this.handle,W),C.fromBuffer(W,t)}invPrincipalInertia(t){return this.rawSet.rbInvPrincipalInertia(this.handle,W),C.fromBuffer(W,t)}principalInertia(t){return this.rawSet.rbPrincipalInertia(this.handle,W),C.fromBuffer(W,t)}principalInertiaLocalFrame(t){return this.rawSet.rbPrincipalInertiaLocalFrame(this.handle,W),Ft.fromBuffer(W,t)}effectiveWorldInvInertia(t){return this.rawSet.rbEffectiveWorldInvInertia(this.handle,W),Oa.fromBuffer(W,t)}effectiveAngularInertia(t){return this.rawSet.rbEffectiveAngularInertia(this.handle,W),Oa.fromBuffer(W,t)}sleep(){this.rawSet.rbSleep(this.handle)}wakeUp(){this.rawSet.rbWakeUp(this.handle)}isCcdEnabled(){return this.rawSet.rbIsCcdEnabled(this.handle)}numColliders(){return this.rawSet.rbNumColliders(this.handle)}collider(t){return this.colliderSet.get(this.rawSet.rbCollider(this.handle,t))}setEnabled(t){this.rawSet.rbSetEnabled(this.handle,t)}isEnabled(){return this.rawSet.rbIsEnabled(this.handle)}bodyType(){return this.rawSet.rbBodyType(this.handle)}setBodyType(t,e){return this.rawSet.rbSetBodyType(this.handle,t,e)}isSleeping(){return this.rawSet.rbIsSleeping(this.handle)}isMoving(){return this.rawSet.rbIsMoving(this.handle)}isFixed(){return this.rawSet.rbIsFixed(this.handle)}isKinematic(){return this.rawSet.rbIsKinematic(this.handle)}isDynamic(){return this.rawSet.rbIsDynamic(this.handle)}linearDamping(){return this.rawSet.rbLinearDamping(this.handle)}angularDamping(){return this.rawSet.rbAngularDamping(this.handle)}setLinearDamping(t){this.rawSet.rbSetLinearDamping(this.handle,t)}recomputeMassPropertiesFromColliders(){this.rawSet.rbRecomputeMassPropertiesFromColliders(this.handle,this.colliderSet.raw)}setAdditionalMass(t,e){this.rawSet.rbSetAdditionalMass(this.handle,t,e)}setAdditionalMassProperties(t,e,i,r,s){let a=C.intoRaw(e),l=C.intoRaw(i),c=Ft.intoRaw(r);this.rawSet.rbSetAdditionalMassProperties(this.handle,t,a,l,c,s),a.free(),l.free(),c.free()}setAngularDamping(t){this.rawSet.rbSetAngularDamping(this.handle,t)}resetForces(t){this.rawSet.rbResetForces(this.handle,t)}resetTorques(t){this.rawSet.rbResetTorques(this.handle,t)}addForce(t,e){let i=C.intoRaw(t);this.rawSet.rbAddForce(this.handle,i,e),i.free()}applyImpulse(t,e){let i=C.intoRaw(t);this.rawSet.rbApplyImpulse(this.handle,i,e),i.free()}addTorque(t,e){let i=C.intoRaw(t);this.rawSet.rbAddTorque(this.handle,i,e),i.free()}applyTorqueImpulse(t,e){let i=C.intoRaw(t);this.rawSet.rbApplyTorqueImpulse(this.handle,i,e),i.free()}addForceAtPoint(t,e,i){let r=C.intoRaw(t),s=C.intoRaw(e);this.rawSet.rbAddForceAtPoint(this.handle,r,s,i),r.free(),s.free()}applyImpulseAtPoint(t,e,i){let r=C.intoRaw(t),s=C.intoRaw(e);this.rawSet.rbApplyImpulseAtPoint(this.handle,r,s,i),r.free(),s.free()}userForce(t){return this.rawSet.rbUserForce(this.handle,W),C.fromBuffer(W,t)}userTorque(t){return this.rawSet.rbUserTorque(this.handle,W),C.fromBuffer(W,t)}},Bu=class n{constructor(t){this.enabled=!0,this.status=t,this.translation=C.zeros(),this.rotation=Ft.identity(),this.gravityScale=1,this.linvel=C.zeros(),this.mass=0,this.massOnly=!1,this.centerOfMass=C.zeros(),this.translationsEnabledX=!0,this.translationsEnabledY=!0,this.angvel=C.zeros(),this.principalAngularInertia=C.zeros(),this.angularInertiaLocalFrame=Ft.identity(),this.translationsEnabledZ=!0,this.rotationsEnabledX=!0,this.rotationsEnabledY=!0,this.rotationsEnabledZ=!0,this.linearDamping=0,this.angularDamping=0,this.canSleep=!0,this.sleeping=!1,this.ccdEnabled=!1,this.softCcdPrediction=0,this.dominanceGroup=0,this.additionalSolverIterations=0,this.additionalPgsIterations=0}static dynamic(){return new n(Oi.Dynamic)}static kinematicPositionBased(){return new n(Oi.KinematicPositionBased)}static kinematicVelocityBased(){return new n(Oi.KinematicVelocityBased)}static fixed(){return new n(Oi.Fixed)}static newDynamic(){return new n(Oi.Dynamic)}static newKinematicPositionBased(){return new n(Oi.KinematicPositionBased)}static newKinematicVelocityBased(){return new n(Oi.KinematicVelocityBased)}static newStatic(){return new n(Oi.Fixed)}setDominanceGroup(t){return this.dominanceGroup=t,this}setAdditionalSolverIterations(t){return this.additionalSolverIterations=t,this}setAdditionalPgsIterations(t){return this.additionalPgsIterations=t,this}setEnabled(t){return this.enabled=t,this}setTranslation(t,e,i){if(typeof t!="number"||typeof e!="number"||typeof i!="number")throw TypeError("The translation components must be numbers.");return this.translation={x:t,y:e,z:i},this}setRotation(t){return Ft.copy(this.rotation,t),this}setGravityScale(t){return this.gravityScale=t,this}setAdditionalMass(t){return this.mass=t,this.massOnly=!0,this}setLinvel(t,e,i){if(typeof t!="number"||typeof e!="number"||typeof i!="number")throw TypeError("The linvel components must be numbers.");return this.linvel={x:t,y:e,z:i},this}setAngvel(t){return C.copy(this.angvel,t),this}setAdditionalMassProperties(t,e,i,r){return this.mass=t,C.copy(this.centerOfMass,e),C.copy(this.principalAngularInertia,i),Ft.copy(this.angularInertiaLocalFrame,r),this.massOnly=!1,this}enabledTranslations(t,e,i){return this.translationsEnabledX=t,this.translationsEnabledY=e,this.translationsEnabledZ=i,this}restrictTranslations(t,e,i){return this.enabledTranslations(t,e,i)}lockTranslations(){return this.enabledTranslations(!1,!1,!1)}enabledRotations(t,e,i){return this.rotationsEnabledX=t,this.rotationsEnabledY=e,this.rotationsEnabledZ=i,this}restrictRotations(t,e,i){return this.enabledRotations(t,e,i)}lockRotations(){return this.restrictRotations(!1,!1,!1)}setLinearDamping(t){return this.linearDamping=t,this}setAngularDamping(t){return this.angularDamping=t,this}setCanSleep(t){return this.canSleep=t,this}setSleeping(t){return this.sleeping=t,this}setCcdEnabled(t){return this.ccdEnabled=t,this}setSoftCcdPrediction(t){return this.softCcdPrediction=t,this}setUserData(t){return this.userData=t,this}},ur=class{constructor(){this.fconv=new Float64Array(1),this.uconv=new Uint32Array(this.fconv.buffer),this.data=new Array,this.size=0}set(t,e){let i=this.index(t);for(;this.data.length<=i;)this.data.push(null);this.data[i]==null&&(this.size+=1),this.data[i]=e}len(){return this.size}delete(t){let e=this.index(t);e<this.data.length&&(this.data[e]!=null&&(this.size-=1),this.data[e]=null)}clear(){this.data=new Array}get(t){let e=this.index(t);return e<this.data.length?this.data[e]:null}forEach(t){for(let e of this.data)e!=null&&t(e)}getAll(){return this.data.filter((t=>t!=null))}index(t){return this.fconv[0]=t,this.uconv[0]}},ec=class{constructor(t){this.raw=t||new ee,this.map=new ur,t&&t.forEachRigidBodyHandle((e=>{this.map.set(e,new Yr(t,null,e))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}finalizeDeserialization(t){this.map.forEach((e=>e.finalizeDeserialization(t)))}createRigidBody(t,e){let i=C.intoRaw(e.translation),r=Ft.intoRaw(e.rotation),s=C.intoRaw(e.linvel),a=C.intoRaw(e.centerOfMass),l=C.intoRaw(e.angvel),c=C.intoRaw(e.principalAngularInertia),h=Ft.intoRaw(e.angularInertiaLocalFrame),u=this.raw.createRigidBody(e.enabled,i,r,e.gravityScale,e.mass,e.massOnly,a,s,l,c,h,e.translationsEnabledX,e.translationsEnabledY,e.translationsEnabledZ,e.rotationsEnabledX,e.rotationsEnabledY,e.rotationsEnabledZ,e.linearDamping,e.angularDamping,e.status,e.canSleep,e.sleeping,e.softCcdPrediction,e.ccdEnabled,e.dominanceGroup,e.additionalSolverIterations,e.additionalPgsIterations);i.free(),r.free(),s.free(),a.free(),l.free(),c.free(),h.free();let d=new Yr(this.raw,t,u);return d.userData=e.userData,this.map.set(u,d),d}remove(t,e,i,r,s,a){for(let l=0;l<this.raw.rbNumColliders(t);l+=1)i.unmap(this.raw.rbCollider(t,l));s.forEachJointHandleAttachedToRigidBody(t,(l=>s.unmap(l))),a.forEachJointHandleAttachedToRigidBody(t,(l=>a.unmap(l))),this.raw.remove(t,e.raw,i.raw,r.raw,s.raw,a.raw),this.map.delete(t),i.unmapRemovedColliders()}mapNewBodies(t){this.raw.forEachRigidBodyHandle((e=>{this.map.get(e)||this.map.set(e,new Yr(this.raw,t,e))}))}unmapRemovedBodies(){for(let t of this.map.getAll())this.raw.contains(t.handle)||this.map.delete(t.handle)}len(){return this.map.len()}contains(t){return this.get(t)!=null}get(t){return this.map.get(t)}forEach(t){this.map.forEach(t)}forEachActiveRigidBody(t,e){t.forEachActiveRigidBodyHandle((i=>{e(this.get(i))}))}getAll(){return this.map.getAll()}};(function(n){n[n.Vertex=0]="Vertex",n[n.Edge=1]="Edge",n[n.Face=2]="Face",n[n.Unknown=3]="Unknown"})(rs||(rs={}));var Ou=class{constructor(t,e){this.origin=t,this.dir=e}pointAt(t){return{x:this.origin.x+this.dir.x*t,y:this.origin.y+this.dir.y*t,z:this.origin.z+this.dir.z*t}}},ka=class n{constructor(t,e,i,r){this.featureType=rs.Unknown,this.featureId=void 0,this.timeOfImpact=t,this.normal=e,r!==void 0&&(this.featureId=r),i!==void 0&&(this.featureType=i)}static fromBuffer(t,e){return t?(t.normal(W),e!=null||(e=new n(0,C.zeros())),e.timeOfImpact=t.time_of_impact(),e.normal=C.fromBuffer(W,e.normal),e.featureType=t.featureType(),e.featureId=t.featureId(),t.free(),e):null}},Ga=class n{constructor(t,e,i,r,s){this.featureType=rs.Unknown,this.featureId=void 0,this.collider=t,this.timeOfImpact=e,this.normal=i,s!==void 0&&(this.featureId=s),r!==void 0&&(this.featureType=r)}static fromBuffer(t,e,i){return e?(e.normal(W),i!=null||(i=new n(null,0,C.zeros())),i.collider=t.get(e.colliderHandle()),i.timeOfImpact=e.time_of_impact(),i.normal=C.fromBuffer(W,i.normal),i.featureType=e.featureType(),i.featureId=e.featureId(),e.free(),i):null}},ic=class n{constructor(t,e){this.collider=t,this.timeOfImpact=e}static fromRaw(t,e){if(!e)return null;let i=new n(t.get(e.colliderHandle()),e.timeOfImpact());return e.free(),i}},Va=class n{constructor(t,e){this.point=t,this.isInside=e}static fromBuffer(t,e){return t?(t.point(W),e!=null||(e=new n(C.zeros(),!1)),e.point=C.fromBuffer(W,e.point),e.isInside=t.isInside(),t.free(),e):null}},Ha=class n{constructor(t,e,i,r,s){this.featureType=rs.Unknown,this.featureId=void 0,this.collider=t,this.point=e,this.isInside=i,s!==void 0&&(this.featureId=s),r!==void 0&&(this.featureType=r)}static fromBuffer(t,e,i){return e?(e.point(W),i!=null||(i=new n(null,C.zeros(),!1)),i.collider=t.get(e.colliderHandle()),i.point=C.fromBuffer(W,i.point),i.isInside=e.isInside(),i.featureType=e.featureType(),i.featureId=e.featureId(),e.free(),i):null}},ss=class n{constructor(t,e,i,r,s){this.time_of_impact=t,this.witness1=e,this.witness2=i,this.normal1=r,this.normal2=s}static fromBuffer(t,e,i){return e?(i!=null||(i=new n(0,C.zeros(),C.zeros(),C.zeros(),C.zeros())),i.time_of_impact=e[0],i.witness1.x=e[1],i.witness1.y=e[2],i.witness1.z=e[3],i.witness2.x=e[4],i.witness2.y=e[5],i.witness2.z=e[6],i.normal1.x=e[7],i.normal1.y=e[8],i.normal1.z=e[9],i.normal2.x=e[10],i.normal2.y=e[11],i.normal2.z=e[12],i):null}},Wa=class n extends ss{constructor(t,e,i,r,s,a){super(e,i,r,s,a),this.collider=t}static fromBuffer(t,e,i){return e?(i!=null||(i=new n(null,0,C.zeros(),C.zeros(),C.zeros(),C.zeros())),i.collider=t,i.time_of_impact=e[0],i.witness1.x=e[1],i.witness1.y=e[2],i.witness1.z=e[3],i.witness2.x=e[4],i.witness2.y=e[5],i.witness2.z=e[6],i.normal1.x=e[7],i.normal1.y=e[8],i.normal1.z=e[9],i.normal2.x=e[10],i.normal2.y=e[11],i.normal2.z=e[12],i):null}},nc=class{constructor(t){this.raw=t||new Vi}free(){this.raw&&this.raw.free(),this.raw=void 0}castRay(t,e,i,r,s,a,l,c,h,u,d){let f=C.intoRaw(r.origin),p=C.intoRaw(r.dir),w=ic.fromRaw(i,this.raw.castRay(t.raw,e.raw,i.raw,f,p,s,a,l,c,h,u,d));return f.free(),p.free(),w}castRayAndGetNormal(t,e,i,r,s,a,l,c,h,u,d,f){let p=C.intoRaw(r.origin),w=C.intoRaw(r.dir),y=Ga.fromBuffer(i,this.raw.castRayAndGetNormal(t.raw,e.raw,i.raw,p,w,s,a,l,c,h,u,d),f);return p.free(),w.free(),y}intersectionsWithRay(t,e,i,r,s,a,l,c,h,u,d,f){let p=C.intoRaw(r.origin),w=C.intoRaw(r.dir);this.raw.intersectionsWithRay(t.raw,e.raw,i.raw,p,w,s,a,(y=>l(Ga.fromBuffer(i,y))),c,h,u,d,f),p.free(),w.free()}intersectionWithShape(t,e,i,r,s,a,l,c,h,u,d){let f=C.intoRaw(r),p=Ft.intoRaw(s),w=a.intoRaw(),y=this.raw.intersectionWithShape(t.raw,e.raw,i.raw,f,p,w,l,c,h,u,d);return f.free(),p.free(),w.free(),y}projectPoint(t,e,i,r,s,a,l,c,h,u,d){let f=C.intoRaw(r),p=Ha.fromBuffer(i,this.raw.projectPoint(t.raw,e.raw,i.raw,f,s,a,l,c,h,u),d);return f.free(),p}projectPointAndGetFeature(t,e,i,r,s,a,l,c,h,u){let d=C.intoRaw(r),f=Ha.fromBuffer(i,this.raw.projectPointAndGetFeature(t.raw,e.raw,i.raw,d,s,a,l,c,h),u);return d.free(),f}intersectionsWithPoint(t,e,i,r,s,a,l,c,h,u){let d=C.intoRaw(r);this.raw.intersectionsWithPoint(t.raw,e.raw,i.raw,d,s,a,l,c,h,u),d.free()}castShape(t,e,i,r,s,a,l,c,h,u,d,f,p,w,y,_){let m=C.intoRaw(r),x=Ft.intoRaw(s),P=C.intoRaw(a),M=l.intoRaw(),A=this.raw.castShape(t.raw,e.raw,i.raw,m,x,P,M,c,h,u,d,f,p,w,y),T=null;if(A){let g=A.colliderHandle();A.getComponents(W),T=Wa.fromBuffer(i.get(g),W,_),A.free()}return m.free(),x.free(),P.free(),M.free(),T}intersectionsWithShape(t,e,i,r,s,a,l,c,h,u,d,f){let p=C.intoRaw(r),w=Ft.intoRaw(s),y=a.intoRaw();this.raw.intersectionsWithShape(t.raw,e.raw,i.raw,p,w,y,l,c,h,u,d,f),p.free(),w.free(),y.free()}collidersWithAabbIntersectingAabb(t,e,i,r,s,a){let l=C.intoRaw(r),c=C.intoRaw(s);this.raw.collidersWithAabbIntersectingAabb(t.raw,e.raw,i.raw,l,c,a),l.free(),c.free()}},rc=class{constructor(t){this.raw=t||new Pe,this.tempManifold=new sc(null)}free(){this.raw&&this.raw.free(),this.raw=void 0}contactPairsWith(t,e){this.raw.contact_pairs_with(t,e)}intersectionPairsWith(t,e){this.raw.intersection_pairs_with(t,e)}contactPair(t,e,i,r){let s=this.raw.contact_pair(t,e);if(s){let a=s.collider1()!=t,l;for(l=0;l<s.numContactManifolds();++l)this.tempManifold.bodies=i,this.tempManifold.raw=s.contactManifold(l),this.tempManifold.raw&&r(this.tempManifold,a),this.tempManifold.free();s.free()}}intersectionPair(t,e){return this.raw.intersection_pair(t,e)}},sc=class{constructor(t,e){this.raw=t,this.bodies=e}free(){this.raw&&this.raw.free(),this.raw=void 0}normal(t){return this.raw.normal(W),C.fromBuffer(W,t)}localNormal1(t){return this.raw.local_n1(W),C.fromBuffer(W,t)}localNormal2(t){return this.raw.local_n2(W),C.fromBuffer(W,t)}subshape1(){return this.raw.subshape1()}subshape2(){return this.raw.subshape2()}numContacts(){return this.raw.num_contacts()}localContactPoint1(t,e){return this.raw.contact_local_p1(t,W)?C.fromBuffer(W,e):null}localContactPoint2(t,e){return this.raw.contact_local_p2(t,W)?C.fromBuffer(W,e):null}contactDist(t){return this.raw.contact_dist(t)}contactFid1(t){return this.raw.contact_fid1(t)}contactFid2(t){return this.raw.contact_fid2(t)}contactImpulse(t){return this.raw.contact_impulse(t)}contactTangentImpulseX(t){return this.raw.contact_tangent_impulse_x(t)}contactTangentImpulseY(t){return this.raw.contact_tangent_impulse_y(t)}numSolverContacts(){return this.raw.num_solver_contacts()}solverContactPoint(t,e){return this.raw.solver_contact_point(this.bodies.raw,t,W)?C.fromBuffer(W,e):null}solverContactDist(t){return this.raw.solver_contact_dist(t)}friction(){return this.raw.friction()}restitution(){return this.raw.restitution()}solverContactTangentVelocity(t,e){return this.raw.solver_contact_tangent_velocity(t,W),C.fromBuffer(W,e)}},as=class n{constructor(t,e,i,r,s){this.distance=t,this.point1=e,this.point2=i,this.normal1=r,this.normal2=s}static fromBuffer(t,e){return t?(t.getComponents(W),t.free(),e!=null||(e=new n(0,C.zeros(),C.zeros(),C.zeros(),C.zeros())),e.distance=W[0],e.point1.x=W[1],e.point1.y=W[2],e.point1.z=W[3],e.point2.x=W[4],e.point2.y=W[5],e.point2.z=W[6],e.normal1.x=W[7],e.normal1.y=W[8],e.normal1.z=W[9],e.normal2.x=W[10],e.normal2.y=W[11],e.normal2.z=W[12],e):null}},ve=class{static fromRaw(t,e){let i=t.coShapeType(e);if(i===Qt.Compound)return ms.fromRawShape(t.coShape(e));let r,s,a,l,c,h;switch(i){case Qt.Ball:return new os(t.coRadius(e));case Qt.Cuboid:return t.coHalfExtents(e,W),new ls(W[0],W[1],W[2]);case Qt.RoundCuboid:return r=t.coRoundRadius(e),t.coHalfExtents(e,W),new cs(W[0],W[1],W[2],r);case Qt.Capsule:return l=t.coHalfHeight(e),c=t.coRadius(e),new hs(l,c);case Qt.Segment:return s=t.coVertices(e),new us(C.new(s[0],s[1],s[2]),C.new(s[3],s[4],s[5]));case Qt.Polyline:return s=t.coVertices(e),a=t.coIndices(e),new ps(s,a,t.coPolylineFlags(e));case Qt.Triangle:return s=t.coVertices(e),new ds(C.new(s[0],s[1],s[2]),C.new(s[3],s[4],s[5]),C.new(s[6],s[7],s[8]));case Qt.RoundTriangle:return s=t.coVertices(e),r=t.coRoundRadius(e),new fs(C.new(s[0],s[1],s[2]),C.new(s[3],s[4],s[5]),C.new(s[6],s[7],s[8]),r);case Qt.HalfSpace:return t.coHalfspaceNormal(e,W),h=C.fromBuffer(W),new Xa(h);case Qt.Voxels:let u=t.coVoxelData(e),d=t.coVoxelSize(e);return new _s(u,d);case Qt.TriMesh:s=t.coVertices(e),a=t.coIndices(e);let f=t.coTriMeshFlags(e);return new gs(s,a,f);case Qt.HeightField:let p=t.coHeightfieldHeights(e);t.coHeightfieldScale(e,W);let w={x:W[0],y:W[1],z:W[2]},y=t.coHeightfieldNRows(e),_=t.coHeightfieldNCols(e),m=t.coHeightFieldFlags(e);return new ws(y,_,p,w,m);case Qt.ConvexPolyhedron:return s=t.coVertices(e),a=t.coIndices(e),new dr(s,a);case Qt.RoundConvexPolyhedron:return s=t.coVertices(e),a=t.coIndices(e),r=t.coRoundRadius(e),new fr(s,a,r);case Qt.Cylinder:return l=t.coHalfHeight(e),c=t.coRadius(e),new bs(l,c);case Qt.RoundCylinder:return l=t.coHalfHeight(e),c=t.coRadius(e),r=t.coRoundRadius(e),new ys(l,c,r);case Qt.Cone:return l=t.coHalfHeight(e),c=t.coRadius(e),new vs(l,c);case Qt.RoundCone:return l=t.coHalfHeight(e),c=t.coRadius(e),r=t.coRoundRadius(e),new xs(l,c,r);default:throw new Error("unknown shape type: "+i)}}static fromRawShape(t){if(!t)return null;let e,i,r,s,a,l,c,h=t.shapeType();try{switch(h){case Qt.Ball:return new os(t.radius());case Qt.Cuboid:return e=C.fromRaw(t.halfExtents()),new ls(e.x,e.y,e.z);case Qt.RoundCuboid:return e=C.fromRaw(t.halfExtents()),i=t.roundRadius(),new cs(e.x,e.y,e.z,i);case Qt.Capsule:return a=t.halfHeight(),l=t.radius(),new hs(a,l);case Qt.Segment:return r=t.vertices(),new us(C.new(r[0],r[1],r[2]),C.new(r[3],r[4],r[5]));case Qt.Polyline:return r=t.vertices(),s=t.indices(),new ps(r,s,t.polylineFlags());case Qt.Triangle:return r=t.vertices(),new ds(C.new(r[0],r[1],r[2]),C.new(r[3],r[4],r[5]),C.new(r[6],r[7],r[8]));case Qt.RoundTriangle:return r=t.vertices(),i=t.roundRadius(),new fs(C.new(r[0],r[1],r[2]),C.new(r[3],r[4],r[5]),C.new(r[6],r[7],r[8]),i);case Qt.HalfSpace:return c=C.fromRaw(t.halfspaceNormal()),new Xa(c);case Qt.Voxels:let u=t.voxelData(),d=C.fromRaw(t.voxelSize());return new _s(u,d);case Qt.TriMesh:r=t.vertices(),s=t.indices();let f=t.triMeshFlags();return new gs(r,s,f);case Qt.HeightField:let p=C.fromRaw(t.heightfieldScale()),w=t.heightfieldHeights(),y=t.heightfieldNRows(),_=t.heightfieldNCols(),m=t.heightFieldFlags();return new ws(y,_,w,p,m);case Qt.ConvexPolyhedron:{let x=t.convexMeshData();if(!x)throw new Error("Failed to compute the convex hull of a convex polyhedron shape.");return r=x.vertices,s=x.indices,x.free(),new dr(r,s)}case Qt.RoundConvexPolyhedron:{let x=t.convexMeshData();if(!x)throw new Error("Failed to compute the convex hull of a convex polyhedron shape.");return r=x.vertices,s=x.indices,x.free(),i=t.roundRadius(),new fr(r,s,i)}case Qt.Cylinder:return a=t.halfHeight(),l=t.radius(),new bs(a,l);case Qt.RoundCylinder:return a=t.halfHeight(),l=t.radius(),i=t.roundRadius(),new ys(a,l,i);case Qt.Cone:return a=t.halfHeight(),l=t.radius(),new vs(a,l);case Qt.RoundCone:return a=t.halfHeight(),l=t.radius(),i=t.roundRadius(),new xs(a,l,i);case Qt.Compound:return ms.fromRawShape(t);default:throw new Error("unknown shape type: "+h)}}finally{h!==Qt.Compound&&t.free()}}castShape(t,e,i,r,s,a,l,c,h,u,d){let f=C.intoRaw(t),p=Ft.intoRaw(e),w=C.intoRaw(i),y=C.intoRaw(s),_=Ft.intoRaw(a),m=C.intoRaw(l),x=this.intoRaw(),P=r.intoRaw(),M=x.castShape(f,p,w,P,y,_,m,c,h,u),A=null;return M&&(M.getComponents(W),A=ss.fromBuffer(null,W,d),M.free()),f.free(),p.free(),w.free(),y.free(),_.free(),m.free(),x.free(),P.free(),A}intersectsShape(t,e,i,r,s){let a=C.intoRaw(t),l=Ft.intoRaw(e),c=C.intoRaw(r),h=Ft.intoRaw(s),u=this.intoRaw(),d=i.intoRaw(),f=u.intersectsShape(a,l,d,c,h);return a.free(),l.free(),c.free(),h.free(),u.free(),d.free(),f}contactShape(t,e,i,r,s,a,l){let c=C.intoRaw(t),h=Ft.intoRaw(e),u=C.intoRaw(r),d=Ft.intoRaw(s),f=this.intoRaw(),p=i.intoRaw(),w=as.fromBuffer(f.contactShape(c,h,p,u,d,a),l);return c.free(),h.free(),u.free(),d.free(),f.free(),p.free(),w}containsPoint(t,e,i){let r=C.intoRaw(t),s=Ft.intoRaw(e),a=C.intoRaw(i),l=this.intoRaw(),c=l.containsPoint(r,s,a);return r.free(),s.free(),a.free(),l.free(),c}projectPoint(t,e,i,r,s){let a=C.intoRaw(t),l=Ft.intoRaw(e),c=C.intoRaw(i),h=this.intoRaw(),u=Va.fromBuffer(h.projectPoint(a,l,c,r),s);return a.free(),l.free(),c.free(),h.free(),u}intersectsRay(t,e,i,r){let s=C.intoRaw(e),a=Ft.intoRaw(i),l=C.intoRaw(t.origin),c=C.intoRaw(t.dir),h=this.intoRaw(),u=h.intersectsRay(s,a,l,c,r);return s.free(),a.free(),l.free(),c.free(),h.free(),u}castRay(t,e,i,r,s){let a=C.intoRaw(e),l=Ft.intoRaw(i),c=C.intoRaw(t.origin),h=C.intoRaw(t.dir),u=this.intoRaw(),d=u.castRay(a,l,c,h,r,s);return a.free(),l.free(),c.free(),h.free(),u.free(),d}castRayAndGetNormal(t,e,i,r,s,a){let l=C.intoRaw(e),c=Ft.intoRaw(i),h=C.intoRaw(t.origin),u=C.intoRaw(t.dir),d=this.intoRaw(),f=ka.fromBuffer(d.castRayAndGetNormal(l,c,h,u,r,s),a);return l.free(),c.free(),h.free(),u.free(),d.free(),f}};(function(n){n[n.Ball=0]="Ball",n[n.Cuboid=1]="Cuboid",n[n.Capsule=2]="Capsule",n[n.Segment=3]="Segment",n[n.Polyline=4]="Polyline",n[n.Triangle=5]="Triangle",n[n.TriMesh=6]="TriMesh",n[n.HeightField=7]="HeightField",n[n.Compound=8]="Compound",n[n.ConvexPolyhedron=9]="ConvexPolyhedron",n[n.Cylinder=10]="Cylinder",n[n.Cone=11]="Cone",n[n.RoundCuboid=12]="RoundCuboid",n[n.RoundTriangle=13]="RoundTriangle",n[n.RoundCylinder=14]="RoundCylinder",n[n.RoundCone=15]="RoundCone",n[n.RoundConvexPolyhedron=16]="RoundConvexPolyhedron",n[n.HalfSpace=17]="HalfSpace",n[n.Voxels=18]="Voxels"})(Ce||(Ce={})),(function(n){n[n.FIX_INTERNAL_EDGES=1]="FIX_INTERNAL_EDGES"})(Eu||(Eu={})),(function(n){n[n.DEFORMABLE=2]="DEFORMABLE"})(Tu||(Tu={})),(function(n){n[n.FIX_INTERNAL_EDGES=1]="FIX_INTERNAL_EDGES"})(Ru||(Ru={})),(function(n){n[n.DELETE_BAD_TOPOLOGY_TRIANGLES=4]="DELETE_BAD_TOPOLOGY_TRIANGLES",n[n.ORIENTED=8]="ORIENTED",n[n.MERGE_DUPLICATE_VERTICES=16]="MERGE_DUPLICATE_VERTICES",n[n.DELETE_DEGENERATE_TRIANGLES=32]="DELETE_DEGENERATE_TRIANGLES",n[n.DELETE_DUPLICATE_TRIANGLES=64]="DELETE_DUPLICATE_TRIANGLES",n[n.FIX_INTERNAL_EDGES=144]="FIX_INTERNAL_EDGES",n[n.DEFORMABLE=256]="DEFORMABLE",n[n.FIX_INTERNAL_EDGES_TWO_SIDED=656]="FIX_INTERNAL_EDGES_TWO_SIDED"})(Au||(Au={}));var os=class extends ve{constructor(t){super(),this.type=Ce.Ball,this.radius=t}intoRaw(){return te.ball(this.radius)}},Xa=class extends ve{constructor(t){super(),this.type=Ce.HalfSpace,this.normal=t}intoRaw(){let t=C.intoRaw(this.normal),e=te.halfspace(t);return t.free(),e}},ls=class extends ve{constructor(t,e,i){super(),this.type=Ce.Cuboid,this.halfExtents=C.new(t,e,i)}intoRaw(){return te.cuboid(this.halfExtents.x,this.halfExtents.y,this.halfExtents.z)}},cs=class extends ve{constructor(t,e,i,r){super(),this.type=Ce.RoundCuboid,this.halfExtents=C.new(t,e,i),this.borderRadius=r}intoRaw(){return te.roundCuboid(this.halfExtents.x,this.halfExtents.y,this.halfExtents.z,this.borderRadius)}},hs=class extends ve{constructor(t,e){super(),this.type=Ce.Capsule,this.halfHeight=t,this.radius=e}intoRaw(){return te.capsule(this.halfHeight,this.radius)}},us=class extends ve{constructor(t,e){super(),this.type=Ce.Segment,this.a=t,this.b=e}intoRaw(){let t=C.intoRaw(this.a),e=C.intoRaw(this.b),i=te.segment(t,e);return t.free(),e.free(),i}},ds=class extends ve{constructor(t,e,i){super(),this.type=Ce.Triangle,this.a=t,this.b=e,this.c=i}intoRaw(){let t=C.intoRaw(this.a),e=C.intoRaw(this.b),i=C.intoRaw(this.c),r=te.triangle(t,e,i);return t.free(),e.free(),i.free(),r}},fs=class extends ve{constructor(t,e,i,r){super(),this.type=Ce.RoundTriangle,this.a=t,this.b=e,this.c=i,this.borderRadius=r}intoRaw(){let t=C.intoRaw(this.a),e=C.intoRaw(this.b),i=C.intoRaw(this.c),r=te.roundTriangle(t,e,i,this.borderRadius);return t.free(),e.free(),i.free(),r}},ps=class extends ve{constructor(t,e,i){super(),this.type=Ce.Polyline,this.vertices=t,this.indices=e??new Uint32Array(0),this.flags=i??0}intoRaw(){return te.polyline(this.vertices,this.indices,this.flags)}},_s=class extends ve{constructor(t,e){super(),this.type=Ce.Voxels,this.data=t,this.voxelSize=e}intoRaw(){let t,e=C.intoRaw(this.voxelSize);return t=this.data instanceof Int32Array?te.voxels(e,this.data):te.voxelsFromPoints(e,this.data),e.free(),t}},ms=class n extends ve{constructor(t,e,i,r){if(super(),this.type=Ce.Compound,t.length!==e.length||t.length!==i.length)throw new Error("shapes, positions, and rotations arrays must have the same length");if(t.length===0)throw new Error("a compound shape must contain at least one shape");if(t.some((s=>s.type===Ce.Compound)))throw new Error("nested compound shapes are not allowed");this.shapes=t,this.positions=e,this.rotations=i,this.flags=r??0}static fromRawShape(t){try{let e=t.compoundLen();if(e==null)throw new Error("Expected a raw compound shape.");let i=new Array(e),r=new Array(e),s=new Array(e);for(let a=0;a<e;a++)i[a]=ve.fromRawShape(t.compoundShape(a)),r[a]=C.fromRaw(t.compoundTranslation(a)),s[a]=Ft.fromRaw(t.compoundRotation(a));return new n(i,r,s,t.compoundFlags())}finally{t.free()}}intoRaw(){let t=this.shapes.map((r=>r.intoRaw())),e=new Float32Array(3*this.positions.length);this.positions.forEach(((r,s)=>{e[3*s]=r.x,e[3*s+1]=r.y,e[3*s+2]=r.z}));let i=new Float32Array(4*this.rotations.length);return this.rotations.forEach(((r,s)=>{i[4*s]=r.x,i[4*s+1]=r.y,i[4*s+2]=r.z,i[4*s+3]=r.w})),te.compound(t,e,i,this.flags)}},gs=class extends ve{constructor(t,e,i){super(),this.type=Ce.TriMesh,this.vertices=t,this.indices=e,this.flags=i}intoRaw(){return te.trimesh(this.vertices,this.indices,this.flags)}},dr=class extends ve{constructor(t,e){super(),this.type=Ce.ConvexPolyhedron,this.vertices=t,this.indices=e}intoRaw(){return this.indices?te.convexMesh(this.vertices,this.indices):te.convexHull(this.vertices)}},fr=class extends ve{constructor(t,e,i){super(),this.type=Ce.RoundConvexPolyhedron,this.vertices=t,this.indices=e,this.borderRadius=i}intoRaw(){return this.indices?te.roundConvexMesh(this.vertices,this.indices,this.borderRadius):te.roundConvexHull(this.vertices,this.borderRadius)}},ws=class extends ve{constructor(t,e,i,r,s){super(),this.type=Ce.HeightField,this.nrows=t,this.ncols=e,this.heights=i,this.scale=r,this.flags=s}intoRaw(){let t=C.intoRaw(this.scale),e=te.heightfield(this.nrows,this.ncols,this.heights,t,this.flags);return t.free(),e}},bs=class extends ve{constructor(t,e){super(),this.type=Ce.Cylinder,this.halfHeight=t,this.radius=e}intoRaw(){return te.cylinder(this.halfHeight,this.radius)}},ys=class extends ve{constructor(t,e,i){super(),this.type=Ce.RoundCylinder,this.borderRadius=i,this.halfHeight=t,this.radius=e}intoRaw(){return te.roundCylinder(this.halfHeight,this.radius,this.borderRadius)}},vs=class extends ve{constructor(t,e){super(),this.type=Ce.Cone,this.halfHeight=t,this.radius=e}intoRaw(){return te.cone(this.halfHeight,this.radius)}},xs=class extends ve{constructor(t,e,i){super(),this.type=Ce.RoundCone,this.halfHeight=t,this.radius=e,this.borderRadius=i}intoRaw(){return te.roundCone(this.halfHeight,this.radius,this.borderRadius)}},ac=class{constructor(t){this.raw=t||new Da}free(){this.raw&&this.raw.free(),this.raw=void 0}step(t,e,i,r,s,a,l,c,h,u,d,f,p){let w=C.intoRaw(t);f?this.raw.stepWithEvents(w,e.raw,i.raw,r.raw,s.raw,a.raw,l.raw,c.raw,h.raw,u.raw,d.raw,f.raw,p,p?p.filterContactPair:null,p?p.filterIntersectionPair:null):this.raw.step(w,e.raw,i.raw,r.raw,s.raw,a.raw,l.raw,c.raw,h.raw,u.raw,d.raw),w.free()}},qa=class{constructor(t){this.raw=t||new Fa}free(){this.raw&&this.raw.free(),this.raw=void 0}serializeAll(t,e,i,r,s,a,l,c,h,u){let d=C.intoRaw(t),f=this.raw.serializeAll(d,e.raw,i.raw,r.raw,s.raw,a.raw,l.raw,c.raw,h.raw,u.raw);return d.free(),f}deserializeAll(t){return fc.fromRaw(this.raw.deserializeAll(t))}},oc=class{constructor(t,e){this.vertices=t,this.colors=e}},lc=class{constructor(t){this.raw=t||new Aa}free(){this.raw&&this.raw.free(),this.raw=void 0,this.vertices=void 0,this.colors=void 0}render(t,e,i,r,s,a,l,c){this.raw.render(t.raw,e.raw,i.raw,r.raw,s.raw,a.raw,l,e.castClosure(c)),this.vertices=this.raw.vertices(),this.colors=this.raw.colors()}},cc=class{},hc=class{constructor(t,e,i,r,s,a){this.params=e,this.bodies=s,this.colliders=a,this.broadPhase=i,this.narrowPhase=r,this.raw=new Ia(t),this.rawCharacterCollision=new Zr,this._applyImpulsesToDynamicBodies=!1,this._characterMass=null}free(){this.raw&&(this.raw.free(),this.rawCharacterCollision.free()),this.raw=void 0,this.rawCharacterCollision=void 0}up(){return this.raw.up()}setUp(t){let e=C.intoRaw(t);return this.raw.setUp(e)}applyImpulsesToDynamicBodies(){return this._applyImpulsesToDynamicBodies}setApplyImpulsesToDynamicBodies(t){this._applyImpulsesToDynamicBodies=t}characterMass(){return this._characterMass}setCharacterMass(t){this._characterMass=t}offset(){return this.raw.offset()}setOffset(t){this.raw.setOffset(t)}normalNudgeFactor(){return this.raw.normalNudgeFactor()}setNormalNudgeFactor(t){this.raw.setNormalNudgeFactor(t)}slideEnabled(){return this.raw.slideEnabled()}setSlideEnabled(t){this.raw.setSlideEnabled(t)}autostepMaxHeight(){return this.raw.autostepMaxHeight()}autostepMinWidth(){return this.raw.autostepMinWidth()}autostepIncludesDynamicBodies(){return this.raw.autostepIncludesDynamicBodies()}autostepEnabled(){return this.raw.autostepEnabled()}enableAutostep(t,e,i){this.raw.enableAutostep(t,e,i)}disableAutostep(){return this.raw.disableAutostep()}maxSlopeClimbAngle(){return this.raw.maxSlopeClimbAngle()}setMaxSlopeClimbAngle(t){this.raw.setMaxSlopeClimbAngle(t)}minSlopeSlideAngle(){return this.raw.minSlopeSlideAngle()}setMinSlopeSlideAngle(t){this.raw.setMinSlopeSlideAngle(t)}snapToGroundDistance(){return this.raw.snapToGroundDistance()}enableSnapToGround(t){this.raw.enableSnapToGround(t)}disableSnapToGround(){this.raw.disableSnapToGround()}snapToGroundEnabled(){return this.raw.snapToGroundEnabled()}computeColliderMovement(t,e,i,r,s){let a=C.intoRaw(e);this.raw.computeColliderMovement(this.params.dt,this.broadPhase.raw,this.narrowPhase.raw,this.bodies.raw,this.colliders.raw,t.handle,a,this._applyImpulsesToDynamicBodies,this._characterMass,i,r,this.colliders.castClosure(s)),a.free()}computedMovement(t){return this.raw.computedMovement(W),C.fromBuffer(W,t)}computedGrounded(){return this.raw.computedGrounded()}numComputedCollisions(){return this.raw.numComputedCollisions()}computedCollision(t,e){if(this.raw.computedCollision(t,this.rawCharacterCollision)){let i=this.rawCharacterCollision;return e=e??new cc,i.translationDeltaApplied(W),e.translationDeltaApplied=C.fromBuffer(W,e.translationDeltaApplied),i.translationDeltaRemaining(W),e.translationDeltaRemaining=C.fromBuffer(W,e.translationDeltaRemaining),e.toi=i.toi(),i.worldWitness1(W),e.witness1=C.fromBuffer(W,e.witness1),i.worldWitness2(W),e.witness2=C.fromBuffer(W,e.witness2),i.worldNormal1(W),e.normal1=C.fromBuffer(W,e.normal1),i.worldNormal2(W),e.normal2=C.fromBuffer(W,e.normal2),e.collider=this.colliders.get(i.handle()),e}return null}};(function(n){n[n.None=0]="None",n[n.LinX=1]="LinX",n[n.LinY=2]="LinY",n[n.LinZ=4]="LinZ",n[n.AngX=8]="AngX",n[n.AngY=16]="AngY",n[n.AngZ=32]="AngZ",n[n.AllLin=7]="AllLin",n[n.AllAng=56]="AllAng",n[n.All=63]="All"})(Cu||(Cu={}));var uc=class{constructor(t,e,i,r,s,a){this.params=t,this.bodies=e,this.raw=new Na(i,r,s,a)}free(){this.raw&&this.raw.free(),this.raw=void 0}setKp(t,e){this.raw.set_kp(t,e)}setKi(t,e){this.raw.set_kp(t,e)}setKd(t,e){this.raw.set_kp(t,e)}setAxes(t){this.raw.set_axes_mask(t)}resetIntegrals(){this.raw.reset_integrals()}applyLinearCorrection(t,e,i){let r=C.intoRaw(e),s=C.intoRaw(i);this.raw.apply_linear_correction(this.params.dt,this.bodies.raw,t.handle,r,s),r.free(),s.free()}applyAngularCorrection(t,e,i){let r=Ft.intoRaw(e),s=C.intoRaw(i);this.raw.apply_angular_correction(this.params.dt,this.bodies.raw,t.handle,r,s),r.free(),s.free()}linearCorrection(t,e,i,r){let s=C.intoRaw(e),a=C.intoRaw(i);return this.raw.linear_correction(this.params.dt,this.bodies.raw,t.handle,s,a,W),s.free(),a.free(),C.fromBuffer(W,r)}angularCorrection(t,e,i,r){let s=Ft.intoRaw(e),a=C.intoRaw(i);return this.raw.angular_correction(this.params.dt,this.bodies.raw,t.handle,s,a,W),s.free(),a.free(),C.fromBuffer(W,r)}},dc=class{constructor(t,e,i,r,s){this.raw=new Pa(t.handle),this.broadPhase=e,this.narrowPhase=i,this.bodies=r,this.colliders=s,this._chassis=t}free(){this.raw&&this.raw.free(),this.raw=void 0}updateVehicle(t,e,i,r){this.raw.update_vehicle(t,this.broadPhase.raw,this.narrowPhase.raw,this.bodies.raw,this.colliders.raw,e,i,this.colliders.castClosure(r))}currentVehicleSpeed(){return this.raw.current_vehicle_speed()}chassis(){return this._chassis}get indexUpAxis(){return this.raw.index_up_axis()}set indexUpAxis(t){this.raw.set_index_up_axis(t)}get indexForwardAxis(){return this.raw.index_forward_axis()}set setIndexForwardAxis(t){this.raw.set_index_forward_axis(t)}addWheel(t,e,i,r,s){let a=C.intoRaw(t),l=C.intoRaw(e),c=C.intoRaw(i);this.raw.add_wheel(a,l,c,r,s),a.free(),l.free(),c.free()}numWheels(){return this.raw.num_wheels()}wheelChassisConnectionPointCs(t,e){return this.raw.wheel_chassis_connection_point_cs(t,W)?C.fromBuffer(W,e):null}setWheelChassisConnectionPointCs(t,e){let i=C.intoRaw(e);this.raw.set_wheel_chassis_connection_point_cs(t,i),i.free()}wheelSuspensionRestLength(t){return this.raw.wheel_suspension_rest_length(t)}setWheelSuspensionRestLength(t,e){this.raw.set_wheel_suspension_rest_length(t,e)}wheelMaxSuspensionTravel(t){return this.raw.wheel_max_suspension_travel(t)}setWheelMaxSuspensionTravel(t,e){this.raw.set_wheel_max_suspension_travel(t,e)}wheelRadius(t){return this.raw.wheel_radius(t)}setWheelRadius(t,e){this.raw.set_wheel_radius(t,e)}wheelSuspensionStiffness(t){return this.raw.wheel_suspension_stiffness(t)}setWheelSuspensionStiffness(t,e){this.raw.set_wheel_suspension_stiffness(t,e)}wheelSuspensionCompression(t){return this.raw.wheel_suspension_compression(t)}setWheelSuspensionCompression(t,e){this.raw.set_wheel_suspension_compression(t,e)}wheelSuspensionRelaxation(t){return this.raw.wheel_suspension_relaxation(t)}setWheelSuspensionRelaxation(t,e){this.raw.set_wheel_suspension_relaxation(t,e)}wheelMaxSuspensionForce(t){return this.raw.wheel_max_suspension_force(t)}setWheelMaxSuspensionForce(t,e){this.raw.set_wheel_max_suspension_force(t,e)}wheelBrake(t){return this.raw.wheel_brake(t)}setWheelBrake(t,e){this.raw.set_wheel_brake(t,e)}wheelSteering(t){return this.raw.wheel_steering(t)}setWheelSteering(t,e){this.raw.set_wheel_steering(t,e)}wheelEngineForce(t){return this.raw.wheel_engine_force(t)}setWheelEngineForce(t,e){this.raw.set_wheel_engine_force(t,e)}wheelDirectionCs(t,e){return this.raw.wheel_direction_cs(t,W)?C.fromBuffer(W,e):null}setWheelDirectionCs(t,e){let i=C.intoRaw(e);this.raw.set_wheel_direction_cs(t,i),i.free()}wheelAxleCs(t,e){return this.raw.wheel_axle_cs(t,W)?C.fromBuffer(W,e):null}setWheelAxleCs(t,e){let i=C.intoRaw(e);this.raw.set_wheel_axle_cs(t,i),i.free()}wheelFrictionSlip(t){return this.raw.wheel_friction_slip(t)}setWheelFrictionSlip(t,e){this.raw.set_wheel_friction_slip(t,e)}wheelSideFrictionStiffness(t){return this.raw.wheel_side_friction_stiffness(t)}setWheelSideFrictionStiffness(t,e){this.raw.set_wheel_side_friction_stiffness(t,e)}wheelRotation(t){return this.raw.wheel_rotation(t)}wheelForwardImpulse(t){return this.raw.wheel_forward_impulse(t)}wheelSideImpulse(t){return this.raw.wheel_side_impulse(t)}wheelSuspensionForce(t){return this.raw.wheel_suspension_force(t)}wheelContactNormal(t,e){return this.raw.wheel_contact_normal_ws(t,W)?C.fromBuffer(W,e):null}wheelContactPoint(t,e){return this.raw.wheel_contact_point_ws(t,W)?C.fromBuffer(W,e):null}wheelSuspensionLength(t){return this.raw.wheel_suspension_length(t)}wheelHardPoint(t,e){return this.raw.wheel_hard_point_ws(t,W)?C.fromBuffer(W,e):null}wheelIsInContact(t){return this.raw.wheel_is_in_contact(t)}wheelGroundObject(t){return this.colliders.get(this.raw.wheel_ground_object(t))}},fc=class n{constructor(t,e,i,r,s,a,l,c,h,u,d,f,p,w){this.gravity=t,this.integrationParameters=new bc(e),this.islands=new Lc(i),this.broadPhase=new nc(r),this.narrowPhase=new rc(s),this.bodies=new ec(a),this.colliders=new mc(l),this.impulseJoints=new Rc(h),this.multibodyJoints=new Dc(u),this.softBodies=new Fc(c),this.ccdSolver=new Nc(d),this.physicsPipeline=new ac(f),this.serializationPipeline=new qa(p),this.debugRenderPipeline=new lc(w),this.characterControllers=new Set,this.pidControllers=new Set,this.vehicleControllers=new Set,this.impulseJoints.finalizeDeserialization(this.bodies),this.bodies.finalizeDeserialization(this.colliders),this.colliders.finalizeDeserialization(this.bodies),this.softBodies.finalizeDeserialization(this.bodies,this.colliders)}free(){this.integrationParameters.free(),this.islands.free(),this.broadPhase.free(),this.narrowPhase.free(),this.bodies.free(),this.colliders.free(),this.impulseJoints.free(),this.multibodyJoints.free(),this.softBodies.free(),this.ccdSolver.free(),this.physicsPipeline.free(),this.serializationPipeline.free(),this.debugRenderPipeline.free(),this.characterControllers.forEach((t=>t.free())),this.pidControllers.forEach((t=>t.free())),this.vehicleControllers.forEach((t=>t.free())),this.integrationParameters=void 0,this.islands=void 0,this.broadPhase=void 0,this.narrowPhase=void 0,this.bodies=void 0,this.colliders=void 0,this.ccdSolver=void 0,this.impulseJoints=void 0,this.multibodyJoints=void 0,this.softBodies=void 0,this.physicsPipeline=void 0,this.serializationPipeline=void 0,this.debugRenderPipeline=void 0,this.characterControllers=void 0,this.pidControllers=void 0,this.vehicleControllers=void 0}static fromRaw(t){return t?new n(C.fromRaw(t.takeGravity()),t.takeIntegrationParameters(),t.takeIslandManager(),t.takeBroadPhase(),t.takeNarrowPhase(),t.takeBodies(),t.takeColliders(),t.takeSoftBodies(),t.takeImpulseJoints(),t.takeMultibodyJoints()):null}takeSnapshot(){return this.serializationPipeline.serializeAll(this.gravity,this.integrationParameters,this.islands,this.broadPhase,this.narrowPhase,this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints)}static restoreSnapshot(t){return new qa().deserializeAll(t)}debugRender(t,e){return this.debugRenderPipeline.render(this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints,this.narrowPhase,t,e),new oc(this.debugRenderPipeline.vertices,this.debugRenderPipeline.colors)}step(t,e){this.physicsPipeline.step(this.gravity,this.integrationParameters,this.islands,this.broadPhase,this.narrowPhase,this.bodies,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints,this.ccdSolver,t,e),this.mapNewSoftBodies()}mapNewSoftBodies(){this.softBodies.mapNewSoftBodies(this.bodies,this.colliders),this.bodies.mapNewBodies(this.colliders),this.colliders.mapNewColliders(this.bodies),this.bodies.unmapRemovedBodies(),this.colliders.unmapRemovedColliders(),this.impulseJoints.unmapRemovedJoints(),this.multibodyJoints.unmapRemovedJoints()}propagateModifiedBodyPositionsToColliders(){this.bodies.raw.propagateModifiedBodyPositionsToColliders(this.colliders.raw)}get timestep(){return this.integrationParameters.dt}set timestep(t){this.integrationParameters.dt=t}get lengthUnit(){return this.integrationParameters.lengthUnit}set lengthUnit(t){this.integrationParameters.lengthUnit=t}get numSolverIterations(){return this.integrationParameters.numSolverIterations}set numSolverIterations(t){this.integrationParameters.numSolverIterations=t}get numInternalPgsIterations(){return this.integrationParameters.numInternalPgsIterations}set numInternalPgsIterations(t){this.integrationParameters.numInternalPgsIterations=t}get maxCcdSubsteps(){return this.integrationParameters.maxCcdSubsteps}set maxCcdSubsteps(t){this.integrationParameters.maxCcdSubsteps=t}createRigidBody(t){return this.bodies.createRigidBody(this.colliders,t)}createCharacterController(t){let e=new hc(t,this.integrationParameters,this.broadPhase,this.narrowPhase,this.bodies,this.colliders);return this.characterControllers.add(e),e}removeCharacterController(t){this.characterControllers.delete(t),t.free()}createPidController(t,e,i,r){let s=new uc(this.integrationParameters,this.bodies,t,e,i,r);return this.pidControllers.add(s),s}removePidController(t){this.pidControllers.delete(t),t.free()}createVehicleController(t){let e=new dc(t,this.broadPhase,this.narrowPhase,this.bodies,this.colliders);return this.vehicleControllers.add(e),e}removeVehicleController(t){this.vehicleControllers.delete(t),t.free()}createCollider(t,e){let i=e?e.handle:void 0;return this.colliders.createCollider(this.bodies,t,i)}createSoftBody(t){return this.softBodies.createSoftBody(this.bodies,this.colliders,t)}createDeformableCollider(t,e,i){return this.colliders.createDeformableCollider(this.bodies,this.softBodies,t,e,i.handle)}addSoftBodyCluster(t,e){return this.softBodies.addCluster(t.handle,e,this.bodies,this.colliders)}removeSoftBodyCluster(t,e){return this.softBodies.removeCluster(t.handle,e,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}tearSoftBody(t,e,i){return this.softBodies.tear(t.handle,e,i,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}cutSoftBody(t,e){return this.softBodies.cut(t.handle,e,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}wakeUpSoftBody(t,e){this.softBodies.wakeUp(t.handle,this.bodies,e)}createImpulseJoint(t,e,i,r){return this.impulseJoints.createJoint(this.bodies,t,e.handle,i.handle,r)}createMultibodyJoint(t,e,i,r){return this.multibodyJoints.createJoint(t,e.handle,i.handle,r)}getRigidBody(t){return this.bodies.get(t)}getCollider(t){return this.colliders.get(t)}getImpulseJoint(t){return this.impulseJoints.get(t)}getMultibodyJoint(t){return this.multibodyJoints.get(t)}getSoftBody(t){return this.softBodies.get(t)}removeRigidBody(t){this.bodies&&this.bodies.remove(t.handle,this.islands,this.colliders,this.softBodies,this.impulseJoints,this.multibodyJoints)}removeSoftBody(t){this.softBodies&&this.softBodies.remove(t.handle,this.islands,this.bodies,this.colliders,this.impulseJoints,this.multibodyJoints)}removeCollider(t,e){this.colliders&&this.colliders.remove(t.handle,this.islands,this.bodies,this.softBodies,e)}removeImpulseJoint(t,e){this.impulseJoints&&this.impulseJoints.remove(t.handle,e)}removeMultibodyJoint(t,e){this.impulseJoints&&this.multibodyJoints.remove(t.handle,e)}forEachCollider(t){this.colliders.forEach(t)}forEachRigidBody(t){this.bodies.forEach(t)}forEachActiveRigidBody(t){this.bodies.forEachActiveRigidBody(this.islands,t)}forEachSoftBody(t){this.softBodies.forEach(t)}castRay(t,e,i,r,s,a,l,c){return this.broadPhase.castRay(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,a?a.handle:null,l?l.handle:null,this.colliders.castClosure(c))}castRayAndGetNormal(t,e,i,r,s,a,l,c){return this.broadPhase.castRayAndGetNormal(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,a?a.handle:null,l?l.handle:null,this.colliders.castClosure(c))}intersectionsWithRay(t,e,i,r,s,a,l,c,h){this.broadPhase.intersectionsWithRay(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,a,l?l.handle:null,c?c.handle:null,this.colliders.castClosure(h))}intersectionWithShape(t,e,i,r,s,a,l,c){let h=this.broadPhase.intersectionWithShape(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,a?a.handle:null,l?l.handle:null,this.colliders.castClosure(c));return h!=null?this.colliders.get(h):null}projectPoint(t,e,i,r,s,a,l){return this.broadPhase.projectPoint(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s?s.handle:null,a?a.handle:null,this.colliders.castClosure(l))}projectPointAndGetFeature(t,e,i,r,s,a){return this.broadPhase.projectPointAndGetFeature(this.narrowPhase,this.bodies,this.colliders,t,e,i,r?r.handle:null,s?s.handle:null,this.colliders.castClosure(a))}intersectionsWithPoint(t,e,i,r,s,a,l){this.broadPhase.intersectionsWithPoint(this.narrowPhase,this.bodies,this.colliders,t,this.colliders.castClosure(e),i,r,s?s.handle:null,a?a.handle:null,this.colliders.castClosure(l))}castShape(t,e,i,r,s,a,l,c,h,u,d,f){return this.broadPhase.castShape(this.narrowPhase,this.bodies,this.colliders,t,e,i,r,s,a,l,c,h,u?u.handle:null,d?d.handle:null,this.colliders.castClosure(f))}intersectionsWithShape(t,e,i,r,s,a,l,c,h){this.broadPhase.intersectionsWithShape(this.narrowPhase,this.bodies,this.colliders,t,e,i,this.colliders.castClosure(r),s,a,l?l.handle:null,c?c.handle:null,this.colliders.castClosure(h))}collidersWithAabbIntersectingAabb(t,e,i){this.broadPhase.collidersWithAabbIntersectingAabb(this.narrowPhase,this.bodies,this.colliders,t,e,this.colliders.castClosure(i))}contactPairsWith(t,e){this.narrowPhase.contactPairsWith(t.handle,this.colliders.castClosure(e))}intersectionPairsWith(t,e){this.narrowPhase.intersectionPairsWith(t.handle,this.colliders.castClosure(e))}contactPair(t,e,i){this.narrowPhase.contactPair(t.handle,e.handle,this.bodies,i)}intersectionPair(t,e){return this.narrowPhase.intersectionPair(t.handle,e.handle)}set profilerEnabled(t){this.physicsPipeline.raw.set_profiler_enabled(t)}get profilerEnabled(){return this.physicsPipeline.raw.is_profiler_enabled()}timingStep(){return this.physicsPipeline.raw.timing_step()}timingCollisionDetection(){return this.physicsPipeline.raw.timing_collision_detection()}timingBroadPhase(){return this.physicsPipeline.raw.timing_broad_phase()}timingNarrowPhase(){return this.physicsPipeline.raw.timing_narrow_phase()}timingSolver(){return this.physicsPipeline.raw.timing_solver()}timingVelocityAssembly(){return this.physicsPipeline.raw.timing_velocity_assembly()}timingVelocityResolution(){return this.physicsPipeline.raw.timing_velocity_resolution()}timingVelocityUpdate(){return this.physicsPipeline.raw.timing_velocity_update()}timingVelocityWriteback(){return this.physicsPipeline.raw.timing_velocity_writeback()}timingCcd(){return this.physicsPipeline.raw.timing_ccd()}timingCcdToiComputation(){return this.physicsPipeline.raw.timing_ccd_toi_computation()}timingCcdBroadPhase(){return this.physicsPipeline.raw.timing_ccd_broad_phase()}timingCcdNarrowPhase(){return this.physicsPipeline.raw.timing_ccd_narrow_phase()}timingCcdSolver(){return this.physicsPipeline.raw.timing_ccd_solver()}timingIslandConstruction(){return this.physicsPipeline.raw.timing_island_construction()}timingUserChanges(){return this.physicsPipeline.raw.timing_user_changes()}};(function(n){n[n.NONE=0]="NONE",n[n.COLLISION_EVENTS=1]="COLLISION_EVENTS",n[n.CONTACT_FORCE_EVENTS=2]="CONTACT_FORCE_EVENTS"})(jl||(jl={}));var pc=class{free(){this.raw&&this.raw.free(),this.raw=void 0}collider1(){return this.raw.collider1()}collider2(){return this.raw.collider2()}totalForce(t){return this.raw.total_force(W),C.fromBuffer(W,t)}totalForceMagnitude(){return this.raw.total_force_magnitude()}maxForceDirection(t){return this.raw.max_force_direction(W),C.fromBuffer(W,t)}maxForceMagnitude(){return this.raw.max_force_magnitude()}},zu=class{constructor(t,e){this.raw=e||new Kr(t)}free(){this.raw&&this.raw.free(),this.raw=void 0}drainCollisionEvents(t){this.raw.drainCollisionEvents(t)}drainContactForceEvents(t){let e=new pc;this.raw.drainContactForceEvents((i=>{e.raw=i,t(e),e.free()}))}drainSoftBodyTearEvents(t){let e=new Ya;this.raw.drainSoftBodyTearEvents((i=>{e.raw=i,t(e),e.free()}))}clear(){this.raw.clear()}};(function(n){n[n.NONE=0]="NONE",n[n.FILTER_CONTACT_PAIRS=1]="FILTER_CONTACT_PAIRS",n[n.FILTER_INTERSECTION_PAIRS=2]="FILTER_INTERSECTION_PAIRS"})(Kl||(Kl={})),(function(n){n[n.EMPTY=0]="EMPTY",n[n.COMPUTE_IMPULSE=1]="COMPUTE_IMPULSE"})(Pu||(Pu={})),(function(n){n[n.EXCLUDE_FIXED=1]="EXCLUDE_FIXED",n[n.EXCLUDE_KINEMATIC=2]="EXCLUDE_KINEMATIC",n[n.EXCLUDE_DYNAMIC=4]="EXCLUDE_DYNAMIC",n[n.EXCLUDE_SENSORS=8]="EXCLUDE_SENSORS",n[n.EXCLUDE_SOLIDS=16]="EXCLUDE_SOLIDS",n[n.ONLY_DYNAMIC=3]="ONLY_DYNAMIC",n[n.ONLY_KINEMATIC=5]="ONLY_KINEMATIC",n[n.ONLY_FIXED=6]="ONLY_FIXED"})(Iu||(Iu={})),(function(n){n[n.DYNAMIC_DYNAMIC=1]="DYNAMIC_DYNAMIC",n[n.DYNAMIC_KINEMATIC=12]="DYNAMIC_KINEMATIC",n[n.DYNAMIC_FIXED=2]="DYNAMIC_FIXED",n[n.KINEMATIC_KINEMATIC=52224]="KINEMATIC_KINEMATIC",n[n.KINEMATIC_FIXED=8704]="KINEMATIC_FIXED",n[n.FIXED_FIXED=32]="FIXED_FIXED",n[n.DEFAULT=15]="DEFAULT",n[n.ALL=60943]="ALL"})($l||($l={}));var or=class{constructor(t,e,i,r){this.colliderSet=t,this.handle=e,this._parent=i,this._shape=r}finalizeDeserialization(t){this.handle!=null&&(this._parent=t.get(this.colliderSet.raw.coParent(this.handle)))}ensureShapeIsCached(){this._shape||(this._shape=ve.fromRaw(this.colliderSet.raw,this.handle))}get shape(){return this.ensureShapeIsCached(),this._shape}clearShapeCache(){this._shape=null}isValid(){return this.colliderSet.raw.contains(this.handle)}translation(t){return this.colliderSet.raw.coTranslation(this.handle,W),C.fromBuffer(W,t)}translationWrtParent(t){return this.colliderSet.raw.coTranslationWrtParent(this.handle,W)?C.fromBuffer(W,t):null}rotation(t){return this.colliderSet.raw.coRotation(this.handle,W),Ft.fromBuffer(W,t)}rotationWrtParent(t){return this.colliderSet.raw.coRotationWrtParent(this.handle,W)?Ft.fromBuffer(W,t):null}isSensor(){return this.colliderSet.raw.coIsSensor(this.handle)}setSensor(t){this.colliderSet.raw.coSetSensor(this.handle,t)}setShape(t){let e=t.intoRaw();this.colliderSet.raw.coSetShape(this.handle,e),e.free(),this._shape=t}setEnabled(t){this.colliderSet.raw.coSetEnabled(this.handle,t)}isEnabled(){return this.colliderSet.raw.coIsEnabled(this.handle)}setRestitution(t){this.colliderSet.raw.coSetRestitution(this.handle,t)}setFriction(t){this.colliderSet.raw.coSetFriction(this.handle,t)}frictionCombineRule(){return this.colliderSet.raw.coFrictionCombineRule(this.handle)}setFrictionCombineRule(t){this.colliderSet.raw.coSetFrictionCombineRule(this.handle,t)}restitutionCombineRule(){return this.colliderSet.raw.coRestitutionCombineRule(this.handle)}setRestitutionCombineRule(t){this.colliderSet.raw.coSetRestitutionCombineRule(this.handle,t)}setCollisionGroups(t){this.colliderSet.raw.coSetCollisionGroups(this.handle,t)}setSolverGroups(t){this.colliderSet.raw.coSetSolverGroups(this.handle,t)}contactSkin(){return this.colliderSet.raw.coContactSkin(this.handle)}setContactSkin(t){return this.colliderSet.raw.coSetContactSkin(this.handle,t)}activeHooks(){return this.colliderSet.raw.coActiveHooks(this.handle)}setActiveHooks(t){this.colliderSet.raw.coSetActiveHooks(this.handle,t)}activeEvents(){return this.colliderSet.raw.coActiveEvents(this.handle)}setActiveEvents(t){this.colliderSet.raw.coSetActiveEvents(this.handle,t)}activeCollisionTypes(){return this.colliderSet.raw.coActiveCollisionTypes(this.handle)}setContactForceEventThreshold(t){return this.colliderSet.raw.coSetContactForceEventThreshold(this.handle,t)}contactForceEventThreshold(){return this.colliderSet.raw.coContactForceEventThreshold(this.handle)}setActiveCollisionTypes(t){this.colliderSet.raw.coSetActiveCollisionTypes(this.handle,t)}setDensity(t){this.colliderSet.raw.coSetDensity(this.handle,t)}setMass(t){this.colliderSet.raw.coSetMass(this.handle,t)}setMassProperties(t,e,i,r){let s=C.intoRaw(e),a=C.intoRaw(i),l=Ft.intoRaw(r);this.colliderSet.raw.coSetMassProperties(this.handle,t,s,a,l),s.free(),a.free(),l.free()}setTranslation(t){this.colliderSet.raw.coSetTranslation(this.handle,t.x,t.y,t.z)}setTranslationWrtParent(t){this.colliderSet.raw.coSetTranslationWrtParent(this.handle,t.x,t.y,t.z)}setRotation(t){this.colliderSet.raw.coSetRotation(this.handle,t.x,t.y,t.z,t.w)}setRotationWrtParent(t){this.colliderSet.raw.coSetRotationWrtParent(this.handle,t.x,t.y,t.z,t.w)}shapeType(){return this.colliderSet.raw.coShapeType(this.handle)}halfExtents(t){return this.colliderSet.raw.coHalfExtents(this.handle,W)?C.fromBuffer(W,t):null}setHalfExtents(t){let e=C.intoRaw(t);this.colliderSet.raw.coSetHalfExtents(this.handle,e)}radius(){return this.colliderSet.raw.coRadius(this.handle)}setRadius(t){this.colliderSet.raw.coSetRadius(this.handle,t)}roundRadius(){return this.colliderSet.raw.coRoundRadius(this.handle)}setRoundRadius(t){this.colliderSet.raw.coSetRoundRadius(this.handle,t)}halfHeight(){return this.colliderSet.raw.coHalfHeight(this.handle)}setHalfHeight(t){this.colliderSet.raw.coSetHalfHeight(this.handle,t)}setVoxel(t,e,i,r){this.colliderSet.raw.coSetVoxel(this.handle,t,e,i,r),this._shape=null}propagateVoxelChange(t,e,i,r,s,a,l){this.colliderSet.raw.coPropagateVoxelChange(this.handle,t.handle,e,i,r,s,a,l),this._shape=null}combineVoxelStates(t,e,i,r){this.colliderSet.raw.coCombineVoxelStates(this.handle,t.handle,e,i,r),this._shape=null}vertices(){return this.colliderSet.raw.coVertices(this.handle)}indices(){return this.colliderSet.raw.coIndices(this.handle)}heightfieldHeights(){return this.colliderSet.raw.coHeightfieldHeights(this.handle)}heightfieldScale(t){return this.colliderSet.raw.coHeightfieldScale(this.handle,W)?C.fromBuffer(W,t):null}heightfieldNRows(){return this.colliderSet.raw.coHeightfieldNRows(this.handle)}heightfieldNCols(){return this.colliderSet.raw.coHeightfieldNCols(this.handle)}parent(){return this._parent}softBody(){let t=this.colliderSet.raw.coSoftBody(this.handle);return t===void 0?null:t}isDeformable(){return this.colliderSet.raw.coIsDeformable(this.handle)}friction(){return this.colliderSet.raw.coFriction(this.handle)}restitution(){return this.colliderSet.raw.coRestitution(this.handle)}density(){return this.colliderSet.raw.coDensity(this.handle)}mass(){return this.colliderSet.raw.coMass(this.handle)}volume(){return this.colliderSet.raw.coVolume(this.handle)}collisionGroups(){return this.colliderSet.raw.coCollisionGroups(this.handle)}solverGroups(){return this.colliderSet.raw.coSolverGroups(this.handle)}containsPoint(t){let e=C.intoRaw(t),i=this.colliderSet.raw.coContainsPoint(this.handle,e);return e.free(),i}projectPoint(t,e,i){let r=C.intoRaw(t),s=Va.fromBuffer(this.colliderSet.raw.coProjectPoint(this.handle,r,e),i);return r.free(),s}intersectsRay(t,e){let i=C.intoRaw(t.origin),r=C.intoRaw(t.dir),s=this.colliderSet.raw.coIntersectsRay(this.handle,i,r,e);return i.free(),r.free(),s}castShape(t,e,i,r,s,a,l,c,h){let u=C.intoRaw(t),d=C.intoRaw(i),f=Ft.intoRaw(r),p=C.intoRaw(s),w=e.intoRaw(),y=this.colliderSet.raw.coCastShape(this.handle,u,w,d,f,p,a,l,c),_=null;return y&&(y.getComponents(W),_=ss.fromBuffer(null,W,h),y.free()),u.free(),d.free(),f.free(),p.free(),w.free(),_}castCollider(t,e,i,r,s,a,l){let c=C.intoRaw(t),h=C.intoRaw(i),u=this.colliderSet.raw.coCastCollider(this.handle,c,e.handle,h,r,s,a),d=null;if(u){let f=u.colliderHandle();u.getComponents(W),d=Wa.fromBuffer(this.colliderSet.get(f),W,l),u.free()}return c.free(),h.free(),d}intersectsShape(t,e,i){let r=C.intoRaw(e),s=Ft.intoRaw(i),a=t.intoRaw(),l=this.colliderSet.raw.coIntersectsShape(this.handle,a,r,s);return r.free(),s.free(),a.free(),l}contactShape(t,e,i,r,s){let a=C.intoRaw(e),l=Ft.intoRaw(i),c=t.intoRaw(),h=as.fromBuffer(this.colliderSet.raw.coContactShape(this.handle,c,a,l,r),s);return a.free(),l.free(),c.free(),h}contactCollider(t,e,i){return as.fromBuffer(this.colliderSet.raw.coContactCollider(this.handle,t.handle,e),i)}castRay(t,e,i){let r=C.intoRaw(t.origin),s=C.intoRaw(t.dir),a=this.colliderSet.raw.coCastRay(this.handle,r,s,e,i);return r.free(),s.free(),a}castRayAndGetNormal(t,e,i,r){let s=C.intoRaw(t.origin),a=C.intoRaw(t.dir),l=ka.fromBuffer(this.colliderSet.raw.coCastRayAndGetNormal(this.handle,s,a,e,i),r);return s.free(),a.free(),l}};(function(n){n[n.Density=0]="Density",n[n.Mass=1]="Mass",n[n.MassProps=2]="MassProps"})(ar||(ar={}));var _c=class n{constructor(t){this.enabled=!0,this.shape=t,this.massPropsMode=ar.Density,this.density=1,this.friction=.5,this.restitution=0,this.rotation=Ft.identity(),this.translation=C.zeros(),this.isSensor=!1,this.collisionGroups=4294967295,this.solverGroups=4294967295,this.frictionCombineRule=za.Average,this.restitutionCombineRule=za.Average,this.activeCollisionTypes=$l.DEFAULT,this.activeEvents=jl.NONE,this.activeHooks=Kl.NONE,this.mass=0,this.centerOfMass=C.zeros(),this.contactForceEventThreshold=0,this.contactSkin=0,this.principalAngularInertia=C.zeros(),this.angularInertiaLocalFrame=Ft.identity()}static ball(t){let e=new os(t);return new n(e)}static capsule(t,e){let i=new hs(t,e);return new n(i)}static segment(t,e){let i=new us(t,e);return new n(i)}static triangle(t,e,i){let r=new ds(t,e,i);return new n(r)}static roundTriangle(t,e,i,r){let s=new fs(t,e,i,r);return new n(s)}static polyline(t,e,i){let r=new ps(t,e,i);return new n(r)}static voxels(t,e){let i=new _s(t,e);return new n(i)}static trimesh(t,e,i){let r=new gs(t,e,i);return new n(r)}static cuboid(t,e,i){let r=new ls(t,e,i);return new n(r)}static roundCuboid(t,e,i,r){let s=new cs(t,e,i,r);return new n(s)}static heightfield(t,e,i,r,s){let a=new ws(t,e,i,r,s);return new n(a)}static cylinder(t,e){let i=new bs(t,e);return new n(i)}static roundCylinder(t,e,i){let r=new ys(t,e,i);return new n(r)}static cone(t,e){let i=new vs(t,e);return new n(i)}static roundCone(t,e,i){let r=new xs(t,e,i);return new n(r)}static convexHull(t){let e=new dr(t,null);return new n(e)}static convexMesh(t,e){let i=new dr(t,e);return new n(i)}static roundConvexHull(t,e){let i=new fr(t,null,e);return new n(i)}static roundConvexMesh(t,e,i){let r=new fr(t,e,i);return new n(r)}static compound(t,e,i,r){let s=new ms(t,e,i,r);return new n(s)}static convexDecomposition(t,e,i,r){let s,a=r??0;if(i){let c=new ns;i.alpha!==void 0&&(c.alpha=i.alpha),i.beta!==void 0&&(c.beta=i.beta),i.concavity!==void 0&&(c.concavity=i.concavity),i.planeDownsampling!==void 0&&(c.plane_downsampling=i.planeDownsampling),i.convexHullDownsampling!==void 0&&(c.convex_hull_downsampling=i.convexHullDownsampling),i.maxConvexHulls!==void 0&&(c.max_convex_hulls=i.maxConvexHulls),i.resolution!==void 0&&(c.resolution=i.resolution),i.convexHullApproximation!==void 0&&(c.convex_hull_approximation=i.convexHullApproximation),s=te.convexDecompositionWithParams(t,e,c,a),c.free()}else s=te.convexDecomposition(t,e,a);if(!s)return null;let l=ve.fromRawShape(s);return new n(l)}setTranslation(t,e,i){if(typeof t!="number"||typeof e!="number"||typeof i!="number")throw TypeError("The translation components must be numbers.");return this.translation={x:t,y:e,z:i},this}setRotation(t){return Ft.copy(this.rotation,t),this}setSensor(t){return this.isSensor=t,this}setEnabled(t){return this.enabled=t,this}setContactSkin(t){return this.contactSkin=t,this}setDensity(t){return this.massPropsMode=ar.Density,this.density=t,this}setMass(t){return this.massPropsMode=ar.Mass,this.mass=t,this}setMassProperties(t,e,i,r){return this.massPropsMode=ar.MassProps,this.mass=t,C.copy(this.centerOfMass,e),C.copy(this.principalAngularInertia,i),Ft.copy(this.angularInertiaLocalFrame,r),this}setRestitution(t){return this.restitution=t,this}setFriction(t){return this.friction=t,this}setFrictionCombineRule(t){return this.frictionCombineRule=t,this}setRestitutionCombineRule(t){return this.restitutionCombineRule=t,this}setCollisionGroups(t){return this.collisionGroups=t,this}setSolverGroups(t){return this.solverGroups=t,this}setActiveHooks(t){return this.activeHooks=t,this}setActiveEvents(t){return this.activeEvents=t,this}setActiveCollisionTypes(t){return this.activeCollisionTypes=t,this}setContactForceEventThreshold(t){return this.contactForceEventThreshold=t,this}},mc=class{constructor(t){this.raw=t||new ce,this.map=new ur,t&&t.forEachColliderHandle((e=>{this.map.set(e,new or(this,e,null))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}castClosure(t){return e=>t?t(this.get(e)):void 0}finalizeDeserialization(t){this.map.forEach((e=>e.finalizeDeserialization(t)))}createCollider(t,e,i){let r=i!=null&&i!=null;if(r&&isNaN(i))throw Error("Cannot create a collider with a parent rigid-body handle that is not a number.");let s=e.shape.intoRaw(),a=C.intoRaw(e.translation),l=Ft.intoRaw(e.rotation),c=C.intoRaw(e.centerOfMass),h=C.intoRaw(e.principalAngularInertia),u=Ft.intoRaw(e.angularInertiaLocalFrame),d=this.raw.createCollider(e.enabled,s,a,l,e.massPropsMode,e.mass,c,h,u,e.density,e.friction,e.restitution,e.frictionCombineRule,e.restitutionCombineRule,e.isSensor,e.collisionGroups,e.solverGroups,e.activeCollisionTypes,e.activeHooks,e.activeEvents,e.contactForceEventThreshold,e.contactSkin,r,r?i:0,t.raw);s.free(),a.free(),l.free(),c.free(),h.free(),u.free();let f=r?t.get(i):null,p=new or(this,d,f,e.shape);return this.map.set(d,p),p}createDeformableCollider(t,e,i,r,s){let a=i.shape.intoRaw(),l=C.intoRaw(i.translation),c=Ft.intoRaw(i.rotation),h=C.intoRaw(i.centerOfMass),u=C.intoRaw(i.principalAngularInertia),d=Ft.intoRaw(i.angularInertiaLocalFrame),f=this.raw.createDeformableCollider(i.enabled,a,l,c,i.massPropsMode,i.mass,h,u,d,i.density,i.friction,i.restitution,i.frictionCombineRule,i.restitutionCombineRule,i.isSensor,i.collisionGroups,i.solverGroups,i.activeCollisionTypes,i.activeHooks,i.activeEvents,i.contactForceEventThreshold,i.contactSkin,r.rawMode(),r.particles,r.eps,r.selfContacts,s,t.raw,e.raw);if(a.free(),l.free(),c.free(),h.free(),u.free(),d.free(),f===void 0)return null;let p=t.get(s),w=new or(this,f,p,i.shape);return this.map.set(f,w),w}mapNewColliders(t){this.raw.forEachColliderHandle((e=>{if(!this.map.get(e)){let i=this.raw.coParent(e),r=i===void 0?null:t.get(i);this.map.set(e,new or(this,e,r))}}))}unmapRemovedColliders(){for(let t of this.map.getAll())this.raw.contains(t.handle)||this.map.delete(t.handle)}remove(t,e,i,r,s){this.raw.remove(t,e.raw,i.raw,r.raw,s),this.unmap(t)}unmap(t){this.map.delete(t)}get(t){return this.map.get(t)}len(){return this.map.len()}contains(t){return this.get(t)!=null}forEach(t){this.map.forEach(t)}getAll(){return this.map.getAll()}};(function(n){n[n.Volume=0]="Volume",n[n.Corotational=1]="Corotational",n[n.NeoHookean=2]="NeoHookean"})(Ql||(Ql={})),(function(n){n[n.Both=0]="Both",n[n.Compression=1]="Compression",n[n.Tension=2]="Tension"})(Du||(Du={})),(function(n){n[n.Constraints=0]="Constraints",n[n.Fem=1]="Fem"})(tc||(tc={})),(function(n){n[n.Keep=0]="Keep",n[n.StandDown=1]="StandDown",n[n.AlongNormal=2]="AlongNormal"})(Nu||(Nu={}));var gc=class n{constructor(){n.copyFromRaw(this,new On,!0)}static fromRaw(t){let e=new n;return n.copyFromRaw(e,t,!0),e}static copyFromRaw(t,e,i){t.authoredVelocityMargin=e.authoredVelocityMargin,t.edgeSpeculation=e.edgeSpeculation,t.invertedCellDetection=e.invertedCellDetection,t.selfCrossingDetection=e.selfCrossingDetection,t.detectionMotionGating=e.detectionMotionGating,t.crossBodyDetection=e.crossBodyDetection,t.selfStandDown=e.selfStandDown,t.crossBodyExpelGate=e.crossBodyExpelGate,t.edgeStandDown=e.edgeStandDown,t.crossingRepulsion=e.crossingRepulsion,t.crossingRepulsionGuide=e.crossingRepulsionGuide,t.crossingRepulsionSelfGuide=e.crossingRepulsionSelfGuide,t.overlapConstraints=e.overlapConstraints,t.overlapRigid=e.overlapRigid,t.overlapSkipSelfTangled=e.overlapSkipSelfTangled,t.overlapEdgeStandDown=e.overlapEdgeStandDown,t.overlapSkinVolume=e.overlapSkinVolume,t.overlapSelfRegions=e.overlapSelfRegions,t.overlapNormalPush=e.overlapNormalPush,t.overlapMultiVolume=e.overlapMultiVolume,t.recoveryPace=e.recoveryPace,t.overlapConstraintPace=e.overlapConstraintPace,t.overlapKeptDepth=e.overlapKeptDepth,t.overlapProgressMargin=e.overlapProgressMargin,t.overlapSplit=e.overlapSplit,t.overlapPatience=e.overlapPatience,t.overlapPatchConstraints=e.overlapPatchConstraints,i&&e.free()}intoRaw(){let t=new On;return t.authoredVelocityMargin=this.authoredVelocityMargin,t.edgeSpeculation=this.edgeSpeculation,t.invertedCellDetection=this.invertedCellDetection,t.selfCrossingDetection=this.selfCrossingDetection,t.detectionMotionGating=this.detectionMotionGating,t.crossBodyDetection=this.crossBodyDetection,t.selfStandDown=this.selfStandDown,t.crossBodyExpelGate=this.crossBodyExpelGate,t.edgeStandDown=this.edgeStandDown,t.crossingRepulsion=this.crossingRepulsion,t.crossingRepulsionGuide=this.crossingRepulsionGuide,t.crossingRepulsionSelfGuide=this.crossingRepulsionSelfGuide,t.overlapConstraints=this.overlapConstraints,t.overlapRigid=this.overlapRigid,t.overlapSkipSelfTangled=this.overlapSkipSelfTangled,t.overlapEdgeStandDown=this.overlapEdgeStandDown,t.overlapSkinVolume=this.overlapSkinVolume,t.overlapSelfRegions=this.overlapSelfRegions,t.overlapNormalPush=this.overlapNormalPush,t.overlapMultiVolume=this.overlapMultiVolume,t.recoveryPace=this.recoveryPace,t.overlapConstraintPace=this.overlapConstraintPace,t.overlapKeptDepth=this.overlapKeptDepth,t.overlapProgressMargin=this.overlapProgressMargin,t.overlapSplit=this.overlapSplit,t.overlapPatience=this.overlapPatience,t.overlapPatchConstraints=this.overlapPatchConstraints,t}};(function(n){n[n.Direct=0]="Direct",n[n.DirectByPosition=1]="DirectByPosition",n[n.Skinned=2]="Skinned"})(qr||(qr={}));var ku=class n{constructor(t){this.mode=t,this.particles=new Uint32Array(0),this.eps=0,this.selfContacts=!1}static direct(t){let e=new n(qr.Direct);return e.particles=Uint32Array.from(t),e}static directByPosition(t){let e=new n(qr.DirectByPosition);return e.eps=t,e}static skinned(){return new n(qr.Skinned)}setSelfContacts(t){return this.selfContacts=t,this}rawMode(){return this.mode}},wc=class n{constructor(){n.copyFromRaw(this,new Gi,!0)}static uniform(t,e){let i=new n,r=Gi.uniform(t,e);return n.copyFromRaw(i,r,!0),i}static fromRaw(t){let e=new n;return n.copyFromRaw(e,t,!0),e}static copyFromRaw(t,e,i){var r,s,a;t.edgeSoftness={naturalFrequency:e.edgeFrequency,dampingRatio:e.edgeDampingRatio},t.bendSoftness={naturalFrequency:e.bendFrequency,dampingRatio:e.bendDampingRatio},t.volumeSoftness={naturalFrequency:e.volumeFrequency,dampingRatio:e.volumeDampingRatio},t.shapeMatchingSoftness={naturalFrequency:e.shapeMatchingFrequency,dampingRatio:e.shapeMatchingDampingRatio},t.youngModulus=e.youngModulus,t.poissonRatio=e.poissonRatio,t.elasticDampingRatio=e.elasticDampingRatio,t.plasticYield=e.plasticYield,t.plasticCreep=e.plasticCreep,t.plasticMax=e.plasticMax,t.deformationDamping=e.deformationDamping,t.edgePlasticYield=e.edgePlasticYield,t.edgePlasticCreep=e.edgePlasticCreep,t.edgePlasticMax=e.edgePlasticMax,t.edgePlasticFlow=e.edgePlasticFlow,t.tearStrain=(r=e.tearStrain)!==null&&r!==void 0?r:null,t.tearForce=(s=e.tearForce)!==null&&s!==void 0?s:null,t.tearSmoothing=e.tearSmoothing,t.interiorStrength=e.interiorStrength,t.maxTearsPerStep=e.maxTearsPerStep,t.minPiece=(a=e.minPiece)!==null&&a!==void 0?a:null,i&&e.free()}intoRaw(){var t,e,i;let r=new Gi;return r.edgeFrequency=this.edgeSoftness.naturalFrequency,r.edgeDampingRatio=this.edgeSoftness.dampingRatio,r.bendFrequency=this.bendSoftness.naturalFrequency,r.bendDampingRatio=this.bendSoftness.dampingRatio,r.volumeFrequency=this.volumeSoftness.naturalFrequency,r.volumeDampingRatio=this.volumeSoftness.dampingRatio,r.shapeMatchingFrequency=this.shapeMatchingSoftness.naturalFrequency,r.shapeMatchingDampingRatio=this.shapeMatchingSoftness.dampingRatio,r.youngModulus=this.youngModulus,r.poissonRatio=this.poissonRatio,r.elasticDampingRatio=this.elasticDampingRatio,r.plasticYield=this.plasticYield,r.plasticCreep=this.plasticCreep,r.plasticMax=this.plasticMax,r.deformationDamping=this.deformationDamping,r.edgePlasticYield=this.edgePlasticYield,r.edgePlasticCreep=this.edgePlasticCreep,r.edgePlasticMax=this.edgePlasticMax,r.edgePlasticFlow=this.edgePlasticFlow,r.tearStrain=(t=this.tearStrain)!==null&&t!==void 0?t:void 0,r.tearForce=(e=this.tearForce)!==null&&e!==void 0?e:void 0,r.tearSmoothing=this.tearSmoothing,r.interiorStrength=this.interiorStrength,r.maxTearsPerStep=this.maxTearsPerStep,r.minPiece=(i=this.minPiece)!==null&&i!==void 0?i:void 0,r}},Jr=class{constructor(t,e,i,r){this.rawSet=t,this.bodies=e,this.colliders=i,this.handle=r}finalizeDeserialization(t,e){this.bodies=t,this.colliders=e}isValid(){return this.rawSet.contains(this.handle)}topologyVersion(){return this.rawSet.sbTopologyVersion(this.handle)}numParticles(){return this.rawSet.sbNumParticles(this.handle)}particlePosition(t,e){return this.rawSet.sbParticlePosition(this.handle,t,W),C.fromBuffer(W,e)}particlePositions(){return this.rawSet.sbParticlePositions(this.handle)}particleVelocity(t,e){return this.rawSet.sbParticleVelocity(this.handle,t,W),C.fromBuffer(W,e)}particleVelocities(){return this.rawSet.sbParticleVelocities(this.handle)}particleRestPosition(t,e){return this.rawSet.sbParticleRestPosition(this.handle,t,W),C.fromBuffer(W,e)}particleMass(t){return this.rawSet.sbParticleMass(this.handle,t)}isParticlePinned(t){return this.rawSet.sbIsParticlePinned(this.handle,t)}isParticleOnSurface(t){return this.rawSet.sbIsParticleOnSurface(this.handle,t)}isParticleDamaged(t){return this.rawSet.sbIsParticleDamaged(this.handle,t)}setParticlePosition(t,e){let i=C.intoRaw(e);this.rawSet.sbSetParticlePosition(this.handle,t,i),i.free()}setParticleVelocity(t,e){let i=C.intoRaw(e);this.rawSet.sbSetParticleVelocity(this.handle,t,i),i.free()}setParticleKinematicTarget(t,e){let i=C.intoRaw(e);this.rawSet.sbSetParticleKinematicTarget(this.handle,t,i),i.free()}setParticlePinned(t,e){this.rawSet.sbSetParticlePinned(this.handle,t,e)}attachParticle(t,e){this.rawSet.sbAttachParticle(this.handle,t,e.handle,this.bodies.raw)}detachParticle(t){return this.rawSet.sbDetachParticle(this.handle,t)}numAttachments(){return this.rawSet.sbNumAttachments(this.handle)}attachmentParticle(t){return this.rawSet.sbAttachmentParticle(this.handle,t)}attachmentBody(t){return this.bodies.get(this.rawSet.sbAttachmentBody(this.handle,t))}numEdges(){return this.rawSet.sbNumEdges(this.handle)}edges(){return this.rawSet.sbEdges(this.handle)}edgeRestLength(t){return this.rawSet.sbEdgeRestLength(this.handle,t)}isEdgeBend(t){return this.rawSet.sbEdgeIsBend(this.handle,t)}edgeImpulse(t){return this.rawSet.sbEdgeImpulse(this.handle,t)}edgeStress(t){return this.rawSet.sbEdgeStress(this.handle,t)}edgePlasticStrain(t){return this.rawSet.sbEdgePlasticStrain(this.handle,t)}edgeTearResistance(t){return this.rawSet.sbEdgeTearResistance(this.handle,t)}numCells(){return this.rawSet.sbNumCells(this.handle)}cells(){return this.rawSet.sbCells(this.handle)}cellRestVolume(t){return this.rawSet.sbCellRestVolume(this.handle,t)}cellStress(t){return this.rawSet.sbCellStress(this.handle,t)}cellStiffnessScale(t){return this.rawSet.sbCellStiffnessScale(this.handle,t)}cellTearResistance(t){return this.rawSet.sbCellTearResistance(this.handle,t)}numDihedrals(){return this.rawSet.sbNumDihedrals(this.handle)}dihedrals(){return this.rawSet.sbDihedrals(this.handle)}dihedralRestAngle(t){return this.rawSet.sbDihedralRestAngle(this.handle,t)}boundary(){return this.rawSet.sbBoundary(this.handle)}material(){return wc.fromRaw(this.rawSet.sbMaterial(this.handle))}setMaterial(t){let e=t.intoRaw();this.rawSet.sbSetMaterial(this.handle,e),e.free()}cellModel(){return this.rawSet.sbCellModel(this.handle)}solver(){return this.rawSet.sbSolver(this.handle)}setSolver(t){this.rawSet.sbSetSolver(this.handle,t)}volumePreservationEnabled(){return this.rawSet.sbVolumePreservationEnabled(this.handle)}enableVolumePreservation(t){this.rawSet.sbEnableVolumePreservation(this.handle,t)}restVolume(){return this.rawSet.sbRestVolume(this.handle)}volume(){return this.rawSet.sbVolume(this.handle)}volumeFactor(){return this.rawSet.sbVolumeFactor(this.handle)}setVolumeFactor(t){this.rawSet.sbSetVolumeFactor(this.handle,t)}particleRadius(){return this.rawSet.sbParticleRadius(this.handle)}resetPlasticity(){this.rawSet.sbResetPlasticity(this.handle)}rootBody(){return this.bodies.get(this.rawSet.sbRootBody(this.handle))}origin(){let t=this.rawSet.sbOrigin(this.handle);return t===void 0?null:t}pieces(){return Array.from(this.rawSet.sbPieces(this.handle))}centerOfMass(t){return this.rawSet.sbCenterOfMass(this.handle,W),C.fromBuffer(W,t)}mass(){return this.rawSet.sbMass(this.handle)}isSleeping(){return this.rawSet.sbIsSleeping(this.handle)}wakeUp(){this.rawSet.sbWakeUp(this.handle)}isEnabled(){return this.rawSet.sbIsEnabled(this.handle)}setEnabled(t){this.rawSet.sbSetEnabled(this.handle,t)}setAdditionalPgsIterations(t){this.rawSet.sbSetAdditionalPgsIterations(this.handle,t)}linearDamping(){return this.rawSet.sbLinearDamping(this.handle)}gravityScale(){return this.rawSet.sbGravityScale(this.handle)}addForce(t,e){let i=C.intoRaw(t);this.rawSet.sbAddForce(this.handle,i,e),i.free()}addParticleForce(t,e,i){let r=C.intoRaw(e);this.rawSet.sbAddParticleForce(this.handle,t,r,i),r.free()}resetForces(t){this.rawSet.sbResetForces(this.handle,t)}applyImpulse(t,e){let i=C.intoRaw(t);this.rawSet.sbApplyImpulse(this.handle,i,e),i.free()}applyParticleImpulse(t,e,i){let r=C.intoRaw(e);this.rawSet.sbApplyParticleImpulse(this.handle,t,r,i),r.free()}applyImpulseAtPoint(t,e,i,r){let s=C.intoRaw(t),a=C.intoRaw(e);this.rawSet.sbApplyImpulseAtPoint(this.handle,s,a,i,r),s.free(),a.free()}applyRadialImpulse(t,e,i,r){let s=C.intoRaw(t);this.rawSet.sbApplyRadialImpulse(this.handle,s,e,i,r),s.free()}tearEdge(t){this.rawSet.sbTearEdge(this.handle,t)}tearCell(t){this.rawSet.sbTearCell(this.handle,t)}hasPendingTears(){return this.rawSet.sbHasPendingTears(this.handle)}numClusters(){return this.rawSet.sbNumClusters(this.handle)}isClusterLive(t){return this.rawSet.sbIsClusterLive(this.handle,t)}clusterProxy(t){let e=this.rawSet.sbClusterProxy(this.handle,t);return e===void 0?null:this.bodies.get(e)}clusterParticles(t){return this.rawSet.sbClusterParticles(this.handle,t)}clusterShapeMatchingEnabled(t){return this.rawSet.sbClusterShapeMatchingEnabled(this.handle,t)}enableClusterShapeMatching(t,e){this.rawSet.sbEnableClusterShapeMatching(this.handle,t,e)}setClusterStiffnessScale(t,e){this.rawSet.sbSetClusterStiffnessScale(this.handle,t,e)}setClusterEdgeSoftness(t,e){this.rawSet.sbSetClusterEdgeSoftness(this.handle,t,e?e.naturalFrequency:void 0,e?e.dampingRatio:void 0)}setClusterTearResistance(t,e){this.rawSet.sbSetClusterTearResistance(this.handle,t,e)}setClusterPinned(t,e){this.rawSet.sbSetClusterPinned(this.handle,t,e)}setClusterKinematicTarget(t,e,i){let r=C.intoRaw(e),s=Ft.intoRaw(i);this.rawSet.sbSetClusterKinematicTarget(this.handle,t,r,s),r.free(),s.free()}numMeshes(){return this.rawSet.sbNumMeshes(this.handle)}meshCluster(t){let e=this.rawSet.sbMeshCluster(this.handle,t);return e===void 0?null:e}meshCollider(t){let e=this.rawSet.sbMeshCollider(this.handle,t);return e===void 0?null:this.colliders.get(e)}isMeshSkinned(t){return this.rawSet.sbMeshIsSkinned(this.handle,t)}meshCollisionEnabled(t){return this.rawSet.sbMeshCollisionEnabled(this.handle,t)}isMeshOriented(t){return this.rawSet.sbMeshIsOriented(this.handle,t)}meshVertices(t){return this.rawSet.sbMeshVertices(this.handle,t)}meshIndices(t){return this.rawSet.sbMeshIndices(this.handle,t)}meshOfCollider(t){let e=this.rawSet.sbMeshOfCollider(this.handle,t.handle);return e===void 0?null:e}},Gu=class n{constructor(t){let e=t?Float32Array.from(t):new Float32Array(0);this.generator=()=>new di(e),this.setters=[],this.material=null,this.softness=null,this.particleMass=1,this.mass=null,this.masses=null,this.pinnedParticles=new Uint32Array(0),this.cellModel=Ql.Volume,this.solver=tc.Constraints,this.volumePreservation=null,this.volumeFactor=1,this.shapeMatching=null,this.selfContacts=!1,this.oriented=null,this.particleRadius=null,this.surfaceCollider=_c.ball(.05),this.skinCollision=!1,this.translation=null,this.linearDamping=0,this.gravityScale=1,this.additionalSolverIterations=0,this.additionalPgsIterations=3,this.canSleep=!0,this.dominanceGroup=0}static withGenerator(t){let e=t();if(!e)return null;e.free();let i=new n;return i.generator=t,i}static rope(t,e,i){return n.withGenerator((()=>{let r=C.intoRaw(t),s=C.intoRaw(e),a=di.rope(r,s,i);return r.free(),s.free(),a}))}static volumetric(t,e,i,r=!1){return n.withGenerator((()=>di.volumetric(t,e,i,r)))}static trimesh(t,e){return n.withGenerator((()=>di.trimesh(t,e)))}static cloth(t,e,i,r,s){return n.withGenerator((()=>{let a=C.intoRaw(t),l=C.intoRaw(e),c=C.intoRaw(i),h=di.cloth(a,l,c,r,s);return a.free(),l.free(),c.free(),h}))}static clothTube(t,e,i,r,s,a){return n.withGenerator((()=>{let l=C.intoRaw(t),c=C.intoRaw(e),h=di.clothTube(l,c,i,r,s,a);return l.free(),c.free(),h}))}static clothAnisotropic(t,e,i,r,s,a,l,c){return n.withGenerator((()=>{let h=C.intoRaw(t),u=C.intoRaw(e),d=C.intoRaw(i),f=di.clothAnisotropic(h,u,d,r,s,a.naturalFrequency,a.dampingRatio,l.naturalFrequency,l.dampingRatio,c.naturalFrequency,c.dampingRatio);return h.free(),u.free(),d.free(),f}))}static cuboid(t,e,i,r,s){return n.withGenerator((()=>{let a=C.intoRaw(t),l=C.intoRaw(e),c=di.cuboid(a,l,i,r,s);return a.free(),l.free(),c}))}static sphere(t,e,i){return n.withGenerator((()=>{let r=C.intoRaw(t),s=di.sphere(r,e,i);return r.free(),s}))}setMaterial(t){return this.material=t,this}setSoftness(t,e){return this.softness={naturalFrequency:t,dampingRatio:e},this}setParticleMass(t){return this.particleMass=t,this.masses=null,this}setMass(t){return this.mass=t,this}setMasses(t){return this.masses=Float32Array.from(t),this}setPinnedParticles(t){return this.pinnedParticles=Uint32Array.from(t),this}setEdges(t){let e=Uint32Array.from(t);return this.setters.push((i=>i.setEdges(e))),this}addEdges(t){let e=Uint32Array.from(t);return this.setters.push((i=>i.addEdges(e))),this}setBendEdges(t){let e=Uint32Array.from(t);return this.setters.push((i=>i.setBendEdges(e))),this}setTensionOnly(){return this.setters.push((t=>t.setTensionOnly())),this}setDihedrals(t){let e=Uint32Array.from(t);return this.setters.push((i=>i.setDihedrals(e))),this}setWire(t){let e=Uint32Array.from(t);return this.setters.push((i=>i.setWire(e))),this}setCells(t){let e=Uint32Array.from(t);return this.setters.push((i=>i.setCells(e))),this}setSurface(t){let e=Uint32Array.from(t);return this.setters.push((i=>i.setSurface(e))),this}setSkin(t,e){let i=Float32Array.from(t),r=Uint32Array.from(e);return this.setters.push((s=>s.setSkin(i,r))),this}setSkinCollision(t){return this.skinCollision=t,this}setEdgeSoftness(t,e){let i=Uint32Array.from(t),r=Float32Array.from(e.map((a=>a.naturalFrequency))),s=Float32Array.from(e.map((a=>a.dampingRatio)));return this.setters.push((a=>a.setEdgeSoftness(i,r,s))),this}setEdgeTearResistance(t,e){let i=Uint32Array.from(t),r=Float32Array.from(e);return this.setters.push((s=>s.setEdgeTearResistance(i,r))),this}setCellModel(t){return this.cellModel=t,this}setSolver(t){return this.solver=t,this}setVolumePreservation(t){return this.volumePreservation=t,this}setVolumeFactor(t){return this.volumeFactor=t,this.volumePreservation=!0,this}setShapeMatching(t){return this.shapeMatching=t,this}setSelfContacts(t){return this.selfContacts=t,this}setOriented(t){return this.oriented=t,this}setParticleRadius(t){return this.particleRadius=t,this}setSurfaceCollider(t){return this.surfaceCollider=t,this}setNoSurfaceCollider(){return this.surfaceCollider=null,this}setTranslation(t){return this.translation=t,this}setLinearDamping(t){return this.linearDamping=t,this}setGravityScale(t){return this.gravityScale=t,this}setAdditionalSolverIterations(t){return this.additionalSolverIterations=t,this}setAdditionalPgsIterations(t){return this.additionalPgsIterations=t,this}setCanSleep(t){return this.canSleep=t,this}setDominanceGroup(t){return this.dominanceGroup=t,this}setUserData(t){return this.userData=t,this}append(t){return this.setters.push((e=>{let i=t.intoRaw();e.append(i),i.free()})),this}intoRaw(){let t=this.generator();for(let e of this.setters)e(t);if(this.material){let e=this.material.intoRaw();t.setMaterial(e),e.free()}if(this.softness&&t.setSoftness(this.softness.naturalFrequency,this.softness.dampingRatio),this.masses?t.setMasses(this.masses):t.setParticleMass(this.particleMass),this.mass!==null&&t.setMass(this.mass),t.setPinnedParticles(this.pinnedParticles),t.setCellModel(this.cellModel),t.setSolver(this.solver),this.volumePreservation!==null&&t.setVolumePreservation(this.volumePreservation),t.setVolumeFactor(this.volumeFactor),this.shapeMatching!==null&&t.setShapeMatching(this.shapeMatching),t.setSelfContacts(this.selfContacts),this.oriented!==null&&t.setOriented(this.oriented),this.particleRadius!==null&&t.setParticleRadius(this.particleRadius),t.setSkinCollision(this.skinCollision),this.surfaceCollider){let e=this.surfaceCollider;t.setSurfaceCollider(e.friction,e.restitution,e.frictionCombineRule,e.restitutionCombineRule,e.isSensor,e.collisionGroups,e.solverGroups,e.activeCollisionTypes,e.activeHooks,e.activeEvents,e.contactForceEventThreshold,e.contactSkin)}else t.setNoSurfaceCollider();if(this.translation){let e=C.intoRaw(this.translation);t.translated(e),e.free()}return t.setLinearDamping(this.linearDamping),t.setGravityScale(this.gravityScale),t.setAdditionalSolverIterations(this.additionalSolverIterations),t.setAdditionalPgsIterations(this.additionalPgsIterations),t.setCanSleep(this.canSleep),t.setDominanceGroup(this.dominanceGroup),t}numParticles(){let t=this.intoRaw(),e=t.numParticles();return t.free(),e}particlePositions(){let t=this.intoRaw(),e=t.particlePositions();return t.free(),e}},Ya=class{constructor(t){this.raw=t}free(){this.raw&&this.raw.free(),this.raw=void 0}softBody(){return this.raw.softBody()}tornEdges(){return this.raw.tornEdges()}tornCells(){return this.raw.tornCells()}removedEdges(){return this.raw.removedEdges()}splitParticles(){return this.raw.splitParticles()}insertedParticles(){return this.raw.insertedParticles()}seeds(){return this.raw.seeds()}numPieces(){return this.raw.numPieces()}pieceSoftBody(t){return this.raw.pieceSoftBody(t)}pieceParticles(t){return this.raw.pieceParticles(t)}pieceClusters(t){return this.raw.pieceClusters(t)}numClusterSplits(){return this.raw.numClusterSplits()}clusterSplitSource(t){return this.raw.clusterSplitSource(t)}clusterSplitSoftBody(t){return this.raw.clusterSplitSoftBody(t)}clusterSplitCluster(t){return this.raw.clusterSplitCluster(t)}clusterSplitProxy(t){return this.raw.clusterSplitProxy(t)}clusterSplitKeepsProxy(t){return this.raw.clusterSplitKeepsProxy(t)}numMovedJoints(){return this.raw.numMovedJoints()}movedJoint(t){return this.raw.movedJoint(t)}movedJointFrom(t){return this.raw.movedJointFrom(t)}movedJointTo(t){return this.raw.movedJointTo(t)}particleDestination(t){let e=this.raw.particleDestinationBody(t),i=this.raw.particleDestinationIndex(t);return e===void 0||i===void 0?null:{softBody:e,particle:i}}},bc=class{constructor(t){this.raw=t||new bn}free(){this.raw&&this.raw.free(),this.raw=void 0}get dt(){return this.raw.dt}get contact_erp(){return this.raw.contact_erp}get lengthUnit(){return this.raw.lengthUnit}get normalizedAllowedLinearError(){return this.raw.normalizedAllowedLinearError}get normalizedPredictionDistance(){return this.raw.normalizedPredictionDistance}get numSolverIterations(){return this.raw.numSolverIterations}get numInternalPgsIterations(){return this.raw.numInternalPgsIterations}get maxCcdSubsteps(){return this.raw.maxCcdSubsteps}get softBodiesResweepStrain(){return this.raw.softBodiesResweepStrain}get softBodiesMaxExtraSubsteps(){return this.raw.softBodiesMaxExtraSubsteps}get softBodiesContactStiffening(){return this.raw.softBodiesContactStiffening}get softBodiesRecovery(){return gc.fromRaw(this.raw.softBodiesRecovery)}get softBodiesFemLinearTolerance(){return this.raw.softBodiesFemLinearTolerance}get softBodiesFemMaxLinearIterations(){return this.raw.softBodiesFemMaxLinearIterations}get softBodiesFemMaxDenseDofs(){return this.raw.softBodiesFemMaxDenseDofs}set dt(t){this.raw.dt=t}set softBodiesResweepStrain(t){this.raw.softBodiesResweepStrain=t}set softBodiesMaxExtraSubsteps(t){this.raw.softBodiesMaxExtraSubsteps=t}set softBodiesContactStiffening(t){this.raw.softBodiesContactStiffening=t}set softBodiesRecovery(t){let e=t.intoRaw();this.raw.softBodiesRecovery=e,e.free()}set softBodiesFemLinearTolerance(t){this.raw.softBodiesFemLinearTolerance=t}set softBodiesFemMaxLinearIterations(t){this.raw.softBodiesFemMaxLinearIterations=t}set softBodiesFemMaxDenseDofs(t){this.raw.softBodiesFemMaxDenseDofs=t}set contact_natural_frequency(t){this.raw.contact_natural_frequency=t}set lengthUnit(t){this.raw.lengthUnit=t}set normalizedAllowedLinearError(t){this.raw.normalizedAllowedLinearError=t}set normalizedPredictionDistance(t){this.raw.normalizedPredictionDistance=t}set numSolverIterations(t){this.raw.numSolverIterations=t}set numInternalPgsIterations(t){this.raw.numInternalPgsIterations=t}set maxCcdSubsteps(t){this.raw.maxCcdSubsteps=t}};(function(n){n[n.Revolute=0]="Revolute",n[n.Fixed=1]="Fixed",n[n.Prismatic=2]="Prismatic",n[n.Rope=3]="Rope",n[n.Spring=4]="Spring",n[n.Spherical=5]="Spherical",n[n.Generic=6]="Generic"})(Je||(Je={})),(function(n){n[n.AccelerationBased=0]="AccelerationBased",n[n.ForceBased=1]="ForceBased"})(Lu||(Lu={})),(function(n){n[n.LinX=0]="LinX",n[n.LinY=1]="LinY",n[n.LinZ=2]="LinZ",n[n.AngX=3]="AngX",n[n.AngY=4]="AngY",n[n.AngZ=5]="AngZ"})(Fu||(Fu={})),(function(n){n[n.LinX=1]="LinX",n[n.LinY=2]="LinY",n[n.LinZ=4]="LinZ",n[n.AngX=8]="AngX",n[n.AngY=16]="AngY",n[n.AngZ=32]="AngZ"})(Uu||(Uu={}));var Hi=class n{constructor(t,e,i){this.rawSet=t,this.bodySet=e,this.handle=i}static newTyped(t,e,i){switch(t.jointType(i)){case zi.Revolute:return new Mc(t,e,i);case zi.Prismatic:return new Sc(t,e,i);case zi.Fixed:return new yc(t,e,i);case zi.Spring:return new xc(t,e,i);case zi.Rope:return new vc(t,e,i);case zi.Spherical:return new Tc(t,e,i);case zi.Generic:return new Ec(t,e,i);default:return new n(t,e,i)}}finalizeDeserialization(t){this.bodySet=t}isValid(){return this.rawSet.contains(this.handle)}body1(){return this.bodySet.get(this.rawSet.jointBodyHandle1(this.handle))}body2(){return this.bodySet.get(this.rawSet.jointBodyHandle2(this.handle))}type(){return this.rawSet.jointType(this.handle)}frameX1(t){return this.rawSet.jointFrameX1(this.handle,W),Ft.fromBuffer(W,t)}frameX2(t){return this.rawSet.jointFrameX2(this.handle,W),Ft.fromBuffer(W,t)}anchor1(t){return this.rawSet.jointAnchor1(this.handle,W),C.fromBuffer(W,t)}anchor2(t){return this.rawSet.jointAnchor2(this.handle,W),C.fromBuffer(W,t)}setAnchor1(t){let e=C.intoRaw(t);this.rawSet.jointSetAnchor1(this.handle,e),e.free()}setAnchor2(t){let e=C.intoRaw(t);this.rawSet.jointSetAnchor2(this.handle,e),e.free()}setFrameX1(t){let e=Ft.intoRaw(t);this.rawSet.jointSetFrameX1(this.handle,e),e.free()}setFrameX2(t){let e=Ft.intoRaw(t);this.rawSet.jointSetFrameX2(this.handle,e),e.free()}setLocalFrame1(t,e){let i=C.intoRaw(t),r=Ft.intoRaw(e);this.rawSet.jointSetLocalFrame1(this.handle,i,r),i.free(),r.free()}setLocalFrame2(t,e){let i=C.intoRaw(t),r=Ft.intoRaw(e);this.rawSet.jointSetLocalFrame2(this.handle,i,r),i.free(),r.free()}setContactsEnabled(t){this.rawSet.jointSetContactsEnabled(this.handle,t)}contactsEnabled(){return this.rawSet.jointContactsEnabled(this.handle)}},Ja=class extends Hi{limitsEnabled(){return this.rawSet.jointLimitsEnabled(this.handle,this.rawAxis())}limitsMin(){return this.rawSet.jointLimitsMin(this.handle,this.rawAxis())}limitsMax(){return this.rawSet.jointLimitsMax(this.handle,this.rawAxis())}setLimits(t,e){this.rawSet.jointSetLimits(this.handle,this.rawAxis(),t,e)}configureMotorModel(t){this.rawSet.jointConfigureMotorModel(this.handle,this.rawAxis(),t)}setMotorMaxForce(t){this.rawSet.jointSetMotorMaxForce(this.handle,this.rawAxis(),t)}configureMotorVelocity(t,e){this.rawSet.jointConfigureMotorVelocity(this.handle,this.rawAxis(),t,e)}configureMotorPosition(t,e,i){this.rawSet.jointConfigureMotorPosition(this.handle,this.rawAxis(),t,e,i)}configureMotor(t,e,i,r){this.rawSet.jointConfigureMotor(this.handle,this.rawAxis(),t,e,i,r)}},yc=class extends Hi{},vc=class extends Hi{},xc=class extends Hi{},Sc=class extends Ja{rawAxis(){return Uc.LinX}},Mc=class extends Ja{rawAxis(){return Uc.AngX}},Ec=class extends Hi{},Tc=class extends Hi{configureMotorModel(t,e){this.rawSet.jointConfigureMotorModel(this.handle,t,e)}setMotorMaxForce(t,e){this.rawSet.jointSetMotorMaxForce(this.handle,t,e)}configureMotorVelocity(t,e,i){this.rawSet.jointConfigureMotorVelocity(this.handle,t,e,i)}configureMotorPosition(t,e,i,r){this.rawSet.jointConfigureMotorPosition(this.handle,t,e,i,r)}configureMotor(t,e,i,r,s){this.rawSet.jointConfigureMotor(this.handle,t,e,i,r,s)}},Vu=class n{constructor(){}static fixed(t,e,i,r){let s=new n;return s.anchor1=t,s.anchor2=i,s.frame1=e,s.frame2=r,s.jointType=Je.Fixed,s}static spring(t,e,i,r,s){let a=new n;return a.anchor1=r,a.anchor2=s,a.length=t,a.stiffness=e,a.damping=i,a.jointType=Je.Spring,a}static rope(t,e,i){let r=new n;return r.anchor1=e,r.anchor2=i,r.length=t,r.jointType=Je.Rope,r}static generic(t,e,i,r){let s=new n;return s.anchor1=t,s.anchor2=e,s.axis=i,s.axesMask=r,s.jointType=Je.Generic,s}static spherical(t,e){let i=new n;return i.anchor1=t,i.anchor2=e,i.jointType=Je.Spherical,i}static prismatic(t,e,i){let r=new n;return r.anchor1=t,r.anchor2=e,r.axis=i,r.jointType=Je.Prismatic,r}static revolute(t,e,i){let r=new n;return r.anchor1=t,r.anchor2=e,r.axis=i,r.jointType=Je.Revolute,r}static revoluteWithAxes(t,e,i,r){let s=new n;return s.anchor1=t,s.anchor2=e,s.axis=i,s.axis1=i,s.axis2=r,s.jointType=Je.Revolute,s}intoRaw(){let t,e,i=C.intoRaw(this.anchor1),r=C.intoRaw(this.anchor2),s=!1,a=0,l=0;switch(this.jointType){case Je.Fixed:let c=Ft.intoRaw(this.frame1),h=Ft.intoRaw(this.frame2);e=fi.fixed(i,c,r,h),c.free(),h.free();break;case Je.Spring:e=fi.spring(this.length,this.stiffness,this.damping,i,r);break;case Je.Rope:e=fi.rope(this.length,i,r);break;case Je.Prismatic:t=C.intoRaw(this.axis),this.limitsEnabled&&(s=!0,a=this.limits[0],l=this.limits[1]),e=fi.prismatic(i,r,t,s,a,l),t.free();break;case Je.Generic:t=C.intoRaw(this.axis);let u=this.axesMask;e=fi.generic(i,r,t,u);break;case Je.Spherical:e=fi.spherical(i,r);break;case Je.Revolute:if(this.axis1&&this.axis2){let d=C.intoRaw(this.axis1),f=C.intoRaw(this.axis2);e=fi.revoluteWithAxes(i,r,d,f),d.free(),f.free()}else t=C.intoRaw(this.axis),e=fi.revolute(i,r,t),t.free()}return i.free(),r.free(),e}},Rc=class{constructor(t){this.raw=t||new oi,this.map=new ur,t&&t.forEachJointHandle((e=>{this.map.set(e,Hi.newTyped(t,null,e))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}finalizeDeserialization(t){this.map.forEach((e=>e.finalizeDeserialization(t)))}createJoint(t,e,i,r,s){let a=e.intoRaw(),l=this.raw.createJoint(a,i,r,s);a.free();let c=Hi.newTyped(this.raw,t,l);return this.map.set(l,c),c}remove(t,e){this.raw.remove(t,e),this.unmap(t)}forEachJointHandleAttachedToRigidBody(t,e){this.raw.forEachJointAttachedToRigidBody(t,e)}unmap(t){this.map.delete(t)}unmapRemovedJoints(){for(let t of this.map.getAll())this.raw.contains(t.handle)||this.map.delete(t.handle)}len(){return this.map.len()}contains(t){return this.get(t)!=null}get(t){return this.map.get(t)}forEach(t){this.map.forEach(t)}getAll(){return this.map.getAll()}},zn=class n{constructor(t,e){this.rawSet=t,this.handle=e}static newTyped(t,e){switch(t.jointType(e)){case zi.Revolute:return new Pc(t,e);case zi.Prismatic:return new Cc(t,e);case zi.Fixed:return new Ac(t,e);case zi.Spherical:return new Ic(t,e);default:return new n(t,e)}}isValid(){return this.rawSet.contains(this.handle)}setContactsEnabled(t){this.rawSet.jointSetContactsEnabled(this.handle,t)}contactsEnabled(){return this.rawSet.jointContactsEnabled(this.handle)}},Za=class extends zn{},Ac=class extends zn{},Cc=class extends Za{rawAxis(){return Uc.LinX}},Pc=class extends Za{rawAxis(){return Uc.AngX}},Ic=class extends zn{},Dc=class{constructor(t){this.raw=t||new ci,this.map=new ur,t&&t.forEachJointHandle((e=>{this.map.set(e,zn.newTyped(this.raw,e))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}createJoint(t,e,i,r){let s=t.intoRaw(),a=this.raw.createJoint(s,e,i,r);s.free();let l=zn.newTyped(this.raw,a);return this.map.set(a,l),l}remove(t,e){this.raw.remove(t,e),this.map.delete(t)}unmap(t){this.map.delete(t)}unmapRemovedJoints(){for(let t of this.map.getAll())this.raw.contains(t.handle)||this.map.delete(t.handle)}len(){return this.map.len()}contains(t){return this.get(t)!=null}get(t){return this.map.get(t)}forEach(t){this.map.forEach(t)}forEachJointHandleAttachedToRigidBody(t,e){this.raw.forEachJointAttachedToRigidBody(t,e)}getAll(){return this.map.getAll()}};(function(n){n[n.Average=0]="Average",n[n.Min=1]="Min",n[n.Multiply=2]="Multiply",n[n.Max=3]="Max"})(za||(za={}));var Nc=class{constructor(t){this.raw=t||new lr}free(){this.raw&&this.raw.free(),this.raw=void 0}},Lc=class{constructor(t){this.raw=t||new li}free(){this.raw&&this.raw.free(),this.raw=void 0}forEachActiveRigidBodyHandle(t){this.raw.forEachActiveRigidBodyHandle(t)}},Fc=class{constructor(t){this.raw=t||new bi,this.map=new ur,t&&t.forEachSoftBodyHandle((e=>{this.map.set(e,new Jr(t,null,null,e))}))}free(){this.raw&&this.raw.free(),this.raw=void 0,this.map&&this.map.clear(),this.map=void 0}finalizeDeserialization(t,e){this.map.forEach((i=>i.finalizeDeserialization(t,e)))}createSoftBody(t,e,i){let r=i.intoRaw(),s=this.raw.insert(r,t.raw,e.raw);r.free(),t.mapNewBodies(e),e.mapNewColliders(t);let a=new Jr(this.raw,t,e,s);return a.userData=i.userData,this.map.set(s,a),a}remove(t,e,i,r,s,a){this.raw.remove(t,e.raw,i.raw,r.raw,s.raw,a.raw),this.map.delete(t),i.unmapRemovedBodies(),r.unmapRemovedColliders(),s.unmapRemovedJoints(),a.unmapRemovedJoints()}addCluster(t,e,i,r){let s=this.raw.addCluster(t,Uint32Array.from(e),i.raw,r.raw);return i.mapNewBodies(r),s===void 0?null:s}removeCluster(t,e,i,r,s,a,l){let c=this.raw.removeCluster(t,e,i.raw,r.raw,s.raw,a.raw,l.raw);return r.unmapRemovedBodies(),s.unmapRemovedColliders(),a.unmapRemovedJoints(),l.unmapRemovedJoints(),c}tear(t,e,i,r,s,a,l,c){let h=this.raw.tear(t,Uint32Array.from(e),Uint32Array.from(i),r.raw,s.raw,a.raw,l.raw,c.raw);return this.finishTopologyChange(h,s,a,l,c)}cut(t,e,i,r,s,a,l){let c=[];for(let u of e)c.push(u.x,u.y),c.push(u.z);let h=this.raw.cut(t,Float32Array.from(c),i.raw,r.raw,s.raw,a.raw,l.raw);return this.finishTopologyChange(h,r,s,a,l)}finishTopologyChange(t,e,i,r,s){return t?(this.mapNewSoftBodies(e,i),e.mapNewBodies(i),i.mapNewColliders(e),e.unmapRemovedBodies(),i.unmapRemovedColliders(),r.unmapRemovedJoints(),s.unmapRemovedJoints(),new Ya(t)):null}mapNewSoftBodies(t,e){this.raw.forEachSoftBodyHandle((i=>{this.map.get(i)||this.map.set(i,new Jr(this.raw,t,e,i))}))}wakeUp(t,e,i){this.raw.wakeUp(t,e.raw,i)}len(){return this.map.len()}contains(t){return this.get(t)!=null}get(t){return this.map.get(t)}forEach(t){this.map.forEach(t)}getAll(){return this.map.getAll()}};function Tb(n,t,e,i){return new(e||(e=Promise))((function(r,s){function a(h){try{c(i.next(h))}catch(u){s(u)}}function l(h){try{c(i.throw(h))}catch(u){s(u)}}function c(h){var u;h.done?r(h.value):(u=h.value,u instanceof e?u:new e((function(d){d(u)}))).then(a,l)}c((i=i.apply(n,t||[])).next())}))}for(Rb={byteLength:function(n){var t=Pp(n),e=t[0],i=t[1];return 3*(e+i)/4-i},toByteArray:function(n){var t,e,i=Pp(n),r=i[0],s=i[1],a=new Ap((function(h,u,d){return 3*(u+d)/4-d})(0,r,s)),l=0,c=s>0?r-4:r;for(e=0;e<c;e+=4)t=wi[n.charCodeAt(e)]<<18|wi[n.charCodeAt(e+1)]<<12|wi[n.charCodeAt(e+2)]<<6|wi[n.charCodeAt(e+3)],a[l++]=t>>16&255,a[l++]=t>>8&255,a[l++]=255&t;return s===2&&(t=wi[n.charCodeAt(e)]<<2|wi[n.charCodeAt(e+1)]>>4,a[l++]=255&t),s===1&&(t=wi[n.charCodeAt(e)]<<10|wi[n.charCodeAt(e+1)]<<4|wi[n.charCodeAt(e+2)]>>2,a[l++]=t>>8&255,a[l++]=255&t),a},fromByteArray:function(n){for(var t,e=n.length,i=e%3,r=[],s=16383,a=0,l=e-i;a<l;a+=s)r.push(Ab(n,a,a+s>l?l:a+s));return i===1?(t=n[e-1],r.push(ki[t>>2]+ki[t<<4&63]+"==")):i===2&&(t=(n[e-2]<<8)+n[e-1],r.push(ki[t>>10]+ki[t>>4&63]+ki[t<<2&63]+"=")),r.join("")}},ki=[],wi=[],Ap=typeof Uint8Array<"u"?Uint8Array:Array,ql="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/",rr=0,Cp=ql.length;rr<Cp;++rr)ki[rr]=ql[rr],wi[ql.charCodeAt(rr)]=rr;var Rb,ki,wi,Ap,ql,rr,Cp;function Pp(n){var t=n.length;if(t%4>0)throw new Error("Invalid string. Length must be a multiple of 4");var e=n.indexOf("=");return e===-1&&(e=t),[e,e===t?0:4-e%4]}function Ab(n,t,e){for(var i,r,s=[],a=t;a<e;a+=3)i=(n[a]<<16&16711680)+(n[a+1]<<8&65280)+(255&n[a+2]),s.push(ki[(r=i)>>18&63]+ki[r>>12&63]+ki[r>>6&63]+ki[63&r]);return s.join("")}function Cb(){return Tb(this,void 0,void 0,(function*(){yield Eb({module_or_path:new URL("./rapier_wasm3d_bg.wasm",import.meta.url)})}))}function Pb(){return(function(){let n,t;try{let r=o.__wbindgen_add_to_stack_pointer(-16);o.version(r);var e=ht().getInt32(r+0,!0),i=ht().getInt32(r+4,!0);return n=e,t=i,Np(e,i)}finally{o.__wbindgen_add_to_stack_pointer(16),o.__wbindgen_export2(n,t,1)}})()}function Ib(n){var t;t=n,o.reserve_memory(t)}wi[45]=62,wi[95]=63;var Hu=Object.freeze({__proto__:null,version:Pb,reserveMemory:Ib,scratchBuffer:W,Vector3:Zl,VectorOps:C,Quaternion:Ua,RotationOps:Ft,SdpMatrix3:Ba,SdpMatrix3Ops:Oa,get RigidBodyType(){return Oi},RigidBody:Yr,RigidBodyDesc:Bu,RigidBodySet:ec,IntegrationParameters:bc,get JointType(){return Je},get MotorModel(){return Lu},get JointAxis(){return Fu},get JointAxesMask(){return Uu},ImpulseJoint:Hi,UnitImpulseJoint:Ja,FixedImpulseJoint:yc,RopeImpulseJoint:vc,SpringImpulseJoint:xc,PrismaticImpulseJoint:Sc,RevoluteImpulseJoint:Mc,GenericImpulseJoint:Ec,SphericalImpulseJoint:Tc,JointData:Vu,ImpulseJointSet:Rc,MultibodyJoint:zn,UnitMultibodyJoint:Za,FixedMultibodyJoint:Ac,PrismaticMultibodyJoint:Cc,RevoluteMultibodyJoint:Pc,SphericalMultibodyJoint:Ic,MultibodyJointSet:Dc,get CoefficientCombineRule(){return za},CCDSolver:Nc,IslandManager:Lc,get SoftBodyCellModel(){return Ql},get SoftEdgePlasticFlow(){return Du},get SoftBodySolver(){return tc},get SoftPatchConstraints(){return Nu},SoftRecoverySettings:gc,get SoftMeshBindingMode(){return qr},SoftMeshBinding:ku,SoftBodyMaterial:wc,SoftBody:Jr,SoftBodyDesc:Gu,SoftBodyTearEvent:Ya,SoftBodySet:Fc,BroadPhase:nc,NarrowPhase:rc,TempContactManifold:sc,Shape:ve,get ShapeType(){return Ce},get HeightFieldFlags(){return Eu},get PolylineFlags(){return Tu},get CompoundFlags(){return Ru},get TriMeshFlags(){return Au},Ball:os,HalfSpace:Xa,Cuboid:ls,RoundCuboid:cs,Capsule:hs,Segment:us,Triangle:ds,RoundTriangle:fs,Polyline:ps,Voxels:_s,Compound:ms,TriMesh:gs,ConvexPolyhedron:dr,RoundConvexPolyhedron:fr,Heightfield:ws,Cylinder:bs,RoundCylinder:ys,Cone:vs,RoundCone:xs,get ActiveCollisionTypes(){return $l},Collider:or,get MassPropsMode(){return ar},ColliderDesc:_c,ColliderSet:mc,get FeatureType(){return rs},Ray:Ou,RayIntersection:ka,RayColliderIntersection:Ga,RayColliderHit:ic,PointProjection:Va,PointColliderProjection:Ha,ShapeCastHit:ss,ColliderShapeCastHit:Wa,ShapeContact:as,World:fc,PhysicsPipeline:ac,SerializationPipeline:qa,get ActiveEvents(){return jl},TempContactForceEvent:pc,EventQueue:zu,get ActiveHooks(){return Kl},get SolverFlags(){return Pu},DebugRenderBuffers:oc,DebugRenderPipeline:lc,get QueryFilterFlags(){return Iu},init:Cb,CharacterCollision:cc,KinematicCharacterController:hc,get PidAxesMask(){return Cu},PidController:uc,DynamicRayCastVehicleController:dc});var vn=.016666666666666666,yn=.5,Ss=.09,Up=-36,Bp=2.3,Db=1.35,Op=.25,ke={floorR:2.35,rimR:4.25,rimY:2.15,lip:.28,baseR:2.6,baseY:-.55,footY:-.85},Wu=(n=18)=>{let t=[],{floorR:e,rimR:i,rimY:r}=ke;for(let s=0;s<=n;s++){let a=s/n*Math.PI/2;t.push([e+(i-e)*(1-Math.cos(a))**.85,r*Math.sin(a)**1.35])}return t},zp={1:[0,1,0],6:[0,-1,0],2:[1,0,0],5:[-1,0,0],3:[0,0,1],4:[0,0,-1]},Nb=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],Lb=(n,t)=>[n[3]*t[0]+n[0]*t[3]+n[1]*t[2]-n[2]*t[1],n[3]*t[1]-n[0]*t[2]+n[1]*t[3]+n[2]*t[0],n[3]*t[2]+n[0]*t[1]-n[1]*t[0]+n[2]*t[3],n[3]*t[3]-n[0]*t[0]-n[1]*t[1]-n[2]*t[2]],kp=(n,t)=>{let[e,i,r,s]=n,[a,l,c]=t,h=s*a+i*c-r*l,u=s*l+r*a-e*c,d=s*c+e*l-i*a,f=-e*a-i*l-r*c;return[h*s+f*-e+u*-r-d*-i,u*s+f*-i+d*-e-h*-r,d*s+f*-r+h*-i-u*-e]},Gp=n=>{let t=Math.hypot(...n)||1;return n.map(e=>e/t)},Fb=n=>{let[t,e,i,r,s,a,l,c,h]=n,u=t+s+h,d;if(u>0){let f=Math.sqrt(u+1)*2;d=[(c-a)/f,(i-l)/f,(r-e)/f,f/4]}else if(t>s&&t>h){let f=Math.sqrt(1+t-s-h)*2;d=[f/4,(e+r)/f,(i+l)/f,(c-a)/f]}else if(s>h){let f=Math.sqrt(1+s-t-h)*2;d=[(e+r)/f,f/4,(a+c)/f,(i-l)/f]}else{let f=Math.sqrt(1+h-t-s)*2;d=[(i+l)/f,(a+c)/f,f/4,(r-e)/f]}return Gp(d)},Ub=(()=>{let n=[],t=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];for(let e of t)for(let i=0;i<8;i++){let r=Array(9).fill(0),s=[i&1?-1:1,i&2?-1:1,i&4?-1:1];for(let l=0;l<3;l++)r[l*3+e[l]]=s[l];r[0]*(r[4]*r[8]-r[5]*r[7])-r[1]*(r[3]*r[8]-r[5]*r[6])+r[2]*(r[3]*r[7]-r[4]*r[6])>0&&n.push({m:r,q:Fb(r)})}return n})(),Bb=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2],n[3]*t[0]+n[4]*t[1]+n[5]*t[2],n[6]*t[0]+n[7]*t[1]+n[8]*t[2]],Ob=(n,t)=>Math.abs(n[0]-t[0])+Math.abs(n[1]-t[1])+Math.abs(n[2]-t[2])<1e-6,zb=n=>{let t=null,e=-2;for(let i of Nb){let r=kp(n,i)[1];r>e&&(e=r,t=i)}return{axis:t,dot:e}},Vp=n=>{let t=0,e=-2;for(let i of[1,2,3,4,5,6]){let r=kp(n,zp[i])[1];r>e&&(e=r,t=i)}return t},kb=(n,t)=>Ub.filter(e=>Ob(Bb(e.m,zp[n]),t)),Gb=n=>{let t=2166136261;for(let e=0;e<n.length;e++)t^=n.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0},Hp=n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296},Xu=n=>{let t=String(n||"").split(",").map(Number);return t.length!==2||!t.every(Number.isFinite)?[0,-.55]:t.map(e=>Math.round(Math.max(-1,Math.min(1,e))*100)/100)},Vb=(n,t)=>{let e=Wu(18),i=40,r=[],s=[],a=[[0,0],...e,[ke.rimR+ke.lip,ke.rimY+.04],[ke.rimR+ke.lip+.2,ke.rimY-.6]];for(let u=0;u<i;u++){let d=u/i*Math.PI*2,f=Math.cos(d),p=Math.sin(d);for(let[w,y]of a)r.push(w*f,y,w*p)}let l=a.length;for(let u=0;u<i;u++){let d=(u+1)%i;for(let f=0;f<l-1;f++){let p=u*l+f,w=d*l+f,y=d*l+f+1,_=u*l+f+1;s.push(p,_,w,w,_,y)}}let c=t.createRigidBody(n.RigidBodyDesc.fixed()),h=n.ColliderDesc.trimesh(new Float32Array(r),new Uint32Array(s)).setFriction(.42).setRestitution(.34);t.createCollider(h,c),t.createCollider(n.ColliderDesc.cuboid(ke.floorR+.4,.3,ke.floorR+.4).setTranslation(0,-.3,0).setFriction(.45).setRestitution(.3),c),t.createCollider(n.ColliderDesc.cuboid(40,.5,40).setTranslation(0,ke.footY-.5,0).setFriction(.6).setRestitution(.2),c)},Hb=(n,t,e)=>{let i=Hp(t),r=new n.World({x:0,y:Up,z:0});r.timestep=vn;try{Vb(n,r);let s=[],a=[],[l,c]=e,h=.85+Math.min(1,Math.abs(c)+Math.abs(l)*.5)*.35,u=(i()-.5)*1.6+l*1.2;for(let g=0;g<3;g++){let E=u*.7+(g-1)*1.35+(i()-.5)*.2,F=3.2+g*.75+i()*.15,D=3.9+(i()-.5)*.4,U=Gp([i()-.5,i()-.5,i()-.5,i()-.5]),k=n.RigidBodyDesc.dynamic().setTranslation(E,F,D).setRotation({x:U[0],y:U[1],z:U[2],w:U[3]}).setLinvel(-E*.45+l*1.1+(i()-.5)*.9,(13.2+i()*1.6)*(.92+h*.1),(-3.6-i()*1)*h).setAngvel({x:(i()-.5)*26,y:(i()-.5)*18,z:(i()-.5)*26}).setLinearDamping(.14).setAngularDamping(.75).setCcdEnabled(!0).setCanSleep(!0),q=r.createRigidBody(k),N=r.createCollider(n.ColliderDesc.roundCuboid(yn-Ss,yn-Ss,yn-Ss,Ss).setDensity(1).setFriction(.5).setRestitution(.32),q);s.push(q),a.push(N)}let d=new Map(a.map((g,E)=>[g.handle,E])),f=Math.round((Bp+Op)*60),p=new Float32Array(f*21),w=[],y=s.map(g=>g.linvel()),_=s.map(g=>g.angvel()),m=0,x=-1,P=0;for(let g=0;g<f;g++){r.step();let E=!1;for(let F=0;F<3;F++){let D=s[F],U=D.translation(),k=D.rotation(),q=D.linvel(),N=D.angvel(),J=(g*3+F)*7;if(p[J]=U.x,p[J+1]=U.y,p[J+2]=U.z,p[J+3]=k.x,p[J+4]=k.y,p[J+5]=k.z,p[J+6]=k.w,!Number.isFinite(U.x+U.y+U.z+k.w))return null;let K=Math.hypot(q.x-y[F].x,q.y-y[F].y-Up*vn,q.z-y[F].z),Y=Math.hypot(N.x-_[F].x,N.y-_[F].y,N.z-_[F].z)*yn,at=K+Y*.35;if(at>1.1&&g>2){let Z="bowl";r.contactPairsWith(a[F],nt=>{d.has(nt.handle)&&(Z="die:"+d.get(nt.handle))}),w.push({s:g,die:F,other:Z,imp:at,x:U.x,y:U.y})}y[F]=q,_[F]=N,(Math.hypot(q.x,q.y,q.z)>.08||Math.hypot(N.x,N.y,N.z)>.15)&&(E=!0)}if(P=g+1,!E&&g>10?(m++,m>=8&&x<0&&(x=g-7)):m=0,x>=0&&g-x>=Op*60)break}if(x<0)return{ok:!1,why:"not-settled"};let M=x/60;if(M<Db||M>Bp)return{ok:!1,why:"time"};let A=P-1,T=[];for(let g=0;g<3;g++){let E=(A*3+g)*7,F=[p[E],p[E+1],p[E+2]],D=[p[E+3],p[E+4],p[E+5],p[E+6]],U=zb(D);if(Math.hypot(F[0],F[2])>ke.floorR+.35)return{ok:!1,why:"off-floor"};if(Math.abs(F[1]-yn)>.06)return{ok:!1,why:"stacked"};if(U.dot<.985)return{ok:!1,why:"cocked"};for(let k=0;k<P;k++){let q=(k*3+g)*7,N=Math.hypot(p[q],p[q+2]);if(p[q+1]<-.2||N>ke.rimR+.6&&p[q+1]<ke.rimY+.3&&k>6)return{ok:!1,why:"escaped"}}T.push({p:F,q:D,up:U.axis})}return{ok:!0,frames:p.slice(0,P*21),n:P,settled:x,T:M,events:w,finals:T}}finally{r.free()}},Wb=n=>{let t=[],e=Math.round(2.6999999999999997),i=new Map;for(let r of n){let s=r.other.startsWith("die:")?"d"+Math.min(r.die,+r.other.slice(4))+Math.max(r.die,+r.other.slice(4)):"b"+r.die,a=i.get(s);if(a&&r.s-a.s<=e){r.imp>a.imp&&(a.imp=r.imp);continue}let l={s:r.s,t:r.s*vn,kind:s[0]==="d"?"die":"bowl",imp:r.imp,x:r.x,y:r.y};i.set(s,l),t.push(l)}return t},Wp=(n,t,e,i=[0,-.55],r=40)=>{let s=Gb(String(t)),a=Xu(i.join?i.join(","):i);for(let l=0;l<r;l++){let c=Hb(n,s+Math.imul(l,2654435761)>>>0,a);if(!c||!c.ok)continue;let h=Hp(s^42405),u=c.finals.map((d,f)=>{let p=kb(e[f],d.up);return p[Math.floor(h()*p.length)].q});return{n:c.n,settled:c.settled,T:c.T,frames:c.frames,rot:u,events:Wb(c.events),attempt:l,dice:[...e]}}return null},qu=(n,t,e)=>{let i=(Math.min(t,n.n-1)*3+e)*7,r=n.frames;return Lb([r[i+3],r[i+4],r[i+5],r[i+6]],n.rot[e])};var Bc=null,Xp=null,Oc=[],Xb=n=>{if(Bc&&Xp===n)return Bc;let t=n.createDynamicsCompressor();t.threshold.value=-18,t.knee.value=12,t.ratio.value=6,t.attack.value=.002,t.release.value=.12;let e=n.createGain();return e.gain.value=.9,t.connect(e).connect(n.destination),Bc=t,Xp=n,Bc},Yu=null,qp=null,qb=n=>{if(Yu&&qp===n)return Yu;let t=n.createBuffer(1,Math.floor(n.sampleRate*.25),n.sampleRate),e=t.getChannelData(0);for(let i=0;i<e.length;i++)e[i]=Math.random()*2-1;return Yu=t,qp=n,t},zc=(n,t,e,i,r,s)=>{let a=n.createOscillator(),l=n.createGain();a.type="sine",a.frequency.setValueAtTime(e,s),l.gain.setValueAtTime(1e-4,s),l.gain.linearRampToValueAtTime(i,s+.002),l.gain.exponentialRampToValueAtTime(1e-4,s+r),a.connect(l).connect(t),a.start(s),a.stop(s+r+.02)},Ju=(n,t,e,i,r,s,a,l)=>{let c=n.createBufferSource(),h=n.createBiquadFilter(),u=n.createGain();c.buffer=qb(n),h.type=e,h.frequency.value=i,h.Q.value=r,u.gain.setValueAtTime(s,l),u.gain.exponentialRampToValueAtTime(1e-4,l+a),c.connect(h).connect(u).connect(t),c.start(l,Math.random()*.2),c.stop(l+a+.02)},Yp=(n,{kind:t,imp:e,x:i})=>{if(!n||n.state!=="running")return;let r=n.currentTime;if(Oc=Oc.filter(u=>r-u<.1),Oc.length>=8)return;Oc.push(r);let s=Math.min(.32,.025+Math.sqrt(Math.max(0,e-1))*.06),a=n.createStereoPanner?n.createStereoPanner():null,l=a||n.createGain();a&&(a.pan.value=Math.max(-.8,Math.min(.8,i/4.5))),l.connect(Xb(n));let c=r+.005,h=()=>1+(Math.random()-.5)*.06;if(t==="die")Ju(n,l,"highpass",3800*h(),.7,s*.9,.018,c),zc(n,l,2650*h(),s*.35,.035,c),zc(n,l,4100*h(),s*.18,.025,c);else{Ju(n,l,"bandpass",2400*h(),1.2,s*.55,.022,c);let u=2150*h();[[1,1,.16],[1.58,.55,.11],[2.31,.32,.075],[3.07,.16,.05]].forEach(([d,f,p])=>zc(n,l,u*d,s*f*.55,p*(.7+Math.min(1,e/8)*.6),c)),zc(n,l,980*h(),s*.12,.32,c),Ju(n,l,"lowpass",520,.8,s*.35,.03,c)}};var Zu=1708043,Jp=null,Jb=()=>Jp||(Jp=Hu.init()),Zb={1:[4],2:[0,8],3:[0,4,8],4:[0,2,6,8],5:[0,2,4,6,8],6:[0,2,3,5,6,8]},Zp=(n,t)=>{let i=document.createElement("canvas");i.width=i.height=256;let r=i.getContext("2d");if(t)r.fillStyle="#fff",r.fillRect(0,0,256,256);else{let c=r.createRadialGradient(102.4,89.6,25.6,128,128,192);c.addColorStop(0,"#fffdf8"),c.addColorStop(1,"#efe7d6"),r.fillStyle=c,r.fillRect(0,0,256,256)}let s=n===1,a=s?256*.17:256*.085;for(let c of Zb[n]){let h=256*(.24+c%3*.26),u=256*(.24+Math.floor(c/3)*.26);if(t){let d=r.createRadialGradient(h,u,0,h,u,a*1.15);d.addColorStop(0,"#000"),d.addColorStop(.75,"#333"),d.addColorStop(1,"#fff"),r.fillStyle=d}else{let d=r.createRadialGradient(h-a*.25,u-a*.3,a*.1,h,u,a);s?(d.addColorStop(0,"#d8343c"),d.addColorStop(1,"#8e121a")):(d.addColorStop(0,"#3a3633"),d.addColorStop(1,"#0d0c0b")),r.fillStyle=d}r.beginPath(),r.arc(h,u,a,0,Math.PI*2),r.fill()}let l=new Dn(i);return t||(l.colorSpace=Xe),l.anisotropy=4,l},jb=()=>{let t=document.createElement("canvas");t.width=t.height=512;let e=t.getContext("2d");e.fillStyle="#3a2215",e.fillRect(0,0,512,512);for(let r=0;r<4;r++)e.fillStyle=r%2?"#3f2617":"#35200f",e.fillRect(0,r*512/4,512,512/4);for(let r=0;r<512;r+=1){let s=Math.sin(r*.09+Math.sin(r*.013)*4)*.5+.5;e.fillStyle=`rgba(${20+s*30},${10+s*14},${4+s*6},${.18+s*.12})`,e.fillRect(0,r,512,1)}for(let r=0;r<1400;r++)e.fillStyle=`rgba(0,0,0,${Math.random()*.12})`,e.fillRect(Math.random()*512,Math.random()*512,20+Math.random()*60,1);e.fillStyle="rgba(0,0,0,.55)";for(let r=1;r<4;r++)e.fillRect(0,r*512/4-1,512,2);let i=new Dn(t);return i.colorSpace=Xe,i.wrapS=i.wrapT=Pr,i.repeat.set(3,3),i.anisotropy=4,i},Kb=()=>{let{rimR:n,rimY:t,lip:e,baseR:i,baseY:r,footY:s}=ke,a=[],l=[],c=(d,f,p)=>{a.push(new Yt(Math.max(.001,d),f)),l.push(p)};c(0,s+.06,"clay"),c(i*.62,s+.06,"clay"),c(i*.66,s,"clay"),c(i*.8,s,"clay"),c(i*.84,r-.05,"clay");let h=14;for(let d=0;d<=h;d++){let f=d/h;c(i*.84+(n+e-i*.84)*Math.sin(f*Math.PI/2)**.9,r+(t-.08-r)*f**1.25,f>.86?"band":f>.78?"line":"outer")}return c(n+e*.75,t+.03,"rim"),c(n+e*.25,t+.05,"rim"),Wu(18).reverse().forEach(([d,f],p)=>c(d,f,p<2?"band":p===3?"line":"inner")),c(ke.floorR*.55,0,"floor"),c(0,0,"floor"),{pts:a,tag:l}},$b=n=>{let e=document.createElement("canvas");e.width=8,e.height=512;let i=e.getContext("2d"),r={clay:"#9c7b58",outer:"#e9e1d2",line:"#2f4a8a",band:"#22386f",rim:"#ddd3c2",inner:"#ebe3d4",floor:"#e7dece"},s=n.length;for(let l=0;l<s-1;l++){let c=Math.floor(l/(s-1)*512),h=Math.ceil((l+1)/(s-1)*512);i.fillStyle=r[n[l+1]]||"#fff",i.fillRect(0,512-h,8,h-c)}let a=new Dn(e);return a.colorSpace=Xe,a},ju=n=>n<.5?2*n*n:1-(-2*n+2)**2/2,Ku=class{constructor(t){this.o=t,this.cache=new Map,this.cur=null,this.raf=0,this.dead=!1,this.ever=!1;let e=document.createElement("canvas");e.className="c3-canvas",e.setAttribute("aria-hidden","true");let i=new Gl({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"});i.setPixelRatio(Math.min(1.5,window.devicePixelRatio||1)),i.shadowMap.enabled=!0,i.shadowMap.type=$n,i.toneMapping=na,i.toneMappingExposure=.92,i.outputColorSpace=Xe,i.setClearColor(Zu,1),this.r=i,this.canvas=e,e.addEventListener("webglcontextlost",r=>{r.preventDefault(),this.dead=!0,this.o.onFail&&this.o.onFail("context-lost")}),this.build(),this.fps={frames:0,t0:0,last:0}}build(){let t=this.scene=new Zn;t.background=new Wt(Zu),t.fog=new Os(Zu,19,34);let e=new Hr(this.r);this.env=e.fromScene(new Xl,.04).texture,e.dispose(),t.environment=this.env,t.environmentIntensity=.32,this.cam=new Ke(33,1,.5,80);let i=new Qs(16764820,2.3,0,.5,.75,0);i.position.set(-4,17,7.5),i.target.position.set(0,0,0),i.castShadow=!0,i.shadow.mapSize.set(1024,1024),i.shadow.camera.near=10,i.shadow.camera.far=30,i.shadow.bias=-4e-4,i.shadow.normalBias=.025,i.shadow.radius=4,t.add(i,i.target),t.add(new Ks(16771532,2758412,.42));let r=new ia(13161727,.25);r.position.set(6,5,-4),t.add(r);let s=new be(new jn(60,60),new Qi({map:jb(),roughness:.62,metalness:0}));s.rotation.x=-Math.PI/2,s.position.y=ke.footY,s.receiveShadow=!0,t.add(s);let{pts:a,tag:l}=Kb(),c=new be(new Js(a,72),new Fr({map:$b(l),roughness:.22,clearcoat:1,clearcoatRoughness:.12,envMapIntensity:1}));c.castShadow=!0,c.receiveShadow=!0,t.add(c);let h=(()=>{let p=document.createElement("canvas");p.width=p.height=128;let w=p.getContext("2d"),y=w.createRadialGradient(64,64,4,64,64,64);return y.addColorStop(0,"rgba(150,110,70,.22)"),y.addColorStop(1,"rgba(160,120,80,0)"),w.fillStyle=y,w.fillRect(0,0,128,128),new Dn(p)})(),u=new be(new Ys(ke.floorR*1.05,48),new Qi({map:h,transparent:!0,depthWrite:!1,roughness:.4}));u.rotation.x=-Math.PI/2,u.position.y=.004,u.receiveShadow=!0,t.add(u);let d=new Wl(yn*2,yn*2,yn*2,4,Ss),f=[2,5,1,6,3,4].map(p=>new Fr({map:Zp(p,!1),bumpMap:Zp(p,!0),bumpScale:2.2,roughness:.32,clearcoat:.55,clearcoatRoughness:.25}));this.dice=[0,1,2].map(()=>{let p=new be(d,f);return p.castShadow=!0,p.receiveShadow=!0,t.add(p),p}),this.camPos=new z,this.camLook=new z,this.tmpQ=new Ti,this.tmpV=new z}views(t){let e=Math.max(1,.92/t);return{A:{pos:new z(0,10.2*e,12.6*e),look:new z(0,.2,.2)},B:{pos:new z(0,16.1*e,6.9*e),look:new z(0,0,.3)}}}getSim(t,e,i){let r=t+"|"+e.join("");if(this.cache.has(r))return this.cache.get(r);let s=Wp(Hu,t,e,i);return this.cache.set(r,s),this.cache.size>10&&this.cache.delete(this.cache.keys().next().value),s}resize(t,e){!t||!e||t===this.w&&e===this.h||(this.w=t,this.h=e,this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.updateProjectionMatrix(),this.v=this.views(t/e),this.cur&&(this.cur.B=null))}sync(t,e,i){if(this.dead||!e||!t)return this.detach(),!1;clearTimeout(this.disposeT),this.disposeT=0;let r=t.dataset.c3key,s=t.dataset.c3st,a=String(t.dataset.c3d||"1,3,5").split(",").map(Number);if(a.length!==3||!a.every(d=>d>=1&&d<=6))return!1;let l=Math.max(0,(+t.dataset.c3el||0)+(performance.now()-(i||performance.now()))),c=Xu(t.dataset.c3fl);if(!this.ever&&s==="roll"&&!(this.cur&&this.cur.key===r)&&l>220)return!1;if(!this.cur||this.cur.key!==r){let d=this.getSim(r,a,c);if(!d)return!1;let f=performance.now();if(s==="roll"&&l<d.settled*vn*1e3+300){for(this.cur={key:r,sim:d,start:f-l,play:!0,revealed:!1,evI:0};this.cur.evI<d.events.length&&d.events[this.cur.evI].t*1e3<l-60;)this.cur.evI++;this.cur.from=this.lastLook?{pos:this.cam.position.clone(),look:this.lastLook.clone()}:null}else this.cur={key:r,sim:d,start:f-d.n*vn*1e3,play:!1,revealed:!0,evI:d.events.length},this.camSnap=!0}this.ever=!0;let h=t.closest(".chin-stage"),u=t.closest(".chin-bowl");return this.canvas.parentNode!==t&&t.appendChild(this.canvas),h&&h.classList.add("c3-on"),u&&u.classList.add("c3-on"),h&&h.querySelectorAll('i[data-sfx="dice"]').forEach(d=>d.remove()),this.cur.revealed||(h&&h.classList.add("c3-wait"),h&&h.querySelectorAll('i[data-sfx="chinHit"],i[data-sfx="chinStop"]').forEach(d=>{this.cur.cue={k:d.dataset.sfx,sid:d.dataset.sid},this.o.markPlayed&&this.o.markPlayed(d.dataset.sid),d.remove()})),this.resize(t.clientWidth,t.clientHeight),this.kick(),!0}detach(){this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),cancelAnimationFrame(this.raf),this.raf=0,!this.disposeT&&!this.dead&&(this.disposeT=setTimeout(()=>this.o.onIdle&&this.o.onIdle(),1e4))}kick(){this.raf||(this.raf=requestAnimationFrame(t=>this.frame(t)))}frame(t){if(this.raf=0,this.dead||!this.cur||!this.canvas.parentNode)return;let e=this.cur,i=e.sim,r=this.o.motion?this.o.motion():"full",s=this.frozen!=null?this.frozen:Math.max(0,(performance.now()-e.start)/1e3),a=s*60,l=Math.min(Math.floor(a),i.n-1),c=Math.min(l+1,i.n-1),h=Math.min(1,a-l);for(let M=0;M<3;M++){let A=i.frames,T=(l*3+M)*7,g=(c*3+M)*7,E=this.dice[M];E.position.set(A[T]+(A[g]-A[T])*h,A[T+1]+(A[g+1]-A[T+1])*h,A[T+2]+(A[g+2]-A[T+2])*h);let F=qu(i,l,M),D=qu(i,c,M);E.quaternion.set(...F),this.tmpQ.set(...D),E.quaternion.slerp(this.tmpQ,h)}let u=this.o.audio?this.o.audio():null;for(;e.evI<i.events.length&&i.events[e.evI].t<=s;){let M=i.events[e.evI++];if(e.play&&s-M.t<.12)try{u&&u.state==="running"&&(this.hits=(this.hits||0)+1),Yp(u,M)}catch{}}let d=i.settled*vn,f=this.v||this.views(1);if(!e.B){let M=i.frames,A=(i.n-1)*21,T=0,g=0;for(let D=0;D<3;D++)T+=M[A+D*7]/3,g+=M[A+D*7+2]/3;let E=Math.max(1,.92/(this.cam.aspect||1)),F=new z(T*.8,.3,g*.8);e.B={look:F,pos:F.clone().add(new z(0,11.4*E,4.9*E))}}let p=e.B,w,y;if(!e.shots){let M=i.frames,A=-1,T=0;for(let F=0;F<i.n;F++){let D=(M[F*21+1]+M[F*21+8]+M[F*21+15])/3;D>A&&(A=D,T=F*vn)}let g=i.events.find(F=>F.kind==="bowl"&&F.t>T),E=(e.key.length+Math.round(A*10))%2?1:-1;e.shots={t1:Math.max(.18,T-.24),t2:T+.22,tl:g?g.t:T+.5,imp:g?g.imp:0,peak:A,side:E}}let _=e.shots,m=r==="full"&&_.peak>4.5;if(this.camSnap||!e.play)w=p.pos,y=p.look,this.camSnap=!1;else if(m&&s>=_.t1&&s<_.t2){let M=this.dice.reduce((A,T)=>A.add(T.position),new z).multiplyScalar(.3333333333333333);w=this.tmpV.set(_.side*4.4,ke.footY+.85,7),y=M}else{let M=s<d?0:ju(Math.min(1,(s-d)/(r==="lite"?.35:.6))),A=(this.dice[0].position.x+this.dice[1].position.x+this.dice[2].position.x)/3,T=(this.dice[0].position.z+this.dice[1].position.z+this.dice[2].position.z)/3,g=f.A.pos,E=f.A.look,F=r==="lite"?0:.18*(1-M),D=!0;if(m&&s>=_.t2){let U=ju(Math.min(1,(s-_.t2)/Math.max(.3,d-_.t2)));g=new z(-_.side*1.6,15.8,6.6).lerp(new z(-_.side*.9,13.2,5.6),U),E=new z(0,.3,.35),F=.1*(1-M),D=!1}if(w=this.tmpV.copy(g).lerp(p.pos,M),w.x+=A*F,w.z+=T*F*.5,y=E.clone().lerp(p.look,M),y.x+=A*F,y.z+=T*F*.6,D){let U=Math.max(this.dice[0].position.y,this.dice[1].position.y,this.dice[2].position.y),k=Math.max(0,U-2.6)*(1-M);y.y+=k*.55,w.y+=k*.35,w.z+=k*.25}if(m&&s>=_.tl&&s<_.tl+.2){let U=Math.min(.16,_.imp*.012)*(1-(s-_.tl)/.2);w.x+=Math.sin(s*90)*U,w.y+=Math.cos(s*77)*U*.6}}if(e.play&&e.from&&s<.3&&!(m&&s>=_.t1)){let M=ju(s/.3);w=e.from.pos.clone().lerp(w,M),y=e.from.look.clone().lerp(y,M)}this.cam.position.copy(w),this.cam.lookAt(y),this.lastLook=(this.lastLook||new z).copy(y),this.r.render(this.scene,this.cam);let x=this.fps;e.play&&s<d&&(x.t0||(x.t0=t),x.frames++,x.last=t),!e.revealed&&s>=d+.35&&(e.revealed=!0,e.play=s<d+.8?e.play:!1,document.querySelectorAll(".chin-stage.c3-wait").forEach(M=>M.classList.remove("c3-wait")),e.cue&&(s<d+1.2&&this.o.sfx&&this.o.sfx(e.cue.k),e.cue=null),x.t0&&x.last>x.t0&&(this.lastFps=Math.round((x.frames-1)/((x.last-x.t0)/1e3)),window.__c3fps=this.lastFps,this.lastFps<34&&this.r.getPixelRatio()>1&&(this.r.setPixelRatio(1),this.w=0)),x.t0=0,x.frames=0);let P=!e.play||s>=d+.7;if(e.play&&s<.35){this.kick();return}e.revealed&&P&&s>=i.n*vn||this.kick()}freeze(t){this.frozen=t,this.kick()}dispose(){this.dead=!0,cancelAnimationFrame(this.raf),clearTimeout(this.disposeT),this.scene.traverse(t=>{t.geometry&&t.geometry.dispose();let e=t.material;(Array.isArray(e)?e:e?[e]:[]).forEach(i=>{for(let r of["map","bumpMap"])i[r]&&i[r].dispose();i.dispose()})}),this.env&&this.env.dispose(),this.r.dispose();try{this.r.forceContextLoss()}catch{}this.canvas.parentNode&&this.canvas.parentNode.removeChild(this.canvas),this.cache.clear()}info(){return{fps:this.lastFps||null,hits:this.hits||0,dpr:this.r.getPixelRatio(),top:this.dice.map(t=>Vp([t.quaternion.x,t.quaternion.y,t.quaternion.z,t.quaternion.w])),playing:!!(this.cur&&this.cur.play&&!this.cur.revealed),cur:this.cur&&{key:this.cur.key,T:this.cur.sim.T,attempt:this.cur.sim.attempt,dice:this.cur.sim.dice,events:this.cur.sim.events.length}}}};async function HS(n={}){let t=document.createElement("canvas"),e=t.getContext("webgl2")||t.getContext("webgl");if(!e)throw new Error("no-webgl");try{e.getExtension("WEBGL_lose_context")?.loseContext()}catch{}return await Jb(),new Ku(n)}export{HS as create,Wp as simulate,qu as visualQuat};
