(()=>{var Ja="149",$n={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Dn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Nh=0,yl=1,Oh=2;var Yc=1,Fh=2,Bs=3,wn=0,Jt=1,hn=2;var ci=0,is=1,Zn=2,vl=3,Ml=4,zh=5,ts=100,Uh=101,Bh=102,bl=103,wl=104,kh=200,Hh=201,Vh=202,Gh=203,Zc=204,Jc=205,Wh=206,qh=207,Xh=208,Yh=209,Zh=210,Jh=0,$h=1,jh=2,pa=3,Kh=4,Qh=5,eu=6,tu=7,$c=0,nu=1,iu=2,Xn=0,su=1,ru=2,ou=3,au=4,lu=5,jc=300,as=301,ls=302,ma=303,ga=304,ho=306,xa=1e3,Mn=1001,_a=1002,Xt=1003,Sl=1004;var Co=1005;var cn=1006,cu=1007;var Gs=1008;var Ti=1009,hu=1010,uu=1011,Kc=1012,du=1013,Mi=1014,bi=1015,Ws=1016,fu=1017,pu=1018,ss=1020,mu=1021,bn=1023,gu=1024,xu=1025,wi=1026,cs=1027,_u=1028,yu=1029,vu=1030,Mu=1031,bu=1033,Ro=33776,Po=33777,Lo=33778,Io=33779,El=35840,Tl=35841,Al=35842,Cl=35843,wu=36196,Rl=37492,Pl=37496,Ll=37808,Il=37809,Dl=37810,Nl=37811,Ol=37812,Fl=37813,zl=37814,Ul=37815,Bl=37816,kl=37817,Hl=37818,Vl=37819,Gl=37820,Wl=37821,Do=36492,Su=36283,ql=36284,Xl=36285,Yl=36286;var Ur=2300,Br=2301,No=2302,Zl=2400,Jl=2401,$l=2402;var Ai=3e3,dt=3001,Eu=3200,Tu=3201,Qc=0,Au=1;var Cn="srgb",qs="srgb-linear";var Oo=7680;var Cu=519,ya=35044;var jl="300 es",va=1035,Rn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,e);e.target=null}}},kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Kl=1234567,rs=Math.PI/180,kr=180/Math.PI;function Yn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(kt[s&255]+kt[s>>8&255]+kt[s>>16&255]+kt[s>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]).toLowerCase()}function Tt(s,e,t){return Math.max(e,Math.min(t,s))}function $a(s,e){return(s%e+e)%e}function Ru(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Pu(s,e,t){return s!==e?(t-s)/(e-s):0}function Hs(s,e,t){return(1-t)*s+t*e}function Lu(s,e,t,n){return Hs(s,e,1-Math.exp(-t*n))}function Iu(s,e=1){return e-Math.abs($a(s,e*2)-e)}function Du(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Nu(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Ou(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Fu(s,e){return s+Math.random()*(e-s)}function zu(s){return s*(.5-Math.random())}function Uu(s){s!==void 0&&(Kl=s);let e=Kl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Bu(s){return s*rs}function ku(s){return s*kr}function Ma(s){return(s&s-1)===0&&s!==0}function Hu(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Hr(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Vu(s,e,t,n,i){let r=Math.cos,a=Math.sin,o=r(t/2),h=a(t/2),l=r((e+n)/2),c=a((e+n)/2),f=r((e-n)/2),p=a((e-n)/2),m=r((n-e)/2),g=a((n-e)/2);switch(i){case"XYX":s.set(o*c,h*f,h*p,o*l);break;case"YZY":s.set(h*p,o*c,h*f,o*l);break;case"ZXZ":s.set(h*f,h*p,o*c,o*l);break;case"XZX":s.set(o*c,h*g,h*m,o*l);break;case"YXY":s.set(h*m,o*c,h*g,o*l);break;case"ZYZ":s.set(h*g,h*m,o*c,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function qn(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ht(s,e){switch(e.constructor){case Float32Array:return s;case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var eh=Object.freeze({__proto__:null,DEG2RAD:rs,RAD2DEG:kr,ceilPowerOfTwo:Hu,clamp:Tt,damp:Lu,degToRad:Bu,denormalize:qn,euclideanModulo:$a,floorPowerOfTwo:Hr,generateUUID:Yn,inverseLerp:Pu,isPowerOfTwo:Ma,lerp:Hs,mapLinear:Ru,normalize:ht,pingpong:Iu,radToDeg:ku,randFloat:Fu,randFloatSpread:zu,randInt:Ou,seededRandom:Uu,setQuaternionFromProperEuler:Vu,smootherstep:Nu,smoothstep:Du}),Pe=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*n-a*i+e.x,this.y=r*i+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},sn=class s{constructor(){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1]}set(e,t,n,i,r,a,o,h,l){let c=this.elements;return c[0]=e,c[1]=i,c[2]=o,c[3]=t,c[4]=r,c[5]=h,c[6]=n,c[7]=a,c[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[3],h=n[6],l=n[1],c=n[4],f=n[7],p=n[2],m=n[5],g=n[8],d=i[0],u=i[3],_=i[6],S=i[1],y=i[4],M=i[7],b=i[2],R=i[5],L=i[8];return r[0]=a*d+o*S+h*b,r[3]=a*u+o*y+h*R,r[6]=a*_+o*M+h*L,r[1]=l*d+c*S+f*b,r[4]=l*u+c*y+f*R,r[7]=l*_+c*M+f*L,r[2]=p*d+m*S+g*b,r[5]=p*u+m*y+g*R,r[8]=p*_+m*M+g*L,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8];return t*a*c-t*o*l-n*r*c+n*o*h+i*r*l-i*a*h}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],f=c*a-o*l,p=o*h-c*r,m=l*r-a*h,g=t*f+n*p+i*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let d=1/g;return e[0]=f*d,e[1]=(i*l-c*n)*d,e[2]=(o*n-i*a)*d,e[3]=p*d,e[4]=(c*t-i*h)*d,e[5]=(i*r-o*t)*d,e[6]=m*d,e[7]=(n*h-l*t)*d,e[8]=(a*t-n*r)*d,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,a,o){let h=Math.cos(r),l=Math.sin(r);return this.set(n*h,n*l,-n*(h*a+l*o)+a+e,-i*l,i*h,-i*(-l*a+h*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Fo.makeScale(e,t)),this}rotate(e){return this.premultiply(Fo.makeRotation(-e)),this}translate(e,t){return this.premultiply(Fo.makeTranslation(e,t)),this}makeTranslation(e,t){return this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Fo=new sn;function th(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Vr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Si(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function zr(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var zo={[Cn]:{[qs]:Si},[qs]:{[Cn]:zr}},Gt={legacyMode:!0,get workingColorSpace(){return qs},set workingColorSpace(s){console.warn("THREE.ColorManagement: .workingColorSpace is readonly.")},convert:function(s,e,t){if(this.legacyMode||e===t||!e||!t)return s;if(zo[e]&&zo[e][t]!==void 0){let n=zo[e][t];return s.r=n(s.r),s.g=n(s.g),s.b=n(s.b),s}throw new Error("Unsupported color space conversion.")},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)}},nh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Et={r:0,g:0,b:0},_n={h:0,s:0,l:0},or={h:0,s:0,l:0};function Uo(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}function ar(s,e){return e.r=s.r,e.g=s.g,e.b=s.b,e}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,t===void 0&&n===void 0?this.set(e):this.setRGB(e,t,n)}set(e){return e&&e.isColor?this.copy(e):typeof e=="number"?this.setHex(e):typeof e=="string"&&this.setStyle(e),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Cn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Gt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=Gt.workingColorSpace){return this.r=e,this.g=t,this.b=n,Gt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=Gt.workingColorSpace){if(e=$a(e,1),t=Tt(t,0,1),n=Tt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,a=2*n-r;this.r=Uo(a,r,e+1/3),this.g=Uo(a,r,e),this.b=Uo(a,r,e-1/3)}return Gt.toWorkingColorSpace(this,i),this}setStyle(e,t=Cn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^((?:rgb|hsl)a?)\(([^\)]*)\)/.exec(e)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(255,parseInt(r[1],10))/255,this.g=Math.min(255,parseInt(r[2],10))/255,this.b=Math.min(255,parseInt(r[3],10))/255,Gt.toWorkingColorSpace(this,t),n(r[4]),this;if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return this.r=Math.min(100,parseInt(r[1],10))/100,this.g=Math.min(100,parseInt(r[2],10))/100,this.b=Math.min(100,parseInt(r[3],10))/100,Gt.toWorkingColorSpace(this,t),n(r[4]),this;break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o)){let h=parseFloat(r[1])/360,l=parseFloat(r[2])/100,c=parseFloat(r[3])/100;return n(r[4]),this.setHSL(h,l,c,t)}break}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],a=r.length;if(a===3)return this.r=parseInt(r.charAt(0)+r.charAt(0),16)/255,this.g=parseInt(r.charAt(1)+r.charAt(1),16)/255,this.b=parseInt(r.charAt(2)+r.charAt(2),16)/255,Gt.toWorkingColorSpace(this,t),this;if(a===6)return this.r=parseInt(r.charAt(0)+r.charAt(1),16)/255,this.g=parseInt(r.charAt(2)+r.charAt(3),16)/255,this.b=parseInt(r.charAt(4)+r.charAt(5),16)/255,Gt.toWorkingColorSpace(this,t),this}return e&&e.length>0?this.setColorName(e,t):this}setColorName(e,t=Cn){let n=nh[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Si(e.r),this.g=Si(e.g),this.b=Si(e.b),this}copyLinearToSRGB(e){return this.r=zr(e.r),this.g=zr(e.g),this.b=zr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Cn){return Gt.fromWorkingColorSpace(ar(this,Et),e),Tt(Et.r*255,0,255)<<16^Tt(Et.g*255,0,255)<<8^Tt(Et.b*255,0,255)<<0}getHexString(e=Cn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Gt.workingColorSpace){Gt.fromWorkingColorSpace(ar(this,Et),t);let n=Et.r,i=Et.g,r=Et.b,a=Math.max(n,i,r),o=Math.min(n,i,r),h,l,c=(o+a)/2;if(o===a)h=0,l=0;else{let f=a-o;switch(l=c<=.5?f/(a+o):f/(2-a-o),a){case n:h=(i-r)/f+(i<r?6:0);break;case i:h=(r-n)/f+2;break;case r:h=(n-i)/f+4;break}h/=6}return e.h=h,e.s=l,e.l=c,e}getRGB(e,t=Gt.workingColorSpace){return Gt.fromWorkingColorSpace(ar(this,Et),t),e.r=Et.r,e.g=Et.g,e.b=Et.b,e}getStyle(e=Cn){return Gt.fromWorkingColorSpace(ar(this,Et),e),e!==Cn?`color(${e} ${Et.r} ${Et.g} ${Et.b})`:`rgb(${Et.r*255|0},${Et.g*255|0},${Et.b*255|0})`}offsetHSL(e,t,n){return this.getHSL(_n),_n.h+=e,_n.s+=t,_n.l+=n,this.setHSL(_n.h,_n.s,_n.l),this}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(_n),e.getHSL(or);let n=Hs(_n.h,or.h,t),i=Hs(_n.s,or.s,t),r=Hs(_n.l,or.l,t);return this.setHSL(n,i,r),this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}};He.NAMES=nh;var zi,Gr=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement=="undefined")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{zi===void 0&&(zi=Vr("canvas")),zi.width=e.width,zi.height=e.height;let n=zi.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=zi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement!="undefined"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&e instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&e instanceof ImageBitmap){let t=Vr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Si(r[a]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(Si(t[n]/255)*255):t[n]=Si(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Wr=class{constructor(e=null){this.isSource=!0,this.uuid=Yn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Bo(i[a].image)):r.push(Bo(i[a]))}else r=Bo(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function Bo(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Gr.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Gu=0,un=class s extends Rn{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Mn,i=Mn,r=cn,a=Gs,o=bn,h=Ti,l=s.DEFAULT_ANISOTROPY,c=Ai){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Gu++}),this.uuid=Yn(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=h,this.offset=new Pe(0,0),this.repeat=new Pe(1,1),this.center=new Pe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new sn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.encoding=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.encoding=e.encoding,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.5,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,type:this.type,encoding:this.encoding,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case xa:e.x=e.x-Math.floor(e.x);break;case Mn:e.x=e.x<0?0:1;break;case _a:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case xa:e.y=e.y-Math.floor(e.y);break;case Mn:e.y=e.y<0?0:1;break;case _a:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}};un.DEFAULT_IMAGE=null;un.DEFAULT_MAPPING=jc;un.DEFAULT_ANISOTROPY=1;var ot=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*t+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*t+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*t+a[7]*n+a[11]*i+a[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,h=e.elements,l=h[0],c=h[4],f=h[8],p=h[1],m=h[5],g=h[9],d=h[2],u=h[6],_=h[10];if(Math.abs(c-p)<.01&&Math.abs(f-d)<.01&&Math.abs(g-u)<.01){if(Math.abs(c+p)<.1&&Math.abs(f+d)<.1&&Math.abs(g+u)<.1&&Math.abs(l+m+_-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let y=(l+1)/2,M=(m+1)/2,b=(_+1)/2,R=(c+p)/4,L=(f+d)/4,x=(g+u)/4;return y>M&&y>b?y<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(y),i=R/n,r=L/n):M>b?M<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(M),n=R/i,r=x/i):b<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(b),n=L/r,i=x/r),this.set(n,i,r,t),this}let S=Math.sqrt((u-g)*(u-g)+(f-d)*(f-d)+(p-c)*(p-c));return Math.abs(S)<.001&&(S=1),this.x=(u-g)/S,this.y=(f-d)/S,this.z=(p-c)/S,this.w=Math.acos((l+m+_-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this.w=this.w<0?Math.ceil(this.w):Math.floor(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jn=class extends Rn{constructor(e=1,t=1,n={}){super(),this.isWebGLRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let i={width:e,height:t,depth:1};this.texture=new un(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.encoding),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps!==void 0?n.generateMipmaps:!1,this.texture.internalFormat=n.internalFormat!==void 0?n.internalFormat:null,this.texture.minFilter=n.minFilter!==void 0?n.minFilter:cn,this.depthBuffer=n.depthBuffer!==void 0?n.depthBuffer:!0,this.stencilBuffer=n.stencilBuffer!==void 0?n.stencilBuffer:!1,this.depthTexture=n.depthTexture!==void 0?n.depthTexture:null,this.samples=n.samples!==void 0?n.samples:0}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new Wr(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},qr=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ba=class extends un{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Xt,this.minFilter=Xt,this.wrapR=Mn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Sn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,a,o){let h=n[i+0],l=n[i+1],c=n[i+2],f=n[i+3],p=r[a+0],m=r[a+1],g=r[a+2],d=r[a+3];if(o===0){e[t+0]=h,e[t+1]=l,e[t+2]=c,e[t+3]=f;return}if(o===1){e[t+0]=p,e[t+1]=m,e[t+2]=g,e[t+3]=d;return}if(f!==d||h!==p||l!==m||c!==g){let u=1-o,_=h*p+l*m+c*g+f*d,S=_>=0?1:-1,y=1-_*_;if(y>Number.EPSILON){let b=Math.sqrt(y),R=Math.atan2(b,_*S);u=Math.sin(u*R)/b,o=Math.sin(o*R)/b}let M=o*S;if(h=h*u+p*M,l=l*u+m*M,c=c*u+g*M,f=f*u+d*M,u===1-o){let b=1/Math.sqrt(h*h+l*l+c*c+f*f);h*=b,l*=b,c*=b,f*=b}}e[t]=h,e[t+1]=l,e[t+2]=c,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,i,r,a){let o=n[i],h=n[i+1],l=n[i+2],c=n[i+3],f=r[a],p=r[a+1],m=r[a+2],g=r[a+3];return e[t]=o*g+c*f+h*m-l*p,e[t+1]=h*g+c*p+l*f-o*m,e[t+2]=l*g+c*m+o*p-h*f,e[t+3]=c*g-o*f-h*p-l*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t){let n=e._x,i=e._y,r=e._z,a=e._order,o=Math.cos,h=Math.sin,l=o(n/2),c=o(i/2),f=o(r/2),p=h(n/2),m=h(i/2),g=h(r/2);switch(a){case"XYZ":this._x=p*c*f+l*m*g,this._y=l*m*f-p*c*g,this._z=l*c*g+p*m*f,this._w=l*c*f-p*m*g;break;case"YXZ":this._x=p*c*f+l*m*g,this._y=l*m*f-p*c*g,this._z=l*c*g-p*m*f,this._w=l*c*f+p*m*g;break;case"ZXY":this._x=p*c*f-l*m*g,this._y=l*m*f+p*c*g,this._z=l*c*g+p*m*f,this._w=l*c*f-p*m*g;break;case"ZYX":this._x=p*c*f-l*m*g,this._y=l*m*f+p*c*g,this._z=l*c*g-p*m*f,this._w=l*c*f+p*m*g;break;case"YZX":this._x=p*c*f+l*m*g,this._y=l*m*f+p*c*g,this._z=l*c*g-p*m*f,this._w=l*c*f-p*m*g;break;case"XZY":this._x=p*c*f-l*m*g,this._y=l*m*f-p*c*g,this._z=l*c*g+p*m*f,this._w=l*c*f+p*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t!==!1&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],a=t[1],o=t[5],h=t[9],l=t[2],c=t[6],f=t[10],p=n+o+f;if(p>0){let m=.5/Math.sqrt(p+1);this._w=.25/m,this._x=(c-h)*m,this._y=(r-l)*m,this._z=(a-i)*m}else if(n>o&&n>f){let m=2*Math.sqrt(1+n-o-f);this._w=(c-h)/m,this._x=.25*m,this._y=(i+a)/m,this._z=(r+l)/m}else if(o>f){let m=2*Math.sqrt(1+o-n-f);this._w=(r-l)/m,this._x=(i+a)/m,this._y=.25*m,this._z=(h+c)/m}else{let m=2*Math.sqrt(1+f-n-o);this._w=(a-i)/m,this._x=(r+l)/m,this._y=(h+c)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Tt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,a=e._w,o=t._x,h=t._y,l=t._z,c=t._w;return this._x=n*c+a*o+i*l-r*h,this._y=i*c+a*h+r*o-n*l,this._z=r*c+a*l+n*h-i*o,this._w=a*c-n*o-i*h-r*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*e._w+n*e._x+i*e._y+r*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let m=1-t;return this._w=m*a+t*this._w,this._x=m*n+t*this._x,this._y=m*i+t*this._y,this._z=m*r+t*this._z,this.normalize(),this._onChangeCallback(),this}let l=Math.sqrt(h),c=Math.atan2(l,o),f=Math.sin((1-t)*c)/l,p=Math.sin(t*c)/l;return this._w=a*f+this._w*p,this._x=n*f+this._x*p,this._y=i*f+this._y*p,this._z=r*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ql.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ql.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,a=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,a=e.y,o=e.z,h=e.w,l=h*t+a*i-o*n,c=h*n+o*t-r*i,f=h*i+r*n-a*t,p=-r*t-a*n-o*i;return this.x=l*h+p*-r+c*-o-f*-a,this.y=c*h+p*-a+f*-r-l*-o,this.z=f*h+p*-o+l*-a-c*-r,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=this.x<0?Math.ceil(this.x):Math.floor(this.x),this.y=this.y<0?Math.ceil(this.y):Math.floor(this.y),this.z=this.z<0?Math.ceil(this.z):Math.floor(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,a=t.x,o=t.y,h=t.z;return this.x=i*h-r*o,this.y=r*a-n*h,this.z=n*o-i*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return ko.copy(this).projectOnVector(e),this.sub(ko)}reflect(e){return this.sub(ko.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Tt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ko=new P,Ql=new Sn,dn=class{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){let t=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let h=0,l=e.length;h<l;h+=3){let c=e[h],f=e[h+1],p=e[h+2];c<t&&(t=c),f<n&&(n=f),p<i&&(i=p),c>r&&(r=c),f>a&&(a=f),p>o&&(o=p)}return this.min.set(t,n,i),this.max.set(r,a,o),this}setFromBufferAttribute(e){let t=1/0,n=1/0,i=1/0,r=-1/0,a=-1/0,o=-1/0;for(let h=0,l=e.count;h<l;h++){let c=e.getX(h),f=e.getY(h),p=e.getZ(h);c<t&&(t=c),f<n&&(n=f),p<i&&(i=p),c>r&&(r=c),f>a&&(a=f),p>o&&(o=p)}return this.min.set(t,n,i),this.max.set(r,a,o),this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=gi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0)if(t&&n.attributes!=null&&n.attributes.position!==void 0){let r=n.attributes.position;for(let a=0,o=r.count;a<o;a++)gi.fromBufferAttribute(r,a).applyMatrix4(e.matrixWorld),this.expandByPoint(gi)}else n.boundingBox===null&&n.computeBoundingBox(),Ho.copy(n.boundingBox),Ho.applyMatrix4(e.matrixWorld),this.union(Ho);let i=e.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,gi),gi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Cs),lr.subVectors(this.max,Cs),Ui.subVectors(e.a,Cs),Bi.subVectors(e.b,Cs),ki.subVectors(e.c,Cs),si.subVectors(Bi,Ui),ri.subVectors(ki,Bi),xi.subVectors(Ui,ki);let t=[0,-si.z,si.y,0,-ri.z,ri.y,0,-xi.z,xi.y,si.z,0,-si.x,ri.z,0,-ri.x,xi.z,0,-xi.x,-si.y,si.x,0,-ri.y,ri.x,0,-xi.y,xi.x,0];return!Vo(t,Ui,Bi,ki,lr)||(t=[1,0,0,0,1,0,0,0,1],!Vo(t,Ui,Bi,ki,lr))?!1:(cr.crossVectors(si,ri),t=[cr.x,cr.y,cr.z],Vo(t,Ui,Bi,ki,lr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return gi.copy(e).clamp(this.min,this.max).sub(e).length()}getBoundingSphere(e){return this.getCenter(e.center),e.radius=this.getSize(gi).length()*.5,e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},Bn=[new P,new P,new P,new P,new P,new P,new P,new P],gi=new P,Ho=new dn,Ui=new P,Bi=new P,ki=new P,si=new P,ri=new P,xi=new P,Cs=new P,lr=new P,cr=new P,_i=new P;function Vo(s,e,t,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){_i.fromArray(s,r);let o=i.x*Math.abs(_i.x)+i.y*Math.abs(_i.y)+i.z*Math.abs(_i.z),h=e.dot(_i),l=t.dot(_i),c=n.dot(_i);if(Math.max(-Math.max(h,l,c),Math.min(h,l,c))>o)return!1}return!0}var Wu=new dn,Rs=new P,Go=new P,En=class{constructor(e=new P,t=-1){this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Wu.setFromPoints(e).getCenter(n);let i=0;for(let r=0,a=e.length;r<a;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Rs.subVectors(e,this.center);let t=Rs.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Rs,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Go.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Rs.copy(e.center).add(Go)),this.expandByPoint(Rs.copy(e.center).sub(Go))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new P,Wo=new P,hr=new P,oi=new P,qo=new P,ur=new P,Xo=new P,hs=class{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.direction).multiplyScalar(e).add(this.origin)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,kn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.direction).multiplyScalar(n).add(this.origin)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=kn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(kn.copy(this.direction).multiplyScalar(t).add(this.origin),kn.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Wo.copy(e).add(t).multiplyScalar(.5),hr.copy(t).sub(e).normalize(),oi.copy(this.origin).sub(Wo);let r=e.distanceTo(t)*.5,a=-this.direction.dot(hr),o=oi.dot(this.direction),h=-oi.dot(hr),l=oi.lengthSq(),c=Math.abs(1-a*a),f,p,m,g;if(c>0)if(f=a*h-o,p=a*o-h,g=r*c,f>=0)if(p>=-g)if(p<=g){let d=1/c;f*=d,p*=d,m=f*(f+a*p+2*o)+p*(a*f+p+2*h)+l}else p=r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*h)+l;else p=-r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*h)+l;else p<=-g?(f=Math.max(0,-(-a*r+o)),p=f>0?-r:Math.min(Math.max(-r,-h),r),m=-f*f+p*(p+2*h)+l):p<=g?(f=0,p=Math.min(Math.max(-r,-h),r),m=p*(p+2*h)+l):(f=Math.max(0,-(a*r+o)),p=f>0?r:Math.min(Math.max(-r,-h),r),m=-f*f+p*(p+2*h)+l);else p=a>0?-r:r,f=Math.max(0,-(a*p+o)),m=-f*f+p*(p+2*h)+l;return n&&n.copy(this.direction).multiplyScalar(f).add(this.origin),i&&i.copy(hr).multiplyScalar(p).add(Wo),m}intersectSphere(e,t){kn.subVectors(e.center,this.origin);let n=kn.dot(this.direction),i=kn.dot(kn)-n*n,r=e.radius*e.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,h=n+a;return o<0&&h<0?null:o<0?this.at(h,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,a,o,h,l=1/this.direction.x,c=1/this.direction.y,f=1/this.direction.z,p=this.origin;return l>=0?(n=(e.min.x-p.x)*l,i=(e.max.x-p.x)*l):(n=(e.max.x-p.x)*l,i=(e.min.x-p.x)*l),c>=0?(r=(e.min.y-p.y)*c,a=(e.max.y-p.y)*c):(r=(e.max.y-p.y)*c,a=(e.min.y-p.y)*c),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),f>=0?(o=(e.min.z-p.z)*f,h=(e.max.z-p.z)*f):(o=(e.max.z-p.z)*f,h=(e.min.z-p.z)*f),n>h||o>i)||((o>n||n!==n)&&(n=o),(h<i||i!==i)&&(i=h),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,kn)!==null}intersectTriangle(e,t,n,i,r){qo.subVectors(t,e),ur.subVectors(n,e),Xo.crossVectors(qo,ur);let a=this.direction.dot(Xo),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;oi.subVectors(this.origin,e);let h=o*this.direction.dot(ur.crossVectors(oi,ur));if(h<0)return null;let l=o*this.direction.dot(qo.cross(oi));if(l<0||h+l>a)return null;let c=-o*oi.dot(Xo);return c<0?null:this.at(c/a,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ft=class s{constructor(){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1]}set(e,t,n,i,r,a,o,h,l,c,f,p,m,g,d,u){let _=this.elements;return _[0]=e,_[4]=t,_[8]=n,_[12]=i,_[1]=r,_[5]=a,_[9]=o,_[13]=h,_[2]=l,_[6]=c,_[10]=f,_[14]=p,_[3]=m,_[7]=g,_[11]=d,_[15]=u,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Hi.setFromMatrixColumn(e,0).length(),r=1/Hi.setFromMatrixColumn(e,1).length(),a=1/Hi.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,a=Math.cos(n),o=Math.sin(n),h=Math.cos(i),l=Math.sin(i),c=Math.cos(r),f=Math.sin(r);if(e.order==="XYZ"){let p=a*c,m=a*f,g=o*c,d=o*f;t[0]=h*c,t[4]=-h*f,t[8]=l,t[1]=m+g*l,t[5]=p-d*l,t[9]=-o*h,t[2]=d-p*l,t[6]=g+m*l,t[10]=a*h}else if(e.order==="YXZ"){let p=h*c,m=h*f,g=l*c,d=l*f;t[0]=p+d*o,t[4]=g*o-m,t[8]=a*l,t[1]=a*f,t[5]=a*c,t[9]=-o,t[2]=m*o-g,t[6]=d+p*o,t[10]=a*h}else if(e.order==="ZXY"){let p=h*c,m=h*f,g=l*c,d=l*f;t[0]=p-d*o,t[4]=-a*f,t[8]=g+m*o,t[1]=m+g*o,t[5]=a*c,t[9]=d-p*o,t[2]=-a*l,t[6]=o,t[10]=a*h}else if(e.order==="ZYX"){let p=a*c,m=a*f,g=o*c,d=o*f;t[0]=h*c,t[4]=g*l-m,t[8]=p*l+d,t[1]=h*f,t[5]=d*l+p,t[9]=m*l-g,t[2]=-l,t[6]=o*h,t[10]=a*h}else if(e.order==="YZX"){let p=a*h,m=a*l,g=o*h,d=o*l;t[0]=h*c,t[4]=d-p*f,t[8]=g*f+m,t[1]=f,t[5]=a*c,t[9]=-o*c,t[2]=-l*c,t[6]=m*f+g,t[10]=p-d*f}else if(e.order==="XZY"){let p=a*h,m=a*l,g=o*h,d=o*l;t[0]=h*c,t[4]=-f,t[8]=l*c,t[1]=p*f+d,t[5]=a*c,t[9]=m*f-g,t[2]=g*f-m,t[6]=o*c,t[10]=d*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qu,e,Xu)}lookAt(e,t,n){let i=this.elements;return tn.subVectors(e,t),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),ai.crossVectors(n,tn),ai.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),ai.crossVectors(n,tn)),ai.normalize(),dr.crossVectors(tn,ai),i[0]=ai.x,i[4]=dr.x,i[8]=tn.x,i[1]=ai.y,i[5]=dr.y,i[9]=tn.y,i[2]=ai.z,i[6]=dr.z,i[10]=tn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,a=n[0],o=n[4],h=n[8],l=n[12],c=n[1],f=n[5],p=n[9],m=n[13],g=n[2],d=n[6],u=n[10],_=n[14],S=n[3],y=n[7],M=n[11],b=n[15],R=i[0],L=i[4],x=i[8],E=i[12],D=i[1],$=i[5],W=i[9],O=i[13],z=i[2],Y=i[6],K=i[10],ie=i[14],q=i[3],ne=i[7],ee=i[11],be=i[15];return r[0]=a*R+o*D+h*z+l*q,r[4]=a*L+o*$+h*Y+l*ne,r[8]=a*x+o*W+h*K+l*ee,r[12]=a*E+o*O+h*ie+l*be,r[1]=c*R+f*D+p*z+m*q,r[5]=c*L+f*$+p*Y+m*ne,r[9]=c*x+f*W+p*K+m*ee,r[13]=c*E+f*O+p*ie+m*be,r[2]=g*R+d*D+u*z+_*q,r[6]=g*L+d*$+u*Y+_*ne,r[10]=g*x+d*W+u*K+_*ee,r[14]=g*E+d*O+u*ie+_*be,r[3]=S*R+y*D+M*z+b*q,r[7]=S*L+y*$+M*Y+b*ne,r[11]=S*x+y*W+M*K+b*ee,r[15]=S*E+y*O+M*ie+b*be,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],a=e[1],o=e[5],h=e[9],l=e[13],c=e[2],f=e[6],p=e[10],m=e[14],g=e[3],d=e[7],u=e[11],_=e[15];return g*(+r*h*f-i*l*f-r*o*p+n*l*p+i*o*m-n*h*m)+d*(+t*h*m-t*l*p+r*a*p-i*a*m+i*l*c-r*h*c)+u*(+t*l*f-t*o*m-r*a*f+n*a*m+r*o*c-n*l*c)+_*(-i*o*c-t*h*f+t*o*p+i*a*f-n*a*p+n*h*c)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],a=e[4],o=e[5],h=e[6],l=e[7],c=e[8],f=e[9],p=e[10],m=e[11],g=e[12],d=e[13],u=e[14],_=e[15],S=f*u*l-d*p*l+d*h*m-o*u*m-f*h*_+o*p*_,y=g*p*l-c*u*l-g*h*m+a*u*m+c*h*_-a*p*_,M=c*d*l-g*f*l+g*o*m-a*d*m-c*o*_+a*f*_,b=g*f*h-c*d*h-g*o*p+a*d*p+c*o*u-a*f*u,R=t*S+n*y+i*M+r*b;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/R;return e[0]=S*L,e[1]=(d*p*r-f*u*r-d*i*m+n*u*m+f*i*_-n*p*_)*L,e[2]=(o*u*r-d*h*r+d*i*l-n*u*l-o*i*_+n*h*_)*L,e[3]=(f*h*r-o*p*r-f*i*l+n*p*l+o*i*m-n*h*m)*L,e[4]=y*L,e[5]=(c*u*r-g*p*r+g*i*m-t*u*m-c*i*_+t*p*_)*L,e[6]=(g*h*r-a*u*r-g*i*l+t*u*l+a*i*_-t*h*_)*L,e[7]=(a*p*r-c*h*r+c*i*l-t*p*l-a*i*m+t*h*m)*L,e[8]=M*L,e[9]=(g*f*r-c*d*r-g*n*m+t*d*m+c*n*_-t*f*_)*L,e[10]=(a*d*r-g*o*r+g*n*l-t*d*l-a*n*_+t*o*_)*L,e[11]=(c*o*r-a*f*r-c*n*l+t*f*l+a*n*m-t*o*m)*L,e[12]=b*L,e[13]=(c*d*i-g*f*i+g*n*p-t*d*p-c*n*u+t*f*u)*L,e[14]=(g*o*i-a*d*i-g*n*h+t*d*h+a*n*u-t*o*u)*L,e[15]=(a*f*i-c*o*i+c*n*h-t*f*h-a*n*p+t*o*p)*L,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,a=e.x,o=e.y,h=e.z,l=r*a,c=r*o;return this.set(l*a+n,l*o-i*h,l*h+i*o,0,l*o+i*h,c*o+n,c*h-i*a,0,l*h-i*o,c*h+i*a,r*h*h+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,a){return this.set(1,n,r,0,e,1,a,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,a=t._y,o=t._z,h=t._w,l=r+r,c=a+a,f=o+o,p=r*l,m=r*c,g=r*f,d=a*c,u=a*f,_=o*f,S=h*l,y=h*c,M=h*f,b=n.x,R=n.y,L=n.z;return i[0]=(1-(d+_))*b,i[1]=(m+M)*b,i[2]=(g-y)*b,i[3]=0,i[4]=(m-M)*R,i[5]=(1-(p+_))*R,i[6]=(u+S)*R,i[7]=0,i[8]=(g+y)*L,i[9]=(u-S)*L,i[10]=(1-(p+d))*L,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Hi.set(i[0],i[1],i[2]).length(),a=Hi.set(i[4],i[5],i[6]).length(),o=Hi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],yn.copy(this);let l=1/r,c=1/a,f=1/o;return yn.elements[0]*=l,yn.elements[1]*=l,yn.elements[2]*=l,yn.elements[4]*=c,yn.elements[5]*=c,yn.elements[6]*=c,yn.elements[8]*=f,yn.elements[9]*=f,yn.elements[10]*=f,t.setFromRotationMatrix(yn),n.x=r,n.y=a,n.z=o,this}makePerspective(e,t,n,i,r,a){let o=this.elements,h=2*r/(t-e),l=2*r/(n-i),c=(t+e)/(t-e),f=(n+i)/(n-i),p=-(a+r)/(a-r),m=-2*a*r/(a-r);return o[0]=h,o[4]=0,o[8]=c,o[12]=0,o[1]=0,o[5]=l,o[9]=f,o[13]=0,o[2]=0,o[6]=0,o[10]=p,o[14]=m,o[3]=0,o[7]=0,o[11]=-1,o[15]=0,this}makeOrthographic(e,t,n,i,r,a){let o=this.elements,h=1/(t-e),l=1/(n-i),c=1/(a-r),f=(t+e)*h,p=(n+i)*l,m=(a+r)*c;return o[0]=2*h,o[4]=0,o[8]=0,o[12]=-f,o[1]=0,o[5]=2*l,o[9]=0,o[13]=-p,o[2]=0,o[6]=0,o[10]=-2*c,o[14]=-m,o[3]=0,o[7]=0,o[11]=0,o[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Hi=new P,yn=new ft,qu=new P(0,0,0),Xu=new P(1,1,1),ai=new P,dr=new P,tn=new P,ec=new ft,tc=new Sn,Xr=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],a=i[4],o=i[8],h=i[1],l=i[5],c=i[9],f=i[2],p=i[6],m=i[10];switch(t){case"XYZ":this._y=Math.asin(Tt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Tt(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Tt(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Tt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Tt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-c,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Tt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return ec.makeRotationFromQuaternion(e),this.setFromRotationMatrix(ec,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tc.setFromEuler(this),this.setFromQuaternion(tc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xr.DEFAULT_ORDER="XYZ";var Xs=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Yu=0,nc=new P,Vi=new Sn,Hn=new ft,fr=new P,Ps=new P,Zu=new P,Ju=new Sn,ic=new P(1,0,0),sc=new P(0,1,0),rc=new P(0,0,1),$u={type:"added"},oc={type:"removed"},At=class s extends Rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yu++}),this.uuid=Yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new P,t=new Xr,n=new Sn,i=new P(1,1,1);function r(){n.setFromEuler(t,!1)}function a(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ft},normalMatrix:{value:new sn}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.layers=new Xs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.multiply(Vi),this}rotateOnWorldAxis(e,t){return Vi.setFromAxisAngle(e,t),this.quaternion.premultiply(Vi),this}rotateX(e){return this.rotateOnAxis(ic,e)}rotateY(e){return this.rotateOnAxis(sc,e)}rotateZ(e){return this.rotateOnAxis(rc,e)}translateOnAxis(e,t){return nc.copy(e).applyQuaternion(this.quaternion),this.position.add(nc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ic,e)}translateY(e){return this.translateOnAxis(sc,e)}translateZ(e){return this.translateOnAxis(rc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Hn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?fr.copy(e):fr.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ps.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Hn.lookAt(Ps,fr,this.up):Hn.lookAt(fr,Ps,this.up),this.quaternion.setFromRotationMatrix(Hn),i&&(Hn.extractRotation(i.matrixWorld),Vi.setFromRotationMatrix(Hn),this.quaternion.premultiply(Vi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent($u)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oc)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){for(let e=0;e<this.children.length;e++){let t=this.children[e];t.parent=null,t.dispatchEvent(oc)}return this.children.length=0,this}attach(e){return this.updateWorldMatrix(!0,!1),Hn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Hn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Hn),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t){let n=[];this[e]===t&&n.push(this);for(let i=0,r=this.children.length;i<r;i++){let a=this.children[i].getObjectsByProperty(e,t);a.length>0&&(n=n.concat(a))}return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,e,Zu),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ps,Ju,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++){let o=i[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.5,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON()));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let l=0,c=h.length;l<c;l++){let f=h[l];r(e.shapes,f)}else r(e.shapes,h)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,l=this.material.length;h<l;h++)o.push(r(e.materials,this.material[h]));i.material=o}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];i.animations.push(r(e.animations,h))}}if(t){let o=a(e.geometries),h=a(e.materials),l=a(e.textures),c=a(e.images),f=a(e.shapes),p=a(e.skeletons),m=a(e.animations),g=a(e.nodes);o.length>0&&(n.geometries=o),h.length>0&&(n.materials=h),l.length>0&&(n.textures=l),c.length>0&&(n.images=c),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),m.length>0&&(n.animations=m),g.length>0&&(n.nodes=g)}return n.object=i,n;function a(o){let h=[];for(let l in o){let c=o[l];delete c.metadata,h.push(c)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};At.DEFAULT_UP=new P(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var vn=new P,Vn=new P,Yo=new P,Gn=new P,Gi=new P,Wi=new P,ac=new P,Zo=new P,Jo=new P,$o=new P,Ei=class s{constructor(e=new P,t=new P,n=new P){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),vn.subVectors(e,t),i.cross(vn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){vn.subVectors(i,t),Vn.subVectors(n,t),Yo.subVectors(e,t);let a=vn.dot(vn),o=vn.dot(Vn),h=vn.dot(Yo),l=Vn.dot(Vn),c=Vn.dot(Yo),f=a*l-o*o;if(f===0)return r.set(-2,-1,-1);let p=1/f,m=(l*h-o*c)*p,g=(a*c-o*h)*p;return r.set(1-m-g,g,m)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Gn),Gn.x>=0&&Gn.y>=0&&Gn.x+Gn.y<=1}static getUV(e,t,n,i,r,a,o,h){return this.getBarycoord(e,t,n,i,Gn),h.set(0,0),h.addScaledVector(r,Gn.x),h.addScaledVector(a,Gn.y),h.addScaledVector(o,Gn.z),h}static isFrontFacing(e,t,n,i){return vn.subVectors(n,t),Vn.subVectors(e,t),vn.cross(Vn).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return vn.subVectors(this.c,this.b),Vn.subVectors(this.a,this.b),vn.cross(Vn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return s.getUV(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,a,o;Gi.subVectors(i,n),Wi.subVectors(r,n),Zo.subVectors(e,n);let h=Gi.dot(Zo),l=Wi.dot(Zo);if(h<=0&&l<=0)return t.copy(n);Jo.subVectors(e,i);let c=Gi.dot(Jo),f=Wi.dot(Jo);if(c>=0&&f<=c)return t.copy(i);let p=h*f-c*l;if(p<=0&&h>=0&&c<=0)return a=h/(h-c),t.copy(n).addScaledVector(Gi,a);$o.subVectors(e,r);let m=Gi.dot($o),g=Wi.dot($o);if(g>=0&&m<=g)return t.copy(r);let d=m*l-h*g;if(d<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(n).addScaledVector(Wi,o);let u=c*g-m*f;if(u<=0&&f-c>=0&&m-g>=0)return ac.subVectors(r,i),o=(f-c)/(f-c+(m-g)),t.copy(i).addScaledVector(ac,o);let _=1/(u+d+p);return a=d*_,o=p*_,t.copy(n).addScaledVector(Gi,a).addScaledVector(Wi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},ju=0,Pn=class extends Rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=Yn(),this.name="",this.type="Material",this.blending=is,this.side=wn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.blendSrc=Zc,this.blendDst=Jc,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.depthFunc=pa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Oo,this.stencilZFail=Oo,this.stencilZPass=Oo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn("THREE.Material: '"+t+"' parameter is undefined.");continue}let i=this[t];if(i===void 0){console.warn("THREE."+this.type+": '"+t+"' is not a property of this material.");continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.5,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==wn&&(n.side=this.side),this.vertexColors&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=this.transparent),n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.stencilWrite=this.stencilWrite,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaToCoverage===!0&&(n.alphaToCoverage=this.alphaToCoverage),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=this.premultipliedAlpha),this.forceSinglePass===!0&&(n.forceSinglePass=this.forceSinglePass),this.wireframe===!0&&(n.wireframe=this.wireframe),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=this.flatShading),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(t){let r=i(e.textures),a=i(e.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},fn=class extends Pn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=$c,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},St=new P,pr=new Pe,Dt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ya,this.updateRange={offset:0,count:-1},this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)pr.fromBufferAttribute(this,t),pr.applyMatrix3(e),this.setXY(t,pr.x,pr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qn(t,this.array)),t}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qn(t,this.array)),t}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qn(t,this.array)),t}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ya&&(e.usage=this.usage),(this.updateRange.offset!==0||this.updateRange.count!==-1)&&(e.updateRange=this.updateRange),e}copyColorsArray(){console.error("THREE.BufferAttribute: copyColorsArray() was removed in r144.")}copyVector2sArray(){console.error("THREE.BufferAttribute: copyVector2sArray() was removed in r144.")}copyVector3sArray(){console.error("THREE.BufferAttribute: copyVector3sArray() was removed in r144.")}copyVector4sArray(){console.error("THREE.BufferAttribute: copyVector4sArray() was removed in r144.")}};var Yr=class extends Dt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Zr=class extends Dt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var st=class extends Dt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var Ku=0,ln=new ft,jo=new At,qi=new P,nn=new dn,Ls=new dn,It=new P,Xe=class s extends Rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=Yn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?Zr:Yr)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new sn().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ln.makeRotationFromQuaternion(e),this.applyMatrix4(ln),this}rotateX(e){return ln.makeRotationX(e),this.applyMatrix4(ln),this}rotateY(e){return ln.makeRotationY(e),this.applyMatrix4(ln),this}rotateZ(e){return ln.makeRotationZ(e),this.applyMatrix4(ln),this}translate(e,t,n){return ln.makeTranslation(e,t,n),this.applyMatrix4(ln),this}scale(e,t,n){return ln.makeScale(e,t,n),this.applyMatrix4(ln),this}lookAt(e){return jo.lookAt(e),jo.updateMatrix(),this.applyMatrix4(jo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qi).negate(),this.translate(qi.x,qi.y,qi.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new st(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];nn.setFromBufferAttribute(r),this.morphTargetsRelative?(It.addVectors(this.boundingBox.min,nn.min),this.boundingBox.expandByPoint(It),It.addVectors(this.boundingBox.max,nn.max),this.boundingBox.expandByPoint(It)):(this.boundingBox.expandByPoint(nn.min),this.boundingBox.expandByPoint(nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new P,1/0);return}if(e){let n=this.boundingSphere.center;if(nn.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){let o=t[r];Ls.setFromBufferAttribute(o),this.morphTargetsRelative?(It.addVectors(nn.min,Ls.min),nn.expandByPoint(It),It.addVectors(nn.max,Ls.max),nn.expandByPoint(It)):(nn.expandByPoint(Ls.min),nn.expandByPoint(Ls.max))}nn.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)It.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(It));if(t)for(let r=0,a=t.length;r<a;r++){let o=t[r],h=this.morphTargetsRelative;for(let l=0,c=o.count;l<c;l++)It.fromBufferAttribute(o,l),h&&(qi.fromBufferAttribute(e,l),It.add(qi)),i=Math.max(i,n.distanceToSquared(It))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,a=t.uv.array,o=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Dt(new Float32Array(4*o),4));let h=this.getAttribute("tangent").array,l=[],c=[];for(let D=0;D<o;D++)l[D]=new P,c[D]=new P;let f=new P,p=new P,m=new P,g=new Pe,d=new Pe,u=new Pe,_=new P,S=new P;function y(D,$,W){f.fromArray(i,D*3),p.fromArray(i,$*3),m.fromArray(i,W*3),g.fromArray(a,D*2),d.fromArray(a,$*2),u.fromArray(a,W*2),p.sub(f),m.sub(f),d.sub(g),u.sub(g);let O=1/(d.x*u.y-u.x*d.y);isFinite(O)&&(_.copy(p).multiplyScalar(u.y).addScaledVector(m,-d.y).multiplyScalar(O),S.copy(m).multiplyScalar(d.x).addScaledVector(p,-u.x).multiplyScalar(O),l[D].add(_),l[$].add(_),l[W].add(_),c[D].add(S),c[$].add(S),c[W].add(S))}let M=this.groups;M.length===0&&(M=[{start:0,count:n.length}]);for(let D=0,$=M.length;D<$;++D){let W=M[D],O=W.start,z=W.count;for(let Y=O,K=O+z;Y<K;Y+=3)y(n[Y+0],n[Y+1],n[Y+2])}let b=new P,R=new P,L=new P,x=new P;function E(D){L.fromArray(r,D*3),x.copy(L);let $=l[D];b.copy($),b.sub(L.multiplyScalar(L.dot($))).normalize(),R.crossVectors(x,$);let O=R.dot(c[D])<0?-1:1;h[D*4]=b.x,h[D*4+1]=b.y,h[D*4+2]=b.z,h[D*4+3]=O}for(let D=0,$=M.length;D<$;++D){let W=M[D],O=W.start,z=W.count;for(let Y=O,K=O+z;Y<K;Y+=3)E(n[Y+0]),E(n[Y+1]),E(n[Y+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Dt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,m=n.count;p<m;p++)n.setXYZ(p,0,0,0);let i=new P,r=new P,a=new P,o=new P,h=new P,l=new P,c=new P,f=new P;if(e)for(let p=0,m=e.count;p<m;p+=3){let g=e.getX(p+0),d=e.getX(p+1),u=e.getX(p+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,d),a.fromBufferAttribute(t,u),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),o.fromBufferAttribute(n,g),h.fromBufferAttribute(n,d),l.fromBufferAttribute(n,u),o.add(c),h.add(c),l.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(d,h.x,h.y,h.z),n.setXYZ(u,l.x,l.y,l.z)}else for(let p=0,m=t.count;p<m;p+=3)i.fromBufferAttribute(t,p+0),r.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),c.subVectors(a,r),f.subVectors(i,r),c.cross(f),n.setXYZ(p+0,c.x,c.y,c.z),n.setXYZ(p+1,c.x,c.y,c.z),n.setXYZ(p+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}merge(){return console.error("THREE.BufferGeometry.merge() has been removed. Use THREE.BufferGeometryUtils.mergeBufferGeometries() instead."),this}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)It.fromBufferAttribute(e,t),It.normalize(),e.setXYZ(t,It.x,It.y,It.z)}toNonIndexed(){function e(o,h){let l=o.array,c=o.itemSize,f=o.normalized,p=new l.constructor(h.length*c),m=0,g=0;for(let d=0,u=h.length;d<u;d++){o.isInterleavedBufferAttribute?m=h[d]*o.data.stride+o.offset:m=h[d]*c;for(let _=0;_<c;_++)p[g++]=l[m++]}return new Dt(p,c,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let o in i){let h=i[o],l=e(h,n);t.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let h=[],l=r[o];for(let c=0,f=l.length;c<f;c++){let p=l[c],m=e(p,n);h.push(m)}t.morphAttributes[o]=h}t.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){let e={metadata:{version:4.5,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let l in h)h[l]!==void 0&&(e[l]=h[l]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let h in n){let l=n[h];e.data.attributes[h]=l.toJSON(e.data)}let i={},r=!1;for(let h in this.morphAttributes){let l=this.morphAttributes[h],c=[];for(let f=0,p=l.length;f<p;f++){let m=l[f];c.push(m.toJSON(e.data))}c.length>0&&(i[h]=c,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let l in i){let c=i[l];this.setAttribute(l,c.clone(t))}let r=e.morphAttributes;for(let l in r){let c=[],f=r[l];for(let p=0,m=f.length;p<m;p++)c.push(f[p].clone(t));this.morphAttributes[l]=c}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let l=0,c=a.length;l<c;l++){let f=a[l];this.addGroup(f.start,f.count,f.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,e.parameters!==void 0&&(this.parameters=Object.assign({},e.parameters)),this}dispose(){this.dispatchEvent({type:"dispose"})}},lc=new ft,Xi=new hs,Ko=new En,Is=new P,Ds=new P,Ns=new P,Qo=new P,mr=new P,gr=new Pe,xr=new Pe,_r=new Pe,ea=new P,yr=new P,De=class extends At{constructor(e=new Xe,t=new fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let o=this.morphTargetInfluences;if(r&&o){mr.set(0,0,0);for(let h=0,l=r.length;h<l;h++){let c=o[h],f=r[h];c!==0&&(Qo.fromBufferAttribute(f,e),a?mr.addScaledVector(Qo,c):mr.addScaledVector(Qo.sub(t),c))}t.add(mr)}return this.isSkinnedMesh&&this.boneTransform(e,t),t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;if(i===void 0||(n.boundingSphere===null&&n.computeBoundingSphere(),Ko.copy(n.boundingSphere),Ko.applyMatrix4(r),e.ray.intersectsSphere(Ko)===!1)||(lc.copy(r).invert(),Xi.copy(e.ray).applyMatrix4(lc),n.boundingBox!==null&&Xi.intersectsBox(n.boundingBox)===!1))return;let a,o=n.index,h=n.attributes.position,l=n.attributes.uv,c=n.attributes.uv2,f=n.groups,p=n.drawRange;if(o!==null)if(Array.isArray(i))for(let m=0,g=f.length;m<g;m++){let d=f[m],u=i[d.materialIndex],_=Math.max(d.start,p.start),S=Math.min(o.count,Math.min(d.start+d.count,p.start+p.count));for(let y=_,M=S;y<M;y+=3){let b=o.getX(y),R=o.getX(y+1),L=o.getX(y+2);a=vr(this,u,e,Xi,l,c,b,R,L),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=d.materialIndex,t.push(a))}}else{let m=Math.max(0,p.start),g=Math.min(o.count,p.start+p.count);for(let d=m,u=g;d<u;d+=3){let _=o.getX(d),S=o.getX(d+1),y=o.getX(d+2);a=vr(this,i,e,Xi,l,c,_,S,y),a&&(a.faceIndex=Math.floor(d/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(i))for(let m=0,g=f.length;m<g;m++){let d=f[m],u=i[d.materialIndex],_=Math.max(d.start,p.start),S=Math.min(h.count,Math.min(d.start+d.count,p.start+p.count));for(let y=_,M=S;y<M;y+=3){let b=y,R=y+1,L=y+2;a=vr(this,u,e,Xi,l,c,b,R,L),a&&(a.faceIndex=Math.floor(y/3),a.face.materialIndex=d.materialIndex,t.push(a))}}else{let m=Math.max(0,p.start),g=Math.min(h.count,p.start+p.count);for(let d=m,u=g;d<u;d+=3){let _=d,S=d+1,y=d+2;a=vr(this,i,e,Xi,l,c,_,S,y),a&&(a.faceIndex=Math.floor(d/3),t.push(a))}}}};function Qu(s,e,t,n,i,r,a,o){let h;if(e.side===Jt?h=n.intersectTriangle(a,r,i,!0,o):h=n.intersectTriangle(i,r,a,e.side===wn,o),h===null)return null;yr.copy(o),yr.applyMatrix4(s.matrixWorld);let l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:s}}function vr(s,e,t,n,i,r,a,o,h){s.getVertexPosition(a,Is),s.getVertexPosition(o,Ds),s.getVertexPosition(h,Ns);let l=Qu(s,e,t,n,Is,Ds,Ns,ea);if(l){i&&(gr.fromBufferAttribute(i,a),xr.fromBufferAttribute(i,o),_r.fromBufferAttribute(i,h),l.uv=Ei.getUV(ea,Is,Ds,Ns,gr,xr,_r,new Pe)),r&&(gr.fromBufferAttribute(r,a),xr.fromBufferAttribute(r,o),_r.fromBufferAttribute(r,h),l.uv2=Ei.getUV(ea,Is,Ds,Ns,gr,xr,_r,new Pe));let c={a,b:o,c:h,normal:new P,materialIndex:0};Ei.getNormal(Is,Ds,Ns,c.normal),l.face=c}return l}var jt=class s extends Xe{constructor(e=1,t=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let h=[],l=[],c=[],f=[],p=0,m=0;g("z","y","x",-1,-1,n,t,e,a,r,0),g("z","y","x",1,-1,n,t,-e,a,r,1),g("x","z","y",1,1,e,n,t,i,a,2),g("x","z","y",1,-1,e,n,-t,i,a,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(h),this.setAttribute("position",new st(l,3)),this.setAttribute("normal",new st(c,3)),this.setAttribute("uv",new st(f,2));function g(d,u,_,S,y,M,b,R,L,x,E){let D=M/L,$=b/x,W=M/2,O=b/2,z=R/2,Y=L+1,K=x+1,ie=0,q=0,ne=new P;for(let ee=0;ee<K;ee++){let be=ee*$-O;for(let H=0;H<Y;H++){let te=H*D-W;ne[d]=te*S,ne[u]=be*y,ne[_]=z,l.push(ne.x,ne.y,ne.z),ne[d]=0,ne[u]=0,ne[_]=R>0?1:-1,c.push(ne.x,ne.y,ne.z),f.push(H/L),f.push(1-ee/x),ie+=1}}for(let ee=0;ee<x;ee++)for(let be=0;be<L;be++){let H=p+be+Y*ee,te=p+be+Y*(ee+1),ae=p+(be+1)+Y*(ee+1),he=p+(be+1)+Y*ee;h.push(H,te,he),h.push(te,ae,he),q+=6}o.addGroup(m,q,E),m+=q,p+=ie}}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function us(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function qt(s){let e={};for(let t=0;t<s.length;t++){let n=us(s[t]);for(let i in n)e[i]=n[i]}return e}function ed(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function ih(s){return s.getRenderTarget()===null&&s.outputEncoding===dt?Cn:qs}var uo={clone:us,merge:qt},td=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends Pn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=td,this.fragmentShader=nd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv2:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=us(e.uniforms),this.uniformsGroups=ed(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?t.uniforms[i]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[i]={type:"m4",value:a.toArray()}:t.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Jr=class extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(-t[8],-t[9],-t[10]).normalize()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ht=class extends Jr{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=kr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return kr*2*Math.atan(Math.tan(rs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rs*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/h,t-=a.offsetY*n/l,i*=a.width/h,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Yi=-90,Zi=1,wa=class extends At{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n;let i=new Ht(Yi,Zi,e,t);i.layers=this.layers,i.up.set(0,1,0),i.lookAt(1,0,0),this.add(i);let r=new Ht(Yi,Zi,e,t);r.layers=this.layers,r.up.set(0,1,0),r.lookAt(-1,0,0),this.add(r);let a=new Ht(Yi,Zi,e,t);a.layers=this.layers,a.up.set(0,0,-1),a.lookAt(0,1,0),this.add(a);let o=new Ht(Yi,Zi,e,t);o.layers=this.layers,o.up.set(0,0,1),o.lookAt(0,-1,0),this.add(o);let h=new Ht(Yi,Zi,e,t);h.layers=this.layers,h.up.set(0,1,0),h.lookAt(0,0,1),this.add(h);let l=new Ht(Yi,Zi,e,t);l.layers=this.layers,l.up.set(0,1,0),l.lookAt(0,0,-1),this.add(l)}update(e,t){this.parent===null&&this.updateMatrixWorld();let n=this.renderTarget,[i,r,a,o,h,l]=this.children,c=e.getRenderTarget(),f=e.toneMapping,p=e.xr.enabled;e.toneMapping=Xn,e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0),e.render(t,i),e.setRenderTarget(n,1),e.render(t,r),e.setRenderTarget(n,2),e.render(t,a),e.setRenderTarget(n,3),e.render(t,o),e.setRenderTarget(n,4),e.render(t,h),n.texture.generateMipmaps=m,e.setRenderTarget(n,5),e.render(t,l),e.setRenderTarget(c),e.toneMapping=f,e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},$r=class extends un{constructor(e,t,n,i,r,a,o,h,l,c){e=e!==void 0?e:[],t=t!==void 0?t:as,super(e,t,n,i,r,a,o,h,l,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Sa=class extends Jn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];this.texture=new $r(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.encoding),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cn}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.encoding=t.encoding,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new jt(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:us(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Jt,blending:ci});r.uniforms.tEquirect.value=t;let a=new De(i,r),o=t.minFilter;return t.minFilter===Gs&&(t.minFilter=cn),new wa(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,n,i);e.setRenderTarget(r)}},ta=new P,id=new P,sd=new sn,Wn=class{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=ta.subVectors(n,t).cross(id.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(this.normal).multiplyScalar(-this.distanceToPoint(e)).add(e)}intersectLine(e,t){let n=e.delta(ta),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(n).multiplyScalar(r).add(e.start)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||sd.getNormalMatrix(e),i=this.coplanarPoint(ta).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new En,Mr=new P,Ys=class{constructor(e=new Wn,t=new Wn,n=new Wn,i=new Wn,r=new Wn,a=new Wn){this.planes=[e,t,n,i,r,a]}set(e,t,n,i,r,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e){let t=this.planes,n=e.elements,i=n[0],r=n[1],a=n[2],o=n[3],h=n[4],l=n[5],c=n[6],f=n[7],p=n[8],m=n[9],g=n[10],d=n[11],u=n[12],_=n[13],S=n[14],y=n[15];return t[0].setComponents(o-i,f-h,d-p,y-u).normalize(),t[1].setComponents(o+i,f+h,d+p,y+u).normalize(),t[2].setComponents(o+r,f+l,d+m,y+_).normalize(),t[3].setComponents(o-r,f-l,d-m,y-_).normalize(),t[4].setComponents(o-a,f-c,d-g,y-S).normalize(),t[5].setComponents(o+a,f+c,d+g,y+S).normalize(),this}intersectsObject(e){let t=e.geometry;return t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(Mr.x=i.normal.x>0?e.max.x:e.min.x,Mr.y=i.normal.y>0?e.max.y:e.min.y,Mr.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(Mr)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function sh(){let s=null,e=!1,t=null,n=null;function i(r,a){t(r,a),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function rd(s,e){let t=e.isWebGL2,n=new WeakMap;function i(l,c){let f=l.array,p=l.usage,m=s.createBuffer();s.bindBuffer(c,m),s.bufferData(c,f,p),l.onUploadCallback();let g;if(f instanceof Float32Array)g=5126;else if(f instanceof Uint16Array)if(l.isFloat16BufferAttribute)if(t)g=5131;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=5123;else if(f instanceof Int16Array)g=5122;else if(f instanceof Uint32Array)g=5125;else if(f instanceof Int32Array)g=5124;else if(f instanceof Int8Array)g=5120;else if(f instanceof Uint8Array)g=5121;else if(f instanceof Uint8ClampedArray)g=5121;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:g,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version}}function r(l,c,f){let p=c.array,m=c.updateRange;s.bindBuffer(f,l),m.count===-1?s.bufferSubData(f,0,p):(t?s.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p,m.offset,m.count):s.bufferSubData(f,m.offset*p.BYTES_PER_ELEMENT,p.subarray(m.offset,m.offset+m.count)),m.count=-1),c.onUploadCallback()}function a(l){return l.isInterleavedBufferAttribute&&(l=l.data),n.get(l)}function o(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=n.get(l);c&&(s.deleteBuffer(c.buffer),n.delete(l))}function h(l,c){if(l.isGLBufferAttribute){let p=n.get(l);(!p||p.version<l.version)&&n.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}l.isInterleavedBufferAttribute&&(l=l.data);let f=n.get(l);f===void 0?n.set(l,i(l,c)):f.version<l.version&&(r(f.buffer,l,c),f.version=l.version)}return{get:a,remove:o,update:h}}var Zs=class s extends Xe{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,a=t/2,o=Math.floor(n),h=Math.floor(i),l=o+1,c=h+1,f=e/o,p=t/h,m=[],g=[],d=[],u=[];for(let _=0;_<c;_++){let S=_*p-a;for(let y=0;y<l;y++){let M=y*f-r;g.push(M,-S,0),d.push(0,0,1),u.push(y/o),u.push(1-_/h)}}for(let _=0;_<h;_++)for(let S=0;S<o;S++){let y=S+l*_,M=S+l*(_+1),b=S+1+l*(_+1),R=S+1+l*_;m.push(y,M,R),m.push(M,b,R)}this.setIndex(m),this.setAttribute("position",new st(g,3)),this.setAttribute("normal",new st(d,3)),this.setAttribute("uv",new st(u,2))}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},od=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ld=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,cd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,hd=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vUv2 ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometry.normal, geometry.viewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,ud=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,dd="vec3 transformed = vec3( position );",fd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,pd=`vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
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
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float roughness ) {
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
#ifdef USE_IRIDESCENCE
	vec3 BRDF_GGX_Iridescence( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 f0, const in float f90, const in float iridescence, const in vec3 iridescenceFresnel, const in float roughness ) {
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = mix( F_Schlick( f0, f90, dotVH ), iridescenceFresnel, iridescence );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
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
float G_BlinnPhong_Implicit( ) {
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
#endif`,md=`#ifdef USE_IRIDESCENCE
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
		float R21 = R12;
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
#endif`,gd=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vUv );
		vec2 dSTdy = dFdy( vUv );
		float Hll = bumpScale * texture2D( bumpMap, vUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = dFdx( surf_pos.xyz );
		vec3 vSigmaY = dFdy( surf_pos.xyz );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,vd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Md=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ed=`#define PI 3.141592653589793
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
struct GeometricContext {
	vec3 position;
	vec3 normal;
	vec3 viewDir;
#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal;
#endif
};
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}`,Td=`#ifdef ENVMAP_TYPE_CUBE_UV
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
	#define cubeUV_v0 0.339
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_v1 0.276
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_v4 0.046
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_v5 0.016
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_v6 0.0038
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
#endif`,Ad=`vec3 transformedNormal = objectNormal;
#ifdef USE_INSTANCING
	mat3 m = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( m[ 0 ], m[ 0 ] ), dot( m[ 1 ], m[ 1 ] ), dot( m[ 2 ], m[ 2 ] ) );
	transformedNormal = m * transformedNormal;
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	vec3 transformedTangent = ( modelViewMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vUv ).x * displacementScale + displacementBias );
#endif`,Pd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",Dd=`vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Nd=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,Od=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Fd=`#ifdef USE_ENVMAP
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
#endif`,zd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,kd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Gd=`#ifdef USE_GRADIENTMAP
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
}`,Wd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vUv2 );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,qd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Xd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in GeometricContext geometry, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
uniform vec3 lightProbe[ 9 ];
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
	#if defined ( PHYSICALLY_CORRECT_LIGHTS )
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#else
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#endif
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
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, const in GeometricContext geometry, out IncidentLight light ) {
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
	void getPointLightInfo( const in PointLight pointLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometry.position;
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
	void getSpotLightInfo( const in SpotLight spotLight, const in GeometricContext geometry, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometry.position;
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
#endif`,Jd=`#if defined( USE_ENVMAP )
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#if defined( ENVMAP_TYPE_CUBE_UV )
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
#endif`,$d=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jd=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometry.normal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in GeometricContext geometry, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in GeometricContext geometry, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ef=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( geometryNormal ) ), abs( dFdy( geometryNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULARINTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vUv ).a;
		#endif
		#ifdef USE_SPECULARCOLORMAP
			specularColorFactor *= texture2D( specularColorMap, vUv ).rgb;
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
		material.clearcoat *= texture2D( clearcoatMap, vUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEENCOLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEENROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vUv ).a;
	#endif
#endif`,tf=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
};
vec3 clearcoatSpecular = vec3( 0.0 );
vec3 sheenSpecular = vec3( 0.0 );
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
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometry.normal;
		vec3 viewDir = geometry.viewDir;
		vec3 position = geometry.position;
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
void RE_Direct_Physical( const in IncidentLight directLight, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometry.normal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometry.clearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecular += ccIrradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.clearcoatNormal, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * BRDF_Sheen( directLight.direction, geometry.viewDir, geometry.normal, material.sheenColor, material.sheenRoughness );
	#endif
	#ifdef USE_IRIDESCENCE
		reflectedLight.directSpecular += irradiance * BRDF_GGX_Iridescence( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness );
	#else
		reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometry.viewDir, geometry.normal, material.specularColor, material.specularF90, material.roughness );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in GeometricContext geometry, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecular += clearcoatRadiance * EnvironmentBRDF( geometry.clearcoatNormal, geometry.viewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecular += irradiance * material.sheenColor * IBLSheenBRDF( geometry.normal, geometry.viewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometry.normal, geometry.viewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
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
}`,nf=`
GeometricContext geometry;
geometry.position = - vViewPosition;
geometry.normal = normal;
geometry.viewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
#ifdef USE_CLEARCOAT
	geometry.clearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometry.viewDir ) );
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
		getPointLightInfo( pointLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getSpotLightInfo( spotLight, geometry, directLight );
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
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
		getDirectionalLightInfo( directionalLight, geometry, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometry, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	irradiance += getLightProbeIrradiance( lightProbe, geometry.normal );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometry.normal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometry.normal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	radiance += getIBLRadiance( geometry.viewDir, geometry.normal, material.roughness );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometry.viewDir, geometry.clearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,rf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometry, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometry, material, reflectedLight );
#endif`,of=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,af=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,cf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,hf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,uf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,df=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,ff=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	uniform mat3 uvTransform;
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gf=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,_f=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,yf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,vf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	#ifdef USE_TANGENT
		vec3 tangent = normalize( vTangent );
		vec3 bitangent = normalize( vBitangent );
		#ifdef DOUBLE_SIDED
			tangent = tangent * faceDirection;
			bitangent = bitangent * faceDirection;
		#endif
		#if defined( TANGENTSPACE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP )
			mat3 vTBN = mat3( tangent, bitangent, normal );
		#endif
	#endif
#endif
vec3 geometryNormal = normal;`,Mf=`#ifdef OBJECTSPACE_NORMALMAP
	normal = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( TANGENTSPACE_NORMALMAP )
	vec3 mapN = texture2D( normalMap, vUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	#ifdef USE_TANGENT
		normal = normalize( vTBN * mapN );
	#else
		normal = perturbNormal2Arb( - vViewPosition, normal, mapN, faceDirection );
	#endif
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,bf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ef=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef OBJECTSPACE_NORMALMAP
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( TANGENTSPACE_NORMALMAP ) || defined ( USE_CLEARCOAT_NORMALMAP ) )
	vec3 perturbNormal2Arb( vec3 eye_pos, vec3 surf_norm, vec3 mapN, float faceDirection ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( vUv.st );
		vec2 st1 = dFdy( vUv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : faceDirection * inversesqrt( det );
		return normalize( T * ( mapN.x * scale ) + B * ( mapN.y * scale ) + N * mapN.z );
	}
#endif`,Tf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = geometryNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	#ifdef USE_TANGENT
		clearcoatNormal = normalize( vTBN * clearcoatMapN );
	#else
		clearcoatNormal = perturbNormal2Arb( - vViewPosition, clearcoatNormal, clearcoatMapN, faceDirection );
	#endif
#endif`,Cf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif`,Rf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha + 0.1;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float linearClipZ, const in float near, const in float far ) {
	return linearClipZ * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float invClipZ, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * invClipZ - far );
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Df=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Nf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Of=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Ff=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Uf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,Bf=`#if NUM_SPOT_LIGHT_COORDS > 0
  uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
  varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,kf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Vf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	uniform int boneTextureSize;
	mat4 getBoneMatrix( const in float i ) {
		float j = i * 4.0;
		float x = mod( j, float( boneTextureSize ) );
		float y = floor( j / float( boneTextureSize ) );
		float dx = 1.0 / float( boneTextureSize );
		float dy = 1.0 / float( boneTextureSize );
		y = dy * ( y + 0.5 );
		vec4 v1 = texture2D( boneTexture, vec2( dx * ( x + 0.5 ), y ) );
		vec4 v2 = texture2D( boneTexture, vec2( dx * ( x + 1.5 ), y ) );
		vec4 v3 = texture2D( boneTexture, vec2( dx * ( x + 2.5 ), y ) );
		vec4 v4 = texture2D( boneTexture, vec2( dx * ( x + 3.5 ), y ) );
		mat4 bone = mat4( v1, v2, v3, v4 );
		return bone;
	}
#endif`,Wf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,qf=`#ifdef USE_SKINNING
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
#endif`,Xf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return toneMappingExposure * color;
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,$f=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmission = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmission.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmission.rgb, material.transmission );
#endif`,jf=`#ifdef USE_TRANSMISSION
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
		float framebufferLod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		#ifdef texture2DLodEXT
			return texture2DLodEXT( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#else
			return texture2D( transmissionSamplerMap, fragCoord.xy, framebufferLod );
		#endif
	}
	vec3 applyVolumeAttenuation( const in vec3 radiance, const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return radiance;
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance * radiance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 attenuatedColor = applyVolumeAttenuation( transmittedLight.rgb, length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		return vec4( ( 1.0 - F ) * attenuatedColor * diffuseColor, transmittedLight.a );
	}
#endif`,Kf=`#if ( defined( USE_UV ) && ! defined( UVS_VERTEX_ONLY ) )
	varying vec2 vUv;
#endif`,Qf=`#ifdef USE_UV
	#ifdef UVS_VERTEX_ONLY
		vec2 vUv;
	#else
		varying vec2 vUv;
	#endif
	uniform mat3 uvTransform;
#endif`,ep=`#ifdef USE_UV
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
#endif`,tp=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	varying vec2 vUv2;
#endif`,np=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	attribute vec2 uv2;
	varying vec2 vUv2;
	uniform mat3 uv2Transform;
#endif`,ip=`#if defined( USE_LIGHTMAP ) || defined( USE_AOMAP )
	vUv2 = ( uv2Transform * vec3( uv2, 1 ) ).xy;
#endif`,sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,op=`uniform sampler2D t2D;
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
	#include <encodings_fragment>
}`,ap=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,lp=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,cp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,up=`#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,dp=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,fp=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <skinbase_vertex>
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
}`,pp=`#define DISTANCE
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
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,mp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,gp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
}`,xp=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,_p=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,yp=`#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,vp=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vUv2 );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Mp=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,bp=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,wp=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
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
	#include <morphcolor_vertex>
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
}`,Sp=`#define MATCAP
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
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ep=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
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
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Tp=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( TANGENTSPACE_NORMALMAP )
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Ap=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Cp=`#define PHONG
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
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Rp=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Pp=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULARINTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
	#ifdef USE_SPECULARCOLORMAP
		uniform sampler2D specularColorMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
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
	#ifdef USE_SHEENCOLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEENROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <bsdfs>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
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
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecular;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometry.clearcoatNormal, geometry.viewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + clearcoatSpecular * material.clearcoat;
	#endif
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lp=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <uv_pars_vertex>
#include <uv2_pars_vertex>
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
	#include <uv2_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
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
}`,Ip=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <uv2_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dp=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <color_vertex>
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
}`,Np=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Op=`#include <common>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,zp=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,Up=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <output_fragment>
	#include <tonemapping_fragment>
	#include <encodings_fragment>
	#include <fog_fragment>
}`,We={alphamap_fragment:od,alphamap_pars_fragment:ad,alphatest_fragment:ld,alphatest_pars_fragment:cd,aomap_fragment:hd,aomap_pars_fragment:ud,begin_vertex:dd,beginnormal_vertex:fd,bsdfs:pd,iridescence_fragment:md,bumpmap_pars_fragment:gd,clipping_planes_fragment:xd,clipping_planes_pars_fragment:_d,clipping_planes_pars_vertex:yd,clipping_planes_vertex:vd,color_fragment:Md,color_pars_fragment:bd,color_pars_vertex:wd,color_vertex:Sd,common:Ed,cube_uv_reflection_fragment:Td,defaultnormal_vertex:Ad,displacementmap_pars_vertex:Cd,displacementmap_vertex:Rd,emissivemap_fragment:Pd,emissivemap_pars_fragment:Ld,encodings_fragment:Id,encodings_pars_fragment:Dd,envmap_fragment:Nd,envmap_common_pars_fragment:Od,envmap_pars_fragment:Fd,envmap_pars_vertex:zd,envmap_physical_pars_fragment:Jd,envmap_vertex:Ud,fog_vertex:Bd,fog_pars_vertex:kd,fog_fragment:Hd,fog_pars_fragment:Vd,gradientmap_pars_fragment:Gd,lightmap_fragment:Wd,lightmap_pars_fragment:qd,lights_lambert_fragment:Xd,lights_lambert_pars_fragment:Yd,lights_pars_begin:Zd,lights_toon_fragment:$d,lights_toon_pars_fragment:jd,lights_phong_fragment:Kd,lights_phong_pars_fragment:Qd,lights_physical_fragment:ef,lights_physical_pars_fragment:tf,lights_fragment_begin:nf,lights_fragment_maps:sf,lights_fragment_end:rf,logdepthbuf_fragment:of,logdepthbuf_pars_fragment:af,logdepthbuf_pars_vertex:lf,logdepthbuf_vertex:cf,map_fragment:hf,map_pars_fragment:uf,map_particle_fragment:df,map_particle_pars_fragment:ff,metalnessmap_fragment:pf,metalnessmap_pars_fragment:mf,morphcolor_vertex:gf,morphnormal_vertex:xf,morphtarget_pars_vertex:_f,morphtarget_vertex:yf,normal_fragment_begin:vf,normal_fragment_maps:Mf,normal_pars_fragment:bf,normal_pars_vertex:wf,normal_vertex:Sf,normalmap_pars_fragment:Ef,clearcoat_normal_fragment_begin:Tf,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:Cf,iridescence_pars_fragment:Rf,output_fragment:Pf,packing:Lf,premultiplied_alpha_fragment:If,project_vertex:Df,dithering_fragment:Nf,dithering_pars_fragment:Of,roughnessmap_fragment:Ff,roughnessmap_pars_fragment:zf,shadowmap_pars_fragment:Uf,shadowmap_pars_vertex:Bf,shadowmap_vertex:kf,shadowmask_pars_fragment:Hf,skinbase_vertex:Vf,skinning_pars_vertex:Gf,skinning_vertex:Wf,skinnormal_vertex:qf,specularmap_fragment:Xf,specularmap_pars_fragment:Yf,tonemapping_fragment:Zf,tonemapping_pars_fragment:Jf,transmission_fragment:$f,transmission_pars_fragment:jf,uv_pars_fragment:Kf,uv_pars_vertex:Qf,uv_vertex:ep,uv2_pars_fragment:tp,uv2_pars_vertex:np,uv2_vertex:ip,worldpos_vertex:sp,background_vert:rp,background_frag:op,backgroundCube_vert:ap,backgroundCube_frag:lp,cube_vert:cp,cube_frag:hp,depth_vert:up,depth_frag:dp,distanceRGBA_vert:fp,distanceRGBA_frag:pp,equirect_vert:mp,equirect_frag:gp,linedashed_vert:xp,linedashed_frag:_p,meshbasic_vert:yp,meshbasic_frag:vp,meshlambert_vert:Mp,meshlambert_frag:bp,meshmatcap_vert:wp,meshmatcap_frag:Sp,meshnormal_vert:Ep,meshnormal_frag:Tp,meshphong_vert:Ap,meshphong_frag:Cp,meshphysical_vert:Rp,meshphysical_frag:Pp,meshtoon_vert:Lp,meshtoon_frag:Ip,points_vert:Dp,points_frag:Np,shadow_vert:Op,shadow_frag:Fp,sprite_vert:zp,sprite_frag:Up},de={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},uvTransform:{value:new sn},uv2Transform:{value:new sn},alphaMap:{value:null},alphaTest:{value:0}},specularmap:{specularMap:{value:null}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1}},emissivemap:{emissiveMap:{value:null}},bumpmap:{bumpMap:{value:null},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalScale:{value:new Pe(1,1)}},displacementmap:{displacementMap:{value:null},displacementScale:{value:1},displacementBias:{value:0}},roughnessmap:{roughnessMap:{value:null}},metalnessmap:{metalnessMap:{value:null}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new sn}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new Pe(.5,.5)},rotation:{value:0},map:{value:null},alphaMap:{value:null},alphaTest:{value:0},uvTransform:{value:new sn}}},Yt={basic:{uniforms:qt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:qt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new He(0)}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:qt([de.common,de.specularmap,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.fog,de.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:qt([de.common,de.envmap,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.roughnessmap,de.metalnessmap,de.fog,de.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:qt([de.common,de.aomap,de.lightmap,de.emissivemap,de.bumpmap,de.normalmap,de.displacementmap,de.gradientmap,de.fog,de.lights,{emissive:{value:new He(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:qt([de.common,de.bumpmap,de.normalmap,de.displacementmap,de.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:qt([de.points,de.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:qt([de.common,de.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:qt([de.common,de.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:qt([de.common,de.bumpmap,de.normalmap,de.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:qt([de.sprite,de.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new sn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distanceRGBA:{uniforms:qt([de.common,de.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distanceRGBA_vert,fragmentShader:We.distanceRGBA_frag},shadow:{uniforms:qt([de.lights,de.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Yt.physical={uniforms:qt([Yt.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatNormalScale:{value:new Pe(1,1)},clearcoatNormalMap:{value:null},iridescence:{value:0},iridescenceMap:{value:null},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},transmission:{value:0},transmissionMap:{value:null},transmissionSamplerSize:{value:new Pe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularIntensity:{value:1},specularIntensityMap:{value:null},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};var br={r:0,b:0,g:0};function Bp(s,e,t,n,i,r,a){let o=new He(0),h=r===!0?0:1,l,c,f=null,p=0,m=null;function g(u,_){let S=!1,y=_.isScene===!0?_.background:null;y&&y.isTexture&&(y=(_.backgroundBlurriness>0?t:e).get(y));let M=s.xr,b=M.getSession&&M.getSession();b&&b.environmentBlendMode==="additive"&&(y=null),y===null?d(o,h):y&&y.isColor&&(d(y,1),S=!0),(s.autoClear||S)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),y&&(y.isCubeTexture||y.mapping===ho)?(c===void 0&&(c=new De(new jt(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:us(Yt.backgroundCube.uniforms),vertexShader:Yt.backgroundCube.vertexShader,fragmentShader:Yt.backgroundCube.fragmentShader,side:Jt,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(R,L,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=y.encoding!==dt,(f!==y||p!==y.version||m!==s.toneMapping)&&(c.material.needsUpdate=!0,f=y,p=y.version,m=s.toneMapping),c.layers.enableAll(),u.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new De(new Zs(2,2),new rn({name:"BackgroundMaterial",uniforms:us(Yt.background.uniforms),vertexShader:Yt.background.vertexShader,fragmentShader:Yt.background.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,l.material.toneMapped=y.encoding!==dt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||p!==y.version||m!==s.toneMapping)&&(l.material.needsUpdate=!0,f=y,p=y.version,m=s.toneMapping),l.layers.enableAll(),u.unshift(l,l.geometry,l.material,0,0,null))}function d(u,_){u.getRGB(br,ih(s)),n.buffers.color.setClear(br.r,br.g,br.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(u,_=1){o.set(u),h=_,d(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(u){h=u,d(o,h)},render:g}}function kp(s,e,t,n){let i=s.getParameter(34921),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),a=n.isWebGL2||r!==null,o={},h=u(null),l=h,c=!1;function f(z,Y,K,ie,q){let ne=!1;if(a){let ee=d(ie,K,Y);l!==ee&&(l=ee,m(l.object)),ne=_(z,ie,K,q),ne&&S(z,ie,K,q)}else{let ee=Y.wireframe===!0;(l.geometry!==ie.id||l.program!==K.id||l.wireframe!==ee)&&(l.geometry=ie.id,l.program=K.id,l.wireframe=ee,ne=!0)}q!==null&&t.update(q,34963),(ne||c)&&(c=!1,x(z,Y,K,ie),q!==null&&s.bindBuffer(34963,t.get(q).buffer))}function p(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function m(z){return n.isWebGL2?s.bindVertexArray(z):r.bindVertexArrayOES(z)}function g(z){return n.isWebGL2?s.deleteVertexArray(z):r.deleteVertexArrayOES(z)}function d(z,Y,K){let ie=K.wireframe===!0,q=o[z.id];q===void 0&&(q={},o[z.id]=q);let ne=q[Y.id];ne===void 0&&(ne={},q[Y.id]=ne);let ee=ne[ie];return ee===void 0&&(ee=u(p()),ne[ie]=ee),ee}function u(z){let Y=[],K=[],ie=[];for(let q=0;q<i;q++)Y[q]=0,K[q]=0,ie[q]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:K,attributeDivisors:ie,object:z,attributes:{},index:null}}function _(z,Y,K,ie){let q=l.attributes,ne=Y.attributes,ee=0,be=K.getAttributes();for(let H in be)if(be[H].location>=0){let ae=q[H],he=ne[H];if(he===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(he=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(he=z.instanceColor)),ae===void 0||ae.attribute!==he||he&&ae.data!==he.data)return!0;ee++}return l.attributesNum!==ee||l.index!==ie}function S(z,Y,K,ie){let q={},ne=Y.attributes,ee=0,be=K.getAttributes();for(let H in be)if(be[H].location>=0){let ae=ne[H];ae===void 0&&(H==="instanceMatrix"&&z.instanceMatrix&&(ae=z.instanceMatrix),H==="instanceColor"&&z.instanceColor&&(ae=z.instanceColor));let he={};he.attribute=ae,ae&&ae.data&&(he.data=ae.data),q[H]=he,ee++}l.attributes=q,l.attributesNum=ee,l.index=ie}function y(){let z=l.newAttributes;for(let Y=0,K=z.length;Y<K;Y++)z[Y]=0}function M(z){b(z,0)}function b(z,Y){let K=l.newAttributes,ie=l.enabledAttributes,q=l.attributeDivisors;K[z]=1,ie[z]===0&&(s.enableVertexAttribArray(z),ie[z]=1),q[z]!==Y&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,Y),q[z]=Y)}function R(){let z=l.newAttributes,Y=l.enabledAttributes;for(let K=0,ie=Y.length;K<ie;K++)Y[K]!==z[K]&&(s.disableVertexAttribArray(K),Y[K]=0)}function L(z,Y,K,ie,q,ne){n.isWebGL2===!0&&(K===5124||K===5125)?s.vertexAttribIPointer(z,Y,K,q,ne):s.vertexAttribPointer(z,Y,K,ie,q,ne)}function x(z,Y,K,ie){if(n.isWebGL2===!1&&(z.isInstancedMesh||ie.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;y();let q=ie.attributes,ne=K.getAttributes(),ee=Y.defaultAttributeValues;for(let be in ne){let H=ne[be];if(H.location>=0){let te=q[be];if(te===void 0&&(be==="instanceMatrix"&&z.instanceMatrix&&(te=z.instanceMatrix),be==="instanceColor"&&z.instanceColor&&(te=z.instanceColor)),te!==void 0){let ae=te.normalized,he=te.itemSize,G=t.get(te);if(G===void 0)continue;let se=G.buffer,fe=G.type,I=G.bytesPerElement;if(te.isInterleavedBufferAttribute){let U=te.data,ue=U.stride,me=te.offset;if(U.isInstancedInterleavedBuffer){for(let ge=0;ge<H.locationSize;ge++)b(H.location+ge,U.meshPerAttribute);z.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let ge=0;ge<H.locationSize;ge++)M(H.location+ge);s.bindBuffer(34962,se);for(let ge=0;ge<H.locationSize;ge++)L(H.location+ge,he/H.locationSize,fe,ae,ue*I,(me+he/H.locationSize*ge)*I)}else{if(te.isInstancedBufferAttribute){for(let U=0;U<H.locationSize;U++)b(H.location+U,te.meshPerAttribute);z.isInstancedMesh!==!0&&ie._maxInstanceCount===void 0&&(ie._maxInstanceCount=te.meshPerAttribute*te.count)}else for(let U=0;U<H.locationSize;U++)M(H.location+U);s.bindBuffer(34962,se);for(let U=0;U<H.locationSize;U++)L(H.location+U,he/H.locationSize,fe,ae,he*I,he/H.locationSize*U*I)}}else if(ee!==void 0){let ae=ee[be];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(H.location,ae);break;case 3:s.vertexAttrib3fv(H.location,ae);break;case 4:s.vertexAttrib4fv(H.location,ae);break;default:s.vertexAttrib1fv(H.location,ae)}}}}R()}function E(){W();for(let z in o){let Y=o[z];for(let K in Y){let ie=Y[K];for(let q in ie)g(ie[q].object),delete ie[q];delete Y[K]}delete o[z]}}function D(z){if(o[z.id]===void 0)return;let Y=o[z.id];for(let K in Y){let ie=Y[K];for(let q in ie)g(ie[q].object),delete ie[q];delete Y[K]}delete o[z.id]}function $(z){for(let Y in o){let K=o[Y];if(K[z.id]===void 0)continue;let ie=K[z.id];for(let q in ie)g(ie[q].object),delete ie[q];delete K[z.id]}}function W(){O(),c=!0,l!==h&&(l=h,m(l.object))}function O(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:f,reset:W,resetDefaultState:O,dispose:E,releaseStatesOfGeometry:D,releaseStatesOfProgram:$,initAttributes:y,enableAttribute:M,disableUnusedAttributes:R}}function Hp(s,e,t,n){let i=n.isWebGL2,r;function a(l){r=l}function o(l,c){s.drawArrays(r,l,c),t.update(c,r,1)}function h(l,c,f){if(f===0)return;let p,m;if(i)p=s,m="drawArraysInstanced";else if(p=e.get("ANGLE_instanced_arrays"),m="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[m](r,l,c,f),t.update(c,r,f)}this.setMode=a,this.render=o,this.renderInstances=h}function Vp(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let L=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(L){if(L==="highp"){if(s.getShaderPrecisionFormat(35633,36338).precision>0&&s.getShaderPrecisionFormat(35632,36338).precision>0)return"highp";L="mediump"}return L==="mediump"&&s.getShaderPrecisionFormat(35633,36337).precision>0&&s.getShaderPrecisionFormat(35632,36337).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&s instanceof WebGL2RenderingContext,o=t.precision!==void 0?t.precision:"highp",h=r(o);h!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let l=a||e.has("WEBGL_draw_buffers"),c=t.logarithmicDepthBuffer===!0,f=s.getParameter(34930),p=s.getParameter(35660),m=s.getParameter(3379),g=s.getParameter(34076),d=s.getParameter(34921),u=s.getParameter(36347),_=s.getParameter(36348),S=s.getParameter(36349),y=p>0,M=a||e.has("OES_texture_float"),b=y&&M,R=a?s.getParameter(36183):0;return{isWebGL2:a,drawBuffers:l,getMaxAnisotropy:i,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:c,maxTextures:f,maxVertexTextures:p,maxTextureSize:m,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:u,maxVaryings:_,maxFragmentUniforms:S,vertexTextures:y,floatFragmentTextures:M,floatVertexTextures:b,maxSamples:R}}function Gp(s){let e=this,t=null,n=0,i=!1,r=!1,a=new Wn,o=new sn,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let m=f.length!==0||p||n!==0||i;return i=p,n=f.length,m},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,p){t=c(f,p,0)},this.setState=function(f,p,m){let g=f.clippingPlanes,d=f.clipIntersection,u=f.clipShadows,_=s.get(f);if(!i||g===null||g.length===0||r&&!u)r?c(null):l();else{let S=r?0:n,y=S*4,M=_.clippingState||null;h.value=M,M=c(g,p,y,m);for(let b=0;b!==y;++b)M[b]=t[b];_.clippingState=M,this.numIntersection=d?this.numPlanes:0,this.numPlanes+=S}};function l(){h.value!==t&&(h.value=t,h.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function c(f,p,m,g){let d=f!==null?f.length:0,u=null;if(d!==0){if(u=h.value,g!==!0||u===null){let _=m+d*4,S=p.matrixWorldInverse;o.getNormalMatrix(S),(u===null||u.length<_)&&(u=new Float32Array(_));for(let y=0,M=m;y!==d;++y,M+=4)a.copy(f[y]).applyMatrix4(S,o),a.normal.toArray(u,M),u[M+3]=a.constant}h.value=u,h.needsUpdate=!0}return e.numPlanes=d,e.numIntersection=0,u}}function Wp(s){let e=new WeakMap;function t(a,o){return o===ma?a.mapping=as:o===ga&&(a.mapping=ls),a}function n(a){if(a&&a.isTexture&&a.isRenderTargetTexture===!1){let o=a.mapping;if(o===ma||o===ga)if(e.has(a)){let h=e.get(a).texture;return t(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let l=new Sa(h.height/2);return l.fromEquirectangularTexture(s,a),e.set(a,l),a.addEventListener("dispose",i),t(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let h=e.get(o);h!==void 0&&(e.delete(o),h.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var ds=class extends Jr{constructor(e=-1,t=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,a=n+e,o=i+t,h=i-t;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=c*this.view.offsetY,h=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ns=4,cc=[.125,.215,.35,.446,.526,.582],vi=20,na=new ds,hc=new He,ia=null,yi=(1+Math.sqrt(5))/2,$i=1/yi,uc=[new P(1,1,1),new P(-1,1,1),new P(1,1,-1),new P(-1,1,-1),new P(0,yi,$i),new P(0,yi,-$i),new P($i,0,yi),new P(-$i,0,yi),new P(yi,$i,0),new P(-yi,$i,0)],fs=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){ia=this._renderer.getRenderTarget(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ia),e.scissorTest=!1,wr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ia=this._renderer.getRenderTarget();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:cn,minFilter:cn,generateMipmaps:!1,type:Ws,format:bn,encoding:Ai,depthBuffer:!1},i=dc(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dc(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=qp(r)),this._blurMaterial=Xp(r,e,t)}return i}_compileMaterial(e){let t=new De(this._lodPlanes[0],e);this._renderer.compile(t,na)}_sceneToCubeUV(e,t,n,i){let o=new Ht(90,1,t,n),h=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,f=c.autoClear,p=c.toneMapping;c.getClearColor(hc),c.toneMapping=Xn,c.autoClear=!1;let m=new fn({name:"PMREM.Background",side:Jt,depthWrite:!1,depthTest:!1}),g=new De(new jt,m),d=!1,u=e.background;u?u.isColor&&(m.color.copy(u),e.background=null,d=!0):(m.color.copy(hc),d=!0);for(let _=0;_<6;_++){let S=_%3;S===0?(o.up.set(0,h[_],0),o.lookAt(l[_],0,0)):S===1?(o.up.set(0,0,h[_]),o.lookAt(0,l[_],0)):(o.up.set(0,h[_],0),o.lookAt(0,0,l[_]));let y=this._cubeSize;wr(i,S*y,_>2?y:0,y,y),c.setRenderTarget(i),d&&c.render(g,o),c.render(e,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=p,c.autoClear=f,e.background=u}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===as||e.mapping===ls;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fc());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new De(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=e;let h=this._cubeSize;wr(t,0,0,3*h,2*h),n.setRenderTarget(t),n.render(a,na)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),a=uc[(i-1)%uc.length];this._blur(e,i-1,i,r,a)}t.autoClear=n}_blur(e,t,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(e,a,t,n,i,"latitudinal",r),this._halfBlur(a,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,a,o){let h=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,f=new De(this._lodPlanes[i],l),p=l.uniforms,m=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*vi-1),d=r/g,u=isFinite(r)?1+Math.floor(c*d):vi;u>vi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${u} samples when the maximum is set to ${vi}`);let _=[],S=0;for(let L=0;L<vi;++L){let x=L/d,E=Math.exp(-x*x/2);_.push(E),L===0?S+=E:L<u&&(S+=2*E)}for(let L=0;L<_.length;L++)_[L]=_[L]/S;p.envMap.value=e.texture,p.samples.value=u,p.weights.value=_,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);let{_lodMax:y}=this;p.dTheta.value=g,p.mipInt.value=y-n;let M=this._sizeLods[i],b=3*M*(i>y-ns?i-y+ns:0),R=4*(this._cubeSize-M);wr(t,b,R,3*M,2*M),h.setRenderTarget(t),h.render(f,na)}};function qp(s){let e=[],t=[],n=[],i=s,r=s-ns+1+cc.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);t.push(o);let h=1/o;a>s-ns?h=cc[a-s+ns-1]:a===0&&(h=0),n.push(h);let l=1/(o-2),c=-l,f=1+l,p=[c,c,f,c,f,f,c,c,f,f,c,f],m=6,g=6,d=3,u=2,_=1,S=new Float32Array(d*g*m),y=new Float32Array(u*g*m),M=new Float32Array(_*g*m);for(let R=0;R<m;R++){let L=R%3*2/3-1,x=R>2?0:-1,E=[L,x,0,L+2/3,x,0,L+2/3,x+1,0,L,x,0,L+2/3,x+1,0,L,x+1,0];S.set(E,d*g*R),y.set(p,u*g*R);let D=[R,R,R,R,R,R];M.set(D,_*g*R)}let b=new Xe;b.setAttribute("position",new Dt(S,d)),b.setAttribute("uv",new Dt(y,u)),b.setAttribute("faceIndex",new Dt(M,_)),e.push(b),i>ns&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function dc(s,e,t){let n=new Jn(s,e,t);return n.texture.mapping=ho,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function wr(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Xp(s,e,t){let n=new Float32Array(vi),i=new P(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:vi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:ja(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function fc(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ja(),fragmentShader:`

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
		`,blending:ci,depthTest:!1,depthWrite:!1})}function pc(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ja(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ci,depthTest:!1,depthWrite:!1})}function ja(){return`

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
	`}function Yp(s){let e=new WeakMap,t=null;function n(o){if(o&&o.isTexture){let h=o.mapping,l=h===ma||h===ga,c=h===as||h===ls;if(l||c)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=e.get(o);return t===null&&(t=new fs(s)),f=l?t.fromEquirectangular(o,f):t.fromCubemap(o,f),e.set(o,f),f.texture}else{if(e.has(o))return e.get(o).texture;{let f=o.image;if(l&&f&&f.height>0||c&&f&&i(f)){t===null&&(t=new fs(s));let p=l?t.fromEquirectangular(o):t.fromCubemap(o);return e.set(o,p),o.addEventListener("dispose",r),p.texture}else return null}}}return o}function i(o){let h=0,l=6;for(let c=0;c<l;c++)o[c]!==void 0&&h++;return h===l}function r(o){let h=o.target;h.removeEventListener("dispose",r);let l=e.get(h);l!==void 0&&(e.delete(h),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:a}}function Zp(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?t("EXT_color_buffer_float"):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Jp(s,e,t,n){let i={},r=new WeakMap;function a(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete i[p.id];let m=r.get(p);m&&(e.remove(m),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(f,p){return i[p.id]===!0||(p.addEventListener("dispose",a),i[p.id]=!0,t.memory.geometries++),p}function h(f){let p=f.attributes;for(let g in p)e.update(p[g],34962);let m=f.morphAttributes;for(let g in m){let d=m[g];for(let u=0,_=d.length;u<_;u++)e.update(d[u],34962)}}function l(f){let p=[],m=f.index,g=f.attributes.position,d=0;if(m!==null){let S=m.array;d=m.version;for(let y=0,M=S.length;y<M;y+=3){let b=S[y+0],R=S[y+1],L=S[y+2];p.push(b,R,R,L,L,b)}}else{let S=g.array;d=g.version;for(let y=0,M=S.length/3-1;y<M;y+=3){let b=y+0,R=y+1,L=y+2;p.push(b,R,R,L,L,b)}}let u=new(th(p)?Zr:Yr)(p,1);u.version=d;let _=r.get(f);_&&e.remove(_),r.set(f,u)}function c(f){let p=r.get(f);if(p){let m=f.index;m!==null&&p.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:o,update:h,getWireframeAttribute:c}}function $p(s,e,t,n){let i=n.isWebGL2,r;function a(p){r=p}let o,h;function l(p){o=p.type,h=p.bytesPerElement}function c(p,m){s.drawElements(r,m,o,p*h),t.update(m,r,1)}function f(p,m,g){if(g===0)return;let d,u;if(i)d=s,u="drawElementsInstanced";else if(d=e.get("ANGLE_instanced_arrays"),u="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[u](r,m,o,p*h,g),t.update(m,r,g)}this.setMode=a,this.setIndex=l,this.render=c,this.renderInstances=f}function jp(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(t.calls++,a){case 4:t.triangles+=o*(r/3);break;case 1:t.lines+=o*(r/2);break;case 3:t.lines+=o*(r-1);break;case 2:t.lines+=o*r;break;case 0:t.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){t.frame++,t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function Kp(s,e){return s[0]-e[0]}function Qp(s,e){return Math.abs(e[1])-Math.abs(s[1])}function em(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,a=new ot,o=[];for(let l=0;l<8;l++)o[l]=[l,0];function h(l,c,f,p){let m=l.morphTargetInfluences;if(e.isWebGL2===!0){let g=c.morphAttributes.position||c.morphAttributes.normal||c.morphAttributes.color,d=g!==void 0?g.length:0,u=r.get(c);if(u===void 0||u.count!==d){let Y=function(){O.dispose(),r.delete(c),c.removeEventListener("dispose",Y)};u!==void 0&&u.texture.dispose();let y=c.morphAttributes.position!==void 0,M=c.morphAttributes.normal!==void 0,b=c.morphAttributes.color!==void 0,R=c.morphAttributes.position||[],L=c.morphAttributes.normal||[],x=c.morphAttributes.color||[],E=0;y===!0&&(E=1),M===!0&&(E=2),b===!0&&(E=3);let D=c.attributes.position.count*E,$=1;D>e.maxTextureSize&&($=Math.ceil(D/e.maxTextureSize),D=e.maxTextureSize);let W=new Float32Array(D*$*4*d),O=new qr(W,D,$,d);O.type=bi,O.needsUpdate=!0;let z=E*4;for(let K=0;K<d;K++){let ie=R[K],q=L[K],ne=x[K],ee=D*$*4*K;for(let be=0;be<ie.count;be++){let H=be*z;y===!0&&(a.fromBufferAttribute(ie,be),W[ee+H+0]=a.x,W[ee+H+1]=a.y,W[ee+H+2]=a.z,W[ee+H+3]=0),M===!0&&(a.fromBufferAttribute(q,be),W[ee+H+4]=a.x,W[ee+H+5]=a.y,W[ee+H+6]=a.z,W[ee+H+7]=0),b===!0&&(a.fromBufferAttribute(ne,be),W[ee+H+8]=a.x,W[ee+H+9]=a.y,W[ee+H+10]=a.z,W[ee+H+11]=ne.itemSize===4?a.w:1)}}u={count:d,texture:O,size:new Pe(D,$)},r.set(c,u),c.addEventListener("dispose",Y)}let _=0;for(let y=0;y<m.length;y++)_+=m[y];let S=c.morphTargetsRelative?1:1-_;p.getUniforms().setValue(s,"morphTargetBaseInfluence",S),p.getUniforms().setValue(s,"morphTargetInfluences",m),p.getUniforms().setValue(s,"morphTargetsTexture",u.texture,t),p.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}else{let g=m===void 0?0:m.length,d=n[c.id];if(d===void 0||d.length!==g){d=[];for(let M=0;M<g;M++)d[M]=[M,0];n[c.id]=d}for(let M=0;M<g;M++){let b=d[M];b[0]=M,b[1]=m[M]}d.sort(Qp);for(let M=0;M<8;M++)M<g&&d[M][1]?(o[M][0]=d[M][0],o[M][1]=d[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(Kp);let u=c.morphAttributes.position,_=c.morphAttributes.normal,S=0;for(let M=0;M<8;M++){let b=o[M],R=b[0],L=b[1];R!==Number.MAX_SAFE_INTEGER&&L?(u&&c.getAttribute("morphTarget"+M)!==u[R]&&c.setAttribute("morphTarget"+M,u[R]),_&&c.getAttribute("morphNormal"+M)!==_[R]&&c.setAttribute("morphNormal"+M,_[R]),i[M]=L,S+=L):(u&&c.hasAttribute("morphTarget"+M)===!0&&c.deleteAttribute("morphTarget"+M),_&&c.hasAttribute("morphNormal"+M)===!0&&c.deleteAttribute("morphNormal"+M),i[M]=0)}let y=c.morphTargetsRelative?1:1-S;p.getUniforms().setValue(s,"morphTargetBaseInfluence",y),p.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:h}}function tm(s,e,t,n){let i=new WeakMap;function r(h){let l=n.render.frame,c=h.geometry,f=e.get(h,c);return i.get(f)!==l&&(e.update(f),i.set(f,l)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),t.update(h.instanceMatrix,34962),h.instanceColor!==null&&t.update(h.instanceColor,34962)),f}function a(){i=new WeakMap}function o(h){let l=h.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:r,dispose:a}}var rh=new un,oh=new qr,ah=new ba,lh=new $r,mc=[],gc=[],xc=new Float32Array(16),_c=new Float32Array(9),yc=new Float32Array(4);function xs(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=mc[i];if(r===void 0&&(r=new Float32Array(i),mc[i]=r),e!==0){n.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,s[a].toArray(r,o)}return r}function Ct(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function Rt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function fo(s,e){let t=gc[e];t===void 0&&(t=new Int32Array(e),gc[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function nm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function im(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2fv(this.addr,e),Rt(t,e)}}function sm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ct(t,e))return;s.uniform3fv(this.addr,e),Rt(t,e)}}function rm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4fv(this.addr,e),Rt(t,e)}}function om(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;yc.set(n),s.uniformMatrix2fv(this.addr,!1,yc),Rt(t,n)}}function am(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;_c.set(n),s.uniformMatrix3fv(this.addr,!1,_c),Rt(t,n)}}function lm(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Ct(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),Rt(t,e)}else{if(Ct(t,n))return;xc.set(n),s.uniformMatrix4fv(this.addr,!1,xc),Rt(t,n)}}function cm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function hm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2iv(this.addr,e),Rt(t,e)}}function um(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3iv(this.addr,e),Rt(t,e)}}function dm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4iv(this.addr,e),Rt(t,e)}}function fm(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function pm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ct(t,e))return;s.uniform2uiv(this.addr,e),Rt(t,e)}}function mm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ct(t,e))return;s.uniform3uiv(this.addr,e),Rt(t,e)}}function gm(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ct(t,e))return;s.uniform4uiv(this.addr,e),Rt(t,e)}}function xm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2D(e||rh,i)}function _m(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||ah,i)}function ym(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||lh,i)}function vm(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||oh,i)}function Mm(s){switch(s){case 5126:return nm;case 35664:return im;case 35665:return sm;case 35666:return rm;case 35674:return om;case 35675:return am;case 35676:return lm;case 5124:case 35670:return cm;case 35667:case 35671:return hm;case 35668:case 35672:return um;case 35669:case 35673:return dm;case 5125:return fm;case 36294:return pm;case 36295:return mm;case 36296:return gm;case 35678:case 36198:case 36298:case 36306:case 35682:return xm;case 35679:case 36299:case 36307:return _m;case 35680:case 36300:case 36308:case 36293:return ym;case 36289:case 36303:case 36311:case 36292:return vm}}function bm(s,e){s.uniform1fv(this.addr,e)}function wm(s,e){let t=xs(e,this.size,2);s.uniform2fv(this.addr,t)}function Sm(s,e){let t=xs(e,this.size,3);s.uniform3fv(this.addr,t)}function Em(s,e){let t=xs(e,this.size,4);s.uniform4fv(this.addr,t)}function Tm(s,e){let t=xs(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Am(s,e){let t=xs(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Cm(s,e){let t=xs(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Rm(s,e){s.uniform1iv(this.addr,e)}function Pm(s,e){s.uniform2iv(this.addr,e)}function Lm(s,e){s.uniform3iv(this.addr,e)}function Im(s,e){s.uniform4iv(this.addr,e)}function Dm(s,e){s.uniform1uiv(this.addr,e)}function Nm(s,e){s.uniform2uiv(this.addr,e)}function Om(s,e){s.uniform3uiv(this.addr,e)}function Fm(s,e){s.uniform4uiv(this.addr,e)}function zm(s,e,t){let n=this.cache,i=e.length,r=fo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture2D(e[a]||rh,r[a])}function Um(s,e,t){let n=this.cache,i=e.length,r=fo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture3D(e[a]||ah,r[a])}function Bm(s,e,t){let n=this.cache,i=e.length,r=fo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTextureCube(e[a]||lh,r[a])}function km(s,e,t){let n=this.cache,i=e.length,r=fo(t,i);Ct(n,r)||(s.uniform1iv(this.addr,r),Rt(n,r));for(let a=0;a!==i;++a)t.setTexture2DArray(e[a]||oh,r[a])}function Hm(s){switch(s){case 5126:return bm;case 35664:return wm;case 35665:return Sm;case 35666:return Em;case 35674:return Tm;case 35675:return Am;case 35676:return Cm;case 5124:case 35670:return Rm;case 35667:case 35671:return Pm;case 35668:case 35672:return Lm;case 35669:case 35673:return Im;case 5125:return Dm;case 36294:return Nm;case 36295:return Om;case 36296:return Fm;case 35678:case 36198:case 36298:case 36306:case 35682:return zm;case 35679:case 36299:case 36307:return Um;case 35680:case 36300:case 36308:case 36293:return Bm;case 36289:case 36303:case 36311:case 36292:return km}}var Ea=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.setValue=Mm(t.type)}},Ta=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.size=t.size,this.setValue=Hm(t.type)}},Aa=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(e,t[o.id],n)}}},sa=/(\w+)(\])?(\[|\.)?/g;function vc(s,e){s.seq.push(e),s.map[e.id]=e}function Vm(s,e,t){let n=s.name,i=n.length;for(sa.lastIndex=0;;){let r=sa.exec(n),a=sa.lastIndex,o=r[1],h=r[2]==="]",l=r[3];if(h&&(o=o|0),l===void 0||l==="["&&a+2===i){vc(t,l===void 0?new Ea(o,s,e):new Ta(o,s,e));break}else{let f=t.map[o];f===void 0&&(f=new Aa(o),vc(t,f)),t=f}}}var os=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,35718);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),a=e.getUniformLocation(t,r.name);Vm(r,a,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,a=t.length;r!==a;++r){let o=t[r],h=n[o.id];h.needsUpdate!==!1&&o.setValue(e,h.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let a=e[i];a.id in t&&n.push(a)}return n}};function Mc(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Gm=0;function Wm(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return n.join(`
`)}function qm(s){switch(s){case Ai:return["Linear","( value )"];case dt:return["sRGB","( value )"];default:return console.warn("THREE.WebGLProgram: Unsupported encoding:",s),["Linear","( value )"]}}function bc(s,e,t){let n=s.getShaderParameter(e,35713),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Wm(s.getShaderSource(e),a)}else return i}function Xm(s,e){let t=qm(e);return"vec4 "+s+"( vec4 value ) { return LinearTo"+t[0]+t[1]+"; }"}function Ym(s,e){let t;switch(e){case su:t="Linear";break;case ru:t="Reinhard";break;case ou:t="OptimizedCineon";break;case au:t="ACESFilmic";break;case lu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function Zm(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.tangentSpaceNormalMap||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(ks).join(`
`)}function Jm(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function $m(s,e){let t={},n=s.getProgramParameter(e,35721);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),a=r.name,o=1;r.type===35674&&(o=2),r.type===35675&&(o=3),r.type===35676&&(o=4),t[a]={type:r.type,location:s.getAttribLocation(e,a),locationSize:o}}return t}function ks(s){return s!==""}function wc(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sc(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var jm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ca(s){return s.replace(jm,Km)}function Km(s,e){let t=We[e];if(t===void 0)throw new Error("Can not resolve #include <"+e+">");return Ca(t)}var Qm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ec(s){return s.replace(Qm,eg)}function eg(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Tc(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function tg(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Yc?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Fh?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Bs&&(e="SHADOWMAP_TYPE_VSM"),e}function ng(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case as:case ls:e="ENVMAP_TYPE_CUBE";break;case ho:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ig(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function sg(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case $c:e="ENVMAP_BLENDING_MULTIPLY";break;case nu:e="ENVMAP_BLENDING_MIX";break;case iu:e="ENVMAP_BLENDING_ADD";break}return e}function rg(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function og(s,e,t,n){let i=s.getContext(),r=t.defines,a=t.vertexShader,o=t.fragmentShader,h=tg(t),l=ng(t),c=ig(t),f=sg(t),p=rg(t),m=t.isWebGL2?"":Zm(t),g=Jm(r),d=i.createProgram(),u,_,S=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(u=[g].filter(ks).join(`
`),u.length>0&&(u+=`
`),_=[m,g].filter(ks).join(`
`),_.length>0&&(_+=`
`)):(u=[Tc(t),"#define SHADER_NAME "+t.shaderName,g,t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.supportsVertexTextures?"#define VERTEX_TEXTURES":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.displacementMap&&t.supportsVertexTextures?"#define USE_DISPLACEMENTMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ks).join(`
`),_=[m,Tc(t),"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+c:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMap&&t.objectSpaceNormalMap?"#define OBJECTSPACE_NORMALMAP":"",t.normalMap&&t.tangentSpaceNormalMap?"#define TANGENTSPACE_NORMALMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularIntensityMap?"#define USE_SPECULARINTENSITYMAP":"",t.specularColorMap?"#define USE_SPECULARCOLORMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEENCOLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEENROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.vertexTangents?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUvs?"#define USE_UV":"",t.uvsVertexOnly?"#define UVS_VERTEX_ONLY":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.physicallyCorrectLights?"#define PHYSICALLY_CORRECT_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Xn?"#define TONE_MAPPING":"",t.toneMapping!==Xn?We.tonemapping_pars_fragment:"",t.toneMapping!==Xn?Ym("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",We.encodings_pars_fragment,Xm("linearToOutputTexel",t.outputEncoding),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(ks).join(`
`)),a=Ca(a),a=wc(a,t),a=Sc(a,t),o=Ca(o),o=wc(o,t),o=Sc(o,t),a=Ec(a),o=Ec(o),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,u=["precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+u,_=["#define varying in",t.glslVersion===jl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===jl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);let y=S+u+a,M=S+_+o,b=Mc(i,35633,y),R=Mc(i,35632,M);if(i.attachShader(d,b),i.attachShader(d,R),t.index0AttributeName!==void 0?i.bindAttribLocation(d,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(d,0,"position"),i.linkProgram(d),s.debug.checkShaderErrors){let E=i.getProgramInfoLog(d).trim(),D=i.getShaderInfoLog(b).trim(),$=i.getShaderInfoLog(R).trim(),W=!0,O=!0;if(i.getProgramParameter(d,35714)===!1){W=!1;let z=bc(i,b,"vertex"),Y=bc(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(d,35715)+`

Program Info Log: `+E+`
`+z+`
`+Y)}else E!==""?console.warn("THREE.WebGLProgram: Program Info Log:",E):(D===""||$==="")&&(O=!1);O&&(this.diagnostics={runnable:W,programLog:E,vertexShader:{log:D,prefix:u},fragmentShader:{log:$,prefix:_}})}i.deleteShader(b),i.deleteShader(R);let L;this.getUniforms=function(){return L===void 0&&(L=new os(i,d)),L};let x;return this.getAttributes=function(){return x===void 0&&(x=$m(i,d)),x},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(d),this.program=void 0},this.name=t.shaderName,this.id=Gm++,this.cacheKey=e,this.usedTimes=1,this.program=d,this.vertexShader=b,this.fragmentShader=R,this}var ag=0,Ra=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(e);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Pa(e),t.set(e,n)),n}},Pa=class{constructor(e){this.id=ag++,this.code=e,this.usedTimes=0}};function lg(s,e,t,n,i,r,a){let o=new Xs,h=new Ra,l=[],c=i.isWebGL2,f=i.logarithmicDepthBuffer,p=i.vertexTextures,m=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(x,E,D,$,W){let O=$.fog,z=W.geometry,Y=x.isMeshStandardMaterial?$.environment:null,K=(x.isMeshStandardMaterial?t:e).get(x.envMap||Y),ie=K&&K.mapping===ho?K.image.height:null,q=g[x.type];x.precision!==null&&(m=i.getMaxPrecision(x.precision),m!==x.precision&&console.warn("THREE.WebGLProgram.getParameters:",x.precision,"not supported, using",m,"instead."));let ne=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ee=ne!==void 0?ne.length:0,be=0;z.morphAttributes.position!==void 0&&(be=1),z.morphAttributes.normal!==void 0&&(be=2),z.morphAttributes.color!==void 0&&(be=3);let H,te,ae,he;if(q){let ue=Yt[q];H=ue.vertexShader,te=ue.fragmentShader}else H=x.vertexShader,te=x.fragmentShader,h.update(x),ae=h.getVertexShaderID(x),he=h.getFragmentShaderID(x);let G=s.getRenderTarget(),se=x.alphaTest>0,fe=x.clearcoat>0,I=x.iridescence>0;return{isWebGL2:c,shaderID:q,shaderName:x.type,vertexShader:H,fragmentShader:te,defines:x.defines,customVertexShaderID:ae,customFragmentShaderID:he,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:m,instancing:W.isInstancedMesh===!0,instancingColor:W.isInstancedMesh===!0&&W.instanceColor!==null,supportsVertexTextures:p,outputEncoding:G===null?s.outputEncoding:G.isXRRenderTarget===!0?G.texture.encoding:Ai,map:!!x.map,matcap:!!x.matcap,envMap:!!K,envMapMode:K&&K.mapping,envMapCubeUVHeight:ie,lightMap:!!x.lightMap,aoMap:!!x.aoMap,emissiveMap:!!x.emissiveMap,bumpMap:!!x.bumpMap,normalMap:!!x.normalMap,objectSpaceNormalMap:x.normalMapType===Au,tangentSpaceNormalMap:x.normalMapType===Qc,decodeVideoTexture:!!x.map&&x.map.isVideoTexture===!0&&x.map.encoding===dt,clearcoat:fe,clearcoatMap:fe&&!!x.clearcoatMap,clearcoatRoughnessMap:fe&&!!x.clearcoatRoughnessMap,clearcoatNormalMap:fe&&!!x.clearcoatNormalMap,iridescence:I,iridescenceMap:I&&!!x.iridescenceMap,iridescenceThicknessMap:I&&!!x.iridescenceThicknessMap,displacementMap:!!x.displacementMap,roughnessMap:!!x.roughnessMap,metalnessMap:!!x.metalnessMap,specularMap:!!x.specularMap,specularIntensityMap:!!x.specularIntensityMap,specularColorMap:!!x.specularColorMap,opaque:x.transparent===!1&&x.blending===is,alphaMap:!!x.alphaMap,alphaTest:se,gradientMap:!!x.gradientMap,sheen:x.sheen>0,sheenColorMap:!!x.sheenColorMap,sheenRoughnessMap:!!x.sheenRoughnessMap,transmission:x.transmission>0,transmissionMap:!!x.transmissionMap,thicknessMap:!!x.thicknessMap,combine:x.combine,vertexTangents:!!x.normalMap&&!!z.attributes.tangent,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,vertexUvs:!!x.map||!!x.bumpMap||!!x.normalMap||!!x.specularMap||!!x.alphaMap||!!x.emissiveMap||!!x.roughnessMap||!!x.metalnessMap||!!x.clearcoatMap||!!x.clearcoatRoughnessMap||!!x.clearcoatNormalMap||!!x.iridescenceMap||!!x.iridescenceThicknessMap||!!x.displacementMap||!!x.transmissionMap||!!x.thicknessMap||!!x.specularIntensityMap||!!x.specularColorMap||!!x.sheenColorMap||!!x.sheenRoughnessMap,uvsVertexOnly:!(x.map||x.bumpMap||x.normalMap||x.specularMap||x.alphaMap||x.emissiveMap||x.roughnessMap||x.metalnessMap||x.clearcoatNormalMap||x.iridescenceMap||x.iridescenceThicknessMap||x.transmission>0||x.transmissionMap||x.thicknessMap||x.specularIntensityMap||x.specularColorMap||x.sheen>0||x.sheenColorMap||x.sheenRoughnessMap)&&!!x.displacementMap,fog:!!O,useFog:x.fog===!0,fogExp2:O&&O.isFogExp2,flatShading:!!x.flatShading,sizeAttenuation:x.sizeAttenuation,logarithmicDepthBuffer:f,skinning:W.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ee,morphTextureStride:be,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:x.toneMapped?s.toneMapping:Xn,physicallyCorrectLights:s.physicallyCorrectLights,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===hn,flipSided:x.side===Jt,useDepthPacking:!!x.depthPacking,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionDerivatives:x.extensions&&x.extensions.derivatives,extensionFragDepth:x.extensions&&x.extensions.fragDepth,extensionDrawBuffers:x.extensions&&x.extensions.drawBuffers,extensionShaderTextureLOD:x.extensions&&x.extensions.shaderTextureLOD,rendererExtensionFragDepth:c||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:c||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:c||n.has("EXT_shader_texture_lod"),customProgramCacheKey:x.customProgramCacheKey()}}function u(x){let E=[];if(x.shaderID?E.push(x.shaderID):(E.push(x.customVertexShaderID),E.push(x.customFragmentShaderID)),x.defines!==void 0)for(let D in x.defines)E.push(D),E.push(x.defines[D]);return x.isRawShaderMaterial===!1&&(_(E,x),S(E,x),E.push(s.outputEncoding)),E.push(x.customProgramCacheKey),E.join()}function _(x,E){x.push(E.precision),x.push(E.outputEncoding),x.push(E.envMapMode),x.push(E.envMapCubeUVHeight),x.push(E.combine),x.push(E.vertexUvs),x.push(E.fogExp2),x.push(E.sizeAttenuation),x.push(E.morphTargetsCount),x.push(E.morphAttributeCount),x.push(E.numDirLights),x.push(E.numPointLights),x.push(E.numSpotLights),x.push(E.numSpotLightMaps),x.push(E.numHemiLights),x.push(E.numRectAreaLights),x.push(E.numDirLightShadows),x.push(E.numPointLightShadows),x.push(E.numSpotLightShadows),x.push(E.numSpotLightShadowsWithMaps),x.push(E.shadowMapType),x.push(E.toneMapping),x.push(E.numClippingPlanes),x.push(E.numClipIntersection),x.push(E.depthPacking)}function S(x,E){o.disableAll(),E.isWebGL2&&o.enable(0),E.supportsVertexTextures&&o.enable(1),E.instancing&&o.enable(2),E.instancingColor&&o.enable(3),E.map&&o.enable(4),E.matcap&&o.enable(5),E.envMap&&o.enable(6),E.lightMap&&o.enable(7),E.aoMap&&o.enable(8),E.emissiveMap&&o.enable(9),E.bumpMap&&o.enable(10),E.normalMap&&o.enable(11),E.objectSpaceNormalMap&&o.enable(12),E.tangentSpaceNormalMap&&o.enable(13),E.clearcoat&&o.enable(14),E.clearcoatMap&&o.enable(15),E.clearcoatRoughnessMap&&o.enable(16),E.clearcoatNormalMap&&o.enable(17),E.iridescence&&o.enable(18),E.iridescenceMap&&o.enable(19),E.iridescenceThicknessMap&&o.enable(20),E.displacementMap&&o.enable(21),E.specularMap&&o.enable(22),E.roughnessMap&&o.enable(23),E.metalnessMap&&o.enable(24),E.gradientMap&&o.enable(25),E.alphaMap&&o.enable(26),E.alphaTest&&o.enable(27),E.vertexColors&&o.enable(28),E.vertexAlphas&&o.enable(29),E.vertexUvs&&o.enable(30),E.vertexTangents&&o.enable(31),E.uvsVertexOnly&&o.enable(32),x.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.skinning&&o.enable(4),E.morphTargets&&o.enable(5),E.morphNormals&&o.enable(6),E.morphColors&&o.enable(7),E.premultipliedAlpha&&o.enable(8),E.shadowMapEnabled&&o.enable(9),E.physicallyCorrectLights&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.specularIntensityMap&&o.enable(15),E.specularColorMap&&o.enable(16),E.transmission&&o.enable(17),E.transmissionMap&&o.enable(18),E.thicknessMap&&o.enable(19),E.sheen&&o.enable(20),E.sheenColorMap&&o.enable(21),E.sheenRoughnessMap&&o.enable(22),E.decodeVideoTexture&&o.enable(23),E.opaque&&o.enable(24),x.push(o.mask)}function y(x){let E=g[x.type],D;if(E){let $=Yt[E];D=uo.clone($.uniforms)}else D=x.uniforms;return D}function M(x,E){let D;for(let $=0,W=l.length;$<W;$++){let O=l[$];if(O.cacheKey===E){D=O,++D.usedTimes;break}}return D===void 0&&(D=new og(s,E,x,r),l.push(D)),D}function b(x){if(--x.usedTimes===0){let E=l.indexOf(x);l[E]=l[l.length-1],l.pop(),x.destroy()}}function R(x){h.remove(x)}function L(){h.dispose()}return{getParameters:d,getProgramCacheKey:u,getUniforms:y,acquireProgram:M,releaseProgram:b,releaseShaderCache:R,programs:l,dispose:L}}function cg(){let s=new WeakMap;function e(r){let a=s.get(r);return a===void 0&&(a={},s.set(r,a)),a}function t(r){s.delete(r)}function n(r,a,o){s.get(r)[a]=o}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function hg(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function Ac(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Cc(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function a(f,p,m,g,d,u){let _=s[e];return _===void 0?(_={id:f.id,object:f,geometry:p,material:m,groupOrder:g,renderOrder:f.renderOrder,z:d,group:u},s[e]=_):(_.id=f.id,_.object=f,_.geometry=p,_.material=m,_.groupOrder=g,_.renderOrder=f.renderOrder,_.z=d,_.group=u),e++,_}function o(f,p,m,g,d,u){let _=a(f,p,m,g,d,u);m.transmission>0?n.push(_):m.transparent===!0?i.push(_):t.push(_)}function h(f,p,m,g,d,u){let _=a(f,p,m,g,d,u);m.transmission>0?n.unshift(_):m.transparent===!0?i.unshift(_):t.unshift(_)}function l(f,p){t.length>1&&t.sort(f||hg),n.length>1&&n.sort(p||Ac),i.length>1&&i.sort(p||Ac)}function c(){for(let f=e,p=s.length;f<p;f++){let m=s[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:o,unshift:h,finish:c,sort:l}}function ug(){let s=new WeakMap;function e(n,i){let r=s.get(n),a;return r===void 0?(a=new Cc,s.set(n,[a])):i>=r.length?(a=new Cc,r.push(a)):a=r[i],a}function t(){s=new WeakMap}return{get:e,dispose:t}}function dg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new He};break;case"SpotLight":t={position:new P,direction:new P,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new P,halfWidth:new P,halfHeight:new P};break}return s[e.id]=t,t}}}function fg(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Pe,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var pg=0;function mg(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function gg(s,e){let t=new dg,n=fg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0};for(let c=0;c<9;c++)i.probe.push(new P);let r=new P,a=new ft,o=new ft;function h(c,f){let p=0,m=0,g=0;for(let $=0;$<9;$++)i.probe[$].set(0,0,0);let d=0,u=0,_=0,S=0,y=0,M=0,b=0,R=0,L=0,x=0;c.sort(mg);let E=f!==!0?Math.PI:1;for(let $=0,W=c.length;$<W;$++){let O=c[$],z=O.color,Y=O.intensity,K=O.distance,ie=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)p+=z.r*Y*E,m+=z.g*Y*E,g+=z.b*Y*E;else if(O.isLightProbe)for(let q=0;q<9;q++)i.probe[q].addScaledVector(O.sh.coefficients[q],Y);else if(O.isDirectionalLight){let q=t.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity*E),O.castShadow){let ne=O.shadow,ee=n.get(O);ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,i.directionalShadow[d]=ee,i.directionalShadowMap[d]=ie,i.directionalShadowMatrix[d]=O.shadow.matrix,M++}i.directional[d]=q,d++}else if(O.isSpotLight){let q=t.get(O);q.position.setFromMatrixPosition(O.matrixWorld),q.color.copy(z).multiplyScalar(Y*E),q.distance=K,q.coneCos=Math.cos(O.angle),q.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),q.decay=O.decay,i.spot[_]=q;let ne=O.shadow;if(O.map&&(i.spotLightMap[L]=O.map,L++,ne.updateMatrices(O),O.castShadow&&x++),i.spotLightMatrix[_]=ne.matrix,O.castShadow){let ee=n.get(O);ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,i.spotShadow[_]=ee,i.spotShadowMap[_]=ie,R++}_++}else if(O.isRectAreaLight){let q=t.get(O);q.color.copy(z).multiplyScalar(Y),q.halfWidth.set(O.width*.5,0,0),q.halfHeight.set(0,O.height*.5,0),i.rectArea[S]=q,S++}else if(O.isPointLight){let q=t.get(O);if(q.color.copy(O.color).multiplyScalar(O.intensity*E),q.distance=O.distance,q.decay=O.decay,O.castShadow){let ne=O.shadow,ee=n.get(O);ee.shadowBias=ne.bias,ee.shadowNormalBias=ne.normalBias,ee.shadowRadius=ne.radius,ee.shadowMapSize=ne.mapSize,ee.shadowCameraNear=ne.camera.near,ee.shadowCameraFar=ne.camera.far,i.pointShadow[u]=ee,i.pointShadowMap[u]=ie,i.pointShadowMatrix[u]=O.shadow.matrix,b++}i.point[u]=q,u++}else if(O.isHemisphereLight){let q=t.get(O);q.skyColor.copy(O.color).multiplyScalar(Y*E),q.groundColor.copy(O.groundColor).multiplyScalar(Y*E),i.hemi[y]=q,y++}}S>0&&(e.isWebGL2||s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=de.LTC_FLOAT_1,i.rectAreaLTC2=de.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=de.LTC_HALF_1,i.rectAreaLTC2=de.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=p,i.ambient[1]=m,i.ambient[2]=g;let D=i.hash;(D.directionalLength!==d||D.pointLength!==u||D.spotLength!==_||D.rectAreaLength!==S||D.hemiLength!==y||D.numDirectionalShadows!==M||D.numPointShadows!==b||D.numSpotShadows!==R||D.numSpotMaps!==L)&&(i.directional.length=d,i.spot.length=_,i.rectArea.length=S,i.point.length=u,i.hemi.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=R,i.spotShadowMap.length=R,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=R+L-x,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=x,D.directionalLength=d,D.pointLength=u,D.spotLength=_,D.rectAreaLength=S,D.hemiLength=y,D.numDirectionalShadows=M,D.numPointShadows=b,D.numSpotShadows=R,D.numSpotMaps=L,i.version=pg++)}function l(c,f){let p=0,m=0,g=0,d=0,u=0,_=f.matrixWorldInverse;for(let S=0,y=c.length;S<y;S++){let M=c[S];if(M.isDirectionalLight){let b=i.directional[p];b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),p++}else if(M.isSpotLight){let b=i.spot[g];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(_),b.direction.setFromMatrixPosition(M.matrixWorld),r.setFromMatrixPosition(M.target.matrixWorld),b.direction.sub(r),b.direction.transformDirection(_),g++}else if(M.isRectAreaLight){let b=i.rectArea[d];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(_),o.identity(),a.copy(M.matrixWorld),a.premultiply(_),o.extractRotation(a),b.halfWidth.set(M.width*.5,0,0),b.halfHeight.set(0,M.height*.5,0),b.halfWidth.applyMatrix4(o),b.halfHeight.applyMatrix4(o),d++}else if(M.isPointLight){let b=i.point[m];b.position.setFromMatrixPosition(M.matrixWorld),b.position.applyMatrix4(_),m++}else if(M.isHemisphereLight){let b=i.hemi[u];b.direction.setFromMatrixPosition(M.matrixWorld),b.direction.transformDirection(_),u++}}}return{setup:h,setupView:l,state:i}}function Rc(s,e){let t=new gg(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function a(f){n.push(f)}function o(f){i.push(f)}function h(f){t.setup(n,f)}function l(f){t.setupView(n,f)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:h,setupLightsView:l,pushLight:a,pushShadow:o}}function xg(s,e){let t=new WeakMap;function n(r,a=0){let o=t.get(r),h;return o===void 0?(h=new Rc(s,e),t.set(r,[h])):a>=o.length?(h=new Rc(s,e),o.push(h)):h=o[a],h}function i(){t=new WeakMap}return{get:n,dispose:i}}var La=class extends Pn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Eu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ia=class extends Pn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.referencePosition=new P,this.nearDistance=1,this.farDistance=1e3,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.referencePosition.copy(e.referencePosition),this.nearDistance=e.nearDistance,this.farDistance=e.farDistance,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},_g=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yg=`uniform sampler2D shadow_pass;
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
}`;function vg(s,e,t){let n=new Ys,i=new Pe,r=new Pe,a=new ot,o=new La({depthPacking:Tu}),h=new Ia,l={},c=t.maxTextureSize,f={[wn]:Jt,[Jt]:wn,[hn]:hn},p=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Pe},radius:{value:4}},vertexShader:_g,fragmentShader:yg}),m=p.clone();m.defines.HORIZONTAL_PASS=1;let g=new Xe;g.setAttribute("position",new Dt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let d=new De(g,p),u=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Yc,this.render=function(M,b,R){if(u.enabled===!1||u.autoUpdate===!1&&u.needsUpdate===!1||M.length===0)return;let L=s.getRenderTarget(),x=s.getActiveCubeFace(),E=s.getActiveMipmapLevel(),D=s.state;D.setBlending(ci),D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);for(let $=0,W=M.length;$<W;$++){let O=M[$],z=O.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",O,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;i.copy(z.mapSize);let Y=z.getFrameExtents();if(i.multiply(Y),r.copy(z.mapSize),(i.x>c||i.y>c)&&(i.x>c&&(r.x=Math.floor(c/Y.x),i.x=r.x*Y.x,z.mapSize.x=r.x),i.y>c&&(r.y=Math.floor(c/Y.y),i.y=r.y*Y.y,z.mapSize.y=r.y)),z.map===null){let ie=this.type!==Bs?{minFilter:Xt,magFilter:Xt}:{};z.map=new Jn(i.x,i.y,ie),z.map.texture.name=O.name+".shadowMap",z.camera.updateProjectionMatrix()}s.setRenderTarget(z.map),s.clear();let K=z.getViewportCount();for(let ie=0;ie<K;ie++){let q=z.getViewport(ie);a.set(r.x*q.x,r.y*q.y,r.x*q.z,r.y*q.w),D.viewport(a),z.updateMatrices(O,ie),n=z.getFrustum(),y(b,R,z.camera,O,this.type)}z.isPointLightShadow!==!0&&this.type===Bs&&_(z,R),z.needsUpdate=!1}u.needsUpdate=!1,s.setRenderTarget(L,x,E)};function _(M,b){let R=e.update(d);p.defines.VSM_SAMPLES!==M.blurSamples&&(p.defines.VSM_SAMPLES=M.blurSamples,m.defines.VSM_SAMPLES=M.blurSamples,p.needsUpdate=!0,m.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Jn(i.x,i.y)),p.uniforms.shadow_pass.value=M.map.texture,p.uniforms.resolution.value=M.mapSize,p.uniforms.radius.value=M.radius,s.setRenderTarget(M.mapPass),s.clear(),s.renderBufferDirect(b,null,R,p,d,null),m.uniforms.shadow_pass.value=M.mapPass.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,s.setRenderTarget(M.map),s.clear(),s.renderBufferDirect(b,null,R,m,d,null)}function S(M,b,R,L,x,E){let D=null,$=R.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if($!==void 0)D=$;else if(D=R.isPointLight===!0?h:o,s.localClippingEnabled&&b.clipShadows===!0&&Array.isArray(b.clippingPlanes)&&b.clippingPlanes.length!==0||b.displacementMap&&b.displacementScale!==0||b.alphaMap&&b.alphaTest>0||b.map&&b.alphaTest>0){let W=D.uuid,O=b.uuid,z=l[W];z===void 0&&(z={},l[W]=z);let Y=z[O];Y===void 0&&(Y=D.clone(),z[O]=Y),D=Y}return D.visible=b.visible,D.wireframe=b.wireframe,E===Bs?D.side=b.shadowSide!==null?b.shadowSide:b.side:D.side=b.shadowSide!==null?b.shadowSide:f[b.side],D.alphaMap=b.alphaMap,D.alphaTest=b.alphaTest,D.map=b.map,D.clipShadows=b.clipShadows,D.clippingPlanes=b.clippingPlanes,D.clipIntersection=b.clipIntersection,D.displacementMap=b.displacementMap,D.displacementScale=b.displacementScale,D.displacementBias=b.displacementBias,D.wireframeLinewidth=b.wireframeLinewidth,D.linewidth=b.linewidth,R.isPointLight===!0&&D.isMeshDistanceMaterial===!0&&(D.referencePosition.setFromMatrixPosition(R.matrixWorld),D.nearDistance=L,D.farDistance=x),D}function y(M,b,R,L,x){if(M.visible===!1)return;if(M.layers.test(b.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&x===Bs)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,M.matrixWorld);let $=e.update(M),W=M.material;if(Array.isArray(W)){let O=$.groups;for(let z=0,Y=O.length;z<Y;z++){let K=O[z],ie=W[K.materialIndex];if(ie&&ie.visible){let q=S(M,ie,L,R.near,R.far,x);s.renderBufferDirect(R,null,$,q,M,K)}}}else if(W.visible){let O=S(M,W,L,R.near,R.far,x);s.renderBufferDirect(R,null,$,O,M,null)}}let D=M.children;for(let $=0,W=D.length;$<W;$++)y(D[$],b,R,L,x)}}function Mg(s,e,t){let n=t.isWebGL2;function i(){let N=!1,Z=new ot,le=null,ve=new ot(0,0,0,0);return{setMask:function(Ce){le!==Ce&&!N&&(s.colorMask(Ce,Ce,Ce,Ce),le=Ce)},setLocked:function(Ce){N=Ce},setClear:function(Ce,Ke,_t,pt,An){An===!0&&(Ce*=pt,Ke*=pt,_t*=pt),Z.set(Ce,Ke,_t,pt),ve.equals(Z)===!1&&(s.clearColor(Ce,Ke,_t,pt),ve.copy(Z))},reset:function(){N=!1,le=null,ve.set(-1,0,0,0)}}}function r(){let N=!1,Z=null,le=null,ve=null;return{setTest:function(Ce){Ce?se(2929):fe(2929)},setMask:function(Ce){Z!==Ce&&!N&&(s.depthMask(Ce),Z=Ce)},setFunc:function(Ce){if(le!==Ce){switch(Ce){case Jh:s.depthFunc(512);break;case $h:s.depthFunc(519);break;case jh:s.depthFunc(513);break;case pa:s.depthFunc(515);break;case Kh:s.depthFunc(514);break;case Qh:s.depthFunc(518);break;case eu:s.depthFunc(516);break;case tu:s.depthFunc(517);break;default:s.depthFunc(515)}le=Ce}},setLocked:function(Ce){N=Ce},setClear:function(Ce){ve!==Ce&&(s.clearDepth(Ce),ve=Ce)},reset:function(){N=!1,Z=null,le=null,ve=null}}}function a(){let N=!1,Z=null,le=null,ve=null,Ce=null,Ke=null,_t=null,pt=null,An=null;return{setTest:function(ut){N||(ut?se(2960):fe(2960))},setMask:function(ut){Z!==ut&&!N&&(s.stencilMask(ut),Z=ut)},setFunc:function(ut,mn,Ut){(le!==ut||ve!==mn||Ce!==Ut)&&(s.stencilFunc(ut,mn,Ut),le=ut,ve=mn,Ce=Ut)},setOp:function(ut,mn,Ut){(Ke!==ut||_t!==mn||pt!==Ut)&&(s.stencilOp(ut,mn,Ut),Ke=ut,_t=mn,pt=Ut)},setLocked:function(ut){N=ut},setClear:function(ut){An!==ut&&(s.clearStencil(ut),An=ut)},reset:function(){N=!1,Z=null,le=null,ve=null,Ce=null,Ke=null,_t=null,pt=null,An=null}}}let o=new i,h=new r,l=new a,c=new WeakMap,f=new WeakMap,p={},m={},g=new WeakMap,d=[],u=null,_=!1,S=null,y=null,M=null,b=null,R=null,L=null,x=null,E=!1,D=null,$=null,W=null,O=null,z=null,Y=s.getParameter(35661),K=!1,ie=0,q=s.getParameter(7938);q.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec(q)[1]),K=ie>=1):q.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),K=ie>=2);let ne=null,ee={},be=s.getParameter(3088),H=s.getParameter(2978),te=new ot().fromArray(be),ae=new ot().fromArray(H);function he(N,Z,le){let ve=new Uint8Array(4),Ce=s.createTexture();s.bindTexture(N,Ce),s.texParameteri(N,10241,9728),s.texParameteri(N,10240,9728);for(let Ke=0;Ke<le;Ke++)s.texImage2D(Z+Ke,0,6408,1,1,0,6408,5121,ve);return Ce}let G={};G[3553]=he(3553,3553,1),G[34067]=he(34067,34069,6),o.setClear(0,0,0,1),h.setClear(1),l.setClear(0),se(2929),h.setFunc(pa),tt(!1),gt(yl),se(2884),Te(ci);function se(N){p[N]!==!0&&(s.enable(N),p[N]=!0)}function fe(N){p[N]!==!1&&(s.disable(N),p[N]=!1)}function I(N,Z){return m[N]!==Z?(s.bindFramebuffer(N,Z),m[N]=Z,n&&(N===36009&&(m[36160]=Z),N===36160&&(m[36009]=Z)),!0):!1}function U(N,Z){let le=d,ve=!1;if(N)if(le=g.get(Z),le===void 0&&(le=[],g.set(Z,le)),N.isWebGLMultipleRenderTargets){let Ce=N.texture;if(le.length!==Ce.length||le[0]!==36064){for(let Ke=0,_t=Ce.length;Ke<_t;Ke++)le[Ke]=36064+Ke;le.length=Ce.length,ve=!0}}else le[0]!==36064&&(le[0]=36064,ve=!0);else le[0]!==1029&&(le[0]=1029,ve=!0);ve&&(t.isWebGL2?s.drawBuffers(le):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(le))}function ue(N){return u!==N?(s.useProgram(N),u=N,!0):!1}let me={[ts]:32774,[Uh]:32778,[Bh]:32779};if(n)me[bl]=32775,me[wl]=32776;else{let N=e.get("EXT_blend_minmax");N!==null&&(me[bl]=N.MIN_EXT,me[wl]=N.MAX_EXT)}let ge={[kh]:0,[Hh]:1,[Vh]:768,[Zc]:770,[Zh]:776,[Xh]:774,[Wh]:772,[Gh]:769,[Jc]:771,[Yh]:775,[qh]:773};function Te(N,Z,le,ve,Ce,Ke,_t,pt){if(N===ci){_===!0&&(fe(3042),_=!1);return}if(_===!1&&(se(3042),_=!0),N!==zh){if(N!==S||pt!==E){if((y!==ts||R!==ts)&&(s.blendEquation(32774),y=ts,R=ts),pt)switch(N){case is:s.blendFuncSeparate(1,771,1,771);break;case Zn:s.blendFunc(1,1);break;case vl:s.blendFuncSeparate(0,769,0,1);break;case Ml:s.blendFuncSeparate(0,768,0,770);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case is:s.blendFuncSeparate(770,771,1,771);break;case Zn:s.blendFunc(770,1);break;case vl:s.blendFuncSeparate(0,769,0,1);break;case Ml:s.blendFunc(0,768);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}M=null,b=null,L=null,x=null,S=N,E=pt}return}Ce=Ce||Z,Ke=Ke||le,_t=_t||ve,(Z!==y||Ce!==R)&&(s.blendEquationSeparate(me[Z],me[Ce]),y=Z,R=Ce),(le!==M||ve!==b||Ke!==L||_t!==x)&&(s.blendFuncSeparate(ge[le],ge[ve],ge[Ke],ge[_t]),M=le,b=ve,L=Ke,x=_t),S=N,E=!1}function Ve(N,Z){N.side===hn?fe(2884):se(2884);let le=N.side===Jt;Z&&(le=!le),tt(le),N.blending===is&&N.transparent===!1?Te(ci):Te(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.premultipliedAlpha),h.setFunc(N.depthFunc),h.setTest(N.depthTest),h.setMask(N.depthWrite),o.setMask(N.colorWrite);let ve=N.stencilWrite;l.setTest(ve),ve&&(l.setMask(N.stencilWriteMask),l.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),l.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),qe(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?se(32926):fe(32926)}function tt(N){D!==N&&(N?s.frontFace(2304):s.frontFace(2305),D=N)}function gt(N){N!==Nh?(se(2884),N!==$&&(N===yl?s.cullFace(1029):N===Oh?s.cullFace(1028):s.cullFace(1032))):fe(2884),$=N}function je(N){N!==W&&(K&&s.lineWidth(N),W=N)}function qe(N,Z,le){N?(se(32823),(O!==Z||z!==le)&&(s.polygonOffset(Z,le),O=Z,z=le)):fe(32823)}function xt(N){N?se(3089):fe(3089)}function vt(N){N===void 0&&(N=33984+Y-1),ne!==N&&(s.activeTexture(N),ne=N)}function T(N,Z,le){le===void 0&&(ne===null?le=33984+Y-1:le=ne);let ve=ee[le];ve===void 0&&(ve={type:void 0,texture:void 0},ee[le]=ve),(ve.type!==N||ve.texture!==Z)&&(ne!==le&&(s.activeTexture(le),ne=le),s.bindTexture(N,Z||G[N]),ve.type=N,ve.texture=Z)}function v(){let N=ee[ne];N!==void 0&&N.type!==void 0&&(s.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function X(){try{s.compressedTexImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ce(){try{s.texSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function xe(){try{s.texSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ne(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function C(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function k(){try{s.texStorage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function _e(){try{s.texStorage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function we(){try{s.texImage2D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function ye(){try{s.texImage3D.apply(s,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Le(N){te.equals(N)===!1&&(s.scissor(N.x,N.y,N.z,N.w),te.copy(N))}function Ae(N){ae.equals(N)===!1&&(s.viewport(N.x,N.y,N.z,N.w),ae.copy(N))}function Je(N,Z){let le=f.get(Z);le===void 0&&(le=new WeakMap,f.set(Z,le));let ve=le.get(N);ve===void 0&&(ve=s.getUniformBlockIndex(Z,N.name),le.set(N,ve))}function Ye(N,Z){let ve=f.get(Z).get(N);c.get(Z)!==ve&&(s.uniformBlockBinding(Z,ve,N.__bindingPointIndex),c.set(Z,ve))}function it(){s.disable(3042),s.disable(2884),s.disable(2929),s.disable(32823),s.disable(3089),s.disable(2960),s.disable(32926),s.blendEquation(32774),s.blendFunc(1,0),s.blendFuncSeparate(1,0,1,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(513),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(519,0,4294967295),s.stencilOp(7680,7680,7680),s.clearStencil(0),s.cullFace(1029),s.frontFace(2305),s.polygonOffset(0,0),s.activeTexture(33984),s.bindFramebuffer(36160,null),n===!0&&(s.bindFramebuffer(36009,null),s.bindFramebuffer(36008,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),p={},ne=null,ee={},m={},g=new WeakMap,d=[],u=null,_=!1,S=null,y=null,M=null,b=null,R=null,L=null,x=null,E=!1,D=null,$=null,W=null,O=null,z=null,te.set(0,0,s.canvas.width,s.canvas.height),ae.set(0,0,s.canvas.width,s.canvas.height),o.reset(),h.reset(),l.reset()}return{buffers:{color:o,depth:h,stencil:l},enable:se,disable:fe,bindFramebuffer:I,drawBuffers:U,useProgram:ue,setBlending:Te,setMaterial:Ve,setFlipSided:tt,setCullFace:gt,setLineWidth:je,setPolygonOffset:qe,setScissorTest:xt,activeTexture:vt,bindTexture:T,unbindTexture:v,compressedTexImage2D:X,compressedTexImage3D:re,texImage2D:we,texImage3D:ye,updateUBOMapping:Je,uniformBlockBinding:Ye,texStorage2D:k,texStorage3D:_e,texSubImage2D:ce,texSubImage3D:xe,compressedTexSubImage2D:Ne,compressedTexSubImage3D:C,scissor:Le,viewport:Ae,reset:it}}function bg(s,e,t,n,i,r,a){let o=i.isWebGL2,h=i.maxTextures,l=i.maxCubemapSize,c=i.maxTextureSize,f=i.maxSamples,p=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,m=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new WeakMap,d,u=new WeakMap,_=!1;try{_=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function S(T,v){return _?new OffscreenCanvas(T,v):Vr("canvas")}function y(T,v,X,re){let ce=1;if((T.width>re||T.height>re)&&(ce=re/Math.max(T.width,T.height)),ce<1||v===!0)if(typeof HTMLImageElement!="undefined"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&T instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&T instanceof ImageBitmap){let xe=v?Hr:Math.floor,Ne=xe(ce*T.width),C=xe(ce*T.height);d===void 0&&(d=S(Ne,C));let k=X?S(Ne,C):d;return k.width=Ne,k.height=C,k.getContext("2d").drawImage(T,0,0,Ne,C),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+T.width+"x"+T.height+") to ("+Ne+"x"+C+")."),k}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+T.width+"x"+T.height+")."),T;return T}function M(T){return Ma(T.width)&&Ma(T.height)}function b(T){return o?!1:T.wrapS!==Mn||T.wrapT!==Mn||T.minFilter!==Xt&&T.minFilter!==cn}function R(T,v){return T.generateMipmaps&&v&&T.minFilter!==Xt&&T.minFilter!==cn}function L(T){s.generateMipmap(T)}function x(T,v,X,re,ce=!1){if(o===!1)return v;if(T!==null){if(s[T]!==void 0)return s[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let xe=v;return v===6403&&(X===5126&&(xe=33326),X===5131&&(xe=33325),X===5121&&(xe=33321)),v===33319&&(X===5126&&(xe=33328),X===5131&&(xe=33327),X===5121&&(xe=33323)),v===6408&&(X===5126&&(xe=34836),X===5131&&(xe=34842),X===5121&&(xe=re===dt&&ce===!1?35907:32856),X===32819&&(xe=32854),X===32820&&(xe=32855)),(xe===33325||xe===33326||xe===33327||xe===33328||xe===34842||xe===34836)&&e.get("EXT_color_buffer_float"),xe}function E(T,v,X){return R(T,X)===!0||T.isFramebufferTexture&&T.minFilter!==Xt&&T.minFilter!==cn?Math.log2(Math.max(v.width,v.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?v.mipmaps.length:1}function D(T){return T===Xt||T===Sl||T===Co?9728:9729}function $(T){let v=T.target;v.removeEventListener("dispose",$),O(v),v.isVideoTexture&&g.delete(v)}function W(T){let v=T.target;v.removeEventListener("dispose",W),Y(v)}function O(T){let v=n.get(T);if(v.__webglInit===void 0)return;let X=T.source,re=u.get(X);if(re){let ce=re[v.__cacheKey];ce.usedTimes--,ce.usedTimes===0&&z(T),Object.keys(re).length===0&&u.delete(X)}n.remove(T)}function z(T){let v=n.get(T);s.deleteTexture(v.__webglTexture);let X=T.source,re=u.get(X);delete re[v.__cacheKey],a.memory.textures--}function Y(T){let v=T.texture,X=n.get(T),re=n.get(v);if(re.__webglTexture!==void 0&&(s.deleteTexture(re.__webglTexture),a.memory.textures--),T.depthTexture&&T.depthTexture.dispose(),T.isWebGLCubeRenderTarget)for(let ce=0;ce<6;ce++)s.deleteFramebuffer(X.__webglFramebuffer[ce]),X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer[ce]);else{if(s.deleteFramebuffer(X.__webglFramebuffer),X.__webglDepthbuffer&&s.deleteRenderbuffer(X.__webglDepthbuffer),X.__webglMultisampledFramebuffer&&s.deleteFramebuffer(X.__webglMultisampledFramebuffer),X.__webglColorRenderbuffer)for(let ce=0;ce<X.__webglColorRenderbuffer.length;ce++)X.__webglColorRenderbuffer[ce]&&s.deleteRenderbuffer(X.__webglColorRenderbuffer[ce]);X.__webglDepthRenderbuffer&&s.deleteRenderbuffer(X.__webglDepthRenderbuffer)}if(T.isWebGLMultipleRenderTargets)for(let ce=0,xe=v.length;ce<xe;ce++){let Ne=n.get(v[ce]);Ne.__webglTexture&&(s.deleteTexture(Ne.__webglTexture),a.memory.textures--),n.remove(v[ce])}n.remove(v),n.remove(T)}let K=0;function ie(){K=0}function q(){let T=K;return T>=h&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+h),K+=1,T}function ne(T){let v=[];return v.push(T.wrapS),v.push(T.wrapT),v.push(T.wrapR||0),v.push(T.magFilter),v.push(T.minFilter),v.push(T.anisotropy),v.push(T.internalFormat),v.push(T.format),v.push(T.type),v.push(T.generateMipmaps),v.push(T.premultiplyAlpha),v.push(T.flipY),v.push(T.unpackAlignment),v.push(T.encoding),v.join()}function ee(T,v){let X=n.get(T);if(T.isVideoTexture&&xt(T),T.isRenderTargetTexture===!1&&T.version>0&&X.__version!==T.version){let re=T.image;if(re===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{fe(X,T,v);return}}t.bindTexture(3553,X.__webglTexture,33984+v)}function be(T,v){let X=n.get(T);if(T.version>0&&X.__version!==T.version){fe(X,T,v);return}t.bindTexture(35866,X.__webglTexture,33984+v)}function H(T,v){let X=n.get(T);if(T.version>0&&X.__version!==T.version){fe(X,T,v);return}t.bindTexture(32879,X.__webglTexture,33984+v)}function te(T,v){let X=n.get(T);if(T.version>0&&X.__version!==T.version){I(X,T,v);return}t.bindTexture(34067,X.__webglTexture,33984+v)}let ae={[xa]:10497,[Mn]:33071,[_a]:33648},he={[Xt]:9728,[Sl]:9984,[Co]:9986,[cn]:9729,[cu]:9985,[Gs]:9987};function G(T,v,X){if(X?(s.texParameteri(T,10242,ae[v.wrapS]),s.texParameteri(T,10243,ae[v.wrapT]),(T===32879||T===35866)&&s.texParameteri(T,32882,ae[v.wrapR]),s.texParameteri(T,10240,he[v.magFilter]),s.texParameteri(T,10241,he[v.minFilter])):(s.texParameteri(T,10242,33071),s.texParameteri(T,10243,33071),(T===32879||T===35866)&&s.texParameteri(T,32882,33071),(v.wrapS!==Mn||v.wrapT!==Mn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(T,10240,D(v.magFilter)),s.texParameteri(T,10241,D(v.minFilter)),v.minFilter!==Xt&&v.minFilter!==cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),e.has("EXT_texture_filter_anisotropic")===!0){let re=e.get("EXT_texture_filter_anisotropic");if(v.magFilter===Xt||v.minFilter!==Co&&v.minFilter!==Gs||v.type===bi&&e.has("OES_texture_float_linear")===!1||o===!1&&v.type===Ws&&e.has("OES_texture_half_float_linear")===!1)return;(v.anisotropy>1||n.get(v).__currentAnisotropy)&&(s.texParameterf(T,re.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,i.getMaxAnisotropy())),n.get(v).__currentAnisotropy=v.anisotropy)}}function se(T,v){let X=!1;T.__webglInit===void 0&&(T.__webglInit=!0,v.addEventListener("dispose",$));let re=v.source,ce=u.get(re);ce===void 0&&(ce={},u.set(re,ce));let xe=ne(v);if(xe!==T.__cacheKey){ce[xe]===void 0&&(ce[xe]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ce[xe].usedTimes++;let Ne=ce[T.__cacheKey];Ne!==void 0&&(ce[T.__cacheKey].usedTimes--,Ne.usedTimes===0&&z(v)),T.__cacheKey=xe,T.__webglTexture=ce[xe].texture}return X}function fe(T,v,X){let re=3553;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(re=35866),v.isData3DTexture&&(re=32879);let ce=se(T,v),xe=v.source;t.bindTexture(re,T.__webglTexture,33984+X);let Ne=n.get(xe);if(xe.version!==Ne.__version||ce===!0){t.activeTexture(33984+X),s.pixelStorei(37440,v.flipY),s.pixelStorei(37441,v.premultiplyAlpha),s.pixelStorei(3317,v.unpackAlignment),s.pixelStorei(37443,0);let C=b(v)&&M(v.image)===!1,k=y(v.image,C,!1,c);k=vt(v,k);let _e=M(k)||o,we=r.convert(v.format,v.encoding),ye=r.convert(v.type),Le=x(v.internalFormat,we,ye,v.encoding,v.isVideoTexture);G(re,v,_e);let Ae,Je=v.mipmaps,Ye=o&&v.isVideoTexture!==!0,it=Ne.__version===void 0||ce===!0,N=E(v,k,_e);if(v.isDepthTexture)Le=6402,o?v.type===bi?Le=36012:v.type===Mi?Le=33190:v.type===ss?Le=35056:Le=33189:v.type===bi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===wi&&Le===6402&&v.type!==Kc&&v.type!==Mi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Mi,ye=r.convert(v.type)),v.format===cs&&Le===6402&&(Le=34041,v.type!==ss&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=ss,ye=r.convert(v.type))),it&&(Ye?t.texStorage2D(3553,1,Le,k.width,k.height):t.texImage2D(3553,0,Le,k.width,k.height,0,we,ye,null));else if(v.isDataTexture)if(Je.length>0&&_e){Ye&&it&&t.texStorage2D(3553,N,Le,Je[0].width,Je[0].height);for(let Z=0,le=Je.length;Z<le;Z++)Ae=Je[Z],Ye?t.texSubImage2D(3553,Z,0,0,Ae.width,Ae.height,we,ye,Ae.data):t.texImage2D(3553,Z,Le,Ae.width,Ae.height,0,we,ye,Ae.data);v.generateMipmaps=!1}else Ye?(it&&t.texStorage2D(3553,N,Le,k.width,k.height),t.texSubImage2D(3553,0,0,0,k.width,k.height,we,ye,k.data)):t.texImage2D(3553,0,Le,k.width,k.height,0,we,ye,k.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Ye&&it&&t.texStorage3D(35866,N,Le,Je[0].width,Je[0].height,k.depth);for(let Z=0,le=Je.length;Z<le;Z++)Ae=Je[Z],v.format!==bn?we!==null?Ye?t.compressedTexSubImage3D(35866,Z,0,0,0,Ae.width,Ae.height,k.depth,we,Ae.data,0,0):t.compressedTexImage3D(35866,Z,Le,Ae.width,Ae.height,k.depth,0,Ae.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?t.texSubImage3D(35866,Z,0,0,0,Ae.width,Ae.height,k.depth,we,ye,Ae.data):t.texImage3D(35866,Z,Le,Ae.width,Ae.height,k.depth,0,we,ye,Ae.data)}else{Ye&&it&&t.texStorage2D(3553,N,Le,Je[0].width,Je[0].height);for(let Z=0,le=Je.length;Z<le;Z++)Ae=Je[Z],v.format!==bn?we!==null?Ye?t.compressedTexSubImage2D(3553,Z,0,0,Ae.width,Ae.height,we,Ae.data):t.compressedTexImage2D(3553,Z,Le,Ae.width,Ae.height,0,Ae.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ye?t.texSubImage2D(3553,Z,0,0,Ae.width,Ae.height,we,ye,Ae.data):t.texImage2D(3553,Z,Le,Ae.width,Ae.height,0,we,ye,Ae.data)}else if(v.isDataArrayTexture)Ye?(it&&t.texStorage3D(35866,N,Le,k.width,k.height,k.depth),t.texSubImage3D(35866,0,0,0,0,k.width,k.height,k.depth,we,ye,k.data)):t.texImage3D(35866,0,Le,k.width,k.height,k.depth,0,we,ye,k.data);else if(v.isData3DTexture)Ye?(it&&t.texStorage3D(32879,N,Le,k.width,k.height,k.depth),t.texSubImage3D(32879,0,0,0,0,k.width,k.height,k.depth,we,ye,k.data)):t.texImage3D(32879,0,Le,k.width,k.height,k.depth,0,we,ye,k.data);else if(v.isFramebufferTexture){if(it)if(Ye)t.texStorage2D(3553,N,Le,k.width,k.height);else{let Z=k.width,le=k.height;for(let ve=0;ve<N;ve++)t.texImage2D(3553,ve,Le,Z,le,0,we,ye,null),Z>>=1,le>>=1}}else if(Je.length>0&&_e){Ye&&it&&t.texStorage2D(3553,N,Le,Je[0].width,Je[0].height);for(let Z=0,le=Je.length;Z<le;Z++)Ae=Je[Z],Ye?t.texSubImage2D(3553,Z,0,0,we,ye,Ae):t.texImage2D(3553,Z,Le,we,ye,Ae);v.generateMipmaps=!1}else Ye?(it&&t.texStorage2D(3553,N,Le,k.width,k.height),t.texSubImage2D(3553,0,0,0,we,ye,k)):t.texImage2D(3553,0,Le,we,ye,k);R(v,_e)&&L(re),Ne.__version=xe.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function I(T,v,X){if(v.image.length!==6)return;let re=se(T,v),ce=v.source;t.bindTexture(34067,T.__webglTexture,33984+X);let xe=n.get(ce);if(ce.version!==xe.__version||re===!0){t.activeTexture(33984+X),s.pixelStorei(37440,v.flipY),s.pixelStorei(37441,v.premultiplyAlpha),s.pixelStorei(3317,v.unpackAlignment),s.pixelStorei(37443,0);let Ne=v.isCompressedTexture||v.image[0].isCompressedTexture,C=v.image[0]&&v.image[0].isDataTexture,k=[];for(let Z=0;Z<6;Z++)!Ne&&!C?k[Z]=y(v.image[Z],!1,!0,l):k[Z]=C?v.image[Z].image:v.image[Z],k[Z]=vt(v,k[Z]);let _e=k[0],we=M(_e)||o,ye=r.convert(v.format,v.encoding),Le=r.convert(v.type),Ae=x(v.internalFormat,ye,Le,v.encoding),Je=o&&v.isVideoTexture!==!0,Ye=xe.__version===void 0||re===!0,it=E(v,_e,we);G(34067,v,we);let N;if(Ne){Je&&Ye&&t.texStorage2D(34067,it,Ae,_e.width,_e.height);for(let Z=0;Z<6;Z++){N=k[Z].mipmaps;for(let le=0;le<N.length;le++){let ve=N[le];v.format!==bn?ye!==null?Je?t.compressedTexSubImage2D(34069+Z,le,0,0,ve.width,ve.height,ye,ve.data):t.compressedTexImage2D(34069+Z,le,Ae,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Je?t.texSubImage2D(34069+Z,le,0,0,ve.width,ve.height,ye,Le,ve.data):t.texImage2D(34069+Z,le,Ae,ve.width,ve.height,0,ye,Le,ve.data)}}}else{N=v.mipmaps,Je&&Ye&&(N.length>0&&it++,t.texStorage2D(34067,it,Ae,k[0].width,k[0].height));for(let Z=0;Z<6;Z++)if(C){Je?t.texSubImage2D(34069+Z,0,0,0,k[Z].width,k[Z].height,ye,Le,k[Z].data):t.texImage2D(34069+Z,0,Ae,k[Z].width,k[Z].height,0,ye,Le,k[Z].data);for(let le=0;le<N.length;le++){let Ce=N[le].image[Z].image;Je?t.texSubImage2D(34069+Z,le+1,0,0,Ce.width,Ce.height,ye,Le,Ce.data):t.texImage2D(34069+Z,le+1,Ae,Ce.width,Ce.height,0,ye,Le,Ce.data)}}else{Je?t.texSubImage2D(34069+Z,0,0,0,ye,Le,k[Z]):t.texImage2D(34069+Z,0,Ae,ye,Le,k[Z]);for(let le=0;le<N.length;le++){let ve=N[le];Je?t.texSubImage2D(34069+Z,le+1,0,0,ye,Le,ve.image[Z]):t.texImage2D(34069+Z,le+1,Ae,ye,Le,ve.image[Z])}}}R(v,we)&&L(34067),xe.__version=ce.version,v.onUpdate&&v.onUpdate(v)}T.__version=v.version}function U(T,v,X,re,ce){let xe=r.convert(X.format,X.encoding),Ne=r.convert(X.type),C=x(X.internalFormat,xe,Ne,X.encoding);n.get(v).__hasExternalTextures||(ce===32879||ce===35866?t.texImage3D(ce,0,C,v.width,v.height,v.depth,0,xe,Ne,null):t.texImage2D(ce,0,C,v.width,v.height,0,xe,Ne,null)),t.bindFramebuffer(36160,T),qe(v)?p.framebufferTexture2DMultisampleEXT(36160,re,ce,n.get(X).__webglTexture,0,je(v)):(ce===3553||ce>=34069&&ce<=34074)&&s.framebufferTexture2D(36160,re,ce,n.get(X).__webglTexture,0),t.bindFramebuffer(36160,null)}function ue(T,v,X){if(s.bindRenderbuffer(36161,T),v.depthBuffer&&!v.stencilBuffer){let re=33189;if(X||qe(v)){let ce=v.depthTexture;ce&&ce.isDepthTexture&&(ce.type===bi?re=36012:ce.type===Mi&&(re=33190));let xe=je(v);qe(v)?p.renderbufferStorageMultisampleEXT(36161,xe,re,v.width,v.height):s.renderbufferStorageMultisample(36161,xe,re,v.width,v.height)}else s.renderbufferStorage(36161,re,v.width,v.height);s.framebufferRenderbuffer(36160,36096,36161,T)}else if(v.depthBuffer&&v.stencilBuffer){let re=je(v);X&&qe(v)===!1?s.renderbufferStorageMultisample(36161,re,35056,v.width,v.height):qe(v)?p.renderbufferStorageMultisampleEXT(36161,re,35056,v.width,v.height):s.renderbufferStorage(36161,34041,v.width,v.height),s.framebufferRenderbuffer(36160,33306,36161,T)}else{let re=v.isWebGLMultipleRenderTargets===!0?v.texture:[v.texture];for(let ce=0;ce<re.length;ce++){let xe=re[ce],Ne=r.convert(xe.format,xe.encoding),C=r.convert(xe.type),k=x(xe.internalFormat,Ne,C,xe.encoding),_e=je(v);X&&qe(v)===!1?s.renderbufferStorageMultisample(36161,_e,k,v.width,v.height):qe(v)?p.renderbufferStorageMultisampleEXT(36161,_e,k,v.width,v.height):s.renderbufferStorage(36161,k,v.width,v.height)}}s.bindRenderbuffer(36161,null)}function me(T,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(36160,T),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),ee(v.depthTexture,0);let re=n.get(v.depthTexture).__webglTexture,ce=je(v);if(v.depthTexture.format===wi)qe(v)?p.framebufferTexture2DMultisampleEXT(36160,36096,3553,re,0,ce):s.framebufferTexture2D(36160,36096,3553,re,0);else if(v.depthTexture.format===cs)qe(v)?p.framebufferTexture2DMultisampleEXT(36160,33306,3553,re,0,ce):s.framebufferTexture2D(36160,33306,3553,re,0);else throw new Error("Unknown depthTexture format")}function ge(T){let v=n.get(T),X=T.isWebGLCubeRenderTarget===!0;if(T.depthTexture&&!v.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");me(v.__webglFramebuffer,T)}else if(X){v.__webglDepthbuffer=[];for(let re=0;re<6;re++)t.bindFramebuffer(36160,v.__webglFramebuffer[re]),v.__webglDepthbuffer[re]=s.createRenderbuffer(),ue(v.__webglDepthbuffer[re],T,!1)}else t.bindFramebuffer(36160,v.__webglFramebuffer),v.__webglDepthbuffer=s.createRenderbuffer(),ue(v.__webglDepthbuffer,T,!1);t.bindFramebuffer(36160,null)}function Te(T,v,X){let re=n.get(T);v!==void 0&&U(re.__webglFramebuffer,T,T.texture,36064,3553),X!==void 0&&ge(T)}function Ve(T){let v=T.texture,X=n.get(T),re=n.get(v);T.addEventListener("dispose",W),T.isWebGLMultipleRenderTargets!==!0&&(re.__webglTexture===void 0&&(re.__webglTexture=s.createTexture()),re.__version=v.version,a.memory.textures++);let ce=T.isWebGLCubeRenderTarget===!0,xe=T.isWebGLMultipleRenderTargets===!0,Ne=M(T)||o;if(ce){X.__webglFramebuffer=[];for(let C=0;C<6;C++)X.__webglFramebuffer[C]=s.createFramebuffer()}else{if(X.__webglFramebuffer=s.createFramebuffer(),xe)if(i.drawBuffers){let C=T.texture;for(let k=0,_e=C.length;k<_e;k++){let we=n.get(C[k]);we.__webglTexture===void 0&&(we.__webglTexture=s.createTexture(),a.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&T.samples>0&&qe(T)===!1){let C=xe?v:[v];X.__webglMultisampledFramebuffer=s.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(36160,X.__webglMultisampledFramebuffer);for(let k=0;k<C.length;k++){let _e=C[k];X.__webglColorRenderbuffer[k]=s.createRenderbuffer(),s.bindRenderbuffer(36161,X.__webglColorRenderbuffer[k]);let we=r.convert(_e.format,_e.encoding),ye=r.convert(_e.type),Le=x(_e.internalFormat,we,ye,_e.encoding,T.isXRRenderTarget===!0),Ae=je(T);s.renderbufferStorageMultisample(36161,Ae,Le,T.width,T.height),s.framebufferRenderbuffer(36160,36064+k,36161,X.__webglColorRenderbuffer[k])}s.bindRenderbuffer(36161,null),T.depthBuffer&&(X.__webglDepthRenderbuffer=s.createRenderbuffer(),ue(X.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(36160,null)}}if(ce){t.bindTexture(34067,re.__webglTexture),G(34067,v,Ne);for(let C=0;C<6;C++)U(X.__webglFramebuffer[C],T,v,36064,34069+C);R(v,Ne)&&L(34067),t.unbindTexture()}else if(xe){let C=T.texture;for(let k=0,_e=C.length;k<_e;k++){let we=C[k],ye=n.get(we);t.bindTexture(3553,ye.__webglTexture),G(3553,we,Ne),U(X.__webglFramebuffer,T,we,36064+k,3553),R(we,Ne)&&L(3553)}t.unbindTexture()}else{let C=3553;(T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(o?C=T.isWebGL3DRenderTarget?32879:35866:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(C,re.__webglTexture),G(C,v,Ne),U(X.__webglFramebuffer,T,v,36064,C),R(v,Ne)&&L(C),t.unbindTexture()}T.depthBuffer&&ge(T)}function tt(T){let v=M(T)||o,X=T.isWebGLMultipleRenderTargets===!0?T.texture:[T.texture];for(let re=0,ce=X.length;re<ce;re++){let xe=X[re];if(R(xe,v)){let Ne=T.isWebGLCubeRenderTarget?34067:3553,C=n.get(xe).__webglTexture;t.bindTexture(Ne,C),L(Ne),t.unbindTexture()}}}function gt(T){if(o&&T.samples>0&&qe(T)===!1){let v=T.isWebGLMultipleRenderTargets?T.texture:[T.texture],X=T.width,re=T.height,ce=16384,xe=[],Ne=T.stencilBuffer?33306:36096,C=n.get(T),k=T.isWebGLMultipleRenderTargets===!0;if(k)for(let _e=0;_e<v.length;_e++)t.bindFramebuffer(36160,C.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+_e,36161,null),t.bindFramebuffer(36160,C.__webglFramebuffer),s.framebufferTexture2D(36009,36064+_e,3553,null,0);t.bindFramebuffer(36008,C.__webglMultisampledFramebuffer),t.bindFramebuffer(36009,C.__webglFramebuffer);for(let _e=0;_e<v.length;_e++){xe.push(36064+_e),T.depthBuffer&&xe.push(Ne);let we=C.__ignoreDepthValues!==void 0?C.__ignoreDepthValues:!1;if(we===!1&&(T.depthBuffer&&(ce|=256),T.stencilBuffer&&(ce|=1024)),k&&s.framebufferRenderbuffer(36008,36064,36161,C.__webglColorRenderbuffer[_e]),we===!0&&(s.invalidateFramebuffer(36008,[Ne]),s.invalidateFramebuffer(36009,[Ne])),k){let ye=n.get(v[_e]).__webglTexture;s.framebufferTexture2D(36009,36064,3553,ye,0)}s.blitFramebuffer(0,0,X,re,0,0,X,re,ce,9728),m&&s.invalidateFramebuffer(36008,xe)}if(t.bindFramebuffer(36008,null),t.bindFramebuffer(36009,null),k)for(let _e=0;_e<v.length;_e++){t.bindFramebuffer(36160,C.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(36160,36064+_e,36161,C.__webglColorRenderbuffer[_e]);let we=n.get(v[_e]).__webglTexture;t.bindFramebuffer(36160,C.__webglFramebuffer),s.framebufferTexture2D(36009,36064+_e,3553,we,0)}t.bindFramebuffer(36009,C.__webglMultisampledFramebuffer)}}function je(T){return Math.min(f,T.samples)}function qe(T){let v=n.get(T);return o&&T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function xt(T){let v=a.render.frame;g.get(T)!==v&&(g.set(T,v),T.update())}function vt(T,v){let X=T.encoding,re=T.format,ce=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||T.format===va||X!==Ai&&(X===dt?o===!1?e.has("EXT_sRGB")===!0&&re===bn?(T.format=va,T.minFilter=cn,T.generateMipmaps=!1):v=Gr.sRGBToLinear(v):(re!==bn||ce!==Ti)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture encoding:",X)),v}this.allocateTextureUnit=q,this.resetTextureUnits=ie,this.setTexture2D=ee,this.setTexture2DArray=be,this.setTexture3D=H,this.setTextureCube=te,this.rebindTextures=Te,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=tt,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=ge,this.setupFrameBufferTexture=U,this.useMultisampledRTT=qe}function wg(s,e,t){let n=t.isWebGL2;function i(r,a=null){let o;if(r===Ti)return 5121;if(r===fu)return 32819;if(r===pu)return 32820;if(r===hu)return 5120;if(r===uu)return 5122;if(r===Kc)return 5123;if(r===du)return 5124;if(r===Mi)return 5125;if(r===bi)return 5126;if(r===Ws)return n?5131:(o=e.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===mu)return 6406;if(r===bn)return 6408;if(r===gu)return 6409;if(r===xu)return 6410;if(r===wi)return 6402;if(r===cs)return 34041;if(r===va)return o=e.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===_u)return 6403;if(r===yu)return 36244;if(r===vu)return 33319;if(r===Mu)return 33320;if(r===bu)return 36249;if(r===Ro||r===Po||r===Lo||r===Io)if(a===dt)if(o=e.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ro)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Po)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Lo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Io)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=e.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ro)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Po)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Lo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Io)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===El||r===Tl||r===Al||r===Cl)if(o=e.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===El)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Tl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Al)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Cl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===wu)return o=e.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Rl||r===Pl)if(o=e.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Rl)return a===dt?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Pl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ll||r===Il||r===Dl||r===Nl||r===Ol||r===Fl||r===zl||r===Ul||r===Bl||r===kl||r===Hl||r===Vl||r===Gl||r===Wl)if(o=e.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ll)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Il)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Dl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Nl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Ol)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Fl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===zl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Ul)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Bl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===kl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Hl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Vl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Gl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Wl)return a===dt?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Do)if(o=e.get("EXT_texture_compression_bptc"),o!==null){if(r===Do)return a===dt?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT}else return null;if(r===Su||r===ql||r===Xl||r===Yl)if(o=e.get("EXT_texture_compression_rgtc"),o!==null){if(r===Do)return o.COMPRESSED_RED_RGTC1_EXT;if(r===ql)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Xl)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Yl)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ss?n?34042:(o=e.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var Da=class extends Ht{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Zt=class extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}},Sg={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,a=null,o=this._targetRay,h=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(let d of e.hand.values()){let u=t.getJointPose(d,n),_=this._getHandJoint(l,d);u!==null&&(_.matrix.fromArray(u.transform.matrix),_.matrix.decompose(_.position,_.rotation,_.scale),_.jointRadius=u.radius),_.visible=u!==null}let c=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],p=c.position.distanceTo(f.position),m=.02,g=.005;l.inputState.pinching&&p>m+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=m-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sg)))}return o!==null&&(o.visible=i!==null),h!==null&&(h.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Zt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Na=class extends un{constructor(e,t,n,i,r,a,o,h,l,c){if(c=c!==void 0?c:wi,c!==wi&&c!==cs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===wi&&(n=Mi),n===void 0&&c===cs&&(n=ss),super(null,i,r,a,o,h,c,n,l),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:Xt,this.minFilter=h!==void 0?h:Xt,this.flipY=!1,this.generateMipmaps=!1}},Oa=class extends Rn{constructor(e,t){super();let n=this,i=null,r=1,a=null,o="local-floor",h=1,l=null,c=null,f=null,p=null,m=null,g=null,d=t.getContextAttributes(),u=null,_=null,S=[],y=[],M=new Set,b=new Map,R=new Ht;R.layers.enable(1),R.viewport=new ot;let L=new Ht;L.layers.enable(2),L.viewport=new ot;let x=[R,L],E=new Da;E.layers.enable(1),E.layers.enable(2);let D=null,$=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let te=S[H];return te===void 0&&(te=new Vs,S[H]=te),te.getTargetRaySpace()},this.getControllerGrip=function(H){let te=S[H];return te===void 0&&(te=new Vs,S[H]=te),te.getGripSpace()},this.getHand=function(H){let te=S[H];return te===void 0&&(te=new Vs,S[H]=te),te.getHandSpace()};function W(H){let te=y.indexOf(H.inputSource);if(te===-1)return;let ae=S[te];ae!==void 0&&ae.dispatchEvent({type:H.type,data:H.inputSource})}function O(){i.removeEventListener("select",W),i.removeEventListener("selectstart",W),i.removeEventListener("selectend",W),i.removeEventListener("squeeze",W),i.removeEventListener("squeezestart",W),i.removeEventListener("squeezeend",W),i.removeEventListener("end",O),i.removeEventListener("inputsourceschange",z);for(let H=0;H<S.length;H++){let te=y[H];te!==null&&(y[H]=null,S[H].disconnect(te))}D=null,$=null,e.setRenderTarget(u),m=null,p=null,f=null,i=null,_=null,be.stop(),n.isPresenting=!1,n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){r=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){o=H,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(H){l=H},this.getBaseLayer=function(){return p!==null?p:m},this.getBinding=function(){return f},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(H){if(i=H,i!==null){if(u=e.getRenderTarget(),i.addEventListener("select",W),i.addEventListener("selectstart",W),i.addEventListener("selectend",W),i.addEventListener("squeeze",W),i.addEventListener("squeezestart",W),i.addEventListener("squeezeend",W),i.addEventListener("end",O),i.addEventListener("inputsourceschange",z),d.xrCompatible!==!0&&await t.makeXRCompatible(),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let te={antialias:i.renderState.layers===void 0?d.antialias:!0,alpha:d.alpha,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(i,t,te),i.updateRenderState({baseLayer:m}),_=new Jn(m.framebufferWidth,m.framebufferHeight,{format:bn,type:Ti,encoding:e.outputEncoding,stencilBuffer:d.stencil})}else{let te=null,ae=null,he=null;d.depth&&(he=d.stencil?35056:33190,te=d.stencil?cs:wi,ae=d.stencil?ss:Mi);let G={colorFormat:32856,depthFormat:he,scaleFactor:r};f=new XRWebGLBinding(i,t),p=f.createProjectionLayer(G),i.updateRenderState({layers:[p]}),_=new Jn(p.textureWidth,p.textureHeight,{format:bn,type:Ti,depthTexture:new Na(p.textureWidth,p.textureHeight,ae,void 0,void 0,void 0,void 0,void 0,void 0,te),stencilBuffer:d.stencil,encoding:e.outputEncoding,samples:d.antialias?4:0});let se=e.properties.get(_);se.__ignoreDepthValues=p.ignoreDepthValues}_.isXRRenderTarget=!0,this.setFoveation(h),l=null,a=await i.requestReferenceSpace(o),be.setContext(i),be.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}};function z(H){for(let te=0;te<H.removed.length;te++){let ae=H.removed[te],he=y.indexOf(ae);he>=0&&(y[he]=null,S[he].disconnect(ae))}for(let te=0;te<H.added.length;te++){let ae=H.added[te],he=y.indexOf(ae);if(he===-1){for(let se=0;se<S.length;se++)if(se>=y.length){y.push(ae),he=se;break}else if(y[se]===null){y[se]=ae,he=se;break}if(he===-1)break}let G=S[he];G&&G.connect(ae)}}let Y=new P,K=new P;function ie(H,te,ae){Y.setFromMatrixPosition(te.matrixWorld),K.setFromMatrixPosition(ae.matrixWorld);let he=Y.distanceTo(K),G=te.projectionMatrix.elements,se=ae.projectionMatrix.elements,fe=G[14]/(G[10]-1),I=G[14]/(G[10]+1),U=(G[9]+1)/G[5],ue=(G[9]-1)/G[5],me=(G[8]-1)/G[0],ge=(se[8]+1)/se[0],Te=fe*me,Ve=fe*ge,tt=he/(-me+ge),gt=tt*-me;te.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(gt),H.translateZ(tt),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert();let je=fe+tt,qe=I+tt,xt=Te-gt,vt=Ve+(he-gt),T=U*I/qe*je,v=ue*I/qe*je;H.projectionMatrix.makePerspective(xt,vt,T,v,je,qe)}function q(H,te){te===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices(te.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(i===null)return;E.near=L.near=R.near=H.near,E.far=L.far=R.far=H.far,(D!==E.near||$!==E.far)&&(i.updateRenderState({depthNear:E.near,depthFar:E.far}),D=E.near,$=E.far);let te=H.parent,ae=E.cameras;q(E,te);for(let G=0;G<ae.length;G++)q(ae[G],te);E.matrixWorld.decompose(E.position,E.quaternion,E.scale),H.matrix.copy(E.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale);let he=H.children;for(let G=0,se=he.length;G<se;G++)he[G].updateMatrixWorld(!0);ae.length===2?ie(E,R,L):E.projectionMatrix.copy(R.projectionMatrix)},this.getCamera=function(){return E},this.getFoveation=function(){if(!(p===null&&m===null))return h},this.setFoveation=function(H){h=H,p!==null&&(p.fixedFoveation=H),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=H)},this.getPlanes=function(){return M};let ne=null;function ee(H,te){if(c=te.getViewerPose(l||a),g=te,c!==null){let ae=c.views;m!==null&&(e.setRenderTargetFramebuffer(_,m.framebuffer),e.setRenderTarget(_));let he=!1;ae.length!==E.cameras.length&&(E.cameras.length=0,he=!0);for(let G=0;G<ae.length;G++){let se=ae[G],fe=null;if(m!==null)fe=m.getViewport(se);else{let U=f.getViewSubImage(p,se);fe=U.viewport,G===0&&(e.setRenderTargetTextures(_,U.colorTexture,p.ignoreDepthValues?void 0:U.depthStencilTexture),e.setRenderTarget(_))}let I=x[G];I===void 0&&(I=new Ht,I.layers.enable(G),I.viewport=new ot,x[G]=I),I.matrix.fromArray(se.transform.matrix),I.projectionMatrix.fromArray(se.projectionMatrix),I.viewport.set(fe.x,fe.y,fe.width,fe.height),G===0&&E.matrix.copy(I.matrix),he===!0&&E.cameras.push(I)}}for(let ae=0;ae<S.length;ae++){let he=y[ae],G=S[ae];he!==null&&G!==void 0&&G.update(he,te,l||a)}if(ne&&ne(H,te),te.detectedPlanes){n.dispatchEvent({type:"planesdetected",data:te.detectedPlanes});let ae=null;for(let he of M)te.detectedPlanes.has(he)||(ae===null&&(ae=[]),ae.push(he));if(ae!==null)for(let he of ae)M.delete(he),b.delete(he),n.dispatchEvent({type:"planeremoved",data:he});for(let he of te.detectedPlanes)if(!M.has(he))M.add(he),b.set(he,te.lastChangedTime),n.dispatchEvent({type:"planeadded",data:he});else{let G=b.get(he);he.lastChangedTime>G&&(b.set(he,he.lastChangedTime),n.dispatchEvent({type:"planechanged",data:he}))}}g=null}let be=new sh;be.setAnimationLoop(ee),this.setAnimationLoop=function(H){ne=H},this.dispose=function(){}}};function Eg(s,e){function t(d,u){u.color.getRGB(d.fogColor.value,ih(s)),u.isFog?(d.fogNear.value=u.near,d.fogFar.value=u.far):u.isFogExp2&&(d.fogDensity.value=u.density)}function n(d,u,_,S,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?i(d,u):u.isMeshToonMaterial?(i(d,u),c(d,u)):u.isMeshPhongMaterial?(i(d,u),l(d,u)):u.isMeshStandardMaterial?(i(d,u),f(d,u),u.isMeshPhysicalMaterial&&p(d,u,y)):u.isMeshMatcapMaterial?(i(d,u),m(d,u)):u.isMeshDepthMaterial?i(d,u):u.isMeshDistanceMaterial?(i(d,u),g(d,u)):u.isMeshNormalMaterial?i(d,u):u.isLineBasicMaterial?(r(d,u),u.isLineDashedMaterial&&a(d,u)):u.isPointsMaterial?o(d,u,_,S):u.isSpriteMaterial?h(d,u):u.isShadowMaterial?(d.color.value.copy(u.color),d.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function i(d,u){d.opacity.value=u.opacity,u.color&&d.diffuse.value.copy(u.color),u.emissive&&d.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(d.map.value=u.map),u.alphaMap&&(d.alphaMap.value=u.alphaMap),u.bumpMap&&(d.bumpMap.value=u.bumpMap,d.bumpScale.value=u.bumpScale,u.side===Jt&&(d.bumpScale.value*=-1)),u.displacementMap&&(d.displacementMap.value=u.displacementMap,d.displacementScale.value=u.displacementScale,d.displacementBias.value=u.displacementBias),u.emissiveMap&&(d.emissiveMap.value=u.emissiveMap),u.normalMap&&(d.normalMap.value=u.normalMap,d.normalScale.value.copy(u.normalScale),u.side===Jt&&d.normalScale.value.negate()),u.specularMap&&(d.specularMap.value=u.specularMap),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let _=e.get(u).envMap;if(_&&(d.envMap.value=_,d.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=u.reflectivity,d.ior.value=u.ior,d.refractionRatio.value=u.refractionRatio),u.lightMap){d.lightMap.value=u.lightMap;let M=s.physicallyCorrectLights!==!0?Math.PI:1;d.lightMapIntensity.value=u.lightMapIntensity*M}u.aoMap&&(d.aoMap.value=u.aoMap,d.aoMapIntensity.value=u.aoMapIntensity);let S;u.map?S=u.map:u.specularMap?S=u.specularMap:u.displacementMap?S=u.displacementMap:u.normalMap?S=u.normalMap:u.bumpMap?S=u.bumpMap:u.roughnessMap?S=u.roughnessMap:u.metalnessMap?S=u.metalnessMap:u.alphaMap?S=u.alphaMap:u.emissiveMap?S=u.emissiveMap:u.clearcoatMap?S=u.clearcoatMap:u.clearcoatNormalMap?S=u.clearcoatNormalMap:u.clearcoatRoughnessMap?S=u.clearcoatRoughnessMap:u.iridescenceMap?S=u.iridescenceMap:u.iridescenceThicknessMap?S=u.iridescenceThicknessMap:u.specularIntensityMap?S=u.specularIntensityMap:u.specularColorMap?S=u.specularColorMap:u.transmissionMap?S=u.transmissionMap:u.thicknessMap?S=u.thicknessMap:u.sheenColorMap?S=u.sheenColorMap:u.sheenRoughnessMap&&(S=u.sheenRoughnessMap),S!==void 0&&(S.isWebGLRenderTarget&&(S=S.texture),S.matrixAutoUpdate===!0&&S.updateMatrix(),d.uvTransform.value.copy(S.matrix));let y;u.aoMap?y=u.aoMap:u.lightMap&&(y=u.lightMap),y!==void 0&&(y.isWebGLRenderTarget&&(y=y.texture),y.matrixAutoUpdate===!0&&y.updateMatrix(),d.uv2Transform.value.copy(y.matrix))}function r(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity}function a(d,u){d.dashSize.value=u.dashSize,d.totalSize.value=u.dashSize+u.gapSize,d.scale.value=u.scale}function o(d,u,_,S){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.size.value=u.size*_,d.scale.value=S*.5,u.map&&(d.map.value=u.map),u.alphaMap&&(d.alphaMap.value=u.alphaMap),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let y;u.map?y=u.map:u.alphaMap&&(y=u.alphaMap),y!==void 0&&(y.matrixAutoUpdate===!0&&y.updateMatrix(),d.uvTransform.value.copy(y.matrix))}function h(d,u){d.diffuse.value.copy(u.color),d.opacity.value=u.opacity,d.rotation.value=u.rotation,u.map&&(d.map.value=u.map),u.alphaMap&&(d.alphaMap.value=u.alphaMap),u.alphaTest>0&&(d.alphaTest.value=u.alphaTest);let _;u.map?_=u.map:u.alphaMap&&(_=u.alphaMap),_!==void 0&&(_.matrixAutoUpdate===!0&&_.updateMatrix(),d.uvTransform.value.copy(_.matrix))}function l(d,u){d.specular.value.copy(u.specular),d.shininess.value=Math.max(u.shininess,1e-4)}function c(d,u){u.gradientMap&&(d.gradientMap.value=u.gradientMap)}function f(d,u){d.roughness.value=u.roughness,d.metalness.value=u.metalness,u.roughnessMap&&(d.roughnessMap.value=u.roughnessMap),u.metalnessMap&&(d.metalnessMap.value=u.metalnessMap),e.get(u).envMap&&(d.envMapIntensity.value=u.envMapIntensity)}function p(d,u,_){d.ior.value=u.ior,u.sheen>0&&(d.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),d.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(d.sheenColorMap.value=u.sheenColorMap),u.sheenRoughnessMap&&(d.sheenRoughnessMap.value=u.sheenRoughnessMap)),u.clearcoat>0&&(d.clearcoat.value=u.clearcoat,d.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(d.clearcoatMap.value=u.clearcoatMap),u.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap),u.clearcoatNormalMap&&(d.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),d.clearcoatNormalMap.value=u.clearcoatNormalMap,u.side===Jt&&d.clearcoatNormalScale.value.negate())),u.iridescence>0&&(d.iridescence.value=u.iridescence,d.iridescenceIOR.value=u.iridescenceIOR,d.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(d.iridescenceMap.value=u.iridescenceMap),u.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=u.iridescenceThicknessMap)),u.transmission>0&&(d.transmission.value=u.transmission,d.transmissionSamplerMap.value=_.texture,d.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(d.transmissionMap.value=u.transmissionMap),d.thickness.value=u.thickness,u.thicknessMap&&(d.thicknessMap.value=u.thicknessMap),d.attenuationDistance.value=u.attenuationDistance,d.attenuationColor.value.copy(u.attenuationColor)),d.specularIntensity.value=u.specularIntensity,d.specularColor.value.copy(u.specularColor),u.specularIntensityMap&&(d.specularIntensityMap.value=u.specularIntensityMap),u.specularColorMap&&(d.specularColorMap.value=u.specularColorMap)}function m(d,u){u.matcap&&(d.matcap.value=u.matcap)}function g(d,u){d.referencePosition.value.copy(u.referencePosition),d.nearDistance.value=u.nearDistance,d.farDistance.value=u.farDistance}return{refreshFogUniforms:t,refreshMaterialUniforms:n}}function Tg(s,e,t,n){let i={},r={},a=[],o=t.isWebGL2?s.getParameter(35375):0;function h(S,y){let M=y.program;n.uniformBlockBinding(S,M)}function l(S,y){let M=i[S.id];M===void 0&&(g(S),M=c(S),i[S.id]=M,S.addEventListener("dispose",u));let b=y.program;n.updateUBOMapping(S,b);let R=e.render.frame;r[S.id]!==R&&(p(S),r[S.id]=R)}function c(S){let y=f();S.__bindingPointIndex=y;let M=s.createBuffer(),b=S.__size,R=S.usage;return s.bindBuffer(35345,M),s.bufferData(35345,b,R),s.bindBuffer(35345,null),s.bindBufferBase(35345,y,M),M}function f(){for(let S=0;S<o;S++)if(a.indexOf(S)===-1)return a.push(S),S;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(S){let y=i[S.id],M=S.uniforms,b=S.__cache;s.bindBuffer(35345,y);for(let R=0,L=M.length;R<L;R++){let x=M[R];if(m(x,R,b)===!0){let E=x.__offset,D=Array.isArray(x.value)?x.value:[x.value],$=0;for(let W=0;W<D.length;W++){let O=D[W],z=d(O);typeof O=="number"?(x.__data[0]=O,s.bufferSubData(35345,E+$,x.__data)):O.isMatrix3?(x.__data[0]=O.elements[0],x.__data[1]=O.elements[1],x.__data[2]=O.elements[2],x.__data[3]=O.elements[0],x.__data[4]=O.elements[3],x.__data[5]=O.elements[4],x.__data[6]=O.elements[5],x.__data[7]=O.elements[0],x.__data[8]=O.elements[6],x.__data[9]=O.elements[7],x.__data[10]=O.elements[8],x.__data[11]=O.elements[0]):(O.toArray(x.__data,$),$+=z.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(35345,E,x.__data)}}s.bindBuffer(35345,null)}function m(S,y,M){let b=S.value;if(M[y]===void 0){if(typeof b=="number")M[y]=b;else{let R=Array.isArray(b)?b:[b],L=[];for(let x=0;x<R.length;x++)L.push(R[x].clone());M[y]=L}return!0}else if(typeof b=="number"){if(M[y]!==b)return M[y]=b,!0}else{let R=Array.isArray(M[y])?M[y]:[M[y]],L=Array.isArray(b)?b:[b];for(let x=0;x<R.length;x++){let E=R[x];if(E.equals(L[x])===!1)return E.copy(L[x]),!0}}return!1}function g(S){let y=S.uniforms,M=0,b=16,R=0;for(let L=0,x=y.length;L<x;L++){let E=y[L],D={boundary:0,storage:0},$=Array.isArray(E.value)?E.value:[E.value];for(let W=0,O=$.length;W<O;W++){let z=$[W],Y=d(z);D.boundary+=Y.boundary,D.storage+=Y.storage}if(E.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),E.__offset=M,L>0){R=M%b;let W=b-R;R!==0&&W-D.boundary<0&&(M+=b-R,E.__offset=M)}M+=D.storage}return R=M%b,R>0&&(M+=b-R),S.__size=M,S.__cache={},this}function d(S){let y={boundary:0,storage:0};return typeof S=="number"?(y.boundary=4,y.storage=4):S.isVector2?(y.boundary=8,y.storage=8):S.isVector3||S.isColor?(y.boundary=16,y.storage=12):S.isVector4?(y.boundary=16,y.storage=16):S.isMatrix3?(y.boundary=48,y.storage=48):S.isMatrix4?(y.boundary=64,y.storage=64):S.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",S),y}function u(S){let y=S.target;y.removeEventListener("dispose",u);let M=a.indexOf(y.__bindingPointIndex);a.splice(M,1),s.deleteBuffer(i[y.id]),delete i[y.id],delete r[y.id]}function _(){for(let S in i)s.deleteBuffer(i[S]);a=[],i={},r={}}return{bind:h,update:l,dispose:_}}function Ag(){let s=Vr("canvas");return s.style.display="block",s}function Ka(s={}){this.isWebGLRenderer=!0;let e=s.canvas!==void 0?s.canvas:Ag(),t=s.context!==void 0?s.context:null,n=s.depth!==void 0?s.depth:!0,i=s.stencil!==void 0?s.stencil:!0,r=s.antialias!==void 0?s.antialias:!1,a=s.premultipliedAlpha!==void 0?s.premultipliedAlpha:!0,o=s.preserveDrawingBuffer!==void 0?s.preserveDrawingBuffer:!1,h=s.powerPreference!==void 0?s.powerPreference:"default",l=s.failIfMajorPerformanceCaveat!==void 0?s.failIfMajorPerformanceCaveat:!1,c;t!==null?c=t.getContextAttributes().alpha:c=s.alpha!==void 0?s.alpha:!1;let f=null,p=null,m=[],g=[];this.domElement=e,this.debug={checkShaderErrors:!0},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.outputEncoding=Ai,this.physicallyCorrectLights=!1,this.toneMapping=Xn,this.toneMappingExposure=1;let d=this,u=!1,_=0,S=0,y=null,M=-1,b=null,R=new ot,L=new ot,x=null,E=e.width,D=e.height,$=1,W=null,O=null,z=new ot(0,0,E,D),Y=new ot(0,0,E,D),K=!1,ie=new Ys,q=!1,ne=!1,ee=null,be=new ft,H=new Pe,te=new P,ae={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function he(){return y===null?$:1}let G=t;function se(w,V){for(let J=0;J<w.length;J++){let B=w[J],j=e.getContext(B,V);if(j!==null)return j}return null}try{let w={alpha:!0,depth:n,stencil:i,antialias:r,premultipliedAlpha:a,preserveDrawingBuffer:o,powerPreference:h,failIfMajorPerformanceCaveat:l};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ja}`),e.addEventListener("webglcontextlost",Le,!1),e.addEventListener("webglcontextrestored",Ae,!1),e.addEventListener("webglcontextcreationerror",Je,!1),G===null){let V=["webgl2","webgl","experimental-webgl"];if(d.isWebGL1Renderer===!0&&V.shift(),G=se(V,w),G===null)throw se(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let fe,I,U,ue,me,ge,Te,Ve,tt,gt,je,qe,xt,vt,T,v,X,re,ce,xe,Ne,C,k,_e;function we(){fe=new Zp(G),I=new Vp(G,fe,s),fe.init(I),C=new wg(G,fe,I),U=new Mg(G,fe,I),ue=new jp,me=new cg,ge=new bg(G,fe,U,me,I,C,ue),Te=new Wp(d),Ve=new Yp(d),tt=new rd(G,I),k=new kp(G,fe,tt,I),gt=new Jp(G,tt,ue,k),je=new tm(G,gt,tt,ue),ce=new em(G,I,ge),v=new Gp(me),qe=new lg(d,Te,Ve,fe,I,k,v),xt=new Eg(d,me),vt=new ug,T=new xg(fe,I),re=new Bp(d,Te,Ve,U,je,c,a),X=new vg(d,je,I),_e=new Tg(G,ue,I,U),xe=new Hp(G,fe,ue,I),Ne=new $p(G,fe,ue,I),ue.programs=qe.programs,d.capabilities=I,d.extensions=fe,d.properties=me,d.renderLists=vt,d.shadowMap=X,d.state=U,d.info=ue}we();let ye=new Oa(d,G);this.xr=ye,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let w=fe.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=fe.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(w){w!==void 0&&($=w,this.setSize(E,D,!1))},this.getSize=function(w){return w.set(E,D)},this.setSize=function(w,V,J){if(ye.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}E=w,D=V,e.width=Math.floor(w*$),e.height=Math.floor(V*$),J!==!1&&(e.style.width=w+"px",e.style.height=V+"px"),this.setViewport(0,0,w,V)},this.getDrawingBufferSize=function(w){return w.set(E*$,D*$).floor()},this.setDrawingBufferSize=function(w,V,J){E=w,D=V,$=J,e.width=Math.floor(w*J),e.height=Math.floor(V*J),this.setViewport(0,0,w,V)},this.getCurrentViewport=function(w){return w.copy(R)},this.getViewport=function(w){return w.copy(z)},this.setViewport=function(w,V,J,B){w.isVector4?z.set(w.x,w.y,w.z,w.w):z.set(w,V,J,B),U.viewport(R.copy(z).multiplyScalar($).floor())},this.getScissor=function(w){return w.copy(Y)},this.setScissor=function(w,V,J,B){w.isVector4?Y.set(w.x,w.y,w.z,w.w):Y.set(w,V,J,B),U.scissor(L.copy(Y).multiplyScalar($).floor())},this.getScissorTest=function(){return K},this.setScissorTest=function(w){U.setScissorTest(K=w)},this.setOpaqueSort=function(w){W=w},this.setTransparentSort=function(w){O=w},this.getClearColor=function(w){return w.copy(re.getClearColor())},this.setClearColor=function(){re.setClearColor.apply(re,arguments)},this.getClearAlpha=function(){return re.getClearAlpha()},this.setClearAlpha=function(){re.setClearAlpha.apply(re,arguments)},this.clear=function(w=!0,V=!0,J=!0){let B=0;w&&(B|=16384),V&&(B|=256),J&&(B|=1024),G.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Le,!1),e.removeEventListener("webglcontextrestored",Ae,!1),e.removeEventListener("webglcontextcreationerror",Je,!1),vt.dispose(),T.dispose(),me.dispose(),Te.dispose(),Ve.dispose(),je.dispose(),k.dispose(),_e.dispose(),qe.dispose(),ye.dispose(),ye.removeEventListener("sessionstart",ve),ye.removeEventListener("sessionend",Ce),ee&&(ee.dispose(),ee=null),Ke.stop()};function Le(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),u=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),u=!1;let w=ue.autoReset,V=X.enabled,J=X.autoUpdate,B=X.needsUpdate,j=X.type;we(),ue.autoReset=w,X.enabled=V,X.autoUpdate=J,X.needsUpdate=B,X.type=j}function Je(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Ye(w){let V=w.target;V.removeEventListener("dispose",Ye),it(V)}function it(w){N(w),me.remove(w)}function N(w){let V=me.get(w).programs;V!==void 0&&(V.forEach(function(J){qe.releaseProgram(J)}),w.isShaderMaterial&&qe.releaseShaderCache(w))}this.renderBufferDirect=function(w,V,J,B,j,Re){V===null&&(V=ae);let Oe=j.isMesh&&j.matrixWorld.determinant()<0,Ie=Ms(w,V,J,B,j);U.setMaterial(B,Oe);let ke=J.index,ze=1;B.wireframe===!0&&(ke=gt.getWireframeAttribute(J),ze=2);let Be=J.drawRange,Ue=J.attributes.position,rt=Be.start*ze,Pt=(Be.start+Be.count)*ze;Re!==null&&(rt=Math.max(rt,Re.start*ze),Pt=Math.min(Pt,(Re.start+Re.count)*ze)),ke!==null?(rt=Math.max(rt,0),Pt=Math.min(Pt,ke.count)):Ue!=null&&(rt=Math.max(rt,0),Pt=Math.min(Pt,Ue.count));let bt=Pt-rt;if(bt<0||bt===1/0)return;k.setup(j,B,Ie,J,ke);let at,ct=xe;if(ke!==null&&(at=tt.get(ke),ct=Ne,ct.setIndex(at)),j.isMesh)B.wireframe===!0?(U.setLineWidth(B.wireframeLinewidth*he()),ct.setMode(1)):ct.setMode(4);else if(j.isLine){let Ze=B.linewidth;Ze===void 0&&(Ze=1),U.setLineWidth(Ze*he()),j.isLineSegments?ct.setMode(1):j.isLineLoop?ct.setMode(2):ct.setMode(3)}else j.isPoints?ct.setMode(0):j.isSprite&&ct.setMode(4);if(j.isInstancedMesh)ct.renderInstances(rt,bt,j.count);else if(J.isInstancedBufferGeometry){let Ze=J._maxInstanceCount!==void 0?J._maxInstanceCount:1/0,Qn=Math.min(J.instanceCount,Ze);ct.renderInstances(rt,bt,Qn)}else ct.render(rt,bt)},this.compile=function(w,V){function J(B,j,Re){B.transparent===!0&&B.side===hn&&B.forceSinglePass===!1?(B.side=Jt,B.needsUpdate=!0,Ut(B,j,Re),B.side=wn,B.needsUpdate=!0,Ut(B,j,Re),B.side=hn):Ut(B,j,Re)}p=T.get(w),p.init(),g.push(p),w.traverseVisible(function(B){B.isLight&&B.layers.test(V.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights(d.physicallyCorrectLights),w.traverse(function(B){let j=B.material;if(j)if(Array.isArray(j))for(let Re=0;Re<j.length;Re++){let Oe=j[Re];J(Oe,w,B)}else J(j,w,B)}),g.pop(),p=null};let Z=null;function le(w){Z&&Z(w)}function ve(){Ke.stop()}function Ce(){Ke.start()}let Ke=new sh;Ke.setAnimationLoop(le),typeof self!="undefined"&&Ke.setContext(self),this.setAnimationLoop=function(w){Z=w,ye.setAnimationLoop(w),w===null?Ke.stop():Ke.start()},ye.addEventListener("sessionstart",ve),ye.addEventListener("sessionend",Ce),this.render=function(w,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(u===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),ye.enabled===!0&&ye.isPresenting===!0&&(ye.cameraAutoUpdate===!0&&ye.updateCamera(V),V=ye.getCamera()),w.isScene===!0&&w.onBeforeRender(d,w,V,y),p=T.get(w,g.length),p.init(),g.push(p),be.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),ie.setFromProjectionMatrix(be),ne=this.localClippingEnabled,q=v.init(this.clippingPlanes,ne),f=vt.get(w,m.length),f.init(),m.push(f),_t(w,V,0,d.sortObjects),f.finish(),d.sortObjects===!0&&f.sort(W,O),q===!0&&v.beginShadows();let J=p.state.shadowsArray;if(X.render(J,w,V),q===!0&&v.endShadows(),this.info.autoReset===!0&&this.info.reset(),re.render(f,w),p.setupLights(d.physicallyCorrectLights),V.isArrayCamera){let B=V.cameras;for(let j=0,Re=B.length;j<Re;j++){let Oe=B[j];pt(f,w,Oe,Oe.viewport)}}else pt(f,w,V);y!==null&&(ge.updateMultisampleRenderTarget(y),ge.updateRenderTargetMipmap(y)),w.isScene===!0&&w.onAfterRender(d,w,V),k.resetDefaultState(),M=-1,b=null,g.pop(),g.length>0?p=g[g.length-1]:p=null,m.pop(),m.length>0?f=m[m.length-1]:f=null};function _t(w,V,J,B){if(w.visible===!1)return;if(w.layers.test(V.layers)){if(w.isGroup)J=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(V);else if(w.isLight)p.pushLight(w),w.castShadow&&p.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||ie.intersectsSprite(w)){B&&te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);let Oe=je.update(w),Ie=w.material;Ie.visible&&f.push(w,Oe,Ie,J,te.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(w.isSkinnedMesh&&w.skeleton.frame!==ue.render.frame&&(w.skeleton.update(),w.skeleton.frame=ue.render.frame),!w.frustumCulled||ie.intersectsObject(w))){B&&te.setFromMatrixPosition(w.matrixWorld).applyMatrix4(be);let Oe=je.update(w),Ie=w.material;if(Array.isArray(Ie)){let ke=Oe.groups;for(let ze=0,Be=ke.length;ze<Be;ze++){let Ue=ke[ze],rt=Ie[Ue.materialIndex];rt&&rt.visible&&f.push(w,Oe,rt,J,te.z,Ue)}}else Ie.visible&&f.push(w,Oe,Ie,J,te.z,null)}}let Re=w.children;for(let Oe=0,Ie=Re.length;Oe<Ie;Oe++)_t(Re[Oe],V,J,B)}function pt(w,V,J,B){let j=w.opaque,Re=w.transmissive,Oe=w.transparent;p.setupLightsView(J),q===!0&&v.setGlobalState(d.clippingPlanes,J),Re.length>0&&An(j,V,J),B&&U.viewport(R.copy(B)),j.length>0&&ut(j,V,J),Re.length>0&&ut(Re,V,J),Oe.length>0&&ut(Oe,V,J),U.buffers.depth.setTest(!0),U.buffers.depth.setMask(!0),U.buffers.color.setMask(!0),U.setPolygonOffset(!1)}function An(w,V,J){let B=I.isWebGL2;ee===null&&(ee=new Jn(1,1,{generateMipmaps:!0,type:fe.has("EXT_color_buffer_half_float")?Ws:Ti,minFilter:Gs,samples:B&&r===!0?4:0})),d.getDrawingBufferSize(H),B?ee.setSize(H.x,H.y):ee.setSize(Hr(H.x),Hr(H.y));let j=d.getRenderTarget();d.setRenderTarget(ee),d.clear();let Re=d.toneMapping;d.toneMapping=Xn,ut(w,V,J),d.toneMapping=Re,ge.updateMultisampleRenderTarget(ee),ge.updateRenderTargetMipmap(ee),d.setRenderTarget(j)}function ut(w,V,J){let B=V.isScene===!0?V.overrideMaterial:null;for(let j=0,Re=w.length;j<Re;j++){let Oe=w[j],Ie=Oe.object,ke=Oe.geometry,ze=B===null?Oe.material:B,Be=Oe.group;Ie.layers.test(J.layers)&&mn(Ie,V,J,ke,ze,Be)}}function mn(w,V,J,B,j,Re){w.onBeforeRender(d,V,J,B,j,Re),w.modelViewMatrix.multiplyMatrices(J.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(d,V,J,B,w,Re),j.transparent===!0&&j.side===hn&&j.forceSinglePass===!1?(j.side=Jt,j.needsUpdate=!0,d.renderBufferDirect(J,V,B,j,w,Re),j.side=wn,j.needsUpdate=!0,d.renderBufferDirect(J,V,B,j,w,Re),j.side=hn):d.renderBufferDirect(J,V,B,j,w,Re),w.onAfterRender(d,V,J,B,j,Re)}function Ut(w,V,J){V.isScene!==!0&&(V=ae);let B=me.get(w),j=p.state.lights,Re=p.state.shadowsArray,Oe=j.state.version,Ie=qe.getParameters(w,j.state,Re,V,J),ke=qe.getProgramCacheKey(Ie),ze=B.programs;B.environment=w.isMeshStandardMaterial?V.environment:null,B.fog=V.fog,B.envMap=(w.isMeshStandardMaterial?Ve:Te).get(w.envMap||B.environment),ze===void 0&&(w.addEventListener("dispose",Ye),ze=new Map,B.programs=ze);let Be=ze.get(ke);if(Be!==void 0){if(B.currentProgram===Be&&B.lightsStateVersion===Oe)return di(w,Ie),Be}else Ie.uniforms=qe.getUniforms(w),w.onBuild(J,Ie,d),w.onBeforeCompile(Ie,d),Be=qe.acquireProgram(Ie,ke),ze.set(ke,Be),B.uniforms=Ie.uniforms;let Ue=B.uniforms;(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Ue.clippingPlanes=v.uniform),di(w,Ie),B.needsLights=ws(w),B.lightsStateVersion=Oe,B.needsLights&&(Ue.ambientLightColor.value=j.state.ambient,Ue.lightProbe.value=j.state.probe,Ue.directionalLights.value=j.state.directional,Ue.directionalLightShadows.value=j.state.directionalShadow,Ue.spotLights.value=j.state.spot,Ue.spotLightShadows.value=j.state.spotShadow,Ue.rectAreaLights.value=j.state.rectArea,Ue.ltc_1.value=j.state.rectAreaLTC1,Ue.ltc_2.value=j.state.rectAreaLTC2,Ue.pointLights.value=j.state.point,Ue.pointLightShadows.value=j.state.pointShadow,Ue.hemisphereLights.value=j.state.hemi,Ue.directionalShadowMap.value=j.state.directionalShadowMap,Ue.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Ue.spotShadowMap.value=j.state.spotShadowMap,Ue.spotLightMatrix.value=j.state.spotLightMatrix,Ue.spotLightMap.value=j.state.spotLightMap,Ue.pointShadowMap.value=j.state.pointShadowMap,Ue.pointShadowMatrix.value=j.state.pointShadowMatrix);let rt=Be.getUniforms(),Pt=os.seqWithValue(rt.seq,Ue);return B.currentProgram=Be,B.uniformsList=Pt,Be}function di(w,V){let J=me.get(w);J.outputEncoding=V.outputEncoding,J.instancing=V.instancing,J.skinning=V.skinning,J.morphTargets=V.morphTargets,J.morphNormals=V.morphNormals,J.morphColors=V.morphColors,J.morphTargetsCount=V.morphTargetsCount,J.numClippingPlanes=V.numClippingPlanes,J.numIntersection=V.numClipIntersection,J.vertexAlphas=V.vertexAlphas,J.vertexTangents=V.vertexTangents,J.toneMapping=V.toneMapping}function Ms(w,V,J,B,j){V.isScene!==!0&&(V=ae),ge.resetTextureUnits();let Re=V.fog,Oe=B.isMeshStandardMaterial?V.environment:null,Ie=y===null?d.outputEncoding:y.isXRRenderTarget===!0?y.texture.encoding:Ai,ke=(B.isMeshStandardMaterial?Ve:Te).get(B.envMap||Oe),ze=B.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,Be=!!B.normalMap&&!!J.attributes.tangent,Ue=!!J.morphAttributes.position,rt=!!J.morphAttributes.normal,Pt=!!J.morphAttributes.color,bt=B.toneMapped?d.toneMapping:Xn,at=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ct=at!==void 0?at.length:0,Ze=me.get(B),Qn=p.state.lights;if(q===!0&&(ne===!0||w!==b)){let Lt=w===b&&B.id===M;v.setState(B,w,Lt)}let Qe=!1;B.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==Qn.state.version||Ze.outputEncoding!==Ie||j.isInstancedMesh&&Ze.instancing===!1||!j.isInstancedMesh&&Ze.instancing===!0||j.isSkinnedMesh&&Ze.skinning===!1||!j.isSkinnedMesh&&Ze.skinning===!0||Ze.envMap!==ke||B.fog===!0&&Ze.fog!==Re||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==v.numPlanes||Ze.numIntersection!==v.numIntersection)||Ze.vertexAlphas!==ze||Ze.vertexTangents!==Be||Ze.morphTargets!==Ue||Ze.morphNormals!==rt||Ze.morphColors!==Pt||Ze.toneMapping!==bt||I.isWebGL2===!0&&Ze.morphTargetsCount!==ct)&&(Qe=!0):(Qe=!0,Ze.__version=B.version);let Un=Ze.currentProgram;Qe===!0&&(Un=Ut(B,V,j));let ei=!1,$t=!1,Di=!1,wt=Un.getUniforms(),gn=Ze.uniforms;if(U.useProgram(Un.program)&&(ei=!0,$t=!0,Di=!0),B.id!==M&&(M=B.id,$t=!0),ei||b!==w){if(wt.setValue(G,"projectionMatrix",w.projectionMatrix),I.logarithmicDepthBuffer&&wt.setValue(G,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),b!==w&&(b=w,$t=!0,Di=!0),B.isShaderMaterial||B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshStandardMaterial||B.envMap){let Lt=wt.map.cameraPosition;Lt!==void 0&&Lt.setValue(G,te.setFromMatrixPosition(w.matrixWorld))}(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&wt.setValue(G,"isOrthographic",w.isOrthographicCamera===!0),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial||B.isShadowMaterial||j.isSkinnedMesh)&&wt.setValue(G,"viewMatrix",w.matrixWorldInverse)}if(j.isSkinnedMesh){wt.setOptional(G,j,"bindMatrix"),wt.setOptional(G,j,"bindMatrixInverse");let Lt=j.skeleton;Lt&&(I.floatVertexTextures?(Lt.boneTexture===null&&Lt.computeBoneTexture(),wt.setValue(G,"boneTexture",Lt.boneTexture,ge),wt.setValue(G,"boneTextureSize",Lt.boneTextureSize)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}let fi=J.morphAttributes;if((fi.position!==void 0||fi.normal!==void 0||fi.color!==void 0&&I.isWebGL2===!0)&&ce.update(j,J,B,Un),($t||Ze.receiveShadow!==j.receiveShadow)&&(Ze.receiveShadow=j.receiveShadow,wt.setValue(G,"receiveShadow",j.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(gn.envMap.value=ke,gn.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),$t&&(wt.setValue(G,"toneMappingExposure",d.toneMappingExposure),Ze.needsLights&&bs(gn,Di),Re&&B.fog===!0&&xt.refreshFogUniforms(gn,Re),xt.refreshMaterialUniforms(gn,B,$,D,ee),os.upload(G,Ze.uniformsList,gn,ge)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(os.upload(G,Ze.uniformsList,gn,ge),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&wt.setValue(G,"center",j.center),wt.setValue(G,"modelViewMatrix",j.modelViewMatrix),wt.setValue(G,"normalMatrix",j.normalMatrix),wt.setValue(G,"modelMatrix",j.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let Lt=B.uniformsGroups;for(let Ni=0,bo=Lt.length;Ni<bo;Ni++)if(I.isWebGL2){let pi=Lt[Ni];_e.update(pi,Un),_e.bind(pi,Un)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Un}function bs(w,V){w.ambientLightColor.needsUpdate=V,w.lightProbe.needsUpdate=V,w.directionalLights.needsUpdate=V,w.directionalLightShadows.needsUpdate=V,w.pointLights.needsUpdate=V,w.pointLightShadows.needsUpdate=V,w.spotLights.needsUpdate=V,w.spotLightShadows.needsUpdate=V,w.rectAreaLights.needsUpdate=V,w.hemisphereLights.needsUpdate=V}function ws(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return y},this.setRenderTargetTextures=function(w,V,J){me.get(w.texture).__webglTexture=V,me.get(w.depthTexture).__webglTexture=J;let B=me.get(w);B.__hasExternalTextures=!0,B.__hasExternalTextures&&(B.__autoAllocateDepthBuffer=J===void 0,B.__autoAllocateDepthBuffer||fe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(w,V){let J=me.get(w);J.__webglFramebuffer=V,J.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(w,V=0,J=0){y=w,_=V,S=J;let B=!0,j=null,Re=!1,Oe=!1;if(w){let ke=me.get(w);ke.__useDefaultFramebuffer!==void 0?(U.bindFramebuffer(36160,null),B=!1):ke.__webglFramebuffer===void 0?ge.setupRenderTarget(w):ke.__hasExternalTextures&&ge.rebindTextures(w,me.get(w.texture).__webglTexture,me.get(w.depthTexture).__webglTexture);let ze=w.texture;(ze.isData3DTexture||ze.isDataArrayTexture||ze.isCompressedArrayTexture)&&(Oe=!0);let Be=me.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(j=Be[V],Re=!0):I.isWebGL2&&w.samples>0&&ge.useMultisampledRTT(w)===!1?j=me.get(w).__webglMultisampledFramebuffer:j=Be,R.copy(w.viewport),L.copy(w.scissor),x=w.scissorTest}else R.copy(z).multiplyScalar($).floor(),L.copy(Y).multiplyScalar($).floor(),x=K;if(U.bindFramebuffer(36160,j)&&I.drawBuffers&&B&&U.drawBuffers(w,j),U.viewport(R),U.scissor(L),U.setScissorTest(x),Re){let ke=me.get(w.texture);G.framebufferTexture2D(36160,36064,34069+V,ke.__webglTexture,J)}else if(Oe){let ke=me.get(w.texture),ze=V||0;G.framebufferTextureLayer(36160,36064,ke.__webglTexture,J||0,ze)}M=-1},this.readRenderTargetPixels=function(w,V,J,B,j,Re,Oe){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ie=me.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Oe!==void 0&&(Ie=Ie[Oe]),Ie){U.bindFramebuffer(36160,Ie);try{let ke=w.texture,ze=ke.format,Be=ke.type;if(ze!==bn&&C.convert(ze)!==G.getParameter(35739)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ue=Be===Ws&&(fe.has("EXT_color_buffer_half_float")||I.isWebGL2&&fe.has("EXT_color_buffer_float"));if(Be!==Ti&&C.convert(Be)!==G.getParameter(35738)&&!(Be===bi&&(I.isWebGL2||fe.has("OES_texture_float")||fe.has("WEBGL_color_buffer_float")))&&!Ue){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=w.width-B&&J>=0&&J<=w.height-j&&G.readPixels(V,J,B,j,C.convert(ze),C.convert(Be),Re)}finally{let ke=y!==null?me.get(y).__webglFramebuffer:null;U.bindFramebuffer(36160,ke)}}},this.copyFramebufferToTexture=function(w,V,J=0){let B=Math.pow(2,-J),j=Math.floor(V.image.width*B),Re=Math.floor(V.image.height*B);ge.setTexture2D(V,0),G.copyTexSubImage2D(3553,J,0,0,w.x,w.y,j,Re),U.unbindTexture()},this.copyTextureToTexture=function(w,V,J,B=0){let j=V.image.width,Re=V.image.height,Oe=C.convert(J.format),Ie=C.convert(J.type);ge.setTexture2D(J,0),G.pixelStorei(37440,J.flipY),G.pixelStorei(37441,J.premultiplyAlpha),G.pixelStorei(3317,J.unpackAlignment),V.isDataTexture?G.texSubImage2D(3553,B,w.x,w.y,j,Re,Oe,Ie,V.image.data):V.isCompressedTexture?G.compressedTexSubImage2D(3553,B,w.x,w.y,V.mipmaps[0].width,V.mipmaps[0].height,Oe,V.mipmaps[0].data):G.texSubImage2D(3553,B,w.x,w.y,Oe,Ie,V.image),B===0&&J.generateMipmaps&&G.generateMipmap(3553),U.unbindTexture()},this.copyTextureToTexture3D=function(w,V,J,B,j=0){if(d.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Re=w.max.x-w.min.x+1,Oe=w.max.y-w.min.y+1,Ie=w.max.z-w.min.z+1,ke=C.convert(B.format),ze=C.convert(B.type),Be;if(B.isData3DTexture)ge.setTexture3D(B,0),Be=32879;else if(B.isDataArrayTexture)ge.setTexture2DArray(B,0),Be=35866;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(37440,B.flipY),G.pixelStorei(37441,B.premultiplyAlpha),G.pixelStorei(3317,B.unpackAlignment);let Ue=G.getParameter(3314),rt=G.getParameter(32878),Pt=G.getParameter(3316),bt=G.getParameter(3315),at=G.getParameter(32877),ct=J.isCompressedTexture?J.mipmaps[0]:J.image;G.pixelStorei(3314,ct.width),G.pixelStorei(32878,ct.height),G.pixelStorei(3316,w.min.x),G.pixelStorei(3315,w.min.y),G.pixelStorei(32877,w.min.z),J.isDataTexture||J.isData3DTexture?G.texSubImage3D(Be,j,V.x,V.y,V.z,Re,Oe,Ie,ke,ze,ct.data):J.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),G.compressedTexSubImage3D(Be,j,V.x,V.y,V.z,Re,Oe,Ie,ke,ct.data)):G.texSubImage3D(Be,j,V.x,V.y,V.z,Re,Oe,Ie,ke,ze,ct),G.pixelStorei(3314,Ue),G.pixelStorei(32878,rt),G.pixelStorei(3316,Pt),G.pixelStorei(3315,bt),G.pixelStorei(32877,at),j===0&&B.generateMipmaps&&G.generateMipmap(Be),U.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?ge.setTextureCube(w,0):w.isData3DTexture?ge.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?ge.setTexture2DArray(w,0):ge.setTexture2D(w,0),U.unbindTexture()},this.resetState=function(){_=0,S=0,y=null,U.reset(),k.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}var Fa=class extends Ka{};Fa.prototype.isWebGL1Renderer=!0;var Ci=class extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}get autoUpdate(){return console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate}set autoUpdate(e){console.warn("THREE.Scene: autoUpdate was renamed to matrixWorldAutoUpdate in r144."),this.matrixWorldAutoUpdate=e}},jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ya,this.updateRange={offset:0,count:-1},this.version=0,this.uuid=Yn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Wt=new P,pn=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}setX(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=ht(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=qn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=qn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=qn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=qn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=ht(t,this.array),n=ht(n,this.array),i=ht(i,this.array),r=ht(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new Dt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Js=class extends Pn{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ji,Os=new P,Ki=new P,Qi=new P,es=new Pe,Fs=new Pe,ch=new ft,Sr=new P,zs=new P,Er=new P,Pc=new Pe,ra=new Pe,Lc=new Pe,Kr=class extends At{constructor(e){if(super(),this.isSprite=!0,this.type="Sprite",ji===void 0){ji=new Xe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new jr(t,5);ji.setIndex([0,1,2,0,2,3]),ji.setAttribute("position",new pn(n,3,0,!1)),ji.setAttribute("uv",new pn(n,2,3,!1))}this.geometry=ji,this.material=e!==void 0?e:new Js,this.center=new Pe(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ki.setFromMatrixScale(this.matrixWorld),ch.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Qi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ki.multiplyScalar(-Qi.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;Tr(Sr.set(-.5,-.5,0),Qi,a,Ki,i,r),Tr(zs.set(.5,-.5,0),Qi,a,Ki,i,r),Tr(Er.set(.5,.5,0),Qi,a,Ki,i,r),Pc.set(0,0),ra.set(1,0),Lc.set(1,1);let o=e.ray.intersectTriangle(Sr,zs,Er,!1,Os);if(o===null&&(Tr(zs.set(-.5,.5,0),Qi,a,Ki,i,r),ra.set(0,1),o=e.ray.intersectTriangle(Sr,Er,zs,!1,Os),o===null))return;let h=e.ray.origin.distanceTo(Os);h<e.near||h>e.far||t.push({distance:h,point:Os.clone(),uv:Ei.getUV(Os,Sr,zs,Er,Pc,ra,Lc,new Pe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Tr(s,e,t,n,i,r){es.subVectors(s,t).addScalar(.5).multiply(n),i!==void 0?(Fs.x=r*es.x-i*es.y,Fs.y=i*es.x+r*es.y):Fs.copy(es),s.copy(e),s.x+=Fs.x,s.y+=Fs.y,s.applyMatrix4(ch)}var Ln=class extends Pn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ic=new P,Dc=new P,Nc=new ft,oa=new hs,Ar=new En,Nt=class extends At{constructor(e=new Xe,t=new Ln){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Ic.fromBufferAttribute(t,i-1),Dc.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Ic.distanceTo(Dc);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ar.copy(n.boundingSphere),Ar.applyMatrix4(i),Ar.radius+=r,e.ray.intersectsSphere(Ar)===!1)return;Nc.copy(i).invert(),oa.copy(e.ray).applyMatrix4(Nc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=new P,c=new P,f=new P,p=new P,m=this.isLineSegments?2:1,g=n.index,u=n.attributes.position;if(g!==null){let _=Math.max(0,a.start),S=Math.min(g.count,a.start+a.count);for(let y=_,M=S-1;y<M;y+=m){let b=g.getX(y),R=g.getX(y+1);if(l.fromBufferAttribute(u,b),c.fromBufferAttribute(u,R),oa.distanceSqToSegment(l,c,p,f)>h)continue;p.applyMatrix4(this.matrixWorld);let x=e.ray.origin.distanceTo(p);x<e.near||x>e.far||t.push({distance:x,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}else{let _=Math.max(0,a.start),S=Math.min(u.count,a.start+a.count);for(let y=_,M=S-1;y<M;y+=m){if(l.fromBufferAttribute(u,y),c.fromBufferAttribute(u,y+1),oa.distanceSqToSegment(l,c,p,f)>h)continue;p.applyMatrix4(this.matrixWorld);let R=e.ray.origin.distanceTo(p);R<e.near||R>e.far||t.push({distance:R,point:f.clone().applyMatrix4(this.matrixWorld),index:y,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}},Oc=new P,Fc=new P,In=class extends Nt{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Oc.fromBufferAttribute(t,i),Fc.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Oc.distanceTo(Fc);e.setAttribute("lineDistance",new st(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ps=class extends Pn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},zc=new ft,za=new hs,Cr=new En,Rr=new P,$s=class extends At{constructor(e=new Xe,t=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Cr.copy(n.boundingSphere),Cr.applyMatrix4(i),Cr.radius+=r,e.ray.intersectsSphere(Cr)===!1)return;zc.copy(i).invert(),za.copy(e.ray).applyMatrix4(zc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),h=o*o,l=n.index,f=n.attributes.position;if(l!==null){let p=Math.max(0,a.start),m=Math.min(l.count,a.start+a.count);for(let g=p,d=m;g<d;g++){let u=l.getX(g);Rr.fromBufferAttribute(f,u),Uc(Rr,u,h,i,e,t,this)}}else{let p=Math.max(0,a.start),m=Math.min(f.count,a.start+a.count);for(let g=p,d=m;g<d;g++)Rr.fromBufferAttribute(f,g),Uc(Rr,g,h,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Uc(s,e,t,n,i,r,a){let o=za.distanceSqToPoint(s);if(o<t){let h=new P;za.closestPointToPoint(s,h),h.applyMatrix4(n);let l=i.ray.origin.distanceTo(h);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:h,index:e,face:null,object:a})}}var ms=class extends un{constructor(e,t,n,i,r,a,o,h,l){super(e,t,n,i,r,a,o,h,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Qr=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,a;t?a=t:a=e*n[r-1];let o=0,h=r-1,l;for(;o<=h;)if(i=Math.floor(o+(h-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)h=i-1;else{h=i;break}if(i=h,n[i]===a)return i/(r-1);let c=n[i],p=n[i+1]-c,m=(a-c)/p;return(i+m)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),h=t||(a.isVector2?new Pe:new P);return h.copy(o).sub(a).normalize(),h}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new P,i=[],r=[],a=[],o=new P,h=new ft;for(let m=0;m<=e;m++){let g=m/e;i[m]=this.getTangentAt(g,new P)}r[0]=new P,a[0]=new P;let l=Number.MAX_VALUE,c=Math.abs(i[0].x),f=Math.abs(i[0].y),p=Math.abs(i[0].z);c<=l&&(l=c,n.set(1,0,0)),f<=l&&(l=f,n.set(0,1,0)),p<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let m=1;m<=e;m++){if(r[m]=r[m-1].clone(),a[m]=a[m-1].clone(),o.crossVectors(i[m-1],i[m]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(Tt(i[m-1].dot(i[m]),-1,1));r[m].applyMatrix4(h.makeRotationAxis(o,g))}a[m].crossVectors(i[m],r[m])}if(t===!0){let m=Math.acos(Tt(r[0].dot(r[e]),-1,1));m/=e,i[0].dot(o.crossVectors(r[0],r[e]))>0&&(m=-m);for(let g=1;g<=e;g++)r[g].applyMatrix4(h.makeRotationAxis(i[g],m*g)),a[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.5,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}};function Qa(){let s=0,e=0,t=0,n=0;function i(r,a,o,h){s=r,e=o,t=-3*r+3*a-2*o-h,n=2*r-2*a+o+h}return{initCatmullRom:function(r,a,o,h,l){i(a,o,l*(o-r),l*(h-a))},initNonuniformCatmullRom:function(r,a,o,h,l,c,f){let p=(a-r)/l-(o-r)/(l+c)+(o-a)/c,m=(o-a)/c-(h-a)/(c+f)+(h-o)/f;p*=c,m*=c,i(a,o,p,m)},calc:function(r){let a=r*r,o=a*r;return s+e*r+t*a+n*o}}}var Pr=new P,aa=new Qa,la=new Qa,ca=new Qa,eo=class extends Qr{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new P){let n=t,i=this.points,r=i.length,a=(r-(this.closed?0:1))*e,o=Math.floor(a),h=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:h===0&&o===r-1&&(o=r-2,h=1);let l,c;this.closed||o>0?l=i[(o-1)%r]:(Pr.subVectors(i[0],i[1]).add(i[0]),l=Pr);let f=i[o%r],p=i[(o+1)%r];if(this.closed||o+2<r?c=i[(o+2)%r]:(Pr.subVectors(i[r-1],i[r-2]).add(i[r-1]),c=Pr),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,g=Math.pow(l.distanceToSquared(f),m),d=Math.pow(f.distanceToSquared(p),m),u=Math.pow(p.distanceToSquared(c),m);d<1e-4&&(d=1),g<1e-4&&(g=d),u<1e-4&&(u=d),aa.initNonuniformCatmullRom(l.x,f.x,p.x,c.x,g,d,u),la.initNonuniformCatmullRom(l.y,f.y,p.y,c.y,g,d,u),ca.initNonuniformCatmullRom(l.z,f.z,p.z,c.z,g,d,u)}else this.curveType==="catmullrom"&&(aa.initCatmullRom(l.x,f.x,p.x,c.x,this.tension),la.initCatmullRom(l.y,f.y,p.y,c.y,this.tension),ca.initCatmullRom(l.z,f.z,p.z,c.z,this.tension));return n.set(aa.calc(h),la.calc(h),ca.calc(h)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new P().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bc(s,e,t,n,i){let r=(n-e)*.5,a=(i-t)*.5,o=s*s,h=s*o;return(2*t-2*n+r+a)*h+(-3*t+3*n-2*r-a)*o+r*s+t}var to=class extends Qr{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Pe){let n=t,i=this.points,r=(i.length-1)*e,a=Math.floor(r),o=r-a,h=i[a===0?a:a-1],l=i[a],c=i[a>i.length-2?i.length-1:a+1],f=i[a>i.length-3?i.length-1:a+2];return n.set(Bc(o,h.x,l.x,c.x,f.x),Bc(o,h.y,l.y,c.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new Pe().fromArray(i))}return this}};var js=class s extends Xe{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],a=[],o=[],h=[],l=new P,c=new Pe;a.push(0,0,0),o.push(0,0,1),h.push(.5,.5);for(let f=0,p=3;f<=t;f++,p+=3){let m=n+f/t*i;l.x=e*Math.cos(m),l.y=e*Math.sin(m),a.push(l.x,l.y,l.z),o.push(0,0,1),c.x=(a[p]/e+1)/2,c.y=(a[p+1]/e+1)/2,h.push(c.x,c.y)}for(let f=1;f<=t;f++)r.push(f,f+1,0);this.setIndex(r),this.setAttribute("position",new st(a,3)),this.setAttribute("normal",new st(o,3)),this.setAttribute("uv",new st(h,2))}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},on=class s extends Xe{constructor(e=1,t=1,n=1,i=32,r=1,a=!1,o=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:h};let l=this;i=Math.floor(i),r=Math.floor(r);let c=[],f=[],p=[],m=[],g=0,d=[],u=n/2,_=0;S(),a===!1&&(e>0&&y(!0),t>0&&y(!1)),this.setIndex(c),this.setAttribute("position",new st(f,3)),this.setAttribute("normal",new st(p,3)),this.setAttribute("uv",new st(m,2));function S(){let M=new P,b=new P,R=0,L=(t-e)/n;for(let x=0;x<=r;x++){let E=[],D=x/r,$=D*(t-e)+e;for(let W=0;W<=i;W++){let O=W/i,z=O*h+o,Y=Math.sin(z),K=Math.cos(z);b.x=$*Y,b.y=-D*n+u,b.z=$*K,f.push(b.x,b.y,b.z),M.set(Y,L,K).normalize(),p.push(M.x,M.y,M.z),m.push(O,1-D),E.push(g++)}d.push(E)}for(let x=0;x<i;x++)for(let E=0;E<r;E++){let D=d[E][x],$=d[E+1][x],W=d[E+1][x+1],O=d[E][x+1];c.push(D,$,O),c.push($,W,O),R+=6}l.addGroup(_,R,0),_+=R}function y(M){let b=g,R=new Pe,L=new P,x=0,E=M===!0?e:t,D=M===!0?1:-1;for(let W=1;W<=i;W++)f.push(0,u*D,0),p.push(0,D,0),m.push(.5,.5),g++;let $=g;for(let W=0;W<=i;W++){let z=W/i*h+o,Y=Math.cos(z),K=Math.sin(z);L.x=E*K,L.y=u*D,L.z=E*Y,f.push(L.x,L.y,L.z),p.push(0,D,0),R.x=Y*.5+.5,R.y=K*.5*D+.5,m.push(R.x,R.y),g++}for(let W=0;W<i;W++){let O=b+W,z=$+W;M===!0?c.push(z,z+1,O):c.push(z+1,z,O),x+=3}l.addGroup(_,x,M===!0?1:2),_+=x}}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Lr=new P,Ir=new P,ha=new P,Dr=new Ei,Ks=class extends Xe{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let i=Math.pow(10,4),r=Math.cos(rs*t),a=e.getIndex(),o=e.getAttribute("position"),h=a?a.count:o.count,l=[0,0,0],c=["a","b","c"],f=new Array(3),p={},m=[];for(let g=0;g<h;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);let{a:d,b:u,c:_}=Dr;if(d.fromBufferAttribute(o,l[0]),u.fromBufferAttribute(o,l[1]),_.fromBufferAttribute(o,l[2]),Dr.getNormal(ha),f[0]=`${Math.round(d.x*i)},${Math.round(d.y*i)},${Math.round(d.z*i)}`,f[1]=`${Math.round(u.x*i)},${Math.round(u.y*i)},${Math.round(u.z*i)}`,f[2]=`${Math.round(_.x*i)},${Math.round(_.y*i)},${Math.round(_.z*i)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let S=0;S<3;S++){let y=(S+1)%3,M=f[S],b=f[y],R=Dr[c[S]],L=Dr[c[y]],x=`${M}_${b}`,E=`${b}_${M}`;E in p&&p[E]?(ha.dot(p[E].normal)<=r&&(m.push(R.x,R.y,R.z),m.push(L.x,L.y,L.z)),p[E]=null):x in p||(p[x]={index0:l[S],index1:l[y],normal:ha.clone()})}}for(let g in p)if(p[g]){let{index0:d,index1:u}=p[g];Lr.fromBufferAttribute(o,d),Ir.fromBufferAttribute(o,u),m.push(Lr.x,Lr.y,Lr.z),m.push(Ir.x,Ir.y,Ir.z)}this.setAttribute("position",new st(m,3))}}};var hi=class s extends Xe{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],h=[],l=[],c=new P,f=new P,p=new P;for(let m=0;m<=n;m++)for(let g=0;g<=i;g++){let d=g/i*r,u=m/n*Math.PI*2;f.x=(e+t*Math.cos(u))*Math.cos(d),f.y=(e+t*Math.cos(u))*Math.sin(d),f.z=t*Math.sin(u),o.push(f.x,f.y,f.z),c.x=e*Math.cos(d),c.y=e*Math.sin(d),p.subVectors(f,c).normalize(),h.push(p.x,p.y,p.z),l.push(g/i),l.push(m/n)}for(let m=1;m<=n;m++)for(let g=1;g<=i;g++){let d=(i+1)*m+g-1,u=(i+1)*(m-1)+g-1,_=(i+1)*(m-1)+g,S=(i+1)*m+g;a.push(d,u,S),a.push(u,_,S)}this.setIndex(a),this.setAttribute("position",new st(o,3)),this.setAttribute("normal",new st(h,3)),this.setAttribute("uv",new st(l,2))}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var no=class extends Xe{constructor(e=null){if(super(),this.type="WireframeGeometry",this.parameters={geometry:e},e!==null){let t=[],n=new Set,i=new P,r=new P;if(e.index!==null){let a=e.attributes.position,o=e.index,h=e.groups;h.length===0&&(h=[{start:0,count:o.count,materialIndex:0}]);for(let l=0,c=h.length;l<c;++l){let f=h[l],p=f.start,m=f.count;for(let g=p,d=p+m;g<d;g+=3)for(let u=0;u<3;u++){let _=o.getX(g+u),S=o.getX(g+(u+1)%3);i.fromBufferAttribute(a,_),r.fromBufferAttribute(a,S),kc(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}}else{let a=e.attributes.position;for(let o=0,h=a.count/3;o<h;o++)for(let l=0;l<3;l++){let c=3*o+l,f=3*o+(l+1)%3;i.fromBufferAttribute(a,c),r.fromBufferAttribute(a,f),kc(i,r,n)===!0&&(t.push(i.x,i.y,i.z),t.push(r.x,r.y,r.z))}}this.setAttribute("position",new st(t,3))}}};function kc(s,e,t){let n=`${s.x},${s.y},${s.z}-${e.x},${e.y},${e.z}`,i=`${e.x},${e.y},${e.z}-${s.x},${s.y},${s.z}`;return t.has(n)===!0||t.has(i)===!0?!1:(t.add(n),t.add(i),!0)}var Kt=class extends Pn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Qc,this.normalScale=new Pe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Qs=class extends Kt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Pe(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Tt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._sheen=0,this._clearcoat=0,this._iridescence=0,this._transmission=0,this.setValues(e)}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function li(s,e,t){return hh(s)?new s.constructor(s.subarray(e,t!==void 0?t:s.length)):s.slice(e,t)}function Nr(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function hh(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var gs=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let a;t:{i:if(!(e<i)){for(let o=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=t[++n],e<i)break e}a=t.length;break t}if(!(e>=r)){let o=t[1];e<o&&(n=2,r=o);for(let h=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===h)break;if(i=r,r=t[--n-1],e>=r)break e}a=n,n=0;break t}break n}for(;n<a;){let o=n+a>>>1;e<t[o]?a=o:n=o+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let a=0;a!==i;++a)t[a]=n[r+a];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ua=class extends gs{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zl,endingEnd:Zl}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,a=e+1,o=i[r],h=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Jl:r=e,o=2*t-n;break;case $l:r=i.length-2,o=t+i[r]-i[r+1];break;default:r=e,o=n}if(h===void 0)switch(this.getSettings_().endingEnd){case Jl:a=e,h=2*n-t;break;case $l:a=1,h=n+i[1]-i[0];break;default:a=e-1,h=t}let l=(n-t)*.5,c=this.valueSize;this._weightPrev=l/(t-o),this._weightNext=l/(h-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,m=this._weightNext,g=(n-t)/(i-t),d=g*g,u=d*g,_=-p*u+2*p*d-p*g,S=(1+p)*u+(-1.5-2*p)*d+(-.5+p)*g+1,y=(-1-m)*u+(1.5+m)*d+.5*g,M=m*u-m*d;for(let b=0;b!==o;++b)r[b]=_*a[c+b]+S*a[l+b]+y*a[h+b]+M*a[f+b];return r}},Ba=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=e*o,l=h-o,c=(n-t)/(i-t),f=1-c;for(let p=0;p!==o;++p)r[p]=a[l+p]*f+a[h+p]*c;return r}},ka=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Tn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Nr(t,this.TimeBufferType),this.values=Nr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Nr(e.times,Array),values:Nr(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ka(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Ba(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ua(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ur:t=this.InterpolantFactoryMethodDiscrete;break;case Br:t=this.InterpolantFactoryMethodLinear;break;case No:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ur;case this.InterpolantFactoryMethodLinear:return Br;case this.InterpolantFactoryMethodSmooth:return No}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<e;)++r;for(;a!==-1&&n[a]>t;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=li(n,r,a),this.values=li(this.values,r*o,a*o)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let a=null;for(let o=0;o!==r;o++){let h=n[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),e=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),e=!1;break}a=h}if(i!==void 0&&hh(i))for(let o=0,h=i.length;o!==h;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),e=!1;break}}return e}optimize(){let e=li(this.times),t=li(this.values),n=this.getValueSize(),i=this.getInterpolation()===No,r=e.length-1,a=1;for(let o=1;o<r;++o){let h=!1,l=e[o],c=e[o+1];if(l!==c&&(o!==1||l!==e[0]))if(i)h=!0;else{let f=o*n,p=f-n,m=f+n;for(let g=0;g!==n;++g){let d=t[f+g];if(d!==t[p+g]||d!==t[m+g]){h=!0;break}}}if(h){if(o!==a){e[a]=e[o];let f=o*n,p=a*n;for(let m=0;m!==n;++m)t[p+m]=t[f+m]}++a}}if(r>0){e[a]=e[r];for(let o=r*n,h=a*n,l=0;l!==n;++l)t[h+l]=t[o+l];++a}return a!==e.length?(this.times=li(e,0,a),this.values=li(t,0,a*n)):(this.times=e,this.values=t),this}clone(){let e=li(this.times,0),t=li(this.values,0),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Tn.prototype.TimeBufferType=Float32Array;Tn.prototype.ValueBufferType=Float32Array;Tn.prototype.DefaultInterpolation=Br;var Ri=class extends Tn{};Ri.prototype.ValueTypeName="bool";Ri.prototype.ValueBufferType=Array;Ri.prototype.DefaultInterpolation=Ur;Ri.prototype.InterpolantFactoryMethodLinear=void 0;Ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Ha=class extends Tn{};Ha.prototype.ValueTypeName="color";var Va=class extends Tn{};Va.prototype.ValueTypeName="number";var Ga=class extends gs{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(n-t)/(i-t),l=e*o;for(let c=l+o;l!==c;l+=4)Sn.slerpFlat(r,0,a,l-o,a,l,h);return r}},er=class extends Tn{InterpolantFactoryMethodLinear(e){return new Ga(this.times,this.values,this.getValueSize(),e)}};er.prototype.ValueTypeName="quaternion";er.prototype.DefaultInterpolation=Br;er.prototype.InterpolantFactoryMethodSmooth=void 0;var Pi=class extends Tn{};Pi.prototype.ValueTypeName="string";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=Ur;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var Wa=class extends Tn{};Wa.prototype.ValueTypeName="vector";var tr=class extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},io=class extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},ua=new ft,Hc=new P,Vc=new P,so=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Pe(512,512),this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new Pe(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Hc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Hc),Vc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Vc),t.updateMatrixWorld(),ua.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ua),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ua)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Gc=new ft,Us=new P,da=new P,qa=class extends so{constructor(){super(new Ht(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Pe(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Us.setFromMatrixPosition(e.matrixWorld),n.position.copy(Us),da.copy(n.position),da.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(da),n.updateMatrixWorld(),i.makeTranslation(-Us.x,-Us.y,-Us.z),Gc.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gc)}},ro=class extends tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new qa}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Xa=class extends so{constructor(){super(new ds(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},nr=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.target=new At,this.shadow=new Xa}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var oo=class extends Xe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var el="\\[\\]\\.:\\/",Cg=new RegExp("["+el+"]","g"),tl="[^"+el+"]",Rg="[^"+el.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",tl),Lg=/(WCOD+)?/.source.replace("WCOD",Rg),Ig=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",tl),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",tl),Ng=new RegExp("^"+Pg+Lg+Ig+Dg+"$"),Og=["material","materials","bones","map"],Ya=class{constructor(e,t,n){let i=n||mt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},mt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName)||e,this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Cg,"")}static parseTrackName(e){let t=Ng.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Og.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===t||o.uuid===t)return o;let h=n(o.children);if(h)return h}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName)||this.rootNode,this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.error("THREE.PropertyBinding: Trying to update node for track: "+this.path+" but it wasn't found.");return}if(n){let l=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let c=0;c<e.length;c++)if(e[c].name===l){l=c;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(l!==void 0){if(e[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[l]}}let a=e[i];if(a===void 0){let l=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",e);return}let o=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};mt.Composite=Ya;mt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};mt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};mt.prototype.GetterByBindingType=[mt.prototype._getValue_direct,mt.prototype._getValue_array,mt.prototype._getValue_arrayElement,mt.prototype._getValue_toArray];mt.prototype.SetterByBindingTypeAndVersioning=[[mt.prototype._setValue_direct,mt.prototype._setValue_direct_setNeedsUpdate,mt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_array,mt.prototype._setValue_array_setNeedsUpdate,mt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_arrayElement,mt.prototype._setValue_arrayElement_setNeedsUpdate,mt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[mt.prototype._setValue_fromArray,mt.prototype._setValue_fromArray_setNeedsUpdate,mt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var qg=new Float32Array(1);var Li=class extends jr{constructor(e,t,n=1){super(e,t),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}clone(e){let t=super.clone(e);return t.meshPerAttribute=this.meshPerAttribute,t}toJSON(e){let t=super.toJSON(e);return t.isInstancedInterleavedBuffer=!0,t.meshPerAttribute=this.meshPerAttribute,t}};var ao=class{constructor(e,t,n=0,i=1/0){this.ray=new hs(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Xs,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Za(e,this,n,t),n.sort(Wc),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Za(e[i],this,n,t);return n.sort(Wc),n}};function Wc(s,e){return s.distance-e.distance}function Za(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,a=i.length;r<a;r++)Za(i[r],e,t,!0)}}var ir=class{constructor(e=1,t=0,n=0){return this.radius=e,this.phi=t,this.theta=n,this}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(Tt(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var qc=new P,Or=new P,lo=class{constructor(e=new P,t=new P){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){qc.subVectors(e,this.start),Or.subVectors(this.end,this.start);let n=Or.dot(Or),r=Or.dot(qc)/n;return t&&(r=Tt(r,0,1)),r}closestPointToPoint(e,t,n){let i=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(i).add(this.start)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Xc=new P,Fr,fa,co=class extends At{constructor(e=new P(0,0,1),t=new P(0,0,0),n=1,i=16776960,r=n*.2,a=r*.2){super(),this.type="ArrowHelper",Fr===void 0&&(Fr=new Xe,Fr.setAttribute("position",new st([0,0,0,0,1,0],3)),fa=new on(0,.5,1,5,1),fa.translate(0,-.5,0)),this.position.copy(t),this.line=new Nt(Fr,new Ln({color:i,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new De(fa,new fn({color:i,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(n,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{Xc.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(Xc,t)}}setLength(e,t=e*.2,n=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(n,t,n),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ja}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ja);var uh={type:"change"},nl={type:"start"},dh={type:"end"},po=class extends Rn{constructor(e,t){super(),this.object=e,this.domElement=t,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new P,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:$n.ROTATE,MIDDLE:$n.DOLLY,RIGHT:$n.PAN},this.touches={ONE:Dn.ROTATE,TWO:Dn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return o.phi},this.getAzimuthalAngle=function(){return o.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(C){C.addEventListener("keydown",vt),this._domElementKeyEvents=C},this.saveState=function(){n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=function(){n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(uh),n.update(),r=i.NONE},this.update=function(){let C=new P,k=new Sn().setFromUnitVectors(e.up,new P(0,1,0)),_e=k.clone().invert(),we=new P,ye=new Sn,Le=2*Math.PI;return function(){let Je=n.object.position;C.copy(Je).sub(n.target),C.applyQuaternion(k),o.setFromVector3(C),n.autoRotate&&r===i.NONE&&E(L()),n.enableDamping?(o.theta+=h.theta*n.dampingFactor,o.phi+=h.phi*n.dampingFactor):(o.theta+=h.theta,o.phi+=h.phi);let Ye=n.minAzimuthAngle,it=n.maxAzimuthAngle;return isFinite(Ye)&&isFinite(it)&&(Ye<-Math.PI?Ye+=Le:Ye>Math.PI&&(Ye-=Le),it<-Math.PI?it+=Le:it>Math.PI&&(it-=Le),Ye<=it?o.theta=Math.max(Ye,Math.min(it,o.theta)):o.theta=o.theta>(Ye+it)/2?Math.max(Ye,o.theta):Math.min(it,o.theta)),o.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,o.phi)),o.makeSafe(),o.radius*=l,o.radius=Math.max(n.minDistance,Math.min(n.maxDistance,o.radius)),n.enableDamping===!0?n.target.addScaledVector(c,n.dampingFactor):n.target.add(c),C.setFromSpherical(o),C.applyQuaternion(_e),Je.copy(n.target).add(C),n.object.lookAt(n.target),n.enableDamping===!0?(h.theta*=1-n.dampingFactor,h.phi*=1-n.dampingFactor,c.multiplyScalar(1-n.dampingFactor)):(h.set(0,0,0),c.set(0,0,0)),l=1,f||we.distanceToSquared(n.object.position)>a||8*(1-ye.dot(n.object.quaternion))>a?(n.dispatchEvent(uh),we.copy(n.object.position),ye.copy(n.object.quaternion),f=!1,!0):!1}}(),this.dispose=function(){n.domElement.removeEventListener("contextmenu",X),n.domElement.removeEventListener("pointerdown",Te),n.domElement.removeEventListener("pointercancel",gt),n.domElement.removeEventListener("wheel",xt),n.domElement.removeEventListener("pointermove",Ve),n.domElement.removeEventListener("pointerup",tt),n._domElementKeyEvents!==null&&n._domElementKeyEvents.removeEventListener("keydown",vt)};let n=this,i={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},r=i.NONE,a=1e-6,o=new ir,h=new ir,l=1,c=new P,f=!1,p=new Pe,m=new Pe,g=new Pe,d=new Pe,u=new Pe,_=new Pe,S=new Pe,y=new Pe,M=new Pe,b=[],R={};function L(){return 2*Math.PI/60/60*n.autoRotateSpeed}function x(){return Math.pow(.95,n.zoomSpeed)}function E(C){h.theta-=C}function D(C){h.phi-=C}let $=function(){let C=new P;return function(_e,we){C.setFromMatrixColumn(we,0),C.multiplyScalar(-_e),c.add(C)}}(),W=function(){let C=new P;return function(_e,we){n.screenSpacePanning===!0?C.setFromMatrixColumn(we,1):(C.setFromMatrixColumn(we,0),C.crossVectors(n.object.up,C)),C.multiplyScalar(_e),c.add(C)}}(),O=function(){let C=new P;return function(_e,we){let ye=n.domElement;if(n.object.isPerspectiveCamera){let Le=n.object.position;C.copy(Le).sub(n.target);let Ae=C.length();Ae*=Math.tan(n.object.fov/2*Math.PI/180),$(2*_e*Ae/ye.clientHeight,n.object.matrix),W(2*we*Ae/ye.clientHeight,n.object.matrix)}else n.object.isOrthographicCamera?($(_e*(n.object.right-n.object.left)/n.object.zoom/ye.clientWidth,n.object.matrix),W(we*(n.object.top-n.object.bottom)/n.object.zoom/ye.clientHeight,n.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),n.enablePan=!1)}}();function z(C){n.object.isPerspectiveCamera?l/=C:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom*C)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function Y(C){n.object.isPerspectiveCamera?l*=C:n.object.isOrthographicCamera?(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/C)),n.object.updateProjectionMatrix(),f=!0):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),n.enableZoom=!1)}function K(C){p.set(C.clientX,C.clientY)}function ie(C){S.set(C.clientX,C.clientY)}function q(C){d.set(C.clientX,C.clientY)}function ne(C){m.set(C.clientX,C.clientY),g.subVectors(m,p).multiplyScalar(n.rotateSpeed);let k=n.domElement;E(2*Math.PI*g.x/k.clientHeight),D(2*Math.PI*g.y/k.clientHeight),p.copy(m),n.update()}function ee(C){y.set(C.clientX,C.clientY),M.subVectors(y,S),M.y>0?z(x()):M.y<0&&Y(x()),S.copy(y),n.update()}function be(C){u.set(C.clientX,C.clientY),_.subVectors(u,d).multiplyScalar(n.panSpeed),O(_.x,_.y),d.copy(u),n.update()}function H(C){C.deltaY<0?Y(x()):C.deltaY>0&&z(x()),n.update()}function te(C){let k=!1;switch(C.code){case n.keys.UP:C.ctrlKey||C.metaKey||C.shiftKey?D(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(0,n.keyPanSpeed),k=!0;break;case n.keys.BOTTOM:C.ctrlKey||C.metaKey||C.shiftKey?D(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(0,-n.keyPanSpeed),k=!0;break;case n.keys.LEFT:C.ctrlKey||C.metaKey||C.shiftKey?E(2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(n.keyPanSpeed,0),k=!0;break;case n.keys.RIGHT:C.ctrlKey||C.metaKey||C.shiftKey?E(-2*Math.PI*n.rotateSpeed/n.domElement.clientHeight):O(-n.keyPanSpeed,0),k=!0;break}k&&(C.preventDefault(),n.update())}function ae(){if(b.length===1)p.set(b[0].pageX,b[0].pageY);else{let C=.5*(b[0].pageX+b[1].pageX),k=.5*(b[0].pageY+b[1].pageY);p.set(C,k)}}function he(){if(b.length===1)d.set(b[0].pageX,b[0].pageY);else{let C=.5*(b[0].pageX+b[1].pageX),k=.5*(b[0].pageY+b[1].pageY);d.set(C,k)}}function G(){let C=b[0].pageX-b[1].pageX,k=b[0].pageY-b[1].pageY,_e=Math.sqrt(C*C+k*k);S.set(0,_e)}function se(){n.enableZoom&&G(),n.enablePan&&he()}function fe(){n.enableZoom&&G(),n.enableRotate&&ae()}function I(C){if(b.length==1)m.set(C.pageX,C.pageY);else{let _e=Ne(C),we=.5*(C.pageX+_e.x),ye=.5*(C.pageY+_e.y);m.set(we,ye)}g.subVectors(m,p).multiplyScalar(n.rotateSpeed);let k=n.domElement;E(2*Math.PI*g.x/k.clientHeight),D(2*Math.PI*g.y/k.clientHeight),p.copy(m)}function U(C){if(b.length===1)u.set(C.pageX,C.pageY);else{let k=Ne(C),_e=.5*(C.pageX+k.x),we=.5*(C.pageY+k.y);u.set(_e,we)}_.subVectors(u,d).multiplyScalar(n.panSpeed),O(_.x,_.y),d.copy(u)}function ue(C){let k=Ne(C),_e=C.pageX-k.x,we=C.pageY-k.y,ye=Math.sqrt(_e*_e+we*we);y.set(0,ye),M.set(0,Math.pow(y.y/S.y,n.zoomSpeed)),z(M.y),S.copy(y)}function me(C){n.enableZoom&&ue(C),n.enablePan&&U(C)}function ge(C){n.enableZoom&&ue(C),n.enableRotate&&I(C)}function Te(C){n.enabled!==!1&&(b.length===0&&(n.domElement.setPointerCapture(C.pointerId),n.domElement.addEventListener("pointermove",Ve),n.domElement.addEventListener("pointerup",tt)),re(C),C.pointerType==="touch"?T(C):je(C))}function Ve(C){n.enabled!==!1&&(C.pointerType==="touch"?v(C):qe(C))}function tt(C){ce(C),b.length===0&&(n.domElement.releasePointerCapture(C.pointerId),n.domElement.removeEventListener("pointermove",Ve),n.domElement.removeEventListener("pointerup",tt)),n.dispatchEvent(dh),r=i.NONE}function gt(C){ce(C)}function je(C){let k;switch(C.button){case 0:k=n.mouseButtons.LEFT;break;case 1:k=n.mouseButtons.MIDDLE;break;case 2:k=n.mouseButtons.RIGHT;break;default:k=-1}switch(k){case $n.DOLLY:if(n.enableZoom===!1)return;ie(C),r=i.DOLLY;break;case $n.ROTATE:if(C.ctrlKey||C.metaKey||C.shiftKey){if(n.enablePan===!1)return;q(C),r=i.PAN}else{if(n.enableRotate===!1)return;K(C),r=i.ROTATE}break;case $n.PAN:if(C.ctrlKey||C.metaKey||C.shiftKey){if(n.enableRotate===!1)return;K(C),r=i.ROTATE}else{if(n.enablePan===!1)return;q(C),r=i.PAN}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(nl)}function qe(C){switch(r){case i.ROTATE:if(n.enableRotate===!1)return;ne(C);break;case i.DOLLY:if(n.enableZoom===!1)return;ee(C);break;case i.PAN:if(n.enablePan===!1)return;be(C);break}}function xt(C){n.enabled===!1||n.enableZoom===!1||r!==i.NONE||(C.preventDefault(),n.dispatchEvent(nl),H(C),n.dispatchEvent(dh))}function vt(C){n.enabled===!1||n.enablePan===!1||te(C)}function T(C){switch(xe(C),b.length){case 1:switch(n.touches.ONE){case Dn.ROTATE:if(n.enableRotate===!1)return;ae(),r=i.TOUCH_ROTATE;break;case Dn.PAN:if(n.enablePan===!1)return;he(),r=i.TOUCH_PAN;break;default:r=i.NONE}break;case 2:switch(n.touches.TWO){case Dn.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;se(),r=i.TOUCH_DOLLY_PAN;break;case Dn.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;fe(),r=i.TOUCH_DOLLY_ROTATE;break;default:r=i.NONE}break;default:r=i.NONE}r!==i.NONE&&n.dispatchEvent(nl)}function v(C){switch(xe(C),r){case i.TOUCH_ROTATE:if(n.enableRotate===!1)return;I(C),n.update();break;case i.TOUCH_PAN:if(n.enablePan===!1)return;U(C),n.update();break;case i.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;me(C),n.update();break;case i.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;ge(C),n.update();break;default:r=i.NONE}}function X(C){n.enabled!==!1&&C.preventDefault()}function re(C){b.push(C)}function ce(C){delete R[C.pointerId];for(let k=0;k<b.length;k++)if(b[k].pointerId==C.pointerId){b.splice(k,1);return}}function xe(C){let k=R[C.pointerId];k===void 0&&(k=new Pe,R[C.pointerId]=k),k.set(C.pageX,C.pageY)}function Ne(C){let k=C.pointerId===b[0].pointerId?b[1]:b[0];return R[k.pointerId]}n.domElement.addEventListener("contextmenu",X),n.domElement.addEventListener("pointerdown",Te),n.domElement.addEventListener("pointercancel",gt),n.domElement.addEventListener("wheel",xt,{passive:!1}),this.update()}};var fh=new dn,mo=new P,_s=class extends oo{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type="LineSegmentsGeometry";let e=[-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],t=[-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],n=[0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5];this.setIndex(n),this.setAttribute("position",new st(e,3)),this.setAttribute("uv",new st(t,2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Li(t,6,1);return this.setAttribute("instanceStart",new pn(n,3,0)),this.setAttribute("instanceEnd",new pn(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new Li(t,6,1);return this.setAttribute("instanceColorStart",new pn(n,3,0)),this.setAttribute("instanceColorEnd",new pn(n,3,3)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new no(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),fh.setFromBufferAttribute(t),this.boundingBox.union(fh))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new En),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let i=0;for(let r=0,a=e.count;r<a;r++)mo.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(mo)),mo.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(mo));this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error("THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.",this)}}toJSON(){}applyMatrix(e){return console.warn("THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4()."),this.applyMatrix4(e)}};de.line={worldUnits:{value:1},linewidth:{value:1},resolution:{value:new Pe(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}};Yt.line={uniforms:uo.merge([de.common,de.fog,de.line]),vertexShader:`
		#include <common>
		#include <color_pars_vertex>
		#include <fog_pars_vertex>
		#include <logdepthbuf_pars_vertex>
		#include <clipping_planes_pars_vertex>

		uniform float linewidth;
		uniform vec2 resolution;

		attribute vec3 instanceStart;
		attribute vec3 instanceEnd;

		attribute vec3 instanceColorStart;
		attribute vec3 instanceColorEnd;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#ifdef USE_DASH

			uniform float dashScale;
			attribute float instanceDistanceStart;
			attribute float instanceDistanceEnd;
			varying float vLineDistance;

		#endif

		void trimSegment( const in vec4 start, inout vec4 end ) {

			// trim end segment so it terminates between the camera plane and the near plane

			// conservative estimate of the near plane
			float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
			float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
			float nearEstimate = - 0.5 * b / a;

			float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

			end.xyz = mix( start.xyz, end.xyz, alpha );

		}

		void main() {

			#ifdef USE_COLOR

				vColor.xyz = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

			#endif

			#ifdef USE_DASH

				vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
				vUv = uv;

			#endif

			float aspect = resolution.x / resolution.y;

			// camera space
			vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
			vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

			#ifdef WORLD_UNITS

				worldStart = start.xyz;
				worldEnd = end.xyz;

			#else

				vUv = uv;

			#endif

			// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
			// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
			// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
			// perhaps there is a more elegant solution -- WestLangley

			bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

			if ( perspective ) {

				if ( start.z < 0.0 && end.z >= 0.0 ) {

					trimSegment( start, end );

				} else if ( end.z < 0.0 && start.z >= 0.0 ) {

					trimSegment( end, start );

				}

			}

			// clip space
			vec4 clipStart = projectionMatrix * start;
			vec4 clipEnd = projectionMatrix * end;

			// ndc space
			vec3 ndcStart = clipStart.xyz / clipStart.w;
			vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

			// direction
			vec2 dir = ndcEnd.xy - ndcStart.xy;

			// account for clip-space aspect ratio
			dir.x *= aspect;
			dir = normalize( dir );

			#ifdef WORLD_UNITS

				// get the offset direction as perpendicular to the view vector
				vec3 worldDir = normalize( end.xyz - start.xyz );
				vec3 offset;
				if ( position.y < 0.5 ) {

					offset = normalize( cross( start.xyz, worldDir ) );

				} else {

					offset = normalize( cross( end.xyz, worldDir ) );

				}

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

				// don't extend the line if we're rendering dashes because we
				// won't be rendering the endcaps
				#ifndef USE_DASH

					// extend the line bounds to encompass  endcaps
					start.xyz += - worldDir * linewidth * 0.5;
					end.xyz += worldDir * linewidth * 0.5;

					// shift the position of the quad so it hugs the forward edge of the line
					offset.xy -= dir * forwardOffset;
					offset.z += 0.5;

				#endif

				// endcaps
				if ( position.y > 1.0 || position.y < 0.0 ) {

					offset.xy += dir * 2.0 * forwardOffset;

				}

				// adjust for linewidth
				offset *= linewidth * 0.5;

				// set the world position
				worldPos = ( position.y < 0.5 ) ? start : end;
				worldPos.xyz += offset;

				// project the worldpos
				vec4 clip = projectionMatrix * worldPos;

				// shift the depth of the projected points so the line
				// segments overlap neatly
				vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
				clip.z = clipPose.z * clip.w;

			#else

				vec2 offset = vec2( dir.y, - dir.x );
				// undo aspect ratio adjustment
				dir.x /= aspect;
				offset.x /= aspect;

				// sign flip
				if ( position.x < 0.0 ) offset *= - 1.0;

				// endcaps
				if ( position.y < 0.0 ) {

					offset += - dir;

				} else if ( position.y > 1.0 ) {

					offset += dir;

				}

				// adjust for linewidth
				offset *= linewidth;

				// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
				offset /= resolution.y;

				// select end
				vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

				// back to clip space
				offset *= clip.w;

				clip.xy += offset;

			#endif

			gl_Position = clip;

			vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

			#include <logdepthbuf_vertex>
			#include <clipping_planes_vertex>
			#include <fog_vertex>

		}
		`,fragmentShader:`
		uniform vec3 diffuse;
		uniform float opacity;
		uniform float linewidth;

		#ifdef USE_DASH

			uniform float dashOffset;
			uniform float dashSize;
			uniform float gapSize;

		#endif

		varying float vLineDistance;

		#ifdef WORLD_UNITS

			varying vec4 worldPos;
			varying vec3 worldStart;
			varying vec3 worldEnd;

			#ifdef USE_DASH

				varying vec2 vUv;

			#endif

		#else

			varying vec2 vUv;

		#endif

		#include <common>
		#include <color_pars_fragment>
		#include <fog_pars_fragment>
		#include <logdepthbuf_pars_fragment>
		#include <clipping_planes_pars_fragment>

		vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

			float mua;
			float mub;

			vec3 p13 = p1 - p3;
			vec3 p43 = p4 - p3;

			vec3 p21 = p2 - p1;

			float d1343 = dot( p13, p43 );
			float d4321 = dot( p43, p21 );
			float d1321 = dot( p13, p21 );
			float d4343 = dot( p43, p43 );
			float d2121 = dot( p21, p21 );

			float denom = d2121 * d4343 - d4321 * d4321;

			float numer = d1343 * d4321 - d1321 * d4343;

			mua = numer / denom;
			mua = clamp( mua, 0.0, 1.0 );
			mub = ( d1343 + d4321 * ( mua ) ) / d4343;
			mub = clamp( mub, 0.0, 1.0 );

			return vec2( mua, mub );

		}

		void main() {

			#include <clipping_planes_fragment>

			#ifdef USE_DASH

				if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

				if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

			#endif

			float alpha = opacity;

			#ifdef WORLD_UNITS

				// Find the closest points on the view ray and the line segment
				vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
				vec3 lineDir = worldEnd - worldStart;
				vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

				vec3 p1 = worldStart + lineDir * params.x;
				vec3 p2 = rayEnd * params.y;
				vec3 delta = p1 - p2;
				float len = length( delta );
				float norm = len / linewidth;

				#ifndef USE_DASH

					#ifdef USE_ALPHA_TO_COVERAGE

						float dnorm = fwidth( norm );
						alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

					#else

						if ( norm > 0.5 ) {

							discard;

						}

					#endif

				#endif

			#else

				#ifdef USE_ALPHA_TO_COVERAGE

					// artifacts appear on some hardware if a derivative is taken within a conditional
					float a = vUv.x;
					float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
					float len2 = a * a + b * b;
					float dlen = fwidth( len2 );

					if ( abs( vUv.y ) > 1.0 ) {

						alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

					}

				#else

					if ( abs( vUv.y ) > 1.0 ) {

						float a = vUv.x;
						float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
						float len2 = a * a + b * b;

						if ( len2 > 1.0 ) discard;

					}

				#endif

			#endif

			vec4 diffuseColor = vec4( diffuse, alpha );

			#include <logdepthbuf_fragment>
			#include <color_fragment>

			gl_FragColor = vec4( diffuseColor.rgb, alpha );

			#include <tonemapping_fragment>
			#include <encodings_fragment>
			#include <fog_fragment>
			#include <premultiplied_alpha_fragment>

		}
		`};var ui=class extends rn{constructor(e){super({type:"LineMaterial",uniforms:uo.clone(Yt.line.uniforms),vertexShader:Yt.line.vertexShader,fragmentShader:Yt.line.fragmentShader,clipping:!0}),this.isLineMaterial=!0,Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(t){this.uniforms.diffuse.value=t}},worldUnits:{enumerable:!0,get:function(){return"WORLD_UNITS"in this.defines},set:function(t){t===!0?this.defines.WORLD_UNITS="":delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(t){this.uniforms.linewidth.value=t}},dashed:{enumerable:!0,get:function(){return"USE_DASH"in this.defines},set(t){!!t!="USE_DASH"in this.defines&&(this.needsUpdate=!0),t===!0?this.defines.USE_DASH="":delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(t){this.uniforms.dashScale.value=t}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(t){this.uniforms.dashSize.value=t}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(t){this.uniforms.dashOffset.value=t}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(t){this.uniforms.gapSize.value=t}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(t){this.uniforms.opacity.value=t}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(t){this.uniforms.resolution.value.copy(t)}},alphaToCoverage:{enumerable:!0,get:function(){return"USE_ALPHA_TO_COVERAGE"in this.defines},set:function(t){!!t!="USE_ALPHA_TO_COVERAGE"in this.defines&&(this.needsUpdate=!0),t===!0?(this.defines.USE_ALPHA_TO_COVERAGE="",this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}};var ph=new P,mh=new P,Ot=new ot,Ft=new ot,Nn=new ot,il=new P,sl=new ft,zt=new lo,gh=new P,go=new dn,xo=new En,On=new ot,Fn,Ii;function xh(s,e,t){return On.set(0,0,-e,1).applyMatrix4(s.projectionMatrix),On.multiplyScalar(1/On.w),On.x=Ii/t.width,On.y=Ii/t.height,On.applyMatrix4(s.projectionMatrixInverse),On.multiplyScalar(1/On.w),Math.abs(Math.max(On.x,On.y))}function zg(s,e){let t=s.matrixWorld,n=s.geometry,i=n.attributes.instanceStart,r=n.attributes.instanceEnd,a=Math.min(n.instanceCount,i.count);for(let o=0,h=a;o<h;o++){zt.start.fromBufferAttribute(i,o),zt.end.fromBufferAttribute(r,o),zt.applyMatrix4(t);let l=new P,c=new P;Fn.distanceSqToSegment(zt.start,zt.end,c,l),c.distanceTo(l)<Ii*.5&&e.push({point:c,pointOnLine:l,distance:Fn.origin.distanceTo(c),object:s,face:null,faceIndex:o,uv:null,uv2:null})}}function Ug(s,e,t){let n=e.projectionMatrix,r=s.material.resolution,a=s.matrixWorld,o=s.geometry,h=o.attributes.instanceStart,l=o.attributes.instanceEnd,c=Math.min(o.instanceCount,h.count),f=-e.near;Fn.at(1,Nn),Nn.w=1,Nn.applyMatrix4(e.matrixWorldInverse),Nn.applyMatrix4(n),Nn.multiplyScalar(1/Nn.w),Nn.x*=r.x/2,Nn.y*=r.y/2,Nn.z=0,il.copy(Nn),sl.multiplyMatrices(e.matrixWorldInverse,a);for(let p=0,m=c;p<m;p++){if(Ot.fromBufferAttribute(h,p),Ft.fromBufferAttribute(l,p),Ot.w=1,Ft.w=1,Ot.applyMatrix4(sl),Ft.applyMatrix4(sl),Ot.z>f&&Ft.z>f)continue;if(Ot.z>f){let y=Ot.z-Ft.z,M=(Ot.z-f)/y;Ot.lerp(Ft,M)}else if(Ft.z>f){let y=Ft.z-Ot.z,M=(Ft.z-f)/y;Ft.lerp(Ot,M)}Ot.applyMatrix4(n),Ft.applyMatrix4(n),Ot.multiplyScalar(1/Ot.w),Ft.multiplyScalar(1/Ft.w),Ot.x*=r.x/2,Ot.y*=r.y/2,Ft.x*=r.x/2,Ft.y*=r.y/2,zt.start.copy(Ot),zt.start.z=0,zt.end.copy(Ft),zt.end.z=0;let d=zt.closestPointToPointParameter(il,!0);zt.at(d,gh);let u=eh.lerp(Ot.z,Ft.z,d),_=u>=-1&&u<=1,S=il.distanceTo(gh)<Ii*.5;if(_&&S){zt.start.fromBufferAttribute(h,p),zt.end.fromBufferAttribute(l,p),zt.start.applyMatrix4(a),zt.end.applyMatrix4(a);let y=new P,M=new P;Fn.distanceSqToSegment(zt.start,zt.end,M,y),t.push({point:M,pointOnLine:y,distance:Fn.origin.distanceTo(M),object:s,face:null,faceIndex:p,uv:null,uv2:null})}}}var _o=class extends De{constructor(e=new _s,t=new ui({color:Math.random()*16777215})){super(e,t),this.isLineSegments2=!0,this.type="LineSegments2"}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,i=new Float32Array(2*t.count);for(let a=0,o=0,h=t.count;a<h;a++,o+=2)ph.fromBufferAttribute(t,a),mh.fromBufferAttribute(n,a),i[o]=o===0?0:i[o-1],i[o+1]=i[o]+ph.distanceTo(mh);let r=new Li(i,2,1);return e.setAttribute("instanceDistanceStart",new pn(r,1,0)),e.setAttribute("instanceDistanceEnd",new pn(r,1,1)),this}raycast(e,t){let n=this.material.worldUnits,i=e.camera;i===null&&!n&&console.error('LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.');let r=e.params.Line2!==void 0&&e.params.Line2.threshold||0;Fn=e.ray;let a=this.matrixWorld,o=this.geometry,h=this.material;Ii=h.linewidth+r,o.boundingSphere===null&&o.computeBoundingSphere(),xo.copy(o.boundingSphere).applyMatrix4(a);let l;if(n)l=Ii*.5;else{let f=Math.max(i.near,xo.distanceToPoint(Fn.origin));l=xh(i,f,h.resolution)}if(xo.radius+=l,Fn.intersectsSphere(xo)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),go.copy(o.boundingBox).applyMatrix4(a);let c;if(n)c=Ii*.5;else{let f=Math.max(i.near,go.distanceToPoint(Fn.origin));c=xh(i,f,h.resolution)}go.expandByScalar(c),Fn.intersectsBox(go)!==!1&&(n?zg(this,t):Ug(this,i,t))}};var ys=class extends _s{constructor(){super(),this.isLineGeometry=!0,this.type="LineGeometry"}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setPositions(n),this}setColors(e){let t=e.length-3,n=new Float32Array(2*t);for(let i=0;i<t;i+=3)n[2*i]=e[i],n[2*i+1]=e[i+1],n[2*i+2]=e[i+2],n[2*i+3]=e[i+3],n[2*i+4]=e[i+4],n[2*i+5]=e[i+5];return super.setColors(n),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}};var yo=class extends _o{constructor(e=new ys,t=new ui({color:Math.random()*16777215})){super(e,t),this.isLine2=!0,this.type="Line2"}};var vo=class extends Ci{constructor(){super();let e=new jt;e.deleteAttribute("uv");let t=new Kt({side:Jt}),n=new Kt,i=new ro(16777215,5,28,2);i.position.set(.418,16.199,.3),this.add(i);let r=new De(e,t);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new De(e,n);a.position.set(-10.906,2.009,1.846),a.rotation.set(0,-.195,0),a.scale.set(2.328,7.905,4.651),this.add(a);let o=new De(e,n);o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),this.add(o);let h=new De(e,n);h.position.set(6.167,.857,7.803),h.rotation.set(0,.561,0),h.scale.set(3.927,6.285,3.687),this.add(h);let l=new De(e,n);l.position.set(-2.017,.018,6.124),l.rotation.set(0,.333,0),l.scale.set(2.002,4.566,2.064),this.add(l);let c=new De(e,n);c.position.set(2.291,-.756,-2.621),c.rotation.set(0,-.286,0),c.scale.set(1.546,1.552,1.496),this.add(c);let f=new De(e,n);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let p=new De(e,vs(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);let m=new De(e,vs(50));m.position.set(-16.109,18.021,-8.207),m.scale.set(.1,2.425,2.751),this.add(m);let g=new De(e,vs(17));g.position.set(14.904,12.198,-1.832),g.scale.set(.15,4.265,6.331),this.add(g);let d=new De(e,vs(43));d.position.set(-.462,8.89,14.52),d.scale.set(4.38,5.441,.088),this.add(d);let u=new De(e,vs(20));u.position.set(3.235,11.486,-12.541),u.scale.set(2.5,2,.1),this.add(u);let _=new De(e,vs(100));_.position.set(0,20,0),_.scale.set(1,.1,1),this.add(_)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function vs(s){let e=new fn;return e.color.setScalar(s),e}var lt={bg:724500,line:2503236,line2:3359061,ink:15134195,muted:8227481,orange:16738842,orangeDeep:3807238,copper:16753756,cyan:2282478,violet:10980346,sky:3718648,pcb:670522},Ee=(s,e,t)=>new P(s,e,t),_h=s=>s*s*(3-2*s),Bg=typeof matchMedia!="undefined"&&matchMedia("(prefers-reduced-motion: reduce)").matches;function yh(s,e){let t=new Ka({canvas:e,antialias:!0,alpha:!0});t.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),t.setClearColor(0,0);let n=new Ci,i=new Ht(32,1.6,.05,80),r={pos:Ee(-4.25,1.75,3.95),target:Ee(.15,.5,0)};i.position.copy(r.pos);let a=new po(i,e);Object.assign(a,{enableDamping:!0,dampingFactor:.06,enableRotate:!0,enableZoom:!0,enablePan:!0,minDistance:2.2,maxDistance:26,rotateSpeed:.8,autoRotateSpeed:.7}),a.minPolarAngle=0,a.maxPolarAngle=Math.PI,a.target.copy(r.target),a.update(),n.add(new io(12571903,1053466,.35));let o=new nr(16777215,.9);o.position.set(-4,6,5),n.add(o);let h=new nr(2282478,.35);h.position.set(5,2,-4),n.add(h);let l=[],c=A=>(l.push(A),A),f=(A,F)=>c(new Ln({color:A,transparent:!0,opacity:F,depthWrite:!1})),p=[],m=(A,F,Q)=>{let oe=c(new ui({color:A,linewidth:F,transparent:!0,opacity:Q,depthWrite:!1}));return p.push(oe),oe},g=(A,F,Q,oe)=>c(new Kt(Object.assign({color:A,emissive:F,emissiveIntensity:.25,roughness:.55,metalness:.35,envMapIntensity:.35,transparent:!0,opacity:Q,depthWrite:Q>.9},oe||{})));function d(A,F,Q,oe,Se,Me){let Fe=c(new jt(...F)),Ge=new De(Fe,oe);Ge.position.set(...Q),A.add(Ge);let $e=new In(c(new Ks(Fe)),f(Se,Me==null?.95:Me));return $e.position.copy(Ge.position),A.add($e),{mesh:Ge,edges:$e}}let u=(()=>{let A=document.createElement("canvas");A.width=A.height=64;let F=A.getContext("2d"),Q=F.createRadialGradient(32,32,0,32,32,32);return Q.addColorStop(0,"rgba(255,255,255,1)"),Q.addColorStop(.25,"rgba(255,255,255,.85)"),Q.addColorStop(1,"rgba(255,255,255,0)"),F.fillStyle=Q,F.fillRect(0,0,64,64),c(new ms(A))})(),_=new fs(t),S=c(_.fromScene(new vo,.04).texture);_.dispose(),n.environment=S;let y=-2.28,M=2.28,b=A=>{let Q=new to(A.map(oe=>new Pe(oe[0],oe[1]))).getPoints(400);return oe=>{let Se=1;for(;Se<Q.length-1&&Q[Se].x<oe;)Se++;let Me=Q[Se-1],Fe=Q[Se],Ge=(oe-Me.x)/(Fe.x-Me.x||1);return Me.y+(Fe.y-Me.y)*Math.max(0,Math.min(1,Ge))}},R=b([[0,.5],[.03,.62],[.1,.74],[.22,.82],[.32,.88],[.45,1.3],[.55,1.35],[.66,1.32],[.8,1.15],[.92,.99],[.97,.93],[1,.78]]),L=b([[0,.3],[.03,.2],[.09,.17],[.5,.16],[.91,.18],[.97,.23],[1,.34]]),x=b([[0,.62],[.03,.82],[.1,.92],[.5,.95],[.88,.94],[.96,.86],[1,.72]]),E=96,D=72;function $(A){let F=R(A),Q=L(A),oe=x(A),Se=(F+Q)/2,Me=(F-Q)/2,Fe=Math.min(.95,F-.03),Ge=[];for(let $e=0;$e<D;$e++){let et=$e/D*Math.PI*2,yt=Math.cos(et),Qt=Math.sin(et),pe=Qt<0?5:3.4,en=Se+Me*Math.sign(Qt)*Math.pow(Math.abs(Qt),2/pe),xn=oe*Math.sign(yt)*Math.pow(Math.abs(yt),2/pe);en>Fe&&(xn*=1-.34*Math.pow((en-Fe)/Math.max(.01,F-Fe),1.2)),Ge.push([y+A*(M-y),en,xn])}return Ge}let W=[];for(let A=0;A<=E;A++)W.push($(A/E));let O=new Zt;n.add(O);let z=[],Y=[];W.forEach(A=>A.forEach(F=>z.push(...F)));for(let A=0;A<E;A++)for(let F=0;F<D;F++){let Q=A*D+F,oe=A*D+(F+1)%D,Se=(A+1)*D+F,Me=(A+1)*D+(F+1)%D;Y.push(Q,Se,oe,oe,Se,Me)}let K=c(new Xe);K.setAttribute("position",new st(z,3)),K.setIndex(Y),K.computeVertexNormals();let ie=[-1.42,1.42],q=.34,ne=.43,ee=(A,F)=>(A.onBeforeCompile=Q=>{Q.uniforms.uBodyY={value:0},A.userData.sh=Q,Q.vertexShader=`varying vec3 vWP;
`+Q.vertexShader.replace("#include <project_vertex>",`#include <project_vertex>
 vWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),Q.fragmentShader=`varying vec3 vWP;
uniform float uBodyY;
`+Q.fragmentShader.replace("void main() {",`void main() {
  vec3 lp = vWP - vec3(0.0, uBodyY, 0.0);
  for (int i = 0; i < 2; i++) { float wx = i == 0 ? ${ie[0].toFixed(2)} : ${ie[1].toFixed(2)}; if (length(vec2(lp.x - wx, lp.y - ${q.toFixed(2)})) < ${ne.toFixed(2)} && abs(lp.z) > 0.5 && lp.y < 0.78) discard; }`).replace("#include <color_fragment>",F?`#include <color_fragment>
  float win = step(0.93, lp.y) * step(-0.95, lp.x) * step(lp.x, 1.95);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.03, 0.06, 0.09), win);
  diffuseColor.a *= mix(1.0, 0.55, win);`:"#include <color_fragment>")},A),be=.3,H=c(ee(new Qs({color:1778994,metalness:.6,roughness:.14,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.2,transparent:!0,opacity:be,depthWrite:!1,side:wn}),!0)),te=new De(K,H);te.renderOrder=3,O.add(te);let ae=c(new rn({transparent:!0,depthWrite:!1,side:wn,blending:Zn,uniforms:{col:{value:new He(12580095)},scol:{value:new He(58879)},base:{value:0},rim:{value:.5},scan:{value:0},fade:{value:1},uBodyY:{value:0}},vertexShader:"varying vec3 vN; varying vec3 vV; varying vec3 vW; void main(){ vec4 w = modelMatrix*vec4(position,1.); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix*viewMatrix*w; }",fragmentShader:`uniform vec3 col; uniform vec3 scol; uniform float base; uniform float rim; uniform float scan; uniform float fade; uniform float uBodyY; varying vec3 vN; varying vec3 vV; varying vec3 vW;
      void main(){ vec3 lp = vW - vec3(0., uBodyY, 0.);
        for (int i = 0; i < 2; i++) { float wx = i == 0 ? ${ie[0].toFixed(2)} : ${ie[1].toFixed(2)}; if (length(vec2(lp.x - wx, lp.y - ${q.toFixed(2)})) < ${ne.toFixed(2)} && abs(lp.z) > 0.5 && lp.y < 0.78) discard; }
        float f = pow(1.-abs(dot(normalize(vN),normalize(vV))), 3.2); float s = exp(-pow((vW.x-scan)/.05,2.));
        gl_FragColor = vec4(mix(col, scol, s) * (base + rim*f + .1*s) * fade, 1.); }`})),he=new De(K,ae);he.renderOrder=4,O.add(he);let G=c(ee(new Qs({color:1251875,metalness:.8,roughness:.22,clearcoat:1,clearcoatRoughness:.05,envMapIntensity:1.4,transparent:!0,opacity:.97,side:hn}),!0)),se=new De(K,G);se.visible=!1,O.add(se);let fe=[],I=[],U=(A,F)=>{fe.push(...A,...F),I.push(A[0],F[0])};for(let A=4;A<E;A+=6)for(let F=0;F<D;F++)U(W[A][F],W[A][(F+1)%D]);for(let A=0;A<D;A+=4)for(let F=0;F<E;F++)U(W[F][A],W[F+1][A]);let ue=c(new Xe);ue.setAttribute("position",new st(fe,3));let me=new Float32Array(fe.length);ue.setAttribute("color",new Dt(me,3));let ge=c(new Ln({vertexColors:!0,transparent:!0,opacity:.4,depthWrite:!1})),Te=new In(ue,ge);O.add(Te);let Ve=f(15399167,.72),tt=f(58879,.45),gt=f(15399167,.22),je=(A,F,Q)=>{let oe=$(A),Se=oe[0],Me=9;return oe.forEach(Fe=>{Math.sign(Fe[2])===Q&&Math.abs(Fe[1]-F)<Me&&(Me=Math.abs(Fe[1]-F),Se=Fe)}),Ee(Se[0],Se[1],Se[2]*1.002)};[1,-1].forEach(A=>{let F=[],Q=[],oe=[];for(let Me=.3;Me<=.93;Me+=.01)F.push(je(Me,Math.min(R(Me)-.04,Math.max(.97,R(Me)-.04)),A));for(let Me=.93;Me>=.3;Me-=.01)F.push(je(Me,.96,A));O.add(new Nt(c(new Xe().setFromPoints(F)),Ve));for(let Me=.03;Me<=.98;Me+=.01)Q.push(je(Me,Math.min(R(Me)-.02,.92),A));O.add(new Nt(c(new Xe().setFromPoints(Q)),tt));for(let Me=.14;Me<=.88;Me+=.01)oe.push(je(Me,.62,A));O.add(new Nt(c(new Xe().setFromPoints(oe)),tt)),[.42,.62,.79].forEach(Me=>{let Fe=[];for(let Ge=.24;Ge<=.95;Ge+=.03)Fe.push(je(Me,Ge,A));O.add(new Nt(c(new Xe().setFromPoints(Fe)),gt))});let Se=[];for(let Me=.16;Me<=.84;Me+=.01)Se.push(je(Me,.25,A));O.add(new Nt(c(new Xe().setFromPoints(Se)),tt)),ie.forEach(Me=>{let Fe=[];for(let Ge=0;Ge<=40;Ge++){let $e=Math.PI*(Ge/40),et=Me+ne*Math.cos($e),yt=q+ne*Math.sin($e),Qt=(et-y)/(M-y);Fe.push(Ee(et,yt,A*x(Qt)*.985))}O.add(new Nt(c(new Xe().setFromPoints(Fe)),Ve))})}),O.add(new Nt(c(new Xe().setFromPoints(W.map(A=>Ee(A[D/4][0],A[D/4][1]+.002,0)))),Ve));let qe=c(new on(ne-.005,ne-.005,.36,48,1,!0));qe.rotateX(-Math.PI/2);let xt=c(new Kt({color:461068,roughness:.95,metalness:0,side:hn,transparent:!0,opacity:.97,envMapIntensity:.05})),vt=c(new js(ne-.005,48));ie.forEach(A=>[1,-1].forEach(F=>{let Q=new De(qe,xt);Q.position.set(A,q,F*.7),O.add(Q);let oe=new De(vt,xt);oe.position.set(A,q,F*.52),O.add(oe)}));let T=(A,F,Q,oe)=>{let Se=new Kr(c(new Js({map:u,color:A,transparent:!0,opacity:.9,blending:Zn,depthWrite:!1})));return Se.scale.set(F,F*.5,1),Se.position.copy(Q),(oe||O).add(Se),Se},v=c(new Ln({color:15136767,transparent:!0,opacity:1}));[1,-1].forEach(A=>{let F=[];for(let Q=0;Q<=12;Q++){let oe=.012+Q*.0055,Se=je(oe,.6-Q*.003,A);Se.z*=.98,F.push(Se)}O.add(new Nt(c(new Xe().setFromPoints(F)),v)),T(14219007,.36,F[6]).material.opacity=.85});let X=[];for(let A=0;A<=30;A++){let F=-.62+A*.0413;X.push(Ee(y+.07+Math.pow(Math.abs(F),2)*.25,.44,F))}O.add(new Nt(c(new Xe().setFromPoints(X)),v));let re=[];for(let A=0;A<=30;A++){let F=-.78+A*.052;re.push(Ee(M-.045+Math.abs(F)*.04,.86,F))}O.add(new Nt(c(new Xe().setFromPoints(re)),c(new Ln({color:16724804})))),T(16722490,.3,Ee(M,.86,.5)).material.opacity=.6,T(16722490,.3,Ee(M,.86,-.5)).material.opacity=.6;let ce=new Zt;n.add(ce);let xe=f(lt.line2,.6),Ne=[];[-.62,.62].forEach(A=>Ne.push(Ee(-1.95,.2,A),Ee(1.95,.2,A))),ce.add(new In(c(new Xe().setFromPoints(Ne)),xe));let C=[],k=c(new Kt({color:526604,roughness:.9,metalness:0,envMapIntensity:.15})),_e=c(new Kt({color:9082532,roughness:.3,metalness:.9,envMapIntensity:.8})),we=c(new Kt({color:3817544,roughness:.5,metalness:.8})),ye=c(new Kt({color:16738842,emissive:16738842,emissiveIntensity:.25,roughness:.4})),Le=c(new fn({color:3718648,transparent:!0,opacity:.95,blending:Zn,depthWrite:!1})),Ae=c(new hi(.27,.082,18,64));c(new on(.205,.205,.025,48)).rotateX(Math.PI/2);let Ye=c(new on(.205,.205,.2,48,1,!0));Ye.rotateX(Math.PI/2);let it=c(new on(.16,.16,.02,40));it.rotateX(Math.PI/2);let N=c(new jt(.03,.16,.02)),Z=c(new on(.045,.045,.04,24));Z.rotateX(Math.PI/2);let le=c(new hi(.19,.012,8,64));[[-1.42,.86],[-1.42,-.86],[1.42,.86],[1.42,-.86]].forEach(([A,F])=>{let Q=Math.sign(F),oe=new Zt;oe.position.set(A,q,F),ce.add(oe),oe.add(new De(Ae,k));let Se=new De(it,we);Se.position.z=-Q*.03,oe.add(Se);let Me=new De(c(new jt(.07,.1,.05)),ye);Me.position.set(.11*(A<0?-1:1),.09,Q*.01),oe.add(Me);let Fe=new Zt;oe.add(Fe),Fe.add(new De(Ye,we));for(let et=0;et<10;et++){let yt=et/10*Math.PI*2,Qt=new De(N,_e);Qt.position.set(.11*Math.sin(yt),.11*Math.cos(yt),Q*.075),Qt.rotation.z=-yt,Fe.add(Qt)}let Ge=new De(c(new hi(.2,.012,8,64)),_e);Ge.position.z=Q*.075,Fe.add(Ge);let $e=new De(Z,_e);if($e.position.z=Q*.08,Fe.add($e),A>0){let et=new De(le,Le);et.position.z=Q*.02,oe.add(et),T(3718648,.55,Ee(0,0,Q*.04),oe).scale.set(.55,.55,1)}C.push(Fe)});let ve=document.createElement("canvas");ve.width=ve.height=256;let Ce=ve.getContext("2d"),Ke=Ce.createRadialGradient(128,128,0,128,128,128);Ke.addColorStop(0,"rgba(255,255,255,1)"),Ke.addColorStop(.6,"rgba(255,255,255,.5)"),Ke.addColorStop(1,"rgba(255,255,255,0)"),Ce.fillStyle=Ke,Ce.fillRect(0,0,256,256);let _t=new De(c(new js(5.5,64)),c(new Kt({color:658964,metalness:.2,roughness:.9,transparent:!0,opacity:.9,alphaMap:c(new ms(ve)),depthWrite:!1,envMapIntensity:.05})));_t.rotation.x=-Math.PI/2,_t.position.y=-.002,n.add(_t);let pt=[],An=[],ut=new He(lt.line2),mn=new He(lt.bg);for(let A=-20;A<=20;A++){let F=A*.3;for(let Q=0;Q<40;Q++){let oe=-6+Q*.3,Se=oe+.3;pt.push(F,0,oe,F,0,Se,oe,0,F,Se,0,F)}}for(let A=0;A<pt.length;A+=3){let F=Math.hypot(pt[A],pt[A+2]),Q=Math.pow(Math.max(0,1-F/5.4),1.4)*(Math.abs(pt[A]%1.5)<.01||Math.abs(pt[A+2]%1.5)<.01?.8:.4),oe=mn.clone().lerp(ut,Q);An.push(oe.r,oe.g,oe.b)}let Ut=c(new Xe);Ut.setAttribute("position",new st(pt,3)),Ut.setAttribute("color",new st(An,3)),n.add(new In(Ut,c(new Ln({vertexColors:!0,transparent:!0,opacity:.7,depthWrite:!1}))));let di=document.createElement("canvas");di.width=di.height=128;let Ms=di.getContext("2d"),bs=Ms.createRadialGradient(64,64,0,64,64,64);bs.addColorStop(0,"rgba(0,0,0,.85)"),bs.addColorStop(1,"rgba(0,0,0,0)"),Ms.fillStyle=bs,Ms.fillRect(0,0,128,128);let ws=new De(c(new Zs(5.6,2.5)),c(new fn({map:c(new ms(di)),transparent:!0,depthWrite:!1})));ws.rotation.x=-Math.PI/2,ws.position.y=.003,n.add(ws);let w=new Ci,V=new ds(-1,1,1,-1,.1,10);V.position.set(0,0,3);let J=Ee(0,0,0),B=new Zt;w.add(B),[[Ee(1,0,0),lt.orange],[Ee(0,1,0),lt.cyan],[Ee(0,0,1),lt.violet]].forEach(([A,F])=>{let Q=new co(A,Ee(0,0,0),.72,F,.2,.1);Q.line.material.transparent=!0,Q.line.material.opacity=.9,B.add(Q),c(Q.line.geometry),c(Q.cone.geometry),c(Q.line.material),c(Q.cone.material)});let j={X:Ee(.9,0,0),Y:Ee(0,.9,0),Z:Ee(0,0,.9)},Re={};function Oe(A,F,Q,oe){let Se=new Zt;Se.position.copy(F),n.add(Se);let Me={id:A,g:Se,base:F.clone(),explode:Q,anchor:oe,mats:[],edgeMats:[],hit:null,f:1,hl:0};return Re[A]=Me,Me}let Ie=(A,F,Q)=>((Q?A.edgeMats:A.mats).push({m:F,op:F.opacity,ei:F.emissiveIntensity||0,col:F.color.clone()}),F);function ke(A,F,Q){let oe=new De(c(new jt(...F)),c(new fn({visible:!1})));oe.position.set(...Q),oe.userData.comp=A.id,A.g.add(oe),A.hit=oe}function ze(A,F,Q,oe,Se,Me,Fe,Ge){let $e=Ie(A,g(oe,Se,Me)),et=d(A.g,F,Q,$e,Fe,Ge);return Ie(A,et.edges.material,!0),et}let Be=Oe("bat",Ee(-.05,.27,0),Ee(0,.05,0),Ee(-.35,.08,.66));{let A=Ie(Be,g(2765632,0,.55,{metalness:.7,roughness:.35})),F=d(Be.g,[1.98,.14,1.32],[.02,-.01,0],A,13227747,.6);Ie(Be,F.edges.material,!0);for(let Q=0;Q<8;Q++)for(let oe=0;oe<4;oe++){let Se=ze(Be,[.205,.1,.27],[-.8+Q*.235,.03,-.45+oe*.3],14247452,16737792,.97,16757370,.7);Se.mesh.material.roughness=.6,Se.mesh.material.metalness=0,Se.mesh.material.envMapIntensity=.15,Se.mesh.material.emissiveIntensity=.3}[-.3,0,.3].forEach(Q=>ze(Be,[1.78,.012,.035],[.02,.086,Q],lt.copper,lt.copper,.98,16765608,.5)),ze(Be,[.08,.09,.36],[1.03,.03,0],3809288,16737792,.98,lt.copper,1),ke(Be,[2,.2,1.36],[.02,0,0])}let Ue=Oe("bms",Ee(-.62,.46,.3),Ee(-.25,.8,-.45),Ee(0,.04,0));{let A=ze(Ue,[.5,.022,.36],[0,0,0],1006134,2073451,.98,4120719,.9);A.mesh.material.emissiveIntensity=.5,[[-.02,0,.12],[-.17,-.1,.06],[-.17,.1,.06],[.15,-.11,.07],[.15,.1,.05],[.06,.12,.04]].forEach(([Se,Me,Fe])=>ze(Ue,[Fe,.022,Fe],[Se,.022,Me],724756,2282478,.98,9082532,.7)),ze(Ue,[.04,.045,.26],[.24,.02,0],1119773,lt.cyan,.98,lt.muted,.8);let F=[],Q=Se=>{for(let Me=0;Me<Se.length-1;Me++)F.push(Ee(Se[Me][0],.013,Se[Me][1]),Ee(Se[Me+1][0],.013,Se[Me+1][1]))};Q([[-.08,0],[-.12,0],[-.12,-.1],[-.14,-.1]]),Q([[-.08,.03],[-.13,.03],[-.13,.1],[-.14,.1]]),Q([[.04,0],[.09,0],[.09,-.11],[.115,-.11]]),Q([[.04,.04],[.12,.04],[.12,.1],[.125,.1]]),Q([[.19,-.11],[.22,-.11],[.22,-.06]]),Q([[-.02,.06],[-.02,.1],[.04,.12]]),Q([[-.2,-.14],[.2,-.14]]),Q([[-.2,.155],[.2,.155]]);let oe=F.length/2|0;Ue.g.add(new In(c(new Xe().setFromPoints(F.slice(0,oe-oe%2))),Ie(Ue,f(2282478,.95),!0))),Ue.g.add(new In(c(new Xe().setFromPoints(F.slice(oe-oe%2))),Ie(Ue,f(16747069,.95),!0))),T(4120719,.5,Ee(0,.03,0),Ue.g).material.opacity=.45,ke(Ue,[.54,.14,.4],[0,.03,0])}let rt=Oe("vcu",Ee(-.22,.76,0),Ee(-.35,.9,.35),Ee(0,.07,0));{let A=ze(rt,[.36,.1,.26],[0,0,0],2760525,lt.violet,.9,58879,1);A.mesh.material.emissiveIntensity=.7,A.mesh.material.metalness=.5,ze(rt,[.2,.012,.14],[0,.056,0],724756,58879,.98,58879,.8);for(let F=0;F<7;F++)ze(rt,[.012,.03,.012],[.19,0,-.09+F*.03],13421772,lt.violet,.95,58879,.5);T(10980346,.6,Ee(0,0,0),rt.g).scale.set(.6,.35,1),ke(rt,[.42,.18,.32],[0,0,0])}let Pt=Oe("can",Ee(-.55,.58,.34),Ee(.05,1.15,0),Ee(0,.04,0));ze(Pt,[.1,.05,.1],[0,0,0],731699,58879,.95,58879,1),ke(Pt,[.2,.14,.2],[0,0,0]);let bt=Oe("pim",Ee(1.02,.62,0),Ee(.35,.95,0),Ee(0,.15,0));{let A=ze(bt,[.5,.2,.52],[0,0,0],13134122,16737792,.97,16760970,.95);A.mesh.material.metalness=.75,A.mesh.material.roughness=.32,A.mesh.material.emissiveIntensity=.28,ze(bt,[.46,.02,.48],[0,.11,0],14715466,16737792,.98,16765608,.6),[-.14,0,.14].forEach(F=>{let Q=c(new on(.035,.035,.07,20));Q.rotateZ(Math.PI/2);let oe=Ie(bt,g(2765115,16737792,.98,{metalness:.8})),Se=new De(Q,oe);Se.position.set(.28,-.02,F),bt.g.add(Se)}),[-.12,.12].forEach(F=>{let Q=c(new on(.03,.03,.06,20));Q.rotateZ(Math.PI/2);let oe=new De(Q,Ie(bt,g(2765115,16737792,.98,{metalness:.8})));oe.position.set(-.28,-.03,F),bt.g.add(oe)}),ke(bt,[.6,.3,.58],[0,.03,0])}let at=Oe("mot",Ee(1.42,.34,0),Ee(.85,.5,0),Ee(0,.24,0)),ct,Ze=[];{let A=c(new on(.21,.21,.4,48,1,!0,Math.PI*.35,Math.PI*1.45));A.rotateX(Math.PI/2);let F=Ie(at,g(6252660,0,.45,{side:hn,metalness:.85,roughness:.3}));at.g.add(new De(A,F));let Q=new In(c(new Ks(A,30)),Ie(at,f(13227747,.8),!0));at.g.add(Q);for(let Ge=0;Ge<12;Ge++){let $e=Ge/12*Math.PI*2,et=c(new jt(.05,.035,.32)),yt=new De(et,Ie(at,g(13134122,lt.copper,.98,{metalness:.85,roughness:.3,emissiveIntensity:.35})));yt.position.set(.16*Math.cos($e),.16*Math.sin($e),0),yt.rotation.z=$e,at.g.add(yt)}ct=new Zt,at.g.add(ct);let oe=c(new on(.1,.1,.36,32));oe.rotateX(Math.PI/2),ct.add(new De(oe,Ie(at,g(1778220,0,.95,{metalness:.8}))));for(let Ge=0;Ge<8;Ge++){let $e=Ge/8*Math.PI*2;[-.32,.32].forEach(et=>{let yt=new De(c(new jt(.012,.045,.34)),Ie(at,g(731706,lt.sky,.95)));yt.position.set(.075*Math.cos($e+et*.3),.075*Math.sin($e+et*.3),0),yt.rotation.z=$e+et,ct.add(yt)})}let Se=c(new hi(.225,.01,8,64,Math.PI*.8)),Me=c(new fn({color:3718648,transparent:!0,opacity:.95,blending:Zn,depthWrite:!1}));[.2,-.2].forEach(Ge=>{let $e=new De(Se,Me);$e.position.z=Ge,at.g.add($e),Ze.push($e)});let Fe=c(new hi(.225,.006,6,64));[.2,-.2].forEach(Ge=>{let $e=new De(Fe,Ie(at,g(3718648,3718648,.7)));$e.material.emissiveIntensity=1.2,$e.position.z=Ge,at.g.add($e)}),T(3718648,.8,Ee(0,0,.22),at.g).scale.set(.8,.8,1),T(3718648,.8,Ee(0,0,-.22),at.g).scale.set(.8,.8,1),at.g.add(new Nt(c(new Xe().setFromPoints([Ee(0,0,-.86),Ee(0,0,.86)])),Ie(at,f(lt.muted,.8),!0))),ze(at,[.12,.06,.14],[0,.24,0],2233354,lt.orange,.98,lt.copper,1),ke(at,[.48,.52,.48],[0,.03,0])}Object.values(Re).forEach(A=>A.mats.concat(A.edgeMats).forEach(F=>{F.op=F.m.opacity,F.ei=F.m.emissiveIntensity||0,F.col=F.m.color.clone()}));let Qn=new Zt;Qn.position.set(1.95,.78,-.78),n.add(Qn),d(Qn,[.08,.1,.04],[0,0,0],g(928307,lt.cyan,.9),lt.cyan,1);let Qe=(A,F)=>()=>F.clone().add(A.g.position),Un=(A,F)=>()=>F.clone().add(A.position),ei=[];function $t(A,F,Q,oe){oe=oe||{};let Se={hv:16737792,ph:lt.copper,can:58879,sense:lt.cyan,chg:lt.cyan}[A],Me=A!=="sense",Fe=Me?m(Se,A==="can"?1.8:2.6,A==="can"?.9:.8):f(Se,.35);A==="can"&&(Fe.dashed=!0,Fe.dashSize=.05,Fe.gapSize=.035,Fe.dashScale=1);let Ge=c(Me?new ys:new Xe),$e=Me?new yo(Ge,Fe):new Nt(Ge,Fe);n.add($e);let et={kind:A,from:F,to:Q,lift:oe.lift||.12,obj:$e,geo:Ge,mat:Fe,fat:Me,op:Fe.opacity,comps:oe.comps||[],curve:null,n:oe.n||0,f:1};if(et.n){let yt=c(new Xe);yt.setAttribute("position",new Dt(new Float32Array(et.n*3),3)),et.pmat=c(new ps({color:A==="can"?58879:A==="ph"?lt.copper:A==="chg"?lt.cyan:16737792,size:oe.size||.075,map:u,transparent:!0,depthWrite:!1,blending:Zn})),et.pts=new $s(yt,et.pmat),et.pg=yt,n.add(et.pts),et.ph=Math.random()}return ei.push(et),et}function Di(A){let F=A.from(),Q=A.to(),oe=F.clone().lerp(Q,.5);oe.y=Math.max(F.y,Q.y)+A.lift,A.curve=new eo([F,F.clone().lerp(oe,.5).setY(oe.y*.8+F.y*.2),oe,Q.clone().lerp(oe,.5).setY(oe.y*.8+Q.y*.2),Q],!1,"centripetal");let Se=A.curve.getPoints(40);if(A.fat){let Me=[];Se.forEach(Fe=>Me.push(Fe.x,Fe.y,Fe.z)),A.geo.setPositions(Me),A.obj.computeLineDistances()}else A.geo.setFromPoints(Se)}[-.1,.1].forEach(A=>$t("hv",Qe(Be,Ee(1.08,.05,A)),Qe(bt,Ee(-.25,-.04,A)),{lift:.06,n:7,comps:["bat","pim"]})),[-.06,0,.06].forEach(A=>$t("ph",Qe(bt,Ee(.3,-.04,A*2)),Qe(at,Ee(0,.27,A)),{lift:.02,n:5,size:.06,comps:["pim","mot"]})),$t("chg",Un(Qn,Ee(0,-.05,0)),Qe(Be,Ee(1.08,.06,-.14)),{lift:.05,n:8,comps:["bat"]}),$t("can",Qe(rt,Ee(-.18,0,.1)),Qe(Pt,Ee(.05,0,0)),{lift:.05,comps:["vcu","can"]}),$t("can",Qe(Pt,Ee(0,0,-.05)),Qe(Ue,Ee(.22,.02,0)),{lift:.05,comps:["can","bms"]}),$t("can",Qe(rt,Ee(.18,0,.05)),Qe(bt,Ee(-.24,.06,.2)),{lift:.12,comps:["can","pim"]}),$t("can",Qe(rt,Ee(.18,0,-.08)),Qe(at,Ee(.05,.24,-.12)),{lift:.18,comps:["can","mot"]});let wt=ei.filter(A=>A.kind==="can");for(let A=0;A<8;A++)for(let F=0;F<2;F++)$t("sense",Qe(Ue,Ee(-.18+A*.02,-.01,F?.1:-.1)),Qe(Be,Ee(-.8+A*.235,.09,F?.31:-.31)),{lift:.04,comps:["bms","bat"]});ei.forEach(Di);let gn=4,fi=5,Lt=c(new Xe);Lt.setAttribute("position",new Dt(new Float32Array(gn*fi*3),3));let Ni=c(new ps({color:58879,size:.065,map:u,transparent:!0,depthWrite:!1,blending:Zn}));n.add(new $s(Lt,Ni));let bo=Array.from({length:gn},(A,F)=>({l:wt[F%wt.length],t:F/gn,dir:F%2?-1:1})),pi=0,mi=0,Ch=!0,rl=!1,Ss=null,Es=null,ol=null,al=null,Wg="DRIVE",an=null;function rr(A,F,Q){an={p0:i.position.clone(),t0:a.target.clone(),p1:A,t1:F,k:0,d:Q||.9}}let ll={iso:()=>rr(Ee(-4.6,4.6,4.6).multiplyScalar(Oi),Ee(0,.45,0)),top:()=>rr(Ee(.001,8.2*Oi,.02),Ee(0,.3,0)),home:()=>rr(r.pos.clone().sub(r.target).multiplyScalar(Oi).add(r.target),r.target.clone())},cl=new ao,hl=new Pe,Rh=()=>Object.values(Re).map(A=>A.hit).filter(Boolean),wo=()=>{},ul=()=>{},Ts=null;function dl(A){let F=e.getBoundingClientRect();hl.set((A.clientX-F.left)/F.width*2-1,-(A.clientY-F.top)/F.height*2+1),cl.setFromCamera(hl,i);let Q=cl.intersectObjects(Rh(),!1)[0];return Q?Q.object.userData.comp:null}let fl=A=>{if(A.buttons)return;let F=dl(A);So(F),wo(F,A.clientX,A.clientY)},pl=()=>{So(null),wo(null)},ml=A=>{Ts=[A.clientX,A.clientY]},gl=A=>{if(!Ts)return;let F=Math.hypot(A.clientX-Ts[0],A.clientY-Ts[1]);if(Ts=null,F<5){let Q=dl(A);ul(Q)}};e.addEventListener("pointermove",fl),e.addEventListener("pointerleave",pl),e.addEventListener("pointerdown",ml),e.addEventListener("pointerup",gl);function So(A){ol=A,e.style.cursor=A?"pointer":""}let Oi=1,ti=1,ni=1,Mt={x:12,y:34,s:84};function xl(){ti=Math.max(10,s.clientWidth),ni=Math.max(10,s.clientHeight),t.setSize(ti,ni,!1),i.aspect=ti/ni,i.updateProjectionMatrix(),ti<620?(Mt.s=64,Mt.x=ti-Mt.s-6,Mt.y=26):(Mt.s=84,Mt.x=12,Mt.y=ni-52-Mt.s);let A=Math.max(1,1.55/i.aspect);if(Math.abs(A-Oi)>.01){let F=i.position.clone().sub(a.target).multiplyScalar(A/Oi);i.position.copy(a.target).add(F),Oi=A}p.forEach(F=>F.resolution.set(ti,ni))}let _l=new ResizeObserver(xl);_l.observe(s),xl();let Vt=new P,Ph=new He(16777215),Fi=new He(lt.line2).lerp(new He(lt.muted),.3),Eo=new He(lt.cyan),To=0;function Lh(A,F){if(To+=F,an){an.k=Math.min(1,an.k+F/an.d);let pe=_h(an.k);i.position.lerpVectors(an.p0,an.p1,pe),a.target.lerpVectors(an.t0,an.t1,pe),an.k>=1&&(an=null)}a.update();let Q=mi;mi+=(pi-mi)*Math.min(1,F*4),Math.abs(pi-mi)<.001&&(mi=pi);let oe=_h(mi);Object.values(Re).forEach(pe=>pe.g.position.copy(pe.base).addScaledVector(pe.explode,oe)),O.position.y=oe*1.9,ae.uniforms.fade.value=1-oe*.55,ge.opacity=(rl?.4:0)*(1-oe*.6);let Se=O.position.y;ae.uniforms.uBodyY.value=Se,[H,G].forEach(pe=>{pe.userData.sh&&(pe.userData.sh.uniforms.uBodyY.value=Se)}),H.opacity=be*(1-oe*.5),G.opacity=.96*(1-oe*.8),G.depthWrite=oe<.05,Q!==mi&&ei.forEach(Di);let Me=y-.3+To*.5%1.6/1.6*(M-y+.6);ae.uniforms.scan.value=Me+O.position.x;for(let pe=0;pe<I.length;pe++){let en=Math.exp(-Math.pow((I[pe]-Me)/.16,2));me[pe*3]=Fi.r+(Eo.r-Fi.r)*en,me[pe*3+1]=Fi.g+(Eo.g-Fi.g)*en,me[pe*3+2]=Fi.b+(Eo.b-Fi.b)*en}ue.attributes.color.needsUpdate=!0;let Fe=A.rpm/60*2*Math.PI/9.5*.25;C.forEach(pe=>pe.rotation.z-=Fe*F),ct.rotation.z-=A.rpm/60*2*Math.PI*F*.05,Ze.forEach(pe=>{pe.rotation.z=ct.rotation.z+.4,pe.material.opacity=A.mode==="CHARGE"?.1:.9});let Ge=.25+.2*(.5+.5*Math.sin(To*2.2))*Math.min(1,Math.abs(A.ipack)/120);Object.values(Re).forEach(pe=>{let en=!Ss||Ss.includes(pe.id);pe.f+=((en?1:.14)-pe.f)*Math.min(1,F*7);let xn=ol===pe.id||al===pe.id?1:0;pe.hl+=(xn-pe.hl)*Math.min(1,F*10),pe.mats.forEach(Bt=>{Bt.m.opacity=Bt.op*pe.f,Bt.m.emissive&&(Bt.m.emissiveIntensity=(pe.id==="bat"?Ge:Bt.ei)+pe.hl*.9)}),pe.edgeMats.forEach(Bt=>{Bt.m.opacity=Math.min(1,Bt.op*pe.f+pe.hl*.3),Bt.m.color.copy(Bt.col).lerp(Ph,pe.hl*.55)})});let $e=pe=>!Es||Es.includes(pe),et=A.mode==="REGEN"?-1:1,yt=Math.min(1.4,.35+Math.abs(A.power)/9e4);ei.forEach(pe=>{let en=!Ss||pe.comps.some(ii=>Ss.includes(ii)),xn=pe.kind==="sense"?"can":pe.kind==="chg"?"hv":pe.kind,Bt=en&&$e(xn)?1:.12;if(pe.kind==="chg"&&(Bt*=A.mode==="CHARGE"?1:0),pe.f+=(Bt-pe.f)*Math.min(1,F*6),pe.mat.opacity=pe.op*Math.max(pe.kind==="chg"?0:.12,pe.f),pe.kind==="can"&&!Bg&&(pe.mat.dashOffset-=F*.25),!pe.n)return;let As=pe.kind==="chg"?A.mode==="CHARGE":pe.kind==="hv"||pe.kind==="ph"?A.mode!=="CHARGE":!0;pe.pmat.opacity=As?pe.f:0,pe.ph=(pe.ph+F*.45*yt*(pe.kind==="ph"?1.6:1)*et+10)%1;let Ao=pe.pg.attributes.position.array;for(let ii=0;ii<pe.n;ii++)pe.curve.getPoint((pe.ph+ii/pe.n)%1,Vt),Ao[ii*3]=Vt.x,Ao[ii*3+1]=Vt.y,Ao[ii*3+2]=Vt.z;pe.pg.attributes.position.needsUpdate=!0});let Qt=Lt.attributes.position.array;bo.forEach((pe,en)=>{pe.t+=F*.7,pe.t>1.25&&(pe.t=0,pe.l=wt[Math.random()*wt.length|0],pe.dir=Math.random()<.5?1:-1);for(let xn=0;xn<fi;xn++){let Bt=Math.min(1,Math.max(0,pe.t-xn*.025));pe.l.curve.getPoint(pe.dir>0?Bt:1-Bt,Vt);let As=(en*fi+xn)*3;Qt[As]=Vt.x,Qt[As+1]=Vt.y,Qt[As+2]=Vt.z}}),Lt.attributes.position.needsUpdate=!0,Ni.opacity=!Es||Es.includes("can")?.95:.15,t.render(n,i),B.quaternion.copy(i.quaternion).invert(),t.autoClear=!1,t.clearDepth(),t.setScissorTest(!0),t.setScissor(Mt.x,Mt.y,Mt.s,Mt.s),t.setViewport(Mt.x,Mt.y,Mt.s,Mt.s),t.render(w,V),t.setScissorTest(!1),t.setViewport(0,0,ti,ni),t.autoClear=!0}function Ih(A){let F=Re[A];return Vt.copy(F.anchor).add(F.g.position).project(i),{x:(Vt.x*.5+.5)*ti,y:(-Vt.y*.5+.5)*ni,behind:Vt.z>1}}function Dh(A){return Vt.copy(j[A]).applyQuaternion(B.quaternion).project(V),{x:Mt.x+(Vt.x*.5+.5)*Mt.s,y:ni-Mt.y-Mt.s+(-Vt.y*.5+.5)*Mt.s,behind:!1}}return{update:Lh,project:Ih,projectAxis:Dh,comps:Re,setFocus(A,F){Ss=A,Es=F},setHoverId(A){So(A)},setLocked(A){al=A},setExploded(A){pi=A?1:0},setXray(A){Ch=A,he.visible=A,te.visible=A,se.visible=!A},setWire(A){rl=A},setAuto(A){a.autoRotate=A},setTool(A){let F=$n;a.mouseButtons.LEFT=A==="pan"?F.PAN:A==="zoom"?F.DOLLY:F.ROTATE,a.touches.ONE=A==="pan"?Dn.PAN:Dn.ROTATE},view(A){(ll[A]||ll.home)()},zoomBy(A){let F=i.position.clone().sub(a.target).multiplyScalar(A);rr(a.target.clone().add(F),a.target.clone(),.4)},onHover(A){wo=A},onPick(A){ul=A},dispose(){_l.disconnect(),a.dispose(),e.removeEventListener("pointermove",fl),e.removeEventListener("pointerleave",pl),e.removeEventListener("pointerdown",ml),e.removeEventListener("pointerup",gl),l.forEach(A=>A.dispose&&A.dispose()),t.dispose()}}}var zn={grid:"#1e293b",grid2:"#263244",text:"#7d8a99",ink:"#e6edf3",cyan:"#22d3ee",orange:"#ff6a1a",violet:"#a78bfa"},Mh=21;function vh(s,e,t){let n=[s,s-2*Math.PI/3,s+2*Math.PI/3],i;if(t==="6-STEP")i=n.map(r=>Math.sin(r)>=0?.5:-.5);else{let r=t==="OVM"?Math.min(1.25,e*1.2):e*1.1547,a=n.map(c=>r*Math.sin(c)*.5),o=-(Math.max(...a)+Math.min(...a))/2;a=a.map(c=>Math.max(-.5,Math.min(.5,c+o)));let h=(s*Mh/(2*Math.PI)%1+1)%1,l=h<.5?-.5+2*h:1.5-2*h;i=a.map(c=>c>=l?.5:-.5)}return i[0]-(i[0]+i[1]+i[2])/3}function bh(s,e,t){let n=s.getContext("2d"),i=e.getContext("2d"),r=0,a=[],o=0,h=0,l=new Float32Array(64),c=new Float32Array(64);function f(d,u){let _=Math.min(2,window.devicePixelRatio||1),S=d.clientWidth,y=d.clientHeight;return(d.width!==Math.round(S*_)||d.height!==Math.round(y*_))&&(d.width=Math.round(S*_),d.height=Math.round(y*_)),u.setTransform(_,0,0,_,0,0),{w:S,h:y}}function p(d,u,_,S,y,M,b){d.strokeStyle=zn.grid,d.lineWidth=1,d.beginPath();for(let R=0;R<=M;R++){let L=Math.round(u+S*R/M)+.5;d.moveTo(L,_),d.lineTo(L,_+y)}for(let R=0;R<=b;R++){let L=Math.round(_+y*R/b)+.5;d.moveTo(u,L),d.lineTo(u+S,L)}d.stroke()}function m(){for(;a.length<600;){let d=30+(Math.random()*50|0);for(let u=0;u<12;u++)a.push(1);a.push(0);for(let u=0;u<d;u++)a.push(Math.random()<.5?0:1)}}function g(d,u){let{w:_,h:S}=f(s,n);n.clearRect(0,0,_,S);let y=34,M=8,b=[[6,.42],[.42,.8],[.8,.98]],R=y,L=_-y-M;p(n,R,6,L,S-12,10,8),n.font="600 10px JetBrains Mono, monospace",n.textAlign="right";let x=2.5,E=d.mode!=="CHARGE";r+=u*Math.min(6,.6+d.fe/120)*(E?1:0);let D=E?Math.min(1,Math.hypot(d.id,d.iq)/450):0,$=d.mode==="REGEN"?-1:1,W=6+(S-12)*.21,O=(S-12)*.17;n.fillStyle=zn.cyan,n.fillText("CH1",y-6,W+3),n.strokeStyle=zn.cyan,n.lineWidth=1.6,n.beginPath();for(let se=0;se<=L;se++){let fe=se/L*x*2*Math.PI+r,I=d.strat==="6-STEP"?.06*Math.sin(6*fe):.025*Math.sin(Mh*fe),U=W-O*(D*Math.sin(fe-($<0?Math.PI:.35))+I*D);se?n.lineTo(R+se,U):n.moveTo(R,U)}n.stroke();let z=6+(S-12)*.61,Y=(S-12)*.25;n.fillStyle=zn.orange,n.fillText("CH2",y-6,z+3),n.strokeStyle=zn.orange,n.lineWidth=1.1,n.globalAlpha=.9,n.beginPath();let K=null;for(let se=0;se<=L;se+=.5){let fe=se/L*x*2*Math.PI+r,I=E?vh(fe,d.m,d.strat):0,U=z-Y*I*1.4;K===null?n.moveTo(R+se,U):(U!==K&&n.lineTo(R+se,K),n.lineTo(R+se,U)),K=U}n.stroke(),n.globalAlpha=1,n.setLineDash([3,4]),n.strokeStyle="rgba(255,106,26,.55)",n.beginPath();for(let se=0;se<=L;se+=2){let fe=se/L*x*2*Math.PI+r,I=d.strat==="6-STEP"?2/Math.PI:d.m*1.1547*.5,U=z-Y*1.4*(E?I*Math.sin(fe):0);se?n.lineTo(R+se,U):n.moveTo(R,U)}n.stroke(),n.setLineDash([]);let ie=6+(S-12)*.86,q=6+(S-12)*.96;for(m(),o+=u*90;o>=1;)a.shift(),o-=1;n.fillStyle=zn.violet,n.fillText("BUS",y-6,(ie+q)/2+3),n.strokeStyle=zn.violet,n.lineWidth=1.2,n.beginPath();let ne=L/220;for(let se=0;se<220;se++){let fe=a[se]?ie:q,I=R+(se-o)*ne;se?n.lineTo(Math.max(R,I),fe):n.moveTo(Math.max(R,I),fe),n.lineTo(Math.max(R,I+ne),fe)}if(n.stroke(),h+=u,h>.15){h=0;let se=1024,fe=new Float32Array(se);for(let U=0;U<se;U++)fe[U]=E?vh(U/se*2*Math.PI,d.m,d.strat):0;for(let U=1;U<=64;U++){let ue=0,me=0;for(let ge=0;ge<se;ge++){let Te=2*Math.PI*U*ge/se;ue+=fe[ge]*Math.cos(Te),me-=fe[ge]*Math.sin(Te)}l[U-1]=2*Math.hypot(ue,me)/se}let I=0;for(let U=2;U<=64;U++)I+=l[U-1]*l[U-1];t&&t(l[0]>1e-4?Math.sqrt(I)/l[0]*100:0)}for(let se=0;se<64;se++)c[se]+=(l[se]-c[se])*Math.min(1,u*8);let ee=f(e,i);i.clearRect(0,0,ee.w,ee.h);let be=30,H=8,te=ee.w-be-8,ae=ee.h-30;p(i,be,H,te,ae,8,4);let he=se=>Math.max(0,(20*Math.log10(Math.max(1e-5,se/.64))+60)/60),G=te/64;for(let se=0;se<64;se++){let fe=he(c[se]);if(fe<=0)continue;let I=fe*ae;i.fillStyle=se===0?zn.cyan:zn.orange,i.globalAlpha=se===0?1:.85,i.fillRect(be+se*G+1,H+ae-I,Math.max(1,G-2),I)}i.globalAlpha=1,i.fillStyle=zn.text,i.font="500 9px JetBrains Mono, monospace",i.textAlign="center",[1,8,16,24,32,40,48,56,64].forEach(se=>i.fillText(se===1?"f\u2081":String(se),be+(se-.5)*G,ee.h-14)),i.textAlign="left",i.fillText("harmonic order \xB7 "+(E?d.fe.toFixed(0)+" Hz fundamental":"inverter idle"),be,ee.h-2),i.textAlign="right",i.fillText("0 dB",be-4,H+7),i.fillText("-60",be-4,H+ae)}return{draw:g}}function wh(){let s={t:0,mode:"DRIVE",rpm:3200,kmh:0,tq:0,id:0,iq:0,fe:0,m:0,strat:"SVPWM",vpack:398.4,ipack:-142.5,soc:78.4,tcell:34.2,dv:11,busload:62,fps:2600,ripple:4.6,jit:42,cpu:54,err:0,power:0},e=(t,n,i)=>t+(n-t)*i;return s.step=function(t){s.t+=t;let n=s.t,i=Math.min(1,t*1.5),r,a;s.mode==="DRIVE"?(r=4200+3e3*Math.sin(n*.11)+600*Math.sin(n*.37),a=150+45*Math.sin(n*.5)):s.mode==="REGEN"?(r=3800+2400*Math.sin(n*.09),a=-95-25*Math.sin(n*.6)):(r=0,a=0),s.rpm=Math.max(0,e(s.rpm,r,i));let o=s.rpm*2*Math.PI/60,h=Math.min(310,o>1?14e4/o:310);s.tq=e(s.tq,Math.sign(a)*Math.min(Math.abs(a),h),i),s.fe=s.rpm/60*4,s.kmh=s.rpm*.0131,s.iq=s.tq*1.35,s.id=s.rpm>4500?-40-(s.rpm-4500)/28:-.25*Math.abs(s.iq),s.m=s.mode==="CHARGE"?0:Math.min(1,.25+s.rpm/7400*.78),s.strat=s.mode==="CHARGE"?"IDLE":s.m<.907?"SVPWM":s.m<.985?"OVM":"6-STEP";let l=s.tq*o,c=.93;s.power=s.mode==="CHARGE"?38e3:l>0?l/c:l*c;let f=s.mode==="CHARGE"?95:-s.power/398.4;s.ipack=e(s.ipack,f,i),s.vpack=409.8+.08*s.ipack,s.soc+=s.ipack*s.vpack*t/(72e3*3600)*100*40,s.soc=Math.max(10,Math.min(98,s.soc)),s.tcell=e(s.tcell,30+Math.abs(s.ipack)/34+.3*Math.sin(n*.2),t*.3),s.dv=10+3*Math.sin(n*.13)+Math.abs(s.ipack)/80,s.ripple=s.mode==="CHARGE"?.6:2.1+Math.abs(s.ipack)/55+(s.strat==="6-STEP"?2.4:s.strat==="OVM"?1:0),s.busload=60+3*Math.sin(n*.7)+Math.random()*1.2,s.fps=2550+180*Math.sin(n*.9)+Math.random()*40,s.jit=40+18*Math.abs(Math.sin(n*1.7))+Math.random()*6,s.cpu=52+6*Math.sin(n*.6)+Math.random()*2,s.err=6*Math.sin(n*1.3)+(Math.random()-.5)*2},s}var jn={src:"assets/img/ev-xray-render.jpg",w:1170,h:752},Sh={can:{box:[346,24,196,60],a:[600,246]},vcu:{box:[712,24,178,60],a:[660,176]},pim:{box:[934,84,206,60],a:[805,243]},bms:{box:[42,174,204,102],a:[370,422]},bat:{box:[72,656,302,62],a:[495,606]},mot:{box:[852,656,292,62],a:[768,452]}},Eh={vcu:[655,182,58,26],pim:[775,266,62,36],mot:[830,356,72,48],bms:[372,428,84,42],can:[588,300,34,70],bat:[690,448,200,72]},kg=[{k:"can",pts:[[418,404],[480,396],[545,376],[562,332],[592,296],[626,262],[642,228],[652,192]],n:3,speed:.32},{k:"can",pts:[[668,192],[672,230],[700,256],[738,268]],n:2,speed:.45},{k:"hv",pts:[[640,430],[720,420],[800,404],[845,388],[846,368]],n:5,speed:.5},{k:"ph",pts:[[800,290],[812,312],[822,334]],n:3,speed:.9}],Hg="http://www.w3.org/2000/svg",Kn=(s,e,t)=>{let n=document.createElementNS(Hg,s);for(let i in e)n.setAttribute(i,e[i]);return t&&t.appendChild(n),n};function Th(s){let e=document.createElement("div");e.className="insp-render";let t=new Image;t.src=jn.src,t.alt="X-ray illustration of the electric vehicle: battery pack, BMS board, VCU, inverter and motor",t.draggable=!1,e.appendChild(t);let n=Kn("svg",{class:"insp-render-ov",viewBox:`0 0 ${jn.w} ${jn.h}`,preserveAspectRatio:"xMidYMid meet"});e.appendChild(n),s.insertBefore(e,s.querySelector("canvas"));let i={};Object.entries(Eh).forEach(([m,[g,d,u,_]])=>{let S=Kn("g",{class:"rr","data-id":m},n);Kn("ellipse",{cx:g,cy:d,rx:u+6,ry:_+6,class:"rr-o"},S),Kn("ellipse",{cx:g,cy:d,rx:u,ry:_,class:"rr-i"},S),i[m]=S});let r={};Object.entries(Sh).forEach(([m,g])=>{let d=Kn("g",{class:"ra","data-id":m},n);Kn("circle",{cx:g.a[0],cy:g.a[1],r:4.5,class:"ra-d"},d),r[m]={g:d,halo:Kn("circle",{cx:g.a[0],cy:g.a[1],r:6,class:"ra-h"},d)}});let a=kg.map(m=>{let g="M"+m.pts.map(_=>_.join(" ")).join(" L"),d=Kn("path",{d:g,class:"rf-p "+m.k},n),u=Array.from({length:m.n},()=>Kn("circle",{r:m.k==="can"?4:5,class:"rf-b "+m.k},n));return{...m,path:d,balls:u,len:0,ph:Math.random()}}),o={t:0,b:0};function h(){let m=s.clientWidth,g=s.clientHeight,d=Math.max(50,g-o.t-o.b),u=Math.min(m/jn.w,d/jn.h);return{s:u,x:(m-jn.w*u)/2,y:o.t+(d-jn.h*u)/2,vw:m,vh:g}}function l(m,g){o={t:m,b:g};let d=h();[t,n].forEach(u=>{u.style.left=d.x+"px",u.style.top=d.y+"px",u.style.width=jn.w*d.s+"px",u.style.height=jn.h*d.s+"px"})}function c(m,g){let d=s.getBoundingClientRect(),u=h();return[(m-d.left-u.x)/u.s,(g-d.top-u.y)/u.s]}function f(m,g){let[d,u]=c(m,g),_=null,S=1/0;return Object.entries(Eh).forEach(([y,[M,b,R,L]])=>{((d-M)/R)**2+((u-b)/L)**2<=1&&R*L<S&&(S=R*L,_=y)}),_}function p(m,g){let{focus:d,hovered:u,locked:_,mode:S,flowsOn:y,reduce:M,dt:b}=g;Object.entries(i).forEach(([L,x])=>{x.classList.toggle("on",!!d&&d.includes(L)),x.classList.toggle("hl",u===L||_===L)}),Object.entries(r).forEach(([L,x],E)=>{let D=d&&!d.includes(L);x.g.style.opacity=D?.3:1;let $=M?0:(m*.9+E*.17)%1;x.halo.setAttribute("r",(5+$*12).toFixed(1)),x.halo.style.opacity=M?0:((1-$)*.8).toFixed(2)});let R=S==="REGEN"?-1:1;a.forEach(L=>{L.len||(L.len=L.path.getTotalLength());let E=(L.k==="can"?!0:S!=="CHARGE")&&(!y||y.includes(L.k==="ph"?"ph":L.k));L.ph=M?L.ph:(L.ph+(L.k==="can"?1:R)*L.speed*b+10)%1,L.balls.forEach((D,$)=>{let W=(L.ph+$/L.n)%1,O=L.path.getPointAtLength(W*L.len);D.setAttribute("cx",O.x.toFixed(1)),D.setAttribute("cy",O.y.toFixed(1)),D.style.opacity=E?(Math.sin(W*Math.PI)*.95).toFixed(2):0})})}return{layer:e,rect:h,layout:l,pick:f,draw:p,LAYOUT:Sh}}var Mo={bat:{name:"HV BATTERY",code:"High Voltage Battery Pack \xB7 96S 14P \xB7 400 V class \xB7 72 kWh",desc:"Modular Li-ion cells in a structural, crash-tested housing, joined by high-power busbars.",domain:"T02",callout:{at:[-1.05,.95],lines:()=>["96S 14P \xB7 400 V class \xB7 72 kWh"]},params:s=>[["Pack voltage",s.vpack.toFixed(1)+" V"],["Pack current",s.ipack.toFixed(1)+" A"],["SOC",s.soc.toFixed(1)+" %"]]},bms:{name:"BMS",code:"Battery Management System \xB7 T.03",desc:"Thermal control and active balancing of the 96S cells, CAN-FD monitoring, safety-contactor management.",domain:"T03",accent:!0,callout:{at:[-1.1,-.72],lines:s=>[`<em>ACTIVE</em> \xB7 SOC ${s.soc.toFixed(1)} %`,"SOH 96.2 %","CONTACTORS: "+(s.mode==="CHARGE"?"CHARGE PATH":"CLOSED")]},params:s=>[["SOC | SOH",s.soc.toFixed(1)+" % | 96.2 %"],["Contactors",s.mode==="CHARGE"?"CHARGE PATH CLOSED":"MAIN CLOSED"],["Max cell temp",s.tcell.toFixed(1)+" \xB0C"]]},vcu:{name:"VCU",code:"Vehicle Control Unit \xB7 32-bit automotive MCU",desc:"Supervises the whole traction chain: torque management and energy arbitration. Master node of the CAN-FD network.",domain:"T05",callout:{at:[.15,-1.25],lines:()=>["MASTER CONTROLLER"]},params:s=>[["Vehicle state",s.mode==="CHARGE"?"CHARGING":"READY \xB7 "+s.mode],["Torque request",s.tq.toFixed(0)+" Nm"],["Task cycle","10 ms"]]},can:{name:"CAN / CAN-FD",code:"VCU \xB7 BMS \xB7 MCU",desc:"Arbitration at 500 kbit/s, data phase at 5 Mbit/s. Carries torque commands, power limits and diagnostics.",domain:"T06",callout:{at:[-.55,-1.25],lines:s=>["VCU \xB7 BMS \xB7 MCU \xB7 "+s.busload.toFixed(0)+" %"]},params:s=>[["Bus load",s.busload.toFixed(0)+" %"],["Frames / s",s.fps.toFixed(0)],["Error frames","0"]]},pim:{name:"INVERTER / PIM",code:"Power Integration Module \xB7 SVPWM 12 kHz \xB7 6-step",desc:"Three-phase DC/AC conversion, IGBT / SiC gate drive and phase-current control.",domain:"T04",callout:{at:[1.05,-1.05],lines:s=>[(s.strat==="6-STEP"?"6-STEP":s.strat+" 12 kHz")+" \xB7 6-step"]},params:s=>[["Modulation",s.strat+" \xB7 M "+s.m.toFixed(2)],["Switching freq.",s.strat==="6-STEP"?"6 \xD7 f_e":"12 kHz"],["DC-link ripple",s.ripple.toFixed(2)+" V pk-pk"]]},mot:{name:"IPMSM",code:"Interior Permanent Magnet Synchronous Motor \xB7 FOC \xB7 140 kW",desc:"Permanent-magnet traction motor, 310 Nm peak torque, flux weakening at high speed.",domain:"T04",callout:{at:[1.05,.95],lines:s=>["FOC \xB7 140 kW \xB7 FLUX WEAKENING",s.rpm.toFixed(0)+" rpm \xB7 "+s.tq.toFixed(0)+" Nm"]},params:s=>[["Speed",s.rpm.toFixed(0)+" rpm"],["Torque",s.tq.toFixed(0)+" Nm"],["i_d / i_q",`${s.id.toFixed(0)} / ${s.iq.toFixed(0)} A`]]}},nt=(s,e,t,n,i)=>({label:s,val:e,status:t,frac:n,col:i}),Vg=[{id:"T01",name:"EV POWERTRAIN",status:"POWERTRAIN ACTIVE",comps:["bat","pim","mot"],flows:["hv","ph"],tele:[nt("Battery power",s=>(s.vpack*s.ipack/1e3).toFixed(1)+" kW",s=>s.ipack<0?"DISCHARGE":"CHARGE / REGEN",s=>Math.abs(s.vpack*s.ipack)/14e4,"hv"),nt("Motor speed",s=>s.rpm.toFixed(0)+" rpm",s=>s.rpm>4500?"FLUX WEAKENING":"MTPA",s=>s.rpm/12e3,"sig"),nt("Motor torque",s=>s.tq.toFixed(0)+" Nm",()=>"FOC",s=>Math.abs(s.tq)/320,"sig"),nt("Vehicle speed",s=>s.kmh.toFixed(0)+" km/h",()=>"DRIVE CYCLE",s=>s.kmh/180,"vio")]},{id:"T02",name:"HV VALIDATION",status:"HV CHECK ACTIVE",comps:["bat","pim"],flows:["hv"],tele:[nt("DC-link voltage",s=>s.vpack.toFixed(1)+" V",()=>"WITHIN WINDOW",s=>(s.vpack-300)/150,"hv"),nt("DC-link ripple",s=>s.ripple.toFixed(2)+" V pk-pk",s=>s.ripple<6?"PASS":"CHECK",s=>s.ripple/12,"sig"),nt("Dominant harmonic",s=>(s.fe*6/1e3).toFixed(2)+" kHz",()=>"6 \xB7 f_e",s=>s.fe*6/4e3,"sig"),nt("Insulation",()=>"> 500 k\u03A9",()=>"NOMINAL",()=>.9,"vio")]},{id:"T03",name:"BMS",status:"BMS ACTIVE",comps:["bat","bms"],flows:["hv","can"],tele:[nt("Pack voltage",s=>s.vpack.toFixed(1)+" V",()=>"96S",s=>(s.vpack-300)/150,"hv"),nt("Max cell temp",s=>s.tcell.toFixed(1)+" \xB0C",s=>s.tcell<45?"NOMINAL":"DERATE",s=>s.tcell/60,"sig"),nt("Current",s=>s.ipack.toFixed(1)+" A",s=>s.ipack<0?"DISCHARGE":"CHARGE",s=>Math.abs(s.ipack)/400,"hv"),nt("CAN bus load",s=>s.busload.toFixed(0)+" %",()=>"CAN-FD 5 Mbps",s=>s.busload/100,"vio")]},{id:"T04",name:"IPMSM CONTROL",status:"FOC ACTIVE",comps:["pim","mot"],flows:["ph"],tele:[nt("Speed",s=>s.rpm.toFixed(0)+" rpm",s=>s.rpm>4500?"FLUX WEAKENING":"MTPA",s=>s.rpm/12e3,"sig"),nt("i_d / i_q",s=>`${s.id.toFixed(0)} / ${s.iq.toFixed(0)} A`,()=>"CURRENT LOOP",s=>Math.abs(s.iq)/450,"sig"),nt("Modulation",s=>s.strat,s=>"M = "+s.m.toFixed(2),s=>s.m/1.1,"hv"),nt("Electrical freq.",s=>s.fe.toFixed(0)+" Hz",()=>"4 POLE PAIRS",s=>s.fe/800,"vio")]},{id:"T05",name:"EMBEDDED C",status:"FIRMWARE ACTIVE",comps:["bms","vcu"],flows:["can"],tele:[nt("Main task",()=>"10 ms",s=>"jitter "+s.jit.toFixed(0)+" \xB5s",s=>s.jit/200,"sig"),nt("CPU load",s=>s.cpu.toFixed(0)+" %",()=>"NOMINAL",s=>s.cpu/100,"hv"),nt("Flash / RAM",()=>"61 % / 48 %",()=>"BUILD OK",()=>.61,"vio"),nt("Watchdog",()=>"SERVICED",()=>"NO RESET",()=>1,"sig")]},{id:"T06",name:"CAN / CAN-FD",status:"BUS ACTIVE",comps:["vcu","bms","pim","can"],flows:["can"],tele:[nt("Bus load",s=>s.busload.toFixed(0)+" %",()=>"CAN-FD",s=>s.busload/100,"vio"),nt("Bit rate",()=>"500 k / 5 M",()=>"ARB / DATA",()=>.5,"sig"),nt("Frames / s",s=>s.fps.toFixed(0),()=>"3 NODES",s=>s.fps/4e3,"sig"),nt("Error frames",()=>"0",()=>"ERROR ACTIVE",()=>0,"hv")]},{id:"T07",name:"CONTROL SYSTEMS",status:"LOOPS ACTIVE",comps:["vcu","pim","mot"],flows:["ph","can"],tele:[nt("Speed error",s=>s.err.toFixed(1)+" rpm",()=>"PI SPEED LOOP",s=>Math.abs(s.err)/50,"sig"),nt("Current loop BW",()=>"1.2 kHz",()=>"PI d/q",()=>.6,"sig"),nt("Torque tracking",s=>s.tq.toFixed(0)+" Nm",()=>"TRACKING",s=>Math.abs(s.tq)/320,"hv"),nt("Voltage limit",s=>(s.m*100/1.1).toFixed(0)+" %",()=>"POLAR LIMITER",s=>s.m/1.1,"vio")]},{id:"T08",name:"MATLAB / SIMULINK",status:"MODEL SYNC",comps:["bat","bms","vcu","can","pim","mot"],flows:["hv","ph","can"],tele:[nt("Solver step",()=>"50 \xB5s",()=>"FIXED STEP",()=>.5,"sig"),nt("Sim time",s=>s.t.toFixed(1)+" s",()=>"RUNNING",s=>s.t%60/60,"hv"),nt("Logged signals",()=>"741",()=>"TO DASHBOARD",()=>.74,"vio"),nt("Model",()=>"EV powertrain",()=>"MIL",()=>1,"sig")]}],sr=Object.fromEntries(Vg.map(s=>[s.id,s]));function Gg(){try{let s=document.createElement("canvas");return!!(s.getContext("webgl2")||s.getContext("webgl"))}catch{return!1}}function Ah(){let s=document.getElementById("inspector");if(!s)return;let e=I=>s.querySelector(I),t=I=>[...s.querySelectorAll(I)],n=e("#inspView"),i=e("#inspCanvas");if(!Gg()){s.classList.add("no-webgl");return}let r=matchMedia("(prefers-reduced-motion: reduce)").matches,a=wh(),o=yh(n,i),h=e("#inspThd"),l=bh(e("#inspScope"),e("#inspFft"),I=>{h.textContent="THD "+I.toFixed(1)+" %"}),c="T03",f=null,p=t(".insp-card");function m(I){c=I;let U=sr[I];p.forEach(ue=>{let me=ue.dataset.t===I;ue.setAttribute("aria-pressed",me),ue.querySelector(".st").textContent=me?U.status:""}),o.setFocus(I==="T08"?null:U.comps,U.flows),S=I==="T08"?null:U.comps,y=U.flows,e("#teleHead").innerHTML=`LIVE TELEMETRY <span>// T.${I.slice(1)} ${U.name}</span>`,e("#teleRows").innerHTML=U.tele.map((ue,me)=>`<div class="tm-row" data-c="${ue.col}"><div class="tm-k">${ue.label}<em data-s="${me}"></em></div><div class="tm-v" data-v="${me}">\u2014</div><div class="tm-bar"><i data-b="${me}"></i></div></div>`).join(""),t("#teleSchem [data-n]").forEach(ue=>ue.classList.toggle("on",I==="T08"||U.comps.includes(ue.dataset.n))),t(".insp-lbl").forEach(ue=>ue.classList.toggle("dim",I!=="T08"&&!U.comps.includes(ue.dataset.id))),d(!0)}p.forEach(I=>I.addEventListener("click",()=>{f=null,o.setLocked(null),m(I.dataset.t)}));let g=0;function d(I){sr[c].tele.forEach((ue,me)=>{let ge=s.querySelector(`[data-v="${me}"]`),Te=s.querySelector(`[data-s="${me}"]`),Ve=s.querySelector(`[data-b="${me}"]`);ge&&(ge.textContent=ue.val(a),Te.textContent=ue.status(a),Ve.style.width=Math.max(2,Math.min(100,ue.frac(a)*100))+"%")}),e("#inspModeOut").textContent=a.mode==="DRIVE"?"DISCHARGE \xB7 MOTORING":a.mode==="REGEN"?"REGENERATION":"AC CHARGING"}let u=Th(n),_=!1,S=sr.T03.comps,y=sr.T03.flows,M=null;function b(I){_=I,n.classList.toggle("is-3d",I),n.classList.toggle("is-render",!I),t("[data-vmode]").forEach(U=>U.setAttribute("aria-pressed",U.dataset.vmode==="3d"===I)),I&&(R=performance.now())}let R=0;t("[data-vmode]").forEach(I=>I.addEventListener("click",()=>b(I.dataset.vmode==="3d"))),u.layer.addEventListener("pointermove",I=>{let U=u.pick(I.clientX,I.clientY);M=U,u.layer.style.cursor=U?"pointer":"grab",U?te(U,null,I.clientX,I.clientY):ae()}),u.layer.addEventListener("pointerleave",()=>{M=null,ae()});let L=null;u.layer.addEventListener("pointerdown",I=>{L=[I.clientX,I.clientY]}),u.layer.addEventListener("pointerup",I=>{if(!L)return;let U=Math.hypot(I.clientX-L[0],I.clientY-L[1]);L=null,U<5&&he(u.pick(I.clientX,I.clientY))}),u.layer.addEventListener("pointermove",I=>{L&&Math.hypot(I.clientX-L[0],I.clientY-L[1])>8&&(L=null,M=null,ae(),b(!0))}),u.layer.addEventListener("wheel",I=>{I.preventDefault(),b(!0)},{passive:!1}),b(!1);let x={explode:!1,xray:!0,wire:!1,auto:!r};function E(){t("[data-tog]").forEach(I=>I.setAttribute("aria-pressed",x[I.dataset.tog]))}t("[data-tool]").forEach(I=>I.addEventListener("click",()=>{b(!0),t("[data-tool]").forEach(U=>U.setAttribute("aria-pressed",U===I)),o.setTool(I.dataset.tool)})),t("[data-view]").forEach(I=>I.addEventListener("click",()=>{b(!0),o.view(I.dataset.view)})),t("[data-tog]").forEach(I=>I.addEventListener("click",()=>{let U=I.dataset.tog;b(!0),x[U]=!x[U],U==="explode"&&o.setExploded(x[U]),U==="xray"&&o.setXray(x[U]),U==="wire"&&o.setWire(x[U]),U==="auto"&&o.setAuto(x[U]),E()})),t("[data-zoom]").forEach(I=>I.addEventListener("click",()=>{b(!0),o.zoomBy(+I.dataset.zoom)})),e('[data-act="reset"]').addEventListener("click",()=>{Object.assign(x,{explode:!1,xray:!0,wire:!1}),o.setExploded(!1),o.setXray(!0),o.setWire(!1),t("[data-tool]").forEach(I=>I.setAttribute("aria-pressed",I.dataset.tool==="orbit")),o.setTool("orbit"),o.view("home"),E(),b(!1)}),i.addEventListener("pointerdown",()=>{x.auto&&(x.auto=!1,o.setAuto(!1),E())}),o.setAuto(x.auto),E(),t("[data-mode]").forEach(I=>I.addEventListener("click",()=>{a.mode=I.dataset.mode,t("[data-mode]").forEach(U=>U.setAttribute("aria-pressed",U===I)),d(!0)}));let D=e("#inspLabels"),$="http://www.w3.org/2000/svg",W=document.createElementNS($,"svg");W.setAttribute("class","insp-leaders"),D.appendChild(W);let O=Object.entries(Mo).map(([I,U])=>{let ue=document.createElement("button");ue.type="button",ue.className="insp-lbl"+(U.accent?" acc":"")+(U.callout.at[0]>.5?" r":""),ue.dataset.id=I,ue.innerHTML=`<b>${U.name}</b><span class="co-l"></span>`;let me=document.createElementNS($,"path");me.setAttribute("class","ld"+(U.accent?" acc":"")),W.appendChild(me);let ge=document.createElementNS($,"circle");ge.setAttribute("r","3.2"),ge.setAttribute("class","ldot"+(U.accent?" acc":"")),W.appendChild(ge);let Te=document.createElementNS($,"circle");return Te.setAttribute("r","8"),Te.setAttribute("class","lhalo"+(U.accent?" acc":"")),W.appendChild(Te),ue.addEventListener("pointerenter",()=>{o.setHoverId(I),te(I,ue)}),ue.addEventListener("pointerleave",()=>{o.setHoverId(null),ae()}),ue.addEventListener("focus",()=>{o.setHoverId(I),te(I,ue)}),ue.addEventListener("blur",()=>{o.setHoverId(null),ae()}),ue.addEventListener("click",()=>he(I)),D.appendChild(ue),{id:I,el:ue,path:me,dot:ge,halo:Te,lines:ue.querySelector(".co-l"),c:U}});function z(){O.forEach(I=>{I.lines.innerHTML=I.c.callout.lines(a).map(U=>`<span>${U}</span>`).join("")})}function Y(I){let U=n.clientWidth,ue=n.clientHeight;W.setAttribute("viewBox",`0 0 ${U} ${ue}`);let me=U<620,ge=e(".insp-tools").offsetHeight+18;if(!_){u.layout(ge-10,30);let Te=u.rect();O.forEach(Ve=>{let tt=u.LAYOUT[Ve.id];if(!tt)return;let[gt,je,qe,xt]=tt.box;Ve.el.classList.add("rnd"),Ve.el.style.visibility=me&&Ve.el.classList.contains("dim")?"hidden":"",Ve.el.style.width="",Ve.el.style.minWidth=Math.max(110,qe*Te.s)+"px",Ve.el.style.transform=`translate(${(Te.x+gt*Te.s).toFixed(1)}px, ${(Te.y+je*Te.s).toFixed(1)}px)`,Ve.path.setAttribute("d",""),Ve.dot.style.display=Ve.halo.style.display="none"});return}O.forEach(Te=>{Te.el.classList.remove("rnd"),Te.el.style.width="",Te.el.style.minWidth="";let Ve=o.project(Te.id),tt=Te.c.callout.at,gt=tt[0]>.5,je=Te.el.offsetWidth,qe=Te.el.offsetHeight,xt=U*(.5+tt[0]*(me?.36:.42)),vt=ue*(.52+tt[1]*(me?.3:.33));gt&&(xt-=je),xt=Math.max(10,Math.min(U-je-10,xt)),vt=Math.max(ge,Math.min(ue-qe-30,vt)),Te.el.style.transform=`translate(${xt.toFixed(1)}px, ${vt.toFixed(1)}px)`;let T=gt?xt-4:xt+je+4,v=vt+9,X=T+(gt?-22:22),re=Ve.behind||me&&Te.el.classList.contains("dim");Te.el.style.visibility=re?"hidden":"",Te.path.setAttribute("d",re?"":`M${Ve.x.toFixed(1)} ${Ve.y.toFixed(1)} L${X.toFixed(1)} ${v.toFixed(1)} L${T.toFixed(1)} ${v.toFixed(1)}`),Te.dot.setAttribute("cx",Ve.x.toFixed(1)),Te.dot.setAttribute("cy",Ve.y.toFixed(1)),Te.dot.style.display=Te.halo.style.display=re?"none":"";let ce=((I*.9+tt[0])%1+1)%1;Te.halo.setAttribute("cx",Ve.x.toFixed(1)),Te.halo.setAttribute("cy",Ve.y.toFixed(1)),Te.halo.setAttribute("r",(4+ce*10).toFixed(1)),Te.halo.style.opacity=r?0:(1-ce)*.8;let xe=Te.el.classList.contains("dim");[Te.path,Te.dot,Te.halo].forEach(Ne=>Ne.style.opacity=xe?.25:"")})}let K=["X","Y","Z"].map(I=>({k:I,el:e("#ax"+I)})),ie=e("#inspTip"),q=null,ne=null,ee=0;function be(){if(!q)return;let I=Mo[q];ie.innerHTML=`<div class="tt-h"><b>${I.name}</b><span>${I.code}</span></div><p>${I.desc}</p><dl>${I.params(a).map(([U,ue])=>`<div><dt>${U}</dt><dd>${ue}</dd></div>`).join("")}</dl><div class="tt-f">${f===q?"\u25CF LOCKED \xB7 click empty space to release":"click to lock \xB7 "+I.domain.replace("T","T.")}</div>`}function H(){if(!q||!ne)return;let I=n.getBoundingClientRect(),U=ie.offsetWidth,ue=ie.offsetHeight,me=ne.x-I.left+16,ge=ne.y-I.top+16;me+U>I.width-8&&(me=ne.x-I.left-U-16),ge+ue>I.height-8&&(ge=I.height-ue-8),ie.style.transform=`translate(${Math.max(8,me)}px, ${Math.max(44,ge)}px)`}function te(I,U,ue,me){if(q!==I&&(q=I,be()),U){let ge=U.getBoundingClientRect();ne={x:ge.right,y:ge.top}}else ne={x:ue,y:me};ie.hidden=!1,H()}function ae(){if(f){q=f,be();return}q=null,ie.hidden=!0}o.onHover((I,U,ue)=>{I?te(I,null,U,ue):ae()});function he(I){f=I,o.setLocked(I),I?(m(Mo[I].domain),be()):(ie.hidden=!0,q=null)}o.onPick(I=>he(I));let G=!0,se=performance.now();new IntersectionObserver(I=>I.forEach(U=>G=U.isIntersecting),{rootMargin:"100px"}).observe(s);function fe(I){let U=Math.min(.05,(I-se)/1e3);se=I,G&&!document.hidden&&(a.step(U),_?o.update(a,U):u.draw(I/1e3,{focus:S,hovered:M,locked:f,mode:a.mode,flowsOn:y,reduce:r,dt:U}),l.draw(a,U),Y(I/1e3),K.forEach(ue=>{let me=o.projectAxis(ue.k);ue.el.style.transform=`translate(${me.x.toFixed(1)}px, ${me.y.toFixed(1)}px)`}),g+=U,g>.15&&(g=0,d(),z(),q&&be()),H()),requestAnimationFrame(fe)}m(c),z(),requestAnimationFrame(fe),window.addEventListener("pagehide",()=>o.dispose(),{once:!0})}document.readyState==="loading"?document.addEventListener("DOMContentLoaded",Ah):Ah();})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
