(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();let Nm=null;function c_(n){Nm=n,typeof window<"u"&&f_()}function h_(){return typeof window<"u"&&typeof window.BoardSDK<"u"}function vr(){if(!window.BoardSDK)throw new Error("BoardSDK bridge not available. Are you running inside a Board WebView?");return window.BoardSDK}function f_(){window.__board||(window.__board={_pending:new Map,resolve(n,t){const e=this._pending.get(n);e&&(this._pending.delete(n),e.resolve(JSON.parse(t)))},reject(n,t){const e=this._pending.get(n);e&&(this._pending.delete(n),e.reject(new Error(t)))},onPauseResult(n){Nm?.(n)}})}var Gf;(function(n){n[n.Finger=0]="Finger",n[n.Glyph=1]="Glyph",n[n.Blob=2]="Blob"})(Gf||(Gf={}));var yr;(function(n){n[n.None=0]="None",n[n.Began=1]="Began",n[n.Moved=2]="Moved",n[n.Ended=3]="Ended",n[n.Canceled=4]="Canceled",n[n.Stationary=5]="Stationary"})(yr||(yr={}));var gp;(function(n){n.Profile="profile",n.Guest="guest",n.AI="ai"})(gp||(gp={}));const xa=new Map;let Co=[],go=!1;function u_(n){return{contactId:n.id,x:n.x,y:n.y,orientation:n.o,type:n.t,phase:n.p,glyphId:n.g,isTouched:n.touched===1}}function d_(n){const t=new DataView(n),e=t.getInt32(8,!0),i=[];for(let s=0;s<e;s++){const r=12+s*36;i.push({contactId:t.getInt32(r,!0),x:t.getFloat32(r+4,!0),y:t.getFloat32(r+8,!0),orientation:t.getFloat32(r+12,!0),type:t.getInt32(r+16,!0),phase:t.getInt32(r+20,!0),glyphId:t.getInt32(r+24,!0),isTouched:t.getInt32(r+28,!0)===1})}return i}function p_(n){let t;if(n.data instanceof ArrayBuffer)t=d_(n.data);else if(typeof n.data=="string")t=(JSON.parse(n.data).c??[]).map(u_);else return;const e=new Set;for(const s of t)s.phase===yr.Ended||s.phase===yr.Canceled?xa.delete(s.contactId):(xa.set(s.contactId,s),e.add(s.contactId));for(const[s,r]of xa)e.has(s)||(r.phase=yr.Stationary);const i=Array.from(xa.values());for(const s of Co)s(i)}const m_={subscribe(n){Co.push(n),!go&&window.boardTouch&&(window.boardTouch.onmessage=p_,window.boardTouch.postMessage("subscribe"),go=!0)},unsubscribe(n){Co=Co.filter(t=>t!==n),Co.length===0&&go&&window.boardTouch&&(window.boardTouch.postMessage("unsubscribe"),go=!1)},getContacts(){return Array.from(xa.values())},getContactsByType(n){return Array.from(xa.values()).filter(t=>t.type===n)},get isSubscribed(){return go}};function g_(n){return Array.isArray(n)?n.map(t=>({id:typeof t.id=="string"?t.id:"",value:typeof t.value=="number"?t.value:0})):[]}const v_={RESUME:"resume",EXIT_GAME_UNSAVED:"quit",EXIT_GAME_SAVED:"save_and_quit",CUSTOM_ACTION:"custom_button"};function Fm(n){const t=typeof n.action=="string"?n.action:"",e={action:v_[t]??t};return typeof n.customButtonId=="string"&&(e.customButtonId=n.customButtonId),Array.isArray(n.audioTracks)&&(e.audioTracks=g_(n.audioTracks)),e}const Wf=new Set;function __(n){const t=JSON.parse(n),e=Fm(t);Wf.forEach(i=>i(e))}c_(__);const M_={setContext(n){vr().setPauseContext(JSON.stringify(n))},updateContext(n){vr().updatePauseContext(JSON.stringify(n))},clearContext(){vr().clearPauseContext()},onResult(n){return Wf.add(n),()=>{Wf.delete(n)}},pollResult(){const n=vr().getPauseResult();return!n||n==="null"?null:Fm(JSON.parse(n))}},S_={quit(){vr().quit()},showProfileSwitcher(){vr().showProfileSwitcher()},hideProfileSwitcher(){vr().hideProfileSwitcher()}},Yr={input:m_,pause:M_,application:S_,get isOnDevice(){return h_()}},x_=n=>n;class dn{constructor(t,e,i){this.gameMapWidth=t,this.gameMapHeight=e,this.blockSize=i,this._width=this.convertToBlockCount(this.gameMapWidth),this._height=this.convertToBlockCount(this.gameMapHeight),this.clear()}_width;_height;data=[];get width(){return this._width}get height(){return this._height}get(t,e){const i=this.toIndex(t,e);return this.data[i]}set(t,e,i){const s=this.toIndex(t,e);this.data[s]=i}worldGet(t,e){const{x:i,y:s}=this.toBlockCoordinate(t,e);return this.get(i,s)}worldSet(t,e,i){const{x:s,y:r}=this.toBlockCoordinate(t,e);this.set(s,r,i)}clear(){this.forEach((t,e)=>this.set(t,e,0))}copyFrom(t,e=x_){this.hasIncompatibleDimensions(t)&&console.warn("Copying from incompatible blockMap!"),this.forEach((i,s)=>this.set(i,s,e(t.get(i,s))))}forEach(t){const e=this.width,i=this.height;for(let s=0;s<e;s++)for(let r=0;r<i;r++)t(s,r)}convertToBlockCount(t){return Math.floor((t+this.blockSize-1)/this.blockSize)}hasIncompatibleDimensions(t){return t.gameMapHeight!==this.gameMapHeight||t.gameMapWidth!==this.gameMapWidth||t.blockSize!==this.blockSize}toBlockCoordinate(t,e){const i=this.toBlockIndex(t),s=this.toBlockIndex(e);return{x:i,y:s}}toBlockIndex(t){return Math.floor(t/this.blockSize)}toIndex(t,e){return this.width*e+t}}function E_(n,t=nd){return(t()&n)===0}function b_(n,t=ed){const e=t(n),i=t(n);return Math.min(e,i)}function ed(n,t=Math){return t.floor(t.random()*(n+1))}function nd(n=ed){return n(65535)}function y_(n=nd){const t=n();return t<32768?t:-65536+t}const $={getChance:E_,getERandom:b_,getRandom:ed,getRandom16:nd,getRandom16Signed:y_},vp=0,rs=32768,Ne=16384,ge=8192,ot=4096,ln=2048,Ka=1024,km=ot|ge,Bo=ot|ge|Ne,qc=ge|Ne,T_=ln|Ne|ge,w_=rs|Ne|ge|ot|ln|Ka,Bm=1024,Yc=Bm-1,_e=0,st=2,Kt=3,an=4,A_=5,R_=20,C_=st,id=R_,sl=21,qo=sl,zm=37,P_=39,Vm=P_,Ca=40,Cs=43,Br=44,sd=47,Hs=48,Hm=51,Ja=52,Yo=56,Gm=Yo,L_=63,rn=64,Ce=rn,Mn=65,mi=66,zo=67,D_=68,I_=69,U_=70,O_=71,N_=72,F_=73,k_=74,B_=75,Vo=76,gi=77,gn=78,as=79,rd=80,Ys=95,ad=144,Qa=206,Ii=208,Ji=209,Qi=210,Ho=211,z_=212,V_=213,H_=214,G_=215,W_=216,X_=217,$_=218,q_=219,Wm=220,Qe=221,Un=222,Mi=Ii,Y_=Un,In=224,ki=225,Ui=226,Go=227,j_=228,Z_=229,K_=230,J_=231,Q_=232,t1=233,e1=234,n1=235,Xm=236,Rn=237,qe=238,os=In,od=238,Gs=240,js=244,jo=249,jc=jo,uh=260,Pr=265,i1=405,ka=409,s1=418,ld=423,dh=427,Zc=436,rl=612,ph=616,r1=620,Lr=625,ls=693,ts=698,a1=708,o1=709,_p=711,Oe=716,cd=745,vi=750,Xf=760,l1=761,hd=765,c1=770,mh=774,$m=779,Oi=784,gh=800,h1=811,ii=816,fd=826,f1=827,Si=828,qm=829,Ym=830,jm=831,Zm=832,Ds=840,u1=844,to=860,al=867,d1=916,Wh=924,ud=932,p1=940,cs=948,Km=949,Jm=950,Qm=951,m1=956,g1=1018,tg=1024,Tr=-1;class En{value;constructor(t=_e,e=0){this.validateArguments(t,e,"Tile constructor"),this.value=t|e}getValue(){return this.valueFromCombinedValue(this.value)}getFlags(){return this.flagsFromCombinedValue(this.value)}getRawValue(){return this.value}addFlags(t){this.validateFlags(t,"addFlags"),t!==vp&&(this.value|=t)}setValue(t){if(t<Tr)throw new Error(`setValue called with out-of-range value ${t}`);const e=this.valueFromCombinedValue(t),i=this.flagsToSetFromCombinedValue(t);this.set(e,i)}setFlags(t){this.validateFlags(t,"setFlags");const e=this.value&-64513;this.value=e|t}removeFlags(t){this.validateFlags(t,"removeFlags"),t!==vp&&(this.value&=~t)}setFrom(t){this.value=t.value}set(t,e){this.validateArguments(t,e,"set"),this.value=t|e}isAnimated(){return this.checkBits(ln)}isBulldozable(){return this.checkBits(ot)}isConductive(){return this.checkBits(Ne)}isCombustible(){return this.checkBits(ge)}isPowered(){return this.checkBits(rs)}isZone(){return this.checkBits(Ka)}toString(){const e=["animated","bulldozable","combustible","conductive","powered","zone"].map(s=>this.getQualityText(s)).join(", ");return`Tile# ${this.getValue()}: ${e}`}getQualityText(t){const e=this.predicateForQuality(t),i=this[e]();return`${t}: ${this.summariseBoolean(i)}`}predicateForQuality(t){return`is${t[0].toUpperCase()}${t.slice(1)}`}summariseBoolean(t){return t?"✔":"✘"}valueFromCombinedValue(t){return t&Yc}flagsFromCombinedValue(t){return t&w_}flagsToSetFromCombinedValue(t){const e=this.flagsFromCombinedValue(t);return e>0?e:this.getFlags()}checkBits(t){return(this.value&t)>0}validateArguments(t,e,i){this.validateValue(t,i),this.validateFlags(e,i)}validateValue(t,e){if(this.valueIsInvalid(t))throw new Error(`${e} called with out-of-range value ${t}`)}validateFlags(t,e){if(this.flagsAreInvalid(t))throw new Error(`${e} called with out-of-range flags 0x${t.toString(16)}`)}valueIsInvalid(t){return t<Tr||t>=tg}flagsAreInvalid(t){return t!==0&&(t<Bm||(t&-64513)!==0)}}var Ei=function(n){return function(t){return t instanceof En&&(t=t.getValue()),n.call(null,t)}},v1=Ei(function(n){return n>=A_&&n<=sd||n>=Mi+2&&n<=Mi+12||n>=to&&n<=al+2}),eg=Ei(function(n){return n>=ld&&n<rl}),_1=function(n){return n.isZone()&&eg(n)},M1=Ei(function(n){return n>=Ce&&n<=Qa||n>=Qe&&n<=od}),S1=Ei(function(n){return n>=Gm&&n<Ce}),x1=Ei(function(n){return n>=Hs&&n<Hm}),ng=Ei(function(n){return n>=rl&&n<ls}),E1=function(n){return n.isZone()&&ng(n)},b1=Ei(function(n){return n>=to&&n<=al}),y1=Ei(function(n){return n>=os&&n<Gs}),ig=Ei(function(n){return n>=Gs&&n<i1}),T1=function(n){return n.isZone()&&ig(n)},w1=Ei(function(n){return n>=Ce&&n<Mi}),A1=Ei(function(n){return n>=Ce&&n<=Qa+1?(n&15)+64:n}),R1=function(){return new En(Yo+($.getRandom16()&3),ln)},C1=function(){return new En(Br+($.getRandom16()&3),ot)},Ct={canBulldoze:v1,isCommercial:eg,isCommercialZone:_1,isDriveable:M1,isFire:S1,isFlood:x1,isIndustrial:ng,isIndustrialZone:E1,isManualExplosion:b1,isRail:y1,isResidential:ig,isResidentialZone:T1,isRoad:w1,normalizeRoad:A1,randomFire:R1,randomRubble:C1};class Zs{constructor(t){this.name=t}oppositeDirection(){return this.transform(4)}rotateClockwise(){return this.transform(1)}rotateCounterClockwise(){return this.transform(Wo.length-1)}toString(){return this.name}transform(t){const i=P1(this)+t;return Wo[i%Wo.length]}}const vh=Object.freeze(new Zs("NORTH")),sg=Object.freeze(new Zs("NORTHEAST")),_h=Object.freeze(new Zs("EAST")),rg=Object.freeze(new Zs("SOUTHEAST")),Mh=Object.freeze(new Zs("SOUTH")),ag=Object.freeze(new Zs("SOUTHWEST")),Sh=Object.freeze(new Zs("WEST")),og=Object.freeze(new Zs("NORTHWEST")),Wo=[vh,sg,_h,rg,Mh,ag,Sh,og];function P1(n){return Wo.indexOf(n)}const lg=[vh,_h,Mh,Sh];function cg(n){lg.forEach(t=>n(t))}function Mp(){return hg(lg)}function L1(){return hg(Wo)}function hg(n){const t=n.length-1,e=$.getRandom(t);return n[e]}var D1=function(n,t,e){return n<t?t:n>e?e:n},I1=function(n){return{configurable:!1,enumerable:!1,writeable:!1,value:n}},U1=function(n){return(n[0]!=="#"?"#":"")+n},O1=function(n,t){this._emitEvent(n,t)},vt={clamp:D1,makeConstantDescriptor:I1,normaliseDOMid:U1,reflectEvent:O1};class _s{constructor(t,e){this.xDelta=t,this.yDelta=e}}function N1(n){switch(n){case vh:return new _s(0,-1);case sg:return new _s(1,-1);case _h:return new _s(1,0);case rg:return new _s(1,1);case Mh:return new _s(0,1);case ag:return new _s(-1,1);case Sh:return new _s(-1,0);case og:return new _s(-1,-1);default:throw new Error("Unexpected direction!")}}class he{constructor(t,e){this.x=t,this.y=e}static move(t,e){const{x:i,y:s}=t,{xDelta:r,yDelta:a}=N1(e);return new he(i+r,s+a)}static origin(){return new he(0,0)}toString(){return`(${this.x}, ${this.y})`}}const Ba=1,hs=2,fs=3,zr=4,ol=5,Zo=6,dd=7;var F1=function(n){var t;switch(n){case vi:case ts:case ii:case Oi:t={zoneSize:4,deltaX:0,deltaY:0};break;case vi+1:case Wh:case Wh+1:case Wh+2:case ts+1:case ii+1:case Oi+1:t={zoneSize:4,deltaX:-1,deltaY:0};break;case vi+4:case ts+4:case ii+4:case Oi+4:t={zoneSize:4,deltaX:0,deltaY:-1};break;case vi+5:case ts+5:case ii+5:case Oi+5:t={zoneSize:4,deltaX:-1,deltaY:-1};break;case Oe:t={zoneSize:6,deltaX:0,deltaY:0};break;case Oe+1:t={zoneSize:6,deltaX:-1,deltaY:0};break;case Oe+2:t={zoneSize:6,deltaX:-2,deltaY:0};break;case Oe+3:t={zoneSize:6,deltaX:-3,deltaY:0};break;case Oe+6:t={zoneSize:6,deltaX:0,deltaY:-1};break;case Oe+7:t={zoneSize:6,deltaX:-1,deltaY:-1};break;case Oe+8:t={zoneSize:6,deltaX:-2,deltaY:-1};break;case Oe+9:t={zoneSize:6,deltaX:-3,deltaY:-1};break;case Oe+12:t={zoneSize:6,deltaX:0,deltaY:-2};break;case Oe+13:t={zoneSize:6,deltaX:-1,deltaY:-2};break;case Oe+14:t={zoneSize:6,deltaX:-2,deltaY:-2};break;case Oe+15:t={zoneSize:6,deltaX:-3,deltaY:-2};break;case Oe+18:t={zoneSize:6,deltaX:0,deltaY:-3};break;case Oe+19:t={zoneSize:6,deltaX:-1,deltaY:-3};break;case Oe+20:t={zoneSize:6,deltaX:-2,deltaY:-3};break;case Oe+21:t={zoneSize:6,deltaX:-3,deltaY:-3};break;default:t={zoneSize:0,deltaX:0,deltaY:0};break}return t},k1=function(n){return n>=Gs-1&&n<=ls-1||n>=Xf+1&&n<=mh+4||n>=m1&&n<=g1?3:n>=ls&&n<=a1||n>=cd&&n<=Xf||n>=$m&&n<=fd?4:0},B1=function(n,t,e,i){var s=n.getTileValue(t,e),r=2,a=i.rateOfGrowthMap.worldGet(t,e);a=vt.clamp(a-20,-200,200),i.rateOfGrowthMap.worldSet(t,e,a),s===Oe?r=5:s>=ls?r=3:s<ls&&(r=2);for(var o=-1;o<r;o++)for(var l=-1;l<r;l++){var c=t+o,h=e+l;n.testBounds(c,h)&&n.getTileValue(c,h>=Ce)&&n.addTileFlags(c,h,ot)}},z1=function(n,t,e){var i=n.landValueMap.worldGet(t,e);return i-=n.pollutionDensityMap.worldGet(t,e),i<30?0:i<80?1:i<150?2:3},V1=function(n,t,e,i){var s=n.rateOfGrowthMap.worldGet(t,e),r=vt.clamp(s+i*4,-200,200);n.rateOfGrowthMap.worldSet(t,e,r)},H1=function(n,t,e,i,s){for(var r=-1;r<2;r++)for(var a=-1;a<2;a++){var o=n.getTileValue(t+a,e+r);if(o>=Hs&&o<Ce)return}n.putZone(t,e,i,3),n.addTileFlags(t,e,ot),s&&n.addTileFlags(t,e,rs)},ve={checkBigZone:F1,checkZoneSize:k1,fireZone:B1,getLandPollutionValue:z1,incRateOfGrowth:V1,putZone:H1},Ko=function(n){return n>>4},G1=function(n){return n<<4},W1=function(n,t){return n===t||(n<t?t-n<4?n++:n--:n-t<4?n--:n++,n>8&&(n=1),n<1&&(n=8)),n},X1=function(n,t,e){var i=Ko(t),s=Ko(e);return i<0||i>=n.width||s<0||s>=n.height?-1:n.getTileValue(i,s)},$1=[0,3,2,1,3,4,5,7,6,5,7,8,1],q1=function(n,t,e,i){var s=e-n,r=i-t,a;return s<0?r<0?a=11:a=8:r<0?a=2:a=5,s=Math.abs(s),r=Math.abs(r),s*2<r?a++:r*2<s&&a--,(a<0||a>12)&&(a=0),$1[a]},Y1=function(n,t,e,i){var s=e-n,r=i-t;return Math.abs(s)+Math.abs(r)},j1=function(n){return n===Ii||n===Ji||n===In||n===ki||n===as||n===Ys},Z1=function(n,t,e,i,s){var r=Ko(i),a=Ko(s);if(t.testBounds(r,a)){var o=t.getTile(r,a),l=o.getValue();if(!(l<sl)){if(!o.isCombustible()){l>=Ce&&l<=Qa&&t.setTile(r,a,st,0);return}o.isZone()&&(ve.fireZone(t,r,a,e),l>Pr&&n.makeExplosionAt(i,s)),j1(l)?t.setTile(r,a,st,0):t.setTile(r,a,to,ot|ln)}}},K1=function(n,t,e,i){return Math.abs(n-e)+Math.abs(t-i)},J1=function(n,t){return n.frame!==0&&t.frame!==0&&K1(n.x,n.y,t.x,t.y)<30},At={absoluteDistance:Y1,checkSpriteCollision:J1,destroyMapTile:Z1,getDir:q1,getTileValue:X1,turnTo:W1,pixToWorld:Ko,worldToPix:G1};function We(n,t){this._map=n,this._stack=[],this._spriteManager=t}We.prototype.makeTraffic=function(n,t,e,i){this._stack=[];var s=new he(n,t);return this.findPerimeterRoad(s)?this.tryDrive(s,i)?(this.addToTrafficDensityMap(e),We.ROUTE_FOUND):We.NO_ROUTE_FOUND:We.NO_ROAD_FOUND};We.prototype.addToTrafficDensityMap=function(n){for(var t=n.trafficDensityMap;this._stack.length>0;){var e=this._stack.pop();if(this._map.testBounds(e.x,e.y)){var i=this._map.getTileValue(e.x,e.y);if(i>=Ce&&i<Mi){var s=t.worldGet(e.x,e.y);if(s+=50,s=Math.min(s,240),t.worldSet(e.x,e.y,s),s>=240&&$.getRandom(5)===0){var r=this._spriteManager.getSprite(hs);r!==null&&(r.destX=At.worldToPix(e.x),r.destY=At.worldToPix(e.y))}}}}};var Q1=[-1,0,1,2,2,2,1,0,-1,-2,-2,-2],tM=[-2,-2,-2,-1,0,1,2,2,2,1,0,-1];We.prototype.findPerimeterRoad=function(n){for(var t=0;t<12;t++){var e=n.x+Q1[t],i=n.y+tM[t];if(this._map.testBounds(e,i)&&Ct.isDriveable(this._map.getTileValue(e,i)))return n.x=e,n.y=i,!0}return!1};var eM=30;We.prototype.tryDrive=function(n,t){for(var e,i=new he(n),s=0;s<eM;s++){var r=this.tryGo(i,e);if(r){if(i=he.move(pos,r),e=r.oppositeDirection(),s&1&&this._stack.push(new he(i)),this.driveDone(i,t))return!0}else if(this._stack.length>0)this._stack.pop(),s+=3;else return!1}return!1};We.prototype.tryGo=function(n,t){var e=[],i=0;if(cg(r=>{r!=t&&Ct.isDriveable(this._map.getTileFromMapOrDefault(n,r,_e))&&(e.push(r),i++)}),i===0)return;if(i===1)return e[0];const s=$.getRandom(e.length-1);return e[s]};We.prototype.driveDone=function(n,t){return!!(n.y>0&&t(this._map.getTileValue(n.x,n.y-1))||n.x<this._map.width-1&&t(this._map.getTileValue(n.x+1,n.y))||n.y<this._map.height-1&&t(this._map.getTileValue(n.x,n.y+1))||n.x>0&&t(this._map.getTileValue(n.x-1,n.y)))};Object.defineProperties(We,{ROUTE_FOUND:vt.makeConstantDescriptor(1),NO_ROUTE_FOUND:vt.makeConstantDescriptor(0),NO_ROAD_FOUND:vt.makeConstantDescriptor(-1)});var fg=function(n,t,e,i){return i===dh?0:Math.floor((i-Zc)/9)%5+1},ug=function(n,t,e,i,s,r){var a=(s*5+i)*9+Zc;ve.putZone(n,t,e,a,r)},nM=function(n,t,e,i,s,r,a){var o=i.landValueMap.worldGet(t,e);o=o>>5,!(s>o)&&s<5&&(ug(n,t,e,s,r,a),ve.incRateOfGrowth(i,t,e,8))},Sp=function(n,t,e,i,s,r,a){s>1?ug(n,t,e,s-2,r,a):ve.putZone(n,t,e,dh,a),ve.incRateOfGrowth(i,t,e,-8)},iM=function(n,t,e,i){var s;i.census.comZonePop+=1;var r=n.getTileValue(t,e),a=fg(n,t,e,r);i.census.comPop+=a;var o=n.getTile(t,e).isPowered(),l=We.ROUTE_FOUND;if(a>$.getRandom(5)&&(l=i.trafficManager.makeTraffic(t,e,i.blockMaps,Ct.isIndustrial),l===We.NO_ROAD_FOUND)){s=ve.getLandPollutionValue(i.blockMaps,t,e),Sp(n,t,e,i.blockMaps,a,s,o);return}if($.getChance(7)){var c=l===We.NO_ROAD_FOUND?-3e3:i.blockMaps.cityCentreDistScoreMap.worldGet(t,e),h=i.valves.comValve+c;if(o||(h=-500),o&&h>-350&&h-26380>$.getRandom16Signed()){s=ve.getLandPollutionValue(i.blockMaps,t,e),nM(n,t,e,i.blockMaps,a,s,o);return}h<350&&h+26380<$.getRandom16Signed()&&(s=ve.getLandPollutionValue(i.blockMaps,t,e),Sp(n,t,e,i.blockMaps,a,s,o))}},dg={registerHandlers:function(n,t){n.addAction(Ct.isCommercialZone,iM)},getZonePopulation:fg},pg=function(n,t,e,i){return i===ph?0:Math.floor((i-Lr)/9)%4+1},mg=function(n,t,e,i,s,r){var a=(s*4+i)*9+Lr;ve.putZone(n,t,e,a,r)},sM=function(n,t,e,i,s,r,a){s<4&&(mg(n,t,e,s,r,a),ve.incRateOfGrowth(i,t,e,8))},xp=function(n,t,e,i,s,r,a){s>1?mg(n,t,e,s-2,r,a):ve.putZone(n,t,e,ph,a),ve.incRateOfGrowth(i,t,e,-8)},rM=[!0,!1,!0,!0,!1,!1,!0,!0],Xh=[-1,0,1,0,0,0,0,1],$h=[-1,0,-1,-1,0,0,-1,-1],aM=function(n,t,e,i,s){if(!(i<Lr)){var r=i-Lr>>3;rM[r]&&s?n.addTileFlags(t+Xh[r],e+$h[r],T_):(n.addTileFlags(t+Xh[r],e+$h[r],qc),n.removeTileFlags(t+Xh[r],e+$h[r],ln))}},oM=function(n,t,e,i){i.census.indZonePop+=1;var s=n.getTileValue(t,e),r=pg(n,t,e,s);i.census.indPop+=r;var a=n.getTile(t,e).isPowered();aM(n,t,e,s,a);var o=We.ROUTE_FOUND;if(r>$.getRandom(5)&&(o=i.trafficManager.makeTraffic(t,e,i.blockMaps,Ct.isResidential),o===We.NO_ROAD_FOUND)){var l=$.getRandom16()&1;xp(n,t,e,i.blockMaps,r,l,a);return}if($.getChance(7)){var c=i.valves.indValve+(o===We.NO_ROAD_FOUND?-1e3:0);if(a||(c=-500),c>-350&&c-26380>$.getRandom16Signed()){sM(n,t,e,i.blockMaps,r,$.getRandom16()&1,a);return}c<350&&c+26380<$.getRandom16Signed()&&xp(n,t,e,i.blockMaps,r,$.getRandom16()&1,a)}},gg={registerHandlers:function(n,t){n.addAction(Ct.isIndustrialZone,oM)},getZonePopulation:pg},$f=function(n,t,e,i,s,r){var a=(s*4+i)*9+Pr;ve.putZone(n,t,e,a,r)},lM=function(n,t,e,i){for(var s=0,r=t-1;r<=t+1;r++)for(var a=e-1;a<=e+1;a++)r===t&&a===e||(i=n.getTileValue(r,a),i>=jc&&i<=uh&&(s+=1));return s},vg=function(n,t,e,i){if(i instanceof En&&(i=tile.getValue()),i===js)return lM(n,t,e,i);var s=Math.floor((i-Pr)/9)%4+1;return s*8+16},cM=function(n,t,e){var i=[0,1,0,-1],s=[-1,0,1,0];if(!n.testBounds(t,e))return-1;var r=n.getTileValue(t,e);if(r<Gs||r>Gs+8)return-1;for(var a=1,o=0;o<4;o++){var l=t+i[o],c=e+s[o];l<0||l>=n.width||c<0||c>=n.height||(r=n.getTileValue(l,c),r!==_e&&r<=Qa&&(a+=1))}return a},hM=function(n,t,e,i){for(var s=0,r=0,a=[0,-1,0,1,-1,1,-1,0,1],o=[0,-1,-1,-1,0,0,1,1,1],l=0;l<9;l++){var c=t+a[l],h=e+o[l],u=cM(n,c,h);u>r?(r=u,s=l):u===r&&$.getChance(7)&&(s=l)}s>0&&n.testBounds(t+a[s],e+o[s])&&n.setTile(t+a[s],e+o[s],jo+$.getRandom(2)+i*3,Bo)},fM=function(n,t,e,i,s,r,a){var o=i.pollutionDensityMap.worldGet(t,e);if(!(o>128)){var l=n.getTileValue(t,e);if(l===js){s<8?(hM(n,t,e,r),ve.incRateOfGrowth(i,t,e,1)):i.populationDensityMap.worldGet(t,e)>64&&($f(n,t,e,0,r,a),ve.incRateOfGrowth(i,t,e,8));return}s<40&&($f(n,t,e,Math.floor(s/8)-1,r,a),ve.incRateOfGrowth(i,t,e,8))}},uM=[0,3,6,1,4,7,2,5,8],Ep=function(n,t,e,i,s,r,a){var o,l;if(s!==0){if(s>16){$f(n,t,e,Math.floor((s-24)/8),r,a),ve.incRateOfGrowth(i,t,e,-8);return}if(s===16){for(n.setTile(t,e,js,Bo|Ka),l=e-1;l<=e+1;l++)for(o=t-1;o<=t+1;o++)o===t&&l===e||n.setTile(t,e,jc+r+$.getRandom(2),Bo);ve.incRateOfGrowth(i,t,e,-8);return}var c=0;for(ve.incRateOfGrowth(i,t,e,-1),o=t-1;o<=t+1;o++)for(l=e-1;l<=e+1;l++,c++){var h=n.getTileValue(o,l);if(h>=jc&&h<=uh){n.setTile(o,l,uM[c]+Gs,Bo);return}}}},dM=function(n,t,e,i){if(i===We.NO_ROAD_FOUND)return-3e3;var s=n.landValueMap.worldGet(t,e);return s-=n.pollutionDensityMap.worldGet(t,e),s<0?s=0:s=Math.min(s*32,6e3),s-3e3},pM=function(n,t,e,i){var s;i.census.resZonePop+=1;var r=n.getTileValue(t,e),a=vg(n,t,e,r);i.census.resPop+=a;var o=n.getTile(t,e).isPowered(),l=We.ROUTE_FOUND;if(a>$.getRandom(35)&&(l=i.trafficManager.makeTraffic(t,e,i.blockMaps,Ct.isCommercial),l===We.NO_ROAD_FOUND)){s=ve.getLandPollutionValue(i.blockMaps,t,e),Ep(n,t,e,i.blockMaps,a,s,o);return}if(r===js||$.getChance(7)){var c=dM(i.blockMaps,t,e,l),h=i.valves.resValve+c;if(o||(h=-500),h>-350&&h-26380>$.getRandom16Signed()){if(a===0&&$.getChance(3)){mM(n,t,e,i,o);return}s=ve.getLandPollutionValue(i.blockMaps,t,e),fM(n,t,e,i.blockMaps,a,s,o);return}h<350&&h+26380<$.getRandom16Signed()&&(s=ve.getLandPollutionValue(i.blockMaps,t,e),Ep(n,t,e,i.blockMaps,a,s,o))}},mM=function(n,t,e,i,s){if(i.census.needHospital>0){ve.putZone(n,t,e,ka,s),i.census.needHospital=0;return}},gM=function(n,t,e,i){i.census.hospitalPop+=1,i.census.needHospital===-1&&$.getRandom(20)===0&&ve.putZone(n,t,e,js,n.getTile(t,e).isPowered())},_g={registerHandlers:function(n,t){n.addAction(Ct.isResidentialZone,pM),n.addAction(ka,gM),t.addAction(ka,15,3)},getZonePopulation:vg},Ns=0,Xo=1,ri=function(n,t,e){for(var i=0,s=n.width;i<s;i++)for(var r=0,a=n.height;r<a;r++){var o=0;i>0&&(o+=n.get(i-1,r)),i<n.width-1&&(o+=n.get(i+1,r)),r>0&&(o+=n.get(i,r-1)),r<n.height-1&&(o+=n.get(i,r+1)),e===Ns?(o=n.get(i,r)+Math.floor(o/4),t.set(i,r,Math.floor(o/2))):(o=o+n.get(i,r)>>2,o>255&&(o=255),t.set(i,r,o))}},vM=function(n){for(var t=n.rateOfGrowthMap,e=0,i=t.width;e<i;e++)for(var s=0,r=t.height;s<r;s++){var a=t.get(e,s);a!==0&&(a>0?a--:a++,a=vt.clamp(a,-200,200),t.set(e,s,a))}},_M=function(n){for(var t=n.trafficDensityMap,e=0,i=t.width;e<i;e++)for(var s=0,r=t.height;s<r;s++){var a=t.get(e,s);a!==0&&(a<=24?a=0:a>200?a=a-34:a=a-24,t.set(e,s,a))}},MM=function(n){if(n<Mi){if(n>=ad)return 75;if(n>=rd)return 50;if(n<Ce){if(n>Gm)return 90;if(n>=Ja)return 255}return 0}return n<=r1?0:n<ls?50:n<=Xf?100:0},Mg=function(n,t,e){var i,s;return t>n.cityCentreX?i=t-n.cityCentreX:i=n.cityCentreX-t,e>n.cityCentreY?s=e-n.cityCentreY:s=n.cityCentreY-e,Math.min(i+s,64)},SM=function(n,t,e){var i=e.tempMap1,s=e.tempMap2,r=e.tempMap3;r.clear();var a=e.landValueMap,o=e.terrainDensityMap,l=e.pollutionDensityMap,c=e.crimeRateMap,h,u,f,d,g=0,v=0;for(h=0,f=a.width;h<f;h++)for(u=0,d=a.height;u<d;u++){for(var m=0,p=!1,M=h*2,S=u*2,_=M;_<=M+1;_++)for(var C=S;C<=S+1;C++){var A=n.getTileValue(_,C);if(A!==_e){if(A<Br){var R=r.worldGet(_,C);r.worldSet(_,C,R+15);continue}m+=MM(A),A>=Ce&&(p=!0)}}if(m=Math.min(m,255),i.set(h,u,m),p){var P=34-Math.floor(Mg(n,M,S)/2);P=P<<2,P+=o.get(h>>1,u>>1),P-=l.get(h,u),c.get(h,u)>190&&(P-=20),P=vt.clamp(P,1,250),a.set(h,u,P),g+=P,v++}else a.set(h,u,0)}v>0?t.landValueAverage=Math.floor(g/v):t.landValueAverage=0,ri(i,s,Xo),ri(s,i,Xo);var y=0,E=0,L=0;for(h=0,f=n.width;h<f;h+=l.blockSize)for(u=0,d=n.height;u<d;u+=l.blockSize){var V=i.worldGet(h,u);l.worldSet(h,u,V),V!==0&&(E++,L+=V,(V>y||V===y&&$.getChance(3))&&(y=V,n.pollutionMaxX=h,n.pollutionMaxY=u))}E?t.pollutionAverage=Math.floor(L/E):t.pollutionAverage=0,ri(r,o,Ns)},xM=function(n,t){var e=t.policeStationMap,i=t.policeStationEffectMap,s=t.crimeRateMap,r=t.landValueMap,a=t.populationDensityMap;ri(e,i,Ns),ri(i,e,Ns),ri(e,i,Ns);for(var o=0,l=0,c=0,h=s.mapWidth,u=s.blockSize;c<h;c+=u)for(var f=0,d=s.mapHeight,g;f<d;f+=u){var v=r.worldGet(c,f);v>0?(l+=1,v=128-v,v+=a.worldGet(c,f),v=Math.min(v,300),v-=e.worldGet(c,f),v=vt.clamp(v,0,250),s.worldSet(c,f,v),o+=v):s.worldSet(c,f,0)}l>0?n.crimeAverage=Math.floor(o/l):n.crimeAverage=0},EM=function(n,t){for(var e=t.cityCentreDistScoreMap,i=0,s=e.width;i<s;i++)for(var r=0,a=e.height;r<a;r++){var o=Math.floor(Mg(n,i*8,r*8)/2);o=o*4,o=64-o,e.set(i,r,o)}},bM=function(n,t,e,i){return i<ld?_g.getZonePopulation(n,t,e,i):i<rl?dg.getZonePopulation(n,t,e,i)*8:i<ls?gg.getZonePopulation(n,t,e,i)*8:0},yM=function(n,t){var e=t.tempMap1,i=t.tempMap2;t.populationDensityMap;var s=0,r=0,a=0;e.clear();for(var o=0,l=n.width;o<l;o++)for(var c=0,h=n.height;c<h;c++){var u=n.getTile(o,c);if(u.isZone()){var f=u.getValue(),d=bM(n,o,c,f)*8;d=Math.min(d,254),e.worldSet(o,c,d),s+=o,r+=c,a++}}ri(e,i,Xo),ri(i,e,Xo),ri(e,i,Xo),t.populationDensityMap.copyFrom(i,function(g){return g*2}),EM(n,t),a>0?(n.cityCentreX=Math.floor(s/a),n.cityCentreY=Math.floor(r/a)):(n.cityCentreX=Math.floor(n.width/2),n.cityCentreY=Math.floor(n.height/2))},TM=function(n){var t=n.fireStationMap,e=n.fireStationEffectMap;ri(t,e,Ns),ri(e,t,Ns),ri(t,e,Ns)},Ri={crimeScan:xM,fireAnalysis:TM,neutraliseRateOfGrowthMap:vM,neutraliseTrafficMap:_M,pollutionTerrainLandValueScan:SM,populationDensityScan:yM},ms=function(n){var t={},e=function(a,o){a in t||(t[a]=[]);var l=t[a];l.indexOf(o)===-1&&l.push(o)},i=function(a,o){a in t||(t[a]=[]);var l=t[a],c=l.indexOf(o);c!==-1&&l.splice(c,1)},s=function(a,o){a===void 0&&console.warn("Sending undefined event!"),a in t||(t[a]=[]);for(var l=t[a],c=0,h=l.length;c<h;c++)l[c](o)},r=function(a,o){var l=["addEventListener","removeEventListener","_emitEvent"].some(function(c){return a[c]!==void 0});if(l)throw new Error("Cannot decorate "+o+": existing properties would be overwritten!");a.addEventListener=e,a.removeEventListener=i,a._emitEvent=s};return typeof n=="object"?r(n,"object"):r(n.prototype,"constructor"),n};const pd="Autobudget changed",za="User needs to budget",wM="Budget window requested",AM="Budget window closed",ll="Blackouts reported",Sg="Classification updated",RM="Congratulations showing",CM="Congratulations window closed",xg="Date changed",PM="Debug Window Requested",LM="Debug Window Closed",DM="Disaster Requested",IM="Disaster window closed",cl="Earthquake",UM="Evaluation Requested",OM="Evaluation Updated",NM="Eval window closed",hl="Explosion Reported",eo="Fire!",md="Fire station needs funding",fl="Flooding reported",Re="Front-end Message",Jo="Total funds has changed",Ws="Total funds has changed",ul="Helicopter crashed",dl="High crime",pl="High pollution",ml="Monster sighted",FM="Nag window closed",gd="Airport needed",vd="More power needed",xh="Fire station needed",Eh="More commercial zones needed",bh="More industrial zones needed",_d="More railways needed",Md="More residential needed",yh="More roads needed",Th="Police station needed",Sd="Seaport needed",xd="Stadium needed",Dr="No money",Ir="Not enough power",gl="Nuclear Meltdown",vl="Plane crashed",Ed="Police need funding",Eg="Population updated",kM="Query window closed",BM="Query window needed",_l="Now a capital",Ml="Now a city",Sl="Now a metropolis",xl="Now a megalopolis",El="Now a town",zM="Now a village",bd="Roads need funding",VM="Save requested",HM="Save window closed",bg="Scoe updated",GM="Screenshot link closed",WM="Screenshot window closed",XM="Screenshot window requested",$M="Settings window closed",qM="Settings window requested",bl="Shipwrecked",Kc="Explosion! Bang!",qf="Explosion! Bang!",yg="Heavy Traffic sound",Tg="HonkHonk sound",wg="Monster sound",YM="Speed change",Jc="Sprite dying",yd="Sprite move",yl="Tax too high",jM="Tool clicked",Va="Tornado sighted",ZM="Touch Window closed",wh="Traffic jams reported",Tl="Train crashed",wl="Valves updated",Ag="Welcome to micropolisJS",Ps=[cl,hl,eo,fl,ml,gl,Va],wr=[ul,vl,bl,Tl],KM=Object.freeze(Object.defineProperty({__proto__:null,AUTOBUDGET_CHANGED:pd,BLACKOUTS_REPORTED:ll,BUDGET_NEEDED:za,BUDGET_REQUESTED:wM,BUDGET_WINDOW_CLOSED:AM,CLASSIFICATION_UPDATED:Sg,CONGRATS_SHOWING:RM,CONGRATS_WINDOW_CLOSED:CM,CRASHES:wr,DATE_UPDATED:xg,DEBUG_WINDOW_CLOSED:LM,DEBUG_WINDOW_REQUESTED:PM,DISASTER_MESSAGES:Ps,DISASTER_REQUESTED:DM,DISASTER_WINDOW_CLOSED:IM,EARTHQUAKE:cl,EVAL_REQUESTED:UM,EVAL_UPDATED:OM,EVAL_WINDOW_CLOSED:NM,EXPLOSION_REPORTED:hl,FIRE_REPORTED:eo,FIRE_STATION_NEEDS_FUNDING:md,FLOODING_REPORTED:fl,FRONT_END_MESSAGE:Re,FUNDS_CHANGED:Jo,HEAVY_TRAFFIC:Ws,HELICOPTER_CRASHED:ul,HIGH_CRIME:dl,HIGH_POLLUTION:pl,MONSTER_SIGHTED:ml,NAG_WINDOW_CLOSED:FM,NEED_AIRPORT:gd,NEED_ELECTRICITY:vd,NEED_FIRE_STATION:xh,NEED_MORE_COMMERCIAL:Eh,NEED_MORE_INDUSTRIAL:bh,NEED_MORE_RAILS:_d,NEED_MORE_RESIDENTIAL:Md,NEED_MORE_ROADS:yh,NEED_POLICE_STATION:Th,NEED_SEAPORT:Sd,NEED_STADIUM:xd,NOT_ENOUGH_POWER:Ir,NO_MONEY:Dr,NUCLEAR_MELTDOWN:gl,PLANE_CRASHED:vl,POLICE_NEEDS_FUNDING:Ed,POPULATION_UPDATED:Eg,QUERY_WINDOW_CLOSED:kM,QUERY_WINDOW_NEEDED:BM,REACHED_CAPITAL:_l,REACHED_CITY:Ml,REACHED_MEGALOPOLIS:xl,REACHED_METROPOLIS:Sl,REACHED_TOWN:El,REACHED_VILLAGE:zM,ROAD_NEEDS_FUNDING:bd,SAVE_REQUESTED:VM,SAVE_WINDOW_CLOSED:HM,SCORE_UPDATED:bg,SCREENSHOT_LINK_CLOSED:GM,SCREENSHOT_WINDOW_CLOSED:WM,SCREENSHOT_WINDOW_REQUESTED:XM,SETTINGS_WINDOW_CLOSED:$M,SETTINGS_WINDOW_REQUESTED:qM,SHIP_CRASHED:bl,SOUND_EXPLOSIONHIGH:Kc,SOUND_EXPLOSIONLOW:qf,SOUND_HEAVY_TRAFFIC:yg,SOUND_HONKHONK:Tg,SOUND_MONSTER:wg,SPEED_CHANGE:YM,SPRITE_DYING:Jc,SPRITE_MOVED:yd,TAX_TOO_HIGH:yl,TOOL_CLICKED:jM,TORNADO_SIGHTED:Va,TOUCH_WINDOW_CLOSED:ZM,TRAFFIC_JAMS:wh,TRAIN_CRASHED:Tl,VALVES_UPDATED:wl,WELCOME:Ag},Symbol.toStringTag,{value:"Module"}));var JM=100,QM=100,tS=1,eS=2,Bn=ms(function(){Object.defineProperties(this,{MAX_ROAD_EFFECT:vt.makeConstantDescriptor(32),MAX_POLICESTATION_EFFECT:vt.makeConstantDescriptor(1e3),MAX_FIRESTATION_EFFECT:vt.makeConstantDescriptor(1e3)}),this.roadEffect=this.MAX_ROAD_EFFECT,this.policeEffect=this.MAX_POLICESTATION_EFFECT,this.fireEffect=this.MAX_FIRESTATION_EFFECT,this.totalFunds=0,this.cityTax=7,this.cashFlow=0,this.taxFund=0,this.roadMaintenanceBudget=0,this.fireMaintenanceBudget=0,this.policeMaintenanceBudget=0,this.roadPercent=1,this.firePercent=1,this.policePercent=1,this.roadSpend=0,this.fireSpend=0,this.policeSpend=0,this.awaitingValues=!1,this.autoBudget=!0}),Pa=["autoBudget","totalFunds","policePercent","roadPercent","firePercent","roadSpend","policeSpend","fireSpend","roadMaintenanceBudget","policeMaintenanceBudget","fireMaintenanceBudget","cityTax","roadEffect","policeEffect","fireEffect"];Bn.prototype.save=function(n){for(var t=0,e=Pa.length;t<e;t++)n[Pa[t]]=this[Pa[t]]};Bn.prototype.load=function(n){for(var t=0,e=Pa.length;t<e;t++)this[Pa[t]]=n[Pa[t]];this._emitEvent(pd,this.autoBudget),this._emitEvent(Jo,this.totalFunds)};Bn.prototype.setAutoBudget=function(n){this.autoBudget=n,this._emitEvent(pd,this.autoBudget)};var nS=[.7,.9,1.2],iS=[1.4,1.2,.8];Bn.prototype._calculateBestPercentages=function(){this.roadSpend=Math.round(this.roadMaintenanceBudget*this.roadPercent),this.fireSpend=Math.round(this.fireMaintenanceBudget*this.firePercent),this.policeSpend=Math.round(this.policeMaintenanceBudget*this.policePercent);var n=this.roadSpend+this.fireSpend+this.policeSpend;if(n===0)return this.roadPercent=1,this.firePercent=1,this.policePercent=1,{road:1,fire:1,police:1};var t=0,e=0,i=0,s=this.totalFunds+this.taxFund;return s>=this.roadSpend?t=this.roadSpend:t=s,s-=t,s>=this.fireSpend?e=this.fireSpend:e=s,s-=e,s>=this.policeSpend?i=this.policeSpend:i=s,s-=i,this.roadMaintenanceBudget>0?this.roadPercent=(t/this.roadMaintenanceBudget).toPrecision(2)-0:this.roadPercent=1,this.fireMaintenanceBudget>0?this.firePercent=(e/this.fireMaintenanceBudget).toPrecision(2)-0:this.firePercent=1,this.policeMaintenanceBudget>0?this.policePercent=(i/this.policeMaintenanceBudget).toPrecision(2)-0:this.policePercent=1,{road:t,police:i,fire:e}};Bn.prototype.doBudgetWindow=function(){return this.doBudgetNow(!0)};Bn.prototype.doBudgetNow=function(n){var t=this._calculateBestPercentages();if(!this.autoBudget&&!n){this.autoBudget=!1,this.awaitingValues=!0,this._emitEvent(za);return}var e=t.road,i=t.police,s=t.fire,r=e+i+s,a=this.totalFunds+this.taxFund-r;if(a>0&&this.autoBudget||n){this.awaitingValues=!1,this.doBudgetSpend(e,s,i);return}this.setAutoBudget(!1),this.awaitingValues=!0,this._emitEvent(za),this._emitEvent(Dr)};Bn.prototype.doBudgetSpend=function(n,t,e){this.roadSpend=n,this.fireSpend=t,this.policeSpend=e;var i=this.roadSpend+this.fireSpend+this.policeSpend;this.spend(-(this.taxFund-i)),this.updateFundEffects()};Bn.prototype.updateFundEffects=function(){this.roadSpend=Math.round(this.roadMaintenanceBudget*this.roadPercent),this.fireSpend=Math.round(this.fireMaintenanceBudget*this.firePercent),this.policeSpend=Math.round(this.policeMaintenanceBudget*this.policePercent),this.roadEffect=this.MAX_ROAD_EFFECT,this.policeEffect=this.MAX_POLICESTATION_EFFECT,this.fireEffect=this.MAX_FIRESTATION_EFFECT,this.roadMaintenanceBudget>0&&(this.roadEffect=Math.floor(this.roadEffect*this.roadSpend/this.roadMaintenanceBudget)),this.fireMaintenanceBudget>0&&(this.fireEffect=Math.floor(this.fireEffect*this.fireSpend/this.fireMaintenanceBudget)),this.policeMaintenanceBudget>0&&(this.policeEffect=Math.floor(this.policeEffect*this.policeSpend/this.policeMaintenanceBudget))};Bn.prototype.collectTax=function(n,t){this.cashFlow=0,this.policeMaintenanceBudget=t.policeStationPop*JM,this.fireMaintenanceBudget=t.fireStationPop*QM;var e=t.roadTotal*tS,i=t.railTotal*eS;this.roadMaintenanceBudget=Math.floor((e+i)*nS[n]),this.taxFund=Math.floor(Math.floor(t.totalPop*t.landValueAverage/120)*this.cityTax*iS[n]),t.totalPop>0?(this.cashFlow=this.taxFund-(this.policeMaintenanceBudget+this.fireMaintenanceBudget+this.roadMaintenanceBudget),this.doBudgetNow(!1)):(this.roadEffect=this.MAX_ROAD_EFFECT,this.policeEffect=this.MAX_POLICESTATION_EFFECT,this.fireEffect=this.MAX_FIRESTATION_EFFECT)};Bn.prototype.setTax=function(n){n!==this.cityTax&&(this.cityTax=n)};Bn.prototype.setFunds=function(n){n!==this.totalFunds&&(this.totalFunds=Math.max(0,n),this._emitEvent(Jo,this.totalFunds),this.totalFunds===0&&this._emitEvent(Dr))};Bn.prototype.spend=function(n){this.setFunds(this.totalFunds-n)};Bn.prototype.shouldDegradeRoad=function(){return this.roadEffect<Math.floor(15*this.MAX_ROAD_EFFECT/16)};var Ar=["res","com","ind","crime","money","pollution"];function no(){this.clearCensus(),this.changed=!1,this.crimeRamp=0,this.pollutionRamp=0,this.landValueAverage=0,this.pollutionAverage=0,this.crimeAverage=0,this.totalPop=0;for(var n=function(s){this[s]=[];for(var r=0;r<120;r++)this[s][r]=0},t=0;t<Ar.length;t++){var e=Ar[t]+"Hist10",i=Ar[t]+"Hist120";n.call(this,e),n.call(this,i)}}var sS=function(){for(var n=0;n<Ar.length;n++){var t=Ar[n]+"Hist10";this[t].pop(),this[t].unshift(0)}},rS=function(){for(var n=0;n<Ar.length;n++){var t=Ar[n]+"Hist120";this[t].pop(),this[t].unshift(0)}};no.prototype.clearCensus=function(){this.poweredZoneCount=0,this.unpoweredZoneCount=0,this.firePop=0,this.roadTotal=0,this.railTotal=0,this.resPop=0,this.comPop=0,this.indPop=0,this.resZonePop=0,this.comZonePop=0,this.indZonePop=0,this.hospitalPop=0,this.churchPop=0,this.policeStationPop=0,this.fireStationPop=0,this.stadiumPop=0,this.coalPowerPop=0,this.nuclearPowerPop=0,this.seaportPop=0,this.airportPop=0};var La=["resPop","comPop","indPop","crimeRamp","pollutionRamp","landValueAverage","pollutionAverage","crimeAverage","totalPop","resHist10","resHist120","comHist10","comHist120","indHist10","indHist120","crimeHist10","crimeHist120","moneyHist10","moneyHist120","pollutionHist10","pollutionHist120"];no.prototype.save=function(n){for(var t=0,e=La.length;t<e;t++)n[La[t]]=this[La[t]]};no.prototype.load=function(n){for(var t=0,e=La.length;t<e;t++)this[La[t]]=n[La[t]]};no.prototype.take10Census=function(n){var t=8;sS.call(this),this.resHist10[0]=Math.floor(this.resPop/t),this.comHist10[0]=this.comPop,this.indHist10[0]=this.indPop,this.crimeRamp+=Math.floor((this.crimeAverage-this.crimeRamp)/4),this.crimeHist10[0]=Math.min(this.crimeRamp,255),this.pollutionRamp+=Math.floor((this.pollutionAverage-this.pollutionRamp)/4),this.pollutionHist10[0]=Math.min(this.pollutionRamp,255);var e=Math.floor(n.cashFlow/20)+128;this.moneyHist10[0]=vt.clamp(e,0,255),this.resPop>>8,this.hospitalPop<this.resPopScaled?this.needHospital=1:this.hospitalPop>this.resPopScaled?this.needHospital=-1:this.hospitalPop===this.resPopScaled&&(this.needHospital=0),this.changed=!0};no.prototype.take120Census=function(){rS.call(this);var n=8;this.resHist120[0]=Math.floor(this.resPop/n),this.comHist120[0]=this.comPop,this.indHist120[0]=this.indPop,this.crimeHist120[0]=this.crimeHist10[0],this.pollutionHist120[0]=this.pollutionHist10[0],this.moneyHist120[0]=this.moneyHist10[0],this.changed=!0};var bi=ms(function(n,t,e){this._map=n,this._spriteManager=t,this._gameLevel=e,this._floodCount=0,this.disastersEnabled=!1}),aS=[479,239,59];bi.prototype.doDisasters=function(n){if(this._floodCount&&this._floodCount--,!!this.disastersEnabled&&!$.getRandom(aS[this._gameLevel]))switch($.getRandom(8)){case 0:case 1:this.setFire();break;case 2:case 3:this.makeFlood();break;case 4:break;case 5:this._spriteManager.makeTornado();break;case 6:break;case 7:case 8:n.pollutionAverage>60&&this._spriteManager.makeMonster();break}};bi.prototype.scenarioDisaster=function(){};bi.prototype.makeMeltdown=function(){for(var n=0;n<this._map.width-1;n++)for(var t=0;t<this._map.height-1;t++)if(this._map.getTileValue(n,t)===ii){this.doMeltdown(n,t);return}};var oS=function(n){var t=n.getValue();return!(t<Gs||t>fd||n.isZone())};bi.prototype.makeEarthquake=function(){var n=$.getRandom(700)+300;this.doEarthquake(n),this._emitEvent(cl,{x:this._map.cityCenterX,y:this._map.cityCenterY});for(var t=0;t<n;t++){var e=$.getRandom(this._map.width-1),i=$.getRandom(this._map.height-1);this._map.testBounds(e,i)&&oS(this._map.getTile(e,i))&&((t&3)!==0?this._map.setTo(e,i,Ct.randomRubble()):this._map.setTo(e,i,Ct.randomFire()))}};bi.prototype.setFire=function(n,t){n=n||1,t=t||!1;for(var e=0;e<n;e++){var i=$.getRandom(this._map.width-1),s=$.getRandom(this._map.height-1);if(this._map.testBounds(i,s)){var r=this._map.getTile(i,s);if(!r.isZone()){r=r.getValue();var a=t?jc:sl;if(r>a&&r<fd){this._map.setTo(i,s,Ct.randomFire()),this._emitEvent(eo,{showable:!0,x:i,y:s});return}}}}};bi.prototype.makeCrash=function(){var n=this._spriteManager.getSprite(fs);if(n!==null){n.explodeSprite();return}var t=$.getRandom(this._map.width-1),e=$.getRandom(this._map.height-1);this._spriteManager.generatePlane(t,e),n=this._spriteManager.getSprite(fs),n.explodeSprite()};bi.prototype.makeFire=function(){this.setFire(40,!1)};var Rg=[0,1,0,-1],Cg=[-1,0,1,0];bi.prototype.makeFlood=function(){for(var n=0;n<300;n++){var t=$.getRandom(this._map.width-1),e=$.getRandom(this._map.height-1);if(this._map.testBounds(t,e)){var i=this._map.getTileValue(t,e);if(i>an&&i<=id)for(var s=0;s<4;s++){var r=t+Rg[s],a=e+Cg[s];if(this._map.testBounds(r,a)){var o=this._map.getTile(r,a);if(i=o.getValue(),o===_e||o.isBulldozable()&&o.isCombustible){this._map.setTile(r,a,Hs,0),this._floodCount=30,this._emitEvent(fl,{showable:!0,x:r,y:a});return}}}}}};bi.prototype.doFlood=function(n,t,e){if(this._floodCount>0){for(var i=0;i<4;i++)if($.getChance(7)){var s=n+Rg[i],r=t+Cg[i];if(this._map.testBounds(s,r)){var a=this._map.getTile(s,r),o=a.getValue();(a.isCombustible()||o===_e||o>=Cs&&o<Hs)&&(a.isZone()&&ve.fireZone(this._map,s,r,e),this._map.setTile(s,r,Hs+$.getRandom(2),0))}}}else $.getChance(15)&&this._map.setTile(n,t,_e,0)};bi.prototype.doMeltdown=function(n,t){this._spriteManager.makeExplosion(n-1,t-1),this._spriteManager.makeExplosion(n-1,t+2),this._spriteManager.makeExplosion(n+2,t-1),this._spriteManager.makeExplosion(n+2,t+2);var e,i;for(i=n-1;i<n+3;i++)for(e=t-1;e<t+3;e++)this._map.setTo(i,e,Ct.randomFire());for(var s=0;s<200;s++)if(i=n-20+$.getRandom(40),e=t-15+$.getRandom(30),!!this._map.testBounds(i,e)){var r=this._map.getTile(i,e);r.isZone()||(r.isCombustible()||r.getValue()===_e)&&this._map.setTile(i,e,Ja,0)}this._emitEvent(gl,{showable:!0,x:n,y:t})};var Pg=function(n,t,e){return function(i,s,r,a){a.census[n]+=1;var o=a.budget[t],l=i.getTile(s,r).isPowered();l||(o=Math.floor(o/2));var c=new he(s,r),h=a.trafficManager.findPerimeterRoad(c);h||(o=Math.floor(o/2));var u=a.blockMaps[e].worldGet(s,r);u+=o,a.blockMaps[e].worldSet(s,r,u)}},lS=Pg("policeStationPop","policeEffect","policeStationMap"),cS=Pg("fireStationPop","fireEffect","fireStationMap"),hS={registerHandlers:function(n,t){n.addAction(mh,lS),n.addAction(hd,cS)}},fS=["CVP_CRIME","CVP_POLLUTION","CVP_HOUSING","CVP_TAXES","CVP_TRAFFIC","CVP_UNEMPLOYMENT","CVP_FIRE"],Ha=fS.length,Td=4,Ai=[],Ut=ms(function(n){this.problemVotes=[],this.problemOrder=[],this.evalInit(),this.gameLevel=""+n});Ut.prototype.cityEvaluation=function(n){var t=n.census;if(t.totalPop>0){for(var e=0;e<Ha;e++)Ai.push(0);this.getAssessedValue(t),this.getPopulation(t),this.doProblems(n.census,n.budget,n.blockMaps),this.getScore(n),this.doVotes()}else this.evalInit(),this.cityYes=50};Ut.prototype.evalInit=function(){this.cityYes=0,this.cityPop=0,this.cityPopDelta=0,this.cityAssessedValue=0,this.cityClass=Ut.CC_VILLAGE,this.cityClassLast=Ut.CC_VILLAGE,this.cityScore=500,this.cityScoreDelta=0;for(var n=0;n<Ha;n++)this.problemVotes[n]={index:n,voteCount:0};for(n=0;n<Td;n++)this.problemOrder[n]=Ha};var Da=["cityClass","cityScore"];Ut.prototype.save=function(n){for(var t=0,e=Da.length;t<e;t++)n[Da[t]]=this[Da[t]]};Ut.prototype.load=function(n){for(var t=0,e=Da.length;t<e;t++)this[Da[t]]=n[Da[t]]};Ut.prototype.getAssessedValue=function(n){var t;t=n.roadTotal*5,t+=n.railTotal*10,t+=n.policeStationPop*1e3,t+=n.fireStationPop*1e3,t+=n.hospitalPop*400,t+=n.stadiumPop*3e3,t+=n.seaportPop*5e3,t+=n.airportPop*1e4,t+=n.coalPowerPop*3e3,t+=n.nuclearPowerPop*6e3,this.cityAssessedValue=t*1e3};Ut.prototype.getPopulation=function(n){var t=this.cityPop;return this.cityPop=(n.resPop+(n.comPop+n.indPop)*8)*20,this.cityPopDelta=this.cityPop-t,this.cityPopDelta!==0&&this._emitEvent(Eg,this.cityPop),this.cityPop};Ut.prototype.getCityClass=function(n){return this.cityClass=Ut.CC_VILLAGE,n>2e3&&(this.cityClass=Ut.CC_TOWN),n>1e4&&(this.cityClass=Ut.CC_CITY),n>5e4&&(this.cityClass=Ut.CC_CAPITAL),n>1e5&&(this.cityClass=Ut.CC_METROPOLIS),n>5e5&&(this.cityClass=Ut.CC_MEGALOPOLIS),this.cityClass!==this.cityClassLast&&(this.cityClassLast=this.cityClass,this._emitEvent(Sg,this.cityClass)),this.cityClass};Ut.prototype.voteProblems=function(){for(var n=0;n<Ha;n++)this.problemVotes[n].index=n,this.problemVotes[n].voteCount=0;for(var t=0,e=0,i=0;e<100&&i<600;){var s=$.getRandom(300);Ai[t]>s&&(this.problemVotes[t].voteCount+=1,e++),t=(t+1)%Ha,i++}};var uS=function(n,t){for(var e=n.trafficDensityMap,i=n.landValueMap,s=0,r=1,a=0;a<i.gameMapWidth;a+=i.blockSize)for(var o=0;o<i.gameMapHeight;o+=i.blockSize)i.worldGet(a,o)>0&&(s+=e.worldGet(a,o),r++);var l=t.trafficAverage=Math.floor(s/r)*2.4;return l},dS=function(n){var t=(n.comPop+n.indPop)*8;if(t===0)return 0;var e=n.resPop/t;return t=Math.round((e-1)*255),Math.min(t,255)},Lg=function(n){return Math.min(n.firePop*5,255)};Ut.prototype.doProblems=function(n,t,e){Ai[Ut.CRIME]=n.crimeAverage,Ai[Ut.POLLUTION]=n.pollutionAverage,Ai[Ut.HOUSING]=n.landValueAverage*7/10,Ai[Ut.TAXES]=t.cityTax*10,Ai[Ut.TRAFFIC]=uS(e,n),Ai[Ut.UNEMPLOYMENT]=dS(n),Ai[Ut.FIRE]=Lg(n),this.voteProblems(),this.problemVotes.sort(function(i,s){return s.voteCount-i.voteCount}),this.problemOrder=this.problemVotes.map(function(i,s){return s>=Td||i.voteCount===0?null:i.index})};Ut.prototype.getScore=function(n){for(var t=n.census,e=n.budget,i=n.valves,s=this.cityScore,r=0,a=0;a<Ha;a++)r+=Ai[a];r=Math.floor(r/3),r=(250-Math.min(r,250))*4;var o=.85;i.resCap&&(r=Math.round(r*o)),i.comCap&&(r=Math.round(r*o)),i.indCap&&(r=Math.round(r*o)),e.roadEffect<e.MAX_ROAD_EFFECT&&(r-=e.MAX_ROAD_EFFECT-e.roadEffect),e.policeEffect<e.MAX_POLICE_STATION_EFFECT&&(r=Math.round(r*(.9+e.policeEffect/(10*e.MAX_POLICE_STATION_EFFECT)))),e.fireEffect<e.MAX_FIRE_STATION_EFFECT&&(r=Math.round(r*(.9+e.fireEffect/(10*e.MAX_FIRE_STATION_EFFECT)))),i.resValve<-1e3&&(r=Math.round(r*.85)),i.comValve<-1e3&&(r=Math.round(r*.85)),i.indValve<-1e3&&(r=Math.round(r*.85));var l=1;this.cityPop===0||this.cityPopDelta===0||this.cityPopDelta===this.cityPop?l=1:this.cityPopDelta>0?l=this.cityPopDelta/this.cityPop+1:this.cityPopDelta<0&&(l=.95+Math.floor(this.cityPopDelta/(this.cityPop-this.cityPopDelta))),r=Math.round(r*l),r=r-Lg(t)-e.cityTax,l=t.unpoweredZoneCount+t.poweredZoneCount,l>0&&(r=Math.round(r*(t.poweredZoneCount/l))),r=vt.clamp(r,0,1e3),this.cityScore=Math.round((this.cityScore+r)/2),this.cityScoreDelta=this.cityScore-s,this.cityScoreDelta!==0&&this._emitEvent(bg,this.cityScore)};Ut.prototype.doVotes=function(){this.cityYes=0;for(var n=0;n<100;n++){var t=$.getRandom(1e3);this.cityScore>t&&this.cityYes++}};Ut.prototype.getProblemNumber=function(n){return n<0||n>=Td?null:this.problemOrder[n]};Object.defineProperties(Ut,{CC_VILLAGE:vt.makeConstantDescriptor("VILLAGE"),CC_TOWN:vt.makeConstantDescriptor("TOWN"),CC_CITY:vt.makeConstantDescriptor("CITY"),CC_CAPITAL:vt.makeConstantDescriptor("CAPITAL"),CC_METROPOLIS:vt.makeConstantDescriptor("METROPOLIS"),CC_MEGALOPOLIS:vt.makeConstantDescriptor("MEGALOPOLIS"),CRIME:vt.makeConstantDescriptor(0),POLLUTION:vt.makeConstantDescriptor(1),HOUSING:vt.makeConstantDescriptor(2),TAXES:vt.makeConstantDescriptor(3),TRAFFIC:vt.makeConstantDescriptor(4),UNEMPLOYMENT:vt.makeConstantDescriptor(5),FIRE:vt.makeConstantDescriptor(6)});var jr=new En;function wd(n){this._map=n,this._actions=[]}var pS=function(n){return typeof n=="function"};wd.prototype.addAction=function(n,t){this._actions.push({criterion:n,action:t})};wd.prototype.mapScan=function(n,t,e){for(var i=0;i<this._map.height;i++)for(var s=n;s<t;s++){this._map.getTile(s,i,jr);var r=jr.getValue();if(!(r<Hs)){if(jr.isConductive()&&e.powerManager.setTilePower(s,i),jr.isZone()){e.repairManager.checkTile(s,i,e.cityTime);var a=jr.isPowered();a?e.census.poweredZoneCount+=1:e.census.unpoweredZoneCount+=1}for(var o=0,l=this._actions.length;o<l;o++){var c=this._actions[o],h=pS(c.criterion);if(h&&c.criterion.call(null,jr)){c.action.call(null,this._map,s,i,e);break}else if(!h&&c.criterion===r){c.action.call(null,this._map,s,i,e);break}}}}};var mS=[-1,0,1,0],gS=[0,-1,0,1],vS=function(n,t,e,i){if(i.census.firePop+=1,($.getRandom16()&3)===0){for(var s=0;s<4;s++)if($.getChance(7)){var r=t+mS[s],a=e+gS[s];if(n.testBounds(r,a)){var o=n.getTile(t,e);if(!o.isCombustible())continue;o.isZone()&&(ve.fireZone(n,t,e,i.blockMaps),o.getValue()>Lr&&i.spriteManager.makeExplosionAt(t,e)),n.setTo(tileUtils.randomFire())}}var l=10;s=i.blockMaps.fireStationEffectMap.worldGet(t,e),s>100?l=1:s>20?l=2:s>0&&(l=3),$.getRandom(l)===0&&n.setTo(t,e,Ct.randomRubble())}},_S=function(n,t,e,i){$.getChance(4095)&&n.setTile(t,e,_e,0)},MS=function(n,t,e,i){i.disasterManager.doFlood(t,e,i.blockMaps)},SS={registerHandlers:function(n,t){n.addAction(Ct.isFire,vS,!0),n.addAction(Ja,_S,!0),n.addAction(Ct.isFlood,MS,!0)}},xS=700,ES=2e3,Ks=ms(function(n){this._map=n,this._powerStack=[],this.powerGridMap=new dn(this._map.width,this._map.height,1)});Ks.prototype.setTilePower=function(n,t){var e=this._map.getTile(n,t),i=e.getValue();if(i===ii||i===vi||this.powerGridMap.worldGet(n,t)>0){e.addFlags(rs);return}e.removeFlags(rs)};Ks.prototype.clearPowerStack=function(){this._powerStackPointer=0,this._powerStack=[]};Ks.prototype.testForConductive=function(n,t){var e=he.move(n,t);return!!(this._map.isPositionInBounds(e)&&this._map.getTile(e.x,e.y).isConductive()&&this.powerGridMap.worldGet(e.x,e.y)===0)};Ks.prototype.doPowerScan=function(n){this.powerGridMap.clear();for(var t=n.coalPowerPop*xS+n.nuclearPowerPop*ES,e=0;this._powerStack.length>0;){var i=this._powerStack.pop(),s=void 0,r;do{if(e++,e>t){this._emitEvent(Ir);return}s&&(i=he.move(i,s)),this.powerGridMap.worldSet(i.x,i.y,1),r=0,cg(a=>{r>=2||this.testForConductive(i,a)&&(r++,s=a)}),r>1&&this._powerStack.push(new he(i.x,i.y))}while(r)}};Ks.prototype.coalPowerFound=function(n,t,e,i){i.census.coalPowerPop+=1,this._powerStack.push(new he(t,e));for(var s=[-1,2,1,2],r=[-1,-1,0,0],a=0;a<4;a++)n.addTileFlags(t+s[a],e+r[a],ln)};var bS=[3e4,2e4,1e4];Ks.prototype.nuclearPowerFound=function(n,t,e,i){if(i.disasterManager.disastersEnabled&&$.getRandom(bS[i.gameLevel])===0){i.disasterManager.doMeltdown(t,e);return}i.census.nuclearPowerPop+=1,this._powerStack.push(new he(t,e));for(var s=0;s<4;s++)n.addTileFlags(t,e,ln|Ne|rs|ge)};Ks.prototype.registerHandlers=function(n,t){n.addAction(vi,this.coalPowerFound.bind(this)),n.addAction(ii,this.nuclearPowerFound.bind(this)),t.addAction(vi,7,4),t.addAction(ii,7,4)};function Ah(n){this._map=n,this._actions=[]}var yS=function(n){return typeof n=="function"};Ah.prototype.addAction=function(n,t,e){this._actions.push({criterion:n,period:t,zoneSize:e})};Ah.prototype.repairZone=function(n,t,e){for(var i=this._map.getTileValue(n,t),s=i-e-2,r=-1;r<e-1;r++)for(var a=-1;a<e-1;a++){s++;var o=this._map.getTile(n+a,t+r);if(!(o.isZone()||o.isAnimated())){var l=o.getValue();(l<Br||l>=Ce)&&this._map.setTile(n+a,t+r,s,Ne|ge)}}};Ah.prototype.checkTile=function(n,t,e){for(var i=0,s=this._actions.length;i<s;i++){var r=this._actions[i],a=r.period;if((e&a)===0){var o=this._map.getTile(n,t),l=o.getValue(),c=yS(r.criterion);c&&r.criterion.call(null,o)?this.repairZone(n,t,r.zoneSize):!c&&r.criterion===l&&this.repairZone(n,t,r.zoneSize)}}};var bp=function(n,t,e,i,s,r,a){for(var o=0;o<7;o++){var l=t+i[o],c=e+s[o];n.testBounds(l,c)&&n.getTileValue(l,c)===(r[o]&Yc)&&n.setTileValue(l,c,a[o])}},yp=function(n,t,e,i,s,r,a){for(var o=0;o<7;o++){var l=t+i[o],c=e+s[o];if(n.testBounds(l,c)){var h=n.getTileValue(l,c);(h===an||(h&15)===(r[o]&15))&&n.setTileValue(l,c,a[o])}}},Tp=[0,1,0,0,0,0,1],wp=[-2,-2,-1,0,1,2,2],Ap=[cs|ot,Km|ot,st,Ys|ot,st,Jm|ot,Qm|ot],Rp=[Mn|ot,st,Mn|ot,Mn|ot,Mn|ot,Mn|ot,st],Cp=[-2,2,-2,-1,0,1,2],Pp=[-1,-1,0,0,0,0,0],Lp=[qm|ot,jm|ot,Si|ot,st,as|ot,st,Ym|ot],Dp=[st,st,rn|ot,rn|ot,rn|ot,rn|ot,rn|ot],TS=function(n,t,e,i,s){if(i===Ys)return $.getChance(3)&&s.spriteManager.getBoatDistance(t,e)>340&&yp(n,t,e,Tp,wp,Ap,Rp),!0;if(i==as)return $.getChance(3)&&s.spriteManager.getBoatDistance(t,e)>340&&yp(n,t,e,Cp,Pp,Lp,Dp),!0;if(s.spriteManager.getBoatDistance(t,e)<300||$.getChance(7)){if(i&1)return t<n.width-1&&n.getTileValue(t+1,e)===an?(bp(n,t,e,Tp,wp,Rp,Ap),!0):!1;if(e>0&&n.getTileValue(t,e-1)===an)return bp(n,t,e,Cp,Pp,Dp,Lp),!0}return!1},wS=[Ce,rd,ad],AS=function(n,t,e,i){i.census.roadTotal+=1;var s=n.getTile(t,e),r=s.getValue();if(i.budget.shouldDegradeRoad()&&$.getChance(511)&&(s=n.getTile(t,e),!s.isConductive()&&i.budget.roadEffect<($.getRandom16()&31))){s.getValue(),(r&15)<2||(r&15)===15?n.setTile(t,e,st,0):n.setTo(t,e,Ct.randomRubble());return}if(!(!s.isCombustible()&&(i.census.roadTotal+=4,TS(n,t,e,r,i)))){var a=0;r<rd?a=0:r<ad?a=1:(i.census.roadTotal+=1,a=2);var o=i.blockMaps.trafficDensityMap.worldGet(t,e)>>6;if(o>1&&(o-=1),o!==a){var l=(r-Ce&15)+wS[o],c=s.getFlags()&~ln;o>0&&(c|=ln),n.setTo(t,e,new En(l,c))}}},RS={registerHandlers:function(n,t){n.addAction(Ct.isRoad,AS)}},CS=function(n,t,e,i,s){this.type=n,this.map=t,this.spriteManager=e;var r=i,a=s,o=i>>4,l=s>>4;Object.defineProperty(this,"x",{configurable:!1,enumerable:!0,set:function(c){r=c,o=c>>4},get:function(){return r}}),Object.defineProperty(this,"y",{configurable:!1,enumerable:!0,set:function(c){a=c,l=c>>4},get:function(){return a}}),Object.defineProperty(this,"worldX",{configurable:!1,enumerable:!0,set:function(c){o=c,r=c<<4},get:function(){return o}}),Object.defineProperty(this,"worldY",{configurable:!1,enumerable:!0,set:function(c){l=c,a=c<<4},get:function(){return l}}),this.origX=0,this.origY=0,this.destX=0,this.destY=0,this.count=0,this.soundCount=0,this.dir=0,this.newDir=0,this.step=0,this.flag=0,this.turn=0,this.accel=0,this.speed=100},PS=function(){return["obj",this.type,"-",this.frame-1].join("")},LS=function(){var n=this.worldX,t=this.worldY;return n<0||t<0||n>=this.map.width||t>=this.map.height},DS={init:CS,getFileName:PS,spriteNotInBounds:LS},Vr=function(n){n.prototype=Object.create(DS),ms(n)};function Al(n,t,e,i){this.init(fs,n,t,e,i),this.width=48,this.height=48,this.xOffset=-24,this.yOffset=-24,e>At.worldToPix(n.width-20)?(this.destX=this.x-200,this.frame=7):(this.destX=this.x+200,this.frame=11),this.destY=this.y}Vr(Al);var IS=[0,0,6,8,6,0,-6,-8,-6,8,8,8],US=[0,-8,-6,0,6,8,6,0,-6,0,0,0];Al.prototype.move=function(n,t,e){var i=this.frame;if(n%5===0)if(i>8)i--,i<9&&(i=3),this.frame=i;else{var s=At.getDir(this.x,this.y,this.destX,this.destY);i=At.turnTo(i,s),this.frame=i}var r=At.absoluteDistance(this.x,this.y,this.destX,this.destY);if(r<50&&(this.destX=$.getRandom(At.worldToPix(this.map.width))+8,this.destY=$.getRandom(At.worldToPix(this.map.height))+8),t.enableDisasters){for(var a=!1,o=this.spriteManager.getSpriteList(),l=0;l<o.length;l++){var c=o[l];c.frame===0||c===this||(c.type===hs||c.type===fs)&&At.checkSpriteCollision(this,c)&&(c.explodeSprite(),a=!0)}a&&this.explodeSprite()}this.x+=IS[i],this.y+=US[i],this.spriteNotInBounds()&&(this.frame=0)};Al.prototype.explodeSprite=function(){this.frame=0,this.spriteManager.makeExplosionAt(this.x,this.y),this._emitEvent(vl,{showable:!0,x:this.worldX,y:this.worldY})};Object.defineProperties(Al,{ID:vt.makeConstantDescriptor(3),width:vt.makeConstantDescriptor(48),frames:vt.makeConstantDescriptor(11)});function Rl(n,t,e,i){this.init(zr,n,t,e,i),this.width=48,this.height=48,this.xOffset=-24,this.yOffset=-24,e<At.worldToPix(4)?this.frame=3:e>=At.worldToPix(n.width-4)?this.frame=7:i<At.worldToPix(4)?this.frame=5:i>=At.worldToPix(n.height-4)?this.frame=1:this.frame=3,this.newDir=this.frame,this.dir=10,this.count=1}Vr(Rl);var OS=function(n,t,e){var i=t+4;return i>8&&(i-=8),e!=i?!1:n==Mi||n==Mi+1||n==os||n==os+1},NS=[0,0,1,1,1,0,-1,-1,-1],FS=[0,-1,-1,0,1,1,1,0,-1],kS=[0,0,2,2,2,0,-2,-2,-2],BS=[0,-2,-2,0,2,2,2,0,-2],zS=[st,an,Mi,Mi+1,os,os+1,as,Ys],VS=10;Rl.prototype.move=function(n,t,e){var i=st,s,r,a;if(this.soundCount>0&&this.soundCount--,this.soundCount===0&&(($.getRandom16()&3)===1&&this._emitEvent(Tg),this.soundCount=200),this.count>0&&this.count--,this.count===0){if(this.count=9,this.frame!==this.newDir){this.frame=At.turnTo(this.frame,this.newDir);return}for(var o=$.getRandom16()&7,l=o;l<o+8;l++)if(s=(l&7)+1,s!==this.dir&&(r=this.worldX+NS[s],a=this.worldY+FS[s],this.map.testBounds(r,a)&&(i=this.map.getTileValue(r,a),i===an||i===as||i===Ys||OS(i,this.dir,s)))){this.newDir=s,this.frame=At.turnTo(this.frame,this.newDir),this.dir=s+4,this.dir>8&&(this.dir-=8);break}l===o+8&&(this.dir=VS,this.newDir=($.getRandom16()&7)+1)}else s=this.frame,s===this.newDir&&(this.x+=kS[s],this.y+=BS[s]);if(this.spriteNotInBounds()){this.frame=0;return}for(var c=0;c<8&&i!==zS[c];c++)c===7&&(this.explodeSprite(),At.destroyMapTile(this.spriteManager,this.map,e,this.x,this.y))};Rl.prototype.explodeSprite=function(){this.frame=0,this.spriteManager.makeExplosionAt(this.x,this.y),this._emitEvent(bl,{showable:!0,x:this.worldX,y:this.worldY})};Object.defineProperties(Rl,{ID:vt.makeConstantDescriptor(4),width:vt.makeConstantDescriptor(48),frames:vt.makeConstantDescriptor(8)});function Cl(n,t,e,i){this.init(hs,n,t,e,i),this.width=32,this.height=32,this.xOffset=-16,this.yOffset=-16,this.frame=5,this.count=1500,this.destX=$.getRandom(At.worldToPix(n.width))+8,this.destY=$.getRandom(At.worldToPix(n.height))+8,this.origX=e,this.origY=i}Vr(Cl);var HS=[0,0,3,5,3,0,-3,-5,-3],GS=[0,-5,-3,0,3,5,3,0,-3];Cl.prototype.move=function(n,t,e){if(this.soundCount>0&&this.soundCount--,this.count>0&&this.count--,this.count===0){var i=this.spriteManager.getSprite(ol);i!==null?(this.destX=i.x,this.destY=i.y):(i=this.spriteManager.getSprite(Zo),i!==null?(this.destX=i.x,this.destY=i.y):(this.destX=this.origX,this.destY=this.origY));var s=At.absoluteDistance(this.x,this.y,this.origX,this.origY);if(s<30){this.frame=0;return}}if(this.soundCount===0){var r=this.worldX,a=this.worldY;r>=0&&r<this.map.width&&a>=0&&a<this.map.height&&e.trafficDensityMap.worldGet(r,a)>170&&($.getRandom16()&7)===0&&(this._emitEvent(Ws,{x:r,y:a}),this._emitEvent(yg),this.soundCount=200)}var o=this.frame;if((n&3)===0){var l=At.getDir(this.x,this.y,this.destX,this.destY);o=At.turnTo(o,l),this.frame=o}this.x+=HS[o],this.y+=GS[o]};Cl.prototype.explodeSprite=function(){this.frame=0,this.spriteManager.makeExplosionAt(this.x,this.y),this._emitEvent(ul,{x:this.worldX,y:this.worldY})};Object.defineProperties(Cl,{ID:vt.makeConstantDescriptor(2),width:vt.makeConstantDescriptor(32),frames:vt.makeConstantDescriptor(8)});function Pl(n,t,e,i){this.init(dd,n,t,e,i),this.width=48,this.height=48,this.xOffset=-24,this.yOffset=-24,this.frame=1}Vr(Pl);Pl.prototype.startFire=function(n,t){if(n=this.worldX,t=this.worldY,!!this.map.testBounds(n,t)){var e=this.map.getTile(n,t),i=e.getValue();!e.isCombustible()&&i!==_e||e.isZone()||this.map.setTo(n,t,Ct.randomFire())}};Pl.prototype.move=function(n,t,e){if((n&1)===0){if(this.frame===1){var i=this.worldX,s=this.worldY;this._emitEvent(Kc),this._emitEvent(hl,{x:i,y:s})}this.frame++}this.frame>6&&(this.frame=0,this.startFire(this.x,this.y),this.startFire(this.x-16,this.y-16),this.startFire(this.x+16,this.y+16),this.startFire(this.x-16,this.y+16),this.startFire(this.x+16,this.y+16))};Object.defineProperties(Pl,{ID:vt.makeConstantDescriptor(7),width:vt.makeConstantDescriptor(48),frames:vt.makeConstantDescriptor(6)});function Rh(n,t,e,i){this.init(ol,n,t,e,i),this.width=48,this.height=48,this.xOffset=-24,this.yOffset=-24,e>At.worldToPix(n.width)/2?i>At.worldToPix(n.height)/2?this.frame=10:this.frame=7:i>At.worldToPix(n.height)/2?this.frame=1:this.frame=4,this.flag=0,this.count=1e3,this.destX=At.worldToPix(n.pollutionMaxX),this.destY=At.worldToPix(n.pollutionMaxY),this.origX=this.x,this.origY=this.y,this._seenLand=!1}Vr(Rh);var WS=[2,2,-2,-2,0],XS=[-2,2,2,-2,0],$S=[0,1,2,3],qS=[1,2,3,0],YS=[2,5,8,11],jS=[11,2,5,8];Rh.prototype.move=function(n,t,e){this.soundCount>0&&this.soundCount--;var i=Math.floor((this.frame-1)/3),s,r;if(i<4){s=(this.frame-1)%3,s===2&&(this.step=0),s===0&&(this.step=1),this.step?s++:s--;var a=At.absoluteDistance(this.x,this.y,this.destX,this.destY);if(a<60)if(this.flag===0)this.flag=1,this.destX=this.origX,this.destY=this.origY;else{this.frame=0,this._emitEvent(Jc);return}r=At.getDir(this.x,this.y,this.destX,this.destY),r=Math.floor((r-1)/2),r!==i&&$.getChance(10)&&($.getRandom16()&1?s=$S[i]:s=qS[i],i=4,this.soundCount||(this._emitEvent(wg),this.soundCount=50+$.getRandom(100)))}else i=4,r=this.frame,s=r-13&3,$.getRandom16()&3||($.getRandom16()&1?s=YS[s]:s=jS[s],i=Math.floor((s-1)/3),s=(s-1)%3);s=i*3+s+1,s>16&&(s=16),this.frame=s,this.x+=WS[i],this.y+=XS[i],this.count>0&&this.count--;var o=At.getTileValue(this.map,this.x,this.y);(o===-1||o===st&&this.count<500)&&(this.frame=0),(o===_e||o>id)&&(this._seenLand=!0);for(var l=this.spriteManager.getSpriteList(),c=0;c<l.length;c++){var h=l[c];h.frame!==0&&(h.type===fs||h.type===hs||h.type===zr||h.type===Ba)&&At.checkSpriteCollision(this,h)&&h.explodeSprite()}this.frame===0&&this._emitEvent(Jc),At.destroyMapTile(this.spriteManager,this.map,e,this.x,this.y),this._emitEvent(yd,{x:this.worldX,y:this.worldY})};Object.defineProperties(Rh,{ID:vt.makeConstantDescriptor(5),width:vt.makeConstantDescriptor(48),frames:vt.makeConstantDescriptor(16)});function Ch(n,t,e,i){this.init(Zo,n,t,e,i),this.width=48,this.height=48,this.xOffset=-24,this.yOffset=-40,this.frame=1,this.count=200}Vr(Ch);var ZS=[2,3,2,0,-2,-3],KS=[-2,0,2,3,2,0];Ch.prototype.move=function(n,t,e){var i=this.frame;i===2?this.flag?i=3:i=1:(i===1?this.flag=1:this.flag=0,i=2),this.count>0&&this.count--,this.frame=i;for(var s=this.spriteManager.getSpriteList(),r=0;r<s.length;r++){var a=s[r];a.frame!==0&&(a.type===fs||a.type===hs||a.type===zr||a.type===Ba)&&At.checkSpriteCollision(this,a)&&a.explodeSprite()}i=$.getRandom(5),this.x+=ZS[i],this.y+=KS[i],this.spriteNotInBounds()&&(this.frame=0),this.count!==0&&$.getRandom(500)===0&&(this.frame=0),this.frame===0&&this._emitEvent(Jc),At.destroyMapTile(this.spriteManager,this.map,e,this.x,this.y),this._emitEvent(yd,{x:this.worldX,y:this.worldY})};Object.defineProperties(Ch,{ID:vt.makeConstantDescriptor(6),width:vt.makeConstantDescriptor(48),frames:vt.makeConstantDescriptor(3)});function Ll(n,t,e,i){this.init(Ba,n,t,e,i),this.width=32,this.height=32,this.xOffset=-16,this.yOffset=-16,this.frame=1,this.dir=4}Vr(Ll);var JS=[0,16,0,-16],QS=[-16,0,16,0],tx=[0,4,0,-4,0],ex=[-4,0,4,0,0],Ip=[1,2,1,2,5],Up=3,Op=4,nx=5,ix=3,Vl=4;Ll.prototype.move=function(n,t,e){if((this.frame===Up||this.frame===Op)&&(this.frame=Ip[this.dir]),this.x+=tx[this.dir],this.y+=ex[this.dir],(n&3)===0){for(var i=$.getRandom16()&3,s=i;s<i+4;s++){var r=s&3;if(!(this.dir!==Vl&&r===(this.dir+2&3))){var a=At.getTileValue(this.map,this.x+JS[r],this.y+QS[r]);if(a>=os&&a<=od||a===Un||a===Qe){this.dir!==r&&this.dir!==Vl?this.dir+r===ix?this.frame=Up:this.frame=Op:this.frame=Ip[r],(a===In||a===ki)&&(this.frame=nx),this.dir=r;return}}}if(this.dir===Vl){this.frame=0;return}this.dir=Vl}};Ll.prototype.explodeSprite=function(){this.frame=0,this.spriteManager.makeExplosionAt(this.x,this.y),this._emitEvent(Tl,{showable:!0,x:this.worldX,y:this.worldY})};Object.defineProperties(Ll,{ID:vt.makeConstantDescriptor(1),width:vt.makeConstantDescriptor(32),frames:vt.makeConstantDescriptor(5)});var en=ms(function(n){this.spriteList=[],this.map=n,this.spriteCycle=0});en.prototype.getSprite=function(n){var t=this.spriteList.filter(function(e){return e.frame!==0&&e.type===n});return t.length===0?null:t[0]};en.prototype.getSpriteList=function(){return this.spriteList.slice()};en.prototype.getSpritesInView=function(n,t,e,i){n=At.worldToPix(n),t=At.worldToPix(t);var s=n+e,r=t+i;return this.spriteList.filter(function(a){var o=a.x+a.xOffset,l=a.y+a.yOffset,c=a.x+a.xOffset+a.width,h=a.y+a.yOffset+a.width,u=o>=n&&o<s,f=c>=n&&c<s,d=l>=t&&l<r,g=h>=t&&h<r;return(u||f)&&(d||g)})};en.prototype.moveObjects=function(n){var t=n.disasterManager,e=n.blockMaps;this.spriteCycle+=1;for(var i=this.spriteList.slice(),s=0,r=i.length;s<r;s++){var a=i[s];a.frame!==0&&a.move(this.spriteCycle,t,e)}this.pruneDeadSprites()};en.prototype.makeSprite=function(n,t,e){for(var i=new Js[n](this.map,this,t,e),s=0,r=wr.length;s<r;s++)i.addEventListener(wr[s],vt.reflectEvent.bind(this,wr[s]));return n==hs&&i.addEventListener(Ws,vt.reflectEvent.bind(this,Ws)),this.spriteList.push(i),i};en.prototype.makeTornado=function(){var n=this.getSprite(Zo);if(n!==null){n.count=200,this._emitEvent(Va,{trackable:!0,x:n.worldX,y:n.worldY,sprite:n});return}var t=$.getRandom(At.worldToPix(this.map.width)-800)+400,e=$.getRandom(At.worldToPix(this.map.height)-200)+100;n=this.makeSprite(Zo,t,e),this._emitEvent(Va,{trackable:!0,x:n.worldX,y:n.worldY,sprite:n})};en.prototype.makeExplosion=function(n,t){this.map.testBounds(n,t)&&this.makeExplosionAt(At.worldToPix(n),At.worldToPix(t))};en.prototype.makeExplosionAt=function(n,t){this.makeSprite(dd,n,t)};en.prototype.generatePlane=function(n,t){this.getSprite(fs)===null&&this.makeSprite(fs,At.worldToPix(n),At.worldToPix(t))};en.prototype.generateTrain=function(n,t,e){n.totalPop>10&&this.getSprite(Ba)===null&&$.getRandom(25)===0&&this.makeSprite(Ba,At.worldToPix(t)+8,At.worldToPix(e)+8)};en.prototype.generateShip=function(){var n,t;if($.getChance(3)){for(n=4;n<this.map.width-2;n++)if(this.map.getTileValue(n,0)===an){this.makeShipHere(n,0);return}}if($.getChance(3)){for(t=1;t<this.map.height-2;t++)if(this.map.getTileValue(0,t)===an){this.makeShipHere(0,t);return}}if($.getChance(3)){for(n=4;n<this.map.width-2;n++)if(this.map.getTileValue(n,this.map.height-1)===an){this.makeShipHere(n,this.map.height-1);return}}if($.getChance(3)){for(t=1;t<this.map.height-2;t++)if(this.map.getTileValue(this.map.width-1,t)===an){this.makeShipHere(this.map.width-1,t);return}}};en.prototype.getBoatDistance=function(n,t){for(var e=99999,i=At.worldToPix(n)+8,s=At.worldToPix(t)+8,r=0,a=this.spriteList.length;r<a;r++){var o=this.spriteList[r];if(o.type===zr&&o.frame!==0){var l=Math.abs(o.x-i)+Math.abs(o.y-s);e=Math.min(e,l)}}return e};en.prototype.makeShipHere=function(n,t){this.makeSprite(zr,At.worldToPix(n),At.worldToPix(t))};en.prototype.generateCopter=function(n,t){this.getSprite(hs)===null&&this.makeSprite(hs,At.worldToPix(n),At.worldToPix(t))};en.prototype.makeMonsterAt=function(n,t){var e=this.makeSprite(ol,At.worldToPix(n),At.worldToPix(t));this._emitEvent(ml,{trackable:!0,x:n,y:t,sprite:e})};en.prototype.makeMonster=function(){var n=this.getSprite(ol);n!==null&&(n.soundCount=1,n.count=1e3,n.destX=At.worldToPix(this.map.pollutionMaxX),n.destY=At.worldToPix(this.map.pollutionMaxY));for(var t=0,e=0;e<300;e++){var i=$.getRandom(this.map.width-20)+10,s=$.getRandom(this.map.height-10)+5,r=this.map.getTile(i,s);if(r.getValue()===st){this.makeMonsterAt(i,s),t=1;break}}t===0&&this.makeMonsterAt(60,50)};en.prototype.pruneDeadSprites=function(n){this.spriteList=this.spriteList.filter(function(t){return t.frame!==0})};var Js={};Js[Ba]=Ll;Js[zr]=Rl;Js[ol]=Rh;Js[hs]=Cl;Js[fs]=Al;Js[Zo]=Ch;Js[dd]=Pl;var sx=function(n,t,e,i){i.census.stadiumPop+=1,n.getTile(t,e).isPowered()&&(i.cityTime+t+e&31)===0&&(n.putZone(t,e,gh,4),n.addTileFlags(t,e,rs),n.setTile(t+1,e,ud,ln),n.setTile(t+1,e+1,p1,ln))},rx=function(n,t,e,i){i.census.stadiumPop+=1;var s=n.getTile(t,e).isPowered();(i.cityTime+t+e&7)===0&&(n.putZone(t,e,Oi,4),s&&n.addTileFlags(t,e,rs))},ax={registerHandlers:function(n,t){n.addAction(Oi,sx),n.addAction(gh,rx),t.addAction(Oi,15,4)}},ox=function(n,t,e,i){if(i.census.railTotal+=1,i.spriteManager.generateTrain(i.census,t,e),i.budget.shouldDegradeRoad()&&$.getChance(511)){var s=n.getTile(t,e);if(s.isConductive())return;if(i.budget.roadEffect<($.getRandom16()&31)){var r=s.getValue();r<os+2?n.setTile(t,e,st,0):n.setTo(t,e,Ct.randomRubble())}}},lx=function(n,t,e,i){i.census.airportPop+=1;var s=n.getTile(t,e);if(s.isPowered()){if(n.getTileValue(t+1,e-1)===_p&&n.setTile(t+1,e-1,Zm,Ne|ln|ge),$.getRandom(5)===0){i.spriteManager.generatePlane(t,e);return}$.getRandom(12)===0&&i.spriteManager.generateCopter(t,e)}else n.setTile(t+1,e-1,_p,Ne|ge)},cx=function(n,t,e,i){i.census.seaportPop+=1;var s=n.getTile(t,e);s.isPowered()&&i.spriteManager.getSprite(zr)===null&&i.spriteManager.generateShip()},hx={registerHandlers:function(n,t){n.addAction(Ct.isRail,ox),n.addAction(ts,cx),n.addAction(Oe,lx),t.addAction(ts,15,4),t.addAction(Oe,7,6)}},Ph=ms(function(){this.resValve=0,this.comValve=0,this.indValve=0,this.resCap=!1,this.comCap=!1,this.indCap=!1}),Np=2e3,Fp=1500,kp=1500,qh=[200,150,120,100,80,50,30,0,-10,-40,-100,-150,-200,-250,-300,-350,-400,-450,-500,-550,-600],fx=[1.2,1.1,.98];Ph.prototype.save=function(n){n.resValve=this.resValve,n.comValve=this.comValve,n.indValve=this.indValve};Ph.prototype.load=function(n){this.resValve=n.resValve,this.comValve=n.comValve,this.indValve=n.indValve,this._emitEvent(wl)};Ph.prototype.setValves=function(n,t,e){var i=8,s=.02,r=1.3,a=3.7,o=5,l=1.3,c=2,h=2,u=2,f=20,d=600,g,v,m=t.resPop/i;t.totalPop=Math.round(m+t.comPop+t.indPop),t.resPop>0?g=(t.comHist10[1]+t.indHist10[1])/m:g=1;var p=m*(g-1),M=m*s,S=m+p+M;v=t.comHist10[1]+t.indHist10[1],v>0?v=t.resHist10[1]/v:v=1,v=vt.clamp(v,0,r);var _=(m+t.comPop+t.indPop)/a,C=_*v,A=t.indPop*v*fx[n];A=Math.max(A,o);var R;m>0?R=S/m:R=l;var P;t.comPop>0?P=C/t.comPop:P=C;var y;t.indPop>0?y=A/t.indPop:y=A,R=Math.min(R,c),P=Math.min(P,h),y=Math.min(y,u);var E=Math.min(e.cityTax+n,f);R=(R-1)*d+qh[E],P=(P-1)*d+qh[E],y=(y-1)*d+qh[E],this.resValve=vt.clamp(this.resValve+Math.round(R),-Np,Np),this.comValve=vt.clamp(this.comValve+Math.round(P),-Fp,Fp),this.indValve=vt.clamp(this.indValve+Math.round(y),-kp,kp),this.resCap&&this.resValve>0&&(this.resValve=0),this.comCap&&this.comValve>0&&(this.comValve=0),this.indCap&&this.indValve>0&&(this.indValve=0),this._emitEvent(wl)};var Qt=ms(function(n,t,e,i){this._map=n,this.setLevel(t),this.setSpeed(e),this._phaseCycle=0,this._simCycle=0,this._cityTime=0,this._cityPopLast=0,this._messageLast=void 0,this._startingYear=1900,this._cityYearLast=-1,this._cityMonthLast=-1,this._lastPowerMessage=null,this.evaluation=new Ut(this._gameLevel),this._valves=new Ph,this.budget=new Bn,this._census=new no,this._powerManager=new Ks(this._map),this.spriteManager=new en(this._map),this._mapScanner=new wd(this._map),this._repairManager=new Ah(this._map),this._traffic=new We(this._map,this.spriteManager),this.disasterManager=new bi(this._map,this.spriteManager,this._gameLevel),this.blockMaps={cityCentreDistScoreMap:new dn(this._map.width,this._map.height,8),crimeRateMap:new dn(this._map.width,this._map.height,2),fireStationMap:new dn(this._map.width,this._map.height,8),fireStationEffectMap:new dn(this._map.width,this._map.height,8),landValueMap:new dn(this._map.width,this._map.height,2),policeStationMap:new dn(this._map.width,this._map.height,8),policeStationEffectMap:new dn(this._map.width,this._map.height,8),pollutionDensityMap:new dn(this._map.width,this._map.height,2),populationDensityMap:new dn(this._map.width,this._map.height,2),rateOfGrowthMap:new dn(this._map.width,this._map.height,8),terrainDensityMap:new dn(this._map.width,this._map.height,4),trafficDensityMap:new dn(this._map.width,this._map.height,2),tempMap1:new dn(this._map.width,this._map.height,2),tempMap2:new dn(this._map.width,this._map.height,2),tempMap3:new dn(this._map.width,this._map.height,4)},this._clearCensus(),i?this.load(i):(this.budget.setFunds(2e4),this._census.totalPop=1),this.init()});Qt.prototype.setLevel=function(n){if(n!==Qt.LEVEL_EASY&&n!==Qt.LEVEL_MED&&n!==Qt.LEVEL_HARD)throw new Error("Invalid level!");this._gameLevel=n};Qt.prototype.setSpeed=function(n){if(n!==Qt.SPEED_PAUSED&&n!==Qt.SPEED_SLOW&&n!==Qt.SPEED_MED&&n!==Qt.SPEED_FAST)throw new Error("Invalid speed!");this._speed=n};Qt.prototype.isPaused=function(){return this._speed===Qt.SPEED_PAUSED};var Ia=["_cityTime","_speed","_gameLevel"];Qt.prototype.save=function(n){for(var t=0,e=Ia.length;t<e;t++)n[Ia[t]]=this[Ia[t]];this._map.save(n),this.evaluation.save(n),this._valves.save(n),this.budget.save(n),this._census.save(n)};Qt.prototype.load=function(n){for(var t=0,e=Ia.length;t<e;t++)this[Ia[t]]=n[Ia[t]];this._map.load(n),this.evaluation.load(n),this._valves.load(n),this.budget.load(n),this._census.load(n)};Qt.prototype.simTick=function(){this._simFrame(),this._updateTime()};Qt.prototype._simFrame=function(){if(!this.budget.awaitingValues){var n=100;switch(this._speed){case Qt.SPEED_PAUSED:return;case Qt.SPEED_SLOW:break;case Qt.SPEED_MED:n=50;break;case Qt.SPEED_FAST:n=10;break;default:console.warn("Unexpected speed ("+this._speed+"): defaulting to slow")}var t=new Date;if(!(t-this._lastTickTime<n)){var e=this._constructSimData();this._simulate(e),this._lastTickTime=new Date}}};Qt.prototype._clearCensus=function(){this._census.clearCensus(),this._powerManager.clearPowerStack(),this.blockMaps.fireStationMap.clear(),this.blockMaps.policeStationMap.clear()};Qt.prototype._constructSimData=function(){return{blockMaps:this.blockMaps,budget:this.budget,census:this._census,cityTime:this._cityTime,disasterManager:this.disasterManager,gameLevel:this._gameLevel,repairManager:this._repairManager,powerManager:this._powerManager,simulator:this,spriteManager:this.spriteManager,trafficManager:this._traffic,valves:this._valves}};Qt.prototype.init=function(){this._lastTickTime=-1;for(var n=["CLASSIFICATION_UPDATED","POPULATION_UPDATED","SCORE_UPDATED"].map(function(s){return KM[s]}),t=0,e=n.length;t<e;t++)this.evaluation.addEventListener(n[t],vt.reflectEvent.bind(this,n[t]));for(this._powerManager.addEventListener(Ir,function(s){var r=new Date;(this._lastPowerMessage===null||r-this._lastPowerMessage>1e3*60*2)&&(this._emitEvent(Re,{subject:Ir}),this._lastPowerMessage=r)}.bind(this)),this.budget.addEventListener(Jo,vt.reflectEvent.bind(this,Jo)),this.budget.addEventListener(za,vt.reflectEvent.bind(this,za)),this.budget.addEventListener(Dr,this._wrapMessage.bind(this,Dr)),this._valves.addEventListener(wl,this._onValveChange.bind(this)),t=0,e=Ps.length;t<e;t++)this.spriteManager.addEventListener(Ps[t],this._wrapMessage.bind(this,Ps[t])),this.disasterManager.addEventListener(Ps[t],this._wrapMessage.bind(this,Ps[t]));for(t=0,e=wr.length;t<e;t++)this.spriteManager.addEventListener(wr[t],this._wrapMessage.bind(this,wr[t]));this.spriteManager.addEventListener(Ws,this._wrapMessage.bind(this,Ws)),dg.registerHandlers(this._mapScanner,this._repairManager),hS.registerHandlers(this._mapScanner,this._repairManager),gg.registerHandlers(this._mapScanner,this._repairManager),SS.registerHandlers(this._mapScanner,this._repairManager),this._powerManager.registerHandlers(this._mapScanner,this._repairManager),RS.registerHandlers(this._mapScanner,this._repairManager),_g.registerHandlers(this._mapScanner,this._repairManager),ax.registerHandlers(this._mapScanner,this._repairManager),hx.registerHandlers(this._mapScanner,this._repairManager);var i=this._constructSimData();this._mapScanner.mapScan(0,this._map.width,i),this._powerManager.doPowerScan(this._census),Ri.pollutionTerrainLandValueScan(this._map,this._census,this.blockMaps),Ri.crimeScan(this._census,this.blockMaps),Ri.populationDensityScan(this._map,this.blockMaps),Ri.fireAnalysis(this.blockMaps)};var ux=[2,4,5],dx=[2,7,17],px=[1,8,18],mx=[1,9,19],gx=[1,10,20],Dg=4,vx=Dg*10,_x=48,Mx=function(n){this._phaseCycle&=15;var t=this._speed-1;switch(this._phaseCycle){case 0:++this._simCycle>1023&&(this._simCycle=0),this._cityTime++,(this._simCycle&1)===0&&this._valves.setValves(this._gameLevel,this._census,this.budget),this._clearCensus();break;case 1:case 2:case 3:case 4:case 5:case 6:case 7:case 8:this._mapScanner.mapScan((this._phaseCycle-1)*this._map.width/8,this._phaseCycle*this._map.width/8,n);break;case 9:this._cityTime%Dg===0&&this._census.take10Census(this.budget),this._cityTime%vx===0&&this._census.take120Census(this.budget),this._cityTime%_x===0&&(this.budget.collectTax(this._gameLevel,this._census),this.evaluation.cityEvaluation(n));break;case 10:this._simCycle%5===0&&Ri.neutraliseRateOfGrowthMap(n.blockMaps),Ri.neutraliseTrafficMap(this.blockMaps),this._sendMessages();break;case 11:this._simCycle%ux[t]===0&&this._powerManager.doPowerScan(this._census);break;case 12:this._simCycle%dx[t]===0&&Ri.pollutionTerrainLandValueScan(this._map,this._census,this.blockMaps);break;case 13:this._simCycle%px[t]===0&&Ri.crimeScan(this._census,this.blockMaps);break;case 14:this._simCycle%mx[t]===0&&Ri.populationDensityScan(this._map,this.blockMaps);break;case 15:this._simCycle%gx[t]===0&&Ri.fireAnalysis(this.blockMaps),this.disasterManager.doDisasters(this._census);break}this._phaseCycle=this._phaseCycle+1&15};Qt.prototype._simulate=function(n){this.evaluation.cityEvaluation(n),this._simulate=Mx,this._simulate(n)};Qt.prototype._wrapMessage=function(n,t){this._emitEvent(Re,{subject:n,data:t})};Qt.prototype._sendMessages=function(){this._checkGrowth();var n=this._census.resZonePop+this._census.comZonePop+this._census.indZonePop,t=this._census.nuclearPowerPop+this._census.coalPowerPop;switch(this._cityTime&63){case 1:Math.floor(n/4)>=this._census.resZonePop&&this._emitEvent(Re,{subject:Md});break;case 5:Math.floor(n/8)>=this._census.comZonePop&&this._emitEvent(Re,{subject:Eh});break;case 10:Math.floor(n/8)>=this._census.indZonePop&&this._emitEvent(Re,{subject:bh});break;case 14:n>10&&n*2>this._census.roadTotal&&this._emitEvent(Re,{subject:yh});break;case 18:n>50&&n>this._census.railTotal&&this._emitEvent(Re,{subject:_d});break;case 22:n>10&&t===0&&this._emitEvent(Re,{subject:vd});break;case 26:this._census.resPop>500&&this._census.stadiumPop===0?(this._emitEvent(Re,{subject:xd}),this._valves.resCap=!0):this._valves.resCap=!1;break;case 28:this._census.indPop>70&&this._census.seaportPop===0?(this._emitEvent(Re,{subject:Sd}),this._valves.indCap=!0):this._valves.indCap=!1;break;case 30:this._census.comPop>100&&this._census.airportPop===0?(this._emitEvent(Re,{subject:gd}),this._valves.comCap=!0):this._valves.comCap=!1;break;case 32:var e=this._census.unpoweredZoneCount+this._census.poweredZoneCount;if(e>0&&this._census.poweredZoneCount/e<.7&&t>0){var i=new Date;(this._lastPowerMessage===null||i-this._lastPowerMessage>1e3*60*2)&&(this._emitEvent(Re,{subject:ll}),this._lastPowerMessage=i)}break;case 35:this._census.pollutionAverage>60&&this._emitEvent(Re,{subject:pl,data:{x:this._map.pollutionMaxX,y:this._map.pollutionMaxY}});break;case 42:this._census.crimeAverage>100&&this._emitEvent(Re,{subject:dl});break;case 45:this._census.totalPop>60&&this._census.fireStationPop===0&&this._emitEvent(Re,{subject:xh});break;case 48:this._census.totalPop>60&&this._census.policeStationPop===0&&this._emitEvent(Re,{subject:Th});break;case 51:this.budget.cityTax>12&&this._emitEvent(Re,{subject:yl});break;case 54:this.budget.roadEffect<Math.floor(5*this.budget.MAX_ROAD_EFFECT/8)&&this._census.roadTotal>30&&this._emitEvent(Re,{subject:bd});break;case 57:this.budget.fireEffect<Math.floor(7*this.budget.MAX_FIRE_STATION_EFFECT/10)&&this._census.totalPop>20&&this._emitEvent(Re,{subject:md});break;case 60:this.budget.policeEffect<Math.floor(7*this.budget.MAX_POLICE_STATION_EFFECT/10)&&this._census.totalPop>20&&this._emitEvent(Re,{subject:Ed});break;case 63:this._census.trafficAverage>60&&this._emitEvent(Re,{subject:wh});break}};Qt.prototype._checkGrowth=function(){if((this._cityTime&3)===0){var n="",t=this.evaluation.getPopulation(this._census);if(t!==this._cityPopLast){var e=this.evaluation.getCityClass(this._cityPopLast),i=this.evaluation.getCityClass(t);if(e!==i)switch(i){case Ut.CC_VILLAGE:break;case Ut.CC_TOWN:n=El;break;case Ut.CC_CITY:n=Ml;break;case Ut.CC_CAPITAL:n=_l;break;case Ut.CC_METROPOLIS:n=Sl;break;case Ut.CC_MEGALOPOLIS:n=xl;break}}n!==""&&n!==this._messageLast&&(this._emitEvent(Re,{subject:n}),this._messageLast=n),this._cityPopLast=t}};Qt.prototype._onValveChange=function(){this._resLast=this._valves.resValve,this._comLast=this._valves.comValve,this._indLast=this._valves.indValve,this._emitEvent(wl,{residential:this._valves.resValve,commercial:this._valves.comValve,industrial:this._valves.indValve})};Qt.prototype.getDate=function(){var n=Math.floor(this._cityTime/48)+this._startingYear,t=Math.floor(this._cityTime%48)>>2;return{month:t,year:n}};Qt.prototype._setYear=function(n){n<this._startingYear&&(n=this._startingYear),n=n-this._startingYear-this._cityTime/48,this._cityTime+=n*48,this._updateTime()};Qt.prototype._updateTime=function(){var n=1e6,t=Math.floor(this._cityTime/48)+this._startingYear,e=Math.floor(this._cityTime%48)>>2;if(t>=n){this.setYear(startingYear);return}(this._cityYearLast!==t||this._cityMonthLast!==e)&&(this._cityYearLast=t,this._cityMonthLast=e,this._emitEvent(xg,{month:e,year:t}))};Object.defineProperties(Qt,{LEVEL_EASY:vt.makeConstantDescriptor(0),LEVEL_MED:vt.makeConstantDescriptor(1),LEVEL_HARD:vt.makeConstantDescriptor(2),SPEED_PAUSED:vt.makeConstantDescriptor(0),SPEED_SLOW:vt.makeConstantDescriptor(1),SPEED_MED:vt.makeConstantDescriptor(2),SPEED_FAST:vt.makeConstantDescriptor(3)});class Ad{constructor(t,e,i,s){this.inclusiveStartX=t,this.inclusiveStartY=e,this.exclusiveEndX=t+i,this.exclusiveEndY=e+s}static fromOrigin(t,e){return new Ad(0,0,t,e)}exclusiveEndX;exclusiveEndY;contains(t){const{x:e,y:i}=t;return this.xInBounds(e)&&this.yInBounds(i)}toString(){const t=new he(this.inclusiveStartX,this.inclusiveStartY),e=new he(this.exclusiveEndX-1,this.exclusiveEndY-1);return`Bounds Rectangle: ${t} - ${e}`}xInBounds(t){return t>=this.inclusiveStartX&&t<this.exclusiveEndX}yInBounds(t){return t>=this.inclusiveStartY&&t<this.exclusiveEndY}}function Be(n,t,e){if(!(this instanceof Be))return new Be(n,t,e);if(arguments.length>1&&typeof n=="number"&&(n<1||t<1))throw new Error("GameMap constructor called with invalid width or height "+n+" "+t);arguments.length===0?(n=120,t=100,e=new En().getValue()):arguments.length===1?(typeof n=="number"?e=n:e=n.getValue(),n=120,t=100):arguments.length===2?e=new En().getValue():arguments.length===3&&typeof e=="object"&&(e=e.getValue()),this.width=n,this.height=t,this.bounds=Ad.fromOrigin(n,t);for(var i=[],s=0,r=n*t;s<r;s++)i[s]=new En(e);this._data=i,this.cityCentreX=Math.floor(this.width/2),this.cityCentreY=Math.floor(this.height/2),this.pollutionMaxX=this.cityCentreX,this.pollutionMaxY=this.cityCentreY}var Ua=["cityCentreX","cityCentreY","pollutionMaxX","pollutionMaxY","width","height"];Be.prototype.save=function(n){for(var t=0,e=Ua.length;t<e;t++)n[Ua[t]]=this[Ua[t]];n.map=this._data.map(function(i){return{value:i.getRawValue()}})};Be.prototype.load=function(n){for(var t=0,e=Ua.length;t<e;t++)this[Ua[t]]=n[Ua[t]];var i=n.map;for(t=0,e=i.length;t<e;t++)this.setTileValue(t%this.width,Math.floor(t/this.width),i[t].value)};Be.prototype._calculateIndex=function(n,t){return n+t*this.width};Be.prototype.isPositionInBounds=function(n){return this.bounds.contains(n)};Be.prototype.testBounds=function(n,t){return this.isPositionInBounds(new he(n,t))};Be.prototype.getTile=function(n,t,e){typeof n=="object"&&(t=n.y,n=n.x);var i=this.width,s=this.height;if(n<0||t<0||n>=i||t>=s)return console.warn("getTile called with bad bounds",n,t),new En(Tr);var r=n+t*i,a=this._data[r];return e&&e.setFrom(a),a};Be.prototype.getTileValue=function(n,t){if(arguments.length<1)throw new Error("GameMap getTileValue called with too few arguments"+[].toString.apply(arguments));if(typeof n=="object"&&(t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap getTileValue called with invalid bounds "+n+", "+t);var e=this._calculateIndex(n,t);return this._data[e].getValue()};Be.prototype.getTileFlags=function(n,t){if(arguments.length<1)throw new Error("GameMap getTileFlags called with too few arguments"+[].toString.apply(arguments));if(typeof n=="object"&&(t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap getTileFlags called with invalid bounds "+n+", "+t);var e=this._calculateIndex(n,t);return this._data[e].getFlags()};Be.prototype.getTiles=function(n,t,e,i){if(arguments.length<3)throw new Error("GameMap getTiles called with too few arguments"+[].toString.apply(arguments));if(arguments.length===3&&(i=e,e=t,t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap getTiles called with invalid bounds "+n+", "+t);for(var s=[],r=t,a=t+i;r<a;r++){s[r-t]=[];for(var o=n,l=n+e;o<l;o++){var c=this._calculateIndex(o,r);s[r-t].push(this._data[c])}}return s};Be.prototype.getTileValuesForPainting=function(n,t,e,i,s){if(s=s||[],arguments.length<3)throw new Error("GameMap getTileValuesForPainting called with too few arguments"+[].toString.apply(arguments));arguments.length===3&&(i=e,e=t,t=n.y,n=n.x);for(var r=this.width,a=this.height,o=t,l=t+i;o<l;o++)for(var c=n,h=n+e;c<h;c++){if(o<0||c<0||o>=a||c>=r){s[(o-t)*e+(c-n)]=Tr;continue}var u=c+o*r;s[(o-t)*e+(c-n)]=this._data[u].getRawValue()}return s};Be.prototype.getTileFromMapOrDefault=function(n,t,e){switch(t){case vh:return n.y>0?this.getTileValue(n.x,n.y-1):e;case _h:return n.x<this.width-1?this.getTileValue(n.x+1,n.y):e;case Mh:return n.y<this.height-1?this.getTileValue(n.x,n.y+1):e;case Sh:return n.x>0?this.getTileValue(n.x-1,n.y):e;default:return e}};Be.prototype.setTile=function(n,t,e,i){if(arguments.length<3)throw new Error("GameMap setTile called with too few arguments"+[].toString.apply(arguments));if(arguments.length===3&&(i=e,e=t,t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap setTile called with invalid bounds "+n+", "+t);var s=this._calculateIndex(n,t);this._data[s].set(e,i)};Be.prototype.setTo=function(n,t,e){if(arguments.length<2)throw new Error("GameMap setTo called with too few arguments"+[].toString.apply(arguments));if(e===void 0&&(e=t,t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap setTo called with invalid bounds "+n+", "+t);var i=this._calculateIndex(n,t);this._data[i]=e};Be.prototype.setTileValue=function(n,t,e){if(arguments.length<2)throw new Error("GameMap setTileValue called with too few arguments"+[].toString.apply(arguments));if(arguments.length===2&&(e=t,t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap setTileValue called with invalid bounds "+n+", "+t);var i=this._calculateIndex(n,t);this._data[i].setValue(e)};Be.prototype.setTileFlags=function(n,t,e){if(arguments.length<2)throw new Error("GameMap setTileFlags called with too few arguments"+[].toString.apply(arguments));if(arguments.length===2&&(e=t,t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap setTileFlags called with invalid bounds "+n+", "+t);var i=this._calculateIndex(n,t);this._data[i].setFlags(e)};Be.prototype.addTileFlags=function(n,t,e){if(arguments.length<2)throw new Error("GameMap addTileFlags called with too few arguments"+[].toString.apply(arguments));if(arguments.length===2&&(e=t,t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap addTileFlags called with invalid bounds "+n+", "+t);var i=this._calculateIndex(n,t);this._data[i].addFlags(e)};Be.prototype.removeTileFlags=function(n,t,e){if(arguments.length<2)throw new Error("GameMap removeTileFlags called with too few arguments"+[].toString.apply(arguments));if(arguments.length===2&&(e=t,t=n.y,n=n.x),!this.testBounds(n,t))throw new Error("GameMap removeTileFlags called with invalid bounds "+n+", "+t);var i=this._calculateIndex(n,t);this._data[i].removeFlags(e)};Be.prototype.putZone=function(n,t,e,i){var s,r;if(!this.testBounds(n,t)||!this.testBounds(n-1+i-1,t-1+i-1))throw new Error("GameMap putZone called with invalid bounds "+s+", "+r);var a=e-1-i,o=n-1,l=t-1;for(r=l;r<l+i;r++)for(s=o;s<o+i;s++)s===n&&r===t?this.setTo(s,r,new En(a,qc|Ka)):this.setTo(s,r,new En(a,qc)),a+=1};var Yh,Sx=18,xx=function(n,t){n=n||120,t=t||100,Yh=$.getRandom(2)-1;var e=new Be(n,t);if(Yh<0&&$.getRandom(100)<10)return bx(e),e;Yh===1?Ig(e):Ex(e);{var i=40+$.getRandom(e.width-80),s=33+$.getRandom(e.height-67),r=new he(i,s);Px(e,r)}return yx(e),Og(e),Ug(e),e},Ex=function(n){for(var t=0;t<n.width;t++)for(var e=0;e<n.height;e++)n.setTile(t,e,_e,0)},Ig=function(n){var t=Sx,e,i;for(e=0;e<n.width;e++)for(i=0;i<n.height;i++)e<5||e>=n.width-5||i<5||i>=n.height-5?n.setTile(e,i,st,0):n.setTile(e,i,_e,0);for(e=0;e<n.width-5;e+=2){var s=$.getERandom(t);Ea(n,new he(e,s)),s=n.height-10-$.getERandom(t),Ea(n,new he(e,s)),ba(n,new he(e,0)),ba(n,new he(e,n.height-6))}for(i=0;i<n.height-5;i+=2){var r=$.getERandom(t);Ea(n,new he(r,i)),r=n.width-10-$.getERandom(t),Ea(n,new he(r,i)),ba(n,new he(0,i)),ba(n,new he(n.width-6,i))}},bx=function(n){Ig(n),Og(n),Ug(n)},yx=function(n){var t;for(t=$.getRandom(10);t>0;){var e=$.getRandom(n.width-21)+10,i=$.getRandom(n.height-20)+10;Tx(n,new he(e,i)),t--}},Tx=function(n,t){for(var e=$.getRandom(12)+2;e>0;){var i=new he(t,$.getRandom(12)-6,$.getRandom(12)-6);$.getRandom(4)?ba(n,i):Ea(n,i),e--}},wx=function(n,t,e){var i;i=$.getRandom(150)+50;for(var s=new he(t,e);i>0;){var r=L1();if(s=he.move(s,r),!n.isPositionInBounds(s))return;n.getTileValue(s)===_e&&n.setTile(s,zm,km),i--}},Ug=function(n){var t;t=$.getRandom(100)+50;for(var e=0;e<t;e++){var i=$.getRandom(n.width-1),s=$.getRandom(n.height-1);wx(n,i,s)}Bp(n),Bp(n)},Ax=[13|ot,13|ot,17|ot,15|ot,5|ot,st,19|ot,17|ot,9|ot,11|ot,st,13|ot,7|ot,9|ot,5|ot,st],Og=function(n){for(var t=[-1,0,1,0],e=[0,1,0,-1],i=0;i<n.width;i++)for(var s=0;s<n.height;s++)if(n.getTileValue(i,s)===Kt){for(var r=0,a=0;a<4;a++){r=r<<1;var o=i+t[a],l=s+e[a];n.testBounds(o,l)&&n.getTileValue(o,l)!==_e&&(n.getTileValue(o,l)<qo||n.getTileValue(o,l)>Vm)&&r++}var c=Ax[r&15];c!==st&&$.getRandom(1)&&c++,n.setTileValue(i,s,c,0)}},Yf=function(n){return n>=qo&&n<=Vm},Bp=function(n){for(var t=0;t<n.width;t++)for(var e=0;e<n.height;e++)Yf(n.getTileValue(t,e))&&Cx(n,t,e)},Rx=[0,0,0,34,0,0,36,35,0,32,0,33,30,31,29,37],Cx=function(n,t,e,i){var s=[-1,0,1,0],r=[0,1,0,-1];if(Yf(n.getTileValue(t,e))){for(var a=0,o=0;o<4;o++){a=a<<1;var l=t+s[o],c=e+r[o];n.testBounds(l,c)&&Yf(n.getTileValue(l,c))&&a++}var h=Rx[a&15];h?(h!==zm&&t+e&1&&(h=h-8),n.setTile(t,e,h,km)):n.setTileValue(t,e,h,0)}},Px=function(n,t){var e=Mp();zp(n,t,e,e),e=e.oppositeDirection();var i=zp(n,t,e,e);e=Mp(),Lx(n,t,e,i)},zp=function(n,t,e,i){var s,r;for(s=100,r=200;n.testBounds(t.x+4,t.y+4);)Ea(n,t),$.getRandom(s)<10?i=e:($.getRandom(r)>90&&(i=i.rotateClockwise()),$.getRandom(r)>90&&(i=i.rotateCounterClockwise())),t=he.move(t,i);return i},Lx=function(n,t,e,i){var s,r;for(s=100,r=200;n.testBounds(t.x+3,t.y+3);)ba(n,t),$.getRandom(s)<10?i=e:($.getRandom(r)>90&&(i=i.rotateClockwise()),$.getRandom(r)>90&&(i=i.rotateCounterClockwise())),t=he.move(t,i);return i},Ng=function(n,t,e,i){if(t!==0&&n.testBounds(e,i)){var s=n.getTileValue(e,i);s!==_e&&(s===st&&t!==an||s===an)||n.setTile(e,i,t,0)}},Ea=function(n,t){for(var e=[[0,0,0,Kt,Kt,Kt,0,0,0],[0,0,Kt,st,st,st,Kt,0,0],[0,Kt,st,st,st,st,st,Kt,0],[Kt,st,st,st,st,st,st,st,Kt],[Kt,st,st,st,an,st,st,st,Kt],[Kt,st,st,st,st,st,st,st,Kt],[0,Kt,st,st,st,st,st,Kt,0],[0,0,Kt,st,st,st,Kt,0,0],[0,0,0,Kt,Kt,Kt,0,0,0]],i=0;i<9;i++)for(var s=0;s<9;s++)Ng(n,e[s][i],t.x+i,t.y+s)},ba=function(n,t){for(var e=[[0,0,Kt,Kt,0,0],[0,Kt,st,st,Kt,0],[Kt,st,st,st,st,Kt],[Kt,st,st,st,st,Kt],[0,Kt,st,st,Kt,0],[0,0,Kt,Kt,0,0]],i=0;i<6;i++)for(var s=0;s<6;s++)Ng(n,e[s][i],t.x+i,t.y+s)};function Lh(){this.clear()}var Fg=function(n,t){return[n,t].join(",")};Lh.prototype.clear=function(){this.data={}};Lh.prototype.getTile=function(n,t){var e=Fg(n,t);return this.data[e]};Lh.prototype.setTile=function(n,t,e){var i=Fg(n,t);this.data[i]=e};function io(n,t,e){t=t||50,e=e||500,this._map=n,this.animationPeriod=t,this.lastAnimation=new Date(1970,1,1),this.lastBlink=new Date(1970,1,1),this.blinkPeriod=e,this.shouldBlink=!1,this._lastPainted=null,this._currentPainted=null,this._data=[],this.initArray(),this.registerAnimations()}io.prototype.initArray=function(){for(var n=0;n<tg;n++)this._data[n]=n};io.prototype.inSequence=function(n,t){for(var e=[n],i=this._data[n];e.indexOf(i)===-1;){if(i===t)return!0;e.push(i),i=this._data[i]}return!1};io.prototype.getTiles=function(n,t,e,i,s,r){r=r||!1;var a=!1,o=new Date,l=this.shouldBlink;o-this.lastBlink>this.blinkPeriod&&(l=this.shouldBlink=!this.shouldBlink,this.lastBlink=o),r||o-this.lastAnimation>this.animationPeriod&&(a=!0,this.lastAnimation=o);for(var c=this._currentPainted===null?new Lh:this._currentPainted,h=0;h<s;h++)for(var u=0;u<i;u++){var f=u+t,d=h+e,g=h*i+u;if(!(f<0||f>=this._map.width||d<0||d>=this._map.height)){var v=n[g];if(v!==Tr){if(l&&v&Ka&&!(v&rs)){n[g]=f1;continue}if(!(v&ln)){n[g]=v&Yc;continue}var m=v&Yc,p=Tr,M;if(this._lastPainted&&(M=this._lastPainted.getTile(u,h)),a?M&&this.inSequence(m,M)?M===al?(this._map.setTo(f,d,Ct.randomRubble()),p=this._map.getTileValue(f,d)):p=this._data[M]:p=this._data[m]:M&&this.inSequence(m,M)&&(p=M),p===Tr){n[g]=m;continue}n[g]=p,c.setTile(u,h,p)}}}var S=this._lastPainted;this._lastPainted=c,S!==null&&S.clear(),this._currentPainted=S};io.prototype.registerSingleAnimation=function(n){for(var t=1;t<n.length;t++)this._data[n[t-1]]=n[t]};io.prototype.registerAnimations=function(){this.registerSingleAnimation([56,57,58,59,60,61,62,63,56]),this.registerSingleAnimation([80,128,112,96,80]),this.registerSingleAnimation([81,129,113,97,81]),this.registerSingleAnimation([82,130,114,98,82]),this.registerSingleAnimation([83,131,115,99,83]),this.registerSingleAnimation([84,132,116,100,84]),this.registerSingleAnimation([85,133,117,101,85]),this.registerSingleAnimation([86,134,118,102,86]),this.registerSingleAnimation([87,135,119,103,87]),this.registerSingleAnimation([88,136,120,104,88]),this.registerSingleAnimation([89,137,121,105,89]),this.registerSingleAnimation([90,138,122,106,90]),this.registerSingleAnimation([91,139,123,107,91]),this.registerSingleAnimation([92,140,124,108,92]),this.registerSingleAnimation([93,141,125,109,93]),this.registerSingleAnimation([94,142,126,110,94]),this.registerSingleAnimation([95,143,127,111,95]),this.registerSingleAnimation([144,192,176,160,144]),this.registerSingleAnimation([145,193,177,161,145]),this.registerSingleAnimation([146,194,178,162,146]),this.registerSingleAnimation([147,195,179,163,147]),this.registerSingleAnimation([148,196,180,164,148]),this.registerSingleAnimation([149,197,181,165,149]),this.registerSingleAnimation([150,198,182,166,150]),this.registerSingleAnimation([151,199,183,167,151]),this.registerSingleAnimation([152,200,184,168,152]),this.registerSingleAnimation([153,201,185,169,153]),this.registerSingleAnimation([154,202,186,170,154]),this.registerSingleAnimation([155,203,187,171,155]),this.registerSingleAnimation([156,204,188,172,156]),this.registerSingleAnimation([157,205,189,173,157]),this.registerSingleAnimation([158,206,190,174,158]),this.registerSingleAnimation([159,207,191,175,159]),this.registerSingleAnimation([621,852,853,854,855,856,857,858,859,852]),this.registerSingleAnimation([641,884,885,886,887,884]),this.registerSingleAnimation([644,888,889,890,891,888]),this.registerSingleAnimation([649,892,893,894,895,892]),this.registerSingleAnimation([650,896,897,898,899,896]),this.registerSingleAnimation([676,900,901,902,903,900]),this.registerSingleAnimation([677,904,905,906,907,904]),this.registerSingleAnimation([686,908,909,910,911,908]),this.registerSingleAnimation([689,912,913,914,915,912]),this.registerSingleAnimation([747,916,917,918,919,916]),this.registerSingleAnimation([748,920,921,922,923,920]),this.registerSingleAnimation([751,924,925,926,927,924]),this.registerSingleAnimation([752,928,929,930,931,928]),this.registerSingleAnimation([820,952,953,954,955,952]),this.registerSingleAnimation([832,833,834,835,836,837,838,839,832]),this.registerSingleAnimation([840,841,842,843,840]),this.registerSingleAnimation([844,845,846,847,848,849,850,851,844]),this.registerSingleAnimation([860,861,862,863,864,865,866,867]),this.registerSingleAnimation([932,933,934,935,936,937,938,939,932]),this.registerSingleAnimation([940,941,942,943,944,945,946,947,940])};function so(n){this._map=n,this._data={}}var kg=function(n,t){return[n,t].join(",")},Dx=function(n){return n=n.split(","),{x:n[0]-0,y:n[1]-0,toString:function(){return"World effect coord: ("+n[0]+", "+n[1]+")"}}};so.prototype.clear=function(){this._data=[]};so.prototype.getTile=function(n,t){var e=kg(n,t),i=this._data[e];return i===void 0&&(i=this._map.getTile(n,t)),i};so.prototype.getTileValue=function(n,t){return this.getTile(n,t).getValue()};so.prototype.setTile=function(n,t,e,i){if(i!==void 0&&e instanceof En)throw new Error("Flags supplied with already defined tile");if(!this._map.testBounds(n,t))throw new Error("WorldEffects setTile called with invalid bounds "+n+", "+t);i===void 0&&!(e instanceof En)?e=new En(e):i!==void 0&&(e=new En(e,i));var s=kg(n,t);this._data[s]=e};so.prototype.apply=function(){for(var n=Object.keys(this._data),t=0,e=n.length;t<e;t++){var i=Dx(n[t]);this._map.setTo(i,this._data[n[t]])}};var Ix=function(n,t,e,i){i=i||!1,Object.defineProperty(this,"toolCost",vt.makeConstantDescriptor(n)),this.result=null,this.isDraggable=i,this._shouldAutoBulldoze=e,this._map=t,this._worldEffects=new so(t),this._applicationCost=0},Ux=function(){this._applicationCost=0,this._worldEffects.clear()},Ox=function(n){this._applicationCost+=n},Nx=function(n,t){var e=this._worldEffects.getTile(n,t);e.isBulldozable()&&(e=Ct.normalizeRoad(e.getValue()),(e>=to&&e<=al||e<rn&&e!==_e)&&(this.addCost(1),this._worldEffects.setTile(n,t,_e)))},Fx=function(n){this._worldEffects.apply(),n.spend(this._applicationCost),this.clear()},kx=function(n){return this.result!==this.TOOLRESULT_OK?(this.clear(),!1):n.totalFunds<this._applicationCost?(this.result=this.TOOLRESULT_NO_MONEY,this.clear(),!1):(Fx.call(this,n),this.clear(),!0)},Bx=0,zx=1,Vx=2,Hx=3,Qc={addCost:Ox,autoBulldoze:!0,bulldozerCost:1,clear:Ux,doAutoBulldoze:Nx,init:Ix,modifyIfEnoughFunding:kx,TOOLRESULT_OK:Bx,TOOLRESULT_FAILED:zx,TOOLRESULT_NO_MONEY:Vx,TOOLRESULT_NEEDS_BULLDOZE:Hx},Gx=function(n){n.autoBulldoze=Qc.autoBulldoze},Wx=function(n){Dh.autoBulldoze=n.autoBulldoze},Xx=function(n){return n.prototype=Object.create(Qc),n},Dh={makeTool:Xx,setAutoBulldoze:function(n){Qc.autoBulldoze=n},getAutoBulldoze:function(){return Qc.autoBulldoze},save:Gx,load:Wx},$x=[mi,zo,mi,D_,zo,zo,I_,F_,mi,O_,mi,N_,U_,B_,k_,Vo],qx=[Ui,Go,Ui,j_,Go,Go,Z_,t1,Ui,J_,Ui,Q_,K_,n1,e1,Xm],Yx=[Qi,Ho,Qi,z_,Ho,Ho,V_,X_,Qi,G_,Qi,W_,H_,q_,$_,Wm],jx=function(n,t){var e=0,i=this._worldEffects.getTile(n,t);if(i=Ct.normalizeRoad(i),i>=mi&&i<=Vo){t>0&&(i=this._worldEffects.getTileValue(n,t-1),i=Ct.normalizeRoad(i),(i===Rn||i>=Ce&&i<=gn)&&i!==gi&&i!==qe&&i!==Ce&&(e|=1)),n<this._map.width-1&&(i=this._worldEffects.getTileValue(n+1,t),i=Ct.normalizeRoad(i),(i===qe||i>=Ce&&i<=gn)&&i!==gn&&i!==Rn&&i!==Mn&&(e|=2)),t<this._map.height-1&&(i=this._worldEffects.getTileValue(n,t+1),i=Ct.normalizeRoad(i),(i===Rn||i>=Ce&&i<=gn)&&i!==gi&&i!==qe&&i!==Ce&&(e|=4)),n>0&&(i=this._worldEffects.getTileValue(n-1,t),i=Ct.normalizeRoad(i),(i===qe||i>=Ce&&i<=gn)&&i!==gn&&i!==Rn&&i!==Mn&&(e|=8)),this._worldEffects.setTile(n,t,$x[e],ot|ge);return}if(i>=Ui&&i<=Xm){t>0&&(i=this._worldEffects.getTileValue(n,t-1),i=Ct.normalizeRoad(i),i>=Qe&&i<=qe&&i!==Qe&&i!==Rn&&i!==In&&(e|=1)),n<this._map.width-1&&(i=this._worldEffects.getTileValue(n+1,t),i=Ct.normalizeRoad(i),i>=Qe&&i<=qe&&i!==Un&&i!==qe&&i!==ki&&(e|=2)),t<this._map.height-1&&(i=this._worldEffects.getTileValue(n,t+1),i=Ct.normalizeRoad(i),i>=Qe&&i<=qe&&i!==Qe&&i!==Rn&&i!==In&&(e|=4)),n>0&&(i=this._worldEffects.getTileValue(n-1,t),i=Ct.normalizeRoad(i),i>=Qe&&i<=qe&&i!==Un&&i!==qe&&i!==ki&&(e|=8)),this._worldEffects.setTile(n,t,qx[e],ot|ge);return}if(i>=Qi&&i<=Wm){t>0&&(i=this._worldEffects.getTile(n,t-1),i.isConductive()&&(i=i.getValue(),i=Ct.normalizeRoad(i),i!==Ji&&i!==gn&&i!==Un&&(e|=1))),n<this._map.width-1&&(i=this._worldEffects.getTile(n+1,t),i.isConductive()&&(i=i.getValue(),i=Ct.normalizeRoad(i),i!==Ii&&i!==gi&&i!==Qe&&(e|=2))),t<this._map.height-1&&(i=this._worldEffects.getTile(n,t+1),i.isConductive()&&(i=i.getValue(),i=Ct.normalizeRoad(i),i!==Ji&&i!==gn&&i!==Un&&(e|=4))),n>0&&(i=this._worldEffects.getTile(n-1,t),i.isConductive()&&(i=i.getValue(),i=Ct.normalizeRoad(i),i!==Ii&&i!==gi&&i!==Qe&&(e|=8))),this._worldEffects.setTile(n,t,Yx[e],Bo);return}},Zx=function(n,t){this.fixSingle(n,t),t>0&&this.fixSingle(n,t-1),n<this._map.width-1&&this.fixSingle(n+1,t),t<this._map.height-1&&this.fixSingle(n,t+1),n>0&&this.fixSingle(n-1,t)},Kx=function(n,t,e){n=n-1,t=t-1;var i;for(i=0;i<e;i++)this.fixZone(n+i,t-1);for(i=0;i<e;i++)this.fixZone(n-1,t+i);for(i=0;i<e;i++)this.fixZone(n+i,t+e);for(i=0;i<e;i++)this.fixZone(n+e,t+i)},Jx=function(n){return n.prototype.checkZoneConnections=Zx,n.prototype.fixSingle=jx,n.prototype.checkBorder=Kx,n},Qx=Dh.makeTool,Dl=function(n){return Jx(Qx(n))},Il=Dl(function(n,t,e,i,s){this.init(n,e,!1),this.centreTile=t,this.size=i,this.animated=s});Il.prototype.putBuilding=function(n,t){for(var e,i,s,r,a=this.centreTile-this.size-1,o=0;o<this.size;o++){i=t+o;for(var l=0;l<this.size;l++)e=n+l,s=a,r=qc,l===1&&(o===1?r|=Ka:o===2&&this.animated&&(r|=ln)),this._worldEffects.setTile(e,i,s,r),a++}};Il.prototype.prepareBuildingSite=function(n,t){if(n<0||n+this.size>this._map.width)return this.TOOLRESULT_FAILED;if(t<0||t+this.size>this._map.height)return this.TOOLRESULT_FAILED;for(var e,i,s,r=0;r<this.size;r++){i=t+r;for(var a=0;a<this.size;a++)if(e=n+a,s=this._worldEffects.getTileValue(e,i),s!==_e){if(!this.autoBulldoze)return this.TOOLRESULT_NEEDS_BULLDOZE;if(!Ct.canBulldoze(s))return this.TOOLRESULT_NEEDS_BULLDOZE;this._worldEffects.setTile(e,i,_e),this.addCost(this.bulldozerCost)}}return this.TOOLRESULT_OK};Il.prototype.buildBuilding=function(n,t){n--,t--;var e=this.prepareBuildingSite(n,t);return e!==this.TOOLRESULT_OK?e:(this.addCost(this.toolCost),this.putBuilding(n,t),this.checkBorder(n,t),this.TOOLRESULT_OK)};Il.prototype.doTool=function(n,t,e){this.result=this.buildBuilding(n,t)};var Ih=ms(Dl(function(n){this.init(10,n,!0)}));Ih.prototype.putRubble=function(n,t,e){for(var i=n;i<n+e;i++)for(var s=t;s<t+e;s++)if(this._map.testBounds(i,s)){var r=this._worldEffects.getTileValue(i,s);r!=Ja&&r!=_e&&this._worldEffects.setTile(i,s,to+$.getRandom(2),ln|ot)}};Ih.prototype.layDoze=function(n,t){var e=this._worldEffects.getTile(n,t);if(!e.isBulldozable())return this.TOOLRESULT_FAILED;switch(e=e.getValue(),e=Ct.normalizeRoad(e),e){case rn:case Mn:case Ys:case as:case Si:case qm:case Ym:case jm:case cs:case Km:case Jm:case Qm:case Ii:case Ji:case In:case ki:this._worldEffects.setTile(n,t,st);break;default:this._worldEffects.setTile(n,t,_e);break}return this.addCost(1),this.TOOLRESULT_OK};Ih.prototype.doTool=function(n,t,e){this._map.testBounds(n,t)||(this.result=this.TOOLRESULT_FAILED);var i=this._worldEffects.getTile(n,t),s=i.getValue(),r=0,a,o;if(i.isZone())r=ve.checkZoneSize(s),a=0,o=0;else{var l=ve.checkBigZone(s);r=l.zoneSize,a=l.deltaX,o=l.deltaY}if(r>0){this.addCost(this.bulldozerCost);var c=n+a,h=t+o;switch(r){case 3:this._emitEvent(Kc),this.putRubble(c-1,h-1,3);break;case 4:this._emitEvent(qf),this.putRubble(c-1,h-1,4);break;case 6:this._emitEvent(Kc),this._emitEvent(qf),this.putRubble(c-1,h-1,6);break}this.result=this.TOOLRESULT_OK}else{var u;s===st||s===Kt||s===an?(u=this.layDoze(n,t),s!==this._worldEffects.getTileValue(n,t)&&this.addCost(5)):(u=this.layDoze(n,t),this.checkZoneConnections(n,t)),this.result=u}};var tE=Dh.makeTool,Bg=tE(function(n){this.init(10,n,!0)});Bg.prototype.doTool=function(n,t,e){if(this._worldEffects.getTileValue(n,t)!==_e){this.result=this.TOOLRESULT_NEEDS_BULLDOZE;return}var i=$.getRandom(4),s=ge|ot,r;i===4?(r=Ds,s|=ln):r=i+Ca,this._worldEffects.setTile(n,t,r,s),this.addCost(10),this.result=this.TOOLRESULT_OK};var Rd=Dl(function(n){this.init(20,n,!0,!0)});Rd.prototype.layRail=function(n,t){this.doAutoBulldoze(n,t);var e=this._worldEffects.getTileValue(n,t);e=Ct.normalizeRoad(e);var i=this.toolCost;switch(e){case _e:this._worldEffects.setTile(n,t,Ui,ot|ge);break;case st:case Kt:case an:if(i=100,n<this._map.width-1&&(e=this._worldEffects.getTileValue(n+1,t),e=Ct.normalizeRoad(e),e==Qe||e==In||e>=Ui&&e<=Rn)){this._worldEffects.setTile(n,t,In,ot);break}if(n>0&&(e=this._worldEffects.getTileValue(n-1,t),e=Ct.normalizeRoad(e),e==Qe||e==In||e>ki&&e<qe)){this._worldEffects.setTile(n,t,In,ot);break}if(t<this._map.height-1&&(e=this._worldEffects.getTileValue(n,t+1),e=Ct.normalizeRoad(e),e==Un||e==qe||e>In&&e<Rn)){this._worldEffects.setTile(n,t,ki,ot);break}if(t>0&&(e=this._worldEffects.getTileValue(n,t-1),e=Ct.normalizeRoad(e),e==Un||e==qe||e>In&&e<Rn)){this._worldEffects.setTile(n,t,ki,ot);break}return this.TOOLRESULT_FAILED;case Qi:this._worldEffects.setTile(n,t,Un,Ne|ge|ot);break;case Ho:this._worldEffects.setTile(n,t,Qe,Ne|ge|ot);break;case mi:this._worldEffects.setTile(n,t,qe,ge|ot);break;case zo:this._worldEffects.setTile(n,t,Rn,ge|ot);break;default:return this.TOOLRESULT_FAILED}return this.addCost(i),this.checkZoneConnections(n,t),this.TOOLRESULT_OK};Rd.prototype.doTool=function(n,t,e){this.result=this.layRail(n,t)};var Cd=Dl(function(n){this.init(10,n,!0,!0)});Cd.prototype.layRoad=function(n,t){this.doAutoBulldoze(n,t);var e=this._worldEffects.getTileValue(n,t),i=this.toolCost;switch(e){case _e:this._worldEffects.setTile(n,t,mi,ot|ge);break;case st:case Kt:case an:if(i=50,n<this._map.width-1&&(e=this._worldEffects.getTileValue(n+1,t),e=Ct.normalizeRoad(e),e===qe||e===rn||e>=mi&&e<=gi)){this._worldEffects.setTile(n,t,rn,ot);break}if(n>0&&(e=this._worldEffects.getTileValue(n-1,t),e=Ct.normalizeRoad(e),e===qe||e===rn||e>=mi&&e<=Vo)){this._worldEffects.setTile(n,t,rn,ot);break}if(t<this._map.height-1&&(e=this._worldEffects.getTileValue(n,t+1),e=Ct.normalizeRoad(e),e===Rn||e===gn||e>=Mn&&e<=Vo)){this._worldEffects.setTile(n,t,Mn,ot);break}if(t>0&&(e=this._worldEffects.getTileValue(n,t-1),e=Ct.normalizeRoad(e),e===Rn||e===gn||e>=Mn&&e<=Vo)){this._worldEffects.setTile(n,t,Mn,ot);break}return this.TOOLRESULT_FAILED;case Qi:this._worldEffects.setTile(n,t,gn,Ne|ge|ot);break;case Ho:this._worldEffects.setTile(n,t,gi,Ne|ge|ot);break;case Ui:this._worldEffects.setTile(n,t,Rn,ge|ot);break;case Go:this._worldEffects.setTile(n,t,qe,ge|ot);break;default:return this.TOOLRESULT_FAILED}return this.addCost(i),this.checkZoneConnections(n,t),this.TOOLRESULT_OK};Cd.prototype.doTool=function(n,t,e){this.result=this.layRoad(n,t)};var Pd=Dl(function(n){this.init(5,n,!0,!0)});Pd.prototype.layWire=function(n,t){this.doAutoBulldoze(n,t);var e=this.toolCost,i=this._worldEffects.getTileValue(n,t);switch(i=Ct.normalizeRoad(i),i){case _e:this._worldEffects.setTile(n,t,Qi,Ne|ge|ot);break;case st:case Kt:case an:if(e=25,n<this._map.width-1&&(i=this._worldEffects.getTile(n+1,t),i.isConductive()&&(i=i.getValue(),i=Ct.normalizeRoad(i),i!=gi&&i!=Qe&&i!=Ii))){this._worldEffects.setTile(n,t,Ji,Ne|ot);break}if(n>0&&(i=this._worldEffects.getTile(n-1,t),i.isConductive()&&(i=i.getValue(),i=Ct.normalizeRoad(i),i!=gi&&i!=Qe&&i!=Ii))){this._worldEffects.setTile(n,t,Ji,Ne|ot);break}if(t<this._map.height-1&&(i=this._worldEffects.getTile(n,t+1),i.isConductive()&&(i=i.getValue(),i=Ct.normalizeRoad(i),i!=gn&&i!=Un&&i!=Ji))){this._worldEffects.setTile(n,t,Ii,Ne|ot);break}if(t>0&&(i=this._worldEffects.getTile(n,t-1),i.isConductive()&&(i=i.getValue(),i=Ct.normalizeRoad(i),i!=gn&&i!=Un&&i!=Ji))){this._worldEffects.setTile(n,t,Ii,Ne|ot);break}return this.TOOLRESULT_FAILED;case mi:this._worldEffects.setTile(n,t,gi,Ne|ge|ot);break;case zo:this._worldEffects.setTile(n,t,gn,Ne|ge|ot);break;case Ui:this._worldEffects.setTile(n,t,Qe,Ne|ge|ot);break;case Go:this._worldEffects.setTile(n,t,Un,Ne|ge|ot);break;default:return this.TOOLRESULT_FAILED}return this.addCost(e),this.checkZoneConnections(n,t),this.TOOLRESULT_OK};Pd.prototype.doTool=function(n,t,e){this.result=this.layWire(n,t)};var eE=["Low","Medium","High","Very High"],nE=["Slum","Lower Class","Middle Class","High"],iE=["Safe","Light","Moderate","Dangerous"],sE=["None","Moderate","Heavy","Very Heavy"],rE=["Declining","Stable","Slow Growth","Fast Growth"],aE=["Clear","Water","Trees","Rubble","Flood","Radioactive Waste","Fire","Road","Power","Rail","Residential","Commercial","Industrial","Seaport","Airport","Coal Power","Fire Department","Police Department","Stadium","Nuclear Power","Draw Bridge","Radar Dish","Fountain","Industrial","Steelers 38  Bears 3","Draw Bridge","Ur 238"],Uh={};Uh[""+Qt.LEVEL_EASY]="Easy";Uh[""+Qt.LEVEL_MED]="Medium";Uh[""+Qt.LEVEL_HARD]="Hard";var Hr={};Hr[Ut.CC_VILLAGE]="VILLAGE";Hr[Ut.CC_TOWN]="TOWN";Hr[Ut.CC_CITY]="CITY";Hr[Ut.CC_CAPITAL]="CAPITAL";Hr[Ut.CC_METROPOLIS]="METROPOLIS";Hr[Ut.CC_MEGALOPOLIS]="MEGALOPOLIS";var Qs={};Qs[Ut.CRIME]="Crime";Qs[Ut.POLLUTION]="Pollution";Qs[Ut.HOUSING]="Housing";Qs[Ut.TAXES]="Taxes";Qs[Ut.TRAFFIC]="Traffic";Qs[Ut.UNEMPLOYMENT]="Unemployment";Qs[Ut.FIRE]="Fire";var oE=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],$e={};$e[ll]=!0;$e[cl]=!0;$e[hl]=!0;$e[fl]=!0;$e[eo]=!0;$e[Ws]=!0;$e[ul]=!0;$e[dl]=!0;$e[pl]=!0;$e[ml]=!0;$e[Dr]=!0;$e[Ir]=!0;$e[gl]=!0;$e[vl]=!0;$e[bl]=!0;$e[yl]=!0;$e[Va]=!0;$e[wh]=!0;$e[Tl]=!0;var ro={};ro[_l]=!0;ro[Ml]=!0;ro[xl]=!0;ro[Sl]=!0;ro[El]=!0;var Yt={};Yt[md]="Fire departments need funding";Yt[gd]="Commerce requires an Airport";Yt[xh]="Citizens demand a Fire Department";Yt[vd]="Build a Power Plant";Yt[bh]="More industrial zones needed";Yt[Eh]="More commercial zones needed";Yt[Md]="More residential zones needed";Yt[_d]="Inadequate rail system";Yt[yh]="More roads required";Yt[Th]="Citizens demand a Police Department";Yt[Sd]="Industry requires a Sea Port";Yt[xd]="Residents demand a Stadium";Yt[bd]="Roads deteriorating, due to lack of funds";Yt[Ed]="Police departments need funding";Yt[Ag]="Welcome to micropolisJS";Yt[ll]="Brownouts, build another Power Plant";Yt[cl]="Major earthquake reported !!";Yt[hl]="Explosion detected ";Yt[fl]="Flooding reported !";Yt[eo]="Fire reported ";Yt[Ws]="Heavy Traffic reported";Yt[ul]="A helicopter crashed ";Yt[dl]="Crime very high";Yt[pl]="Pollution very high";Yt[ml]="A Monster has been sighted !";Yt[Dr]="YOUR CITY HAS GONE BROKE";Yt[Ir]="Blackouts reported: insufficient power capacity";Yt[gl]="A Nuclear Meltdown has occurred !!";Yt[vl]="A plane has crashed ";Yt[bl]="Shipwreck reported ";Yt[yl]="Citizens upset. The tax rate is too high";Yt[Va]="Tornado reported !";Yt[wh]="Frequent traffic jams reported";Yt[Tl]="A train crashed ";Yt[_l]="Population has reached 50,000";Yt[Ml]="Population has reached 10,000";Yt[xl]="Population has reached 500,000";Yt[Sl]="Population has reached 100,000";Yt[El]="Population has reached 2,000";var lE={badMessages:$e,cityClass:Hr,crimeStrings:iE,densityStrings:eE,gameLevel:Uh,goodMessages:ro,landValueStrings:nE,messageText:Yt,months:oE,problems:Qs,pollutionStrings:sE,rateStrings:rE,zoneTypes:aE};let Te=null,ns=null,Ld=!1;function cE(){if(!Te)try{Te=new AudioContext,ns=Te.createGain(),ns.gain.value=.5,ns.connect(Te.destination)}catch{Te=null}Te?.state==="suspended"&&Te.resume()}const hE=n=>{Ld=n,ns&&(ns.gain.value=n?0:.5)},jh=()=>Ld;function mn(n,t,e={}){if(!Te||!ns)return;const i=e.at??Te.currentTime,s=Te.createOscillator(),r=Te.createGain();s.type=e.type??"triangle",s.frequency.setValueAtTime(n,i),e.slide&&s.frequency.exponentialRampToValueAtTime(e.slide,i+t),r.gain.setValueAtTime(0,i),r.gain.linearRampToValueAtTime(e.gain??.12,i+.008),r.gain.exponentialRampToValueAtTime(8e-4,i+t),s.connect(r).connect(ns),s.start(i),s.stop(i+t+.05)}function Po(n,t,e,i,s="lowpass"){if(!Te||!ns)return;const r=Te.currentTime,a=Math.floor(Te.sampleRate*n),o=Te.createBuffer(1,a,Te.sampleRate),l=o.getChannelData(0);for(let f=0;f<a;f++)l[f]=(Math.random()*2-1)*Math.pow(1-f/a,1.5);const c=Te.createBufferSource();c.buffer=o;const h=Te.createBiquadFilter();h.type=s,h.frequency.setValueAtTime(e,r),h.frequency.exponentialRampToValueAtTime(i,r+n);const u=Te.createGain();u.gain.value=t,c.connect(h).connect(u).connect(ns),c.start(r)}let Hl=0;const we={tap:()=>mn(700,.06,{gain:.06}),tool:()=>mn(520,.09,{gain:.07,slide:780}),build:()=>{const n=performance.now();n-Hl<60||(Hl=n,mn(330,.07,{gain:.08,type:"square"}),Po(.06,.12,3e3,800))},zone:()=>{mn(392,.1,{gain:.08,type:"square"}),mn(523,.14,{gain:.08,type:"square",at:(Te?.currentTime??0)+.07}),Po(.15,.15,2e3,300)},doze:()=>{const n=performance.now();n-Hl<70||(Hl=n,Po(.18,.3,1200,200))},error:()=>mn(160,.25,{gain:.1,type:"square",slide:110}),boom:()=>Po(1.2,.6,900,60),siren:()=>{const n=Te?.currentTime??0;for(let t=0;t<3;t++)mn(660,.32,{gain:.06,type:"sawtooth",at:n+t*.6,slide:990}),mn(990,.28,{gain:.06,type:"sawtooth",at:n+t*.6+.3,slide:660})},good:()=>{const n=Te?.currentTime??0;[523,659,784,1047].forEach((t,e)=>mn(t,.22,{gain:.09,at:n+e*.1}))},news:()=>mn(880,.12,{gain:.05,slide:1100}),cash:()=>{const n=Te?.currentTime??0;mn(1318,.08,{gain:.07,at:n,type:"square"}),mn(1760,.2,{gain:.07,at:n+.08,type:"square"})}};let Gl=null;function Ul(n){try{const t=window.speechSynthesis;if(!t||Ld)return;Gl||(Gl=t.getVoices().find(i=>/^en/i.test(i.lang))??null),t.cancel();const e=new SpeechSynthesisUtterance(n.replace(/\p{Extended_Pictographic}️?\p{Emoji_Modifier}?(?:‍\p{Extended_Pictographic}️?\p{Emoji_Modifier}?)*/gu,"").replace(/\s+/g," "));Gl&&(e.voice=Gl),e.rate=.92,e.pitch=1.08,t.speak(e)}catch{}}const Fs={pop:()=>mn(880,.08,{gain:.05,type:"sine",slide:1320}),heart:()=>{const n=Te?.currentTime??0;[660,880,1320].forEach((t,e)=>mn(t,.18,{gain:.07,type:"sine",at:n+e*.08}))},wish:()=>{const n=Te?.currentTime??0;[523,659,784,1047,1319].forEach((t,e)=>mn(t,.3,{gain:.07,type:"triangle",at:n+e*.09}))},boom:()=>{Po(.5,.25,2500,200),mn(140,.3,{gain:.06,type:"sine",slide:60})}};/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dd="170",fE=0,Vp=1,uE=2,zg=1,Vg=2,ji=3,Xs=0,Fn=1,Pi=2,ks=0,Rr=1,jf=2,Hp=3,Gp=4,dE=5,dr=100,pE=101,mE=102,gE=103,vE=104,_E=200,ME=201,SE=202,xE=203,Zf=204,Kf=205,EE=206,bE=207,yE=208,TE=209,wE=210,AE=211,RE=212,CE=213,PE=214,Jf=0,Qf=1,tu=2,Ga=3,eu=4,nu=5,iu=6,su=7,Hg=0,LE=1,DE=2,Bs=0,IE=1,UE=2,OE=3,Gg=4,NE=5,FE=6,kE=7,Wg=300,Wa=301,Xa=302,ru=303,au=304,Oh=306,ou=1e3,_r=1001,lu=1002,kn=1003,BE=1004,Wl=1005,si=1006,Zh=1007,Mr=1008,us=1009,Xg=1010,$g=1011,Qo=1012,Id=1013,Ur=1014,Ni=1015,Ol=1016,Ud=1017,Od=1018,$a=1020,qg=35902,Yg=1021,jg=1022,_i=1023,Zg=1024,Kg=1025,Oa=1026,qa=1027,Nd=1028,Fd=1029,Jg=1030,kd=1031,Bd=1033,Oc=33776,Nc=33777,Fc=33778,kc=33779,cu=35840,hu=35841,fu=35842,uu=35843,du=36196,pu=37492,mu=37496,gu=37808,vu=37809,_u=37810,Mu=37811,Su=37812,xu=37813,Eu=37814,bu=37815,yu=37816,Tu=37817,wu=37818,Au=37819,Ru=37820,Cu=37821,Bc=36492,Pu=36494,Lu=36495,Qg=36283,Du=36284,Iu=36285,Uu=36286,zE=3200,VE=3201,tv=0,HE=1,Ls="",Dn="srgb",ao="srgb-linear",Nh="linear",pe="srgb",Zr=7680,Wp=519,GE=512,WE=513,XE=514,ev=515,$E=516,qE=517,YE=518,jE=519,Ou=35044,Xp="300 es",es=2e3,th=2001;class oo{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zc=Math.PI/180,Nu=180/Math.PI;function zs(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[n&255]+hn[n>>8&255]+hn[n>>16&255]+hn[n>>24&255]+"-"+hn[t&255]+hn[t>>8&255]+"-"+hn[t>>16&15|64]+hn[t>>24&255]+"-"+hn[e&63|128]+hn[e>>8&255]+"-"+hn[e>>16&255]+hn[e>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function vn(n,t,e){return Math.max(t,Math.min(e,n))}function ZE(n,t){return(n%t+t)%t}function Kh(n,t,e){return(1-e)*n+e*t}function Li(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}class Vt{constructor(t=0,e=0){Vt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(vn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Wt{constructor(t,e,i,s,r,a,o,l,c){Wt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){const h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],f=i[2],d=i[5],g=i[8],v=s[0],m=s[3],p=s[6],M=s[1],S=s[4],_=s[7],C=s[2],A=s[5],R=s[8];return r[0]=a*v+o*M+l*C,r[3]=a*m+o*S+l*A,r[6]=a*p+o*_+l*R,r[1]=c*v+h*M+u*C,r[4]=c*m+h*S+u*A,r[7]=c*p+h*_+u*R,r[2]=f*v+d*M+g*C,r[5]=f*m+d*S+g*A,r[8]=f*p+d*_+g*R,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+i*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(s*c-h*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(i*l-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Jh.makeScale(t,e)),this}rotate(t){return this.premultiply(Jh.makeRotation(-t)),this}translate(t,e){return this.premultiply(Jh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Jh=new Wt;function nv(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function eh(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function KE(){const n=eh("canvas");return n.style.display="block",n}const $p={};function Lo(n){n in $p||($p[n]=!0,console.warn(n))}function JE(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function QE(n){const t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function tb(n){const t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const re={enabled:!0,workingColorSpace:ao,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===pe&&(n.r=is(n.r),n.g=is(n.g),n.b=is(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===pe&&(n.r=Na(n.r),n.g=Na(n.g),n.b=Na(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ls?Nh:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function is(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Na(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const qp=[.64,.33,.3,.6,.15,.06],Yp=[.2126,.7152,.0722],jp=[.3127,.329],Zp=new Wt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kp=new Wt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);re.define({[ao]:{primaries:qp,whitePoint:jp,transfer:Nh,toXYZ:Zp,fromXYZ:Kp,luminanceCoefficients:Yp,workingColorSpaceConfig:{unpackColorSpace:Dn},outputColorSpaceConfig:{drawingBufferColorSpace:Dn}},[Dn]:{primaries:qp,whitePoint:jp,transfer:pe,toXYZ:Zp,fromXYZ:Kp,luminanceCoefficients:Yp,outputColorSpaceConfig:{drawingBufferColorSpace:Dn}}});let Kr;class eb{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Kr===void 0&&(Kr=eh("canvas")),Kr.width=t.width,Kr.height=t.height;const i=Kr.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Kr}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=eh("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=is(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(is(e[i]/255)*255):e[i]=is(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let nb=0;class iv{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:nb++}),this.uuid=zs(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Qh(s[a].image)):r.push(Qh(s[a]))}else r=Qh(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function Qh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?eb.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let ib=0;class yn extends oo{constructor(t=yn.DEFAULT_IMAGE,e=yn.DEFAULT_MAPPING,i=_r,s=_r,r=si,a=Mr,o=_i,l=us,c=yn.DEFAULT_ANISOTROPY,h=Ls){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ib++}),this.uuid=zs(),this.name="",this.source=new iv(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Wt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Wg)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ou:t.x=t.x-Math.floor(t.x);break;case _r:t.x=t.x<0?0:1;break;case lu:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ou:t.y=t.y-Math.floor(t.y);break;case _r:t.y=t.y<0?0:1;break;case lu:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}yn.DEFAULT_IMAGE=null;yn.DEFAULT_MAPPING=Wg;yn.DEFAULT_ANISOTROPY=1;class ke{constructor(t=0,e=0,i=0,s=1){ke.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,_=(d+1)/2,C=(p+1)/2,A=(h+f)/4,R=(u+v)/4,P=(g+m)/4;return S>_&&S>C?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=A/i,r=R/i):_>C?_<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(_),i=A/s,r=P/s):C<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),i=R/r,s=P/r),this.set(i,s,r,e),this}let M=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(M)<.001&&(M=1),this.x=(m-g)/M,this.y=(u-v)/M,this.z=(f-h)/M,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class sb extends oo{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ke(0,0,t,e),this.scissorTest=!1,this.viewport=new ke(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:si,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const r=new yn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new iv(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Or extends sb{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class sv extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class rb extends yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=kn,this.minFilter=kn,this.wrapR=_r,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nr{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3];const f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o;const p=l*f+c*d+h*g+u*v,M=p>=0?1:-1,S=1-p*p;if(S>Number.EPSILON){const C=Math.sqrt(S),A=Math.atan2(C,p*M);m=Math.sin(m*A)/C,o=Math.sin(o*A)/C}const _=o*M;if(l=l*m+f*_,c=c*m+d*_,h=h*m+g*_,u=u*m+v*_,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),f=l(i/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=i+o+u;if(f>0){const d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(i>o&&i>u){const d=2*Math.sqrt(1+i-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){const d=2*Math.sqrt(1+o-i-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{const d=2*Math.sqrt(1+u-i-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(vn(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,a=this._w;let o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;const l=1-o*o;if(l<=Number.EPSILON){const d=1-e;return this._w=d*a+e*this._w,this._x=d*i+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=i*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class D{constructor(t=0,e=0,i=0){D.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Jp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Jp.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return tf.copy(this).projectOnVector(t),this.sub(tf)}reflect(t){return this.sub(tf.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(vn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const tf=new D,Jp=new Nr;class Gr{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ci.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ci.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=ci.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ci):ci.fromBufferAttribute(r,a),ci.applyMatrix4(t.matrixWorld),this.expandByPoint(ci);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Xl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Xl.copy(i.boundingBox)),Xl.applyMatrix4(t.matrixWorld),this.union(Xl)}const s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,ci),ci.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(vo),$l.subVectors(this.max,vo),Jr.subVectors(t.a,vo),Qr.subVectors(t.b,vo),ta.subVectors(t.c,vo),Ms.subVectors(Qr,Jr),Ss.subVectors(ta,Qr),nr.subVectors(Jr,ta);let e=[0,-Ms.z,Ms.y,0,-Ss.z,Ss.y,0,-nr.z,nr.y,Ms.z,0,-Ms.x,Ss.z,0,-Ss.x,nr.z,0,-nr.x,-Ms.y,Ms.x,0,-Ss.y,Ss.x,0,-nr.y,nr.x,0];return!ef(e,Jr,Qr,ta,$l)||(e=[1,0,0,0,1,0,0,0,1],!ef(e,Jr,Qr,ta,$l))?!1:(ql.crossVectors(Ms,Ss),e=[ql.x,ql.y,ql.z],ef(e,Jr,Qr,ta,$l))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ci).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ci).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Wi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Wi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Wi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Wi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Wi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Wi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Wi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Wi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Wi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Wi=[new D,new D,new D,new D,new D,new D,new D,new D],ci=new D,Xl=new Gr,Jr=new D,Qr=new D,ta=new D,Ms=new D,Ss=new D,nr=new D,vo=new D,$l=new D,ql=new D,ir=new D;function ef(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ir.fromArray(n,r);const o=s.x*Math.abs(ir.x)+s.y*Math.abs(ir.y)+s.z*Math.abs(ir.z),l=t.dot(ir),c=e.dot(ir),h=i.dot(ir);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const ab=new Gr,_o=new D,nf=new D;class Wr{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):ab.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;_o.subVectors(t,this.center);const e=_o.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(_o,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(nf.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(_o.copy(t.center).add(nf)),this.expandByPoint(_o.copy(t.center).sub(nf))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Xi=new D,sf=new D,Yl=new D,xs=new D,rf=new D,jl=new D,af=new D;class Fh{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Xi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Xi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Xi.copy(this.origin).addScaledVector(this.direction,e),Xi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){sf.copy(t).add(e).multiplyScalar(.5),Yl.copy(e).sub(t).normalize(),xs.copy(this.origin).sub(sf);const r=t.distanceTo(e)*.5,a=-this.direction.dot(Yl),o=xs.dot(this.direction),l=-xs.dot(Yl),c=xs.lengthSq(),h=Math.abs(1-a*a);let u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){const v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(sf).addScaledVector(Yl,f),d}intersectSphere(t,e){Xi.subVectors(t.center,this.origin);const i=Xi.dot(this.direction),s=Xi.dot(Xi)-i*i,r=t.radius*t.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Xi)!==null}intersectTriangle(t,e,i,s,r){rf.subVectors(e,t),jl.subVectors(i,t),af.crossVectors(rf,jl);let a=this.direction.dot(af),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;xs.subVectors(this.origin,t);const l=o*this.direction.dot(jl.crossVectors(xs,jl));if(l<0)return null;const c=o*this.direction.dot(rf.cross(xs));if(c<0||l+c>a)return null;const h=-o*xs.dot(af);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class oe{constructor(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m){oe.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,i,s,r,a,o,l,c,h,u,f,d,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new oe().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/ea.setFromMatrixColumn(t,0).length(),r=1/ea.setFromMatrixColumn(t,1).length(),a=1/ea.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){const f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){const f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){const f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(ob,t,lb)}lookAt(t,e,i){const s=this.elements;return Hn.subVectors(t,e),Hn.lengthSq()===0&&(Hn.z=1),Hn.normalize(),Es.crossVectors(i,Hn),Es.lengthSq()===0&&(Math.abs(i.z)===1?Hn.x+=1e-4:Hn.z+=1e-4,Hn.normalize(),Es.crossVectors(i,Hn)),Es.normalize(),Zl.crossVectors(Hn,Es),s[0]=Es.x,s[4]=Zl.x,s[8]=Hn.x,s[1]=Es.y,s[5]=Zl.y,s[9]=Hn.y,s[2]=Es.z,s[6]=Zl.z,s[10]=Hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],f=i[9],d=i[13],g=i[2],v=i[6],m=i[10],p=i[14],M=i[3],S=i[7],_=i[11],C=i[15],A=s[0],R=s[4],P=s[8],y=s[12],E=s[1],L=s[5],V=s[9],z=s[13],Z=s[2],K=s[6],q=s[10],Q=s[14],G=s[3],lt=s[7],mt=s[11],Rt=s[15];return r[0]=a*A+o*E+l*Z+c*G,r[4]=a*R+o*L+l*K+c*lt,r[8]=a*P+o*V+l*q+c*mt,r[12]=a*y+o*z+l*Q+c*Rt,r[1]=h*A+u*E+f*Z+d*G,r[5]=h*R+u*L+f*K+d*lt,r[9]=h*P+u*V+f*q+d*mt,r[13]=h*y+u*z+f*Q+d*Rt,r[2]=g*A+v*E+m*Z+p*G,r[6]=g*R+v*L+m*K+p*lt,r[10]=g*P+v*V+m*q+p*mt,r[14]=g*y+v*z+m*Q+p*Rt,r[3]=M*A+S*E+_*Z+C*G,r[7]=M*R+S*L+_*K+C*lt,r[11]=M*P+S*V+_*q+C*mt,r[15]=M*y+S*z+_*Q+C*Rt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+i*c*f+s*o*d-i*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+i*a*d+r*o*h-i*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-i*a*f+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],M=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,S=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,_=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,C=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,A=e*M+i*S+s*_+r*C;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/A;return t[0]=M*R,t[1]=(v*f*r-u*m*r-v*s*d+i*m*d+u*s*p-i*f*p)*R,t[2]=(o*m*r-v*l*r+v*s*c-i*m*c-o*s*p+i*l*p)*R,t[3]=(u*l*r-o*f*r-u*s*c+i*f*c+o*s*d-i*l*d)*R,t[4]=S*R,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*R,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*R,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*R,t[8]=_*R,t[9]=(g*u*r-h*v*r-g*i*d+e*v*d+h*i*p-e*u*p)*R,t[10]=(a*v*r-g*o*r+g*i*c-e*v*c-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*d-e*o*d)*R,t[12]=C*R,t[13]=(h*v*s-g*u*s+g*i*f-e*v*f-h*i*m+e*u*m)*R,t[14]=(g*o*s-a*v*s-g*i*l+e*v*l+a*i*m-e*o*m)*R,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*f+e*o*f)*R,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,M=l*c,S=l*h,_=l*u,C=i.x,A=i.y,R=i.z;return s[0]=(1-(v+p))*C,s[1]=(d+_)*C,s[2]=(g-S)*C,s[3]=0,s[4]=(d-_)*A,s[5]=(1-(f+p))*A,s[6]=(m+M)*A,s[7]=0,s[8]=(g+S)*R,s[9]=(m-M)*R,s[10]=(1-(f+v))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=ea.set(s[0],s[1],s[2]).length();const a=ea.set(s[4],s[5],s[6]).length(),o=ea.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],hi.copy(this);const c=1/r,h=1/a,u=1/o;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=u,hi.elements[9]*=u,hi.elements[10]*=u,e.setFromRotationMatrix(hi),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=es){const l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),f=(i+s)/(i-s);let d,g;if(o===es)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===th)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=es){const l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),f=(e+t)*c,d=(i+s)*h;let g,v;if(o===es)g=(a+r)*u,v=-2*u;else if(o===th)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const ea=new D,hi=new oe,ob=new D(0,0,0),lb=new D(1,1,1),Es=new D,Zl=new D,Hn=new D,Qp=new oe,t0=new Nr;class Bi{constructor(t=0,e=0,i=0,s=Bi.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(vn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-vn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(vn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-vn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(vn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-vn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Qp.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Qp,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return t0.setFromEuler(this),this.setFromQuaternion(t0,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Bi.DEFAULT_ORDER="XYZ";class zd{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let cb=0;const e0=new D,na=new Nr,$i=new oe,Kl=new D,Mo=new D,hb=new D,fb=new Nr,n0=new D(1,0,0),i0=new D(0,1,0),s0=new D(0,0,1),r0={type:"added"},ub={type:"removed"},ia={type:"childadded",child:null},of={type:"childremoved",child:null};class Xe extends oo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:cb++}),this.uuid=zs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Xe.DEFAULT_UP.clone();const t=new D,e=new Bi,i=new Nr,s=new D(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new oe},normalMatrix:{value:new Wt}}),this.matrix=new oe,this.matrixWorld=new oe,this.matrixAutoUpdate=Xe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zd,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return na.setFromAxisAngle(t,e),this.quaternion.multiply(na),this}rotateOnWorldAxis(t,e){return na.setFromAxisAngle(t,e),this.quaternion.premultiply(na),this}rotateX(t){return this.rotateOnAxis(n0,t)}rotateY(t){return this.rotateOnAxis(i0,t)}rotateZ(t){return this.rotateOnAxis(s0,t)}translateOnAxis(t,e){return e0.copy(t).applyQuaternion(this.quaternion),this.position.add(e0.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(n0,t)}translateY(t){return this.translateOnAxis(i0,t)}translateZ(t){return this.translateOnAxis(s0,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4($i.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Kl.copy(t):Kl.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Mo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?$i.lookAt(Mo,Kl,this.up):$i.lookAt(Kl,Mo,this.up),this.quaternion.setFromRotationMatrix($i),s&&($i.extractRotation(s.matrixWorld),na.setFromRotationMatrix($i),this.quaternion.premultiply(na.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(r0),ia.child=t,this.dispatchEvent(ia),ia.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ub),of.child=t,this.dispatchEvent(of),of.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),$i.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),$i.multiply(t.parent.matrixWorld)),t.applyMatrix4($i),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(r0),ia.child=t,this.dispatchEvent(ia),ia.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,t,hb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Mo,fb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){const o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),f.length>0&&(i.skeletons=f),d.length>0&&(i.animations=d),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}Xe.DEFAULT_UP=new D(0,1,0);Xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;Xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const fi=new D,qi=new D,lf=new D,Yi=new D,sa=new D,ra=new D,a0=new D,cf=new D,hf=new D,ff=new D,uf=new ke,df=new ke,pf=new ke;class $n{constructor(t=new D,e=new D,i=new D){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),fi.subVectors(t,e),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){fi.subVectors(s,e),qi.subVectors(i,e),lf.subVectors(t,e);const a=fi.dot(fi),o=fi.dot(qi),l=fi.dot(lf),c=qi.dot(qi),h=qi.dot(lf),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;const f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return uf.setScalar(0),df.setScalar(0),pf.setScalar(0),uf.fromBufferAttribute(t,e),df.fromBufferAttribute(t,i),pf.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(uf,r.x),a.addScaledVector(df,r.y),a.addScaledVector(pf,r.z),a}static isFrontFacing(t,e,i,s){return fi.subVectors(i,e),qi.subVectors(t,e),fi.cross(qi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return fi.subVectors(this.c,this.b),qi.subVectors(this.a,this.b),fi.cross(qi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return $n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return $n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return $n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return $n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return $n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let a,o;sa.subVectors(s,i),ra.subVectors(r,i),cf.subVectors(t,i);const l=sa.dot(cf),c=ra.dot(cf);if(l<=0&&c<=0)return e.copy(i);hf.subVectors(t,s);const h=sa.dot(hf),u=ra.dot(hf);if(h>=0&&u<=h)return e.copy(s);const f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(sa,a);ff.subVectors(t,r);const d=sa.dot(ff),g=ra.dot(ff);if(g>=0&&d<=g)return e.copy(r);const v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(ra,o);const m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return a0.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(a0,o);const p=1/(m+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(sa,a).addScaledVector(ra,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const rv={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},bs={h:0,s:0,l:0},Jl={h:0,s:0,l:0};function mf(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class Nt{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=ZE(t,1),e=vn(e,0,1),i=vn(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=mf(a,r,t+1/3),this.g=mf(a,r,t),this.b=mf(a,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Dn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Dn){const i=rv[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=is(t.r),this.g=is(t.g),this.b=is(t.b),this}copyLinearToSRGB(t){return this.r=Na(t.r),this.g=Na(t.g),this.b=Na(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Dn){return re.fromWorkingColorSpace(fn.copy(this),t),Math.round(vn(fn.r*255,0,255))*65536+Math.round(vn(fn.g*255,0,255))*256+Math.round(vn(fn.b*255,0,255))}getHexString(t=Dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(fn.copy(this),e);const i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Dn){re.fromWorkingColorSpace(fn.copy(this),t);const e=fn.r,i=fn.g,s=fn.b;return t!==Dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(bs),this.setHSL(bs.h+t,bs.s+e,bs.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(bs),t.getHSL(Jl);const i=Kh(bs.h,Jl.h,e),s=Kh(bs.s,Jl.s,e),r=Kh(bs.l,Jl.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Nt;Nt.NAMES=rv;let db=0;class tr extends oo{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:db++}),this.uuid=zs(),this.name="",this.blending=Rr,this.side=Xs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zf,this.blendDst=Kf,this.blendEquation=dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Ga,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Wp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Zr,this.stencilZFail=Zr,this.stencilZPass=Zr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Rr&&(i.blending=this.blending),this.side!==Xs&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Zf&&(i.blendSrc=this.blendSrc),this.blendDst!==Kf&&(i.blendDst=this.blendDst),this.blendEquation!==dr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ga&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Wp&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Zr&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Zr&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Zr&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(e){const r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class ya extends tr{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.combine=Hg,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const He=new D,Ql=new Vt;class bn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ou,this.updateRanges=[],this.gpuType=Ni,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Ql.fromBufferAttribute(this,e),Ql.applyMatrix3(t),this.setXY(e,Ql.x,Ql.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Li(e,this.array)),e}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Li(e,this.array)),e}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Li(e,this.array)),e}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Li(e,this.array)),e}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ou&&(t.usage=this.usage),t}}class av extends bn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class ov extends bn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class tn extends bn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let pb=0;const Kn=new oe,gf=new Xe,aa=new D,Gn=new Gr,So=new Gr,Ke=new D;class zn extends oo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pb++}),this.uuid=zs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(nv(t)?ov:av)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Wt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Kn.makeRotationFromQuaternion(t),this.applyMatrix4(Kn),this}rotateX(t){return Kn.makeRotationX(t),this.applyMatrix4(Kn),this}rotateY(t){return Kn.makeRotationY(t),this.applyMatrix4(Kn),this}rotateZ(t){return Kn.makeRotationZ(t),this.applyMatrix4(Kn),this}translate(t,e,i){return Kn.makeTranslation(t,e,i),this.applyMatrix4(Kn),this}scale(t,e,i){return Kn.makeScale(t,e,i),this.applyMatrix4(Kn),this}lookAt(t){return gf.lookAt(t),gf.updateMatrix(),this.applyMatrix4(gf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(aa).negate(),this.translate(aa.x,aa.y,aa.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let s=0,r=t.length;s<r;s++){const a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new tn(i,3))}else{for(let i=0,s=e.count;i<s;i++){const r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];Gn.setFromBufferAttribute(r),this.morphTargetsRelative?(Ke.addVectors(this.boundingBox.min,Gn.min),this.boundingBox.expandByPoint(Ke),Ke.addVectors(this.boundingBox.max,Gn.max),this.boundingBox.expandByPoint(Ke)):(this.boundingBox.expandByPoint(Gn.min),this.boundingBox.expandByPoint(Gn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Wr);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){const i=this.boundingSphere.center;if(Gn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){const o=e[r];So.setFromBufferAttribute(o),this.morphTargetsRelative?(Ke.addVectors(Gn.min,So.min),Gn.expandByPoint(Ke),Ke.addVectors(Gn.max,So.max),Gn.expandByPoint(Ke)):(Gn.expandByPoint(So.min),Gn.expandByPoint(So.max))}Gn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ke.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ke));if(e)for(let r=0,a=e.length;r<a;r++){const o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ke.fromBufferAttribute(o,c),l&&(aa.fromBufferAttribute(t,c),Ke.add(aa)),s=Math.max(s,i.distanceToSquared(Ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new bn(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new D,l[P]=new D;const c=new D,h=new D,u=new D,f=new Vt,d=new Vt,g=new Vt,v=new D,m=new D;function p(P,y,E){c.fromBufferAttribute(i,P),h.fromBufferAttribute(i,y),u.fromBufferAttribute(i,E),f.fromBufferAttribute(r,P),d.fromBufferAttribute(r,y),g.fromBufferAttribute(r,E),h.sub(c),u.sub(c),d.sub(f),g.sub(f);const L=1/(d.x*g.y-g.x*d.y);isFinite(L)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(L),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(L),o[P].add(v),o[y].add(v),o[E].add(v),l[P].add(m),l[y].add(m),l[E].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let P=0,y=M.length;P<y;++P){const E=M[P],L=E.start,V=E.count;for(let z=L,Z=L+V;z<Z;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}const S=new D,_=new D,C=new D,A=new D;function R(P){C.fromBufferAttribute(s,P),A.copy(C);const y=o[P];S.copy(y),S.sub(C.multiplyScalar(C.dot(y))).normalize(),_.crossVectors(A,y);const L=_.dot(l[P])<0?-1:1;a.setXYZW(P,S.x,S.y,S.z,L)}for(let P=0,y=M.length;P<y;++P){const E=M[P],L=E.start,V=E.count;for(let z=L,Z=L+V;z<Z;z+=3)R(t.getX(z+0)),R(t.getX(z+1)),R(t.getX(z+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new bn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,d=i.count;f<d;f++)i.setXYZ(f,0,0,0);const s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){const g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(f+0,h.x,h.y,h.z),i.setXYZ(f+1,h.x,h.y,h.z),i.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ke.fromBufferAttribute(t,e),Ke.normalize(),t.setXYZ(e,Ke.x,Ke.y,Ke.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h);let d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new bn(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new zn,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=t(l,i);e.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){const f=c[h],d=t(f,i);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){const d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(e))}const r=t.morphAttributes;for(const c in r){const h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const a=t.groups;for(let c=0,h=a.length;c<h;c++){const u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const o0=new oe,sr=new Fh,tc=new Wr,l0=new D,ec=new D,nc=new D,ic=new D,vf=new D,sc=new D,c0=new D,rc=new D;class Ge extends Xe{constructor(t=new zn,e=new ya){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const o=this.morphTargetInfluences;if(r&&o){sc.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],u=r[l];h!==0&&(vf.fromBufferAttribute(u,t),a?sc.addScaledVector(vf,h):sc.addScaledVector(vf.sub(e),h))}e.add(sc)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),tc.copy(i.boundingSphere),tc.applyMatrix4(r),sr.copy(t.ray).recast(t.near),!(tc.containsPoint(sr.origin)===!1&&(sr.intersectSphere(tc,l0)===null||sr.origin.distanceToSquared(l0)>(t.far-t.near)**2))&&(o0.copy(r).invert(),sr.copy(t.ray).applyMatrix4(o0),!(i.boundingBox!==null&&sr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,sr)))}_computeIntersections(t,e,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,C=S;_<C;_+=3){const A=o.getX(_),R=o.getX(_+1),P=o.getX(_+2);s=ac(this,p,t,i,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=o.getX(m),S=o.getX(m+1),_=o.getX(m+2);s=ac(this,a,t,i,c,h,u,M,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){const m=f[g],p=a[m.materialIndex],M=Math.max(m.start,d.start),S=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let _=M,C=S;_<C;_+=3){const A=_,R=_+1,P=_+2;s=ac(this,p,t,i,c,h,u,A,R,P),s&&(s.faceIndex=Math.floor(_/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{const g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){const M=m,S=m+1,_=m+2;s=ac(this,a,t,i,c,h,u,M,S,_),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}}function mb(n,t,e,i,s,r,a,o){let l;if(t.side===Fn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Xs,o),l===null)return null;rc.copy(o),rc.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(rc);return c<e.near||c>e.far?null:{distance:c,point:rc.clone(),object:n}}function ac(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,ec),n.getVertexPosition(l,nc),n.getVertexPosition(c,ic);const h=mb(n,t,e,i,ec,nc,ic,c0);if(h){const u=new D;$n.getBarycoord(c0,ec,nc,ic,u),s&&(h.uv=$n.getInterpolatedAttribute(s,o,l,c,u,new Vt)),r&&(h.uv1=$n.getInterpolatedAttribute(r,o,l,c,u,new Vt)),a&&(h.normal=$n.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const f={a:o,b:l,c,normal:new D,materialIndex:0};$n.getNormal(ec,nc,ic,f.normal),h.face=f,h.barycoord=u}return h}class lo extends zn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],u=[];let f=0,d=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new tn(c,3)),this.setAttribute("normal",new tn(h,3)),this.setAttribute("uv",new tn(u,2));function g(v,m,p,M,S,_,C,A,R,P,y){const E=_/R,L=C/P,V=_/2,z=C/2,Z=A/2,K=R+1,q=P+1;let Q=0,G=0;const lt=new D;for(let mt=0;mt<q;mt++){const Rt=mt*L-z;for(let jt=0;jt<K;jt++){const Me=jt*E-V;lt[v]=Me*M,lt[m]=Rt*S,lt[p]=Z,c.push(lt.x,lt.y,lt.z),lt[v]=0,lt[m]=0,lt[p]=A>0?1:-1,h.push(lt.x,lt.y,lt.z),u.push(jt/R),u.push(1-mt/P),Q+=1}}for(let mt=0;mt<P;mt++)for(let Rt=0;Rt<R;Rt++){const jt=f+Rt+K*mt,Me=f+Rt+K*(mt+1),X=f+(Rt+1)+K*(mt+1),it=f+(Rt+1)+K*mt;l.push(jt,Me,it),l.push(Me,X,it),G+=6}o.addGroup(d,G,y),d+=G,f+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new lo(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Ya(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function wn(n){const t={};for(let e=0;e<n.length;e++){const i=Ya(n[e]);for(const s in i)t[s]=i[s]}return t}function gb(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function lv(n){const t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:re.workingColorSpace}const vb={clone:Ya,merge:wn};var _b=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Mb=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ds extends tr{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_b,this.fragmentShader=Mb,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ya(t.uniforms),this.uniformsGroups=gb(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class cv extends Xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new oe,this.projectionMatrix=new oe,this.projectionMatrixInverse=new oe,this.coordinateSystem=es}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ys=new D,h0=new Vt,f0=new Vt;class ni extends cv{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Nu*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(zc*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Nu*2*Math.atan(Math.tan(zc*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ys.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ys.x,ys.y).multiplyScalar(-t/ys.z),ys.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ys.x,ys.y).multiplyScalar(-t/ys.z)}getViewSize(t,e){return this.getViewBounds(t,h0,f0),e.subVectors(f0,h0)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(zc*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const oa=-90,la=1;class Sb extends Xe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new ni(oa,la,t,e);s.layers=this.layers,this.add(s);const r=new ni(oa,la,t,e);r.layers=this.layers,this.add(r);const a=new ni(oa,la,t,e);a.layers=this.layers,this.add(a);const o=new ni(oa,la,t,e);o.layers=this.layers,this.add(o);const l=new ni(oa,la,t,e);l.layers=this.layers,this.add(l);const c=new ni(oa,la,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(const c of e)this.remove(c);if(t===es)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===th)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class hv extends yn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Wa,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class xb extends Or{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new hv(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:si}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new lo(5,5,5),r=new ds({name:"CubemapFromEquirect",uniforms:Ya(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:ks});r.uniforms.tEquirect.value=e;const a=new Ge(s,r),o=e.minFilter;return e.minFilter===Mr&&(e.minFilter=si),new Sb(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}}const _f=new D,Eb=new D,bb=new Wt;class Rs{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=_f.subVectors(i,e).cross(Eb.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(_f),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||bb.getNormalMatrix(t),s=this.coplanarPoint(_f).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const rr=new Wr,oc=new D;class Vd{constructor(t=new Rs,e=new Rs,i=new Rs,s=new Rs,r=new Rs,a=new Rs){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=es){const i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],M=s[13],S=s[14],_=s[15];if(i[0].setComponents(l-r,f-c,m-d,_-p).normalize(),i[1].setComponents(l+r,f+c,m+d,_+p).normalize(),i[2].setComponents(l+a,f+h,m+g,_+M).normalize(),i[3].setComponents(l-a,f-h,m-g,_-M).normalize(),i[4].setComponents(l-o,f-u,m-v,_-S).normalize(),e===es)i[5].setComponents(l+o,f+u,m+v,_+S).normalize();else if(e===th)i[5].setComponents(o,u,v,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rr)}intersectsSprite(t){return rr.center.set(0,0,0),rr.radius=.7071067811865476,rr.applyMatrix4(t.matrixWorld),this.intersectsSphere(rr)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(oc.x=s.normal.x>0?t.max.x:t.min.x,oc.y=s.normal.y>0?t.max.y:t.min.y,oc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(oc)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function fv(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function yb(n){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=n.HALF_FLOAT:d=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=n.SHORT;else if(c instanceof Uint32Array)d=n.UNSIGNED_INT;else if(c instanceof Int32Array)d=n.INT;else if(c instanceof Int8Array)d=n.BYTE;else if(c instanceof Uint8Array)d=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){const g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){const v=u[d];n.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}class Cr extends zn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const M=p*f-a;for(let S=0;S<c;S++){const _=S*u-r;g.push(_,-M,0),v.push(0,0,1),m.push(S/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const S=M+c*p,_=M+c*(p+1),C=M+1+c*(p+1),A=M+1+c*p;d.push(S,_,A),d.push(_,C,A)}this.setIndex(d),this.setAttribute("position",new tn(g,3)),this.setAttribute("normal",new tn(v,3)),this.setAttribute("uv",new tn(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Cr(t.width,t.height,t.widthSegments,t.heightSegments)}}var Tb=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wb=`#ifdef USE_ALPHAHASH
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
#endif`,Ab=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Rb=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Cb=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Pb=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Lb=`#ifdef USE_AOMAP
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
#endif`,Db=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ib=`#ifdef USE_BATCHING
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
#endif`,Ub=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ob=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Nb=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Fb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kb=`#ifdef USE_IRIDESCENCE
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
#endif`,Bb=`#ifdef USE_BUMPMAP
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
#endif`,zb=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Vb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Wb=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Xb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,$b=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yb=`#define PI 3.141592653589793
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
} // validated`,jb=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Zb=`vec3 transformedNormal = objectNormal;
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
#endif`,Kb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Jb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ty=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ey="gl_FragColor = linearToOutputTexel( gl_FragColor );",ny=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,iy=`#ifdef USE_ENVMAP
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
#endif`,sy=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ry=`#ifdef USE_ENVMAP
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
#endif`,ay=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,oy=`#ifdef USE_ENVMAP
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
#endif`,ly=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cy=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hy=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fy=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,uy=`#ifdef USE_GRADIENTMAP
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
}`,dy=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,py=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,my=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gy=`uniform bool receiveShadow;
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
#endif`,vy=`#ifdef USE_ENVMAP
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
#endif`,_y=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,My=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sy=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,xy=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ey=`PhysicalMaterial material;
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
#endif`,by=`struct PhysicalMaterial {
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
}`,yy=`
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
#endif`,Ty=`#if defined( RE_IndirectDiffuse )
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
#endif`,wy=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ay=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ry=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cy=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Py=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ly=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Dy=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Iy=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Uy=`#if defined( USE_POINTS_UV )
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
#endif`,Oy=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ny=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Fy=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ky=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,By=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zy=`#ifdef USE_MORPHTARGETS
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
#endif`,Vy=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Hy=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Gy=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Wy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xy=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$y=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qy=`#ifdef USE_NORMALMAP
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
#endif`,Yy=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jy=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zy=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ky=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Jy=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qy=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,eT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,nT=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,iT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,aT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,oT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cT=`float getShadowMask() {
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
}`,hT=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fT=`#ifdef USE_SKINNING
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
#endif`,uT=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dT=`#ifdef USE_SKINNING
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
#endif`,pT=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mT=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gT=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vT=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,_T=`#ifdef USE_TRANSMISSION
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
#endif`,MT=`#ifdef USE_TRANSMISSION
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
#endif`,ST=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xT=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ET=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bT=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yT=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,TT=`uniform sampler2D t2D;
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
}`,wT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,AT=`#ifdef ENVMAP_TYPE_CUBE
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
}`,RT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,CT=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,PT=`#include <common>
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
}`,LT=`#if DEPTH_PACKING == 3200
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
}`,DT=`#define DISTANCE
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
}`,IT=`#define DISTANCE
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
}`,UT=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,OT=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,NT=`uniform float scale;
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
}`,FT=`uniform vec3 diffuse;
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
}`,kT=`#include <common>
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
}`,BT=`uniform vec3 diffuse;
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
}`,zT=`#define LAMBERT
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
}`,VT=`#define LAMBERT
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
}`,HT=`#define MATCAP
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
}`,GT=`#define MATCAP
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
}`,WT=`#define NORMAL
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
}`,XT=`#define NORMAL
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
}`,$T=`#define PHONG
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
}`,qT=`#define PHONG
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
}`,YT=`#define STANDARD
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
}`,jT=`#define STANDARD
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
}`,ZT=`#define TOON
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
}`,KT=`#define TOON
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
}`,JT=`uniform float size;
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
}`,QT=`uniform vec3 diffuse;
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
}`,tw=`#include <common>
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
}`,ew=`uniform vec3 color;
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
}`,nw=`uniform float rotation;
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
}`,iw=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Tb,alphahash_pars_fragment:wb,alphamap_fragment:Ab,alphamap_pars_fragment:Rb,alphatest_fragment:Cb,alphatest_pars_fragment:Pb,aomap_fragment:Lb,aomap_pars_fragment:Db,batching_pars_vertex:Ib,batching_vertex:Ub,begin_vertex:Ob,beginnormal_vertex:Nb,bsdfs:Fb,iridescence_fragment:kb,bumpmap_pars_fragment:Bb,clipping_planes_fragment:zb,clipping_planes_pars_fragment:Vb,clipping_planes_pars_vertex:Hb,clipping_planes_vertex:Gb,color_fragment:Wb,color_pars_fragment:Xb,color_pars_vertex:$b,color_vertex:qb,common:Yb,cube_uv_reflection_fragment:jb,defaultnormal_vertex:Zb,displacementmap_pars_vertex:Kb,displacementmap_vertex:Jb,emissivemap_fragment:Qb,emissivemap_pars_fragment:ty,colorspace_fragment:ey,colorspace_pars_fragment:ny,envmap_fragment:iy,envmap_common_pars_fragment:sy,envmap_pars_fragment:ry,envmap_pars_vertex:ay,envmap_physical_pars_fragment:vy,envmap_vertex:oy,fog_vertex:ly,fog_pars_vertex:cy,fog_fragment:hy,fog_pars_fragment:fy,gradientmap_pars_fragment:uy,lightmap_pars_fragment:dy,lights_lambert_fragment:py,lights_lambert_pars_fragment:my,lights_pars_begin:gy,lights_toon_fragment:_y,lights_toon_pars_fragment:My,lights_phong_fragment:Sy,lights_phong_pars_fragment:xy,lights_physical_fragment:Ey,lights_physical_pars_fragment:by,lights_fragment_begin:yy,lights_fragment_maps:Ty,lights_fragment_end:wy,logdepthbuf_fragment:Ay,logdepthbuf_pars_fragment:Ry,logdepthbuf_pars_vertex:Cy,logdepthbuf_vertex:Py,map_fragment:Ly,map_pars_fragment:Dy,map_particle_fragment:Iy,map_particle_pars_fragment:Uy,metalnessmap_fragment:Oy,metalnessmap_pars_fragment:Ny,morphinstance_vertex:Fy,morphcolor_vertex:ky,morphnormal_vertex:By,morphtarget_pars_vertex:zy,morphtarget_vertex:Vy,normal_fragment_begin:Hy,normal_fragment_maps:Gy,normal_pars_fragment:Wy,normal_pars_vertex:Xy,normal_vertex:$y,normalmap_pars_fragment:qy,clearcoat_normal_fragment_begin:Yy,clearcoat_normal_fragment_maps:jy,clearcoat_pars_fragment:Zy,iridescence_pars_fragment:Ky,opaque_fragment:Jy,packing:Qy,premultiplied_alpha_fragment:tT,project_vertex:eT,dithering_fragment:nT,dithering_pars_fragment:iT,roughnessmap_fragment:sT,roughnessmap_pars_fragment:rT,shadowmap_pars_fragment:aT,shadowmap_pars_vertex:oT,shadowmap_vertex:lT,shadowmask_pars_fragment:cT,skinbase_vertex:hT,skinning_pars_vertex:fT,skinning_vertex:uT,skinnormal_vertex:dT,specularmap_fragment:pT,specularmap_pars_fragment:mT,tonemapping_fragment:gT,tonemapping_pars_fragment:vT,transmission_fragment:_T,transmission_pars_fragment:MT,uv_pars_fragment:ST,uv_pars_vertex:xT,uv_vertex:ET,worldpos_vertex:bT,background_vert:yT,background_frag:TT,backgroundCube_vert:wT,backgroundCube_frag:AT,cube_vert:RT,cube_frag:CT,depth_vert:PT,depth_frag:LT,distanceRGBA_vert:DT,distanceRGBA_frag:IT,equirect_vert:UT,equirect_frag:OT,linedashed_vert:NT,linedashed_frag:FT,meshbasic_vert:kT,meshbasic_frag:BT,meshlambert_vert:zT,meshlambert_frag:VT,meshmatcap_vert:HT,meshmatcap_frag:GT,meshnormal_vert:WT,meshnormal_frag:XT,meshphong_vert:$T,meshphong_frag:qT,meshphysical_vert:YT,meshphysical_frag:jT,meshtoon_vert:ZT,meshtoon_frag:KT,points_vert:JT,points_frag:QT,shadow_vert:tw,shadow_frag:ew,sprite_vert:nw,sprite_frag:iw},rt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Wt}},envmap:{envMap:{value:null},envMapRotation:{value:new Wt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Wt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Wt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Wt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Wt},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Wt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Wt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Wt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Wt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0},uvTransform:{value:new Wt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Wt},alphaMap:{value:null},alphaMapTransform:{value:new Wt},alphaTest:{value:0}}},Ci={basic:{uniforms:wn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:wn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:wn([rt.common,rt.specularmap,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,rt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:wn([rt.common,rt.envmap,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.roughnessmap,rt.metalnessmap,rt.fog,rt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:wn([rt.common,rt.aomap,rt.lightmap,rt.emissivemap,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.gradientmap,rt.fog,rt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:wn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,rt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:wn([rt.points,rt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:wn([rt.common,rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:wn([rt.common,rt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:wn([rt.common,rt.bumpmap,rt.normalmap,rt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:wn([rt.sprite,rt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Wt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Wt}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:wn([rt.common,rt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:wn([rt.lights,rt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};Ci.physical={uniforms:wn([Ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Wt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Wt},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Wt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Wt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Wt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Wt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Wt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Wt},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Wt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Wt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Wt},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Wt}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};const lc={r:0,b:0,g:0},ar=new Bi,sw=new oe;function rw(n,t,e,i,s,r,a){const o=new Nt(0);let l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(M){let S=M.isScene===!0?M.background:null;return S&&S.isTexture&&(S=(M.backgroundBlurriness>0?e:t).get(S)),S}function v(M){let S=!1;const _=g(M);_===null?p(o,l):_&&_.isColor&&(p(_,1),S=!0);const C=n.xr.getEnvironmentBlendMode();C==="additive"?i.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||S)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(M,S){const _=g(S);_&&(_.isCubeTexture||_.mapping===Oh)?(h===void 0&&(h=new Ge(new lo(1,1,1),new ds({name:"BackgroundCubeMaterial",uniforms:Ya(Ci.backgroundCube.uniforms),vertexShader:Ci.backgroundCube.vertexShader,fragmentShader:Ci.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(C,A,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ar.copy(S.backgroundRotation),ar.x*=-1,ar.y*=-1,ar.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(ar.y*=-1,ar.z*=-1),h.material.uniforms.envMap.value=_,h.material.uniforms.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sw.makeRotationFromEuler(ar)),h.material.toneMapped=re.getTransfer(_.colorSpace)!==pe,(u!==_||f!==_.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),h.layers.enableAll(),M.unshift(h,h.geometry,h.material,0,0,null)):_&&_.isTexture&&(c===void 0&&(c=new Ge(new Cr(2,2),new ds({name:"BackgroundMaterial",uniforms:Ya(Ci.background.uniforms),vertexShader:Ci.background.vertexShader,fragmentShader:Ci.background.fragmentShader,side:Xs,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=_,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=re.getTransfer(_.colorSpace)!==pe,_.matrixAutoUpdate===!0&&_.updateMatrix(),c.material.uniforms.uvTransform.value.copy(_.matrix),(u!==_||f!==_.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,u=_,f=_.version,d=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,S){M.getRGB(lc,lv(n)),i.buffers.color.setClear(lc.r,lc.g,lc.b,S,a)}return{getClearColor:function(){return o},setClearColor:function(M,S=1){o.set(M),l=S,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:v,addToRenderList:m}}function aw(n,t){const e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=f(null);let r=s,a=!1;function o(E,L,V,z,Z){let K=!1;const q=u(z,V,L);r!==q&&(r=q,c(r.object)),K=d(E,z,V,Z),K&&g(E,z,V,Z),Z!==null&&t.update(Z,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,_(E,L,V,z),Z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function l(){return n.createVertexArray()}function c(E){return n.bindVertexArray(E)}function h(E){return n.deleteVertexArray(E)}function u(E,L,V){const z=V.wireframe===!0;let Z=i[E.id];Z===void 0&&(Z={},i[E.id]=Z);let K=Z[L.id];K===void 0&&(K={},Z[L.id]=K);let q=K[z];return q===void 0&&(q=f(l()),K[z]=q),q}function f(E){const L=[],V=[],z=[];for(let Z=0;Z<e;Z++)L[Z]=0,V[Z]=0,z[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:V,attributeDivisors:z,object:E,attributes:{},index:null}}function d(E,L,V,z){const Z=r.attributes,K=L.attributes;let q=0;const Q=V.getAttributes();for(const G in Q)if(Q[G].location>=0){const mt=Z[G];let Rt=K[G];if(Rt===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(Rt=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(Rt=E.instanceColor)),mt===void 0||mt.attribute!==Rt||Rt&&mt.data!==Rt.data)return!0;q++}return r.attributesNum!==q||r.index!==z}function g(E,L,V,z){const Z={},K=L.attributes;let q=0;const Q=V.getAttributes();for(const G in Q)if(Q[G].location>=0){let mt=K[G];mt===void 0&&(G==="instanceMatrix"&&E.instanceMatrix&&(mt=E.instanceMatrix),G==="instanceColor"&&E.instanceColor&&(mt=E.instanceColor));const Rt={};Rt.attribute=mt,mt&&mt.data&&(Rt.data=mt.data),Z[G]=Rt,q++}r.attributes=Z,r.attributesNum=q,r.index=z}function v(){const E=r.newAttributes;for(let L=0,V=E.length;L<V;L++)E[L]=0}function m(E){p(E,0)}function p(E,L){const V=r.newAttributes,z=r.enabledAttributes,Z=r.attributeDivisors;V[E]=1,z[E]===0&&(n.enableVertexAttribArray(E),z[E]=1),Z[E]!==L&&(n.vertexAttribDivisor(E,L),Z[E]=L)}function M(){const E=r.newAttributes,L=r.enabledAttributes;for(let V=0,z=L.length;V<z;V++)L[V]!==E[V]&&(n.disableVertexAttribArray(V),L[V]=0)}function S(E,L,V,z,Z,K,q){q===!0?n.vertexAttribIPointer(E,L,V,Z,K):n.vertexAttribPointer(E,L,V,z,Z,K)}function _(E,L,V,z){v();const Z=z.attributes,K=V.getAttributes(),q=L.defaultAttributeValues;for(const Q in K){const G=K[Q];if(G.location>=0){let lt=Z[Q];if(lt===void 0&&(Q==="instanceMatrix"&&E.instanceMatrix&&(lt=E.instanceMatrix),Q==="instanceColor"&&E.instanceColor&&(lt=E.instanceColor)),lt!==void 0){const mt=lt.normalized,Rt=lt.itemSize,jt=t.get(lt);if(jt===void 0)continue;const Me=jt.buffer,X=jt.type,it=jt.bytesPerElement,bt=X===n.INT||X===n.UNSIGNED_INT||lt.gpuType===Id;if(lt.isInterleavedBufferAttribute){const ct=lt.data,Ot=ct.stride,zt=lt.offset;if(ct.isInstancedInterleavedBuffer){for(let Zt=0;Zt<G.locationSize;Zt++)p(G.location+Zt,ct.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ct.meshPerAttribute*ct.count)}else for(let Zt=0;Zt<G.locationSize;Zt++)m(G.location+Zt);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let Zt=0;Zt<G.locationSize;Zt++)S(G.location+Zt,Rt/G.locationSize,X,mt,Ot*it,(zt+Rt/G.locationSize*Zt)*it,bt)}else{if(lt.isInstancedBufferAttribute){for(let ct=0;ct<G.locationSize;ct++)p(G.location+ct,lt.meshPerAttribute);E.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let ct=0;ct<G.locationSize;ct++)m(G.location+ct);n.bindBuffer(n.ARRAY_BUFFER,Me);for(let ct=0;ct<G.locationSize;ct++)S(G.location+ct,Rt/G.locationSize,X,mt,Rt*it,Rt/G.locationSize*ct*it,bt)}}else if(q!==void 0){const mt=q[Q];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(G.location,mt);break;case 3:n.vertexAttrib3fv(G.location,mt);break;case 4:n.vertexAttrib4fv(G.location,mt);break;default:n.vertexAttrib1fv(G.location,mt)}}}}M()}function C(){P();for(const E in i){const L=i[E];for(const V in L){const z=L[V];for(const Z in z)h(z[Z].object),delete z[Z];delete L[V]}delete i[E]}}function A(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const V in L){const z=L[V];for(const Z in z)h(z[Z].object),delete z[Z];delete L[V]}delete i[E.id]}function R(E){for(const L in i){const V=i[L];if(V[E.id]===void 0)continue;const z=V[E.id];for(const Z in z)h(z[Z].object),delete z[Z];delete V[E.id]}}function P(){y(),a=!0,r!==s&&(r=s,c(r.object))}function y(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:P,resetDefaultState:y,dispose:C,releaseStatesOfGeometry:A,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function ow(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,i,1)}function l(c,h,u,f){if(u===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(i,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lw(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==_i&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const P=R===Ol&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==us&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Ni&&!P)}function l(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),_=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,A=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:M,maxVaryings:S,maxFragmentUniforms:_,vertexTextures:C,maxSamples:A}}function cw(n){const t=this;let e=null,i=0,s=!1,r=!1;const a=new Rs,o=new Wt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){const d=u.length!==0||f||i!==0||s;return s=f,i=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=n.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{const M=r?0:i,S=M*4;let _=p.clippingState||null;l.value=_,_=h(g,f,S,d);for(let C=0;C!==S;++C)_[C]=e[C];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,f,d,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=d+v*4,M=f.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<p)&&(m=new Float32Array(p));for(let S=0,_=d;S!==v;++S,_+=4)a.copy(u[S]).applyMatrix4(M,o),a.normal.toArray(m,_),m[_+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function hw(n){let t=new WeakMap;function e(a,o){return o===ru?a.mapping=Wa:o===au&&(a.mapping=Xa),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===ru||o===au)if(t.has(a)){const l=t.get(a).texture;return e(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new xb(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){const o=a.target;o.removeEventListener("dispose",s);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class uv extends cv{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Ta=4,u0=[.125,.215,.35,.446,.526,.582],pr=20,Mf=new uv,d0=new Nt;let Sf=null,xf=0,Ef=0,bf=!1;const fr=(1+Math.sqrt(5))/2,ca=1/fr,p0=[new D(-fr,ca,0),new D(fr,ca,0),new D(-ca,0,fr),new D(ca,0,fr),new D(0,fr,-ca),new D(0,fr,ca),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)];class m0{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Sf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),Ef=this._renderer.getActiveMipmapLevel(),bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=_0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=v0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Sf,xf,Ef),this._renderer.xr.enabled=bf,t.scissorTest=!1,cc(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Wa||t.mapping===Xa?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Sf=this._renderer.getRenderTarget(),xf=this._renderer.getActiveCubeFace(),Ef=this._renderer.getActiveMipmapLevel(),bf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:si,minFilter:si,generateMipmaps:!1,type:Ol,format:_i,colorSpace:ao,depthBuffer:!1},s=g0(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=g0(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=fw(r)),this._blurMaterial=uw(r,t,e)}return s}_compileMaterial(t){const e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,Mf)}_sceneToCubeUV(t,e,i,s){const o=new ni(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(d0),h.toneMapping=Bs,h.autoClear=!1;const d=new ya({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),g=new Ge(new lo,d);let v=!1;const m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(d0),v=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const S=this._cubeSize;cc(s,M*S,p>2?S:0,S,S),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Wa||t.mapping===Xa;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=_0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=v0());const r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;const l=this._cubeSize;cc(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Mf)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let r=1;r<s;r++){const a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=p0[(s-r-1)%p0.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){const a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new Ge(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[i]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*pr-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):pr;m>pr&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${pr}`);const p=[];let M=0;for(let R=0;R<pr;++R){const P=R/v,y=Math.exp(-P*P/2);p.push(y),R===0?M+=y:R<m&&(M+=2*y)}for(let R=0;R<p.length;R++)p[R]=p[R]/M;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);const{_lodMax:S}=this;f.dTheta.value=g,f.mipInt.value=S-i;const _=this._sizeLods[s],C=3*_*(s>S-Ta?s-S+Ta:0),A=4*(this._cubeSize-_);cc(e,C,A,3*_,2*_),l.setRenderTarget(e),l.render(u,Mf)}}function fw(n){const t=[],e=[],i=[];let s=n;const r=n-Ta+1+u0.length;for(let a=0;a<r;a++){const o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ta?l=u0[a-n+Ta-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,M=new Float32Array(v*g*d),S=new Float32Array(m*g*d),_=new Float32Array(p*g*d);for(let A=0;A<d;A++){const R=A%3*2/3-1,P=A>2?0:-1,y=[R,P,0,R+2/3,P,0,R+2/3,P+1,0,R,P,0,R+2/3,P+1,0,R,P+1,0];M.set(y,v*g*A),S.set(f,m*g*A);const E=[A,A,A,A,A,A];_.set(E,p*g*A)}const C=new zn;C.setAttribute("position",new bn(M,v)),C.setAttribute("uv",new bn(S,m)),C.setAttribute("faceIndex",new bn(_,p)),t.push(C),s>Ta&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function g0(n,t,e){const i=new Or(n,t,e);return i.texture.mapping=Oh,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function cc(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function uw(n,t,e){const i=new Float32Array(pr),s=new D(0,1,0);return new ds({name:"SphericalGaussianBlur",defines:{n:pr,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Hd(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function v0(){return new ds({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hd(),fragmentShader:`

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
		`,blending:ks,depthTest:!1,depthWrite:!1})}function _0(){return new ds({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ks,depthTest:!1,depthWrite:!1})}function Hd(){return`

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
	`}function dw(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===ru||l===au,h=l===Wa||l===Xa;if(c||h){let u=t.get(o);const f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new m0(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new m0(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){const l=o.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function pw(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const s=e(i);return s===null&&Lo("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function mw(n,t,e,i){const s={},r=new WeakMap;function a(u){const f=u.target;f.index!==null&&t.remove(f.index);for(const g in f.attributes)t.remove(f.attributes[g]);for(const g in f.morphAttributes){const v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];const d=r.get(f);d&&(t.remove(d),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){const f=u.attributes;for(const g in f)t.update(f[g],n.ARRAY_BUFFER);const d=u.morphAttributes;for(const g in d){const v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],n.ARRAY_BUFFER)}}function c(u){const f=[],d=u.index,g=u.attributes.position;let v=0;if(d!==null){const M=d.array;v=d.version;for(let S=0,_=M.length;S<_;S+=3){const C=M[S+0],A=M[S+1],R=M[S+2];f.push(C,A,A,R,R,C)}}else if(g!==void 0){const M=g.array;v=g.version;for(let S=0,_=M.length/3-1;S<_;S+=3){const C=S+0,A=S+1,R=S+2;f.push(C,A,A,R,R,C)}}else return;const m=new(nv(f)?ov:av)(f,1);m.version=v;const p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){const f=r.get(u);if(f){const d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gw(n,t,e){let i;function s(f){i=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){n.drawElements(i,d,r,f*a),e.update(d,i,1)}function c(f,d,g){g!==0&&(n.drawElementsInstanced(i,d,r,f*a,g),e.update(d,i,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,i,1)}function u(f,d,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,d,0,r,f,0,v,0,g);let p=0;for(let M=0;M<g;M++)p+=d[M]*v[M];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vw(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function _w(n,t,e){const i=new WeakMap,s=new ke;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let f=i.get(o);if(f===void 0||f.count!==u){let E=function(){P.dispose(),i.delete(o),o.removeEventListener("dispose",E)};var d=E;f!==void 0&&f.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let _=0;g===!0&&(_=1),v===!0&&(_=2),m===!0&&(_=3);let C=o.attributes.position.count*_,A=1;C>t.maxTextureSize&&(A=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const R=new Float32Array(C*A*4*u),P=new sv(R,C,A,u);P.type=Ni,P.needsUpdate=!0;const y=_*4;for(let L=0;L<u;L++){const V=p[L],z=M[L],Z=S[L],K=C*A*4*L;for(let q=0;q<V.count;q++){const Q=q*y;g===!0&&(s.fromBufferAttribute(V,q),R[K+Q+0]=s.x,R[K+Q+1]=s.y,R[K+Q+2]=s.z,R[K+Q+3]=0),v===!0&&(s.fromBufferAttribute(z,q),R[K+Q+4]=s.x,R[K+Q+5]=s.y,R[K+Q+6]=s.z,R[K+Q+7]=0),m===!0&&(s.fromBufferAttribute(Z,q),R[K+Q+8]=s.x,R[K+Q+9]=s.y,R[K+Q+10]=s.z,R[K+Q+11]=Z.itemSize===4?s.w:1)}}f={count:u,texture:P,size:new Vt(C,A)},i.set(o,f),o.addEventListener("dispose",E)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(n,"morphTargetBaseInfluence",v),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:r}}function Mw(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}class dv extends yn{constructor(t,e,i,s,r,a,o,l,c,h=Oa){if(h!==Oa&&h!==qa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Oa&&(i=Ur),i===void 0&&h===qa&&(i=$a),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:kn,this.minFilter=l!==void 0?l:kn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const pv=new yn,M0=new dv(1,1),mv=new sv,gv=new rb,vv=new hv,S0=[],x0=[],E0=new Float32Array(16),b0=new Float32Array(9),y0=new Float32Array(4);function co(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=S0[s];if(r===void 0&&(r=new Float32Array(s),S0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ze(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function kh(n,t){let e=x0[t];e===void 0&&(e=new Int32Array(t),x0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Sw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function xw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Ze(e,t)}}function Ew(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Ze(e,t)}}function bw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Ze(e,t)}}function yw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;y0.set(i),n.uniformMatrix2fv(this.addr,!1,y0),Ze(e,i)}}function Tw(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;b0.set(i),n.uniformMatrix3fv(this.addr,!1,b0),Ze(e,i)}}function ww(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ze(e,t)}else{if(je(e,i))return;E0.set(i),n.uniformMatrix4fv(this.addr,!1,E0),Ze(e,i)}}function Aw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Rw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Ze(e,t)}}function Cw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Ze(e,t)}}function Pw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Ze(e,t)}}function Lw(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Dw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Ze(e,t)}}function Iw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Ze(e,t)}}function Uw(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Ze(e,t)}}function Ow(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(M0.compareFunction=ev,r=M0):r=pv,e.setTexture2D(t||r,s)}function Nw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||gv,s)}function Fw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vv,s)}function kw(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||mv,s)}function Bw(n){switch(n){case 5126:return Sw;case 35664:return xw;case 35665:return Ew;case 35666:return bw;case 35674:return yw;case 35675:return Tw;case 35676:return ww;case 5124:case 35670:return Aw;case 35667:case 35671:return Rw;case 35668:case 35672:return Cw;case 35669:case 35673:return Pw;case 5125:return Lw;case 36294:return Dw;case 36295:return Iw;case 36296:return Uw;case 35678:case 36198:case 36298:case 36306:case 35682:return Ow;case 35679:case 36299:case 36307:return Nw;case 35680:case 36300:case 36308:case 36293:return Fw;case 36289:case 36303:case 36311:case 36292:return kw}}function zw(n,t){n.uniform1fv(this.addr,t)}function Vw(n,t){const e=co(t,this.size,2);n.uniform2fv(this.addr,e)}function Hw(n,t){const e=co(t,this.size,3);n.uniform3fv(this.addr,e)}function Gw(n,t){const e=co(t,this.size,4);n.uniform4fv(this.addr,e)}function Ww(n,t){const e=co(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Xw(n,t){const e=co(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function $w(n,t){const e=co(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function qw(n,t){n.uniform1iv(this.addr,t)}function Yw(n,t){n.uniform2iv(this.addr,t)}function jw(n,t){n.uniform3iv(this.addr,t)}function Zw(n,t){n.uniform4iv(this.addr,t)}function Kw(n,t){n.uniform1uiv(this.addr,t)}function Jw(n,t){n.uniform2uiv(this.addr,t)}function Qw(n,t){n.uniform3uiv(this.addr,t)}function t2(n,t){n.uniform4uiv(this.addr,t)}function e2(n,t,e){const i=this.cache,s=t.length,r=kh(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||pv,r[a])}function n2(n,t,e){const i=this.cache,s=t.length,r=kh(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||gv,r[a])}function i2(n,t,e){const i=this.cache,s=t.length,r=kh(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||vv,r[a])}function s2(n,t,e){const i=this.cache,s=t.length,r=kh(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Ze(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||mv,r[a])}function r2(n){switch(n){case 5126:return zw;case 35664:return Vw;case 35665:return Hw;case 35666:return Gw;case 35674:return Ww;case 35675:return Xw;case 35676:return $w;case 5124:case 35670:return qw;case 35667:case 35671:return Yw;case 35668:case 35672:return jw;case 35669:case 35673:return Zw;case 5125:return Kw;case 36294:return Jw;case 36295:return Qw;case 36296:return t2;case 35678:case 36198:case 36298:case 36306:case 35682:return e2;case 35679:case 36299:case 36307:return n2;case 35680:case 36300:case 36308:case 36293:return i2;case 36289:case 36303:case 36311:case 36292:return s2}}class a2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Bw(e.type)}}class o2{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=r2(e.type)}}class l2{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(t,e[o.id],i)}}}const yf=/(\w+)(\])?(\[|\.)?/g;function T0(n,t){n.seq.push(t),n.map[t.id]=t}function c2(n,t,e){const i=n.name,s=i.length;for(yf.lastIndex=0;;){const r=yf.exec(i),a=yf.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){T0(e,c===void 0?new a2(o,n,t):new o2(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new l2(o),T0(e,u)),e=u}}}class Vc{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);c2(r,a,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){const o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const a=t[s];a.id in e&&i.push(a)}return i}}function w0(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const h2=37297;let f2=0;function u2(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}const A0=new Wt;function d2(n){re._getMatrix(A0,re.workingColorSpace,n);const t=`mat3( ${A0.elements.map(e=>e.toFixed(4))} )`;switch(re.getTransfer(n)){case Nh:return[t,"LinearTransferOETF"];case pe:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function R0(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+u2(n.getShaderSource(t),a)}else return s}function p2(n,t){const e=d2(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function m2(n,t){let e;switch(t){case IE:e="Linear";break;case UE:e="Reinhard";break;case OE:e="Cineon";break;case Gg:e="ACESFilmic";break;case FE:e="AgX";break;case kE:e="Neutral";break;case NE:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const hc=new D;function g2(){re.getLuminanceCoefficients(hc);const n=hc.x.toFixed(4),t=hc.y.toFixed(4),e=hc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function v2(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Do).join(`
`)}function _2(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function M2(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Do(n){return n!==""}function C0(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function P0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const S2=/^[ \t]*#include +<([\w\d./]+)>/gm;function Fu(n){return n.replace(S2,E2)}const x2=new Map;function E2(n,t){let e=qt[t];if(e===void 0){const i=x2.get(t);if(i!==void 0)e=qt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Fu(e)}const b2=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function L0(n){return n.replace(b2,y2)}function y2(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function D0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function T2(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===zg?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Vg?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===ji&&(t="SHADOWMAP_TYPE_VSM"),t}function w2(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Wa:case Xa:t="ENVMAP_TYPE_CUBE";break;case Oh:t="ENVMAP_TYPE_CUBE_UV";break}return t}function A2(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Xa:t="ENVMAP_MODE_REFRACTION";break}return t}function R2(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hg:t="ENVMAP_BLENDING_MULTIPLY";break;case LE:t="ENVMAP_BLENDING_MIX";break;case DE:t="ENVMAP_BLENDING_ADD";break}return t}function C2(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function P2(n,t,e,i){const s=n.getContext(),r=e.defines;let a=e.vertexShader,o=e.fragmentShader;const l=T2(e),c=w2(e),h=A2(e),u=R2(e),f=C2(e),d=v2(e),g=_2(r),v=s.createProgram();let m,p,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Do).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Do).join(`
`),p.length>0&&(p+=`
`)):(m=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Do).join(`
`),p=[D0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bs?"#define TONE_MAPPING":"",e.toneMapping!==Bs?qt.tonemapping_pars_fragment:"",e.toneMapping!==Bs?m2("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,p2("linearToOutputTexel",e.outputColorSpace),g2(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Do).join(`
`)),a=Fu(a),a=C0(a,e),a=P0(a,e),o=Fu(o),o=C0(o,e),o=P0(o,e),a=L0(a),o=L0(o),e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Xp?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xp?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const S=M+m+a,_=M+p+o,C=w0(s,s.VERTEX_SHADER,S),A=w0(s,s.FRAGMENT_SHADER,_);s.attachShader(v,C),s.attachShader(v,A),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function R(L){if(n.debug.checkShaderErrors){const V=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(C).trim(),Z=s.getShaderInfoLog(A).trim();let K=!0,q=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,v,C,A);else{const Q=R0(s,C,"vertex"),G=R0(s,A,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+L.name+`
Material Type: `+L.type+`

Program Info Log: `+V+`
`+Q+`
`+G)}else V!==""?console.warn("THREE.WebGLProgram: Program Info Log:",V):(z===""||Z==="")&&(q=!1);q&&(L.diagnostics={runnable:K,programLog:V,vertexShader:{log:z,prefix:m},fragmentShader:{log:Z,prefix:p}})}s.deleteShader(C),s.deleteShader(A),P=new Vc(s,v),y=M2(s,v)}let P;this.getUniforms=function(){return P===void 0&&R(this),P};let y;this.getAttributes=function(){return y===void 0&&R(this),y};let E=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=s.getProgramParameter(v,h2)),E},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=f2++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=A,this}let L2=0;class D2{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new I2(t),e.set(t,i)),i}}class I2{constructor(t){this.id=L2++,this.code=t,this.usedTimes=0}}function U2(n,t,e,i,s,r,a){const o=new zd,l=new D2,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures;let d=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,E,L,V,z){const Z=V.fog,K=z.geometry,q=y.isMeshStandardMaterial?V.environment:null,Q=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),G=Q&&Q.mapping===Oh?Q.image.height:null,lt=g[y.type];y.precision!==null&&(d=s.getMaxPrecision(y.precision),d!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",d,"instead."));const mt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,Rt=mt!==void 0?mt.length:0;let jt=0;K.morphAttributes.position!==void 0&&(jt=1),K.morphAttributes.normal!==void 0&&(jt=2),K.morphAttributes.color!==void 0&&(jt=3);let Me,X,it,bt;if(lt){const de=Ci[lt];Me=de.vertexShader,X=de.fragmentShader}else Me=y.vertexShader,X=y.fragmentShader,l.update(y),it=l.getVertexShaderID(y),bt=l.getFragmentShaderID(y);const ct=n.getRenderTarget(),Ot=n.state.buffers.depth.getReversed(),zt=z.isInstancedMesh===!0,Zt=z.isBatchedMesh===!0,Le=!!y.map,ie=!!y.matcap,ze=!!Q,N=!!y.aoMap,jn=!!y.lightMap,te=!!y.bumpMap,ee=!!y.normalMap,Dt=!!y.displacementMap,Ee=!!y.emissiveMap,Pt=!!y.metalnessMap,w=!!y.roughnessMap,x=y.anisotropy>0,F=y.clearcoat>0,Y=y.dispersion>0,J=y.iridescence>0,W=y.sheen>0,yt=y.transmission>0,ht=x&&!!y.anisotropyMap,gt=F&&!!y.clearcoatMap,se=F&&!!y.clearcoatNormalMap,et=F&&!!y.clearcoatRoughnessMap,_t=J&&!!y.iridescenceMap,It=J&&!!y.iridescenceThicknessMap,kt=W&&!!y.sheenColorMap,Mt=W&&!!y.sheenRoughnessMap,ne=!!y.specularMap,$t=!!y.specularColorMap,Se=!!y.specularIntensityMap,I=yt&&!!y.transmissionMap,at=yt&&!!y.thicknessMap,H=!!y.gradientMap,j=!!y.alphaMap,pt=y.alphaTest>0,ft=!!y.alphaHash,Ht=!!y.extensions;let Ue=Bs;y.toneMapped&&(ct===null||ct.isXRRenderTarget===!0)&&(Ue=n.toneMapping);const cn={shaderID:lt,shaderType:y.type,shaderName:y.name,vertexShader:Me,fragmentShader:X,defines:y.defines,customVertexShaderID:it,customFragmentShaderID:bt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:d,batching:Zt,batchingColor:Zt&&z._colorsTexture!==null,instancing:zt,instancingColor:zt&&z.instanceColor!==null,instancingMorph:zt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:ct===null?n.outputColorSpace:ct.isXRRenderTarget===!0?ct.texture.colorSpace:ao,alphaToCoverage:!!y.alphaToCoverage,map:Le,matcap:ie,envMap:ze,envMapMode:ze&&Q.mapping,envMapCubeUVHeight:G,aoMap:N,lightMap:jn,bumpMap:te,normalMap:ee,displacementMap:f&&Dt,emissiveMap:Ee,normalMapObjectSpace:ee&&y.normalMapType===HE,normalMapTangentSpace:ee&&y.normalMapType===tv,metalnessMap:Pt,roughnessMap:w,anisotropy:x,anisotropyMap:ht,clearcoat:F,clearcoatMap:gt,clearcoatNormalMap:se,clearcoatRoughnessMap:et,dispersion:Y,iridescence:J,iridescenceMap:_t,iridescenceThicknessMap:It,sheen:W,sheenColorMap:kt,sheenRoughnessMap:Mt,specularMap:ne,specularColorMap:$t,specularIntensityMap:Se,transmission:yt,transmissionMap:I,thicknessMap:at,gradientMap:H,opaque:y.transparent===!1&&y.blending===Rr&&y.alphaToCoverage===!1,alphaMap:j,alphaTest:pt,alphaHash:ft,combine:y.combine,mapUv:Le&&v(y.map.channel),aoMapUv:N&&v(y.aoMap.channel),lightMapUv:jn&&v(y.lightMap.channel),bumpMapUv:te&&v(y.bumpMap.channel),normalMapUv:ee&&v(y.normalMap.channel),displacementMapUv:Dt&&v(y.displacementMap.channel),emissiveMapUv:Ee&&v(y.emissiveMap.channel),metalnessMapUv:Pt&&v(y.metalnessMap.channel),roughnessMapUv:w&&v(y.roughnessMap.channel),anisotropyMapUv:ht&&v(y.anisotropyMap.channel),clearcoatMapUv:gt&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:se&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:et&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:_t&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:It&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:kt&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&v(y.sheenRoughnessMap.channel),specularMapUv:ne&&v(y.specularMap.channel),specularColorMapUv:$t&&v(y.specularColorMap.channel),specularIntensityMapUv:Se&&v(y.specularIntensityMap.channel),transmissionMapUv:I&&v(y.transmissionMap.channel),thicknessMapUv:at&&v(y.thicknessMap.channel),alphaMapUv:j&&v(y.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(ee||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!K.attributes.uv&&(Le||j),fog:!!Z,useFog:y.fog===!0,fogExp2:!!Z&&Z.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Ot,skinning:z.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:Rt,morphTextureStride:jt,numDirLights:E.directional.length,numPointLights:E.point.length,numSpotLights:E.spot.length,numSpotLightMaps:E.spotLightMap.length,numRectAreaLights:E.rectArea.length,numHemiLights:E.hemi.length,numDirLightShadows:E.directionalShadowMap.length,numPointLightShadows:E.pointShadowMap.length,numSpotLightShadows:E.spotShadowMap.length,numSpotLightShadowsWithMaps:E.numSpotLightShadowsWithMaps,numLightProbes:E.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&L.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ue,decodeVideoTexture:Le&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===pe,decodeVideoTextureEmissive:Ee&&y.emissiveMap.isVideoTexture===!0&&re.getTransfer(y.emissiveMap.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Pi,flipSided:y.side===Fn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Ht&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&y.extensions.multiDraw===!0||Zt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return cn.vertexUv1s=c.has(1),cn.vertexUv2s=c.has(2),cn.vertexUv3s=c.has(3),c.clear(),cn}function p(y){const E=[];if(y.shaderID?E.push(y.shaderID):(E.push(y.customVertexShaderID),E.push(y.customFragmentShaderID)),y.defines!==void 0)for(const L in y.defines)E.push(L),E.push(y.defines[L]);return y.isRawShaderMaterial===!1&&(M(E,y),S(E,y),E.push(n.outputColorSpace)),E.push(y.customProgramCacheKey),E.join()}function M(y,E){y.push(E.precision),y.push(E.outputColorSpace),y.push(E.envMapMode),y.push(E.envMapCubeUVHeight),y.push(E.mapUv),y.push(E.alphaMapUv),y.push(E.lightMapUv),y.push(E.aoMapUv),y.push(E.bumpMapUv),y.push(E.normalMapUv),y.push(E.displacementMapUv),y.push(E.emissiveMapUv),y.push(E.metalnessMapUv),y.push(E.roughnessMapUv),y.push(E.anisotropyMapUv),y.push(E.clearcoatMapUv),y.push(E.clearcoatNormalMapUv),y.push(E.clearcoatRoughnessMapUv),y.push(E.iridescenceMapUv),y.push(E.iridescenceThicknessMapUv),y.push(E.sheenColorMapUv),y.push(E.sheenRoughnessMapUv),y.push(E.specularMapUv),y.push(E.specularColorMapUv),y.push(E.specularIntensityMapUv),y.push(E.transmissionMapUv),y.push(E.thicknessMapUv),y.push(E.combine),y.push(E.fogExp2),y.push(E.sizeAttenuation),y.push(E.morphTargetsCount),y.push(E.morphAttributeCount),y.push(E.numDirLights),y.push(E.numPointLights),y.push(E.numSpotLights),y.push(E.numSpotLightMaps),y.push(E.numHemiLights),y.push(E.numRectAreaLights),y.push(E.numDirLightShadows),y.push(E.numPointLightShadows),y.push(E.numSpotLightShadows),y.push(E.numSpotLightShadowsWithMaps),y.push(E.numLightProbes),y.push(E.shadowMapType),y.push(E.toneMapping),y.push(E.numClippingPlanes),y.push(E.numClipIntersection),y.push(E.depthPacking)}function S(y,E){o.disableAll(),E.supportsVertexTextures&&o.enable(0),E.instancing&&o.enable(1),E.instancingColor&&o.enable(2),E.instancingMorph&&o.enable(3),E.matcap&&o.enable(4),E.envMap&&o.enable(5),E.normalMapObjectSpace&&o.enable(6),E.normalMapTangentSpace&&o.enable(7),E.clearcoat&&o.enable(8),E.iridescence&&o.enable(9),E.alphaTest&&o.enable(10),E.vertexColors&&o.enable(11),E.vertexAlphas&&o.enable(12),E.vertexUv1s&&o.enable(13),E.vertexUv2s&&o.enable(14),E.vertexUv3s&&o.enable(15),E.vertexTangents&&o.enable(16),E.anisotropy&&o.enable(17),E.alphaHash&&o.enable(18),E.batching&&o.enable(19),E.dispersion&&o.enable(20),E.batchingColor&&o.enable(21),y.push(o.mask),o.disableAll(),E.fog&&o.enable(0),E.useFog&&o.enable(1),E.flatShading&&o.enable(2),E.logarithmicDepthBuffer&&o.enable(3),E.reverseDepthBuffer&&o.enable(4),E.skinning&&o.enable(5),E.morphTargets&&o.enable(6),E.morphNormals&&o.enable(7),E.morphColors&&o.enable(8),E.premultipliedAlpha&&o.enable(9),E.shadowMapEnabled&&o.enable(10),E.doubleSided&&o.enable(11),E.flipSided&&o.enable(12),E.useDepthPacking&&o.enable(13),E.dithering&&o.enable(14),E.transmission&&o.enable(15),E.sheen&&o.enable(16),E.opaque&&o.enable(17),E.pointsUvs&&o.enable(18),E.decodeVideoTexture&&o.enable(19),E.decodeVideoTextureEmissive&&o.enable(20),E.alphaToCoverage&&o.enable(21),y.push(o.mask)}function _(y){const E=g[y.type];let L;if(E){const V=Ci[E];L=vb.clone(V.uniforms)}else L=y.uniforms;return L}function C(y,E){let L;for(let V=0,z=h.length;V<z;V++){const Z=h[V];if(Z.cacheKey===E){L=Z,++L.usedTimes;break}}return L===void 0&&(L=new P2(n,E,y,r),h.push(L)),L}function A(y){if(--y.usedTimes===0){const E=h.indexOf(y);h[E]=h[h.length-1],h.pop(),y.destroy()}}function R(y){l.remove(y)}function P(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:C,releaseProgram:A,releaseShaderCache:R,programs:h,dispose:P}}function O2(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function N2(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function I0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function U0(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,f,d,g,v,m){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},n[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?i.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){const p=a(u,f,d,g,v,m);d.transmission>0?i.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||N2),i.length>1&&i.sort(f||I0),s.length>1&&s.sort(f||I0)}function h(){for(let u=t,f=n.length;u<f;u++){const d=n[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function F2(){let n=new WeakMap;function t(i,s){const r=n.get(i);let a;return r===void 0?(a=new U0,n.set(i,[a])):s>=r.length?(a=new U0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function k2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Nt};break;case"SpotLight":e={position:new D,direction:new D,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new D,halfWidth:new D,halfHeight:new D};break}return n[t.id]=e,e}}}function B2(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let z2=0;function V2(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function H2(n){const t=new k2,e=B2(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);const s=new D,r=new oe,a=new oe;function o(c){let h=0,u=0,f=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,M=0,S=0,_=0,C=0,A=0,R=0;c.sort(V2);for(let y=0,E=c.length;y<E;y++){const L=c[y],V=L.color,z=L.intensity,Z=L.distance,K=L.shadow&&L.shadow.map?L.shadow.map.texture:null;if(L.isAmbientLight)h+=V.r*z,u+=V.g*z,f+=V.b*z;else if(L.isLightProbe){for(let q=0;q<9;q++)i.probe[q].addScaledVector(L.sh.coefficients[q],z);R++}else if(L.isDirectionalLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const Q=L.shadow,G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[d]=G,i.directionalShadowMap[d]=K,i.directionalShadowMatrix[d]=L.shadow.matrix,M++}i.directional[d]=q,d++}else if(L.isSpotLight){const q=t.get(L);q.position.setFromMatrixPosition(L.matrixWorld),q.color.copy(V).multiplyScalar(z),q.distance=Z,q.coneCos=Math.cos(L.angle),q.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),q.decay=L.decay,i.spot[v]=q;const Q=L.shadow;if(L.map&&(i.spotLightMap[C]=L.map,C++,Q.updateMatrices(L),L.castShadow&&A++),i.spotLightMatrix[v]=Q.matrix,L.castShadow){const G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[v]=G,i.spotShadowMap[v]=K,_++}v++}else if(L.isRectAreaLight){const q=t.get(L);q.color.copy(V).multiplyScalar(z),q.halfWidth.set(L.width*.5,0,0),q.halfHeight.set(0,L.height*.5,0),i.rectArea[m]=q,m++}else if(L.isPointLight){const q=t.get(L);if(q.color.copy(L.color).multiplyScalar(L.intensity),q.distance=L.distance,q.decay=L.decay,L.castShadow){const Q=L.shadow,G=e.get(L);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=K,i.pointShadowMatrix[g]=L.shadow.matrix,S++}i.point[g]=q,g++}else if(L.isHemisphereLight){const q=t.get(L);q.skyColor.copy(L.color).multiplyScalar(z),q.groundColor.copy(L.groundColor).multiplyScalar(z),i.hemi[p]=q,p++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=rt.LTC_FLOAT_1,i.rectAreaLTC2=rt.LTC_FLOAT_2):(i.rectAreaLTC1=rt.LTC_HALF_1,i.rectAreaLTC2=rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=f;const P=i.hash;(P.directionalLength!==d||P.pointLength!==g||P.spotLength!==v||P.rectAreaLength!==m||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==S||P.numSpotShadows!==_||P.numSpotMaps!==C||P.numLightProbes!==R)&&(i.directional.length=d,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=_,i.spotShadowMap.length=_,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=_+C-A,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=R,P.directionalLength=d,P.pointLength=g,P.spotLength=v,P.rectAreaLength=m,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=S,P.numSpotShadows=_,P.numSpotMaps=C,P.numLightProbes=R,i.version=z2++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const S=c[p];if(S.isDirectionalLight){const _=i.directional[u];_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),u++}else if(S.isSpotLight){const _=i.spot[d];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),_.direction.setFromMatrixPosition(S.matrixWorld),s.setFromMatrixPosition(S.target.matrixWorld),_.direction.sub(s),_.direction.transformDirection(m),d++}else if(S.isRectAreaLight){const _=i.rectArea[g];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),a.identity(),r.copy(S.matrixWorld),r.premultiply(m),a.extractRotation(r),_.halfWidth.set(S.width*.5,0,0),_.halfHeight.set(0,S.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const _=i.point[f];_.position.setFromMatrixPosition(S.matrixWorld),_.position.applyMatrix4(m),f++}else if(S.isHemisphereLight){const _=i.hemi[v];_.direction.setFromMatrixPosition(S.matrixWorld),_.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function O0(n){const t=new H2(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function G2(n){let t=new WeakMap;function e(s,r=0){const a=t.get(s);let o;return a===void 0?(o=new O0(n),t.set(s,[o])):r>=a.length?(o=new O0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}class W2 extends tr{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=zE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class X2 extends tr{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const $2=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q2=`uniform sampler2D shadow_pass;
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
}`;function Y2(n,t,e){let i=new Vd;const s=new Vt,r=new Vt,a=new ke,o=new W2({depthPacking:VE}),l=new X2,c={},h=e.maxTextureSize,u={[Xs]:Fn,[Fn]:Xs,[Pi]:Pi},f=new ds({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:$2,fragmentShader:q2}),d=f.clone();d.defines.HORIZONTAL_PASS=1;const g=new zn;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ge(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=zg;let p=this.type;this.render=function(A,R,P){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||A.length===0)return;const y=n.getRenderTarget(),E=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),V=n.state;V.setBlending(ks),V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=p!==ji&&this.type===ji,Z=p===ji&&this.type!==ji;for(let K=0,q=A.length;K<q;K++){const Q=A[K],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const lt=G.getFrameExtents();if(s.multiply(lt),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/lt.x),s.x=r.x*lt.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/lt.y),s.y=r.y*lt.y,G.mapSize.y=r.y)),G.map===null||z===!0||Z===!0){const Rt=this.type!==ji?{minFilter:kn,magFilter:kn}:{};G.map!==null&&G.map.dispose(),G.map=new Or(s.x,s.y,Rt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const mt=G.getViewportCount();for(let Rt=0;Rt<mt;Rt++){const jt=G.getViewport(Rt);a.set(r.x*jt.x,r.y*jt.y,r.x*jt.z,r.y*jt.w),V.viewport(a),G.updateMatrices(Q,Rt),i=G.getFrustum(),_(R,P,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===ji&&M(G,P),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(y,E,L)};function M(A,R){const P=t.update(v);f.defines.VSM_SAMPLES!==A.blurSamples&&(f.defines.VSM_SAMPLES=A.blurSamples,d.defines.VSM_SAMPLES=A.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),A.mapPass===null&&(A.mapPass=new Or(s.x,s.y)),f.uniforms.shadow_pass.value=A.map.texture,f.uniforms.resolution.value=A.mapSize,f.uniforms.radius.value=A.radius,n.setRenderTarget(A.mapPass),n.clear(),n.renderBufferDirect(R,null,P,f,v,null),d.uniforms.shadow_pass.value=A.mapPass.texture,d.uniforms.resolution.value=A.mapSize,d.uniforms.radius.value=A.radius,n.setRenderTarget(A.map),n.clear(),n.renderBufferDirect(R,null,P,d,v,null)}function S(A,R,P,y){let E=null;const L=P.isPointLight===!0?A.customDistanceMaterial:A.customDepthMaterial;if(L!==void 0)E=L;else if(E=P.isPointLight===!0?l:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){const V=E.uuid,z=R.uuid;let Z=c[V];Z===void 0&&(Z={},c[V]=Z);let K=Z[z];K===void 0&&(K=E.clone(),Z[z]=K,R.addEventListener("dispose",C)),E=K}if(E.visible=R.visible,E.wireframe=R.wireframe,y===ji?E.side=R.shadowSide!==null?R.shadowSide:R.side:E.side=R.shadowSide!==null?R.shadowSide:u[R.side],E.alphaMap=R.alphaMap,E.alphaTest=R.alphaTest,E.map=R.map,E.clipShadows=R.clipShadows,E.clippingPlanes=R.clippingPlanes,E.clipIntersection=R.clipIntersection,E.displacementMap=R.displacementMap,E.displacementScale=R.displacementScale,E.displacementBias=R.displacementBias,E.wireframeLinewidth=R.wireframeLinewidth,E.linewidth=R.linewidth,P.isPointLight===!0&&E.isMeshDistanceMaterial===!0){const V=n.properties.get(E);V.light=P}return E}function _(A,R,P,y,E){if(A.visible===!1)return;if(A.layers.test(R.layers)&&(A.isMesh||A.isLine||A.isPoints)&&(A.castShadow||A.receiveShadow&&E===ji)&&(!A.frustumCulled||i.intersectsObject(A))){A.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,A.matrixWorld);const z=t.update(A),Z=A.material;if(Array.isArray(Z)){const K=z.groups;for(let q=0,Q=K.length;q<Q;q++){const G=K[q],lt=Z[G.materialIndex];if(lt&&lt.visible){const mt=S(A,lt,y,E);A.onBeforeShadow(n,A,R,P,z,mt,G),n.renderBufferDirect(P,null,z,mt,A,G),A.onAfterShadow(n,A,R,P,z,mt,G)}}}else if(Z.visible){const K=S(A,Z,y,E);A.onBeforeShadow(n,A,R,P,z,K,null),n.renderBufferDirect(P,null,z,K,A,null),A.onAfterShadow(n,A,R,P,z,K,null)}}const V=A.children;for(let z=0,Z=V.length;z<Z;z++)_(V[z],R,P,y,E)}function C(A){A.target.removeEventListener("dispose",C);for(const P in c){const y=c[P],E=A.target.uuid;E in y&&(y[E].dispose(),delete y[E])}}}const j2={[Jf]:Qf,[tu]:iu,[eu]:su,[Ga]:nu,[Qf]:Jf,[iu]:tu,[su]:eu,[nu]:Ga};function Z2(n,t){function e(){let I=!1;const at=new ke;let H=null;const j=new ke(0,0,0,0);return{setMask:function(pt){H!==pt&&!I&&(n.colorMask(pt,pt,pt,pt),H=pt)},setLocked:function(pt){I=pt},setClear:function(pt,ft,Ht,Ue,cn){cn===!0&&(pt*=Ue,ft*=Ue,Ht*=Ue),at.set(pt,ft,Ht,Ue),j.equals(at)===!1&&(n.clearColor(pt,ft,Ht,Ue),j.copy(at))},reset:function(){I=!1,H=null,j.set(-1,0,0,0)}}}function i(){let I=!1,at=!1,H=null,j=null,pt=null;return{setReversed:function(ft){if(at!==ft){const Ht=t.get("EXT_clip_control");at?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT);const Ue=pt;pt=null,this.setClear(Ue)}at=ft},getReversed:function(){return at},setTest:function(ft){ft?ct(n.DEPTH_TEST):Ot(n.DEPTH_TEST)},setMask:function(ft){H!==ft&&!I&&(n.depthMask(ft),H=ft)},setFunc:function(ft){if(at&&(ft=j2[ft]),j!==ft){switch(ft){case Jf:n.depthFunc(n.NEVER);break;case Qf:n.depthFunc(n.ALWAYS);break;case tu:n.depthFunc(n.LESS);break;case Ga:n.depthFunc(n.LEQUAL);break;case eu:n.depthFunc(n.EQUAL);break;case nu:n.depthFunc(n.GEQUAL);break;case iu:n.depthFunc(n.GREATER);break;case su:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}j=ft}},setLocked:function(ft){I=ft},setClear:function(ft){pt!==ft&&(at&&(ft=1-ft),n.clearDepth(ft),pt=ft)},reset:function(){I=!1,H=null,j=null,pt=null,at=!1}}}function s(){let I=!1,at=null,H=null,j=null,pt=null,ft=null,Ht=null,Ue=null,cn=null;return{setTest:function(de){I||(de?ct(n.STENCIL_TEST):Ot(n.STENCIL_TEST))},setMask:function(de){at!==de&&!I&&(n.stencilMask(de),at=de)},setFunc:function(de,oi,Hi){(H!==de||j!==oi||pt!==Hi)&&(n.stencilFunc(de,oi,Hi),H=de,j=oi,pt=Hi)},setOp:function(de,oi,Hi){(ft!==de||Ht!==oi||Ue!==Hi)&&(n.stencilOp(de,oi,Hi),ft=de,Ht=oi,Ue=Hi)},setLocked:function(de){I=de},setClear:function(de){cn!==de&&(n.clearStencil(de),cn=de)},reset:function(){I=!1,at=null,H=null,j=null,pt=null,ft=null,Ht=null,Ue=null,cn=null}}}const r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap;let h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,_=null,C=null,A=null,R=new Nt(0,0,0),P=0,y=!1,E=null,L=null,V=null,z=null,Z=null;const K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let q=!1,Q=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),q=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),q=Q>=2);let lt=null,mt={};const Rt=n.getParameter(n.SCISSOR_BOX),jt=n.getParameter(n.VIEWPORT),Me=new ke().fromArray(Rt),X=new ke().fromArray(jt);function it(I,at,H,j){const pt=new Uint8Array(4),ft=n.createTexture();n.bindTexture(I,ft),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ht=0;Ht<H;Ht++)I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY?n.texImage3D(at,0,n.RGBA,1,1,j,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(at+Ht,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return ft}const bt={};bt[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),bt[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ct(n.DEPTH_TEST),a.setFunc(Ga),te(!1),ee(Vp),ct(n.CULL_FACE),N(ks);function ct(I){h[I]!==!0&&(n.enable(I),h[I]=!0)}function Ot(I){h[I]!==!1&&(n.disable(I),h[I]=!1)}function zt(I,at){return u[I]!==at?(n.bindFramebuffer(I,at),u[I]=at,I===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=at),I===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=at),!0):!1}function Zt(I,at){let H=d,j=!1;if(I){H=f.get(at),H===void 0&&(H=[],f.set(at,H));const pt=I.textures;if(H.length!==pt.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ft=0,Ht=pt.length;ft<Ht;ft++)H[ft]=n.COLOR_ATTACHMENT0+ft;H.length=pt.length,j=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,j=!0);j&&n.drawBuffers(H)}function Le(I){return g!==I?(n.useProgram(I),g=I,!0):!1}const ie={[dr]:n.FUNC_ADD,[pE]:n.FUNC_SUBTRACT,[mE]:n.FUNC_REVERSE_SUBTRACT};ie[gE]=n.MIN,ie[vE]=n.MAX;const ze={[_E]:n.ZERO,[ME]:n.ONE,[SE]:n.SRC_COLOR,[Zf]:n.SRC_ALPHA,[wE]:n.SRC_ALPHA_SATURATE,[yE]:n.DST_COLOR,[EE]:n.DST_ALPHA,[xE]:n.ONE_MINUS_SRC_COLOR,[Kf]:n.ONE_MINUS_SRC_ALPHA,[TE]:n.ONE_MINUS_DST_COLOR,[bE]:n.ONE_MINUS_DST_ALPHA,[AE]:n.CONSTANT_COLOR,[RE]:n.ONE_MINUS_CONSTANT_COLOR,[CE]:n.CONSTANT_ALPHA,[PE]:n.ONE_MINUS_CONSTANT_ALPHA};function N(I,at,H,j,pt,ft,Ht,Ue,cn,de){if(I===ks){v===!0&&(Ot(n.BLEND),v=!1);return}if(v===!1&&(ct(n.BLEND),v=!0),I!==dE){if(I!==m||de!==y){if((p!==dr||_!==dr)&&(n.blendEquation(n.FUNC_ADD),p=dr,_=dr),de)switch(I){case Rr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jf:n.blendFunc(n.ONE,n.ONE);break;case Hp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gp:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case Rr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case jf:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Hp:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Gp:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}M=null,S=null,C=null,A=null,R.set(0,0,0),P=0,m=I,y=de}return}pt=pt||at,ft=ft||H,Ht=Ht||j,(at!==p||pt!==_)&&(n.blendEquationSeparate(ie[at],ie[pt]),p=at,_=pt),(H!==M||j!==S||ft!==C||Ht!==A)&&(n.blendFuncSeparate(ze[H],ze[j],ze[ft],ze[Ht]),M=H,S=j,C=ft,A=Ht),(Ue.equals(R)===!1||cn!==P)&&(n.blendColor(Ue.r,Ue.g,Ue.b,cn),R.copy(Ue),P=cn),m=I,y=!1}function jn(I,at){I.side===Pi?Ot(n.CULL_FACE):ct(n.CULL_FACE);let H=I.side===Fn;at&&(H=!H),te(H),I.blending===Rr&&I.transparent===!1?N(ks):N(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const j=I.stencilWrite;o.setTest(j),j&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Ee(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ct(n.SAMPLE_ALPHA_TO_COVERAGE):Ot(n.SAMPLE_ALPHA_TO_COVERAGE)}function te(I){E!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),E=I)}function ee(I){I!==fE?(ct(n.CULL_FACE),I!==L&&(I===Vp?n.cullFace(n.BACK):I===uE?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ot(n.CULL_FACE),L=I}function Dt(I){I!==V&&(q&&n.lineWidth(I),V=I)}function Ee(I,at,H){I?(ct(n.POLYGON_OFFSET_FILL),(z!==at||Z!==H)&&(n.polygonOffset(at,H),z=at,Z=H)):Ot(n.POLYGON_OFFSET_FILL)}function Pt(I){I?ct(n.SCISSOR_TEST):Ot(n.SCISSOR_TEST)}function w(I){I===void 0&&(I=n.TEXTURE0+K-1),lt!==I&&(n.activeTexture(I),lt=I)}function x(I,at,H){H===void 0&&(lt===null?H=n.TEXTURE0+K-1:H=lt);let j=mt[H];j===void 0&&(j={type:void 0,texture:void 0},mt[H]=j),(j.type!==I||j.texture!==at)&&(lt!==H&&(n.activeTexture(H),lt=H),n.bindTexture(I,at||bt[I]),j.type=I,j.texture=at)}function F(){const I=mt[lt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function J(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function W(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function gt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function et(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _t(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function It(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function kt(I){Me.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),Me.copy(I))}function Mt(I){X.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),X.copy(I))}function ne(I,at){let H=c.get(at);H===void 0&&(H=new WeakMap,c.set(at,H));let j=H.get(I);j===void 0&&(j=n.getUniformBlockIndex(at,I.name),H.set(I,j))}function $t(I,at){const j=c.get(at).get(I);l.get(at)!==j&&(n.uniformBlockBinding(at,j,I.__bindingPointIndex),l.set(at,j))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},lt=null,mt={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,M=null,S=null,_=null,C=null,A=null,R=new Nt(0,0,0),P=0,y=!1,E=null,L=null,V=null,z=null,Z=null,Me.set(0,0,n.canvas.width,n.canvas.height),X.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ct,disable:Ot,bindFramebuffer:zt,drawBuffers:Zt,useProgram:Le,setBlending:N,setMaterial:jn,setFlipSided:te,setCullFace:ee,setLineWidth:Dt,setPolygonOffset:Ee,setScissorTest:Pt,activeTexture:w,bindTexture:x,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:_t,texImage3D:It,updateUBOMapping:ne,uniformBlockBinding:$t,texStorage2D:se,texStorage3D:et,texSubImage2D:W,texSubImage3D:yt,compressedTexSubImage2D:ht,compressedTexSubImage3D:gt,scissor:kt,viewport:Mt,reset:Se}}function N0(n,t,e,i){const s=K2(i);switch(e){case Yg:return n*t;case Zg:return n*t;case Kg:return n*t*2;case Nd:return n*t/s.components*s.byteLength;case Fd:return n*t/s.components*s.byteLength;case Jg:return n*t*2/s.components*s.byteLength;case kd:return n*t*2/s.components*s.byteLength;case jg:return n*t*3/s.components*s.byteLength;case _i:return n*t*4/s.components*s.byteLength;case Bd:return n*t*4/s.components*s.byteLength;case Oc:case Nc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Fc:case kc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case hu:case uu:return Math.max(n,16)*Math.max(t,8)/4;case cu:case fu:return Math.max(n,8)*Math.max(t,8)/2;case du:case pu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case mu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case gu:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case vu:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case _u:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Mu:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Su:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case xu:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Eu:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case bu:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case yu:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Tu:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case wu:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Au:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Ru:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Cu:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Bc:case Pu:case Lu:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Qg:case Du:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Iu:case Uu:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function K2(n){switch(n){case us:case Xg:return{byteLength:1,components:1};case Qo:case $g:case Ol:return{byteLength:2,components:1};case Ud:case Od:return{byteLength:2,components:4};case Ur:case Id:case Ni:return{byteLength:4,components:1};case qg:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function J2(n,t,e,i,s,r,a){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Vt,h=new WeakMap;let u;const f=new WeakMap;let d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(w,x){return d?new OffscreenCanvas(w,x):eh("canvas")}function v(w,x,F){let Y=1;const J=Pt(w);if((J.width>F||J.height>F)&&(Y=F/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const W=Math.floor(Y*J.width),yt=Math.floor(Y*J.height);u===void 0&&(u=g(W,yt));const ht=x?g(W,yt):u;return ht.width=W,ht.height=yt,ht.getContext("2d").drawImage(w,0,0,W,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+yt+")."),ht}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),w;return w}function m(w){return w.generateMipmaps}function p(w){n.generateMipmap(w)}function M(w){return w.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?n.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(w,x,F,Y,J=!1){if(w!==null){if(n[w]!==void 0)return n[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let W=x;if(x===n.RED&&(F===n.FLOAT&&(W=n.R32F),F===n.HALF_FLOAT&&(W=n.R16F),F===n.UNSIGNED_BYTE&&(W=n.R8)),x===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.R8UI),F===n.UNSIGNED_SHORT&&(W=n.R16UI),F===n.UNSIGNED_INT&&(W=n.R32UI),F===n.BYTE&&(W=n.R8I),F===n.SHORT&&(W=n.R16I),F===n.INT&&(W=n.R32I)),x===n.RG&&(F===n.FLOAT&&(W=n.RG32F),F===n.HALF_FLOAT&&(W=n.RG16F),F===n.UNSIGNED_BYTE&&(W=n.RG8)),x===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RG8UI),F===n.UNSIGNED_SHORT&&(W=n.RG16UI),F===n.UNSIGNED_INT&&(W=n.RG32UI),F===n.BYTE&&(W=n.RG8I),F===n.SHORT&&(W=n.RG16I),F===n.INT&&(W=n.RG32I)),x===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RGB8UI),F===n.UNSIGNED_SHORT&&(W=n.RGB16UI),F===n.UNSIGNED_INT&&(W=n.RGB32UI),F===n.BYTE&&(W=n.RGB8I),F===n.SHORT&&(W=n.RGB16I),F===n.INT&&(W=n.RGB32I)),x===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(W=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(W=n.RGBA16UI),F===n.UNSIGNED_INT&&(W=n.RGBA32UI),F===n.BYTE&&(W=n.RGBA8I),F===n.SHORT&&(W=n.RGBA16I),F===n.INT&&(W=n.RGBA32I)),x===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(W=n.RGB9_E5),x===n.RGBA){const yt=J?Nh:re.getTransfer(Y);F===n.FLOAT&&(W=n.RGBA32F),F===n.HALF_FLOAT&&(W=n.RGBA16F),F===n.UNSIGNED_BYTE&&(W=yt===pe?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(W=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(W=n.RGB5_A1)}return(W===n.R16F||W===n.R32F||W===n.RG16F||W===n.RG32F||W===n.RGBA16F||W===n.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function _(w,x){let F;return w?x===null||x===Ur||x===$a?F=n.DEPTH24_STENCIL8:x===Ni?F=n.DEPTH32F_STENCIL8:x===Qo&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===Ur||x===$a?F=n.DEPTH_COMPONENT24:x===Ni?F=n.DEPTH_COMPONENT32F:x===Qo&&(F=n.DEPTH_COMPONENT16),F}function C(w,x){return m(w)===!0||w.isFramebufferTexture&&w.minFilter!==kn&&w.minFilter!==si?Math.log2(Math.max(x.width,x.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?x.mipmaps.length:1}function A(w){const x=w.target;x.removeEventListener("dispose",A),P(x),x.isVideoTexture&&h.delete(x)}function R(w){const x=w.target;x.removeEventListener("dispose",R),E(x)}function P(w){const x=i.get(w);if(x.__webglInit===void 0)return;const F=w.source,Y=f.get(F);if(Y){const J=Y[x.__cacheKey];J.usedTimes--,J.usedTimes===0&&y(w),Object.keys(Y).length===0&&f.delete(F)}i.remove(w)}function y(w){const x=i.get(w);n.deleteTexture(x.__webglTexture);const F=w.source,Y=f.get(F);delete Y[x.__cacheKey],a.memory.textures--}function E(w){const x=i.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),i.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let J=0;J<x.__webglFramebuffer[Y].length;J++)n.deleteFramebuffer(x.__webglFramebuffer[Y][J]);else n.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)n.deleteFramebuffer(x.__webglFramebuffer[Y]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=w.textures;for(let Y=0,J=F.length;Y<J;Y++){const W=i.get(F[Y]);W.__webglTexture&&(n.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(F[Y])}i.remove(w)}let L=0;function V(){L=0}function z(){const w=L;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),L+=1,w}function Z(w){const x=[];return x.push(w.wrapS),x.push(w.wrapT),x.push(w.wrapR||0),x.push(w.magFilter),x.push(w.minFilter),x.push(w.anisotropy),x.push(w.internalFormat),x.push(w.format),x.push(w.type),x.push(w.generateMipmaps),x.push(w.premultiplyAlpha),x.push(w.flipY),x.push(w.unpackAlignment),x.push(w.colorSpace),x.join()}function K(w,x){const F=i.get(w);if(w.isVideoTexture&&Dt(w),w.isRenderTargetTexture===!1&&w.version>0&&F.__version!==w.version){const Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(F,w,x);return}}e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+x)}function q(w,x){const F=i.get(w);if(w.version>0&&F.__version!==w.version){X(F,w,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+x)}function Q(w,x){const F=i.get(w);if(w.version>0&&F.__version!==w.version){X(F,w,x);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+x)}function G(w,x){const F=i.get(w);if(w.version>0&&F.__version!==w.version){it(F,w,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+x)}const lt={[ou]:n.REPEAT,[_r]:n.CLAMP_TO_EDGE,[lu]:n.MIRRORED_REPEAT},mt={[kn]:n.NEAREST,[BE]:n.NEAREST_MIPMAP_NEAREST,[Wl]:n.NEAREST_MIPMAP_LINEAR,[si]:n.LINEAR,[Zh]:n.LINEAR_MIPMAP_NEAREST,[Mr]:n.LINEAR_MIPMAP_LINEAR},Rt={[GE]:n.NEVER,[jE]:n.ALWAYS,[WE]:n.LESS,[ev]:n.LEQUAL,[XE]:n.EQUAL,[YE]:n.GEQUAL,[$E]:n.GREATER,[qE]:n.NOTEQUAL};function jt(w,x){if(x.type===Ni&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===si||x.magFilter===Zh||x.magFilter===Wl||x.magFilter===Mr||x.minFilter===si||x.minFilter===Zh||x.minFilter===Wl||x.minFilter===Mr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(w,n.TEXTURE_WRAP_S,lt[x.wrapS]),n.texParameteri(w,n.TEXTURE_WRAP_T,lt[x.wrapT]),(w===n.TEXTURE_3D||w===n.TEXTURE_2D_ARRAY)&&n.texParameteri(w,n.TEXTURE_WRAP_R,lt[x.wrapR]),n.texParameteri(w,n.TEXTURE_MAG_FILTER,mt[x.magFilter]),n.texParameteri(w,n.TEXTURE_MIN_FILTER,mt[x.minFilter]),x.compareFunction&&(n.texParameteri(w,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(w,n.TEXTURE_COMPARE_FUNC,Rt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===kn||x.minFilter!==Wl&&x.minFilter!==Mr||x.type===Ni&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(w,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Me(w,x){let F=!1;w.__webglInit===void 0&&(w.__webglInit=!0,x.addEventListener("dispose",A));const Y=x.source;let J=f.get(Y);J===void 0&&(J={},f.set(Y,J));const W=Z(x);if(W!==w.__cacheKey){J[W]===void 0&&(J[W]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),J[W].usedTimes++;const yt=J[w.__cacheKey];yt!==void 0&&(J[w.__cacheKey].usedTimes--,yt.usedTimes===0&&y(x)),w.__cacheKey=W,w.__webglTexture=J[W].texture}return F}function X(w,x,F){let Y=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=n.TEXTURE_3D);const J=Me(w,x),W=x.source;e.bindTexture(Y,w.__webglTexture,n.TEXTURE0+F);const yt=i.get(W);if(W.version!==yt.__version||J===!0){e.activeTexture(n.TEXTURE0+F);const ht=re.getPrimaries(re.workingColorSpace),gt=x.colorSpace===Ls?null:re.getPrimaries(x.colorSpace),se=x.colorSpace===Ls||ht===gt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let et=v(x.image,!1,s.maxTextureSize);et=Ee(x,et);const _t=r.convert(x.format,x.colorSpace),It=r.convert(x.type);let kt=S(x.internalFormat,_t,It,x.colorSpace,x.isVideoTexture);jt(Y,x);let Mt;const ne=x.mipmaps,$t=x.isVideoTexture!==!0,Se=yt.__version===void 0||J===!0,I=W.dataReady,at=C(x,et);if(x.isDepthTexture)kt=_(x.format===qa,x.type),Se&&($t?e.texStorage2D(n.TEXTURE_2D,1,kt,et.width,et.height):e.texImage2D(n.TEXTURE_2D,0,kt,et.width,et.height,0,_t,It,null));else if(x.isDataTexture)if(ne.length>0){$t&&Se&&e.texStorage2D(n.TEXTURE_2D,at,kt,ne[0].width,ne[0].height);for(let H=0,j=ne.length;H<j;H++)Mt=ne[H],$t?I&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,Mt.width,Mt.height,_t,It,Mt.data):e.texImage2D(n.TEXTURE_2D,H,kt,Mt.width,Mt.height,0,_t,It,Mt.data);x.generateMipmaps=!1}else $t?(Se&&e.texStorage2D(n.TEXTURE_2D,at,kt,et.width,et.height),I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,et.width,et.height,_t,It,et.data)):e.texImage2D(n.TEXTURE_2D,0,kt,et.width,et.height,0,_t,It,et.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){$t&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,kt,ne[0].width,ne[0].height,et.depth);for(let H=0,j=ne.length;H<j;H++)if(Mt=ne[H],x.format!==_i)if(_t!==null)if($t){if(I)if(x.layerUpdates.size>0){const pt=N0(Mt.width,Mt.height,x.format,x.type);for(const ft of x.layerUpdates){const Ht=Mt.data.subarray(ft*pt/Mt.data.BYTES_PER_ELEMENT,(ft+1)*pt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,ft,Mt.width,Mt.height,1,_t,Ht)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,Mt.width,Mt.height,et.depth,_t,Mt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,H,kt,Mt.width,Mt.height,et.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else $t?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,Mt.width,Mt.height,et.depth,_t,It,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,H,kt,Mt.width,Mt.height,et.depth,0,_t,It,Mt.data)}else{$t&&Se&&e.texStorage2D(n.TEXTURE_2D,at,kt,ne[0].width,ne[0].height);for(let H=0,j=ne.length;H<j;H++)Mt=ne[H],x.format!==_i?_t!==null?$t?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,H,0,0,Mt.width,Mt.height,_t,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,H,kt,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):$t?I&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,Mt.width,Mt.height,_t,It,Mt.data):e.texImage2D(n.TEXTURE_2D,H,kt,Mt.width,Mt.height,0,_t,It,Mt.data)}else if(x.isDataArrayTexture)if($t){if(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,at,kt,et.width,et.height,et.depth),I)if(x.layerUpdates.size>0){const H=N0(et.width,et.height,x.format,x.type);for(const j of x.layerUpdates){const pt=et.data.subarray(j*H/et.data.BYTES_PER_ELEMENT,(j+1)*H/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,j,et.width,et.height,1,_t,It,pt)}x.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,_t,It,et.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,kt,et.width,et.height,et.depth,0,_t,It,et.data);else if(x.isData3DTexture)$t?(Se&&e.texStorage3D(n.TEXTURE_3D,at,kt,et.width,et.height,et.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,_t,It,et.data)):e.texImage3D(n.TEXTURE_3D,0,kt,et.width,et.height,et.depth,0,_t,It,et.data);else if(x.isFramebufferTexture){if(Se)if($t)e.texStorage2D(n.TEXTURE_2D,at,kt,et.width,et.height);else{let H=et.width,j=et.height;for(let pt=0;pt<at;pt++)e.texImage2D(n.TEXTURE_2D,pt,kt,H,j,0,_t,It,null),H>>=1,j>>=1}}else if(ne.length>0){if($t&&Se){const H=Pt(ne[0]);e.texStorage2D(n.TEXTURE_2D,at,kt,H.width,H.height)}for(let H=0,j=ne.length;H<j;H++)Mt=ne[H],$t?I&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,_t,It,Mt):e.texImage2D(n.TEXTURE_2D,H,kt,_t,It,Mt);x.generateMipmaps=!1}else if($t){if(Se){const H=Pt(et);e.texStorage2D(n.TEXTURE_2D,at,kt,H.width,H.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,_t,It,et)}else e.texImage2D(n.TEXTURE_2D,0,kt,_t,It,et);m(x)&&p(Y),yt.__version=W.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function it(w,x,F){if(x.image.length!==6)return;const Y=Me(w,x),J=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,w.__webglTexture,n.TEXTURE0+F);const W=i.get(J);if(J.version!==W.__version||Y===!0){e.activeTexture(n.TEXTURE0+F);const yt=re.getPrimaries(re.workingColorSpace),ht=x.colorSpace===Ls?null:re.getPrimaries(x.colorSpace),gt=x.colorSpace===Ls||yt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);const se=x.isCompressedTexture||x.image[0].isCompressedTexture,et=x.image[0]&&x.image[0].isDataTexture,_t=[];for(let j=0;j<6;j++)!se&&!et?_t[j]=v(x.image[j],!0,s.maxCubemapSize):_t[j]=et?x.image[j].image:x.image[j],_t[j]=Ee(x,_t[j]);const It=_t[0],kt=r.convert(x.format,x.colorSpace),Mt=r.convert(x.type),ne=S(x.internalFormat,kt,Mt,x.colorSpace),$t=x.isVideoTexture!==!0,Se=W.__version===void 0||Y===!0,I=J.dataReady;let at=C(x,It);jt(n.TEXTURE_CUBE_MAP,x);let H;if(se){$t&&Se&&e.texStorage2D(n.TEXTURE_CUBE_MAP,at,ne,It.width,It.height);for(let j=0;j<6;j++){H=_t[j].mipmaps;for(let pt=0;pt<H.length;pt++){const ft=H[pt];x.format!==_i?kt!==null?$t?I&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ft.width,ft.height,kt,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,ne,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):$t?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,0,0,ft.width,ft.height,kt,Mt,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt,ne,ft.width,ft.height,0,kt,Mt,ft.data)}}}else{if(H=x.mipmaps,$t&&Se){H.length>0&&at++;const j=Pt(_t[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,at,ne,j.width,j.height)}for(let j=0;j<6;j++)if(et){$t?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,_t[j].width,_t[j].height,kt,Mt,_t[j].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ne,_t[j].width,_t[j].height,0,kt,Mt,_t[j].data);for(let pt=0;pt<H.length;pt++){const Ht=H[pt].image[j].image;$t?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,Ht.width,Ht.height,kt,Mt,Ht.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,ne,Ht.width,Ht.height,0,kt,Mt,Ht.data)}}else{$t?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,0,0,kt,Mt,_t[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,0,ne,kt,Mt,_t[j]);for(let pt=0;pt<H.length;pt++){const ft=H[pt];$t?I&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,0,0,kt,Mt,ft.image[j]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+j,pt+1,ne,kt,Mt,ft.image[j])}}}m(x)&&p(n.TEXTURE_CUBE_MAP),W.__version=J.version,x.onUpdate&&x.onUpdate(x)}w.__version=x.version}function bt(w,x,F,Y,J,W){const yt=r.convert(F.format,F.colorSpace),ht=r.convert(F.type),gt=S(F.internalFormat,yt,ht,F.colorSpace),se=i.get(x),et=i.get(F);if(et.__renderTarget=x,!se.__hasExternalTextures){const _t=Math.max(1,x.width>>W),It=Math.max(1,x.height>>W);J===n.TEXTURE_3D||J===n.TEXTURE_2D_ARRAY?e.texImage3D(J,W,gt,_t,It,x.depth,0,yt,ht,null):e.texImage2D(J,W,gt,_t,It,0,yt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,w),ee(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,J,et.__webglTexture,0,te(x)):(J===n.TEXTURE_2D||J>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,J,et.__webglTexture,W),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ct(w,x,F){if(n.bindRenderbuffer(n.RENDERBUFFER,w),x.depthBuffer){const Y=x.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,W=_(x.stencilBuffer,J),yt=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=te(x);ee(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,W,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,W,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,W,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,w)}else{const Y=x.textures;for(let J=0;J<Y.length;J++){const W=Y[J],yt=r.convert(W.format,W.colorSpace),ht=r.convert(W.type),gt=S(W.internalFormat,yt,ht,W.colorSpace),se=te(x);F&&ee(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,se,gt,x.width,x.height):ee(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,se,gt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,gt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ot(w,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,w),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=i.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),K(x.depthTexture,0);const J=Y.__webglTexture,W=te(x);if(x.depthTexture.format===Oa)ee(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,J,0);else if(x.depthTexture.format===qa)ee(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0,W):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function zt(w){const x=i.get(w),F=w.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==w.depthTexture){const Y=w.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){const J=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),x.__depthDisposeCallback=J}x.__boundDepthTexture=Y}if(w.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");Ot(x.__webglFramebuffer,w)}else if(F){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=n.createRenderbuffer(),ct(x.__webglDepthbuffer[Y],w,!1);else{const J=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,W),n.framebufferRenderbuffer(n.FRAMEBUFFER,J,n.RENDERBUFFER,W)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),ct(x.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,J)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Zt(w,x,F){const Y=i.get(w);x!==void 0&&bt(Y.__webglFramebuffer,w,w.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&zt(w)}function Le(w){const x=w.texture,F=i.get(w),Y=i.get(x);w.addEventListener("dispose",R);const J=w.textures,W=w.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=x.version,a.memory.textures++),W){F.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[ht]=[];for(let gt=0;gt<x.mipmaps.length;gt++)F.__webglFramebuffer[ht][gt]=n.createFramebuffer()}else F.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let ht=0;ht<x.mipmaps.length;ht++)F.__webglFramebuffer[ht]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(yt)for(let ht=0,gt=J.length;ht<gt;ht++){const se=i.get(J[ht]);se.__webglTexture===void 0&&(se.__webglTexture=n.createTexture(),a.memory.textures++)}if(w.samples>0&&ee(w)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let ht=0;ht<J.length;ht++){const gt=J[ht];F.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[ht]);const se=r.convert(gt.format,gt.colorSpace),et=r.convert(gt.type),_t=S(gt.internalFormat,se,et,gt.colorSpace,w.isXRRenderTarget===!0),It=te(w);n.renderbufferStorageMultisample(n.RENDERBUFFER,It,_t,w.width,w.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,F.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),w.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),ct(F.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(W){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),jt(n.TEXTURE_CUBE_MAP,x);for(let ht=0;ht<6;ht++)if(x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)bt(F.__webglFramebuffer[ht][gt],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,gt);else bt(F.__webglFramebuffer[ht],w,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);m(x)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ht=0,gt=J.length;ht<gt;ht++){const se=J[ht],et=i.get(se);e.bindTexture(n.TEXTURE_2D,et.__webglTexture),jt(n.TEXTURE_2D,se),bt(F.__webglFramebuffer,w,se,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),m(se)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ht=w.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,Y.__webglTexture),jt(ht,x),x.mipmaps&&x.mipmaps.length>0)for(let gt=0;gt<x.mipmaps.length;gt++)bt(F.__webglFramebuffer[gt],w,x,n.COLOR_ATTACHMENT0,ht,gt);else bt(F.__webglFramebuffer,w,x,n.COLOR_ATTACHMENT0,ht,0);m(x)&&p(ht),e.unbindTexture()}w.depthBuffer&&zt(w)}function ie(w){const x=w.textures;for(let F=0,Y=x.length;F<Y;F++){const J=x[F];if(m(J)){const W=M(w),yt=i.get(J).__webglTexture;e.bindTexture(W,yt),p(W),e.unbindTexture()}}}const ze=[],N=[];function jn(w){if(w.samples>0){if(ee(w)===!1){const x=w.textures,F=w.width,Y=w.height;let J=n.COLOR_BUFFER_BIT;const W=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(w),ht=x.length>1;if(ht)for(let gt=0;gt<x.length;gt++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let gt=0;gt<x.length;gt++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(J|=n.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(J|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[gt]);const se=i.get(x[gt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,F,Y,0,0,F,Y,J,n.NEAREST),l===!0&&(ze.length=0,N.length=0,ze.push(n.COLOR_ATTACHMENT0+gt),w.depthBuffer&&w.resolveDepthBuffer===!1&&(ze.push(W),N.push(W),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,N)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ze))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let gt=0;gt<x.length;gt++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.RENDERBUFFER,yt.__webglColorRenderbuffer[gt]);const se=i.get(x[gt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+gt,n.TEXTURE_2D,se,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const x=w.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function te(w){return Math.min(s.maxSamples,w.samples)}function ee(w){const x=i.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Dt(w){const x=a.render.frame;h.get(w)!==x&&(h.set(w,x),w.update())}function Ee(w,x){const F=w.colorSpace,Y=w.format,J=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||F!==ao&&F!==Ls&&(re.getTransfer(F)===pe?(Y!==_i||J!==us)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function Pt(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=V,this.setTexture2D=K,this.setTexture2DArray=q,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Zt,this.setupRenderTarget=Le,this.updateRenderTargetMipmap=ie,this.updateMultisampleRenderTarget=jn,this.setupDepthRenderbuffer=zt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ee}function Q2(n,t){function e(i,s=Ls){let r;const a=re.getTransfer(s);if(i===us)return n.UNSIGNED_BYTE;if(i===Ud)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Od)return n.UNSIGNED_SHORT_5_5_5_1;if(i===qg)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Xg)return n.BYTE;if(i===$g)return n.SHORT;if(i===Qo)return n.UNSIGNED_SHORT;if(i===Id)return n.INT;if(i===Ur)return n.UNSIGNED_INT;if(i===Ni)return n.FLOAT;if(i===Ol)return n.HALF_FLOAT;if(i===Yg)return n.ALPHA;if(i===jg)return n.RGB;if(i===_i)return n.RGBA;if(i===Zg)return n.LUMINANCE;if(i===Kg)return n.LUMINANCE_ALPHA;if(i===Oa)return n.DEPTH_COMPONENT;if(i===qa)return n.DEPTH_STENCIL;if(i===Nd)return n.RED;if(i===Fd)return n.RED_INTEGER;if(i===Jg)return n.RG;if(i===kd)return n.RG_INTEGER;if(i===Bd)return n.RGBA_INTEGER;if(i===Oc||i===Nc||i===Fc||i===kc)if(a===pe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Oc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===kc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Oc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===kc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===cu||i===hu||i===fu||i===uu)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===cu)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hu)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===fu)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uu)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===du||i===pu||i===mu)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===du||i===pu)return a===pe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===gu||i===vu||i===_u||i===Mu||i===Su||i===xu||i===Eu||i===bu||i===yu||i===Tu||i===wu||i===Au||i===Ru||i===Cu)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===gu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===vu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===_u)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Su)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===xu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Tu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===wu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Au)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ru)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Cu)return a===pe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Bc||i===Pu||i===Lu)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Bc)return a===pe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Pu)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Lu)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Qg||i===Du||i===Iu||i===Uu)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Bc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Du)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Iu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Uu)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===$a?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}class tA extends ni{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class Is extends Xe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const eA={type:"move"};class Tf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Is,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Is,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Is,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(eA)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Is;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const nA=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iA=`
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

}`;class sA{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new yn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new ds({vertexShader:nA,fragmentShader:iA,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ge(new Cr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class rA extends oo{constructor(t,e){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null;const v=new sA,m=e.getContextAttributes();let p=null,M=null;const S=[],_=[],C=new Vt;let A=null;const R=new ni;R.viewport=new ke;const P=new ni;P.viewport=new ke;const y=[R,P],E=new tA;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let it=S[X];return it===void 0&&(it=new Tf,S[X]=it),it.getTargetRaySpace()},this.getControllerGrip=function(X){let it=S[X];return it===void 0&&(it=new Tf,S[X]=it),it.getGripSpace()},this.getHand=function(X){let it=S[X];return it===void 0&&(it=new Tf,S[X]=it),it.getHandSpace()};function z(X){const it=_.indexOf(X.inputSource);if(it===-1)return;const bt=S[it];bt!==void 0&&(bt.update(X.inputSource,X.frame,c||a),bt.dispatchEvent({type:X.type,data:X.inputSource}))}function Z(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",Z),s.removeEventListener("inputsourceschange",K);for(let X=0;X<S.length;X++){const it=_[X];it!==null&&(_[X]=null,S[X].disconnect(it))}L=null,V=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,M=null,Me.stop(),i.isPresenting=!1,t.setPixelRatio(A),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",Z),s.addEventListener("inputsourceschange",K),m.xrCompatible!==!0&&await e.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){const it={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),M=new Or(d.framebufferWidth,d.framebufferHeight,{format:_i,type:us,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let it=null,bt=null,ct=null;m.depth&&(ct=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=m.stencil?qa:Oa,bt=m.stencil?$a:Ur);const Ot={colorFormat:e.RGBA8,depthFormat:ct,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(Ot),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),M=new Or(f.textureWidth,f.textureHeight,{format:_i,type:us,depthTexture:new dv(f.textureWidth,f.textureHeight,bt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Me.setContext(s),Me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function K(X){for(let it=0;it<X.removed.length;it++){const bt=X.removed[it],ct=_.indexOf(bt);ct>=0&&(_[ct]=null,S[ct].disconnect(bt))}for(let it=0;it<X.added.length;it++){const bt=X.added[it];let ct=_.indexOf(bt);if(ct===-1){for(let zt=0;zt<S.length;zt++)if(zt>=_.length){_.push(bt),ct=zt;break}else if(_[zt]===null){_[zt]=bt,ct=zt;break}if(ct===-1)break}const Ot=S[ct];Ot&&Ot.connect(bt)}}const q=new D,Q=new D;function G(X,it,bt){q.setFromMatrixPosition(it.matrixWorld),Q.setFromMatrixPosition(bt.matrixWorld);const ct=q.distanceTo(Q),Ot=it.projectionMatrix.elements,zt=bt.projectionMatrix.elements,Zt=Ot[14]/(Ot[10]-1),Le=Ot[14]/(Ot[10]+1),ie=(Ot[9]+1)/Ot[5],ze=(Ot[9]-1)/Ot[5],N=(Ot[8]-1)/Ot[0],jn=(zt[8]+1)/zt[0],te=Zt*N,ee=Zt*jn,Dt=ct/(-N+jn),Ee=Dt*-N;if(it.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ee),X.translateZ(Dt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Ot[10]===-1)X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const Pt=Zt+Dt,w=Le+Dt,x=te-Ee,F=ee+(ct-Ee),Y=ie*Le/w*Pt,J=ze*Le/w*Pt;X.projectionMatrix.makePerspective(x,F,Y,J,Pt,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function lt(X,it){it===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(it.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let it=X.near,bt=X.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(bt=v.depthFar)),E.near=P.near=R.near=it,E.far=P.far=R.far=bt,(L!==E.near||V!==E.far)&&(s.updateRenderState({depthNear:E.near,depthFar:E.far}),L=E.near,V=E.far),R.layers.mask=X.layers.mask|2,P.layers.mask=X.layers.mask|4,E.layers.mask=R.layers.mask|P.layers.mask;const ct=X.parent,Ot=E.cameras;lt(E,ct);for(let zt=0;zt<Ot.length;zt++)lt(Ot[zt],ct);Ot.length===2?G(E,R,P):E.projectionMatrix.copy(R.projectionMatrix),mt(X,E,ct)};function mt(X,it,bt){bt===null?X.matrix.copy(it.matrixWorld):(X.matrix.copy(bt.matrixWorld),X.matrix.invert(),X.matrix.multiply(it.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(it.projectionMatrix),X.projectionMatrixInverse.copy(it.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Nu*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return E},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(E)};let Rt=null;function jt(X,it){if(h=it.getViewerPose(c||a),g=it,h!==null){const bt=h.views;d!==null&&(t.setRenderTargetFramebuffer(M,d.framebuffer),t.setRenderTarget(M));let ct=!1;bt.length!==E.cameras.length&&(E.cameras.length=0,ct=!0);for(let zt=0;zt<bt.length;zt++){const Zt=bt[zt];let Le=null;if(d!==null)Le=d.getViewport(Zt);else{const ze=u.getViewSubImage(f,Zt);Le=ze.viewport,zt===0&&(t.setRenderTargetTextures(M,ze.colorTexture,f.ignoreDepthValues?void 0:ze.depthStencilTexture),t.setRenderTarget(M))}let ie=y[zt];ie===void 0&&(ie=new ni,ie.layers.enable(zt),ie.viewport=new ke,y[zt]=ie),ie.matrix.fromArray(Zt.transform.matrix),ie.matrix.decompose(ie.position,ie.quaternion,ie.scale),ie.projectionMatrix.fromArray(Zt.projectionMatrix),ie.projectionMatrixInverse.copy(ie.projectionMatrix).invert(),ie.viewport.set(Le.x,Le.y,Le.width,Le.height),zt===0&&(E.matrix.copy(ie.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale)),ct===!0&&E.cameras.push(ie)}const Ot=s.enabledFeatures;if(Ot&&Ot.includes("depth-sensing")){const zt=u.getDepthInformation(bt[0]);zt&&zt.isValid&&zt.texture&&v.init(t,zt,s.renderState)}}for(let bt=0;bt<S.length;bt++){const ct=_[bt],Ot=S[bt];ct!==null&&Ot!==void 0&&Ot.update(ct,it,c||a)}Rt&&Rt(X,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const Me=new fv;Me.setAnimationLoop(jt),this.setAnimationLoop=function(X){Rt=X},this.dispose=function(){}}}const or=new Bi,aA=new oe;function oA(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,lv(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,M,S,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,M,S):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Fn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Fn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const M=t.get(p),S=M.envMap,_=M.envMapRotation;S&&(m.envMap.value=S,or.copy(_),or.x*=-1,or.y*=-1,or.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(or.y*=-1,or.z*=-1),m.envMapRotation.value.setFromMatrix4(aA.makeRotationFromEuler(or)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,M,S){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*M,m.scale.value=S*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,M){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const M=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function lA(n,t,e,i){let s={},r={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,S){const _=S.program;i.uniformBlockBinding(M,_)}function c(M,S){let _=s[M.id];_===void 0&&(g(M),_=h(M),s[M.id]=_,M.addEventListener("dispose",m));const C=S.program;i.updateUBOMapping(M,C);const A=t.render.frame;r[M.id]!==A&&(f(M),r[M.id]=A)}function h(M){const S=u();M.__bindingPointIndex=S;const _=n.createBuffer(),C=M.__size,A=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,_),n.bufferData(n.UNIFORM_BUFFER,C,A),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,_),_}function u(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(M){const S=s[M.id],_=M.uniforms,C=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let A=0,R=_.length;A<R;A++){const P=Array.isArray(_[A])?_[A]:[_[A]];for(let y=0,E=P.length;y<E;y++){const L=P[y];if(d(L,A,y,C)===!0){const V=L.__offset,z=Array.isArray(L.value)?L.value:[L.value];let Z=0;for(let K=0;K<z.length;K++){const q=z[K],Q=v(q);typeof q=="number"||typeof q=="boolean"?(L.__data[0]=q,n.bufferSubData(n.UNIFORM_BUFFER,V+Z,L.__data)):q.isMatrix3?(L.__data[0]=q.elements[0],L.__data[1]=q.elements[1],L.__data[2]=q.elements[2],L.__data[3]=0,L.__data[4]=q.elements[3],L.__data[5]=q.elements[4],L.__data[6]=q.elements[5],L.__data[7]=0,L.__data[8]=q.elements[6],L.__data[9]=q.elements[7],L.__data[10]=q.elements[8],L.__data[11]=0):(q.toArray(L.__data,Z),Z+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,V,L.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function d(M,S,_,C){const A=M.value,R=S+"_"+_;if(C[R]===void 0)return typeof A=="number"||typeof A=="boolean"?C[R]=A:C[R]=A.clone(),!0;{const P=C[R];if(typeof A=="number"||typeof A=="boolean"){if(P!==A)return C[R]=A,!0}else if(P.equals(A)===!1)return P.copy(A),!0}return!1}function g(M){const S=M.uniforms;let _=0;const C=16;for(let R=0,P=S.length;R<P;R++){const y=Array.isArray(S[R])?S[R]:[S[R]];for(let E=0,L=y.length;E<L;E++){const V=y[E],z=Array.isArray(V.value)?V.value:[V.value];for(let Z=0,K=z.length;Z<K;Z++){const q=z[Z],Q=v(q),G=_%C,lt=G%Q.boundary,mt=G+lt;_+=lt,mt!==0&&C-mt<Q.storage&&(_+=C-mt),V.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),V.__offset=_,_+=Q.storage}}}const A=_%C;return A>0&&(_+=C-A),M.__size=_,M.__cache={},this}function v(M){const S={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(S.boundary=4,S.storage=4):M.isVector2?(S.boundary=8,S.storage=8):M.isVector3||M.isColor?(S.boundary=16,S.storage=12):M.isVector4?(S.boundary=16,S.storage=16):M.isMatrix3?(S.boundary=48,S.storage=48):M.isMatrix4?(S.boundary=64,S.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),S}function m(M){const S=M.target;S.removeEventListener("dispose",m);const _=a.indexOf(S.__bindingPointIndex);a.splice(_,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const M in s)n.deleteBuffer(s[M]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}class cA{constructor(t={}){const{canvas:e=KE(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=i.getContextAttributes().alpha}else d=a;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const M=[],S=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Dn,this.toneMapping=Bs,this.toneMappingExposure=1;const _=this;let C=!1,A=0,R=0,P=null,y=-1,E=null;const L=new ke,V=new ke;let z=null;const Z=new Nt(0);let K=0,q=e.width,Q=e.height,G=1,lt=null,mt=null;const Rt=new ke(0,0,q,Q),jt=new ke(0,0,q,Q);let Me=!1;const X=new Vd;let it=!1,bt=!1;const ct=new oe,Ot=new oe,zt=new D,Zt=new ke,Le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let ie=!1;function ze(){return P===null?G:1}let N=i;function jn(b,U){return e.getContext(b,U)}try{const b={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Dd}`),e.addEventListener("webglcontextlost",j,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",ft,!1),N===null){const U="webgl2";if(N=jn(U,b),N===null)throw jn(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(b){throw console.error("THREE.WebGLRenderer: "+b.message),b}let te,ee,Dt,Ee,Pt,w,x,F,Y,J,W,yt,ht,gt,se,et,_t,It,kt,Mt,ne,$t,Se,I;function at(){te=new pw(N),te.init(),$t=new Q2(N,te),ee=new lw(N,te,t,$t),Dt=new Z2(N,te),ee.reverseDepthBuffer&&f&&Dt.buffers.depth.setReversed(!0),Ee=new vw(N),Pt=new O2,w=new J2(N,te,Dt,Pt,ee,$t,Ee),x=new hw(_),F=new dw(_),Y=new yb(N),Se=new aw(N,Y),J=new mw(N,Y,Ee,Se),W=new Mw(N,J,Y,Ee),kt=new _w(N,ee,w),et=new cw(Pt),yt=new U2(_,x,F,te,ee,Se,et),ht=new oA(_,Pt),gt=new F2,se=new G2(te),It=new rw(_,x,F,Dt,W,d,l),_t=new Y2(_,W,ee),I=new lA(N,Ee,ee,Dt),Mt=new ow(N,te,Ee),ne=new gw(N,te,Ee),Ee.programs=yt.programs,_.capabilities=ee,_.extensions=te,_.properties=Pt,_.renderLists=gt,_.shadowMap=_t,_.state=Dt,_.info=Ee}at();const H=new rA(_,N);this.xr=H,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const b=te.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=te.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(b){b!==void 0&&(G=b,this.setSize(q,Q,!1))},this.getSize=function(b){return b.set(q,Q)},this.setSize=function(b,U,k=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=b,Q=U,e.width=Math.floor(b*G),e.height=Math.floor(U*G),k===!0&&(e.style.width=b+"px",e.style.height=U+"px"),this.setViewport(0,0,b,U)},this.getDrawingBufferSize=function(b){return b.set(q*G,Q*G).floor()},this.setDrawingBufferSize=function(b,U,k){q=b,Q=U,G=k,e.width=Math.floor(b*k),e.height=Math.floor(U*k),this.setViewport(0,0,b,U)},this.getCurrentViewport=function(b){return b.copy(L)},this.getViewport=function(b){return b.copy(Rt)},this.setViewport=function(b,U,k,B){b.isVector4?Rt.set(b.x,b.y,b.z,b.w):Rt.set(b,U,k,B),Dt.viewport(L.copy(Rt).multiplyScalar(G).round())},this.getScissor=function(b){return b.copy(jt)},this.setScissor=function(b,U,k,B){b.isVector4?jt.set(b.x,b.y,b.z,b.w):jt.set(b,U,k,B),Dt.scissor(V.copy(jt).multiplyScalar(G).round())},this.getScissorTest=function(){return Me},this.setScissorTest=function(b){Dt.setScissorTest(Me=b)},this.setOpaqueSort=function(b){lt=b},this.setTransparentSort=function(b){mt=b},this.getClearColor=function(b){return b.copy(It.getClearColor())},this.setClearColor=function(){It.setClearColor.apply(It,arguments)},this.getClearAlpha=function(){return It.getClearAlpha()},this.setClearAlpha=function(){It.setClearAlpha.apply(It,arguments)},this.clear=function(b=!0,U=!0,k=!0){let B=0;if(b){let O=!1;if(P!==null){const nt=P.texture.format;O=nt===Bd||nt===kd||nt===Fd}if(O){const nt=P.texture.type,ut=nt===us||nt===Ur||nt===Qo||nt===$a||nt===Ud||nt===Od,St=It.getClearColor(),xt=It.getClearAlpha(),Bt=St.r,Gt=St.g,Et=St.b;ut?(g[0]=Bt,g[1]=Gt,g[2]=Et,g[3]=xt,N.clearBufferuiv(N.COLOR,0,g)):(v[0]=Bt,v[1]=Gt,v[2]=Et,v[3]=xt,N.clearBufferiv(N.COLOR,0,v))}else B|=N.COLOR_BUFFER_BIT}U&&(B|=N.DEPTH_BUFFER_BIT),k&&(B|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",j,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",ft,!1),gt.dispose(),se.dispose(),Pt.dispose(),x.dispose(),F.dispose(),W.dispose(),Se.dispose(),I.dispose(),yt.dispose(),H.dispose(),H.removeEventListener("sessionstart",lp),H.removeEventListener("sessionend",cp),er.stop()};function j(b){b.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const b=Ee.autoReset,U=_t.enabled,k=_t.autoUpdate,B=_t.needsUpdate,O=_t.type;at(),Ee.autoReset=b,_t.enabled=U,_t.autoUpdate=k,_t.needsUpdate=B,_t.type=O}function ft(b){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function Ht(b){const U=b.target;U.removeEventListener("dispose",Ht),Ue(U)}function Ue(b){cn(b),Pt.remove(b)}function cn(b){const U=Pt.get(b).programs;U!==void 0&&(U.forEach(function(k){yt.releaseProgram(k)}),b.isShaderMaterial&&yt.releaseShaderCache(b))}this.renderBufferDirect=function(b,U,k,B,O,nt){U===null&&(U=Le);const ut=O.isMesh&&O.matrixWorld.determinant()<0,St=a_(b,U,k,B,O);Dt.setMaterial(B,ut);let xt=k.index,Bt=1;if(B.wireframe===!0){if(xt=J.getWireframeAttribute(k),xt===void 0)return;Bt=2}const Gt=k.drawRange,Et=k.attributes.position;let ae=Gt.start*Bt,xe=(Gt.start+Gt.count)*Bt;nt!==null&&(ae=Math.max(ae,nt.start*Bt),xe=Math.min(xe,(nt.start+nt.count)*Bt)),xt!==null?(ae=Math.max(ae,0),xe=Math.min(xe,xt.count)):Et!=null&&(ae=Math.max(ae,0),xe=Math.min(xe,Et.count));const be=xe-ae;if(be<0||be===1/0)return;Se.setup(O,B,St,k,xt);let Ln,fe=Mt;if(xt!==null&&(Ln=Y.get(xt),fe=ne,fe.setIndex(Ln)),O.isMesh)B.wireframe===!0?(Dt.setLineWidth(B.wireframeLinewidth*ze()),fe.setMode(N.LINES)):fe.setMode(N.TRIANGLES);else if(O.isLine){let Tt=B.linewidth;Tt===void 0&&(Tt=1),Dt.setLineWidth(Tt*ze()),O.isLineSegments?fe.setMode(N.LINES):O.isLineLoop?fe.setMode(N.LINE_LOOP):fe.setMode(N.LINE_STRIP)}else O.isPoints?fe.setMode(N.POINTS):O.isSprite&&fe.setMode(N.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)fe.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(te.get("WEBGL_multi_draw"))fe.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Tt=O._multiDrawStarts,Gi=O._multiDrawCounts,ue=O._multiDrawCount,li=xt?Y.get(xt).bytesPerElement:1,qr=Pt.get(B).currentProgram.getUniforms();for(let Vn=0;Vn<ue;Vn++)qr.setValue(N,"_gl_DrawID",Vn),fe.render(Tt[Vn]/li,Gi[Vn])}else if(O.isInstancedMesh)fe.renderInstances(ae,be,O.count);else if(k.isInstancedBufferGeometry){const Tt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,Gi=Math.min(k.instanceCount,Tt);fe.renderInstances(ae,be,Gi)}else fe.render(ae,be)};function de(b,U,k){b.transparent===!0&&b.side===Pi&&b.forceSinglePass===!1?(b.side=Fn,b.needsUpdate=!0,zl(b,U,k),b.side=Xs,b.needsUpdate=!0,zl(b,U,k),b.side=Pi):zl(b,U,k)}this.compile=function(b,U,k=null){k===null&&(k=b),p=se.get(k),p.init(U),S.push(p),k.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),b!==k&&b.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();const B=new Set;return b.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const nt=O.material;if(nt)if(Array.isArray(nt))for(let ut=0;ut<nt.length;ut++){const St=nt[ut];de(St,k,O),B.add(St)}else de(nt,k,O),B.add(nt)}),S.pop(),p=null,B},this.compileAsync=function(b,U,k=null){const B=this.compile(b,U,k);return new Promise(O=>{function nt(){if(B.forEach(function(ut){Pt.get(ut).currentProgram.isReady()&&B.delete(ut)}),B.size===0){O(b);return}setTimeout(nt,10)}te.get("KHR_parallel_shader_compile")!==null?nt():setTimeout(nt,10)})};let oi=null;function Hi(b){oi&&oi(b)}function lp(){er.stop()}function cp(){er.start()}const er=new fv;er.setAnimationLoop(Hi),typeof self<"u"&&er.setContext(self),this.setAnimationLoop=function(b){oi=b,H.setAnimationLoop(b),b===null?er.stop():er.start()},H.addEventListener("sessionstart",lp),H.addEventListener("sessionend",cp),this.render=function(b,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(U),U=H.getCamera()),b.isScene===!0&&b.onBeforeRender(_,b,U,P),p=se.get(b,S.length),p.init(U),S.push(p),Ot.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),X.setFromProjectionMatrix(Ot),bt=this.localClippingEnabled,it=et.init(this.clippingPlanes,bt),m=gt.get(b,M.length),m.init(),M.push(m),H.enabled===!0&&H.isPresenting===!0){const nt=_.xr.getDepthSensingMesh();nt!==null&&Gh(nt,U,-1/0,_.sortObjects)}Gh(b,U,0,_.sortObjects),m.finish(),_.sortObjects===!0&&m.sort(lt,mt),ie=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,ie&&It.addToRenderList(m,b),this.info.render.frame++,it===!0&&et.beginShadows();const k=p.state.shadowsArray;_t.render(k,b,U),it===!0&&et.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=m.opaque,O=m.transmissive;if(p.setupLights(),U.isArrayCamera){const nt=U.cameras;if(O.length>0)for(let ut=0,St=nt.length;ut<St;ut++){const xt=nt[ut];fp(B,O,b,xt)}ie&&It.render(b);for(let ut=0,St=nt.length;ut<St;ut++){const xt=nt[ut];hp(m,b,xt,xt.viewport)}}else O.length>0&&fp(B,O,b,U),ie&&It.render(b),hp(m,b,U);P!==null&&(w.updateMultisampleRenderTarget(P),w.updateRenderTargetMipmap(P)),b.isScene===!0&&b.onAfterRender(_,b,U),Se.resetDefaultState(),y=-1,E=null,S.pop(),S.length>0?(p=S[S.length-1],it===!0&&et.setGlobalState(_.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?m=M[M.length-1]:m=null};function Gh(b,U,k,B){if(b.visible===!1)return;if(b.layers.test(U.layers)){if(b.isGroup)k=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(U);else if(b.isLight)p.pushLight(b),b.castShadow&&p.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||X.intersectsSprite(b)){B&&Zt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Ot);const ut=W.update(b),St=b.material;St.visible&&m.push(b,ut,St,k,Zt.z,null)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||X.intersectsObject(b))){const ut=W.update(b),St=b.material;if(B&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Zt.copy(b.boundingSphere.center)):(ut.boundingSphere===null&&ut.computeBoundingSphere(),Zt.copy(ut.boundingSphere.center)),Zt.applyMatrix4(b.matrixWorld).applyMatrix4(Ot)),Array.isArray(St)){const xt=ut.groups;for(let Bt=0,Gt=xt.length;Bt<Gt;Bt++){const Et=xt[Bt],ae=St[Et.materialIndex];ae&&ae.visible&&m.push(b,ut,ae,k,Zt.z,Et)}}else St.visible&&m.push(b,ut,St,k,Zt.z,null)}}const nt=b.children;for(let ut=0,St=nt.length;ut<St;ut++)Gh(nt[ut],U,k,B)}function hp(b,U,k,B){const O=b.opaque,nt=b.transmissive,ut=b.transparent;p.setupLightsView(k),it===!0&&et.setGlobalState(_.clippingPlanes,k),B&&Dt.viewport(L.copy(B)),O.length>0&&Bl(O,U,k),nt.length>0&&Bl(nt,U,k),ut.length>0&&Bl(ut,U,k),Dt.buffers.depth.setTest(!0),Dt.buffers.depth.setMask(!0),Dt.buffers.color.setMask(!0),Dt.setPolygonOffset(!1)}function fp(b,U,k,B){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new Or(1,1,{generateMipmaps:!0,type:te.has("EXT_color_buffer_half_float")||te.has("EXT_color_buffer_float")?Ol:us,minFilter:Mr,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:re.workingColorSpace}));const nt=p.state.transmissionRenderTarget[B.id],ut=B.viewport||L;nt.setSize(ut.z,ut.w);const St=_.getRenderTarget();_.setRenderTarget(nt),_.getClearColor(Z),K=_.getClearAlpha(),K<1&&_.setClearColor(16777215,.5),_.clear(),ie&&It.render(k);const xt=_.toneMapping;_.toneMapping=Bs;const Bt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),it===!0&&et.setGlobalState(_.clippingPlanes,B),Bl(b,k,B),w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt),te.has("WEBGL_multisampled_render_to_texture")===!1){let Gt=!1;for(let Et=0,ae=U.length;Et<ae;Et++){const xe=U[Et],be=xe.object,Ln=xe.geometry,fe=xe.material,Tt=xe.group;if(fe.side===Pi&&be.layers.test(B.layers)){const Gi=fe.side;fe.side=Fn,fe.needsUpdate=!0,up(be,k,B,Ln,fe,Tt),fe.side=Gi,fe.needsUpdate=!0,Gt=!0}}Gt===!0&&(w.updateMultisampleRenderTarget(nt),w.updateRenderTargetMipmap(nt))}_.setRenderTarget(St),_.setClearColor(Z,K),Bt!==void 0&&(B.viewport=Bt),_.toneMapping=xt}function Bl(b,U,k){const B=U.isScene===!0?U.overrideMaterial:null;for(let O=0,nt=b.length;O<nt;O++){const ut=b[O],St=ut.object,xt=ut.geometry,Bt=B===null?ut.material:B,Gt=ut.group;St.layers.test(k.layers)&&up(St,U,k,xt,Bt,Gt)}}function up(b,U,k,B,O,nt){b.onBeforeRender(_,U,k,B,O,nt),b.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),O.onBeforeRender(_,U,k,B,b,nt),O.transparent===!0&&O.side===Pi&&O.forceSinglePass===!1?(O.side=Fn,O.needsUpdate=!0,_.renderBufferDirect(k,U,B,O,b,nt),O.side=Xs,O.needsUpdate=!0,_.renderBufferDirect(k,U,B,O,b,nt),O.side=Pi):_.renderBufferDirect(k,U,B,O,b,nt),b.onAfterRender(_,U,k,B,O,nt)}function zl(b,U,k){U.isScene!==!0&&(U=Le);const B=Pt.get(b),O=p.state.lights,nt=p.state.shadowsArray,ut=O.state.version,St=yt.getParameters(b,O.state,nt,U,k),xt=yt.getProgramCacheKey(St);let Bt=B.programs;B.environment=b.isMeshStandardMaterial?U.environment:null,B.fog=U.fog,B.envMap=(b.isMeshStandardMaterial?F:x).get(b.envMap||B.environment),B.envMapRotation=B.environment!==null&&b.envMap===null?U.environmentRotation:b.envMapRotation,Bt===void 0&&(b.addEventListener("dispose",Ht),Bt=new Map,B.programs=Bt);let Gt=Bt.get(xt);if(Gt!==void 0){if(B.currentProgram===Gt&&B.lightsStateVersion===ut)return pp(b,St),Gt}else St.uniforms=yt.getUniforms(b),b.onBeforeCompile(St,_),Gt=yt.acquireProgram(St,xt),Bt.set(xt,Gt),B.uniforms=St.uniforms;const Et=B.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Et.clippingPlanes=et.uniform),pp(b,St),B.needsLights=l_(b),B.lightsStateVersion=ut,B.needsLights&&(Et.ambientLightColor.value=O.state.ambient,Et.lightProbe.value=O.state.probe,Et.directionalLights.value=O.state.directional,Et.directionalLightShadows.value=O.state.directionalShadow,Et.spotLights.value=O.state.spot,Et.spotLightShadows.value=O.state.spotShadow,Et.rectAreaLights.value=O.state.rectArea,Et.ltc_1.value=O.state.rectAreaLTC1,Et.ltc_2.value=O.state.rectAreaLTC2,Et.pointLights.value=O.state.point,Et.pointLightShadows.value=O.state.pointShadow,Et.hemisphereLights.value=O.state.hemi,Et.directionalShadowMap.value=O.state.directionalShadowMap,Et.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Et.spotShadowMap.value=O.state.spotShadowMap,Et.spotLightMatrix.value=O.state.spotLightMatrix,Et.spotLightMap.value=O.state.spotLightMap,Et.pointShadowMap.value=O.state.pointShadowMap,Et.pointShadowMatrix.value=O.state.pointShadowMatrix),B.currentProgram=Gt,B.uniformsList=null,Gt}function dp(b){if(b.uniformsList===null){const U=b.currentProgram.getUniforms();b.uniformsList=Vc.seqWithValue(U.seq,b.uniforms)}return b.uniformsList}function pp(b,U){const k=Pt.get(b);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function a_(b,U,k,B,O){U.isScene!==!0&&(U=Le),w.resetTextureUnits();const nt=U.fog,ut=B.isMeshStandardMaterial?U.environment:null,St=P===null?_.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:ao,xt=(B.isMeshStandardMaterial?F:x).get(B.envMap||ut),Bt=B.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Gt=!!k.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!k.morphAttributes.position,ae=!!k.morphAttributes.normal,xe=!!k.morphAttributes.color;let be=Bs;B.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(be=_.toneMapping);const Ln=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,fe=Ln!==void 0?Ln.length:0,Tt=Pt.get(B),Gi=p.state.lights;if(it===!0&&(bt===!0||b!==E)){const Zn=b===E&&B.id===y;et.setState(B,b,Zn)}let ue=!1;B.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==Gi.state.version||Tt.outputColorSpace!==St||O.isBatchedMesh&&Tt.batching===!1||!O.isBatchedMesh&&Tt.batching===!0||O.isBatchedMesh&&Tt.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Tt.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Tt.instancing===!1||!O.isInstancedMesh&&Tt.instancing===!0||O.isSkinnedMesh&&Tt.skinning===!1||!O.isSkinnedMesh&&Tt.skinning===!0||O.isInstancedMesh&&Tt.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Tt.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Tt.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Tt.instancingMorph===!1&&O.morphTexture!==null||Tt.envMap!==xt||B.fog===!0&&Tt.fog!==nt||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==et.numPlanes||Tt.numIntersection!==et.numIntersection)||Tt.vertexAlphas!==Bt||Tt.vertexTangents!==Gt||Tt.morphTargets!==Et||Tt.morphNormals!==ae||Tt.morphColors!==xe||Tt.toneMapping!==be||Tt.morphTargetsCount!==fe)&&(ue=!0):(ue=!0,Tt.__version=B.version);let li=Tt.currentProgram;ue===!0&&(li=zl(B,U,O));let qr=!1,Vn=!1,po=!1;const ye=li.getUniforms(),yi=Tt.uniforms;if(Dt.useProgram(li.program)&&(qr=!0,Vn=!0,po=!0),B.id!==y&&(y=B.id,Vn=!0),qr||E!==b){Dt.buffers.depth.getReversed()?(ct.copy(b.projectionMatrix),QE(ct),tb(ct),ye.setValue(N,"projectionMatrix",ct)):ye.setValue(N,"projectionMatrix",b.projectionMatrix),ye.setValue(N,"viewMatrix",b.matrixWorldInverse);const gs=ye.map.cameraPosition;gs!==void 0&&gs.setValue(N,zt.setFromMatrixPosition(b.matrixWorld)),ee.logarithmicDepthBuffer&&ye.setValue(N,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ye.setValue(N,"isOrthographic",b.isOrthographicCamera===!0),E!==b&&(E=b,Vn=!0,po=!0)}if(O.isSkinnedMesh){ye.setOptional(N,O,"bindMatrix"),ye.setOptional(N,O,"bindMatrixInverse");const Zn=O.skeleton;Zn&&(Zn.boneTexture===null&&Zn.computeBoneTexture(),ye.setValue(N,"boneTexture",Zn.boneTexture,w))}O.isBatchedMesh&&(ye.setOptional(N,O,"batchingTexture"),ye.setValue(N,"batchingTexture",O._matricesTexture,w),ye.setOptional(N,O,"batchingIdTexture"),ye.setValue(N,"batchingIdTexture",O._indirectTexture,w),ye.setOptional(N,O,"batchingColorTexture"),O._colorsTexture!==null&&ye.setValue(N,"batchingColorTexture",O._colorsTexture,w));const mo=k.morphAttributes;if((mo.position!==void 0||mo.normal!==void 0||mo.color!==void 0)&&kt.update(O,k,li),(Vn||Tt.receiveShadow!==O.receiveShadow)&&(Tt.receiveShadow=O.receiveShadow,ye.setValue(N,"receiveShadow",O.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(yi.envMap.value=xt,yi.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&U.environment!==null&&(yi.envMapIntensity.value=U.environmentIntensity),Vn&&(ye.setValue(N,"toneMappingExposure",_.toneMappingExposure),Tt.needsLights&&o_(yi,po),nt&&B.fog===!0&&ht.refreshFogUniforms(yi,nt),ht.refreshMaterialUniforms(yi,B,G,Q,p.state.transmissionRenderTarget[b.id]),Vc.upload(N,dp(Tt),yi,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Vc.upload(N,dp(Tt),yi,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ye.setValue(N,"center",O.center),ye.setValue(N,"modelViewMatrix",O.modelViewMatrix),ye.setValue(N,"normalMatrix",O.normalMatrix),ye.setValue(N,"modelMatrix",O.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Zn=B.uniformsGroups;for(let gs=0,vs=Zn.length;gs<vs;gs++){const mp=Zn[gs];I.update(mp,li),I.bind(mp,li)}}return li}function o_(b,U){b.ambientLightColor.needsUpdate=U,b.lightProbe.needsUpdate=U,b.directionalLights.needsUpdate=U,b.directionalLightShadows.needsUpdate=U,b.pointLights.needsUpdate=U,b.pointLightShadows.needsUpdate=U,b.spotLights.needsUpdate=U,b.spotLightShadows.needsUpdate=U,b.rectAreaLights.needsUpdate=U,b.hemisphereLights.needsUpdate=U}function l_(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return A},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(b,U,k){Pt.get(b.texture).__webglTexture=U,Pt.get(b.depthTexture).__webglTexture=k;const B=Pt.get(b);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=k===void 0,B.__autoAllocateDepthBuffer||te.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(b,U){const k=Pt.get(b);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(b,U=0,k=0){P=b,A=U,R=k;let B=!0,O=null,nt=!1,ut=!1;if(b){const xt=Pt.get(b);if(xt.__useDefaultFramebuffer!==void 0)Dt.bindFramebuffer(N.FRAMEBUFFER,null),B=!1;else if(xt.__webglFramebuffer===void 0)w.setupRenderTarget(b);else if(xt.__hasExternalTextures)w.rebindTextures(b,Pt.get(b.texture).__webglTexture,Pt.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Et=b.depthTexture;if(xt.__boundDepthTexture!==Et){if(Et!==null&&Pt.has(Et)&&(b.width!==Et.image.width||b.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(b)}}const Bt=b.texture;(Bt.isData3DTexture||Bt.isDataArrayTexture||Bt.isCompressedArrayTexture)&&(ut=!0);const Gt=Pt.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Gt[U])?O=Gt[U][k]:O=Gt[U],nt=!0):b.samples>0&&w.useMultisampledRTT(b)===!1?O=Pt.get(b).__webglMultisampledFramebuffer:Array.isArray(Gt)?O=Gt[k]:O=Gt,L.copy(b.viewport),V.copy(b.scissor),z=b.scissorTest}else L.copy(Rt).multiplyScalar(G).floor(),V.copy(jt).multiplyScalar(G).floor(),z=Me;if(Dt.bindFramebuffer(N.FRAMEBUFFER,O)&&B&&Dt.drawBuffers(b,O),Dt.viewport(L),Dt.scissor(V),Dt.setScissorTest(z),nt){const xt=Pt.get(b.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+U,xt.__webglTexture,k)}else if(ut){const xt=Pt.get(b.texture),Bt=U||0;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,xt.__webglTexture,k||0,Bt)}y=-1},this.readRenderTargetPixels=function(b,U,k,B,O,nt,ut){if(!(b&&b.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(St=St[ut]),St){Dt.bindFramebuffer(N.FRAMEBUFFER,St);try{const xt=b.texture,Bt=xt.format,Gt=xt.type;if(!ee.textureFormatReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ee.textureTypeReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=b.width-B&&k>=0&&k<=b.height-O&&N.readPixels(U,k,B,O,$t.convert(Bt),$t.convert(Gt),nt)}finally{const xt=P!==null?Pt.get(P).__webglFramebuffer:null;Dt.bindFramebuffer(N.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(b,U,k,B,O,nt,ut){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Pt.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&ut!==void 0&&(St=St[ut]),St){const xt=b.texture,Bt=xt.format,Gt=xt.type;if(!ee.textureFormatReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ee.textureTypeReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=b.width-B&&k>=0&&k<=b.height-O){Dt.bindFramebuffer(N.FRAMEBUFFER,St);const Et=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.bufferData(N.PIXEL_PACK_BUFFER,nt.byteLength,N.STREAM_READ),N.readPixels(U,k,B,O,$t.convert(Bt),$t.convert(Gt),0);const ae=P!==null?Pt.get(P).__webglFramebuffer:null;Dt.bindFramebuffer(N.FRAMEBUFFER,ae);const xe=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await JE(N,xe,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,Et),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,nt),N.deleteBuffer(Et),N.deleteSync(xe),nt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(b,U=null,k=0){b.isTexture!==!0&&(Lo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,b=arguments[1]);const B=Math.pow(2,-k),O=Math.floor(b.image.width*B),nt=Math.floor(b.image.height*B),ut=U!==null?U.x:0,St=U!==null?U.y:0;w.setTexture2D(b,0),N.copyTexSubImage2D(N.TEXTURE_2D,k,0,0,ut,St,O,nt),Dt.unbindTexture()},this.copyTextureToTexture=function(b,U,k=null,B=null,O=0){b.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,b=arguments[1],U=arguments[2],O=arguments[3]||0,k=null);let nt,ut,St,xt,Bt,Gt,Et,ae,xe;const be=b.isCompressedTexture?b.mipmaps[O]:b.image;k!==null?(nt=k.max.x-k.min.x,ut=k.max.y-k.min.y,St=k.isBox3?k.max.z-k.min.z:1,xt=k.min.x,Bt=k.min.y,Gt=k.isBox3?k.min.z:0):(nt=be.width,ut=be.height,St=be.depth||1,xt=0,Bt=0,Gt=0),B!==null?(Et=B.x,ae=B.y,xe=B.z):(Et=0,ae=0,xe=0);const Ln=$t.convert(U.format),fe=$t.convert(U.type);let Tt;U.isData3DTexture?(w.setTexture3D(U,0),Tt=N.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(w.setTexture2DArray(U,0),Tt=N.TEXTURE_2D_ARRAY):(w.setTexture2D(U,0),Tt=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,U.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,U.unpackAlignment);const Gi=N.getParameter(N.UNPACK_ROW_LENGTH),ue=N.getParameter(N.UNPACK_IMAGE_HEIGHT),li=N.getParameter(N.UNPACK_SKIP_PIXELS),qr=N.getParameter(N.UNPACK_SKIP_ROWS),Vn=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,be.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,be.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,xt),N.pixelStorei(N.UNPACK_SKIP_ROWS,Bt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Gt);const po=b.isDataArrayTexture||b.isData3DTexture,ye=U.isDataArrayTexture||U.isData3DTexture;if(b.isRenderTargetTexture||b.isDepthTexture){const yi=Pt.get(b),mo=Pt.get(U),Zn=Pt.get(yi.__renderTarget),gs=Pt.get(mo.__renderTarget);Dt.bindFramebuffer(N.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,gs.__webglFramebuffer);for(let vs=0;vs<St;vs++)po&&N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(b).__webglTexture,O,Gt+vs),b.isDepthTexture?(ye&&N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,Pt.get(U).__webglTexture,O,xe+vs),N.blitFramebuffer(xt,Bt,nt,ut,Et,ae,nt,ut,N.DEPTH_BUFFER_BIT,N.NEAREST)):ye?N.copyTexSubImage3D(Tt,O,Et,ae,xe+vs,xt,Bt,nt,ut):N.copyTexSubImage2D(Tt,O,Et,ae,xe+vs,xt,Bt,nt,ut);Dt.bindFramebuffer(N.READ_FRAMEBUFFER,null),Dt.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else ye?b.isDataTexture||b.isData3DTexture?N.texSubImage3D(Tt,O,Et,ae,xe,nt,ut,St,Ln,fe,be.data):U.isCompressedArrayTexture?N.compressedTexSubImage3D(Tt,O,Et,ae,xe,nt,ut,St,Ln,be.data):N.texSubImage3D(Tt,O,Et,ae,xe,nt,ut,St,Ln,fe,be):b.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,O,Et,ae,nt,ut,Ln,fe,be.data):b.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,O,Et,ae,be.width,be.height,Ln,be.data):N.texSubImage2D(N.TEXTURE_2D,O,Et,ae,nt,ut,Ln,fe,be);N.pixelStorei(N.UNPACK_ROW_LENGTH,Gi),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,ue),N.pixelStorei(N.UNPACK_SKIP_PIXELS,li),N.pixelStorei(N.UNPACK_SKIP_ROWS,qr),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Vn),O===0&&U.generateMipmaps&&N.generateMipmap(Tt),Dt.unbindTexture()},this.copyTextureToTexture3D=function(b,U,k=null,B=null,O=0){return b.isTexture!==!0&&(Lo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,B=arguments[1]||null,b=arguments[2],U=arguments[3],O=arguments[4]||0),Lo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(b,U,k,B,O)},this.initRenderTarget=function(b){Pt.get(b).__webglFramebuffer===void 0&&w.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?w.setTextureCube(b,0):b.isData3DTexture?w.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?w.setTexture2DArray(b,0):w.setTexture2D(b,0),Dt.unbindTexture()},this.resetState=function(){A=0,R=0,P=null,Dt.reset(),Se.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return es}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=re._getDrawingBufferColorSpace(t),e.unpackColorSpace=re._getUnpackColorSpace()}}class Gd{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=i}clone(){return new Gd(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class hA extends Xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bi,this.environmentIntensity=1,this.environmentRotation=new Bi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class fA{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ou,this.updateRanges=[],this.version=0,this.uuid=zs()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=zs()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Tn=new D;class nh{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyMatrix4(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.applyNormalMatrix(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Tn.fromBufferAttribute(this,e),Tn.transformDirection(t),this.setXYZ(e,Tn.x,Tn.y,Tn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Li(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Li(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Li(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Li(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Li(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=me(e,this.array),i=me(i,this.array),s=me(s,this.array),r=me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new bn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new nh(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ku extends tr{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let ha;const xo=new D,fa=new D,ua=new D,da=new Vt,Eo=new Vt,_v=new oe,fc=new D,bo=new D,uc=new D,F0=new Vt,wf=new Vt,k0=new Vt;class B0 extends Xe{constructor(t=new ku){if(super(),this.isSprite=!0,this.type="Sprite",ha===void 0){ha=new zn;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new fA(e,5);ha.setIndex([0,1,2,0,2,3]),ha.setAttribute("position",new nh(i,3,0,!1)),ha.setAttribute("uv",new nh(i,2,3,!1))}this.geometry=ha,this.material=t,this.center=new Vt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),fa.setFromMatrixScale(this.matrixWorld),_v.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),ua.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&fa.multiplyScalar(-ua.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;dc(fc.set(-.5,-.5,0),ua,a,fa,s,r),dc(bo.set(.5,-.5,0),ua,a,fa,s,r),dc(uc.set(.5,.5,0),ua,a,fa,s,r),F0.set(0,0),wf.set(1,0),k0.set(1,1);let o=t.ray.intersectTriangle(fc,bo,uc,!1,xo);if(o===null&&(dc(bo.set(-.5,.5,0),ua,a,fa,s,r),wf.set(0,1),o=t.ray.intersectTriangle(fc,uc,bo,!1,xo),o===null))return;const l=t.ray.origin.distanceTo(xo);l<t.near||l>t.far||e.push({distance:l,point:xo.clone(),uv:$n.getInterpolation(xo,fc,bo,uc,F0,wf,k0,new Vt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function dc(n,t,e,i,s,r){da.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Eo.x=r*da.x-s*da.y,Eo.y=s*da.x+r*da.y):Eo.copy(da),n.copy(t),n.x+=Eo.x,n.y+=Eo.y,n.applyMatrix4(_v)}class Bu extends yn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=kn,h=kn,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class z0 extends bn{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const pa=new oe,V0=new oe,pc=[],H0=new Gr,uA=new oe,yo=new Ge,To=new Wr;class Af extends Ge{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new z0(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,uA)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Gr),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pa),H0.copy(t.boundingBox).applyMatrix4(pa),this.boundingBox.union(H0)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Wr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,pa),To.copy(t.boundingSphere).applyMatrix4(pa),this.boundingSphere.union(To)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){const i=this.matrixWorld,s=this.count;if(yo.geometry=this.geometry,yo.material=this.material,yo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),To.copy(this.boundingSphere),To.applyMatrix4(i),t.ray.intersectsSphere(To)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,pa),V0.multiplyMatrices(i,pa),yo.matrixWorld=V0,yo.raycast(t,pc);for(let a=0,o=pc.length;a<o;a++){const l=pc[a];l.instanceId=r,l.object=this,e.push(l)}pc.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new z0(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Bu(new Float32Array(s*this.count),s,this.count,Nd,Ni));const r=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;r[l]=o,r.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Mv extends tr{static get type(){return"LineBasicMaterial"}constructor(t){super(),this.isLineBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ih=new D,sh=new D,G0=new oe,wo=new Fh,mc=new Wr,Rf=new D,W0=new D;class dA extends Xe{constructor(t=new zn,e=new Mv){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)ih.fromBufferAttribute(e,s-1),sh.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=ih.distanceTo(sh);t.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),mc.copy(i.boundingSphere),mc.applyMatrix4(s),mc.radius+=r,t.ray.intersectsSphere(mc)===!1)return;G0.copy(s).invert(),wo.copy(t.ray).applyMatrix4(G0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,f=i.attributes.position;if(h!==null){const d=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=h.getX(v),M=h.getX(v+1),S=gc(this,t,wo,l,p,M);S&&e.push(S)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(d),p=gc(this,t,wo,l,v,m);p&&e.push(p)}}else{const d=Math.max(0,a.start),g=Math.min(f.count,a.start+a.count);for(let v=d,m=g-1;v<m;v+=c){const p=gc(this,t,wo,l,v,v+1);p&&e.push(p)}if(this.isLineLoop){const v=gc(this,t,wo,l,g-1,d);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function gc(n,t,e,i,s,r){const a=n.geometry.attributes.position;if(ih.fromBufferAttribute(a,s),sh.fromBufferAttribute(a,r),e.distanceSqToSegment(ih,sh,Rf,W0)>i)return;Rf.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(Rf);if(!(l<t.near||l>t.far))return{distance:l,point:W0.clone().applyMatrix4(n.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:n}}const X0=new D,$0=new D;class pA extends dA{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)X0.fromBufferAttribute(e,s),$0.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+X0.distanceTo($0);t.setAttribute("lineDistance",new tn(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class mA extends tr{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const q0=new oe,zu=new Fh,vc=new Wr,_c=new D;class gA extends Xe{constructor(t=new zn,e=new mA){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),vc.copy(i.boundingSphere),vc.applyMatrix4(s),vc.radius+=r,t.ray.intersectsSphere(vc)===!1)return;q0.copy(s).invert(),zu.copy(t.ray).applyMatrix4(q0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const f=Math.max(0,a.start),d=Math.min(c.count,a.start+a.count);for(let g=f,v=d;g<v;g++){const m=c.getX(g);_c.fromBufferAttribute(u,m),Y0(_c,m,l,s,t,e,this)}}else{const f=Math.max(0,a.start),d=Math.min(u.count,a.start+a.count);for(let g=f,v=d;g<v;g++)_c.fromBufferAttribute(u,g),Y0(_c,g,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Y0(n,t,e,i,s,r,a){const o=zu.distanceSqToPoint(n);if(o<e){const l=new D;zu.closestPointToPoint(n,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}class j0 extends yn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class vA{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){const e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const i=this.getLengths();let s=0;const r=i.length;let a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);const h=i[s],f=i[s+1]-h,d=(a-h)/f;return(s+d)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new Vt:new D);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){const i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){const i=new D,s=[],r=[],a=[],o=new D,l=new oe;for(let d=0;d<=t;d++){const g=d/t;s[d]=this.getTangentAt(g,new D)}r[0]=new D,a[0]=new D;let c=Number.MAX_VALUE;const h=Math.abs(s[0].x),u=Math.abs(s[0].y),f=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),f<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let d=1;d<=t;d++){if(r[d]=r[d-1].clone(),a[d]=a[d-1].clone(),o.crossVectors(s[d-1],s[d]),o.length()>Number.EPSILON){o.normalize();const g=Math.acos(vn(s[d-1].dot(s[d]),-1,1));r[d].applyMatrix4(l.makeRotationAxis(o,g))}a[d].crossVectors(s[d],r[d])}if(e===!0){let d=Math.acos(vn(r[0].dot(r[t]),-1,1));d/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(d=-d);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],d*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}function Wd(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let f=(a-r)/c-(o-r)/(c+h)+(o-a)/h,d=(o-a)/h-(l-a)/(h+u)+(l-o)/u;f*=h,d*=h,s(a,o,f,d)},calc:function(r){const a=r*r,o=a*r;return n+t*r+e*a+i*o}}}const Mc=new D,Cf=new Wd,Pf=new Wd,Lf=new Wd;class _A extends vA{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new D){const i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t;let o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Mc.subVectors(s[0],s[1]).add(s[0]),c=Mc);const u=s[o%r],f=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mc),this.curveType==="centripetal"||this.curveType==="chordal"){const d=this.curveType==="chordal"?.5:.25;let g=Math.pow(c.distanceToSquared(u),d),v=Math.pow(u.distanceToSquared(f),d),m=Math.pow(f.distanceToSquared(h),d);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Cf.initNonuniformCatmullRom(c.x,u.x,f.x,h.x,g,v,m),Pf.initNonuniformCatmullRom(c.y,u.y,f.y,h.y,g,v,m),Lf.initNonuniformCatmullRom(c.z,u.z,f.z,h.z,g,v,m)}else this.curveType==="catmullrom"&&(Cf.initCatmullRom(c.x,u.x,f.x,h.x,this.tension),Pf.initCatmullRom(c.y,u.y,f.y,h.y,this.tension),Lf.initCatmullRom(c.z,u.z,f.z,h.z,this.tension));return i.set(Cf.calc(l),Pf.calc(l),Lf.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){const s=t.points[e];this.points.push(new D().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}class Xd extends zn{constructor(t=[],e=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:s};const r=[],a=[];o(s),c(i),h(),this.setAttribute("position",new tn(r,3)),this.setAttribute("normal",new tn(r.slice(),3)),this.setAttribute("uv",new tn(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const S=new D,_=new D,C=new D;for(let A=0;A<e.length;A+=3)d(e[A+0],S),d(e[A+1],_),d(e[A+2],C),l(S,_,C,M)}function l(M,S,_,C){const A=C+1,R=[];for(let P=0;P<=A;P++){R[P]=[];const y=M.clone().lerp(_,P/A),E=S.clone().lerp(_,P/A),L=A-P;for(let V=0;V<=L;V++)V===0&&P===A?R[P][V]=y:R[P][V]=y.clone().lerp(E,V/L)}for(let P=0;P<A;P++)for(let y=0;y<2*(A-P)-1;y++){const E=Math.floor(y/2);y%2===0?(f(R[P][E+1]),f(R[P+1][E]),f(R[P][E])):(f(R[P][E+1]),f(R[P+1][E+1]),f(R[P+1][E]))}}function c(M){const S=new D;for(let _=0;_<r.length;_+=3)S.x=r[_+0],S.y=r[_+1],S.z=r[_+2],S.normalize().multiplyScalar(M),r[_+0]=S.x,r[_+1]=S.y,r[_+2]=S.z}function h(){const M=new D;for(let S=0;S<r.length;S+=3){M.x=r[S+0],M.y=r[S+1],M.z=r[S+2];const _=m(M)/2/Math.PI+.5,C=p(M)/Math.PI+.5;a.push(_,1-C)}g(),u()}function u(){for(let M=0;M<a.length;M+=6){const S=a[M+0],_=a[M+2],C=a[M+4],A=Math.max(S,_,C),R=Math.min(S,_,C);A>.9&&R<.1&&(S<.2&&(a[M+0]+=1),_<.2&&(a[M+2]+=1),C<.2&&(a[M+4]+=1))}}function f(M){r.push(M.x,M.y,M.z)}function d(M,S){const _=M*3;S.x=t[_+0],S.y=t[_+1],S.z=t[_+2]}function g(){const M=new D,S=new D,_=new D,C=new D,A=new Vt,R=new Vt,P=new Vt;for(let y=0,E=0;y<r.length;y+=9,E+=6){M.set(r[y+0],r[y+1],r[y+2]),S.set(r[y+3],r[y+4],r[y+5]),_.set(r[y+6],r[y+7],r[y+8]),A.set(a[E+0],a[E+1]),R.set(a[E+2],a[E+3]),P.set(a[E+4],a[E+5]),C.copy(M).add(S).add(_).divideScalar(3);const L=m(C);v(A,E+0,M,L),v(R,E+2,S,L),v(P,E+4,_,L)}}function v(M,S,_,C){C<0&&M.x===1&&(a[S]=M.x-1),_.x===0&&_.z===0&&(a[S]=C/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Xd(t.vertices,t.indices,t.radius,t.details)}}const Sc=new D,xc=new D,Df=new D,Ec=new $n;class MA extends zn{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(zc*e),a=t.getIndex(),o=t.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],u=new Array(3),f={},d=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:v,b:m,c:p}=Ec;if(v.fromBufferAttribute(o,c[0]),m.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Ec.getNormal(Df),u[0]=`${Math.round(v.x*s)},${Math.round(v.y*s)},${Math.round(v.z*s)}`,u[1]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,u[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(u[0]===u[1]||u[1]===u[2]||u[2]===u[0]))for(let M=0;M<3;M++){const S=(M+1)%3,_=u[M],C=u[S],A=Ec[h[M]],R=Ec[h[S]],P=`${_}_${C}`,y=`${C}_${_}`;y in f&&f[y]?(Df.dot(f[y].normal)<=r&&(d.push(A.x,A.y,A.z),d.push(R.x,R.y,R.z)),f[y]=null):P in f||(f[P]={index0:c[M],index1:c[S],normal:Df.clone()})}}for(const g in f)if(f[g]){const{index0:v,index1:m}=f[g];Sc.fromBufferAttribute(o,v),xc.fromBufferAttribute(o,m),d.push(Sc.x,Sc.y,Sc.z),d.push(xc.x,xc.y,xc.z)}this.setAttribute("position",new tn(d,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}class Bh extends Xd{constructor(t=1,e=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Bh(t.radius,t.detail)}}class Io extends tr{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Nt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=tv,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Sv extends Xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Z0 extends Sv{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const If=new oe,K0=new D,J0=new D;class SA{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Vd,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;K0.setFromMatrixPosition(t.matrixWorld),e.position.copy(K0),J0.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(J0),e.updateMatrixWorld(),If.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(If),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(If)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class xA extends SA{constructor(){super(new uv(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class EA extends Sv{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Xe.DEFAULT_UP),this.updateMatrix(),this.target=new Xe,this.shadow=new xA}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Q0=new oe;class bA{constructor(t,e,i=0,s=1/0){this.ray=new Fh(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new zd,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Q0.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Q0),this}intersectObject(t,e=!0,i=[]){return Vu(t,this,i,e),i.sort(tm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Vu(t[s],this,i,e);return i.sort(tm),i}}function tm(n,t){return n.distance-t.distance}function Vu(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){const r=n.children;for(let a=0,o=r.length;a<o;a++)Vu(r[a],t,e,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dd}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dd);const bc=new Nt,em=new Map;function T(n){let t=em.get(n);return t||(bc.set(n),t=[bc.r,bc.g,bc.b],em.set(n,t)),t}const Ve=(n,t)=>[n[0]*t,n[1]*t,n[2]*t],rh=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],lr=(()=>{const t=new Bh(1,0).getAttribute("position"),e=[];for(let i=0;i<t.count;i++)e.push([t.getX(i),t.getY(i),t.getZ(i)]);return e})(),Uo={uNight:{value:0},uSnow:{value:0},uAutumn:{value:0},uSpring:{value:0}};class ur{mark=0;p=[];n=[];c=[];u=[];w=[];vert(t,e,i,s,r){this.p.push(t[0],t[1],t[2]),this.n.push(e[0],e[1],e[2]),this.c.push(i[0],i[1],i[2]),this.u.push(s[0],s[1]),this.w.push(r||this.mark)}tri(t,e,i,s,r=s,a=s){const o=e[0]-t[0],l=e[1]-t[1],c=e[2]-t[2],h=i[0]-t[0],u=i[1]-t[1],f=i[2]-t[2];let d=l*f-c*u,g=c*h-o*f,v=o*u-l*h;const m=Math.hypot(d,g,v)||1;d/=m,g/=m,v/=m;const p=[d,g,v];this.vert(t,p,s,[0,0],0),this.vert(e,p,r,[0,0],0),this.vert(i,p,a,[0,0],0)}quad(t,e,i,s,r,a,o,l=0){const c=Array.isArray(a[0])?a:[a,a,a,a],h=e[0]-t[0],u=e[1]-t[1],f=e[2]-t[2],d=i[0]-t[0],g=i[1]-t[1],v=i[2]-t[2],m=u*v-f*g,p=f*d-h*v,M=h*g-u*d;let S=[t,e,i,s],_=[0,1,2,3];m*r[0]+p*r[1]+M*r[2]<0&&(S=[t,s,i,e],_=[0,3,2,1]);const C=o??[[0,0],[0,0],[0,0],[0,0]],A=[0,1,2,0,2,3];for(const R of A)this.vert(S[R],r,c[_[R]],C[_[R]],l)}box(t,e,i,s,r,a,o,l={}){const c=l.top??o,h=l.ao??.72,u=Ve(o,h),f=r-e,d=l.win?.fh??1,g=l.win?.cw??1,v=l.win?l.win.kind+(l.win.tint??0)*.1:0;this.quad([t,r,i],[s,r,i],[s,r,a],[t,r,a],[0,1,0],c);const m=(p,M,S,_)=>{const C=[M[0],M[1]+f,M[2]],A=[p[0],p[1]+f,p[2]];this.quad(p,M,C,A,S,[u,u,o,o],[[0,0],[_/g,0],[_/g,f/d],[0,f/d]],v)};m([t,e,a],[s,e,a],[0,0,1],s-t),m([s,e,i],[t,e,i],[0,0,-1],s-t),m([s,e,a],[s,e,i],[1,0,0],a-i),m([t,e,i],[t,e,a],[-1,0,0],a-i),l.bottom&&this.quad([t,e,i],[s,e,i],[s,e,a],[t,e,a],[0,-1,0],u)}roof(t,e,i,s,r,a,o,l=!0,c){const h=c??o;if(l){const u=(i+r)/2;this.quad([t,e,r],[s,e,r],[s,e+a,u],[t,e+a,u],[0,.7,.7],o),this.quad([s,e,i],[t,e,i],[t,e+a,u],[s,e+a,u],[0,.7,-.7],Ve(o,.85)),this.tri([t,e,i],[t,e,r],[t,e+a,u],h),this.tri([s,e,r],[s,e,i],[s,e+a,u],h)}else{const u=(t+s)/2;this.quad([s,e,i],[s,e,r],[u,e+a,r],[u,e+a,i],[.7,.7,0],o),this.quad([t,e,r],[t,e,i],[u,e+a,i],[u,e+a,r],[-.7,.7,0],Ve(o,.85)),this.tri([t,e,r],[s,e,r],[u,e+a,r],h),this.tri([s,e,i],[t,e,i],[u,e+a,i],h)}}cyl(t,e,i,s,r,a,o,l,c={}){const h=Ve(l,.75),u=c.win?c.win.kind+(c.win.tint??0)*.1:0,f=c.win?.fh??1,d=c.win?.cw??1,g=2*Math.PI*r;for(let v=0;v<o;v++){const m=v/o*Math.PI*2,p=(v+1)/o*Math.PI*2,M=(m+p)/2,S=[Math.cos(M),(r-a)/Math.max(.01,s-i),Math.sin(M)],_=Math.hypot(...S),C=v/o*g/d,A=(v+1)/o*g/d;this.quad([t+Math.cos(m)*r,i,e+Math.sin(m)*r],[t+Math.cos(p)*r,i,e+Math.sin(p)*r],[t+Math.cos(p)*a,s,e+Math.sin(p)*a],[t+Math.cos(m)*a,s,e+Math.sin(m)*a],[S[0]/_,S[1]/_,S[2]/_],[h,h,l,l],[[C,0],[A,0],[A,(s-i)/f],[C,(s-i)/f]],u)}if(c.cap!==!1&&a>.001){const v=c.top??l;for(let m=0;m<o;m++){const p=m/o*Math.PI*2,M=(m+1)/o*Math.PI*2;this.tri([t,s,e],[t+Math.cos(M)*a,s,e+Math.sin(M)*a],[t+Math.cos(p)*a,s,e+Math.sin(p)*a],v)}}}blob(t,e,i,s,r,a,o=1.12,l=!0){const c=this.mark;l&&(this.mark=-1);const h=Ve(a,o);for(let u=0;u<lr.length;u+=3){const f=[lr[u],lr[u+1],lr[u+2]].map(v=>[t+v[0]*s,e+v[1]*r,i+v[2]*s]),g=[lr[u][1],lr[u+1][1],lr[u+2][1]].map(v=>rh(Ve(a,.8),h,(v+1)/2));this.tri(f[0],f[2],f[1],g[0],g[2],g[1])}this.mark=c}get count(){return this.p.length/3}build(){const t=new zn;return t.setAttribute("position",new tn(this.p,3)),t.setAttribute("normal",new tn(this.n,3)),t.setAttribute("color",new tn(this.c,3)),t.setAttribute("aUv",new tn(this.u,2)),t.setAttribute("aWin",new tn(this.w,1)),t.computeBoundingSphere(),t}}function yA(){const n=new Io({vertexColors:!0,roughness:.82,metalness:0});return n.onBeforeCompile=t=>{Object.assign(t.uniforms,Uo),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aWin;
attribute vec2 aUv;
varying float vWin;
varying vec2 vUv2;
varying vec3 vWp2;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vWin = aWin;
vUv2 = aUv;
vWp2 = (modelMatrix * vec4(position, 1.0)).xyz;`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
vNw = normalize(mat3(modelMatrix) * objectNormal);`).replace("varying vec3 vWp2;",`varying vec3 vWp2;
varying vec3 vNw;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vWin;
varying vec2 vUv2;
varying vec3 vWp2;
varying vec3 vNw;
uniform float uNight;
uniform float uSnow;
uniform float uAutumn;
uniform float uSpring;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float glass = 0.0;
        vec3 gcol = vec3(0.0);
        float lampGlow = 0.0;
        // seasons: leaves turn in autumn and blossom in spring; snow settles on anything facing up
        float hseed = fract(sin(dot(floor(vWp2.xz * 2.0), vec2(12.9898, 78.233))) * 43758.5453);
        if (vWin < -0.5 && vWin > -1.5) {
          vec3 fall = hseed < 0.55 ? mix(vec3(1.0, 0.62, 0.1), vec3(1.0, 0.8, 0.2), hseed / 0.55) : mix(vec3(0.95, 0.35, 0.12), vec3(0.85, 0.2, 0.15), (hseed - 0.55) / 0.45);
          diffuseColor.rgb = mix(diffuseColor.rgb, fall * (0.85 + 0.4 * diffuseColor.g), uAutumn * step(0.22, hseed));
          diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(1.0, 0.55, 0.75), vec3(1.0, 0.78, 0.88), fract(hseed * 7.0)), uSpring * 0.9 * step(0.78, hseed));
        } else if (vWin < -1.5) {
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(1.15, 0.95, 0.6), uAutumn * 0.5);
        }
        float lum = dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11));
        float snow = uSnow * smoothstep(0.55, 0.85, vNw.y) * step(0.1, lum) * (vWin < -0.5 ? 1.0 : 0.85);
        diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.93, 0.96, 1.0), snow);
        if (vWin > 3.5 && vWin < 4.5) lampGlow = 1.0;
        if (vWin > 0.5 && vWin < 3.5) {
          float kind = floor(vWin + 0.001);
          float tint = floor(fract(vWin + 0.001) * 10.0 + 0.5);
          vec2 cell = fract(vUv2);
          vec2 id = floor(vUv2);
          float h = fract(sin(dot(id, vec2(12.9898, 78.233))) * 43758.5453);
          float fl = fract(sin(id.y * 91.7 + tint) * 1731.3);
          float m;
          if (kind < 1.5) m = step(0.2, cell.x) * step(cell.x, 0.8) * step(0.26, cell.y) * step(cell.y, 0.86);
          else if (kind < 2.5) m = step(0.045, cell.x) * step(0.14, cell.y);
          else m = step(0.05, cell.x) * step(cell.x, 0.95) * step(0.04, cell.y) * step(cell.y, 0.78);
          vec3 V = normalize(vViewPosition);
          float ndv = clamp(dot(normal, V), 0.0, 1.0);
          if (kind < 1.5) {
            gcol = mix(vec3(0.13, 0.18, 0.26), vec3(0.42, 0.55, 0.7), 0.25 + 0.25 * h + 0.35 * (1.0 - ndv));
          } else if (kind < 2.5) {
            vec3 tc = tint < 0.5 ? vec3(0.12, 0.36, 0.66) : tint < 1.5 ? vec3(0.08, 0.44, 0.52) : tint < 2.5 ? vec3(0.2, 0.3, 0.6) : tint < 3.5 ? vec3(0.42, 0.34, 0.22) : vec3(0.1, 0.24, 0.4);
            // sky reflected at a glance, the glass's own tint face-on, brighter up high, with a sheen
            gcol = mix(vec3(0.5, 0.68, 0.9), tc, 0.35 + 0.65 * smoothstep(0.0, 0.8, ndv));
            gcol *= 0.75 + 0.35 * clamp(vWp2.y / 5.0, 0.0, 1.0);
            gcol *= 0.94 + 0.06 * fl;
            float sheen = smoothstep(0.7, 1.0, sin((vWp2.x - vWp2.z) * 0.9 + vWp2.y * 0.7));
            gcol = mix(gcol, vec3(0.75, 0.88, 1.0), sheen * 0.45);
          } else {
            gcol = mix(vec3(0.4, 0.34, 0.26), vec3(1.0, 0.9, 0.66), 0.35 + 0.65 * h);
          }
          // glass mostly shows what it reflects, so it lights itself rather than taking the sun
          diffuseColor.rgb = mix(diffuseColor.rgb, gcol * (kind > 1.5 && kind < 2.5 ? 0.55 : 1.0), m);
          glass = m * (kind > 1.5 && kind < 2.5 ? 1.0 : 0.6);
          roughnessFactor = mix(roughnessFactor, 0.12, glass);
        }`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance += gcol * glass * 0.42 * (1.0 - 0.7 * uNight);
        // after dark: some windows light up, shop fronts glow, street lamps shine
        if (vWin > 0.5 && vWin < 3.5) {
          float on = step(0.42, fract(sin(dot(floor(vUv2), vec2(41.3, 289.1))) * 9631.7));
          float k = floor(vWin + 0.001) > 2.5 ? 1.6 : 1.0;
          totalEmissiveRadiance += vec3(1.0, 0.78, 0.42) * glass * on * uNight * 1.3 * k;
        }
        totalEmissiveRadiance += vec3(1.0, 0.85, 0.55) * lampGlow * (0.15 + 2.6 * uNight);`)},n}const xv=n=>n>=C_&&n<=id,TA=n=>n>=qo&&n<=Cs,Sr=n=>n>=Ce&&n<=Qa||n===Rn||n===qe||n>=Si&&n<=Si+3||n>=cs&&n<=cs+3,Ev=n=>n>=os&&n<=od||n===Qe||n===Un,wA=n=>n>=Mi&&n<=Y_||n===gi||n===gn,wa=n=>n===rn||n===Mn||n===as||n===Ys||n===Ii||n===Ji||n===In||n===ki||n>=Si&&n<=Si+3||n>=cs&&n<=cs+3,qn=n=>xv(n)||wa(n),Hu=["#7ccb52","#78c84f","#7fcd55","#79c950"].map(T),Gu=T("#f0d898"),AA=T("#4b505c"),Ts=T("#c9ccd2"),yc=T("#f4f4f0"),Tc=T("#ffd23c"),nm=T("#7a5230"),Hc=["#3fa83a","#52bb44","#2f9640","#67c84a","#3a9a52"].map(T),RA=["#f2b42a","#e88a2a","#f0cf3a"].map(T),CA=["#c8503a","#3a6ab8","#6a6a74","#8a5a3a","#3a8a6a","#b84a6a"].map(T),$d=["#f2ead8","#f6d6a8","#d8e6f2","#f2c8b8","#e6e6e6","#fff2c8"].map(T),PA=["#b8644a","#a8583e","#c87a56","#9a4e3a"].map(T),bv=["#d8d6d0","#c8ccd2","#e2ddd2","#b8bcc6"].map(T),LA=["#e8ecf2","#c8ced8","#5a6474","#d8dce4","#9aa4b4"].map(T),cr=["#e84a4a","#3a8ae8","#f0b030","#4ac07a","#c85ad0"].map(T),De=(n,t)=>n[Math.floor(t*n.length)%n.length];function pi(n,t,e,i,s,r=!1){if(r){n.cyl(t,e,0,.55*i,.035*i,.025*i,5,nm);const o=De(Hc,s);for(let l=0;l<5;l++){const c=l/5*Math.PI*2+s*3,h=t+Math.cos(c)*.28*i,u=e+Math.sin(c)*.28*i;n.tri([t,.58*i,e],[h+Math.sin(c)*.06*i,.4*i,u-Math.cos(c)*.06*i],[h-Math.sin(c)*.06*i,.4*i,u+Math.cos(c)*.06*i],o)}return}const a=s>.82;if(n.box(t-.03*i,0,e-.03*i,t+.03*i,.2*i,e+.03*i,nm),a){const o=Ve(De(Hc,s*7),.8);n.cyl(t,e,.12*i,.45*i,.2*i,0,6,o),n.cyl(t,e,.3*i,.65*i,.15*i,0,6,Ve(o,1.1))}else{const o=s>.7&&s<.78?De(RA,s*13):De(Hc,s*11);n.blob(t,.36*i,e,.2*i,.22*i,o),s>.4&&n.blob(t+.08*i,.44*i,e-.05*i,.13*i,.14*i,Ve(o,1.08))}}function ma(n,t,e,i,s){const r=i?.22:.11,a=i?.11:.22;n.box(t-r/2,.02,e-a/2,t+r/2,.08,e+a/2,s),n.box(t-r*.3,.08,e-a*.35,t+r*.3,.12,e+a*.35,T("#2a3446"))}function Uf(n,t,e,i){n.box(t-.01,0,e-.01,t+.01,.25,e+.01,T("#666")),n.box(t-.12,.2,e-.02,t+.12,.34,e+.02,i)}function im(n,t,e,i,s,r,a){const o=i-t,l=s-e;n.box(t+o*.15,r,e+l*.2,t+o*.35,r+.08,e+l*.4,T("#9aa0aa")),a>.5&&n.box(t+o*.6,r,e+l*.55,t+o*.8,r+.06,e+l*.75,T("#b0b4bc")),a>.75&&n.cyl(t+o*.7,e+l*.3,r,r+.2,.07,.07,6,T("#8a6a4a"))}function Wu(n,t,e,i,s,r,a){n.box(t,r,e,i,r+.05,e+.04,a),n.box(t,r,s-.04,i,r+.05,s,a),n.box(t,r,e,t+.04,r+.05,s,a),n.box(i-.04,r,e,i,r+.05,s,a)}function ui(n,t,e,i,s,r=!1){const a=t.rand(e,i,1),o=s??Hu[Math.floor(a*4)],l=qn(t.val(e,i-1)),c=qn(t.val(e+1,i)),h=qn(t.val(e,i+1)),u=qn(t.val(e-1,i)),f=(_,C)=>{if(s)return o;let A=0;for(const[R,P]of[[-.5,-.5],[.49,-.5],[-.5,.49],[.49,.49]])qn(t.val(Math.floor(_+R),Math.floor(C+P)))&&(A=1);return rh(o,Gu,A*.85)},d=[],g=(_,C)=>r&&_&&C;g(l,u)?d.push([e,i+.5],[e+.5,i]):d.push([e,i]),g(l,c)?d.push([e+.5,i],[e+1,i+.5]):d.push([e+1,i]),g(h,c)?d.push([e+1,i+.5],[e+.5,i+1]):d.push([e+1,i+1]),g(h,u)?d.push([e+.5,i+1],[e,i+.5]):d.push([e,i+1]);const v=d.filter((_,C)=>{const A=d[(C+d.length-1)%d.length];return _[0]!==A[0]||_[1]!==A[1]}),m=e+.5,p=i+.5,M=T("#d8b878"),S=T("#b89a68");for(let _=0;_<v.length;_++){const C=v[_],A=v[(_+1)%v.length],R=s?o:rh(o,Gu,l||c||h||u?.45:0);n.mark=s&&s[1]<s[0]*1.1?0:-2,n.tri([m,0,p],[A[0],0,A[1]],[C[0],0,C[1]],R,f(A[0],A[1]),f(C[0],C[1])),n.mark=0;const P=A[0]-C[0],y=A[1]-C[1],E=[y,0,-P],L=Math.hypot(y,P)||1;E[0]/=L,E[2]/=L,(Math.abs(E[0])>.9?E[0]>0?c:u:Math.abs(E[2])>.9?E[2]>0?h:l:!0)&&n.quad([C[0],0,C[1]],[A[0],0,A[1]],[A[0],-.45,A[1]],[C[0],-.45,C[1]],E,[M,M,S,S])}}function DA(n,t,e,i){const s=t.val(e,i);if(xv(s)){const a=(u,f)=>{const d=t.val(e+u,i+f);return d>=0&&!qn(d)},o=T("#d8b878"),l=T("#b89a68"),c=rh(Gu,Hu[0],.15),h=(u,f,d)=>{n.tri([u[0],0,u[1]],[f[0],0,f[1]],[d[0],0,d[1]],c),n.tri([d[0],0,d[1]],[f[0],0,f[1]],[u[0],0,u[1]],c);const g=d[0]-u[0],v=d[1]-u[1],m=Math.hypot(g,v);n.quad([u[0],0,u[1]],[d[0],0,d[1]],[d[0],-.45,d[1]],[u[0],-.45,u[1]],[v/m,0,-g/m],[o,o,l,l]),n.quad([u[0],0,u[1]],[d[0],0,d[1]],[d[0],-.45,d[1]],[u[0],-.45,u[1]],[-v/m,0,g/m],[o,o,l,l])};a(0,-1)&&a(-1,0)&&h([e,i+.5],[e,i],[e+.5,i]),a(0,-1)&&a(1,0)&&h([e+.5,i],[e+1,i],[e+1,i+.5]),a(0,1)&&a(1,0)&&h([e+1,i+.5],[e+1,i+1],[e+.5,i+1]),a(0,1)&&a(-1,0)&&h([e+.5,i+1],[e,i+1],[e,i+.5]);return}const r=t.rand(e,i,2);if(wa(s))return UA(n,t,e,i,s);if(Sr(s)){ui(n,t,e,i,T("#8a9a7a")),Tv(n,t,e,i),(s===Rn||s===qe)&&Xu(n,t,e,i,!0),(s===gi||s===gn)&&Gc(n,t,e,i);return}if(Ev(s)){ui(n,t,e,i),Xu(n,t,e,i,!1),(s===Qe||s===Un)&&Gc(n,t,e,i);return}if(wA(s)){ui(n,t,e,i),Gc(n,t,e,i);return}if(TA(s)){ui(n,t,e,i,Ve(Hu[Math.floor(r*4)],.92),!0);const a=s>=Ca,o=qn(t.val(e-1,i))||qn(t.val(e+1,i))||qn(t.val(e,i-1))||qn(t.val(e,i+1)),l=t.rand(e,i,3),c=a?2:1+(l>.3?1:0)+(l>.85?1:0);for(let h=0;h<c;h++)pi(n,e+.2+t.rand(e,i,10+h)*.6,i+.2+t.rand(e,i,20+h)*.6,(a?.85:1.05)+t.rand(e,i,30+h)*.55,t.rand(e,i,40+h),o&&t.rand(e,i,50+h)>.5);a&&(n.box(e+.1,.005,i+.45,e+.9,.02,i+.55,T("#e2d2a8")),n.box(e+.3,0,i+.62,e+.48,.07,i+.68,T("#8a5a30")));return}if(s===Ds){ui(n,t,e,i,T("#8ad060")),n.cyl(e+.5,i+.5,0,.08,.38,.38,12,T("#d8d4cc")),n.cyl(e+.5,i+.5,.08,.085,.32,.32,12,T("#5ac8e8")),n.cyl(e+.5,i+.5,.08,.3,.05,.03,6,T("#e8e4dc"));return}if(s>=Br&&s<=sd){ui(n,t,e,i,T("#a89070"));for(let a=0;a<4;a++){const o=e+.15+t.rand(e,i,60+a)*.7,l=i+.15+t.rand(e,i,70+a)*.7,c=.05+t.rand(e,i,80+a)*.08;n.box(o-c,0,l-c,o+c,c*1.2,l+c,De(bv,t.rand(e,i,90+a)))}return}if(s>=Hs&&s<=Hm){ui(n,t,e,i,T("#6aa8b8"));return}if(s>=Ja&&s<Yo){ui(n,t,e,i,T("#b8c83a"));return}if(s>=Yo&&s<=L_){ui(n,t,e,i,T("#4a3a30")),t.emit("fire",e+.5,.1,i+.5);return}if(s>=to&&s<=al){ui(n,t,e,i,T("#5a4a3a")),t.emit("fire",e+.5,.1,i+.5);return}ui(n,t,e,i,void 0,!0),r>.93&&n.blob(e+.3+r*.3,.06,i+.4,.09,.07,De(Hc,r*5))}function yv(n,t,e,i){return[i(n.val(t,e-1)),i(n.val(t+1,e)),i(n.val(t,e+1)),i(n.val(t-1,e))]}function Tv(n,t,e,i,s=0){const[r,a,o,l]=yv(t,e,i,p=>Sr(p)||p>=rn&&p<=Mn),c=+r+ +a+ +o+ +l,h=s+.005,u=s+.03;n.box(e,h,i,e+1,u,i+1,AA,{ao:1});const f=.14,d=s+.06;if(r||n.box(e,h,i,e+1,d,i+f,Ts),o||n.box(e,h,i+1-f,e+1,d,i+1,Ts),l||n.box(e,h,i,e+f,d,i+1,Ts),a||n.box(e+1-f,h,i,e+1,d,i+1,Ts),s===0&&(e*7+i*3)%4===0){const p=r?o?l?a?-1:1:3:2:0;if(p>=0){const M=p===3?e+.07:p===1?e+.93:e+.5,S=p===0?i+.07:p===2?i+.93:i+.5;IA(n,M,S,p)}}const g=f;r&&l&&n.box(e,h,i,e+g,d,i+g,Ts),r&&a&&n.box(e+1-g,h,i,e+1,d,i+g,Ts),o&&l&&n.box(e,h,i+1-g,e+g,d,i+1,Ts),o&&a&&n.box(e+1-g,h,i+1-g,e+1,d,i+1,Ts);const v=u+.002;if(c>=3){for(let p=0;p<5;p++){const M=.2+p*.13;r&&n.box(e+M,u,i+.02,e+M+.07,v,i+.12,yc,{ao:1}),o&&n.box(e+M,u,i+.88,e+M+.07,v,i+.98,yc,{ao:1}),l&&n.box(e+.02,u,i+M,e+.12,v,i+M+.07,yc,{ao:1}),a&&n.box(e+.88,u,i+M,e+.98,v,i+M+.07,yc,{ao:1})}return}const m=(a||l)&&!(r||o)?!0:(r||o)&&!(a||l)?!1:c===0?!0:null;m===!0?(n.box(e+.1,u,i+.48,e+.4,v,i+.52,Tc,{ao:1}),n.box(e+.6,u,i+.48,e+.9,v,i+.52,Tc,{ao:1})):m===!1&&(n.box(e+.48,u,i+.1,e+.52,v,i+.4,Tc,{ao:1}),n.box(e+.48,u,i+.6,e+.52,v,i+.9,Tc,{ao:1}))}function IA(n,t,e,i){const s=T("#4a505c");n.box(t-.012,.06,e-.012,t+.012,.42,e+.012,s);const r=i===3?1:i===1?-1:0,a=i===0?1:i===2?-1:0,o=t+r*.1,l=e+a*.1;n.box(Math.min(t,o)-.01,.4,Math.min(e,l)-.01,Math.max(t,o)+.01,.42,Math.max(e,l)+.01,s),n.box(o-.03,.37,l-.03,o+.03,.4,l+.03,T("#fff4d0"),{win:{kind:4,cw:1,fh:1}})}function Xu(n,t,e,i,s,r=0){const[a,o,l,c]=yv(t,e,i,Ev),h=(o||c)&&!(a||l)?!0:(a||l)&&!(o||c)?!1:o||c,u=T("#9a8e80"),f=T("#6a4a30"),d=T("#d8dce4"),g=r+(s?.03:0),v=[];h?v.push([e,i+.5,e+1,i+.5]):v.push([e+.5,i,e+.5,i+1]),a&&(o||c)&&!s&&v.push([e+.5,i,e+.5,i+.5]),l&&(o||c)&&!s&&v.push([e+.5,i+.5,e+.5,i+1]);for(const[m,p,M,S]of v){const _=p===S;if(!s){_?n.box(m,g,p-.2,M,g+.04,p+.2,u):n.box(m-.2,g,p,m+.2,g+.04,S,u);for(let C=0;C<4;C++){const A=C*.25+.06;_?n.box(m+A,g+.04,p-.16,m+A+.1,g+.06,p+.16,f):n.box(m-.16,g+.04,p+A,m+.16,g+.06,p+A+.1,f)}}for(const C of[-.1,.1])_?n.box(m,g+.06,p+C-.015,M,g+.09,p+C+.015,d):n.box(m+C-.015,g+.06,p,m+C+.015,g+.09,S,d)}}function Gc(n,t,e,i,s=0){const r=e+.5,a=i+.5,o=T("#8a929e"),l=s+.95;for(const[v,m]of[[-1,-1],[1,-1],[1,1],[-1,1]]){const p=r+v*.1,M=a+m*.1;n.quad([p-.012,s,M],[p+.012,s,M],[r+v*.025+.012,l,a+m*.025],[r+v*.025-.012,l,a+m*.025],[v,0,m],o)}n.box(r-.2,l-.04,a-.02,r+.2,l,a+.02,o),n.box(r-.02,l-.04,a-.2,r+.02,l,a+.2,o);const c=T("#30343c"),[h,u,f,d]=[t.cond(e,i-1),t.cond(e+1,i),t.cond(e,i+1),t.cond(e-1,i)],g=l-.03;for(const v of[-.16,.16])u&&n.box(r,g-.06,a+v-.006,e+1,g-.05,a+v+.006,c,{ao:1}),d&&n.box(e,g-.06,a+v-.006,r,g-.05,a+v+.006,c,{ao:1}),f&&n.box(r+v-.006,g-.06,a,r+v+.006,g-.05,i+1,c,{ao:1}),h&&n.box(r+v-.006,g-.06,i,r+v+.006,g-.05,a,c,{ao:1})}function UA(n,t,e,i,s){const r=T("#b8bcc4"),a=T("#d0d0d4"),o=T("#d84a3a"),l=s===rn||s===as||s>=Si&&s<=Si+3;if(Sr(s)||s===rn||s===Mn||s===as||s===Ys){if(n.box(e,.32-.1,i,e+1,.32,i+1,r),Tv(n,t,e,i,.32-.03),(e+i)%2===0&&n.box(e+.4,-.5,i+.4,e+.6,.32-.1,i+.6,a),l)for(const h of[i+.02,i+.94])n.box(e,.32+.05,h,e+1,.32+.1,h+.04,o),n.box(e+.45,.32,h,e+.55,.32+.35,h+.04,o);else for(const h of[e+.02,e+.94])n.box(h,.32+.05,i,h+.04,.32+.1,i+1,o),n.box(h,.32,i+.45,h+.04,.32+.35,i+.55,o);return}if(s===In||s===ki){n.box(e,.3-.1,i,e+1,.3,i+1,T("#8a8478")),(e+i)%2===0&&n.box(e+.4,-.5,i+.4,e+.6,.3-.1,i+.6,a),Xu(n,t,e,i,!1,.3);return}n.cyl(e+.5,i+.5,-.4,.04,.18,.18,8,T("#c8c8c8")),Gc(n,t,e,i,.04)}function un(n,t,e,i,s,r){const a=t-1,o=e-1,l={x0:a,z0:o,x1:a+i,z1:o+i,cx:a+i/2,cz:o+i/2};return s[1]>s[0]*1.15&&s[1]>s[2]*1.15&&(n.mark=-2),n.box(l.x0,0,l.z0,l.x1,.02,l.z1,s,{ao:1}),n.mark=0,r&&Wu(n,l.x0+.02,l.z0+.02,l.x1-.02,l.z1-.02,.02,r),l}function Wn(n,t,e,i,s,r,a,o,l,c=0){const u=Math.floor(l*5),f=L=>({kind:L,cw:L===2?.27:.14,fh:.16,tint:u});let d=.02;if(r<=7)return n.box(t,d,e,i,d+r*.16,s,a,{top:Ve(a,.82),win:f(o)}),d+=r*.16,Wu(n,t,e,i,s,d,Ve(a,.9)),im(n,t,e,i,s,d,l),d;const g=r>18?3:2,v=o===2?T("#e8eaee"):Ve(a,.95);n.box(t,d,e,i,d+g*.16,s,v,{top:T("#b8bcc4"),win:f(3)}),d+=g*.16;const m=i-t,p=s-e,M=Math.min(m,p)*(r>18?.2:.1);let S=t+M,_=e+M,C=i-M,A=s-M;const R=r-g,P=r>14?Math.max(2,Math.round(R*.22)):0,y=R-P,E=o===2?Ve(a,1):a;if(n.box(S,d,_,C,d+y*.16,A,E,{top:Ve(E,.8),win:f(o)}),d+=y*.16,P){n.box(S-.03,d,_-.03,C+.03,d+.05,A+.03,Ve(E,.85)),d+=.05;const L=Math.min(C-S,A-_)*.14;S+=L,_+=L,C-=L,A-=L,n.box(S,d,_,C,d+P*.16,A,E,{top:Ve(E,.8),win:f(o)}),d+=P*.16}if(Wu(n,S,_,C,A,d,Ve(E,.9)),c===1)n.box((S+C)/2-.15,d,(_+A)/2-.15,(S+C)/2+.15,d+.25,(_+A)/2+.15,Ve(E,.9)),n.cyl((S+C)/2,(_+A)/2,d+.25,d+1,.05,0,6,T("#e8e8f0")),d+=1;else if(c===2){const L=Math.min(C-S,A-_)*.36;n.cyl((S+C)/2,(_+A)/2,d,d+.03,L,L,12,T("#3a3a40")),n.box((S+C)/2-.04,d+.03,(_+A)/2-.12,(S+C)/2+.04,d+.035,(_+A)/2+.12,T("#f0f0f0"),{ao:1})}else im(n,S,_,C,A,d,l);return d}function OA(n,t,e,i,s){const r=De($d,s),a=De(CA,s*7),o=.32*i,l=.26*i,c=.22*i,h=s>.5,[u,f]=h?[o,l]:[l,o];return n.box(t-u,0,e-f,t+u,c,e+f,r,{win:{kind:1,cw:.14,fh:.12}}),n.roof(t-u-.03,c,e-f-.03,t+u+.03,e+f+.03,.16*i,a,h,r),n.box(t+u*.4,c,e-.03,t+u*.4+.05,c+.14*i,e+.03,T("#8a6a5a")),c+.16*i}const wc=[PA,$d,[T("#f6e2c8"),T("#e2ecf2"),T("#f2dcd2")],[T("#f4f4f6"),T("#dce8f0")]];function NA(n,t,e,i,s,r){const a=t.rand(e,i,7),o=i*1e3+e;let l=.3;if(s===js){const c=un(n,e,i,3,T("#90d468"));let h=0;for(let u=-1;u<=1;u++)for(let f=-1;f<=1;f++){if(!f&&!u)continue;const d=t.val(e+f,i+u);if(d>=jo&&d<=uh){h++;const g=t.rand(e+f,i+u,3);l=Math.max(l,OA(n,e+f+.5,i+u+.5,.9+(d-jo)%4*.12,g)),pi(n,e+f+.15,i+u+.82,.6,g*3)}}h||Uf(n,c.cx,c.cz,T("#4ad36a")),n.box(c.cx-.12,.02,c.cz-.12,c.cx+.12,.03,c.cz+.12,T("#d8d2c0"),{ao:1})}else if(s>=Pr&&s<ka-4){const c=Math.floor((s-Pr)/9),h=c>>2,u=c&3,f=un(n,e,i,3,h>=2?T("#8ad060"):T("#a8b8a0"),T("#d8d8d0")),d=De(wc[h],a),g=h>=3?2:1;if(u===0){for(let v=0;v<3;v++){const m=f.x0+.25+v*.85;l=Math.max(l,Wn(n,m,f.z0+.4,m+.65,f.z0+1.6,2,De(wc[h],a*(v+3)),1,a,0))}for(let v=0;v<3;v++)pi(n,f.x0+.5+v*.9,f.z1-.5,.9,t.rand(e,i,v+30))}else u===1?(l=Wn(n,f.x0+.3,f.z0+.3,f.x1-.3,f.z0+1.6,4,d,g,a),l=Math.max(l,Wn(n,f.x0+.3,f.z0+1.8,f.x0+1.4,f.z1-.3,3,De(wc[h],a*5),1,a*3)),pi(n,f.x1-.6,f.z1-.6,1.1,a*9),ma(n,f.x1-.5,f.z0+2.2,!0,De(cr,a*4))):u===2?(l=Wn(n,f.x0+.25,f.z0+.25,f.x0+1.35,f.z1-.25,9,d,g,a),l=Math.max(l,Wn(n,f.x0+1.65,f.z0+.4,f.x1-.25,f.z0+1.5,7,De(wc[h],a*7),g,a*2)),pi(n,f.x1-.5,f.z1-.5,1.1,a*9)):l=Wn(n,f.x0+.3,f.z0+.3,f.x1-.3,f.z1-.3,16+Math.floor(a*8)+h*2,d,g,a,a>.6?2:0)}else if(s===ka){const c=un(n,e,i,3,T("#b8c8b0"));l=Wn(n,c.x0+.3,c.z0+.3,c.x1-.3,c.z0+1.7,6,T("#f4f4f4"),1,a,2),Wn(n,c.x0+.3,c.z0+1.7,c.x0+1.5,c.z1-.3,3,T("#e8eef4"),1,a),n.box(c.x1-1.1,l,c.z0+.9,c.x1-.9,l+.02,c.z0+1.1,T("#e83a3a"))}else if(s===s1){const c=un(n,e,i,3,T("#8ad060")),h=T("#d8d0c0");n.box(c.x0+.6,.02,c.z0+.9,c.x1-.6,.6,c.z1-.7,h,{win:{kind:1,cw:.25,fh:.4}}),n.roof(c.x0+.55,.6,c.z0+.85,c.x1-.55,c.z1-.65,.35,T("#5a6a8a"),!1,h),n.box(c.cx-.22,.02,c.z0+.4,c.cx+.22,1.1,c.z0+.9,h),n.cyl(c.cx,c.z0+.65,1.1,1.7,.2,0,4,T("#5a6a8a")),l=1.7}else if(s===dh){const c=un(n,e,i,3,T("#b8bcc4"));Uf(n,c.cx,c.cz,T("#4a9aff"))}else if(s>=Zc&&s<rl){const c=Math.floor((s-Zc)/9),h=Math.floor(c/5),u=c%5,f=un(n,e,i,3,T("#c4c6cc"),T("#e0e0e4")),d=h>=2?De(LA,a):De(bv,a);if(u===0){for(let g=0;g<3;g++){const v=f.x0+.15+g*.9,m=De($d,t.rand(e,i,g));n.box(v,.02,f.z0+.2,v+.8,.42,f.z0+1.1,m,{win:{kind:3,cw:.38,fh:.36}}),n.quad([v,.36,f.z0+1.1],[v+.8,.36,f.z0+1.1],[v+.8,.28,f.z0+1.35],[v,.28,f.z0+1.35],[0,.8,.6],De(cr,t.rand(e,i,g+5))),n.box(v+.15,.42,f.z0+.25,v+.65,.55,f.z0+.3,De(cr,t.rand(e,i,g+9)))}for(let g=0;g<4;g++)t.rand(e,i,g+20)>.35&&ma(n,f.x0+.4+g*.6,f.z1-.5,!1,De(cr,t.rand(e,i,g+40)));l=.55}else if(u===1){l=Wn(n,f.x0+.25,f.z0+.25,f.x1-.25,f.z0+1.7,3,d,h>=2?2:1,a),n.box(f.x0+.25,.02,f.z0+1.7,f.x1-.25,.3,f.z0+1.8,De(cr,a));for(let g=0;g<3;g++)ma(n,f.x0+.6+g*.8,f.z1-.45,!1,De(cr,t.rand(e,i,g+40)))}else u===2?l=Wn(n,f.x0+.3,f.z0+.3,f.x1-.3,f.z1-.3,8+h,d,h>=1?2:1,a):u===3?l=Wn(n,f.x0+.35,f.z0+.35,f.x1-.35,f.z1-.35,15+h*2,d,2,a,a>.5?2:0):l=Wn(n,f.x0+.3,f.z0+.3,f.x1-.3,f.z1-.3,24+h*3+Math.floor(a*6),d,2,a,1)}else if(s===ph){const c=un(n,e,i,3,T("#c8c0a8"));Uf(n,c.cx,c.cz,T("#ffc83a"))}else if(s>=Lr&&s<ls){const h=Math.floor((s-Lr)/9)&3,u=un(n,e,i,3,T("#b0aca0")),f=De([T("#c8c4b8"),T("#b8c0c8"),T("#d8c8a8")],a);if(h===0){n.box(u.x0+.3,.02,u.z0+.3,u.x0+1.6,.4,u.z0+1.4,f,{win:{kind:1,cw:.3,fh:.3}}),n.roof(u.x0+.28,.4,u.z0+.28,u.x0+1.62,u.z0+1.42,.15,T("#7a8088"));for(let d=0;d<4;d++)n.box(u.x0+1.9+d%2*.3,.02,u.z0+1.8+Math.floor(d/2)*.3,u.x0+2.15+d%2*.3,.2,u.z0+2.05+Math.floor(d/2)*.3,T("#a87a4a"));l=.55}else if(h===1)n.box(u.x0+.2,.02,u.z0+.3,u.x1-.8,.55,u.z1-.3,f,{win:{kind:1,cw:.4,fh:.4}}),n.cyl(u.x1-.45,u.z0+.7,.02,.7,.3,.3,10,T("#e0e0e0")),n.cyl(u.x1-.45,u.z1-.7,.02,.5,.25,.25,10,T("#d84a3a")),l=.7;else{const d=u.x1-(h===3?.3:.9);n.box(u.x0+.2,.02,u.z0+.3,d,.6,u.z1-.3,f,{win:{kind:1,cw:.4,fh:.45}});for(let v=0;v<4;v++){const m=u.z0+.3+v*((u.z1-u.z0-.6)/4),p=(u.z1-u.z0-.6)/4;n.quad([u.x0+.2,.6,m],[d,.6,m],[d,.85,m+p],[u.x0+.2,.85,m+p],[0,.8,-.6],T("#8a9098")),n.quad([u.x0+.2,.6,m+p],[d,.6,m+p],[d,.85,m+p],[u.x0+.2,.85,m+p],[0,0,1],T("#9ac8e8"))}const g=h===3?2:1;for(let v=0;v<g;v++){const m=h===3?u.x0+.6+v*1.3:u.x1-.45,p=h===3?u.z0+.15:u.z0+.6;n.cyl(m,p,.02,1.8,.14,.1,8,T("#c84a3a")),n.cyl(m,p,1.3,1.45,.125,.12,8,T("#f0f0f0"),{cap:!1}),t.emit("smoke",m,1.85,p)}h===2&&n.cyl(u.x1-.45,u.z1-.7,.02,.6,.28,.28,10,T("#d8d8d8")),l=1.9}}else if(s===mh){const c=un(n,e,i,3,T("#b8bcc4"));l=Wn(n,c.x0+.3,c.z0+.3,c.x1-.3,c.z0+1.6,3,T("#e8eef8"),1,a),n.box(c.x0+.3,l,c.z0+.3,c.x1-.3,l+.06,c.z0+1.6,T("#2a5ad8")),n.box(c.cx-.5,.02,c.z0+1.6,c.cx+.5,.35,c.z0+1.7,T("#2a5ad8")),n.cyl(c.x0+.35,c.z1-.4,.02,1,.015,.015,4,T("#ddd")),n.box(c.x0+.36,.8,c.z1-.41,c.x0+.62,.98,c.z1-.39,T("#3a6ae8")),ma(n,c.x1-1,c.z1-.5,!0,T("#f4f4f4")),ma(n,c.x1-.5,c.z1-.5,!0,T("#2a3a8a"))}else if(s===hd){const c=un(n,e,i,3,T("#b8bcc4")),h=T("#c8403a");n.box(c.x0+.25,.02,c.z0+.3,c.x1-.7,.7,c.z1-.6,h,{win:{kind:1,cw:.25,fh:.33}});for(let u=0;u<3;u++)n.box(c.x0+.4+u*.6,.02,c.z1-.62,c.x0+.85+u*.6,.4,c.z1-.58,T("#f0f0f0"));n.box(c.x1-.65,.02,c.z0+.3,c.x1-.25,1.3,c.z0+.7,h,{win:{kind:1,cw:.2,fh:.3}}),ma(n,c.x0+.6,c.z1-.25,!0,T("#e83a2a")),l=1.3}else if(s===Oi||s===gh){const c=un(n,e,i,4,T("#b8bcc4")),h=20;for(let u=0;u<h;u++){const f=u/h*Math.PI*2,d=(u+1)/h*Math.PI*2,g=(m,p,M)=>[c.cx+Math.cos(m)*p*1.15,M,c.cz+Math.sin(m)*p],v=u%2?T("#e84a4a"):T("#f0f0f0");n.quad(g(f,1.05,.05),g(d,1.05,.05),g(d,1.65,.6),g(f,1.65,.6),[0,.7,0],v),n.quad(g(f,1.65,0),g(d,1.65,0),g(d,1.65,.6),g(f,1.65,.6),[Math.cos(f),0,Math.sin(f)],T("#c8ccd4"))}n.cyl(c.cx,c.cz,.02,.05,1.05,1.05,20,T("#4ab84a")),n.box(c.cx-.02,.05,c.cz-.7,c.cx+.02,.055,c.cz+.7,T("#ffffff"),{ao:1});for(const[u,f]of[[c.x0+.2,c.z0+.2],[c.x1-.2,c.z1-.2]])n.box(u-.03,0,f-.03,u+.03,1.4,f+.03,T("#9aa0aa"));l=1.2}else if(s===vi){const c=un(n,e,i,4,T("#a8a49a"));n.box(c.x0+.3,.02,c.z0+1.6,c.x1-.3,1,c.z1-.3,T("#c8c4bc"),{win:{kind:1,cw:.35,fh:.4}}),n.roof(c.x0+.28,1,c.z0+1.58,c.x1-.28,c.z1-.28,.25,T("#6a7078"));for(let h=0;h<2;h++){const u=c.x0+.9+h*1.6;n.cyl(u,c.z0+.8,.02,2.8,.26,.17,10,T("#d8d8d8"));for(const f of[1.6,2.2])n.cyl(u,c.z0+.8,f,f+.2,.22,.21,10,T("#d84a3a"),{cap:!1});t.emit("smoke",u,2.85,c.z0+.8)}n.blob(c.x0+2.4,.1,c.z0+.6,.45,.2,T("#2a2a2e"),1.3,!1),l=2.8}else if(s===ii){const c=un(n,e,i,4,T("#b8bcb0"));for(let h=0;h<2;h++){const u=c.x0+.9+h*1.5,f=c.z0+.9,d=T("#e4e2dc");n.cyl(u,f,.02,.9,.62,.42,14,d,{cap:!1}),n.cyl(u,f,.9,1.6,.42,.5,14,d,{cap:!1}),n.cyl(u,f,1.55,1.56,.48,.48,14,T("#6a6a6a")),t.emit("steam",u,1.7,f)}n.cyl(c.cx,c.z1-.9,.02,.7,.55,.55,14,T("#f0f0f0")),n.blob(c.cx,.7,c.z1-.9,.55,.45,T("#e8e8ea"),1.05,!1),l=1.6}else if(s===ts){const c=un(n,e,i,4,T("#9aa0a8"));for(let h=0;h<10;h++){const u=c.x0+.3+h%5*.55,f=c.z0+.4+Math.floor(h/5)*.35,d=1+Math.floor(t.rand(e,i,h)*3);n.box(u,.02,f,u+.45,.02+d*.16,f+.28,De(cr,t.rand(e,i,h+50)),{win:{kind:0,cw:1,fh:1}})}for(let h=0;h<2;h++){const u=c.x0+.9+h*2,f=T("#f0b030");n.box(u-.15,.02,c.z1-1.3,u-.1,1.6,c.z1-1.25,f),n.box(u+.1,.02,c.z1-1.3,u+.15,1.6,c.z1-1.25,f),n.box(u-.15,1.55,c.z1-2,u+.15,1.65,c.z1+.6,f)}n.box(c.x0+.3,.02,c.z1-.9,c.x1-.3,.5,c.z1-.3,T("#c8d0d8"),{win:{kind:1,cw:.4,fh:.4}}),l=1.7}else if(s===Oe){const c=un(n,e,i,6,T("#8ac060"));n.box(c.x0+.2,.02,c.z0+3.9,c.x1-.2,.04,c.z0+4.9,T("#3a3e48"),{ao:1});for(let h=0;h<9;h++)n.box(c.x0+.5+h*.6,.04,c.z0+4.38,c.x0+.8+h*.6,.045,c.z0+4.42,T("#f4f4f4"),{ao:1});n.box(c.x0+.2,.02,c.z0+3.2,c.x1-.2,.03,c.z0+3.6,T("#5a5e68"),{ao:1}),n.box(c.x0+.5,.02,c.z0+.6,c.x1-1.6,.6,c.z0+2.1,T("#e8eef4"),{win:{kind:2,cw:.2,fh:.28}}),n.cyl(c.x0+.5+(c.x1-c.x0-2.1)/2,c.z0+1.35,.6,.66,.9,.9,16,T("#c8d0d8")),n.cyl(c.x1-.9,c.z0+1,.02,2,.16,.14,8,T("#e0e0e0")),n.cyl(c.x1-.9,c.z0+1,2,2.3,.32,.3,8,T("#5a8ab8"),{win:{kind:2,cw:.2,fh:.3}});for(let h=0;h<2;h++)wv(n,c.x0+1.4+h*1.6,.12,c.z0+2.7,.9);l=2.3}else un(n,e,i,r,T("#b8bcc4"));t.top(o,l)}function wv(n,t,e,i,s){const r=T("#f4f6fa");n.box(t-.45*s,e,i-.07*s,t+.45*s,e+.14*s,i+.07*s,r),n.box(t-.1*s,e+.04*s,i-.5*s,t+.12*s,e+.07*s,i+.5*s,T("#d8dce4")),n.box(t-.45*s,e+.1*s,i-.02*s,t-.32*s,e+.32*s,i+.02*s,T("#3a6ae8")),n.box(t-.45*s,e+.08*s,i-.18*s,t-.36*s,e+.1*s,i+.18*s,T("#d8dce4"))}const tl={play:["🛝","playing outside"],nature:["🌻","gardens and nature"],treats:["🍦","ice cream"],animals:["🐾","animals"],books:["📚","books and learning"],music:["🎵","music"],sports:["⚽","sports"],art:["🎨","art and history"],rides:["🎢","rides"]},$o=[{id:"playground",name:"Playground",emoji:"🛝",n:2,cost:200,pop:0,hearts:0,likes:["play"],joy:12,radius:9,visitors:6,blurb:"Slides, swings and a sandpit.",fact:"Playing outside helps kids grow strong and make friends. Swings, slides and climbing are good exercise!"},{id:"garden",name:"Community Garden",emoji:"🌻",n:2,cost:150,pop:0,hearts:0,likes:["nature"],joy:10,radius:9,visitors:4,blurb:"Neighbours grow vegetables and flowers together.",fact:"Plants breathe in the air we breathe out and give back fresh oxygen. Bees visit the flowers to make honey!"},{id:"icecream",name:"Ice Cream Shop",emoji:"🍦",n:1,cost:250,pop:200,hearts:0,likes:["treats"],joy:10,radius:7,visitors:3,blurb:"Every flavour you can think of.",fact:"Shops are businesses. They sell things, pay their workers, and pay taxes that help build the town."},{id:"shelter",name:"Animal Shelter",emoji:"🐶",n:2,cost:400,pop:300,hearts:2,likes:["animals"],joy:10,radius:9,visitors:4,blurb:"Lost and lonely pets find a new home.",fact:"Animal shelters care for pets that need a family. Adopting a pet is a big, kind job: they need food, walks and love every day."},{id:"library",name:"Library",emoji:"📚",n:2,cost:600,pop:500,hearts:0,likes:["books"],joy:12,radius:10,visitors:4,blurb:"Free books for everyone.",fact:"Libraries lend books for free. The town pays for them with taxes, so everyone can read and learn."},{id:"bandstand",name:"Bandstand",emoji:"🎵",n:2,cost:400,pop:800,hearts:0,likes:["music"],joy:10,radius:9,visitors:6,blurb:"Concerts in the park on summer nights.",fact:"Music is made of vibrations. When a drum is hit, it shakes the air, and our ears hear the shaking as sound!"},{id:"sports",name:"Sports Field",emoji:"⚽",n:3,cost:700,pop:1e3,hearts:0,likes:["sports","play"],joy:12,radius:10,visitors:10,blurb:"Football, races and sports day.",fact:"Your heart is a muscle. Running and playing makes it stronger, just like your legs!"},{id:"school",name:"School",emoji:"🏫",n:3,cost:1e3,pop:1200,hearts:0,likes:["books","play"],joy:14,radius:12,visitors:8,blurb:"Where the town's kids learn and play.",fact:"Teachers, buses and books for a school are paid for by the whole town, so every child can learn."},{id:"pool",name:"Swimming Pool",emoji:"🏊",n:2,cost:900,pop:2e3,hearts:0,likes:["sports","play"],joy:12,radius:10,visitors:8,blurb:"Splash, swim and dive.",fact:"Lifeguards keep swimmers safe. Always swim where a grown-up can see you!"},{id:"museum",name:"Museum",emoji:"🦕",n:3,cost:2500,pop:4e3,hearts:5,likes:["art","books"],joy:14,radius:12,visitors:8,blurb:"Dinosaurs, paintings and treasures from long ago.",fact:"Dinosaurs lived millions of years ago. We know about them from fossils: bones that slowly turned to stone."},{id:"zoo",name:"Zoo",emoji:"🦒",n:4,cost:4e3,pop:6e3,hearts:10,likes:["animals","nature"],joy:16,radius:14,visitors:14,blurb:"Giraffes, elephants, penguins and lions.",fact:"A giraffe's neck has 7 bones, the same number as yours! Theirs are just much, much longer."},{id:"themepark",name:"Theme Park",emoji:"🎢",n:4,cost:6e3,pop:1e4,hearts:20,likes:["rides","play"],joy:18,radius:16,visitors:18,blurb:"A rollercoaster, a big wheel and a carousel!",fact:"A rollercoaster has no engine on the hills. It's pulled up the first hill, then gravity pulls it down and swaps height for speed!"}],sn=Object.fromEntries($o.map(n=>[n.id,n]));function Ae(n,t,e,i,s){const r=new D(e[0]-t[0],e[1]-t[1],e[2]-t[2]),a=r.length();if(a<1e-4)return;r.divideScalar(a);const o=Math.abs(r.y)>.9?new D(1,0,0):new D(0,1,0),l=new D().crossVectors(r,o).normalize().multiplyScalar(i/2),c=new D().crossVectors(r,l).normalize().multiplyScalar(i/2),h=(f,d,g)=>[f[0]+l.x*d+c.x*g,f[1]+l.y*d+c.y*g,f[2]+l.z*d+c.z*g],u=[[1,1,1,-1],[1,-1,-1,-1],[-1,-1,-1,1],[-1,1,1,1]];for(const[f,d,g,v]of u){const m=new D().addScaledVector(l,f+g).addScaledVector(c,d+v).normalize();n.quad(h(t,f,d),h(t,g,v),h(e,g,v),h(e,f,d),[m.x,m.y,m.z],s)}}function Jn(n,t,e,i,s,r=!1){r&&(n.mark=-2),n.box(t+.02,0,e+.02,t+i-.02,.03,e+i-.02,s,{ao:1}),n.mark=0}function ga(n,t,e,i,s,r,a=.14){for(const[o,l,c,h]of[[t,e,i,e],[t,s,i,s],[t,e,t,s],[i,e,i,s]]){n.box(Math.min(o,c)-.012,a-.03,Math.min(l,h)-.012,Math.max(o,c)+.012,a,Math.max(l,h)+.012,r);const u=Math.hypot(c-o,h-l),f=Math.max(1,Math.round(u/.25));for(let d=0;d<=f;d++){const g=o+(c-o)*d/f,v=l+(h-l)*d/f;n.box(g-.015,.02,v-.015,g+.015,a+.02,v+.015,r)}}}function Of(n,t,e,i){const s=T("#a0683a");n.box(t-.12,.05,e-.03,t+.12,.07,e+.03,s),n.box(t-.02,.02,e-.02,t+.02,.05,e+.02,T("#555"))}function Nf(n,t,e,i){n.box(t-.008,.02,e-.008,t+.008,.26,e+.008,T("#ddd")),n.cyl(t,e,.22,.3,.16,0,8,i)}function Wc(n,t,e,i,s=1){n.box(t-.025*s,.02,e-.02*s,t+.025*s,.1*s,e+.02*s,i),n.box(t-.02*s,.1*s,e-.02*s,t+.02*s,.14*s,e+.02*s,T("#e8b890"))}const xr=["#e84a4a","#3a8ae8","#f0b030","#4ac07a","#c85ad0","#ff8a3a","#3ac8d8"].map(T);function Av(n,t,e){const s=n+.45,r=t+.45,a=n+e-.45,o=t+e*.62;return new _A([new D(s,.35,o),new D(s,1.6,r+(o-r)*.45),new D(s+.3,1.75,r),new D((s+a)/2,.45,r),new D(a-.4,1.05,r),new D(a,.9,r+.6),new D(a,.35,(r+o)/2),new D(a-.3,.7,o),new D((s+a)/2,.3,o)],!0)}function FA(n,t,e){const s=sn[t.id].n,r=t.x,a=t.y,o=r+s/2,l=a+s/2,c=T("#86d05a");switch(t.id){case"playground":{Jn(n,r,a,s,c,!0),n.box(r+.2,.03,a+.2,r+1.8,.045,a+1.3,T("#f0dca0"),{ao:1}),n.box(r+.35,.03,a+.35,r+.65,.45,a+.65,T("#3a8ae8")),n.box(r+.32,.45,a+.32,r+.68,.5,a+.68,T("#f0b030")),n.quad([r+.65,.45,a+.4],[r+1.25,.06,a+.4],[r+1.25,.06,a+.6],[r+.65,.45,a+.6],[.5,.8,0],T("#e84a4a"));const h=T("#c83a3a");Ae(n,[r+1,.03,a+1],[r+1.1,.5,a+1.05],.03,h),Ae(n,[r+1.2,.03,a+1.1],[r+1.1,.5,a+1.05],.03,h),Ae(n,[r+1.7,.03,a+1],[r+1.6,.5,a+1.05],.03,h),Ae(n,[r+1.5,.03,a+1.1],[r+1.6,.5,a+1.05],.03,h),Ae(n,[r+1.1,.5,a+1.05],[r+1.6,.5,a+1.05],.03,h);for(const u of[1.25,1.45])Ae(n,[r+u,.5,a+1.05],[r+u,.16,a+1.05],.008,T("#444")),n.box(r+u-.05,.14,a+1.02,r+u+.05,.16,a+1.08,T("#2a2a2a"));Ae(n,[r+.3,.06,a+1.6],[r+.9,.2,a+1.6],.06,T("#4ac07a")),n.cyl(r+.6,a+1.6,.03,.12,.05,.03,6,T("#666")),n.cyl(r+1.45,a+1.55,.03,.3,.3,.05,8,T("#f0b030"),{cap:!1}),pi(n,r+.2,a+1.85,.9,e*3),pi(n,r+1.85,a+.25,.9,e*7),Of(n,r+1,a+1.85);break}case"garden":{Jn(n,r,a,s,T("#7ac050"),!0);const h=T("#7a5232"),u=["#e84a3a","#ff8a2a","#4ab83a","#f0d030","#c85ad0","#3a9a3a"].map(T);for(let f=0;f<4;f++){const d=a+.25+f*.38;n.box(r+.2,.03,d,r+1.4,.09,d+.26,h);for(let g=0;g<6;g++)n.blob(r+.3+g*.2,.13,d+.13,.06,.05,u[(f*2+g)%u.length],1.1,!1)}for(let f=0;f<4;f++){const d=r+1.6+f%2*.18,g=a+.3+f*.32;n.box(d-.01,.03,g-.01,d+.01,.42,g+.01,T("#3a8a2a")),n.cyl(d,g,.42,.45,.07,.07,8,T("#ffd23a"),{top:T("#7a4a1a")})}n.box(r+1.5,.03,a+1.45,r+1.9,.33,a+1.85,T("#a8683a")),n.roof(r+1.47,.33,a+1.42,r+1.93,a+1.88,.15,T("#4a8a5a")),ga(n,r+.08,a+.08,r+s-.08,a+s-.08,T("#f4ead8"),.12);break}case"icecream":{Jn(n,r,a,1,T("#d8d4cc")),n.box(r+.2,.03,a+.15,r+.8,.42,a+.6,T("#ffc8dc"),{win:{kind:3,cw:.3,fh:.38}});for(let h=0;h<6;h++){const u=r+.2+h*.1;n.quad([u,.4,a+.6],[u+.1,.4,a+.6],[u+.1,.32,a+.78],[u,.32,a+.78],[0,.8,.6],h%2?T("#ffffff"):T("#ff5a8a"))}n.cyl(r+.5,a+.38,.42,.8,0,.12,8,T("#e8b060")),n.blob(r+.5,.86,a+.38,.14,.12,T("#ff8ab8"),1.1,!1),n.blob(r+.5,.98,a+.38,.1,.09,T("#fff4e0"),1.1,!1),n.blob(r+.52,1.07,a+.38,.04,.04,T("#e83a3a"),1.1,!1),Nf(n,r+.25,a+.85,T("#5ac8f0")),Nf(n,r+.75,a+.85,T("#ffd23a"));break}case"shelter":{Jn(n,r,a,s,c,!0),n.box(r+.2,.03,a+.2,r+1.3,.45,a+.9,T("#f6e2b8"),{win:{kind:1,cw:.2,fh:.2}}),n.roof(r+.17,.45,a+.17,r+1.33,a+.93,.25,T("#d85a3a")),n.box(r+1.35,.03,a+.4,r+1.38,.6,a+.43,T("#666")),n.cyl(r+1.37,a+.55,.6,.62,.15,.15,10,T("#ffffff"),{top:T("#5aa8e8")}),ga(n,r+.15,a+1.05,r+1.85,a+1.85,T("#ffffff"),.12);const h=["#a8683a","#f4f0e8","#3a2a1a","#d8a860"].map(T);for(let u=0;u<4;u++){const f=r+.4+u*.35,d=a+1.35+u%2*.25;n.box(f-.07,.07,d-.035,f+.07,.13,d+.035,h[u]),n.box(f+.05,.11,d-.03,f+.11,.17,d+.03,h[u]);for(const g of[-.05,.05])n.box(f+g-.01,.03,d-.02,f+g+.01,.07,d+.02,h[u])}n.box(r+1.55,.03,a+1.15,r+1.8,.22,a+1.4,T("#c84a3a")),n.roof(r+1.53,.22,a+1.13,r+1.82,a+1.42,.1,T("#8a3a2a")),n.blob(r+1.2,.07,a+1.7,.035,.035,T("#f0e030"),1.1,!1);break}case"library":{Jn(n,r,a,s,c,!0);const h=T("#f0e8d6");n.box(r+.25,.03,a+.25,r+1.75,.62,a+1.25,h,{win:{kind:1,cw:.25,fh:.3}}),n.roof(r+.22,.62,a+.22,r+1.78,a+1.28,.22,T("#5a7a9a"),!0,h);for(let u=0;u<3;u++)n.box(r+.45-u*.04,.03,a+1.25,r+1.55+u*.04,.12-u*.04,a+1.35+u*.07,T("#d8d0c0"));for(let u=0;u<5;u++)n.cyl(r+.5+u*.25,a+1.3,.12,.6,.04,.04,8,T("#ffffff"));n.box(r+.42,.6,a+1.24,r+1.58,.66,a+1.36,h),n.box(r+.8,.67,a+1.31,r+1.2,.8,a+1.33,T("#3a6ae8")),pi(n,r+.2,a+1.75,1,e*5),pi(n,r+1.8,a+1.75,1,e*9),Of(n,r+1,a+1.8);break}case"bandstand":{Jn(n,r,a,s,c,!0),n.cyl(o,l,.03,.12,.55,.55,8,T("#f4f0e8"));for(let h=0;h<8;h++){const u=h/8*Math.PI*2;n.box(o+Math.cos(u)*.5-.02,.12,l+Math.sin(u)*.5-.02,o+Math.cos(u)*.5+.02,.55,l+Math.sin(u)*.5+.02,T("#ffffff"))}n.cyl(o,l,.55,.85,.62,0,8,T("#3a8a6a"));for(let h=0;h<4;h++)Wc(n,o-.25+h*.17,l+h%2*.12,xr[h],1.2);for(let h=0;h<4;h++)Of(n,r+.3+h*.45,a+1.85);break}case"sports":{Jn(n,r,a,s,T("#5ab848"),!0);const h=T("#ffffff"),u=.025;n.box(r+.25,.03,a+.35,r+2.75,.035,a+.35+u,h,{ao:1}),n.box(r+.25,.03,a+2.15,r+2.75,.035,a+2.15+u,h,{ao:1}),n.box(r+.25,.03,a+.35,r+.25+u,.035,a+2.17,h,{ao:1}),n.box(r+2.73,.03,a+.35,r+2.75,.035,a+2.17,h,{ao:1}),n.box(r+1.49,.03,a+.35,r+1.51,.035,a+2.17,h,{ao:1}),n.cyl(r+1.5,a+1.26,.03,.036,.3,.3,16,T("#5ab848"),{top:T("#5ab848")});for(const f of[.25,2.75])Ae(n,[r+f,.03,a+1],[r+f,.25,a+1],.025,h),Ae(n,[r+f,.03,a+1.5],[r+f,.25,a+1.5],.025,h),Ae(n,[r+f,.25,a+1],[r+f,.25,a+1.5],.025,h);for(let f=0;f<3;f++)n.box(r+.5,.03,a+2.4+f*.15,r+2.5,.1+f*.1,a+2.55+f*.15,f%2?T("#3a6ae8"):T("#e84a4a"));for(let f=0;f<8;f++)Wc(n,r+.5+f*.28,a+.7+f*37%13*.1,f<4?T("#e84a4a"):T("#3a6ae8"));break}case"school":{Jn(n,r,a,s,T("#c8c4bc"));const h=T("#c86a4a");n.box(r+.2,.03,a+.2,r+2.8,.7,a+1,h,{win:{kind:1,cw:.22,fh:.32}}),n.box(r+.2,.03,a+1,r+1,.7,a+2,h,{win:{kind:1,cw:.22,fh:.32}}),n.box(r+.17,.7,a+.17,r+2.83,.76,a+1.03,T("#e8e0d0")),n.box(r+.17,.7,a+1,r+1.03,.76,a+2.03,T("#e8e0d0")),n.box(r+1.35,.03,a+.95,r+1.75,1.1,a+1.15,T("#e8e0d0")),n.cyl(r+1.55,a+1.16,.85,.86,.12,.12,12,T("#ffffff")),n.roof(r+1.3,1.1,a+.9,r+1.8,a+1.2,.25,T("#3a5a8a"),!1),n.box(r+1.2,.03,a+1.4,r+2.7,.04,a+2.7,T("#e8704a"),{ao:1}),n.box(r+1.4,.04,a+2,r+2.5,.045,a+2.03,T("#ffffff"),{ao:1}),n.box(r+2.9,.03,a+1.25,r+2.92,.9,a+1.27,T("#ddd")),n.box(r+2.92,.74,a+1.26,r+3.1,.86,a+1.27,T("#3a6ae8")),n.box(r+.25,.04,a+2.3,r+.95,.24,a+2.55,T("#ffc81a"),{win:{kind:1,cw:.1,fh:.18}}),n.box(r+.25,.08,a+2.29,r+.95,.1,a+2.56,T("#2a2a2a"));for(let u=0;u<6;u++)Wc(n,r+1.4+u%3*.4,a+1.6+Math.floor(u/3)*.6,xr[u],.8);break}case"pool":{Jn(n,r,a,s,T("#e8e2d4")),n.box(r+.25,.03,a+.3,r+1.75,.05,a+1.3,T("#3ac8f0"),{ao:1});for(let h=1;h<4;h++)n.box(r+.25,.05,a+.3+h*.25,r+1.75,.055,a+.31+h*.25,T("#ffffff"),{ao:1});n.box(r+.25,.03,a+.25,r+1.75,.07,a+.3,T("#ffffff")),n.box(r+1.6,.03,a+1.45,r+1.9,.6,a+1.75,T("#ffd23a")),n.quad([r+1.6,.55,a+1.5],[r+1.2,.06,a+1.2],[r+1.3,.06,a+1.15],[r+1.65,.55,a+1.45],[0,.8,.4],T("#e84a4a"));for(let h=0;h<3;h++)Nf(n,r+.35+h*.4,a+1.6,xr[h+2]);for(let h=0;h<4;h++)n.box(r+.4+h*.32,.03,a+.6+h%2*.3,r+.48+h*.32,.07,a+.66+h%2*.3,T("#e8b890"));break}case"museum":{Jn(n,r,a,s,T("#d8d4cc"));const h=T("#f4f0e6");n.box(r+.3,.03,a+.25,r+2.7,.75,a+1.6,h,{win:{kind:1,cw:.35,fh:.4}}),n.box(r+.27,.75,a+.22,r+2.73,.82,a+1.63,T("#e0d8c8")),n.cyl(o,a+.92,.82,1,.55,.55,16,h),n.blob(o,1,a+.92,.55,.45,T("#7ab8c8"),1.1,!1);for(let f=0;f<6;f++)n.cyl(r+.6+f*.36,a+1.68,.1,.75,.05,.05,8,T("#ffffff"));n.roof(r+.45,.82,a+1.55,r+2.55,a+1.8,.2,h,!0,h);for(let f=0;f<3;f++)n.box(r+.5-f*.05,.03,a+1.65,r+2.5+f*.05,.12-f*.04,a+1.78+f*.08,T("#d8d0c0"));const u=T("#f6f0dc");Ae(n,[r+.9,.4,a+2.45],[r+1.8,.45,a+2.45],.12,u),Ae(n,[r+1.8,.45,a+2.45],[r+2.3,1.15,a+2.45],.07,u),Ae(n,[r+.9,.4,a+2.45],[r+.35,.15,a+2.45],.06,u),n.box(r+2.25,1.12,a+2.4,r+2.45,1.22,a+2.5,u);for(const f of[1.05,1.65])for(const d of[-.08,.08])Ae(n,[r+f,.4,a+2.45+d],[r+f,.03,a+2.45+d],.05,u);n.box(r+.7,.03,a+2.25,r+2.4,.06,a+2.65,T("#a89878"));break}case"zoo":{Jn(n,r,a,s,T("#7ec85a"),!0),n.box(r+1.85,.03,a+.1,r+2.15,.04,a+3.9,T("#e8d8b0"),{ao:1}),n.box(r+.1,.03,a+1.85,r+3.9,.04,a+2.15,T("#e8d8b0"),{ao:1}),ga(n,r+.15,a+.15,r+1.75,a+1.75,T("#a8783a"),.12);for(let h=0;h<2;h++){const u=r+.6+h*.6,f=a+.7+h*.4,d=T("#f0c040");n.box(u-.15,.3,f-.07,u+.15,.45,f+.07,d);for(const g of[-.11,.11])for(const v of[-.04,.04])n.box(u+g-.02,.03,f+v-.02,u+g+.02,.3,f+v+.02,d);Ae(n,[u+.12,.42,f],[u+.3,.95,f],.06,d),n.box(u+.27,.92,f-.04,u+.42,1,f+.04,d);for(let g=0;g<4;g++)n.box(u-.12+g*.07,.45,f-.04,u-.08+g*.07,.452,f+0,T("#8a5a2a"))}pi(n,r+1.4,a+.4,1.3,e*3,!0),ga(n,r+2.25,a+.15,r+3.85,a+1.75,T("#a8783a"),.12);for(let h=0;h<2;h++){const u=r+2.8+h*.55,f=a+.8+h*.35,d=T("#9aa0aa"),g=h?.75:1;n.blob(u,.32*g,f,.22*g,.17*g,d,1.05,!1),n.blob(u+.2*g,.38*g,f,.1*g,.1*g,d,1.05,!1),Ae(n,[u+.28*g,.36*g,f],[u+.33*g,.1*g,f],.04*g,d);for(const v of[-.12,.12])for(const m of[-.08,.08])n.box(u+(v-.03)*g,.03,f+(m-.03)*g,u+(v+.03)*g,.22*g,f+(m+.03)*g,d)}n.cyl(r+2.6,a+1.4,0,.035,.25,.25,10,T("#5ab8e0")),n.box(r+.25,0,a+2.35,r+1.4,.035,a+3.4,T("#5ac8f0"),{ao:1}),n.box(r+1,.03,a+2.9,r+1.65,.15,a+3.6,T("#f4f8fc"));for(let h=0;h<5;h++){const u=r+1.1+h%3*.16,f=a+3+Math.floor(h/3)*.22;n.box(u-.035,.15,f-.03,u+.035,.28,f+.03,T("#20242c")),n.box(u-.025,.16,f+.03,u+.025,.25,f+.032,T("#ffffff")),n.box(u-.01,.24,f+.03,u+.01,.25,f+.06,T("#ff9a2a"))}ga(n,r+.15,a+2.25,r+1.75,a+3.85,T("#ffffff"),.1),ga(n,r+2.25,a+2.25,r+3.85,a+3.85,T("#a8783a"),.12),n.blob(r+3.2,.1,a+3.2,.4,.25,T("#b8a088"),1.05,!1);for(let h=0;h<2;h++){const u=r+2.7+h*.5,f=a+2.7+h*.5,d=T("#e8a848");n.box(u-.12,.12+h*.2,f-.06,u+.12,.22+h*.2,f+.06,d),n.blob(u+.15,.24+h*.2,f,.08,.08,h?d:T("#a85a2a"),1.05,!1)}pi(n,r+3.6,a+2.5,1.2,e*13,!0),n.box(r+1.75,.03,a+3.88,r+1.82,.6,a+3.95,T("#2a8a5a")),n.box(r+2.18,.03,a+3.88,r+2.25,.6,a+3.95,T("#2a8a5a")),n.box(r+1.7,.55,a+3.86,r+2.3,.72,a+3.97,T("#ffd23a"));break}case"themepark":{Jn(n,r,a,s,T("#e0d8c8"));const h=Av(r,a,s),u=90,f=h.getSpacedPoints(u);for(let p=0;p<u;p++){const M=f[p],S=f[p+1];Ae(n,[M.x,M.y,M.z],[S.x,S.y,S.z],.07,T("#e83a3a")),p%3===0&&Ae(n,[M.x,.03,M.z],[M.x,M.y-.03,M.z],.035,T("#f4f4f4"))}const d=r+s-1,g=a+s-.95;Ae(n,[d-.35,.03,g-.12],[d,1.15,g-.12],.05,T("#e8e8f0")),Ae(n,[d+.35,.03,g-.12],[d,1.15,g-.12],.05,T("#e8e8f0")),Ae(n,[d-.35,.03,g+.12],[d,1.15,g+.12],.05,T("#e8e8f0")),Ae(n,[d+.35,.03,g+.12],[d,1.15,g+.12],.05,T("#e8e8f0"));const v=r+1.05,m=a+s-.95;n.cyl(v,m,.03,.1,.5,.5,14,T("#f4e8d0")),n.cyl(v,m,.1,.5,.05,.05,6,T("#ffd23a"));for(let p=0;p<14;p++){const M=p/14*Math.PI*2,S=(p+1)/14*Math.PI*2,_=p%2?T("#e84a6a"):T("#ffffff");n.tri([v,.78,m],[v+Math.cos(S)*.55,.5,m+Math.sin(S)*.55],[v+Math.cos(M)*.55,.5,m+Math.sin(M)*.55],_)}for(let p=0;p<2;p++){const M=r+1.9+p*.5;n.box(M,.03,a+s-.5,M+.35,.3,a+s-.2,T("#ffffff"),{win:{kind:3,cw:.33,fh:.25}}),n.roof(M-.03,.3,a+s-.53,M+.38,a+s-.17,.12,xr[p+3])}n.box(r+1.6,.03,a+s-.12,r+1.66,.6,a+s-.06,T("#c85ad0")),n.box(r+2.34,.03,a+s-.12,r+2.4,.6,a+s-.06,T("#c85ad0")),n.box(r+1.55,.55,a+s-.14,r+2.45,.72,a+s-.04,T("#ffd23a"));break}}}function kA(n,t){if(n.id!=="themepark")return null;const e=sn[n.id].n,i=new Is,s=p=>{const M=new ur;p(M);const S=new Ge(M.build(),t);return S.castShadow=!0,S},r=n.x+e-1,a=n.y+e-.95,o=new Is;o.position.set(r,1.15,a);const l=.85;o.add(s(p=>{for(let M=0;M<16;M++){const S=M/16*Math.PI*2,_=(M+1)/16*Math.PI*2;Ae(p,[Math.cos(S)*l,Math.sin(S)*l,0],[Math.cos(_)*l,Math.sin(_)*l,0],.04,T("#3a8ae8")),M%2===0&&Ae(p,[0,0,0],[Math.cos(S)*l,Math.sin(S)*l,0],.02,T("#f4f4f4"))}}));const c=[];for(let p=0;p<8;p++){const M=s(S=>{S.box(-.08,-.16,-.08,.08,-.02,.08,xr[p%xr.length]),S.box(-.01,-.02,-.01,.01,.02,.01,T("#888"))});o.add(M),c.push(M)}i.add(o);const h=new Is;h.position.set(n.x+1.05,0,n.y+e-.95);for(let p=0;p<6;p++){const M=p/6*Math.PI*2,S=s(_=>{_.box(-.07,.2,-.03,.07,.28,.03,p%2?T("#ffffff"):T("#f0c040")),_.box(.05,.26,-.025,.1,.34,.025,p%2?T("#ffffff"):T("#f0c040")),_.box(-.005,.1,-.005,.005,.5,.005,T("#ffd23a"))});S.position.set(Math.cos(M)*.38,0,Math.sin(M)*.38),S.rotation.y=-M,h.add(S)}i.add(h);const u=Av(n.x,n.y,e),f=[];for(let p=0;p<3;p++){const M=s(S=>{S.box(-.1,.04,-.07,.1,.13,.07,T(p===0?"#ffd23a":"#3a8ae8")),Wc(S,0,0,xr[p+1],.6)});f.push(M),i.add(M)}const d=new D,g=new D;let v=0,m=0;return{obj:i,tick:p=>{const M=m?Math.min(.1,p-m):0;m=p,o.rotation.z=p*.25;for(let S=0;S<c.length;S++){const _=S/c.length*Math.PI*2;c[S].position.set(Math.cos(_)*l,Math.sin(_)*l,0),c[S].rotation.z=-o.rotation.z}h.rotation.y=-p*.8,u.getPointAt(v,d),v=(v+M*(.05+.1*(1.8-d.y)/1.8))%1;for(let S=0;S<f.length;S++){const _=(v-S*.022+1)%1;u.getPointAt(_,d),u.getTangentAt(_,g);const C=f[S];C.position.copy(d),C.position.y+=.02,C.lookAt(d.x+g.x,d.y+g.y+.02,d.z+g.z),C.rotateY(-Math.PI/2)}}}}const ei=120,Ac=100,va=1023,BA=1024,sm=32768;function zA(n,t,e){let i=Math.imul(n+1013,374761393)^Math.imul(t+7919,668265263)^Math.imul(e+31,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}const di=(n,t)=>n[Math.floor(t*n.length)%n.length],An=n=>Math.round(n).toLocaleString("en-US"),Rc=n=>`${/^[aeiou]/i.test(n)?"an":"a"} ${n}`,VA=["Maya","Lily","Zoe","Ava","Mia","Nora","Isla","Ruby","Leah","Emma","Sofia","Aria","Chloe","Hana","Priya","Amara","Luna","Ivy","Rosa","Kira","Jade","Elsie","Nia","Mei"],HA=["Leo","Sam","Max","Ben","Theo","Jack","Omar","Noah","Eli","Kai","Finn","Ravi","Luca","Milo","Owen","Jamal","Arlo","Hugo","Tom","Diego","Ezra","Ash","Ken","Rafi"],GA=["Anna","Grace","Sara","Lucy","Nina","Clara","Fatima","Ellen","Rachel","Mona","Julia","Kate","Yuki","Bea","Tara","Lena"],WA=["Paul","Mark","David","Chris","Ali","Pete","Marco","Dan","Sean","Raj","Tom","Luis","Hiro","Joe","Nick","Abe"],rm=["Rose","Ruth","Edna","Mabel","Iris","Pearl"],XA=["Joe","Walt","Frank","Bert","Stan","Gus"],$A=["Rivera","Kim","Lopez","Patel","Smith","Nguyen","Okafor","Garcia","Chen","Brown","Rossi","Haddad","Novak","Jones","Silva","Tanaka","Murphy","Khan","Dubois","Larsen","Mensah","Cohen","Ortiz","Wilson","Park","Singh","Moreau","Ali","Berg","Reyes","Clarke","Sato","Bianchi","Diaz","Fischer","Hughes"],qA=["🏻","🏼","🏽","🏾","🏿"],YA=["🐶","🐱","🐰","🐠","🐹","🦜"],Ao=Object.keys(tl),jA={mum:"👩",dad:"👨",grandma:"👵",grandpa:"👴",girl:"👧",boy:"👦"};function am(n,t,e,i,s){const r=d=>zA(n,s,d),a=di(qA,r(1)),o=di($A,r(2)),l=[],c=(d,g,v)=>l.push({role:d,name:g,age:v,face:jA[d]+a}),h=r(3);if(h<.12)c("grandma",di(rm,r(4)),70+Math.floor(r(5)*15)),r(6)<.6&&c("grandpa",di(XA,r(7)),72+Math.floor(r(8)*12));else{(h<.85||r(9)<.5)&&c("mum",di(GA,r(10)),28+Math.floor(r(11)*16)),(h<.7||!l.length)&&c("dad",di(WA,r(12)),29+Math.floor(r(13)*17));const d=Math.floor(r(14)*3.2);for(let g=0;g<d;g++){const v=r(20+g)<.5;c(v?"girl":"boy",di(v?VA:HA,r(30+g)),3+Math.floor(r(40+g)*11))}r(15)<.15&&c("grandma",di(rm,r(16)),68+Math.floor(r(17)*15))}const u=di(Ao,r(50));let f=di(Ao,r(51));return f===u&&(f=Ao[(Ao.indexOf(u)+3)%Ao.length]),{key:n,x:n%ei,y:n/ei|0,zone:t,apt:e,surname:o,members:l,likes:[u,f],pet:r(52)<.45?di(YA,r(53)):"",neighbours:e?Math.round(12+i*30+r(54)*10):0}}const Ff=n=>(n.members.find(t=>t.role==="girl"||t.role==="boy")??n.members[0]).name,Oo=n=>`the ${n.surname} family`,ZA=n=>n>=75?"😄":n>=55?"🙂":n>=35?"😐":"😟",Er=["🦄","🐉","🦊","🐼","🐨","🦁","🐸","🐙","🦋","🐝","🐞","🦕","🐳","🦩","🦔","🐢","🌈","⭐","🌙","☀️","🌸","🌻","🍄","🌵","🍓","🍩","🧁","🍕","🎈","🎨","🎸","🚀","🚂","🚲","⛵","🏰","🎪","🎠","🪁","🧸","🎁","💎","👑","🔭","🧩","🪐","🍉","🐧"];function KA(){return{salt:Math.random()*1e6|0,hearts:0,stickers:[],wishes:[],places:[],book:[],learned:[],seq:1,granted:0,helped:0,fest:{},popMark:0,firsts:[]}}const ah={zones:"Towns have zones: green R for homes, blue C for shops and offices, and yellow I for factories. People live in one, work in another!",roads:"Roads connect homes to jobs and shops. Without a road, nobody can get to work or school.",power:"Homes and shops need electricity. Power plants make it, and power lines carry it, like a river of energy!",nopower:"A zone with a red lightning bolt has no electricity. Connect it to a power plant with power lines, or let it touch another powered zone.",money:"When there isn't enough money, we can wait and save up. Taxes come in once a year, and granting wishes earns rewards!",taxes:"Taxes are money everyone in town puts together to pay for roads, firefighters, police, schools and parks.",pollution:"Factories and cars make the air dirty. Trees and parks help clean it, and it's best to build homes away from factories.",fire:"Firefighters keep everyone safe. A fire station protects the homes all around it.",crime:"Police officers help keep the town safe and help people who are lost or in trouble.",traffic:"Too many cars make traffic jams. Railways and more roads help people get around.",trees:"One big tree makes enough fresh oxygen for about two people to breathe every day!",growth:"When a town has homes, jobs and fun places, more people want to move there. That's how towns grow!",kindness:"Being kind is catching! When one neighbour helps, others want to help too.",jobs:"Grown-ups work in shops, offices and factories. Their work earns money for their family, and some of it pays taxes for the town.",nuclear:"A nuclear power plant makes lots of electricity from a tiny amount of fuel, but it has to be kept very safe.",airport:"Airplanes stay up because their wings push air down. The air pushes back up and lifts the plane!",port:"Big ships carry containers full of things from all over the world to our town.",stadium:"A stadium can hold thousands of people. Cheering together makes a town feel like a team!",winter:"In winter our part of the Earth tilts away from the Sun, so days are shorter and colder, and sometimes it snows!",spring:"In spring, flowers bloom and bees wake up to collect nectar. Some trees grow pink blossoms!",autumn:"In autumn, leaves stop making their green colour, so you can see the yellow, orange and red that were hiding underneath!",night:"Night happens when our side of the Earth turns away from the Sun. The Sun is still shining on the other side of the world!",happy:"People are happiest when they have a home, a job, clean air, a safe street and fun places nearby."};function om(n){return n>=5e4?`That's like ${An(n/25)} classes of kids, or a giant stadium full ${n>=8e4?"twice over":""}!`.replace(" !","!"):n>=5e3?`That's about ${An(n/25)} classrooms full of people!`:n>=1e3?`That's about ${An(n/25)} classrooms full of people!`:n>=100?`That's ${An(n/10)} groups of ten!`:""}class JA{st;env;families=new Map;homes=[];happiness=60;helps=[];helpT=0;wishT=0;scanT=0;events=[];constructor(t,e){this.env=t,this.st=e??KA()}emit(t,e={}){this.events.push({kind:t,data:e})}scan(){const t=new Set,e=[];for(let i=0;i<ei*Ac;i++){const s=this.env.raw(i);if(!(s&BA))continue;const r=s&va,a=i%ei,o=i/ei|0;if(r===js)for(let l=-1;l<=1;l++)for(let c=-1;c<=1;c++){const h=(o+l)*ei+a+c,u=this.env.raw(h)&va;if(u>=jo&&u<=uh){t.add(h);let f=this.families.get(h);f||(f=am(h,i,!1,0,this.st.salt),this.families.set(h,f)),e.push(f)}}else if(r>=Pr&&r<ka-4){t.add(i);const l=Math.floor((r-Pr)/9);let c=this.families.get(i);c||(c=am(i,i,!0,(l&3)/3,this.st.salt),this.families.set(i,c)),e.push(c)}}for(const i of[...this.families.keys()])t.has(i)||this.families.delete(i);this.homes=e}placesNear(t,e,i){return this.st.places.filter(s=>{const r=sn[s.id].n;return Math.hypot(s.x+r/2-t-.5,s.y+r/2-e-.5)<=i+r/2})}unlocked(t){const e=sn[t];return this.env.pop()>=e.pop&&this.st.hearts>=e.hearts}checkPlaces(){const t=[];return this.st.places=this.st.places.filter(e=>{const i=sn[e.id].n;for(let s=e.y;s<e.y+i;s++)for(let r=e.x;r<e.x+i;r++){const a=this.env.raw(s*ei+r)&va;if(!(a>=Ca&&a<=Cs)&&a!==Ds)return t.push(e),!1}return!0}),t}mood(t){const e=this.env,i=[],s=Ff(t),r=(M,S,_)=>i.push({emoji:M,text:S,good:_>0,w:_});(e.raw(t.zone)&sm)!==0||r("💡","We have no electricity! Please connect us to a power plant.",-28);const o=e.block("pollutionDensityMap",t.x,t.y);o>110?r("🏭","The air smells smoky near our home.",-18):o<25&&r("🌬️","The air is fresh and clean here.",5),e.block("crimeRateMap",t.x,t.y)>110&&r("🚓","We don't feel safe. A police station nearby would help.",-14),e.block("trafficDensityMap",t.x,t.y)>140&&r("🚗","So much traffic! It's noisy outside.",-9),e.pop()>600&&e.block("fireStationEffectMap",t.x,t.y)<15&&r("🚒","There's no fire station near us.",-6),e.block("landValueMap",t.x,t.y)>120&&r("🏡","We love our street. It's so pretty!",6);const u=e.census(),f=(u.comPop+u.indPop)/Math.max(1,u.resPop),d=t.members.find(M=>M.role==="mum"||M.role==="dad");u.resPop>20&&f<.45?r("💼",`${d?d.name:"Everyone"} is looking for a job. We need more shops and factories.`,-10):f>.8&&d&&r("💼",`${d.name} loves working in town.`,4);let g=0;for(let M=-3;M<=3;M++)for(let S=-3;S<=3;S++){const _=t.x+S,C=t.y+M;if(_<0||C<0||_>=ei||C>=Ac)continue;const A=e.raw(C*ei+_)&va;(A>=qo&&A<=Cs||A===Ds)&&g++}g>=6?r("🌳","We love all the trees near our home.",6):g===0&&r("🌳","Our street could use some trees.",-4);const v=this.placesNear(t.x,t.y,11);let m=0;for(const M of v){const S=sn[M.id];if(Math.hypot(M.x+S.n/2-t.x,M.y+S.n/2-t.y)>S.radius)continue;const _=S.likes.some(A=>t.likes.includes(A)),C=S.joy*(_?1.6:1);m>40||(m+=C,r(S.emoji,_?`${s} loves the ${S.name.toLowerCase()} nearby!`:`It's nice to have ${Rc(S.name.toLowerCase())} close by.`,C))}for(const M of t.likes){if(v.some(_=>sn[_.id].likes.includes(M)))continue;const S=$o.find(_=>_.likes.includes(M));if(S){r(tl[M][0],this.unlocked(S.id)?`${s} wishes there was ${Rc(S.name.toLowerCase())} nearby.`:`${s} dreams of ${Rc(S.name.toLowerCase())} someday!`,-3);break}}this.st.hearts>=10&&r("❤️","Our neighbours are so kind.",4),t.pet&&i.push({emoji:t.pet,text:`Our pet ${t.pet} says hello!`,good:!0,w:.5});let p=62+i.reduce((M,S)=>M+S.w,0);return p=Math.max(3,Math.min(100,Math.round(p))),{score:p,face:ZA(p),reasons:i.sort((M,S)=>Math.abs(S.w)-Math.abs(M.w))}}thought(t){const e=this.mood(t),i=e.reasons.length?e.reasons:[{emoji:"🙂",text:"What a nice day!",good:!0,w:1}],s=i.filter(l=>!l.good),r=s.length&&Math.random()<.6?s:i,a=r[Math.floor(Math.random()*Math.min(3,r.length))];return{who:t.members[Math.floor(Math.random()*t.members.length)],text:a.text,emoji:a.emoji}}tick(t,e){if(t-this.scanT>2500){if(this.scanT=t,this.scan(),this.homes.length){let s=0;const r=Math.min(80,this.homes.length);for(let a=0;a<r;a++)s+=this.mood(this.homes[a*7919%this.homes.length]).score;this.happiness=Math.round(s/r)}const i=this.checkPlaces();for(const s of i)this.emit("placeGone",s);this.checkWishes(),this.milestones()}if(e){if(t-this.wishT>2e4&&this.st.wishes.length<3&&this.homes.length>=2){this.wishT=t;const i=this.makeWish();i&&(this.st.wishes.push(i),this.emit("newWish",i))}if(this.helps=this.helps.filter(i=>t-i.born<24e4),t-this.helpT>55e3+Math.random()*3e4&&this.helps.length<2&&this.homes.length>=3){this.helpT=t;const i=this.makeHelp(t);i&&(this.helps.push(i),this.emit("newHelp",i))}}}milestones(){const t=this.env.pop(),e=[100,500,1e3,2e3,5e3,1e4,2e4,5e4,1e5,25e4,5e5];for(const i of e)t>=i&&this.st.popMark<i&&(this.st.popMark=i,this.emit("popMark",{n:i}))}first(t){return this.st.firsts.includes(t)?!1:(this.st.firsts.push(t),!0)}learn(t){return this.st.learned.includes(t)||!ah[t]?!1:(this.st.learned.push(t),this.emit("fact",{key:t,text:ah[t]}),!0)}parkTiles(){let t=0;for(let e=0;e<ei*Ac;e++){const i=this.env.raw(e)&va;(i>=Ca&&i<=Cs||i===Ds)&&t++}return t}unpoweredHomes(){let t=0;for(const e of this.homes)this.env.raw(e.zone)&sm||t++;return t}makeWish(){const t=this.env,e=this.st.seq++,i=new Set(this.st.wishes.map(f=>f.kind+(f.place??""))),s=this.homes,r=s[Math.floor(Math.random()*s.length)],a=Ff(r),o=(r.members.find(f=>f.name===a)??r.members[0]).face,l=[],c=()=>{const f=this.placesNear(r.x,r.y,10),g=$o.filter(v=>this.unlocked(v.id)&&v.likes.some(m=>r.likes.includes(m))&&!f.some(m=>m.id===v.id)&&!i.has("place"+v.id))[0]??$o.filter(v=>this.unlocked(v.id)&&!f.some(m=>m.id===v.id)&&!i.has("place"+v.id))[0];return g?{id:e,kind:"place",emoji:g.emoji,who:a,face:o,fam:r.key,x:r.x,y:r.y,place:g.id,text:`${a} ${r.surname} wishes for ${Rc(g.name.toLowerCase())} near ${r.apt?"their building":"home"}.`,coins:Math.round(g.cost*.6+100),hearts:2}:null};if(l.push(c),!i.has("trees")){const f=6+Math.floor(Math.random()*3)*2;l.push(()=>({id:e,kind:"trees",emoji:"🌳",who:a,face:o,base:this.parkTiles(),target:f,text:`${a} wants ${f} more park squares to make the air fresh. Use the Park tool!`,coins:f*25,hearts:1}))}if(!i.has("save")){const f=t.funds(),d=Math.ceil((f+1500)/500)*500;l.push(()=>({id:e,kind:"save",emoji:"🐷",who:a,face:o,target:d,text:`Let's save up $${An(d)} in the town's piggy bank for a rainy day.`,coins:0,hearts:2}))}if(!i.has("grow")){const f=t.pop(),d=f<1e3?Math.ceil((f+200)/100)*100:Math.ceil(f*1.3/1e3)*1e3;l.push(()=>({id:e,kind:"grow",emoji:"👨‍👩‍👧",who:a,face:o,target:d,text:`Can ${d>=1e3?An(d):d} people live in our town? Zone homes, shops and factories so new families move in!`,coins:Math.round(d*.15),hearts:1}))}!i.has("power")&&this.unpoweredHomes()>0&&l.push(()=>({id:e,kind:"power",emoji:"💡",who:a,face:o,text:"Some homes have no electricity. Help every family get power!",coins:300,hearts:2})),!i.has("safe")&&t.pop()>300&&t.block("fireStationEffectMap",r.x,r.y)<15&&l.push(()=>({id:e,kind:"safe",emoji:"🚒",who:a,face:o,fam:r.key,x:r.x,y:r.y,text:`${Oo(r)[0].toUpperCase()+Oo(r).slice(1)} would feel safer with a fire station nearby.`,coins:400,hearts:2})),!i.has("police")&&t.pop()>800&&t.block("policeStationEffectMap",r.x,r.y)<15&&l.push(()=>({id:e,kind:"police",emoji:"🚓",who:a,face:o,fam:r.key,x:r.x,y:r.y,text:`${a} wants a police station close by, so everyone feels safe.`,coins:400,hearts:2})),!i.has("clean")&&t.block("pollutionDensityMap",r.x,r.y)>90&&l.push(()=>({id:e,kind:"clean",emoji:"🌬️",who:a,face:o,fam:r.key,x:r.x,y:r.y,text:`The air near ${a}'s home is smoky. Plant trees, or move factories farther away.`,coins:350,hearts:2}));const h=t.census();!i.has("jobs")&&h.resPop>40&&(h.comPop+h.indPop)/Math.max(1,h.resPop)<.5&&l.push(()=>({id:e,kind:"jobs",emoji:"💼",who:a,face:o,text:"Grown-ups need jobs! Zone more shops (C) and factories (I).",coins:300,hearts:1}));for(let f=l.length-1;f>0;f--){const d=Math.floor(Math.random()*(f+1));[l[f],l[d]]=[l[d],l[f]]}const u=l.indexOf(c);u>0&&Math.random()<.45&&([l[0],l[u]]=[l[u],l[0]]);for(const f of l){const d=f();if(d)return d}return null}progress(t){const e=this.env;switch(t.kind){case"place":{const i=this.placesNear(t.x,t.y,10).some(a=>a.id===t.place),s=sn[t.place],r=e.funds();return{k:i?1:0,line:i?"Done!":r>=s.cost?`It costs $${An(s.cost)}. You have $${An(r)}: enough!`:`It costs $${An(s.cost)}. You have $${An(r)}, so $${An(s.cost-r)} to go.`}}case"trees":{const i=Math.max(0,this.parkTiles()-t.base);return{k:Math.min(1,i/t.target),line:`${Math.min(i,t.target)} of ${t.target} planted`}}case"save":{const i=e.funds();return{k:Math.min(1,Math.max(0,i/t.target)),line:i>=t.target?"Saved!":`You have $${An(i)}. $${An(t.target-i)} to go!`}}case"grow":{const i=e.pop();return{k:Math.min(1,i/t.target),line:i>=t.target?"We did it!":`${An(i)} people now. ${An(t.target-i)} more to go!`}}case"power":{const i=this.unpoweredHomes(),s=Math.max(1,this.homes.length);return{k:i===0?1:Math.max(0,1-i/s),line:i===0?"Everyone has power!":`${i} ${i===1?"home has":"homes have"} no power`}}case"safe":case"police":{const i=t.kind==="safe"?"fireStationEffectMap":"policeStationEffectMap",s=e.block(i,t.x,t.y);return{k:Math.min(1,s/20),line:s>=20?"Safe and sound!":"Build one close to their home"}}case"clean":{const i=e.block("pollutionDensityMap",t.x,t.y);return{k:i<60?1:Math.max(0,Math.min(1,(160-i)/100)),line:i<60?"The air is clean!":"Still smoky..."}}case"jobs":{const i=e.census(),s=(i.comPop+i.indPop)/Math.max(1,i.resPop);return{k:Math.min(1,s/.6),line:s>=.6?"Lots of jobs now!":"More shops and factories needed"}}}}checkWishes(){for(const t of[...this.st.wishes]){if(this.progress(t).k<1)continue;this.st.wishes=this.st.wishes.filter(i=>i!==t),this.st.granted++,this.st.hearts+=t.hearts;const e=this.giveSticker();this.emit("granted",{w:t,sticker:e})}}giveSticker(){const t=Er.filter(i=>!this.st.stickers.includes(i)),e=t.length?t[Math.floor(Math.random()*t.length)]:Er[Math.floor(Math.random()*Er.length)];return this.st.stickers.includes(e)||this.st.stickers.push(e),e}makeHelp(t){const e=this.st.seq++,i=this.homes[Math.floor(Math.random()*this.homes.length)],s=Ff(i),r=["cat","puppy","groceries","litter","welcome","kite"],a=r[Math.floor(Math.random()*r.length)],o=this.homes.some(d=>this.env.block("fireStationEffectMap",d.x,d.y)>10),l=this.st.places.some(d=>d.id==="shelter"),c=d=>{for(let g=1;g<8;g++)for(let v=0;v<30;v++){const m=i.x+Math.round((Math.random()*2-1)*g),p=i.y+Math.round((Math.random()*2-1)*g);if(!(m<0||p<0||m>=ei||p>=Ac)&&d(this.env.raw(p*ei+m)&va))return[m,p]}return null},h=d=>d>=qo&&d<=Cs,u=d=>d>=Ce&&d<=Qa,f=d=>d>=Ca&&d<=Cs||d===Ds;switch(a){case"cat":{const d=c(h);return d?{id:e,kind:a,emoji:"🐱",x:d[0],y:d[1],born:t,text:`${s}'s kitten is stuck up a tree! Tap it to help.`,thanks:o?"The firefighters brought their ladder and rescued the kitten!":"A neighbour fetched a ladder and the kitten is safe!"}:null}case"puppy":{const d=c(u);return d?{id:e,kind:a,emoji:"🐶",x:d[0],y:d[1],born:t,text:"A lost puppy is wandering near the road! Tap it to help.",thanks:l?"The animal shelter read its tag and found its family!":`You found its family: it belongs to ${s}!`}:null}case"groceries":{const d=i.members.find(v=>v.role==="grandma"||v.role==="grandpa"),g=d?`${d.role==="grandma"?"Grandma":"Grandpa"} ${d.name}`:`${i.members[0].name} ${i.surname}`;return{id:e,kind:a,emoji:"🛍️",x:i.x,y:i.y,born:t,text:`${g} has heavy shopping bags. Tap to help carry them!`,thanks:`${g} says thank you! Helping someone carry things is a kind thing to do.`}}case"litter":{const d=c(f)??c(h);return d?{id:e,kind:a,emoji:"🗑️",x:d[0],y:d[1],born:t,text:"Someone left litter in the park. Tap to tidy it up.",thanks:"All clean! Litter can hurt birds and animals, so tidying up helps nature."}:null}case"welcome":return{id:e,kind:a,emoji:"🧺",x:i.x,y:i.y,born:t,text:`${Oo(i)[0].toUpperCase()+Oo(i).slice(1)} just moved in. Tap to bring a welcome basket!`,thanks:`${s} feels at home already. Welcoming new neighbours makes a town friendly!`};default:{const d=c(h);return d?{id:e,kind:"kite",emoji:"🪁",x:d[0],y:d[1],born:t,text:`${s}'s kite is caught in a tree. Tap to get it down.`,thanks:`${s} is flying the kite again. Thank you!`}:null}}}resolveHelp(t){const e=this.helps.find(i=>i.id===t);return e?(this.helps=this.helps.filter(i=>i!==e),this.st.hearts+=1,this.st.helped++,this.st.helped%3===0&&this.emit("sticker",{s:this.giveSticker()}),e):null}}const QA={"🐶":"1f436","🐱":"1f431","🐰":"1f430","🐠":"1f420","🐹":"1f439","🦜":"1f99c","👩":"1f469","👨":"1f468","👵":"1f475","👴":"1f474","👧":"1f467","👦":"1f466","😄":"1f604","🙂":"1f642","😐":"1f610","😟":"1f61f","🦄":"1f984","🐉":"1f409","🦊":"1f98a","🐼":"1f43c","🐨":"1f428","🦁":"1f981","🐸":"1f438","🐙":"1f419","🦋":"1f98b","🐝":"1f41d","🐞":"1f41e","🦕":"1f995","🐳":"1f433","🦩":"1f9a9","🦔":"1f994","🐢":"1f422","🌈":"1f308","⭐":"2b50","🌙":"1f319","☀️":"2600","🌸":"1f338","🌻":"1f33b","🍄":"1f344","🌵":"1f335","🍓":"1f353","🍩":"1f369","🧁":"1f9c1","🍕":"1f355","🎈":"1f388","🎨":"1f3a8","🎸":"1f3b8","🚀":"1f680","🚂":"1f682","🚲":"1f6b2","⛵":"26f5","🏰":"1f3f0","🎪":"1f3aa","🎠":"1f3a0","🪁":"1fa81","🧸":"1f9f8","🎁":"1f381","💎":"1f48e","👑":"1f451","🔭":"1f52d","🧩":"1f9e9","🪐":"1fa90","🍉":"1f349","🐧":"1f427","💡":"1f4a1","🏭":"1f3ed","🌬️":"1f32c","🚓":"1f693","🚗":"1f697","🚒":"1f692","🏡":"1f3e1","💼":"1f4bc","🌳":"1f333","❤️":"2764","🐷":"1f437","👨‍👩‍👧":"1f468-200d-1f469-200d-1f467","🛍️":"1f6cd","🗑️":"1f5d1","🧺":"1f9fa","🎡":"1f3a1","📖":"1f4d6","🚨":"1f6a8","🔊":"1f50a","🎆":"1f386","🎃":"1f383","🎉":"1f389","🔒":"1f512","◀":"25c0","▶":"25b6","🛝":"1f6dd","🍦":"1f366","🐾":"1f43e","📚":"1f4da","🎵":"1f3b5","⚽":"26bd","🎢":"1f3a2","🏫":"1f3eb","🏊":"1f3ca","🦒":"1f992","👩🏻":"1f469-1f3fb","👩🏼":"1f469-1f3fc","👩🏽":"1f469-1f3fd","👩🏾":"1f469-1f3fe","👩🏿":"1f469-1f3ff","👨🏻":"1f468-1f3fb","👨🏼":"1f468-1f3fc","👨🏽":"1f468-1f3fd","👨🏾":"1f468-1f3fe","👨🏿":"1f468-1f3ff","👵🏻":"1f475-1f3fb","👵🏼":"1f475-1f3fc","👵🏽":"1f475-1f3fd","👵🏾":"1f475-1f3fe","👵🏿":"1f475-1f3ff","👴🏻":"1f474-1f3fb","👴🏼":"1f474-1f3fc","👴🏽":"1f474-1f3fd","👴🏾":"1f474-1f3fe","👴🏿":"1f474-1f3ff","👧🏻":"1f467-1f3fb","👧🏼":"1f467-1f3fc","👧🏽":"1f467-1f3fd","👧🏾":"1f467-1f3fe","👧🏿":"1f467-1f3ff","👦🏻":"1f466-1f3fb","👦🏼":"1f466-1f3fc","👦🏽":"1f466-1f3fd","👦🏾":"1f466-1f3fe","👦🏿":"1f466-1f3ff"},wt=120,le=100,pn=10,ws=wt/pn,lm=le/pn,nn=1023,kf=1024,cm=16384,tR=32768,Qn=1920,ti=1080;function Xn(n){return n>=Ce&&n<=207?Ce+(n&15):n>=Si&&n<=Si+3?rn:n>=cs&&n<=cs+3?Mn:n}function hm(n){return n===Oe?6:n===vi||n===ii||n===Oi||n===gh||n===ts?4:3}function fm(n,t,e){let i=Math.imul(n+1013,374761393)^Math.imul(t+7919,668265263)^Math.imul(e+31,1274126177);return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}const Cc=["#e83a3a","#f4f4f4","#3a6ae8","#f0b030","#2a2a2e","#4ac07a","#c8ccd4","#e86a2a","#8a4ad8","#f4f4f4","#8a929e"].map(n=>new Nt(n)),hr=700,Pc=["#e84a4a","#3a8ae8","#f0b030","#4ac07a","#c85ad0","#ff8a3a","#f4f4f4","#3ac8d8","#2a3a6a","#e87ab0"].map(n=>new Nt(n)),Lc=["#f2c8a0","#d8a070","#a8683a","#7a4a2a","#e8b890","#5a3a22"].map(n=>new Nt(n));class eR{canvas;renderer;scene=new hA;camera;sun;mat=yA();chunks=new Array(ws*lm).fill(null);chunkEmit=Array.from({length:ws*lm},()=>[]);dirty=new Set;sig=new Int32Array(wt*le).fill(-9);raw=new Int32Array(wt*le);covered=new Uint8Array(wt*le);tops=new Map;centres=[];readT=0;tx=wt/2;tz=le/2;dist=52;yaw=Math.PI/4;yawTo=Math.PI/4;pitch=.9;cxs=1005;cys=572;water;shoreTex;shoreData;waterU={time:{value:0}};wetDirty=!0;cars=[];carMesh;roadList=[];roadsDirty=!0;trafficLevel=0;spriteModels={};spritePool=new Map;smoke;fire;sparks;deco;hemi;shirts;skins;walkers=[];population=0;places=[];placeCover=new Int32Array(wt*le).fill(-1);movers=new Map;night=0;snow=0;autumn=0;spring=0;markers=new Map;emojiTex=new Map;shotCbs=[];bolts=[];boltMat;boltT=0;unpowered=[];overlayTex;overlayData=new Uint8Array(wt*le*4);overlayMesh;ghostMeshes=[];ray=new bA;ground=new Rs(new D(0,1,0),0);t0=performance.now();slow=0;res=1;constructor(){this.canvas=document.createElement("canvas"),this.canvas.id="view3d",this.renderer=new cA({canvas:this.canvas,antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.setSize(Qn,ti,!1),this.renderer.toneMapping=Gg,this.renderer.toneMappingExposure=1.05,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Vg;const t=new Nt("#a8d4f0");this.scene.background=t,this.scene.fog=new Gd(t,150,420),this.camera=new ni(30,Qn/ti,1,1200),this.camera.setViewOffset(Qn,ti,-(this.cxs-Qn/2),-(this.cys-ti/2),Qn,ti),this.scene.add(new Z0("#d8ecff","#4a5a40",.95)),this.sun=new EA("#fff0d8",3.1),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048),this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.03,this.scene.add(this.sun,this.sun.target);const e=8;this.shoreData=new Uint8Array((wt+2*e)*(le+2*e)*4),this.shoreTex=new Bu(this.shoreData,wt+2*e,le+2*e),this.shoreTex.magFilter=si,this.shoreTex.minFilter=si,this.shoreTex.needsUpdate=!0;const i=new Io({color:"#2a8ac0",roughness:.2,metalness:0}),s=this.waterU,r=this.shoreTex;i.onBeforeCompile=m=>{m.uniforms.uTime=s.time,m.uniforms.uShore={value:r},m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vWp;`).replace("#include <worldpos_vertex>",`#include <worldpos_vertex>
vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vWp;
uniform float uTime;
uniform sampler2D uShore;`).replace("#include <color_fragment>",`#include <color_fragment>
          vec2 suv = (vWp.xz + ${e}.0) / vec2(${wt+2*e}.0, ${le+2*e}.0);
          float shore = texture2D(uShore, suv).r;
          float t = uTime;
          float w = sin(vWp.x * 1.3 + t * 1.1) * 0.5 + sin(vWp.z * 1.7 - t * 0.9) * 0.5 + sin((vWp.x - vWp.z) * 2.9 + t * 1.7) * 0.3;
          vec3 deep = vec3(0.02, 0.2, 0.42);
          vec3 mid = vec3(0.04, 0.42, 0.66);
          vec3 shallow = vec3(0.18, 0.78, 0.8);
          vec3 wc = mix(deep, mid, smoothstep(0.0, 0.45, shore));
          wc = mix(wc, shallow, smoothstep(0.45, 0.95, shore));
          wc *= 0.92 + 0.08 * w;
          diffuseColor.rgb = wc;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
          float band = sin(shore * 26.0 - t * 2.2 + w);
          float foam = smoothstep(0.82, 0.97, shore) * smoothstep(0.3, 0.9, band);
          float sp = sin(vWp.x * 7.0 + t * 2.3 + sin(vWp.z * 4.0 + t)) * sin(vWp.z * 6.3 - t * 1.9 + sin(vWp.x * 3.0));
          float spark = smoothstep(0.9, 1.0, sp) * (1.0 - smoothstep(0.85, 1.0, shore));
          totalEmissiveRadiance += vec3(0.9, 0.97, 1.0) * (foam * 0.8 + spark * 0.5);`)},this.water=new Ge(new Cr(1200,1200),i),this.water.rotation.x=-Math.PI/2,this.water.position.set(wt/2,-.12,le/2),this.water.receiveShadow=!0,this.scene.add(this.water);const a=new Ge(new Cr(wt+4,le+4),new ya({color:"#123a52"}));a.rotation.x=-Math.PI/2,a.position.set(wt/2,-.5,le/2),this.scene.add(a);const o=new ur;o.box(-.11,0,-.055,.11,.06,.055,[1,1,1]),o.box(-.06,.06,-.045,.05,.1,.045,T("#30384a"));const l=o.build();this.carMesh=new Af(l,new Io({vertexColors:!0,roughness:.4,metalness:.2}),600),this.carMesh.count=0,this.carMesh.castShadow=!0,this.carMesh.frustumCulled=!1;for(let m=0;m<600;m++)this.carMesh.setColorAt(m,Cc[m%Cc.length]);this.scene.add(this.carMesh),this.smoke=new Dc(1800,!1),this.fire=new Dc(900,!0),this.sparks=new Dc(2e3,!0,0,1,1.1,0),this.deco=new Dc(1500,!1,0,.95,0,.4),this.scene.add(this.smoke.points,this.fire.points,this.sparks.points,this.deco.points),this.hemi=this.scene.children.find(m=>m instanceof Z0);const c=new ur;c.box(-.035,.07,-.025,.035,.15,.025,[1,1,1]);const h=new ur;h.box(-.03,0,-.022,.03,.07,.022,[.35,.33,.4]),h.box(-.025,.15,-.025,.025,.2,.025,[1,1,1]);const u=new Io({vertexColors:!0,roughness:.7});this.shirts=new Af(c.build(),u,hr),this.skins=new Af(h.build(),u,hr);for(const m of[this.shirts,this.skins])m.count=0,m.frustumCulled=!1,m.castShadow=!0,this.scene.add(m);for(let m=0;m<hr;m++)this.shirts.setColorAt(m,Pc[m%Pc.length]),this.skins.setColorAt(m,Lc[m%Lc.length]);const f=document.createElement("canvas");f.width=f.height=64;const d=f.getContext("2d");d.fillStyle="#ff3a3a",d.beginPath(),d.arc(32,32,29,0,Math.PI*2),d.fill(),d.lineWidth=4,d.strokeStyle="#fff",d.stroke(),d.fillStyle="#ffe23a",d.beginPath();for(const[m,p]of[[36,8],[18,36],[30,36],[26,56],[46,26],[34,26]])d.lineTo(m,p);d.closePath(),d.fill();const g=new j0(f);g.colorSpace=Dn,this.boltMat=new ku({map:g,depthTest:!1,toneMapped:!1}),this.overlayTex=new Bu(this.overlayData,wt,le),this.overlayTex.magFilter=kn,this.overlayTex.flipY=!1,this.overlayMesh=new Ge(new Cr(wt,le),new ya({map:this.overlayTex,transparent:!0,depthWrite:!1,toneMapped:!1})),this.overlayMesh.rotation.x=-Math.PI/2,this.overlayMesh.position.set(wt/2,.15,le/2),this.overlayMesh.visible=!1,this.overlayMesh.renderOrder=5;const v=this.overlayMesh.geometry.getAttribute("uv");for(let m=0;m<v.count;m++)v.setY(m,1-v.getY(m));this.scene.add(this.overlayMesh),this.makeSpriteModels()}ctx(){const t=this.raw;return{val:(e,i)=>e<0||i<0||e>=wt||i>=le?st:Xn(t[i*wt+e]&nn),cond:(e,i)=>e>=0&&i>=0&&e<wt&&i<le&&(t[i*wt+e]&cm)!==0,rand:fm,emit:()=>{},top:(e,i)=>this.tops.set(e,i)}}reset(){this.sig.fill(-9),this.walkers.length=0,this.cars.length=0,this.roadsDirty=!0,this.wetDirty=!0;for(const t of this.spritePool.values())this.scene.remove(t.obj);this.spritePool.clear()}read(t){const e=t._data,i=this.raw,s=this.sig;let r=!1;for(let a=0;a<wt*le;a++){const o=e[a].getRawValue();i[a]=o;const l=Xn(o&nn)|o&(kf|cm);if(l!==s[a]){const c=s[a];s[a]=l,r=!0;const h=a%wt,u=a/wt|0;for(const[v,m]of[[h,u],[h-1,u],[h+1,u],[h,u-1],[h,u+1]])v>=0&&m>=0&&v<wt&&m<le&&this.dirty.add((m/pn|0)*ws+(v/pn|0));const f=c>=0&&(qn(Xn(c&nn))||wa(Xn(c&nn))),d=qn(Xn(o&nn));(c<0||f!==d)&&(this.wetDirty=!0);const g=c>=0&&Sr(Xn(c&nn));(c<0||g!==Sr(Xn(o&nn)))&&(this.roadsDirty=!0)}}if(r){this.covered.fill(0),this.centres.length=0;for(let a=0;a<wt*le;a++){if(!(i[a]&kf))continue;this.centres.push(a);const o=hm(i[a]&nn),l=a%wt-1,c=(a/wt|0)-1;for(let h=c;h<c+o;h++)for(let u=l;u<l+o;u++)u>=0&&h>=0&&u<wt&&h<le&&h*wt+u!==a&&(this.covered[h*wt+u]=1)}}return r}buildChunk(t){const e=t%ws,i=t/ws|0,s=new ur,r=[],a=this.ctx();a.emit=(c,h,u,f)=>r.push({kind:c,x:h,y:u,z:f,acc:Math.random()});for(let c=i*pn;c<i*pn+pn;c++)for(let h=e*pn;h<e*pn+pn;h++){const u=c*wt+h,f=this.placeCover[u];if(f>=0){const g=this.places[f];g&&g.x===h&&g.y===c&&FA(s,g,fm(h,c,77));continue}if(this.covered[u])continue;const d=this.raw[u];d&kf?NA(s,a,h,c,d&nn,hm(d&nn)):DA(s,a,h,c)}const o=this.chunks[t];if(o&&(this.scene.remove(o),o.geometry.dispose()),this.chunkEmit[t]=r,!s.count){this.chunks[t]=null;return}const l=new Ge(s.build(),this.mat);l.castShadow=!0,l.receiveShadow=!0,this.scene.add(l),this.chunks[t]=l}buildShore(){const e=wt+16,i=le+16,s=new Float32Array(e*i).fill(99),r=[];for(let a=0;a<i;a++)for(let o=0;o<e;o++){const l=o-8,c=a-8;l>=0&&c>=0&&l<wt&&c<le&&!qn(Xn(this.raw[c*wt+l]&nn))&&(s[a*e+o]=0,r.push(a*e+o))}for(let a=0;a<r.length;a++){const o=r[a],l=o%e,c=o/e|0,h=s[o]+1;if(!(h>6))for(const u of[l>0?o-1:-1,l<e-1?o+1:-1,c>0?o-e:-1,c<i-1?o+e:-1])u>=0&&s[u]>h&&(s[u]=h,r.push(u))}for(let a=0;a<e*i;a++){const o=s[a]===0?255:Math.max(0,Math.round(255*(1-(s[a]-.5)/6)));this.shoreData[a*4]=o,this.shoreData[a*4+3]=255}this.shoreTex.needsUpdate=!0}placeCamera(){const t=Math.cos(this.pitch),e=new D(Math.sin(this.yaw)*t,Math.sin(this.pitch),Math.cos(this.yaw)*t).multiplyScalar(this.dist);this.camera.position.set(this.tx+e.x,e.y,this.tz+e.z),this.camera.lookAt(this.tx,0,this.tz),this.camera.updateMatrixWorld();const i=new D(-Math.sin(this.yaw),0,-Math.cos(this.yaw)),s=new D(Math.cos(this.yaw),0,-Math.sin(this.yaw)),r=new D().addScaledVector(s,-.8).addScaledVector(i,.15).add(new D(0,1.15,0)).normalize();this.sun.position.set(this.tx+r.x*120,r.y*120,this.tz+r.z*120),this.sun.target.position.set(this.tx,0,this.tz),this.sun.target.updateMatrixWorld();const a=Math.max(14,this.dist*.62),o=this.sun.shadow.camera;o.left=-a,o.right=a,o.top=a,o.bottom=-a,o.near=20,o.far=260,o.updateProjectionMatrix()}setCentre(t){t!==this.cxs&&(this.cxs=t,this.camera.setViewOffset(Qn,ti,-(this.cxs-Qn/2),-(this.cys-ti/2),Qn,ti))}clamp(){this.tx=Math.max(0,Math.min(wt,this.tx)),this.tz=Math.max(0,Math.min(le,this.tz)),this.dist=Math.max(16,Math.min(150,this.dist))}centreOn(t,e){this.tx=t,this.tz=e,this.clamp()}zoomBy(t){this.dist*=t,this.clamp()}rotate(t){this.yawTo+=t*Math.PI/2}pick(t,e,i=0){this.placeCamera(),this.ray.setFromCamera(new Vt(t/Qn*2-1,-(e/ti*2-1)),this.camera),this.ground.constant=-i;const s=new D;return this.ray.ray.intersectPlane(this.ground,s)?[s.x,s.z]:null}pan(t,e,i,s){const r=this.pick(t,e),a=this.pick(i,s);!r||!a||(this.tx+=r[0]-a[0],this.tz+=r[1]-a[1],this.clamp())}footprint(t,e,i,s){const r=[];for(const[a,o]of[[t,e],[i,e],[i,s],[t,s]]){const l=this.pick(a,o);l&&r.push(l)}return r}setOverlay(t){if(!t){this.overlayMesh.visible=!1;return}const e=this.overlayData;for(let i=0;i<le;i++)for(let s=0;s<wt;s++){const r=t(s,i),a=(i*wt+s)*4;if(!r){e[a]=e[a+1]=e[a+2]=0,e[a+3]=70;continue}e[a]=r[0],e[a+1]=r[1],e[a+2]=r[2],e[a+3]=Math.round(r[3]*255)}this.overlayTex.needsUpdate=!0,this.overlayMesh.visible=!0}setGhosts(t){for(;this.ghostMeshes.length<t.length;){const e=new Ge(new lo(1,1,1),new ya({color:"#ffd84a",transparent:!0,opacity:.5,depthWrite:!1,toneMapped:!1})),i=new pA(new MA(e.geometry),new Mv({color:"#fff6c0",toneMapped:!1}));e.add(i),e.renderOrder=6,this.scene.add(e),this.ghostMeshes.push(e)}this.ghostMeshes.forEach((e,i)=>{const s=t[i];if(e.visible=!!s,!s)return;const r=s.pl===1?"#5ae0ff":"#ffd84a";e.material.color.set(r),e.scale.set(s.n,.5+Math.sin(performance.now()/160)*.06,s.n),e.position.set(s.x+s.n/2,e.scale.y/2,s.y+s.n/2)})}update(t,e,i,s){const r=performance.now(),a=(r-this.t0)/1e3;if(this.waterU.time.value=a,(r-this.readT>120||this.sig[0]===-9)&&(this.readT=r,this.read(e)),this.wetDirty&&(this.wetDirty=!1,this.buildShore()),this.dirty.size){const c=this.chunks.every(f=>!f),h=[...this.dirty].sort((f,d)=>this.chunkDist(f)-this.chunkDist(d)),u=performance.now();for(const f of h)if(this.buildChunk(f),this.dirty.delete(f),!c&&performance.now()-u>5)break}const o=this.yawTo-this.yaw;this.yaw+=Math.abs(o)<.001?o:o*Math.min(1,i*.008),this.placeCamera();const l=s?0:Math.min(i,60)/1e3;this.updateCars(t,l),this.updateWalkers(l,a);for(const c of this.movers.values())c.tick(a);this.updateMarkers(a),this.updateSky(l,a),this.updateSprites(t,r),this.updateParticles(l,a,Math.min(i,50)/1e3),this.updateBolts(r)}chunkDist(t){const e=t%ws*pn+pn/2,i=(t/ws|0)*pn+pn/2;return Math.hypot(e-this.tx,i-this.tz)}render(t){if(t>45?this.slow++:t<25&&(this.slow=Math.max(0,this.slow-1)),this.slow>40&&this.res>.6&&(this.res=Math.max(.6,this.res-.15),this.renderer.setPixelRatio(this.res),this.renderer.setSize(Qn,ti,!1),this.slow=0),this.renderer.render(this.scene,this.camera),this.shotCbs.length){const e=this.renderer.domElement,i=e.width/Qn,s=document.createElement("canvas");s.width=300,s.height=202,s.getContext("2d").drawImage(e,250*i,64*i,1510*i,1016*i,0,0,300,202);const r=this.shotCbs.splice(0);let a="";try{a=s.toDataURL("image/jpeg",.72)}catch{}for(const o of r)o(a)}}snapshot(t){this.shotCbs.push(t)}project(t,e,i=0){const s=new D(t,i,e).project(this.camera);return s.z>1?null:[(s.x+1)/2*Qn,(1-s.y)/2*ti]}topAt(t,e){return this.tops.get(e*1e3+t)??.5}setPlaces(t){const e=new Set,i=r=>{const a=sn[r.id].n;for(let o=r.y;o<r.y+a;o++)for(let l=r.x;l<r.x+a;l++)l>=0&&o>=0&&l<wt&&o<le&&e.add((o/pn|0)*ws+(l/pn|0))};this.places.forEach(i),t.forEach(i),this.places=t.slice(),this.placeCover.fill(-1),this.places.forEach((r,a)=>{const o=sn[r.id].n;for(let l=r.y;l<r.y+o;l++)for(let c=r.x;c<r.x+o;c++)c>=0&&l>=0&&c<wt&&l<le&&(this.placeCover[l*wt+c]=a)});for(const r of e)this.dirty.add(r);const s=new Set;for(const r of this.places){const a=`${r.id}@${r.x},${r.y}`;if(s.add(a),!this.movers.has(a)){const o=kA(r,this.mat);o&&(this.scene.add(o.obj),this.movers.set(a,o))}}for(const[r,a]of this.movers)s.has(r)||(this.scene.remove(a.obj),this.movers.delete(r));this.walkers=this.walkers.filter(r=>!r.wander||s.has(r.key));for(const r of this.places){const a=`${r.id}@${r.x},${r.y}`,o=sn[r.id],l=this.walkers.filter(c=>c.key===a).length;for(let c=l;c<o.visitors;c++){const h=r.x+.2+Math.random()*(o.n-.4),u=r.y+.2+Math.random()*(o.n-.4);this.walkers.push({wander:!0,ax:r.x,ay:r.y,bx:o.n,by:o.n,t:0,v:.25+Math.random()*.2,side:1,ox:0,oz:0,i:Math.random()*hr|0,px:h,pz:u,tx:h,tz:u,rest:Math.random()*3,key:a})}}}updateWalkers(t,e){const i=Math.min(hr-150,Math.floor(this.roadList.length*.05+this.population/250)),s=this.walkers.filter(u=>!u.wander).length;if(s<i&&this.roadList.length)for(let u=0;u<3;u++){const f=this.roadList[Math.random()*this.roadList.length|0],d=f%wt,g=f/wt|0;if(wa(Xn(this.raw[f]&nn)))continue;const v=this.nextRoad(d,g,-1,-1);v&&this.walkers.push({wander:!1,ax:d,ay:g,bx:v[0],by:v[1],t:Math.random(),v:.35+Math.random()*.25,side:Math.random()<.5?1:-1,ox:0,oz:0,i:Math.random()*hr|0,px:0,pz:0,tx:0,tz:0,rest:0,key:""})}const r=new oe,a=new Nr,o=new D,l=new D(1,1,1),c=new D(0,1,0);let h=0;for(let u=this.walkers.length-1;u>=0;u--){const f=this.walkers[u];let d,g,v,m=!0;if(f.wander){if(f.rest>0)f.rest-=t,m=!1;else{const M=f.tx-f.px,S=f.tz-f.pz,_=Math.hypot(M,S);_<.05?(f.tx=f.ax+.2+Math.random()*(f.bx-.4),f.tz=f.ay+.2+Math.random()*(f.by-.4),f.rest=Math.random()<.4?1+Math.random()*3:0):(f.px+=M/_*Math.min(_,f.v*t),f.pz+=S/_*Math.min(_,f.v*t))}d=f.px,g=f.pz,v=Math.atan2(-(f.tz-f.pz),f.tx-f.px)}else{f.t+=t*f.v;let M=!1;for(;f.t>=1;){f.t-=1;const P=this.nextRoad(f.bx,f.by,f.ax,f.ay);if(!P||s>i+10&&Math.random()<.2){M=!0;break}const y=f.bx-f.ax,E=f.by-f.ay;f.ox=-E*.42*f.side,f.oz=y*.42*f.side,f.ax=f.bx,f.ay=f.by,f.bx=P[0],f.by=P[1]}if(M||!this.roadAt(f.ax,f.ay)||!this.roadAt(f.bx,f.by)){this.walkers.splice(u,1);continue}const S=f.bx-f.ax,_=f.by-f.ay,C=Math.min(1,f.t/.35),A=f.ox+(-_*.42*f.side-f.ox)*C,R=f.oz+(S*.42*f.side-f.oz)*C;d=f.ax+.5+S*f.t+A,g=f.ay+.5+_*f.t+R,v=Math.atan2(-_,S)}if(h>=hr)continue;const p=m?Math.abs(Math.sin(e*9+f.i))*.012:0;o.set(d,.06+p,g),a.setFromAxisAngle(c,v),r.compose(o,a,l),this.shirts.setMatrixAt(h,r),this.skins.setMatrixAt(h,r),this.shirts.setColorAt(h,Pc[f.i%Pc.length]),this.skins.setColorAt(h,Lc[f.i%Lc.length]),h++}for(const u of[this.shirts,this.skins])u.count=h,u.instanceMatrix.needsUpdate=!0,u.instanceColor&&(u.instanceColor.needsUpdate=!0)}texFor(t){let e=this.emojiTex.get(t);if(!e){const i=document.createElement("canvas");i.width=i.height=128;const s=i.getContext("2d");s.fillStyle="#ffffff",s.beginPath(),s.arc(64,60,54,0,Math.PI*2),s.fill(),s.beginPath(),s.moveTo(48,108),s.lineTo(64,126),s.lineTo(80,108),s.fill(),s.lineWidth=7,s.strokeStyle="#ff5a8a",s.beginPath(),s.arc(64,60,51,0,Math.PI*2),s.stroke(),s.font="64px sans-serif",s.textAlign="center",s.textBaseline="middle",s.fillText(t,64,64),e=new j0(i),e.colorSpace=Dn,this.emojiTex.set(t,e)}return e}setMarkers(t){const e=new Set(t.map(i=>i.id));for(const[i,s]of this.markers)e.has(i)||(this.scene.remove(s.s),this.markers.delete(i));for(const i of t){let s=this.markers.get(i.id);if(!s){const r=new B0(new ku({map:this.texFor(i.emoji),depthTest:!1,toneMapped:!1}));r.renderOrder=11,this.scene.add(r),s={s:r,x:i.x,y:i.y,h:i.h??.6},this.markers.set(i.id,s)}s.x=i.x,s.y=i.y}}updateMarkers(t){const e=Math.max(1.1,this.dist/30);for(const i of this.markers.values())i.s.scale.set(e,e,1),i.s.position.set(i.x,i.h+e*.55+Math.abs(Math.sin(t*3+i.x))*.3,i.y)}cheer(t,e,i=.5){for(let s=0;s<30;s++){const r=Math.random()*Math.PI*2,a=.6+Math.random()*1.2;this.sparks.emitV(t,i+.3,e,s%2?[1,.35,.55]:[1,.85,.3],1.2,.28,Math.cos(r)*a,1.5+Math.random()*1.5,Math.sin(r)*a)}}firework(){const t=this.tx+(Math.random()-.5)*this.dist*.6,e=this.tz+(Math.random()-.5)*this.dist*.5,i=6+Math.random()*5,s=[[1,.3,.3],[.4,.7,1],[1,.85,.3],[.5,1,.5],[1,.5,1]],r=s[Math.random()*s.length|0];for(let a=0;a<110;a++){const o=Math.random()*2-1,l=Math.random()*Math.PI*2,c=Math.sqrt(1-o*o),h=2.4+Math.random()*.4;this.sparks.emitV(t,i,e,a%7?r:[1,1,1],1.5+Math.random()*.7,.2,Math.cos(l)*c*h,o*h+.5,Math.sin(l)*c*h)}}balloons(t=30){const e=[[.95,.25,.3],[.25,.55,.95],[1,.8,.2],[.35,.85,.45],[.85,.4,.9]];for(let i=0;i<t;i++){const s=this.tx+(Math.random()-.5)*this.dist*.7,r=this.tz+(Math.random()-.5)*this.dist*.5;this.deco.emitV(s,.3,r,e[i%e.length],9+Math.random()*4,.42,(Math.random()-.5)*.2,.9+Math.random()*.5,(Math.random()-.5)*.2)}}daySky=new Nt("#a8d4f0");nightSky=new Nt("#0c1630");duskSky=new Nt("#f0a070");updateSky(t,e){Uo.uNight.value=this.night,Uo.uSnow.value=this.snow,Uo.uAutumn.value=this.autumn,Uo.uSpring.value=this.spring;const i=this.night,s=Math.sin(Math.PI*Math.min(1,i*1.6))*(i<.75?1:0),r=this.daySky.clone().lerp(this.duskSky,s*.55).lerp(this.nightSky,i);if(this.snow>.3&&r.lerp(new Nt("#c8d4e0"),.35*(1-i)),this.scene.background.copy(r),this.scene.fog.color.copy(r),this.sun.intensity=3.1*(1-.88*i),this.sun.color.set("#fff0d8").lerp(new Nt("#ff9a5a"),s*.6),this.hemi.intensity=.95*(1-.55*i),this.hemi.color.set("#d8ecff").lerp(new Nt("#5a78c8"),i),this.snow>.3&&t>0){const a=this.snow*90*t;for(let o=0;o<a;o++){const l=this.tx+(Math.random()-.5)*this.dist*1.2,c=this.tz+(Math.random()-.5)*this.dist*1;this.deco.emitV(l,10,c,[1,1,1],7,.18,Math.sin(e)*.3,-1.5,.1)}}}roadAt(t,e){return t<0||e<0||t>=wt||e>=le?!1:Sr(Xn(this.raw[e*wt+t]&nn))}updateCars(t,e){if(this.roadsDirty){this.roadsDirty=!1,this.roadList=[];for(let f=0;f<wt*le;f++)Sr(Xn(this.raw[f]&nn))&&this.roadList.push(f);this.cars=this.cars.filter(f=>this.roadAt(f.ax,f.ay)&&this.roadAt(f.bx,f.by));let h=0;const u=t.blockMaps.trafficDensityMap;for(let f=0;f<this.roadList.length;f+=3){const d=this.roadList[f];h+=u.worldGet(d%wt,d/wt|0)}this.trafficLevel=this.roadList.length?h/Math.ceil(this.roadList.length/3):0}const i=Math.min(600,Math.floor(this.roadList.length*(.06+Math.min(.3,this.trafficLevel/500))));if(this.cars.length<i&&this.roadList.length)for(let h=0;h<3;h++){const u=this.roadList[Math.random()*this.roadList.length|0],f=u%wt,d=u/wt|0,g=this.nextRoad(f,d,-1,-1);g&&this.cars.push({ax:f,ay:d,bx:g[0],by:g[1],t:Math.random(),v:1.1+Math.random()*.8,i:Math.random()*600|0})}const s=new oe,r=new Nr,a=new D,o=new D(1,1,1),l=new D(0,1,0);let c=0;for(let h=this.cars.length-1;h>=0;h--){const u=this.cars[h];for(u.t+=e*u.v;u.t>=1;){if(u.t-=1,this.cars.length>i+5&&Math.random()<.2){this.cars.splice(h,1),u.t=-1;break}const f=this.nextRoad(u.bx,u.by,u.ax,u.ay);if(!f){this.cars.splice(h,1),u.t=-1;break}u.ax=u.bx,u.ay=u.by,u.bx=f[0],u.by=f[1]}}for(const h of this.cars){if(c>=600)break;const u=h.bx-h.ax,f=h.by-h.ay,d=-f*.2,g=u*.2,v=h.ax+.5+u*h.t+d,m=h.ay+.5+f*h.t+g,p=wa(Xn(this.raw[h.ay*wt+h.ax]&nn))?.32:.03,M=wa(Xn(this.raw[h.by*wt+h.bx]&nn))?.32:.03;a.set(v,p+(M-p)*h.t,m),r.setFromAxisAngle(l,Math.atan2(-f,u)),s.compose(a,r,o),this.carMesh.setMatrixAt(c,s),this.carMesh.setColorAt(c,Cc[h.i%Cc.length]),c++}this.carMesh.count=c,this.carMesh.instanceMatrix.needsUpdate=!0,this.carMesh.instanceColor&&(this.carMesh.instanceColor.needsUpdate=!0)}nextRoad(t,e,i,s){const r=[];for(const[a,o]of[[1,0],[-1,0],[0,1],[0,-1]]){const l=t+a,c=e+o;(l!==i||c!==s)&&this.roadAt(l,c)&&r.push([l,c])}if(!r.length)return i>=0&&this.roadAt(i,s)?[i,s]:null;if(i>=0){const a=t+(t-i),o=e+(e-s),l=r.find(c=>c[0]===a&&c[1]===o);if(l&&Math.random()<.65)return l}return r[Math.random()*r.length|0]}makeSpriteModels(){const t=(e,i=!0)=>{const s=new ur;e(s);const r=new Ge(s.build(),this.mat);return r.castShadow=i,r};this.spriteModels[1]=()=>t(e=>{const i=[T("#d83a3a"),T("#e8e2d0"),T("#e8e2d0")];for(let s=0;s<3;s++){const r=.5-s*.55;e.box(r-.25,.1,-.13,r+.25,.36,.13,i[s],{win:{kind:1,cw:.12,fh:.2}}),e.box(r-.26,.36,-.14,r+.26,.39,.14,Ve(i[s],.7))}}),this.spriteModels[2]=()=>{const e=new Is;e.add(t(s=>{s.blob(0,0,0,.22,.17,T("#e84a3a"),1.15,!1),s.box(-.6,-.03,-.03,-.15,.04,.03,T("#e84a3a")),s.box(-.62,-.02,-.02,-.55,.16,.02,T("#f0f0f0")),s.box(-.15,-.2,-.14,.2,-.18,-.12,T("#444")),s.box(-.15,-.2,.12,.2,-.18,.14,T("#444"))}));const i=t(s=>{s.box(-.6,0,-.03,.6,.015,.03,T("#333")),s.box(-.03,0,-.6,.03,.015,.6,T("#333"))},!1);return i.position.y=.2,i.name="rotor",e.add(i),e},this.spriteModels[3]=()=>t(e=>wv(e,0,0,0,1.3)),this.spriteModels[4]=()=>t(e=>{e.box(-.6,-.08,-.18,.5,.12,.18,T("#c83a3a")),e.quad([.5,-.08,-.18],[.8,.12,0],[.8,.12,0],[.5,.12,-.18],[.5,0,-1],T("#c83a3a")),e.quad([.5,-.08,.18],[.5,.12,.18],[.8,.12,0],[.8,.12,0],[.5,0,1],T("#c83a3a")),e.box(-.6,.12,-.18,.5,.14,.18,T("#f0f0f0")),e.box(-.5,.14,-.12,-.1,.4,.12,T("#f4f4f4"),{win:{kind:1,cw:.1,fh:.1}}),e.cyl(-.3,0,.4,.55,.05,.05,6,T("#2a2a2a"));for(let i=0;i<4;i++)e.box(0+i*.12,.14,-.12,.1+i*.12,.24,.12,[T("#3a6ae8"),T("#f0b030"),T("#4ac07a"),T("#e84a4a")][i])}),this.spriteModels[5]=()=>t(e=>{const i=T("#3ac0a0"),s=T("#2a8a78");e.blob(0,1.2,0,.75,.9,i,1.1,!1),e.blob(.15,1,0,.55,.65,T("#d8e89a"),1.05,!1),e.blob(.55,2.15,0,.45,.38,i,1.1,!1),e.box(.75,1.95,-.25,1.15,2.15,.25,i),e.box(.85,1.9,-.2,1.12,1.96,.2,T("#f4f4f4"));for(const r of[-1,1])e.blob(.85,2.35,r*.2,.1,.1,T("#ffffff"),1,!1),e.blob(.93,2.36,r*.2,.05,.05,T("#111111"),1,!1),e.box(-.2,0,r*.35-.15,.3,.7,r*.35+.15,s),e.box(.3,1.3,r*.55-.08,.75,1.42,r*.55+.08,s);e.cyl(-.7,0,.6,.7,.35,.05,6,i);for(let r=0;r<6;r++){const a=.6+r*.3,o=-.55+r*.15;e.tri([o-.15,a,0],[o+.15,a+.12,0],[o-.2,a+.4,0],T("#f0a030"))}}),this.spriteModels[6]=()=>{const e=new ur,i=T("#9aa0aa");for(let r=0;r<7;r++){const a=r*.6;e.cyl(Math.sin(r)*.15,Math.cos(r)*.15,a,a+.62,.2+r*.18,.3+r*.2,10,Ve(i,.8+r*.04),{cap:!1})}const s=new Ge(e.build(),new Io({vertexColors:!0,transparent:!0,opacity:.75,side:Pi,depthWrite:!1}));return s.castShadow=!0,s},this.spriteModels[7]=()=>new Ge(new Bh(1,2),new ya({color:"#ffb030",transparent:!0,opacity:.85,toneMapped:!1}))}updateSprites(t,e){const i=t.spriteManager.getSpritesInView(0,0,wt*16,le*16);for(const s of i){let r=this.spritePool.get(s);const a=(s.x+s.xOffset+s.width/2)/16,o=(s.y+s.yOffset+s.width/2)/16;if(!r){const f=this.spriteModels[s.type];if(!f)continue;const d=f();this.scene.add(d),r={obj:d,px:a,pz:o,head:0,seen:e},this.spritePool.set(s,r)}r.seen=e;const l=a-r.px,c=o-r.pz;if(Math.hypot(l,c)>.02){let d=Math.atan2(-c,l)-r.head;for(;d>Math.PI;)d-=Math.PI*2;for(;d<-Math.PI;)d+=Math.PI*2;r.head+=d*.2}r.px=a,r.pz=o;const h=r.obj;h.rotation.y=r.head;let u=.03;if(s.type===2){u=2.6;const f=h.getObjectByName("rotor");f&&(f.rotation.y+=.6)}else if(s.type===3)u=3.6;else if(s.type===4)u=-.1;else if(s.type===5)u=Math.abs(Math.sin(e/180))*.15,h.scale.setScalar(1.9);else if(s.type===6)h.rotation.y=e/120,h.scale.setScalar(1.1+Math.sin(e/300)*.1),Math.random()<.3&&this.smoke.emit(a+(Math.random()-.5),.2,o+(Math.random()-.5),[.5,.48,.45],2.2,1.5,.6);else if(s.type===7){const f=(s.frame||1)/6;h.scale.setScalar(.4+f*1.4),h.material.opacity=Math.max(0,.95-f*.8),Math.random()<.5&&this.fire.emit(a,.4,o,[1,.6,.2],1.6,.8,1.6),u=.4}h.position.set(a,u,o)}for(const[s,r]of this.spritePool)r.seen!==e&&(this.scene.remove(r.obj),this.spritePool.delete(s))}updateParticles(t,e,i){const s=this.dist*.9+10;for(let o=0;o<this.chunkEmit.length;o++)if(!(this.chunkDist(o)>s+8))for(const l of this.chunkEmit[o])if(l.kind==="fire")for(l.acc+=t*14;l.acc>1;)l.acc--,this.fire.emit(l.x+(Math.random()-.5)*.7,l.y,l.z+(Math.random()-.5)*.7,[1,.45+Math.random()*.3,.1],1+Math.random()*.6,.7,1.1),Math.random()<.3&&this.smoke.emit(l.x,l.y+.8,l.z,[.25,.23,.22],2.6,2.4,.8);else for(l.acc+=t*(l.kind==="steam"?3.5:2.5);l.acc>1;){l.acc--;const c=l.kind==="steam"?[.96,.97,1]:[.62,.6,.58];this.smoke.emit(l.x,l.y,l.z,c,3.5+Math.random(),l.kind==="steam"?1.6:1.1,.55)}const r=Math.cos(e*.05)*.25+.3,a=Math.sin(e*.07)*.2+.15;this.smoke.update(i,r,a),this.fire.update(i,0,0),this.sparks.update(i,0,0),this.deco.update(i,0,0);for(const o of[this.smoke,this.fire,this.sparks,this.deco])o.setScale(this.camera)}updateBolts(t){if(t-this.boltT>500){this.boltT=t,this.unpowered=[];for(const i of this.centres){const s=this.raw[i],r=s&nn;r===vi||r===ii||s&tR||this.unpowered.push(i)}}const e=Math.floor(t/600)%3!==0;for(;this.bolts.length<Math.min(this.unpowered.length,250);){const i=new B0(this.boltMat);i.renderOrder=10,this.scene.add(i),this.bolts.push(i)}this.bolts.forEach((i,s)=>{const r=this.unpowered[s];if(i.visible=r!==void 0&&e,!i.visible)return;const a=r%wt,o=r/wt|0,l=this.tops.get(o*1e3+a)??.5,c=Math.max(.7,this.dist/45);i.scale.set(c,c,1),i.position.set(a+.5,l+.5+c*.5+Math.sin(t/250+s)*.08,o+.5)})}}class Dc{points;n;pos;col;size;alpha;vel;age;life;grow;a0;next=0;uScale={value:1};add;growK;alpha0;grav;constructor(t,e,i=-1,s=-1,r=0,a=.1){this.n=t,this.add=e,this.growK=i>=0?i:e?.2:1.2,this.alpha0=s>=0?s:e?.9:.55,this.grav=r,this.pos=new Float32Array(t*3),this.col=new Float32Array(t*3),this.size=new Float32Array(t),this.alpha=new Float32Array(t),this.vel=new Float32Array(t*3),this.age=new Float32Array(t).fill(1),this.life=new Float32Array(t).fill(1),this.grow=new Float32Array(t),this.a0=new Float32Array(t);const o=new zn;o.setAttribute("position",new bn(this.pos,3)),o.setAttribute("aColor",new bn(this.col,3)),o.setAttribute("aSize",new bn(this.size,1)),o.setAttribute("aAlpha",new bn(this.alpha,1));const l=new ds({uniforms:{uScale:this.uScale,uHard:{value:a}},vertexShader:`attribute vec3 aColor; attribute float aSize; attribute float aAlpha; uniform float uScale;
        varying vec3 vC; varying float vA;
        void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
          gl_PointSize = aSize * uScale / -mv.z; vC = aColor; vA = aAlpha; }`,fragmentShader:`varying vec3 vC; varying float vA; uniform float uHard;
        void main(){ vec2 p = gl_PointCoord - 0.5; float d = length(p); if (d > 0.5) discard;
          float a = smoothstep(0.5, uHard, d) * vA; vec3 c = vC * (1.0 - 0.25 * (p.y + 0.5));
          gl_FragColor = vec4(c, a); }`,transparent:!0,depthWrite:!1,blending:e?jf:Rr});this.points=new gA(o,l),this.points.frustumCulled=!1,this.points.renderOrder=4}emit(t,e,i,s,r,a,o){const l=this.next;this.next=(this.next+1)%this.n,this.pos[l*3]=t,this.pos[l*3+1]=e,this.pos[l*3+2]=i,this.vel[l*3]=(Math.random()-.5)*.15,this.vel[l*3+1]=o*(.7+Math.random()*.6),this.vel[l*3+2]=(Math.random()-.5)*.15,this.col[l*3]=s[0],this.col[l*3+1]=s[1],this.col[l*3+2]=s[2],this.age[l]=0,this.life[l]=r,this.size[l]=a*.4,this.grow[l]=a,this.a0[l]=this.alpha0}emitV(t,e,i,s,r,a,o,l,c){const h=this.next;this.emit(t,e,i,s,r,a,0),this.vel[h*3]=o,this.vel[h*3+1]=l,this.vel[h*3+2]=c,this.size[h]=a}update(t,e,i){for(let r=0;r<this.n;r++){if(this.age[r]>=this.life[r]){this.alpha[r]=0;continue}this.age[r]+=t;const a=this.age[r]/this.life[r];this.pos[r*3]+=(this.vel[r*3]+e*a)*t,this.vel[r*3+1]-=this.grav*t,this.pos[r*3+1]+=this.vel[r*3+1]*t,this.pos[r*3+2]+=(this.vel[r*3+2]+i*a)*t,this.size[r]=this.grow[r]*(this.growK?.4+a*this.growK:1),this.alpha[r]=this.a0[r]*Math.min(1,a*6)*(1-a*a),this.add&&(this.col[r*3+1]*=.985,this.col[r*3+2]*=.97)}const s=this.points.geometry;s.getAttribute("position").needsUpdate=!0,s.getAttribute("aColor").needsUpdate=!0,s.getAttribute("aSize").needsUpdate=!0,s.getAttribute("aAlpha").needsUpdate=!0}setScale(t){this.uScale.value=ti/2*t.projectionMatrix.elements[5]}}const um=Qt,nR=xx,iR=Be,sR=io,rR=Il,aR=Ih,oR=Bg,lR=Rd,cR=Cd,hR=Pd,br=Dh,_n=lE,dm=1920,el=1080,Pe=120,on=100,xi=250,ps=64,Pn=1510,ai=1016,Xr=document.getElementById("wrap");let Us=1;function Rv(){Us=Math.min(innerWidth/dm,innerHeight/el),Xr.style.transform=`translate(${(innerWidth-dm*Us)/2}px, ${(innerHeight-el*Us)/2}px) scale(${Us})`}Rv();addEventListener("resize",Rv);function Ie(n,t="",e=Xr,i=""){const s=document.createElement(n);return t&&(s.className=t),i&&(s.innerHTML=i),e.appendChild(s),s}const Ye=n=>Math.round(n).toLocaleString("en-US"),Zi=n=>(n<0?"-$":"$")+Ye(Math.abs(n)),$u=new WeakMap,Lt=(n,t)=>$u.set(n,t);function pm(n,t){let e=document.elementFromPoint(n,t);for(;e&&!$u.has(e);)e=e.parentElement;if(!e)return!1;e.classList.add("pressed");const i=e;return setTimeout(()=>i.classList.remove("pressed"),130),$u.get(e)(),!0}function mm(n){return new Promise((t,e)=>{const i=new Image;i.onload=()=>t(i),i.onerror=e,i.src=n})}let Cv,Pv;const qd=[{id:"bulldozer",name:"Bulldoze",cost:1,size:1,drag:!0,tile:Br},{id:"road",name:"Road",cost:10,size:1,drag:!0,tile:mi+1},{id:"rail",name:"Rail",cost:20,size:1,drag:!0,tile:Ui},{id:"wire",name:"Power line",cost:5,size:1,drag:!0,tile:Qi},{id:"park",name:"Park",cost:10,size:1,drag:!0,tile:Ds},{id:"query",name:"Inspect",cost:0,size:1,drag:!1,glyph:"?"},{id:"residential",name:"Residential",cost:100,size:3,drag:!1,centre:js},{id:"commercial",name:"Commercial",cost:100,size:3,drag:!1,centre:dh},{id:"industrial",name:"Industrial",cost:100,size:3,drag:!1,centre:ph},{id:"police",name:"Police",cost:500,size:3,drag:!1,centre:mh},{id:"fire",name:"Fire Dept",cost:500,size:3,drag:!1,centre:hd},{id:"stadium",name:"Stadium",cost:5e3,size:4,drag:!1,centre:Oi},{id:"coal",name:"Coal Power",cost:3e3,size:4,drag:!1,centre:vi},{id:"nuclear",name:"Nuclear",cost:5e3,size:4,drag:!1,centre:ii},{id:"port",name:"Seaport",cost:3e3,size:4,drag:!1,centre:ts},{id:"airport",name:"Airport",cost:1e4,size:6,drag:!1,centre:Oe},{id:"pan",name:"Move map",cost:0,size:1,drag:!1,glyph:"✥"}],ja=Object.fromEntries(qd.map(n=>[n.id,n]));let As={};function fR(n){As={};for(const t of qd)t.centre!==void 0&&(As[t.id]=new rR(t.cost,t.centre,n,t.size,t.id==="nuclear"));As.bulldozer=new aR(n),As.road=new cR(n),As.rail=new lR(n),As.wire=new hR(n),As.park=new oR(n)}const On=[];let Yn=!0;try{Yn=localStorage.getItem("tabletown.two")!=="0"}catch{}const Lv=n=>Yn&&n<572?On[1]:On[0];function Yd(n){const t=sn[n];return{id:"place:"+n,name:t.name,cost:t.cost,size:t.n,drag:!1,place:n,glyph:t.emoji}}const gm=QA,Jt=(n,t="e")=>gm[n]?`<img class="${t}" src="emoji/${gm[n]}.svg" alt="">`:`<span class="${t}">${n}</span>`,Fi=n=>n.replace(/\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?(?:\u200D\p{Extended_Pictographic}\uFE0F?\p{Emoji_Modifier}?)*/gu,t=>Jt(t,"ei"));let dt=null,Nn=null,Dv=null,zi="Tabletown",jd=0,nl=2,qu=!1,ho=!1;const Fr={},No=["Tabletown","Maple Bay","Port Pixel","Sunnyvale","Lilyport","New Gridley","Brickton","Riverbend","Oak Harbor","Hilltop","Bananaville","Cloud City"],Nl=document.createElement("canvas");Nl.width=Pe*16;Nl.height=on*16;const uR=Nl.getContext("2d"),Yu=new Int32Array(Pe*on).fill(-2),Bf=[];function oh(n,t,e,i,s=16){if(t<0){n.fillStyle="#000",n.fillRect(e,i,s,s);return}n.drawImage(Cv,t%32*16,Math.floor(t/32)*16,16,16,e,i,s,s)}function dR(n){Nn.getTileValuesForPainting(0,0,Pe,on,Bf),Dv.getTiles(Bf,0,0,Pe,on,n);for(let t=0;t<Pe*on;t++){const e=Bf[t];e!==Yu[t]&&(Yu[t]=e,oh(uR,e,t%Pe*16,Math.floor(t/Pe)*16))}}function ju(n,t,e,i=null){Nn=n,zi=t,jd=e;for(const s of Object.keys(Fr))delete Fr[s];dt=new um(Nn,e,um.SPEED_MED,i),i&&br.load(i),Dv=new sR(Nn),fR(Nn),Yu.fill(-2),Ft.reset(),nl=2,dt.setSpeed(nl),dt.addEventListener(Re,gR),dt.addEventListener(za,()=>{qu=!0,sp()}),Xt=32,$r(Pe/2,on/2),Ra.style.display="none",Vs(`Welcome to ${zi}! Zone some land, connect it with roads and power.`,"good"),AR(i?.life??null),uo(),Za()}let Sn=0,xn=0,Xt=32;function Iv(){const n=Pn/Xt,t=ai/Xt;Sn=Math.max(-n*.15,Math.min(Pe-n*.85,Sn)),xn=Math.max(-t*.15,Math.min(on-t*.85,xn))}function $r(n,t){Sn=n-Pn/Xt/2,xn=t-ai/Xt/2,Iv(),Ft?.centreOn(n,t)}function Zd(n){const t=Sn+Pn/Xt/2,e=xn+ai/Xt/2;Xt=n,$r(t,e),uo()}const Fl=(n,t)=>Fe?Ft.pick(n,t)??[-99,-99]:[Sn+(n-xi)/Xt,xn+(t-ps)/Xt];let Ft=null,Fe=!0;try{Fe=localStorage.getItem("tabletown.view")!=="2d"}catch{}Ft=new eR;Xr.appendChild(Ft.canvas);const fo=Ie("canvas","pix");fo.id="view";fo.width=Pn;fo.height=ai;const Je=fo.getContext("2d");Je.imageSmoothingEnabled=!1;const zh=Ie("div");zh.id="top";const Uv=Ie("div");Uv.id="tools";const kl=Ie("canvas");kl.id="mini";kl.width=240;kl.height=200;const Ti=kl.getContext("2d");Ie("div","",Xr,"Tap the map to jump there").id="miniLbl";const Xc=Ie("div","off");Xc.id="news";const Fo=Ie("div");Fo.id="tip";const zf=Ie("div","toast");zh.innerHTML=`
  <div class="brand"><b>TABLETOWN</b><span id="cityName"></span></div>
  <div class="stat"><small>DATE</small><b id="sDate"></b></div>
  <div class="stat" style="min-width:132px"><small>FUNDS</small><b id="sFunds"></b></div>
  <div class="stat"><small id="sClass">POPULATION</small><b id="sPop"></b></div>
  <div id="rci"><div class="mid"></div>
    <div class="b" id="rR" style="left:12px;background:var(--res)"></div><div class="l" style="left:12px">R</div>
    <div class="b" id="rC" style="left:39px;background:var(--com)"></div><div class="l" style="left:39px">C</div>
    <div class="b" id="rI" style="left:66px;background:var(--ind)"></div><div class="l" style="left:66px">I</div></div>
  <div class="sep"></div>
  <div class="tb sq spd" data-s="0">II</div><div class="tb sq spd" data-s="1">&gt;</div><div class="tb sq spd" data-s="2">&gt;&gt;</div><div class="tb sq spd" data-s="3" style="font-size:15px">&gt;&gt;&gt;</div>
  <div class="sep"></div>
  <div class="tb sq" id="zOut">−</div><div class="tb sq" id="zIn">+</div>
  <div class="tb" id="bOver" style="width:140px">MAP</div>
  <div class="tb" id="bBudget">BUDGET</div>
  <div class="tb" id="bEval">EVAL</div>
  <div class="tb" id="bGraph">GRAPHS</div>
  <div class="tb" id="bDis">DISASTER</div>
  <div class="tb" id="bMenu">MENU</div>`;const ce=n=>document.getElementById(n);zh.querySelectorAll(".spd").forEach(n=>Lt(n,()=>{nl=+n.dataset.s,dt?.setSpeed(nl),we.tap(),uo()}));Lt(ce("zOut"),()=>Fe?Ft.zoomBy(1.4):Zd(Xt===48?32:16));Lt(ce("zIn"),()=>Fe?Ft.zoomBy(1/1.4):Zd(Xt===16?32:48));const Ov=Ie("div");Ov.id="viewCtl";Ov.innerHTML='<div class="tb sq" id="rotL">&#10226;</div><div class="tb sq" id="rotR">&#10227;</div><div class="tb sq" id="b3d"></div>';function Kd(){document.body.classList.toggle("three",Fe),Ft.canvas.style.display=Fe?"block":"none",fo.style.display=Fe?"none":"block",ce("rotL").style.display=ce("rotR").style.display=Fe?"":"none",ce("b3d").textContent=Fe?"2D":"3D";try{localStorage.setItem("tabletown.view",Fe?"3d":"2d")}catch{}}Lt(ce("rotL"),()=>{Ft.rotate(-1),we.tap()});Lt(ce("rotR"),()=>{Ft.rotate(1),we.tap()});Lt(ce("b3d"),()=>{const[n,t]=Fe?[Ft.tx,Ft.tz]:[Sn+Pn/Xt/2,xn+ai/Xt/2];Fe=!Fe,Kd(),$r(n,t),we.tap()});Lt(ce("bOver"),()=>Yv());Lt(ce("bBudget"),()=>sp());Lt(ce("bEval"),()=>Xv());Lt(ce("bGraph"),()=>$v());Lt(ce("bDis"),()=>qv());Lt(ce("bMenu"),()=>jv());const Jd=Ie("div","p2");Jd.id="tools2";function pR(n){const t=n.el,e=Ie("div","phead",t,`<div class="pbtn" data-a="wish">${Jt("⭐")}<b>WISHES</b><i class="badge"></i></div><div class="pbtn" data-a="places">${Jt("🎡")}<b>PLACES</b></div><div class="pbtn" data-a="book">${Jt("📖")}<b>BOOK</b></div>`);Lt(e.querySelector("[data-a=wish]"),()=>i_(n)),Lt(e.querySelector("[data-a=places]"),()=>s_(n)),Lt(e.querySelector("[data-a=book]"),()=>fh(n)),Ie("div","pstat",t);for(const i of qd){const s=Ie("div","tool",t),r=i.glyph?`<div class="emo">${i.glyph}</div>`:"";if(s.innerHTML=`${r}${i.cost?`<div class="co">$${Ye(i.cost)}</div>`:""}`,!i.glyph){const a=Ie("canvas","pix",s);a.width=48,a.height=48,a.dataset.tool=i.id}Ie("div","nm",s,i.name),Lt(s,()=>Qd(n,i)),n.btns.set(i.id,s)}}function Qd(n,t){n.current=t,we.tool(),Vh(),$s(t.size>1?"Hold a finger on the map, slide it into place, then lift to build":t.drag?"Drag a finger across the map to draw":t.id==="pan"?"Drag to move around the map":"Tap anything on the map")}On.push({id:0,current:ja.road,el:Uv,btns:new Map},{id:1,current:ja.road,el:Jd,btns:new Map});On.forEach(pR);function mR(){document.querySelectorAll("#tools canvas, #tools2 canvas").forEach(n=>{const t=ja[n.dataset.tool],e=n.getContext("2d");if(e.imageSmoothingEnabled=!1,t.centre!==void 0){const i=t.size,s=t.centre-i-1,r=48/i;for(let a=0;a<i*i;a++)oh(e,s+a,a%i*r,Math.floor(a/i)*r,r)}else oh(e,t.tile,0,0,48)})}function Vh(){for(const n of On){for(const[t,e]of n.btns)e.classList.toggle("on",t===n.current.id);n.el.querySelector("[data-a=places]").classList.toggle("on",!!n.current.place)}}function tp(){document.body.classList.toggle("two",Yn),Ft?.setCentre(Yn?880:1005),Jd.style.display=Yn?"":"none";try{localStorage.setItem("tabletown.two",Yn?"1":"0")}catch{}}let vm=0;function $s(n,t=!1){Fo.textContent=n,Fo.classList.toggle("warn",t),clearTimeout(vm),vm=window.setTimeout(()=>{Fo.textContent="Two fingers: drag, spread to zoom",Fo.classList.remove("warn")},t?2500:5e3)}$s("Two fingers: drag, spread to zoom");let _m=0,Ic=null;function Vs(n,t="",e=null){Ic=e,Xc.className=t,Xc.innerHTML=`<span>${n}</span>${e?'<div class="tb go" id="nGo">GO THERE</div>':""}`,e&&Lt(ce("nGo"),()=>{Ic&&$r(Ic[0],Ic[1])}),clearTimeout(_m),_m=window.setTimeout(()=>Xc.classList.add("off"),t==="bad"?12e3:7e3)}let Mm=0,Sm=0;function Os(n,t=""){zf.innerHTML=`${n}${t?`<small>${t}</small>`:""}`,zf.classList.add("on"),setTimeout(()=>zf.classList.remove("on"),3800)}function gR(n){const t=n.subject,e=_n.messageText[t]??t,i={[El]:"TOWN",[Ml]:"CITY",[_l]:"CAPITAL",[Sl]:"METROPOLIS",[xl]:"MEGALOPOLIS"};if(i[t]){Fr[t]||(Fr[t]=!0,Os(`${zi} is now a ${i[t]}!`,`Population ${Ye(dt.evaluation.cityPop)}`),we.good());return}const s=n.data&&n.data.x!==void 0?[n.data.x,n.data.y]:null,r={[Ir]:"nopower",[ll]:"nopower",[pl]:"pollution",[dl]:"crime",[eo]:"fire",[xh]:"fire",[Th]:"crime",[Eh]:"jobs",[bh]:"jobs",[yh]:"roads",[yl]:"taxes"};if(r[t]&&tt&&tt.learn(r[t]),tt&&Ps.includes(t)&&performance.now()-Sm>6e4&&(Sm=performance.now(),ss(`${e}`,`${zi} had a scary day, but everyone pulled together.`,"🚨")),_n.badMessages[t]){Mm=performance.now(),Vs(e,"bad",s),Ps.includes(t)?we.siren():we.news();return}performance.now()-Mm<15e3||Vs(e,_n.goodMessages[t]?"good":"",s)}const Nv="tabletown.city";function Za(){if(dt)try{const n={name:zi,level:jd};br.save(n),dt.save(n),n.reached={...Fr},tt&&(n.life=tt.st),localStorage.setItem(Nv,JSON.stringify(n))}catch{}}function vR(){try{const n=localStorage.getItem(Nv);return n?JSON.parse(n):null}catch{return null}}setInterval(Za,6e4);function uo(){if(!dt)return;const n=dt._cityTime,t=Math.floor(n/48)+1900,e=Math.floor(n%48)>>2;ce("cityName").textContent=zi,ce("sDate").textContent=`${_n.months[e]} ${t}`;const i=dt.budget.totalFunds;ce("sFunds").textContent=Zi(i),ce("sFunds").classList.toggle("neg",i<0),ce("sPop").textContent=Ye(dt.evaluation.cityPop),ce("sClass").textContent=_n.cityClass[dt.evaluation.cityClass]??"POPULATION";const s=dt._valves,r=(a,o)=>{const l=Math.max(-1,Math.min(1,o/1500))*22,c=ce(a);c.style.height=`${Math.abs(l)}px`,c.style.top=l>0?`${25-l}px`:"25px",c.style.opacity=l>0?"1":"0.55"};r("rR",s.resValve),r("rC",s.comValve),r("rI",s.indValve),zh.querySelectorAll(".spd").forEach(a=>a.classList.toggle("on",+a.dataset.s===nl)),ce("bOver").textContent=Hh.find(a=>a.id===Cn).name,hh(),ce("zOut").style.opacity=Xt===16?"0.4":"1",ce("zIn").style.opacity=Xt===48?"0.4":"1"}setInterval(uo,250);const Hh=[{id:"none",name:"MAP",map:"",col:""},{id:"power",name:"POWER",map:"",col:""},{id:"density",name:"PEOPLE",map:"populationDensityMap",col:"80,160,255"},{id:"traffic",name:"TRAFFIC",map:"trafficDensityMap",col:"255,150,40"},{id:"pollution",name:"POLLUTION",map:"pollutionDensityMap",col:"170,120,40"},{id:"crime",name:"CRIME",map:"crimeRateMap",col:"255,50,60"},{id:"land",name:"LAND VALUE",map:"landValueMap",col:"60,220,120"},{id:"growth",name:"GROWTH",map:"rateOfGrowthMap",col:""},{id:"fire",name:"FIRE COVER",map:"fireStationEffectMap",col:"255,110,40"},{id:"police",name:"POLICE COVER",map:"policeStationEffectMap",col:"80,130,255"}];let Cn="none";function _R(n,t){const e=Hh.find(o=>o.id===Cn);if(Cn==="power"){const o=Nn.getTile(n,t);return!o.isConductive()&&!o.isZone()?null:o.isPowered()?[255,230,60,.6]:o.isZone()?[255,40,40,.8]:[120,120,140,.55]}const i=dt.blockMaps[e.map].worldGet(n,t);if(Cn==="growth")return Math.abs(i)<2?null:i>0?[60,230,120,Math.min(.8,i/60)]:[255,60,60,Math.min(.8,-i/60)];if(i<=0)return null;const[s,r,a]=e.col.split(",").map(Number);return[s,r,a,Math.min(.85,.15+i/200)]}function MR(n,t,e,i){if(Cn==="none")return;const s=Hh.find(r=>r.id===Cn);if(Je.save(),Je.fillStyle="rgba(0,0,0,.35)",Je.fillRect(0,0,Pn,ai),Cn==="power")for(let r=Math.max(0,t);r<Math.min(on,i);r++)for(let a=Math.max(0,n);a<Math.min(Pe,e);a++){const o=Nn.getTile(a,r);!o.isConductive()&&!o.isZone()||(Je.fillStyle=o.isPowered()?"rgba(255,230,60,.55)":o.isZone()?"rgba(255,40,40,.75)":"rgba(120,120,140,.5)",Je.fillRect((a-Sn)*Xt,(r-xn)*Xt,Xt,Xt))}else{const r=dt.blockMaps[s.map],a=r.blockSize;for(let o=Math.max(0,Math.floor(t/a)*a);o<Math.min(on,i);o+=a)for(let l=Math.max(0,Math.floor(n/a)*a);l<Math.min(Pe,e);l+=a){const c=r.worldGet(l,o);let h;if(Cn==="growth"){if(Math.abs(c)<2)continue;h=c>0?`rgba(60,230,120,${Math.min(.8,c/60)})`:`rgba(255,60,60,${Math.min(.8,-c/60)})`}else{if(c<=0)continue;h=`rgba(${s.col},${Math.min(.85,c/200)})`}Je.fillStyle=h,Je.fillRect((l-Sn)*Xt,(o-xn)*Xt,a*Xt,a*Xt)}}Je.restore()}const kr=new Map;let xm=0,Em="";function SR(n){Ft.setGhosts([...kr.values()]),Ft.population=dt.evaluation.cityPop,Ft.update(dt,Nn,n,dt.isPaused()||ho);const t=performance.now();(Cn!==Em||Cn!=="none"&&t-xm>700)&&(Em=Cn,xm=t,Ft.setOverlay(Cn==="none"?null:_R)),Ft.render(n)}function xR(n=16){if(!dt)return;if(dR(dt.isPaused()),Fe)return SR(n);Je.fillStyle="#05070c",Je.fillRect(0,0,Pn,ai);const t=Pn/Xt,e=ai/Xt;Je.drawImage(Nl,Sn*16,xn*16,t*16,e*16,0,0,Pn,ai);const i=Math.floor(Sn),s=Math.floor(xn),r=Math.ceil(Sn+t),a=Math.ceil(xn+e),o=dt.spriteManager.getSpritesInView(i-3,s-3,(r-i+6)*16,(a-s+6)*16),l=Xt/16;for(const c of o)Je.drawImage(Pv,(c.frame-1)*48,(c.type-1)*48,c.width,c.width,((c.x+c.xOffset)/16-Sn)*Xt,((c.y+c.yOffset)/16-xn)*Xt,c.width*l,c.width*l);MR(i,s,r,a);for(const c of kr.values()){const h=(c.x-Sn)*Xt,u=(c.y-xn)*Xt;Je.fillStyle="rgba(255,220,80,.22)",Je.fillRect(h,u,c.n*Xt,c.n*Xt),Je.strokeStyle="#ffd84a",Je.lineWidth=3,Je.strokeRect(h+1.5,u+1.5,c.n*Xt-3,c.n*Xt-3)}}let Vf=0;function ER(){if(dt){if(Ti.imageSmoothingEnabled=!0,Ti.drawImage(Nl,0,0,Pe*16,on*16,0,0,240,200),Ti.strokeStyle="#ffd84a",Ti.lineWidth=2,Fe){const n=Ft.footprint(xi,ps,xi+Pn,ps+ai);Ti.beginPath(),n.forEach(([t,e],i)=>i?Ti.lineTo(t*2,e*2):Ti.moveTo(t*2,e*2)),Ti.closePath(),Ti.stroke();return}Ti.strokeRect(Sn*2,xn*2,Pn/Xt*2,ai/Xt*2)}}function Fv(){dt&&!ho&&dt.simTick(),setTimeout(Fv,0)}let bm=performance.now();function kv(n){const t=n-bm;bm=n,dt&&!dt.isPaused()&&!ho&&dt.spriteManager.moveObjects(dt._constructSimData()),xR(t),Vf+=t,Vf>(Fe?150:400)&&(Vf=0,ER()),TR(),dt&&tt&&(UR(n,t),LR(n),DR()),requestAnimationFrame(kv)}let ym=0;function il(n,t,e){const i=As[n.id];if(!i||t<0||e<0||t>=Pe||e>=on)return!1;if(i.doTool(t,e,dt.blockMaps),!i.modifyIfEnoughFunding(dt.budget))return performance.now()-ym>800&&(ym=performance.now(),i.result===i.TOOLRESULT_NO_MONEY?(Qv(n.name,n.cost),we.error()):i.result===i.TOOLRESULT_NEEDS_BULLDOZE&&($s("Bulldoze that spot first",!0),we.error())),!1;n.id==="bulldozer"?we.doze():n.size>1?we.zone():we.build();const r={road:"roads",residential:"zones",commercial:"jobs",industrial:"zones",coal:"power",nuclear:"nuclear",fire:"fire",police:"crime",airport:"airport",port:"port",stadium:"stadium",park:"trees",wire:"power",rail:"traffic"};return r[n.id]&&tt?.learn(r[n.id]),!0}function bR(n,t,e,i,s){let r=n,a=t;const o=Math.abs(e-n),l=Math.abs(i-t),c=n<e?1:-1,h=t<i?1:-1;let u=o-l;for(;s(r,a),!(r===e&&a===i);)r===e?a+=h:a===i?r+=c:Math.abs(u-l)<Math.abs(u+o)?(u-=l,r+=c):(u+=o,a+=h)}function Bv(n,t,e){return[Math.round(n-e/2),Math.round(t-e/2)]}const Tm=[_e,st,sl,Br,Hs,Ja,Yo,Ce,Mi,os,Gs,ld,rl,ls,o1,cd,l1,c1,$m,h1,Si,Zm,Ds,u1,ud,cs,952];function zv(n,t){if(n<0||t<0||n>=Pe||t>=on)return null;let e=Nn.getTileValue(n,t);e>=d1&&e<ud&&(e=cd);let i=0;for(;i<Tm.length-1&&!(e<Tm[i+1]);i++);const s=dt.blockMaps,r=c=>s[c].worldGet(n,t)>>6&3,a=s.landValueMap.worldGet(n,t),o=Nn.getTile(n,t),l=[["Density",_n.densityStrings[r("populationDensityMap")]],["Land value",_n.landValueStrings[a>=150?3:a>=80?2:a>=30?1:0]],["Crime",_n.crimeStrings[r("crimeRateMap")]],["Pollution",_n.pollutionStrings[r("pollutionDensityMap")]],["Growth",_n.rateStrings[r("rateOfGrowthMap")]]];return(o.isConductive()||o.isZone())&&l.push(["Power",o.isPowered()?"On":"OFF"]),{title:_n.zoneTypes[i],rows:l}}function Vv(n){return`<h3>${n.title}</h3><div class="grid2">${n.rows.map(([t,e])=>`<span>${t}</span><span class="v">${e}</span>`).join("")}</div>`}const Ma=Ie("div","bubble");Ma.style.display="none";let wm=0;function yR(n,t,e,i,s=On[0]){const r=CR(e,i);if(r)return op(r,s);const a=tt?.st.places.find(l=>e>=l.x&&i>=l.y&&e<l.x+sn[l.id].n&&i<l.y+sn[l.id].n);if(a){const l=sn[a.id];$s(`${l.name}: ${l.blurb}`),PR(l.fact);return}const o=zv(e,i);o&&(Ma.innerHTML=Vv(o),Ma.style.display="block",Ma.style.left=`${Math.min(xi+Pn-310,Math.max(xi+10,n+30))}px`,Ma.style.top=`${Math.min(el-260,Math.max(ps+10,t-120))}px`,we.tap(),clearTimeout(wm),wm=window.setTimeout(()=>Ma.style.display="none",6e3))}const Di=new Map,ep=(n,t)=>n>=xi&&n<xi+Pn&&t>=ps&&t<ps+ai,Am=(n,t)=>n>=5&&n<245&&t>=846&&t<1046;function Hv(n,t){$r((n-5)/2,(t-846)/2)}function Zu(n,t,e,i,s){if(cE(),!ep(t,e)&&!Am(t,e)){pm(i,s),Di.set(n,{id:n,x:t,y:e,t0:performance.now(),mode:"button",last:null,partner:-1,pl:On[0]});return}const r=document.elementFromPoint(i,s);if(r&&r!==fo&&r!==Ft.canvas&&r!==kl){pm(i,s),Di.set(n,{id:n,x:t,y:e,t0:performance.now(),mode:"button",last:null,partner:-1,pl:On[0]});return}if(!dt)return;if(Am(t,e)){Hv(t,e),Di.set(n,{id:n,x:t,y:e,t0:performance.now(),mode:"mini",last:null,partner:-1,pl:On[0]});return}const a=Lv(e),o=a.current,l={id:n,x:t,y:e,t0:performance.now(),mode:o.id==="pan"?"pan":"wait",last:null,partner:-1,pl:a};for(const c of Di.values())if((c.mode==="wait"||c.mode==="pan")&&performance.now()-c.t0<350&&Math.hypot(c.x-t,c.y-e)<300&&c.partner<0){c.mode="pan",c.partner=n,kr.delete(c.id),l.mode="pan",l.partner=c.id;break}if(Di.set(n,l),l.mode==="wait"){if(o.size>1){const[c,h]=Fl(t,e),[u,f]=Bv(c,h,o.size);kr.set(n,{x:u,y:f,n:o.size,pl:a.id})}setTimeout(()=>{l.mode==="wait"&&(l.mode="tool",l.pl.current.drag&&Gv(l,l.x,l.y))},120)}}function Gv(n,t,e){const i=n.pl.current,[s,r]=Fl(t,e),a=Math.floor(s),o=Math.floor(r);n.last?(n.last[0]!==a||n.last[1]!==o)&&bR(n.last[0],n.last[1],a,o,(l,c)=>l===n.last[0]&&c===n.last[1]?0:il(i,l,c)):il(i,a,o),n.last=[a,o]}function Ku(n,t,e){const i=Di.get(n);if(!i)return;const s=t-i.x,r=e-i.y;if(i.x=t,i.y=e,i.mode==="mini")return Hv(t,e);if(i.mode==="pan"&&Fe){const o=i.partner>=0?Di.get(i.partner):void 0;if(o){const l=Math.hypot(t-s-o.x,e-r-o.y),c=Math.hypot(t-o.x,e-o.y);Ft.pan((t-s+o.x)/2,(e-r+o.y)/2,(t+o.x)/2,(e+o.y)/2),l>40&&c>40&&Ft.zoomBy(l/c)}else Ft.pan(t-s,e-r,t,e);return}if(i.mode==="pan"){if(i.partner>=0&&Di.has(i.partner)&&i.partner<n)return;Sn-=s/Xt,xn-=r/Xt,Iv();return}const a=i.pl.current;if(a.size>1&&(i.mode==="wait"||i.mode==="tool")){const[o,l]=Fl(t,e),[c,h]=Bv(o,l,a.size);kr.set(n,{x:c,y:h,n:a.size,pl:i.pl.id});return}i.mode==="tool"&&a.drag&&Gv(i,t,e)}function $c(n){const t=Di.get(n);if(Di.delete(n),!t||!dt)return;const e=kr.get(n);if(kr.delete(n),t.mode!=="wait"&&t.mode!=="tool"||!ep(t.x,t.y))return;const[i,s]=Fl(t.x,t.y),r=t.pl.current;r.place&&e?n_(r.place,e.x,e.y,t.pl):r.size>1&&e?il(r,e.x+1,e.y+1):r.id==="query"?yR(t.x,t.y,Math.floor(i),Math.floor(s),t.pl):r.drag&&!t.last&&il(r,Math.floor(i),Math.floor(s))}const Aa=new Map;function Wv(n){const t=performance.now();for(const e of n){let i=Aa.get(e.id);i||(i={el:Ie("div","bubble"),x:e.x,y:e.y,seen:t},Aa.set(e.id,i),we.tap()),i.x=e.x,i.y=e.y,i.seen=t}for(const[e,i]of Aa)t-i.seen>300&&(i.el.remove(),Aa.delete(e))}let Rm=0;function TR(){if(!(!Aa.size||!dt)&&!(performance.now()-Rm<150)){Rm=performance.now();for(const n of Aa.values()){if(!ep(n.x,n.y)){n.el.style.display="none";continue}const[t,e]=Fl(n.x,n.y),i=zv(Math.floor(t),Math.floor(e));i&&(n.el.style.display="block",n.el.innerHTML=Vv(i),n.el.style.left=`${Math.min(xi+Pn-310,n.x+70)}px`,n.el.style.top=`${Math.max(ps+10,Math.min(el-260,n.y-140))}px`)}}}let Fa=null;function qs(){Fa?.remove(),Fa=null,ho=!1}function Vi(n,t,e=!1,i){qs(),ho=e,Fa=Ie("div",i&&i.id===1?"win flip":"win",Xr,`<h2>${n}</h2><div class="tb sq rot">↻</div><div class="tb sq x">✕</div><div class="body">${t}</div>`);const s=Fa;return Lt(s.querySelector(".x"),()=>s===Fa?ip():null),Lt(s.querySelector(".rot"),()=>s.classList.toggle("flip")),we.tap(),s}let np=!1;function ip(){np&&wR(),qs()}function sp(){if(!dt)return;np=!0;const n=dt.budget,t=Vi("Budget",'<div id="bud"></div><div class="row"><div class="tb big" id="bAuto"></div><div class="tb big go" id="bDone">DONE</div></div><div class="note">Taxes are collected once a year. Set funding below 100% to save money, but roads crumble and fire and police coverage shrink.</div>',!0),e=()=>{const i=o=>Math.round(o*100),s=(o,l)=>Math.round(o*l),r=s(n.roadMaintenanceBudget,n.roadPercent)+s(n.fireMaintenanceBudget,n.firePercent)+s(n.policeMaintenanceBudget,n.policePercent);t.querySelector("#bud").innerHTML=`<div class="grid2">
      <span>Tax rate</span><div class="ctl"><div class="tb sq" data-a="tax-">−</div><div class="val">${n.cityTax}%</div><div class="tb sq" data-a="tax+">+</div></div>
      <span>Roads <small style="color:var(--dim)">(needs ${Zi(n.roadMaintenanceBudget)})</small></span><div class="ctl"><div class="tb sq" data-a="road-">−</div><div class="val">${i(n.roadPercent)}%</div><div class="tb sq" data-a="road+">+</div></div>
      <span>Fire dept <small style="color:var(--dim)">(needs ${Zi(n.fireMaintenanceBudget)})</small></span><div class="ctl"><div class="tb sq" data-a="fire-">−</div><div class="val">${i(n.firePercent)}%</div><div class="tb sq" data-a="fire+">+</div></div>
      <span>Police <small style="color:var(--dim)">(needs ${Zi(n.policeMaintenanceBudget)})</small></span><div class="ctl"><div class="tb sq" data-a="police-">−</div><div class="val">${i(n.policePercent)}%</div><div class="tb sq" data-a="police+">+</div></div>
      <span style="margin-top:10px">Taxes this year</span><span class="v" style="margin-top:10px">${Zi(n.taxFund)}</span>
      <span>Spending</span><span class="v">${Zi(-r)}</span>
      <span>Cash flow</span><span class="v" style="color:${n.taxFund-r>=0?"var(--good)":"var(--bad)"}">${Zi(n.taxFund-r)}</span>
      <span>Treasury</span><span class="v">${Zi(n.totalFunds)}</span></div>`,t.querySelectorAll("[data-a]").forEach(o=>Lt(o,()=>{const l=o.dataset.a,c=l.endsWith("+");if(l.startsWith("tax"))n.setTax(Math.max(0,Math.min(20,n.cityTax+(c?1:-1))));else{const h=l.slice(0,-1)+"Percent";n[h]=Math.max(0,Math.min(1,Math.round((n[h]+(c?.1:-.1))*10)/10))}we.tap(),e()}));const a=t.querySelector("#bAuto");a.textContent=`AUTO BUDGET: ${n.autoBudget?"ON":"OFF"}`,a.classList.toggle("on",n.autoBudget)};e(),Lt(t.querySelector("#bAuto"),()=>{n.setAutoBudget(!n.autoBudget),e()}),Lt(t.querySelector("#bDone"),()=>ip())}function wR(){np=!1,qu?(dt.budget.doBudgetWindow(),qu=!1):dt.budget.updateFundEffects(),we.cash()}function Xv(){if(!dt)return;const n=dt.evaluation,t=[];for(let e=0;e<4;e++){const i=n.getProblemNumber(e);if(i===null||_n.problems[i]===void 0)continue;const s=n.problemVotes.find(r=>r.index===i)?.voteCount??0;s>0&&t.push(`<span>${_n.problems[i]}</span><span class="v">${s}%</span>`)}Vi("City Evaluation",`<div class="grid2">
      <span>Is the mayor doing a good job?</span><span></span>
      <span style="padding-left:20px">Yes</span><span class="v" style="color:var(--good)">${n.cityYes}%</span>
      <span style="padding-left:20px">No</span><span class="v" style="color:var(--bad)">${100-n.cityYes}%</span>
      <span style="margin-top:8px">Worst problems</span><span></span>
      ${t.length?t.join(""):'<span style="padding-left:20px;color:var(--dim)">None yet!</span><span></span>'}
      <span style="margin-top:8px">Population</span><span class="v" style="margin-top:8px">${Ye(n.cityPop)}</span>
      <span>Net migration</span><span class="v">${n.cityPopDelta>=0?"+":""}${Ye(n.cityPopDelta)}</span>
      <span>Assessed value</span><span class="v">${Zi(n.cityAssessedValue)}</span>
      <span>Category</span><span class="v">${_n.cityClass[n.cityClass]}</span>
      <span>Game level</span><span class="v">${_n.gameLevel[n.gameLevel]??["Easy","Medium","Hard"][jd]}</span>
      <span>Overall city score</span><span class="v">${n.cityScore} <small style="color:${n.cityScoreDelta>=0?"var(--good)":"var(--bad)"}">(${n.cityScoreDelta>=0?"+":""}${n.cityScoreDelta})</small></span>
    </div>`)}const Cm=[{key:"res",name:"Residential",col:"#4ad36a"},{key:"com",name:"Commercial",col:"#4a9aff"},{key:"ind",name:"Industrial",col:"#ffc83a"},{key:"money",name:"Cash flow",col:"#5affd8"},{key:"crime",name:"Crime",col:"#ff5a5a"},{key:"pollution",name:"Pollution",col:"#c87a3a"}],_a=new Set(["res","com","ind"]);let Ro=10;function $v(){if(!dt)return;const n=Vi("City History",'<canvas id="gc" width="700" height="300" style="width:700px;height:300px;border-radius:12px;background:#0c1220"></canvas><div class="row" id="gs"></div>'),t=()=>{const i=n.querySelector("#gc").getContext("2d");i.clearRect(0,0,700,300),i.strokeStyle="rgba(255,255,255,.08)";for(let l=1;l<4;l++)i.beginPath(),i.moveTo(0,l*75),i.lineTo(700,l*75),i.stroke();const s=dt._census,r=Cm.filter(l=>_a.has(l.key)).map(l=>({s:l,d:s[`${l.key}Hist${Ro}`]}));let a=1;for(const{s:l,d:c}of r)l.key!=="money"&&l.key!=="crime"&&l.key!=="pollution"&&(a=Math.max(a,...c));for(const{s:l,d:c}of r){const h=l.key==="money"||l.key==="crime"||l.key==="pollution"?255:a;i.strokeStyle=l.col,i.lineWidth=3,i.beginPath();for(let u=0;u<120;u++){const f=700-u/119*700,d=290-Math.max(0,c[u]??0)/h*280;u===0?i.moveTo(f,d):i.lineTo(f,d)}i.stroke()}i.fillStyle="#9aa6bf",i.font="16px Fredoka",i.fillText(Ro===10?"last 10 years":"last 120 years",10,22);const o=n.querySelector("#gs");o.innerHTML=Cm.map(l=>`<div class="tb ${_a.has(l.key)?"on":""}" data-k="${l.key}" style="${_a.has(l.key)?`background:${l.col};border-color:${l.col}`:""}">${l.name}</div>`).join("")+`<div class="tb" id="gr">${Ro===10?"10 YEARS":"120 YEARS"}</div>`,o.querySelectorAll("[data-k]").forEach(l=>Lt(l,()=>{_a.has(l.dataset.k)?_a.delete(l.dataset.k):_a.add(l.dataset.k),t()})),Lt(o.querySelector("#gr"),()=>{Ro=Ro===10?120:10,t()})};t()}function qv(){if(!dt)return;const n=dt.disasterManager,t=[["FIRE",()=>n.makeFire()],["FLOOD",()=>n.makeFlood()],["TORNADO",()=>dt.spriteManager.makeTornado()],["EARTHQUAKE",()=>n.makeEarthquake()],["MONSTER",()=>dt.spriteManager.makeMonster()],["PLANE CRASH",()=>n.makeCrash()],["MELTDOWN",()=>n.makeMeltdown()]],e=Vi("Disasters",`<div class="row" style="margin-top:0">${t.map(([r],a)=>`<div class="tb big danger" data-i="${a}">${r}</div>`).join("")}</div>
     <div class="row"><div class="tb big" id="dRand"></div></div>
     <div class="note">A meltdown needs a nuclear plant. Random disasters can strike at any time when they're switched on.</div>`);e.querySelectorAll("[data-i]").forEach(r=>Lt(r,()=>{t[+r.dataset.i][1](),we.boom(),qs()}));const i=e.querySelector("#dRand"),s=()=>{i.textContent=`RANDOM DISASTERS: ${n.disastersEnabled?"ON":"OFF"}`,i.classList.toggle("on",n.disastersEnabled)};s(),Lt(i,()=>{n.disastersEnabled=!n.disastersEnabled,s()})}function Yv(){if(!dt)return;Vi("Map View",`<div class="row" style="margin-top:0">${Hh.map(t=>`<div class="tb big ${t.id===Cn?"on":""}" data-o="${t.id}">${t.id==="none"?"NORMAL":t.name}</div>`).join("")}</div><div class="note">See where the power reaches, where people live, and where traffic, pollution and crime are worst.</div>`).querySelectorAll("[data-o]").forEach(t=>Lt(t,()=>{Cn=t.dataset.o,uo(),qs()}))}function jv(){const n=Vi("Menu",`<div class="row" style="margin-top:0">
      <div class="tb big" id="mDoze"></div>
      <div class="tb big" id="mSound"></div>
      <div class="tb big" id="mSave">SAVE NOW</div>
    </div>
    <div class="row"><div class="tb big" id="mTwo"></div><div class="tb big" id="mDay"></div></div>
    <div class="row"><div class="tb big danger" id="mNew">NEW CITY</div></div>
    <div class="note">Your city saves itself every minute. AUTO-BULLDOZE clears trees and rubble when you build.</div>
    <div class="note" style="font-size:13px;line-height:1.4">${Zv}</div>`,!0),t=()=>{const e=n.querySelector("#mDoze");e.textContent=`AUTO-BULLDOZE: ${br.getAutoBulldoze()?"ON":"OFF"}`,e.classList.toggle("on",br.getAutoBulldoze());const i=n.querySelector("#mSound");i.textContent=`SOUND: ${jh()?"OFF":"ON"}`,i.classList.toggle("on",!jh());const s=n.querySelector("#mTwo");s.textContent=`TWO PLAYERS: ${Yn?"ON":"OFF"}`,s.classList.toggle("on",Yn);const r=n.querySelector("#mDay");r.textContent=`DAY & NIGHT: ${mr?"ON":"OFF"}`,r.classList.toggle("on",mr)};Lt(n.querySelector("#mTwo"),()=>{Yn=!Yn,tp(),t()}),Lt(n.querySelector("#mDay"),()=>{mr=!mr;try{localStorage.setItem("tabletown.day",mr?"1":"0")}catch{}t()}),t(),Lt(n.querySelector("#mDoze"),()=>{br.setAutoBulldoze(!br.getAutoBulldoze()),t()}),Lt(n.querySelector("#mSound"),()=>{hE(!jh()),t()}),Lt(n.querySelector("#mSave"),()=>{Za(),$s("City saved!"),qs()}),Lt(n.querySelector("#mNew"),()=>{Za(),qs(),Kv()})}const Zv="City simulation: micropolisJS by Graeme McCutcheon (GPL-3.0), a port of Micropolis — the open-source release of the original 1989 city simulator. Tile and sprite art from Micropolis (GPL-3.0). Micropolis is a registered trademark of Micropolis Corporation (Micropolis GmbH) and is licensed here as a courtesy of the owner under the Micropolis Public Name License. This modified version is not affiliated with or endorsed by Electronic Arts or Micropolis GmbH. Emoji graphics: Twemoji by Twitter/X and contributors (CC-BY 4.0).",Ra=Ie("div");Ra.id="title";let lh=null,Sa=0,Hf=0;function Kv(){Ra.style.display="flex";const n=vR();Ra.innerHTML=`<div class="col">
      <div class="logo">TABLE<br>TOWN</div>
      <div class="sub">Build a town together. Make room for homes, shops and factories. Meet the families who move in. They&rsquo;ll tell you what they wish the town had.</div>
      <div class="label">CITY NAME</div>
      <div class="row" style="margin-top:0"><div class="tb big" id="tName">${No[Sa]}</div></div>
      <div class="label">DIFFICULTY</div>
      <div class="row" style="margin-top:0">${["EASY","MEDIUM","HARD"].map((t,e)=>`<div class="tb big ${e===Hf?"on":""}" data-l="${e}">${t}</div>`).join("")}</div>
      <div class="row" style="margin-top:30px">
        <div class="tb big go" id="tStart">BUILD HERE</div>
        <div class="tb big" id="tGen">NEW LAND</div>
        ${n?`<div class="tb big" id="tLoad">CONTINUE ${n.name}</div>`:""}
      </div>
    </div>
    <canvas id="preview" class="pix" width="600" height="500"></canvas>
    <div class="credit">${Zv}</div>`,Lt(ce("tName"),()=>{Sa=(Sa+1)%No.length,ce("tName").textContent=No[Sa]}),Ra.querySelectorAll("[data-l]").forEach(t=>Lt(t,()=>{Hf=+t.dataset.l,Ra.querySelectorAll("[data-l]").forEach(e=>e.classList.toggle("on",e===t))})),Lt(ce("tGen"),()=>Pm()),Lt(ce("tStart"),()=>ju(lh,No[Sa],Hf)),n&&Lt(ce("tLoad"),()=>{const t=new iR(Pe,on);Object.assign(Fr,n.reached??{}),ju(t,n.name,n._gameLevel??n.level??0,n),Object.assign(Fr,n.reached??{})}),Pm()}function Pm(){lh=nR(Pe,on);const t=ce("preview").getContext("2d"),e=document.createElement("canvas");e.width=Pe*16,e.height=on*16;const i=e.getContext("2d");for(let s=0;s<on;s++)for(let r=0;r<Pe;r++)oh(i,lh.getTileValue(r,s),r*16,s*16);t.imageSmoothingEnabled=!0,t.drawImage(e,0,0,600,500),we.tap()}let tt=null,mr=!0;try{mr=localStorage.getItem("tabletown.day")!=="0"}catch{}let Ju=null,Jv=null;function AR(n){tt=new JA({raw:t=>Nn._data[t].getRawValue(),block:(t,e,i)=>dt.blockMaps[t].worldGet(e,i),census:()=>dt._census,funds:()=>dt.budget.totalFunds,pop:()=>dt.evaluation.cityPop,time:()=>dt._cityTime},n??void 0),tt.scan(),Ft.setPlaces(tt.st.places);for(const t of gr)t.el.remove();gr=[],n||setTimeout(()=>ss(`${zi} is founded!`,"A brand new town, with room for everyone.","🏡"),2500)}const RR=()=>{const n=dt._cityTime;return`${_n.months[Math.floor(n%48)>>2]} ${Math.floor(n/48)+1900}`},Qu=(n,t,e=0)=>Fe?Ft.project(n,t,e):[xi+(n-Sn)*Xt,ps+(t-xn)*Xt],td=n=>!!n&&n[0]>xi+30&&n[0]<(Yn?1480:xi+Pn-30)&&n[1]>ps+70&&n[1]<el-90;function Qv(n,t){const e=Math.floor(dt.budget.totalFunds);$s(e<t?`You have $${Ye(Math.max(0,e))}. ${n} costs $${Ye(t)}, so you need $${Ye(t-e)} more!`:"Not enough money!",!0),tt?.learn("money")}function CR(n,t){if(!tt)return null;const e=tt.families.get(t*Pe+n);if(e)return e;for(const i of tt.homes)if(Math.abs(i.zone%Pe-n)<=1&&Math.abs(Math.floor(i.zone/Pe)-t)<=1)return i;return null}function ss(n,t,e){if(!tt)return;const i={date:RR(),title:n,text:t,emoji:e};tt.st.book.unshift(i),tt.st.book.length>60&&(tt.st.book.length=60),tt.st.book.forEach((s,r)=>{r>=36&&delete s.img}),Fe&&Ft.snapshot(s=>i.img=s||void 0)}const Ki=Ie("div","fact");Ki.style.display="none";const rp=[];let Lm=0;function t_(n){rp.push(n),Ki.style.display==="none"&&ch()}function PR(n){rp.unshift(n),ch()}function ch(){const n=rp.shift();if(clearTimeout(Lm),!n){Ki.style.display="none";return}Ki.innerHTML=`<div class="fi">${Jt("💡")}</div><div class="ft"><small>DID YOU KNOW?</small>${Fi(n)}</div><div class="tb sq" data-a="say">${Jt("🔊")}</div><div class="tb sq" data-a="rot">↻</div><div class="tb sq" data-a="x">✕</div>`,Ki.style.display="flex",Lt(Ki.querySelector("[data-a=say]"),()=>Ul(n)),Lt(Ki.querySelector("[data-a=rot]"),()=>Ki.classList.toggle("flip")),Lt(Ki.querySelector("[data-a=x]"),()=>ch()),Fs.pop(),Lm=window.setTimeout(ch,16e3)}let gr=[],Dm=0;const ap=Ie("div");ap.id="bubbles";function Im(n){return Fe?n.apt?Ft.topAt(n.zone%Pe,Math.floor(n.zone/Pe))+.2:.6:0}function LR(n){if(n-Dm>2800&&gr.length<3&&tt.homes.length&&!Fa){Dm=n;for(let t=0;t<12;t++){const e=tt.homes[Math.floor(Math.random()*tt.homes.length)];if(gr.some(a=>a.f===e))continue;const i=Qu(e.x+.5,e.y+.5,Im(e));if(!td(i))continue;const s=tt.thought(e),r=Ie("div","bub",ap,`<div class="bf">${Jt(s.who.face)}</div><div class="bt"><b>${s.who.name}</b>${Fi(s.emoji+" "+s.text)}</div>`);Lt(r,()=>{Fs.pop(),op(e,Lv(parseFloat(r.style.top)))}),gr.push({el:r,f:e,born:n});break}}gr=gr.filter(t=>{const e=n-t.born,i=Qu(t.f.x+.5,t.f.y+.5,Im(t.f));return e>7500||!td(i)?(t.el.remove(),!1):(t.el.style.left=`${i[0]}px`,t.el.style.top=`${i[1]}px`,t.el.classList.toggle("flip",Yn&&i[1]<540),t.el.style.opacity=e<300?`${e/300}`:e>7e3?`${(7500-e)/500}`:"1",!0)})}const Uc=new Map;function DR(){for(const n of tt.helps){let t=Uc.get(n.id);if(!t){t=Ie("div","help",ap,`${Jt(n.emoji)}<i>${Jt("❤️")}</i>`);const i=n.id;Lt(t,()=>IR(i)),Uc.set(n.id,t)}const e=Qu(n.x+.5,n.y+.5,Fe?.9:0);t.style.display=td(e)?"":"none",e&&(t.style.left=`${e[0]}px`,t.style.top=`${e[1]}px`)}for(const[n,t]of Uc)tt.helps.some(e=>e.id===n)||(t.remove(),Uc.delete(n))}function IR(n){const t=tt.resolveHelp(n);t&&(Fs.heart(),Ft.cheer(t.x+.5,t.y+.5,.6),Vs(`${Jt("❤️")} ${t.thanks} +1 kindness heart`,"good"),tt.learn("kindness"),tt.first("help")&&ss("Our first act of kindness",t.thanks,"❤️"),hh())}let ko=0,Um=0;function e_(){ko=performance.now()+22e3}const wi=n=>{const t=Math.max(0,Math.min(1,n));return t*t*(3-2*t)};function UR(n,t){const e=!dt.isPaused()&&!ho;tt.tick(n,e);for(const u of tt.events.splice(0))OR(u.kind,u.data);const i=dt._cityTime,s=Jv??i%48/4,r=(s+1)%12;Ft.snow=wi(r/.5)*(1-wi((r-2.2)/.6)),Ft.spring=wi((s-2.6)/.6)*(1-wi((s-4.4)/.6)),Ft.autumn=wi((s-8.4)/.8)*(1-wi((s-11)/.5)),Ft.snow>.6&&tt.learn("winter"),Ft.spring>.6&&tt.learn("spring"),Ft.autumn>.6&&tt.learn("autumn");const a=n%42e4/42e4;let o=mr?a<.6?0:a<.68?wi((a-.6)/.08):a<.9?1:1-wi((a-.9)/.08):0;if(o*=.85,n<ko&&(o=Math.max(o,.8*wi((ko-n)/1500)*wi((n-ko+22e3)/1500))),Ju!==null&&(o=Ju),Ft.night+=(o-Ft.night)*Math.min(1,t/400),Ft.night>.6&&tt.learn("night"),n<ko&&n>Um&&(Um=n+350+Math.random()*600,Ft.firework(),Fs.boom()),!e)return;const l=Math.floor(i/48)+1900,c=Math.floor(i%48)>>2,h=tt.st.fest;if(c===0&&i>40&&h.ny!==l&&(h.ny=l,e_(),Os(`Happy New Year ${l}!`,`Fireworks over ${zi}`),ss(`New Year ${l}`,`Fireworks lit up the sky over ${Ye(dt.evaluation.cityPop)} people.`,"🎆")),c===6&&h.fair!==l&&dt.evaluation.cityPop>0&&(h.fair=l,Ft.balloons(45),setTimeout(()=>Ft.balloons(30),4e3),Os("It's the Summer Fair!","Balloons, games and lemonade for everyone"),ss(`Summer Fair ${l}`,"Balloons floated over the whole town.","🎈")),c===3&&h.tree!==l&&(h.tree=l,Os("It's Tree Day!","Plant trees with the Park tool to keep the air fresh"),tt.learn("trees")),c===9&&h.harvest!==l&&tt.st.places.some(u=>u.id==="garden")){h.harvest=l;const u=20+Math.floor(Math.random()*60);tt.st.hearts+=1,Os("Harvest Festival!",`The community garden grew ${u} pumpkins to share. +1 heart`),ss(`Harvest ${l}`,`Neighbours shared ${u} pumpkins from the community garden.`,"🎃")}}function OR(n,t){switch(n){case"newWish":Vs(`${Jt("⭐")} New wish: ${Fi(t.text)}`,"good"),Fs.pop(),hh();break;case"granted":{const e=t.w;e.coins&&dt.budget.spend(-e.coins),Os("Wish granted!",Fi(`${e.who} says thank you!  ${e.coins?`+$${Ye(e.coins)}  `:""}❤️ +${e.hearts}  New sticker: ${t.sticker}`)),Fs.wish(),e.x!==void 0&&Ft.cheer(e.x+.5,e.y+.5,.8),ss(`A wish came true for ${e.who}`,e.text,e.emoji),hh();break}case"newHelp":Vs(`${Jt(t.emoji)} ${Fi(t.text)}`,"good",[t.x,t.y]),Fs.pop();break;case"popMark":Os(`${Ye(t.n)} people live in ${zi}!`,om(t.n)),ss(`${Ye(t.n)} people!`,`${om(t.n)}`,"🎉"),t.n>=1e3&&tt.learn("growth"),t.n>=500&&tt.learn("happy");break;case"fact":t_(t.text);break;case"placeGone":Vs(`Oh no, the ${sn[t.id].name.toLowerCase()} is gone!`,"bad",[t.x,t.y]),Ft.setPlaces(tt.st.places);break;case"sticker":Os("New sticker!",Fi(`For being so kind: ${t.s}`));break}}function n_(n,t,e,i){const s=sn[n];if(!tt.unlocked(n))return $s(`${s.name} isn't unlocked yet. Look in PLACES to see how!`,!0),we.error(),!1;const r=br.getAutoBulldoze();for(let a=e;a<e+s.n;a++)for(let o=t;o<t+s.n;o++){if(o<0||a<0||o>=Pe||a>=on)return!1;const l=Nn.getTileValue(o,a);if(!(l===_e||r&&(l>=sl&&l<=Cs||l>=Br&&l<=sd)))return $s("Bulldoze that spot first",!0),we.error(),!1}if(dt.budget.totalFunds<s.cost)return Qv(s.name,s.cost),we.error(),!1;for(let a=e;a<e+s.n;a++)for(let o=t;o<t+s.n;o++)Nn.setTile(o,a,Ca+(o*3+a)%4,12288);return dt.budget.spend(s.cost),tt.st.places.push({id:n,x:t,y:e,t:dt._cityTime}),Ft.setPlaces(tt.st.places),we.zone(),Fs.wish(),Ft.cheer(t+s.n/2,e+s.n/2,.6),Vs(`${Jt(s.emoji)} ${s.name} built! Neighbours nearby are happier.`,"good"),tt.first("place:"+n)&&(t_(s.fact),setTimeout(()=>ss(`Our first ${s.name.toLowerCase()}!`,s.blurb,s.emoji),600)),i.current=ja.query,Vh(),!0}function hh(){if(!tt||!dt)return;const n=tt.homes.length?tt.happiness>=75?"😄":tt.happiness>=55?"🙂":tt.happiness>=35?"😐":"😟":"🙂";for(const t of On){const e=t.el.querySelector(".badge");e.textContent=tt.st.wishes.length?`${tt.st.wishes.length}`:"",e.style.display=tt.st.wishes.length?"":"none";const i=t.el.querySelector(".pstat"),s=`${Jt(n)}<b>${tt.homes.length?tt.happiness+"%":"--"}</b><span>happy</span>${Jt("❤️")}<b>${tt.st.hearts}</b>`+(t.id===1?`<span class="p2x">$${Ye(dt.budget.totalFunds)}</span>`:"");i.dataset.h!==s&&(i.dataset.h=s,i.innerHTML=s)}}function op(n,t){const e=tt.mood(n),i=n.members.map(c=>`<div class="mem">${Jt(c.face,"big")}<b>${c.name}</b><small>${c.role==="girl"||c.role==="boy"?`age ${c.age}`:c.role==="mum"?"Mum":c.role==="dad"?"Dad":c.role==="grandma"?"Grandma":"Grandpa"}</small></div>`).join("")+(n.pet?`<div class="mem">${Jt(n.pet,"big")}<b>Pet</b><small>&nbsp;</small></div>`:""),s=n.likes.map(c=>`${Jt(tl[c][0])} ${tl[c][1]}`).join(" &nbsp;·&nbsp; "),r=e.reasons.filter(c=>Math.abs(c.w)>=1).slice(0,5).map(c=>`<div class="rsn ${c.good?"good":"bad"}">${Jt(c.emoji)}<span>${c.text}</span></div>`).join(""),a=tt.st.wishes.find(c=>c.fam===n.key),o=`This is ${Oo(n)}: ${n.members.map(c=>c.name).join(", ")}. They feel ${e.score} percent happy. ${e.reasons.slice(0,3).map(c=>c.text).join(" ")}`,l=Vi(`${Jt(e.face)} The ${n.surname} family`,`<div class="mems">${i}</div>
     ${n.apt?`<div class="note" style="margin-top:4px">They live in an apartment building with ${n.neighbours} neighbours.</div>`:""}
     <div class="likes">They love ${s}</div>
     <div class="moodbar"><i style="width:${e.score}%;background:${e.score>=55?"var(--good)":e.score>=35?"var(--accent)":"var(--bad)"}"></i><span>${e.score}% happy</span></div>
     <div class="rsns">${r}</div>
     ${a?`<div class="wishline">${Jt("⭐")} <b>Their wish:</b> ${Fi(a.text)}</div>`:""}
     <div class="row"><div class="tb big" id="fSay">${Jt("🔊")} READ TO ME</div></div>`,!1,t);Lt(l.querySelector("#fSay"),()=>Ul(o))}function i_(n){if(!tt)return;const t=tt.st.wishes.map(i=>{const s=tt.progress(i),r=[i.coins?`$${Ye(i.coins)}`:"",`${Jt("❤️")}×${i.hearts}`,"a sticker"].filter(Boolean).join(" + ");return`<div class="wish"><div class="wf">${Jt(i.face,"big")}<small>${i.who}</small></div>
        <div class="wt"><div class="wtext">${Jt(i.emoji)} ${Fi(i.text)}</div>
          <div class="bar"><i style="width:${Math.round(s.k*100)}%"></i></div>
          <div class="wline">${s.line}</div><div class="wrew">Reward: ${r}</div></div>
        <div class="wbtns"><div class="tb sq" data-say="${i.id}">${Jt("🔊")}</div>${i.x!==void 0?`<div class="tb" data-go="${i.id}">SHOW</div>`:""}</div></div>`}).join(""),e=Vi(`${Jt("⭐")} Wishes`,`${t||'<div class="note">No wishes right now. Keep building, and the townspeople will ask for things soon!</div>'}
     <div class="note">Wishes granted: <b>${tt.st.granted}</b> &nbsp;·&nbsp; Kindness hearts: <b>${tt.st.hearts}</b> &nbsp;·&nbsp; Look out for ${Jt("❤️")} bubbles in town: tap them to help someone!</div>`,!1,n);e.querySelectorAll("[data-say]").forEach(i=>Lt(i,()=>{const s=tt.st.wishes.find(r=>r.id===+i.dataset.say);s&&Ul(`${s.text} ${tt.progress(s).line}`)})),e.querySelectorAll("[data-go]").forEach(i=>Lt(i,()=>{const s=tt.st.wishes.find(r=>r.id===+i.dataset.go);s&&s.x!==void 0&&($r(s.x+.5,s.y+.5),s.place&&Qd(n,Yd(s.place)),qs())}))}function s_(n){if(!tt)return;const t=dt.evaluation.cityPop,e=$o.map(s=>{const r=tt.unlocked(s.id),a=tt.st.places.filter(l=>l.id===s.id).length;let o="";if(!r){const l=[];t<s.pop&&l.push(`${Ye(s.pop)} people (you have ${Ye(t)}: ${Ye(s.pop-t)} more!)`),tt.st.hearts<s.hearts&&l.push(`${s.hearts} kindness hearts (you have ${tt.st.hearts})`),o=`<div class="lock">${Jt("🔒")} Needs ${l.join(" and ")}</div>`}return`<div class="pc ${r?"":"locked"}" data-p="${s.id}">${Jt(s.emoji,"pe")}<b>${s.name}</b><div class="pcost">$${Ye(s.cost)} · ${s.n}×${s.n}</div>
      <div class="plk">${s.likes.map(l=>Jt(tl[l][0])).join("")}</div><small>${s.blurb}</small>${o}${a?`<div class="pbuilt">Built: ${a}</div>`:""}</div>`}).join(""),i=Vi(`${Jt("🎡")} Fun places`,`<div class="note" style="margin:0 0 10px">Places make the neighbours around them happier, especially people who love that thing. Tap one, then place it on the map.</div><div class="pgrid">${e}</div>`,!1,n);i.classList.add("wide"),i.querySelectorAll("[data-p]").forEach(s=>Lt(s,()=>{const r=s.dataset.p;if(!tt.unlocked(r)){we.error(),Ul(s.querySelector(".lock")?.textContent??"");return}qs(),Qd(n,Yd(r))}))}function fh(n,t=0,e=0){if(!tt)return;const i=["Scrapbook","Stickers","We learned"].map((a,o)=>`<div class="tb ${o===t?"on":""}" data-t="${o}">${a}</div>`).join("");let s="";if(t===0){const a=Math.max(1,Math.ceil(tt.st.book.length/8));e=Math.min(e,a-1),s=tt.st.book.length?`${a>1?`<div class="pager"><div class="tb" data-pg="${e-1}" ${e?"":'style="visibility:hidden"'}>◀ NEWER</div><span>Page ${e+1} of ${a}</span><div class="tb" data-pg="${e+1}" ${e<a-1?"":'style="visibility:hidden"'}>OLDER ▶</div></div>`:""}<div class="sgrid">${tt.st.book.slice(e*8,e*8+8).map(o=>`<div class="snap">${o.img?`<img src="${o.img}">`:`<div class="noimg">${Jt(o.emoji,"pe")}</div>`}<small>${o.date}</small><b>${Fi(o.emoji)} ${o.title}</b><span>${Fi(o.text)}</span></div>`).join("")}</div>`:`<div class="note">Your town's story will appear here.</div>`}else if(t===1){const a=tt.st.stickers.length;s=`<div class="note" style="margin:0 0 10px">You've collected <b>${a}</b> of <b>${Er.length}</b> stickers. ${a<Er.length?`${Er.length-a} more to find!`:"You found them all!"} Grant wishes and help neighbours to earn more.</div>
      <div class="stk">${Er.map(o=>tt.st.stickers.includes(o)?`<div class="st">${Jt(o,"se")}</div>`:'<div class="st no">?</div>').join("")}</div>`}else s=tt.st.learned.length?`<div class="lrn">${tt.st.learned.map(a=>`<div class="lr">${Jt("💡")}<span>${ah[a]}</span><div class="tb sq" data-f="${a}">${Jt("🔊")}</div></div>`).join("")}</div>`:'<div class="note">Things you discover while building will be saved here.</div>';const r=Vi(`${Jt("📖")} ${zi}'s book`,`<div class="row tabs" style="margin-top:0">${i}</div>${s}`,!1,n);r.classList.add("wide"),r.querySelectorAll("[data-t]").forEach(a=>Lt(a,()=>fh(n,+a.dataset.t))),r.querySelectorAll("[data-pg]").forEach(a=>Lt(a,()=>fh(n,0,+a.dataset.pg))),r.querySelectorAll("[data-f]").forEach(a=>Lt(a,()=>Ul(ah[a.dataset.f])))}const Om=(n,t)=>{const e=Xr.getBoundingClientRect();return[(n-e.left)/Us,(t-e.top)/Us]},r_=(n,t)=>{const e=Xr.getBoundingClientRect();return[e.left+n*Us,e.top+t*Us]};if(Yr.isOnDevice){const n=new Set;Yr.input.subscribe(t=>{const e=new Set,i=[];for(const s of t){const r=s.phase===yr.Ended||s.phase===yr.Canceled;if(s.type===Gf.Glyph){r||i.push({id:s.contactId,x:s.x,y:s.y});continue}r||(e.add(s.contactId),n.has(s.contactId)?Ku(s.contactId,s.x,s.y):(n.add(s.contactId),Zu(s.contactId,s.x,s.y,...r_(s.x,s.y))))}for(const s of[...n])e.has(s)||(n.delete(s),$c(s));Wv(i)}),Yr.pause.setContext({gameName:"Tabletown",offerSaveOption:!0}),Yr.pause.onResult(t=>{t.action==="save_and_quit"&&(Za(),Yr.application.quit()),t.action==="quit"&&Yr.application.quit()})}else addEventListener("pointerdown",n=>Zu(n.pointerId,...Om(n.clientX,n.clientY),n.clientX,n.clientY)),addEventListener("pointermove",n=>{(n.buttons||n.pointerType==="touch")&&Ku(n.pointerId,...Om(n.clientX,n.clientY))}),addEventListener("pointerup",n=>$c(n.pointerId)),addEventListener("pointercancel",n=>$c(n.pointerId));window.__tt={get sim(){return dt},get map(){return Nn},down:(n,t,e)=>Zu(n,t,e,...r_(t,e)),move:(n,t,e)=>Ku(n,t,e),up:n=>$c(n),tool:(n,t=0)=>{On[t].current=n.startsWith("place:")?Yd(n.slice(6)):ja[n],Vh()},apply:(n,t,e)=>il(ja[n],t,e),centre:(n,t)=>$r(n,t),c3:()=>Ft,life:()=>tt,save:()=>Za(),place:(n,t,e)=>n_(n,t,e,On[0]),open2:(n,t=0)=>({wishes:i_,places:s_,book:fh})[n](On[t]),family:()=>tt.homes[0]&&op(tt.homes[0],On[0]),help:()=>{const n=tt.makeHelp(performance.now());return n&&tt.helps.push(n),n},wish:()=>{const n=tt.makeWish();return n&&tt.st.wishes.push(n),n},night:n=>Ju=n,season:n=>Jv=n,fireworks:()=>e_(),fair:()=>Ft.balloons(40),two:n=>{Yn=n,tp()},view:n=>{Fe=n,Kd()},zoom:n=>Zd(n),overlay:n=>{Cn=n,uo()},start:()=>ju(lh,No[Sa],0),pieces:n=>Wv(n),open:n=>({budget:sp,eval:Xv,graphs:$v,dis:qv,map:Yv,menu:jv})[n](),close:()=>ip(),fast:n=>{for(let t=0;t<n;t++)dt._lastTickTime=-1,dt.simTick()}};(async()=>([Cv,Pv]=await Promise.all([mm("./tiles.png"),mm("./sprites.png")]),mR(),Vh(),Kd(),tp(),Kv(),Fv(),requestAnimationFrame(kv)))();
