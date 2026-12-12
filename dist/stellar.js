(()=>{var bc=0,Xa=1,Ec=2;var qa=1,Tc=2,Mn=3,Fn=0,Fe=1,Ee=2,Gn=0,pi=1,Ya=2,$a=3,Za=4,pn=5,we=100,wc=101,Ac=102,Rc=103,Cc=104,Ic=200,Oe=201,Pc=202,Lc=203,Tr=204,Xi=205,Dc=206,Uc=207,Nc=208,Fc=209,Oc=210,Bc=211,kc=212,zc=213,Hc=214,Jr=0,jr=1,Qr=2,mi=3,to=4,eo=5,no=6,io=7,Ka=0,Vc=1,Gc=2,mn=0,Wc=1,Xc=2,qc=3,Yc=4,$c=5,Zc=6,Kc=7;var Ja=300,xi=301,_i=302,so=303,ro=304,Fs=306,qi=1e3,dn=1001,wr=1002,He=1003,Jc=1004;var Os=1005;var ye=1006,oo=1007;var Sn=1008;var Ge=1009,ja=1010,Qa=1011,ts=1012,ao=1013,si=1014,bn=1015,En=1016,lo=1017,co=1018,es=1020,tl=35902,el=35899,nl=1021,il=1022,Te=1023,Yi=1026,ns=1027,sl=1028,ho=1029,rl=1030,uo=1031;var fo=1033,Bs=33776,ks=33777,zs=33778,Hs=33779,po=35840,mo=35841,go=35842,vo=35843,xo=36196,_o=37492,yo=37496,Mo=37808,So=37809,bo=37810,Eo=37811,To=37812,wo=37813,Ao=37814,Ro=37815,Co=37816,Io=37817,Po=37818,Lo=37819,Do=37820,Uo=37821,No=36492,Fo=36494,Oo=36495,Bo=36283,ko=36284,zo=36285,Ho=36286;var xs=2300,Ar=2301,Er=2302,Ba=2400,ka=2401,za=2402;var jc=3200,Qc=3201;var th=0,eh=1,Wn="",Ze="srgb",On="srgb-linear",_s="linear",ee="srgb";var fi=7680;var Ha=519,nh=512,ih=513,sh=514,ol=515,rh=516,oh=517,ah=518,lh=519,Va=35044;var Vs="300 es",fn=2e3,ys=2001;var Bn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},Re=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pa=Math.PI/180,Rr=180/Math.PI;function Gs(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Re[i&255]+Re[i>>8&255]+Re[i>>16&255]+Re[i>>24&255]+"-"+Re[t&255]+Re[t>>8&255]+"-"+Re[t>>16&15|64]+Re[t>>24&255]+"-"+Re[e&63|128]+Re[e>>8&255]+"-"+Re[e>>16&255]+Re[e>>24&255]+Re[n&255]+Re[n>>8&255]+Re[n>>16&255]+Re[n>>24&255]).toLowerCase()}function qt(i,t,e){return Math.max(t,Math.min(e,i))}function Ru(i,t){return(i%t+t)%t}function ma(i,t,e){return(1-e)*i+e*t}function ds(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ze(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},kn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,l){let a=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],d=r[o+0],p=r[o+1],v=r[o+2],g=r[o+3];if(l===0){t[e+0]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(l===1){t[e+0]=d,t[e+1]=p,t[e+2]=v,t[e+3]=g;return}if(u!==g||a!==d||c!==p||h!==v){let m=1-l,f=a*d+c*p+h*v+u*g,_=f>=0?1:-1,M=1-f*f;if(M>Number.EPSILON){let C=Math.sqrt(M),A=Math.atan2(C,f*_);m=Math.sin(m*A)/C,l=Math.sin(l*A)/C}let b=l*_;if(a=a*m+d*b,c=c*m+p*b,h=h*m+v*b,u=u*m+g*b,m===1-l){let C=1/Math.sqrt(a*a+c*c+h*h+u*u);a*=C,c*=C,h*=C,u*=C}}t[e]=a,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,o){let l=n[s],a=n[s+1],c=n[s+2],h=n[s+3],u=r[o],d=r[o+1],p=r[o+2],v=r[o+3];return t[e]=l*v+h*u+a*p-c*d,t[e+1]=a*v+h*d+c*u-l*p,t[e+2]=c*v+h*p+l*d-a*u,t[e+3]=h*v-l*u-a*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,l=Math.cos,a=Math.sin,c=l(n/2),h=l(s/2),u=l(r/2),d=a(n/2),p=a(s/2),v=a(r/2);switch(o){case"XYZ":this._x=d*h*u+c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u-d*p*v;break;case"YXZ":this._x=d*h*u+c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u+d*p*v;break;case"ZXY":this._x=d*h*u-c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u-d*p*v;break;case"ZYX":this._x=d*h*u-c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u+d*p*v;break;case"YZX":this._x=d*h*u+c*p*v,this._y=c*p*u+d*h*v,this._z=c*h*v-d*p*u,this._w=c*h*u-d*p*v;break;case"XZY":this._x=d*h*u-c*p*v,this._y=c*p*u-d*h*v,this._z=c*h*v+d*p*u,this._w=c*h*u+d*p*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],l=e[5],a=e[9],c=e[2],h=e[6],u=e[10],d=n+l+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-a)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(n>l&&n>u){let p=2*Math.sqrt(1+n-l-u);this._w=(h-a)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(l>u){let p=2*Math.sqrt(1+l-n-u);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(a+h)/p}else{let p=2*Math.sqrt(1+u-n-l);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(a+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(qt(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,l=e._x,a=e._y,c=e._z,h=e._w;return this._x=n*h+o*l+s*c-r*a,this._y=s*h+o*a+r*l-n*c,this._z=r*h+o*c+n*a-s*l,this._w=o*h-n*l-s*a-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,l=o*t._w+n*t._x+s*t._y+r*t._z;if(l<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,l=-l):this.copy(t),l>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let a=1-l*l;if(a<=Number.EPSILON){let p=1-e;return this._w=p*o+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(a),h=Math.atan2(c,l),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=o*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,l=t.z,a=t.w,c=2*(o*s-l*n),h=2*(l*e-r*s),u=2*(r*n-o*e);return this.x=e+a*c+o*u-l*h,this.y=n+a*h+l*c-r*u,this.z=s+a*u+r*h-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,l=e.y,a=e.z;return this.x=s*a-r*l,this.y=r*o-n*a,this.z=n*l-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return ga.copy(this).projectOnVector(t),this.sub(ga)}reflect(t){return this.sub(ga.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(qt(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ga=new U,tc=new kn,zt=class i{constructor(t,e,n,s,r,o,l,a,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c)}set(t,e,n,s,r,o,l,a,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=l,h[3]=e,h[4]=r,h[5]=a,h[6]=n,h[7]=o,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[3],a=n[6],c=n[1],h=n[4],u=n[7],d=n[2],p=n[5],v=n[8],g=s[0],m=s[3],f=s[6],_=s[1],M=s[4],b=s[7],C=s[2],A=s[5],P=s[8];return r[0]=o*g+l*_+a*C,r[3]=o*m+l*M+a*A,r[6]=o*f+l*b+a*P,r[1]=c*g+h*_+u*C,r[4]=c*m+h*M+u*A,r[7]=c*f+h*b+u*P,r[2]=d*g+p*_+v*C,r[5]=d*m+p*M+v*A,r[8]=d*f+p*b+v*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8];return e*o*h-e*l*c-n*r*h+n*l*a+s*r*c-s*o*a}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=h*o-l*c,d=l*a-h*r,p=c*r-o*a,v=e*u+n*d+s*p;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let g=1/v;return t[0]=u*g,t[1]=(s*c-h*n)*g,t[2]=(l*n-s*o)*g,t[3]=d*g,t[4]=(h*e-s*a)*g,t[5]=(s*r-l*e)*g,t[6]=p*g,t[7]=(n*a-c*e)*g,t[8]=(o*e-n*r)*g,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,l){let a=Math.cos(r),c=Math.sin(r);return this.set(n*a,n*c,-n*(a*o+c*l)+o+t,-s*c,s*a,-s*(-c*o+a*l)+l+e,0,0,1),this}scale(t,e){return this.premultiply(va.makeScale(t,e)),this}rotate(t){return this.premultiply(va.makeRotation(-t)),this}translate(t,e){return this.premultiply(va.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},va=new zt;function al(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Ms(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ch(){let i=Ms("canvas");return i.style.display="block",i}var ec={};function $i(i){i in ec||(ec[i]=!0,console.warn(i))}function hh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var nc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cu(){let i={enabled:!0,workingColorSpace:On,spaces:{},convert:function(s,r,o){return this.enabled===!1||r===o||!r||!o||(this.spaces[r].transfer===ee&&(s.r=Nn(s.r),s.g=Nn(s.g),s.b=Nn(s.b)),this.spaces[r].primaries!==this.spaces[o].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===ee&&(s.r=Wi(s.r),s.g=Wi(s.g),s.b=Wi(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Wn?_s:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,o){return s.copy(this.spaces[r].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(s,r)},toWorkingColorSpace:function(s,r){return $i("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(s,r)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[On]:{primaries:t,whitePoint:n,transfer:_s,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Ze},outputColorSpaceConfig:{drawingBufferColorSpace:Ze}},[Ze]:{primaries:t,whitePoint:n,transfer:ee,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Ze}}}),i}var Jt=Cu();function Nn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Wi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Li,Cr=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{Li===void 0&&(Li=Ms("canvas")),Li.width=t.width,Li.height=t.height;let s=Li.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=Li}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ms("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Nn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Nn(e[n]/255)*255):e[n]=Nn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Iu=0,Zi=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Iu++}),this.uuid=Gs(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,l=s.length;o<l;o++)s[o].isDataTexture?r.push(xa(s[o].image)):r.push(xa(s[o]))}else r=xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Cr.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Pu=0,_a=new U,Ve=class i extends Bn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=dn,s=dn,r=ye,o=Sn,l=Te,a=Ge,c=i.DEFAULT_ANISOTROPY,h=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=Gs(),this.name="",this.source=new Zi(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=l,this.internalFormat=null,this.type=a,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(_a).x}get height(){return this.source.getSize(_a).y}get depth(){return this.source.getSize(_a).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Ja)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case qi:t.x=t.x-Math.floor(t.x);break;case dn:t.x=t.x<0?0:1;break;case wr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case qi:t.y=t.y-Math.floor(t.y);break;case dn:t.y=t.y<0?0:1;break;case wr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ve.DEFAULT_IMAGE=null;Ve.DEFAULT_MAPPING=Ja;Ve.DEFAULT_ANISOTROPY=1;var me=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,a=t.elements,c=a[0],h=a[4],u=a[8],d=a[1],p=a[5],v=a[9],g=a[2],m=a[6],f=a[10];if(Math.abs(h-d)<.01&&Math.abs(u-g)<.01&&Math.abs(v-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+g)<.1&&Math.abs(v+m)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(p+1)/2,C=(f+1)/2,A=(h+d)/4,P=(u+g)/4,N=(v+m)/4;return M>b&&M>C?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=A/n,r=P/n):b>C?b<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),n=A/s,r=N/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=P/r,s=N/r),this.set(n,s,r,e),this}let _=Math.sqrt((m-v)*(m-v)+(u-g)*(u-g)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-v)/_,this.y=(u-g)/_,this.z=(d-h)/_,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=qt(this.x,t.x,e.x),this.y=qt(this.y,t.y,e.y),this.z=qt(this.z,t.z,e.z),this.w=qt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=qt(this.x,t,e),this.y=qt(this.y,t,e),this.z=qt(this.z,t,e),this.w=qt(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(qt(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ir=class extends Bn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new me(0,0,t,e),this.scissorTest=!1,this.viewport=new me(0,0,t,e);let s={width:t,height:e,depth:n.depth},r=new Ve(s);this.textures=[];let o=n.count;for(let l=0;l<o;l++)this.textures[l]=r.clone(),this.textures[l].isRenderTargetTexture=!0,this.textures[l].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n,this.textures[s].isArrayTexture=this.textures[s].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Zi(s)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},sn=class extends Ir{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ss=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ki=class extends Ve{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=dn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qn=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(cn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(cn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=cn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,l=r.count;o<l;o++)t.isMesh===!0?t.getVertexPosition(o,cn):cn.fromBufferAttribute(r,o),cn.applyMatrix4(t.matrixWorld),this.expandByPoint(cn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),nr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),nr.copy(n.boundingBox)),nr.applyMatrix4(t.matrixWorld),this.union(nr)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,cn),cn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(fs),ir.subVectors(this.max,fs),Di.subVectors(t.a,fs),Ui.subVectors(t.b,fs),Ni.subVectors(t.c,fs),qn.subVectors(Ui,Di),Yn.subVectors(Ni,Ui),ci.subVectors(Di,Ni);let e=[0,-qn.z,qn.y,0,-Yn.z,Yn.y,0,-ci.z,ci.y,qn.z,0,-qn.x,Yn.z,0,-Yn.x,ci.z,0,-ci.x,-qn.y,qn.x,0,-Yn.y,Yn.x,0,-ci.y,ci.x,0];return!ya(e,Di,Ui,Ni,ir)||(e=[1,0,0,0,1,0,0,0,1],!ya(e,Di,Ui,Ni,ir))?!1:(sr.crossVectors(qn,Yn),e=[sr.x,sr.y,sr.z],ya(e,Di,Ui,Ni,ir))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,cn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(cn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Cn=[new U,new U,new U,new U,new U,new U,new U,new U],cn=new U,nr=new Qn,Di=new U,Ui=new U,Ni=new U,qn=new U,Yn=new U,ci=new U,fs=new U,ir=new U,sr=new U,hi=new U;function ya(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){hi.fromArray(i,r);let l=s.x*Math.abs(hi.x)+s.y*Math.abs(hi.y)+s.z*Math.abs(hi.z),a=t.dot(hi),c=e.dot(hi),h=n.dot(hi);if(Math.max(-Math.max(a,c,h),Math.min(a,c,h))>l)return!1}return!0}var Lu=new Qn,ps=new U,Ma=new U,ti=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Lu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ps.subVectors(t,this.center);let e=ps.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ps,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ma.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ps.copy(t.center).add(Ma)),this.expandByPoint(ps.copy(t.center).sub(Ma))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},In=new U,Sa=new U,rr=new U,$n=new U,ba=new U,or=new U,Ea=new U,Ji=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,In)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=In.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(In.copy(this.origin).addScaledVector(this.direction,e),In.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Sa.copy(t).add(e).multiplyScalar(.5),rr.copy(e).sub(t).normalize(),$n.copy(this.origin).sub(Sa);let r=t.distanceTo(e)*.5,o=-this.direction.dot(rr),l=$n.dot(this.direction),a=-$n.dot(rr),c=$n.lengthSq(),h=Math.abs(1-o*o),u,d,p,v;if(h>0)if(u=o*a-l,d=o*l-a,v=r*h,u>=0)if(d>=-v)if(d<=v){let g=1/h;u*=g,d*=g,p=u*(u+o*d+2*l)+d*(o*u+d+2*a)+c}else d=r,u=Math.max(0,-(o*d+l)),p=-u*u+d*(d+2*a)+c;else d=-r,u=Math.max(0,-(o*d+l)),p=-u*u+d*(d+2*a)+c;else d<=-v?(u=Math.max(0,-(-o*r+l)),d=u>0?-r:Math.min(Math.max(-r,-a),r),p=-u*u+d*(d+2*a)+c):d<=v?(u=0,d=Math.min(Math.max(-r,-a),r),p=d*(d+2*a)+c):(u=Math.max(0,-(o*r+l)),d=u>0?r:Math.min(Math.max(-r,-a),r),p=-u*u+d*(d+2*a)+c);else d=o>0?-r:r,u=Math.max(0,-(o*d+l)),p=-u*u+d*(d+2*a)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Sa).addScaledVector(rr,d),p}intersectSphere(t,e){In.subVectors(t.center,this.origin);let n=In.dot(this.direction),s=In.dot(In)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),l=n-o,a=n+o;return a<0?null:l<0?this.at(a,e):this.at(l,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,l,a,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(n=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,o=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,o=(t.min.y-d.y)*h),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),u>=0?(l=(t.min.z-d.z)*u,a=(t.max.z-d.z)*u):(l=(t.max.z-d.z)*u,a=(t.min.z-d.z)*u),n>a||l>s)||((l>n||n!==n)&&(n=l),(a<s||s!==s)&&(s=a),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,In)!==null}intersectTriangle(t,e,n,s,r){ba.subVectors(e,t),or.subVectors(n,t),Ea.crossVectors(ba,or);let o=this.direction.dot(Ea),l;if(o>0){if(s)return null;l=1}else if(o<0)l=-1,o=-o;else return null;$n.subVectors(this.origin,t);let a=l*this.direction.dot(or.crossVectors($n,or));if(a<0)return null;let c=l*this.direction.dot(ba.cross($n));if(c<0||a+c>o)return null;let h=-l*$n.dot(Ea);return h<0?null:this.at(h/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ve=class i{constructor(t,e,n,s,r,o,l,a,c,h,u,d,p,v,g,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,l,a,c,h,u,d,p,v,g,m)}set(t,e,n,s,r,o,l,a,c,h,u,d,p,v,g,m){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=s,f[1]=r,f[5]=o,f[9]=l,f[13]=a,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=v,f[11]=g,f[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Fi.setFromMatrixColumn(t,0).length(),r=1/Fi.setFromMatrixColumn(t,1).length(),o=1/Fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),l=Math.sin(n),a=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=o*h,p=o*u,v=l*h,g=l*u;e[0]=a*h,e[4]=-a*u,e[8]=c,e[1]=p+v*c,e[5]=d-g*c,e[9]=-l*a,e[2]=g-d*c,e[6]=v+p*c,e[10]=o*a}else if(t.order==="YXZ"){let d=a*h,p=a*u,v=c*h,g=c*u;e[0]=d+g*l,e[4]=v*l-p,e[8]=o*c,e[1]=o*u,e[5]=o*h,e[9]=-l,e[2]=p*l-v,e[6]=g+d*l,e[10]=o*a}else if(t.order==="ZXY"){let d=a*h,p=a*u,v=c*h,g=c*u;e[0]=d-g*l,e[4]=-o*u,e[8]=v+p*l,e[1]=p+v*l,e[5]=o*h,e[9]=g-d*l,e[2]=-o*c,e[6]=l,e[10]=o*a}else if(t.order==="ZYX"){let d=o*h,p=o*u,v=l*h,g=l*u;e[0]=a*h,e[4]=v*c-p,e[8]=d*c+g,e[1]=a*u,e[5]=g*c+d,e[9]=p*c-v,e[2]=-c,e[6]=l*a,e[10]=o*a}else if(t.order==="YZX"){let d=o*a,p=o*c,v=l*a,g=l*c;e[0]=a*h,e[4]=g-d*u,e[8]=v*u+p,e[1]=u,e[5]=o*h,e[9]=-l*h,e[2]=-c*h,e[6]=p*u+v,e[10]=d-g*u}else if(t.order==="XZY"){let d=o*a,p=o*c,v=l*a,g=l*c;e[0]=a*h,e[4]=-u,e[8]=c*h,e[1]=d*u+g,e[5]=o*h,e[9]=p*u-v,e[2]=v*u-p,e[6]=l*h,e[10]=g*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Du,t,Uu)}lookAt(t,e,n){let s=this.elements;return Ye.subVectors(t,e),Ye.lengthSq()===0&&(Ye.z=1),Ye.normalize(),Zn.crossVectors(n,Ye),Zn.lengthSq()===0&&(Math.abs(n.z)===1?Ye.x+=1e-4:Ye.z+=1e-4,Ye.normalize(),Zn.crossVectors(n,Ye)),Zn.normalize(),ar.crossVectors(Ye,Zn),s[0]=Zn.x,s[4]=ar.x,s[8]=Ye.x,s[1]=Zn.y,s[5]=ar.y,s[9]=Ye.y,s[2]=Zn.z,s[6]=ar.z,s[10]=Ye.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],l=n[4],a=n[8],c=n[12],h=n[1],u=n[5],d=n[9],p=n[13],v=n[2],g=n[6],m=n[10],f=n[14],_=n[3],M=n[7],b=n[11],C=n[15],A=s[0],P=s[4],N=s[8],E=s[12],S=s[1],R=s[5],D=s[9],z=s[13],H=s[2],G=s[6],q=s[10],Q=s[14],Y=s[3],tt=s[7],lt=s[11],bt=s[15];return r[0]=o*A+l*S+a*H+c*Y,r[4]=o*P+l*R+a*G+c*tt,r[8]=o*N+l*D+a*q+c*lt,r[12]=o*E+l*z+a*Q+c*bt,r[1]=h*A+u*S+d*H+p*Y,r[5]=h*P+u*R+d*G+p*tt,r[9]=h*N+u*D+d*q+p*lt,r[13]=h*E+u*z+d*Q+p*bt,r[2]=v*A+g*S+m*H+f*Y,r[6]=v*P+g*R+m*G+f*tt,r[10]=v*N+g*D+m*q+f*lt,r[14]=v*E+g*z+m*Q+f*bt,r[3]=_*A+M*S+b*H+C*Y,r[7]=_*P+M*R+b*G+C*tt,r[11]=_*N+M*D+b*q+C*lt,r[15]=_*E+M*z+b*Q+C*bt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],l=t[5],a=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],v=t[3],g=t[7],m=t[11],f=t[15];return v*(+r*a*u-s*c*u-r*l*d+n*c*d+s*l*p-n*a*p)+g*(+e*a*p-e*c*d+r*o*d-s*o*p+s*c*h-r*a*h)+m*(+e*c*u-e*l*p-r*o*u+n*o*p+r*l*h-n*c*h)+f*(-s*l*h-e*a*u+e*l*d+s*o*u-n*o*d+n*a*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],l=t[5],a=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],v=t[12],g=t[13],m=t[14],f=t[15],_=u*m*c-g*d*c+g*a*p-l*m*p-u*a*f+l*d*f,M=v*d*c-h*m*c-v*a*p+o*m*p+h*a*f-o*d*f,b=h*g*c-v*u*c+v*l*p-o*g*p-h*l*f+o*u*f,C=v*u*a-h*g*a-v*l*d+o*g*d+h*l*m-o*u*m,A=e*_+n*M+s*b+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/A;return t[0]=_*P,t[1]=(g*d*r-u*m*r-g*s*p+n*m*p+u*s*f-n*d*f)*P,t[2]=(l*m*r-g*a*r+g*s*c-n*m*c-l*s*f+n*a*f)*P,t[3]=(u*a*r-l*d*r-u*s*c+n*d*c+l*s*p-n*a*p)*P,t[4]=M*P,t[5]=(h*m*r-v*d*r+v*s*p-e*m*p-h*s*f+e*d*f)*P,t[6]=(v*a*r-o*m*r-v*s*c+e*m*c+o*s*f-e*a*f)*P,t[7]=(o*d*r-h*a*r+h*s*c-e*d*c-o*s*p+e*a*p)*P,t[8]=b*P,t[9]=(v*u*r-h*g*r-v*n*p+e*g*p+h*n*f-e*u*f)*P,t[10]=(o*g*r-v*l*r+v*n*c-e*g*c-o*n*f+e*l*f)*P,t[11]=(h*l*r-o*u*r-h*n*c+e*u*c+o*n*p-e*l*p)*P,t[12]=C*P,t[13]=(h*g*s-v*u*s+v*n*d-e*g*d-h*n*m+e*u*m)*P,t[14]=(v*l*s-o*g*s-v*n*a+e*g*a+o*n*m-e*l*m)*P,t[15]=(o*u*s-h*l*s+h*n*a-e*u*a-o*n*d+e*l*d)*P,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,l=t.y,a=t.z,c=r*o,h=r*l;return this.set(c*o+n,c*l-s*a,c*a+s*l,0,c*l+s*a,h*l+n,h*a-s*o,0,c*a-s*l,h*a+s*o,r*a*a+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,l=e._z,a=e._w,c=r+r,h=o+o,u=l+l,d=r*c,p=r*h,v=r*u,g=o*h,m=o*u,f=l*u,_=a*c,M=a*h,b=a*u,C=n.x,A=n.y,P=n.z;return s[0]=(1-(g+f))*C,s[1]=(p+b)*C,s[2]=(v-M)*C,s[3]=0,s[4]=(p-b)*A,s[5]=(1-(d+f))*A,s[6]=(m+_)*A,s[7]=0,s[8]=(v+M)*P,s[9]=(m-_)*P,s[10]=(1-(d+g))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Fi.set(s[0],s[1],s[2]).length(),o=Fi.set(s[4],s[5],s[6]).length(),l=Fi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hn.copy(this);let c=1/r,h=1/o,u=1/l;return hn.elements[0]*=c,hn.elements[1]*=c,hn.elements[2]*=c,hn.elements[4]*=h,hn.elements[5]*=h,hn.elements[6]*=h,hn.elements[8]*=u,hn.elements[9]*=u,hn.elements[10]*=u,e.setFromRotationMatrix(hn),n.x=r,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,o,l=fn,a=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s),v,g;if(a)v=r/(o-r),g=o*r/(o-r);else if(l===fn)v=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(l===ys)v=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,l=fn,a=!1){let c=this.elements,h=2/(e-t),u=2/(n-s),d=-(e+t)/(e-t),p=-(n+s)/(n-s),v,g;if(a)v=1/(o-r),g=o/(o-r);else if(l===fn)v=-2/(o-r),g=-(o+r)/(o-r);else if(l===ys)v=-1/(o-r),g=-r/(o-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+l);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=v,c[14]=g,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Fi=new U,hn=new ve,Du=new U(0,0,0),Uu=new U(1,1,1),Zn=new U,ar=new U,Ye=new U,sc=new ve,rc=new kn,yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],l=s[8],a=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(l,p),this._z=Math.atan2(a,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(a,r));break;case"ZYX":this._y=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(a,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(l,p));break;case"XZY":this._z=Math.asin(-qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(l,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rc.setFromEuler(this),this.setFromQuaternion(rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yn.DEFAULT_ORDER="XYZ";var bs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Nu=0,oc=new U,Oi=new kn,Pn=new ve,lr=new U,ms=new U,Fu=new U,Ou=new kn,ac=new U(1,0,0),lc=new U(0,1,0),cc=new U(0,0,1),hc={type:"added"},Bu={type:"removed"},Bi={type:"childadded",child:null},Ta={type:"childremoved",child:null},Pe=class i extends Bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=Gs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new U,e=new yn,n=new kn,s=new U(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ve},normalMatrix:{value:new zt}}),this.matrix=new ve,this.matrixWorld=new ve,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.multiply(Oi),this}rotateOnWorldAxis(t,e){return Oi.setFromAxisAngle(t,e),this.quaternion.premultiply(Oi),this}rotateX(t){return this.rotateOnAxis(ac,t)}rotateY(t){return this.rotateOnAxis(lc,t)}rotateZ(t){return this.rotateOnAxis(cc,t)}translateOnAxis(t,e){return oc.copy(t).applyQuaternion(this.quaternion),this.position.add(oc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ac,t)}translateY(t){return this.translateOnAxis(lc,t)}translateZ(t){return this.translateOnAxis(cc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?lr.copy(t):lr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),ms.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Pn.lookAt(ms,lr,this.up):Pn.lookAt(lr,ms,this.up),this.quaternion.setFromRotationMatrix(Pn),s&&(Pn.extractRotation(s.matrixWorld),Oi.setFromRotationMatrix(Pn),this.quaternion.premultiply(Oi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Bu),Ta.child=t,this.dispatchEvent(Ta),Ta.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(Pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hc),Bi.child=t,this.dispatchEvent(Bi),Bi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,t,Fu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ms,Ou,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(l=>({...l,boundingBox:l.boundingBox?l.boundingBox.toJSON():void 0,boundingSphere:l.boundingSphere?l.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(l=>({...l})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(l,a){return l[a.uuid]===void 0&&(l[a.uuid]=a.toJSON(t)),a.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let l=this.geometry.parameters;if(l!==void 0&&l.shapes!==void 0){let a=l.shapes;if(Array.isArray(a))for(let c=0,h=a.length;c<h;c++){let u=a[c];r(t.shapes,u)}else r(t.shapes,a)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let l=[];for(let a=0,c=this.material.length;a<c;a++)l.push(r(t.materials,this.material[a]));s.material=l}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let l=0;l<this.children.length;l++)s.children.push(this.children[l].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let l=0;l<this.animations.length;l++){let a=this.animations[l];s.animations.push(r(t.animations,a))}}if(e){let l=o(t.geometries),a=o(t.materials),c=o(t.textures),h=o(t.images),u=o(t.shapes),d=o(t.skeletons),p=o(t.animations),v=o(t.nodes);l.length>0&&(n.geometries=l),a.length>0&&(n.materials=a),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),v.length>0&&(n.nodes=v)}return n.object=s,n;function o(l){let a=[];for(let c in l){let h=l[c];delete h.metadata,a.push(h)}return a}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Pe.DEFAULT_UP=new U(0,1,0);Pe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var un=new U,Ln=new U,wa=new U,Dn=new U,ki=new U,zi=new U,uc=new U,Aa=new U,Ra=new U,Ca=new U,Ia=new me,Pa=new me,La=new me,jn=class i{constructor(t=new U,e=new U,n=new U){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),un.subVectors(t,e),s.cross(un);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){un.subVectors(s,e),Ln.subVectors(n,e),wa.subVectors(t,e);let o=un.dot(un),l=un.dot(Ln),a=un.dot(wa),c=Ln.dot(Ln),h=Ln.dot(wa),u=o*c-l*l;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*a-l*h)*d,v=(o*h-l*a)*d;return r.set(1-p-v,v,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,o,l,a){return this.getBarycoord(t,e,n,s,Dn)===null?(a.x=0,a.y=0,"z"in a&&(a.z=0),"w"in a&&(a.w=0),null):(a.setScalar(0),a.addScaledVector(r,Dn.x),a.addScaledVector(o,Dn.y),a.addScaledVector(l,Dn.z),a)}static getInterpolatedAttribute(t,e,n,s,r,o){return Ia.setScalar(0),Pa.setScalar(0),La.setScalar(0),Ia.fromBufferAttribute(t,e),Pa.fromBufferAttribute(t,n),La.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ia,r.x),o.addScaledVector(Pa,r.y),o.addScaledVector(La,r.z),o}static isFrontFacing(t,e,n,s){return un.subVectors(n,e),Ln.subVectors(t,e),un.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return un.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),un.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,l;ki.subVectors(s,n),zi.subVectors(r,n),Aa.subVectors(t,n);let a=ki.dot(Aa),c=zi.dot(Aa);if(a<=0&&c<=0)return e.copy(n);Ra.subVectors(t,s);let h=ki.dot(Ra),u=zi.dot(Ra);if(h>=0&&u<=h)return e.copy(s);let d=a*u-h*c;if(d<=0&&a>=0&&h<=0)return o=a/(a-h),e.copy(n).addScaledVector(ki,o);Ca.subVectors(t,r);let p=ki.dot(Ca),v=zi.dot(Ca);if(v>=0&&p<=v)return e.copy(r);let g=p*c-a*v;if(g<=0&&c>=0&&v<=0)return l=c/(c-v),e.copy(n).addScaledVector(zi,l);let m=h*v-p*u;if(m<=0&&u-h>=0&&p-v>=0)return uc.subVectors(r,s),l=(u-h)/(u-h+(p-v)),e.copy(s).addScaledVector(uc,l);let f=1/(m+g+d);return o=g*f,l=d*f,e.copy(n).addScaledVector(ki,o).addScaledVector(zi,l)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Kn={h:0,s:0,l:0},cr={h:0,s:0,l:0};function Da(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var jt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=Ru(t,1),e=qt(e,0,1),n=qt(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Da(o,r,t+1/3),this.g=Da(o,r,t),this.b=Da(o,r,t-1/3)}return Jt.colorSpaceToWorking(this,s),this}setStyle(t,e=Ze){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],l=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(l))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ze){let n=uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Nn(t.r),this.g=Nn(t.g),this.b=Nn(t.b),this}copyLinearToSRGB(t){return this.r=Wi(t.r),this.g=Wi(t.g),this.b=Wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ze){return Jt.workingToColorSpace(Ce.copy(this),t),Math.round(qt(Ce.r*255,0,255))*65536+Math.round(qt(Ce.g*255,0,255))*256+Math.round(qt(Ce.b*255,0,255))}getHexString(t=Ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.workingToColorSpace(Ce.copy(this),e);let n=Ce.r,s=Ce.g,r=Ce.b,o=Math.max(n,s,r),l=Math.min(n,s,r),a,c,h=(l+o)/2;if(l===o)a=0,c=0;else{let u=o-l;switch(c=h<=.5?u/(o+l):u/(2-o-l),o){case n:a=(s-r)/u+(s<r?6:0);break;case s:a=(r-n)/u+2;break;case r:a=(n-s)/u+4;break}a/=6}return t.h=a,t.s=c,t.l=h,t}getRGB(t,e=Jt.workingColorSpace){return Jt.workingToColorSpace(Ce.copy(this),e),t.r=Ce.r,t.g=Ce.g,t.b=Ce.b,t}getStyle(t=Ze){Jt.workingToColorSpace(Ce.copy(this),t);let e=Ce.r,n=Ce.g,s=Ce.b;return t!==Ze?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Kn),this.setHSL(Kn.h+t,Kn.s+e,Kn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Kn),t.getHSL(cr);let n=ma(Kn.h,cr.h,e),s=ma(Kn.s,cr.s,e),r=ma(Kn.l,cr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ce=new jt;jt.NAMES=uh;var ku=0,zn=class extends Bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ku++}),this.uuid=Gs(),this.name="",this.type="Material",this.blending=pi,this.side=Fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Tr,this.blendDst=Xi,this.blendEquation=we,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new jt(0,0,0),this.blendAlpha=0,this.depthFunc=mi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ha,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fi,this.stencilZFail=fi,this.stencilZPass=fi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==pi&&(n.blending=this.blending),this.side!==Fn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Tr&&(n.blendSrc=this.blendSrc),this.blendDst!==Xi&&(n.blendDst=this.blendDst),this.blendEquation!==we&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==mi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ha&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==fi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==fi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let l in r){let a=r[l];delete a.metadata,o.push(a)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Es=class extends zn{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yn,this.combine=Ka,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Un=zu();function zu(){let i=new ArrayBuffer(4),t=new Float32Array(i),e=new Uint32Array(i),n=new Uint32Array(512),s=new Uint32Array(512);for(let a=0;a<256;++a){let c=a-127;c<-27?(n[a]=0,n[a|256]=32768,s[a]=24,s[a|256]=24):c<-14?(n[a]=1024>>-c-14,n[a|256]=1024>>-c-14|32768,s[a]=-c-1,s[a|256]=-c-1):c<=15?(n[a]=c+15<<10,n[a|256]=c+15<<10|32768,s[a]=13,s[a|256]=13):c<128?(n[a]=31744,n[a|256]=64512,s[a]=24,s[a|256]=24):(n[a]=31744,n[a|256]=64512,s[a]=13,s[a|256]=13)}let r=new Uint32Array(2048),o=new Uint32Array(64),l=new Uint32Array(64);for(let a=1;a<1024;++a){let c=a<<13,h=0;for(;(c&8388608)===0;)c<<=1,h-=8388608;c&=-8388609,h+=947912704,r[a]=c|h}for(let a=1024;a<2048;++a)r[a]=939524096+(a-1024<<13);for(let a=1;a<31;++a)o[a]=a<<23;o[31]=1199570944,o[32]=2147483648;for(let a=33;a<63;++a)o[a]=2147483648+(a-32<<23);o[63]=3347054592;for(let a=1;a<64;++a)a!==32&&(l[a]=1024);return{floatView:t,uint32View:e,baseTable:n,shiftTable:s,mantissaTable:r,exponentTable:o,offsetTable:l}}function Hu(i){Math.abs(i)>65504&&console.warn("THREE.DataUtils.toHalfFloat(): Value out of range."),i=qt(i,-65504,65504),Un.floatView[0]=i;let t=Un.uint32View[0],e=t>>23&511;return Un.baseTable[e]+((t&8388607)>>Un.shiftTable[e])}function Vu(i){let t=i>>10;return Un.uint32View[0]=Un.mantissaTable[Un.offsetTable[t]+(i&1023)]+Un.exponentTable[t],Un.floatView[0]}var ei=class{static toHalfFloat(t){return Hu(t)}static fromHalfFloat(t){return Vu(t)}},_e=new U,hr=new Yt,Gu=0,Gt=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Gu++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Va,this.updateRanges=[],this.gpuType=bn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)hr.fromBufferAttribute(this,e),hr.applyMatrix3(t),this.setXY(e,hr.x,hr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ds(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ze(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ds(e,this.array)),e}setX(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ds(e,this.array)),e}setY(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ds(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ds(e,this.array)),e}setW(t,e){return this.normalized&&(e=ze(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ze(e,this.array),n=ze(n,this.array),s=ze(s,this.array),r=ze(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Va&&(t.usage=this.usage),t}};var Ts=class extends Gt{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var ws=class extends Gt{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ne=class extends Gt{constructor(t,e,n){super(new Float32Array(t),e,n)}},Wu=0,nn=new ve,Ua=new Pe,Hi=new U,$e=new Qn,gs=new Qn,be=new U,ce=class i extends Bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Wu++}),this.uuid=Gs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(al(t)?ws:Ts)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return nn.makeRotationFromQuaternion(t),this.applyMatrix4(nn),this}rotateX(t){return nn.makeRotationX(t),this.applyMatrix4(nn),this}rotateY(t){return nn.makeRotationY(t),this.applyMatrix4(nn),this}rotateZ(t){return nn.makeRotationZ(t),this.applyMatrix4(nn),this}translate(t,e,n){return nn.makeTranslation(t,e,n),this.applyMatrix4(nn),this}scale(t,e,n){return nn.makeScale(t,e,n),this.applyMatrix4(nn),this}lookAt(t){return Ua.lookAt(t),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hi).negate(),this.translate(Hi.x,Hi.y,Hi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ne(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];$e.setFromBufferAttribute(r),this.morphTargetsRelative?(be.addVectors(this.boundingBox.min,$e.min),this.boundingBox.expandByPoint(be),be.addVectors(this.boundingBox.max,$e.max),this.boundingBox.expandByPoint(be)):(this.boundingBox.expandByPoint($e.min),this.boundingBox.expandByPoint($e.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ti);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let n=this.boundingSphere.center;if($e.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let l=e[r];gs.setFromBufferAttribute(l),this.morphTargetsRelative?(be.addVectors($e.min,gs.min),$e.expandByPoint(be),be.addVectors($e.max,gs.max),$e.expandByPoint(be)):($e.expandByPoint(gs.min),$e.expandByPoint(gs.max))}$e.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)be.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(be));if(e)for(let r=0,o=e.length;r<o;r++){let l=e[r],a=this.morphTargetsRelative;for(let c=0,h=l.count;c<h;c++)be.fromBufferAttribute(l,c),a&&(Hi.fromBufferAttribute(t,c),be.add(Hi)),s=Math.max(s,n.distanceToSquared(be))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Gt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),l=[],a=[];for(let N=0;N<n.count;N++)l[N]=new U,a[N]=new U;let c=new U,h=new U,u=new U,d=new Yt,p=new Yt,v=new Yt,g=new U,m=new U;function f(N,E,S){c.fromBufferAttribute(n,N),h.fromBufferAttribute(n,E),u.fromBufferAttribute(n,S),d.fromBufferAttribute(r,N),p.fromBufferAttribute(r,E),v.fromBufferAttribute(r,S),h.sub(c),u.sub(c),p.sub(d),v.sub(d);let R=1/(p.x*v.y-v.x*p.y);isFinite(R)&&(g.copy(h).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-v.x).multiplyScalar(R),l[N].add(g),l[E].add(g),l[S].add(g),a[N].add(m),a[E].add(m),a[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let N=0,E=_.length;N<E;++N){let S=_[N],R=S.start,D=S.count;for(let z=R,H=R+D;z<H;z+=3)f(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let M=new U,b=new U,C=new U,A=new U;function P(N){C.fromBufferAttribute(s,N),A.copy(C);let E=l[N];M.copy(E),M.sub(C.multiplyScalar(C.dot(E))).normalize(),b.crossVectors(A,E);let R=b.dot(a[N])<0?-1:1;o.setXYZW(N,M.x,M.y,M.z,R)}for(let N=0,E=_.length;N<E;++N){let S=_[N],R=S.start,D=S.count;for(let z=R,H=R+D;z<H;z+=3)P(t.getX(z+0)),P(t.getX(z+1)),P(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Gt(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let s=new U,r=new U,o=new U,l=new U,a=new U,c=new U,h=new U,u=new U;if(t)for(let d=0,p=t.count;d<p;d+=3){let v=t.getX(d+0),g=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,v),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,m),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),l.fromBufferAttribute(n,v),a.fromBufferAttribute(n,g),c.fromBufferAttribute(n,m),l.add(h),a.add(h),c.add(h),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),o.fromBufferAttribute(e,d+2),h.subVectors(o,r),u.subVectors(s,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)be.fromBufferAttribute(t,e),be.normalize(),t.setXYZ(e,be.x,be.y,be.z)}toNonIndexed(){function t(l,a){let c=l.array,h=l.itemSize,u=l.normalized,d=new c.constructor(a.length*h),p=0,v=0;for(let g=0,m=a.length;g<m;g++){l.isInterleavedBufferAttribute?p=a[g]*l.data.stride+l.offset:p=a[g]*h;for(let f=0;f<h;f++)d[v++]=c[p++]}return new Gt(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let l in s){let a=s[l],c=t(a,n);e.setAttribute(l,c)}let r=this.morphAttributes;for(let l in r){let a=[],c=r[l];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,n);a.push(p)}e.morphAttributes[l]=a}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let l=0,a=o.length;l<a;l++){let c=o[l];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let a=this.parameters;for(let c in a)a[c]!==void 0&&(t[c]=a[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let a in n){let c=n[a];t.data.attributes[a]=c.toJSON(t.data)}let s={},r=!1;for(let a in this.morphAttributes){let c=this.morphAttributes[a],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[a]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let l=this.boundingSphere;return l!==null&&(t.data.boundingSphere=l.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,h=o.length;c<h;c++){let u=o[c];this.addGroup(u.start,u.count,u.materialIndex)}let l=t.boundingBox;l!==null&&(this.boundingBox=l.clone());let a=t.boundingSphere;return a!==null&&(this.boundingSphere=a.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dc=new ve,ui=new Ji,ur=new ti,fc=new U,dr=new U,fr=new U,pr=new U,Na=new U,mr=new U,pc=new U,gr=new U,Zt=class extends Pe{constructor(t=new ce,e=new Es){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let l=this.morphTargetInfluences;if(r&&l){mr.set(0,0,0);for(let a=0,c=r.length;a<c;a++){let h=l[a],u=r[a];h!==0&&(Na.fromBufferAttribute(u,t),o?mr.addScaledVector(Na,h):mr.addScaledVector(Na.sub(e),h))}e.add(mr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ur.copy(n.boundingSphere),ur.applyMatrix4(r),ui.copy(t.ray).recast(t.near),!(ur.containsPoint(ui.origin)===!1&&(ui.intersectSphere(ur,fc)===null||ui.origin.distanceToSquared(fc)>(t.far-t.near)**2))&&(dc.copy(r).invert(),ui.copy(t.ray).applyMatrix4(dc),!(n.boundingBox!==null&&ui.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,ui)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,l=r.index,a=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(l!==null)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){let m=d[v],f=o[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,C=M;b<C;b+=3){let A=l.getX(b),P=l.getX(b+1),N=l.getX(b+2);s=vr(this,f,t,n,c,h,u,A,P,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let m=v,f=g;m<f;m+=3){let _=l.getX(m),M=l.getX(m+1),b=l.getX(m+2);s=vr(this,o,t,n,c,h,u,_,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(a!==void 0)if(Array.isArray(o))for(let v=0,g=d.length;v<g;v++){let m=d[v],f=o[m.materialIndex],_=Math.max(m.start,p.start),M=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let b=_,C=M;b<C;b+=3){let A=b,P=b+1,N=b+2;s=vr(this,f,t,n,c,h,u,A,P,N),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let v=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let m=v,f=g;m<f;m+=3){let _=m,M=m+1,b=m+2;s=vr(this,o,t,n,c,h,u,_,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Xu(i,t,e,n,s,r,o,l){let a;if(t.side===Fe?a=n.intersectTriangle(o,r,s,!0,l):a=n.intersectTriangle(s,r,o,t.side===Fn,l),a===null)return null;gr.copy(l),gr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(gr);return c<e.near||c>e.far?null:{distance:c,point:gr.clone(),object:i}}function vr(i,t,e,n,s,r,o,l,a,c){i.getVertexPosition(l,dr),i.getVertexPosition(a,fr),i.getVertexPosition(c,pr);let h=Xu(i,t,e,n,dr,fr,pr,pc);if(h){let u=new U;jn.getBarycoord(pc,dr,fr,pr,u),s&&(h.uv=jn.getInterpolatedAttribute(s,l,a,c,u,new Yt)),r&&(h.uv1=jn.getInterpolatedAttribute(r,l,a,c,u,new Yt)),o&&(h.normal=jn.getInterpolatedAttribute(o,l,a,c,u,new U),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:l,b:a,c,normal:new U,materialIndex:0};jn.getNormal(dr,fr,pr,d.normal),h.face=d,h.barycoord=u}return h}var ji=class i extends ce{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let l=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let a=[],c=[],h=[],u=[],d=0,p=0;v("z","y","x",-1,-1,n,e,t,o,r,0),v("z","y","x",1,-1,n,e,-t,o,r,1),v("x","z","y",1,1,t,n,e,s,o,2),v("x","z","y",1,-1,t,n,-e,s,o,3),v("x","y","z",1,-1,t,e,n,s,r,4),v("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(a),this.setAttribute("position",new Ne(c,3)),this.setAttribute("normal",new Ne(h,3)),this.setAttribute("uv",new Ne(u,2));function v(g,m,f,_,M,b,C,A,P,N,E){let S=b/P,R=C/N,D=b/2,z=C/2,H=A/2,G=P+1,q=N+1,Q=0,Y=0,tt=new U;for(let lt=0;lt<q;lt++){let bt=lt*R-z;for(let Bt=0;Bt<G;Bt++){let Qt=Bt*S-D;tt[g]=Qt*_,tt[m]=bt*M,tt[f]=H,c.push(tt.x,tt.y,tt.z),tt[g]=0,tt[m]=0,tt[f]=A>0?1:-1,h.push(tt.x,tt.y,tt.z),u.push(Bt/P),u.push(1-lt/N),Q+=1}}for(let lt=0;lt<N;lt++)for(let bt=0;bt<P;bt++){let Bt=d+bt+G*lt,Qt=d+bt+G*(lt+1),Kt=d+(bt+1)+G*(lt+1),Wt=d+(bt+1)+G*lt;a.push(Bt,Qt,Wt),a.push(Qt,Kt,Wt),Y+=6}l.addGroup(p,Y,E),p+=Y,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function yi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Le(i){let t={};for(let e=0;e<i.length;e++){let n=yi(i[e]);for(let s in n)t[s]=n[s]}return t}function qu(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function ll(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var dh={clone:yi,merge:Le},Yu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,$u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends zn{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yu,this.fragmentShader=$u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yi(t.uniforms),this.uniformsGroups=qu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Hn=class extends Pe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ve,this.projectionMatrix=new ve,this.projectionMatrixInverse=new ve,this.coordinateSystem=fn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Jn=new U,mc=new Yt,gc=new Yt,Ie=class extends Hn{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Rr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(pa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Rr*2*Math.atan(Math.tan(pa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z),Jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Jn.x,Jn.y).multiplyScalar(-t/Jn.z)}getViewSize(t,e){return this.getViewBounds(t,mc,gc),e.subVectors(gc,mc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(pa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let a=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/a,e-=o.offsetY*n/c,s*=o.width/a,n*=o.height/c}let l=this.filmOffset;l!==0&&(r+=t*l/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Vi=-90,Gi=1,Pr=class extends Pe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ie(Vi,Gi,t,e);s.layers=this.layers,this.add(s);let r=new Ie(Vi,Gi,t,e);r.layers=this.layers,this.add(r);let o=new Ie(Vi,Gi,t,e);o.layers=this.layers,this.add(o);let l=new Ie(Vi,Gi,t,e);l.layers=this.layers,this.add(l);let a=new Ie(Vi,Gi,t,e);a.layers=this.layers,this.add(a);let c=new Ie(Vi,Gi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,l,a]=e;for(let c of e)this.remove(c);if(t===fn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),l.up.set(0,1,0),l.lookAt(0,0,1),a.up.set(0,1,0),a.lookAt(0,0,-1);else if(t===ys)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),l.up.set(0,-1,0),l.lookAt(0,0,1),a.up.set(0,-1,0),a.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,l,a,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),v=t.xr.enabled;t.xr.enabled=!1;let g=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,l),t.setRenderTarget(n,3,s),t.render(e,a),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=g,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},As=class extends Ve{constructor(t=[],e=xi,n,s,r,o,l,a,c,h){super(t,e,n,s,r,o,l,a,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Lr=class extends sn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new As(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ji(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:yi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Fe,blending:Gn});r.uniforms.tEquirect.value=e;let o=new Zt(s,r),l=e.minFilter;return e.minFilter===Sn&&(e.minFilter=ye),new Pr(1,10,this).update(t,o),e.minFilter=l,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Ue=class extends Pe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zu={type:"move"},Qi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ue,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ue,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ue,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,l=this._targetRay,a=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let g of t.hand.values()){let m=e.getJointPose(g,n),f=this._getHandJoint(c,g);m!==null&&(f.matrix.fromArray(m.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=m.radius),f.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,v=.005;c.inputState.pinching&&d>p+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else a!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1));l!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,this.dispatchEvent(Zu)))}return l!==null&&(l.visible=s!==null),a!==null&&(a.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ue;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}};var Rs=class extends Pe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yn,this.environmentIntensity=1,this.environmentRotation=new yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Cs=class extends Ve{constructor(t=null,e=1,n=1,s,r,o,l,a,c=He,h=He,u,d){super(null,o,l,a,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fa=new U,Ku=new U,Ju=new zt,_n=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Fa.subVectors(n,e).cross(Ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Fa),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Ju.getNormalMatrix(t),s=this.coplanarPoint(Fa).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},di=new ti,ju=new Yt(.5,.5),xr=new U,Is=class{constructor(t=new _n,e=new _n,n=new _n,s=new _n,r=new _n,o=new _n){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let l=this.planes;return l[0].copy(t),l[1].copy(e),l[2].copy(n),l[3].copy(s),l[4].copy(r),l[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=fn,n=!1){let s=this.planes,r=t.elements,o=r[0],l=r[1],a=r[2],c=r[3],h=r[4],u=r[5],d=r[6],p=r[7],v=r[8],g=r[9],m=r[10],f=r[11],_=r[12],M=r[13],b=r[14],C=r[15];if(s[0].setComponents(c-o,p-h,f-v,C-_).normalize(),s[1].setComponents(c+o,p+h,f+v,C+_).normalize(),s[2].setComponents(c+l,p+u,f+g,C+M).normalize(),s[3].setComponents(c-l,p-u,f-g,C-M).normalize(),n)s[4].setComponents(a,d,m,b).normalize(),s[5].setComponents(c-a,p-d,f-m,C-b).normalize();else if(s[4].setComponents(c-a,p-d,f-m,C-b).normalize(),e===fn)s[5].setComponents(c+a,p+d,f+m,C+b).normalize();else if(e===ys)s[5].setComponents(a,d,m,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),di.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),di.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(di)}intersectsSprite(t){di.center.set(0,0,0);let e=ju.distanceTo(t.center);return di.radius=.7071067811865476+e,di.applyMatrix4(t.matrixWorld),this.intersectsSphere(di)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(xr.x=s.normal.x>0?t.max.x:t.min.x,xr.y=s.normal.y>0?t.max.y:t.min.y,xr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var Dr=class extends zn{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new jt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},Ur=new U,Nr=new U,vc=new ve,vs=new Ji,_r=new ti,Oa=new U,xc=new U,Fr=class extends Pe{constructor(t=new ce,e=new Dr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let s=1,r=e.count;s<r;s++)Ur.fromBufferAttribute(e,s-1),Nr.fromBufferAttribute(e,s),n[s]=n[s-1],n[s]+=Ur.distanceTo(Nr);t.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_r.copy(n.boundingSphere),_r.applyMatrix4(s),_r.radius+=r,t.ray.intersectsSphere(_r)===!1)return;vc.copy(s).invert(),vs.copy(t.ray).applyMatrix4(vc);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=this.isLineSegments?2:1,h=n.index,d=n.attributes.position;if(h!==null){let p=Math.max(0,o.start),v=Math.min(h.count,o.start+o.count);for(let g=p,m=v-1;g<m;g+=c){let f=h.getX(g),_=h.getX(g+1),M=yr(this,t,vs,a,f,_,g);M&&e.push(M)}if(this.isLineLoop){let g=h.getX(v-1),m=h.getX(p),f=yr(this,t,vs,a,g,m,v-1);f&&e.push(f)}}else{let p=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let g=p,m=v-1;g<m;g+=c){let f=yr(this,t,vs,a,g,g+1,g);f&&e.push(f)}if(this.isLineLoop){let g=yr(this,t,vs,a,v-1,p,v-1);g&&e.push(g)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function yr(i,t,e,n,s,r,o){let l=i.geometry.attributes.position;if(Ur.fromBufferAttribute(l,s),Nr.fromBufferAttribute(l,r),e.distanceSqToSegment(Ur,Nr,Oa,xc)>n)return;Oa.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Oa);if(!(c<t.near||c>t.far))return{distance:c,point:xc.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var _c=new U,yc=new U,Ps=class extends Fr{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let s=0,r=e.count;s<r;s+=2)_c.fromBufferAttribute(e,s),yc.fromBufferAttribute(e,s+1),n[s]=s===0?0:n[s-1],n[s+1]=n[s]+_c.distanceTo(yc);t.setAttribute("lineDistance",new Ne(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Or=class extends zn{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new jt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Mc=new ve,Ga=new Ji,Mr=new ti,Sr=new U,gi=class extends Pe{constructor(t=new ce,e=new Or){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(s),Mr.radius+=r,t.ray.intersectsSphere(Mr)===!1)return;Mc.copy(s).invert(),Ga.copy(t.ray).applyMatrix4(Mc);let l=r/((this.scale.x+this.scale.y+this.scale.z)/3),a=l*l,c=n.index,u=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let v=d,g=p;v<g;v++){let m=c.getX(v);Sr.fromBufferAttribute(u,m),Sc(Sr,m,a,s,t,e,this)}}else{let d=Math.max(0,o.start),p=Math.min(u.count,o.start+o.count);for(let v=d,g=p;v<g;v++)Sr.fromBufferAttribute(u,v),Sc(Sr,v,a,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let l=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[l]=r}}}}};function Sc(i,t,e,n,s,r,o){let l=Ga.distanceSqToPoint(i);if(l<e){let a=new U;Ga.closestPointToPoint(i,a),a.applyMatrix4(n);let c=s.ray.origin.distanceTo(a);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(l),point:a,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Ls=class extends Ve{constructor(t,e,n=si,s,r,o,l=He,a=He,c,h=Yi,u=1){if(h!==Yi&&h!==ns)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,o,l,a,h,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Zi(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Ds=class extends Ve{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var Ke=class i extends ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,l=Math.floor(n),a=Math.floor(s),c=l+1,h=a+1,u=t/l,d=e/a,p=[],v=[],g=[],m=[];for(let f=0;f<h;f++){let _=f*d-o;for(let M=0;M<c;M++){let b=M*u-r;v.push(b,-_,0),g.push(0,0,1),m.push(M/l),m.push(1-f/a)}}for(let f=0;f<a;f++)for(let _=0;_<l;_++){let M=_+c*f,b=_+c*(f+1),C=_+1+c*(f+1),A=_+1+c*f;p.push(M,b,A),p.push(b,C,A)}this.setIndex(p),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(g,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};var Vn=class i extends ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,l=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:l},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let a=Math.min(o+l,Math.PI),c=0,h=[],u=new U,d=new U,p=[],v=[],g=[],m=[];for(let f=0;f<=n;f++){let _=[],M=f/n,b=0;f===0&&o===0?b=.5/e:f===n&&a===Math.PI&&(b=-.5/e);for(let C=0;C<=e;C++){let A=C/e;u.x=-t*Math.cos(s+A*r)*Math.sin(o+M*l),u.y=t*Math.cos(o+M*l),u.z=t*Math.sin(s+A*r)*Math.sin(o+M*l),v.push(u.x,u.y,u.z),d.copy(u).normalize(),g.push(d.x,d.y,d.z),m.push(A+b,1-M),_.push(c++)}h.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let M=h[f][_+1],b=h[f][_],C=h[f+1][_],A=h[f+1][_+1];(f!==0||o>0)&&p.push(M,b,A),(f!==n-1||a<Math.PI)&&p.push(b,C,A)}this.setIndex(p),this.setAttribute("position",new Ne(v,3)),this.setAttribute("normal",new Ne(g,3)),this.setAttribute("uv",new Ne(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Us=class extends rn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Br=class extends zn{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=jc,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},kr=class extends zn{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function br(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qu(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vi=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let l=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===l)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let l=e[1];t<l&&(n=2,r=l);for(let a=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let l=n+o>>>1;t<e[l]?o=l:n=l+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},zr=class extends vi{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ba,endingEnd:Ba}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,l=s[r],a=s[o];if(l===void 0)switch(this.getSettings_().endingStart){case ka:r=t,l=2*e-n;break;case za:r=s.length-2,l=e+s[r]-s[r+1];break;default:r=t,l=n}if(a===void 0)switch(this.getSettings_().endingEnd){case ka:o=t,a=2*n-e;break;case za:o=1,a=n+s[1]-s[0];break;default:o=t-1,a=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-l),this._weightNext=c/(a-n),this._offsetPrev=r*h,this._offsetNext=o*h}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,v=(n-e)/(s-e),g=v*v,m=g*v,f=-d*m+2*d*g-d*v,_=(1+d)*m+(-1.5-2*d)*g+(-.5+d)*v+1,M=(-1-p)*m+(1.5+p)*g+.5*v,b=p*m-p*g;for(let C=0;C!==l;++C)r[C]=f*o[h+C]+_*o[c+C]+M*o[a+C]+b*o[u+C];return r}},Hr=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=t*l,c=a-l,h=(n-e)/(s-e),u=1-h;for(let d=0;d!==l;++d)r[d]=o[c+d]*u+o[a+d]*h;return r}},Vr=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Je=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=br(e,this.TimeBufferType),this.values=br(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:br(t.times,Array),values:br(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Vr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Hr(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new zr(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case xs:e=this.InterpolantFactoryMethodDiscrete;break;case Ar:e=this.InterpolantFactoryMethodLinear;break;case Er:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return xs;case this.InterpolantFactoryMethodLinear:return Ar;case this.InterpolantFactoryMethodSmooth:return Er}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let l=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*l,o*l)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let l=0;l!==r;l++){let a=n[l];if(typeof a=="number"&&isNaN(a)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,l,a),t=!1;break}if(o!==null&&o>a){console.error("THREE.KeyframeTrack: Out of order keys.",this,l,a,o),t=!1;break}o=a}if(s!==void 0&&Qu(s))for(let l=0,a=s.length;l!==a;++l){let c=s[l];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,l,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Er,r=t.length-1,o=1;for(let l=1;l<r;++l){let a=!1,c=t[l],h=t[l+1];if(c!==h&&(l!==1||c!==t[0]))if(s)a=!0;else{let u=l*n,d=u-n,p=u+n;for(let v=0;v!==n;++v){let g=e[u+v];if(g!==e[d+v]||g!==e[p+v]){a=!0;break}}}if(a){if(l!==o){t[o]=t[l];let u=l*n,d=o*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++o}}if(r>0){t[o]=t[r];for(let l=r*n,a=o*n,c=0;c!==n;++c)e[a+c]=e[l+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Je.prototype.ValueTypeName="";Je.prototype.TimeBufferType=Float32Array;Je.prototype.ValueBufferType=Float32Array;Je.prototype.DefaultInterpolation=Ar;var ni=class extends Je{constructor(t,e,n){super(t,e,n)}};ni.prototype.ValueTypeName="bool";ni.prototype.ValueBufferType=Array;ni.prototype.DefaultInterpolation=xs;ni.prototype.InterpolantFactoryMethodLinear=void 0;ni.prototype.InterpolantFactoryMethodSmooth=void 0;var Gr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Gr.prototype.ValueTypeName="color";var Wr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};Wr.prototype.ValueTypeName="number";var Xr=class extends vi{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,l=this.valueSize,a=(n-e)/(s-e),c=t*l;for(let h=c+l;c!==h;c+=4)kn.slerpFlat(r,0,o,c-l,o,c,a);return r}},Ns=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new Xr(this.times,this.values,this.getValueSize(),t)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var ii=class extends Je{constructor(t,e,n){super(t,e,n)}};ii.prototype.ValueTypeName="string";ii.prototype.ValueBufferType=Array;ii.prototype.DefaultInterpolation=xs;ii.prototype.InterpolantFactoryMethodLinear=void 0;ii.prototype.InterpolantFactoryMethodSmooth=void 0;var qr=class extends Je{constructor(t,e,n,s){super(t,e,n,s)}};qr.prototype.ValueTypeName="vector";var Yr=class{constructor(t,e,n){let s=this,r=!1,o=0,l=0,a,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(h){l++,r===!1&&s.onStart!==void 0&&s.onStart(h,o,l),r=!0},this.itemEnd=function(h){o++,s.onProgress!==void 0&&s.onProgress(h,o,l),o===l&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return a?a(h):h},this.setURLModifier=function(h){return a=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],v=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},fh=new Yr,$r=class{constructor(t){this.manager=t!==void 0?t:fh,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};$r.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Hn{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,l=s+e,a=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,l-=h*this.view.offsetY,a=l-h*this.view.height}this.projectionMatrix.makeOrthographic(r,o,l,a,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Kr=class extends Ie{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var cl="\\[\\]\\.:\\/",td=new RegExp("["+cl+"]","g"),hl="[^"+cl+"]",ed="[^"+cl.replace("\\.","")+"]",nd=/((?:WC+[\/:])*)/.source.replace("WC",hl),id=/(WCOD+)?/.source.replace("WCOD",ed),sd=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",hl),rd=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",hl),od=new RegExp("^"+nd+id+sd+rd+"$"),ad=["material","materials","bones","map"],Wa=class{constructor(t,e,n){let s=n||ue.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ue=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(td,"")}static parseTrackName(t){let e=od.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);ad.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let l=r[o];if(l.name===e||l.uuid===e)return l;let a=n(l.children);if(a)return a}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[s];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let l=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?l=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(l=this.Versioning.MatrixWorldNeedsUpdate);let a=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}a=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(a=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(a=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[a],this.setValue=this.SetterByBindingTypeAndVersioning[a][l]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ue.Composite=Wa;ue.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ue.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ue.prototype.GetterByBindingType=[ue.prototype._getValue_direct,ue.prototype._getValue_array,ue.prototype._getValue_arrayElement,ue.prototype._getValue_toArray];ue.prototype.SetterByBindingTypeAndVersioning=[[ue.prototype._setValue_direct,ue.prototype._setValue_direct_setNeedsUpdate,ue.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_array,ue.prototype._setValue_array_setNeedsUpdate,ue.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_arrayElement,ue.prototype._setValue_arrayElement_setNeedsUpdate,ue.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ue.prototype._setValue_fromArray,ue.prototype._setValue_fromArray_setNeedsUpdate,ue.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fv=new Float32Array(1);function ul(i,t,e,n){let s=ld(n);switch(e){case nl:return i*t;case sl:return i*t/s.components*s.byteLength;case ho:return i*t/s.components*s.byteLength;case rl:return i*t*2/s.components*s.byteLength;case uo:return i*t*2/s.components*s.byteLength;case il:return i*t*3/s.components*s.byteLength;case Te:return i*t*4/s.components*s.byteLength;case fo:return i*t*4/s.components*s.byteLength;case Bs:case ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zs:case Hs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case mo:case vo:return Math.max(i,16)*Math.max(t,8)/4;case po:case go:return Math.max(i,8)*Math.max(t,8)/2;case xo:case _o:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case yo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Eo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case wo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Co:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Do:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case No:case Fo:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Bo:case ko:return Math.ceil(i/4)*Math.ceil(t/4)*8;case zo:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ld(i){switch(i){case Ge:case ja:return{byteLength:1,components:1};case ts:case Qa:case En:return{byteLength:2,components:1};case lo:case co:return{byteLength:2,components:4};case si:case ao:case bn:return{byteLength:4,components:1};case tl:case el:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Oh(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function hd(i){let t=new WeakMap;function e(l,a){let c=l.array,h=l.usage,u=c.byteLength,d=i.createBuffer();i.bindBuffer(a,d),i.bufferData(a,c,h),l.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)l.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:l.version,size:u}}function n(l,a,c){let h=a.array,u=a.updateRanges;if(i.bindBuffer(c,l),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,v)=>p.start-v.start);let d=0;for(let p=1;p<u.length;p++){let v=u[d],g=u[p];g.start<=v.start+v.count+1?v.count=Math.max(v.count,g.start+g.count-v.start):(++d,u[d]=g)}u.length=d+1;for(let p=0,v=u.length;p<v;p++){let g=u[p];i.bufferSubData(c,g.start*h.BYTES_PER_ELEMENT,h,g.start,g.count)}a.clearUpdateRanges()}a.onUploadCallback()}function s(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function r(l){l.isInterleavedBufferAttribute&&(l=l.data);let a=t.get(l);a&&(i.deleteBuffer(a.buffer),t.delete(l))}function o(l,a){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let h=t.get(l);(!h||h.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let c=t.get(l);if(c===void 0)t.set(l,e(l,a));else if(c.version<l.version){if(c.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,l,a),c.version=l.version}}return{get:s,remove:r,update:o}}var ud=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,dd=`#ifdef USE_ALPHAHASH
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
#endif`,fd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,pd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,md=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,vd=`#ifdef USE_AOMAP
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
#endif`,xd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_d=`#ifdef USE_BATCHING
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
#endif`,yd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Md=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ed=`#ifdef USE_IRIDESCENCE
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
#endif`,Td=`#ifdef USE_BUMPMAP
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
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ad=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Id=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Pd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Ud=`#define PI 3.141592653589793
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
} // validated`,Nd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Fd=`vec3 transformedNormal = objectNormal;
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
#endif`,Od=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Hd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,$d=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Kd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Jd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jd=`#ifdef USE_GRADIENTMAP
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
}`,Qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,tf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,nf=`uniform bool receiveShadow;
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
#endif`,sf=`#ifdef USE_ENVMAP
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
#endif`,rf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,of=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,af=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,cf=`PhysicalMaterial material;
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
#endif`,hf=`struct PhysicalMaterial {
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
}`,uf=`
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
#endif`,df=`#if defined( RE_IndirectDiffuse )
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
#endif`,ff=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,pf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,mf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,xf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_f=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,yf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Mf=`#if defined( USE_POINTS_UV )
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
#endif`,Sf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ef=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,wf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Af=`#ifdef USE_MORPHTARGETS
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
#endif`,Rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Cf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,If=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Df=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Uf=`#ifdef USE_NORMALMAP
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
#endif`,Nf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Of=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Bf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Gf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Wf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Xf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Yf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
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
#endif`,$f=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Kf=`float getShadowMask() {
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
}`,Jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,jf=`#ifdef USE_SKINNING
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
#endif`,Qf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tp=`#ifdef USE_SKINNING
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
#endif`,ep=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,np=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ip=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,rp=`#ifdef USE_TRANSMISSION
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
#endif`,op=`#ifdef USE_TRANSMISSION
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
#endif`,ap=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,dp=`uniform sampler2D t2D;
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
}`,fp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,pp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,vp=`#include <common>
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
}`,xp=`#if DEPTH_PACKING == 3200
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
}`,_p=`#define DISTANCE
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
}`,yp=`#define DISTANCE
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
}`,Mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`uniform float scale;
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
}`,Ep=`uniform vec3 diffuse;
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
}`,Tp=`#include <common>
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
}`,wp=`uniform vec3 diffuse;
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
}`,Ap=`#define LAMBERT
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
}`,Rp=`#define LAMBERT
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
}`,Cp=`#define MATCAP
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
}`,Ip=`#define MATCAP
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
}`,Pp=`#define NORMAL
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
}`,Lp=`#define NORMAL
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
}`,Dp=`#define PHONG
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
}`,Up=`#define PHONG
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
}`,Np=`#define STANDARD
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
}`,Fp=`#define STANDARD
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
}`,Op=`#define TOON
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
}`,Bp=`#define TOON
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
}`,kp=`uniform float size;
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
}`,zp=`uniform vec3 diffuse;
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
}`,Hp=`#include <common>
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
}`,Vp=`uniform vec3 color;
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
}`,Gp=`uniform float rotation;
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
}`,Wp=`uniform vec3 diffuse;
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
}`,Vt={alphahash_fragment:ud,alphahash_pars_fragment:dd,alphamap_fragment:fd,alphamap_pars_fragment:pd,alphatest_fragment:md,alphatest_pars_fragment:gd,aomap_fragment:vd,aomap_pars_fragment:xd,batching_pars_vertex:_d,batching_vertex:yd,begin_vertex:Md,beginnormal_vertex:Sd,bsdfs:bd,iridescence_fragment:Ed,bumpmap_pars_fragment:Td,clipping_planes_fragment:wd,clipping_planes_pars_fragment:Ad,clipping_planes_pars_vertex:Rd,clipping_planes_vertex:Cd,color_fragment:Id,color_pars_fragment:Pd,color_pars_vertex:Ld,color_vertex:Dd,common:Ud,cube_uv_reflection_fragment:Nd,defaultnormal_vertex:Fd,displacementmap_pars_vertex:Od,displacementmap_vertex:Bd,emissivemap_fragment:kd,emissivemap_pars_fragment:zd,colorspace_fragment:Hd,colorspace_pars_fragment:Vd,envmap_fragment:Gd,envmap_common_pars_fragment:Wd,envmap_pars_fragment:Xd,envmap_pars_vertex:qd,envmap_physical_pars_fragment:sf,envmap_vertex:Yd,fog_vertex:$d,fog_pars_vertex:Zd,fog_fragment:Kd,fog_pars_fragment:Jd,gradientmap_pars_fragment:jd,lightmap_pars_fragment:Qd,lights_lambert_fragment:tf,lights_lambert_pars_fragment:ef,lights_pars_begin:nf,lights_toon_fragment:rf,lights_toon_pars_fragment:of,lights_phong_fragment:af,lights_phong_pars_fragment:lf,lights_physical_fragment:cf,lights_physical_pars_fragment:hf,lights_fragment_begin:uf,lights_fragment_maps:df,lights_fragment_end:ff,logdepthbuf_fragment:pf,logdepthbuf_pars_fragment:mf,logdepthbuf_pars_vertex:gf,logdepthbuf_vertex:vf,map_fragment:xf,map_pars_fragment:_f,map_particle_fragment:yf,map_particle_pars_fragment:Mf,metalnessmap_fragment:Sf,metalnessmap_pars_fragment:bf,morphinstance_vertex:Ef,morphcolor_vertex:Tf,morphnormal_vertex:wf,morphtarget_pars_vertex:Af,morphtarget_vertex:Rf,normal_fragment_begin:Cf,normal_fragment_maps:If,normal_pars_fragment:Pf,normal_pars_vertex:Lf,normal_vertex:Df,normalmap_pars_fragment:Uf,clearcoat_normal_fragment_begin:Nf,clearcoat_normal_fragment_maps:Ff,clearcoat_pars_fragment:Of,iridescence_pars_fragment:Bf,opaque_fragment:kf,packing:zf,premultiplied_alpha_fragment:Hf,project_vertex:Vf,dithering_fragment:Gf,dithering_pars_fragment:Wf,roughnessmap_fragment:Xf,roughnessmap_pars_fragment:qf,shadowmap_pars_fragment:Yf,shadowmap_pars_vertex:$f,shadowmap_vertex:Zf,shadowmask_pars_fragment:Kf,skinbase_vertex:Jf,skinning_pars_vertex:jf,skinning_vertex:Qf,skinnormal_vertex:tp,specularmap_fragment:ep,specularmap_pars_fragment:np,tonemapping_fragment:ip,tonemapping_pars_fragment:sp,transmission_fragment:rp,transmission_pars_fragment:op,uv_pars_fragment:ap,uv_pars_vertex:lp,uv_vertex:cp,worldpos_vertex:hp,background_vert:up,background_frag:dp,backgroundCube_vert:fp,backgroundCube_frag:pp,cube_vert:mp,cube_frag:gp,depth_vert:vp,depth_frag:xp,distanceRGBA_vert:_p,distanceRGBA_frag:yp,equirect_vert:Mp,equirect_frag:Sp,linedashed_vert:bp,linedashed_frag:Ep,meshbasic_vert:Tp,meshbasic_frag:wp,meshlambert_vert:Ap,meshlambert_frag:Rp,meshmatcap_vert:Cp,meshmatcap_frag:Ip,meshnormal_vert:Pp,meshnormal_frag:Lp,meshphong_vert:Dp,meshphong_frag:Up,meshphysical_vert:Np,meshphysical_frag:Fp,meshtoon_vert:Op,meshtoon_frag:Bp,points_vert:kp,points_frag:zp,shadow_vert:Hp,shadow_frag:Vp,sprite_vert:Gp,sprite_frag:Wp},ct={common:{diffuse:{value:new jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new jt(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},Tn={basic:{uniforms:Le([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Vt.meshbasic_vert,fragmentShader:Vt.meshbasic_frag},lambert:{uniforms:Le([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:Vt.meshlambert_vert,fragmentShader:Vt.meshlambert_frag},phong:{uniforms:Le([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new jt(0)},specular:{value:new jt(1118481)},shininess:{value:30}}]),vertexShader:Vt.meshphong_vert,fragmentShader:Vt.meshphong_frag},standard:{uniforms:Le([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag},toon:{uniforms:Le([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new jt(0)}}]),vertexShader:Vt.meshtoon_vert,fragmentShader:Vt.meshtoon_frag},matcap:{uniforms:Le([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Vt.meshmatcap_vert,fragmentShader:Vt.meshmatcap_frag},points:{uniforms:Le([ct.points,ct.fog]),vertexShader:Vt.points_vert,fragmentShader:Vt.points_frag},dashed:{uniforms:Le([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Vt.linedashed_vert,fragmentShader:Vt.linedashed_frag},depth:{uniforms:Le([ct.common,ct.displacementmap]),vertexShader:Vt.depth_vert,fragmentShader:Vt.depth_frag},normal:{uniforms:Le([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Vt.meshnormal_vert,fragmentShader:Vt.meshnormal_frag},sprite:{uniforms:Le([ct.sprite,ct.fog]),vertexShader:Vt.sprite_vert,fragmentShader:Vt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Vt.background_vert,fragmentShader:Vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Vt.backgroundCube_vert,fragmentShader:Vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Vt.cube_vert,fragmentShader:Vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Vt.equirect_vert,fragmentShader:Vt.equirect_frag},distanceRGBA:{uniforms:Le([ct.common,ct.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Vt.distanceRGBA_vert,fragmentShader:Vt.distanceRGBA_frag},shadow:{uniforms:Le([ct.lights,ct.fog,{color:{value:new jt(0)},opacity:{value:1}}]),vertexShader:Vt.shadow_vert,fragmentShader:Vt.shadow_frag}};Tn.physical={uniforms:Le([Tn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new jt(0)},specularColor:{value:new jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Vt.meshphysical_vert,fragmentShader:Vt.meshphysical_frag};var Vo={r:0,b:0,g:0},Mi=new yn,Xp=new ve;function qp(i,t,e,n,s,r,o){let l=new jt(0),a=r===!0?0:1,c,h,u=null,d=0,p=null;function v(M){let b=M.isScene===!0?M.background:null;return b&&b.isTexture&&(b=(M.backgroundBlurriness>0?e:t).get(b)),b}function g(M){let b=!1,C=v(M);C===null?f(l,a):C&&C.isColor&&(f(C,1),b=!0);let A=i.xr.getEnvironmentBlendMode();A==="additive"?n.buffers.color.setClear(0,0,0,1,o):A==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||b)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(M,b){let C=v(b);C&&(C.isCubeTexture||C.mapping===Fs)?(h===void 0&&(h=new Zt(new ji(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:yi(Tn.backgroundCube.uniforms),vertexShader:Tn.backgroundCube.vertexShader,fragmentShader:Tn.backgroundCube.fragmentShader,side:Fe,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(A,P,N){this.matrixWorld.copyPosition(N.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Mi.copy(b.backgroundRotation),Mi.x*=-1,Mi.y*=-1,Mi.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Mi.y*=-1,Mi.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Xp.makeRotationFromEuler(Mi)),h.material.toneMapped=Jt.getTransfer(C.colorSpace)!==ee,(u!==C||d!==C.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=i.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new Zt(new Ke(2,2),new rn({name:"BackgroundMaterial",uniforms:yi(Tn.background.uniforms),vertexShader:Tn.background.vertexShader,fragmentShader:Tn.background.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=Jt.getTransfer(C.colorSpace)!==ee,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=i.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,b){M.getRGB(Vo,ll(i)),n.buffers.color.setClear(Vo.r,Vo.g,Vo.b,b,o)}function _(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return l},setClearColor:function(M,b=1){l.set(M),a=b,f(l,a)},getClearAlpha:function(){return a},setClearAlpha:function(M){a=M,f(l,a)},render:g,addToRenderList:m,dispose:_}}function Yp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,o=!1;function l(S,R,D,z,H){let G=!1,q=u(z,D,R);r!==q&&(r=q,c(r.object)),G=p(S,z,D,H),G&&v(S,z,D,H),H!==null&&t.update(H,i.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,b(S,R,D,z),H!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function a(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function h(S){return i.deleteVertexArray(S)}function u(S,R,D){let z=D.wireframe===!0,H=n[S.id];H===void 0&&(H={},n[S.id]=H);let G=H[R.id];G===void 0&&(G={},H[R.id]=G);let q=G[z];return q===void 0&&(q=d(a()),G[z]=q),q}function d(S){let R=[],D=[],z=[];for(let H=0;H<e;H++)R[H]=0,D[H]=0,z[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:z,object:S,attributes:{},index:null}}function p(S,R,D,z){let H=r.attributes,G=R.attributes,q=0,Q=D.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let lt=H[Y],bt=G[Y];if(bt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(bt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(bt=S.instanceColor)),lt===void 0||lt.attribute!==bt||bt&&lt.data!==bt.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function v(S,R,D,z){let H={},G=R.attributes,q=0,Q=D.getAttributes();for(let Y in Q)if(Q[Y].location>=0){let lt=G[Y];lt===void 0&&(Y==="instanceMatrix"&&S.instanceMatrix&&(lt=S.instanceMatrix),Y==="instanceColor"&&S.instanceColor&&(lt=S.instanceColor));let bt={};bt.attribute=lt,lt&&lt.data&&(bt.data=lt.data),H[Y]=bt,q++}r.attributes=H,r.attributesNum=q,r.index=z}function g(){let S=r.newAttributes;for(let R=0,D=S.length;R<D;R++)S[R]=0}function m(S){f(S,0)}function f(S,R){let D=r.newAttributes,z=r.enabledAttributes,H=r.attributeDivisors;D[S]=1,z[S]===0&&(i.enableVertexAttribArray(S),z[S]=1),H[S]!==R&&(i.vertexAttribDivisor(S,R),H[S]=R)}function _(){let S=r.newAttributes,R=r.enabledAttributes;for(let D=0,z=R.length;D<z;D++)R[D]!==S[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function M(S,R,D,z,H,G,q){q===!0?i.vertexAttribIPointer(S,R,D,H,G):i.vertexAttribPointer(S,R,D,z,H,G)}function b(S,R,D,z){g();let H=z.attributes,G=D.getAttributes(),q=R.defaultAttributeValues;for(let Q in G){let Y=G[Q];if(Y.location>=0){let tt=H[Q];if(tt===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(tt=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(tt=S.instanceColor)),tt!==void 0){let lt=tt.normalized,bt=tt.itemSize,Bt=t.get(tt);if(Bt===void 0)continue;let Qt=Bt.buffer,Kt=Bt.type,Wt=Bt.bytesPerElement,K=Kt===i.INT||Kt===i.UNSIGNED_INT||tt.gpuType===ao;if(tt.isInterleavedBufferAttribute){let j=tt.data,mt=j.stride,Pt=tt.offset;if(j.isInstancedInterleavedBuffer){for(let vt=0;vt<Y.locationSize;vt++)f(Y.location+vt,j.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let vt=0;vt<Y.locationSize;vt++)m(Y.location+vt);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let vt=0;vt<Y.locationSize;vt++)M(Y.location+vt,bt/Y.locationSize,Kt,lt,mt*Wt,(Pt+bt/Y.locationSize*vt)*Wt,K)}else{if(tt.isInstancedBufferAttribute){for(let j=0;j<Y.locationSize;j++)f(Y.location+j,tt.meshPerAttribute);S.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=tt.meshPerAttribute*tt.count)}else for(let j=0;j<Y.locationSize;j++)m(Y.location+j);i.bindBuffer(i.ARRAY_BUFFER,Qt);for(let j=0;j<Y.locationSize;j++)M(Y.location+j,bt/Y.locationSize,Kt,lt,bt*Wt,bt/Y.locationSize*j*Wt,K)}}else if(q!==void 0){let lt=q[Q];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(Y.location,lt);break;case 3:i.vertexAttrib3fv(Y.location,lt);break;case 4:i.vertexAttrib4fv(Y.location,lt);break;default:i.vertexAttrib1fv(Y.location,lt)}}}}_()}function C(){N();for(let S in n){let R=n[S];for(let D in R){let z=R[D];for(let H in z)h(z[H].object),delete z[H];delete R[D]}delete n[S]}}function A(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let D in R){let z=R[D];for(let H in z)h(z[H].object),delete z[H];delete R[D]}delete n[S.id]}function P(S){for(let R in n){let D=n[R];if(D[S.id]===void 0)continue;let z=D[S.id];for(let H in z)h(z[H].object),delete z[H];delete D[S.id]}}function N(){E(),o=!0,r!==s&&(r=s,c(r.object))}function E(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:l,reset:N,resetDefaultState:E,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:P,initAttributes:g,enableAttribute:m,disableUnusedAttributes:_}}function $p(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function o(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function l(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let v=0;v<u;v++)p+=h[v];e.update(p,n,1)}function a(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let v=0;v<c.length;v++)o(c[v],h[v],d[v]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,d,0,u);let v=0;for(let g=0;g<u;g++)v+=h[g]*d[g];e.update(v,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=l,this.renderMultiDrawInstances=a}function Zp(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(P){return!(P!==Te&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function l(P){let N=P===En&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(P!==Ge&&n.convert(P)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==bn&&!N)}function a(P){if(P==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=a(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),f=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),b=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=v>0,A=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:a,textureFormatReadable:o,textureTypeReadable:l,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:v,maxTextureSize:g,maxCubemapSize:m,maxAttributes:f,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:b,vertexTextures:C,maxSamples:A}}function Kp(i){let t=this,e=null,n=0,s=!1,r=!1,o=new _n,l=new zt,a={value:null,needsUpdate:!1};this.uniform=a,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||s;return s=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let v=u.clippingPlanes,g=u.clipIntersection,m=u.clipShadows,f=i.get(u);if(!s||v===null||v.length===0||r&&!m)r?h(null):c();else{let _=r?0:n,M=_*4,b=f.clippingState||null;a.value=b,b=h(v,d,M,p);for(let C=0;C!==M;++C)b[C]=e[C];f.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=_}};function c(){a.value!==e&&(a.value=e,a.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,v){let g=u!==null?u.length:0,m=null;if(g!==0){if(m=a.value,v!==!0||m===null){let f=p+g*4,_=d.matrixWorldInverse;l.getNormalMatrix(_),(m===null||m.length<f)&&(m=new Float32Array(f));for(let M=0,b=p;M!==g;++M,b+=4)o.copy(u[M]).applyMatrix4(_,l),o.normal.toArray(m,b),m[b+3]=o.constant}a.value=m,a.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,m}}function Jp(i){let t=new WeakMap;function e(o,l){return l===so?o.mapping=xi:l===ro&&(o.mapping=_i),o}function n(o){if(o&&o.isTexture){let l=o.mapping;if(l===so||l===ro)if(t.has(o)){let a=t.get(o).texture;return e(a,o.mapping)}else{let a=o.image;if(a&&a.height>0){let c=new Lr(a.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){let l=o.target;l.removeEventListener("dispose",s);let a=t.get(l);a!==void 0&&(t.delete(l),a.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ss=4,ph=[.125,.215,.35,.446,.526,.582],Ei=20,dl=new Zr,mh=new jt,fl=null,pl=0,ml=0,gl=!1,bi=(1+Math.sqrt(5))/2,is=1/bi,gh=[new U(-bi,is,0),new U(bi,is,0),new U(-is,0,bi),new U(is,0,bi),new U(0,bi,-is),new U(0,bi,is),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],jp=new U,Xo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100,r={}){let{size:o=256,position:l=jp}=r;fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a,l),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_h(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(fl,pl,ml),this._renderer.xr.enabled=gl,t.scissorTest=!1,Go(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===xi||t.mapping===_i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),fl=this._renderer.getRenderTarget(),pl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:ye,minFilter:ye,generateMipmaps:!1,type:En,format:Te,colorSpace:On,depthBuffer:!1},s=vh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=vh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Qp(r)),this._blurMaterial=tm(r,t,e)}return s}_compileMaterial(t){let e=new Zt(this._lodPlanes[0],t);this._renderer.compile(e,dl)}_sceneToCubeUV(t,e,n,s,r){let a=new Ie(90,1,e,n),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,p=u.toneMapping;u.getClearColor(mh),u.toneMapping=mn,u.autoClear=!1,u.state.buffers.depth.getReversed()&&(u.setRenderTarget(s),u.clearDepth(),u.setRenderTarget(null));let g=new Es({name:"PMREM.Background",side:Fe,depthWrite:!1,depthTest:!1}),m=new Zt(new ji,g),f=!1,_=t.background;_?_.isColor&&(g.color.copy(_),t.background=null,f=!0):(g.color.copy(mh),f=!0);for(let M=0;M<6;M++){let b=M%3;b===0?(a.up.set(0,c[M],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x+h[M],r.y,r.z)):b===1?(a.up.set(0,0,c[M]),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y+h[M],r.z)):(a.up.set(0,c[M],0),a.position.set(r.x,r.y,r.z),a.lookAt(r.x,r.y,r.z+h[M]));let C=this._cubeSize;Go(s,b*C,M>2?C:0,C,C),u.setRenderTarget(s),f&&u.render(m,a),u.render(t,a)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=p,u.autoClear=d,t.background=_}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===xi||t.mapping===_i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_h()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=xh());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Zt(this._lodPlanes[0],r),l=r.uniforms;l.envMap.value=t;let a=this._cubeSize;Go(e,0,0,3*a,2*a),n.setRenderTarget(e),n.render(o,dl)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),l=gh[(s-r-1)%gh.length];this._blur(t,r-1,r,o,l)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,l){let a=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Zt(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[n]-1,v=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Ei-1),g=r/v,m=isFinite(r)?1+Math.floor(h*g):Ei;m>Ei&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ei}`);let f=[],_=0;for(let P=0;P<Ei;++P){let N=P/g,E=Math.exp(-N*N/2);f.push(E),P===0?_+=E:P<m&&(_+=2*E)}for(let P=0;P<f.length;P++)f[P]=f[P]/_;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=f,d.latitudinal.value=o==="latitudinal",l&&(d.poleAxis.value=l);let{_lodMax:M}=this;d.dTheta.value=v,d.mipInt.value=M-n;let b=this._sizeLods[s],C=3*b*(s>M-ss?s-M+ss:0),A=4*(this._cubeSize-b);Go(e,C,A,3*b,2*b),a.setRenderTarget(e),a.render(u,dl)}};function Qp(i){let t=[],e=[],n=[],s=i,r=i-ss+1+ph.length;for(let o=0;o<r;o++){let l=Math.pow(2,s);e.push(l);let a=1/l;o>i-ss?a=ph[o-i+ss-1]:o===0&&(a=0),n.push(a);let c=1/(l-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,v=6,g=3,m=2,f=1,_=new Float32Array(g*v*p),M=new Float32Array(m*v*p),b=new Float32Array(f*v*p);for(let A=0;A<p;A++){let P=A%3*2/3-1,N=A>2?0:-1,E=[P,N,0,P+2/3,N,0,P+2/3,N+1,0,P,N,0,P+2/3,N+1,0,P,N+1,0];_.set(E,g*v*A),M.set(d,m*v*A);let S=[A,A,A,A,A,A];b.set(S,f*v*A)}let C=new ce;C.setAttribute("position",new Gt(_,g)),C.setAttribute("uv",new Gt(M,m)),C.setAttribute("faceIndex",new Gt(b,f)),t.push(C),s>ss&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function vh(i,t,e){let n=new sn(i,t,e);return n.texture.mapping=Fs,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Go(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tm(i,t,e){let n=new Float32Array(Ei),s=new U(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:Ei,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function xh(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:wl(),fragmentShader:`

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
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function _h(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gn,depthTest:!1,depthWrite:!1})}function wl(){return`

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
	`}function em(i){let t=new WeakMap,e=null;function n(l){if(l&&l.isTexture){let a=l.mapping,c=a===so||a===ro,h=a===xi||a===_i;if(c||h){let u=t.get(l),d=u!==void 0?u.texture.pmremVersion:0;if(l.isRenderTargetTexture&&l.pmremVersion!==d)return e===null&&(e=new Xo(i)),u=c?e.fromEquirectangular(l,u):e.fromCubemap(l,u),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),u.texture;if(u!==void 0)return u.texture;{let p=l.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Xo(i)),u=c?e.fromEquirectangular(l):e.fromCubemap(l),u.texture.pmremVersion=l.pmremVersion,t.set(l,u),l.addEventListener("dispose",r),u.texture):null}}}return l}function s(l){let a=0,c=6;for(let h=0;h<c;h++)l[h]!==void 0&&a++;return a===c}function r(l){let a=l.target;a.removeEventListener("dispose",r);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&$i("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,t,e,n){let s={},r=new WeakMap;function o(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let v in d.attributes)t.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function l(u,d){return s[d.id]===!0||(d.addEventListener("dispose",o),s[d.id]=!0,e.memory.geometries++),d}function a(u){let d=u.attributes;for(let p in d)t.update(d[p],i.ARRAY_BUFFER)}function c(u){let d=[],p=u.index,v=u.attributes.position,g=0;if(p!==null){let _=p.array;g=p.version;for(let M=0,b=_.length;M<b;M+=3){let C=_[M+0],A=_[M+1],P=_[M+2];d.push(C,A,A,P,P,C)}}else if(v!==void 0){let _=v.array;g=v.version;for(let M=0,b=_.length/3-1;M<b;M+=3){let C=M+0,A=M+1,P=M+2;d.push(C,A,A,P,P,C)}}else return;let m=new(al(d)?ws:Ts)(d,1);m.version=g;let f=r.get(u);f&&t.remove(f),r.set(u,m)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:l,update:a,getWireframeAttribute:h}}function sm(i,t,e){let n;function s(d){n=d}let r,o;function l(d){r=d.type,o=d.bytesPerElement}function a(d,p){i.drawElements(n,p,r,d*o),e.update(p,n,1)}function c(d,p,v){v!==0&&(i.drawElementsInstanced(n,p,r,d*o,v),e.update(p,n,v))}function h(d,p,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,v);let m=0;for(let f=0;f<v;f++)m+=p[f];e.update(m,n,1)}function u(d,p,v,g){if(v===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let f=0;f<d.length;f++)c(d[f]/o,p[f],g[f]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,g,0,v);let f=0;for(let _=0;_<v;_++)f+=p[_]*g[_];e.update(f,n,1)}}this.setMode=s,this.setIndex=l,this.render=a,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,l){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=l*(r/3);break;case i.LINES:e.lines+=l*(r/2);break;case i.LINE_STRIP:e.lines+=l*(r-1);break;case i.LINE_LOOP:e.lines+=l*r;break;case i.POINTS:e.points+=l*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function om(i,t,e){let n=new WeakMap,s=new me;function r(o,l,a){let c=o.morphTargetInfluences,h=l.morphAttributes.position||l.morphAttributes.normal||l.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(l);if(d===void 0||d.count!==u){let E=function(){P.dispose(),n.delete(l),l.removeEventListener("dispose",E)};d!==void 0&&d.texture.dispose();let p=l.morphAttributes.position!==void 0,v=l.morphAttributes.normal!==void 0,g=l.morphAttributes.color!==void 0,m=l.morphAttributes.position||[],f=l.morphAttributes.normal||[],_=l.morphAttributes.color||[],M=0;p===!0&&(M=1),v===!0&&(M=2),g===!0&&(M=3);let b=l.attributes.position.count*M,C=1;b>t.maxTextureSize&&(C=Math.ceil(b/t.maxTextureSize),b=t.maxTextureSize);let A=new Float32Array(b*C*4*u),P=new Ss(A,b,C,u);P.type=bn,P.needsUpdate=!0;let N=M*4;for(let S=0;S<u;S++){let R=m[S],D=f[S],z=_[S],H=b*C*4*S;for(let G=0;G<R.count;G++){let q=G*N;p===!0&&(s.fromBufferAttribute(R,G),A[H+q+0]=s.x,A[H+q+1]=s.y,A[H+q+2]=s.z,A[H+q+3]=0),v===!0&&(s.fromBufferAttribute(D,G),A[H+q+4]=s.x,A[H+q+5]=s.y,A[H+q+6]=s.z,A[H+q+7]=0),g===!0&&(s.fromBufferAttribute(z,G),A[H+q+8]=s.x,A[H+q+9]=s.y,A[H+q+10]=s.z,A[H+q+11]=z.itemSize===4?s.w:1)}}d={count:u,texture:P,size:new Yt(b,C)},n.set(l,d),l.addEventListener("dispose",E)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)a.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let p=0;for(let g=0;g<c.length;g++)p+=c[g];let v=l.morphTargetsRelative?1:1-p;a.getUniforms().setValue(i,"morphTargetBaseInfluence",v),a.getUniforms().setValue(i,"morphTargetInfluences",c)}a.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),a.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function am(i,t,e,n){let s=new WeakMap;function r(a){let c=n.render.frame,h=a.geometry,u=t.get(a,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),a.isInstancedMesh&&(a.hasEventListener("dispose",l)===!1&&a.addEventListener("dispose",l),s.get(a)!==c&&(e.update(a.instanceMatrix,i.ARRAY_BUFFER),a.instanceColor!==null&&e.update(a.instanceColor,i.ARRAY_BUFFER),s.set(a,c))),a.isSkinnedMesh){let d=a.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function o(){s=new WeakMap}function l(a){let c=a.target;c.removeEventListener("dispose",l),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}var Bh=new Ve,yh=new Ls(1,1),kh=new Ss,zh=new Ki,Hh=new As,Mh=[],Sh=[],bh=new Float32Array(16),Eh=new Float32Array(9),Th=new Float32Array(4);function os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Mh[s];if(r===void 0&&(r=new Float32Array(s),Mh[s]=r),t!==0){n.toArray(r,0);for(let o=1,l=0;o!==t;++o)l+=e,i[o].toArray(r,l)}return r}function Me(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Yo(i,t){let e=Sh[t];e===void 0&&(e=new Int32Array(t),Sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Me(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Th.set(n),i.uniformMatrix2fv(this.addr,!1,Th),Se(e,n)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;Eh.set(n),i.uniformMatrix3fv(this.addr,!1,Eh),Se(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Me(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(Me(e,n))return;bh.set(n),i.uniformMatrix4fv(this.addr,!1,bh),Se(e,n)}}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function _m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Me(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Me(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Me(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(yh.compareFunction=ol,r=yh):r=Bh,e.setTexture2D(t||r,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||zh,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hh,s)}function wm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kh,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return dm;case 35675:return fm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return xm;case 5125:return _m;case 36294:return ym;case 36295:return Mm;case 36296:return Sm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Em;case 35680:case 36300:case 36308:case 36293:return Tm;case 36289:case 36303:case 36311:case 36292:return wm}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){let e=os(t,this.size,2);i.uniform2fv(this.addr,e)}function Im(i,t){let e=os(t,this.size,3);i.uniform3fv(this.addr,e)}function Pm(i,t){let e=os(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){let e=os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Um(i,t){let e=os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Nm(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function Om(i,t){i.uniform3iv(this.addr,t)}function Bm(i,t){i.uniform4iv(this.addr,t)}function km(i,t){i.uniform1uiv(this.addr,t)}function zm(i,t){i.uniform2uiv(this.addr,t)}function Hm(i,t){i.uniform3uiv(this.addr,t)}function Vm(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Bh,r[o])}function Wm(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||zh,r[o])}function Xm(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Hh,r[o])}function qm(i,t,e){let n=this.cache,s=t.length,r=Yo(e,s);Me(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||kh,r[o])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Im;case 35666:return Pm;case 35674:return Lm;case 35675:return Dm;case 35676:return Um;case 5124:case 35670:return Nm;case 35667:case 35671:return Fm;case 35668:case 35672:return Om;case 35669:case 35673:return Bm;case 5125:return km;case 36294:return zm;case 36295:return Hm;case 36296:return Vm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var xl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},_l=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},yl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let l=s[r];l.setValue(t,e[l.id],n)}}},vl=/(\w+)(\])?(\[|\.)?/g;function wh(i,t){i.seq.push(t),i.map[t.id]=t}function $m(i,t,e){let n=i.name,s=n.length;for(vl.lastIndex=0;;){let r=vl.exec(n),o=vl.lastIndex,l=r[1],a=r[2]==="]",c=r[3];if(a&&(l=l|0),c===void 0||c==="["&&o+2===s){wh(e,c===void 0?new xl(l,i,t):new _l(l,i,t));break}else{let u=e.map[l];u===void 0&&(u=new yl(l),wh(e,u)),e=u}}}var rs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);$m(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let l=e[r],a=n[l.id];a.needsUpdate!==!1&&l.setValue(t,a.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function Ah(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Zm=37297,Km=0;function Jm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let l=o+1;n.push(`${l===t?">":" "} ${l}: ${e[o]}`)}return n.join(`
`)}var Rh=new zt;function jm(i){Jt._getMatrix(Rh,Jt.workingColorSpace,i);let t=`mat3( ${Rh.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case _s:return[t,"LinearTransferOETF"];case ee:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ch(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let o=/ERROR: 0:(\d+)/.exec(r);if(o){let l=parseInt(o[1]);return e.toUpperCase()+`

`+r+`

`+Jm(i.getShaderSource(t),l)}else return r}function Qm(i,t){let e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function t0(i,t){let e;switch(t){case Wc:e="Linear";break;case Xc:e="Reinhard";break;case qc:e="Cineon";break;case Yc:e="ACESFilmic";break;case Zc:e="AgX";break;case Kc:e="Neutral";break;case $c:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wo=new U;function e0(){Jt.getLuminanceCoefficients(Wo);let i=Wo.x.toFixed(4),t=Wo.y.toFixed(4),e=Wo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function n0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function i0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function s0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,l=1;r.type===i.FLOAT_MAT2&&(l=2),r.type===i.FLOAT_MAT3&&(l=3),r.type===i.FLOAT_MAT4&&(l=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:l}}return e}function Ws(i){return i!==""}function Ih(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ph(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var r0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ml(i){return i.replace(r0,a0)}var o0=new Map;function a0(i,t){let e=Vt[t];if(e===void 0){let n=o0.get(t);if(n!==void 0)e=Vt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ml(e)}var l0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Lh(i){return i.replace(l0,c0)}function c0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Dh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function h0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qa?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===Tc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Mn&&(t="SHADOWMAP_TYPE_VSM"),t}function u0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case xi:case _i:t="ENVMAP_TYPE_CUBE";break;case Fs:t="ENVMAP_TYPE_CUBE_UV";break}return t}function d0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _i:t="ENVMAP_MODE_REFRACTION";break}return t}function f0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ka:t="ENVMAP_BLENDING_MULTIPLY";break;case Vc:t="ENVMAP_BLENDING_MIX";break;case Gc:t="ENVMAP_BLENDING_ADD";break}return t}function p0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function m0(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,l=e.fragmentShader,a=h0(e),c=u0(e),h=d0(e),u=f0(e),d=p0(e),p=n0(e),v=i0(r),g=s.createProgram(),m,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ws).join(`
`),m.length>0&&(m+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ws).join(`
`),f.length>0&&(f+=`
`)):(m=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),f=[Dh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+a:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==mn?"#define TONE_MAPPING":"",e.toneMapping!==mn?Vt.tonemapping_pars_fragment:"",e.toneMapping!==mn?t0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Vt.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),e0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),o=Ml(o),o=Ih(o,e),o=Ph(o,e),l=Ml(l),l=Ih(l,e),l=Ph(l,e),o=Lh(o),l=Lh(l),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,f=["#define varying in",e.glslVersion===Vs?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vs?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let M=_+m+o,b=_+f+l,C=Ah(s,s.VERTEX_SHADER,M),A=Ah(s,s.FRAGMENT_SHADER,b);s.attachShader(g,C),s.attachShader(g,A),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function P(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(g)||"",z=s.getShaderInfoLog(C)||"",H=s.getShaderInfoLog(A)||"",G=D.trim(),q=z.trim(),Q=H.trim(),Y=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(Y=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,g,C,A);else{let lt=Ch(s,C,"vertex"),bt=Ch(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+G+`
`+lt+`
`+bt)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(q===""||Q==="")&&(tt=!1);tt&&(R.diagnostics={runnable:Y,programLog:G,vertexShader:{log:q,prefix:m},fragmentShader:{log:Q,prefix:f}})}s.deleteShader(C),s.deleteShader(A),N=new rs(s,g),E=s0(s,g)}let N;this.getUniforms=function(){return N===void 0&&P(this),N};let E;this.getAttributes=function(){return E===void 0&&P(this),E};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=s.getProgramParameter(g,Zm)),S},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Km++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=C,this.fragmentShader=A,this}var g0=0,Sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new bl(t),e.set(t,n)),n}},bl=class{constructor(t){this.id=g0++,this.code=t,this.usedTimes=0}};function v0(i,t,e,n,s,r,o){let l=new bs,a=new Sl,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(E){return c.add(E),E===0?"uv":`uv${E}`}function m(E,S,R,D,z){let H=D.fog,G=z.geometry,q=E.isMeshStandardMaterial?D.environment:null,Q=(E.isMeshStandardMaterial?e:t).get(E.envMap||q),Y=Q&&Q.mapping===Fs?Q.image.height:null,tt=v[E.type];E.precision!==null&&(p=s.getMaxPrecision(E.precision),p!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",p,"instead."));let lt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,bt=lt!==void 0?lt.length:0,Bt=0;G.morphAttributes.position!==void 0&&(Bt=1),G.morphAttributes.normal!==void 0&&(Bt=2),G.morphAttributes.color!==void 0&&(Bt=3);let Qt,Kt,Wt,K;if(tt){let Nt=Tn[tt];Qt=Nt.vertexShader,Kt=Nt.fragmentShader}else Qt=E.vertexShader,Kt=E.fragmentShader,a.update(E),Wt=a.getVertexShaderID(E),K=a.getFragmentShaderID(E);let j=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),Pt=z.isInstancedMesh===!0,vt=z.isBatchedMesh===!0,Ht=!!E.map,ge=!!E.matcap,I=!!Q,ie=!!E.aoMap,Ut=!!E.lightMap,Rt=!!E.bumpMap,gt=!!E.normalMap,oe=!!E.displacementMap,yt=!!E.emissiveMap,Ot=!!E.metalnessMap,xe=!!E.roughnessMap,$t=E.anisotropy>0,w=E.clearcoat>0,x=E.dispersion>0,k=E.iridescence>0,Z=E.sheen>0,J=E.transmission>0,$=$t&&!!E.anisotropyMap,wt=w&&!!E.clearcoatMap,rt=w&&!!E.clearcoatNormalMap,Mt=w&&!!E.clearcoatRoughnessMap,xt=k&&!!E.iridescenceMap,et=k&&!!E.iridescenceThicknessMap,ht=Z&&!!E.sheenColorMap,It=Z&&!!E.sheenRoughnessMap,Et=!!E.specularMap,at=!!E.specularColorMap,kt=!!E.specularIntensityMap,L=J&&!!E.transmissionMap,it=J&&!!E.thicknessMap,ot=!!E.gradientMap,dt=!!E.alphaMap,nt=E.alphaTest>0,T=!!E.alphaHash,O=!!E.extensions,W=mn;E.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(W=i.toneMapping);let Tt={shaderID:tt,shaderType:E.type,shaderName:E.name,vertexShader:Qt,fragmentShader:Kt,defines:E.defines,customVertexShaderID:Wt,customFragmentShaderID:K,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:p,batching:vt,batchingColor:vt&&z._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&z.instanceColor!==null,instancingMorph:Pt&&z.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:j===null?i.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:On,alphaToCoverage:!!E.alphaToCoverage,map:Ht,matcap:ge,envMap:I,envMapMode:I&&Q.mapping,envMapCubeUVHeight:Y,aoMap:ie,lightMap:Ut,bumpMap:Rt,normalMap:gt,displacementMap:d&&oe,emissiveMap:yt,normalMapObjectSpace:gt&&E.normalMapType===eh,normalMapTangentSpace:gt&&E.normalMapType===th,metalnessMap:Ot,roughnessMap:xe,anisotropy:$t,anisotropyMap:$,clearcoat:w,clearcoatMap:wt,clearcoatNormalMap:rt,clearcoatRoughnessMap:Mt,dispersion:x,iridescence:k,iridescenceMap:xt,iridescenceThicknessMap:et,sheen:Z,sheenColorMap:ht,sheenRoughnessMap:It,specularMap:Et,specularColorMap:at,specularIntensityMap:kt,transmission:J,transmissionMap:L,thicknessMap:it,gradientMap:ot,opaque:E.transparent===!1&&E.blending===pi&&E.alphaToCoverage===!1,alphaMap:dt,alphaTest:nt,alphaHash:T,combine:E.combine,mapUv:Ht&&g(E.map.channel),aoMapUv:ie&&g(E.aoMap.channel),lightMapUv:Ut&&g(E.lightMap.channel),bumpMapUv:Rt&&g(E.bumpMap.channel),normalMapUv:gt&&g(E.normalMap.channel),displacementMapUv:oe&&g(E.displacementMap.channel),emissiveMapUv:yt&&g(E.emissiveMap.channel),metalnessMapUv:Ot&&g(E.metalnessMap.channel),roughnessMapUv:xe&&g(E.roughnessMap.channel),anisotropyMapUv:$&&g(E.anisotropyMap.channel),clearcoatMapUv:wt&&g(E.clearcoatMap.channel),clearcoatNormalMapUv:rt&&g(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&g(E.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&g(E.iridescenceMap.channel),iridescenceThicknessMapUv:et&&g(E.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&g(E.sheenColorMap.channel),sheenRoughnessMapUv:It&&g(E.sheenRoughnessMap.channel),specularMapUv:Et&&g(E.specularMap.channel),specularColorMapUv:at&&g(E.specularColorMap.channel),specularIntensityMapUv:kt&&g(E.specularIntensityMap.channel),transmissionMapUv:L&&g(E.transmissionMap.channel),thicknessMapUv:it&&g(E.thicknessMap.channel),alphaMapUv:dt&&g(E.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(gt||$t),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!G.attributes.uv&&(Ht||dt),fog:!!H,useFog:E.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:mt,skinning:z.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:bt,morphTextureStride:Bt,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:E.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:W,decodeVideoTexture:Ht&&E.map.isVideoTexture===!0&&Jt.getTransfer(E.map.colorSpace)===ee,decodeVideoTextureEmissive:yt&&E.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(E.emissiveMap.colorSpace)===ee,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ee,flipSided:E.side===Fe,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:O&&E.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(O&&E.extensions.multiDraw===!0||vt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function f(E){let S=[];if(E.shaderID?S.push(E.shaderID):(S.push(E.customVertexShaderID),S.push(E.customFragmentShaderID)),E.defines!==void 0)for(let R in E.defines)S.push(R),S.push(E.defines[R]);return E.isRawShaderMaterial===!1&&(_(S,E),M(S,E),S.push(i.outputColorSpace)),S.push(E.customProgramCacheKey),S.join()}function _(E,S){E.push(S.precision),E.push(S.outputColorSpace),E.push(S.envMapMode),E.push(S.envMapCubeUVHeight),E.push(S.mapUv),E.push(S.alphaMapUv),E.push(S.lightMapUv),E.push(S.aoMapUv),E.push(S.bumpMapUv),E.push(S.normalMapUv),E.push(S.displacementMapUv),E.push(S.emissiveMapUv),E.push(S.metalnessMapUv),E.push(S.roughnessMapUv),E.push(S.anisotropyMapUv),E.push(S.clearcoatMapUv),E.push(S.clearcoatNormalMapUv),E.push(S.clearcoatRoughnessMapUv),E.push(S.iridescenceMapUv),E.push(S.iridescenceThicknessMapUv),E.push(S.sheenColorMapUv),E.push(S.sheenRoughnessMapUv),E.push(S.specularMapUv),E.push(S.specularColorMapUv),E.push(S.specularIntensityMapUv),E.push(S.transmissionMapUv),E.push(S.thicknessMapUv),E.push(S.combine),E.push(S.fogExp2),E.push(S.sizeAttenuation),E.push(S.morphTargetsCount),E.push(S.morphAttributeCount),E.push(S.numDirLights),E.push(S.numPointLights),E.push(S.numSpotLights),E.push(S.numSpotLightMaps),E.push(S.numHemiLights),E.push(S.numRectAreaLights),E.push(S.numDirLightShadows),E.push(S.numPointLightShadows),E.push(S.numSpotLightShadows),E.push(S.numSpotLightShadowsWithMaps),E.push(S.numLightProbes),E.push(S.shadowMapType),E.push(S.toneMapping),E.push(S.numClippingPlanes),E.push(S.numClipIntersection),E.push(S.depthPacking)}function M(E,S){l.disableAll(),S.supportsVertexTextures&&l.enable(0),S.instancing&&l.enable(1),S.instancingColor&&l.enable(2),S.instancingMorph&&l.enable(3),S.matcap&&l.enable(4),S.envMap&&l.enable(5),S.normalMapObjectSpace&&l.enable(6),S.normalMapTangentSpace&&l.enable(7),S.clearcoat&&l.enable(8),S.iridescence&&l.enable(9),S.alphaTest&&l.enable(10),S.vertexColors&&l.enable(11),S.vertexAlphas&&l.enable(12),S.vertexUv1s&&l.enable(13),S.vertexUv2s&&l.enable(14),S.vertexUv3s&&l.enable(15),S.vertexTangents&&l.enable(16),S.anisotropy&&l.enable(17),S.alphaHash&&l.enable(18),S.batching&&l.enable(19),S.dispersion&&l.enable(20),S.batchingColor&&l.enable(21),S.gradientMap&&l.enable(22),E.push(l.mask),l.disableAll(),S.fog&&l.enable(0),S.useFog&&l.enable(1),S.flatShading&&l.enable(2),S.logarithmicDepthBuffer&&l.enable(3),S.reversedDepthBuffer&&l.enable(4),S.skinning&&l.enable(5),S.morphTargets&&l.enable(6),S.morphNormals&&l.enable(7),S.morphColors&&l.enable(8),S.premultipliedAlpha&&l.enable(9),S.shadowMapEnabled&&l.enable(10),S.doubleSided&&l.enable(11),S.flipSided&&l.enable(12),S.useDepthPacking&&l.enable(13),S.dithering&&l.enable(14),S.transmission&&l.enable(15),S.sheen&&l.enable(16),S.opaque&&l.enable(17),S.pointsUvs&&l.enable(18),S.decodeVideoTexture&&l.enable(19),S.decodeVideoTextureEmissive&&l.enable(20),S.alphaToCoverage&&l.enable(21),E.push(l.mask)}function b(E){let S=v[E.type],R;if(S){let D=Tn[S];R=dh.clone(D.uniforms)}else R=E.uniforms;return R}function C(E,S){let R;for(let D=0,z=h.length;D<z;D++){let H=h[D];if(H.cacheKey===S){R=H,++R.usedTimes;break}}return R===void 0&&(R=new m0(i,S,E,r),h.push(R)),R}function A(E){if(--E.usedTimes===0){let S=h.indexOf(E);h[S]=h[h.length-1],h.pop(),E.destroy()}}function P(E){a.remove(E)}function N(){a.dispose()}return{getParameters:m,getProgramCacheKey:f,getUniforms:b,acquireProgram:C,releaseProgram:A,releaseShaderCache:P,programs:h,dispose:N}}function x0(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let l=i.get(o);return l===void 0&&(l={},i.set(o,l)),l}function n(o){i.delete(o)}function s(o,l,a){i.get(o)[l]=a}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function _0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Uh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Nh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(u,d,p,v,g,m){let f=i[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:v,renderOrder:u.renderOrder,z:g,group:m},i[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=v,f.renderOrder=u.renderOrder,f.z=g,f.group=m),t++,f}function l(u,d,p,v,g,m){let f=o(u,d,p,v,g,m);p.transmission>0?n.push(f):p.transparent===!0?s.push(f):e.push(f)}function a(u,d,p,v,g,m){let f=o(u,d,p,v,g,m);p.transmission>0?n.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||_0),n.length>1&&n.sort(d||Uh),s.length>1&&s.sort(d||Uh)}function h(){for(let u=t,d=i.length;u<d;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:a,finish:h,sort:c}}function y0(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Nh,i.set(n,[o])):s>=r.length?(o=new Nh,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function M0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new jt};break;case"SpotLight":e={position:new U,direction:new U,color:new jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new jt,groundColor:new jt};break;case"RectAreaLight":e={color:new jt,position:new U,halfWidth:new U,halfHeight:new U};break}return i[t.id]=e,e}}}function S0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var b0=0;function E0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function T0(i){let t=new M0,e=S0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new U);let s=new U,r=new ve,o=new ve;function l(c){let h=0,u=0,d=0;for(let E=0;E<9;E++)n.probe[E].set(0,0,0);let p=0,v=0,g=0,m=0,f=0,_=0,M=0,b=0,C=0,A=0,P=0;c.sort(E0);for(let E=0,S=c.length;E<S;E++){let R=c[E],D=R.color,z=R.intensity,H=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=D.r*z,u+=D.g*z,d+=D.b*z;else if(R.isLightProbe){for(let q=0;q<9;q++)n.probe[q].addScaledVector(R.sh.coefficients[q],z);P++}else if(R.isDirectionalLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,Y=e.get(R);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.directionalShadow[p]=Y,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=R.shadow.matrix,_++}n.directional[p]=q,p++}else if(R.isSpotLight){let q=t.get(R);q.position.setFromMatrixPosition(R.matrixWorld),q.color.copy(D).multiplyScalar(z),q.distance=H,q.coneCos=Math.cos(R.angle),q.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),q.decay=R.decay,n.spot[g]=q;let Q=R.shadow;if(R.map&&(n.spotLightMap[C]=R.map,C++,Q.updateMatrices(R),R.castShadow&&A++),n.spotLightMatrix[g]=Q.matrix,R.castShadow){let Y=e.get(R);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,n.spotShadow[g]=Y,n.spotShadowMap[g]=G,b++}g++}else if(R.isRectAreaLight){let q=t.get(R);q.color.copy(D).multiplyScalar(z),q.halfWidth.set(R.width*.5,0,0),q.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=q,m++}else if(R.isPointLight){let q=t.get(R);if(q.color.copy(R.color).multiplyScalar(R.intensity),q.distance=R.distance,q.decay=R.decay,R.castShadow){let Q=R.shadow,Y=e.get(R);Y.shadowIntensity=Q.intensity,Y.shadowBias=Q.bias,Y.shadowNormalBias=Q.normalBias,Y.shadowRadius=Q.radius,Y.shadowMapSize=Q.mapSize,Y.shadowCameraNear=Q.camera.near,Y.shadowCameraFar=Q.camera.far,n.pointShadow[v]=Y,n.pointShadowMap[v]=G,n.pointShadowMatrix[v]=R.shadow.matrix,M++}n.point[v]=q,v++}else if(R.isHemisphereLight){let q=t.get(R);q.skyColor.copy(R.color).multiplyScalar(z),q.groundColor.copy(R.groundColor).multiplyScalar(z),n.hemi[f]=q,f++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let N=n.hash;(N.directionalLength!==p||N.pointLength!==v||N.spotLength!==g||N.rectAreaLength!==m||N.hemiLength!==f||N.numDirectionalShadows!==_||N.numPointShadows!==M||N.numSpotShadows!==b||N.numSpotMaps!==C||N.numLightProbes!==P)&&(n.directional.length=p,n.spot.length=g,n.rectArea.length=m,n.point.length=v,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=b,n.spotShadowMap.length=b,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=b+C-A,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=A,n.numLightProbes=P,N.directionalLength=p,N.pointLength=v,N.spotLength=g,N.rectAreaLength=m,N.hemiLength=f,N.numDirectionalShadows=_,N.numPointShadows=M,N.numSpotShadows=b,N.numSpotMaps=C,N.numLightProbes=P,n.version=b0++)}function a(c,h){let u=0,d=0,p=0,v=0,g=0,m=h.matrixWorldInverse;for(let f=0,_=c.length;f<_;f++){let M=c[f];if(M.isDirectionalLight){let b=n.directional[u];b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),u++}else if(M.isSpotLight){let b=n.spot[p];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),b.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(m),p++}else if(M.isRectAreaLight){let b=n.rectArea[v];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),o.identity(),r.copy(M.matrixWorld),r.premultiply(m),o.extractRotation(r),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),v++}else if(M.isPointLight){let b=n.point[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(m),d++}else if(M.isHemisphereLight){let b=n.hemi[g];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(m),g++}}}return{setup:l,setupView:a,state:n}}function Fh(i){let t=new T0(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function o(h){n.push(h)}function l(){t.setup(e)}function a(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:l,setupLightsView:a,pushLight:r,pushShadow:o}}function w0(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),l;return o===void 0?(l=new Fh(i),t.set(s,[l])):r>=o.length?(l=new Fh(i),o.push(l)):l=o[r],l}function n(){t=new WeakMap}return{get:e,dispose:n}}var A0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R0=`uniform sampler2D shadow_pass;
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
}`;function C0(i,t,e){let n=new Is,s=new Yt,r=new Yt,o=new me,l=new Br({depthPacking:Qc}),a=new kr,c={},h=e.maxTextureSize,u={[Fn]:Fe,[Fe]:Fn,[Ee]:Ee},d=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:A0,fragmentShader:R0}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let v=new ce;v.setAttribute("position",new Gt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new Zt(v,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let f=this.type;this.render=function(A,P,N){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;let E=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(Gn),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let z=f!==Mn&&this.type===Mn,H=f===Mn&&this.type!==Mn;for(let G=0,q=A.length;G<q;G++){let Q=A[G],Y=Q.shadow;if(Y===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;s.copy(Y.mapSize);let tt=Y.getFrameExtents();if(s.multiply(tt),r.copy(Y.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,Y.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,Y.mapSize.y=r.y)),Y.map===null||z===!0||H===!0){let bt=this.type!==Mn?{minFilter:He,magFilter:He}:{};Y.map!==null&&Y.map.dispose(),Y.map=new sn(s.x,s.y,bt),Y.map.texture.name=Q.name+".shadowMap",Y.camera.updateProjectionMatrix()}i.setRenderTarget(Y.map),i.clear();let lt=Y.getViewportCount();for(let bt=0;bt<lt;bt++){let Bt=Y.getViewport(bt);o.set(r.x*Bt.x,r.y*Bt.y,r.x*Bt.z,r.y*Bt.w),D.viewport(o),Y.updateMatrices(Q,bt),n=Y.getFrustum(),b(P,N,Y.camera,Q,this.type)}Y.isPointLightShadow!==!0&&this.type===Mn&&_(Y,N),Y.needsUpdate=!1}f=this.type,m.needsUpdate=!1,i.setRenderTarget(E,S,R)};function _(A,P){let N=t.update(g);d.defines.VSM_SAMPLES!==A.blurSamples&&(d.defines.VSM_SAMPLES=A.blurSamples,p.defines.VSM_SAMPLES=A.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new sn(s.x,s.y)),d.uniforms.shadow_pass.value=A.map.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,i.setRenderTarget(A.mapPass),i.clear(),i.renderBufferDirect(P,null,N,d,g,null),p.uniforms.shadow_pass.value=A.mapPass.texture,p.uniforms.resolution.value=A.mapSize,p.uniforms.radius.value=A.radius,i.setRenderTarget(A.map),i.clear(),i.renderBufferDirect(P,null,N,p,g,null)}function M(A,P,N,E){let S=null,R=N.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(R!==void 0)S=R;else if(S=N.isPointLight===!0?a:l,i.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0||P.alphaToCoverage===!0){let D=S.uuid,z=P.uuid,H=c[D];H===void 0&&(H={},c[D]=H);let G=H[z];G===void 0&&(G=S.clone(),H[z]=G,P.addEventListener("dispose",C)),S=G}if(S.visible=P.visible,S.wireframe=P.wireframe,E===Mn?S.side=P.shadowSide!==null?P.shadowSide:P.side:S.side=P.shadowSide!==null?P.shadowSide:u[P.side],S.alphaMap=P.alphaMap,S.alphaTest=P.alphaToCoverage===!0?.5:P.alphaTest,S.map=P.map,S.clipShadows=P.clipShadows,S.clippingPlanes=P.clippingPlanes,S.clipIntersection=P.clipIntersection,S.displacementMap=P.displacementMap,S.displacementScale=P.displacementScale,S.displacementBias=P.displacementBias,S.wireframeLinewidth=P.wireframeLinewidth,S.linewidth=P.linewidth,N.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let D=i.properties.get(S);D.light=N}return S}function b(A,P,N,E,S){if(A.visible===!1)return;if(A.layers.test(P.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&S===Mn)&&(!A.frustumCulled||n.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,A.matrixWorld);let z=t.update(A),H=A.material;if(Array.isArray(H)){let G=z.groups;for(let q=0,Q=G.length;q<Q;q++){let Y=G[q],tt=H[Y.materialIndex];if(tt&&tt.visible){let lt=M(A,tt,E,S);A.onBeforeShadow(i,A,P,N,z,lt,Y),i.renderBufferDirect(N,null,z,lt,A,Y),A.onAfterShadow(i,A,P,N,z,lt,Y)}}}else if(H.visible){let G=M(A,H,E,S);A.onBeforeShadow(i,A,P,N,z,G,null),i.renderBufferDirect(N,null,z,G,A,null),A.onAfterShadow(i,A,P,N,z,G,null)}}let D=A.children;for(let z=0,H=D.length;z<H;z++)b(D[z],P,N,E,S)}function C(A){A.target.removeEventListener("dispose",C);for(let N in c){let E=c[N],S=A.target.uuid;S in E&&(E[S].dispose(),delete E[S])}}}var I0={[Jr]:jr,[Qr]:no,[to]:io,[mi]:eo,[jr]:Jr,[no]:Qr,[io]:to,[eo]:mi};function P0(i,t){function e(){let L=!1,it=new me,ot=null,dt=new me(0,0,0,0);return{setMask:function(nt){ot!==nt&&!L&&(i.colorMask(nt,nt,nt,nt),ot=nt)},setLocked:function(nt){L=nt},setClear:function(nt,T,O,W,Tt){Tt===!0&&(nt*=W,T*=W,O*=W),it.set(nt,T,O,W),dt.equals(it)===!1&&(i.clearColor(nt,T,O,W),dt.copy(it))},reset:function(){L=!1,ot=null,dt.set(-1,0,0,0)}}}function n(){let L=!1,it=!1,ot=null,dt=null,nt=null;return{setReversed:function(T){if(it!==T){let O=t.get("EXT_clip_control");T?O.clipControlEXT(O.LOWER_LEFT_EXT,O.ZERO_TO_ONE_EXT):O.clipControlEXT(O.LOWER_LEFT_EXT,O.NEGATIVE_ONE_TO_ONE_EXT),it=T;let W=nt;nt=null,this.setClear(W)}},getReversed:function(){return it},setTest:function(T){T?j(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(T){ot!==T&&!L&&(i.depthMask(T),ot=T)},setFunc:function(T){if(it&&(T=I0[T]),dt!==T){switch(T){case Jr:i.depthFunc(i.NEVER);break;case jr:i.depthFunc(i.ALWAYS);break;case Qr:i.depthFunc(i.LESS);break;case mi:i.depthFunc(i.LEQUAL);break;case to:i.depthFunc(i.EQUAL);break;case eo:i.depthFunc(i.GEQUAL);break;case no:i.depthFunc(i.GREATER);break;case io:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}dt=T}},setLocked:function(T){L=T},setClear:function(T){nt!==T&&(it&&(T=1-T),i.clearDepth(T),nt=T)},reset:function(){L=!1,ot=null,dt=null,nt=null,it=!1}}}function s(){let L=!1,it=null,ot=null,dt=null,nt=null,T=null,O=null,W=null,Tt=null;return{setTest:function(Nt){L||(Nt?j(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(Nt){it!==Nt&&!L&&(i.stencilMask(Nt),it=Nt)},setFunc:function(Nt,Ae,xn){(ot!==Nt||dt!==Ae||nt!==xn)&&(i.stencilFunc(Nt,Ae,xn),ot=Nt,dt=Ae,nt=xn)},setOp:function(Nt,Ae,xn){(T!==Nt||O!==Ae||W!==xn)&&(i.stencilOp(Nt,Ae,xn),T=Nt,O=Ae,W=xn)},setLocked:function(Nt){L=Nt},setClear:function(Nt){Tt!==Nt&&(i.clearStencil(Nt),Tt=Nt)},reset:function(){L=!1,it=null,ot=null,dt=null,nt=null,T=null,O=null,W=null,Tt=null}}}let r=new e,o=new n,l=new s,a=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,_=null,M=null,b=null,C=null,A=null,P=new jt(0,0,0),N=0,E=!1,S=null,R=null,D=null,z=null,H=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),q=!1,Q=0,Y=i.getParameter(i.VERSION);Y.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(Y)[1]),q=Q>=1):Y.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(Y)[1]),q=Q>=2);let tt=null,lt={},bt=i.getParameter(i.SCISSOR_BOX),Bt=i.getParameter(i.VIEWPORT),Qt=new me().fromArray(bt),Kt=new me().fromArray(Bt);function Wt(L,it,ot,dt){let nt=new Uint8Array(4),T=i.createTexture();i.bindTexture(L,T),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let O=0;O<ot;O++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(it,0,i.RGBA,1,1,dt,0,i.RGBA,i.UNSIGNED_BYTE,nt):i.texImage2D(it+O,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,nt);return T}let K={};K[i.TEXTURE_2D]=Wt(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=Wt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=Wt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=Wt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),l.setClear(0),j(i.DEPTH_TEST),o.setFunc(mi),Rt(!1),gt(Xa),j(i.CULL_FACE),ie(Gn);function j(L){h[L]!==!0&&(i.enable(L),h[L]=!0)}function mt(L){h[L]!==!1&&(i.disable(L),h[L]=!1)}function Pt(L,it){return u[L]!==it?(i.bindFramebuffer(L,it),u[L]=it,L===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=it),L===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=it),!0):!1}function vt(L,it){let ot=p,dt=!1;if(L){ot=d.get(it),ot===void 0&&(ot=[],d.set(it,ot));let nt=L.textures;if(ot.length!==nt.length||ot[0]!==i.COLOR_ATTACHMENT0){for(let T=0,O=nt.length;T<O;T++)ot[T]=i.COLOR_ATTACHMENT0+T;ot.length=nt.length,dt=!0}}else ot[0]!==i.BACK&&(ot[0]=i.BACK,dt=!0);dt&&i.drawBuffers(ot)}function Ht(L){return v!==L?(i.useProgram(L),v=L,!0):!1}let ge={[we]:i.FUNC_ADD,[wc]:i.FUNC_SUBTRACT,[Ac]:i.FUNC_REVERSE_SUBTRACT};ge[Rc]=i.MIN,ge[Cc]=i.MAX;let I={[Ic]:i.ZERO,[Oe]:i.ONE,[Pc]:i.SRC_COLOR,[Tr]:i.SRC_ALPHA,[Oc]:i.SRC_ALPHA_SATURATE,[Nc]:i.DST_COLOR,[Dc]:i.DST_ALPHA,[Lc]:i.ONE_MINUS_SRC_COLOR,[Xi]:i.ONE_MINUS_SRC_ALPHA,[Fc]:i.ONE_MINUS_DST_COLOR,[Uc]:i.ONE_MINUS_DST_ALPHA,[Bc]:i.CONSTANT_COLOR,[kc]:i.ONE_MINUS_CONSTANT_COLOR,[zc]:i.CONSTANT_ALPHA,[Hc]:i.ONE_MINUS_CONSTANT_ALPHA};function ie(L,it,ot,dt,nt,T,O,W,Tt,Nt){if(L===Gn){g===!0&&(mt(i.BLEND),g=!1);return}if(g===!1&&(j(i.BLEND),g=!0),L!==pn){if(L!==m||Nt!==E){if((f!==we||b!==we)&&(i.blendEquation(i.FUNC_ADD),f=we,b=we),Nt)switch(L){case pi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFunc(i.ONE,i.ONE);break;case $a:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Za:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case pi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ya:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case $a:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Za:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}_=null,M=null,C=null,A=null,P.set(0,0,0),N=0,m=L,E=Nt}return}nt=nt||it,T=T||ot,O=O||dt,(it!==f||nt!==b)&&(i.blendEquationSeparate(ge[it],ge[nt]),f=it,b=nt),(ot!==_||dt!==M||T!==C||O!==A)&&(i.blendFuncSeparate(I[ot],I[dt],I[T],I[O]),_=ot,M=dt,C=T,A=O),(W.equals(P)===!1||Tt!==N)&&(i.blendColor(W.r,W.g,W.b,Tt),P.copy(W),N=Tt),m=L,E=!1}function Ut(L,it){L.side===Ee?mt(i.CULL_FACE):j(i.CULL_FACE);let ot=L.side===Fe;it&&(ot=!ot),Rt(ot),L.blending===pi&&L.transparent===!1?ie(Gn):ie(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),r.setMask(L.colorWrite);let dt=L.stencilWrite;l.setTest(dt),dt&&(l.setMask(L.stencilWriteMask),l.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),l.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),yt(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?j(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Rt(L){S!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),S=L)}function gt(L){L!==bc?(j(i.CULL_FACE),L!==R&&(L===Xa?i.cullFace(i.BACK):L===Ec?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),R=L}function oe(L){L!==D&&(q&&i.lineWidth(L),D=L)}function yt(L,it,ot){L?(j(i.POLYGON_OFFSET_FILL),(z!==it||H!==ot)&&(i.polygonOffset(it,ot),z=it,H=ot)):mt(i.POLYGON_OFFSET_FILL)}function Ot(L){L?j(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function xe(L){L===void 0&&(L=i.TEXTURE0+G-1),tt!==L&&(i.activeTexture(L),tt=L)}function $t(L,it,ot){ot===void 0&&(tt===null?ot=i.TEXTURE0+G-1:ot=tt);let dt=lt[ot];dt===void 0&&(dt={type:void 0,texture:void 0},lt[ot]=dt),(dt.type!==L||dt.texture!==it)&&(tt!==ot&&(i.activeTexture(ot),tt=ot),i.bindTexture(L,it||K[L]),dt.type=L,dt.texture=it)}function w(){let L=lt[tt];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{i.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function k(){try{i.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Z(){try{i.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function J(){try{i.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function $(){try{i.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function wt(){try{i.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function rt(){try{i.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Mt(){try{i.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function xt(){try{i.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function et(){try{i.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ht(L){Qt.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),Qt.copy(L))}function It(L){Kt.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),Kt.copy(L))}function Et(L,it){let ot=c.get(it);ot===void 0&&(ot=new WeakMap,c.set(it,ot));let dt=ot.get(L);dt===void 0&&(dt=i.getUniformBlockIndex(it,L.name),ot.set(L,dt))}function at(L,it){let dt=c.get(it).get(L);a.get(it)!==dt&&(i.uniformBlockBinding(it,dt,L.__bindingPointIndex),a.set(it,dt))}function kt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},tt=null,lt={},u={},d=new WeakMap,p=[],v=null,g=!1,m=null,f=null,_=null,M=null,b=null,C=null,A=null,P=new jt(0,0,0),N=0,E=!1,S=null,R=null,D=null,z=null,H=null,Qt.set(0,0,i.canvas.width,i.canvas.height),Kt.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),l.reset()}return{buffers:{color:r,depth:o,stencil:l},enable:j,disable:mt,bindFramebuffer:Pt,drawBuffers:vt,useProgram:Ht,setBlending:ie,setMaterial:Ut,setFlipSided:Rt,setCullFace:gt,setLineWidth:oe,setPolygonOffset:yt,setScissorTest:Ot,activeTexture:xe,bindTexture:$t,unbindTexture:w,compressedTexImage2D:x,compressedTexImage3D:k,texImage2D:xt,texImage3D:et,updateUBOMapping:Et,uniformBlockBinding:at,texStorage2D:rt,texStorage3D:Mt,texSubImage2D:Z,texSubImage3D:J,compressedTexSubImage2D:$,compressedTexSubImage3D:wt,scissor:ht,viewport:It,reset:kt}}function L0(i,t,e,n,s,r,o){let l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,a=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(w,x){return p?new OffscreenCanvas(w,x):Ms("canvas")}function g(w,x,k){let Z=1,J=$t(w);if((J.width>k||J.height>k)&&(Z=k/Math.max(J.width,J.height)),Z<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){let $=Math.floor(Z*J.width),wt=Math.floor(Z*J.height);u===void 0&&(u=v($,wt));let rt=x?v($,wt):u;return rt.width=$,rt.height=wt,rt.getContext("2d").drawImage(w,0,0,$,wt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+$+"x"+wt+")."),rt}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function m(w){return w.generateMipmaps}function f(w){i.generateMipmap(w)}function _(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,x,k,Z,J=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let $=x;if(x===i.RED&&(k===i.FLOAT&&($=i.R32F),k===i.HALF_FLOAT&&($=i.R16F),k===i.UNSIGNED_BYTE&&($=i.R8)),x===i.RED_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.R8UI),k===i.UNSIGNED_SHORT&&($=i.R16UI),k===i.UNSIGNED_INT&&($=i.R32UI),k===i.BYTE&&($=i.R8I),k===i.SHORT&&($=i.R16I),k===i.INT&&($=i.R32I)),x===i.RG&&(k===i.FLOAT&&($=i.RG32F),k===i.HALF_FLOAT&&($=i.RG16F),k===i.UNSIGNED_BYTE&&($=i.RG8)),x===i.RG_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RG8UI),k===i.UNSIGNED_SHORT&&($=i.RG16UI),k===i.UNSIGNED_INT&&($=i.RG32UI),k===i.BYTE&&($=i.RG8I),k===i.SHORT&&($=i.RG16I),k===i.INT&&($=i.RG32I)),x===i.RGB_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGB8UI),k===i.UNSIGNED_SHORT&&($=i.RGB16UI),k===i.UNSIGNED_INT&&($=i.RGB32UI),k===i.BYTE&&($=i.RGB8I),k===i.SHORT&&($=i.RGB16I),k===i.INT&&($=i.RGB32I)),x===i.RGBA_INTEGER&&(k===i.UNSIGNED_BYTE&&($=i.RGBA8UI),k===i.UNSIGNED_SHORT&&($=i.RGBA16UI),k===i.UNSIGNED_INT&&($=i.RGBA32UI),k===i.BYTE&&($=i.RGBA8I),k===i.SHORT&&($=i.RGBA16I),k===i.INT&&($=i.RGBA32I)),x===i.RGB&&(k===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),k===i.UNSIGNED_INT_10F_11F_11F_REV&&($=i.R11F_G11F_B10F)),x===i.RGBA){let wt=J?_s:Jt.getTransfer(Z);k===i.FLOAT&&($=i.RGBA32F),k===i.HALF_FLOAT&&($=i.RGBA16F),k===i.UNSIGNED_BYTE&&($=wt===ee?i.SRGB8_ALPHA8:i.RGBA8),k===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),k===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function b(w,x){let k;return w?x===null||x===si||x===es?k=i.DEPTH24_STENCIL8:x===bn?k=i.DEPTH32F_STENCIL8:x===ts&&(k=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===si||x===es?k=i.DEPTH_COMPONENT24:x===bn?k=i.DEPTH_COMPONENT32F:x===ts&&(k=i.DEPTH_COMPONENT16),k}function C(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==He&&w.minFilter!==ye?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function A(w){let x=w.target;x.removeEventListener("dispose",A),N(x),x.isVideoTexture&&h.delete(x)}function P(w){let x=w.target;x.removeEventListener("dispose",P),S(x)}function N(w){let x=n.get(w);if(x.__webglInit===void 0)return;let k=w.source,Z=d.get(k);if(Z){let J=Z[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&E(w),Object.keys(Z).length===0&&d.delete(k)}n.remove(w)}function E(w){let x=n.get(w);i.deleteTexture(x.__webglTexture);let k=w.source,Z=d.get(k);delete Z[x.__cacheKey],o.memory.textures--}function S(w){let x=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(x.__webglFramebuffer[Z]))for(let J=0;J<x.__webglFramebuffer[Z].length;J++)i.deleteFramebuffer(x.__webglFramebuffer[Z][J]);else i.deleteFramebuffer(x.__webglFramebuffer[Z]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Z])}else{if(Array.isArray(x.__webglFramebuffer))for(let Z=0;Z<x.__webglFramebuffer.length;Z++)i.deleteFramebuffer(x.__webglFramebuffer[Z]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Z=0;Z<x.__webglColorRenderbuffer.length;Z++)x.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Z]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let k=w.textures;for(let Z=0,J=k.length;Z<J;Z++){let $=n.get(k[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),o.memory.textures--),n.remove(k[Z])}n.remove(w)}let R=0;function D(){R=0}function z(){let w=R;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),R+=1,w}function H(w){let x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function G(w,x){let k=n.get(w);if(w.isVideoTexture&&Ot(w),w.isRenderTargetTexture===!1&&w.isExternalTexture!==!0&&w.version>0&&k.__version!==w.version){let Z=w.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(k,w,x);return}}else w.isExternalTexture&&(k.__webglTexture=w.sourceTexture?w.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,k.__webglTexture,i.TEXTURE0+x)}function q(w,x){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){K(k,w,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,k.__webglTexture,i.TEXTURE0+x)}function Q(w,x){let k=n.get(w);if(w.isRenderTargetTexture===!1&&w.version>0&&k.__version!==w.version){K(k,w,x);return}e.bindTexture(i.TEXTURE_3D,k.__webglTexture,i.TEXTURE0+x)}function Y(w,x){let k=n.get(w);if(w.version>0&&k.__version!==w.version){j(k,w,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+x)}let tt={[qi]:i.REPEAT,[dn]:i.CLAMP_TO_EDGE,[wr]:i.MIRRORED_REPEAT},lt={[He]:i.NEAREST,[Jc]:i.NEAREST_MIPMAP_NEAREST,[Os]:i.NEAREST_MIPMAP_LINEAR,[ye]:i.LINEAR,[oo]:i.LINEAR_MIPMAP_NEAREST,[Sn]:i.LINEAR_MIPMAP_LINEAR},bt={[nh]:i.NEVER,[lh]:i.ALWAYS,[ih]:i.LESS,[ol]:i.LEQUAL,[sh]:i.EQUAL,[ah]:i.GEQUAL,[rh]:i.GREATER,[oh]:i.NOTEQUAL};function Bt(w,x){if(x.type===bn&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===ye||x.magFilter===oo||x.magFilter===Os||x.magFilter===Sn||x.minFilter===ye||x.minFilter===oo||x.minFilter===Os||x.minFilter===Sn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,tt[x.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,tt[x.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,tt[x.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,lt[x.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,lt[x.minFilter]),x.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,bt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===He||x.minFilter!==Os&&x.minFilter!==Sn||x.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let k=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Qt(w,x){let k=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",A));let Z=x.source,J=d.get(Z);J===void 0&&(J={},d.set(Z,J));let $=H(x);if($!==w.__cacheKey){J[$]===void 0&&(J[$]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,k=!0),J[$].usedTimes++;let wt=J[w.__cacheKey];wt!==void 0&&(J[w.__cacheKey].usedTimes--,wt.usedTimes===0&&E(x)),w.__cacheKey=$,w.__webglTexture=J[$].texture}return k}function Kt(w,x,k){return Math.floor(Math.floor(w/k)/x)}function Wt(w,x,k,Z){let $=w.updateRanges;if($.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,x.width,x.height,k,Z,x.data);else{$.sort((et,ht)=>et.start-ht.start);let wt=0;for(let et=1;et<$.length;et++){let ht=$[wt],It=$[et],Et=ht.start+ht.count,at=Kt(It.start,x.width,4),kt=Kt(ht.start,x.width,4);It.start<=Et+1&&at===kt&&Kt(It.start+It.count-1,x.width,4)===at?ht.count=Math.max(ht.count,It.start+It.count-ht.start):(++wt,$[wt]=It)}$.length=wt+1;let rt=i.getParameter(i.UNPACK_ROW_LENGTH),Mt=i.getParameter(i.UNPACK_SKIP_PIXELS),xt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,x.width);for(let et=0,ht=$.length;et<ht;et++){let It=$[et],Et=Math.floor(It.start/4),at=Math.ceil(It.count/4),kt=Et%x.width,L=Math.floor(Et/x.width),it=at,ot=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,kt),i.pixelStorei(i.UNPACK_SKIP_ROWS,L),e.texSubImage2D(i.TEXTURE_2D,0,kt,L,it,ot,k,Z,x.data)}w.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,rt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Mt),i.pixelStorei(i.UNPACK_SKIP_ROWS,xt)}}function K(w,x,k){let Z=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Z=i.TEXTURE_3D);let J=Qt(w,x),$=x.source;e.bindTexture(Z,w.__webglTexture,i.TEXTURE0+k);let wt=n.get($);if($.version!==wt.__version||J===!0){e.activeTexture(i.TEXTURE0+k);let rt=Jt.getPrimaries(Jt.workingColorSpace),Mt=x.colorSpace===Wn?null:Jt.getPrimaries(x.colorSpace),xt=x.colorSpace===Wn||rt===Mt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let et=g(x.image,!1,s.maxTextureSize);et=xe(x,et);let ht=r.convert(x.format,x.colorSpace),It=r.convert(x.type),Et=M(x.internalFormat,ht,It,x.colorSpace,x.isVideoTexture);Bt(Z,x);let at,kt=x.mipmaps,L=x.isVideoTexture!==!0,it=wt.__version===void 0||J===!0,ot=$.dataReady,dt=C(x,et);if(x.isDepthTexture)Et=b(x.format===ns,x.type),it&&(L?e.texStorage2D(i.TEXTURE_2D,1,Et,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Et,et.width,et.height,0,ht,It,null));else if(x.isDataTexture)if(kt.length>0){L&&it&&e.texStorage2D(i.TEXTURE_2D,dt,Et,kt[0].width,kt[0].height);for(let nt=0,T=kt.length;nt<T;nt++)at=kt[nt],L?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at.width,at.height,ht,It,at.data):e.texImage2D(i.TEXTURE_2D,nt,Et,at.width,at.height,0,ht,It,at.data);x.generateMipmaps=!1}else L?(it&&e.texStorage2D(i.TEXTURE_2D,dt,Et,et.width,et.height),ot&&Wt(x,et,ht,It)):e.texImage2D(i.TEXTURE_2D,0,Et,et.width,et.height,0,ht,It,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Et,kt[0].width,kt[0].height,et.depth);for(let nt=0,T=kt.length;nt<T;nt++)if(at=kt[nt],x.format!==Te)if(ht!==null)if(L){if(ot)if(x.layerUpdates.size>0){let O=ul(at.width,at.height,x.format,x.type);for(let W of x.layerUpdates){let Tt=at.data.subarray(W*O/at.data.BYTES_PER_ELEMENT,(W+1)*O/at.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,W,at.width,at.height,1,ht,Tt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,at.width,at.height,et.depth,ht,at.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,Et,at.width,at.height,et.depth,0,at.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ot&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,at.width,at.height,et.depth,ht,It,at.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,Et,at.width,at.height,et.depth,0,ht,It,at.data)}else{L&&it&&e.texStorage2D(i.TEXTURE_2D,dt,Et,kt[0].width,kt[0].height);for(let nt=0,T=kt.length;nt<T;nt++)at=kt[nt],x.format!==Te?ht!==null?L?ot&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,at.width,at.height,ht,at.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,Et,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,at.width,at.height,ht,It,at.data):e.texImage2D(i.TEXTURE_2D,nt,Et,at.width,at.height,0,ht,It,at.data)}else if(x.isDataArrayTexture)if(L){if(it&&e.texStorage3D(i.TEXTURE_2D_ARRAY,dt,Et,et.width,et.height,et.depth),ot)if(x.layerUpdates.size>0){let nt=ul(et.width,et.height,x.format,x.type);for(let T of x.layerUpdates){let O=et.data.subarray(T*nt/et.data.BYTES_PER_ELEMENT,(T+1)*nt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,T,et.width,et.height,1,ht,It,O)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,ht,It,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Et,et.width,et.height,et.depth,0,ht,It,et.data);else if(x.isData3DTexture)L?(it&&e.texStorage3D(i.TEXTURE_3D,dt,Et,et.width,et.height,et.depth),ot&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,ht,It,et.data)):e.texImage3D(i.TEXTURE_3D,0,Et,et.width,et.height,et.depth,0,ht,It,et.data);else if(x.isFramebufferTexture){if(it)if(L)e.texStorage2D(i.TEXTURE_2D,dt,Et,et.width,et.height);else{let nt=et.width,T=et.height;for(let O=0;O<dt;O++)e.texImage2D(i.TEXTURE_2D,O,Et,nt,T,0,ht,It,null),nt>>=1,T>>=1}}else if(kt.length>0){if(L&&it){let nt=$t(kt[0]);e.texStorage2D(i.TEXTURE_2D,dt,Et,nt.width,nt.height)}for(let nt=0,T=kt.length;nt<T;nt++)at=kt[nt],L?ot&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ht,It,at):e.texImage2D(i.TEXTURE_2D,nt,Et,ht,It,at);x.generateMipmaps=!1}else if(L){if(it){let nt=$t(et);e.texStorage2D(i.TEXTURE_2D,dt,Et,nt.width,nt.height)}ot&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ht,It,et)}else e.texImage2D(i.TEXTURE_2D,0,Et,ht,It,et);m(x)&&f(Z),wt.__version=$.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function j(w,x,k){if(x.image.length!==6)return;let Z=Qt(w,x),J=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+k);let $=n.get(J);if(J.version!==$.__version||Z===!0){e.activeTexture(i.TEXTURE0+k);let wt=Jt.getPrimaries(Jt.workingColorSpace),rt=x.colorSpace===Wn?null:Jt.getPrimaries(x.colorSpace),Mt=x.colorSpace===Wn||wt===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Mt);let xt=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,ht=[];for(let T=0;T<6;T++)!xt&&!et?ht[T]=g(x.image[T],!0,s.maxCubemapSize):ht[T]=et?x.image[T].image:x.image[T],ht[T]=xe(x,ht[T]);let It=ht[0],Et=r.convert(x.format,x.colorSpace),at=r.convert(x.type),kt=M(x.internalFormat,Et,at,x.colorSpace),L=x.isVideoTexture!==!0,it=$.__version===void 0||Z===!0,ot=J.dataReady,dt=C(x,It);Bt(i.TEXTURE_CUBE_MAP,x);let nt;if(xt){L&&it&&e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,kt,It.width,It.height);for(let T=0;T<6;T++){nt=ht[T].mipmaps;for(let O=0;O<nt.length;O++){let W=nt[O];x.format!==Te?Et!==null?L?ot&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O,0,0,W.width,W.height,Et,W.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O,kt,W.width,W.height,0,W.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O,0,0,W.width,W.height,Et,at,W.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O,kt,W.width,W.height,0,Et,at,W.data)}}}else{if(nt=x.mipmaps,L&&it){nt.length>0&&dt++;let T=$t(ht[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,dt,kt,T.width,T.height)}for(let T=0;T<6;T++)if(et){L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,0,0,ht[T].width,ht[T].height,Et,at,ht[T].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,kt,ht[T].width,ht[T].height,0,Et,at,ht[T].data);for(let O=0;O<nt.length;O++){let Tt=nt[O].image[T].image;L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O+1,0,0,Tt.width,Tt.height,Et,at,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O+1,kt,Tt.width,Tt.height,0,Et,at,Tt.data)}}else{L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,0,0,Et,at,ht[T]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,0,kt,Et,at,ht[T]);for(let O=0;O<nt.length;O++){let W=nt[O];L?ot&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O+1,0,0,Et,at,W.image[T]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+T,O+1,kt,Et,at,W.image[T])}}}m(x)&&f(i.TEXTURE_CUBE_MAP),$.__version=J.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function mt(w,x,k,Z,J,$){let wt=r.convert(k.format,k.colorSpace),rt=r.convert(k.type),Mt=M(k.internalFormat,wt,rt,k.colorSpace),xt=n.get(x),et=n.get(k);if(et.__renderTarget=x,!xt.__hasExternalTextures){let ht=Math.max(1,x.width>>$),It=Math.max(1,x.height>>$);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,$,Mt,ht,It,x.depth,0,wt,rt,null):e.texImage2D(J,$,Mt,ht,It,0,wt,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),yt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,J,et.__webglTexture,0,oe(x)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,J,et.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function Pt(w,x,k){if(i.bindRenderbuffer(i.RENDERBUFFER,w),x.depthBuffer){let Z=x.depthTexture,J=Z&&Z.isDepthTexture?Z.type:null,$=b(x.stencilBuffer,J),wt=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=oe(x);yt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,$,x.width,x.height):k?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,$,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,$,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,wt,i.RENDERBUFFER,w)}else{let Z=x.textures;for(let J=0;J<Z.length;J++){let $=Z[J],wt=r.convert($.format,$.colorSpace),rt=r.convert($.type),Mt=M($.internalFormat,wt,rt,$.colorSpace),xt=oe(x);k&&yt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,xt,Mt,x.width,x.height):yt(x)?l.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,xt,Mt,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,Mt,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function vt(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(x.depthTexture);Z.__renderTarget=x,(!Z.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),G(x.depthTexture,0);let J=Z.__webglTexture,$=oe(x);if(x.depthTexture.format===Yi)yt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(x.depthTexture.format===ns)yt(x)?l.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Ht(w){let x=n.get(w),k=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){let Z=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Z){let J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Z.removeEventListener("dispose",J)};Z.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Z}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(k)throw new Error("target.depthTexture not supported in Cube render targets");let Z=w.texture.mipmaps;Z&&Z.length>0?vt(x.__webglFramebuffer[0],w):vt(x.__webglFramebuffer,w)}else if(k){x.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Z]),x.__webglDepthbuffer[Z]===void 0)x.__webglDepthbuffer[Z]=i.createRenderbuffer(),Pt(x.__webglDepthbuffer[Z],w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,$)}}else{let Z=w.texture.mipmaps;if(Z&&Z.length>0?e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),Pt(x.__webglDepthbuffer,w,!1);else{let J=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,$)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(w,x,k){let Z=n.get(w);x!==void 0&&mt(Z.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),k!==void 0&&Ht(w)}function I(w){let x=w.texture,k=n.get(w),Z=n.get(x);w.addEventListener("dispose",P);let J=w.textures,$=w.isWebGLCubeRenderTarget===!0,wt=J.length>1;if(wt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=x.version,o.memory.textures++),$){k.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer[rt]=[];for(let Mt=0;Mt<x.mipmaps.length;Mt++)k.__webglFramebuffer[rt][Mt]=i.createFramebuffer()}else k.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){k.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)k.__webglFramebuffer[rt]=i.createFramebuffer()}else k.__webglFramebuffer=i.createFramebuffer();if(wt)for(let rt=0,Mt=J.length;rt<Mt;rt++){let xt=n.get(J[rt]);xt.__webglTexture===void 0&&(xt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&yt(w)===!1){k.__webglMultisampledFramebuffer=i.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let rt=0;rt<J.length;rt++){let Mt=J[rt];k.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,k.__webglColorRenderbuffer[rt]);let xt=r.convert(Mt.format,Mt.colorSpace),et=r.convert(Mt.type),ht=M(Mt.internalFormat,xt,et,Mt.colorSpace,w.isXRRenderTarget===!0),It=oe(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,It,ht,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,k.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(k.__webglDepthRenderbuffer=i.createRenderbuffer(),Pt(k.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Bt(i.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let Mt=0;Mt<x.mipmaps.length;Mt++)mt(k.__webglFramebuffer[rt][Mt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,Mt);else mt(k.__webglFramebuffer[rt],w,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);m(x)&&f(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(wt){for(let rt=0,Mt=J.length;rt<Mt;rt++){let xt=J[rt],et=n.get(xt),ht=i.TEXTURE_2D;(w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ht=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ht,et.__webglTexture),Bt(ht,xt),mt(k.__webglFramebuffer,w,xt,i.COLOR_ATTACHMENT0+rt,ht,0),m(xt)&&f(ht)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(rt=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Z.__webglTexture),Bt(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let Mt=0;Mt<x.mipmaps.length;Mt++)mt(k.__webglFramebuffer[Mt],w,x,i.COLOR_ATTACHMENT0,rt,Mt);else mt(k.__webglFramebuffer,w,x,i.COLOR_ATTACHMENT0,rt,0);m(x)&&f(rt),e.unbindTexture()}w.depthBuffer&&Ht(w)}function ie(w){let x=w.textures;for(let k=0,Z=x.length;k<Z;k++){let J=x[k];if(m(J)){let $=_(w),wt=n.get(J).__webglTexture;e.bindTexture($,wt),f($),e.unbindTexture()}}}let Ut=[],Rt=[];function gt(w){if(w.samples>0){if(yt(w)===!1){let x=w.textures,k=w.width,Z=w.height,J=i.COLOR_BUFFER_BIT,$=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,wt=n.get(w),rt=x.length>1;if(rt)for(let xt=0;xt<x.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,wt.__webglMultisampledFramebuffer);let Mt=w.texture.mipmaps;Mt&&Mt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let xt=0;xt<x.length;xt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let et=n.get(x[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,k,Z,0,0,k,Z,J,i.NEAREST),a===!0&&(Ut.length=0,Rt.length=0,Ut.push(i.COLOR_ATTACHMENT0+xt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(Ut.push($),Rt.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Rt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let xt=0;xt<x.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,wt.__webglColorRenderbuffer[xt]);let et=n.get(x[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,wt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,wt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&a){let x=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function oe(w){return Math.min(s.maxSamples,w.samples)}function yt(w){let x=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ot(w){let x=o.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function xe(w,x){let k=w.colorSpace,Z=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||k!==On&&k!==Wn&&(Jt.getTransfer(k)===ee?(Z!==Te||J!==Ge)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",k)),x}function $t(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=D,this.setTexture2D=G,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=Y,this.rebindTextures=ge,this.setupRenderTarget=I,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=yt}function D0(i,t){function e(n,s=Wn){let r,o=Jt.getTransfer(s);if(n===Ge)return i.UNSIGNED_BYTE;if(n===lo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===co)return i.UNSIGNED_SHORT_5_5_5_1;if(n===tl)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===el)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ja)return i.BYTE;if(n===Qa)return i.SHORT;if(n===ts)return i.UNSIGNED_SHORT;if(n===ao)return i.INT;if(n===si)return i.UNSIGNED_INT;if(n===bn)return i.FLOAT;if(n===En)return i.HALF_FLOAT;if(n===nl)return i.ALPHA;if(n===il)return i.RGB;if(n===Te)return i.RGBA;if(n===Yi)return i.DEPTH_COMPONENT;if(n===ns)return i.DEPTH_STENCIL;if(n===sl)return i.RED;if(n===ho)return i.RED_INTEGER;if(n===rl)return i.RG;if(n===uo)return i.RG_INTEGER;if(n===fo)return i.RGBA_INTEGER;if(n===Bs||n===ks||n===zs||n===Hs)if(o===ee)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Bs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Bs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===po||n===mo||n===go||n===vo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===go)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===xo||n===_o||n===yo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===xo||n===_o)return o===ee?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===yo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Mo||n===So||n===bo||n===Eo||n===To||n===wo||n===Ao||n===Ro||n===Co||n===Io||n===Po||n===Lo||n===Do||n===Uo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Mo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===bo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Eo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===To)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===wo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Ao)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ro)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Co)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Io)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Po)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Lo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Do)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Uo)return o===ee?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===No||n===Fo||n===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===No)return o===ee?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Fo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Bo||n===ko||n===zo||n===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Bo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===es?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N0=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new Ds(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new rn({vertexShader:U0,fragmentShader:N0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Zt(new Ke(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Tl=class extends Bn{constructor(t,e){super();let n=this,s=null,r=1,o=null,l="local-floor",a=1,c=null,h=null,u=null,d=null,p=null,v=null,g=typeof XRWebGLBinding<"u",m=new El,f={},_=e.getContextAttributes(),M=null,b=null,C=[],A=[],P=new Yt,N=null,E=new Ie;E.viewport=new me;let S=new Ie;S.viewport=new me;let R=[E,S],D=new Kr,z=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let j=C[K];return j===void 0&&(j=new Qi,C[K]=j),j.getTargetRaySpace()},this.getControllerGrip=function(K){let j=C[K];return j===void 0&&(j=new Qi,C[K]=j),j.getGripSpace()},this.getHand=function(K){let j=C[K];return j===void 0&&(j=new Qi,C[K]=j),j.getHandSpace()};function G(K){let j=A.indexOf(K.inputSource);if(j===-1)return;let mt=C[j];mt!==void 0&&(mt.update(K.inputSource,K.frame,c||o),mt.dispatchEvent({type:K.type,data:K.inputSource}))}function q(){s.removeEventListener("select",G),s.removeEventListener("selectstart",G),s.removeEventListener("selectend",G),s.removeEventListener("squeeze",G),s.removeEventListener("squeezestart",G),s.removeEventListener("squeezeend",G),s.removeEventListener("end",q),s.removeEventListener("inputsourceschange",Q);for(let K=0;K<C.length;K++){let j=A[K];j!==null&&(A[K]=null,C[K].disconnect(j))}z=null,H=null,m.reset();for(let K in f)delete f[K];t.setRenderTarget(M),p=null,d=null,u=null,s=null,b=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(N),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){l=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u===null&&g&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",G),s.addEventListener("selectstart",G),s.addEventListener("selectend",G),s.addEventListener("squeeze",G),s.addEventListener("squeezestart",G),s.addEventListener("squeezeend",G),s.addEventListener("end",q),s.addEventListener("inputsourceschange",Q),_.xrCompatible!==!0&&await e.makeXRCompatible(),N=t.getPixelRatio(),t.getSize(P),g&&"createProjectionLayer"in XRWebGLBinding.prototype){let mt=null,Pt=null,vt=null;_.depth&&(vt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,mt=_.stencil?ns:Yi,Pt=_.stencil?es:si);let Ht={colorFormat:e.RGBA8,depthFormat:vt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new sn(d.textureWidth,d.textureHeight,{format:Te,type:Ge,depthTexture:new Ls(d.textureWidth,d.textureHeight,Pt,void 0,void 0,void 0,void 0,void 0,void 0,mt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let mt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,mt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new sn(p.framebufferWidth,p.framebufferHeight,{format:Te,type:Ge,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(a),c=null,o=await s.requestReferenceSpace(l),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let j=0;j<K.removed.length;j++){let mt=K.removed[j],Pt=A.indexOf(mt);Pt>=0&&(A[Pt]=null,C[Pt].disconnect(mt))}for(let j=0;j<K.added.length;j++){let mt=K.added[j],Pt=A.indexOf(mt);if(Pt===-1){for(let Ht=0;Ht<C.length;Ht++)if(Ht>=A.length){A.push(mt),Pt=Ht;break}else if(A[Ht]===null){A[Ht]=mt,Pt=Ht;break}if(Pt===-1)break}let vt=C[Pt];vt&&vt.connect(mt)}}let Y=new U,tt=new U;function lt(K,j,mt){Y.setFromMatrixPosition(j.matrixWorld),tt.setFromMatrixPosition(mt.matrixWorld);let Pt=Y.distanceTo(tt),vt=j.projectionMatrix.elements,Ht=mt.projectionMatrix.elements,ge=vt[14]/(vt[10]-1),I=vt[14]/(vt[10]+1),ie=(vt[9]+1)/vt[5],Ut=(vt[9]-1)/vt[5],Rt=(vt[8]-1)/vt[0],gt=(Ht[8]+1)/Ht[0],oe=ge*Rt,yt=ge*gt,Ot=Pt/(-Rt+gt),xe=Ot*-Rt;if(j.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(xe),K.translateZ(Ot),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),vt[10]===-1)K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let $t=ge+Ot,w=I+Ot,x=oe-xe,k=yt+(Pt-xe),Z=ie*I/w*$t,J=Ut*I/w*$t;K.projectionMatrix.makePerspective(x,k,Z,J,$t,w),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function bt(K,j){j===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(j.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let j=K.near,mt=K.far;m.texture!==null&&(m.depthNear>0&&(j=m.depthNear),m.depthFar>0&&(mt=m.depthFar)),D.near=S.near=E.near=j,D.far=S.far=E.far=mt,(z!==D.near||H!==D.far)&&(s.updateRenderState({depthNear:D.near,depthFar:D.far}),z=D.near,H=D.far),D.layers.mask=K.layers.mask|6,E.layers.mask=D.layers.mask&3,S.layers.mask=D.layers.mask&5;let Pt=K.parent,vt=D.cameras;bt(D,Pt);for(let Ht=0;Ht<vt.length;Ht++)bt(vt[Ht],Pt);vt.length===2?lt(D,E,S):D.projectionMatrix.copy(E.projectionMatrix),Bt(K,D,Pt)};function Bt(K,j,mt){mt===null?K.matrix.copy(j.matrixWorld):(K.matrix.copy(mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(j.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(j.projectionMatrix),K.projectionMatrixInverse.copy(j.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Rr*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return a},this.setFoveation=function(K){a=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(K){return f[K]};let Qt=null;function Kt(K,j){if(h=j.getViewerPose(c||o),v=j,h!==null){let mt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let Pt=!1;mt.length!==D.cameras.length&&(D.cameras.length=0,Pt=!0);for(let I=0;I<mt.length;I++){let ie=mt[I],Ut=null;if(p!==null)Ut=p.getViewport(ie);else{let gt=u.getViewSubImage(d,ie);Ut=gt.viewport,I===0&&(t.setRenderTargetTextures(b,gt.colorTexture,gt.depthStencilTexture),t.setRenderTarget(b))}let Rt=R[I];Rt===void 0&&(Rt=new Ie,Rt.layers.enable(I),Rt.viewport=new me,R[I]=Rt),Rt.matrix.fromArray(ie.transform.matrix),Rt.matrix.decompose(Rt.position,Rt.quaternion,Rt.scale),Rt.projectionMatrix.fromArray(ie.projectionMatrix),Rt.projectionMatrixInverse.copy(Rt.projectionMatrix).invert(),Rt.viewport.set(Ut.x,Ut.y,Ut.width,Ut.height),I===0&&(D.matrix.copy(Rt.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Pt===!0&&D.cameras.push(Rt)}let vt=s.enabledFeatures;if(vt&&vt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&g){u=n.getBinding();let I=u.getDepthInformation(mt[0]);I&&I.isValid&&I.texture&&m.init(I,s.renderState)}if(vt&&vt.includes("camera-access")&&g){t.state.unbindTexture(),u=n.getBinding();for(let I=0;I<mt.length;I++){let ie=mt[I].camera;if(ie){let Ut=f[ie];Ut||(Ut=new Ds,f[ie]=Ut);let Rt=u.getCameraImage(ie);Ut.sourceTexture=Rt}}}}for(let mt=0;mt<C.length;mt++){let Pt=A[mt],vt=C[mt];Pt!==null&&vt!==void 0&&vt.update(Pt,j,c||o)}Qt&&Qt(K,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),v=null}let Wt=new Oh;Wt.setAnimationLoop(Kt),this.setAnimationLoop=function(K){Qt=K},this.dispose=function(){}}},Si=new yn,F0=new ve;function O0(i,t){function e(m,f){m.matrixAutoUpdate===!0&&m.updateMatrix(),f.value.copy(m.matrix)}function n(m,f){f.color.getRGB(m.fogColor.value,ll(i)),f.isFog?(m.fogNear.value=f.near,m.fogFar.value=f.far):f.isFogExp2&&(m.fogDensity.value=f.density)}function s(m,f,_,M,b){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(m,f):f.isMeshToonMaterial?(r(m,f),u(m,f)):f.isMeshPhongMaterial?(r(m,f),h(m,f)):f.isMeshStandardMaterial?(r(m,f),d(m,f),f.isMeshPhysicalMaterial&&p(m,f,b)):f.isMeshMatcapMaterial?(r(m,f),v(m,f)):f.isMeshDepthMaterial?r(m,f):f.isMeshDistanceMaterial?(r(m,f),g(m,f)):f.isMeshNormalMaterial?r(m,f):f.isLineBasicMaterial?(o(m,f),f.isLineDashedMaterial&&l(m,f)):f.isPointsMaterial?a(m,f,_,M):f.isSpriteMaterial?c(m,f):f.isShadowMaterial?(m.color.value.copy(f.color),m.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(m,f){m.opacity.value=f.opacity,f.color&&m.diffuse.value.copy(f.color),f.emissive&&m.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.bumpMap&&(m.bumpMap.value=f.bumpMap,e(f.bumpMap,m.bumpMapTransform),m.bumpScale.value=f.bumpScale,f.side===Fe&&(m.bumpScale.value*=-1)),f.normalMap&&(m.normalMap.value=f.normalMap,e(f.normalMap,m.normalMapTransform),m.normalScale.value.copy(f.normalScale),f.side===Fe&&m.normalScale.value.negate()),f.displacementMap&&(m.displacementMap.value=f.displacementMap,e(f.displacementMap,m.displacementMapTransform),m.displacementScale.value=f.displacementScale,m.displacementBias.value=f.displacementBias),f.emissiveMap&&(m.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,m.emissiveMapTransform)),f.specularMap&&(m.specularMap.value=f.specularMap,e(f.specularMap,m.specularMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest);let _=t.get(f),M=_.envMap,b=_.envMapRotation;M&&(m.envMap.value=M,Si.copy(b),Si.x*=-1,Si.y*=-1,Si.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Si.y*=-1,Si.z*=-1),m.envMapRotation.value.setFromMatrix4(F0.makeRotationFromEuler(Si)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=f.reflectivity,m.ior.value=f.ior,m.refractionRatio.value=f.refractionRatio),f.lightMap&&(m.lightMap.value=f.lightMap,m.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,m.lightMapTransform)),f.aoMap&&(m.aoMap.value=f.aoMap,m.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,m.aoMapTransform))}function o(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform))}function l(m,f){m.dashSize.value=f.dashSize,m.totalSize.value=f.dashSize+f.gapSize,m.scale.value=f.scale}function a(m,f,_,M){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.size.value=f.size*_,m.scale.value=M*.5,f.map&&(m.map.value=f.map,e(f.map,m.uvTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function c(m,f){m.diffuse.value.copy(f.color),m.opacity.value=f.opacity,m.rotation.value=f.rotation,f.map&&(m.map.value=f.map,e(f.map,m.mapTransform)),f.alphaMap&&(m.alphaMap.value=f.alphaMap,e(f.alphaMap,m.alphaMapTransform)),f.alphaTest>0&&(m.alphaTest.value=f.alphaTest)}function h(m,f){m.specular.value.copy(f.specular),m.shininess.value=Math.max(f.shininess,1e-4)}function u(m,f){f.gradientMap&&(m.gradientMap.value=f.gradientMap)}function d(m,f){m.metalness.value=f.metalness,f.metalnessMap&&(m.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,m.metalnessMapTransform)),m.roughness.value=f.roughness,f.roughnessMap&&(m.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,m.roughnessMapTransform)),f.envMap&&(m.envMapIntensity.value=f.envMapIntensity)}function p(m,f,_){m.ior.value=f.ior,f.sheen>0&&(m.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),m.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(m.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,m.sheenColorMapTransform)),f.sheenRoughnessMap&&(m.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,m.sheenRoughnessMapTransform))),f.clearcoat>0&&(m.clearcoat.value=f.clearcoat,m.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(m.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,m.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(m.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Fe&&m.clearcoatNormalScale.value.negate())),f.dispersion>0&&(m.dispersion.value=f.dispersion),f.iridescence>0&&(m.iridescence.value=f.iridescence,m.iridescenceIOR.value=f.iridescenceIOR,m.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(m.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,m.iridescenceMapTransform)),f.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),f.transmission>0&&(m.transmission.value=f.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(m.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,m.transmissionMapTransform)),m.thickness.value=f.thickness,f.thicknessMap&&(m.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=f.attenuationDistance,m.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(m.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(m.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=f.specularIntensity,m.specularColor.value.copy(f.specularColor),f.specularColorMap&&(m.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,m.specularColorMapTransform)),f.specularIntensityMap&&(m.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,m.specularIntensityMapTransform))}function v(m,f){f.matcap&&(m.matcap.value=f.matcap)}function g(m,f){let _=t.get(f).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function B0(i,t,e,n){let s={},r={},o=[],l=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function a(_,M){let b=M.program;n.uniformBlockBinding(_,b)}function c(_,M){let b=s[_.id];b===void 0&&(v(_),b=h(_),s[_.id]=b,_.addEventListener("dispose",m));let C=M.program;n.updateUBOMapping(_,C);let A=t.render.frame;r[_.id]!==A&&(d(_),r[_.id]=A)}function h(_){let M=u();_.__bindingPointIndex=M;let b=i.createBuffer(),C=_.__size,A=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,C,A),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,b),b}function u(){for(let _=0;_<l;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(_){let M=s[_.id],b=_.uniforms,C=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let A=0,P=b.length;A<P;A++){let N=Array.isArray(b[A])?b[A]:[b[A]];for(let E=0,S=N.length;E<S;E++){let R=N[E];if(p(R,A,E,C)===!0){let D=R.__offset,z=Array.isArray(R.value)?R.value:[R.value],H=0;for(let G=0;G<z.length;G++){let q=z[G],Q=g(q);typeof q=="number"||typeof q=="boolean"?(R.__data[0]=q,i.bufferSubData(i.UNIFORM_BUFFER,D+H,R.__data)):q.isMatrix3?(R.__data[0]=q.elements[0],R.__data[1]=q.elements[1],R.__data[2]=q.elements[2],R.__data[3]=0,R.__data[4]=q.elements[3],R.__data[5]=q.elements[4],R.__data[6]=q.elements[5],R.__data[7]=0,R.__data[8]=q.elements[6],R.__data[9]=q.elements[7],R.__data[10]=q.elements[8],R.__data[11]=0):(q.toArray(R.__data,H),H+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(_,M,b,C){let A=_.value,P=M+"_"+b;if(C[P]===void 0)return typeof A=="number"||typeof A=="boolean"?C[P]=A:C[P]=A.clone(),!0;{let N=C[P];if(typeof A=="number"||typeof A=="boolean"){if(N!==A)return C[P]=A,!0}else if(N.equals(A)===!1)return N.copy(A),!0}return!1}function v(_){let M=_.uniforms,b=0,C=16;for(let P=0,N=M.length;P<N;P++){let E=Array.isArray(M[P])?M[P]:[M[P]];for(let S=0,R=E.length;S<R;S++){let D=E[S],z=Array.isArray(D.value)?D.value:[D.value];for(let H=0,G=z.length;H<G;H++){let q=z[H],Q=g(q),Y=b%C,tt=Y%Q.boundary,lt=Y+tt;b+=tt,lt!==0&&C-lt<Q.storage&&(b+=C-lt),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=b,b+=Q.storage}}}let A=b%C;return A>0&&(b+=C-A),_.__size=b,_.__cache={},this}function g(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function m(_){let M=_.target;M.removeEventListener("dispose",m);let b=o.indexOf(M.__bindingPointIndex);o.splice(b,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function f(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:a,update:c,dispose:f}}var qo=class{constructor(t={}){let{canvas:e=ch(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:l=!1,premultipliedAlpha:a=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let v=new Uint32Array(4),g=new Int32Array(4),m=null,f=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let b=this,C=!1;this._outputColorSpace=Ze;let A=0,P=0,N=null,E=-1,S=null,R=new me,D=new me,z=null,H=new jt(0),G=0,q=e.width,Q=e.height,Y=1,tt=null,lt=null,bt=new me(0,0,q,Q),Bt=new me(0,0,q,Q),Qt=!1,Kt=new Is,Wt=!1,K=!1,j=new ve,mt=new U,Pt=new me,vt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ht=!1;function ge(){return N===null?Y:1}let I=n;function ie(y,F){return e.getContext(y,F)}try{let y={alpha:!0,depth:s,stencil:r,antialias:l,premultipliedAlpha:a,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",ot,!1),e.addEventListener("webglcontextrestored",dt,!1),e.addEventListener("webglcontextcreationerror",nt,!1),I===null){let F="webgl2";if(I=ie(F,y),I===null)throw ie(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(y){throw console.error("THREE.WebGLRenderer: "+y.message),y}let Ut,Rt,gt,oe,yt,Ot,xe,$t,w,x,k,Z,J,$,wt,rt,Mt,xt,et,ht,It,Et,at,kt;function L(){Ut=new nm(I),Ut.init(),Et=new D0(I,Ut),Rt=new Zp(I,Ut,t,Et),gt=new P0(I,Ut),Rt.reversedDepthBuffer&&d&&gt.buffers.depth.setReversed(!0),oe=new rm(I),yt=new x0,Ot=new L0(I,Ut,gt,yt,Rt,Et,oe),xe=new Jp(b),$t=new em(b),w=new hd(I),at=new Yp(I,w),x=new im(I,w,oe,at),k=new am(I,x,w,oe),et=new om(I,Rt,Ot),rt=new Kp(yt),Z=new v0(b,xe,$t,Ut,Rt,at,rt),J=new O0(b,yt),$=new y0,wt=new w0(Ut),xt=new qp(b,xe,$t,gt,k,p,a),Mt=new C0(b,k,Rt),kt=new B0(I,oe,Rt,gt),ht=new $p(I,Ut,oe),It=new sm(I,Ut,oe),oe.programs=Z.programs,b.capabilities=Rt,b.extensions=Ut,b.properties=yt,b.renderLists=$,b.shadowMap=Mt,b.state=gt,b.info=oe}L();let it=new Tl(b,I);this.xr=it,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let y=Ut.get("WEBGL_lose_context");y&&y.loseContext()},this.forceContextRestore=function(){let y=Ut.get("WEBGL_lose_context");y&&y.restoreContext()},this.getPixelRatio=function(){return Y},this.setPixelRatio=function(y){y!==void 0&&(Y=y,this.setSize(q,Q,!1))},this.getSize=function(y){return y.set(q,Q)},this.setSize=function(y,F,V=!0){if(it.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=y,Q=F,e.width=Math.floor(y*Y),e.height=Math.floor(F*Y),V===!0&&(e.style.width=y+"px",e.style.height=F+"px"),this.setViewport(0,0,y,F)},this.getDrawingBufferSize=function(y){return y.set(q*Y,Q*Y).floor()},this.setDrawingBufferSize=function(y,F,V){q=y,Q=F,Y=V,e.width=Math.floor(y*V),e.height=Math.floor(F*V),this.setViewport(0,0,y,F)},this.getCurrentViewport=function(y){return y.copy(R)},this.getViewport=function(y){return y.copy(bt)},this.setViewport=function(y,F,V,X){y.isVector4?bt.set(y.x,y.y,y.z,y.w):bt.set(y,F,V,X),gt.viewport(R.copy(bt).multiplyScalar(Y).round())},this.getScissor=function(y){return y.copy(Bt)},this.setScissor=function(y,F,V,X){y.isVector4?Bt.set(y.x,y.y,y.z,y.w):Bt.set(y,F,V,X),gt.scissor(D.copy(Bt).multiplyScalar(Y).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(y){gt.setScissorTest(Qt=y)},this.setOpaqueSort=function(y){tt=y},this.setTransparentSort=function(y){lt=y},this.getClearColor=function(y){return y.copy(xt.getClearColor())},this.setClearColor=function(){xt.setClearColor(...arguments)},this.getClearAlpha=function(){return xt.getClearAlpha()},this.setClearAlpha=function(){xt.setClearAlpha(...arguments)},this.clear=function(y=!0,F=!0,V=!0){let X=0;if(y){let B=!1;if(N!==null){let st=N.texture.format;B=st===fo||st===uo||st===ho}if(B){let st=N.texture.type,ut=st===Ge||st===si||st===ts||st===es||st===lo||st===co,St=xt.getClearColor(),_t=xt.getClearAlpha(),Dt=St.r,Ft=St.g,Ct=St.b;ut?(v[0]=Dt,v[1]=Ft,v[2]=Ct,v[3]=_t,I.clearBufferuiv(I.COLOR,0,v)):(g[0]=Dt,g[1]=Ft,g[2]=Ct,g[3]=_t,I.clearBufferiv(I.COLOR,0,g))}else X|=I.COLOR_BUFFER_BIT}F&&(X|=I.DEPTH_BUFFER_BIT),V&&(X|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ot,!1),e.removeEventListener("webglcontextrestored",dt,!1),e.removeEventListener("webglcontextcreationerror",nt,!1),xt.dispose(),$.dispose(),wt.dispose(),yt.dispose(),xe.dispose(),$t.dispose(),k.dispose(),at.dispose(),kt.dispose(),Z.dispose(),it.dispose(),it.removeEventListener("sessionstart",xn),it.removeEventListener("sessionend",$l),ai.stop()};function ot(y){y.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function dt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let y=oe.autoReset,F=Mt.enabled,V=Mt.autoUpdate,X=Mt.needsUpdate,B=Mt.type;L(),oe.autoReset=y,Mt.enabled=F,Mt.autoUpdate=V,Mt.needsUpdate=X,Mt.type=B}function nt(y){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",y.statusMessage)}function T(y){let F=y.target;F.removeEventListener("dispose",T),O(F)}function O(y){W(y),yt.remove(y)}function W(y){let F=yt.get(y).programs;F!==void 0&&(F.forEach(function(V){Z.releaseProgram(V)}),y.isShaderMaterial&&Z.releaseShaderCache(y))}this.renderBufferDirect=function(y,F,V,X,B,st){F===null&&(F=vt);let ut=B.isMesh&&B.matrixWorld.determinant()<0,St=Su(y,F,V,X,B);gt.setMaterial(X,ut);let _t=V.index,Dt=1;if(X.wireframe===!0){if(_t=x.getWireframeAttribute(V),_t===void 0)return;Dt=2}let Ft=V.drawRange,Ct=V.attributes.position,Xt=Ft.start*Dt,se=(Ft.start+Ft.count)*Dt;st!==null&&(Xt=Math.max(Xt,st.start*Dt),se=Math.min(se,(st.start+st.count)*Dt)),_t!==null?(Xt=Math.max(Xt,0),se=Math.min(se,_t.count)):Ct!=null&&(Xt=Math.max(Xt,0),se=Math.min(se,Ct.count));let pe=se-Xt;if(pe<0||pe===1/0)return;at.setup(B,X,St,V,_t);let he,ae=ht;if(_t!==null&&(he=w.get(_t),ae=It,ae.setIndex(he)),B.isMesh)X.wireframe===!0?(gt.setLineWidth(X.wireframeLinewidth*ge()),ae.setMode(I.LINES)):ae.setMode(I.TRIANGLES);else if(B.isLine){let Lt=X.linewidth;Lt===void 0&&(Lt=1),gt.setLineWidth(Lt*ge()),B.isLineSegments?ae.setMode(I.LINES):B.isLineLoop?ae.setMode(I.LINE_LOOP):ae.setMode(I.LINE_STRIP)}else B.isPoints?ae.setMode(I.POINTS):B.isSprite&&ae.setMode(I.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)$i("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ae.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(Ut.get("WEBGL_multi_draw"))ae.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Lt=B._multiDrawStarts,de=B._multiDrawCounts,te=B._multiDrawCount,Xe=_t?w.get(_t).bytesPerElement:1,Pi=yt.get(X).currentProgram.getUniforms();for(let qe=0;qe<te;qe++)Pi.setValue(I,"_gl_DrawID",qe),ae.render(Lt[qe]/Xe,de[qe])}else if(B.isInstancedMesh)ae.renderInstances(Xt,pe,B.count);else if(V.isInstancedBufferGeometry){let Lt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,de=Math.min(V.instanceCount,Lt);ae.renderInstances(Xt,pe,de)}else ae.render(Xt,pe)};function Tt(y,F,V){y.transparent===!0&&y.side===Ee&&y.forceSinglePass===!1?(y.side=Fe,y.needsUpdate=!0,er(y,F,V),y.side=Fn,y.needsUpdate=!0,er(y,F,V),y.side=Ee):er(y,F,V)}this.compile=function(y,F,V=null){V===null&&(V=y),f=wt.get(V),f.init(F),M.push(f),V.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),y!==V&&y.traverseVisible(function(B){B.isLight&&B.layers.test(F.layers)&&(f.pushLight(B),B.castShadow&&f.pushShadow(B))}),f.setupLights();let X=new Set;return y.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let st=B.material;if(st)if(Array.isArray(st))for(let ut=0;ut<st.length;ut++){let St=st[ut];Tt(St,V,B),X.add(St)}else Tt(st,V,B),X.add(st)}),f=M.pop(),X},this.compileAsync=function(y,F,V=null){let X=this.compile(y,F,V);return new Promise(B=>{function st(){if(X.forEach(function(ut){yt.get(ut).currentProgram.isReady()&&X.delete(ut)}),X.size===0){B(y);return}setTimeout(st,10)}Ut.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Nt=null;function Ae(y){Nt&&Nt(y)}function xn(){ai.stop()}function $l(){ai.start()}let ai=new Oh;ai.setAnimationLoop(Ae),typeof self<"u"&&ai.setContext(self),this.setAnimationLoop=function(y){Nt=y,it.setAnimationLoop(y),y===null?ai.stop():ai.start()},it.addEventListener("sessionstart",xn),it.addEventListener("sessionend",$l),this.render=function(y,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(y.matrixWorldAutoUpdate===!0&&y.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),it.enabled===!0&&it.isPresenting===!0&&(it.cameraAutoUpdate===!0&&it.updateCamera(F),F=it.getCamera()),y.isScene===!0&&y.onBeforeRender(b,y,F,N),f=wt.get(y,M.length),f.init(F),M.push(f),j.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),Kt.setFromProjectionMatrix(j,fn,F.reversedDepth),K=this.localClippingEnabled,Wt=rt.init(this.clippingPlanes,K),m=$.get(y,_.length),m.init(),_.push(m),it.enabled===!0&&it.isPresenting===!0){let st=b.xr.getDepthSensingMesh();st!==null&&da(st,F,-1/0,b.sortObjects)}da(y,F,0,b.sortObjects),m.finish(),b.sortObjects===!0&&m.sort(tt,lt),Ht=it.enabled===!1||it.isPresenting===!1||it.hasDepthSensing()===!1,Ht&&xt.addToRenderList(m,y),this.info.render.frame++,Wt===!0&&rt.beginShadows();let V=f.state.shadowsArray;Mt.render(V,y,F),Wt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,B=m.transmissive;if(f.setupLights(),F.isArrayCamera){let st=F.cameras;if(B.length>0)for(let ut=0,St=st.length;ut<St;ut++){let _t=st[ut];Kl(X,B,y,_t)}Ht&&xt.render(y);for(let ut=0,St=st.length;ut<St;ut++){let _t=st[ut];Zl(m,y,_t,_t.viewport)}}else B.length>0&&Kl(X,B,y,F),Ht&&xt.render(y),Zl(m,y,F);N!==null&&P===0&&(Ot.updateMultisampleRenderTarget(N),Ot.updateRenderTargetMipmap(N)),y.isScene===!0&&y.onAfterRender(b,y,F),at.resetDefaultState(),E=-1,S=null,M.pop(),M.length>0?(f=M[M.length-1],Wt===!0&&rt.setGlobalState(b.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function da(y,F,V,X){if(y.visible===!1)return;if(y.layers.test(F.layers)){if(y.isGroup)V=y.renderOrder;else if(y.isLOD)y.autoUpdate===!0&&y.update(F);else if(y.isLight)f.pushLight(y),y.castShadow&&f.pushShadow(y);else if(y.isSprite){if(!y.frustumCulled||Kt.intersectsSprite(y)){X&&Pt.setFromMatrixPosition(y.matrixWorld).applyMatrix4(j);let ut=k.update(y),St=y.material;St.visible&&m.push(y,ut,St,V,Pt.z,null)}}else if((y.isMesh||y.isLine||y.isPoints)&&(!y.frustumCulled||Kt.intersectsObject(y))){let ut=k.update(y),St=y.material;if(X&&(y.boundingSphere!==void 0?(y.boundingSphere===null&&y.computeBoundingSphere(),Pt.copy(y.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Pt.copy(ut.boundingSphere.center)),Pt.applyMatrix4(y.matrixWorld).applyMatrix4(j)),Array.isArray(St)){let _t=ut.groups;for(let Dt=0,Ft=_t.length;Dt<Ft;Dt++){let Ct=_t[Dt],Xt=St[Ct.materialIndex];Xt&&Xt.visible&&m.push(y,ut,Xt,V,Pt.z,Ct)}}else St.visible&&m.push(y,ut,St,V,Pt.z,null)}}let st=y.children;for(let ut=0,St=st.length;ut<St;ut++)da(st[ut],F,V,X)}function Zl(y,F,V,X){let B=y.opaque,st=y.transmissive,ut=y.transparent;f.setupLightsView(V),Wt===!0&&rt.setGlobalState(b.clippingPlanes,V),X&&gt.viewport(R.copy(X)),B.length>0&&tr(B,F,V),st.length>0&&tr(st,F,V),ut.length>0&&tr(ut,F,V),gt.buffers.depth.setTest(!0),gt.buffers.depth.setMask(!0),gt.buffers.color.setMask(!0),gt.setPolygonOffset(!1)}function Kl(y,F,V,X){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[X.id]===void 0&&(f.state.transmissionRenderTarget[X.id]=new sn(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")||Ut.has("EXT_color_buffer_float")?En:Ge,minFilter:Sn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let st=f.state.transmissionRenderTarget[X.id],ut=X.viewport||R;st.setSize(ut.z*b.transmissionResolutionScale,ut.w*b.transmissionResolutionScale);let St=b.getRenderTarget(),_t=b.getActiveCubeFace(),Dt=b.getActiveMipmapLevel();b.setRenderTarget(st),b.getClearColor(H),G=b.getClearAlpha(),G<1&&b.setClearColor(16777215,.5),b.clear(),Ht&&xt.render(V);let Ft=b.toneMapping;b.toneMapping=mn;let Ct=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),f.setupLightsView(X),Wt===!0&&rt.setGlobalState(b.clippingPlanes,X),tr(y,V,X),Ot.updateMultisampleRenderTarget(st),Ot.updateRenderTargetMipmap(st),Ut.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let se=0,pe=F.length;se<pe;se++){let he=F[se],ae=he.object,Lt=he.geometry,de=he.material,te=he.group;if(de.side===Ee&&ae.layers.test(X.layers)){let Xe=de.side;de.side=Fe,de.needsUpdate=!0,Jl(ae,V,X,Lt,de,te),de.side=Xe,de.needsUpdate=!0,Xt=!0}}Xt===!0&&(Ot.updateMultisampleRenderTarget(st),Ot.updateRenderTargetMipmap(st))}b.setRenderTarget(St,_t,Dt),b.setClearColor(H,G),Ct!==void 0&&(X.viewport=Ct),b.toneMapping=Ft}function tr(y,F,V){let X=F.isScene===!0?F.overrideMaterial:null;for(let B=0,st=y.length;B<st;B++){let ut=y[B],St=ut.object,_t=ut.geometry,Dt=ut.group,Ft=ut.material;Ft.allowOverride===!0&&X!==null&&(Ft=X),St.layers.test(V.layers)&&Jl(St,F,V,_t,Ft,Dt)}}function Jl(y,F,V,X,B,st){y.onBeforeRender(b,F,V,X,B,st),y.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,y.matrixWorld),y.normalMatrix.getNormalMatrix(y.modelViewMatrix),B.onBeforeRender(b,F,V,X,y,st),B.transparent===!0&&B.side===Ee&&B.forceSinglePass===!1?(B.side=Fe,B.needsUpdate=!0,b.renderBufferDirect(V,F,X,B,y,st),B.side=Fn,B.needsUpdate=!0,b.renderBufferDirect(V,F,X,B,y,st),B.side=Ee):b.renderBufferDirect(V,F,X,B,y,st),y.onAfterRender(b,F,V,X,B,st)}function er(y,F,V){F.isScene!==!0&&(F=vt);let X=yt.get(y),B=f.state.lights,st=f.state.shadowsArray,ut=B.state.version,St=Z.getParameters(y,B.state,st,F,V),_t=Z.getProgramCacheKey(St),Dt=X.programs;X.environment=y.isMeshStandardMaterial?F.environment:null,X.fog=F.fog,X.envMap=(y.isMeshStandardMaterial?$t:xe).get(y.envMap||X.environment),X.envMapRotation=X.environment!==null&&y.envMap===null?F.environmentRotation:y.envMapRotation,Dt===void 0&&(y.addEventListener("dispose",T),Dt=new Map,X.programs=Dt);let Ft=Dt.get(_t);if(Ft!==void 0){if(X.currentProgram===Ft&&X.lightsStateVersion===ut)return Ql(y,St),Ft}else St.uniforms=Z.getUniforms(y),y.onBeforeCompile(St,b),Ft=Z.acquireProgram(St,_t),Dt.set(_t,Ft),X.uniforms=St.uniforms;let Ct=X.uniforms;return(!y.isShaderMaterial&&!y.isRawShaderMaterial||y.clipping===!0)&&(Ct.clippingPlanes=rt.uniform),Ql(y,St),X.needsLights=Eu(y),X.lightsStateVersion=ut,X.needsLights&&(Ct.ambientLightColor.value=B.state.ambient,Ct.lightProbe.value=B.state.probe,Ct.directionalLights.value=B.state.directional,Ct.directionalLightShadows.value=B.state.directionalShadow,Ct.spotLights.value=B.state.spot,Ct.spotLightShadows.value=B.state.spotShadow,Ct.rectAreaLights.value=B.state.rectArea,Ct.ltc_1.value=B.state.rectAreaLTC1,Ct.ltc_2.value=B.state.rectAreaLTC2,Ct.pointLights.value=B.state.point,Ct.pointLightShadows.value=B.state.pointShadow,Ct.hemisphereLights.value=B.state.hemi,Ct.directionalShadowMap.value=B.state.directionalShadowMap,Ct.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ct.spotShadowMap.value=B.state.spotShadowMap,Ct.spotLightMatrix.value=B.state.spotLightMatrix,Ct.spotLightMap.value=B.state.spotLightMap,Ct.pointShadowMap.value=B.state.pointShadowMap,Ct.pointShadowMatrix.value=B.state.pointShadowMatrix),X.currentProgram=Ft,X.uniformsList=null,Ft}function jl(y){if(y.uniformsList===null){let F=y.currentProgram.getUniforms();y.uniformsList=rs.seqWithValue(F.seq,y.uniforms)}return y.uniformsList}function Ql(y,F){let V=yt.get(y);V.outputColorSpace=F.outputColorSpace,V.batching=F.batching,V.batchingColor=F.batchingColor,V.instancing=F.instancing,V.instancingColor=F.instancingColor,V.instancingMorph=F.instancingMorph,V.skinning=F.skinning,V.morphTargets=F.morphTargets,V.morphNormals=F.morphNormals,V.morphColors=F.morphColors,V.morphTargetsCount=F.morphTargetsCount,V.numClippingPlanes=F.numClippingPlanes,V.numIntersection=F.numClipIntersection,V.vertexAlphas=F.vertexAlphas,V.vertexTangents=F.vertexTangents,V.toneMapping=F.toneMapping}function Su(y,F,V,X,B){F.isScene!==!0&&(F=vt),Ot.resetTextureUnits();let st=F.fog,ut=X.isMeshStandardMaterial?F.environment:null,St=N===null?b.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:On,_t=(X.isMeshStandardMaterial?$t:xe).get(X.envMap||ut),Dt=X.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Ft=!!V.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Ct=!!V.morphAttributes.position,Xt=!!V.morphAttributes.normal,se=!!V.morphAttributes.color,pe=mn;X.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(pe=b.toneMapping);let he=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ae=he!==void 0?he.length:0,Lt=yt.get(X),de=f.state.lights;if(Wt===!0&&(K===!0||y!==S)){let De=y===S&&X.id===E;rt.setState(X,y,De)}let te=!1;X.version===Lt.__version?(Lt.needsLights&&Lt.lightsStateVersion!==de.state.version||Lt.outputColorSpace!==St||B.isBatchedMesh&&Lt.batching===!1||!B.isBatchedMesh&&Lt.batching===!0||B.isBatchedMesh&&Lt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Lt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Lt.instancing===!1||!B.isInstancedMesh&&Lt.instancing===!0||B.isSkinnedMesh&&Lt.skinning===!1||!B.isSkinnedMesh&&Lt.skinning===!0||B.isInstancedMesh&&Lt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Lt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Lt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Lt.instancingMorph===!1&&B.morphTexture!==null||Lt.envMap!==_t||X.fog===!0&&Lt.fog!==st||Lt.numClippingPlanes!==void 0&&(Lt.numClippingPlanes!==rt.numPlanes||Lt.numIntersection!==rt.numIntersection)||Lt.vertexAlphas!==Dt||Lt.vertexTangents!==Ft||Lt.morphTargets!==Ct||Lt.morphNormals!==Xt||Lt.morphColors!==se||Lt.toneMapping!==pe||Lt.morphTargetsCount!==ae)&&(te=!0):(te=!0,Lt.__version=X.version);let Xe=Lt.currentProgram;te===!0&&(Xe=er(X,F,B));let Pi=!1,qe=!1,us=!1,fe=Xe.getUniforms(),tn=Lt.uniforms;if(gt.useProgram(Xe.program)&&(Pi=!0,qe=!0,us=!0),X.id!==E&&(E=X.id,qe=!0),Pi||S!==y){gt.buffers.depth.getReversed()&&y.reversedDepth!==!0&&(y._reversedDepth=!0,y.updateProjectionMatrix()),fe.setValue(I,"projectionMatrix",y.projectionMatrix),fe.setValue(I,"viewMatrix",y.matrixWorldInverse);let ke=fe.map.cameraPosition;ke!==void 0&&ke.setValue(I,mt.setFromMatrixPosition(y.matrixWorld)),Rt.logarithmicDepthBuffer&&fe.setValue(I,"logDepthBufFC",2/(Math.log(y.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&fe.setValue(I,"isOrthographic",y.isOrthographicCamera===!0),S!==y&&(S=y,qe=!0,us=!0)}if(B.isSkinnedMesh){fe.setOptional(I,B,"bindMatrix"),fe.setOptional(I,B,"bindMatrixInverse");let De=B.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),fe.setValue(I,"boneTexture",De.boneTexture,Ot))}B.isBatchedMesh&&(fe.setOptional(I,B,"batchingTexture"),fe.setValue(I,"batchingTexture",B._matricesTexture,Ot),fe.setOptional(I,B,"batchingIdTexture"),fe.setValue(I,"batchingIdTexture",B._indirectTexture,Ot),fe.setOptional(I,B,"batchingColorTexture"),B._colorsTexture!==null&&fe.setValue(I,"batchingColorTexture",B._colorsTexture,Ot));let en=V.morphAttributes;if((en.position!==void 0||en.normal!==void 0||en.color!==void 0)&&et.update(B,V,Xe),(qe||Lt.receiveShadow!==B.receiveShadow)&&(Lt.receiveShadow=B.receiveShadow,fe.setValue(I,"receiveShadow",B.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(tn.envMap.value=_t,tn.flipEnvMap.value=_t.isCubeTexture&&_t.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&F.environment!==null&&(tn.envMapIntensity.value=F.environmentIntensity),qe&&(fe.setValue(I,"toneMappingExposure",b.toneMappingExposure),Lt.needsLights&&bu(tn,us),st&&X.fog===!0&&J.refreshFogUniforms(tn,st),J.refreshMaterialUniforms(tn,X,Y,Q,f.state.transmissionRenderTarget[y.id]),rs.upload(I,jl(Lt),tn,Ot)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(rs.upload(I,jl(Lt),tn,Ot),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&fe.setValue(I,"center",B.center),fe.setValue(I,"modelViewMatrix",B.modelViewMatrix),fe.setValue(I,"normalMatrix",B.normalMatrix),fe.setValue(I,"modelMatrix",B.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let De=X.uniformsGroups;for(let ke=0,fa=De.length;ke<fa;ke++){let li=De[ke];kt.update(li,Xe),kt.bind(li,Xe)}}return Xe}function bu(y,F){y.ambientLightColor.needsUpdate=F,y.lightProbe.needsUpdate=F,y.directionalLights.needsUpdate=F,y.directionalLightShadows.needsUpdate=F,y.pointLights.needsUpdate=F,y.pointLightShadows.needsUpdate=F,y.spotLights.needsUpdate=F,y.spotLightShadows.needsUpdate=F,y.rectAreaLights.needsUpdate=F,y.hemisphereLights.needsUpdate=F}function Eu(y){return y.isMeshLambertMaterial||y.isMeshToonMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isShadowMaterial||y.isShaderMaterial&&y.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(y,F,V){let X=yt.get(y);X.__autoAllocateDepthBuffer=y.resolveDepthBuffer===!1,X.__autoAllocateDepthBuffer===!1&&(X.__useRenderToTexture=!1),yt.get(y.texture).__webglTexture=F,yt.get(y.depthTexture).__webglTexture=X.__autoAllocateDepthBuffer?void 0:V,X.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(y,F){let V=yt.get(y);V.__webglFramebuffer=F,V.__useDefaultFramebuffer=F===void 0};let Tu=I.createFramebuffer();this.setRenderTarget=function(y,F=0,V=0){N=y,A=F,P=V;let X=!0,B=null,st=!1,ut=!1;if(y){let _t=yt.get(y);if(_t.__useDefaultFramebuffer!==void 0)gt.bindFramebuffer(I.FRAMEBUFFER,null),X=!1;else if(_t.__webglFramebuffer===void 0)Ot.setupRenderTarget(y);else if(_t.__hasExternalTextures)Ot.rebindTextures(y,yt.get(y.texture).__webglTexture,yt.get(y.depthTexture).__webglTexture);else if(y.depthBuffer){let Ct=y.depthTexture;if(_t.__boundDepthTexture!==Ct){if(Ct!==null&&yt.has(Ct)&&(y.width!==Ct.image.width||y.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(y)}}let Dt=y.texture;(Dt.isData3DTexture||Dt.isDataArrayTexture||Dt.isCompressedArrayTexture)&&(ut=!0);let Ft=yt.get(y).__webglFramebuffer;y.isWebGLCubeRenderTarget?(Array.isArray(Ft[F])?B=Ft[F][V]:B=Ft[F],st=!0):y.samples>0&&Ot.useMultisampledRTT(y)===!1?B=yt.get(y).__webglMultisampledFramebuffer:Array.isArray(Ft)?B=Ft[V]:B=Ft,R.copy(y.viewport),D.copy(y.scissor),z=y.scissorTest}else R.copy(bt).multiplyScalar(Y).floor(),D.copy(Bt).multiplyScalar(Y).floor(),z=Qt;if(V!==0&&(B=Tu),gt.bindFramebuffer(I.FRAMEBUFFER,B)&&X&&gt.drawBuffers(y,B),gt.viewport(R),gt.scissor(D),gt.setScissorTest(z),st){let _t=yt.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+F,_t.__webglTexture,V)}else if(ut){let _t=F;for(let Dt=0;Dt<y.textures.length;Dt++){let Ft=yt.get(y.textures[Dt]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+Dt,Ft.__webglTexture,V,_t)}}else if(y!==null&&V!==0){let _t=yt.get(y.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,_t.__webglTexture,V)}E=-1},this.readRenderTargetPixels=function(y,F,V,X,B,st,ut,St=0){if(!(y&&y.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t){gt.bindFramebuffer(I.FRAMEBUFFER,_t);try{let Dt=y.textures[St],Ft=Dt.format,Ct=Dt.type;if(!Rt.textureFormatReadable(Ft)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Rt.textureTypeReadable(Ct)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=y.width-X&&V>=0&&V<=y.height-B&&(y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(F,V,X,B,Et.convert(Ft),Et.convert(Ct),st))}finally{let Dt=N!==null?yt.get(N).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(y,F,V,X,B,st,ut,St=0){if(!(y&&y.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=yt.get(y).__webglFramebuffer;if(y.isWebGLCubeRenderTarget&&ut!==void 0&&(_t=_t[ut]),_t)if(F>=0&&F<=y.width-X&&V>=0&&V<=y.height-B){gt.bindFramebuffer(I.FRAMEBUFFER,_t);let Dt=y.textures[St],Ft=Dt.format,Ct=Dt.type;if(!Rt.textureFormatReadable(Ft))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Rt.textureTypeReadable(Ct))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Xt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Xt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),y.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+St),I.readPixels(F,V,X,B,Et.convert(Ft),Et.convert(Ct),0);let se=N!==null?yt.get(N).__webglFramebuffer:null;gt.bindFramebuffer(I.FRAMEBUFFER,se);let pe=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await hh(I,pe,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Xt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Xt),I.deleteSync(pe),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(y,F=null,V=0){let X=Math.pow(2,-V),B=Math.floor(y.image.width*X),st=Math.floor(y.image.height*X),ut=F!==null?F.x:0,St=F!==null?F.y:0;Ot.setTexture2D(y,0),I.copyTexSubImage2D(I.TEXTURE_2D,V,0,0,ut,St,B,st),gt.unbindTexture()};let wu=I.createFramebuffer(),Au=I.createFramebuffer();this.copyTextureToTexture=function(y,F,V=null,X=null,B=0,st=null){st===null&&(B!==0?($i("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),st=B,B=0):st=0);let ut,St,_t,Dt,Ft,Ct,Xt,se,pe,he=y.isCompressedTexture?y.mipmaps[st]:y.image;if(V!==null)ut=V.max.x-V.min.x,St=V.max.y-V.min.y,_t=V.isBox3?V.max.z-V.min.z:1,Dt=V.min.x,Ft=V.min.y,Ct=V.isBox3?V.min.z:0;else{let en=Math.pow(2,-B);ut=Math.floor(he.width*en),St=Math.floor(he.height*en),y.isDataArrayTexture?_t=he.depth:y.isData3DTexture?_t=Math.floor(he.depth*en):_t=1,Dt=0,Ft=0,Ct=0}X!==null?(Xt=X.x,se=X.y,pe=X.z):(Xt=0,se=0,pe=0);let ae=Et.convert(F.format),Lt=Et.convert(F.type),de;F.isData3DTexture?(Ot.setTexture3D(F,0),de=I.TEXTURE_3D):F.isDataArrayTexture||F.isCompressedArrayTexture?(Ot.setTexture2DArray(F,0),de=I.TEXTURE_2D_ARRAY):(Ot.setTexture2D(F,0),de=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,F.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,F.unpackAlignment);let te=I.getParameter(I.UNPACK_ROW_LENGTH),Xe=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Pi=I.getParameter(I.UNPACK_SKIP_PIXELS),qe=I.getParameter(I.UNPACK_SKIP_ROWS),us=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Dt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ft),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Ct);let fe=y.isDataArrayTexture||y.isData3DTexture,tn=F.isDataArrayTexture||F.isData3DTexture;if(y.isDepthTexture){let en=yt.get(y),De=yt.get(F),ke=yt.get(en.__renderTarget),fa=yt.get(De.__renderTarget);gt.bindFramebuffer(I.READ_FRAMEBUFFER,ke.__webglFramebuffer),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,fa.__webglFramebuffer);for(let li=0;li<_t;li++)fe&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(y).__webglTexture,B,Ct+li),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,yt.get(F).__webglTexture,st,pe+li)),I.blitFramebuffer(Dt,Ft,ut,St,Xt,se,ut,St,I.DEPTH_BUFFER_BIT,I.NEAREST);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(B!==0||y.isRenderTargetTexture||yt.has(y)){let en=yt.get(y),De=yt.get(F);gt.bindFramebuffer(I.READ_FRAMEBUFFER,wu),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Au);for(let ke=0;ke<_t;ke++)fe?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,en.__webglTexture,B,Ct+ke):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,en.__webglTexture,B),tn?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,De.__webglTexture,st,pe+ke):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,De.__webglTexture,st),B!==0?I.blitFramebuffer(Dt,Ft,ut,St,Xt,se,ut,St,I.COLOR_BUFFER_BIT,I.NEAREST):tn?I.copyTexSubImage3D(de,st,Xt,se,pe+ke,Dt,Ft,ut,St):I.copyTexSubImage2D(de,st,Xt,se,Dt,Ft,ut,St);gt.bindFramebuffer(I.READ_FRAMEBUFFER,null),gt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else tn?y.isDataTexture||y.isData3DTexture?I.texSubImage3D(de,st,Xt,se,pe,ut,St,_t,ae,Lt,he.data):F.isCompressedArrayTexture?I.compressedTexSubImage3D(de,st,Xt,se,pe,ut,St,_t,ae,he.data):I.texSubImage3D(de,st,Xt,se,pe,ut,St,_t,ae,Lt,he):y.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,st,Xt,se,ut,St,ae,Lt,he.data):y.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,st,Xt,se,he.width,he.height,ae,he.data):I.texSubImage2D(I.TEXTURE_2D,st,Xt,se,ut,St,ae,Lt,he);I.pixelStorei(I.UNPACK_ROW_LENGTH,te),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,Xe),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pi),I.pixelStorei(I.UNPACK_SKIP_ROWS,qe),I.pixelStorei(I.UNPACK_SKIP_IMAGES,us),st===0&&F.generateMipmaps&&I.generateMipmap(de),gt.unbindTexture()},this.initRenderTarget=function(y){yt.get(y).__webglFramebuffer===void 0&&Ot.setupRenderTarget(y)},this.initTexture=function(y){y.isCubeTexture?Ot.setTextureCube(y,0):y.isData3DTexture?Ot.setTexture3D(y,0):y.isDataArrayTexture||y.isCompressedArrayTexture?Ot.setTexture2DArray(y,0):Ot.setTexture2D(y,0),gt.unbindTexture()},this.resetState=function(){A=0,P=0,N=null,gt.reset(),at.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var re=`
precision highp float;
precision highp int;
precision highp sampler2D;
precision highp sampler3D;
`,on=`
precision highp float;
in vec3 position;
out vec2 vUv;
void main() {
  vUv = position.xy * 0.5 + 0.5;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,gn=`
// \u65E0\u6B63\u5F26\u54C8\u5E0C\uFF08Dave Hoskins\uFF09
float hash11(float p) { p = fract(p * 0.1031); p *= p + 33.33; p *= p + p; return fract(p); }
float hash12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float hash13(vec3 p3) { p3 = fract(p3 * 0.1031); p3 += dot(p3, p3.zyx + 31.32); return fract((p3.x + p3.y) * p3.z); }
vec2 hash22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
vec3 hash33(vec3 p3) { p3 = fract(p3 * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yxz + 33.33); return fract((p3.xxy + p3.yxx) * p3.zyx); }
vec4 hash43(vec3 p) { vec4 p4 = fract(vec4(p.xyzx) * vec4(0.1031, 0.1030, 0.0973, 0.1099)); p4 += dot(p4, p4.wzxy + 33.33); return fract((p4.xxyz + p4.yzzw) * p4.zywx); }
// \u4EA4\u9519\u68AF\u5EA6\u566A\u58F0\uFF08\u7528\u4E8E\u6B65\u8FDB\u6296\u52A8 / \u6296\u52A8\u91CF\u5316\uFF09
float ign(vec2 p) { return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715)))); }
`,Vh=`
// 3D simplex \u566A\u58F0\uFF08Ian McEwan / Ashima Arts\uFF0CMIT\uFF09
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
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
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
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
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
float fbm3(vec3 p) {
  float a = 0.5, s = 0.0;
  for (int i = 0; i < 4; i++) { s += a * snoise(p); p = p * 2.03 + vec3(13.1, 7.7, 3.3); a *= 0.5; }
  return s;
}
`,Gh=`
vec2 worley3(vec3 p, float t) {
  vec3 ip = floor(p);
  vec3 fp = fract(p);
  float d1 = 8.0, d2 = 8.0;
  for (int k = -1; k <= 1; k++) {
    for (int j = -1; j <= 1; j++) {
      for (int i = -1; i <= 1; i++) {
        vec3 g = vec3(float(i), float(j), float(k));
        vec3 o = hash33(ip + g);
        o = 0.5 + 0.36 * sin(t + 6.2831853 * o);
        vec3 r = g + o - fp;
        float d = dot(r, r);
        if (d < d1) { d2 = d1; d1 = d; } else if (d < d2) { d2 = d; }
      }
    }
  }
  return sqrt(vec2(d1, d2));
}
`,an=`
uniform sampler2D uBB;
const float BB_LOG_MIN = 6.907755278982137;   // ln(1000)
const float BB_LOG_RANGE = 3.6888794541139363; // ln(40000) - ln(1000)
vec3 bb(float T) {
  float u = (log(max(T, 1000.0)) - BB_LOG_MIN) / BB_LOG_RANGE;
  return texture(uBB, vec2(clamp(u, 0.002, 0.998), 0.5)).rgb;
}
`,Ti=`
uniform vec3 uCamRight;
uniform vec3 uCamUp;
uniform vec3 uCamFwd;
uniform float uTanHalfFov;
uniform float uAspect;
vec3 viewRay(vec2 ndc) {
  return normalize(uCamFwd + ndc.x * uAspect * uTanHalfFov * uCamRight + ndc.y * uTanHalfFov * uCamUp);
}
`,Al=`
// \u8FD4\u56DE (tNear, tFar)\uFF0C\u672A\u547D\u4E2D\u65F6 tNear > tFar
vec2 raySphere(vec3 ro, vec3 rd, vec3 c, float r) {
  vec3 oc = ro - c;
  float b = dot(oc, rd);
  float cc = dot(oc, oc) - r * r;
  float h = b * b - cc;
  if (h < 0.0) return vec2(1e9, -1e9);
  h = sqrt(h);
  return vec2(-b - h, -b + h);
}
`,$o=`
uniform sampler3D uNoise;
uniform vec3 uGalN;
uniform vec3 uGalC;
uniform float uSkyGain;
uniform float uPixAngle;

vec2 octEnc(vec3 n) {
  n /= (abs(n.x) + abs(n.y) + abs(n.z));
  vec2 s = vec2(n.x >= 0.0 ? 1.0 : -1.0, n.z >= 0.0 ? 1.0 : -1.0);
  return (n.y >= 0.0 ? n.xz : (1.0 - abs(n.zx)) * s) * 0.5 + 0.5;
}
vec3 octDec(vec2 f) {
  f = f * 2.0 - 1.0;
  vec3 n = vec3(f.x, 1.0 - abs(f.x) - abs(f.y), f.y);
  float t = clamp(-n.y, 0.0, 1.0);
  n.x += n.x >= 0.0 ? -t : t;
  n.z += n.z >= 0.0 ? -t : t;
  return normalize(n);
}

// \u6052\u661F\u5C42\uFF1A\u516B\u9762\u4F53\u6620\u5C04\u628A\u65B9\u5411\u5C55\u5F00\u6210 [0,1]\xB2 \u7684\u4E8C\u7EF4\u7F51\u683C\uFF0C\u6BCF\u683C\u81F3\u591A\u4E00\u9897\u661F\u3002
// \u91C7\u6837\u6700\u8FD1\u7684 2\xD72 \u683C\u5E76\u7528\u771F\u5B9E\u89D2\u8DDD\u79BB\u8BA1\u7B97\u4EAE\u5EA6\uFF0C\u56E0\u6B64\u6052\u661F\u4E0D\u4F1A\u88AB\u683C\u5B50\u8FB9\u754C\u622A\u65AD\u3002
vec3 starLayer(vec3 d, float N, float density, float bright, float seed) {
  vec2 g = octEnc(d) * N;
  vec2 base = floor(g - 0.5);
  vec3 acc = vec3(0.0);
  for (int j = 0; j < 2; j++) {
    for (int i = 0; i < 2; i++) {
      vec2 cell = base + vec2(float(i), float(j));
      vec4 h = hash43(vec3(cell, seed * 17.31));
      if (h.x > density) continue;
      vec2 c = (cell + 0.5 + (h.yz - 0.5) * 0.56) / N;
      float dist = length(d - octDec(c));
      float rank = h.x / density;
      // \u4EAE\u5EA6\u6309\u5E42\u5F8B\u5206\u5E03\uFF1A\u6781\u5C11\u6570\u4EAE\u661F + \u5927\u91CF\u6697\u661F\uFF08\u907F\u514D"\u5747\u5300\u96EA\u70B9"\uFF09
      float mag = pow(rank, 16.0);
      // \u89D2\u534A\u5F84\u4E0D\u5C0F\u4E8E\u7EA6 1 \u50CF\u7D20\uFF0C\u907F\u514D\u4E9A\u50CF\u7D20\u6052\u661F\u5728\u955C\u5934\u8FD0\u52A8\u65F6\u95EA\u70C1
      float s0 = uPixAngle * (0.50 + 0.80 * mag);
      float s2 = s0 * s0 + 0.45 * uPixAngle * uPixAngle;
      float I = exp(-dist * dist / (2.0 * s2));
      float T = 3400.0 + 13000.0 * pow(h.w, 1.3);
      vec3 tint = mix(vec3(1.0), bb(T), 0.55);
      acc += tint * (I * bright * (0.02 + 2.4 * mag));
    }
  }
  return acc;
}

vec3 sky(vec3 d) {
  float b = dot(d, uGalN);
  float lon = dot(d, uGalC);
  float w = 0.16 + 0.08 * lon;
  float band = exp(-(b * b) / (w * w));
  float halo = exp(-(b * b) / (0.42 * 0.42));
  vec3 q = d * 2.4;
  float n1 = texture(uNoise, q * 0.40 + 0.13).r;
  float n2 = texture(uNoise, q * 1.15 + 0.41).r;
  float n3 = texture(uNoise, q * 2.90 + 0.77).b;
  float n4 = texture(uNoise, q * 6.70 + 0.29).g;
  float cloud = smoothstep(0.30, 0.75, n1 * 0.60 + n2 * 0.30 + n3 * 0.10);
  float lane = smoothstep(0.46, 0.62, n2 * 0.50 + n3 * 0.34 + n4 * 0.22);
  float dust = lane * exp(-(b * b) / (0.075 * 0.075));
  float bulge = exp(-(1.0 - lon) * 6.0);
  vec3 mwCol = mix(vec3(0.50, 0.62, 0.95), vec3(1.0, 0.84, 0.62), clamp(bulge * 1.2 + 0.25 * cloud, 0.0, 1.0));
  float mwI = band * (0.03 + 0.72 * cloud) * (1.0 + 2.6 * bulge) + 0.045 * halo * cloud;
  mwI *= 1.0 - 0.88 * dust;
  vec3 col = mwCol * mwI * 0.15;
  float h2 = smoothstep(0.66, 0.86, texture(uNoise, q * 1.9 + 0.7).b) * band * (1.0 - dust) * cloud;
  col += vec3(0.90, 0.16, 0.26) * h2 * 0.018;
  float boost = 1.0 + 2.4 * band * (1.0 - 0.6 * dust);
  col += starLayer(d, 260.0, 0.040, 1.0, 1.0);
  col += starLayer(d, 640.0, 0.045, 0.30, 2.0) * boost;
  col += starLayer(d, 1500.0, 0.020, 0.085, 3.0) * boost;
  return col * uSkyGain;
}
`;var le=(i,t,e)=>i<t?t:i>e?e:i,k0=i=>i<0?0:i>1?1:i,At=(i,t,e)=>i+(t-i)*e;function ft(i,t,e){let n=k0((e-i)/(t-i));return n*n*(3-2*n)}var Rl=i=>i<.5?2*i*i:1-Math.pow(-2*i+2,2)/2,Xs=i=>1-Math.pow(1-i,3);function Cl(i,t,e,n){return t+(i-t)*Math.exp(-e*n)}var as=Math.PI/180,je=Math.PI*2;function Xn(i){let t=i>>>0;return function(){t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function ne({vertex:i,fragment:t,uniforms:e={},defines:n={},...s}){return new Us({glslVersion:Vs,vertexShader:i,fragmentShader:t,uniforms:e,defines:n,...s})}var z0=`
${re}
uniform sampler2D tScene;
uniform sampler2D tVol;
uniform vec2 uVolTexel;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec3 scene = texture(tScene, vUv).rgb;
  // 3\xD73 \u5E10\u7BF7\u6EE4\u6CE2\u4E0A\u91C7\u6837\uFF0C\u538B\u4F4E\u4F53\u79EF\u6B65\u8FDB\u566A\u70B9
  vec4 v = texture(tVol, vUv) * 4.0;
  v += (texture(tVol, vUv + vec2(uVolTexel.x, 0.0)) + texture(tVol, vUv - vec2(uVolTexel.x, 0.0))
      + texture(tVol, vUv + vec2(0.0, uVolTexel.y)) + texture(tVol, vUv - vec2(0.0, uVolTexel.y))) * 2.0;
  v += texture(tVol, vUv + uVolTexel) + texture(tVol, vUv - uVolTexel)
     + texture(tVol, vUv + vec2(uVolTexel.x, -uVolTexel.y)) + texture(tVol, vUv + vec2(-uVolTexel.x, uVolTexel.y));
  v /= 16.0;
  outColor = vec4(scene * clamp(v.a, 0.0, 1.0) + v.rgb, 1.0);
}
`,H0=`
${re}
uniform sampler2D tSrc;
uniform vec2 uTexel;
uniform float uKaris;
in vec2 vUv;
out vec4 outColor;
float luma(vec3 c) { return dot(c, vec3(0.2126, 0.7152, 0.0722)); }
vec3 S(float x, float y) { return texture(tSrc, vUv + vec2(x, y) * uTexel).rgb; }
float kw(vec3 c) { return 1.0 / (1.0 + luma(c)); }
void main() {
  vec3 a = S(-2.0, -2.0), b = S(0.0, -2.0), c = S(2.0, -2.0);
  vec3 d = S(-2.0, 0.0), e = S(0.0, 0.0), f = S(2.0, 0.0);
  vec3 g = S(-2.0, 2.0), h = S(0.0, 2.0), i = S(2.0, 2.0);
  vec3 j = S(-1.0, -1.0), k = S(1.0, -1.0), l = S(-1.0, 1.0), m = S(1.0, 1.0);
  if (uKaris > 0.5) {
    // \u9996\u7EA7\uFF1A\u62E6\u622A NaN / Inf\uFF0C\u907F\u514D\u5355\u4E2A\u574F\u50CF\u7D20\u7ECF\u91D1\u5B57\u5854\u6269\u6563\u5230\u6574\u5C4F
    if (any(isnan(a)) || any(isnan(b)) || any(isnan(c)) || any(isnan(d)) || any(isnan(e)) || any(isnan(f))
      || any(isnan(g)) || any(isnan(h)) || any(isnan(i)) || any(isnan(j)) || any(isnan(k)) || any(isnan(l)) || any(isnan(m))) {
      outColor = vec4(0.0, 0.0, 0.0, 1.0); return;
    }
    a = min(a, vec3(6.0e4)); b = min(b, vec3(6.0e4)); c = min(c, vec3(6.0e4));
    d = min(d, vec3(6.0e4)); e = min(e, vec3(6.0e4)); f = min(f, vec3(6.0e4));
    g = min(g, vec3(6.0e4)); h = min(h, vec3(6.0e4)); i = min(i, vec3(6.0e4));
    j = min(j, vec3(6.0e4)); k = min(k, vec3(6.0e4)); l = min(l, vec3(6.0e4)); m = min(m, vec3(6.0e4));
    vec3 g0 = (a + b + d + e) * 0.25, g1 = (b + c + e + f) * 0.25;
    vec3 g2 = (d + e + g + h) * 0.25, g3 = (e + f + h + i) * 0.25;
    vec3 g4 = (j + k + l + m) * 0.25;
    float w0 = kw(g0), w1 = kw(g1), w2 = kw(g2), w3 = kw(g3), w4 = kw(g4);
    float ws = (w0 + w1 + w2 + w3) * 0.125 + w4 * 0.5;
    outColor = vec4((g0 * w0 + g1 * w1 + g2 * w2 + g3 * w3) * 0.125 + g4 * w4 * 0.5, 1.0) / ws;
  } else {
    outColor = vec4(e * 0.125 + (a + c + g + i) * 0.03125 + (b + d + f + h) * 0.0625 + (j + k + l + m) * 0.125, 1.0);
  }
}
`,V0=`
${re}
uniform sampler2D tSrc;
uniform sampler2D tBase;
uniform vec2 uTexel;
uniform float uRadius;
uniform float uMix;
in vec2 vUv;
out vec4 outColor;
void main() {
  vec2 d = uTexel * uRadius;
  vec3 s = texture(tSrc, vUv).rgb * 4.0;
  s += (texture(tSrc, vUv + vec2(d.x, 0.0)).rgb + texture(tSrc, vUv - vec2(d.x, 0.0)).rgb
      + texture(tSrc, vUv + vec2(0.0, d.y)).rgb + texture(tSrc, vUv - vec2(0.0, d.y)).rgb) * 2.0;
  s += texture(tSrc, vUv + d).rgb + texture(tSrc, vUv - d).rgb
     + texture(tSrc, vUv + vec2(d.x, -d.y)).rgb + texture(tSrc, vUv + vec2(-d.x, d.y)).rgb;
  s /= 16.0;
  outColor = vec4(mix(texture(tBase, vUv).rgb, s, uMix), 1.0);
}
`,G0=`
${re}
${gn}
uniform sampler2D tScene;
uniform sampler2D tBloom;
uniform float uBloom;
uniform float uExposure;
uniform float uVignette;
uniform float uGrain;
uniform float uTime;
uniform float uFade;
uniform float uCA;
uniform float uLookPower;
uniform float uLookSat;
uniform vec2 uRes;
in vec2 vUv;
out vec4 outColor;

const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
  vec3(1.6605, -0.1246, -0.0182), vec3(-0.5876, 1.1329, -0.1006), vec3(-0.0728, -0.0083, 1.1187));
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
  vec3(0.6274, 0.0691, 0.0164), vec3(0.3293, 0.9195, 0.0880), vec3(0.0433, 0.0113, 0.8956));
const mat3 AgXInsetMatrix = mat3(
  vec3(0.856627153315983, 0.137318972929847, 0.11189821299995),
  vec3(0.0951212405381588, 0.761241990602591, 0.0767994186031903),
  vec3(0.0482516061458583, 0.101439036467562, 0.811302368396859));
const mat3 AgXOutsetMatrix = mat3(
  vec3(1.1271005818144368, -0.1413297634984383, -0.14132976349843826),
  vec3(-0.11060664309660323, 1.157823702216272, -0.11060664309660294),
  vec3(-0.016493938717834573, -0.016493938717834257, 1.2519364065950405));
const float AgxMinEv = -12.47393;
const float AgxMaxEv = 4.026069;

vec3 agxContrast(vec3 x) {
  vec3 x2 = x * x;
  vec3 x4 = x2 * x2;
  return 15.5 * x4 * x2 - 40.14 * x4 * x + 31.96 * x4 - 6.868 * x2 * x + 0.4298 * x2 + 0.1191 * x - 0.00232;
}
vec3 agx(vec3 color) {
  color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
  color = AgXInsetMatrix * color;
  color = max(color, 1e-10);
  color = log2(color);
  color = (color - AgxMinEv) / (AgxMaxEv - AgxMinEv);
  color = clamp(color, 0.0, 1.0);
  color = agxContrast(color);
  float l = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = pow(max(color, 0.0), vec3(uLookPower));
  color = l + uLookSat * (color - l);
  color = AgXOutsetMatrix * color;
  color = pow(max(vec3(0.0), color), vec3(2.2));
  color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
  return clamp(color, 0.0, 1.0);
}
vec3 toSRGB(vec3 c) {
  return mix(c * 12.92, 1.055 * pow(max(c, 0.0), vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}
void main() {
  vec2 c = vUv - 0.5;
  float r2 = dot(c, c);
  vec2 off = c * r2 * uCA;
  vec3 hdr = vec3(texture(tScene, vUv - off).r, texture(tScene, vUv).g, texture(tScene, vUv + off).b);
  vec3 col = hdr + texture(tBloom, vUv).rgb * uBloom;
  col *= uExposure;
  col *= 1.0 - uVignette * smoothstep(0.10, 0.62, r2);
  col = agx(col);
  col = toSRGB(col);
  float n = hash12(gl_FragCoord.xy + fract(uTime * 7.31) * 517.0) - 0.5;
  float lum = dot(col, vec3(0.2126, 0.7152, 0.0722));
  col += n * (uGrain * (1.0 - 0.6 * lum) + 1.5 / 255.0);
  outColor = vec4(max(col, 0.0) * uFade, 1.0);
}
`,qs={low:{label:"\u4F4E",scale:.6,maxDpr:1,msaa:0,volScale:.4,volSteps:28,bloomLevels:5,particles:.4,starDetail:0},medium:{label:"\u4E2D",scale:.8,maxDpr:1,msaa:2,volScale:.5,volSteps:40,bloomLevels:6,particles:.7,starDetail:1},high:{label:"\u9AD8",scale:1,maxDpr:1.25,msaa:4,volScale:.5,volSteps:56,bloomLevels:6,particles:1,starDetail:1},ultra:{label:"\u6781\u81F4",scale:1,maxDpr:2,msaa:4,volScale:.75,volSteps:80,bloomLevels:7,particles:1,starDetail:2}},wi=["low","medium","high","ultra"],Zo=class{constructor(t){this.canvas=t;let e=new qo({canvas:t,antialias:!1,alpha:!1,depth:!1,stencil:!1,powerPreference:"high-performance",preserveDrawingBuffer:!1});this.renderer=e,e.autoClear=!1,e.outputColorSpace=On,e.toneMapping=mn,e.setPixelRatio(1),e.info.autoReset=!1,this.gl=e.getContext(),this.isWebGL2=typeof WebGL2RenderingContext<"u"&&this.gl instanceof WebGL2RenderingContext,this.floatOK=!!e.extensions.get("EXT_color_buffer_float")||!!e.extensions.get("EXT_color_buffer_half_float"),this.scene=new Rs,this.camera=new Ie(40,1,.1,4e3),this.camera.position.set(0,0,10);let n=new ce;n.setAttribute("position",new Gt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.fsMesh=new Zt(n,null),this.fsMesh.frustumCulled=!1,this.fsCam=new Hn,this.camUniforms={uCamRight:{value:new U(1,0,0)},uCamUp:{value:new U(0,1,0)},uCamFwd:{value:new U(0,0,-1)},uCamPos:{value:new U(0,0,10)},uTanHalfFov:{value:.36},uAspect:{value:1},uPixAngle:{value:.001}};let s=r=>({value:r});this.matCombine=ne({vertex:on,fragment:z0,uniforms:{tScene:s(null),tVol:s(null),uVolTexel:s(new Yt)},depthTest:!1,depthWrite:!1}),this.matDown=ne({vertex:on,fragment:H0,uniforms:{tSrc:s(null),uTexel:s(new Yt),uKaris:s(0)},depthTest:!1,depthWrite:!1}),this.matUp=ne({vertex:on,fragment:V0,uniforms:{tSrc:s(null),tBase:s(null),uTexel:s(new Yt),uRadius:s(1),uMix:s(.6)},depthTest:!1,depthWrite:!1}),this.finalUniforms={tScene:s(null),tBloom:s(null),uBloom:s(.14),uExposure:s(1),uVignette:s(.34),uGrain:s(.012),uTime:s(0),uFade:s(1),uCA:s(.005),uLookPower:s(1.12),uLookSat:s(1.18),uRes:s(new Yt)},this.matFinal=ne({vertex:on,fragment:G0,uniforms:this.finalUniforms,depthTest:!1,depthWrite:!1}),this.volume=null,this.qualityName="high",this.quality={...qs.high},this.width=1,this.height=1,this.frame=0,this.targets=null,this.onQualityChange=null}setQuality(t){qs[t]&&(this.qualityName=t,this.quality={...qs[t]},this.resize(this.cssWidth||this.canvas.clientWidth||1280,this.cssHeight||this.canvas.clientHeight||720,!0),this.onQualityChange&&this.onQualityChange(this.quality,t))}resize(t,e,n=!1){this.cssWidth=t,this.cssHeight=e;let s=Math.min(window.devicePixelRatio||1,this.quality.maxDpr),r=Math.max(2,Math.round(t*s*this.quality.scale)),o=Math.max(2,Math.round(e*s*this.quality.scale));!n&&r===this.width&&o===this.height||(this.width=r,this.height=o,this.renderer.setSize(r,o,!1),this.camera.aspect=t/Math.max(1,e),this.camera.updateProjectionMatrix(),this._buildTargets())}_buildTargets(){if(this.targets)for(let f of this.targets.all)f.dispose();let{width:t,height:e,quality:n}=this,r={type:this.floatOK?En:Ge,format:Te,minFilter:ye,magFilter:ye,generateMipmaps:!1},o=[],l=(f,_,M={})=>{let b=new sn(Math.max(1,f),Math.max(1,_),{...r,...M});return o.push(b),b},a=l(t,e,{depthBuffer:!0,samples:n.msaa}),c=Math.round(t*n.volScale),h=Math.round(e*n.volScale),u=l(c,h),d=l(t,e),p=[],v=[],g=t,m=e;for(let f=0;f<n.bloomLevels;f++)g=Math.max(2,Math.round(g/2)),m=Math.max(2,Math.round(m/2)),p.push(l(g,m)),f<n.bloomLevels-1&&v.push(l(g,m));this.targets={all:o,rtScene:a,rtVol:u,rtComp:d,down:p,up:v,vw:c,vh:h}}updateCameraUniforms(){let t=this.camera;t.updateMatrixWorld();let e=t.matrixWorld.elements,n=this.camUniforms;n.uCamRight.value.set(e[0],e[1],e[2]),n.uCamUp.value.set(e[4],e[5],e[6]),n.uCamFwd.value.set(-e[8],-e[9],-e[10]),n.uCamPos.value.set(e[12],e[13],e[14]),n.uTanHalfFov.value=Math.tan(t.fov*as/2),n.uAspect.value=t.aspect,n.uPixAngle.value=2*n.uTanHalfFov.value/Math.max(1,this.height)}_blit(t,e){this.fsMesh.material=t,this.renderer.setRenderTarget(e),this.renderer.render(this.fsMesh,this.fsCam)}render(t){let e=this.renderer,n=this.targets;this.frame++,e.info.reset(),this.updateCameraUniforms(),e.setRenderTarget(n.rtScene),e.setClearColor(0,1),e.clear(!0,!0,!1),e.render(this.scene,this.camera);let s=n.rtScene;if(this.volume&&this.volume.active){this.volume.render(e,n.rtVol,this);let u=this.matCombine.uniforms;u.tScene.value=n.rtScene.texture,u.tVol.value=n.rtVol.texture,u.uVolTexel.value.set(1/n.vw,1/n.vh),this._blit(this.matCombine,n.rtComp),s=n.rtComp}let r=n.down.length,o=this.matDown.uniforms,l=s;for(let u=0;u<r;u++)o.tSrc.value=l.texture,o.uTexel.value.set(1/l.width,1/l.height),o.uKaris.value=u===0?1:0,this._blit(this.matDown,n.down[u]),l=n.down[u];let a=this.matUp.uniforms,c=n.down[r-1];for(let u=r-2;u>=0;u--)a.tSrc.value=c.texture,a.tBase.value=n.down[u].texture,a.uTexel.value.set(1/c.width,1/c.height),a.uRadius.value=1,a.uMix.value=.62,this._blit(this.matUp,n.up[u]),c=n.up[u];let h=this.finalUniforms;h.tScene.value=s.texture,h.tBloom.value=c.texture,h.uTime.value=t,h.uRes.value.set(this.width,this.height),this._blit(this.matFinal,null)}};var Ys=1e3,Il=4e4,ri=256;function Ai(i,t,e,n){let s=i<t?e:n,r=(i-t)/s;return Math.exp(-.5*r*r)}function W0(i){let t=1.056*Ai(i,599.8,37.9,31)+.362*Ai(i,442,16,26.7)-.065*Ai(i,501.1,20.4,26.2),e=.821*Ai(i,568.8,46.9,40.5)+.286*Ai(i,530.9,16.3,31.1),n=1.217*Ai(i,437,11.8,36)+.681*Ai(i,459,26,13.8);return[t,e,n]}function X0(i,t,e){return[3.2406*i-1.5372*t-.4986*e,-.9689*i+1.8758*t+.0415*e,.0557*i-.204*t+1.057*e]}var Be=new Float32Array(ri*3);function q0(){let i=662607015e-42,t=299792458,e=1380649e-29;for(let n=0;n<ri;n++){let s=Ys*Math.pow(Il/Ys,n/(ri-1)),r=0,o=0,l=0;for(let d=380;d<=780;d+=5){let p=d*1e-9,v=Math.pow(p,-5)/(Math.exp(i*t/(p*e*s))-1),[g,m,f]=W0(d);r+=v*g,o+=v*m,l+=v*f}let[a,c,h]=X0(r,o,l);a=Math.max(a,0),c=Math.max(c,0),h=Math.max(h,0);let u=Math.max(a,c,h,1e-12);Be[n*3]=a/u,Be[n*3+1]=c/u,Be[n*3+2]=h/u}}q0();function An(i){let t=Math.log(Math.min(Math.max(i,Ys),Il)/Ys)/Math.log(Il/Ys)*(ri-1),e=Math.min(ri-2,Math.floor(t)),n=t-e;return[Be[e*3]+(Be[e*3+3]-Be[e*3])*n,Be[e*3+1]+(Be[e*3+4]-Be[e*3+1])*n,Be[e*3+2]+(Be[e*3+5]-Be[e*3+2])*n]}var Y0=i=>i<=.0031308?12.92*i:1.055*Math.pow(i,1/2.4)-.055;function Wh(i,t=1,e=1){let[n,s,r]=An(i),o=.2126*n+.7152*s+.0722*r,l=c=>Math.min(1,Math.max(0,Y0(Math.min(1,(o+(c-o)*t)*e)))),a=c=>Math.round(l(c)*255).toString(16).padStart(2,"0");return`#${a(n)}${a(s)}${a(r)}`}function Xh(){let i=new Uint16Array(ri*4);for(let e=0;e<ri;e++)i[e*4]=ei.toHalfFloat(Be[e*3]),i[e*4+1]=ei.toHalfFloat(Be[e*3+1]),i[e*4+2]=ei.toHalfFloat(Be[e*3+2]),i[e*4+3]=ei.toHalfFloat(1);let t=new Cs(i,ri,1,Te,En);return t.minFilter=ye,t.magFilter=ye,t.wrapS=dn,t.wrapT=dn,t.generateMipmaps=!1,t.needsUpdate=!0,t}function Pl(i){return i*i*i*(i*(i*6-15)+10)}function Ll(i){let t=Xn(i),e=new Uint8Array(256);for(let c=0;c<256;c++)e[c]=c;for(let c=255;c>0;c--){let h=Math.floor(t()*(c+1)),u=e[c];e[c]=e[h],e[h]=u}let n=new Uint8Array(512);for(let c=0;c<512;c++)n[c]=e[c&255];let s=16,r=new Float32Array(s),o=new Float32Array(s),l=new Float32Array(s);for(let c=0;c<s;c++){let h=t()*2-1,u=t()*Math.PI*2,d=Math.sqrt(1-h*h);r[c]=d*Math.cos(u),o[c]=d*Math.sin(u),l[c]=h}let a=(c,h,u,d)=>{let p=c&15;return r[p]*h+o[p]*u+l[p]*d};return function(h,u,d,p){let v=Math.floor(h),g=Math.floor(u),m=Math.floor(d),f=h-v,_=u-g,M=d-m,b=Pl(f),C=Pl(_),A=Pl(M),P=(v%p+p)%p,N=(P+1)%p,E=(g%p+p)%p,S=(E+1)%p,R=(m%p+p)%p,D=(R+1)%p,z=n[n[n[P]+E]+R],H=n[n[n[N]+E]+R],G=n[n[n[P]+S]+R],q=n[n[n[N]+S]+R],Q=n[n[n[P]+E]+D],Y=n[n[n[N]+E]+D],tt=n[n[n[P]+S]+D],lt=n[n[n[N]+S]+D],bt=a(z,f,_,M),Bt=a(H,f-1,_,M),Qt=a(G,f,_-1,M),Kt=a(q,f-1,_-1,M),Wt=a(Q,f,_,M-1),K=a(Y,f-1,_,M-1),j=a(tt,f,_-1,M-1),mt=a(lt,f-1,_-1,M-1),Pt=bt+b*(Bt-bt),vt=Qt+b*(Kt-Qt),Ht=Wt+b*(K-Wt),ge=j+b*(mt-j),I=Pt+C*(vt-Pt),ie=Ht+C*(ge-Ht);return I+A*(ie-I)}}function $0(i,t){let e=Xn(i),n=new Float32Array(t*t*t),s=new Float32Array(t*t*t),r=new Float32Array(t*t*t);for(let l=0;l<n.length;l++)n[l]=e(),s[l]=e(),r[l]=e();let o=[0,0];return function(a,c,h){let u=Math.floor(a),d=Math.floor(c),p=Math.floor(h),v=9,g=9;for(let m=-1;m<=1;m++){let f=((p+m)%t+t)%t;for(let _=-1;_<=1;_++){let M=((d+_)%t+t)%t;for(let b=-1;b<=1;b++){let C=((u+b)%t+t)%t,A=(f*t+M)*t+C,P=u+b+n[A]-a,N=d+_+s[A]-c,E=p+m+r[A]-h,S=P*P+N*N+E*E;S<v?(g=v,v=S):S<g&&(g=S)}}}return o[0]=Math.sqrt(v),o[1]=Math.sqrt(g),o}}function qh(i=64){let t=i,e=new Uint8Array(t*t*t*4),n=Ll(1337),s=Ll(4242),r=Ll(9001),o=$0(777,6),l={r:new Float32Array(t*t*t),b:new Float32Array(t*t*t),a:new Float32Array(t*t*t),g:new Float32Array(t*t*t)},a=0;for(let u=0;u<t;u++)for(let d=0;d<t;d++)for(let p=0;p<t;p++){let v=p/t,g=d/t,m=u/t,f=0,_=.5,M=4;for(let P=0;P<4;P++)f+=_*n(v*M,g*M,m*M,M),_*=.5,M*=2;let b=0;_=.5,M=8;for(let P=0;P<3;P++)b+=_*s(v*M,g*M,m*M,M),_*=.5,M*=2;let C=0;_=.5,M=16;for(let P=0;P<2;P++)C+=_*r(v*M,g*M,m*M,M),_*=.5,M*=2;let A=o(v*6,g*6,m*6);l.r[a]=f,l.b[a]=b,l.a[a]=C,l.g[a]=1-Math.min(1,A[0]/.95),a++}let c=u=>{let d=1/0,p=-1/0;for(let g=0;g<u.length;g++)u[g]<d&&(d=u[g]),u[g]>p&&(p=u[g]);let v=1/(p-d);for(let g=0;g<u.length;g++)u[g]=(u[g]-d)*v};c(l.r),c(l.b),c(l.a),c(l.g);for(let u=0;u<t*t*t;u++)e[u*4]=Math.round(l.r[u]*255),e[u*4+1]=Math.round(l.g[u]*255),e[u*4+2]=Math.round(l.b[u]*255),e[u*4+3]=Math.round(l.a[u]*255);let h=new Ki(e,t,t,t);return h.format=Te,h.type=Ge,h.minFilter=Sn,h.magFilter=ye,h.wrapS=h.wrapT=h.wrapR=qi,h.generateMipmaps=!0,h.unpackAlignment=1,h.needsUpdate=!0,h}function $s(){let i=new ce;return i.setAttribute("position",new Gt(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),i}function Dl(i,t){let e=new U(.62,.6,-.5).normalize(),n=new U(.9,-.2,.5),s=n.sub(e.clone().multiplyScalar(n.dot(e))).normalize();return{uNoise:{value:i},uBB:{value:t},uGalN:{value:e},uGalC:{value:s},uSkyGain:{value:1}}}function Yh({noiseTex:i,bbTex:t,camUniforms:e}){let n={...e,...Dl(i,t)},s=ne({vertex:on,fragment:`
${re}
${gn}
${an}
${Ti}
${$o}
in vec2 vUv;
out vec4 outColor;
void main() {
  outColor = vec4(sky(viewRay(vUv * 2.0 - 1.0)), 1.0);
}`,uniforms:n,depthTest:!1,depthWrite:!1}),r=new Zt($s(),s);return r.frustumCulled=!1,r.renderOrder=-100,{mesh:r,uniforms:n}}var Z0=`
precision highp float;
in vec3 position;
in vec3 normal;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vObj;
out vec3 vWorld;
out vec3 vN;
void main() {
  vObj = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWorld = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,K0=`
${re}
${gn}
${Vh}
${Gh}
${an}
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uPhase;
uniform float uTemp;
uniform float uIntensity;
uniform float uCell;
uniform float uConv;
uniform float uBoil;
uniform float uSpot;
uniform float uSpotDark;
uniform float uPlage;
uniform float uLimb;
uniform float uRim;
uniform float uEdge;
uniform float uGrav;
uniform float uFlash;
uniform float uSmooth;
uniform float uTurb;
uniform float uSoft;
uniform float uTint;
uniform float uFade;
in vec3 vObj;
in vec3 vWorld;
in vec3 vN;
out vec4 outColor;

vec3 rotY(vec3 p, float a) { float c = cos(a), s = sin(a); return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z); }

void main() {
  vec3 n = normalize(vObj);
  vec3 N = normalize(vN);
  vec3 V = normalize(cameraPosition - vWorld);
  float mu = clamp(dot(N, V), 0.0, 1.0);
  float lat = n.y;
  // \u8F83\u5DEE\u81EA\u8F6C\uFF1A\u9AD8\u7EAC\u8F6C\u52A8\u7565\u6162
  vec3 p = rotY(n, uPhase * (1.0 - 0.22 * lat * lat));
  float px = length(fwidth(vObj));

  // \u57DF\u626D\u66F2\uFF0C\u8BA9\u7ED3\u6784\u66F4\u6709\u673A
  float wt = uTime * 0.015;
  vec3 w = vec3(snoise(p * 2.1 + vec3(0.0, wt, 0.0)),
                snoise(p * 2.1 + vec3(17.3, 0.0, -wt)),
                snoise(p * 2.1 + vec3(31.7, wt * 0.7, 0.0)));
  vec3 q = p + (0.045 + 0.10 * uTurb) * w;

  // ---- \u5BF9\u6D41\uFF1A\u5927\u5C3A\u5EA6\u6591\u5757 / \u7C73\u7C92 / \u7EC6\u7C73\u7C92\uFF08\u6309\u50CF\u7D20\u8DB3\u8FF9\u6DE1\u51FA\u7EC6\u8282\uFF09----
  float f0 = uCell * 0.45, f1 = uCell, f2 = uCell * 2.6;
  float lod1 = 1.0 - smoothstep(0.22, 0.85, px * f1);
  float lod2 = 1.0 - smoothstep(0.22, 0.85, px * f2);
  float tb0 = fbm3(q * f0 * 1.25 + vec3(0.0, uTime * uBoil * 0.10, 0.0));
  float blotch = smoothstep(-0.40, 0.50, tb0);
  vec2 w0 = worley3(q * f0 + 11.0, uTime * uBoil * 0.45);
  float c0 = smoothstep(0.0, 0.36, w0.y - w0.x);
  float gran = (mix(c0, blotch, uSoft) - 0.60) * 0.52;
#if STAR_DETAIL >= 1
  vec2 w1 = worley3(q * f1, uTime * uBoil);
  float c1 = smoothstep(0.0, 0.36, w1.y - w1.x);
  gran += lod1 * (c1 - 0.62) * 0.60 * (1.0 - 0.45 * uSoft);
  float tb = fbm3(q * f1 * 1.7 + vec3(0.0, uTime * uBoil * 0.3, 0.0));
  gran += tb * 0.26 * lod1;
#endif
#if STAR_DETAIL >= 2
  vec2 w2 = worley3(q * f2 + 5.3, uTime * uBoil * 1.7);
  float c2 = smoothstep(0.0, 0.36, w2.y - w2.x);
  gran += lod1 * lod2 * (c2 - 0.62) * 0.30;
#endif
  float mott = snoise(q * f0 * 1.3 + vec3(0.0, uTime * uBoil * 0.12, 0.0));
  gran += 0.26 * mott * (1.0 - 0.5 * lod1);

  float dT = uConv * gran * (1.0 - uSmooth);
  float ls = snoise(q * 1.3 + vec3(0.0, uTime * 0.008, 5.0)) * 0.6 + snoise(q * 3.1 + 9.0) * 0.4;
  dT += 0.03 * ls * (1.0 - uSmooth);

  // ---- \u78C1\u6D3B\u52A8\uFF1A\u9ED1\u5B50\uFF08\u672C\u5F71 / \u534A\u5F71\uFF09\u3001\u8C31\u6591\u3001\u4E34\u8FB9\u5149\u6591\u3001\u8000\u6591 ----
  float act = snoise(q * 2.7 + 40.0) * 0.72 + snoise(q * 5.9 + 9.0) * 0.28;
  float al = abs(lat);
  float belt = smoothstep(0.03, 0.20, al) * (1.0 - smoothstep(0.40, 0.68, al));
  float on = step(0.001, uSpot);
  float thr = mix(0.86, 0.16, uSpot);
  float umbra = smoothstep(thr, thr + 0.06, act) * belt * on;
  float penum = smoothstep(thr - 0.10, thr + 0.005, act) * belt * on;
  float plage = smoothstep(thr - 0.34, thr - 0.03, act) * belt * (1.0 - penum) * on;
  float penTex = 0.5 + 0.5 * snoise(q * f1 * 1.2 + 3.0);
  float fac = pow(1.0 - mu, 1.4) * smoothstep(-0.1, 0.7, snoise(q * 8.0 + 3.0)) * uSpot;
  float fl = smoothstep(0.50, 0.95, snoise(q * 4.5 + vec3(0.0, uTime * 0.3, 0.0))) * smoothstep(thr - 0.30, thr, act) * belt * uSpot;
  dT += -umbra * 0.32 * uSpotDark - penum * 0.12 * uSpotDark * penTex + plage * uPlage * 0.09 + fac * 0.07 + fl * uPlage * 0.30;

  float T = uTemp * (1.0 + dT);
  // \u91CD\u529B\u660F\u6697\uFF08\u5FEB\u901F\u81EA\u8F6C\u661F\uFF1A\u8D64\u9053\u66F4\u6697\uFF09
  T *= pow(max(1.0 - uGrav * (1.0 - lat * lat), 0.15), 0.25);
  // \u4E34\u8FB9\u660F\u6697\uFF08T\u2074 \u5F8B \u2192 \u4E34\u8FB9\u540C\u65F6\u53D8\u6697\u53D8\u7EA2\uFF09
  float ld = 1.0 - uLimb * (1.0 - mu);
  float Tl = T * pow(ld, 0.25);
  float tr = T / uTemp;
  vec3 col = bb(Tl * uTint) * (tr * tr * tr * tr) * ld;

  // \u8272\u7403\u7F51\u7EDC\u4E0E\u8FB9\u7F18\u8F89\u5149
  float net = pow(1.0 - clamp(w0.x * 1.25, 0.0, 1.0), 3.0);
  col += bb(uTemp * uTint) * uRim * (pow(1.0 - mu, 5.0) * (0.5 + 1.2 * net) + 0.10 * net * (1.0 - uSmooth));

  col *= uIntensity * uFlash;
  // uEdge > 0\uFF1A\u4E34\u8FB9\u900F\u660E\uFF08\u51B7\u661F / \u6052\u661F\u98CE\u7684\u6A21\u7CCA\u8FB9\u7F18\uFF09\uFF1BuEdge < 0\uFF1A\u7531\u4E2D\u5FC3\u5411\u5916\u53D8\u900F\u660E\uFF08\u81A8\u80C0\u58F3\u5C42\uFF09
  float alpha = 1.0;
  if (uEdge > 0.0) alpha = smoothstep(0.0, uEdge, mu);
  else if (uEdge < 0.0) alpha = mix(1.0, pow(1.0 - mu, 0.85), min(-uEdge, 1.0));
  alpha *= uFade;
  outColor = vec4(col * alpha, alpha);
}
`,J0=`
precision highp float;
in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uExtent;
out vec2 vLocal;
void main() {
  vLocal = position.xy;
  vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  c.xy += position.xy * uExtent;
  gl_Position = projectionMatrix * c;
}
`,j0=`
precision highp float;
in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uSize;
out vec2 vLocal;
void main() {
  vLocal = position.xy;
  vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  c.xy += position.xy * uSize;
  gl_Position = projectionMatrix * c;
}
`,Q0=`
${re}
${an}
uniform float uCore;
uniform float uStrength;
uniform float uTemp;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float d = length(vLocal);
  if (d > 1.0) discard;
  float x = d / max(uCore, 1e-3);
  float core = exp(-x * x * 1.8);
  float halo = 0.06 * pow(1.0 - d, 2.5);
  outColor = vec4(bb(uTemp) * (core + halo) * uStrength, 1.0);
}
`,tg=`
${re}
${an}
uniform sampler3D uNoise;
uniform float uStrength;
uniform float uExtent;
uniform float uRadius;
uniform float uStreamer;
uniform float uRimC;
uniform float uTime;
uniform float uTemp;
uniform float uHot;
uniform float uTint;
uniform vec2 uPole;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float b = length(vLocal) * uExtent;
  if (b < 0.985 * uRadius) discard;
  float r = max(b / uRadius, 1.0);
  vec2 dir = normalize(vLocal + 1e-5);
  float th = atan(dot(dir, vec2(-uPole.y, uPole.x)), dot(dir, uPole));
  float ct = cos(th);
  // \u566A\u58F0\u7EB9\u7406\u7684\u57FA\u9891\u662F 4~8 \u5468\u671F/\u5355\u4F4D\uFF0C\u5750\u6807\u534A\u5F84\u53D6 0.2~0.4 \u624D\u80FD\u5F97\u5230 10 \u6761\u5DE6\u53F3\u67D4\u548C\u7684\u5195\u6D41
  float n = texture(uNoise, vec3(dir * 0.40, r * 0.05 - uTime * 0.004)).r;
  float n2 = texture(uNoise, vec3(dir * 0.22, r * 0.08 + uTime * 0.006)).b;
  float n3 = texture(uNoise, vec3(dir * 0.90, r * 0.12 - uTime * 0.010)).b;
  float st = smoothstep(0.25, 0.80, n2);
  float fine = pow(1.0 - abs(2.0 * n3 - 1.0), 2.0);
  float streamer = 1.0 + uStreamer * (0.6 * pow(abs(ct), 3.0) * (0.5 + 1.0 * n) + 0.9 * (st - 0.5) + 0.22 * (fine - 0.4));
  float core = pow(r, -5.0);
  float halo = 0.016 * pow(r, -1.9);
  float fade = 1.0 - smoothstep(0.55, 1.0, b / uExtent);
  vec3 c0 = bb(uTemp * uTint);
  vec3 cHot = bb(uTemp * uTint * uHot);
  vec3 col = mix(cHot, c0, smoothstep(1.0, 1.7, r)) * (core * streamer + halo) * fade * uStrength;
  col += cHot * uRimC * exp(-(r - 1.0) * 26.0);
  outColor = vec4(col, 1.0);
}
`,eg=`
precision highp float;
in vec3 aDir;
in vec3 aOff;
in vec3 aNormal;
in vec2 aU;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uGrow;
uniform float uLean;
uniform vec3 uLeanDir;
out float vU;
out vec3 vN;
out vec3 vW;
void main() {
  vec3 pos = aDir * (1.0 + aU.y * uGrow) + aOff * (0.6 + 0.4 * uGrow) + uLeanDir * aU.y * uLean;
  vec4 w = modelMatrix * vec4(pos, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * aNormal);
  vU = aU.x;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,ng=`
${re}
${an}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uAlpha;
uniform float uTemp;
uniform float uSeed;
in float vU;
in vec3 vN;
in vec3 vW;
out vec4 outColor;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float f = abs(dot(normalize(vN), V));
  float prof = pow(f, 1.6);
  float flow = 0.6 + 0.4 * sin(vU * 26.0 - uTime * 2.2 + uSeed * 40.0) * sin(vU * 9.0 + uSeed * 11.0);
  float knots = texture(uNoise, vec3(vU * 3.0 - uTime * 0.08, uSeed * 7.0, 0.3)).r;
  float ends = smoothstep(0.0, 0.08, vU) * smoothstep(1.0, 0.92, vU);
  vec3 col = bb(uTemp) * (0.3 + 1.5 * knots) * flow;
  outColor = vec4(col * prof * ends * uAlpha, 1.0);
}
`,ig=`
precision highp float;
in vec4 aSeed;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uTime;
uniform float uSpeed;
uniform float uRange;
uniform float uSize;
uniform float uDensity;
uniform float uPixelScale;
uniform float uTurb;
out float vAlpha;
out float vSeed;
void main() {
  vec3 dir = normalize(aSeed.xyz);
  float life = fract(uTime * uSpeed * (0.6 + 0.8 * aSeed.w) + aSeed.w * 7.0);
  float r = 1.03 + uRange * pow(life, 0.85);
  vec3 t1 = normalize(cross(dir, vec3(0.0, 1.0, 0.01)));
  vec3 t2 = cross(dir, t1);
  float ph = aSeed.w * 60.0 + uTime * 0.6;
  vec3 wob = (t1 * sin(ph + life * 6.0) + t2 * cos(ph * 1.3 + life * 5.0)) * uTurb * life;
  vec3 pos = dir * r + wob;
  vec4 mv = viewMatrix * modelMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uSize * (0.5 + aSeed.w) * uPixelScale / max(-mv.z, 0.01), 1.0, 24.0);
  float rank = fract(aSeed.w * 91.7);
  float vis = smoothstep(rank - 0.05, rank + 0.05, uDensity);
  vAlpha = vis * smoothstep(0.0, 0.08, life) * pow(1.0 - life, 1.6) / (r * r);
  vSeed = aSeed.w;
}
`,sg=`
${re}
uniform vec3 uColor;
uniform float uIntensity;
in float vAlpha;
in float vSeed;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c) * 4.0;
  float a = exp(-d * 4.5) * (1.0 - smoothstep(0.7, 1.0, d));
  outColor = vec4(uColor * (uIntensity * a * vAlpha * (0.6 + 0.8 * vSeed)), 1.0);
}
`,rg=`
precision highp float;
in vec3 position;
in vec3 normal;
in float aT;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vN;
out vec3 vW;
out float vT;
out vec3 vO;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vT = aT;
  vO = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,og=`
${re}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uIntensity;
in vec3 vN;
in vec3 vW;
in float vT;
in vec3 vO;
out vec4 outColor;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float f = abs(dot(normalize(vN), V));
  float prof = pow(clamp(f, 0.0, 1.0), 2.2);
  float fall = smoothstep(0.0, 0.06, vT) * pow(max(1.0 - vT, 0.0), 1.5);
  float ang = atan(vO.x, vO.z);
  float knot = texture(uNoise, vec3(cos(ang) * 0.30, sin(ang) * 0.30, vT * 1.6 - uTime * 0.9)).r;
  float fine = texture(uNoise, vec3(cos(ang) * 0.9, sin(ang) * 0.9, vT * 4.0 - uTime * 2.2)).b;
  vec3 col = mix(vec3(1.0, 0.50, 0.36), vec3(0.62, 0.56, 1.0), smoothstep(0.10, 0.7, vT));
  outColor = vec4(col * (prof * fall * (0.10 + 1.2 * knot * knot + 0.35 * fine) * uIntensity), 1.0);
}
`;function ag(){let e=[],n=[],s=[],r=[];for(let l of[1,-1]){let a=e.length/3;for(let c=0;c<=18;c++){let h=c/18,u=l*(1.05+6*h),d=.085+.52*Math.pow(h,1.05);for(let p=0;p<=28;p++){let v=p/28*je;e.push(Math.cos(v)*d,u,Math.sin(v)*d),n.push(Math.cos(v),0,Math.sin(v)),s.push(h)}}for(let c=0;c<18;c++)for(let h=0;h<28;h++){let u=a+c*29+h,d=u+1,p=u+29,v=p+1;r.push(u,p,d,d,p,v)}}let o=new ce;return o.setAttribute("position",new Gt(new Float32Array(e),3)),o.setAttribute("normal",new Gt(new Float32Array(n),3)),o.setAttribute("aT",new Gt(new Float32Array(s),1)),o.setIndex(r),o}var Zs={transparent:!0,blending:pn,blendEquation:we,blendSrc:Oe,blendDst:Oe,depthWrite:!1};function lg(i,t){let s=(.08+.5*i())*(i()<.5?-1:1),r=i()*je,o=new U(Math.cos(s)*Math.cos(r),Math.sin(s),Math.cos(s)*Math.sin(r)),l=new U(i()-.5,i()-.5,i()-.5).cross(o).normalize(),a=.09+.16*i(),c=o.clone().addScaledVector(l,-a).normalize(),h=o.clone().addScaledVector(l,a).normalize(),u=c.angleTo(h),d=Math.sin(u),p=.012+.016*i(),v=41,g=new Float32Array(v*7*3),m=new Float32Array(v*7*3),f=new Float32Array(v*7*3),_=new Float32Array(v*7*2),M=new U,b=new U,C=new U,A=new U,P=(R,D)=>{let z=Math.sin((1-R)*u)/d,H=Math.sin(R*u)/d;return D.set(c.x*z+h.x*H,c.y*z+h.y*H,c.z*z+h.z*H).normalize()},N=R=>Math.pow(Math.sin(Math.PI*R),.85)*t;for(let R=0;R<v;R++){let D=R/40;P(D,M),P(Math.min(1,D+.01),b).sub(P(Math.max(0,D-.01),C)).normalize(),C.crossVectors(b,M).normalize(),A.crossVectors(b,C).normalize();let z=p*(.3+.7*Math.sin(Math.PI*D));for(let H=0;H<7;H++){let G=H/7*je,q=Math.cos(G)*C.x+Math.sin(G)*A.x,Q=Math.cos(G)*C.y+Math.sin(G)*A.y,Y=Math.cos(G)*C.z+Math.sin(G)*A.z,tt=(R*7+H)*3;g[tt]=M.x,g[tt+1]=M.y,g[tt+2]=M.z,m[tt]=q*z,m[tt+1]=Q*z,m[tt+2]=Y*z,f[tt]=q,f[tt+1]=Q,f[tt+2]=Y,_[(R*7+H)*2]=D,_[(R*7+H)*2+1]=N(D)}}let E=[];for(let R=0;R<40;R++)for(let D=0;D<7;D++){let z=R*7+D,H=R*7+(D+1)%7,G=(R+1)*7+D,q=(R+1)*7+(D+1)%7;E.push(z,G,H,H,G,q)}let S=new ce;return S.setAttribute("aDir",new Gt(g,3)),S.setAttribute("aOff",new Gt(m,3)),S.setAttribute("aNormal",new Gt(f,3)),S.setAttribute("aU",new Gt(_,2)),S.setIndex(E),{geometry:S,leanDir:l.clone().cross(o).normalize()}}var Ko=class{constructor({bbTex:t,noiseTex:e,particles:n=1}){this.group=new Ue,this.rnd=Xn(20240607);let s=h=>({value:h});this.surfaceU={uBB:s(t),uTime:s(0),uPhase:s(0),uTemp:s(5772),uIntensity:s(1),uCell:s(22),uConv:s(.09),uBoil:s(.5),uSpot:s(.3),uSpotDark:s(1),uPlage:s(1),uLimb:s(.6),uRim:s(.3),uEdge:s(0),uGrav:s(0),uFlash:s(1),uSmooth:s(0),uTurb:s(0),uSoft:s(.2),uTint:s(.92),uFade:s(1)},this.mesh=new Zt(new Vn(1,160,112),ne({vertex:Z0,fragment:K0,uniforms:this.surfaceU,defines:{STAR_DETAIL:1},transparent:!0,blending:pn,blendEquation:we,blendSrc:Oe,blendDst:Xi,depthWrite:!0,depthTest:!0})),this.mesh.renderOrder=0,this.mesh.frustumCulled=!1,this.group.add(this.mesh),this.coronaU={uBB:s(t),uNoise:s(e),uStrength:s(.3),uExtent:s(4.5),uRadius:s(1),uStreamer:s(.6),uRimC:s(.4),uTime:s(0),uTemp:s(5772),uHot:s(1.22),uTint:s(.92),uPole:s(new Yt(0,1))},this.corona=new Zt(new Ke(2,2),ne({vertex:J0,fragment:tg,uniforms:this.coronaU,...Zs,depthTest:!1})),this.corona.renderOrder=3,this.corona.frustumCulled=!1,this.group.add(this.corona),this.glowU={uBB:s(t),uSize:s(1),uCore:s(.2),uStrength:s(0),uTemp:s(5772)},this.glow=new Zt(new Ke(2,2),ne({vertex:j0,fragment:Q0,uniforms:this.glowU,...Zs,depthTest:!1})),this.glow.renderOrder=3,this.glow.frustumCulled=!1,this.glow.visible=!1,this.group.add(this.glow),this.promGroup=new Ue,this.group.add(this.promGroup),this.proms=[];let r=12;for(let h=0;h<r;h++){let u=Xn(1e3+h*77),{geometry:d,leanDir:p}=lg(u,.1+.26*u()),v={uBB:s(t),uNoise:s(e),uTime:s(0),uAlpha:s(0),uTemp:s(9e3),uSeed:s(u()),uGrow:s(0),uLean:s(0),uLeanDir:s(p)},g=new Zt(d,ne({vertex:eg,fragment:ng,uniforms:v,...Zs,depthTest:!0}));g.renderOrder=2,g.frustumCulled=!1,g.visible=!1,this.promGroup.add(g),this.proms.push({mesh:g,uniforms:v,alive:!1,age:0,life:10,wait:u()*6,erupt:!1,maxH:1})}this.jetU={uNoise:s(e),uTime:s(0),uIntensity:s(0)},this.jets=new Zt(ag(),ne({vertex:rg,fragment:og,uniforms:this.jetU,...Zs,side:Ee,depthTest:!0})),this.jets.renderOrder=3,this.jets.frustumCulled=!1,this.jets.visible=!1,this.group.add(this.jets);let o=Math.round(9e3*n),l=new Float32Array(o*4),a=Xn(555);for(let h=0;h<o;h++){let u=a()*2-1,d=a()*je,p=Math.sqrt(1-u*u);l[h*4]=p*Math.cos(d),l[h*4+1]=u,l[h*4+2]=p*Math.sin(d),l[h*4+3]=a()}let c=new ce;c.setAttribute("position",new Gt(new Float32Array(o*3),3)),c.setAttribute("aSeed",new Gt(l,4)),this.windU={uTime:s(0),uSpeed:s(.2),uRange:s(3),uSize:s(.05),uDensity:s(.2),uPixelScale:s(1e3),uTurb:s(.05),uColor:s(new U(1,1,1)),uIntensity:s(.5)},this.wind=new gi(c,ne({vertex:ig,fragment:sg,uniforms:this.windU,...Zs,depthTest:!0})),this.wind.renderOrder=4,this.wind.frustumCulled=!1,this.group.add(this.wind),this.phase=0,this.pulse=0,this._pole=new U}setDetail(t){this.mesh.material.defines.STAR_DETAIL!==t&&(this.mesh.material.defines.STAR_DETAIL=t,this.mesh.material.needsUpdate=!0)}update(t,e,n,s,r){let o=this.surfaceU,l=this.group;if(l.visible=n.visible,!n.visible)return;this.phase+=t*n.rotSpeed;let a=n.pulsAmp>0?1+n.pulsAmp*Math.sin(e*n.pulsRate):1,c=n.radius*a;l.scale.set(c,c*(1-n.oblate),c),o.uTime.value=e,o.uPhase.value=this.phase,o.uTemp.value=n.temp,o.uIntensity.value=n.intensity,o.uCell.value=n.cell,o.uConv.value=n.conv,o.uBoil.value=n.boil,o.uSpot.value=n.spot,o.uSpotDark.value=n.spotDark,o.uPlage.value=n.plage,o.uLimb.value=n.limb,o.uRim.value=n.rim,o.uEdge.value=n.edge,o.uGrav.value=n.grav,o.uFlash.value=n.flash,o.uSmooth.value=n.smooth,o.uTurb.value=n.turb,o.uSoft.value=n.soft,o.uFade.value=n.fade;let h=this.coronaU;h.uStrength.value=n.corona.strength,h.uExtent.value=n.corona.extent*c,h.uRadius.value=c,h.uStreamer.value=n.corona.streamer,h.uRimC.value=n.corona.rim,h.uTime.value=e,h.uTemp.value=n.temp,h.uHot.value=n.corona.hot,h.uTint.value=n.tint,this.corona.visible=n.corona.strength>.001,this._pole.set(0,1,0).applyMatrix4(s.matrixWorldInverse);let u=Math.hypot(this._pole.x,this._pole.y);u>1e-4?h.uPole.value.set(this._pole.x/u,this._pole.y/u):h.uPole.value.set(0,1);let d=s.position.length()/Math.max(r,1),p=c/d,v=ft(6,2,p)*Math.min(n.pointGlow||0,400);if(this.glow.visible=v>.002,this.glow.visible){let M=Math.max(c*3,9*d);this.glowU.uSize.value=M,this.glowU.uCore.value=Math.min(Math.max(c/M,.16),.5),this.glowU.uStrength.value=v,this.glowU.uTemp.value=n.temp}this.jets.visible=n.jet>.002,this.jetU.uTime.value=e,this.jetU.uIntensity.value=n.jet*.55;let g=n.prom.activity,m=Math.round(g*this.proms.length),f=0;for(let M of this.proms)M.alive&&f++;for(let M of this.proms){if(!M.alive){M.wait-=t,M.wait<=0&&f<m?(M.alive=!0,M.age=0,M.life=7+this.rnd()*12,M.erupt=this.rnd()<.22*g,M.maxH=(.5+.5*this.rnd())*(.6+.9*g),M.mesh.rotation.y=this.rnd()*je,M.mesh.rotation.x=(this.rnd()-.5)*.9,M.mesh.visible=!0,f++):M.mesh.visible=!1;continue}M.age+=t;let b=M.age/M.life;if(b>=1){M.alive=!1,M.wait=.5+this.rnd()*5,M.mesh.visible=!1;continue}let C=Xs(Math.min(1,b/.22))*(1-ft(.72,1,b))*M.maxH;M.uniforms.uGrow.value=C*n.prom.height,M.uniforms.uLean.value=M.erupt?b*b*3.2:0,M.uniforms.uAlpha.value=n.prom.alpha*ft(0,.08,b)*(1-ft(.8,1,b)),M.uniforms.uTime.value=e,M.uniforms.uTemp.value=n.prom.temp}this.promGroup.rotation.y=this.phase*.9;let _=this.windU;_.uTime.value=e,_.uSpeed.value=n.wind.speed,_.uRange.value=n.wind.range,_.uSize.value=n.wind.size*c,_.uDensity.value=le(n.wind.density,0,1),_.uPixelScale.value=r,_.uTurb.value=n.wind.turb,_.uColor.value.set(n.wind.color[0],n.wind.color[1],n.wind.color[2]),_.uIntensity.value=n.wind.intensity,this.wind.visible=n.wind.density>.002}};var cg=`
${re}
${gn}
${Ti}
${Al}
uniform sampler3D uNoise;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uFrame;
uniform float uRadius;
uniform float uCore;
uniform float uCollapse;
uniform float uClear;
uniform float uDisk;
uniform float uOpacity;
uniform float uExt;
uniform vec3 uStarColor;
uniform float uStarLum;
uniform float uAmbient;
uniform float uIR;
uniform float uStarR;
uniform float uDiskIn;
uniform float uDiskOut;
uniform float uSeed;
uniform vec3 uKeyDir;
uniform vec3 uKeyColor;
in vec2 vUv;
out vec4 outColor;

#define TEX(c) textureLod(uNoise, (c), 0.0)

float cloudField(vec3 p, bool cheap, out vec3 emis) {
  emis = vec3(0.0);
  float r = length(p);
  float re = length(p * vec3(1.0, 1.30, 1.0));   // \u5305\u5C42\u7565\u6241\uFF08\u81EA\u8F6C\u8F74\u4E3A y\uFF09
  if (re > uRadius * 1.6 || r < 1e-3) return 0.0;
  float rc = re / uCore;

  // \u5185\u533A\u65CB\u8F6C\u66F4\u5FEB\uFF08\u8F83\u5DEE\u81EA\u8F6C\uFF09\uFF0C\u5E76\u968F\u574D\u7F29\u6574\u4F53\u6536\u7F29
  float sw = uTime * 0.010 / (0.30 + rc * 0.55);
  float cs = cos(sw), sn = sin(sw);
  vec3 q = vec3(cs * p.x - sn * p.z, p.y, sn * p.x + cs * p.z);
  q *= mix(1.0, 2.0, uCollapse);

  float n0 = TEX(q * 0.030 + uSeed).r;        // \u4E91\u4F53\u5927\u5C3A\u5EA6
  float n1 = TEX(q * 0.085 + 0.31 + uSeed).r; // \u7EA4\u7EF4
  float n2 = TEX(q * 0.240 + 0.57 + uSeed).b; // \u7EC6\u4E1D
  if (!cheap) {
    vec3 warp = TEX(q * 0.045 + uSeed).rgb - 0.5;
    n1 = TEX(q * 0.085 + warp * 0.22 + 0.31 + uSeed).r;
    n2 = TEX(q * 0.240 + warp * 0.30 + 0.57 + uSeed).b;
  }
  // \u4E1D\u72B6\u7ED3\u6784\uFF1A\u566A\u58F0\u7B49\u503C\u9762\u7684\u8584\u5C42\uFF08\u5E26\u901A\uFF09\uFF0C\u4E24\u5C42\u4E0D\u540C\u5C3A\u5EA6\u76F8\u4E58\uFF1B\u4E91\u4F53\u7ED9\u51FA\u5927\u5C3A\u5EA6\u6210\u56E2\u6027
  float r1 = pow(1.0 - abs(2.0 * n1 - 1.0), 4.0);
  float r2 = pow(1.0 - abs(2.0 * n2 - 1.0), 3.0);
  // \u5305\u5C42\u534A\u5F84\u968F\u4F4E\u9891\u566A\u58F0\u5728 0.45~1.45 \u500D\u4E4B\u95F4\u8D77\u4F0F \u2192 \u4E0D\u89C4\u5219\u4E91\u56E2\uFF0C\u800C\u4E0D\u662F\u4E00\u4E2A\u7403
  float x = re / (uRadius * (0.45 + 1.00 * n0));
  float env = pow(max(1.0 - x * x, 0.0), 1.6);
  float body = smoothstep(0.30, 0.74, n0 + (n1 - 0.5) * 0.9);
  float tex = body * (0.03 + 2.7 * r1 + 1.3 * r2 * (0.3 + 0.7 * r1));
  float prof = pow(1.0 + rc * rc, -0.45);
  env *= prof * tex;
  if (!cheap) {
    float n3 = TEX(q * 0.62 + 0.71).g;
    float r3 = pow(1.0 - abs(2.0 * n3 - 1.0), 2.0);
    env *= 0.45 + 1.1 * r3;
    float ang = atan(p.z, p.x);
    float arms = 0.5 + 0.5 * sin(2.0 * ang + 3.2 * log(r + 0.3) - uTime * 0.12);
    env *= mix(1.0, 0.40 + 1.1 * arms, uCollapse * smoothstep(3.0, 0.5, rc));
  }
  // \u53CC\u6781\u5916\u6D41\u7A7A\u8154\uFF08\u6C99\u6F0F\u5F62\uFF09
  float ct = p.y / r;
  float ctWall = mix(0.985, 0.42, uClear * (0.35 + 0.65 * exp(-rc * 0.55)));
  float cav = smoothstep(ctWall - 0.14, ctWall + 0.14, abs(ct));
  env *= 1.0 - cav * smoothstep(0.0, 0.25, uClear);
  env *= 1.0 - 0.92 * uClear * smoothstep(0.3, 1.0, uClear);

  // \u5438\u79EF\u76D8\uFF08\u5F20\u89D2\u968F\u534A\u5F84\u589E\u5927\uFF09
  float disk = 0.0;
  if (uDisk > 0.001) {
    float h = uDiskIn * 0.10 * pow(r / uDiskIn, 1.22);
    float dp = exp(-(p.y * p.y) / (h * h)) * smoothstep(uDiskIn, uDiskIn * 1.3, r) * (1.0 - smoothstep(uDiskOut * 0.5, uDiskOut, r));
    float sp = 0.5 + 0.5 * sin(2.0 * atan(p.z, p.x) + 4.2 * log(r) - uTime * 0.45);
    disk = uDisk * dp * (0.35 + 0.9 * sp) * (0.5 + n2) * 2.4;
  }
  emis += vec3(1.0, 0.42, 0.16) * (uIR * (env + disk) * exp(-rc * 0.9) * 0.6);
  return (env + disk) * uOpacity;
}

vec3 lighting(vec3 p, vec3 rd, float r) {
  vec3 e;
  vec3 L = vec3(0.42, 0.54, 0.86) * uAmbient;
  // \u5916\u90E8\u4E3B\u5149\uFF08\u90BB\u8FD1\u4EAE\u661F\u7684\u53CD\u5C04\u5149\uFF09\uFF1A\u6CBF\u5149\u65B9\u5411\u56DB\u6B21\u91C7\u6837\u6C42\u81EA\u906E\u6321
  if (uKeyColor.r + uKeyColor.g + uKeyColor.b > 0.002) {
    float o1 = cloudField(p + uKeyDir * 1.2, true, e);
    float o2 = cloudField(p + uKeyDir * 3.5, true, e);
    float o3 = cloudField(p + uKeyDir * 7.0, true, e);
    float o4 = cloudField(p + uKeyDir * 12.0, true, e);
    // \u81EA\u906E\u6321\u7528\u56FA\u5B9A\u6D88\u5149\u7CFB\u6570\uFF1A\u4E91\u8D8A\u7A00\u8584\u4E5F\u8981\u6709\u660E\u6697\u9762\uFF0C\u5426\u5219\u4F1A\u53D8\u6210\u4E00\u5F20\u5E73\u94FA\u7684\u96FE
    float key = exp(-(o1 * 1.2 + o2 * 2.3 + o3 * 3.5 + o4 * 5.0) * 0.60);
    float cosK = dot(rd, uKeyDir);
    float hgK = min(0.75 / pow(1.25 - cosK, 1.5), 1.9);
    L += uKeyColor * (key * (0.30 + 0.70 * hgK));
  }
  // \u5185\u90E8\u5149\u6E90\uFF08\u539F\u6052\u661F\uFF09\uFF1A\u5F84\u5411\u8870\u51CF + \u81EA\u906E\u6321 + \u524D\u5411\u6563\u5C04
  if (uStarLum > 0.002) {
    float od = cloudField(p * 0.62, true, e) + cloudField(p * 0.28, true, e);
    float tau = od * r * 0.36 * uExt;
    float atten = exp(-tau) / (0.6 + r * r * 0.9);
    vec3 toStar = -p / max(r, 1e-3);
    float cosT = dot(rd, toStar);
    float hg = 0.6975 / pow(1.3025 - 1.1 * cosT, 1.5);
    L += uStarColor * (uStarLum * atten * (0.45 + hg));
  }
  return L;
}

void main() {
  vec3 ro = uCamPos;
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  vec2 bs = raySphere(ro, rd, vec3(0.0), uRadius * 1.5);
  if (bs.x > bs.y) { outColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  float t0 = max(bs.x, 0.0), t1 = bs.y;
  vec2 hs = raySphere(ro, rd, vec3(0.0), uStarR);
  if (hs.x > 0.0 && hs.x < t1) t1 = hs.x;
  float dt = (t1 - t0) / float(STEPS);
  float jit = ign(gl_FragCoord.xy + uFrame * vec2(47.0, 17.0));
  float t = t0 + dt * jit;
  vec3 S = vec3(0.0);
  float T = 1.0;
  for (int i = 0; i < STEPS; i++) {
    vec3 p = ro + rd * t;
    vec3 emis;
    float rho = cloudField(p, false, emis);
    if (rho > 1e-4) {
      vec3 L = lighting(p, rd, length(p));
      float a = 1.0 - exp(-rho * uExt * dt);
      // \u81F4\u5BC6\u56E2\u5757\u7684\u6563\u5C04\u53CD\u7167\u7387\u66F4\u4F4E\uFF08\u591A\u6B21\u6563\u5C04 + \u5C18\u57C3\u5438\u6536\uFF09\u2192 \u4EAE\u4E91\u4E2D\u5939\u7740\u6697\u5E26\uFF0C\u800C\u4E0D\u662F\u4E00\u56E2\u5747\u5300\u7684\u68C9\u7D6E
      float alb = mix(1.0, 0.26, smoothstep(0.30, 1.15, rho));
      S += T * (a * L * alb + emis * dt);
      T *= 1.0 - a;
      if (T < 0.012) { T = 0.0; break; }
    }
    t += dt;
  }
  outColor = vec4(S, T);
}
`,hg=`
${re}
${gn}
${Ti}
${Al}
uniform sampler3D uNoise;
uniform vec3 uCamPos;
uniform float uTime;
uniform float uFrame;
uniform float uShellR;
uniform float uThick;
uniform float uBipolar;
uniform float uFil;
uniform float uClump;
uniform float uIon;
uniform float uBright;
uniform float uExtN;
uniform float uRays;
uniform float uOpacityN;
uniform float uDrift;
uniform float uBound;
uniform float uInnerR;
uniform float uFill;
uniform float uStarR;
uniform vec3 uColIn;
uniform vec3 uColOut;
in vec2 vUv;
out vec4 outColor;

vec3 gRd;

float nebField(vec3 p, out vec3 emis) {
  emis = vec3(0.0);
  float r0 = length(p);
  if (r0 > uBound || r0 < 1e-3) return 0.0;
  vec3 n = p / r0;
  float ct = n.y;
  float shape = 1.0 + uBipolar * ct * ct;
  vec3 dr = vec3(0.0, uTime * 0.004, uTime * 0.003) * uDrift;
  // \u65B9\u5411\u566A\u58F0\uFF1A\u6CBF\u5F84\u5411\u51E0\u4E4E\u4E0D\u53D8 \u2192 \u7EA4\u7EF4\u5728\u89C6\u7EBF\u65B9\u5411\u4E0A\u4FDD\u6301\u8FDE\u8D2F\uFF08\u4E0D\u4F1A\u88AB\u79EF\u5206\u62B9\u5E73\uFF09
  vec3 dq = n + vec3(0.0, 0.0, r0 / uShellR * 0.80);
  float n1 = textureLod(uNoise, dq * 0.55 + dr, 0.0).r;
  float n2 = textureLod(uNoise, dq * 1.35 + 0.31 + dr * 1.5, 0.0).b;
  float n3 = textureLod(uNoise, dq * 2.90 + 0.63 + dr * 2.2, 0.0).g;
  float n4 = textureLod(uNoise, dq * 6.10 + 0.11 + dr * 3.0, 0.0).b;
  // \u58F3\u5C42\u534A\u5F84\u968F\u5927\u5C3A\u5EA6\u566A\u58F0\u8D77\u4F0F \u2192 \u4E0D\u89C4\u5219\u7684\u5916\u8F6E\u5ED3
  float r = r0 / (uShellR * shape * (0.95 + 0.10 * n1));
  // \u8584\u58F3\uFF1A\u5916\u7F18\u9510\u5229\u3001\u5185\u7F18\u5E73\u7F13 \u2192 \u6295\u5F71\u540E\u4E34\u8FB9\u589E\u4EAE\u6210\u73AF\uFF1B\u5916\u7F18\u4F4D\u7F6E\u518D\u88AB\u7EC6\u4E1D\u6270\u52A8
  float x = (r - 1.0 + (n2 - 0.5) * 0.045 + (n4 - 0.5) * 0.02) / uThick;
  x *= x > 0.0 ? 1.6 : 1.0;
  float shell = exp(-x * x);
  float xh = (r - 0.93) / (uThick * 2.2);
  float halo = 0.10 * exp(-xh * xh) * (1.0 - smoothstep(0.96, 1.02, r));
  // \u7EA4\u7EF4\uFF1A\u4E24\u5C42\u810A\u72B6\u566A\u58F0\u76F8\u4E58\uFF1B\u56E2\u5757\uFF1A\u7EC6\u80DE\u566A\u58F0\u7684\u81F4\u5BC6\u533A
  float ridge = pow(1.0 - abs(2.0 * n2 - 1.0), 6.0);
  float ridge2 = pow(1.0 - abs(2.0 * n4 - 1.0), 4.0);
  float fil = mix(1.0, 0.22 + 2.4 * ridge * (0.35 + 1.5 * ridge2), uFil);
  float clump = mix(1.0, 0.20 + 2.0 * smoothstep(0.35, 0.9, n3), uClump);
  float rays = pow(textureLod(uNoise, n * 0.85 + vec3(r * 0.04, 0.0, 0.0), 0.0).r, 2.5);
  float dShell = (shell + halo) * fil * clump * (0.45 + 0.9 * n1) * mix(1.0, 0.35 + 1.5 * rays, uRays);
  // \u7A7A\u8154\u5185\u7684\u5F25\u6563\u586B\u5145\uFF1A\u5927\u5C3A\u5EA6\u4E09\u7EF4\u7ED3\u6784
  float dFill = 0.0;
  if (uFill > 0.001 && r < 0.98) {
    vec3 q = p / uShellR;
    vec3 w1 = textureLod(uNoise, q * 0.31 + vec3(0.21, uTime * 0.002, 0.13), 0.0).rgb;
    vec3 pf = textureLod(uNoise, q * 0.80 + (w1 - 0.5) * 0.35 + vec3(0.21, uTime * 0.002, 0.13), 0.0).rgb;
    float pfil = pow(1.0 - abs(2.0 * pf.b - 1.0), 3.0);
    float prof = 0.30 + 0.70 * smoothstep(0.10, 0.92, r);   // \u4E2D\u5FC3\u7A7A\u8154\u66F4\u6697 \u2192 \u6295\u5F71\u5448\u73AF\u72B6
    dFill = uFill * (1.0 - smoothstep(0.45, 0.98, r)) * (0.22 + 1.5 * pfil) * (0.35 + 0.9 * pf.r) * prof;
  }
  float d = dShell + dFill;
  if (d < 1e-4) return 0.0;
  // \u7535\u79BB\u5206\u5C42\uFF1A\u6B63\u5BF9\u89C6\u7EBF\u5904\u770B\u5230\u5185\u5C42\u7684\u9AD8\u7535\u79BB\u53D1\u5C04\uFF08O III\uFF09\uFF0C\u4E34\u8FB9\u5904\u89C6\u7EBF\u7A7F\u8FC7\u5916\u5C42\u4F4E\u7535\u79BB\u533A\uFF08H\u03B1 / N II\uFF09
  float mu = abs(dot(n, gRd));
  float ion = clamp(uIon * 1.5 - (r - 0.72) * 1.6 + (n1 - 0.5) * 0.5 - 1.1 * (1.0 - mu) * (1.0 - mu), 0.0, 1.0);
  emis = (mix(uColOut, uColIn, ion) * dShell + uColIn * dFill) / d * uBright;
  return d * uOpacityN;
}

void march(vec3 ro, vec3 rd, float ta, float tb, int n, float jit, inout vec3 S, inout float T) {
  if (tb <= ta || n <= 0) return;
  float dt = (tb - ta) / float(n);
  float t = ta + dt * jit;
  for (int i = 0; i < STEPS; i++) {
    if (i >= n) break;
    vec3 p = ro + rd * t;
    vec3 emis;
    float d = nebField(p, emis);
    if (d > 1e-4) {
      float a = 1.0 - exp(-d * uExtN * dt);
      S += T * a * emis;
      T *= 1.0 - a;
      if (T < 0.012) { T = 0.0; break; }
    }
    t += dt;
  }
}

void main() {
  vec3 ro = uCamPos;
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  gRd = rd;
  vec2 bo = raySphere(ro, rd, vec3(0.0), uBound);
  if (bo.x > bo.y) { outColor = vec4(0.0, 0.0, 0.0, 1.0); return; }
  float t0 = max(bo.x, 0.0), t1 = bo.y;
  vec2 hs = raySphere(ro, rd, vec3(0.0), uStarR);
  bool hitStar = hs.x > 0.0 && hs.x < t1;
  float tEnd = hitStar ? hs.x : t1;
  float jit = ign(gl_FragCoord.xy + uFrame * vec2(47.0, 17.0));
  vec3 S = vec3(0.0);
  float T = 1.0;
  // \u8584\u58F3\uFF1A\u58F3\u5C42\u6BB5\u6B65\u957F\u5C0F\u3001\u7A7A\u8154\u6BB5\u6B65\u957F\u5927\uFF0C\u907F\u514D\u5927\u534A\u5F84\u8584\u58F3\u88AB\u7A00\u758F\u91C7\u6837
  vec2 bi = raySphere(ro, rd, vec3(0.0), uInnerR);
  if (uInnerR > 0.0 && bi.x < bi.y && bi.x > 0.0 && bi.x < tEnd) {
    int ns = STEPS * 2 / 5;
    march(ro, rd, t0, bi.x, ns, jit, S, T);
    march(ro, rd, bi.x, min(bi.y, tEnd), STEPS - 2 * ns, jit, S, T);
    if (bi.y < tEnd) march(ro, rd, bi.y, tEnd, ns, jit, S, T);
  } else {
    march(ro, rd, t0, tEnd, STEPS, jit, S, T);
  }
  outColor = vec4(S, T);
}
`,Jo=class{constructor({noiseTex:t,camUniforms:e}){let n=r=>({value:r});this.mode="cloud",this.active=!1,this.frame=0,this.cloudU={...e,uNoise:n(t),uTime:n(0),uFrame:n(0),uRadius:n(20),uCore:n(4),uCollapse:n(0),uClear:n(0),uDisk:n(0),uOpacity:n(1),uExt:n(.5),uStarColor:n(new U(1,.7,.5)),uStarLum:n(0),uAmbient:n(.3),uIR:n(.3),uStarR:n(0),uDiskIn:n(2),uDiskOut:n(6),uSeed:n(.17),uKeyDir:n(new U(-.85,.45,-.35).normalize()),uKeyColor:n(new U(0,0,0))},this.nebU={...e,uNoise:n(t),uTime:n(0),uFrame:n(0),uShellR:n(5),uThick:n(.25),uBipolar:n(.3),uFil:n(.6),uClump:n(.5),uIon:n(1),uBright:n(1),uExtN:n(.3),uRays:n(.5),uOpacityN:n(1),uDrift:n(1),uBound:n(15),uInnerR:n(0),uFill:n(0),uStarR:n(0),uColIn:n(new U(.15,.85,.8)),uColOut:n(new U(1,.22,.25))};let s={STEPS:56};this.cloudMat=ne({vertex:on,fragment:cg,uniforms:this.cloudU,defines:{...s},depthTest:!1,depthWrite:!1}),this.nebMat=ne({vertex:on,fragment:hg,uniforms:this.nebU,defines:{...s},depthTest:!1,depthWrite:!1}),this.mesh=new Zt($s(),this.cloudMat),this.mesh.frustumCulled=!1,this.cam=new Hn}setSteps(t){for(let e of[this.cloudMat,this.nebMat])e.defines.STEPS!==t&&(e.defines.STEPS=t,e.needsUpdate=!0)}setMode(t){this.mode=t}update(t,e){this.frame=(this.frame+1)%64;let n=this.cloudU,s=this.nebU;n.uTime.value=t,n.uFrame.value=this.frame,s.uTime.value=t,s.uFrame.value=this.frame;let r=e.cloud;if(this.active=e.volumeActive,this.mode=e.volumeMode,this.mode==="cloud")n.uRadius.value=r.radius,n.uCore.value=r.core,n.uCollapse.value=r.collapse,n.uClear.value=r.clear,n.uDisk.value=r.disk,n.uKeyColor.value.set(r.key[0],r.key[1],r.key[2]),n.uOpacity.value=r.opacity,n.uExt.value=r.ext,n.uStarColor.value.set(r.starColor[0],r.starColor[1],r.starColor[2]),n.uStarLum.value=r.starLum,n.uAmbient.value=r.ambient,n.uIR.value=r.ir,n.uStarR.value=r.starR,n.uDiskIn.value=r.diskIn,n.uDiskOut.value=r.diskOut;else{let o=e.nebula;s.uShellR.value=o.shellR,s.uThick.value=o.thick,s.uBipolar.value=o.bipolar,s.uFil.value=o.fil,s.uClump.value=o.clump,s.uIon.value=o.ion,s.uBright.value=o.bright,s.uExtN.value=o.ext,s.uRays.value=o.rays,s.uOpacityN.value=o.opacity,s.uDrift.value=o.drift,s.uFill.value=o.fill,s.uBound.value=o.shellR*((1+o.bipolar)*1.08+.04),s.uInnerR.value=o.shellR*Math.min(.85,Math.max(.45,.93-2.6*o.thick)),s.uStarR.value=o.starR,s.uColIn.value.set(o.colIn[0],o.colIn[1],o.colIn[2]),s.uColOut.value.set(o.colOut[0],o.colOut[1],o.colOut[2])}}render(t,e){this.mesh.material=this.mode==="cloud"?this.cloudMat:this.nebMat,t.setRenderTarget(e),t.render(this.mesh,this.cam)}};var Ul={transparent:!0,blending:pn,blendEquation:we,blendSrc:Oe,blendDst:Oe,depthWrite:!1},ug=`
precision highp float;
in vec3 position;
in vec3 normal;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vObj;
out vec3 vN;
out vec3 vW;
void main() {
  vObj = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,dg=`
${re}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uBright;
uniform float uAge;
in vec3 vObj;
in vec3 vN;
in vec3 vW;
out vec4 outColor;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float f = clamp(1.0 - abs(dot(normalize(vN), V)), 0.0, 1.0);
  float limb = pow(f, 3.2);
  vec3 p = normalize(vObj);
  float n1 = texture(uNoise, p * 0.9 + vec3(0.0, uTime * 0.01, 0.0)).r;
  float n2 = texture(uNoise, p * 2.3 + vec3(uTime * 0.015, 0.3, 0.0)).b;
  float n3 = texture(uNoise, p * 5.5 + vec3(0.6, 0.0, uTime * 0.02)).g;
  float fil = pow(1.0 - abs(2.0 * n2 - 1.0), 2.5);
  float tex = (0.25 + 1.4 * fil) * (0.5 + 0.9 * n3) * (0.5 + n1);
  vec3 hot = vec3(0.75, 0.85, 1.0) * 2.2;
  vec3 warm = mix(vec3(1.0, 0.42, 0.26), vec3(0.30, 0.85, 0.75), smoothstep(0.55, 0.9, n1));
  vec3 col = mix(hot, warm, smoothstep(0.0, 0.55, uAge));
  outColor = vec4(col * (limb * tex * uBright * (0.25 + 0.75 * smoothstep(0.0, 0.1, uAge))), 1.0);
}
`,fg=`
precision highp float;
precision highp sampler3D;
in vec4 aSeed;
in vec4 aSeed2;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform sampler3D uNoise;
uniform float uTime;
uniform float uAge;
uniform float uRadius;
uniform float uSize;
uniform float uPixelScale;
out float vAlpha;
out float vHeat;
out float vSeed;
void main() {
  vec3 dir = normalize(aSeed.xyz);
  float sp = 0.30 + 0.70 * aSeed.w;
  float n = texture(uNoise, dir * 0.9 + 0.37).r;
  float n2 = texture(uNoise, dir * 2.4 + 0.11).g;
  sp *= 0.72 + 0.56 * n;
  float grow = 1.0 - exp(-uAge * 3.2);
  float r = uRadius * (0.06 + 0.94 * sp * grow) * (0.9 + 0.2 * n2);
  vec3 pos = dir * r;
  vec4 mv = viewMatrix * modelMatrix * vec4(pos, 1.0);
  gl_Position = projectionMatrix * mv;
  gl_PointSize = clamp(uSize * (0.4 + 1.6 * aSeed2.x) * uPixelScale / max(-mv.z, 0.01), 1.0, 48.0);
  vAlpha = smoothstep(0.0, 0.05, uAge) * (1.0 - smoothstep(0.7, 3.4, uAge)) * (0.35 + 0.65 * n2);
  vHeat = clamp(1.25 - uAge * (0.5 + 0.6 * aSeed2.y) - sp * 0.15, 0.0, 1.0);
  vSeed = aSeed2.z;
}
`,pg=`
${re}
${an}
uniform float uIntensity;
in float vAlpha;
in float vHeat;
in float vSeed;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = dot(c, c) * 4.0;
  float a = exp(-d * 4.0) * (1.0 - smoothstep(0.7, 1.0, d));
  float T = mix(2400.0 + 2600.0 * vSeed, 30000.0, clamp(vHeat, 0.0, 1.0) * clamp(vHeat, 0.0, 1.0));
  outColor = vec4(bb(T) * (a * vAlpha * uIntensity * (0.5 + 1.5 * vHeat)), 1.0);
}
`,mg=`
precision highp float;
in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uSize;
out vec2 vLocal;
void main() {
  vLocal = position.xy;
  vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  c.xy += position.xy * uSize;
  gl_Position = projectionMatrix * c;
}
`,gg=`
${re}
uniform float uFlash;
uniform vec3 uColor;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float r = length(vLocal);
  float g = exp(-r * r * 16.0) * 1.0 + exp(-r * 4.2) * 0.14;
  g *= 1.0 - smoothstep(0.75, 1.0, r);
  outColor = vec4(uColor * (g * uFlash), 1.0);
}
`,jo=class{constructor({noiseTex:t,bbTex:e,particles:n=1}){this.group=new Ue;let s=h=>({value:h});this.shockU={uNoise:s(t),uTime:s(0),uBright:s(0),uAge:s(0)},this.shock=new Zt(new Vn(1,96,64),ne({vertex:ug,fragment:dg,uniforms:this.shockU,...Ul,side:Ee,depthTest:!0})),this.shock.renderOrder=5,this.shock.frustumCulled=!1,this.group.add(this.shock);let r=Math.round(16e3*n),o=new Float32Array(r*4),l=new Float32Array(r*4),a=Xn(31337);for(let h=0;h<r;h++){let u=a()*2-1,d=a()*je,p=Math.sqrt(1-u*u);o[h*4]=p*Math.cos(d),o[h*4+1]=u,o[h*4+2]=p*Math.sin(d),o[h*4+3]=a(),l[h*4]=a(),l[h*4+1]=a(),l[h*4+2]=a(),l[h*4+3]=a()}let c=new ce;c.setAttribute("position",new Gt(new Float32Array(r*3),3)),c.setAttribute("aSeed",new Gt(o,4)),c.setAttribute("aSeed2",new Gt(l,4)),this.ejU={uBB:s(e),uNoise:s(t),uTime:s(0),uAge:s(0),uRadius:s(1),uSize:s(.02),uPixelScale:s(1e3),uIntensity:s(0)},this.ejecta=new gi(c,ne({vertex:fg,fragment:pg,uniforms:this.ejU,...Ul,depthTest:!0})),this.ejecta.renderOrder=6,this.ejecta.frustumCulled=!1,this.group.add(this.ejecta),this.flashU={uFlash:s(0),uSize:s(10),uColor:s(new U(.85,.92,1))},this.flash=new Zt(new Ke(2,2),ne({vertex:mg,fragment:gg,uniforms:this.flashU,...Ul,depthTest:!1})),this.flash.renderOrder=7,this.flash.frustumCulled=!1,this.group.add(this.flash)}update(t,e,n){let s=e.shock,r=e.ejecta;if(this.shock.visible=s.visible&&s.bright>.001,this.shock.visible&&(this.shock.scale.setScalar(s.radius),this.shockU.uTime.value=t,this.shockU.uBright.value=s.bright,this.shockU.uAge.value=r.age),this.ejecta.visible=r.visible&&r.intensity>.001,this.ejecta.visible){let o=this.ejU;o.uTime.value=t,o.uAge.value=r.age,o.uRadius.value=r.radius,o.uSize.value=r.radius*.004,o.uPixelScale.value=n,o.uIntensity.value=r.intensity*.5}this.flash.visible=e.flashBright>.002,this.flash.visible&&(this.flashU.uFlash.value=e.flashBright,this.flashU.uSize.value=Math.max(e.frame.radius*1.25,3))}};var Qo={transparent:!0,blending:pn,blendEquation:we,blendSrc:Oe,blendDst:Oe,depthWrite:!1},vg=`
precision highp float;
in vec3 position;
in vec3 normal;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vObj;
out vec3 vN;
out vec3 vW;
void main() {
  vObj = position;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,xg=`
${re}
${an}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTemp;
uniform float uIntensity;
uniform float uTime;
uniform vec3 uMag;
in vec3 vObj;
in vec3 vN;
in vec3 vW;
out vec4 outColor;
void main() {
  vec3 n = normalize(vObj);
  vec3 V = normalize(cameraPosition - vW);
  float mu = clamp(dot(normalize(vN), V), 0.0, 1.0);
  float md = abs(dot(n, normalize(uMag)));
  float cap = smoothstep(0.78, 0.98, md);
  float crust = texture(uNoise, n * 1.7 + vec3(0.0, uTime * 0.02, 0.0)).r;
  float Tc = clamp(uTemp, 3000.0, 40000.0);
  vec3 col = bb(Tc) * (0.30 + 2.8 * cap * cap + 0.45 * crust) * (0.5 + 0.5 * mu);
  col += bb(Tc) * pow(1.0 - mu, 2.5) * 1.4;
  outColor = vec4(col * uIntensity, 1.0);
}
`,_g=`
precision highp float;
in vec3 position;
in vec3 normal;
in float aT;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out vec3 vN;
out vec3 vW;
out float vT;
out vec3 vO;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vW = w.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vT = aT;
  vO = position;
  gl_Position = projectionMatrix * viewMatrix * w;
}
`,yg=`
${re}
uniform sampler3D uNoise;
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uIntensity;
uniform vec3 uColor;
in vec3 vN;
in vec3 vW;
in float vT;
in vec3 vO;
out vec4 outColor;
void main() {
  vec3 V = normalize(cameraPosition - vW);
  float f = abs(dot(normalize(vN), V));
  float prof = pow(clamp(f, 0.0, 1.0), 2.0);
  float fall = pow(max(1.0 - vT, 0.0), 1.4) * smoothstep(0.0, 0.06, vT);
  float ang = atan(vO.x, vO.z);
  float streak = texture(uNoise, vec3(cos(ang) * 0.35, sin(ang) * 0.35, vT * 1.4 - uTime * 1.5)).r;
  outColor = vec4(uColor * (prof * fall * (0.45 + 1.3 * streak) * uIntensity), 1.0);
}
`,Mg=`
precision highp float;
in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uSize;
out vec2 vLocal;
void main() {
  vLocal = position.xy;
  vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  c.xy += position.xy * uSize;
  gl_Position = projectionMatrix * c;
}
`,Sg=`
${re}
uniform sampler3D uNoise;
uniform float uStrength;
uniform float uTime;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float d = length(vLocal);
  if (d > 1.0) discard;
  // \u8109\u51B2\u661F\u98CE\u661F\u4E91\uFF1A\u4E2D\u5FC3\u4EAE\u3001\u5916\u7F18\u6E10\u9690\u7684\u540C\u6B65\u8F90\u5C04\u8F89\u5149\uFF0C\u5E26\u6709\u7F13\u6162\u6D41\u52A8\u7684\u7EA4\u7EF4\u72B6\u7EB9\u7406
  float r = max(d, 0.02);
  float glow = 0.008 * pow(r, -1.25) * pow(1.0 - d, 1.6);
  vec3 q = vec3(vLocal * 2.2, uTime * 0.03);
  float n = textureLod(uNoise, q, 0.0).r;
  float n2 = textureLod(uNoise, q * 2.3 + 0.4, 0.0).b;
  float fil = 0.80 + 0.5 * pow(1.0 - abs(2.0 * n2 - 1.0), 2.0) + 0.3 * n;
  outColor = vec4(vec3(0.26, 0.52, 1.0) * (glow * fil * uStrength), 1.0);
}
`,bg=`
precision highp float;
in vec3 position;
in float aS;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
out float vS;
void main() {
  vS = aS;
  gl_Position = projectionMatrix * viewMatrix * modelMatrix * vec4(position, 1.0);
}
`,Eg=`
${re}
uniform vec3 uColor;
uniform float uOpacity;
in float vS;
out vec4 outColor;
void main() { outColor = vec4(uColor * (uOpacity * (0.35 + 0.65 * vS)), 1.0); }
`,Tg=`
precision highp float;
in vec3 position;
uniform mat4 modelMatrix;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uSize;
out vec2 vLocal;
void main() {
  vLocal = position.xy;
  vec4 c = viewMatrix * modelMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  c.xy += position.xy * uSize;
  gl_Position = projectionMatrix * c;
}
`,wg=`
${re}
uniform float uGlint;
uniform vec3 uColor;
in vec2 vLocal;
out vec4 outColor;
void main() {
  float r = length(vLocal);
  float g = exp(-r * r * 26.0) + 0.16 * exp(-r * 5.0);
  g *= 1.0 - smoothstep(0.7, 1.0, r);
  outColor = vec4(uColor * (g * uGlint), 1.0);
}
`,Ag=`
${re}
${gn}
${an}
${Ti}
${$o}
uniform vec3 cameraPosition;
uniform float uTime;
uniform float uDisk;
uniform float uDiskIn;
uniform float uDiskOut;
uniform float uScale;
in vec2 vUv;
out vec4 outColor;

// \u8584\u76D8\uFF1ANovikov\u2013Thorne \u6E29\u5EA6\u5206\u5E03 + \u5F00\u666E\u52D2\u8F68\u9053\u591A\u666E\u52D2\u56E0\u5B50 + \u8F83\u5DEE\u81EA\u8F6C\u6761\u7EB9
vec4 diskColor(vec3 hit, vec3 vdir) {
  float rr = length(hit.xz);
  float x = rr / uDiskIn;
  float tp = pow(x, -0.75) * pow(max(1.0 - sqrt(1.0 / x), 0.0), 0.25) / 0.488;
  float T = 7000.0 * tp;
  // rr < 1.5 \u65F6 beta \u4F1A\u8D85\u8FC7 1\uFF0Cgamma \u53D8\u6210 NaN\uFF1B\u5939\u4F4F\u540E\u76D8\u9762\u5185\u7F18\u53EA\u4F1A\u88AB\u538B\u6697\uFF0C\u4E0D\u4F1A\u6C61\u67D3\u6574\u6761\u5149\u7EBF
  float beta = min(sqrt(0.5 / max(rr - 1.0, 0.05)), 0.985);
  float gamma = 1.0 / sqrt(1.0 - beta * beta);
  vec3 tang = normalize(vec3(-hit.z, 0.0, hit.x));
  float cosT = dot(tang, -vdir);
  float delta = 1.0 / (gamma * (1.0 - beta * cosT));
  float g = sqrt(max(1.0 - 1.0 / rr, 0.0)) * delta;
  float phi = atan(hit.z, hit.x);
  float om = 0.9 * pow(rr, -1.5);
  float tw = mod(uTime, 24.0);
  float phA = phi + om * tw;
  float phB = phi + om * mod(tw + 12.0, 24.0);
  float wA = 1.0 - abs(tw / 12.0 - 1.0);
  float nA = textureLod(uNoise, vec3(cos(phA) * 2.2, sin(phA) * 2.2, rr * 0.14), 0.0).r;
  float nB = textureLod(uNoise, vec3(cos(phB) * 2.2, sin(phB) * 2.2, rr * 0.14 + 0.5), 0.0).r;
  float streak = mix(nB, nA, wA);
  float fine = textureLod(uNoise, vec3(cos(phA) * 6.0, sin(phA) * 6.0, rr * 0.55), 0.0).g;
  float dens = smoothstep(uDiskIn, uDiskIn * 1.12, rr) * (1.0 - smoothstep(uDiskOut * 0.62, uDiskOut, rr));
  float I = dens * (0.10 + 1.6 * streak * streak + 0.45 * fine) * pow(g, 4.0) * (0.25 + 0.75 * tp);
  vec3 col = bb(clamp(T * g, 1000.0, 40000.0)) * I * uDisk * 1.1;
  return vec4(col, dens * 0.92);
}

vec3 trace(vec3 ro, vec3 rd) {
  vec3 x = ro;
  vec3 v = rd;
  vec3 cx = cross(x, v);
  float h2 = dot(cx, cx);
  vec3 col = vec3(0.0);
  float a = 0.0;
  bool captured = false;
  for (int i = 0; i < BH_STEPS; i++) {
    float r2 = dot(x, x);
    float r = sqrt(r2);
    if (r < 1.0) { captured = true; break; }
    if (r > 70.0 && dot(x, v) > 0.0) break;
    float dt = clamp(0.18 * (r - 0.6), 0.06, 6.0);
    vec3 acc = -1.5 * h2 * x / (r2 * r2 * r);
    vec3 xn = x + v * dt + 0.5 * acc * dt * dt;
    if (x.y * xn.y < 0.0) {
      float f = x.y / (x.y - xn.y);
      vec4 dc = diskColor(mix(x, xn, f), normalize(xn - x));
      col += (1.0 - a) * dc.rgb;
      a += (1.0 - a) * dc.a;
    }
    float rn2 = dot(xn, xn);
    vec3 accn = -1.5 * h2 * xn / (rn2 * rn2 * sqrt(rn2));
    v = normalize(v + 0.5 * (acc + accn) * dt);
    x = xn;
  }
  if (!captured) col += (1.0 - a) * sky(normalize(v));
  return col;
}

void main() {
  vec3 rd = viewRay(vUv * 2.0 - 1.0);
  vec3 c = trace(cameraPosition / uScale, rd);
  // \u4EFB\u4F55 NaN/Inf \u50CF\u7D20\u90FD\u4F1A\u88AB\u6CDB\u5149\u6269\u6563\u6210\u6574\u5C4F\u767D\u6591\uFF0C\u5FC5\u987B\u5728\u6E90\u5934\u5254\u9664
  if (any(isnan(c)) || any(isinf(c))) c = vec3(0.0);
  outColor = vec4(c, 1.0);
}
`;function Rg(){let e=[],n=[],s=[],r=[];for(let l of[1,-1]){let a=e.length/3;for(let c=0;c<=14;c++){let h=c/14,u=1+7*h,d=u*(.13+.17*h);for(let p=0;p<=36;p++){let v=p/36*je;e.push(Math.cos(v)*d,l*u,Math.sin(v)*d),n.push(Math.cos(v),0,Math.sin(v)),s.push(h)}}for(let c=0;c<14;c++)for(let h=0;h<36;h++){let u=a+c*37+h,d=u+1,p=u+37,v=p+1;r.push(u,p,d,d,p,v)}}let o=new ce;return o.setAttribute("position",new Gt(new Float32Array(e),3)),o.setAttribute("normal",new Gt(new Float32Array(n),3)),o.setAttribute("aT",new Gt(new Float32Array(s),1)),o.setIndex(r),o}function Cg(){let i=[],t=[],e=[],n=[3.4,5,7],s=10,r=44;for(let l of n){let a=Math.asin(Math.sqrt(1/l));for(let c=0;c<s;c++){let h=c/s*je+l,u=i.length/3;for(let d=0;d<=r;d++){let p=a+(Math.PI-2*a)*(d/r),v=l*Math.sin(p)*Math.sin(p),g=v*Math.sin(p)*Math.cos(h),m=v*Math.cos(p),f=v*Math.sin(p)*Math.sin(h);i.push(g,m,f),t.push(Math.sin(d/r*Math.PI)),d<r&&e.push(u+d,u+d+1)}}}let o=new ce;return o.setAttribute("position",new Gt(new Float32Array(i),3)),o.setAttribute("aS",new Gt(new Float32Array(t),1)),o.setIndex(e),o}var ta=class{constructor({noiseTex:t,bbTex:e,camUniforms:n}){let s=r=>({value:r});this.spinGroup=new Ue,this.magGroup=new Ue,this.spinGroup.add(this.magGroup),this.inclination=52*(Math.PI/180),this.magGroup.rotation.z=-this.inclination,this.magAxis=new U(Math.sin(this.inclination),Math.cos(this.inclination),0),this.nsU={uBB:s(e),uNoise:s(t),uTemp:s(2e4),uIntensity:s(1),uTime:s(0),uMag:s(this.magAxis.clone())},this.sphere=new Zt(new Vn(1,64,48),ne({vertex:vg,fragment:xg,uniforms:this.nsU,depthTest:!0,depthWrite:!0})),this.sphere.renderOrder=0,this.sphere.frustumCulled=!1,this.spinGroup.add(this.sphere),this.beamU={uNoise:s(t),uTime:s(0),uIntensity:s(1),uColor:s(new U(.55,.75,1))},this.beams=new Zt(Rg(),ne({vertex:_g,fragment:yg,uniforms:this.beamU,...Qo,side:Ee,depthTest:!0})),this.beams.renderOrder=5,this.beams.frustumCulled=!1,this.magGroup.add(this.beams),this.lineU={uColor:s(new U(.3,.55,1)),uOpacity:s(.3)},this.lines=new Ps(Cg(),ne({vertex:bg,fragment:Eg,uniforms:this.lineU,...Qo,depthTest:!0})),this.lines.renderOrder=4,this.lines.frustumCulled=!1,this.magGroup.add(this.lines),this.glintU={uGlint:s(0),uSize:s(6),uColor:s(new U(.6,.8,1))},this.glint=new Zt(new Ke(2,2),ne({vertex:Tg,fragment:wg,uniforms:this.glintU,...Qo,depthTest:!1})),this.glint.renderOrder=8,this.glint.frustumCulled=!1,this.spinGroup.add(this.glint),this.haloU={uNoise:s(t),uSize:s(1),uStrength:s(1),uTime:s(0)},this.halo=new Zt(new Ke(2,2),ne({vertex:Mg,fragment:Sg,uniforms:this.haloU,...Qo,depthTest:!1})),this.halo.renderOrder=2,this.halo.frustumCulled=!1,this.spinGroup.add(this.halo),this.bhU={...n,...Dl(t,e),uTime:s(0),uDisk:s(0),uDiskIn:s(3),uDiskOut:s(13.5),uScale:s(1)},this.bhMat=ne({vertex:on,fragment:Ag,uniforms:this.bhU,defines:{BH_STEPS:150},depthTest:!1,depthWrite:!1}),this.bhMesh=new Zt($s(),this.bhMat),this.bhMesh.frustumCulled=!1,this.bhMesh.renderOrder=-90,this.spin=0,this.pulse=0,this._v=new U,this._m=new U}setSteps(t){this.bhMat.defines.BH_STEPS!==t&&(this.bhMat.defines.BH_STEPS=t,this.bhMat.needsUpdate=!0)}update(t,e,n,s,r){let o=n.ns;if(this.spinGroup.visible=o.visible,o.visible){this.spin+=t*o.spinRate,this.spinGroup.rotation.y=this.spin;let l=o.radius;this.spinGroup.scale.setScalar(l),this.nsU.uTemp.value=o.temp,this.nsU.uIntensity.value=1*o.glow,this.nsU.uTime.value=e,this._m.copy(this.magAxis).applyAxisAngle(Pe.DEFAULT_UP,this.spin),this._v.copy(s.position).normalize();let a=Math.abs(this._m.dot(this._v)),c=ft(Math.cos(.3),Math.cos(.05),a)*o.beam;this.pulse=c,this.beamU.uTime.value=e,this.beamU.uIntensity.value=(.9+1.5*c)*o.beam*o.glow,this.lineU.uOpacity.value=.26*o.beam*o.glow,this.haloU.uSize.value=7,this.haloU.uStrength.value=o.glow,this.haloU.uTime.value=e,this.glintU.uGlint.value=c*c*2.6*o.glow,this.glintU.uSize.value=7}else this.pulse=0;this.bhMesh.visible=n.bh.visible,n.bh.visible&&(this.bhU.uTime.value=e,this.bhU.uDisk.value=n.bh.disk*n.bh.glow,this.bhU.uSkyGain.value=n.skyGain,this.bhU.uScale.value=n.bh.scale||1)}};var Ig=1495978707e-1,ln=Ig/695700,$h=206264.8;var Zh=138e8;var Ks=2.95325,Ri=10,Kh=[{key:"mercury",name:"\u6C34\u661F",au:.387},{key:"venus",name:"\u91D1\u661F",au:.723},{key:"earth",name:"\u5730\u7403",au:1},{key:"mars",name:"\u706B\u661F",au:1.524},{key:"jupiter",name:"\u6728\u661F",au:5.203},{key:"saturn",name:"\u571F\u661F",au:9.537},{key:"uranus",name:"\u5929\u738B\u661F",au:19.19},{key:"neptune",name:"\u6D77\u738B\u661F",au:30.07}],Jh=.1,jh=100;var Qh=.15;function ls(i){return Math.sqrt(Math.pow(Math.max(i,0),.8)+.0225)}var Nl=[.16,.78,.74],Fl=[1,.26,.24],ea=[1,.5,.26],Ol=[.3,.52,1],Bl=[1,.36,.22],Pg=[.25,.35,.62],tu=1.3,na=(i,t,e)=>[At(i[0],t[0],e),At(i[1],t[1],e),At(i[2],t[2],e)];function kl(i){let t=a=>i.phases.find(c=>c.id===a),e=t("giant"),n=t("sn"),s=t("protostar"),o=e?(a=>a?a.knots[a.knots.length-1]:null)(e).R:0,l=n?n.knots[0].R:0;return{track:i,RvAGB:o?ls(o):0,RvPre:l?ls(l):0,RvBirth:s?ls(s.knots[0].R):2,cloudScale:1+.35*Math.log10(i.M0),hasPN:!!t("pn")}}function eu(i){return le(Math.pow(Math.max(i,800)/5772,1.7),.04,80)}function Lg(i){let t=ft(6500,12e3,i),e=1-ft(3500,6e3,i);return{cell:At(22,10,e),conv:At(.14,.17,e)*(1-.15*t),soft:At(.25,.85,e)+.25*t,spot:.4*e+.14*(1-e)*(1-t),plage:1-.7*t,limb:At(.74,.56,t),rim:At(.12,.08,t),corona:{strength:At(.3,.34,t)+.12*e,extent:At(3,2.8,t),streamer:.5,rim:.12,hot:1.1},prom:{activity:At(.35,.08,t)+.45*e,height:1,alpha:.55,temp:le(i*1.6,6e3,2e4)},wind:{density:At(.1,.3,t)+.12*e,speed:At(.16,.55,t),range:At(2.2,3.6,t),size:At(.011,.008,t),intensity:At(.4,.6,t),turb:.05,temp:le(i*1.35,3500,3e4)}}}function nu(i,t){let e=i.phase.id,n=i.p,s=Math.max(i.T,0),r=ls(i.R),o=Lg(Math.max(s,2500)),l={phaseId:e,star:{visible:!0,radius:r,temp:Math.max(s,1e3),intensity:eu(s),screen:tu,cell:o.cell,conv:o.conv,boil:.5,spot:o.spot,spotDark:1,plage:o.plage,limb:o.limb,rim:o.rim,edge:0,grav:0,flash:1,smooth:0,turb:0,soft:o.soft,fade:1,tint:.92,rotSpeed:.035,oblate:0,pulsAmp:0,pulsRate:1.8,jet:0,pointGlow:1.6,corona:{...o.corona},prom:{...o.prom},wind:{...o.wind,color:An(o.wind.temp)}},volumeActive:!1,volumeMode:"cloud",cloud:{radius:22*t.cloudScale,core:9,collapse:0,clear:0,disk:0,opacity:1,ext:.14,starColor:[1,.7,.5],starLum:0,ambient:.035,ir:.3,starR:0,diskIn:2,diskOut:6,key:Pg},nebula:{shellR:5,thick:.05,bipolar:.35,fil:.6,clump:.5,ion:1,bright:0,ext:.05,rays:.5,opacity:1,drift:1,starR:0,fill:.04,colIn:Nl,colOut:Fl},shock:{visible:!1,radius:1,bright:0},ejecta:{visible:!1,age:0,intensity:0,radius:1},ns:{visible:!1,spinRate:6,beam:1,temp:2e4,radius:Qh,glow:1},bh:{visible:!1,disk:0,glow:1,scale:1},rings:0,exposure:1,exposureFixed:null,frame:{radius:r,fill:.56,el:12,azRate:.035},flash:0,flashBright:0,skyGain:1},a=l.star,c=d=>{l.volumeActive=!0,l.volumeMode="cloud",Object.assign(l.cloud,d)},h=d=>{l.volumeActive=!0,l.volumeMode="nebula",Object.assign(l.nebula,d)};switch(e){case"cloud":{let d=ft(.55,1,n);a.visible=n>.5,a.radius=.3*t.RvBirth*d,a.temp=At(1300,2300,d),a.intensity=.55*d,a.cell=5,a.conv=.2,a.soft=.6,a.boil=.9,a.spot=0,a.edge=.3,a.rim=.2,a.limb=.85,a.corona.strength=.2*d,a.prom.activity=0,a.wind.density=0,a.jet=ft(.93,1,n)*.25;let p=1-.42*Rl(n);c({radius:22*t.cloudScale*p,core:At(9,3.4,Rl(n))*t.cloudScale,collapse:n,clear:0,disk:ft(.8,1,n),opacity:1,ext:.14,starLum:.5*d,ir:At(.22,.95,n),ambient:.02,starColor:An(a.temp),starR:a.visible?a.radius:0,diskIn:1.3*t.RvBirth,diskOut:2.6*t.RvBirth}),l.rings=0,l.frame={radius:l.cloud.radius*.42,fill:.84,el:18,azRate:.05},l.exposureFixed=1;break}case"protostar":{a.cell=5,a.conv=.22,a.soft=.6,a.boil=.9,a.spot=.35,a.edge=.12,a.rim=.2,a.limb=.82,a.turb=.3,a.intensity*=.85,a.corona.strength=.25,a.corona.extent=3.2,a.prom.activity=.5,a.prom.alpha=.5,a.wind.density=.12,a.wind.speed=.14,a.wind.range=2.2;let d=ft(.02,.7,n);c({radius:22*t.cloudScale*.58,core:3.4*t.cloudScale,collapse:1,clear:d,disk:1-ft(.45,.92,n),opacity:1-ft(.55,1,n),ext:.14,starLum:a.intensity*1.2,ir:At(.95,.3,n),ambient:.02,starColor:An(a.temp),starR:r,diskIn:1.3*r,diskOut:2.6*r}),a.jet=(.25+.75*ft(0,.15,n))*(1-ft(.35,.72,n)),l.rings=0,l.frame={radius:At(l.cloud.radius*.42,Math.max(r*2.6,7.5),ft(0,.8,n)),fill:.84,el:22,azRate:.045},l.exposureFixed=1.5;break}case"ms":{l.rings=.55*ft(.04,.2,n),l.frame={radius:r,fill:At(.56,.62,n),el:At(13,9,n),azRate:.035};break}case"giant":{let d=ft(0,.25,n),p=ft(.62,.95,n);a.cell=At(o.cell,At(7,4,p),d),a.conv=At(o.conv,.19,d)+.05*p,a.soft=At(o.soft,.9,d),a.edge=.12*ft(.05,.3,n)+.22*p,a.turb=.6*d+.3*p,a.spot=At(o.spot,.1,d),a.spotDark=.6,a.limb=At(o.limb,.86,d),a.rim=.14,a.boil=At(.5,.8,d),a.pulsAmp=.05*p,a.pulsRate=1.9,a.corona.strength=At(o.corona.strength,.24,d),a.corona.extent=At(3,2.4,d),a.corona.streamer=.4,a.prom.activity=.3,a.prom.alpha=.4,a.wind.density=At(o.wind.density,.3,d)+.2*p,a.wind.speed=At(.16,.1,d),a.wind.range=At(2.2,1.8,d),a.wind.size=At(.011,.016,d),a.wind.turb=.12,a.wind.temp=le(s*1.1,3e3,9e3),a.wind.color=An(a.wind.temp),l.rings=.6;let v=ft(.7,.97,n);if(v>.001){let g=An(le(s,2500,6e3));h({shellR:r*1.55,thick:.1,bipolar:.22,fil:.9,clump:.6,ion:.4,bright:.24*v,ext:.12,rays:.25,opacity:v,drift:.4,starR:r,fill:.06,colIn:na(g,ea,.5),colOut:na(g,ea,.7)})}l.frame={radius:r*(1+.5*v),fill:At(.62,.66,d),el:At(12,17,d),azRate:.03};break}case"pn":{let d=ft(.12,.42,n);a.smooth=1,a.cell=30,a.conv=.02,a.soft=1,a.spot=0,a.plage=0,a.limb=.4,a.rim=.1,a.corona.strength=.22,a.corona.extent=3,a.corona.streamer=.5,a.pointGlow=1.6,a.prom.activity=0,a.wind.density=.25*ft(.2,.5,n),a.wind.speed=.5,a.wind.range=3,a.wind.size=.008,a.wind.temp=3e4,a.wind.color=An(3e4),a.wind.intensity=.45,a.radius=r/(1+r/2.6);let v=t.RvAGB*1.25*(1+1.9*Xs(Math.min(1,n*1.05)));h({shellR:v,thick:At(.085,.045,ft(0,.45,n)),bipolar:.35*ft(.1,.6,n),fil:.9,clump:.6,ion:d,ext:At(.02,.05,d),rays:.22*ft(.2,.6,n),opacity:1,drift:1,fill:At(.03,.16,d),bright:(.42+.43*ft(.15,.55,n))*(1-.72*ft(.8,1,n)),starR:r,colOut:na(ea,Fl,d),colIn:na(ea,Nl,d)}),l.rings=0,l.frame={radius:Math.max(v*1.12,r*3),fill:1.25,el:24,azRate:.03};break}case"wd":{let d=ft(9e3,4500,s);a.smooth=1-.6*d,a.cell=26,a.conv=.05*d,a.soft=1,a.spot=0,a.plage=0,a.limb=At(.35,.7,d),a.rim=.1,a.corona.strength=.3*(1-.6*d),a.corona.extent=4,a.prom.activity=0,a.wind.density=0,a.pointGlow=1.6;let p=1-ft(0,.22,n),v=ft(.02,.3,n);a.screen=2,a.limb=At(.5,.7,d);let g=r;if(t.hasPN&&p>.001){let m=t.RvAGB*1.25*2.9*(1+.45*ft(0,.3,n));g=m*1.12,h({shellR:m,thick:.045,bipolar:.35,fil:.9,clump:.6,ion:1,ext:.05,rays:.22,opacity:p,drift:1,bright:.85*.28*p,starR:r,fill:.16,colOut:Fl,colIn:Nl})}l.rings=t.hasPN?At(0,.5,ft(.15,.45,n)):.5,l.frame={radius:Math.exp(At(Math.log(g),Math.log(r),v)),fill:At(1.25,.24,v),el:At(24,12,v),azRate:.025};break}case"rsg":{let d=ft(0,.2,n);a.cell=At(o.cell,4.2,d),a.conv=At(o.conv,.22,d),a.soft=At(o.soft,.92,d),a.turb=.9*d,a.boil=.7,a.edge=.22*d,a.spot=0,a.limb=.9,a.rim=.14,a.pulsAmp=.02*d,a.pulsRate=1.25,a.corona.strength=.22,a.corona.extent=2.3,a.corona.streamer=.4,a.prom.activity=.12,a.prom.alpha=.3,a.wind.density=.3,a.wind.speed=.1,a.wind.range=1.7,a.wind.size=.018,a.wind.turb=.14,a.wind.temp=le(s*1.1,3e3,9e3),a.wind.color=An(a.wind.temp),a.wind.intensity=.35,l.rings=.6,l.frame={radius:r,fill:.64,el:14,azRate:.028};break}case"wr":{a.smooth=.5,a.cell=9,a.conv=.075,a.soft=1,a.spot=0,a.plage=0,a.limb=.22,a.rim=.06,a.edge=.24,a.turb=.5,a.corona.strength=.24,a.corona.extent=3.2,a.corona.streamer=.5,a.corona.rim=.03,a.prom.activity=0,a.prom.alpha=0,a.wind.density=.5,a.wind.speed=.9,a.wind.range=4,a.wind.size=.008,a.wind.turb=.03,a.wind.temp=6e4,a.wind.color=An(6e4),a.wind.intensity=.6,l.rings=.5,l.frame={radius:r*1.5,fill:.72,el:15,azRate:.03};break}case"sn":{let d=ft(0,.07,n),p=ft(.07,.085,n)*(1-ft(.09,.22,n)),v=n>=.09,g=Xs(ft(.09,.6,n));a.visible=n<.36,a.screen=At(1.7,1,ft(.1,.36,n)),a.spot=0,a.spotDark=.6,a.fade=1-ft(.22,.36,n),a.pulsAmp=.05*d*(1-ft(.07,.09,n)),a.pulsRate=5,a.turb=Math.max(a.turb,.8*d),a.boil=1.2,v&&(a.temp=At(3e4,5600,ft(.1,.36,n)),a.intensity=eu(a.temp),a.radius=t.RvPre*(1+1.25*g),a.cell=5.5,a.conv=.2,a.soft=.85,a.turb=.9,a.spot=0,a.edge=-ft(.13,.33,n),a.limb=At(.2,-.55,ft(.12,.3,n)),a.rim=.1),a.flash=1+Math.min(46*p*p,80/Math.max(a.intensity,.001)-1),a.corona.strength*=1-ft(.07,.1,n),a.prom.activity*=1-ft(.05,.08,n),a.wind.density*=1-ft(.07,.12,n);let m=v?t.RvPre*(1.25+1.6*g):a.radius*1.06,f=ft(.09,.6,n);l.shock.visible=v,l.shock.radius=m;let _=ft(.22,.55,n);l.shock.bright=1.1*(1-.5*f)*ft(.09,.105,n)*(1-.8*_),l.ejecta.visible=v,l.ejecta.age=m/(t.RvPre*1.06)-1,l.ejecta.intensity=.35*(1-.5*f)*(1-_),l.ejecta.radius=m,n>=.11&&h({shellR:m*.96,thick:.045,bipolar:.06,fil:.9,clump:.7,ion:.5,ext:.006,rays:.15,opacity:1,drift:1.6,fill:.55,bright:.38*ft(.11,.3,n),starR:a.visible?a.radius:0,colIn:Ol,colOut:Bl}),l.rings=.5*(1-ft(.07,.15,n)),l.flash=p,l.frame={radius:At(Math.max(r*1.4,2.2),m*1.12,ft(.09,.5,n)),fill:1.15,el:22,azRate:.03};break}case"ns":{a.visible=!1;let d=ft(.04,.34,n),p=t.RvPre*2.85*(1+1.2*n),v=1-ft(0,.22,n);v>.001&&h({shellR:p*.96,thick:.045,bipolar:.06,fil:.9,clump:.7,ion:.5,ext:.006,rays:.15,opacity:v,drift:1.6,fill:.55,bright:.38*v,starR:0,colIn:Ol,colOut:Bl}),l.shock.visible=v>.001,l.shock.radius=p,l.shock.bright=.45*v*v,l.ejecta.visible=v>.001,l.ejecta.age=p/(t.RvPre*1.06)-1,l.ejecta.intensity=.2*v,l.ejecta.radius=p,l.ns.visible=!0,l.ns.spinRate=At(7.5,.9,ft(0,1,n)),l.ns.beam=1-.85*ft(.55,1,n),l.ns.temp=le(s,6e3,4e4),l.ns.radius=Qh,l.rings=0,l.frame={radius:Math.exp(At(Math.log(p*1.12),Math.log(1.25),d)),fill:.8,el:26,azRate:.03};break}case"bh":{a.visible=!1;let d=ft(.02,.26,n),p=t.RvPre*2.85*(1+1.2*n),v=1-ft(0,.2,n);v>.001&&h({shellR:p*.96,thick:.045,bipolar:.06,fil:.9,clump:.7,ion:.5,ext:.006,rays:.15,opacity:v,drift:1.6,fill:.55,bright:.38*v,starR:0,colIn:Ol,colOut:Bl}),l.shock.visible=v>.001,l.shock.radius=p,l.shock.bright=.45*v*v,l.ejecta.visible=v>.001,l.ejecta.age=p/(t.RvPre*1.06)-1,l.ejecta.intensity=.2*v,l.ejecta.radius=p,l.bh.visible=!0,l.bh.disk=At(1,.5,ft(.3,1,n)),l.bh.scale=le(p/22,.15,1),l.rings=0,l.frame={radius:Math.exp(At(Math.log(p*1.12),Math.log(16*l.bh.scale),d)),fill:.85,el:12,azRate:.02};break}default:break}l.volumeActive&&l.volumeMode==="nebula"&&l.nebula.opacity>.3&&l.nebula.bright>.004&&(l.frame.radius=Math.max(l.frame.radius,l.nebula.shellR*(1+l.nebula.bipolar)*1.12));let u=a.visible?a.intensity*a.flash:tu;return l.exposure=l.exposureFixed!=null?l.exposureFixed:le(a.screen/u,.02,8),l}function iu(i){let t=i.exposure;return i.cloud.starLum/=t,i.cloud.key=i.cloud.key.map(e=>e/t),i.cloud.ambient/=t,i.cloud.ir/=t,i.nebula.bright/=t,i.shock.bright/=t,i.ejecta.intensity/=t,i.ns.glow/=t,i.bh.glow/=t,i.star.corona.strength/=t,i.star.prom.alpha/=t,i.star.wind.intensity/=t,i.star.rim/=t,i.star.pointGlow/=t,i.flashBright=i.flash*i.flash*5/t,i.skyGain=Math.pow(t,-.75),i}var Dg=`
precision highp float;
in vec4 aRing;
uniform mat4 viewMatrix;
uniform mat4 projectionMatrix;
uniform float uWidth;
uniform float uVis[8];
out float vSide;
out float vVis;
void main() {
  float r = aRing.x + aRing.z * uWidth;
  vec3 p = vec3(cos(aRing.y) * r, 0.0, sin(aRing.y) * r);
  vSide = aRing.z;
  vVis = uVis[int(aRing.w + 0.5)];
  gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}
`,Ug=`
precision highp float;
uniform vec3 uColor;
uniform float uOpacity;
in float vSide;
in float vVis;
out vec4 outColor;
void main() {
  float a = clamp(1.0 - vSide * vSide, 0.0, 1.0);
  outColor = vec4(uColor * (pow(a, 0.8) * uOpacity * vVis), 1.0);
}
`,ia=class{constructor(){let e=[],n=[];this.orbits=Kh.map(r=>({...r,radius:ls(r.au*ln)})),this.orbits.forEach((r,o)=>{let l=e.length/4;for(let a=0;a<=360;a++){let c=a/360*je;if(e.push(r.radius,c,-1,o,r.radius,c,1,o),a<360){let h=l+a*2;n.push(h,h+1,h+2,h+1,h+3,h+2)}}});let s=new ce;s.setAttribute("aRing",new Gt(new Float32Array(e),4)),s.setIndex(n),this.uniforms={uWidth:{value:.02},uOpacity:{value:0},uColor:{value:new U(.62,.74,1)},uVis:{value:new Array(this.orbits.length).fill(0)}},this.mesh=new Zt(s,ne({vertex:Dg,fragment:Ug,uniforms:this.uniforms,transparent:!0,blending:pn,blendEquation:we,blendSrc:Oe,blendDst:Oe,depthWrite:!1,depthTest:!0,side:Ee})),this.mesh.renderOrder=1,this.mesh.frustumCulled=!1,this._p=new U,this.anchors=this.orbits.map(r=>({name:r.name,au:r.au,radius:r.radius,x:0,y:0,alpha:0}))}update(t,e,n,s,r,o=150){let l=e.position.length(),a=2*l*r/Math.max(1,s);this.uniforms.uWidth.value=a*1.15,this.uniforms.uOpacity.value=t.rings*.3/t.exposure,this.mesh.visible=t.rings>.003;let c=l*r;for(let g=0;g<this.orbits.length;g++){let m=this.orbits[g].radius/c;this.uniforms.uVis.value[g]=1-ft(1.15,1.75,m)}let h=Math.atan2(e.position.x,e.position.z),u=Math.sin(h),d=Math.cos(h),p=t.star.visible?t.star.radius:0,v=s/2;for(let g of this.anchors){let m=0;if(t.rings>.003&&g.radius>p*1.06){this._p.set(u*g.radius,0,d*g.radius).project(e);let f=(this._p.x*.5+.5)*n,_=(-this._p.y*.5+.5)*s,M=p/(l*r)*v,b=Math.abs(_-s/2),C=this._p.z<1&&f>60&&f<n-60&&_>70&&_<s-o,A=g.radius/(l*r)*v<s*.47;C&&A&&b>M+16&&(m=Math.min(1,(g.radius/p-1.06)*4)),g.x=f,g.y=_}g.alpha+=(m-g.alpha)*.15}return this.anchors}};var sa=class{constructor(t,e){this.camera=t,this.dom=e,this.dirAz=.75,this.dirEl=.3,this.userAz=0,this.userEl=0,this.zoom=1,this.auto=!0,this.idle=99,this.logDist=Math.log(40),this.shiftY=.07,this.shiftTarget=.07,this.boost=0,this.tanHalf=Math.tan(t.fov*as/2),this.time=0,this.pointers=new Map,this.pinchDist=0,this.onUserInput=null,this._target=new U,this._up=new U,this._bind()}_bind(){let t=this.dom;t.addEventListener("pointerdown",n=>{if(!(n.button!==void 0&&n.button!==0&&n.pointerType==="mouse")){if(t.setPointerCapture?.(n.pointerId),this.pointers.set(n.pointerId,{x:n.clientX,y:n.clientY}),this.pointers.size===2){let[s,r]=[...this.pointers.values()];this.pinchDist=Math.hypot(s.x-r.x,s.y-r.y)}this._touch()}}),t.addEventListener("pointermove",n=>{let s=this.pointers.get(n.pointerId);if(!s)return;let r=n.clientX-s.x,o=n.clientY-s.y;if(s.x=n.clientX,s.y=n.clientY,this.pointers.size===1)this.userAz-=r*.0052,this.userEl=le(this.userEl+o*.0052,-1.45,1.45);else if(this.pointers.size===2){let[l,a]=[...this.pointers.values()],c=Math.hypot(l.x-a.x,l.y-a.y);this.pinchDist>0&&c>0&&(this.zoom=le(this.zoom*(this.pinchDist/c),.05,14)),this.pinchDist=c}this._touch()});let e=n=>{this.pointers.delete(n.pointerId),this.pinchDist=0};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("wheel",n=>{n.preventDefault();let s=n.deltaMode===1?n.deltaY*32:n.deltaY;this.zoom=le(this.zoom*Math.exp(s*.0011),.05,14),this._touch()},{passive:!1}),t.addEventListener("dblclick",()=>this.resetView())}_touch(){this.idle=0,this.onUserInput&&this.onUserInput()}resetView(){this.userAz=0,this.userEl=0,this.zoom=1,this.idle=99}kick(){this.boost=1.6}setAuto(t){this.auto=!!t}update(t,e){this.time+=t,this.idle+=t,this.boost=Math.max(0,this.boost-t);let n=this.camera;this.tanHalf=Math.tan(n.fov*as/2);let s=this.auto?ft(3.5,6.5,this.idle):0;this.dirAz+=e.azRate*t*s,this.dirEl+=(e.el*as-this.dirEl)*(1-Math.exp(-1.1*t))*s;let r=this.dirAz+this.userAz,o=le(this.dirEl+this.userEl,-1.48,1.48),l=1+.03*Math.sin(this.time*.19),a=e.radius*2/(e.fill*this.tanHalf)*l,c=this.boost>0?4.6:2.6;this.logDist=Cl(this.logDist,Math.log(a),c,t);let h=Math.exp(this.logDist)*this.zoom,u=Math.cos(o);n.position.set(Math.sin(r)*u*h,Math.sin(o)*h,Math.cos(r)*u*h),n.up.set(0,1,0),n.lookAt(0,0,0),n.updateMatrixWorld(),this._up.setFromMatrixColumn(n.matrixWorld,1),this.shiftY=Cl(this.shiftY,this.shiftTarget,3,t);let d=this.shiftY*h*this.tanHalf;n.position.addScaledVector(this._up,-d),this._target.set(0,0,0).addScaledVector(this._up,-d),n.lookAt(this._target),n.near=Math.max(.01,h*.02),n.far=Math.max(4e3,h*60),n.updateProjectionMatrix(),n.updateMatrixWorld(),this.distance=h}};var oi=(i,t,e)=>Math.min(e,Math.max(t,i));var Ci=(i,t,e)=>{let n=oi((e-i)/(t-i),0,1);return n*n*(3-2*n)};function cs(i,t){let e=i.length;if(e===1)return()=>t[0];let n=new Array(e-1),s=new Array(e-1),r=new Array(e);for(let o=0;o<e-1;o++)n[o]=i[o+1]-i[o],s[o]=(t[o+1]-t[o])/n[o];r[0]=s[0],r[e-1]=s[e-2];for(let o=1;o<e-1;o++)if(s[o-1]*s[o]<=0)r[o]=0;else{let l=2*n[o]+n[o-1],a=n[o]+2*n[o-1];r[o]=(l+a)/(l/s[o-1]+a/s[o])}return o=>{if(o<=i[0])return t[0];if(o>=i[e-1])return t[e-1];let l=0;for(;o>i[l+1];)l++;let a=(o-i[l])/n[l],c=a*a,h=c*a;return(2*h-3*c+1)*t[l]+(h-2*c+a)*n[l]*r[l]+(-2*h+3*c)*t[l+1]+(h-c)*n[l]*r[l+1]}}function Ii(i,t){let e=cs(i.map(n=>Math.log(n[0])),i.map(n=>Math.log(n[t])));return n=>Math.exp(e(Math.log(n)))}var ru=(i,t)=>i*i*Math.pow(t/5772,4),vn=(i,t)=>5772*Math.pow(t/(i*i),.25),zl=(i,t)=>Math.sqrt(i)*Math.pow(5772/t,2),ou=[[.1,.121,88e-5],[.2,.234,.0055],[.5,.48,.041],[.7,.644,.168],[1,1,1],[1.5,1.5,5],[2,1.8,17.5],[3,2.6,105],[5,3.7,560],[7,4.6,2200],[10,5.6,6200],[15,6.9,2e4],[20,8,48e3],[30,9.6,13e4],[50,11.5,33e4],[100,14.5,9e5]],Ng=[[.1,58e11],[.2,16e11],[.3,6e11],[.5,13e10],[.7,55e9],[.8,27e9],[1,1e10],[1.5,32e8],[2,16e8],[3,6e8],[5,11e7],[7,48e6],[10,22e6],[15,11e6],[20,75e5],[30,48e5],[50,34e5],[100,28e5]],Fg=[[.1,1.02],[.5,1.08],[.7,1.2],[1,1.45],[1.5,1.55],[2,1.62],[3,1.7],[5,1.75],[10,1.8],[20,2],[50,2.2],[100,2.3]],Og=[[.1,1],[.5,1.05],[.7,1.25],[1,1.7],[1.5,1.9],[2,2],[3,2.1],[5,2.2],[10,2.4],[20,2.5],[50,2.5],[100,2.4]],Bg=[[8,16e3],[10,55e3],[15,12e4],[20,24e4],[25,36e4],[30,5e5],[50,75e4],[100,12e5]],kg=[[.1,12],[.5,18],[1,25],[2,8],[5,2.5],[10,1.2],[20,.8],[50,.6],[100,.5]],zg=Ii(ou,1),Hg=Ii(ou,2),Vg=Ii(Ng,1),Gg=Ii(Fg,1),Wg=Ii(Og,1),Xg=Ii(Bg,1),qg=Ii(kg,1);function Gl(i){let t=zg(i),e=Hg(i);return{R:t,L:e,T:vn(t,e)}}var Yg=i=>Vg(i),$g=i=>qg(i);function Zg(i){return i<.5?"wd-he":i<8?"wd":i<25?"ns":"bh"}function Hl(i){if(i<.5)return .95*i;let t=.109*i+.394;return i<=4?t:.83+.25*(1-Math.exp(-(i-4)/2.5))}function ra(i){let t=Math.pow(i/1.44,.6666666666666666);return .0112*Math.sqrt(Math.max(1e-6,1/t-t))}var Kg=[["O",3e4,1e9],["B",1e4,3e4],["A",7500,1e4],["F",6e3,7500],["G",5200,6e3],["K",3700,5200],["M",2400,3700]];function Jg(i){for(let[t,e,n]of Kg)if(i>=e&&i<n){let s=Math.min(9,Math.floor(10*(Math.log(n)-Math.log(i))/(Math.log(n)-Math.log(e))));return`${t}${s}`}return i<2400?"L/T":"O"}var jg={cloud:{name:"\u5206\u5B50\u4E91",nameEn:"MOLECULAR CLOUD",color:"#b98a6a"},protostar:{name:"\u539F\u6052\u661F",nameEn:"PROTOSTAR",color:"#ff9a5c"},ms:{name:"\u4E3B\u5E8F\u661F",nameEn:"MAIN SEQUENCE",color:"#ffe2b0"},giant:{name:"\u7EA2\u5DE8\u661F",nameEn:"RED GIANT",color:"#ff8a5a"},rsg:{name:"\u7EA2\u8D85\u5DE8\u661F",nameEn:"RED SUPERGIANT",color:"#ff6f4a"},wr:{name:"\u6C83\u5C14\u592B\u2013\u62C9\u53F6\u661F",nameEn:"WOLF\u2013RAYET STAR",color:"#8fc4ff"},pn:{name:"\u884C\u661F\u72B6\u661F\u4E91",nameEn:"PLANETARY NEBULA",color:"#7fe0d0"},wd:{name:"\u767D\u77EE\u661F",nameEn:"WHITE DWARF",color:"#cfe4ff"},sn:{name:"\u8D85\u65B0\u661F",nameEn:"SUPERNOVA",color:"#ffffff"},ns:{name:"\u4E2D\u5B50\u661F",nameEn:"NEUTRON STAR",color:"#9fd8ff"},bh:{name:"\u9ED1\u6D1E",nameEn:"BLACK HOLE",color:"#ffb070"}},pt=(i,t,e,n,s,r)=>({p:i,age:t,R:e,T:n,M:s,...r});function Js(i){let t=oi(Number.isFinite(+i)?+i:1,Jh,jh),e=Gl(t),n=Yg(t),s=Zg(t),r=[],o=0,l,a=g=>{r.push(g),o=g.t1};{let g=t>=8?25e4:3e5;a({id:"cloud",t0:o,t1:o+g,weight:1,ageOffset:1,desc:"\u5BD2\u51B7\u81F4\u5BC6\u7684\u5206\u5B50\u4E91\u6838\u5728\u81EA\u8EAB\u5F15\u529B\u4E0B\u574D\u7F29\u3002\u81EA\u7531\u843D\u4F53\u65F6\u95F4\u7EA6\u6570\u5341\u4E07\u5E74\uFF0C\u7269\u8D28\u5411\u4E2D\u5FC3\u6C47\u805A\uFF0C\u5BC6\u5EA6\u4E0E\u6E29\u5EA6\u4E0D\u65AD\u5347\u9AD8\u3002",knots:[pt(0,o,12e3*ln,10,.01*t,{L:0}),pt(.45,o+.4*g,7e3*ln,11,.02*t,{L:0}),pt(.8,o+.85*g,2500*ln,16,.04*t,{L:.2*t}),pt(1,o+g,300*ln,40,.12*t,{L:2*t})],substages:[{p:0,name:"\u5F25\u6563\u5206\u5B50\u4E91",nameEn:"DIFFUSE CLOUD"},{p:.3,name:"\u81F4\u5BC6\u6838",nameEn:"DENSE CORE"},{p:.65,name:"\u5F15\u529B\u574D\u7F29",nameEn:"GRAVITATIONAL COLLAPSE"},{p:.92,name:"\u7B2C\u4E00\u6D41\u4F53\u9759\u529B\u6838",nameEn:"FIRST HYDROSTATIC CORE"}],remainingLabel:"\u8DDD\u539F\u6052\u661F\u5F62\u6210"})}let c=3e7*Math.pow(t,-1.6),h=Math.min(5e5*Math.pow(t,-.3),.4*c);{let g=8.5*Math.pow(t,.6),m=oi(3200+150*Math.log2(t),2900,4500),f=e.T*(.72+.21*Ci(5200,3400,e.T)),_=o,M=o+c;a({id:"protostar",t0:_,t1:M,weight:.9,ageOffset:1,desc:"\u88AB\u5438\u79EF\u7269\u8D28\u52A0\u70ED\u800C\u53D1\u5149\u7684\u539F\u6052\u661F\u3002\u4E2D\u5FC3\u5929\u4F53\u88AB\u6C14\u4F53\u5C18\u57C3\u5305\u5C42\u548C\u5438\u79EF\u76D8\u5305\u88F9\uFF0C\u4E24\u6781\u55B7\u51FA\u9AD8\u901F\u55B7\u6D41\uFF1B\u968F\u540E\u5728\u8D6B\u6C0F\u6536\u7F29\u4E2D\u7F13\u6162\u6536\u7F29\u3001\u5347\u6E29\u3002",knots:[pt(0,_,g,m,.12*t,{snap:!0}),pt(.3,_+h,4*Math.pow(t,.6),m+250,.9*t),pt(.62,_+h+.35*(c-h),1.5*e.R,f,.98*t),pt(1,M,e.R,e.T,t)],substages:[{p:0,name:"\u5438\u79EF\u4E0E\u7269\u8D28\u4E0B\u843D",nameEn:"ACCRETION \xB7 CLASS 0/I"},{p:.3,name:"\u8D6B\u6C0F\u6536\u7F29",nameEn:"HAYASHI CONTRACTION"},{p:.62,name:"\u8F90\u5C04\u6536\u7F29",nameEn:"HENYEY TRACK"}],remainingLabel:"\u8DDD\u4E3B\u5E8F"})}let u=t*(1-.03-.15*Ci(2,40,t)),d=e.R*Gg(t),p=e.L*Wg(t),v=vn(d,p);{let g=o,m=o+n;a({id:"ms",t0:g,t1:m,weight:1.45,ageOffset:1,desc:"\u6838\u5FC3\u6C22\u805A\u53D8\u4E3A\u6C26\uFF0C\u91CA\u653E\u7684\u80FD\u91CF\u4E0E\u5F15\u529B\u5E73\u8861\uFF0C\u6052\u661F\u5904\u4E8E\u957F\u671F\u7A33\u5B9A\u72B6\u6001\u3002\u8D28\u91CF\u8D8A\u5927\uFF0C\u5149\u5EA6\u8D8A\u9AD8\uFF0C\u71C3\u6599\u6D88\u8017\u8D8A\u5FEB\uFF0C\u5BFF\u547D\u4E5F\u8D8A\u77ED\u3002",knots:[pt(0,g,e.R,e.T,t),pt(1,m,d,v,u)],substages:[{p:0,name:"\u96F6\u9F84\u4E3B\u5E8F",nameEn:"ZERO-AGE MAIN SEQUENCE"},{p:.08,name:"\u6838\u5FC3\u6C22\u71C3\u70E7",nameEn:"CORE HYDROGEN BURNING"},{p:.85,name:"\u4E3B\u5E8F\u672B\u671F",nameEn:"TERMINAL-AGE MAIN SEQUENCE"}],remainingLabel:"\u8DDD\u4E3B\u5E8F\u7ED3\u675F"})}if(s==="wd"){let g=13e8*Math.pow(t,-2.7),m=1e8*Math.pow(t,-1.2),f=15e6*Math.pow(t,-.6),_=Hl(t),M=146*Math.pow(t,.9),b=Math.min(3500,3300+60*(t-1)),C=50*Math.pow(t,1.7),A=4700+450*Math.max(0,t-1.5),P=zl(C,A),N=Math.min(12e4,5500*Math.pow(t,1.5)),E=3050,S=zl(N,E),R=o,D=o+g+m+f,z=R+g,H=z+m,G=H+f,q=t<2.2;a({id:"giant",t0:R,t1:D,weight:1.9,ageOffset:1,desc:"\u6838\u5FC3\u6C22\u8017\u5C3D\u540E\uFF0C\u6052\u661F\u5305\u5C42\u5267\u70C8\u81A8\u80C0\u3001\u8868\u9762\u51B7\u5374\u53D8\u7EA2\u3002\u6C26\u71C3\u70E7\u5F00\u59CB\u540E\u6052\u661F\u77ED\u6682\u56DE\u843D\uFF0C\u968F\u540E\u6CBF\u6E10\u8FD1\u5DE8\u661F\u652F\u518D\u6B21\u81A8\u80C0\uFF0C\u5E76\u4F34\u968F\u5F3A\u70C8\u8109\u52A8\u548C\u7269\u8D28\u629B\u5C04\u3002",knots:[pt(0,R,d,v,u),pt(.14,R+.5*g,1.5*d,.88*v,u),pt(.46,z,M,b,.985*t),pt(.48,z+1e3,.9*M,b*1.02,.985*t),pt(.55,z+.12*m,P,A,.975*t),pt(.7,H,1.06*P,A*.985,.975*t),pt(.93,H+.88*f,S,E,_+.35*(.975*t-_)),pt(1,G,1.06*S,E-80,_+.06*(.975*t-_))],substages:[{p:0,name:"\u4E9A\u5DE8\u661F",nameEn:"SUBGIANT"},{p:.14,name:"\u7EA2\u5DE8\u661F\u652F",nameEn:"RED GIANT BRANCH"},{p:.46,name:q?"\u6C26\u95EA":"\u6C26\u70B9\u706B",nameEn:q?"HELIUM FLASH":"HELIUM IGNITION"},{p:.48,name:t<2.2?"\u7EA2\u56E2\u7C07":"\u84DD\u73AF \xB7 \u6C26\u71C3\u70E7",nameEn:t<2.2?"RED CLUMP":"BLUE LOOP \xB7 CORE He"},{p:.7,name:"\u6E10\u8FD1\u5DE8\u661F\u652F",nameEn:"ASYMPTOTIC GIANT BRANCH"},{p:.93,name:"\u70ED\u8109\u51B2\u4E0E\u8D85\u661F\u98CE",nameEn:"THERMAL PULSES \xB7 SUPERWIND"}],remainingLabel:"\u8DDD\u884C\u661F\u72B6\u661F\u4E91\u5F62\u6210"});let Q=ra(_);{let tt=o,lt=o+3e4;a({id:"pn",t0:tt,t1:lt,weight:1.15,ageOffset:1,desc:"\u6E10\u8FD1\u5DE8\u661F\u652F\u672B\u671F\u7684\u8D85\u661F\u98CE\u5C06\u5916\u5305\u5C42\u629B\u5411\u592A\u7A7A\u3002\u88F8\u9732\u51FA\u7684\u70BD\u70ED\u6838\u5FC3\u53D1\u51FA\u5F3A\u70C8\u7D2B\u5916\u8F90\u5C04\uFF0C\u7535\u79BB\u5E76\u7167\u4EAE\u81A8\u80C0\u7684\u6C14\u58F3\uFF0C\u5F62\u6210\u7EDA\u4E3D\u7684\u884C\u661F\u72B6\u661F\u4E91\u3002",knots:[pt(0,tt,1.06*S,E-80,_+.06*(.975*t-_)),pt(.18,tt+1e3,12,12e3,_+.03*(.975*t-_)),pt(.35,tt+4e3,.5,6e4,_+.005),pt(.55,tt+1e4,.1,11e4,_),pt(1,lt,1.6*Q,7e4,_)],substages:[{p:0,name:"\u5305\u5C42\u629B\u5C04",nameEn:"ENVELOPE EJECTION"},{p:.18,name:"\u540E\u6E10\u8FD1\u5DE8\u661F\u652F",nameEn:"POST-AGB"},{p:.35,name:"\u661F\u4E91\u7535\u79BB",nameEn:"IONIZATION"},{p:.55,name:"\u661F\u4E91\u81A8\u80C0",nameEn:"NEBULA EXPANSION"},{p:.9,name:"\u661F\u4E91\u5F25\u6563",nameEn:"DISPERSAL"}],remainingLabel:"\u8DDD\u767D\u77EE\u661F"})}a(su(o,_,1.6*Q,7e4,{weight:1,he:!1}))}if(s==="ns"||s==="bh"){let g=.1*n,m=Xg(t),f=t<15?3700:t<25?3600:3500,_=zl(m,f),M=t>=30?oi(6+.18*t,8,25):u*.8,b=t>=30,C=b&&t<60,A,P,N;{let R=C?.25*g:b?0:g,D=o,z=o+R;if(R>0){let H=C?[pt(0,D,d,v,u),pt(.5,D+.3*R,_,f,u*.97),pt(1,z,1.1*_,f-60,u*.9)]:[pt(0,D,d,v,u),pt(.1,D+.02*R,_,f,u*.97),pt(.9,D+.9*R,1.12*_,f-60,u*.85),pt(1,z,1.16*_,f-90,M)];A=H[H.length-1].R,P=H[H.length-1].T,N=H[H.length-1].M,a({id:"rsg",t0:D,t1:z,weight:C?.55:1.5,ageOffset:1,desc:"\u5927\u8D28\u91CF\u6052\u661F\u79BB\u5F00\u4E3B\u5E8F\u540E\u8FC5\u901F\u81A8\u80C0\u4E3A\u7EA2\u8D85\u5DE8\u661F\uFF0C\u534A\u5F84\u53EF\u8FBE\u592A\u9633\u7684\u6570\u767E\u81F3\u4E0A\u5343\u500D\u3002\u6838\u5FC3\u4F9D\u6B21\u70B9\u71C3\u6C26\u3001\u78B3\u3001\u6C16\u3001\u6C27\u3001\u7845\uFF0C\u5F62\u6210\u6D0B\u8471\u72B6\u58F3\u5C42\u7ED3\u6784\u3002",knots:H,substages:C?[{p:0,name:"\u8D6B\u6C0F\u7A7A\u9699",nameEn:"HERTZSPRUNG GAP"},{p:.5,name:"\u7EA2\u8D85\u5DE8\u661F",nameEn:"RED SUPERGIANT"}]:[{p:0,name:"\u8D6B\u6C0F\u7A7A\u9699",nameEn:"HERTZSPRUNG GAP"},{p:.1,name:"\u7EA2\u8D85\u5DE8\u661F",nameEn:"RED SUPERGIANT"},{p:.88,name:"\u58F3\u5C42\u71C3\u70E7",nameEn:"SHELL BURNING \xB7 ONION SKIN"},{p:.97,name:"\u6838\u5FC3\u574D\u7F29\u524D\u5915",nameEn:"PRE-COLLAPSE"}],remainingLabel:b?"\u8DDD\u6C83\u5C14\u592B\u2013\u62C9\u53F6\u661F":"\u8DDD\u8D85\u65B0\u661F\u7206\u53D1"})}else A=d,P=v,N=u}if(b){let R=C?.75*g:g,D=o,z=o+R,H=3.2+.03*t,G=Math.min(8e4,55e3+300*(t-30)),q=C?u*.9:u,Q=[pt(0,D,A,P,q),pt(.25,D+.2*R,H,G,M+.4*(q-M)),pt(.9,D+.9*R,.9*H,G+4e3,M*1.03),pt(1,z,.85*H,G+6e3,M)];A=Q[3].R,P=Q[3].T,N=M,a({id:"wr",t0:D,t1:z,weight:1.05,ageOffset:1,desc:"\u6781\u5F3A\u7684\u6052\u661F\u98CE\u5439\u6563\u4E86\u6C22\u5305\u5C42\uFF0C\u66B4\u9732\u51FA\u70BD\u70ED\u7684\u6C26\u3001\u78B3\u3001\u6C27\u6838\u5FC3\u3002\u6C83\u5C14\u592B\u2013\u62C9\u53F6\u661F\u8868\u9762\u6E29\u5EA6\u53EF\u8FBE\u6570\u4E07\u81F3\u5341\u4E07\u5EA6\uFF0C\u5E76\u4EE5\u6781\u9AD8\u901F\u7387\u635F\u5931\u8D28\u91CF\u3002",knots:Q,substages:[{p:0,name:"\u5265\u79BB\u6C22\u5305\u5C42",nameEn:"ENVELOPE STRIPPING"},{p:.25,name:"\u6C2E\u5E8F\u6C83\u5C14\u592B\u2013\u62C9\u53F6\u661F",nameEn:"WN SEQUENCE"},{p:.55,name:"\u78B3\u5E8F\u6C83\u5C14\u592B\u2013\u62C9\u53F6\u661F",nameEn:"WC SEQUENCE"},{p:.97,name:"\u6838\u5FC3\u574D\u7F29\u524D\u5915",nameEn:"PRE-COLLAPSE"}],remainingLabel:"\u8DDD\u8D85\u65B0\u661F\u7206\u53D1"})}let E=s==="ns"?1.4:.75*M;l=E;let S=s==="bh";{let D=o,z=o+3e4,H=86400,G=31557600,q=S?Ks*E/695700:Ri/695700,Q=S?[pt(.6,D+2,q,0,E,{L:1500*Math.pow(3,-5/3),snap:!0}),pt(.75,D+300,q,0,E,{L:1500*Math.pow(301,-5/3)}),pt(1,z,q,0,E,{L:1500*Math.pow(30001,-5/3)})]:[pt(.6,D+2,q,5e6,E,{snap:!0}),pt(.75,D+300,q,3e6,E),pt(1,z,q,1e6,E)];a({id:"sn",t0:D,t1:z,weight:1.5,ageOffset:1,desc:S?"\u6838\u5FC3\u8D28\u91CF\u8D85\u8FC7\u4E2D\u5B50\u661F\u6240\u80FD\u627F\u53D7\u7684\u6781\u9650\uFF0C\u5728\u4E0D\u5230\u4E00\u79D2\u5185\u574D\u7F29\u4E3A\u9ED1\u6D1E\u3002\u6FC0\u6CE2\u51B2\u7834\u6052\u661F\u8868\u9762\uFF0C\u629B\u5C04\u7269\u4EE5\u6BCF\u79D2\u4E0A\u4E07\u516C\u91CC\u7684\u901F\u5EA6\u98DE\u6563\uFF0C\u7559\u4E0B\u4E00\u4E2A\u9ED1\u6D1E\u3002":"\u94C1\u6838\u65E0\u6CD5\u7EE7\u7EED\u805A\u53D8\uFF0C\u5728\u4E0D\u5230\u4E00\u79D2\u5185\u574D\u7F29\u3002\u6FC0\u6CE2\u51B2\u7834\u6052\u661F\u8868\u9762\uFF0C\u629B\u5C04\u7269\u4EE5\u6BCF\u79D2\u4E0A\u4E07\u516C\u91CC\u7684\u901F\u5EA6\u98DE\u6563\uFF0C\u91CA\u653E\u7EA6 10\u2075\xB9 \u5C14\u683C\u7684\u80FD\u91CF\uFF0C\u6838\u5FC3\u7559\u4E0B\u4E2D\u5B50\u661F\u3002",knots:[pt(0,D,A,P,N),pt(.07,D+.5/G,A,P,N),pt(.09,D+10/G,A,P,N),pt(.11,D+7200/G,1.5*A,1e5,N),pt(.3,D+20*H/G,3*A,15e3,N),pt(.45,D+110*H/G,5*A,6e3,N),pt(.58,D+1.5,8*A,4e3,N),...Q],substages:[{p:0,name:"\u6838\u5FC3\u574D\u7F29",nameEn:"CORE COLLAPSE"},{p:.07,name:"\u6FC0\u6CE2\u7A81\u7834",nameEn:"SHOCK BREAKOUT"},{p:.11,name:"\u5149\u7403\u81A8\u80C0 \xB7 \u5E73\u53F0\u671F",nameEn:"PLATEAU \xB7 PHOTOSPHERE"},{p:.45,name:"\u661F\u4E91\u671F",nameEn:"NEBULAR PHASE"},{p:.6,name:"\u8D85\u65B0\u661F\u9057\u8FF9",nameEn:"SUPERNOVA REMNANT"}],remainingLabel:"\u8DDD\u9057\u8FF9\u9636\u6BB5\u7ED3\u675F"})}if(S){let R=o,D=o+1e9,z=Ks*E/695700,H=G=>1500*Math.pow(1+G,-5/3);a({id:"bh",t0:R,t1:D,weight:1.75,ageOffset:1,desc:"\u6052\u661F\u7684\u9057\u9AB8\u662F\u4E00\u4E2A\u9ED1\u6D1E\uFF1A\u5F15\u529B\u5F3A\u5230\u8FDE\u5149\u4E5F\u65E0\u6CD5\u9003\u9038\u3002\u56DE\u843D\u7269\u8D28\u5F62\u6210\u70BD\u70ED\u7684\u5438\u79EF\u76D8\u5E76\u9010\u6E10\u8017\u5C3D\uFF1B\u9ED1\u6D1E\u672C\u8EAB\u4E0D\u53D1\u5149\uFF0C\u53EA\u80FD\u901A\u8FC7\u5B83\u5BF9\u80CC\u666F\u661F\u5149\u9020\u6210\u7684\u5F15\u529B\u900F\u955C\u6548\u5E94\u88AB\u201C\u770B\u89C1\u201D\u3002",knots:[pt(0,R,z,0,E,{L:H(3e4)}),pt(.2,R+3e5,z,0,E,{L:H(3e5)}),pt(.5,R+1e7,z,0,E,{L:H(1e7)}),pt(1,D,z,0,E,{L:H(1e9)})],substages:[{p:0,name:"\u56DE\u843D\u5438\u79EF\u76D8",nameEn:"FALLBACK DISK"},{p:.45,name:"\u5438\u79EF\u8870\u51CF",nameEn:"ACCRETION DECAY"},{p:.75,name:"\u5B64\u7ACB\u9ED1\u6D1E",nameEn:"ISOLATED BLACK HOLE"}],remainingLabel:"\u8DDD\u5438\u79EF\u76D8\u6D88\u5931"})}else{let R=o,D=o+3e8;a({id:"ns",t0:R,t1:D,weight:1.6,ageOffset:1,desc:"\u4E00\u9897\u76F4\u5F84\u7EA6 20 \u516C\u91CC\u7684\u81F4\u5BC6\u4E2D\u5B50\u661F\uFF0C\u521D\u59CB\u81EA\u8F6C\u5468\u671F\u4EC5\u6570\u5341\u6BEB\u79D2\u3002\u5F3A\u78C1\u573A\u9A71\u52A8\u4E24\u675F\u8F90\u5C04\u968F\u81EA\u8F6C\u626B\u8FC7\u7A7A\u95F4\uFF0C\u50CF\u706F\u5854\u4E00\u6837\u4EA7\u751F\u8109\u51B2\uFF1B\u968F\u540E\u81EA\u8F6C\u51CF\u6162\u3001\u9010\u6E10\u51B7\u5374\u3002",knots:[pt(0,R,Ri/695700,1e6,1.4),pt(.3,R+1e6,Ri/695700,3e5,1.4),pt(.62,R+1e7,Ri/695700,12e4,1.4),pt(1,D,Ri/695700,4e4,1.4)],substages:[{p:0,name:"\u8109\u51B2\u661F",nameEn:"PULSAR"},{p:.45,name:"\u81EA\u8F6C\u51CF\u6162",nameEn:"SPIN-DOWN"},{p:.7,name:"\u51B7\u5374",nameEn:"COOLING"}],remainingLabel:"\u8DDD\u8109\u51B2\u661F\u7184\u706D"})}}if(s==="wd-he"){let g=Hl(t),m=ra(g);a(su(o,g,1.6*m,6e4,{weight:1,he:!0,from:{R:d,T:v,M:u}}))}return Qg(t,r,{Z:e,tMS:n,fate:s,remnantMass:l})}function su(i,t,e,n,{weight:s,he:r,from:o}){let l=ra(t),a=ru(e,n),c=v=>a*Math.pow(1+v/31e5,-1.4),h=1e10,u=i,d=i+h,p;return r?p=[pt(0,u,o.R,o.T,o.M),pt(.06,u+1e9,e,n,t),pt(.22,u+2*1e9,l,vn(l,c(1e7)),t),pt(.48,u+3*1e9,l,vn(l,c(1e8)),t),pt(.74,u+6*1e9,l,vn(l,c(1e9)),t),pt(1,d,l,vn(l,c(1e10)),t)]:p=[pt(0,u,e,n,t),pt(.03,u+1e5,l,vn(l,c(1e5)),t),pt(.22,u+1e7,l,vn(l,c(1e7)),t),pt(.48,u+1e8,l,vn(l,c(1e8)),t),pt(.74,u+1e9,l,vn(l,c(1e9)),t),pt(1,d,l,vn(l,c(1e10)),t)],{id:"wd",t0:u,t1:d,weight:s,ageOffset:1,desc:r?"\u8D28\u91CF\u592A\u5C0F\u7684\u6052\u661F\u65E0\u6CD5\u70B9\u71C3\u6C26\u3002\u6C22\u8017\u5C3D\u540E\u6574\u9897\u661F\u76F4\u63A5\u6536\u7F29\u4E3A\u6C26\u767D\u77EE\u661F\uFF0C\u4E0D\u518D\u7ECF\u5386\u7EA2\u5DE8\u661F\u9636\u6BB5\uFF0C\u4EC5\u9760\u6B8B\u4F59\u70ED\u91CF\u7F13\u6162\u51B7\u5374\u3002":"\u7535\u5B50\u7B80\u5E76\u538B\u652F\u6491\u7684\u81F4\u5BC6\u6B8B\u9AB8\uFF0C\u8D28\u91CF\u7EA6\u4E3A\u592A\u9633\u7684\u4E00\u534A\u800C\u5927\u5C0F\u4EC5\u4E0E\u5730\u7403\u76F8\u5F53\u3002\u5B83\u4E0D\u518D\u53D1\u751F\u6838\u805A\u53D8\uFF0C\u53EA\u9760\u6B8B\u4F59\u70ED\u91CF\u5728\u6570\u767E\u4EBF\u5E74\u4E2D\u7F13\u6162\u51B7\u5374\u3001\u53D8\u6697\u3001\u53D8\u7EA2\u3002",knots:p,substages:r?[{p:0,name:"\u6536\u7F29\u4E3A\u6C26\u767D\u77EE\u661F",nameEn:"CONTRACTION"},{p:.06,name:"\u70ED\u767D\u77EE\u661F",nameEn:"HOT WHITE DWARF"},{p:.4,name:"\u51B7\u5374",nameEn:"COOLING"},{p:.74,name:"\u51B7\u767D\u77EE\u661F",nameEn:"COLD WHITE DWARF"}]:[{p:0,name:"\u70ED\u767D\u77EE\u661F",nameEn:"HOT WHITE DWARF"},{p:.22,name:"\u51B7\u5374",nameEn:"COOLING"},{p:.74,name:"\u51B7\u767D\u77EE\u661F",nameEn:"COLD WHITE DWARF"}],remainingLabel:"\u672C\u9636\u6BB5\u5269\u4F59"}}function Qg(i,t,{Z:e,tMS:n,fate:s,remnantMass:r}){let o=t.reduce((g,m)=>g+m.weight,0),l=0;t.forEach((g,m)=>{g.index=m,g.s0=l/o,l+=g.weight,g.s1=l/o,g.duration=g.t1-g.t0,g.meta=jg[g.id],g.name=g.meta.name,g.nameEn=g.meta.nameEn;let f=g.ageOffset??1;g.ageAt=cs(g.knots.map(_=>_.p),g.knots.map(_=>Math.log(_.age-g.t0+f)))}),t[t.length-1].s1=1;let a=[],c=null;for(let g of t)for(let m of g.knots){let f=g.s0+m.p*(g.s1-g.s0);!c||m.snap?(c={xs:[],logR:[],logT:[],logM:[],logL:[],explicitL:!0},a.push(c)):f<=c.xs[c.xs.length-1]+1e-9&&(c.xs.pop(),c.logR.pop(),c.logT.pop(),c.logM.pop(),c.logL.length>c.xs.length&&c.logL.pop(),c.explicitL=!0),c.xs.push(f),c.logR.push(Math.log(m.R)),c.logT.push(Math.log(Math.max(m.T,1))),c.logM.push(Math.log(m.M)),m.L===void 0?c.explicitL=!1:c.logL.push(Math.log(Math.max(m.L,1e-30)))}for(let g of a)g.fR=cs(g.xs,g.logR),g.fT=cs(g.xs,g.logT),g.fM=cs(g.xs,g.logM),g.explicitL&&(g.fL=cs(g.xs,g.logL)),g.s0=g.xs[0],g.s1=g.xs[g.xs.length-1];let h=t.find(g=>g.id==="ms").t0,u=t[t.length-1].t1,d=r??Hl(i),p={"wd-he":["\u6C26\u767D\u77EE\u661F","HELIUM WHITE DWARF"],wd:["\u78B3\u6C27\u767D\u77EE\u661F","C\u2013O WHITE DWARF"],ns:["\u4E2D\u5B50\u661F","NEUTRON STAR"],bh:["\u9ED1\u6D1E","BLACK HOLE"]},v={M0:i,Z:e,tMS:n,fate:s,phases:t,endAge:u,tZams:h,remnantMass:d,remnantRadiusKm:s==="ns"?Ri:s==="bh"?Ks*d:ra(d)*695700,fateName:p[s][0],fateNameEn:p[s][1],spectral:Jg(e.T),beyondUniverse:h>Zh,totalWeight:o};return v.sample=g=>tv(v,a,g),v.hrPath=(g=720)=>ev(v,g),v.phaseAt=g=>au(v,g),v}function au(i,t){t=Number.isFinite(t)?oi(t,0,1):0;let e=i.phases;for(let n=0;n<e.length;n++)if(t<e[n].s1||n===e.length-1)return e[n];return e[e.length-1]}function tv(i,t,e){let n=Number.isFinite(e)?oi(e,0,1):0,s=au(i,n),r=oi((n-s.s0)/(s.s1-s.s0),0,1),o=s.ageOffset??1,l=s.t0+Math.exp(s.ageAt(r))-o,a=t[t.length-1],c=t.length-1;for(let _=0;_<t.length;_++)if(n<t[_].s1||_===t.length-1){a=t[_],c=_;break}let h=Math.exp(a.fR(n)),u=Math.exp(a.fT(n)),d=Math.exp(a.fM(n)),p,v=!1;a.explicitL?(p=Math.exp(a.fL(n)),v=!0):p=ru(h,u),s.id==="bh"&&(u=0,v=!0);let g=0;for(let _=0;_<s.substages.length;_++)r>=s.substages[_].p&&(g=_);let m=s.substages[g],f={s:n,age:l,phase:s,phaseIndex:s.index,p:r,substage:m,substageIndex:g,group:c,M:d,R:h,T:u,L:p,explicitL:v,logT:u>0?Math.log10(u):NaN,logL:p>0?Math.log10(p):NaN,remaining:{toNext:Math.max(0,s.t1-l),toEnd:Math.max(0,i.endAge-l),label:s.remainingLabel},extras:[]};return f.extras=nv(i,f),f}function ev(i,t){let e=[],n=null;for(let s=0;s<=t;s++){let r=s/t,o=i.sample(r),l=o.T>=1e3&&o.L>0;e.push({s:r,ok:l,logT:l?o.logT:NaN,logL:l?o.logL:NaN,phase:o.phaseIndex,group:o.group,snap:!!n&&n.ok&&l&&(o.group!==n.group||Math.abs(n.logT-o.logT)>.45||Math.abs(n.logL-o.logL)>2)}),n=e[e.length-1]}return e}function nv(i,t){let{phase:e,p:n,M:s,R:r}=t,o=i.M0,l=[],a=(c,h,u,d,p,v=2)=>l.push({key:c,label:h,labelEn:u,value:d,unit:p,digits:v});switch(e.id){case"cloud":{a("coreR","\u4E91\u6838\u534A\u5F84","CORE RADIUS",r/ln,"AU",0);let c=1e4*Math.pow(12e3*ln/r,1.5);a("dens","\u6570\u5BC6\u5EA6","NUMBER DENSITY",c,"cm\u207B\xB3",1);break}case"protostar":{let c=n<.3?.78*o/(5e5*Math.pow(o,-.3)):0;a("mdot","\u5438\u79EF\u7387","ACCRETION RATE",c,"M\u2609/yr",1),a("disk","\u5438\u79EF\u76D8","DISK",n<.75?1:0,"",0);break}case"ms":{let c=oi((t.age-e.t0)/e.duration,0,1);a("fuel","\u6838\u5FC3\u6C22\u5269\u4F59","CORE H REMAINING",(1-c)*100,"%",0),a("rot","\u81EA\u8F6C\u5468\u671F","ROTATION PERIOD",$g(o),"\u5929",1);break}case"giant":{let c=0;n>=.93?c=1e-4*Ci(.93,1,n):n>=.7?c=1e-7*Math.pow(10,2.5*Ci(.7,.93,n)):n>=.14&&(c=2e-8*Ci(.14,.46,n)),a("mdot","\u8D28\u91CF\u635F\u5931\u7387","MASS-LOSS RATE",c,"M\u2609/yr",1),n>=.7&&a("puls","\u8109\u52A8\u5468\u671F","PULSATION PERIOD",120*Math.pow(o,-.6)*(.6+.8*Ci(.7,.93,n)),"\u5929",0);break}case"pn":{let c=t.age-e.t0;a("nebR","\u661F\u4E91\u534A\u5F84","NEBULA RADIUS",25*c/$h,"pc",3),a("vexp","\u81A8\u80C0\u901F\u5EA6","EXPANSION SPEED",25,"km/s",0);break}case"wd":{let c=Math.max(0,t.age-e.t0);a("cool","\u51B7\u5374\u5E74\u9F84","COOLING AGE",c,"yr",2),a("dens","\u5E73\u5747\u5BC6\u5EA6","MEAN DENSITY",s*198847e25/(4/3*Math.PI*Math.pow(r*6957e5,3))/1e3,"kg/cm\xB3",1);break}case"rsg":{a("mdot","\u8D28\u91CF\u635F\u5931\u7387","MASS-LOSS RATE",2e-6*Ci(.05,.5,n),"M\u2609/yr",1);break}case"wr":{a("mdot","\u8D28\u91CF\u635F\u5931\u7387","MASS-LOSS RATE",1e-5,"M\u2609/yr",1),a("env","\u6C22\u5305\u5C42","H ENVELOPE",Math.max(0,1-n/.15),"",2);break}case"sn":{let c=Math.max(0,t.age-e.t0),h=.010227*c,u=8.4*Math.pow(c/1e4,.4),d=c<150?1e4:3913*Math.pow(c/150,-.6);a("shockV","\u6FC0\u6CE2\u901F\u5EA6","SHOCK SPEED",d,"km/s",0),a("shockR","\u6FC0\u6CE2\u534A\u5F84","SHOCK RADIUS",Math.min(h,u),"pc",3),a("energy","\u7206\u53D1\u80FD\u91CF","EXPLOSION ENERGY",1,"\xD710\u2075\xB9 erg",0);break}case"ns":{let c=Math.max(0,t.age-i.phases[i.phases.length-1].t0+3e4),h=.03*Math.sqrt(1+2*c/1300);a("spin","\u81EA\u8F6C\u5468\u671F","SPIN PERIOD",h*1e3,"ms",2),a("B","\u78C1\u573A\u5F3A\u5EA6","MAGNETIC FIELD",34e11,"G",1),a("age","\u7279\u5F81\u5E74\u9F84","CHARACTERISTIC AGE",c/2,"yr",2);break}case"bh":{let c=Math.max(0,t.age-e.t0+3e4);a("rs","\u4E8B\u4EF6\u89C6\u754C\u534A\u5F84","EVENT HORIZON",Ks*s,"km",1),a("mdot","\u5438\u79EF\u7387","ACCRETION RATE",1e-6*Math.pow(1+c,-5/3),"M\u2609/yr",1);break}}return l}var iv=170,Wl=[.25,.5,1,2,4],lu=3.2,sv={radius:9,flash:12,exposure:4.5,temp:5,spinRate:2,beam:2,disk:2};function cu(i,t,e,n){for(let s in t){let r=t[s],o=i[s];if(typeof r=="number")n||typeof o!="number"||!Number.isFinite(o)?i[s]=r:i[s]=o+(r-o)*(1-Math.exp(-(sv[s]||lu)*e));else if(Array.isArray(r))if(!Array.isArray(o)||n)i[s]=r.slice();else{let l=1-Math.exp(-lu*e);for(let a=0;a<r.length;a++)o[a]+=(r[a]-o[a])*l}else r&&typeof r=="object"?((!o||typeof o!="object")&&(i[s]={}),cu(i[s],r,e,n)):i[s]=r}}var oa=class{constructor(t){this.canvas=t,this.pipeline=new Zo(t);let e=this.pipeline;this.bbTex=Xh(),this.noiseTex=qh(64),this.sky=Yh({noiseTex:this.noiseTex,bbTex:this.bbTex,camUniforms:e.camUniforms}),e.scene.add(this.sky.mesh),this.compact=new ta({noiseTex:this.noiseTex,bbTex:this.bbTex,camUniforms:e.camUniforms}),e.scene.add(this.compact.bhMesh),e.scene.add(this.compact.spinGroup),this.star=new Ko({bbTex:this.bbTex,noiseTex:this.noiseTex}),e.scene.add(this.star.group),this.rings=new ia,e.scene.add(this.rings.mesh),this.supernova=new jo({noiseTex:this.noiseTex,bbTex:this.bbTex}),e.scene.add(this.supernova.group),this.volume=new Jo({noiseTex:this.noiseTex,camUniforms:e.camUniforms}),e.volume=this.volume,this.rig=new sa(e.camera,t),this.M0=1,this.track=Js(this.M0),this.ctx=kl(this.track),this.s=0,this.playing=!1,this.started=!1,this.speed=1,this.tReal=0,this.snapNext=!0,this.v=null,this.st=this.track.sample(0),this.anchors=this.rings.anchors,this.listeners={},this.stats={fps:60,frameMs:16.7,quality:e.qualityName,autoQuality:!0,frames:0},this._fpsAcc=0,this._fpsFrames=0,this._low=0,this._high=0,this._noUpUntil=0,this._clock=0,this.last=0,this.running=!1,this.safeBottom=150,this.ui=null,e.onQualityChange=(n,s)=>this._applyQuality(n,s),this._applyQuality(e.quality,e.qualityName)}on(t,e){var n;((n=this.listeners)[t]||(n[t]=[])).push(e)}emit(t,...e){for(let n of this.listeners[t]||[])n(...e)}_applyQuality(t,e){this.volume.setSteps(t.volSteps),this.star.setDetail(t.starDetail),this.compact.setSteps(t.volSteps>=56?150:t.volSteps>=40?120:90);let n=this.star.wind.geometry.getAttribute("aSeed").count;this.star.wind.geometry.setDrawRange(0,Math.round(n*t.particles));let s=this.supernova.ejecta.geometry.getAttribute("aSeed").count;this.supernova.ejecta.geometry.setDrawRange(0,Math.round(s*t.particles)),this.stats.quality=e,this.emit("quality",e)}resize(t,e){this.cssW=t,this.cssH=e,this.pipeline.resize(t,e)}setQuality(t,e=!0){qs[t]&&(e&&(this.stats.autoQuality=!1),this.pipeline.setQuality(t))}setAutoQuality(t){this.stats.autoQuality=!!t}setMass(t){let e=Number(t);if(!Number.isFinite(e))return;let n=le(e,.1,100);n!==this.M0&&(this.M0=n,this.track=Js(n),this.ctx=kl(this.track),this.s=0,this.snapNext=!0,this.rig.kick(),this.emit("track",this.track))}setS(t,{snap:e=!0}={}){this.s=le(Number.isFinite(t)?t:0,0,1),e&&(this.snapNext=!0,this.rig.kick())}play(){this.s>=1&&(this.s=0),this.playing=!0,this.started=!0,this.emit("play")}pause(){this.playing=!1,this.emit("pause")}toggle(){this.playing?this.pause():this.play()}reset(){this.setS(0),this.playing=!0,this.started=!0,this.emit("reset")}setSpeed(t){let e=Number(t);this.speed=Number.isFinite(e)?le(e,.05,20):1}jumpPhase(t){let e=this.track.phases,n=this.track.phaseAt(this.s).index,s=le(n+t,0,e.length-1);this.setS(e[s].s0+1e-4),this.emit("phase",e[s])}jumpToPhase(t){let e=this.track.phases[t];e&&(this.setS(e.s0+1e-4),this.emit("phase",e))}start(){this.running=!0,this.last=performance.now();let t=e=>{if(!this.running)return;requestAnimationFrame(t);let n=(e-this.last)/1e3;this.last=e;let s=Math.min(.1,Math.max(0,n));this._stats(n),this.step(s),this.render(s)};requestAnimationFrame(t)}_stats(t){t<=0||t>.5||(this._clock+=t,this._fpsAcc+=t,this._fpsFrames++,this.stats.frames++,this._fpsAcc>=1&&(this.stats.fps=this._fpsFrames/this._fpsAcc,this.stats.frameMs=1e3/this.stats.fps,this._fpsAcc=0,this._fpsFrames=0,this.stats.autoQuality&&document.visibilityState==="visible"&&this._adapt()))}_adapt(){let t=this.stats.fps;t<40?(this._low++,this._high=0):t>57?(this._high++,this._low=0):(this._low=0,this._high=0);let e=wi.indexOf(this.pipeline.qualityName);this._low>=2&&e>0?(this.pipeline.setQuality(wi[e-1]),this._noUpUntil=this._clock+45,this._low=0,this.emit("autoquality",-1)):this._high>=6&&e<wi.indexOf("high")&&this._clock>this._noUpUntil&&(this.pipeline.setQuality(wi[e+1]),this._noUpUntil=this._clock+20,this._high=0,this.emit("autoquality",1))}step(t){this.playing&&(this.s+=t*this.speed/iv,this.s>=1&&(this.s=1,this.playing=!1,this.emit("end",this.track)));let e=this.st.phase;this.st=this.track.sample(this.s),this.st.phase!==e&&this.emit("phase",this.st.phase);let n=nu(this.st,this.ctx);iu(n),this.v?(cu(this.v,n,t,this.snapNext),this.snapNext=!1):(this.v=n,this.snapNext=!1)}render(t){let e=this.v,n=this.pipeline;this.tReal+=t*(this.playing?1:.5);let s=this.tReal,r=n.height/(2*this.rig.tanHalf);this.sky.uniforms.uSkyGain.value=e.skyGain,this.star.update(t,s,e.star,n.camera,r),this.volume.update(s,e),this.supernova.update(s,e,r),this.compact.update(t,s,e,n.camera,r),this.rig.update(t,e.frame),this.anchors=this.rings.update(e,n.camera,this.cssW||1280,this.cssH||720,this.rig.tanHalf,this.safeBottom);let o=n.finalUniforms;o.uExposure.value=e.exposure,n.render(s),this.ui&&this.ui.update(this)}accentColor(){let t=this.st.T>0?this.st.T:this.st.phase.id==="bh"?4200:3e4;return Wh(le(t,2200,3e4),1.15,1)}};var hu={"-":"\u207B","+":"",0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079"},rv=i=>String(i).split("").map(t=>t in hu?hu[t]:t).join(""),ov=31557600;function We(i,t=3){if(!Number.isFinite(i))return"\u2014";let e=Math.abs(i);if(e===0)return"0";if(e>=1e5||e<.001){let s=Math.floor(Math.log10(e)),r=i/Math.pow(10,s);return`${uu(r.toFixed(Math.max(0,t-1)))}\xD710${rv(s)}`}let n=i.toPrecision(t);return n.includes("e")?Number(i).toLocaleString("en-US",{maximumSignificantDigits:t}):uu(n)}function uu(i){return i.includes(".")?i.replace(/\.?0+$/,""):i}function aa(i){return Number.isFinite(i)?Math.round(i).toLocaleString("en-US"):"\u2014"}function hs(i){if(!Number.isFinite(i))return"\u2014";if(i<0&&(i=0),i>=1e8)return`${We(i/1e8,3)} \u4EBF\u5E74`;if(i>=1e4)return`${We(i/1e4,3)} \u4E07\u5E74`;if(i>=1)return`${We(i,3)} \u5E74`;let t=i*365.25;if(t>=1)return`${We(t,3)} \u5929`;let e=i*ov;return e>=1?`${We(e,3)} \u79D2`:"< 1 \u79D2"}var Xl=i=>hs(Math.max(0,i));function la(i){return Number.isFinite(i)?i>=10?i.toFixed(1):(i>=1,i.toFixed(2)):"\u2014"}function du(i){return Number.isFinite(i)?(i>=1e5||i>0&&i<.001,We(i,3)):"\u2014"}function ca(i){return Number.isFinite(i)?(i>=0?"+":"\u2212")+Math.abs(i).toFixed(2):"\u2014"}var fu=4.65,av=3.25,pu=-5.2,lv=6.6,mu={"-":"\u207B",0:"\u2070",1:"\xB9",2:"\xB2",3:"\xB3",4:"\u2074",5:"\u2075",6:"\u2076",7:"\u2077",8:"\u2078",9:"\u2079"},gu=i=>String(i).split("").map(t=>t in mu?mu[t]:t).join(""),ua=["#8fb4ff","#ffb673","#7fe0c4","#ff8fa8"],ha=null;function cv(){if(!ha){ha=[];for(let i=0;i<=80;i++){let t=.1*Math.pow(1e3,i/80),e=Gl(t);ha.push({M:t,logT:Math.log10(e.T),logL:Math.log10(e.L)})}}return ha}var js=class{constructor(t,{compact:e=!1}={}){this.canvas=t,this.ctx=t.getContext("2d"),this.compact=e,this.tracks=[],this.cursor=null,this.dirty=!0,this._w=0,this._h=0,this._dpr=1,this.margin=e?{l:40,r:14,t:14,b:30}:{l:34,r:10,t:12,b:24}}setTracks(t){this.tracks=t.map(e=>({...e,path:e.path||e.track.hrPath(e.active?720:360)})),this.dirty=!0}setCursor(t,e){(!this.cursor||Math.abs(this.cursor.s-t)>4e-4||this.cursor.st.phase!==e.phase)&&(this.cursor={s:t,st:e},this.dirty=!0)}resize(){let t=Math.min(window.devicePixelRatio||1,2),e=this.canvas.clientWidth,n=this.canvas.clientHeight;return!e||!n||e===this._w&&n===this._h&&t===this._dpr?!1:(this._w=e,this._h=n,this._dpr=t,this.canvas.width=Math.round(e*t),this.canvas.height=Math.round(n*t),this.dirty=!0,!0)}X(t){let e=this.margin;return e.l+(fu-t)/(fu-av)*(this._w-e.l-e.r)}Y(t){let e=this.margin;return this._h-e.b-(t-pu)/(lv-pu)*(this._h-e.t-e.b)}pick(t,e,n=16){let s=this.tracks.find(d=>d.active);if(!s)return null;let r=this.margin,o=r.l,l=this._w-r.r,a=r.t,c=this._h-r.b,h=null,u=n*n;for(let d of s.path){if(!d.ok)continue;let p=this.X(d.logT),v=this.Y(d.logL);if(p<o||p>l||v<a||v>c)continue;let g=p-t,m=v-e,f=g*g+m*m;f<u&&(u=f,h=d)}return h}draw(t=!1){if(!this.resize()&&!this.dirty&&!t||!this._w||!this._h)return;this.dirty=!1;let n=this.ctx,s=this._w,r=this._h,o=this.margin;n.setTransform(this._dpr,0,0,this._dpr,0,0),n.clearRect(0,0,s,r);let l=o.l,a=s-o.r,c=o.t,h=r-o.b,u=getComputedStyle(document.documentElement).getPropertyValue("--mono")||"monospace";n.lineWidth=1,n.font=`10px ${u}`,n.textBaseline="middle";for(let f=-5;f<=6;f++){let _=Math.round(this.Y(f))+.5;_<c||_>h||(n.strokeStyle=f===0?"rgba(255,255,255,0.16)":"rgba(255,255,255,0.06)",n.beginPath(),n.moveTo(l,_),n.lineTo(a,_),n.stroke(),f%2===0&&(n.fillStyle="rgba(238,242,248,0.42)",n.textAlign="right",n.fillText(f===0?"1":`10${gu(f)}`,l-6,_)))}for(let f=3;f<=4;f+=.5){let _=Math.round(this.X(f))+.5;n.strokeStyle="rgba(255,255,255,0.06)",n.beginPath(),n.moveTo(_,c),n.lineTo(_,h),n.stroke(),n.fillStyle="rgba(238,242,248,0.42)",n.textAlign="center",n.fillText(`10${gu(f)}`,_,h+11)}n.fillStyle="rgba(238,242,248,0.40)",n.textAlign="left",n.fillText("L / L\u2609",l-28,c-4),n.textAlign="right",n.fillText("T / K   \u2190 \u70ED",a,h+22);let d=cv();n.strokeStyle="rgba(255,255,255,0.20)",n.lineWidth=1,n.beginPath(),d.forEach((f,_)=>{let M=this.X(f.logT),b=this.Y(f.logL);_?n.lineTo(M,b):n.moveTo(M,b)}),n.stroke(),n.fillStyle="rgba(238,242,248,0.34)",n.textAlign="left";for(let f of[1,10,100]){let _=d.find(M=>M.M>=f);n.fillText(`${f}`,this.X(_.logT)+5,this.Y(_.logL)+7)}n.fillText("\u96F6\u9F84\u4E3B\u5E8F",this.X(d[0].logT)-4,this.Y(d[0].logL)-9),n.lineJoin="round",n.lineCap="round";let p=this.cursor?this.cursor.s:0,v=this.tracks.length>1;n.save(),n.beginPath(),n.rect(l,c,a-l,h-c),n.clip();for(let f of this.tracks)f.active||(n.globalAlpha=.85,n.lineWidth=1.3,this._strokePath(n,f.path,0,1,f.color||ua[0]),n.globalAlpha=1);let g=this.tracks.find(f=>f.active);if(g){let f=v?g.color:null;n.lineWidth=1.1,n.globalAlpha=.38,this._strokePath(n,g.path,0,1,f),n.globalAlpha=1,n.lineWidth=1.9,this._strokePath(n,g.path,0,p,f)}n.restore();let m=this.cursor&&this.cursor.st;if(m&&m.T>=1e3&&m.L>0){let f=this.X(m.logT),_=this.Y(m.logL),M=f>=l&&f<=a&&_>=c&&_<=h,b=Math.min(a,Math.max(l,f)),C=Math.min(h,Math.max(c,_)),A=getComputedStyle(document.documentElement).getPropertyValue("--accent").trim()||"#ffd9a0";if(n.globalAlpha=M?1:.5,M){let P=n.createRadialGradient(b,C,0,b,C,16);P.addColorStop(0,A+"aa"),P.addColorStop(1,A+"00"),n.fillStyle=P,n.beginPath(),n.arc(b,C,16,0,Math.PI*2),n.fill()}n.fillStyle="#fff",n.beginPath(),n.arc(b,C,3.2,0,Math.PI*2),n.fill(),n.strokeStyle=A,n.lineWidth=1.4,n.beginPath(),n.arc(b,C,6.2,0,Math.PI*2),n.stroke(),n.globalAlpha=1}}_strokePath(t,e,n,s,r){if(!(s<=n))for(let o of this._runs(e)){let l=o.pts;if(l[l.length-1].s<n||l[0].s>s)continue;t.strokeStyle=r||this._phaseColor(o.phase),t.beginPath();let a=!1;for(let c=0;c<l.length;c++){let h=l[c];if(h.s<n)continue;if(h.s>s){let p=l[c-1];if(p&&a){let v=(s-p.s)/(h.s-p.s);t.lineTo(this.X(p.logT+(h.logT-p.logT)*v),this.Y(p.logL+(h.logL-p.logL)*v))}break}let u=this.X(h.logT),d=this.Y(h.logL);a?t.lineTo(u,d):(t.moveTo(u,d),a=!0)}a&&t.stroke()}}_runs(t){if(t._runs)return t._runs;let e=[],n=null;for(let s of t){if(!s.ok){n=null;continue}(!n||s.snap||s.phase!==n.phase)&&(n={phase:s.phase,pts:[]},e.push(n)),n.pts.push(s)}return t._runs=e,e}_phaseColor(t){let e=this.tracks.find(s=>s.active),n=e&&e.track.phases[t];return n?n.meta.color:"#ffffff"}};var Qe={play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19.5 12z"/></svg>',pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.6v14H7zM13.4 5H17v14h-3.6z"/></svg>',prev:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 5h2.2v14H6zM20 5.4v13.2L9.4 12z"/></svg>',next:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.8 5H18v14h-2.2zM4 5.4v13.2L14.6 12z"/></svg>',reset:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4.5a7.5 7.5 0 1 1-7.1 5.1l1.7.6A5.7 5.7 0 1 0 12 6.3V9L7.6 5.4 12 1.8z"/></svg>',camera:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 7.5h10a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2h-10a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M15.5 11.2l5-2.9v9.4l-5-2.9z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/><circle cx="8.5" cy="13" r="2.3" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',compare:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.5 18.5c3.5-9 7.5-10.5 17-12M3.5 12.5c5 3 9 2.5 17 6.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>',quality:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h11M19 17h1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="15" cy="7" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="9" cy="12" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/><circle cx="17" cy="17" r="1.8" fill="none" stroke="currentColor" stroke-width="1.5"/></svg>',full:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>',help:'<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M9.6 9.6a2.5 2.5 0 1 1 3.6 2.3c-.8.5-1.2 1-1.2 2" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/><circle cx="12" cy="16.8" r="0.9"/></svg>',panel:'<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3.5" y="4.5" width="17" height="15" rx="2" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M14.5 4.5v15" stroke="currentColor" stroke-width="1.5"/></svg>',close:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>'},hv=`<svg class="brand-mark" viewBox="0 0 32 32" aria-hidden="true">
  <ellipse cx="16" cy="16" rx="13.2" ry="5.4" transform="rotate(-24 16 16)" fill="none" stroke="currentColor" stroke-width="1"/>
  <circle cx="16" cy="16" r="4.6" fill="currentColor"/>
  <circle cx="27.4" cy="10.9" r="1.5" fill="currentColor"/>
</svg>`,vu=[.3,1,8,20,60],uv=[{lo:.1,hi:.5,name:"\u6C26\u767D\u77EE\u661F"},{lo:.5,hi:8,name:"\u78B3\u6C27\u767D\u77EE\u661F"},{lo:8,hi:25,name:"\u4E2D\u5B50\u661F"},{lo:25,hi:100,name:"\u9ED1\u6D1E"}],ql={low:"\u4F4E",medium:"\u4E2D",high:"\u9AD8",ultra:"\u6781\u81F4"},dv=[.3,1,3,8,20,60,100],Yl=-1,xu=2,Qs=i=>(Math.log10(i)-Yl)/(xu-Yl)*100;function _u(i){let t=document.getElementById("hud"),e=document.getElementById("labels"),n=document.getElementById("intro"),s=document.documentElement,r=(T,O=t)=>O.querySelector(T),o=(T,O)=>{T._t!==O&&(T._t=O,T.textContent=O)},l=(T,O)=>{T._h!==O&&(T._h=O,T.innerHTML=O)},a=(T,O)=>{T.hidden===O&&(T.hidden=!O)};t.innerHTML=`
  <div class="scrim"></div>
  <header class="brand">${hv}<div class="brand-text"><b>STELLAR</b><span>\u6052\u661F\u7684\u4E00\u751F</span></div></header>

  <section class="phase" id="phase" aria-live="polite">
    <div class="phase-idx" data-k="idx"></div>
    <h1 class="phase-name" data-k="name"></h1>
    <div class="phase-en" data-k="en"></div>
    <div class="phase-sub"><span data-k="sub"></span><em data-k="suben"></em></div>
    <p class="phase-desc" data-k="desc"></p>
    <div class="phase-prog"><div class="bar"><i data-k="bar"></i></div><span data-k="pct"></span></div>
  </section>

  <aside class="side" id="side">
    <section class="panel params">
      <header class="panel-head"><h2>\u5B9E\u65F6\u7269\u7406\u53C2\u6570</h2><span class="tag">\u79D1\u666E\u7EA7\u8FD1\u4F3C</span></header>
      <dl class="stats">
        <div class="stat w2"><dt>\u6052\u661F\u5E74\u9F84</dt><dd><b data-k="age"></b></dd></div>
        <div class="stat"><dt>\u6052\u661F\u8D28\u91CF</dt><dd><b data-k="mass"></b><i>M\u2609</i></dd></div>
        <div class="stat"><dt>\u6052\u661F\u534A\u5F84</dt><dd><b data-k="rad"></b><i data-k="radu"></i></dd></div>
        <div class="stat"><dt>\u8868\u9762\u6E29\u5EA6</dt><dd><b data-k="temp"></b><i data-k="tempu">K</i></dd></div>
        <div class="stat"><dt>\u5149\u5EA6</dt><dd><b data-k="lum"></b><i>L\u2609</i></dd></div>
        <div class="stat w2"><dt data-k="reml"></dt><dd><b data-k="rem"></b><i data-k="rem2"></i></dd></div>
        <div class="stat w2"><dt>\u5F53\u524D\u9636\u6BB5</dt><dd><b data-k="pname"></b><i data-k="psub"></i></dd></div>
      </dl>
      <div class="extras" data-k="extras"></div>
      <p class="note">\u592A\u9633\u91D1\u5C5E\u4E30\u5EA6\u3001\u65E0\u81EA\u8F6C\u3001\u65E0\u53CC\u661F\u76F8\u4E92\u4F5C\u7528\uFF1B\u9636\u6BB5\u65F6\u957F\u8BEF\u5DEE\u7EA6 \xB120\u201350%\u3002\u8BE6\u89C1 <code>docs/SCIENCE.md</code>\u3002</p>
    </section>
    <section class="panel hr-panel">
      <header class="panel-head"><h2>\u8D6B\u7F57\u56FE</h2><span class="tag" data-k="hrpos"></span></header>
      <div class="hr-wrap"><canvas id="hr" aria-label="\u8D6B\u7F57\u56FE\uFF1A\u5F53\u524D\u6052\u661F\u5728\u6E29\u5EA6\u2013\u5149\u5EA6\u56FE\u4E0A\u7684\u4F4D\u7F6E"></canvas></div>
    </section>
  </aside>

  <footer class="dock" id="dock">
    <div class="tl" id="tl" role="slider" aria-label="\u6F14\u5316\u65F6\u95F4\u8F74" tabindex="0">
      <div class="tl-segs" id="tlSegs"></div>
      <div class="tl-head" id="tlHead"><i></i></div>
      <div class="tl-tip" id="tlTip" hidden></div>
    </div>
    <div class="dock-row">
      <div class="transport">
        <button class="tb" data-a="reset" aria-label="\u91CD\u65B0\u5F00\u59CB" title="\u91CD\u65B0\u5F00\u59CB (R)">${Qe.reset}</button>
        <button class="tb" data-a="prev" aria-label="\u4E0A\u4E00\u9636\u6BB5" title="\u4E0A\u4E00\u9636\u6BB5 (\u2190)">${Qe.prev}</button>
        <button class="tb play" data-a="play" aria-label="\u64AD\u653E / \u6682\u505C" title="\u64AD\u653E / \u6682\u505C (\u7A7A\u683C)">${Qe.play}</button>
        <button class="tb" data-a="next" aria-label="\u4E0B\u4E00\u9636\u6BB5" title="\u4E0B\u4E00\u9636\u6BB5 (\u2192)">${Qe.next}</button>
        <div class="speeds" role="group" aria-label="\u6F14\u5316\u901F\u5EA6">
          ${Wl.map(T=>`<button class="sp" data-speed="${T}">${T}\xD7</button>`).join("")}
        </div>
      </div>
      <div class="mass">
        <div class="mass-head">
          <span class="lbl">\u521D\u59CB\u8D28\u91CF</span>
          <span class="mass-val"><input class="mass-num" id="massNum" type="number" min="0.1" max="100" step="0.01" aria-label="\u521D\u59CB\u8D28\u91CF\uFF08\u592A\u9633\u8D28\u91CF\uFF09"><i>M\u2609</i></span>
          <span class="mass-fate" id="massFate"></span>
        </div>
        <div class="mass-ctl">
          <input class="mass-range" id="massRange" type="range" min="${Yl}" max="${xu}" step="0.001" aria-label="\u521D\u59CB\u8D28\u91CF\u6ED1\u5757">
          <div class="fate-bar">
            ${uv.map(T=>`<span style="left:${Qs(T.lo)}%;width:${Qs(T.hi)-Qs(T.lo)}%"><em>${T.name}</em></span>`).join("")}
            <i class="fate-mark" id="fateMark"></i>
          </div>
        </div>
        <div class="mass-presets" role="group" aria-label="\u8D28\u91CF\u9884\u8BBE">
          ${vu.map(T=>`<button class="chip" data-m="${T}">${T} M\u2609</button>`).join("")}
        </div>
      </div>
      <nav class="tools">
        <button class="tool" data-a="camera" aria-pressed="true" title="\u81EA\u52A8\u8FD0\u955C (C)">${Qe.camera}<span>\u8FD0\u955C</span></button>
        <button class="tool" data-a="compare" title="\u6F14\u5316\u8DEF\u5F84\u5BF9\u6BD4 (B)">${Qe.compare}<span>\u5BF9\u6BD4</span></button>
        <button class="tool" data-a="quality" title="\u753B\u8D28\u4E0E\u6027\u80FD">${Qe.quality}<span>\u753B\u8D28</span></button>
        <button class="tool only-narrow" data-a="panel" title="\u663E\u793A / \u9690\u85CF\u53C2\u6570\u9762\u677F">${Qe.panel}<span>\u53C2\u6570</span></button>
        <button class="tool" data-a="immersive" title="\u6C89\u6D78\u6A21\u5F0F (F)">${Qe.full}<span>\u6C89\u6D78</span></button>
        <button class="tool" data-a="help" title="\u64CD\u4F5C\u4E0E\u5FEB\u6377\u952E (H)">${Qe.help}<span>\u5E2E\u52A9</span></button>
      </nav>
    </div>
  </footer>

  <div class="pop" id="popQuality" hidden>
    <h3>\u753B\u8D28\u4E0E\u6027\u80FD</h3>
    <label class="check"><input type="checkbox" id="qAuto" checked><span>\u81EA\u52A8\u9002\u914D\uFF08\u6309\u5E27\u7387\u5347\u964D\u6863\uFF09</span></label>
    <div class="seg" id="qSeg">${wi.map(T=>`<button data-q="${T}">${ql[T]}</button>`).join("")}</div>
    <p class="hint"><b id="qFps">\u2013</b> FPS<span class="sep"></span><span id="qRes"></span></p>
  </div>

  <div class="pop" id="popHelp" hidden>
    <h3>\u64CD\u4F5C</h3>
    <ul class="keys">
      <li><kbd>\u62D6\u62FD</kbd><span>\u73AF\u7ED5\u89C6\u89D2</span></li>
      <li><kbd>\u6EDA\u8F6E</kbd><span>\u7F29\u653E\uFF08\u53CC\u6307\u634F\u5408\u4EA6\u53EF\uFF09</span></li>
      <li><kbd>\u53CC\u51FB</kbd><span>\u590D\u4F4D\u89C6\u89D2</span></li>
      <li><kbd>\u7A7A\u683C</kbd><span>\u6682\u505C / \u7EE7\u7EED</span></li>
      <li><kbd>\u2190 \u2192</kbd><span>\u4E0A\u4E00 / \u4E0B\u4E00\u9636\u6BB5</span></li>
      <li><kbd>R</kbd><span>\u91CD\u65B0\u5F00\u59CB</span></li>
      <li><kbd>C</kbd><span>\u81EA\u52A8\u8FD0\u955C</span></li>
      <li><kbd>B</kbd><span>\u6F14\u5316\u8DEF\u5F84\u5BF9\u6BD4</span></li>
      <li><kbd>F</kbd><span>\u6C89\u6D78\u6A21\u5F0F</span></li>
    </ul>
    <p class="hint">\u505C\u6B62\u64CD\u4F5C\u7EA6 6 \u79D2\u540E\uFF0C\u81EA\u52A8\u8FD0\u955C\u4F1A\u91CD\u65B0\u63A5\u7BA1\u89C6\u89D2\u3002</p>
  </div>

  <div class="cmp" id="cmp" hidden>
    <div class="cmp-box" role="dialog" aria-label="\u6F14\u5316\u8DEF\u5F84\u5BF9\u6BD4">
      <header>
        <div><h2>\u6F14\u5316\u8DEF\u5F84\u5BF9\u6BD4</h2><p>\u9009\u62E9 2\u20134 \u9897\u6052\u661F\uFF1A\u8D6B\u7F57\u56FE\u53E0\u52A0\u8F68\u8FF9\uFF0C\u4E0B\u8868\u6BD4\u8F83\u5BFF\u547D\u3001\u8DEF\u5F84\u4E0E\u7ED3\u5C40\u3002\u70B9\u51FB\u8868\u683C\u884C\u53EF\u76F4\u63A5\u5207\u6362\u5230\u8BE5\u6052\u661F\u3002</p></div>
        <button class="x" data-a="cmpClose" aria-label="\u5173\u95ED">${Qe.close}</button>
      </header>
      <div class="cmp-chips" id="cmpChips"></div>
      <div class="cmp-body">
        <div class="cmp-hr"><canvas id="cmpHr"></canvas></div>
        <div class="cmp-table-wrap"><table class="cmp-table" id="cmpTable"></table></div>
      </div>
    </div>
  </div>

  <div class="end" id="end" hidden>
    <div class="end-box" role="dialog" aria-label="\u6F14\u5316\u7ED3\u675F">
      <div class="end-main">
        <div class="end-kicker">\u6F14\u5316\u7ED3\u675F \xB7 EVOLUTION COMPLETE</div>
        <h2 id="endFate"></h2>
        <p id="endDesc"></p>
      </div>
      <div class="end-side">
        <dl id="endStats"></dl>
        <div class="end-actions">
          <button class="btn primary" data-a="again">\u91CD\u65B0\u6F14\u5316</button>
          <button class="btn" data-a="other">\u6362\u4E00\u9897\u6052\u661F</button>
          <button class="btn" data-a="cmpEnd">\u5BF9\u6BD4\u5176\u4ED6\u8D28\u91CF</button>
        </div>
      </div>
    </div>
  </div>

  <div class="toast" id="toast" hidden></div>
  <button class="imm-exit" id="immExit" aria-label="\u9000\u51FA\u6C89\u6D78\u6A21\u5F0F">Esc \u9000\u51FA\u6C89\u6D78</button>
  `;let c={};for(let T of t.querySelectorAll("[data-k]"))c[T.dataset.k]=T;let h=r("#dock"),u=r("#tl"),d=r("#tlSegs"),p=r("#tlHead"),v=r("#tlTip"),g=r("#side"),m=r("#phase"),f=r("#massRange"),_=r("#massNum"),M=r("#massFate"),b=r("#fateMark"),C=r("#popQuality"),A=r("#popHelp"),P=r("#cmp"),N=r("#end"),E=r("#toast"),S=new js(r("#hr")),R=null,D=(i.rings?i.rings.orbits:[]).map(T=>{let O=document.createElement("div");return O.className="orbit-label",O.innerHTML=`<b>${T.name}</b><span>${T.au} AU</span>`,O.style.opacity="0",e.appendChild(O),O}),z=[],H=1,G=!1,q=!1;function Q(){let T=i.track;d.textContent="",z=T.phases.map(O=>{let W=document.createElement("button");W.className="tl-seg",W.style.flexGrow=String(O.s1-O.s0),W.style.setProperty("--c",O.meta.color);let Tt=O.substages.slice(1).map(Nt=>`<u style="left:${(Nt.p*100).toFixed(2)}%"></u>`).join("");return W.innerHTML=`<i class="tl-bar"><i class="tl-fill"></i>${Tt}</i><span class="tl-name">${O.name}</span>`,W.tabIndex=-1,d.appendChild(W),{root:W,fill:W.querySelector(".tl-fill"),phase:O,last:-1}}),S.setTracks([{track:T,active:!0}]),K(),xt(),It(!0)}function Y(){for(let T of z)T.root.classList.toggle("narrow",T.root.offsetWidth<58)}function tt(T){let O=u.getBoundingClientRect();return le((T.clientX-O.left)/Math.max(1,O.width),0,1)}function lt(T){let O=tt(T),W=i.track.sample(O);l(v,`<b>${W.phase.name}</b><span>${W.substage.name}</span><em>${Xl(W.age)}</em>`),v.style.left=`${(O*100).toFixed(2)}%`,a(v,!0)}u.addEventListener("pointerdown",T=>{T.button===0&&(u.setPointerCapture?.(T.pointerId),G=!0,q=i.playing,i.pause(),i.setS(tt(T)),lt(T))}),u.addEventListener("pointermove",T=>{G&&i.setS(tt(T)),lt(T)});let bt=()=>{G&&(G=!1,a(v,!1),q&&i.play())};u.addEventListener("pointerup",bt),u.addEventListener("pointercancel",bt),u.addEventListener("pointerleave",()=>{G||a(v,!1)});let Bt=r('[data-a="play"]'),Qt=[...t.querySelectorAll(".sp")];function Kt(){l(Bt,i.playing?Qe.pause:Qe.play),Bt.classList.toggle("on",i.playing);for(let T of Qt)T.classList.toggle("on",Math.abs(Number(T.dataset.speed)-i.speed)<1e-6)}Bt.addEventListener("click",()=>i.toggle()),r('[data-a="reset"]').addEventListener("click",()=>{J(),i.reset()}),r('[data-a="prev"]').addEventListener("click",()=>i.jumpPhase(-1)),r('[data-a="next"]').addEventListener("click",()=>i.jumpPhase(1));for(let T of Qt)T.addEventListener("click",()=>{i.setSpeed(Number(T.dataset.speed)),Kt()});let Wt=[...t.querySelectorAll(".chip")];function K(){let T=i.M0;document.activeElement!==f&&(f.value=String(Math.log10(T))),document.activeElement!==_&&(_.value=la(T)),o(M,`\u2192 ${i.track.fateName}`),b.style.left=`${Qs(T)}%`;for(let O of Wt)O.classList.toggle("on",Math.abs(Number(O.dataset.m)-T)<1e-6);s.style.setProperty("--fate-w",`${Qs(T)}%`)}f.addEventListener("input",()=>{J(),i.setMass(Math.pow(10,Number(f.value)))}),_.addEventListener("change",()=>{let T=_.value.trim();_.blur(),T!==""&&(J(),i.setMass(Number(T))),K()}),_.addEventListener("keydown",T=>{T.key==="Enter"&&_.blur(),T.stopPropagation()});for(let T of Wt)T.addEventListener("click",()=>{J(),i.setMass(Number(T.dataset.m))});let j=r('[data-a="camera"]');function mt(){j.classList.toggle("on",i.rig.auto),j.setAttribute("aria-pressed",String(i.rig.auto))}function Pt(){i.rig.setAuto(!i.rig.auto),i.rig.auto&&i.rig.resetView(),mt()}j.addEventListener("click",Pt);let vt=()=>{a(C,!1),a(A,!1)};r('[data-a="quality"]').addEventListener("click",()=>{let T=C.hidden;vt(),a(C,T)}),r('[data-a="help"]').addEventListener("click",()=>{let T=A.hidden;vt(),a(A,T)}),r('[data-a="immersive"]').addEventListener("click",()=>gt(!0)),r('[data-a="panel"]').addEventListener("click",()=>document.body.classList.toggle("side-open")),r("#immExit").addEventListener("click",()=>gt(!1)),document.addEventListener("pointerdown",T=>{T.target.closest?.(".pop, .tool, .mass")||vt()}),document.addEventListener("click",T=>{let O=T.target.closest?.('button, input[type="checkbox"]');O&&T.detail>0&&O.blur()});let Ht=r("#qAuto"),ge=r("#qSeg"),I=r("#qFps"),ie=r("#qRes");function Ut(){Ht.checked=i.stats.autoQuality;for(let T of ge.children)T.classList.toggle("on",T.dataset.q===i.pipeline.qualityName)}Ht.addEventListener("change",()=>i.setAutoQuality(Ht.checked));for(let T of ge.children)T.addEventListener("click",()=>{i.setQuality(T.dataset.q),Ut()});i.on("quality",Ut),i.on("autoquality",T=>{Ut(),wt(T<0?`\u5E27\u7387\u504F\u4F4E\uFF0C\u5DF2\u81EA\u52A8\u964D\u81F3\u300C${ql[i.pipeline.qualityName]}\u300D\u753B\u8D28`:`\u5E27\u7387\u5145\u88D5\uFF0C\u5DF2\u81EA\u52A8\u5347\u81F3\u300C${ql[i.pipeline.qualityName]}\u300D\u753B\u8D28`)});let Rt=!1;function gt(T){Rt=!!T,document.body.classList.toggle("immersive",Rt),vt(),Rt?document.documentElement.requestFullscreen?.().catch?.(()=>{}):document.fullscreenElement&&document.exitFullscreen?.().catch?.(()=>{}),xt()}document.addEventListener("fullscreenchange",()=>{!document.fullscreenElement&&Rt&&(Rt=!1,document.body.classList.remove("immersive"),xt())});let oe=r("#cmpChips"),yt=r("#cmpTable"),Ot=new Map,xe=T=>Math.abs(T-i.M0)<1e-9?i.track:(Ot.has(T)||Ot.set(T,Js(T)),Ot.get(T)),$t=[1,20];function w(){$t.some(W=>Math.abs(W-i.M0)<1e-9)||($t=[i.M0,...$t.slice(0,3)]),$t=[...new Set($t)].sort((W,Tt)=>W-Tt).slice(0,4);let T=$t.length>=4;oe.innerHTML=dv.map(W=>{let Tt=$t.some(Ae=>Math.abs(Ae-W)<1e-9),Nt=Math.abs(W-i.M0)<1e-9;return`<button class="chip${Tt?" on":""}" data-m="${W}" ${!Tt&&T?"disabled":""}>${W} M\u2609${Nt?"<i>\u5F53\u524D</i>":""}</button>`}).join("");let O=$t.map((W,Tt)=>({m:W,track:xe(W),color:ua[Tt%ua.length],active:Math.abs(W-i.M0)<1e-9}));R||(R=new js(r("#cmpHr"),{compact:!0})),R.setTracks(O.map(W=>({track:W.track,color:W.color,active:W.active}))),R.draw(!0),yt.innerHTML=`<thead><tr><th>\u521D\u59CB\u8D28\u91CF</th><th>\u5149\u8C31\u578B</th><th>\u4E3B\u5E8F\u5BFF\u547D</th><th>\u6F14\u5316\u8DEF\u5F84</th><th>\u7ED3\u5C40</th><th>\u6B8B\u9AB8\u8D28\u91CF</th></tr></thead><tbody>${O.map(W=>`<tr data-m="${W.m}" class="${W.active?"on":""}">
        <td><i class="dot" style="background:${W.color}"></i>${W.m} M\u2609${W.active?" <em>\u5F53\u524D</em>":""}</td>
        <td>${W.track.spectral}</td>
        <td>${hs(W.track.tMS)}</td>
        <td class="path">${W.track.phases.map(Tt=>`<span style="--c:${Tt.meta.color}">${Tt.name}</span>`).join("<b>\u203A</b>")}</td>
        <td>${W.track.fateName}</td>
        <td>${We(W.track.remnantMass,2)} M\u2609</td>
      </tr>`).join("")}</tbody>`}function x(){vt(),J(),a(P,!0),w()}function k(){a(P,!1)}r('[data-a="compare"]').addEventListener("click",x),r('[data-a="cmpClose"]').addEventListener("click",k),P.addEventListener("pointerdown",T=>{T.target===P&&k()}),oe.addEventListener("click",T=>{let O=T.target.closest("button[data-m]");if(!O||O.disabled)return;let W=Number(O.dataset.m),Tt=$t.findIndex(Nt=>Math.abs(Nt-W)<1e-9);Tt>=0?$t.length>2&&$t.splice(Tt,1):$t.length<4&&$t.push(W),w()}),yt.addEventListener("click",T=>{let O=T.target.closest("tr[data-m]");O&&(i.setMass(Number(O.dataset.m)),k(),i.play())});function Z(){let T=i.track,O=T.phases[T.phases.length-1];o(r("#endFate"),T.fateName),o(r("#endDesc"),O.desc),r("#endStats").innerHTML=`
      <div><dt>\u521D\u59CB\u8D28\u91CF</dt><dd>${la(T.M0)} M\u2609</dd></div>
      <div><dt>\u4E3B\u5E8F\u5BFF\u547D</dt><dd>${hs(T.tMS)}</dd></div>
      <div><dt>\u6B8B\u9AB8\u8D28\u91CF</dt><dd>${We(T.remnantMass,2)} M\u2609</dd></div>
      <div><dt>\u6B8B\u9AB8\u534A\u5F84</dt><dd>${aa(T.remnantRadiusKm)} km</dd></div>`,a(N,!0)}function J(){a(N,!1)}i.on("end",Z),N.addEventListener("click",T=>{let O=T.target.closest("[data-a]")?.dataset.a;if(!O){T.target===N&&J();return}if(O==="again")J(),i.reset();else if(O==="other"){J();let W=vu.filter(Tt=>Math.abs(Tt-i.M0)>1e-6);i.setMass(W[Math.floor(Math.random()*W.length)]),i.play()}else O==="cmpEnd"&&x()});let $=0;function wt(T){E.textContent=T,a(E,!0),E.classList.remove("in"),E.offsetWidth,E.classList.add("in"),clearTimeout($),$=setTimeout(()=>a(E,!1),3200)}function rt(T){if(Mt=!1,document.body.classList.remove("intro-up"),!n||n.hidden){T&&!i.playing&&i.play();return}n.classList.add("out"),setTimeout(()=>{n.hidden=!0},700),T&&i.play(),xt()}if(n){let T=[...n.querySelectorAll("[data-m]")],O=()=>T.forEach(W=>W.classList.toggle("on",Math.abs(Number(W.dataset.m)-i.M0)<1e-6));for(let W of T)W.addEventListener("click",()=>{i.setMass(Number(W.dataset.m)),O()});O(),r("#introGo",n)?.addEventListener("click",()=>rt(!0))}else document.body.classList.remove("intro-up");window.addEventListener("keydown",T=>{if(T.target instanceof HTMLInputElement&&T.target.type!=="range"||T.metaKey||T.ctrlKey||T.altKey)return;let O=T.key.toLowerCase();if(!(T.target instanceof HTMLButtonElement&&(O===" "||O==="enter"))&&!(T.target instanceof HTMLInputElement&&T.target.type==="range"&&O.startsWith("arrow"))){if(n&&!n.hidden){(O==="enter"||O===" ")&&(T.preventDefault(),rt(!0));return}if(O==="escape"){P.hidden?N.hidden?!C.hidden||!A.hidden?vt():Rt&&gt(!1):J():k();return}if(P.hidden)if(O===" ")T.preventDefault(),i.toggle();else if(O==="arrowleft")T.preventDefault(),i.jumpPhase(-1);else if(O==="arrowright")T.preventDefault(),i.jumpPhase(1);else if(O==="r")J(),i.reset();else if(O==="f")gt(!Rt);else if(O==="c")Pt();else if(O==="b")x();else if(O==="h"||O==="?"){let W=A.hidden;vt(),a(A,W)}else O>="1"&&O<="5"&&(i.setSpeed(Wl[Number(O)-1]),Kt())}});let Mt=!!n&&!n.hidden;function xt(){let T=window.innerHeight,O=Rt||Mt,W=O?0:h.offsetHeight+28;i.safeBottom=O?40:W+14,i.rig.shiftTarget=O?0:le((W-70)/T,0,.2),s.style.setProperty("--dock-h",`${W}px`),H=u.clientWidth||1,Y(),S.dirty=!0}window.addEventListener("resize",xt);let et=r("#hr");et.addEventListener("click",T=>{let O=et.getBoundingClientRect(),W=S.pick(T.clientX-O.left,T.clientY-O.top);W&&(J(),i.setS(W.s))}),et.addEventListener("pointermove",T=>{let O=et.getBoundingClientRect();et.style.cursor=S.pick(T.clientX-O.left,T.clientY-O.top)?"pointer":"default"});let ht=null;function It(T){let O=i.st,W=O.phase;(T||W!==ht)&&(ht=W,o(c.idx,`\u9636\u6BB5 ${String(W.index+1).padStart(2,"0")} / ${String(i.track.phases.length).padStart(2,"0")}`),o(c.name,W.name),o(c.en,W.nameEn),o(c.desc,W.desc),s.style.setProperty("--phase",W.meta.color),m.classList.remove("swap"),m.offsetWidth,m.classList.add("swap")),o(c.sub,O.substage.name),o(c.suben,O.substage.nameEn);let Tt=Math.round(O.p*100);c.bar._p!==Tt&&(c.bar._p=Tt,c.bar.style.width=`${Tt}%`,o(c.pct,`\u672C\u9636\u6BB5 ${Tt}%`))}let Et="",at=[];function kt(T){let O=T.extras.map(W=>W.key).join(",");if(O!==Et){Et=O,c.extras.innerHTML=T.extras.map(W=>`<div class="stat"><dt>${W.label}</dt><dd><b></b><i>${W.unit}</i></dd></div>`).join(""),at.length=0;for(let W of c.extras.querySelectorAll(".stat"))at.push({v:W.querySelector("b"),u:W.querySelector("i")})}T.extras.forEach((W,Tt)=>{let Nt=at[Tt];if(!Nt)return;let Ae;W.key==="disk"?Ae=W.value?"\u6709":"\u65E0":W.key==="env"?Ae=`${Math.round(W.value*100)}%`:Ae=We(W.value,3),o(Nt.v,Ae),W.key==="env"&&o(Nt.u,"")})}function L(){let T=i.st,O=T.phase.id;o(c.age,Xl(T.age)),o(c.mass,la(T.M)),O==="cloud"?(o(c.rad,We(T.R/ln,3)),o(c.radu,"AU")):T.R<.1?(o(c.rad,aa(T.R*695700)),o(c.radu,"km")):(o(c.rad,We(T.R,3)),o(c.radu,T.R>=100?`R\u2609 \xB7 ${We(T.R/ln,2)} AU`:"R\u2609")),O==="bh"?(o(c.temp,"\u2014"),o(c.tempu,"\u65E0\u6709\u6548\u6E29\u5EA6")):(o(c.temp,aa(T.T)),o(c.tempu,"K")),o(c.lum,du(T.L)),o(c.reml,T.remaining.label),o(c.rem,hs(T.remaining.toNext)),o(c.rem2,`\u5168\u7A0B\u5269\u4F59 ${hs(T.remaining.toEnd)}`),o(c.pname,T.phase.name),o(c.psub,T.substage.name),o(c.hrpos,O==="bh"?`\u65E0\u6709\u6548\u6E29\u5EA6 \xB7 log L ${ca(T.logL)}`:`log T ${ca(T.logT)} \xB7 log L ${ca(T.logL)}`),kt(T)}function it(){let T=i.s;p.style.transform=`translateX(${(T*H).toFixed(1)}px)`;for(let O of z){let W=le((T-O.phase.s0)/(O.phase.s1-O.phase.s0),0,1),Tt=Math.round(W*1e3);Tt!==O.last&&(O.last=Tt,O.fill.style.width=`${Tt/10}%`,O.root.classList.toggle("on",W>0&&W<1),O.root.classList.toggle("done",W>=1))}}let ot=0,dt=!1;function nt(){ot++,It(!1),L(),it(),S.setCursor(i.s,i.st),S.draw();let T=i.s>=.9995;T&&!G&&!dt?(dt=!0,Z()):!T&&dt&&(dt=!1,J()),ot%8===0&&s.style.setProperty("--accent",i.accentColor()),ot%20===0&&!C.hidden&&(o(I,String(Math.round(i.stats.fps))),o(ie,`${i.pipeline.width}\xD7${i.pipeline.height}`));let O=i.anchors;for(let W=0;W<D.length;W++){let Tt=O[W],Nt=D[W];if(Tt){if(Tt.alpha<.02){Nt._on&&(Nt._on=!1,Nt.style.opacity="0");continue}Nt._on=!0,Nt.style.opacity=Tt.alpha.toFixed(2),Nt.style.transform=`translate(${Tt.x.toFixed(1)}px, ${Tt.y.toFixed(1)}px)`}}}return i.on("track",Q),i.on("phase",()=>It(!1)),i.on("play",Kt),i.on("pause",Kt),i.on("reset",Kt),i.on("requestImmersive",gt),Q(),Kt(),mt(),Ut(),xt(),{update:nt,dismissIntro:rt,openCompare:x,closeCompare:k,setImmersive:gt,toast:wt,layout:xt}}function yu(i){let t=document.getElementById("fatal");t&&(t.hidden=!1,t.querySelector(".fatal-text").textContent=i),console.error(i)}function Mu(){let i=document.getElementById("stage"),t;try{t=new oa(i)}catch(s){yu(`\u65E0\u6CD5\u521D\u59CB\u5316 WebGL2 \u6E32\u67D3\uFF1A${s&&s.message?s.message:s}`);return}if(!t.pipeline.isWebGL2){yu("\u6B64\u6D4F\u89C8\u5668\u4E0D\u652F\u6301 WebGL2\uFF0C\u65E0\u6CD5\u8FD0\u884C\u672C\u6A21\u62DF\u3002\u8BF7\u4F7F\u7528\u65B0\u7248 Chrome / Edge / Firefox / Safari\u3002");return}let e=()=>t.resize(window.innerWidth,window.innerHeight);window.addEventListener("resize",e),e();try{t.ui=_u(t)}catch(s){console.error("\u754C\u9762\u521D\u59CB\u5316\u5931\u8D25\uFF1A",s)}t.start();let n={app:t,ready:!0,dismissIntro(s=!1){t.ui?.dismissIntro(s)},getState(){let s=t.st;return{M0:t.M0,s:t.s,playing:t.playing,speed:t.speed,phase:s.phase.id,phaseIndex:s.phaseIndex,p:s.p,substage:s.substage.name,age:s.age,M:s.M,R:s.R,T:s.T,L:s.L,fate:t.track.fate,fps:t.stats.fps,quality:t.stats.quality,frames:t.stats.frames,camera:{az:t.rig.dirAz+t.rig.userAz,el:t.rig.dirEl+t.rig.userEl,zoom:t.rig.zoom,dist:t.rig.distance},visual:t.v?{starRadius:t.v.star.radius,starVisible:t.v.star.visible,exposure:t.v.exposure,volume:t.v.volumeActive?t.v.volumeMode:null,frame:t.v.frame}:null}},setState(s={}){return s.M!==void 0&&t.setMass(s.M),s.s!==void 0&&t.setS(s.s),s.speed!==void 0&&t.setSpeed(s.speed),s.playing!==void 0&&(s.playing?t.play():t.pause()),s.quality!==void 0&&t.setQuality(s.quality),s.auto!==void 0&&t.rig.setAuto(s.auto),s.az!==void 0&&(t.rig.userAz=s.az-t.rig.dirAz,t.rig.idle=0),s.el!==void 0&&(t.rig.userEl=s.el-t.rig.dirEl,t.rig.idle=0),s.zoom!==void 0&&(t.rig.zoom=s.zoom,t.rig.idle=0),s.immersive!==void 0&&t.emit("requestImmersive",s.immersive),n.getState()}};window.__STELLAR__=n,t.emit("ready",n)}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Mu):Mu();})();
