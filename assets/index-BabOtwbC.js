(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const u of document.querySelectorAll('link[rel="modulepreload"]'))s(u);new MutationObserver(u=>{for(const f of u)if(f.type==="childList")for(const d of f.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function a(u){const f={};return u.integrity&&(f.integrity=u.integrity),u.referrerPolicy&&(f.referrerPolicy=u.referrerPolicy),u.crossOrigin==="use-credentials"?f.credentials="include":u.crossOrigin==="anonymous"?f.credentials="omit":f.credentials="same-origin",f}function s(u){if(u.ep)return;u.ep=!0;const f=a(u);fetch(u.href,f)}})();function iS(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var nh={exports:{}},il={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Yv;function yM(){if(Yv)return il;Yv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return il.Fragment=n,il.jsx=a,il.jsxs=a,il}var Wv;function MM(){return Wv||(Wv=1,nh.exports=yM()),nh.exports}var Zt=MM(),ih={exports:{}},ie={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jv;function EM(){if(jv)return ie;jv=1;var o=Symbol.for("react.transitional.element"),n=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),_=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function b(R){return R===null||typeof R!="object"?null:(R=M&&R[M]||R["@@iterator"],typeof R=="function"?R:null)}var w={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y=Object.assign,S={};function P(R,Z,pt){this.props=R,this.context=Z,this.refs=S,this.updater=pt||w}P.prototype.isReactComponent={},P.prototype.setState=function(R,Z){if(typeof R!="object"&&typeof R!="function"&&R!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,R,Z,"setState")},P.prototype.forceUpdate=function(R){this.updater.enqueueForceUpdate(this,R,"forceUpdate")};function z(){}z.prototype=P.prototype;function D(R,Z,pt){this.props=R,this.context=Z,this.refs=S,this.updater=pt||w}var j=D.prototype=new z;j.constructor=D,y(j,P.prototype),j.isPureReactComponent=!0;var G=Array.isArray;function O(){}var X={H:null,A:null,T:null,S:null},U=Object.prototype.hasOwnProperty;function C(R,Z,pt){var lt=pt.ref;return{$$typeof:o,type:R,key:Z,ref:lt!==void 0?lt:null,props:pt}}function F(R,Z){return C(R.type,Z,R.props)}function ut(R){return typeof R=="object"&&R!==null&&R.$$typeof===o}function st(R){var Z={"=":"=0",":":"=2"};return"$"+R.replace(/[=:]/g,function(pt){return Z[pt]})}var gt=/\/+/g;function dt(R,Z){return typeof R=="object"&&R!==null&&R.key!=null?st(""+R.key):Z.toString(36)}function Y(R){switch(R.status){case"fulfilled":return R.value;case"rejected":throw R.reason;default:switch(typeof R.status=="string"?R.then(O,O):(R.status="pending",R.then(function(Z){R.status==="pending"&&(R.status="fulfilled",R.value=Z)},function(Z){R.status==="pending"&&(R.status="rejected",R.reason=Z)})),R.status){case"fulfilled":return R.value;case"rejected":throw R.reason}}throw R}function it(R,Z,pt,lt,Tt){var Vt=typeof R;(Vt==="undefined"||Vt==="boolean")&&(R=null);var wt=!1;if(R===null)wt=!0;else switch(Vt){case"bigint":case"string":case"number":wt=!0;break;case"object":switch(R.$$typeof){case o:case n:wt=!0;break;case v:return wt=R._init,it(wt(R._payload),Z,pt,lt,Tt)}}if(wt)return Tt=Tt(R),wt=lt===""?"."+dt(R,0):lt,G(Tt)?(pt="",wt!=null&&(pt=wt.replace(gt,"$&/")+"/"),it(Tt,Z,pt,"",function(re){return re})):Tt!=null&&(ut(Tt)&&(Tt=F(Tt,pt+(Tt.key==null||R&&R.key===Tt.key?"":(""+Tt.key).replace(gt,"$&/")+"/")+wt)),Z.push(Tt)),1;wt=0;var At=lt===""?".":lt+":";if(G(R))for(var It=0;It<R.length;It++)lt=R[It],Vt=At+dt(lt,It),wt+=it(lt,Z,pt,Vt,Tt);else if(It=b(R),typeof It=="function")for(R=It.call(R),It=0;!(lt=R.next()).done;)lt=lt.value,Vt=At+dt(lt,It++),wt+=it(lt,Z,pt,Vt,Tt);else if(Vt==="object"){if(typeof R.then=="function")return it(Y(R),Z,pt,lt,Tt);throw Z=String(R),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(R).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return wt}function Q(R,Z,pt){if(R==null)return R;var lt=[],Tt=0;return it(R,lt,"","",function(Vt){return Z.call(pt,Vt,Tt++)}),lt}function St(R){if(R._status===-1){var Z=R._result,pt=Z();pt.then(function(lt){(R._status===0||R._status===-1)&&(R._status=1,R._result=lt,pt.status===void 0&&(pt.status="fulfilled",pt.value=lt))},function(lt){(R._status===0||R._status===-1)&&(R._status=2,R._result=lt,pt.status===void 0&&(pt.status="rejected",pt.reason=lt))}),R._status===-1&&(R._status=0,R._result=pt)}if(R._status===1)return R._result.default;throw R._result}var xt=typeof reportError=="function"?reportError:function(R){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof R=="object"&&R!==null&&typeof R.message=="string"?String(R.message):String(R),error:R});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",R);return}console.error(R)};function Ht(R){var Z=X.T,pt={};pt.types=Z!==null?Z.types:null,X.T=pt;try{var lt=R(),Tt=X.S;Tt!==null&&Tt(pt,lt),typeof lt=="object"&&lt!==null&&typeof lt.then=="function"&&lt.then(O,xt)}catch(Vt){xt(Vt)}finally{Z!==null&&pt.types!==null&&(Z.types=pt.types),X.T=Z}}function ee(R){var Z=X.T;if(Z!==null){var pt=Z.types;pt===null?Z.types=[R]:pt.indexOf(R)===-1&&pt.push(R)}else Ht(ee.bind(null,R))}var Ee={map:Q,forEach:function(R,Z,pt){Q(R,function(){Z.apply(this,arguments)},pt)},count:function(R){var Z=0;return Q(R,function(){Z++}),Z},toArray:function(R){return Q(R,function(Z){return Z})||[]},only:function(R){if(!ut(R))throw Error("React.Children.only expected to receive a single React element child.");return R}};return ie.Activity=g,ie.Children=Ee,ie.Component=P,ie.Fragment=a,ie.Profiler=u,ie.PureComponent=D,ie.StrictMode=s,ie.Suspense=p,ie.ViewTransition=x,ie.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=X,ie.__COMPILER_RUNTIME={__proto__:null,c:function(R){return X.H.useMemoCache(R)}},ie.addTransitionType=ee,ie.cache=function(R){return function(){return R.apply(null,arguments)}},ie.cacheSignal=function(){return null},ie.cloneElement=function(R,Z,pt){if(R==null)throw Error("The argument must be a React element, but you passed "+R+".");var lt=y({},R.props),Tt=R.key;if(Z!=null)for(Vt in Z.key!==void 0&&(Tt=""+Z.key),Z)!U.call(Z,Vt)||Vt==="key"||Vt==="__self"||Vt==="__source"||Vt==="ref"&&Z.ref===void 0||(lt[Vt]=Z[Vt]);var Vt=arguments.length-2;if(Vt===1)lt.children=pt;else if(1<Vt){for(var wt=Array(Vt),At=0;At<Vt;At++)wt[At]=arguments[At+2];lt.children=wt}return C(R.type,Tt,lt)},ie.createContext=function(R){return R={$$typeof:d,_currentValue:R,_currentValue2:R,_threadCount:0,Provider:null,Consumer:null},R.Provider=R,R.Consumer={$$typeof:f,_context:R},R},ie.createElement=function(R,Z,pt){var lt,Tt={},Vt=null;if(Z!=null)for(lt in Z.key!==void 0&&(Vt=""+Z.key),Z)U.call(Z,lt)&&lt!=="key"&&lt!=="__self"&&lt!=="__source"&&(Tt[lt]=Z[lt]);var wt=arguments.length-2;if(wt===1)Tt.children=pt;else if(1<wt){for(var At=Array(wt),It=0;It<wt;It++)At[It]=arguments[It+2];Tt.children=At}if(R&&R.defaultProps)for(lt in wt=R.defaultProps,wt)Tt[lt]===void 0&&(Tt[lt]=wt[lt]);return C(R,Vt,Tt)},ie.createRef=function(){return{current:null}},ie.forwardRef=function(R){return{$$typeof:h,render:R}},ie.isValidElement=ut,ie.lazy=function(R){return{$$typeof:v,_payload:{_status:-1,_result:R},_init:St}},ie.memo=function(R,Z){return{$$typeof:_,type:R,compare:Z===void 0?null:Z}},ie.startTransition=Ht,ie.unstable_useCacheRefresh=function(){return X.H.useCacheRefresh()},ie.use=function(R){return X.H.use(R)},ie.useActionState=function(R,Z,pt){return X.H.useActionState(R,Z,pt)},ie.useCallback=function(R,Z){return X.H.useCallback(R,Z)},ie.useContext=function(R){return X.H.useContext(R)},ie.useDebugValue=function(){},ie.useDeferredValue=function(R,Z){return X.H.useDeferredValue(R,Z)},ie.useEffect=function(R,Z){return X.H.useEffect(R,Z)},ie.useEffectEvent=function(R){return X.H.useEffectEvent(R)},ie.useId=function(){return X.H.useId()},ie.useImperativeHandle=function(R,Z,pt){return X.H.useImperativeHandle(R,Z,pt)},ie.useInsertionEffect=function(R,Z){return X.H.useInsertionEffect(R,Z)},ie.useLayoutEffect=function(R,Z){return X.H.useLayoutEffect(R,Z)},ie.useMemo=function(R,Z){return X.H.useMemo(R,Z)},ie.useOptimistic=function(R,Z){return X.H.useOptimistic(R,Z)},ie.useReducer=function(R,Z,pt){return X.H.useReducer(R,Z,pt)},ie.useRef=function(R){return X.H.useRef(R)},ie.useState=function(R){return X.H.useState(R)},ie.useSyncExternalStore=function(R,Z,pt){return X.H.useSyncExternalStore(R,Z,pt)},ie.useTransition=function(){return X.H.useTransition()},ie.version="19.3.1",ie}var Zv;function Rp(){return Zv||(Zv=1,ih.exports=EM()),ih.exports}var _a=Rp();const hc=iS(_a);var ah={exports:{}},al={},rh={exports:{}},sh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Kv;function TM(){return Kv||(Kv=1,(function(o){function n(Y,it){var Q=Y.length;Y.push(it);t:for(;0<Q;){var St=Q-1>>>1,xt=Y[St];if(0<u(xt,it))Y[St]=it,Y[Q]=xt,Q=St;else break t}}function a(Y){return Y.length===0?null:Y[0]}function s(Y){if(Y.length===0)return null;var it=Y[0],Q=Y.pop();if(Q!==it){Y[0]=Q;t:for(var St=0,xt=Y.length,Ht=xt>>>1;St<Ht;){var ee=2*(St+1)-1,Ee=Y[ee],R=ee+1,Z=Y[R];if(0>u(Ee,Q))R<xt&&0>u(Z,Ee)?(Y[St]=Z,Y[R]=Q,St=R):(Y[St]=Ee,Y[ee]=Q,St=ee);else if(R<xt&&0>u(Z,Q))Y[St]=Z,Y[R]=Q,St=R;else break t}}return it}function u(Y,it){var Q=Y.sortIndex-it.sortIndex;return Q!==0?Q:Y.id-it.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],_=[],v=1,g=null,x=3,M=!1,b=!1,w=!1,y=!1,S=typeof setTimeout=="function"?setTimeout:null,P=typeof clearTimeout=="function"?clearTimeout:null,z=typeof setImmediate<"u"?setImmediate:null;function D(Y){for(var it=a(_);it!==null;){if(it.callback===null)s(_);else if(it.startTime<=Y)s(_),it.sortIndex=it.expirationTime,n(p,it);else break;it=a(_)}}function j(Y){if(w=!1,D(Y),!b)if(a(p)!==null)b=!0,G||(G=!0,ut());else{var it=a(_);it!==null&&dt(j,it.startTime-Y)}}var G=!1,O=-1,X=5,U=-1;function C(){return y?!0:!(o.unstable_now()-U<X)}function F(){if(y=!1,G){var Y=o.unstable_now();U=Y;var it=!0;try{t:{b=!1,w&&(w=!1,P(O),O=-1),M=!0;var Q=x;try{e:{for(D(Y),g=a(p);g!==null&&!(g.expirationTime>Y&&C());){var St=g.callback;if(typeof St=="function"){g.callback=null,x=g.priorityLevel;var xt=St(g.expirationTime<=Y);if(Y=o.unstable_now(),typeof xt=="function"){g.callback=xt,D(Y),it=!0;break e}g===a(p)&&s(p),D(Y)}else s(p);g=a(p)}if(g!==null)it=!0;else{var Ht=a(_);Ht!==null&&dt(j,Ht.startTime-Y),it=!1}}break t}finally{g=null,x=Q,M=!1}it=void 0}}finally{it?ut():G=!1}}}var ut;if(typeof z=="function")ut=function(){z(F)};else if(typeof MessageChannel<"u"){var st=new MessageChannel,gt=st.port2;st.port1.onmessage=F,ut=function(){gt.postMessage(null)}}else ut=function(){S(F,0)};function dt(Y,it){O=S(function(){Y(o.unstable_now())},it)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Y){Y.callback=null},o.unstable_forceFrameRate=function(Y){0>Y||125<Y?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):X=0<Y?Math.floor(1e3/Y):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Y){switch(x){case 1:case 2:case 3:var it=3;break;default:it=x}var Q=x;x=it;try{return Y()}finally{x=Q}},o.unstable_requestPaint=function(){y=!0},o.unstable_runWithPriority=function(Y,it){switch(Y){case 1:case 2:case 3:case 4:case 5:break;default:Y=3}var Q=x;x=Y;try{return it()}finally{x=Q}},o.unstable_scheduleCallback=function(Y,it,Q){var St=o.unstable_now();switch(typeof Q=="object"&&Q!==null?(Q=Q.delay,Q=typeof Q=="number"&&0<Q?St+Q:St):Q=St,Y){case 1:var xt=-1;break;case 2:xt=250;break;case 5:xt=1073741823;break;case 4:xt=1e4;break;default:xt=5e3}return xt=Q+xt,Y={id:v++,callback:it,priorityLevel:Y,startTime:Q,expirationTime:xt,sortIndex:-1},Q>St?(Y.sortIndex=Q,n(_,Y),a(p)===null&&Y===a(_)&&(w?(P(O),O=-1):w=!0,dt(j,Q-St))):(Y.sortIndex=xt,n(p,Y),b||M||(b=!0,G||(G=!0,ut()))),Y},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(Y){var it=x;return function(){var Q=x;x=it;try{return Y.apply(this,arguments)}finally{x=Q}}}})(sh)),sh}var Qv;function bM(){return Qv||(Qv=1,rh.exports=TM()),rh.exports}var oh={exports:{}},wn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Jv;function AM(){if(Jv)return wn;Jv=1;var o=Rp();function n(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)g+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(n(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(v,g,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:M==null?null:M===d?d:""+M,children:v,containerInfo:g,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function _(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return wn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,wn.browser=function(v){return{$$typeof:f,_reason:v}},wn.createPortal=function(v,g){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(n(299));return h(v,g,null,x)},wn.flushSync=function(v){var g=p.T,x=s.p;try{if(p.T=null,s.p=2,v)return v()}finally{p.T=g,s.p=x,s.d.f()}},wn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,s.d.C(v,g))},wn.prefetchDNS=function(v){typeof v=="string"&&s.d.D(v)},wn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var x=g.as,M=_(x,g.crossOrigin),b=typeof g.integrity=="string"?g.integrity:void 0,w=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;x==="style"?s.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:M,integrity:b,fetchPriority:w}):x==="script"&&s.d.X(v,{crossOrigin:M,integrity:b,fetchPriority:w,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},wn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var x=_(g.as,g.crossOrigin);s.d.M(v,{crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&s.d.M(v)},wn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var x=g.as,M=_(x,g.crossOrigin);s.d.L(v,x,{crossOrigin:M,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},wn.preloadModule=function(v,g){if(typeof v=="string")if(g){var x=_(g.as,g.crossOrigin);s.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:x,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else s.d.m(v)},wn.requestFormReset=function(v){s.d.r(v)},wn.unstable_batchedUpdates=function(v,g){return v(g)},wn.useFormState=function(v,g,x){return p.H.useFormState(v,g,x)},wn.useFormStatus=function(){return p.H.useHostTransitionStatus()},wn.version="19.3.1",wn}var $v;function RM(){if($v)return oh.exports;$v=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),oh.exports=AM(),oh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var t0;function CM(){if(t0)return al;t0=1;var o=bM(),n=Rp(),a=RM();function s(t){var e="https://react.dev/errors/"+t;if(1<arguments.length){e+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)e+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var e=t,i=e;i&&!i.alternate;)e=i,(e.flags&4098)!==0&&(t=e.return),i=e.return;for(;e.return;)e=e.return;return e.tag===3?t:null}function d(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function h(t){if(t.tag===31){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function p(t){if(f(t)!==t)throw Error(s(188))}function _(t){var e=t.alternate;if(!e){if(e=f(t),e===null)throw Error(s(188));return e!==t?null:t}for(var i=t,r=e;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return p(l),t;if(c===r)return p(l),e;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var m=!1,E=l.child;E;){if(E===i){m=!0,i=l,r=c;break}if(E===r){m=!0,r=l,i=c;break}E=E.sibling}if(!m){for(E=c.child;E;){if(E===i){m=!0,i=c,r=l;break}if(E===r){m=!0,r=c,i=l;break}E=E.sibling}if(!m)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:e}function v(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t;for(t=t.child;t!==null;){if(e=v(t),e!==null)return e;t=t.sibling}return null}function g(t,e,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(e||t.tag!==5&&t.tag!==27)&&g(t.child,e,i,r,l,c))return!0;t=t.sibling}return!1}function x(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function M(t){var e=!1;for(t=t.return;t!==null&&(t.tag===4&&(e=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return e}function b(t){var e=[null,null],i=x(t);return i===null||w(e,t,i.child,{foundSelf:!1}),e}function w(t,e,i,r){for(;i!==null;){if(i===e)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&w(t,e,i.child,r))return!0;i=i.sibling}return!1}function y(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var S=null,P=null;function z(t,e,i){return t===i?!0:t===e?(S=t,!0):!1}function D(t,e,i){return t===i?(P=t,!1):t===e?(P!==null&&(S=t),!0):!1}function j(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function G(t,e,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=e;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)e=i(e),l--;for(;r--;){if(t===e||e!==null&&t===e.alternate)return t;t=i(t),e=i(e)}return null}var O=Object.assign,X=Symbol.for("react.element"),U=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),F=Symbol.for("react.fragment"),ut=Symbol.for("react.strict_mode"),st=Symbol.for("react.profiler"),gt=Symbol.for("react.consumer"),dt=Symbol.for("react.context"),Y=Symbol.for("react.forward_ref"),it=Symbol.for("react.suspense"),Q=Symbol.for("react.suspense_list"),St=Symbol.for("react.memo"),xt=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),ee=Symbol.for("react.legacy_hidden"),Ee=Symbol.for("react.memo_cache_sentinel"),R=Symbol.for("react.view_transition"),Z=Symbol.for("react.recoverable"),pt=Symbol.iterator;function lt(t){return t===null||typeof t!="object"?null:(t=pt&&t[pt]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Symbol.for("react.client.reference");function Vt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Tt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case F:return"Fragment";case st:return"Profiler";case ut:return"StrictMode";case it:return"Suspense";case Q:return"SuspenseList";case Ht:return"Activity";case R:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case dt:return t.displayName||"Context";case gt:return(t._context.displayName||"Context")+".Consumer";case Y:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case St:return e=t.displayName||null,e!==null?e:Vt(t.type)||"Memo";case xt:e=t._payload,t=t._init;try{return Vt(t(e))}catch{}}return null}var wt=Array.isArray,At=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,It=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,re={pending:!1,data:null,method:null,action:null},B=[],cn=-1;function ae(t){return{current:t}}function Kt(t){0>cn||(t.current=B[cn],B[cn]=null,cn--)}function Rt(t,e){cn++,B[cn]=t.current,t.current=e}var ve=ae(null),kt=ae(null),N=ae(null),T=ae(null);function tt(t,e){switch(Rt(N,e),Rt(kt,t),Rt(ve,null),e.nodeType){case 9:case 11:t=(t=e.documentElement)&&(t=t.namespaceURI)?ev(t):0;break;default:if(t=e.tagName,e=e.namespaceURI)e=ev(e),t=nv(e,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Kt(ve),Rt(ve,t)}function mt(){Kt(ve),Kt(kt),Kt(N)}function vt(t){var e=t.memoizedState;e!==null&&(Us._currentValue=e.memoizedState,Rt(T,t)),e=ve.current;var i=nv(e,t.type);e!==i&&(Rt(kt,t),Rt(ve,i))}function ht(t){kt.current===t&&(Kt(ve),Kt(kt)),T.current===t&&(Kt(T),Us._currentValue=re)}var qt,Nt;function zt(t){if(qt===void 0)try{throw Error()}catch(i){var e=i.stack.trim().match(/\n( *(at )?)/);qt=e&&e[1]||"",Nt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+qt+t+Nt}var pe=!1;function Mt(t,e){if(!t||pe)return"";pe=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(e){var ft=function(){throw Error()};if(Object.defineProperty(ft.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(ft,[])}catch(Ct){var V=Ct}Reflect.construct(t,[],ft)}else{try{ft.call()}catch(Ct){V=Ct}ft=!1;try{var $=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),ft=!0,new t}finally{ft&&($!==void 0?Object.defineProperty(t.prototype,"props",$):delete t.prototype.props)}}}else{try{throw Error()}catch(Ct){V=Ct}(ft=t())&&typeof ft.catch=="function"&&ft.catch(function(){})}}catch(Ct){if(Ct&&V&&typeof Ct.stack=="string")return[Ct.stack,V.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),m=c[0],E=c[1];if(m&&E){var L=m.split(`
`),q=E.split(`
`);for(l=r=0;r<L.length&&!L[r].includes("DetermineComponentFrameRoot");)r++;for(;l<q.length&&!q[l].includes("DetermineComponentFrameRoot");)l++;if(r===L.length||l===q.length)for(r=L.length-1,l=q.length-1;1<=r&&0<=l&&L[r]!==q[l];)l--;for(;1<=r&&0<=l;r--,l--)if(L[r]!==q[l]){if(r!==1||l!==1)do if(r--,l--,0>l||L[r]!==q[l]){var et=`
`+L[r].replace(" at new "," at ");return t.displayName&&et.includes("<anonymous>")&&(et=et.replace("<anonymous>",t.displayName)),et}while(1<=r&&0<=l);break}}}finally{pe=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?zt(i):""}function Gt(t,e){switch(t.tag){case 26:case 27:case 5:return zt(t.type);case 16:return zt("Lazy");case 13:return t.child!==e&&e!==null?zt("Suspense Fallback"):zt("Suspense");case 19:return zt("SuspenseList");case 0:case 15:return Mt(t.type,!1);case 11:return Mt(t.type.render,!1);case 1:return Mt(t.type,!0);case 31:return zt("Activity");case 30:return zt("ViewTransition");default:return""}}function Qt(t){try{var e="",i=null;do e+=Gt(t,i),i=t,t=t.return;while(t);return e}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var te=Object.prototype.hasOwnProperty,Ft=o.unstable_scheduleCallback,he=o.unstable_cancelCallback,oe=o.unstable_shouldYield,Pe=o.unstable_requestPaint,H=o.unstable_now,Lt=o.unstable_getCurrentPriorityLevel,ot=o.unstable_ImmediatePriority,_t=o.unstable_UserBlockingPriority,Ot=o.unstable_NormalPriority,Pt=o.unstable_LowPriority,se=o.unstable_IdlePriority,je=o.log,mn=o.unstable_setDisableYieldValue,Te=null,Ye=null;function gn(t){if(typeof je=="function"&&mn(t),Ye&&typeof Ye.setStrictMode=="function")try{Ye.setStrictMode(Te,t)}catch{}}var Dn=Math.clz32?Math.clz32:fo,Sl=Math.log,Yi=Math.LN2;function fo(t){return t>>>=0,t===0?32:31-(Sl(t)/Yi|0)|0}var fr=256,dr=262144,Wi=4194304;function Di(t){var e=t&42;if(e!==0)return e;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function ji(t,e,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,m=t.pingedLanes;t=t.warmLanes;var E=r&134217727;return E!==0?(r=E&~c,r!==0?l=Di(r):(m&=E,m!==0?l=Di(m):i||(i=E&~t,i!==0&&(l=Di(i))))):(E=r&~c,E!==0?l=Di(E):m!==0?l=Di(m):i||(i=r&~t,i!==0&&(l=Di(i)))),l===0?0:e!==0&&e!==l&&(e&c)===0&&(c=l&-l,i=e&-e,c>=i||c===32&&(i&4194048)!==0)?e:l}function ba(t,e){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&e)===0}function ho(t,e){(e&8)!==0&&(e|=e&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=e;0<i;){var r=31-Dn(i),l=1<<r;e|=t[r],i&=~l}return e}function wc(t,e){switch(t){case 1:case 2:case 4:case 8:case 64:return e+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function xl(){var t=Wi;return Wi<<=1,(Wi&62914560)===0&&(Wi=4194304),t}function po(t){for(var e=[],i=0;31>i;i++)e.push(t);return e}function hr(t,e){t.pendingLanes|=e,e!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Dc(t,e,i,r,l,c){var m=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var E=t.entanglements,L=t.expirationTimes,q=t.hiddenUpdates;for(i=m&~i;0<i;){var et=31-Dn(i),ft=1<<et;E[et]=0,L[et]=-1;var V=q[et];if(V!==null)for(q[et]=null,et=0;et<V.length;et++){var $=V[et];$!==null&&($.lane&=-536870913)}i&=~ft}r!==0&&yl(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(m&~e))}function yl(t,e,i){t.pendingLanes|=e,t.suspendedLanes&=~e;var r=31-Dn(e);t.entangledLanes|=e,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function A(t,e){var i=t.entangledLanes|=e;for(t=t.entanglements;i;){var r=31-Dn(i),l=1<<r;l&e|t[r]&e&&(t[r]|=e),i&=~l}}function W(t,e){var i=e&-e;return i=(i&42)!==0?1:nt(i),(i&(t.suspendedLanes|e))!==0?0:i}function nt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function at(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=It.p;return t!==0?t:(t=window.event,t===void 0?32:Fv(t.type))}function yt(t,e){var i=It.p;try{return It.p=t,e()}finally{It.p=i}}var bt=Math.random().toString(36).slice(2),Et="__reactFiber$"+bt,Dt="__reactProps$"+bt,Jt="__reactContainer$"+bt,ne="__reactEvents$"+bt,jt="__reactListeners$"+bt,be="__reactHandles$"+bt,Re="__reactResources$"+bt,Xe="__reactMarker$"+bt,Fe="__reactLoad$"+bt;function me(t){delete t[Et],delete t[Dt],delete t[jt],delete t[be]}function Yt(t){var e;if(e=t[Et])return e;for(var i=t.parentNode;i;){if(e=i[Jt]||i[Et]){if(i=e.alternate,e.child!==null||i!==null&&i.child!==null)for(t=Sv(t);t!==null;){if(i=t[Et])return i;t=Sv(t)}return e}t=i,i=t.parentNode}return null}function Ze(t){if(t=t[Et]||t[Jt]){var e=t.tag;if(e===5||e===6||e===13||e===31||e===26||e===27||e===3)return t}return null}function Se(t){var e=t.tag;if(e===5||e===26||e===27||e===6)return t.stateNode;throw Error(s(33))}function _n(t){var e=t[Re];return e||(e=t[Re]={hoistableStyles:new Map,hoistableScripts:new Map}),e}function We(t){t[Xe]=!0}function Un(t){t[Fe]=void 0}var Aa=new Set,He={};function an(t,e){fn(t,e),fn(t+"Capture",e)}function fn(t,e){for(He[t]=e,t=0;t<e.length;t++)Aa.add(e[t])}var Mn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),En={},jr={};function Zi(t){return te.call(jr,t)?!0:te.call(En,t)?!1:Mn.test(t)?jr[t]=!0:(En[t]=!0,!1)}var Ce=!1;function Gp(){var t=Ce;return Ce=!1,t}function Ml(t,e,i){if(Zi(e))if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(e);return;case"boolean":var r=e.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(e);return}}t.setAttribute(e,i)}}function El(t,e,i){if(i===null)t.removeAttribute(e);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(e);return}t.setAttribute(e,i)}}function Ki(t,e,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(e,i,r)}}function Kn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Vp(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function GS(t,e,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,e);if(!t.hasOwnProperty(e)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return l.call(this)},set:function(m){i=""+m,c.call(this,m)}}),Object.defineProperty(t,e,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(m){i=""+m},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function Uc(t){if(!t._valueTracker){var e=Vp(t)?"checked":"value";t._valueTracker=GS(t,e,""+t[e])}}function Xp(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var i=e.getValue(),r="";return t&&(r=Vp(t)?t.checked?"true":"false":t.value),t=r,t!==i?(e.setValue(t),!0):!1}var VS=/[\n"\\]/g;function si(t){return t.replace(VS,function(e){return"\\"+e.charCodeAt(0).toString(16)+" "})}function Nc(t,e,i,r,l,c,m,E){t.name="",m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"?t.type=m:t.removeAttribute("type"),e!=null?m==="number"?(e===0&&t.value===""||t.value!=e)&&(t.value=""+Kn(e)):t.value!==""+Kn(e)&&(t.value=""+Kn(e)):m!=="submit"&&m!=="reset"||t.removeAttribute("value"),e!=null?m==="number"&&t.value==e?Lc(t,Kn(t.value)):Lc(t,Kn(e)):i!=null?Lc(t,Kn(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),E!=null&&typeof E!="function"&&typeof E!="symbol"&&typeof E!="boolean"?t.name=""+Kn(E):t.removeAttribute("name")}function kp(t,e,i,r,l,c,m,E){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),e!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||e!=null)){Uc(t);return}i=i!=null?""+Kn(i):"",e=e!=null?""+Kn(e):i,E||e===t.value||(t.value=e),t.defaultValue=e}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=E?t.checked:!!r,t.defaultChecked=!!r,m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(t.name=m),Uc(t)}function Lc(t,e){t.defaultValue!==""+e&&(t.defaultValue=""+e)}function Zr(t,e,i,r){if(t=t.options,e){e={};for(var l=0;l<i.length;l++)e["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=e.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Kn(i),e=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}e!==null||t[l].disabled||(e=t[l])}e!==null&&(e.selected=!0)}}function qp(t,e,i){if(e!=null&&(e=""+Kn(e),e!==t.value&&(t.value=e),i==null)){t.defaultValue!==e&&(t.defaultValue=e);return}t.defaultValue=i!=null?""+Kn(i):""}function Yp(t,e,i,r){if(e==null){if(r!=null){if(i!=null)throw Error(s(92));if(wt(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),e=i}i=Kn(e),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),Uc(t)}function Kr(t,e){if(e){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=e;return}}t.textContent=e}var XS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wp(t,e,i){var r=e.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(e,""):e==="float"?t.cssFloat="":t[e]="":r?t.setProperty(e,i):typeof i!="number"||i===0||XS.has(e)?e==="float"?t.cssFloat=i:t[e]=(""+i).trim():t[e]=i+"px"}function jp(t,e,i){if(e!=null&&typeof e!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||e!=null&&e.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",Ce=!0);for(var l in e)r=e[l],e.hasOwnProperty(l)&&i[l]!==r&&(Wp(t,l,r),Ce=!0)}else for(var c in e)e.hasOwnProperty(c)&&Wp(t,c,e[c])}function Oc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var kS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),qS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Tl(t){return qS.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Ui(){}var zc=null;function Pc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Qr=null,Jr=null;function Zp(t){var e=Ze(t);if(e&&(t=e.stateNode)){var i=t[Dt]||null;t:switch(t=e.stateNode,e.type){case"input":if(Nc(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),e=i.name,i.type==="radio"&&e!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+si(""+e)+'"][type="radio"]'),e=0;e<i.length;e++){var r=i[e];if(r!==t&&r.form===t.form){var l=r[Dt]||null;if(!l)throw Error(s(90));Nc(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(e=0;e<i.length;e++)r=i[e],r.form===t.form&&Xp(r)}break t;case"textarea":qp(t,i.value,i.defaultValue);break t;case"select":e=i.value,e!=null&&Zr(t,!!i.multiple,e,!1)}}}var Ic=!1;function Kp(t,e,i){if(Ic)return t(e,i);Ic=!0;try{var r=t(e);return r}finally{if(Ic=!1,(Qr!==null||Jr!==null)&&(Tu(),Qr&&(e=Qr,t=Jr,Jr=Qr=null,Zp(e),t)))for(e=0;e<t.length;e++)Zp(t[e])}}function mo(t,e){var i=t.stateNode;if(i===null)return null;var r=i[Dt]||null;if(r===null)return null;i=r[e];t:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,e,typeof i));return i}var Qi=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Bc=!1;if(Qi)try{var go={};Object.defineProperty(go,"passive",{get:function(){Bc=!0}}),window.addEventListener("test",go,go),window.removeEventListener("test",go,go)}catch{Bc=!1}var Ra=null,Fc=null,bl=null;function Qp(){if(bl)return bl;var t,e=Fc,i=e.length,r,l="value"in Ra?Ra.value:Ra.textContent,c=l.length;for(t=0;t<i&&e[t]===l[t];t++);var m=i-t;for(r=1;r<=m&&e[i-r]===l[c-r];r++);return bl=l.slice(t,1<r?1-r:void 0)}function Al(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function Rl(){return!0}function Jp(){return!1}function zn(t){function e(i,r,l,c,m){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=m,this.currentTarget=null;for(var E in t)t.hasOwnProperty(E)&&(i=t[E],this[E]=i?i(c):c[E]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?Rl:Jp,this.isPropagationStopped=Jp,this}return O(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=Rl)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=Rl)},persist:function(){},isPersistent:Rl}),e}var Ca={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Cl=zn(Ca),_o=O({},Ca,{view:0,detail:0}),YS=zn(_o),Hc,Gc,vo,wl=O({},_o,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Xc,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==vo&&(vo&&t.type==="mousemove"?(Hc=t.screenX-vo.screenX,Gc=t.screenY-vo.screenY):Gc=Hc=0,vo=t),Hc)},movementY:function(t){return"movementY"in t?t.movementY:Gc}}),$p=zn(wl),WS=O({},wl,{dataTransfer:0}),jS=zn(WS),ZS=O({},_o,{relatedTarget:0}),Vc=zn(ZS),KS=O({},Ca,{animationName:0,elapsedTime:0,pseudoElement:0}),QS=zn(KS),JS=O({},Ca,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),$S=zn(JS),tx=O({},Ca,{data:0}),tm=zn(tx),ex={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},nx={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},ix={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function ax(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=ix[t])?!!e[t]:!1}function Xc(){return ax}var rx=O({},_o,{key:function(t){if(t.key){var e=ex[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Al(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?nx[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Xc,charCode:function(t){return t.type==="keypress"?Al(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Al(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),sx=zn(rx),ox=O({},wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),em=zn(ox),lx=O({},Ca,{submitter:0}),ux=zn(lx),cx=O({},_o,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Xc}),fx=zn(cx),dx=O({},Ca,{propertyName:0,elapsedTime:0,pseudoElement:0}),hx=zn(dx),px=O({},wl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),mx=zn(px),gx=O({},Ca,{newState:0,oldState:0,source:0}),_x=zn(gx),vx=[9,13,27,32],kc=Qi&&"CompositionEvent"in window,So=null;Qi&&"documentMode"in document&&(So=document.documentMode);var Sx=Qi&&"TextEvent"in window&&!So,nm=Qi&&(!kc||So&&8<So&&11>=So),im=" ",am=!1;function rm(t,e){switch(t){case"keyup":return vx.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var $r=!1;function xx(t,e){switch(t){case"compositionend":return sm(e);case"keypress":return e.which!==32?null:(am=!0,im);case"textInput":return t=e.data,t===im&&am?null:t;default:return null}}function yx(t,e){if($r)return t==="compositionend"||!kc&&rm(t,e)?(t=Qp(),bl=Fc=Ra=null,$r=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return nm&&e.locale!=="ko"?null:e.data;default:return null}}var Mx={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function om(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Mx[t.type]:e==="textarea"}function lm(t,e,i,r){Qr?Jr?Jr.push(r):Jr=[r]:Qr=r,e=Du(e,"onChange"),0<e.length&&(i=new Cl("onChange","change",null,i,r),t.push({event:i,listeners:e}))}var xo=null,yo=null;function Ex(t){Z_(t,0)}function Dl(t){var e=Se(t);if(Xp(e))return t}function um(t,e){if(t==="change")return e}var cm=!1;if(Qi){var qc;if(Qi){var Yc="oninput"in document;if(!Yc){var fm=document.createElement("div");fm.setAttribute("oninput","return;"),Yc=typeof fm.oninput=="function"}qc=Yc}else qc=!1;cm=qc&&(!document.documentMode||9<document.documentMode)}function dm(){xo&&(xo.detachEvent("onpropertychange",hm),yo=xo=null)}function hm(t){if(t.propertyName==="value"&&Dl(yo)){var e=[];lm(e,yo,t,Pc(t)),Kp(Ex,e)}}function Tx(t,e,i){t==="focusin"?(dm(),xo=e,yo=i,xo.attachEvent("onpropertychange",hm)):t==="focusout"&&dm()}function bx(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return Dl(yo)}function Ax(t,e){if(t==="click")return Dl(e)}function Rx(t,e){if(t==="input"||t==="change")return Dl(e)}function Cx(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Qn=typeof Object.is=="function"?Object.is:Cx;function Mo(t,e){if(Qn(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var i=Object.keys(t),r=Object.keys(e);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!te.call(e,l)||!Qn(t[l],e[l]))return!1}return!0}function Wc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function pm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function mm(t,e){var i=pm(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=e&&r>=e)return{node:i,offset:e-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=pm(i)}}function gm(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?gm(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function _m(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var e=Wc(t.document);e instanceof t.HTMLIFrameElement;){try{var i=typeof e.contentWindow.location.href=="string"}catch{i=!1}if(i)t=e.contentWindow;else break;e=Wc(t.document)}return e}function jc(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}var wx=Qi&&"documentMode"in document&&11>=document.documentMode,ts=null,Zc=null,Eo=null,Kc=!1;function vm(t,e,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Kc||ts==null||ts!==Wc(r)||(r=ts,"selectionStart"in r&&jc(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Eo&&Mo(Eo,r)||(Eo=r,r=Du(Zc,"onSelect"),0<r.length&&(e=new Cl("onSelect","select",null,e,i),t.push({event:e,listeners:r}),e.target=ts)))}function pr(t,e){var i={};return i[t.toLowerCase()]=e.toLowerCase(),i["Webkit"+t]="webkit"+e,i["Moz"+t]="moz"+e,i}var es={animationend:pr("Animation","AnimationEnd"),animationiteration:pr("Animation","AnimationIteration"),animationstart:pr("Animation","AnimationStart"),transitionrun:pr("Transition","TransitionRun"),transitionstart:pr("Transition","TransitionStart"),transitioncancel:pr("Transition","TransitionCancel"),transitionend:pr("Transition","TransitionEnd")},Qc={},Sm={};Qi&&(Sm=document.createElement("div").style,"AnimationEvent"in window||(delete es.animationend.animation,delete es.animationiteration.animation,delete es.animationstart.animation),"TransitionEvent"in window||delete es.transitionend.transition);function mr(t){if(Qc[t])return Qc[t];if(!es[t])return t;var e=es[t],i;for(i in e)if(e.hasOwnProperty(i)&&i in Sm)return Qc[t]=e[i];return t}var xm=mr("animationend"),ym=mr("animationiteration"),Mm=mr("animationstart"),Dx=mr("transitionrun"),Ux=mr("transitionstart"),Nx=mr("transitioncancel"),Em=mr("transitionend"),Tm=new Map,Jc="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Jc.push("scrollEnd");function vi(t,e){Tm.set(t,e),an(e,[t])}var Lx=0;function Ji(t,e){if(t.name!=null&&t.name!=="auto")return t.name;if(e.autoName!==null)return e.autoName;t=Mi.identifierPrefix;var i=Lx++;return t="_"+t+"t_"+i.toString(32)+"_",e.autoName=t}function bm(t){if(t==null||typeof t=="string")return t;var e=null,i=ys;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";e=e==null?l:e+(" "+l)}}return e??t.default}function $i(t,e){return t=bm(t),e=bm(e),e==null?t==="auto"?null:t:e==="auto"?null:e}var Ul=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var e=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(e))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},oi=[],ns=0,$c=0;function Nl(){for(var t=ns,e=$c=ns=0;e<t;){var i=oi[e];oi[e++]=null;var r=oi[e];oi[e++]=null;var l=oi[e];oi[e++]=null;var c=oi[e];if(oi[e++]=null,r!==null&&l!==null){var m=r.pending;m===null?l.next=l:(l.next=m.next,m.next=l),r.pending=l}c!==0&&Am(i,l,c)}}function Ll(t,e,i,r){oi[ns++]=t,oi[ns++]=e,oi[ns++]=i,oi[ns++]=r,$c|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function tf(t,e,i,r){return Ll(t,e,i,r),Ol(t)}function gr(t,e){return Ll(t,null,null,e),Ol(t)}function Am(t,e,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&e!==null&&(l=31-Dn(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[e]:r.push(e),e.lane=i|536870912),c):null}function Ol(t){if(50<qo)throw qo=0,Eu=null,Error(s(185));for(var e=t.return;e!==null;)t=e,e=t.return;return t.tag===3?t.stateNode:null}var is={};function Ox(t,e,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Gn(t,e,i,r){return new Ox(t,e,i,r)}function ef(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ta(t,e){var i=t.alternate;return i===null?(i=Gn(t.tag,e,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=e,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,e=t.dependencies,i.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function Rm(t,e){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=e,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,e=i.dependencies,t.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext}),t}function zl(t,e,i,r,l,c){var m=0;if(r=t,typeof r=="function")ef(r)&&(m=1);else if(typeof r=="string")m=lM(t,i,ve.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case Ht:return t=Gn(31,i,e,l),t.elementType=Ht,t.lanes=c,t;case F:return _r(i.children,l,c,e);case ut:m=8,l|=24;break;case st:return t=Gn(12,i,e,l|2),t.elementType=st,t.lanes=c,t;case it:return t=Gn(13,i,e,l),t.elementType=it,t.lanes=c,t;case Q:return t=Gn(19,i,e,l),t.elementType=Q,t.lanes=c,t;case ee:case R:return t=l|32,t=Gn(30,i,e,t),t.elementType=R,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case dt:m=10;break t;case gt:m=9;break t;case Y:m=11;break t;case St:m=14;break t;case xt:m=16,r=null;break t}m=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return e=Gn(m,i,e,l),e.elementType=t,e.type=r,e.lanes=c,e}function _r(t,e,i,r){return t=Gn(7,t,r,e),t.lanes=i,t}function nf(t,e,i){return t=Gn(6,t,null,e),t.lanes=i,t}function Cm(t){var e=Gn(18,null,null,0);return e.stateNode=t,e}function af(t,e,i){return e=Gn(4,t.children!==null?t.children:[],t.key,e),e.lanes=i,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}var wm=new WeakMap;function li(t,e){if(typeof t=="object"&&t!==null){var i=wm.get(t);return i!==void 0?i:(e={value:t,source:e,stack:Qt(e)},wm.set(t,e),e)}return{value:t,source:e,stack:Qt(e)}}var as=[],rs=0,Pl=null,To=0,ui=[],ci=0,wa=null,Ni=1,Li="";function ea(t,e){as[rs++]=To,as[rs++]=Pl,Pl=t,To=e}function Dm(t,e,i){ui[ci++]=Ni,ui[ci++]=Li,ui[ci++]=wa,wa=t;var r=Ni;t=Li;var l=32-Dn(r)-1;r&=~(1<<l),i+=1;var c=32-Dn(e)+l;if(30<c){var m=l-l%5;c=(r&(1<<m)-1).toString(32),r>>=m,l-=m,Ni=1<<32-Dn(e)+l|i<<l|r,Li=c+t}else Ni=1<<c|i<<l|r,Li=t}function Il(t){t.return!==null&&(ea(t,1),Dm(t,1,0))}function rf(t){for(;t===Pl;)Pl=as[--rs],as[rs]=null,To=as[--rs],as[rs]=null;for(;t===wa;)wa=ui[--ci],ui[ci]=null,Li=ui[--ci],ui[ci]=null,Ni=ui[--ci],ui[ci]=null}function Um(t,e){ui[ci++]=Ni,ui[ci++]=Li,ui[ci++]=wa,Ni=e.id,Li=e.overflow,wa=t}var vn=null,ke=null,de=!1,Da=null,fi=!1,sf=Error(s(519));function Ua(t){var e=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw bo(li(e,t)),sf}function Nm(t){var e=t.stateNode,i=t.type,r=t.memoizedProps;switch(e[Et]=t,e[Dt]=r,i){case"dialog":_e("cancel",e),_e("close",e);break;case"iframe":case"object":case"embed":_e("load",e);break;case"video":case"audio":for(i=0;i<Wo.length;i++)_e(Wo[i],e);break;case"source":_e("error",e);break;case"img":case"image":case"link":_e("error",e),_e("load",e);break;case"details":_e("toggle",e);break;case"input":_e("invalid",e),kp(e,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":_e("invalid",e);break;case"textarea":_e("invalid",e),Yp(e,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||e.textContent===""+i||r.suppressHydrationWarning===!0||$_(e.textContent,i)?(r.popover!=null&&(_e("beforetoggle",e),_e("toggle",e)),r.onScroll!=null&&_e("scroll",e),r.onScrollEnd!=null&&_e("scrollend",e),r.onClick!=null&&(e.onclick=Ui),e=!0):e=!1,e||Ua(t,!0)}function Bl(t){for(vn=t.return;vn;)switch(vn.tag){case 5:case 31:case 13:fi=!1;return;case 27:case 3:fi=!0;return;default:vn=vn.return}}function ss(t){if(t!==vn)return!1;if(!de)return Bl(t),de=!0,!1;var e=t.tag,i;if((i=e!==3&&e!==27)&&((i=e===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Pd(t.type,t.memoizedProps)),i=!i),i&&ke&&Ua(t),Bl(t),e===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));ke=vv(t)}else if(e===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));ke=vv(t)}else e===27?(e=ke,Wa(t.type)?(t=qd,qd=null,ke=t):ke=e):ke=vn?hi(t.stateNode.nextSibling):null;return!0}function vr(){ke=vn=null,de=!1}function of(){var t=Da;return t!==null&&(kn===null?kn=t:kn.push.apply(kn,t),Da=null),t}function bo(t){Da===null?Da=[t]:Da.push(t)}var lf=ae(null),Sr=null,na=null;function Na(t,e,i){Rt(lf,e._currentValue),e._currentValue=i}function ia(t){t._currentValue=lf.current,Kt(lf)}function Fl(t,e,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===i)break;t=t.return}}function uf(t,e,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var m=l.child;c=c.firstContext;t:for(;c!==null;){var E=c;c=l;for(var L=0;L<e.length;L++)if(E.context===e[L]){c.lanes|=i,E=c.alternate,E!==null&&(E.lanes|=i),Fl(c.return,i,t),r||(m=null);break t}c=E.next}}else if(l.tag===18){if(m=l.return,m===null)throw Error(s(341));m.lanes|=i,c=m.alternate,c!==null&&(c.lanes|=i),Fl(m,i,t),m=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,m=l.alternate,m!==null&&(m.lanes|=i),Fl(l.return,i,t),m=l.child,m=m!==null?m.sibling:null):m=l.child;if(m!==null)m.return=l;else for(m=l;m!==null;){if(m===t){m=null;break}if(l=m.sibling,l!==null){l.return=m.return,m=l;break}m=m.return}l=m}}function xr(t,e,i,r){t=null;for(var l=e,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var m=l.alternate;if(m===null)throw Error(s(387));if(m=m.memoizedProps,m!==null){var E=l.type;Qn(l.pendingProps.value,m.value)||(t!==null?t.push(E):t=[E])}}else if(l===T.current){if(m=l.alternate,m===null)throw Error(s(387));m.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(Us):t=[Us])}l=l.return}return t!==null&&uf(e,t,i,r),e.flags|=262144,t!==null}function Hl(t){for(t=t.firstContext;t!==null;){if(!Qn(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function yr(t){Sr=t,na=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Tn(t){return Lm(Sr,t)}function Gl(t,e){return Sr===null&&yr(t),Lm(t,e)}function Lm(t,e){var i=e._currentValue;if(e={context:e,memoizedValue:i,next:null},na===null){if(t===null)throw Error(s(308));na=e,t.dependencies={lanes:0,firstContext:e},t.flags|=524288}else na=na.next=e;return i}var zx=typeof AbortController<"u"?AbortController:function(){var t=[],e=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){e.aborted=!0,t.forEach(function(i){return i()})}},Px=o.unstable_scheduleCallback,Ix=o.unstable_NormalPriority,rn={$$typeof:dt,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function cf(){return{controller:new zx,data:new Map,refCount:0}}function Ao(t){t.refCount--,t.refCount===0&&Px(Ix,function(){t.controller.abort()})}function Om(t,e){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<e.length;t++){var r=e[t];i.indexOf(r)===-1&&i.push(r)}}}var Ro=null;function Bx(t){var e=t.transitionTypes;return t.transitionTypes=null,e}var Co=null,ff=0,Mr=0,os=null;function Fx(t,e){if(Co===null){var i=Co=[];ff=0,Mr=Rd(),os={status:"pending",value:void 0,then:function(r){i.push(r)}}}return ff++,e.then(zm,zm),e}function zm(){if(--ff===0&&(Ro=null,Co!==null)){os!==null&&(os.status="fulfilled");var t=Co;Co=null,Mr=0,os=null;for(var e=0;e<t.length;e++)(0,t[e])()}}function Hx(t,e){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=e;for(var l=0;l<i.length;l++)(0,i[l])(e)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var Pm=At.S;At.S=function(t,e){if(C_=H(),typeof e=="object"&&e!==null&&typeof e.then=="function"&&Fx(t,e),Ro!==null)for(var i=bs;i!==null;)Om(i,Ro),i=i.next;if(i=t.types,i!==null){for(var r=bs;r!==null;)Om(r,i),r=r.next;if(Mr!==0){r=Ro,r===null&&(r=Ro=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}Pm!==null&&Pm(t,e)};var Er=ae(null);function df(){var t=Er.current;return t!==null?t:Ge.pooledCache}function Vl(t,e){e===null?Rt(Er,Er.current):Rt(Er,e.pool)}function Im(){var t=df();return t===null?null:{parent:rn._currentValue,pool:t}}var ls=Error(s(460)),hf=Error(s(474)),Xl=Error(s(542)),kl={then:function(){}};function Bm(t){return t=t.status,t==="fulfilled"||t==="rejected"}function Fm(t,e,i){switch(i=t[i],i===void 0?t.push(e):i!==e&&(e.then(Ui,Ui),e=i),e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Gm(t),t===void 0&&!("reason"in e)?Error(s(600)):t;default:if(typeof e.status=="string")e.then(Ui,Ui);else{if(t=Ge,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=e,t.status="pending",t.then(function(r){if(e.status==="pending"){var l=e;l.status="fulfilled",l.value=r}},function(r){if(e.status==="pending"){var l=e;l.status="rejected",l.reason=r}})}switch(e.status){case"fulfilled":return e.value;case"rejected":throw t=e.reason,Gm(t),t}throw br=e,ls}}function Tr(t){try{var e=t._init;return e(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(br=i,ls):i}}var br=null;function Hm(){if(br===null)throw Error(s(459));var t=br;return br=null,t}function Gm(t){if(t===ls||t===Xl)throw Error(s(483))}var us=null,wo=0;function ql(t){var e=wo;return wo+=1,us===null&&(us=[]),Fm(us,t,e)}function La(t,e){e=e.props.ref,t.ref=e!==void 0?e:null}function Yl(t,e){throw e.$$typeof===X?Error(s(525)):(t=Object.prototype.toString.call(e),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t)))}function Vm(t){function e(k,I){if(t){var J=k.deletions;J===null?(k.deletions=[I],k.flags|=16):J.push(I)}}function i(k,I){if(!t)return null;for(;I!==null;)e(k,I),I=I.sibling;return null}function r(k){for(var I=new Map;k!==null;)k.key===null?I.set(k.index,k):I.set(k.key,k),k=k.sibling;return I}function l(k,I){return k=ta(k,I),k.index=0,k.sibling=null,k}function c(k,I,J){return k.index=J,t?(J=k.alternate,J!==null?(J=J.index,J<I?(k.flags|=2,I):J):(k.flags|=134217730,I)):(k.flags|=1048576,I)}function m(k){return t&&k.alternate===null&&(k.flags|=134217730),k}function E(k,I,J,ct){return I===null||I.tag!==6?(I=nf(J,k.mode,ct),I.return=k,I):(I=l(I,J),I.return=k,I)}function L(k,I,J,ct){var Bt=J.type;return Bt===F?(k=et(k,I,J.props.children,ct,J.key),La(k,J),k):I!==null&&(I.elementType===Bt||typeof Bt=="object"&&Bt!==null&&Bt.$$typeof===xt&&Tr(Bt)===I.type)?(I=l(I,J.props),La(I,J),I.return=k,I):(I=zl(J.type,J.key,J.props,null,k.mode,ct),La(I,J),I.return=k,I)}function q(k,I,J,ct){return I===null||I.tag!==4||I.stateNode.containerInfo!==J.containerInfo||I.stateNode.implementation!==J.implementation?(I=af(J,k.mode,ct),I.return=k,I):(I=l(I,J.children||[]),I.return=k,I)}function et(k,I,J,ct,Bt){return I===null||I.tag!==7?(I=_r(J,k.mode,ct,Bt),I.return=k,I):(I=l(I,J),I.return=k,I)}function ft(k,I,J){if(typeof I=="string"&&I!==""||typeof I=="number"||typeof I=="bigint")return I=nf(""+I,k.mode,J),I.return=k,I;if(typeof I=="object"&&I!==null){switch(I.$$typeof){case U:return J=zl(I.type,I.key,I.props,null,k.mode,J),La(J,I),J.return=k,J;case C:return I=af(I,k.mode,J),I.return=k,I;case xt:return I=Tr(I),ft(k,I,J)}if(wt(I)||lt(I))return I=_r(I,k.mode,J,null),I.return=k,I;if(typeof I.then=="function")return ft(k,ql(I),J);if(I.$$typeof===dt)return ft(k,Gl(k,I),J);Yl(k,I)}return null}function V(k,I,J,ct){var Bt=I!==null?I.key:null;if(typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint")return Bt!==null?null:E(k,I,""+J,ct);if(typeof J=="object"&&J!==null){switch(J.$$typeof){case U:return J.key===Bt?L(k,I,J,ct):null;case C:return J.key===Bt?q(k,I,J,ct):null;case xt:return J=Tr(J),V(k,I,J,ct)}if(wt(J)||lt(J))return Bt!==null?null:et(k,I,J,ct,null);if(typeof J.then=="function")return V(k,I,ql(J),ct);if(J.$$typeof===dt)return V(k,I,Gl(k,J),ct);Yl(k,J)}return null}function $(k,I,J,ct,Bt){if(typeof ct=="string"&&ct!==""||typeof ct=="number"||typeof ct=="bigint")return k=k.get(J)||null,E(I,k,""+ct,Bt);if(typeof ct=="object"&&ct!==null){switch(ct.$$typeof){case U:return k=k.get(ct.key===null?J:ct.key)||null,L(I,k,ct,Bt);case C:return k=k.get(ct.key===null?J:ct.key)||null,q(I,k,ct,Bt);case xt:return ct=Tr(ct),$(k,I,J,ct,Bt)}if(wt(ct)||lt(ct))return k=k.get(J)||null,et(I,k,ct,Bt,null);if(typeof ct.then=="function")return $(k,I,J,ql(ct),Bt);if(ct.$$typeof===dt)return $(k,I,J,Gl(I,ct),Bt);Yl(I,ct)}return null}function Ct(k,I,J,ct){for(var Bt=null,ye=null,Wt=I,$t=I=0,ln=null;Wt!==null&&$t<J.length;$t++){Wt.index>$t?(ln=Wt,Wt=null):ln=Wt.sibling;var Ae=V(k,Wt,J[$t],ct);if(Ae===null){Wt===null&&(Wt=ln);break}t&&Wt&&Ae.alternate===null&&e(k,Wt),I=c(Ae,I,$t),ye===null?Bt=Ae:ye.sibling=Ae,ye=Ae,Wt=ln}if($t===J.length)return i(k,Wt),de&&ea(k,$t),Bt;if(Wt===null){for(;$t<J.length;$t++)Wt=ft(k,J[$t],ct),Wt!==null&&(I=c(Wt,I,$t),ye===null?Bt=Wt:ye.sibling=Wt,ye=Wt);return de&&ea(k,$t),Bt}for(Wt=r(Wt);$t<J.length;$t++)ln=$(Wt,k,$t,J[$t],ct),ln!==null&&(t&&(Ae=ln.alternate,Ae!==null&&Wt.delete(Ae.key===null?$t:Ae.key)),I=c(ln,I,$t),ye===null?Bt=ln:ye.sibling=ln,ye=ln);return t&&Wt.forEach(function(Ja){return e(k,Ja)}),de&&ea(k,$t),Bt}function Xt(k,I,J,ct){if(J==null)throw Error(s(151));for(var Bt=null,ye=null,Wt=I,$t=I=0,ln=null,Ae=J.next();Wt!==null&&!Ae.done;$t++,Ae=J.next()){Wt.index>$t?(ln=Wt,Wt=null):ln=Wt.sibling;var Ja=V(k,Wt,Ae.value,ct);if(Ja===null){Wt===null&&(Wt=ln);break}t&&Wt&&Ja.alternate===null&&e(k,Wt),I=c(Ja,I,$t),ye===null?Bt=Ja:ye.sibling=Ja,ye=Ja,Wt=ln}if(Ae.done)return i(k,Wt),de&&ea(k,$t),Bt;if(Wt===null){for(;!Ae.done;$t++,Ae=J.next())Ae=ft(k,Ae.value,ct),Ae!==null&&(I=c(Ae,I,$t),ye===null?Bt=Ae:ye.sibling=Ae,ye=Ae);return de&&ea(k,$t),Bt}for(Wt=r(Wt);!Ae.done;$t++,Ae=J.next())Ae=$(Wt,k,$t,Ae.value,ct),Ae!==null&&(t&&(ln=Ae.alternate,ln!==null&&Wt.delete(ln.key===null?$t:ln.key)),I=c(Ae,I,$t),ye===null?Bt=Ae:ye.sibling=Ae,ye=Ae);return t&&Wt.forEach(function(xM){return e(k,xM)}),de&&ea(k,$t),Bt}function ue(k,I,J,ct){if(typeof J=="object"&&J!==null&&J.type===F&&J.key===null&&J.props.ref===void 0&&(J=J.props.children),typeof J=="object"&&J!==null){switch(J.$$typeof){case U:t:{for(var Bt=J.key;I!==null;){if(I.key===Bt){if(Bt=J.type,Bt===F){if(I.tag===7){i(k,I.sibling),ct=l(I,J.props.children),La(ct,J),ct.return=k,k=ct;break t}}else if(I.elementType===Bt||typeof Bt=="object"&&Bt!==null&&Bt.$$typeof===xt&&Tr(Bt)===I.type){i(k,I.sibling),ct=l(I,J.props),La(ct,J),ct.return=k,k=ct;break t}i(k,I);break}else e(k,I);I=I.sibling}J.type===F?(ct=_r(J.props.children,k.mode,ct,J.key),La(ct,J),ct.return=k,k=ct):(ct=zl(J.type,J.key,J.props,null,k.mode,ct),La(ct,J),ct.return=k,k=ct)}return m(k);case C:t:{for(Bt=J.key;I!==null;){if(I.key===Bt)if(I.tag===4&&I.stateNode.containerInfo===J.containerInfo&&I.stateNode.implementation===J.implementation){i(k,I.sibling),ct=l(I,J.children||[]),ct.return=k,k=ct;break t}else{i(k,I);break}else e(k,I);I=I.sibling}ct=af(J,k.mode,ct),ct.return=k,k=ct}return m(k);case xt:return J=Tr(J),ue(k,I,J,ct)}if(wt(J))return Ct(k,I,J,ct);if(lt(J)){if(Bt=lt(J),typeof Bt!="function")throw Error(s(150));return J=Bt.call(J),Xt(k,I,J,ct)}if(typeof J.then=="function")return ue(k,I,ql(J),ct);if(J.$$typeof===dt)return ue(k,I,Gl(k,J),ct);Yl(k,J)}return typeof J=="string"&&J!==""||typeof J=="number"||typeof J=="bigint"?(J=""+J,I!==null&&I.tag===6?(i(k,I.sibling),ct=l(I,J),ct.return=k,k=ct):(i(k,I),ct=nf(J,k.mode,ct),ct.return=k,k=ct),m(k)):i(k,I)}return function(k,I,J,ct){try{wo=0;var Bt=ue(k,I,J,ct);return us=null,Bt}catch(Wt){if(Wt===ls||Wt===Xl)throw Wt;var ye=Gn(29,Wt,null,k.mode);return ye.lanes=ct,ye.return=k,ye}finally{}}}var Ar=Vm(!0),Xm=Vm(!1),Oa=!1;function pf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function mf(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function za(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Pa(t,e,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(De&2)!==0){var l=r.pending;return l===null?e.next=e:(e.next=l.next,l.next=e),r.pending=e,e=Ol(t),Am(t,null,i),e}return Ll(t,r,e,i),Ol(t)}function Do(t,e,i){if(e=e.updateQueue,e!==null&&(e=e.shared,(i&4194048)!==0)){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,A(t,i)}}function gf(t,e){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var m={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=m:c=c.next=m,i=i.next}while(i!==null);c===null?l=c=e:c=c.next=e}else l=c=e;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=e:t.next=e,i.lastBaseUpdate=e}var _f=!1;function Uo(){if(_f){var t=os;if(t!==null)throw t}}function No(t,e,i,r){_f=!1;var l=t.updateQueue;Oa=!1;var c=l.firstBaseUpdate,m=l.lastBaseUpdate,E=l.shared.pending;if(E!==null){l.shared.pending=null;var L=E,q=L.next;L.next=null,m===null?c=q:m.next=q,m=L;var et=t.alternate;et!==null&&(et=et.updateQueue,E=et.lastBaseUpdate,E!==m&&(E===null?et.firstBaseUpdate=q:E.next=q,et.lastBaseUpdate=L))}if(c!==null){var ft=l.baseState;m=0,et=q=L=null,E=c;do{var V=E.lane&-536870913,$=V!==E.lane;if($?(xe&V)===V:(r&V)===V){V!==0&&V===Mr&&(_f=!0),et!==null&&(et=et.next={lane:0,tag:E.tag,payload:E.payload,callback:null,next:null});t:{var Ct=t,Xt=E;V=e;var ue=i;switch(Xt.tag){case 1:if(Ct=Xt.payload,typeof Ct=="function"){ft=Ct.call(ue,ft,V);break t}ft=Ct;break t;case 3:Ct.flags=Ct.flags&-65537|128;case 0:if(Ct=Xt.payload,V=typeof Ct=="function"?Ct.call(ue,ft,V):Ct,V==null)break t;ft=O({},ft,V);break t;case 2:Oa=!0}}V=E.callback,V!==null&&(t.flags|=64,$&&(t.flags|=8192),$=l.callbacks,$===null?l.callbacks=[V]:$.push(V))}else $={lane:V,tag:E.tag,payload:E.payload,callback:E.callback,next:null},et===null?(q=et=$,L=ft):et=et.next=$,m|=V;if(E=E.next,E===null){if(E=l.shared.pending,E===null)break;$=E,E=$.next,$.next=null,l.lastBaseUpdate=$,l.shared.pending=null}}while(!0);et===null&&(L=ft),l.baseState=L,l.firstBaseUpdate=q,l.lastBaseUpdate=et,c===null&&(l.shared.lanes=0),Xa|=m,t.lanes=m,t.memoizedState=ft}}function km(t,e){if(typeof t!="function")throw Error(s(191,t));t.call(e)}function qm(t,e){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)km(i[t],e)}var Ia=ae(null),Wl=ae(0);function Ym(t,e){t=la,Rt(Wl,t),Rt(Ia,e),la=t|e.baseLanes}function vf(){Rt(Wl,la),Rt(Ia,Ia.current)}function Sf(){la=Wl.current,Kt(Ia),Kt(Wl)}var bn=ae(null),Nn=null;function Ba(t){var e=t.alternate;Rt(An,An.current&1),Rt(bn,t),Nn===null&&(e===null||Ia.current!==null||e.memoizedState!==null)&&(Nn=t)}function xf(t){Rt(An,An.current),Rt(bn,t),Nn===null&&(Nn=t)}function Wm(t){t.tag===22?(Rt(An,An.current),Rt(bn,t),Nn===null&&(Nn=t)):Fa()}function Fa(){Rt(An,An.current),Rt(bn,bn.current)}function Jn(t){Kt(bn),Nn===t&&(Nn=null),Kt(An)}var An=ae(0);function Lo(t,e){Rt(bn,bn.current),Rt(An,e)}function yf(t){Kt(An),Kt(bn),Nn===t&&(Nn=null)}function jl(t){for(var e=t;e!==null;){if(e.tag===13){var i=e.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Xd(i)||kd(i)))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!=="independent"){if((e.flags&128)!==0)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var aa=0,le=null,Ie=null,sn=null,Zl=!1,cs=!1,Rr=!1,Kl=0,Oo=0,fs=null,Gx=0;function Je(){throw Error(s(321))}function Mf(t,e){if(e===null)return!1;for(var i=0;i<e.length&&i<t.length;i++)if(!Qn(t[i],e[i]))return!1;return!0}function Ef(t,e,i,r,l,c){return aa=c,le=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,At.H=t===null||t.memoizedState===null?Dg:Ug,Rr=!1,c=i(r,l),Rr=!1,cs&&(c=Zm(e,i,r,l)),jm(t),c}function jm(t){At.H=iu;var e=Ie!==null&&Ie.next!==null;if(aa=0,sn=Ie=le=null,Zl=!1,Oo=0,fs=null,e)throw Error(s(300));t===null||on||(t=t.dependencies,t!==null&&Hl(t)&&(on=!0))}function Zm(t,e,i,r){le=t;var l=0;do{if(cs&&(fs=null),Oo=0,cs=!1,25<=l)throw Error(s(301));if(l+=1,sn=Ie=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}At.H=Zx,c=e(i,r)}while(cs);return c}function Vx(){var t=At.H,e=t.useState()[0];return e=typeof e.then=="function"?zo(e):e,t=t.useState()[0],(Ie!==null?Ie.memoizedState:null)!==t&&(le.flags|=1024),e}function Tf(){var t=Kl!==0;return Kl=0,t}function bf(t,e,i){e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~i}function Af(t){if(Zl){for(t=t.memoizedState;t!==null;){var e=t.queue;e!==null&&(e.pending=null),t=t.next}Zl=!1}aa=0,sn=Ie=le=null,cs=!1,Oo=Kl=0,fs=null}function Pn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return sn===null?le.memoizedState=sn=t:sn=sn.next=t,sn}function tn(){if(Ie===null){var t=le.alternate;t=t!==null?t.memoizedState:null}else t=Ie.next;var e=sn===null?le.memoizedState:sn.next;if(e!==null)sn=e,Ie=t;else{if(t===null)throw le.alternate===null?Error(s(467)):Error(s(310));Ie=t,t={memoizedState:Ie.memoizedState,baseState:Ie.baseState,baseQueue:Ie.baseQueue,queue:Ie.queue,next:null},sn===null?le.memoizedState=sn=t:sn=sn.next=t}return sn}function Ql(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function zo(t){var e=Oo;return Oo+=1,fs===null&&(fs=[]),t=Fm(fs,t,e),e=le,(sn===null?e.memoizedState:sn.next)===null&&(e=e.alternate,At.H=e===null||e.memoizedState===null?Dg:Ug),t}function Jl(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return zo(t);if(t.$$typeof===Z)return;if(t.$$typeof===dt)return Tn(t)}throw Error(s(438,String(t)))}function Rf(t){var e=null,i=le.updateQueue;if(i!==null&&(e=i.memoCache),e==null){var r=le.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(e={data:r.data.map(function(l){return l.slice()}),index:0})))}if(e==null&&(e={data:[],index:0}),i===null&&(i=Ql(),le.updateQueue=i),i.memoCache=e,i=e.data[e.index],i===void 0)for(i=e.data[e.index]=Array(t),r=0;r<t;r++)i[r]=Ee;return e.index++,i}function ra(t,e){return typeof e=="function"?e(t):e}function $l(t){var e=tn();return Cf(e,Ie,t)}function Cf(t,e,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var m=l.next;l.next=c.next,c.next=m}e.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{e=l.next;var E=m=null,L=null,q=e,et=!1;do{var ft=q.lane&-536870913;if(ft!==q.lane?(xe&ft)===ft:(aa&ft)===ft){var V=q.revertLane;if(V===0)L!==null&&(L=L.next={lane:0,revertLane:0,gesture:null,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null}),ft===Mr&&(et=!0);else if((aa&V)===V){q=q.next,V===Mr&&(et=!0);continue}else ft={lane:0,revertLane:q.revertLane,gesture:null,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null},L===null?(E=L=ft,m=c):L=L.next=ft,le.lanes|=V,Xa|=V;ft=q.action,Rr&&i(c,ft),c=q.hasEagerState?q.eagerState:i(c,ft)}else V={lane:ft,revertLane:q.revertLane,gesture:q.gesture,action:q.action,hasEagerState:q.hasEagerState,eagerState:q.eagerState,next:null},L===null?(E=L=V,m=c):L=L.next=V,le.lanes|=ft,Xa|=ft;q=q.next}while(q!==null&&q!==e);if(L===null?m=c:L.next=E,!Qn(c,t.memoizedState)&&(on=!0,et&&(i=os,i!==null)))throw i;t.memoizedState=c,t.baseState=m,t.baseQueue=L,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function wf(t){var e=tn(),i=e.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=e.memoizedState;if(l!==null){i.pending=null;var m=l=l.next;do c=t(c,m.action),m=m.next;while(m!==l);Qn(c,e.memoizedState)||(on=!0),e.memoizedState=c,e.baseQueue===null&&(e.baseState=c),i.lastRenderedState=c}return[c,r]}function Km(t,e,i){var r=le,l=tn(),c=de;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=e();var m=!Qn((Ie||l).memoizedState,i);if(m&&(l.memoizedState=i,on=!0),l=l.queue,Nf($m.bind(null,r,l,t),[t]),t=l.getSnapshot!==e||m||sn!==null&&(sn.memoizedState.tag&1)!==0,ds(t?9:8,{destroy:void 0},Jm.bind(null,r,l,i,e),null),t){if(r.flags|=2048,Ge===null)throw Error(s(349));c||(aa&127)!==0||Qm(r,e,i)}return i}function Qm(t,e,i){t.flags|=16384,t={getSnapshot:e,value:i},e=le.updateQueue,e===null?(e=Ql(),le.updateQueue=e,e.stores=[t]):(i=e.stores,i===null?e.stores=[t]:i.push(t))}function Jm(t,e,i,r){e.value=i,e.getSnapshot=r,tg(e)&&eg(t)}function $m(t,e,i){return i(function(){tg(e)&&eg(t)})}function tg(t){var e=t.getSnapshot;t=t.value;try{var i=e();return!Qn(t,i)}catch{return!0}}function eg(t){var e=gr(t,2);e!==null&&qn(e,t,2)}function Df(t){var e=Pn();if(typeof t=="function"){var i=t;if(t=i(),Rr){gn(!0);try{i()}finally{gn(!1)}}}return e.memoizedState=e.baseState=t,e.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ra,lastRenderedState:t},e}function ng(t,e,i,r){return t.baseState=i,Cf(t,Ie,typeof r=="function"?r:ra)}function Xx(t,e,i,r,l){if(nu(t))throw Error(s(485));if(t=e.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(m){c.listeners.push(m)}};At.T!==null?i(!0):c.isTransition=!1,r(c),i=e.pending,i===null?(c.next=e.pending=c,ig(e,c)):(c.next=i.next,e.pending=i.next=c)}}function ig(t,e){var i=e.action,r=e.payload,l=t.state;if(e.isTransition){var c=At.T,m={};m.types=c!==null?c.types:null,At.T=m;try{var E=i(l,r),L=At.S;L!==null&&L(m,E),ag(t,e,E)}catch(q){Uf(t,e,q)}finally{c!==null&&m.types!==null&&(c.types=m.types),At.T=c}}else try{c=i(l,r),ag(t,e,c)}catch(q){Uf(t,e,q)}}function ag(t,e,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){rg(t,e,r)},function(r){return Uf(t,e,r)}):rg(t,e,i)}function rg(t,e,i){e.status="fulfilled",e.value=i,sg(e),t.state=i,e=t.pending,e!==null&&(i=e.next,i===e?t.pending=null:(i=i.next,e.next=i,ig(t,i)))}function Uf(t,e,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do e.status="rejected",e.reason=i,sg(e),e=e.next;while(e!==r)}t.action=null}function sg(t){t=t.listeners;for(var e=0;e<t.length;e++)(0,t[e])()}function og(t,e){return e}function lg(t,e){if(de){var i=Ge.formState;if(i!==null){t:{var r=le;if(de){if(ke){e:{for(var l=ke,c=fi;l.nodeType!==8;){if(!c){l=null;break e}if(l=hi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){ke=hi(l.nextSibling),r=l.data==="F!";break t}}Ua(r)}r=!1}r&&(e=i[0])}}return i=Pn(),i.memoizedState=i.baseState=e,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:og,lastRenderedState:e},i.queue=r,i=Rg.bind(null,le,r),r.dispatch=i,r=Df(!1),c=If.bind(null,le,!1,r.queue),r=Pn(),l={state:e,dispatch:null,action:t,pending:null},r.queue=l,i=Xx.bind(null,le,l,c,i),l.dispatch=i,r.memoizedState=t,[e,i,!1]}function ug(t){var e=tn();return cg(e,Ie,t)}function cg(t,e,i){if(e=Cf(t,e,og)[0],t=$l(ra)[0],typeof e=="object"&&e!==null&&typeof e.then=="function")try{var r=zo(e)}catch(m){throw m===ls?Xl:m}else r=e;e=tn();var l=e.queue,c=l.dispatch;return i!==e.memoizedState&&(le.flags|=2048,ds(9,{destroy:void 0},kx.bind(null,l,i),null)),[r,c,t]}function kx(t,e){t.action=e}function fg(t){var e=tn(),i=Ie;if(i!==null)return cg(e,i,t);tn(),e=e.memoizedState,i=tn();var r=i.queue.dispatch;return i.memoizedState=t,[e,r,!1]}function ds(t,e,i,r){return t={tag:t,create:i,deps:r,inst:e,next:null},e=le.updateQueue,e===null&&(e=Ql(),le.updateQueue=e),i=e.lastEffect,i===null?e.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,e.lastEffect=t),t}function dg(){return tn().memoizedState}function tu(t,e,i,r){var l=Pn();le.flags|=t,l.memoizedState=ds(1|e,{destroy:void 0},i,r===void 0?null:r)}function eu(t,e,i,r){var l=tn();r=r===void 0?null:r;var c=l.memoizedState.inst;Ie!==null&&r!==null&&Mf(r,Ie.memoizedState.deps)?l.memoizedState=ds(e,c,i,r):(le.flags|=t,l.memoizedState=ds(1|e,c,i,r))}function hg(t,e){tu(8390656,8,t,e)}function Nf(t,e){eu(2048,8,t,e)}function qx(t){le.flags|=4;var e=le.updateQueue;if(e===null)e=Ql(),le.updateQueue=e,e.events=[t];else{var i=e.events;i===null?e.events=[t]:i.push(t)}}function pg(t){var e=tn().memoizedState;return qx({ref:e,nextImpl:t}),function(){if((De&2)!==0)throw Error(s(440));return e.impl.apply(void 0,arguments)}}function mg(t,e){return eu(4,2,t,e)}function gg(t,e){return eu(4,4,t,e)}function _g(t,e){if(typeof e=="function"){t=t();var i=e(t);return function(){typeof i=="function"?i():e(null)}}if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function vg(t,e,i){i=i!=null?i.concat([t]):null,eu(4,4,_g.bind(null,e,t),i)}function Lf(){}function Sg(t,e){var i=tn();e=e===void 0?null:e;var r=i.memoizedState;return e!==null&&Mf(e,r[1])?r[0]:(i.memoizedState=[t,e],t)}function xg(t,e){var i=tn();e=e===void 0?null:e;var r=i.memoizedState;if(e!==null&&Mf(e,r[1]))return r[0];if(r=t(),Rr){gn(!0);try{t()}finally{gn(!1)}}return i.memoizedState=[r,e],r}function Of(t,e,i){return i===void 0||(aa&1073741824)!==0&&(xe&261930)===0?t.memoizedState=e:(t.memoizedState=i,t=D_(),le.lanes|=t,Xa|=t,i)}function yg(t,e,i,r){return Qn(i,e)?i:Ia.current!==null?(t=Of(t,i,r),Qn(t,e)||(on=!0),t):(aa&106)===0||(aa&1073741824)!==0&&(xe&261930)===0?(on=!0,t.memoizedState=i):(t=D_(),le.lanes|=t,Xa|=t,e)}function Mg(t,e,i,r,l){var c=It.p;It.p=c!==0&&8>c?c:8;var m=At.T,E={};E.types=m!==null?m.types:null,At.T=E,If(t,!1,e,i);try{var L=l(),q=At.S;if(q!==null&&q(E,L),L!==null&&typeof L=="object"&&typeof L.then=="function"){var et=Hx(L,r);Po(t,e,et,ni(t))}else Po(t,e,r,ni(t))}catch(ft){Po(t,e,{then:function(){},status:"rejected",reason:ft},ni())}finally{It.p=c,m!==null&&E.types!==null&&(m.types=E.types),At.T=m}}function Yx(){}function zf(t,e,i,r){if(t.tag!==5)throw Error(s(476));var l=Eg(t).queue;Mg(t,l,e,re,i===null?Yx:function(){return Tg(t),i(r)})}function Eg(t){var e=t.memoizedState;if(e!==null)return e;e={memoizedState:re,baseState:re,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ra,lastRenderedState:re},next:null};var i={};return e.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ra,lastRenderedState:i},next:null},t.memoizedState=e,t=t.alternate,t!==null&&(t.memoizedState=e),e}function Tg(t){var e=Eg(t);e.next===null&&(e=t.alternate.memoizedState),Po(t,e.next.queue,{},ni())}function Pf(){return Tn(Us)}function bg(){return tn().memoizedState}function Ag(){return tn().memoizedState}function Wx(t){for(var e=t.return;e!==null;){switch(e.tag){case 24:case 3:var i=ni();t=za(i);var r=Pa(e,t,i);r!==null&&(qn(r,e,i),Do(r,e,i)),e={cache:cf()},t.payload=e;return}e=e.return}}function jx(t,e,i){var r=ni();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},nu(t)?Cg(e,i):(i=tf(t,e,i,r),i!==null&&(qn(i,t,r),wg(i,e,r)))}function Rg(t,e,i){var r=ni();Po(t,e,i,r)}function Po(t,e,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(nu(t))Cg(e,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=e.lastRenderedReducer,c!==null))try{var m=e.lastRenderedState,E=c(m,i);if(l.hasEagerState=!0,l.eagerState=E,Qn(E,m))return Ll(t,e,l,0),Ge===null&&Nl(),!1}catch{}finally{}if(i=tf(t,e,l,r),i!==null)return qn(i,t,r),wg(i,e,r),!0}return!1}function If(t,e,i,r){if(r={lane:2,revertLane:Rd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},nu(t)){if(e)throw Error(s(479))}else e=tf(t,i,r,2),e!==null&&qn(e,t,2)}function nu(t){var e=t.alternate;return t===le||e!==null&&e===le}function Cg(t,e){cs=Zl=!0;var i=t.pending;i===null?e.next=e:(e.next=i.next,i.next=e),t.pending=e}function wg(t,e,i){if((i&4194048)!==0){var r=e.lanes;r&=t.pendingLanes,i|=r,e.lanes=i,A(t,i)}}var iu={readContext:Tn,use:Jl,useCallback:Je,useContext:Je,useEffect:Je,useImperativeHandle:Je,useLayoutEffect:Je,useInsertionEffect:Je,useMemo:Je,useReducer:Je,useRef:Je,useState:Je,useDebugValue:Je,useDeferredValue:Je,useTransition:Je,useSyncExternalStore:Je,useId:Je,useHostTransitionStatus:Je,useFormState:Je,useActionState:Je,useOptimistic:Je,useMemoCache:Je,useCacheRefresh:Je,useEffectEvent:Je},Dg={readContext:Tn,use:Jl,useCallback:function(t,e){return Pn().memoizedState=[t,e===void 0?null:e],t},useContext:Tn,useEffect:hg,useImperativeHandle:function(t,e,i){i=i!=null?i.concat([t]):null,tu(4194308,4,_g.bind(null,e,t),i)},useLayoutEffect:function(t,e){return tu(4194308,4,t,e)},useInsertionEffect:function(t,e){tu(4,2,t,e)},useMemo:function(t,e){var i=Pn();e=e===void 0?null:e;var r=t();if(Rr){gn(!0);try{t()}finally{gn(!1)}}return i.memoizedState=[r,e],r},useReducer:function(t,e,i){var r=Pn();if(i!==void 0){var l=i(e);if(Rr){gn(!0);try{i(e)}finally{gn(!1)}}}else l=e;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=jx.bind(null,le,t),[r.memoizedState,t]},useRef:function(t){var e=Pn();return t={current:t},e.memoizedState=t},useState:function(t){t=Df(t);var e=t.queue,i=Rg.bind(null,le,e);return e.dispatch=i,[t.memoizedState,i]},useDebugValue:Lf,useDeferredValue:function(t,e){var i=Pn();return Of(i,t,e)},useTransition:function(){var t=Df(!1);return t=Mg.bind(null,le,t.queue,!0,!1),Pn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,e,i){var r=le,l=Pn();if(de){if(i===void 0)throw Error(s(407));i=i()}else{if(i=e(),Ge===null)throw Error(s(349));(xe&127)!==0||Qm(r,e,i)}l.memoizedState=i;var c={value:i,getSnapshot:e};return l.queue=c,hg($m.bind(null,r,c,t),[t]),r.flags|=2048,ds(9,{destroy:void 0},Jm.bind(null,r,c,i,e),null),i},useId:function(){var t=Pn(),e=Ge.identifierPrefix;if(de){var i=Li,r=Ni;i=(r&~(1<<32-Dn(r)-1)).toString(32)+i,e="_"+e+"R_"+i,i=Kl++,0<i&&(e+="H"+i.toString(32)),e+="_"}else i=Gx++,e="_"+e+"r_"+i.toString(32)+"_";return t.memoizedState=e},useHostTransitionStatus:Pf,useFormState:lg,useActionState:lg,useOptimistic:function(t){var e=Pn();e.memoizedState=e.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return e.queue=i,e=If.bind(null,le,!0,i),i.dispatch=e,[t,e]},useMemoCache:Rf,useCacheRefresh:function(){return Pn().memoizedState=Wx.bind(null,le)},useEffectEvent:function(t){var e=Pn(),i={impl:t};return e.memoizedState=i,function(){if((De&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},Ug={readContext:Tn,use:Jl,useCallback:Sg,useContext:Tn,useEffect:Nf,useImperativeHandle:vg,useInsertionEffect:mg,useLayoutEffect:gg,useMemo:xg,useReducer:$l,useRef:dg,useState:function(){return $l(ra)},useDebugValue:Lf,useDeferredValue:function(t,e){var i=tn();return yg(i,Ie.memoizedState,t,e)},useTransition:function(){var t=$l(ra)[0],e=tn().memoizedState;return[typeof t=="boolean"?t:zo(t),e]},useSyncExternalStore:Km,useId:bg,useHostTransitionStatus:Pf,useFormState:ug,useActionState:ug,useOptimistic:function(t,e){var i=tn();return ng(i,Ie,t,e)},useMemoCache:Rf,useCacheRefresh:Ag,useEffectEvent:pg},Zx={readContext:Tn,use:Jl,useCallback:Sg,useContext:Tn,useEffect:Nf,useImperativeHandle:vg,useInsertionEffect:mg,useLayoutEffect:gg,useMemo:xg,useReducer:wf,useRef:dg,useState:function(){return wf(ra)},useDebugValue:Lf,useDeferredValue:function(t,e){var i=tn();return Ie===null?Of(i,t,e):yg(i,Ie.memoizedState,t,e)},useTransition:function(){var t=wf(ra)[0],e=tn().memoizedState;return[typeof t=="boolean"?t:zo(t),e]},useSyncExternalStore:Km,useId:bg,useHostTransitionStatus:Pf,useFormState:fg,useActionState:fg,useOptimistic:function(t,e){var i=tn();return Ie!==null?ng(i,Ie,t,e):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:Rf,useCacheRefresh:Ag,useEffectEvent:pg};function Bf(t,e,i,r){e=t.memoizedState,i=i(r,e),i=i==null?e:O({},e,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Ff={enqueueSetState:function(t,e,i){t=t._reactInternals;var r=ni(),l=za(r);l.payload=e,i!=null&&(l.callback=i),e=Pa(t,l,r),e!==null&&(qn(e,t,r),Do(e,t,r))},enqueueReplaceState:function(t,e,i){t=t._reactInternals;var r=ni(),l=za(r);l.tag=1,l.payload=e,i!=null&&(l.callback=i),e=Pa(t,l,r),e!==null&&(qn(e,t,r),Do(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var i=ni(),r=za(i);r.tag=2,e!=null&&(r.callback=e),e=Pa(t,r,i),e!==null&&(qn(e,t,i),Do(e,t,i))}};function Ng(t,e,i,r,l,c,m){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,m):e.prototype&&e.prototype.isPureReactComponent?!Mo(i,r)||!Mo(l,c):!0}function Lg(t,e,i,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(i,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(i,r),e.state!==t&&Ff.enqueueReplaceState(e,e.state,null)}function Cr(t,e){var i=e;if("ref"in e){i={};for(var r in e)r!=="ref"&&(i[r]=e[r])}if(t=t.defaultProps){i===e&&(i=O({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function Og(t){Ul(t)}function zg(t){console.error(t)}function Pg(t){Ul(t)}function au(t,e){try{var i=t.onUncaughtError;i(e.value,{componentStack:e.stack})}catch(r){setTimeout(function(){throw r})}}function Ig(t,e,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:e.tag===1?e.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Hf(t,e,i){return i=za(i),i.tag=3,i.payload={element:null},i.callback=function(){au(t,e)},i}function Bg(t){return t=za(t),t.tag=3,t}function Fg(t,e,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){Ig(e,i,r)}}var m=i.stateNode;m!==null&&typeof m.componentDidCatch=="function"&&(t.callback=function(){Ig(e,i,r),typeof l!="function"&&(ka===null?ka=new Set([this]):ka.add(this));var E=r.stack;this.componentDidCatch(r.value,{componentStack:E!==null?E:""})})}function Kx(t,e,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(e=i.alternate,e!==null&&xr(e,i,l,!0),i=bn.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Nn===null?bu():i.alternate===null&&$e===0&&($e=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===kl?i.flags|=16384:(e=i.updateQueue,e===null?i.updateQueue=new Set([r]):e.add(r),Td(t,r,l)),!1;case 22:return i.flags|=65536,r===kl?i.flags|=16384:(e=i.updateQueue,e===null?(e={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=e):(i=e.retryQueue,i===null?e.retryQueue=new Set([r]):i.add(r)),Td(t,r,l)),!1}throw Error(s(435,i.tag))}return Td(t,r,l),bu(),!1}if(de)return e=bn.current,e!==null?((e.flags&65536)===0&&(e.flags|=256),e.flags|=65536,e.lanes=l,r!==sf&&(t=Error(s(422),{cause:r}),bo(li(t,i)))):(r!==sf&&(e=Error(s(423),{cause:r}),bo(li(e,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=li(r,i),l=Hf(t.stateNode,r,l),gf(t,l),$e!==4&&($e=2)),!1;var c=Error(s(520),{cause:r});if(c=li(c,i),ko===null?ko=[c]:ko.push(c),$e!==4&&($e=2),e===null)return!0;r=li(r,i),i=e;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Hf(i.stateNode,r,t),gf(i,t),!1;case 1:if(e=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof e.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(ka===null||!ka.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=Bg(l),Fg(l,t,i,r),gf(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var Gf=Error(s(461)),on=!1;function dn(t,e,i,r){e.child=t===null?Xm(e,null,i,r):Ar(e,t.child,i,r)}function Hg(t,e,i,r,l){i=i.render;var c=e.ref;if("ref"in r){var m={};for(var E in r)E!=="ref"&&(m[E]=r[E])}else m=r;return yr(e),r=Ef(t,e,i,m,c,l),E=Tf(),t!==null&&!on?(bf(t,e,l),sa(t,e,l)):(de&&E&&Il(e),e.flags|=1,dn(t,e,r,l),e.child)}function Gg(t,e,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!ef(c)&&c.defaultProps===void 0&&i.compare===null?(e.tag=15,e.type=c,Vg(t,e,c,r,l)):(t=zl(i.type,null,r,e,e.mode,l),t.ref=e.ref,t.return=e,e.child=t)}if(c=t.child,!Zf(t,l)){var m=c.memoizedProps;if(i=i.compare,i=i!==null?i:Mo,i(m,r)&&t.ref===e.ref)return sa(t,e,l)}return e.flags|=1,t=ta(c,r),t.ref=e.ref,t.return=e,e.child=t}function Vg(t,e,i,r,l){if(t!==null){var c=t.memoizedProps;if(Mo(c,r)&&t.ref===e.ref)if(on=!1,e.pendingProps=r=c,Zf(t,l))(t.flags&131072)!==0&&(on=!0);else return e.lanes=t.lanes,sa(t,e,l)}return Vf(t,e,i,r,l)}function Xg(t,e,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&e.stateNode===null&&(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((e.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=e.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,e.child=null;return kg(t,e,c,i,r)}if((i&536870912)!==0)e.memoizedState={baseLanes:0,cachePool:null},t!==null&&Vl(e,c!==null?c.cachePool:null),c!==null?Ym(e,c):vf(),Wm(e);else return r=e.lanes=536870912,kg(t,e,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Vl(e,c.cachePool),Ym(e,c),Fa(),e.memoizedState=null):(t!==null&&Vl(e,null),vf(),Fa());return dn(t,e,l,i),e.child}function Io(t,e){return t!==null&&t.tag===22||e.stateNode!==null||(e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),e.sibling}function kg(t,e,i,r,l){var c=df();return c=c===null?null:{parent:rn._currentValue,pool:c},e.memoizedState={baseLanes:i,cachePool:c},t!==null&&Vl(e,null),vf(),Wm(e),t!==null&&xr(t,e,r,!0),e.childLanes=l,null}function ru(t,e){return e=su({mode:e.mode,children:e.children},t.mode),e.ref=t.ref,t.child=e,e.return=t,e}function qg(t,e,i){return Ar(e,t.child,null,i),t=ru(e,e.pendingProps),t.flags|=2,Jn(e),e.memoizedState=null,t}function Qx(t,e,i){var r=e.pendingProps,l=(e.flags&128)!==0;if(e.flags&=-129,t===null){if(de){if(r.mode==="hidden")return t=ru(e,r),e.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Io(null,t);if(xf(e),(t=ke)?(t=_v(t,fi),t=t!==null&&t.data==="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:wa!==null?{id:Ni,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},i=Cm(t),i.return=e,e.child=i,vn=e,ke=null)):t=null,t===null)throw Ua(e);return e.lanes=536870912,null}return ru(e,r)}var c=t.memoizedState;if(c!==null){var m=c.dehydrated;if(xf(e),l)if(e.flags&256)e.flags&=-257,e=qg(t,e,i);else if(e.memoizedState!==null)e.child=t.child,e.flags|=128,e=null;else throw Error(s(558));else if(on||xr(t,e,i,!1),l=(i&t.childLanes)!==0,on||l){if(Ia.current===null){if(r=Ge,r!==null&&(m=W(r,i),m!==0&&m!==c.retryLane))throw c.retryLane=m,gr(t,m),qn(r,t,m),Gf;bu()}e=qg(t,e,i)}else t=c.treeContext,ke=hi(m.nextSibling),vn=e,de=!0,Da=null,fi=!1,t!==null&&Um(e,t),e=ru(e,r),e.flags|=134221824;return e}return t=ta(t.child,{mode:r.mode,children:r.children}),t.ref=e.ref,e.child=t,t.return=e,t}function hs(t,e){var i=e.ref;if(i===null)t!==null&&t.ref!==null&&(e.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(e.flags|=4194816)}}function Vf(t,e,i,r,l){return yr(e),i=Ef(t,e,i,r,void 0,l),r=Tf(),t!==null&&!on?(bf(t,e,l),sa(t,e,l)):(de&&r&&Il(e),e.flags|=1,dn(t,e,i,l),e.child)}function Yg(t,e,i,r,l,c){return yr(e),e.updateQueue=null,i=Zm(e,r,i,l),jm(t),r=Tf(),t!==null&&!on?(bf(t,e,c),sa(t,e,c)):(de&&r&&Il(e),e.flags|=1,dn(t,e,i,c),e.child)}function Wg(t,e,i,r,l){if(yr(e),e.stateNode===null){var c=is,m=i.contextType;typeof m=="object"&&m!==null&&(c=Tn(m)),c=new i(r,c),e.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Ff,e.stateNode=c,c._reactInternals=e,c=e.stateNode,c.props=r,c.state=e.memoizedState,c.refs={},pf(e),m=i.contextType,c.context=typeof m=="object"&&m!==null?Tn(m):is,c.state=e.memoizedState,m=i.getDerivedStateFromProps,typeof m=="function"&&(Bf(e,i,m,r),c.state=e.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(m=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),m!==c.state&&Ff.enqueueReplaceState(c,c.state,null),No(e,r,c,l),Uo(),c.state=e.memoizedState),typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!0}else if(t===null){c=e.stateNode;var E=e.memoizedProps,L=Cr(i,E);c.props=L;var q=c.context,et=i.contextType;m=is,typeof et=="object"&&et!==null&&(m=Tn(et));var ft=i.getDerivedStateFromProps;et=typeof ft=="function"||typeof c.getSnapshotBeforeUpdate=="function",E=e.pendingProps!==E,et||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(E||q!==m)&&Lg(e,c,r,m),Oa=!1;var V=e.memoizedState;c.state=V,No(e,r,c,l),Uo(),q=e.memoizedState,E||V!==q||Oa?(typeof ft=="function"&&(Bf(e,i,ft,r),q=e.memoizedState),(L=Oa||Ng(e,i,L,r,V,q,m))?(et||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(e.flags|=4194308)):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=q),c.props=r,c.state=q,c.context=m,r=L):(typeof c.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{c=e.stateNode,mf(t,e),m=e.memoizedProps,et=Cr(i,m),c.props=et,ft=e.pendingProps,V=c.context,q=i.contextType,L=is,typeof q=="object"&&q!==null&&(L=Tn(q)),E=i.getDerivedStateFromProps,(q=typeof E=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(m!==ft||V!==L)&&Lg(e,c,r,L),Oa=!1,V=e.memoizedState,c.state=V,No(e,r,c,l),Uo();var $=e.memoizedState;m!==ft||V!==$||Oa||t!==null&&t.dependencies!==null&&Hl(t.dependencies)?(typeof E=="function"&&(Bf(e,i,E,r),$=e.memoizedState),(et=Oa||Ng(e,i,et,r,V,$,L)||t!==null&&t.dependencies!==null&&Hl(t.dependencies))?(q||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,$,L),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,$,L)),typeof c.componentDidUpdate=="function"&&(e.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&V===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&V===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=$),c.props=r,c.state=$,c.context=L,r=et):(typeof c.componentDidUpdate!="function"||m===t.memoizedProps&&V===t.memoizedState||(e.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||m===t.memoizedProps&&V===t.memoizedState||(e.flags|=1024),r=!1)}return c=r,hs(t,e),r=(e.flags&128)!==0,c||r?(c=e.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),e.flags|=1,t!==null&&r?(e.child=Ar(e,t.child,null,l),e.child=Ar(e,null,i,l)):dn(t,e,i,l),e.memoizedState=c.state,t=e.child):t=sa(t,e,l),t}function jg(t,e,i,r){return vr(),e.flags|=256,dn(t,e,i,r),e.child}var Xf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function kf(t){return{baseLanes:t,cachePool:Im()}}function qf(t,e,i){return t=t!==null?t.childLanes&~i:0,e&&(t|=ei),t}function Zg(t,e,i){var r=e.pendingProps,l=!1,c=(e.flags&128)!==0,m;if((m=c)||(m=t!==null&&t.memoizedState===null?!1:(An.current&2)!==0),m&&(l=!0,e.flags&=-129),m=(e.flags&32)!==0,e.flags&=-33,t===null){if(de){if(l?Ba(e):Fa(),(t=ke)?(t=_v(t,fi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(e.memoizedState={dehydrated:t,treeContext:wa!==null?{id:Ni,overflow:Li}:null,retryLane:536870912,hydrationErrors:null},i=Cm(t),i.return=e,e.child=i,vn=e,ke=null)):t=null,t===null)throw Ua(e);return kd(t)?e.lanes=32:e.lanes=536870912,null}return c=r.children,r=r.fallback,l?(Fa(),l=e.mode,c=su({mode:"hidden",children:c},l),r=_r(r,l,i,null),c.return=e,r.return=e,c.sibling=r,e.child=c,r=e.child,r.memoizedState=kf(i),r.childLanes=qf(t,m,i),e.memoizedState=Xf,Io(null,r)):(Ba(e),Yf(e,c))}var E=t.memoizedState;if(E!==null){var L=E.dehydrated;if(L!==null)return Jx(t,e,c,m,r,L,E,i)}return l?(Fa(),l=r.fallback,c=e.mode,E=t.child,L=E.sibling,r=ta(E,{mode:"hidden",children:r.children}),r.subtreeFlags=E.subtreeFlags&1206910976,L!==null?l=ta(L,l):(l=_r(l,c,i,null),l.flags|=2),l.return=e,r.return=e,r.sibling=l,e.child=r,Io(null,r),r=e.child,l=t.child.memoizedState,l===null?l=kf(i):(c=l.cachePool,c!==null?(E=rn._currentValue,c=c.parent!==E?{parent:E,pool:E}:c):c=Im(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=qf(t,m,i),e.memoizedState=Xf,Io(t.child,r)):(Ba(e),i=t.child,t=i.sibling,i=ta(i,{mode:"visible",children:r.children}),i.return=e,i.sibling=null,t!==null&&(m=e.deletions,m===null?(e.deletions=[t],e.flags|=16):m.push(t)),e.child=i,e.memoizedState=null,i)}function Yf(t,e){return e=su({mode:"visible",children:e},t.mode),e.return=t,t.child=e}function su(t,e){return t=Gn(22,t,null,e),t.lanes=0,t}function ou(t,e,i){return Ar(e,t.child,null,i),t=Yf(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function Jx(t,e,i,r,l,c,m,E){if(i)return e.flags&256?(Ba(e),e.flags&=-257,ou(t,e,E)):e.memoizedState!==null?(Fa(),e.child=t.child,e.flags|=128,null):(Fa(),c=l.fallback,m=e.mode,l=su({mode:"visible",children:l.children},m),c=_r(c,m,E,null),c.flags|=2,l.return=e,c.return=e,l.sibling=c,e.child=l,Ar(e,t.child,null,E),l=e.child,l.memoizedState=kf(E),l.childLanes=qf(t,r,E),e.memoizedState=Xf,Io(null,l));if(Ba(e),kd(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var L=r.dgst;return r=L,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,bo({value:l,source:null,stack:null})),ou(t,e,E)}if(on||xr(t,e,E,!1),r=(E&t.childLanes)!==0,on||r){if(Ia.current!==null)return ou(t,e,E);if(r=Ge,r!==null&&(l=W(r,E),l!==0&&l!==m.retryLane))throw m.retryLane=l,gr(t,l),qn(r,t,l),Gf;return Xd(c)||bu(),ou(t,e,E)}return Xd(c)?(e.flags|=192,e.child=t.child,null):(t=m.treeContext,ke=hi(c.nextSibling),vn=e,de=!0,Da=null,fi=!1,t!==null&&Um(e,t),e=Yf(e,l.children),e.flags|=134221824,e)}function Kg(t,e,i){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),Fl(t.return,e,i)}function Qg(t){for(var e=null;t!==null;){var i=t.alternate;i!==null&&jl(i)===null&&(e=t),t=t.sibling}return e}function lu(t,e,i,r,l,c){var m=t.memoizedState;m===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(m.isBackwards=e,m.rendering=null,m.renderingStartTime=0,m.last=r,m.tail=i,m.tailMode=l,m.treeForkCount=c)}function Wf(t){var e=t.child;for(t.child=null;e!==null;){var i=e.sibling;e.sibling=t.child,t.child=e,e=i}}function jf(t,e,i){var r=e.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var m=An.current;if(e.flags&128)return Lo(e,m),null;var E=(m&2)!==0;if(E?(m=m&1|2,e.flags|=128):m&=1,Lo(e,m),l==="backwards"&&t!==null?(Wf(t),dn(t,e,r,i),Wf(t)):dn(t,e,r,i),r=de?To:0,!E&&t!==null&&(t.flags&128)!==0)t:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Kg(t,i,e);else if(t.tag===19)Kg(t,i,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break t;for(;t.sibling===null;){if(t.return===null||t.return===e)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=Qg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null,Wf(e)),lu(e,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=e.child,e.child=null;l!==null;){if(t=l.alternate,t!==null&&jl(t)===null){e.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}lu(e,!0,i,null,c,r);break;case"together":lu(e,!1,null,null,void 0,r);break;case"independent":e.memoizedState=null;break;default:i=Qg(e.child),i===null?(l=e.child,e.child=null):(l=i.sibling,i.sibling=null),lu(e,!1,l,i,c,r)}return e.child}function Jg(t,e,i){var r=e.pendingProps;return Na(e,e.type,r.value),dn(t,e,r.children,i),e.child}function sa(t,e,i){if(t!==null&&(e.dependencies=t.dependencies),Xa|=e.lanes,(i&e.childLanes)===0)if(t!==null){if(xr(t,e,i,!1),(i&e.childLanes)===0)return null}else return null;if(t!==null&&e.child!==t.child)throw Error(s(153));if(e.child!==null){for(t=e.child,i=ta(t,t.pendingProps),e.child=i,i.return=e;t.sibling!==null;)t=t.sibling,i=i.sibling=ta(t,t.pendingProps),i.return=e;i.sibling=null}return e.child}function Zf(t,e){return(t.lanes&e)!==0?!0:(t=t.dependencies,!!(t!==null&&Hl(t)))}function $x(t,e,i){switch(e.tag){case 3:tt(e,e.stateNode.containerInfo),Na(e,rn,t.memoizedState.cache),vr();break;case 27:case 5:vt(e);break;case 4:tt(e,e.stateNode.containerInfo);break;case 10:Na(e,e.type,e.memoizedProps.value);break;case 31:if(e.memoizedState!==null)return e.flags|=128,xf(e),null;break;case 13:var r=e.memoizedState;if(r!==null){if(r.dehydrated!==null)return Ba(e),e.flags|=128,null;r=xr(t,e,i,!1);var l=e.child.childLanes;return r||(i&l)!==0?Zg(t,e,i):(Ba(e),t=sa(t,e,i),t!==null?t.sibling:null)}Ba(e);break;case 19:if(e.flags&128)return jf(t,e,i);if(l=(t.flags&128)!==0,r=(i&e.childLanes)!==0,r||(xr(t,e,i,!1),r=(i&e.childLanes)!==0),l){if(r)return jf(t,e,i);e.flags|=128}if(l=e.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Lo(e,An.current),r)break;return null;case 22:return e.lanes=0,Xg(t,e,i,e.pendingProps);case 24:Na(e,rn,t.memoizedState.cache)}return sa(t,e,i)}function $g(t,e,i){if(t!==null)if(t.memoizedProps!==e.pendingProps)on=!0;else{if(!Zf(t,i)&&(e.flags&128)===0)return on=!1,$x(t,e,i);on=(t.flags&131072)!==0}else on=!1,de&&(e.flags&1048576)!==0&&Dm(e,To,e.index);switch(e.lanes=0,e.tag){case 16:t:{var r=e.pendingProps;if(t=Tr(e.elementType),e.type=t,typeof t=="function")ef(t)?(r=Cr(t,r),e.tag=1,e=Wg(null,e,t,r,i)):(e.tag=0,e=Vf(null,e,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===Y){e.tag=11,e=Hg(null,e,t,r,i);break t}else if(l===St){e.tag=14,e=Gg(null,e,t,r,i);break t}else if(l===dt){e.tag=10,e.type=t,e=Jg(null,e,i);break t}}throw e=Vt(t)||t,Error(s(306,e,""))}}return e;case 0:return Vf(t,e,e.type,e.pendingProps,i);case 1:return r=e.type,l=Cr(r,e.pendingProps),Wg(t,e,r,l,i);case 3:t:{if(tt(e,e.stateNode.containerInfo),t===null)throw Error(s(387));r=e.pendingProps;var c=e.memoizedState;l=c.element,mf(t,e),No(e,r,null,i);var m=e.memoizedState;if(r=m.cache,Na(e,rn,r),r!==c.cache&&uf(e,[rn],i,!0),Uo(),r=m.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:m.cache},e.updateQueue.baseState=c,e.memoizedState=c,e.flags&256){e=jg(t,e,r,i);break t}else if(r!==l){l=li(Error(s(424)),e),bo(l),e=jg(t,e,r,i);break t}else{switch(t=e.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(ke=hi(t.firstChild),vn=e,de=!0,Da=null,fi=!0,i=Xm(e,null,r,i),e.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(vr(),r===l){e=sa(t,e,i);break t}dn(t,e,r,i)}e=e.child}return e;case 26:return hs(t,e),t===null?(i=Tv(e.type,null,e.pendingProps,null))?e.memoizedState=i:de||(e.stateNode=iv(e.type,e.pendingProps,N.current,e)):e.memoizedState=Tv(e.type,t.memoizedProps,e.pendingProps,t.memoizedState),null;case 27:return vt(e),t===null&&de&&(r=e.stateNode=xv(e.type,e.pendingProps,N.current),vn=e,fi=!0,l=ke,Wa(e.type)?(qd=l,ke=hi(r.firstChild)):ke=l),dn(t,e,e.pendingProps.children,i),hs(t,e),t===null&&(e.flags|=4194304),e.child;case 5:return t===null&&de&&((l=r=ke)&&(r=Wy(r,e.type,e.pendingProps,fi),r!==null?(e.stateNode=r,vn=e,ke=hi(r.firstChild),fi=!1,l=!0):l=!1),l||Ua(e)),vt(e),l=e.type,c=e.pendingProps,m=t!==null?t.memoizedProps:null,r=c.children,Pd(l,c)?r=null:m!==null&&Pd(l,m)&&(e.flags|=32),e.memoizedState!==null&&(l=Ef(t,e,Vx,null,null,i),Us._currentValue=l),hs(t,e),dn(t,e,r,i),e.child;case 6:return t===null&&de&&((t=i=ke)&&(i=jy(i,e.pendingProps,fi),i!==null?(e.stateNode=i,vn=e,ke=null,t=!0):t=!1),t||Ua(e)),null;case 13:return Zg(t,e,i);case 4:return tt(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=Ar(e,null,r,i):dn(t,e,r,i),e.child;case 11:return Hg(t,e,e.type,e.pendingProps,i);case 7:return r=e.pendingProps,hs(t,e),dn(t,e,r,i),e.child;case 8:return dn(t,e,e.pendingProps.children,i),e.child;case 12:return dn(t,e,e.pendingProps.children,i),e.child;case 10:return Jg(t,e,i);case 9:return l=e.type._context,r=e.pendingProps.children,yr(e),l=Tn(l),r=r(l),e.flags|=1,dn(t,e,r,i),e.child;case 14:return Gg(t,e,e.type,e.pendingProps,i);case 15:return Vg(t,e,e.type,e.pendingProps,i);case 19:return jf(t,e,i);case 31:return Qx(t,e,i);case 22:return Xg(t,e,i,e.pendingProps);case 24:return yr(e),r=Tn(rn),t===null?(l=df(),l===null&&(l=Ge,c=cf(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),e.memoizedState={parent:r,cache:l},pf(e),Na(e,rn,l)):((t.lanes&i)!==0&&(mf(t,e),No(e,null,null,i),Uo()),l=t.memoizedState,c=e.memoizedState,l.parent!==r?(l={parent:r,cache:r},e.memoizedState=l,e.lanes===0&&(e.memoizedState=e.updateQueue.baseState=l),Na(e,rn,r)):(r=c.cache,Na(e,rn,r),r!==l.cache&&uf(e,[rn],i,!0))),dn(t,e,e.pendingProps.children,i),e.child;case 30:return e.stateNode===null&&(e.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=e.pendingProps,r.name!=null&&r.name!=="auto"?e.flags|=t===null?18882560:18874368:de&&Il(e),t!==null&&t.memoizedProps.name!==r.name?e.flags|=4194816:hs(t,e),dn(t,e,r.children,i),e.child;case 29:throw e.pendingProps}throw Error(s(156,e.tag))}function oa(t){t.flags|=4}function Kf(t,e,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?Cv(e,r):Cv(e,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(O_())t.flags|=8192;else throw br=kl,hf}else t.flags&=-16777217}function t_(t,e){if(e.type!=="stylesheet"||(e.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!wv(e))if(O_())t.flags|=8192;else throw br=kl,hf}function uu(t,e){e!==null&&(t.flags|=4),t.flags&16384&&(e=t.tag!==22?xl():536870912,t.lanes|=e,vs|=e)}function Bo(t,e){if(!de)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(e=t.tail,i=null;e!==null;)e.alternate!==null&&(i=e),e=e.sibling;i===null?t.tail=null:i.sibling=null}}function qe(t){var e=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(e)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,e}function ty(t,e,i){var r=e.pendingProps;switch(rf(e),e.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return qe(e),null;case 1:return qe(e),null;case 3:return i=e.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),e.memoizedState.cache!==r&&(e.flags|=2048),ia(rn),mt(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(ss(e)?oa(e):t===null||t.memoizedState.isDehydrated&&(e.flags&256)===0||(e.flags|=1024,of())),qe(e),null;case 26:var l=e.type,c=e.memoizedState;return t===null?(oa(e),c!==null?(qe(e),t_(e,c)):(qe(e),Kf(e,l,null,r,i))):c?c!==t.memoizedState?(oa(e),qe(e),t_(e,c)):(qe(e),e.flags&=-16777217):(t=t.memoizedProps,t!==r&&oa(e),qe(e),Kf(e,l,t,r,i)),null;case 27:if(ht(e),i=N.current,l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&oa(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return qe(e),e.subtreeFlags&=-33554433,null}t=ve.current,ss(e)?Nm(e):(t=xv(l,r,i),e.stateNode=t,oa(e))}return qe(e),e.subtreeFlags&=-33554433,null;case 5:if(ht(e),l=e.type,t!==null&&e.stateNode!=null)t.memoizedProps!==r&&oa(e);else{if(!r){if(e.stateNode===null)throw Error(s(166));return qe(e),e.subtreeFlags&=-33554433,null}if(c=ve.current,ss(e))Nm(e);else{var m=Zo(N.current);switch(c){case 1:c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=m.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=m.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=m.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?m.createElement("select",{is:r.is}):m.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?m.createElement(l,{is:r.is}):m.createElement(l)}}c[Et]=e,c[Dt]=r;t:for(m=e.child;m!==null;){if(m.tag===5||m.tag===6)c.appendChild(m.stateNode);else if(m.tag!==4&&m.tag!==27&&m.child!==null){m.child.return=m,m=m.child;continue}if(m===e)break t;for(;m.sibling===null;){if(m.return===null||m.return===e)break t;m=m.return}m.sibling.return=m.return,m=m.sibling}e.stateNode=c;t:switch(Cn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&oa(e)}}return qe(e),e.subtreeFlags&=-33554433,Kf(e,e.type,t===null?null:t.memoizedProps,e.pendingProps,i),null;case 6:if(t&&e.stateNode!=null)t.memoizedProps!==r&&oa(e);else{if(typeof r!="string"&&e.stateNode===null)throw Error(s(166));if(t=N.current,ss(e)){if(t=e.stateNode,i=e.memoizedProps,r=null,l=vn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Et]=e,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||$_(t.nodeValue,i)),t||Ua(e,!0)}else t=Zo(t).createTextNode(r),t[Et]=e,e.stateNode=t}return qe(e),null;case 31:if(i=e.memoizedState,t===null||t.memoizedState!==null){if(r=ss(e),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=e.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Et]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;qe(e),t=!1}else i=of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return e.flags&256?(Jn(e),e):(Jn(e),null);if((e.flags&128)!==0)throw Error(s(558))}return qe(e),null;case 13:if(r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=ss(e),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=e.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Et]=e}else vr(),(e.flags&128)===0&&(e.memoizedState=null),e.flags|=4;qe(e),l=!1}else l=of(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return e.flags&256?(Jn(e),e):(Jn(e),null)}return Jn(e),(e.flags&128)!==0?(e.lanes=i,e):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=e.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(e.child.flags|=8192),uu(e,e.updateQueue),qe(e),null);case 4:return mt(),t===null&&Ud(e.stateNode.containerInfo),e.flags|=67108864,qe(e),null;case 10:return ia(e.type),qe(e),null;case 19:if(yf(e),r=e.memoizedState,r===null)return qe(e),null;if(l=(e.flags&128)!==0,c=r.rendering,c===null)if(l)Bo(r,!1);else{if($e!==0||t!==null&&(t.flags&128)!==0)for(t=e.child;t!==null;){if(c=jl(t),c!==null){for(e.flags|=128,Bo(r,!1),t=c.updateQueue,e.updateQueue=t,uu(e,t),e.subtreeFlags=0,t=i,i=e.child;i!==null;)Rm(i,t),i=i.sibling;return Lo(e,An.current&1|2),de&&ea(e,r.treeForkCount),e.child}t=t.sibling}r.tail!==null&&H()>yu&&(e.flags|=128,l=!0,Bo(r,!1),e.lanes=4194304)}else{if(!l)if(t=jl(c),t!==null){if(e.flags|=128,l=!0,t=t.updateQueue,e.updateQueue=t,uu(e,t),Bo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!de)return qe(e),null}else 2*H()-r.renderingStartTime>yu&&i!==536870912&&(e.flags|=128,l=!0,Bo(r,!1),e.lanes=4194304);r.isBackwards?(c.sibling=e.child,e.child=c):(t=r.last,t!==null?t.sibling=c:e.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=H(),t.sibling=null,c=An.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||de?Lo(e,c):(i=c,Rt(bn,e),Rt(An,i),Nn===null&&(Nn=e)),de&&ea(e,r.treeForkCount),t}return qe(e),null;case 22:case 23:return Jn(e),Sf(),r=e.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(e.flags|=8192):r&&(e.flags|=8192),r?(i&536870912)!==0&&(e.flags&128)===0&&(qe(e),e.subtreeFlags&6&&(e.flags|=8192)):qe(e),i=e.updateQueue,i!==null&&uu(e,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),r!==i&&(e.flags|=2048),t!==null&&Kt(Er),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),e.memoizedState.cache!==i&&(e.flags|=2048),ia(rn),qe(e),null;case 25:return null;case 30:return e.flags|=33554432,qe(e),null}throw Error(s(156,e.tag))}function ey(t,e){switch(rf(e),e.tag){case 1:return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ia(rn),mt(),t=e.flags,(t&65536)!==0&&(t&128)===0?(e.flags=t&-65537|128,e):null;case 26:case 27:case 5:return ht(e),null;case 31:if(e.memoizedState!==null){if(Jn(e),e.alternate===null)throw Error(s(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 13:if(Jn(e),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(s(340));vr()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return yf(e),t=e.flags,t&65536?(e.flags=t&-65537|128,t=e.memoizedState,t!==null&&(t.rendering=null,t.tail=null),e.flags|=4,e):null;case 4:return mt(),null;case 10:return ia(e.type),null;case 22:case 23:return Jn(e),Sf(),t!==null&&Kt(Er),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 24:return ia(rn),null;case 25:return null;default:return null}}function e_(t,e){switch(rf(e),e.tag){case 3:ia(rn),mt();break;case 26:case 27:case 5:ht(e);break;case 4:mt();break;case 31:e.memoizedState!==null&&Jn(e);break;case 13:Jn(e);break;case 19:yf(e);break;case 10:ia(e.type);break;case 22:case 23:Jn(e),Sf(),t!==null&&Kt(Er);break;case 24:ia(rn)}}function Fo(t,e){try{var i=e.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,m=i.inst;r=c(),m.destroy=r}i=i.next}while(i!==l)}}catch(E){Le(e,e.return,E)}}function Ha(t,e,i){try{var r=e.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var m=r.inst,E=m.destroy;if(E!==void 0){m.destroy=void 0,l=e;var L=i,q=E;try{q()}catch(et){Le(l,L,et)}}}r=r.next}while(r!==c)}}catch(et){Le(e,e.return,et)}}function n_(t){var e=t.updateQueue;if(e!==null){var i=t.stateNode;try{qm(e,i)}catch(r){Le(t,t.return,r)}}}function i_(t,e,i){i.props=Cr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Le(t,e,r)}}function Oi(t,e){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=Ji(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=cv(c)),r=l.ref;break;case 7:if(t.stateNode===null){var m=new ii(t);g(t.child,!1,qy,m,void 0,void 0),t.stateNode=m}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(E){Le(t,e,E)}}function Rn(t,e){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Le(t,e,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Le(t,e,l)}else i.current=null}function cu(t,e){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&e!==null)for(var i=0;i<e.length;i++)gv(t.stateNode,e[i])}function a_(t){for(var e=t.return;e!==null&&(Jf(e)&&gv(t.stateNode,e.stateNode),!Qf(e));)e=e.return}function Ho(t){for(var e=t.return;e!==null&&(Jf(e)&&Yy(t.stateNode,e.stateNode),!Qf(e));)e=e.return}function Qf(t){return t.tag===5||t.tag===3||t.tag===27}function Jf(t){return t&&t.tag===7&&t.stateNode!==null}function $f(t){var e=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(e){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Le(t,t.return,l)}}function td(t,e,i){try{var r=t.stateNode;Ry(r,t.type,i,e),r[Dt]=e}catch(l){Le(t,t.return,l)}}function r_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&Wa(t.type)||t.tag===4}function ed(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||r_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&Wa(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function nd(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,e):(e=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,e.appendChild(l),i=i._reactRootContainer,i!=null||e.onclick!==null||(e.onclick=Ui)),cu(t,r),Ce=!0;else if(l!==4&&(l===27&&(cu(t,r),r=null,Wa(t.type)&&(i=t.stateNode,e=null)),t=t.child,t!==null))for(nd(t,e,i,r),t=t.sibling;t!==null;)nd(t,e,i,r),t=t.sibling}function fu(t,e,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,e?i.insertBefore(l,e):i.appendChild(l),cu(t,r),Ce=!0;else if(l!==4&&(l===27&&(cu(t,r),r=null,Wa(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(fu(t,e,i,r),t=t.sibling;t!==null;)fu(t,e,i,r),t=t.sibling}function s_(t){var e=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=e.attributes;l.length;)e.removeAttributeNode(l[0]);Cn(e,r,i),e[Et]=t,e[Dt]=i}catch(c){Le(t,t.return,c)}}var du=!1,$n=null;function o_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(du=!0)}var zi=null;function l_(){var t=zi;return zi=null,t}var Vn=0;function ps(t,e,i,r,l){return Vn=0,u_(t.child,e,i,r,l)}function u_(t,e,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var m=t.stateNode;if(r!==null){var E=Fd(m);r.push(E),E.view&&(c=!0)}else c||Fd(m).view&&(c=!0);du=!0,lv(m,Vn===0?e:e+"_"+Vn,i),Vn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||u_(t.child,e,i,r,l)&&(c=!0));t=t.sibling}return c}function Pi(t,e){for(;t!==null;)t.tag===5?uv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&e||Pi(t.child,e)),t=t.sibling}function hu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(hu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var e=t.memoizedProps;if(e.name==null||e.name==="auto")throw Error(s(544));var i=e.name;e=$i(e.default,e.share),e!=="none"&&(ps(t,i,e,null,!1)||Pi(t.child,!1))}t=t.sibling}}function id(t,e){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=Ji(r,i),c=$i(r.default,i.paired?r.share:r.enter);c!=="none"?ps(t,l,c,null,!1)?(hu(t),i.paired||e||Ms(t,r.onEnter)):Pi(t.child,!1):hu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)id(t,e),t=t.sibling;else hu(t)}function ad(t){if($n!==null&&$n.size!==0){var e=$n;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=e.get(r);if(l!==void 0){var c=$i(i.default,i.share);if(c!=="none"&&(ps(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Ms(t,i.onShare)):Pi(t.child,!1)),e.delete(r),e.size===0)break}}}ad(t)}t=t.sibling}}}function rd(t){if(t.tag===30){var e=t.memoizedProps,i=Ji(e,t.stateNode),r=$n!==null?$n.get(i):void 0,l=$i(e.default,r!==void 0?e.share:e.exit);l!=="none"&&(ps(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,$n.delete(i),Ms(t,e.onShare)):Ms(t,e.onExit):Pi(t.child,!1)),$n!==null&&ad(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)rd(t),t=t.sibling;else $n!==null&&ad(t)}function c_(t){for(t=t.child;t!==null;){if(t.tag===30){var e=t.memoizedProps,i=Ji(e,t.stateNode);e=$i(e.default,e.update),t.flags&=-5,e!=="none"&&ps(t,i,e,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&c_(t);t=t.sibling}}function sd(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var e=t.stateNode;e.paired!==null&&(e.paired=null,Pi(t.child,!1))}sd(t)}t=t.sibling}}function pu(t){if(t.tag===30)t.stateNode.paired=null,Pi(t.child,!1),sd(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)pu(t),t=t.sibling;else sd(t)}function f_(t){for(t=t.child;t!==null;)t.tag===30?Pi(t.child,!1):(t.subtreeFlags&33554432)!==0&&f_(t),t=t.sibling}function od(t,e,i,r,l,c,m){for(var E=!1;e!==null;){if(e.tag===5){var L=e.stateNode;if(c!==null&&Vn<c.length){var q=c[Vn],et=Fd(L);(q.view||et.view)&&(E=!0);var ft;if(ft=(t.flags&4)===0)if(et.clip)ft=!0;else{ft=q.rect;var V=et.rect;ft=ft.y!==V.y||ft.x!==V.x||ft.height!==V.height||ft.width!==V.width}ft&&(t.flags|=4),et.abs?et=!q.abs:(q=q.rect,et=et.rect,et=q.height!==et.height||q.width!==et.width),et&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&lv(L,Vn===0?i:i+"_"+Vn,l),E&&(t.flags&4)!==0||(zi===null&&(zi=[]),zi.push(L,Vn===0?r:r+"_"+Vn,e.memoizedProps)),Vn++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&m?t.flags|=e.flags&32:od(t,e.child,i,r,l,c,m)&&(E=!0));e=e.sibling}return E}function d_(t,e){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=Ji(i,r),c=$i(i.default,i.update),m;m=t.memoizedState,t.memoizedState=null,r=t;var E=t.child;Vn=0,l=od(r,E,l,l,c,m,!1),(t.flags&4)!==0&&l&&Ms(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&d_(t);t=t.sibling}}var Sn=!1,Ue=!1,Ii=!1,ld=!1,h_=typeof WeakSet=="function"?WeakSet:Set,xn=null,Bi=!1,Go=!1,mu=!1,ud=!1;function ny(t,e,i){if(t=t.containerInfo,Od=Ns,t=_m(t),jc(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var E=0,L=-1,q=-1,et=0,ft=0,V=t,$=null;e:for(;;){for(var Ct;V!==r||c!==0&&V.nodeType!==3||(L=E+c),V!==m||l!==0&&V.nodeType!==3||(q=E+l),V.nodeType===3&&(E+=V.nodeValue.length),(Ct=V.firstChild)!==null;)$=V,V=Ct;for(;;){if(V===t)break e;if($===r&&++et===c&&(L=E),$===m&&++ft===l&&(q=E),(Ct=V.nextSibling)!==null)break;V=$,$=V.parentNode}V=Ct}r=L===-1||q===-1?null:{start:L,end:q}}else r=null}r=r||{start:0,end:0}}else r=null;for(zd={focusedElem:t,selectionRange:r},Ns=!1,i=(i&335544064)===i,xn=e,e=i?9270:1024;xn!==null;){if(t=xn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&rd(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&o_(t),gu(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&rd(r),gu(i);continue}else if(r!==null&&r.memoizedState!==null){i&&o_(t),gu(i);continue}}r=t.child,(t.subtreeFlags&e)!==0&&r!==null?(r.return=t,xn=r):(i&&c_(t),gu(i))}}$n=null}function gu(t){for(;xn!==null;){var e=xn,i=t,r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=e.stateNode;try{var m=Cr(e.type,l);i=c.getSnapshotBeforeUpdate(m,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(E){Le(e,e.return,E)}}break;case 3:if((l&1024)!==0){if(r=e.stateNode.containerInfo,i=r.nodeType,i===9)Vd(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Vd(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=Ji(r.memoizedProps,r.stateNode),l=e.memoizedProps,l=$i(l.default,l.update),l!=="none"&&ps(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=e.sibling,r!==null){r.return=e.return,xn=r;break}xn=e.return}}function p_(t,e,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:Fi(t,i),r&4&&Fo(5,i);break;case 1:if(Fi(t,i),r&4)if(t=i.stateNode,e===null)try{t.componentDidMount()}catch(m){Le(i,i.return,m)}else{var l=Cr(i.type,e.memoizedProps);e=e.memoizedState;try{t.componentDidUpdate(l,e,t.__reactInternalSnapshotBeforeUpdate)}catch(m){Le(i,i.return,m)}}r&64&&n_(i),r&512&&Oi(i,i.return);break;case 3:if(Fi(t,i),r&64&&(t=i.updateQueue,t!==null)){if(e=null,i.child!==null)switch(i.child.tag){case 27:case 5:e=i.child.stateNode;break;case 1:e=i.child.stateNode}try{qm(t,e)}catch(m){Le(i,i.return,m)}}break;case 27:e===null&&r&4&&s_(i);case 26:case 5:Fi(t,i),e===null&&r&4&&$f(i),r&512&&Oi(i,i.return);break;case 12:Fi(t,i);break;case 31:Fi(t,i),r&4&&v_(t,i);break;case 13:Fi(t,i),r&4&&S_(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=py.bind(null,i),Zy(t,i))));break;case 22:if(r=i.memoizedState!==null||Sn,!r){var c=e!==null&&e.memoizedState!==null||Ue;e=Sn,l=Ue,Sn=r,(Ue=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),yi(t,i,r)):Fi(t,i),Sn=e,Ue=l}break;case 30:Fi(t,i),r&512&&Oi(i,i.return);break;case 7:r&512&&Oi(i,i.return);default:Fi(t,i)}}function cd(t,e){for(t=t.child;t!==null;)m_(t,e),t=t.sibling}function m_(t,e){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(e){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,m=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=m==null||typeof m=="boolean"?"":(""+m).trim()}}catch(L){Le(t,t.return,L)}fd(t,e);break;case 6:try{t.stateNode.nodeValue=e?"":t.memoizedProps,Ce=!0}catch(L){Le(t,t.return,L)}break;case 18:try{var E=t.stateNode;e?ov(E,!0):ov(t.stateNode,!1)}catch(L){Le(t,t.return,L)}break;case 22:case 23:t.memoizedState===null&&cd(t,e);break;default:cd(t,e)}}function fd(t,e){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=e;switch(i.tag){case 4:m_(i,r);break t;case 22:i.memoizedState===null&&fd(i,r);break t;default:fd(i,r)}}t=t.sibling}}function g_(t){var e=t.alternate;e!==null&&(t.alternate=null,g_(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&me(e)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var Ke=null,Xn=!1;function Si(t,e,i){for(i=i.child;i!==null;)__(t,e,i),i=i.sibling}function __(t,e,i){if(Ye&&typeof Ye.onCommitFiberUnmount=="function")try{Ye.onCommitFiberUnmount(Te,i)}catch{}switch(i.tag){case 26:Ue||Rn(i,e),Si(t,e,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Ue&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ue||Rn(i,e),Ho(i);var r=Ke,l=Xn;Wa(i.type)&&(Ke=i.stateNode,Xn=!1),Si(t,e,i),yv(i.stateNode,i.type,i.memoizedProps),Ke=r,Xn=l;break;case 5:Ue||Rn(i,e),Ho(i);case 6:if(i.tag===6&&Ho(i),r=Ke,l=Xn,Ke=null,Si(t,e,i),Ke=r,Xn=l,Ke!==null)if(Xn)try{(Ke.nodeType===9?Ke.body:Ke.nodeName==="HTML"?Ke.ownerDocument.body:Ke).removeChild(i.stateNode),Ce=!0}catch(c){Le(i,e,c)}else try{Ke.removeChild(i.stateNode),Ce=!0}catch(c){Le(i,e,c)}break;case 18:Ke!==null&&(Xn?(t=Ke,sv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),Ls(t)):sv(Ke,i.stateNode));break;case 4:r=Ke,l=Xn,Ke=i.stateNode.containerInfo,Xn=!0,Si(t,e,i),Ke=r,Xn=l;break;case 0:case 11:case 14:case 15:Ha(2,i,e),Ue||Ha(4,i,e),Si(t,e,i);break;case 1:Ue||(Rn(i,e),r=i.stateNode,typeof r.componentWillUnmount=="function"&&i_(i,e,r)),Si(t,e,i);break;case 21:Si(t,e,i);break;case 22:Ue=(r=Ue)||i.memoizedState!==null,Si(t,e,i),Ue=r;break;case 30:Rn(i,e),Si(t,e,i);break;case 7:Ue||Rn(i,e),Si(t,e,i);break;default:Si(t,e,i)}}function v_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ls(t)}catch(i){Le(e,e.return,i)}}}function S_(t,e){if(e.memoizedState===null&&(t=e.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ls(t)}catch(i){Le(e,e.return,i)}}function iy(t){switch(t.tag){case 31:case 13:case 19:var e=t.stateNode;return e===null&&(e=t.stateNode=new h_),e;case 22:return t=t.stateNode,e=t._retryCache,e===null&&(e=t._retryCache=new h_),e;default:throw Error(s(435,t.tag))}}function _u(t,e){var i=iy(t);e.forEach(function(r){if(!i.has(r)){i.add(r);var l=my.bind(null,t,r);r.then(l,l)}})}function In(t,e,i){var r=e.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],m=t,E=e,L=E;t:for(;L!==null;){switch(L.tag){case 27:if(Wa(L.type)){Ke=L.stateNode,Xn=!1;break t}break;case 5:Ke=L.stateNode,Xn=!1;break t;case 3:case 4:Ke=L.stateNode.containerInfo,Xn=!0;break t}L=L.return}if(Ke===null)throw Error(s(160));__(m,E,c),Ke=null,Xn=!1,m=c.alternate,m!==null&&(m.return=null),c.return=null}if(e.subtreeFlags&13886)for(e=e.child;e!==null;)x_(e,t,i),e=e.sibling}var xi=null;function x_(t,e,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var m=r[c];m.ref.impl=m.nextImpl}In(e,t,i),Bn(t),l&4&&(Ha(3,t,t.return),Fo(3,t),Ha(5,t,t.return));break;case 1:In(e,t,i),Bn(t),l&512&&(Ue||r===null||Rn(r,r.return)),l&64&&Sn&&(t=t.updateQueue,t!==null&&(e=t.callbacks,e!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?e:i.concat(e))));break;case 26:if(c=xi,In(e,t,i),Bn(t),l&512&&(Ue||r===null||Rn(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Sn)t.stateNode=iv(t.type,t.memoizedProps,e.containerInfo,t);else{t:{e=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(e){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Xe]||r[Et]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(e),l.head.insertBefore(r,l.querySelector("head > title"))),Cn(r,e,i),r[Et]=t,We(r),e=r;break t;case"link":if(c=Rv("link","href",l).get(e+(i.href||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(m,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;case"meta":if(c=Rv("meta","content",l).get(e+(i.content||""))){for(m=0;m<c.length;m++)if(r=c[m],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(m,1);break e}}r=l.createElement(e),Cn(r,e,i),l.head.appendChild(r);break;default:throw Error(s(468,e))}r[Et]=t,We(r),e=r}t.stateNode=e}else Sn||Zd(c,t.type,t.stateNode);else t.stateNode=Av(c,i,t.memoizedProps);else l!==i?(l===null?(e=r.stateNode,e===null||Ue||e.parentNode.removeChild(e)):l.count--,i===null?Sn||Zd(c,t.type,t.stateNode):Av(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&td(t,t.memoizedProps,r.memoizedProps);break;case 27:In(e,t,i),Bn(t),l&512&&(Ue||r===null||Rn(r,r.return)),r!==null&&l&4&&td(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=Ii,Ii=!1,In(e,t,i),Ii=c,Bn(t),l&512&&(Ue||r===null||Rn(r,r.return)),t.flags&32){e=t.stateNode;try{Kr(e,""),Ce=!0}catch(et){Le(t,t.return,et)}}l&4&&t.stateNode!=null&&(e=t.memoizedProps,td(t,e,r!==null?r.memoizedProps:e)),l&1024&&(ld=!0);break;case 6:if(In(e,t,i),Bn(t),l&4){if(t.stateNode===null)throw Error(s(162));e=t.memoizedProps,i=t.stateNode;try{i.nodeValue=e,Ce=!0}catch(et){Le(t,t.return,et)}}break;case 3:if(Ce=!1,Nu=null,c=xi,xi=Ko(e.containerInfo),In(e,t,i),xi=c,Bn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{Ls(e.containerInfo)}catch(et){Le(t,t.return,et)}ld&&(ld=!1,y_(t)),Ce=!1;break;case 4:l=Ii,Ii=Sn,r=Gp(),c=xi,xi=Ko(t.stateNode.containerInfo),In(e,t,i),Bn(t),xi=c,Ce&&Go&&(mu=!0),Ce=r,Ii=l;break;case 12:In(e,t,i),Bn(t);break;case 31:In(e,t,i),Bn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_u(t,e)));break;case 13:In(e,t,i),Bn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(xu=H()),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_u(t,e)));break;case 22:c=t.memoizedState!==null,m=r!==null&&r.memoizedState!==null;var E=Sn,L=Ue,q=Ii;Sn=E||c,Ii=q||c,Ue=L||m,In(e,t,i),Ue=L,Ii=q,Sn=E,Bn(t),l&8192&&(e=t.stateNode,e._visibility=c?e._visibility&-2:e._visibility|1,!c||r===null||m||Sn||Ue||(e=m||Ue,i=Sn,r=Ue,Sn=c||Sn,Ue=e,Ga(t,2),Sn=i,Ue=r),!c&&Ii||cd(t,c)),l&4&&(e=t.updateQueue,e!==null&&(i=e.retryQueue,i!==null&&(e.retryQueue=null,_u(t,i))));break;case 19:In(e,t,i),Bn(t),l&4&&(e=t.updateQueue,e!==null&&(t.updateQueue=null,_u(t,e)));break;case 30:l&512&&(Ue||r===null||Rn(r,r.return)),l=Gp(),c=Go,m=(i&335544064)===i,E=t.memoizedProps,Go=m&&$i(E.default,E.update)!=="none",In(e,t,i),Bn(t),m&&r!==null&&Ce&&(t.flags|=4),Go=c,Ce=l;break;case 21:break;case 7:l&512&&(Ue||r===null||Rn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:In(e,t,i),Bn(t)}}function Bn(t){var e=t.flags;if(e&2){try{for(var i,r=t.return;r!==null;){if(r_(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Jf(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Qf(l))break;l=l.return}var m=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var E=i.stateNode,L=ed(t);fu(t,L,E,m);break;case 5:var q=i.stateNode;i.flags&32&&(Kr(q,""),i.flags&=-33);var et=ed(t);fu(t,et,q,m);break;case 3:case 4:var ft=i.stateNode.containerInfo,V=ed(t);nd(t,V,ft,m);break;default:throw Error(s(161))}}catch($){Le(t,t.return,$)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function y_(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var e=t;y_(e),e.tag===5&&e.flags&1024&&(e=e.stateNode,Ns=!0,e.reset(),Ns=!1),t=t.sibling}}function ms(t,e){if(e.subtreeFlags&9270)for(e=e.child;e!==null;)M_(e,t),e=e.sibling;else d_(e)}function M_(t,e){var i=t.alternate;if(i===null)id(t,!1);else switch(t.tag){case 3:if(ud=Bi=!1,l_(),ms(e,t),!Bi&&!mu){if(t=zi,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];uv(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=e.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),ud=!0}zi=null;break;case 5:ms(e,t);break;case 4:r=Bi,Bi=!1,ms(e,t),Bi&&(mu=!0),Bi=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?id(t,!1):ms(e,t));break;case 30:r=Bi,l=l_(),Bi=!1,ms(e,t),Bi&&(t.flags|=4);var c=t.memoizedProps,m=t.stateNode;e=Ji(c,m),m=Ji(i.memoizedProps,m);var E=$i(c.default,c.update);E==="none"?e=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Vn=0,e=od(t,i,e,m,E,c,!0),Vn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&e?(Ms(t,t.memoizedProps.onUpdate),zi=l):l!==null&&(l.push.apply(l,zi),zi=l),Bi=(t.flags&32)!==0?!0:r;break;default:ms(e,t)}}function Fi(t,e){if(e.subtreeFlags&8772)for(e=e.child;e!==null;)p_(t,e.alternate,e),e=e.sibling}function Ga(t,e){for(t=t.child;t!==null;){var i=t,r=e;switch(i.tag){case 0:case 11:case 14:case 15:Ha(4,i,i.return),Ga(i,r);break;case 1:Rn(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&i_(i,i.return,l),Ga(i,r);break;case 27:(r&2)!==0&&yv(i.stateNode,i.type,i.memoizedProps);case 5:Rn(i,i.return),i.tag!==5&&i.tag!==27||Ho(i),Ga(i,r);break;case 6:Ho(i);break;case 26:Rn(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Ue||l.parentNode.removeChild(l),Ga(i,r);break;case 22:i.memoizedState===null&&Ga(i,r);break;case 30:Rn(i,i.return),Ga(i,r);break;case 7:Rn(i,i.return);default:Ga(i,r)}t=t.sibling}}function yi(t,e,i){for(i=(e.subtreeFlags&8772)!==0?i:i&-2,e=e.child;e!==null;){var r=e.alternate,l=t,c=e,m=c.flags,E=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:yi(l,c,i),Fo(4,c);break;case 1:if(yi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(et){Le(r,r.return,et)}if(r=c,l=r.updateQueue,l!==null){var L=r.stateNode;try{var q=l.shared.hiddenCallbacks;if(q!==null)for(l.shared.hiddenCallbacks=null,l=0;l<q.length;l++)km(q[l],L)}catch(et){Le(r,r.return,et)}}E&&m&64&&n_(c),Oi(c,c.return);break;case 27:(i&2)!==0&&s_(c);case 5:c.tag!==5&&c.tag!==27||a_(c),yi(l,c,i),E&&r===null&&m&4&&$f(c),Oi(c,c.return);break;case 6:a_(c);break;case 26:L=c.stateNode,c.memoizedState!==null||L===null||Sn||Zd(Ko(L.ownerDocument),c.type,L),yi(l,c,i),E&&r===null&&m&4&&$f(c),Oi(c,c.return);break;case 12:yi(l,c,i);break;case 31:yi(l,c,i),E&&m&4&&v_(l,c);break;case 13:yi(l,c,i),E&&m&4&&S_(l,c);break;case 22:c.memoizedState===null&&yi(l,c,i),Oi(c,c.return);break;case 30:yi(l,c,i),Oi(c,c.return);break;case 7:Oi(c,c.return);default:yi(l,c,i)}e=e.sibling}}function dd(t,e){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Ao(i))}function hd(t,e){t=null,e.alternate!==null&&(t=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==t&&(e.refCount++,t!=null&&Ao(t))}function di(t,e,i,r){var l=(i&335544064)===i;if(e.subtreeFlags&(l?10262:10256))for(e=e.child;e!==null;)E_(t,e,i,r),e=e.sibling;else l&&f_(e)}function E_(t,e,i,r){var l=(i&335544064)===i;l&&e.alternate===null&&e.return!==null&&e.return.alternate!==null&&pu(e);var c=e.flags;switch(e.tag){case 0:case 11:case 15:di(t,e,i,r),c&2048&&Fo(9,e);break;case 1:di(t,e,i,r);break;case 3:di(t,e,i,r),l&&ud&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,e.alternate!==null&&(c=e.alternate.memoizedState.cache),e=e.memoizedState.cache,e!==c&&(e.refCount++,c!=null&&Ao(c)));break;case 12:if(c&2048){di(t,e,i,r),c=e.stateNode;try{var m=e.memoizedProps,E=m.id,L=m.onPostCommit;typeof L=="function"&&L(E,e.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(q){Le(e,e.return,q)}}else di(t,e,i,r);break;case 31:di(t,e,i,r);break;case 13:di(t,e,i,r);break;case 23:break;case 22:m=e.stateNode,E=e.alternate,e.memoizedState!==null?(l&&E!==null&&E.memoizedState===null&&pu(E),m._visibility&2?di(t,e,i,r):Vo(t,e)):(l&&E!==null&&E.memoizedState!==null&&pu(e),m._visibility&2?di(t,e,i,r):(m._visibility|=2,gs(t,e,i,r,(e.subtreeFlags&10256)!==0||!1))),c&2048&&dd(E,e);break;case 24:di(t,e,i,r),c&2048&&hd(e.alternate,e);break;case 30:l&&(c=e.alternate,c!==null&&(Pi(c.child,!0),Pi(e.child,!0))),di(t,e,i,r);break;default:di(t,e,i,r)}}function gs(t,e,i,r,l){for(l=l&&((e.subtreeFlags&10256)!==0||!1),e=e.child;e!==null;){var c=t,m=e,E=i,L=r,q=m.flags;switch(m.tag){case 0:case 11:case 15:gs(c,m,E,L,l),Fo(8,m);break;case 23:break;case 22:var et=m.stateNode;m.memoizedState!==null?et._visibility&2?gs(c,m,E,L,l):Vo(c,m):(et._visibility|=2,gs(c,m,E,L,l)),l&&q&2048&&dd(m.alternate,m);break;case 24:gs(c,m,E,L,l),l&&q&2048&&hd(m.alternate,m);break;default:gs(c,m,E,L,l)}e=e.sibling}}function Vo(t,e){if(e.subtreeFlags&10256)for(e=e.child;e!==null;){var i=t,r=e,l=r.flags;switch(r.tag){case 22:Vo(i,r),l&2048&&dd(r.alternate,r);break;case 24:Vo(i,r),l&2048&&hd(r.alternate,r);break;default:Vo(i,r)}e=e.sibling}}var wr=8192;function Dr(t,e,i){if(t.subtreeFlags&wr)for(t=t.child;t!==null;)T_(t,e,i),t=t.sibling}function T_(t,e,i){switch(t.tag){case 26:Dr(t,e,i),t.flags&wr&&(t.memoizedState!==null?uM(i,xi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(e&335544128)===e&&Uv(i,t)));break;case 5:Dr(t,e,i),t.flags&wr&&(t=t.stateNode,(e&335544128)===e&&Uv(i,t));break;case 3:case 4:var r=xi;xi=Ko(t.stateNode.containerInfo),Dr(t,e,i),xi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=wr,wr=16777216,Dr(t,e,i),wr=r):Dr(t,e,i));break;case 30:if((t.flags&wr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,$n===null&&($n=new Map),$n.set(r,l)}Dr(t,e,i);break;default:Dr(t,e,i)}}function b_(t){var e=t.alternate;if(e!==null&&(t=e.child,t!==null)){e.child=null;do e=t.sibling,t.sibling=null,t=e;while(t!==null)}}function Xo(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];xn=r,R_(r,t)}b_(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)A_(t),t=t.sibling}function A_(t){switch(t.tag){case 0:case 11:case 15:Xo(t),t.flags&2048&&Ha(9,t,t.return);break;case 3:Xo(t);break;case 12:Xo(t);break;case 22:var e=t.stateNode;t.memoizedState!==null&&e._visibility&2&&(t.return===null||t.return.tag!==13)?(e._visibility&=-3,vu(t)):Xo(t);break;default:Xo(t)}}function vu(t){var e=t.deletions;if((t.flags&16)!==0){if(e!==null)for(var i=0;i<e.length;i++){var r=e[i];xn=r,R_(r,t)}b_(t)}for(t=t.child;t!==null;){switch(e=t,e.tag){case 0:case 11:case 15:Ha(8,e,e.return),vu(e);break;case 22:i=e.stateNode,i._visibility&2&&(i._visibility&=-3,vu(e));break;default:vu(e)}t=t.sibling}}function R_(t,e){for(;xn!==null;){var i=xn;switch(i.tag){case 0:case 11:case 15:Ha(8,i,e);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ao(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,xn=r;else t:for(i=t;xn!==null;){r=xn;var l=r.sibling,c=r.return;if(g_(r),r===i){xn=null;break t}if(l!==null){l.return=c,xn=l;break t}xn=c}}}var ay={getCacheForType:function(t){var e=Tn(rn),i=e.data.get(t);return i===void 0&&(i=t(),e.data.set(t,i)),i},cacheSignal:function(){return Tn(rn).controller.signal}},ry=typeof WeakMap=="function"?WeakMap:Map,De=0,Ge=null,ge=null,xe=0,Ne=0,ti=null,Va=!1,_s=!1,pd=!1,la=0,$e=0,Xa=0,Ur=0,Su=0,ei=0,vs=0,ko=null,kn=null,md=!1,xu=0,C_=0,yu=1/0,Mu=null,ka=null,Qe=0,Mi=null,Nr=null,Hi=0,gd=0,_d=null,w_=null,Ss=null,xs=null,ys=null,qo=0,Eu=null;function ni(){return(De&2)!==0&&xe!==0?xe&-xe:At.T!==null?Rd():K()}function D_(){if(ei===0)if((xe&536870912)===0||de){var t=dr;dr<<=1,(dr&3932160)===0&&(dr=262144),ei=t}else ei=536870912;return t=bn.current,t!==null&&(t.flags|=32),ei}function Ms(t,e){if(e!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=cv(Ji(t.memoizedProps,i))),xs===null&&(xs=[]),xs.push(e.bind(null,r))}}function qn(t,e,i){(t===Ge&&(Ne===2||Ne===9)||t.cancelPendingCommit!==null)&&(Es(t,0),qa(t,xe,ei,!1)),hr(t,i),((De&2)===0||t!==Ge)&&(t===Ge&&((De&2)===0&&(Ur|=i),$e===4&&qa(t,xe,ei,!1)),Gi(t))}function U_(t,e,i){if((De&6)!==0)throw Error(s(327));var r=!i&&(e&127)===0&&(e&t.expiredLanes)===0||ba(t,e),l=r?ly(t,e):Sd(t,e,!0),c=r;do{if(l===0){_s&&!r&&qa(t,e,0,!1);break}else{if(i=t.current.alternate,c&&!sy(i)){l=Sd(t,e,!1),c=!1;continue}if(l===2){if(c=e,t.errorRecoveryDisabledLanes&c)var m=0;else m=t.pendingLanes&-536870913,m=m!==0?m:m&536870912?536870912:0;if(m!==0){e=m;t:{var E=t;l=ko;var L=E.current.memoizedState.isDehydrated;if(L&&(Es(E,m).flags|=256),m=Sd(E,m,!1),m!==2&&m!==6){if(pd&&!L){E.errorRecoveryDisabledLanes|=c,Ur|=c,l=4;break t}c=kn,kn=l,c!==null&&(kn===null?kn=c:kn.push.apply(kn,c))}l=m}if(c=!1,l!==2)continue}}if(l===1){Es(t,0),qa(t,e,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((e&4194048)!==e&&(e&62914560)!==e)break;case 6:qa(r,e,ei,!Va);break t;case 2:kn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((e&62914560)===e&&(l=xu+300-H(),10<l)){if(qa(r,e,ei,!Va),ji(r,0,!0)!==0)break t;Hi=e,r.timeoutHandle=Bd(N_.bind(null,r,i,kn,Mu,md,e,ei,Ur,vs,Va,c,"Throttled",-0,0),l);break t}N_(r,i,kn,Mu,md,e,ei,Ur,vs,Va,c,null,-0,0)}}break}while(!0);Gi(t)}function N_(t,e,i,r,l,c,m,E,L,q,et,ft,V,$){t.timeoutHandle=-1;var Ct=e.subtreeFlags,Xt=(c&335544064)===c;if(ft=null,(Xt||Ct&8192||(Ct&16785408)===16785408)&&(ft={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ui},$n=null,T_(e,c,ft),Xt&&(Ct=ft,Xt=t.containerInfo,Xt=(Xt.nodeType===9?Xt:Xt.ownerDocument).__reactViewTransition,Xt!=null&&(Ct.count++,Ct.waitingForViewTransition=!0,Ct=$o.bind(Ct),Xt.finished.then(Ct,Ct))),Ct=(c&62914560)===c?xu-H():(c&4194048)===c?C_-H():0,Ct=cM(ft,Ct),Ct!==null)){Hi=c,t.cancelPendingCommit=Ct(H_.bind(null,t,e,c,i,r,l,m,E,L,q,et,ft,null,V,$)),qa(t,c,m,!q);return}H_(t,e,c,i,r,l,m,E,L,q,et,ft)}function sy(t){for(var e=t;;){var i=e.tag;if((i===0||i===11||i===15)&&e.flags&16384&&(i=e.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!Qn(c(),l))return!1}catch{return!1}}if(i=e.child,e.subtreeFlags&16384&&i!==null)i.return=e,e=i;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function qa(t,e,i,r){e=ho(t,e),e&=~Su,e&=~Ur,t.suspendedLanes|=e,t.pingedLanes&=~e,r&&(t.warmLanes|=e),r=t.expirationTimes;for(var l=e;0<l;){var c=31-Dn(l),m=1<<c;r[c]=-1,l&=~m}i!==0&&yl(t,i,e)}function Tu(){return(De&6)===0?(Yo(0),!1):!0}function vd(){if(ge!==null){if(Ne===0)var t=ge.return;else t=ge,na=Sr=null,Af(t),us=null,wo=0,t=ge;for(;t!==null;)e_(t.alternate,t),t=t.return;ge=null}}function Es(t,e){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,Dy(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),Hi=0,vd(),Ge=t,ge=i=ta(t.current,null),xe=e,Ne=0,ti=null,Va=!1,_s=ba(t,e),pd=!1,vs=ei=Su=Ur=Xa=$e=0,kn=ko=null,md=!1,la=ho(t,e),Nl(),i}function L_(t,e){le=null,At.H=iu,e===ls||e===Xl?(e=Hm(),Ne=3):e===hf?(e=Hm(),Ne=4):Ne=e===Gf?8:e!==null&&typeof e=="object"&&typeof e.then=="function"?6:1,ti=e,ge===null&&($e=1,au(t,li(e,t.current)))}function O_(){var t=bn.current;return t===null?!0:(xe&4194048)===xe?Nn===null:(xe&62914560)===xe||(xe&536870912)!==0?t===Nn:!1}function z_(){var t=At.H;return At.H=iu,t===null?iu:t}function P_(){var t=At.A;return At.A=ay,t}function bu(){$e=4,Va||(xe&4194048)!==xe&&bn.current!==null||(_s=!0),(Xa&134217727)===0&&(Ur&134217727)===0||Ge===null||qa(Ge,xe,ei,!1)}function Sd(t,e,i){var r=De;De|=2;var l=z_(),c=P_();(Ge!==t||xe!==e)&&(Mu=null,Es(t,e)),e=!1;var m=$e;t:do try{if(Ne!==0&&ge!==null){var E=ge,L=ti;switch(Ne){case 8:vd(),m=6;break t;case 3:case 2:case 9:case 6:bn.current===null&&(e=!0);var q=Ne;if(Ne=0,ti=null,Ts(t,E,L,q),i&&_s){m=0;break t}break;default:q=Ne,Ne=0,ti=null,Ts(t,E,L,q)}}oy(),m=$e;break}catch(et){L_(t,et)}while(!0);return e&&t.shellSuspendCounter++,na=Sr=null,De=r,At.H=l,At.A=c,ge===null&&(Ge=null,xe=0,Nl()),m}function oy(){for(;ge!==null;)I_(ge)}function ly(t,e){var i=De;De|=2;var r=z_(),l=P_();Ge!==t||xe!==e?(Mu=null,yu=H()+500,Es(t,e)):_s=ba(t,e);t:do try{if(Ne!==0&&ge!==null){e=ge;var c=ti;e:switch(Ne){case 1:Ne=0,ti=null,Ts(t,e,c,1);break;case 2:case 9:if(Bm(c)){Ne=0,ti=null,B_(e);break}e=function(){Ne!==2&&Ne!==9||Ge!==t||(Ne=7),Gi(t)},c.then(e,e);break t;case 3:Ne=7;break t;case 4:Ne=5;break t;case 7:Bm(c)?(Ne=0,ti=null,B_(e)):(Ne=0,ti=null,Ts(t,e,c,7));break;case 5:var m=null;switch(ge.tag){case 26:m=ge.memoizedState;case 5:case 27:var E=ge;if(m?wv(m):E.stateNode.complete){Ne=0,ti=null;var L=E.sibling;if(L!==null)ge=L;else{var q=E.return;q!==null?(ge=q,Au(q)):ge=null}break e}}Ne=0,ti=null,Ts(t,e,c,5);break;case 6:Ne=0,ti=null,Ts(t,e,c,6);break;case 8:vd(),$e=6;break t;default:throw Error(s(462))}}uy();break}catch(et){L_(t,et)}while(!0);return na=Sr=null,At.H=r,At.A=l,De=i,ge!==null?0:(Ge=null,xe=0,Nl(),$e)}function uy(){for(;ge!==null&&!oe();)I_(ge)}function I_(t){var e=$g(t.alternate,t,la);t.memoizedProps=t.pendingProps,e===null?Au(t):ge=e}function B_(t){var e=t,i=e.alternate;switch(e.tag){case 15:case 0:e=Yg(i,e,e.pendingProps,e.type,void 0,xe);break;case 11:e=Yg(i,e,e.pendingProps,e.type.render,e.ref,xe);break;case 5:Af(e);var r=e;r===vn&&(de?(Bl(r),r.tag===5&&r.stateNode!=null&&(ke=r.stateNode)):(Bl(r),de=!0));default:e_(i,e),e=ge=Rm(e,la),e=$g(i,e,la)}t.memoizedProps=t.pendingProps,e===null?Au(t):ge=e}function Ts(t,e,i,r){na=Sr=null,Af(e),us=null,wo=0;var l=e.return;try{if(Kx(t,l,e,i,xe)){$e=1,au(t,li(i,t.current)),ge=null;return}}catch(c){if(l!==null)throw ge=l,c;$e=1,au(t,li(i,t.current)),ge=null;return}e.flags&32768?(de||r===1?t=!0:_s||(xe&536870912)!==0?t=!1:(Va=t=!0,(r===2||r===9||r===3||r===6)&&(r=bn.current,r!==null&&r.tag===13&&(r.flags|=16384))),F_(e,t)):Au(e)}function Au(t){var e=t;do{if((e.flags&32768)!==0){F_(e,Va);return}t=e.return;var i=ty(e.alternate,e,la);if(i!==null){ge=i;return}if(e=e.sibling,e!==null){ge=e;return}ge=e=t}while(e!==null);$e===0&&($e=5)}function F_(t,e){do{var i=ey(t.alternate,t);if(i!==null){i.flags&=32767,ge=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!e&&(t=t.sibling,t!==null)){ge=t;return}ge=t=i}while(t!==null);$e=6,ge=null}function H_(t,e,i,r,l,c,m,E,L,q,et,ft){t.cancelPendingCommit=null;do Ru();while(Qe!==0);if((De&6)!==0)throw Error(s(327));if(e!==null){if(e===t.current)throw Error(s(177));t===Ge&&(ge=Ge=null,xe=0),Nr=e,Mi=t,Hi=i,_d=l,w_=r,cy(t,e,i,m,E,L,ft)}}function cy(t,e,i,r,l,c,m){var E=e.lanes|e.childLanes;if(gd=E,E|=$c,Dc(t,i,E,r,l,c),xs=null,(i&335544064)===i?(ys=Bx(t),r=10262):(ys=null,r=10256),(e.subtreeFlags&r)!==0||(e.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,gy(Ot,function(){return Ed(),null})):(t.callbackNode=null,t.callbackPriority=0),du=!1,r=(e.flags&13878)!==0,(e.subtreeFlags&13878)!==0||r){r=At.T,At.T=null,l=It.p,It.p=2,c=De,De|=4;try{ny(t,e,i)}finally{De=c,It.p=l,At.T=r}}Qe=1,du?Ss=Py(m,t.containerInfo,ys,xd,yd,dy,Md,Ed,fy):(xd(),yd(),Md())}function fy(t){if(Qe!==0){var e=Mi.onRecoverableError;e(t,{componentStack:null})}}function dy(){Qe===3&&(Qe=0,M_(Nr,Mi),Qe=4)}function xd(){if(Qe===1){Qe=0;var t=Mi,e=Nr,i=Hi,r=(e.flags&13878)!==0;if((e.subtreeFlags&13878)!==0||r){r=At.T,At.T=null;var l=It.p;It.p=2;var c=De;De|=4;try{Go=mu=!1,x_(e,t,i),i=zd;var m=_m(t.containerInfo),E=i.focusedElem,L=i.selectionRange;if(m!==E&&E&&E.ownerDocument&&gm(E.ownerDocument.documentElement,E)){if(L!==null&&jc(E)){var q=L.start,et=L.end;if(et===void 0&&(et=q),"selectionStart"in E)E.selectionStart=q,E.selectionEnd=Math.min(et,E.value.length);else{var ft=E.ownerDocument||document,V=ft&&ft.defaultView||window;if(V.getSelection){var $=V.getSelection(),Ct=E.textContent.length,Xt=Math.min(L.start,Ct),ue=L.end===void 0?Xt:Math.min(L.end,Ct);!$.extend&&Xt>ue&&(m=ue,ue=Xt,Xt=m);var k=mm(E,Xt),I=mm(E,ue);if(k&&I&&($.rangeCount!==1||$.anchorNode!==k.node||$.anchorOffset!==k.offset||$.focusNode!==I.node||$.focusOffset!==I.offset)){var J=ft.createRange();J.setStart(k.node,k.offset),$.removeAllRanges(),Xt>ue?($.addRange(J),$.extend(I.node,I.offset)):(J.setEnd(I.node,I.offset),$.addRange(J))}}}}for(ft=[],$=E;$=$.parentNode;)$.nodeType===1&&ft.push({element:$,left:$.scrollLeft,top:$.scrollTop});for(typeof E.focus=="function"&&E.focus(),E=0;E<ft.length;E++){var ct=ft[E];ct.element.scrollLeft=ct.left,ct.element.scrollTop=ct.top}}Ns=!!Od,zd=Od=null}finally{De=c,It.p=l,At.T=r}}t.current=e,Qe=2}}function yd(){if(Qe===2){Qe=0;var t=Mi,e=Nr,i=(e.flags&8772)!==0;if((e.subtreeFlags&8772)!==0||i){i=At.T,At.T=null;var r=It.p;It.p=2;var l=De;De|=4;try{p_(t,e.alternate,e)}finally{De=l,It.p=r,At.T=i}}Qe=3}}function Md(){if(Qe===4||Qe===3){Qe=0;var t=Ss;Ss=null,Pe();var e=Mi,i=Nr,r=Hi,l=w_,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?Qe=5:(Qe=0,Nr=Mi=null,G_(e,e.pendingLanes)),c=e.pendingLanes,c===0&&(ka=null),at(r),i=i.stateNode,Ye&&typeof Ye.onCommitFiberRoot=="function")try{Ye.onCommitFiberRoot(Te,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=At.T,c=It.p,It.p=2,At.T=null;try{for(var m=e.onRecoverableError,E=0;E<l.length;E++){var L=l[E];m(L.value,{componentStack:L.stack})}}finally{At.T=i,It.p=c}}if(l=xs,m=ys,ys=null,l!==null&&(xs=null,m===null&&(m=[]),t!==null))for(L=0;L<l.length;L++)i=(0,l[L])(m),i!==void 0&&t.finished.finally(i);(Hi&3)!==0&&Ru(),Gi(e),c=e.pendingLanes,(r&261930)!==0&&(c&42)!==0?e===Eu?qo++:(qo=0,Eu=e):(qo=0,Eu=null),Yo(0)}}function G_(t,e){(t.pooledCacheLanes&=e)===0&&(e=t.pooledCache,e!=null&&(t.pooledCache=null,Ao(e)))}function Ru(){return Ss!==null&&(Ss.skipTransition(),Ss=null),xd(),yd(),Md(),Ed()}function Ed(){if(Qe!==5)return!1;var t=Mi,e=gd;gd=0;var i=at(Hi),r=At.T,l=It.p;try{It.p=32>i?32:i,At.T=null,i=_d,_d=null;var c=Mi,m=Hi;if(Qe=0,Nr=Mi=null,Hi=0,(De&6)!==0)throw Error(s(331));var E=De;if(De|=4,A_(c.current),E_(c,c.current,m,i),De=E,Yo(0,!1),Ye&&typeof Ye.onPostCommitFiberRoot=="function")try{Ye.onPostCommitFiberRoot(Te,c)}catch{}return!0}finally{It.p=l,At.T=r,G_(t,e)}}function V_(t,e,i){e=li(i,e),e=Hf(t.stateNode,e,2),t=Pa(t,e,2),t!==null&&(hr(t,2),Gi(t))}function Le(t,e,i){if(t.tag===3)V_(t,t,i);else for(;e!==null;){if(e.tag===3){V_(e,t,i);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(ka===null||!ka.has(r))){t=li(i,t),i=Bg(2),r=Pa(e,i,2),r!==null&&(Fg(i,r,e,t),hr(r,2),Gi(r));break}}e=e.return}}function Td(t,e,i){var r=t.pingCache;if(r===null){r=t.pingCache=new ry;var l=new Set;r.set(e,l)}else l=r.get(e),l===void 0&&(l=new Set,r.set(e,l));l.has(i)||(pd=!0,l.add(i),t=hy.bind(null,t,e,i),e.then(t,t))}function hy(t,e,i){var r=t.pingCache;r!==null&&r.delete(e),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,Ge===t&&(xe&i)===i&&(($e===4||$e===3&&(xe&62914560)===xe&&300>H()-xu)&&(De&2)===0?Es(t,0):Su|=i,vs===xe&&(vs=0)),Gi(t)}function X_(t,e){e===0&&(e=xl()),t=gr(t,e),t!==null&&(hr(t,e),Gi(t))}function py(t){var e=t.memoizedState,i=0;e!==null&&(i=e.retryLane),X_(t,i)}function my(t,e){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(e),X_(t,i)}function gy(t,e){return Ft(t,e)}var bs=null,As=null,bd=!1,Cu=!1,Ad=!1,Ya=0;function Gi(t){t!==As&&t.next===null&&(As===null?bs=As=t:As=As.next=t),Cu=!0,bd||(bd=!0,vy())}function Yo(t,e){if(!Ad&&Cu){Ad=!0;do for(var i=!1,r=bs;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var m=r.suspendedLanes,E=r.pingedLanes;c=(1<<31-Dn(42|t)+1)-1,c&=l&~(m&~E),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,W_(r,c))}else c=xe,c=ji(r,r===Ge?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||ba(r,c)||(i=!0,W_(r,c));r=r.next}while(i);Ad=!1}}function _y(){k_()}function k_(){Cu=bd=!1;var t=0;Ya!==0&&wy()&&(t=Ya);for(var e=H(),i=null,r=bs;r!==null;){var l=r.next,c=q_(r,e);c===0?(r.next=null,i===null?bs=l:i.next=l,l===null&&(As=i)):(i=r,(t!==0||(c&3)!==0)&&(Cu=!0)),r=l}Qe!==0&&Qe!==5||Yo(t),Ya!==0&&(Ya=0)}function q_(t,e){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var m=31-Dn(c),E=1<<m,L=l[m];L===-1?((E&i)===0||(E&r)!==0)&&(l[m]=wc(E,e)):L<=e&&(t.expiredLanes|=E),c&=~E}if(e=Ge,i=xe,i=ji(t,t===e?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===e&&(Ne===2||Ne===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&he(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||ba(t,i)){if(e=i&-i,e===t.callbackPriority)return e;switch(r!==null&&he(r),at(i)){case 2:case 8:i=_t;break;case 32:i=Ot;break;case 268435456:i=se;break;default:i=Ot}return r=Y_.bind(null,t),i=Ft(i,r),t.callbackPriority=e,t.callbackNode=i,e}return r!==null&&r!==null&&he(r),t.callbackPriority=2,t.callbackNode=null,2}function Y_(t,e){if(Qe!==0&&Qe!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(Ru()&&t.callbackNode!==i)return null;var r=xe;return r=ji(t,t===Ge?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(U_(t,r,e),q_(t,H()),t.callbackNode!=null&&t.callbackNode===i?Y_.bind(null,t):null)}function W_(t,e){if(Ru())return null;U_(t,e,!0)}function vy(){Uy(function(){(De&6)!==0?Ft(ot,_y):k_()})}function Rd(){if(Ya===0){var t=Mr;t===0&&(t=fr,fr<<=1,(fr&261888)===0&&(fr=256)),Ya=t}return Ya}function j_(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Tl(t)}function Sy(t,e,i,r,l){if(e==="submit"&&i&&i.stateNode===l){var c=j_((l[Dt]||null).action),m=r.submitter;m&&(e=(e=m[Dt]||null)?j_(e.formAction):m.getAttribute("formAction"),e!==null&&(c=e,m=null));var E=new Cl("action","action",null,r,l);t.push({event:E,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Ya!==0){var L=new FormData(l,m);zf(i,{pending:!0,data:L,method:l.method,action:c},null,L)}}else typeof c=="function"&&(E.preventDefault(),L=new FormData(l,m),zf(i,{pending:!0,data:L,method:l.method,action:c},c,L))},currentTarget:l}]})}}for(var Cd=0;Cd<Jc.length;Cd++){var wd=Jc[Cd],xy=wd.toLowerCase(),yy=wd[0].toUpperCase()+wd.slice(1);vi(xy,"on"+yy)}vi(xm,"onAnimationEnd"),vi(ym,"onAnimationIteration"),vi(Mm,"onAnimationStart"),vi("dblclick","onDoubleClick"),vi("focusin","onFocus"),vi("focusout","onBlur"),vi(Dx,"onTransitionRun"),vi(Ux,"onTransitionStart"),vi(Nx,"onTransitionCancel"),vi(Em,"onTransitionEnd"),fn("onMouseEnter",["mouseout","mouseover"]),fn("onMouseLeave",["mouseout","mouseover"]),fn("onPointerEnter",["pointerout","pointerover"]),fn("onPointerLeave",["pointerout","pointerover"]),an("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),an("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),an("onBeforeInput",["compositionend","keypress","textInput","paste"]),an("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),an("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),an("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Wo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),My=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Wo));function Z_(t,e){e=(e&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(e)for(var m=r.length-1;0<=m;m--){var E=r[m],L=E.instance,q=E.currentTarget;if(E=E.listener,L!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=q;try{c(l)}catch(et){Ul(et)}l.currentTarget=null,c=L}else for(m=0;m<r.length;m++){if(E=r[m],L=E.instance,q=E.currentTarget,E=E.listener,L!==c&&l.isPropagationStopped())break t;c=E,l.currentTarget=q;try{c(l)}catch(et){Ul(et)}l.currentTarget=null,c=L}}}}function _e(t,e){var i=e[ne];i===void 0&&(i=e[ne]=new Set);var r=t+"__bubble";i.has(r)||(K_(e,t,2,!1),i.add(r))}function Dd(t,e,i){var r=0;e&&(r|=4),K_(i,t,r,e)}var wu="_reactListening"+Math.random().toString(36).slice(2);function Ud(t){if(!t[wu]){t[wu]=!0,Aa.forEach(function(i){i!=="selectionchange"&&(My.has(i)||Dd(i,!1,t),Dd(i,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[wu]||(e[wu]=!0,Dd("selectionchange",!1,e))}}function K_(t,e,i,r){switch(Fv(e)){case 2:var l=pM;break;case 8:l=mM;break;default:l=Qd}i=l.bind(null,e,i,t),l=void 0,!Bc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(e,i,{capture:!0,passive:l}):t.addEventListener(e,i,!0):l!==void 0?t.addEventListener(e,i,{passive:l}):t.addEventListener(e,i,!1)}function Nd(t,e,i,r,l){var c=r;if((e&1)===0&&(e&2)===0&&r!==null)t:for(;;){if(r===null)return;var m=r.tag;if(m===3||m===4){var E=r.stateNode.containerInfo;if(E===l)break;if(m===4)for(m=r.return;m!==null;){var L=m.tag;if((L===3||L===4)&&m.stateNode.containerInfo===l)return;m=m.return}for(;E!==null;){if(m=Yt(E),m===null)return;if(L=m.tag,L===5||L===6||L===26||L===27){r=c=m;continue t}E=E.parentNode}}r=r.return}Kp(function(){var q=c,et=Pc(i),ft=[];t:{var V=Tm.get(t);if(V!==void 0){var $=Cl,Ct=t;switch(t){case"keypress":if(Al(i)===0)break t;case"keydown":case"keyup":$=sx;break;case"focusin":Ct="focus",$=Vc;break;case"focusout":Ct="blur",$=Vc;break;case"beforeblur":case"afterblur":$=Vc;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":$=$p;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":$=jS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":$=fx;break;case xm:case ym:case Mm:$=QS;break;case Em:$=hx;break;case"scroll":case"scrollend":$=YS;break;case"wheel":$=mx;break;case"copy":case"cut":case"paste":$=$S;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":$=em;break;case"submit":$=ux;break;case"toggle":case"beforetoggle":$=_x}var Xt=(e&4)!==0,ue=!Xt&&(t==="scroll"||t==="scrollend"),k=Xt?V!==null?V+"Capture":null:V;Xt=[];for(var I=q,J;I!==null;){var ct=I;if(J=ct.stateNode,ct=ct.tag,ct!==5&&ct!==26&&ct!==27||J===null||k===null||(ct=mo(I,k),ct!=null&&Xt.push(jo(I,ct,J))),ue)break;I=I.return}0<Xt.length&&(V=new $(V,Ct,null,i,et),ft.push({event:V,listeners:Xt}))}}if((e&7)===0){t:{if($=t==="mouseover"||t==="pointerover",V=t==="mouseout"||t==="pointerout",$&&i!==zc&&(Ct=i.relatedTarget||i.fromElement)&&(Yt(Ct)||Ct[Jt]))break t;(V||$)&&(Ct=et.window===et?et:($=et.ownerDocument)?$.defaultView||$.parentWindow:window,V?($=i.relatedTarget||i.toElement,V=q,$=$?Yt($):null,$!==null&&(ue=f($),Xt=$.tag,$!==ue||Xt!==5&&Xt!==27&&Xt!==6)&&($=null)):(V=null,$=q),V!==$&&(Xt=$p,ct="onMouseLeave",k="onMouseEnter",I="mouse",(t==="pointerout"||t==="pointerover")&&(Xt=em,ct="onPointerLeave",k="onPointerEnter",I="pointer"),ue=V==null?Ct:Se(V),J=$==null?Ct:Se($),Ct=new Xt(ct,I+"leave",V,i,et),Ct.target=ue,Ct.relatedTarget=J,ct=null,Yt(et)===q&&(Xt=new Xt(k,I+"enter",$,i,et),Xt.target=J,Xt.relatedTarget=ue,ct=Xt),ue=ct,Xt=V&&$?G(V,$,Ey):null,V!==null&&Q_(ft,Ct,V,Xt,!1),$!==null&&ue!==null&&Q_(ft,ue,$,Xt,!0)))}t:{if(V=q?Se(q):window,$=V.nodeName&&V.nodeName.toLowerCase(),$==="select"||$==="input"&&V.type==="file")var Bt=um;else if(om(V))if(cm)Bt=Rx;else{Bt=bx;var ye=Tx}else $=V.nodeName,!$||$.toLowerCase()!=="input"||V.type!=="checkbox"&&V.type!=="radio"?q&&Oc(q.elementType)&&(Bt=um):Bt=Ax;if(Bt&&(Bt=Bt(t,q))){lm(ft,Bt,i,et);break t}ye&&ye(t,V,q)}switch(ye=q?Se(q):window,t){case"focusin":(om(ye)||ye.contentEditable==="true")&&(ts=ye,Zc=q,Eo=null);break;case"focusout":Eo=Zc=ts=null;break;case"mousedown":Kc=!0;break;case"contextmenu":case"mouseup":case"dragend":Kc=!1,vm(ft,i,et);break;case"selectionchange":if(wx)break;case"keydown":case"keyup":vm(ft,i,et)}var Wt;if(kc)t:{switch(t){case"compositionstart":var $t="onCompositionStart";break t;case"compositionend":$t="onCompositionEnd";break t;case"compositionupdate":$t="onCompositionUpdate";break t}$t=void 0}else $r?rm(t,i)&&($t="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&($t="onCompositionStart");$t&&(nm&&i.locale!=="ko"&&($r||$t!=="onCompositionStart"?$t==="onCompositionEnd"&&$r&&(Wt=Qp()):(Ra=et,Fc="value"in Ra?Ra.value:Ra.textContent,$r=!0)),ye=Du(q,$t),0<ye.length&&($t=new tm($t,t,null,i,et),ft.push({event:$t,listeners:ye}),Wt?$t.data=Wt:(Wt=sm(i),Wt!==null&&($t.data=Wt)))),(Wt=Sx?xx(t,i):yx(t,i))&&($t=Du(q,"onBeforeInput"),0<$t.length&&(ye=new tm("onBeforeInput","beforeinput",null,i,et),ft.push({event:ye,listeners:$t}),ye.data=Wt)),Sy(ft,t,q,i,et)}Z_(ft,e)})}function jo(t,e,i){return{instance:t,listener:e,currentTarget:i}}function Du(t,e){for(var i=e+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=mo(t,i),l!=null&&r.unshift(jo(t,l,c)),l=mo(t,e),l!=null&&r.push(jo(t,l,c))),t.tag===3)return r;t=t.return}return[]}function Ey(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Q_(t,e,i,r,l){for(var c=e._reactName,m=[];i!==null&&i!==r;){var E=i,L=E.alternate,q=E.stateNode;if(E=E.tag,L!==null&&L===r)break;E!==5&&E!==26&&E!==27||q===null||(L=q,l?(q=mo(i,c),q!=null&&m.unshift(jo(i,q,L))):l||(q=mo(i,c),q!=null&&m.push(jo(i,q,L)))),i=i.return}m.length!==0&&t.push({event:e,listeners:m})}var Ty=/\r\n?/g,by=/\u0000|\uFFFD/g;function J_(t){return(typeof t=="string"?t:""+t).replace(Ty,`
`).replace(by,"")}function $_(t,e){return e=J_(e),J_(t)===e}function Oe(t,e,i,r,l,c){switch(i){case"children":if(typeof r=="string")e==="body"||e==="textarea"&&r===""||Kr(t,r);else if(typeof r=="number"||typeof r=="bigint")e!=="body"&&Kr(t,""+r);else return;break;case"className":El(t,"class",r);break;case"tabIndex":El(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":El(t,i,r);break;case"style":jp(t,r,c);return;case"data":if(e!=="object"){El(t,"data",r);break}case"src":case"href":if(r===""&&(e!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Tl(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(e!=="input"&&Oe(t,e,"name",l.name,l,null),Oe(t,e,"formEncType",l.formEncType,l,null),Oe(t,e,"formMethod",l.formMethod,l,null),Oe(t,e,"formTarget",l.formTarget,l,null)):(Oe(t,e,"encType",l.encType,l,null),Oe(t,e,"method",l.method,l,null),Oe(t,e,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=Tl(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Ui);return;case"onScroll":r!=null&&_e("scroll",t);return;case"onScrollEnd":r!=null&&_e("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=Tl(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":_e("beforetoggle",t),_e("toggle",t),Ml(t,"popover",r);break;case"xlinkActuate":Ki(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":Ki(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":Ki(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":Ki(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":Ki(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":Ki(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":Ki(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":Ki(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":Ki(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":Ml(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=kS.get(i)||i,Ml(t,i,r);else return}Ce=!0}function Ld(t,e,i,r,l,c){switch(i){case"style":jp(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Kr(t,r);else if(typeof r=="number"||typeof r=="bigint")Kr(t,""+r);else return;break;case"onScroll":r!=null&&_e("scroll",t);return;case"onScrollEnd":r!=null&&_e("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Ui);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!He.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),e=t[Dt]||null,e=e!=null?e[i]:null,typeof e=="function"&&t.removeEventListener(c,e,l),typeof r=="function")){typeof e!="function"&&e!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}Ce=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):Ml(t,i,r)}return}Ce=!0}function Cn(t,e,i){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_e("error",t),_e("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var m=i[c];if(m!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Oe(t,e,c,m,i,null)}}l&&Oe(t,e,"srcSet",i.srcSet,i,null),r&&Oe(t,e,"src",i.src,i,null);return;case"input":_e("invalid",t);var E=c=m=l=null,L=null,q=null;for(r in i)if(i.hasOwnProperty(r)){var et=i[r];if(et!=null)switch(r){case"name":l=et;break;case"type":m=et;break;case"checked":L=et;break;case"defaultChecked":q=et;break;case"value":c=et;break;case"defaultValue":E=et;break;case"children":case"dangerouslySetInnerHTML":if(et!=null)throw Error(s(137,e));break;default:Oe(t,e,r,et,i,null)}}kp(t,c,E,L,q,m,l,!1);return;case"select":_e("invalid",t),r=m=c=null;for(l in i)if(i.hasOwnProperty(l)&&(E=i[l],E!=null))switch(l){case"value":c=E;break;case"defaultValue":m=E;break;case"multiple":r=E;default:Oe(t,e,l,E,i,null)}e=c,i=m,t.multiple=!!r,e!=null?Zr(t,!!r,e,!1):i!=null&&Zr(t,!!r,i,!0);return;case"textarea":_e("invalid",t),c=l=r=null;for(m in i)if(i.hasOwnProperty(m)&&(E=i[m],E!=null))switch(m){case"value":r=E;break;case"defaultValue":l=E;break;case"children":c=E;break;case"dangerouslySetInnerHTML":if(E!=null)throw Error(s(91));break;default:Oe(t,e,m,E,i,null)}Yp(t,r,l,c);return;case"option":for(L in i)if(i.hasOwnProperty(L)&&(r=i[L],r!=null))switch(L){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Oe(t,e,L,r,i,null)}return;case"dialog":_e("beforetoggle",t),_e("toggle",t),_e("cancel",t),_e("close",t);break;case"iframe":case"object":_e("load",t);break;case"video":case"audio":for(r=0;r<Wo.length;r++)_e(Wo[r],t);break;case"image":_e("error",t),_e("load",t);break;case"details":_e("toggle",t);break;case"embed":case"source":case"link":_e("error",t),_e("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(q in i)if(i.hasOwnProperty(q)&&(r=i[q],r!=null))switch(q){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,e));default:Oe(t,e,q,r,i,null)}return;default:if(Oc(e)){for(et in i)i.hasOwnProperty(et)&&(r=i[et],r!==void 0&&Ld(t,e,et,r,i,void 0));return}}for(E in i)i.hasOwnProperty(E)&&(r=i[E],r!=null&&Oe(t,e,E,r,i,null))}var Ay={};function Ry(t,e,i,r){switch(e){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,m=null,E=null,L=null,q=null,et=null;for($ in i){var ft=i[$];if(i.hasOwnProperty($)&&ft!=null)switch($){case"checked":break;case"value":break;case"defaultValue":L=ft;default:r.hasOwnProperty($)||Oe(t,e,$,null,r,ft)}}for(var V in r){var $=r[V];if(ft=i[V],r.hasOwnProperty(V)&&($!=null||ft!=null))switch(V){case"type":$!==ft&&(Ce=!0),c=$;break;case"name":$!==ft&&(Ce=!0),l=$;break;case"checked":$!==ft&&(Ce=!0),q=$;break;case"defaultChecked":$!==ft&&(Ce=!0),et=$;break;case"value":$!==ft&&(Ce=!0),m=$;break;case"defaultValue":$!==ft&&(Ce=!0),E=$;break;case"children":case"dangerouslySetInnerHTML":if($!=null)throw Error(s(137,e));break;default:$!==ft&&Oe(t,e,V,$,r,ft)}}Nc(t,m,E,L,q,et,c,l);return;case"select":$=m=E=V=null;for(c in i)if(L=i[c],i.hasOwnProperty(c)&&L!=null)switch(c){case"value":break;case"multiple":$=L;default:r.hasOwnProperty(c)||Oe(t,e,c,null,r,L)}for(l in r)if(c=r[l],L=i[l],r.hasOwnProperty(l)&&(c!=null||L!=null))switch(l){case"value":c!==L&&(Ce=!0),V=c;break;case"defaultValue":c!==L&&(Ce=!0),E=c;break;case"multiple":c!==L&&(Ce=!0),m=c;default:c!==L&&Oe(t,e,l,c,r,L)}e=E,i=m,r=$,V!=null?Zr(t,!!i,V,!1):!!r!=!!i&&(e!=null?Zr(t,!!i,e,!0):Zr(t,!!i,i?[]:"",!1));return;case"textarea":$=V=null;for(E in i)if(l=i[E],i.hasOwnProperty(E)&&l!=null&&!r.hasOwnProperty(E))switch(E){case"value":break;case"children":break;default:Oe(t,e,E,null,r,l)}for(m in r)if(l=r[m],c=i[m],r.hasOwnProperty(m)&&(l!=null||c!=null))switch(m){case"value":l!==c&&(Ce=!0),V=l;break;case"defaultValue":l!==c&&(Ce=!0),$=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Oe(t,e,m,l,r,c)}qp(t,V,$);return;case"option":for(var Ct in i)if(V=i[Ct],i.hasOwnProperty(Ct)&&V!=null&&!r.hasOwnProperty(Ct))switch(Ct){case"selected":t.selected=!1;break;default:Oe(t,e,Ct,null,r,V)}for(L in r)if(V=r[L],$=i[L],r.hasOwnProperty(L)&&V!==$&&(V!=null||$!=null))switch(L){case"selected":V!==$&&(Ce=!0),t.selected=V&&typeof V!="function"&&typeof V!="symbol";break;default:Oe(t,e,L,V,r,$)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Xt in i)V=i[Xt],i.hasOwnProperty(Xt)&&V!=null&&!r.hasOwnProperty(Xt)&&Oe(t,e,Xt,null,r,V);for(q in r)if(V=r[q],$=i[q],r.hasOwnProperty(q)&&V!==$&&(V!=null||$!=null))switch(q){case"children":case"dangerouslySetInnerHTML":if(V!=null)throw Error(s(137,e));break;default:Oe(t,e,q,V,r,$)}return;default:if(Oc(e)){for(var ue in i)V=i[ue],i.hasOwnProperty(ue)&&V!==void 0&&!r.hasOwnProperty(ue)&&Ld(t,e,ue,void 0,r,V);for(et in r)V=r[et],$=i[et],!r.hasOwnProperty(et)||V===$||V===void 0&&$===void 0||Ld(t,e,et,V,r,$);return}}for(var k in i)V=i[k],i.hasOwnProperty(k)&&V!=null&&!r.hasOwnProperty(k)&&Oe(t,e,k,null,r,V);for(ft in r)V=r[ft],$=i[ft],!r.hasOwnProperty(ft)||V===$||V==null&&$==null||Oe(t,e,ft,V,r,$)}function tv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function Cy(){if(typeof performance.getEntriesByType=="function"){for(var t=0,e=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,m=l.initiatorType,E=l.duration;if(c&&E&&tv(m)){for(m=0,E=l.responseEnd,r+=1;r<i.length;r++){var L=i[r],q=L.startTime;if(q>E)break;var et=L.transferSize,ft=L.initiatorType;et&&tv(ft)&&(L=L.responseEnd,m+=et*(L<E?1:(E-q)/(L-q)))}if(--r,e+=8*(c+m)/(l.duration/1e3),t++,10<t)break}}if(0<t)return e/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Od=null,zd=null;function Zo(t){return t.nodeType===9?t:t.ownerDocument}function ev(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function nv(t,e){if(t===0)switch(e){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&e==="foreignObject"?0:t}function iv(t,e,i,r){return i=Zo(i).createElement(t),i[Et]=r,i[Dt]=e,Cn(i,t,e),We(i),i}function Pd(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.children=="bigint"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Id=null;function wy(){var t=window.event;return t&&t.type==="popstate"?t===Id?!1:(Id=t,!0):(Id=null,!1)}var Bd=typeof setTimeout=="function"?setTimeout:void 0,Dy=typeof clearTimeout=="function"?clearTimeout:void 0,av=typeof Promise=="function"?Promise:void 0,rv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Bd,Uy=typeof queueMicrotask=="function"?queueMicrotask:typeof av<"u"?function(t){return av.resolve(null).then(t).catch(Ny)}:Bd;function Ny(t){setTimeout(function(){throw t})}function Wa(t){return t==="head"}function sv(t,e){var i=e,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),Ls(e);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Yd(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Yd(i);for(var c=i.firstChild;c;){var m=c.nextSibling,E=c.nodeName;c[Xe]||E==="SCRIPT"||E==="STYLE"||E==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=m}}else i==="body"&&Yd(t.ownerDocument.body);i=l}while(i);Ls(e)}function ov(t,e){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?e?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(e?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function lv(t,e,i){if(e=CSS.escape(e)!==e?"r-"+btoa(e).replace(/=/g,""):e,t.style.viewTransitionName=e,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(e=t.getClientRects(),e.length===1)var r=1;else for(var l=r=0;l<e.length;l++){var c=e[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=e.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function uv(t,e){t=t.style,e=e.style;var i=e!=null?e.hasOwnProperty("viewTransitionName")?e.viewTransitionName:e.hasOwnProperty("view-transition-name")?e["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=e!=null?e.hasOwnProperty("viewTransitionClass")?e.viewTransitionClass:e.hasOwnProperty("view-transition-class")?e["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(e==null?t.display=t.margin="":(i=e.display,t.display=i==null||typeof i=="boolean"?"":i,i=e.margin,i!=null?t.margin=i:(i=e.hasOwnProperty("marginTop")?e.marginTop:e["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,e=e.hasOwnProperty("marginBottom")?e.marginBottom:e["margin-bottom"],t.marginBottom=e==null||typeof e=="boolean"?"":e)))}function Ly(t,e,i){return i=i.ownerDocument.defaultView,{rect:t,abs:e.position==="absolute"||e.position==="fixed",clip:e.clipPath!=="none"||e.overflow!=="visible"||e.filter!=="none"||e.mask!=="none"||e.mask!=="none"||e.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Fd(t){var e=t.getBoundingClientRect(),i=getComputedStyle(t);return Ly(e,i,t)}function Oy(t){return t.documentElement.clientHeight}function zy(t){this.addEventListener("load",t),this.addEventListener("error",t)}function Py(t,e,i,r,l,c,m,E,L){var q=e.nodeType===9?e:e.ownerDocument;try{var et=q.startViewTransition({update:function(){var V=q.defaultView,$=V.navigation&&V.navigation.transition,Ct=q.fonts.status;r();var Xt=[];if(Ct==="loaded"&&(Oy(q),q.fonts.status==="loading"&&Xt.push(q.fonts.ready)),Ct=Xt.length,t!==null)for(var ue=t.suspenseyImages,k=0,I=0;I<ue.length;I++){var J=ue[I];if(!J.complete){var ct=J.getBoundingClientRect();if(0<ct.bottom&&0<ct.right&&ct.top<V.innerHeight&&ct.left<V.innerWidth){if(k+=Dv(J),k>Lu){Xt.length=Ct;break}J=new Promise(zy.bind(J)),Xt.push(J)}}}if(0<Xt.length)return V=Promise.race([Promise.all(Xt),new Promise(function(Bt){return setTimeout(Bt,500)})]).then(l,l),($?Promise.allSettled([$.finished,V]):V).then(c,c);if(l(),$)return $.finished.then(c,c);c()},types:i});q.__reactViewTransition=et;var ft=[];return et.ready.then(function(){for(var V=q.documentElement.getAnimations({subtree:!0}),$=0;$<V.length;$++){var Ct=V[$],Xt=Ct.effect,ue=Xt.pseudoElement;if(ue!=null&&ue.startsWith("::view-transition")){ft.push(Ct),Ct=Xt.getKeyframes();for(var k=ue=void 0,I=!0,J=0;J<Ct.length;J++){var ct=Ct[J],Bt=ct.width;if(ue===void 0)ue=Bt;else if(ue!==Bt){I=!1;break}if(Bt=ct.height,k===void 0)k=Bt;else if(k!==Bt){I=!1;break}delete ct.width,delete ct.height,ct.transform==="none"&&delete ct.transform}I&&ue!==void 0&&k!==void 0&&(Xt.setKeyframes(Ct),I=getComputedStyle(Xt.target,Xt.pseudoElement),I.width!==ue||I.height!==k)&&(I=Ct[0],I.width=ue,I.height=k,I=Ct[Ct.length-1],I.width=ue,I.height=k,Xt.setKeyframes(Ct))}}m()},function(V){q.__reactViewTransition===et&&(q.__reactViewTransition=null);try{if(typeof V=="object"&&V!==null)switch(V.name){case"InvalidStateError":(V.message==="View transition was skipped because document visibility state is hidden."||V.message==="Skipping view transition because document visibility state has become hidden."||V.message==="Skipping view transition because viewport size changed."||V.message==="Transition was aborted because of invalid state")&&(V=null)}V!==null&&L(V)}finally{r(),l(),m()}}),et.finished.finally(function(){for(var V=0;V<ft.length;V++)ft[V].cancel();q.__reactViewTransition===et&&(q.__reactViewTransition=null),E()}),et}catch{return r(),l(),m(),null}}function Lr(t,e){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+e+")"}Lr.prototype.animate=function(t,e){return e=typeof e=="number"?{duration:e}:O({},e),e.pseudoElement=this._selector,this._scope.animate(t,e)},Lr.prototype.getAnimations=function(){for(var t=this._scope,e=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===e&&r.push(i[l])}return r},Lr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function cv(t){return{name:t,group:new Lr("group",t),imagePair:new Lr("image-pair",t),old:new Lr("old",t),new:new Lr("new",t)}}function ii(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}ii.prototype.addEventListener=function(t,e,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(dv(c,t,e,i)===-1){var m=this,E=e;i!=null&&typeof i!="boolean"&&i.once===!0&&(E=function(L){m.removeEventListener(t,e,i),typeof e=="function"?e.call(this,L):e.handleEvent(L)}),r!==null&&(l=m.removeEventListener.bind(m,t,e,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=Rs(i),c.push({type:t,listener:e,optionsOrUseCapture:i,attachedListener:E,cleanup:l}),g(this._fragmentFiber.child,!1,Iy,t,E,r)}this._eventListeners=c}};function Iy(t,e,i,r){return y(t).addEventListener(e,i,r),!1}ii.prototype.removeEventListener=function(t,e,i){var r=this._eventListeners;if(r!==null&&(e=dv(r,t,e,i),e!==-1)){var l=r[e];i=l.attachedListener;var c=l.cleanup;l=Rs(l.optionsOrUseCapture),g(this._fragmentFiber.child,!1,By,t,i,l),r.splice(e,1),c!==null&&c()}};function By(t,e,i,r){return y(t).removeEventListener(e,i,r),!1}function Rs(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function fv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function dv(t,e,i,r){if(t.length===0)return-1;r=fv(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===e&&c.listener===i&&fv(c.optionsOrUseCapture)===r)return l}return-1}ii.prototype.dispatchEvent=function(t){var e=x(this._fragmentFiber);if(e===null)return!0;e=y(e);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=e.nodeType===9?e.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,Rs(c.optionsOrUseCapture))}if(e.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,Rs(c.optionsOrUseCapture));return e.removeChild(r),t}return e.dispatchEvent(t)},ii.prototype.focus=function(t){g(this._fragmentFiber.child,!0,hv,t,void 0,void 0)};function hv(t,e){return t.tag===6?!1:(t=y(t),Ky(t,e))}ii.prototype.focusLast=function(t){var e=[];g(this._fragmentFiber.child,!0,Hd,e,void 0,void 0);for(var i=e.length-1;0<=i&&!hv(e[i],t);i--);};function Hd(t,e){return e.push(t),!1}ii.prototype.blur=function(){var t=x(this._fragmentFiber);t!==null&&(t=y(t),t=Zo(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,Fy,t,void 0,void 0))};function Fy(t,e){return t.tag===6?!1:(t=y(t),t===e||t.contains(e)?(e.blur(),!0):!1)}ii.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,Hy,t,void 0,void 0)};function Hy(t,e){return t.tag===6||(t=y(t),e.observe(t)),!1}ii.prototype.unobserveUsing=function(t){var e=this._observers;if(e!==null&&e.has(t)){e.delete(t),g(this._fragmentFiber.child,!1,Gy,t,void 0,void 0);for(var i=e=0;i<Ei.length;i++){var r=Ei[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Ei[e++]=r}Ei.length=e}};function Gy(t,e){return t.tag===6||(t=y(t),e.unobserve(t)),!1}var Ei=[],Gd=!1;function Vy(t,e,i){Ei.push({fragmentInstance:t,observer:e,instance:i}),Gd||(Gd=!0,Qy(function(){Gd=!1;var r=Ei;Ei=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}ii.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,Xy,t,void 0,void 0),t};function Xy(t,e){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),e.push.apply(e,i.getClientRects())}else t=y(t),e.push.apply(e,t.getClientRects());return!1}ii.prototype.getRootNode=function(t){var e=x(this._fragmentFiber);return e===null?this:y(e).getRootNode(t)},ii.prototype.compareDocumentPosition=function(t){var e=x(this._fragmentFiber);if(e===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];g(this._fragmentFiber.child,!1,Hd,i,void 0,void 0);var r=y(e);if(i.length===0){if(i=r,M(this._fragmentFiber)){t:{for(e=this._fragmentFiber.return;e!==null;){if(e.tag===4){e=e.stateNode.containerInfo;break t}if(e.tag===3||e.tag===5||e.tag===27)break;e=e.return}e=null}e!=null&&(i=e)}e=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=b(e)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=y(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}e=y(i[0]),l=y(i[i.length-1]);var c=M(this._fragmentFiber)?e.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var m=e.compareDocumentPosition(t),E=l.compareDocumentPosition(t),L=m&Node.DOCUMENT_POSITION_CONTAINED_BY||E&Node.DOCUMENT_POSITION_CONTAINED_BY;return E=r&&c&&m&Node.DOCUMENT_POSITION_FOLLOWING&&E&Node.DOCUMENT_POSITION_PRECEDING,e=r&&e===t||c&&l===t||L||E?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&e===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:m,e&Node.DOCUMENT_POSITION_DISCONNECTED||e&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||ky(e,this._fragmentFiber,i[0],i[i.length-1],t)?e:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function ky(t,e,i,r,l){var c=Yt(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===e||c.alternate===e)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=e,e=x(e);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==e&&c.alternate!==e)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((e=!!c)&&!(e=c===i)&&(e=G(i,c,j),e===null?e=!1:(g(e,!0,z,c,i),c=S,S=null,e=c!==null)),e):t&Node.DOCUMENT_POSITION_FOLLOWING?((e=!!c)&&!(e=c===r)&&(e=G(r,c,j),e===null?e=!1:(g(e,!0,D,c,r),c=S,P=S=null,e=c!==null)),e):!1}function pv(t,e){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,e?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}ii.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var e=[];g(this._fragmentFiber.child,!1,Hd,e,void 0,void 0);var i=t!==!1;if(e.length===0){var r=b(this._fragmentFiber);if(r=i?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=y(r),pv(t,i);return}if(r=y(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?e.length-1:0;r!==(i?-1:e.length);){var l=e[r];l.tag===6?(l=y(l),pv(l,i)):y(l).scrollIntoView(t),r+=i?-1:1}};function qy(t,e){return t=y(t),mv(t,e),!1}function mv(t,e){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(e)}function gv(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,Rs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){for(var m=0,E=0;E<Ei.length;E++){var L=Ei[E];(L.fragmentInstance!==e||L.observer!==c||L.instance!==t)&&(Ei[m++]=L)}Ei.length=m,c.observe(t)}),mv(t,e))}function Yy(t,e){var i=e._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,Rs(l.optionsOrUseCapture))}t.nodeType!==3&&(i=e._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?Vy(e,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(e))}function Vd(t){var e=t.firstChild;for(e&&e.nodeType===10&&(e=e.nextSibling);e;){var i=e;switch(e=e.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Vd(i),me(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function Wy(t,e,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==e.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Xe])switch(e){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(e==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=hi(t.nextSibling),t===null)break}return null}function jy(t,e,i){if(e==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=hi(t.nextSibling),t===null))return null;return t}function _v(t,e){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!e||(t=hi(t.nextSibling),t===null))return null;return t}function Xd(t){return t.data==="$?"||t.data==="$~"}function kd(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function Zy(t,e){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=e;else if(t.data!=="$?"||i.readyState!=="loading")e();else{var r=function(){e(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function hi(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?"||e==="$~"||e==="&"||e==="F!"||e==="F")break;if(e==="/$"||e==="/&")return null}}return t}var qd=null;function vv(t){t=t.nextSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(e===0)return hi(t.nextSibling);e--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||e++}t=t.nextSibling}return null}function Sv(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(e===0)return t;e--}else i!=="/$"&&i!=="/&"||e++}t=t.previousSibling}return null}function Ky(t,e){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,e)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function Qy(t){rv(function(){rv(function(e){return t(e)})})}function xv(t,e,i){switch(e=Zo(i),t){case"html":if(t=e.documentElement,!t)throw Error(s(452));return t;case"head":if(t=e.head,!t)throw Error(s(453));return t;case"body":if(t=e.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function yv(t,e,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Oe(t,e,r,null,Ay,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Ui&&(t.onclick=null),me(t)}function Yd(t){for(var e=t.attributes;e.length;)t.removeAttributeNode(e[0]);me(t)}var pi=new Map,Mv=new Set;function Ko(t){if(typeof t.getRootNode=="function"){var e=t.getRootNode();if(e.nodeType===9||e.nodeType===11)return e}return t.nodeType===9?t:t.ownerDocument}var ua=It.d;It.d={f:Jy,r:$y,D:tM,C:eM,L:nM,m:iM,X:rM,S:aM,M:sM};function Jy(){var t=ua.f(),e=Tu();return t||e}function $y(t){var e=Ze(t);e!==null&&e.tag===5&&e.type==="form"?Tg(e):ua.r(t)}var Cs=typeof document>"u"?null:document;function Ev(t,e,i){var r=Cs;if(r&&typeof e=="string"&&e){var l=si(e);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),Mv.has(l)||(Mv.add(l),t={rel:t,crossOrigin:i,href:e},r.querySelector(l)===null&&(e=r.createElement("link"),Cn(e,"link",t),We(e),r.head.appendChild(e)))}}function tM(t){ua.D(t),Ev("dns-prefetch",t,null)}function eM(t,e){ua.C(t,e),Ev("preconnect",t,e)}function nM(t,e,i){ua.L(t,e,i);var r=Cs;if(r&&t&&e){var l='link[rel="preload"][as="'+si(e)+'"]';e==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+si(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+si(i.imageSizes)+'"]')):l+='[href="'+si(t)+'"]';var c=l;switch(e){case"style":c=ws(t);break;case"script":c=Ds(t)}if(!(pi.has(c)||(t=O({rel:"preload",href:e==="image"&&i&&i.imageSrcSet?void 0:t,as:e},i),pi.set(c,t),r.querySelector(l)!==null||e==="style"&&r.querySelector(Qo(c))||e==="script"&&r.querySelector(Jo(c))))){var m=r.createElement("link");Cn(m,"link",t),e==="style"&&(m[Fe]=!0,m.onload=m.onerror=function(){Un(m)}),We(m),r.head.appendChild(m)}}}function iM(t,e){ua.m(t,e);var i=Cs;if(i&&t){var r=e&&typeof e.as=="string"?e.as:"script",l='link[rel="modulepreload"][as="'+si(r)+'"][href="'+si(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=Ds(t)}if(!pi.has(c)&&(t=O({rel:"modulepreload",href:t},e),pi.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(Jo(c)))return}r=i.createElement("link"),Cn(r,"link",t),We(r),i.head.appendChild(r)}}}function aM(t,e,i){ua.S(t,e,i);var r=Cs;if(r&&t){var l=_n(r).hoistableStyles,c=ws(t);e=e||"default";var m=l.get(c);if(!m){var E={loading:0,preload:null};if(m=r.querySelector(Qo(c)))E.loading=5;else{t=O({rel:"stylesheet",href:t,"data-precedence":e},i),(i=pi.get(c))&&Wd(t,i);var L=m=r.createElement("link");We(L),Cn(L,"link",t),L._p=new Promise(function(q,et){L.onload=q,L.onerror=et}),L.addEventListener("load",function(){E.loading|=1}),L.addEventListener("error",function(){E.loading|=2}),E.loading|=4,Uu(m,e,r)}m={type:"stylesheet",instance:m,count:1,state:E},l.set(c,m)}}}function rM(t,e){ua.X(t,e);var i=Cs;if(i&&t){var r=_n(i).hoistableScripts,l=Ds(t),c=r.get(l);c||(c=i.querySelector(Jo(l)),c||(t=O({src:t,async:!0},e),(e=pi.get(l))&&jd(t,e),c=i.createElement("script"),We(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function sM(t,e){ua.M(t,e);var i=Cs;if(i&&t){var r=_n(i).hoistableScripts,l=Ds(t),c=r.get(l);c||(c=i.querySelector(Jo(l)),c||(t=O({src:t,async:!0,type:"module"},e),(e=pi.get(l))&&jd(t,e),c=i.createElement("script"),We(c),Cn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function Tv(t,e,i,r){var l=(l=N.current)?Ko(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=ws(i.href),e=_n(l).hoistableStyles,r=e.get(i),r||(r={type:"style",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=ws(i.href);var c=_n(l).hoistableStyles,m=c.get(t);if(m||(l=l.ownerDocument||l,m={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,m),(c=l.querySelector(Qo(t)))?c._p||(m.instance=c,m.state.loading=5):(c=pi.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},pi.set(t,c)),oM(l,t,c,m.state))),e&&r===null)throw Error(s(528,""));return m}if(e&&r!==null)throw Error(s(529,""));return null;case"script":return e=i.async,i=i.src,typeof i=="string"&&e&&typeof e!="function"&&typeof e!="symbol"?(i=Ds(i),e=_n(l).hoistableScripts,r=e.get(i),r||(r={type:"script",instance:null,count:0,state:null},e.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function ws(t){return'href="'+si(t)+'"'}function Qo(t){return'link[rel="stylesheet"]['+t+"]"}function bv(t){return O({},t,{"data-precedence":t.precedence,precedence:null})}function oM(t,e,i,r){if(e=t.querySelector('link[rel="preload"][as="style"]['+e+"]")){if(e[Fe]!==!0){r.loading=1;return}}else e=t.createElement("link"),e[Fe]=!0,e.onload=e.onerror=Un.bind(null,e),Cn(e,"link",i),We(e),t.head.appendChild(e);r.preload=e,e.addEventListener("load",function(){return r.loading|=1}),e.addEventListener("error",function(){return r.loading|=2})}function Ds(t){return'[src="'+si(t)+'"]'}function Jo(t){return"script[async]"+t}function Av(t,e,i){if(e.count++,e.instance===null)switch(e.type){case"style":var r=t.querySelector('style[data-href~="'+si(i.href)+'"]');if(r)return e.instance=r,We(r),r;var l=O({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),We(r),Cn(r,"style",l),Uu(r,i.precedence,t),e.instance=r;case"stylesheet":l=ws(i.href);var c=t.querySelector(Qo(l));if(c)return e.state.loading|=4,e.instance=c,We(c),c;r=bv(i),(l=pi.get(l))&&Wd(r,l),c=(t.ownerDocument||t).createElement("link"),We(c);var m=c;return m._p=new Promise(function(E,L){m.onload=E,m.onerror=L}),Cn(c,"link",r),e.state.loading|=4,Uu(c,i.precedence,t),e.instance=c;case"script":return c=Ds(i.src),(l=t.querySelector(Jo(c)))?(e.instance=l,We(l),l):(r=i,(l=pi.get(c))&&(r=O({},i),jd(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),We(l),Cn(l,"link",r),t.head.appendChild(l),e.instance=l);case"void":return null;default:throw Error(s(443,e.type))}else e.type==="stylesheet"&&(e.state.loading&4)===0&&(r=e.instance,e.state.loading|=4,Uu(r,i.precedence,t));return e.instance}function Uu(t,e,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,m=0;m<r.length;m++){var E=r[m];if(E.dataset.precedence===e)c=E;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(e=i.nodeType===9?i.head:i,e.insertBefore(t,e.firstChild))}function Wd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.title==null&&(t.title=e.title)}function jd(t,e){t.crossOrigin==null&&(t.crossOrigin=e.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=e.referrerPolicy),t.integrity==null&&(t.integrity=e.integrity)}var Nu=null;function Rv(t,e,i){if(Nu===null){var r=new Map,l=Nu=new Map;l.set(i,r)}else l=Nu,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Xe]||c[Et]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var m=c.getAttribute(e)||"";m=t+m;var E=r.get(m);E?E.push(c):r.set(m,[c])}}return r}function Zd(t,e,i){t=t.ownerDocument||t,t.head.insertBefore(i,e==="title"?t.querySelector("head > title"):null)}function lM(t,e,i){if(i===1||e.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof e.precedence!="string"||typeof e.href!="string"||e.href==="")break;return!0;case"link":if(typeof e.rel!="string"||typeof e.href!="string"||e.href===""||e.onLoad||e.onError)break;switch(e.rel){case"stylesheet":return t=e.disabled,typeof e.precedence=="string"&&t==null;default:return!0}case"script":if(e.async&&typeof e.async!="function"&&typeof e.async!="symbol"&&!e.onLoad&&!e.onError&&e.src&&typeof e.src=="string")return!0}return!1}function Cv(t,e){return t==="img"&&e.src!=null&&e.src!==""&&e.onLoad==null&&e.loading!=="lazy"}function wv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Dv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Uv(t,e){typeof e.decode=="function"&&(t.imgCount++,e.complete||(t.imgBytes+=Dv(e),t.suspenseyImages.push(e)),t=fM.bind(t),e.decode().then(t,t))}function uM(t,e,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=ws(r.href),c=e.querySelector(Qo(l));if(c){e=c._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(t.count++,t=$o.bind(t),e.then(t,t)),i.state.loading|=4,i.instance=c,We(c);return}c=e.ownerDocument||e,r=bv(r),(l=pi.get(l))&&Wd(r,l),c=c.createElement("link"),We(c);var m=c;m._p=new Promise(function(E,L){m.onload=E,m.onerror=L}),Cn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,e),(e=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=$o.bind(t),e.addEventListener("load",i),e.addEventListener("error",i))}}var Lu=0;function cM(t,e){return t.stylesheets&&t.count===0&&zu(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&zu(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+e);0<t.imgBytes&&Lu===0&&(Lu=62500*Cy());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&zu(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>Lu?50:800)+e);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function Nv(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)zu(t,t.stylesheets);else if(t.unsuspend){var e=t.unsuspend;t.unsuspend=null,e()}}}function $o(){this.count--,Nv(this)}function fM(){this.imgCount--,Nv(this)}var Ou=null;function zu(t,e){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Ou=new Map,e.forEach(dM,t),Ou=null,$o.call(t))}function dM(t,e){if(!(e.state.loading&4)){var i=Ou.get(t);if(i)var r=i.get(null);else{i=new Map,Ou.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var m=l[c];(m.nodeName==="LINK"||m.getAttribute("media")!=="not all")&&(i.set(m.dataset.precedence,m),r=m)}r&&i.set(null,r)}l=e.instance,m=l.getAttribute("data-precedence"),c=i.get(m)||r,c===r&&i.set(null,l),i.set(m,l),this.count++,r=$o.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),e.state.loading|=4}}var Us={$$typeof:dt,Provider:null,Consumer:null,_currentValue:re,_currentValue2:re,_threadCount:0};function hM(t,e,i,r,l,c,m,E,L){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=po(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=po(0),this.hiddenUpdates=po(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=m,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=L,this.transitionTypes=null,this.incompleteTransitions=new Map}function Lv(t,e,i,r,l,c,m,E,L,q,et,ft){return t=new hM(t,e,i,m,L,q,et,ft,E),e=1,c===!0&&(e|=24),c=Gn(3,null,null,e),t.current=c,c.stateNode=t,e=cf(),e.refCount++,t.pooledCache=e,e.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:e},pf(c),t}function Ov(t){return t?(t=is,t):is}function zv(t,e,i,r,l,c){l=Ov(l),r.context===null?r.context=l:r.pendingContext=l,r=za(e),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=Pa(t,r,e),i!==null&&(qn(i,t,e),Do(i,t,e))}function Pv(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<e?i:e}}function Kd(t,e){Pv(t,e),(t=t.alternate)&&Pv(t,e)}function Iv(t){if(t.tag===13||t.tag===31){var e=gr(t,67108864);e!==null&&qn(e,t,67108864),Kd(t,67108864)}}function Bv(t){if(t.tag===13||t.tag===31){var e=ni();e=nt(e);var i=gr(t,e);i!==null&&qn(i,t,e),Kd(t,e)}}var Ns=!0;function pM(t,e,i,r){var l=At.T;At.T=null;var c=It.p;try{It.p=2,Qd(t,e,i,r)}finally{It.p=c,At.T=l}}function mM(t,e,i,r){var l=At.T;At.T=null;var c=It.p;try{It.p=8,Qd(t,e,i,r)}finally{It.p=c,At.T=l}}function Qd(t,e,i,r){if(Ns){var l=Jd(r);if(l===null)Nd(t,e,r,Pu,i),Hv(t,r);else if(_M(l,t,e,i,r))r.stopPropagation();else if(Hv(t,r),e&4&&-1<gM.indexOf(t)){for(;l!==null;){var c=Ze(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var m=Di(c.pendingLanes);if(m!==0){var E=c;for(E.pendingLanes|=2,E.entangledLanes|=2;m;){var L=1<<31-Dn(m);E.entanglements[1]|=L,m&=~L}Gi(c),(De&6)===0&&(yu=H()+500,Yo(0))}}break;case 31:case 13:E=gr(c,2),E!==null&&qn(E,c,2),Tu(),Kd(c,2)}if(c=Jd(r),c===null&&Nd(t,e,r,Pu,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else Nd(t,e,r,null,i)}}function Jd(t){return t=Pc(t),$d(t)}var Pu=null;function $d(t){if(Pu=null,t=Yt(t),t!==null){var e=f(t);if(e===null)t=null;else{var i=e.tag;if(i===13){if(t=d(e),t!==null)return t;t=null}else if(i===31){if(t=h(e),t!==null)return t;t=null}else if(i===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null)}}return Pu=t,null}function Fv(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Lt()){case ot:return 2;case _t:return 8;case Ot:case Pt:return 32;case se:return 268435456;default:return 32}default:return 32}}var th=!1,ja=null,Za=null,Ka=null,tl=new Map,el=new Map,Qa=[],gM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function Hv(t,e){switch(t){case"focusin":case"focusout":ja=null;break;case"dragenter":case"dragleave":Za=null;break;case"mouseover":case"mouseout":Ka=null;break;case"pointerover":case"pointerout":tl.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":el.delete(e.pointerId)}}function nl(t,e,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:e,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},e!==null&&(e=Ze(e),e!==null&&Iv(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,l!==null&&e.indexOf(l)===-1&&e.push(l),t)}function _M(t,e,i,r,l){switch(e){case"focusin":return ja=nl(ja,t,e,i,r,l),!0;case"dragenter":return Za=nl(Za,t,e,i,r,l),!0;case"mouseover":return Ka=nl(Ka,t,e,i,r,l),!0;case"pointerover":var c=l.pointerId;return tl.set(c,nl(tl.get(c)||null,t,e,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,el.set(c,nl(el.get(c)||null,t,e,i,r,l)),!0}return!1}function Gv(t){var e=Yt(t.target);if(e!==null){var i=f(e);if(i!==null){if(e=i.tag,e===13){if(e=d(i),e!==null){t.blockedOn=e,yt(t.priority,function(){Bv(i)});return}}else if(e===31){if(e=h(i),e!==null){t.blockedOn=e,yt(t.priority,function(){Bv(i)});return}}else if(e===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Iu(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var i=Jd(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);zc=r,i.target.dispatchEvent(r),zc=null}else return e=Ze(i),e!==null&&Iv(e),t.blockedOn=i,!1;e.shift()}return!0}function Vv(t,e,i){Iu(t)&&i.delete(e)}function vM(){th=!1,ja!==null&&Iu(ja)&&(ja=null),Za!==null&&Iu(Za)&&(Za=null),Ka!==null&&Iu(Ka)&&(Ka=null),tl.forEach(Vv),el.forEach(Vv)}function Bu(t,e){t.blockedOn===e&&(t.blockedOn=null,th||(th=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,vM)))}var Fu=null;function Xv(t){Fu!==t&&(Fu=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){Fu===t&&(Fu=null);for(var e=0;e<t.length;e+=3){var i=t[e],r=t[e+1],l=t[e+2];if(typeof r!="function"){if($d(r||i)===null)continue;break}var c=Ze(i);c!==null&&(t.splice(e,3),e-=3,zf(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function Ls(t){function e(L){return Bu(L,t)}ja!==null&&Bu(ja,t),Za!==null&&Bu(Za,t),Ka!==null&&Bu(Ka,t),tl.forEach(e),el.forEach(e);for(var i=0;i<Qa.length;i++){var r=Qa[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<Qa.length&&(i=Qa[0],i.blockedOn===null);)Gv(i),i.blockedOn===null&&Qa.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],m=l[Dt]||null;if(typeof c=="function")m||Xv(i);else if(m){var E=null;if(c&&c.hasAttribute("formAction")){if(l=c,m=c[Dt]||null)E=m.formAction;else if($d(l)!==null)continue}else E=m.action;typeof E=="function"?i[r+1]=E:(i.splice(r,3),r-=3),Xv(i)}}}function kv(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(m){return l=m})},focusReset:"manual",scroll:"manual"})}function e(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",e),navigation.addEventListener("navigateerror",e),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",e),navigation.removeEventListener("navigateerror",e),l!==null&&(l(),l=null)}}}function eh(t){this._internalRoot=t}Hu.prototype.render=eh.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(s(409));var i=e.current,r=ni();zv(i,r,t,e,null,null)},Hu.prototype.unmount=eh.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;zv(t.current,2,null,t,null,null),Tu(),e[Jt]=null}};function Hu(t){this._internalRoot=t}Hu.prototype.unstable_scheduleHydration=function(t){if(t){var e=K();t={blockedOn:null,target:t,priority:e};for(var i=0;i<Qa.length&&e!==0&&e<Qa[i].priority;i++);Qa.splice(i,0,t),i===0&&Gv(t)}};var qv=n.version;if(qv!=="19.3.1")throw Error(s(527,qv,"19.3.1"));It.findDOMNode=function(t){var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=_(e),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var SM={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:At,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Gu=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Gu.isDisabled&&Gu.supportsFiber)try{Te=Gu.inject(SM),Ye=Gu}catch{}}return al.createRoot=function(t,e){if(!u(t))throw Error(s(299));var i=!1,r="",l=Og,c=zg,m=Pg;return e!=null&&(e.unstable_strictMode===!0&&(i=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onUncaughtError!==void 0&&(l=e.onUncaughtError),e.onCaughtError!==void 0&&(c=e.onCaughtError),e.onRecoverableError!==void 0&&(m=e.onRecoverableError)),e=Lv(t,1,!1,null,null,i,r,null,l,c,m,kv),t[Jt]=e.current,Ud(t),new eh(e)},al.hydrateRoot=function(t,e,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=Og,m=zg,E=Pg,L=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(m=i.onCaughtError),i.onRecoverableError!==void 0&&(E=i.onRecoverableError),i.formState!==void 0&&(L=i.formState)),e=Lv(t,1,!0,e,i??null,r,l,L,c,m,E,kv),e.context=Ov(null),i=e.current,r=ni(),r=nt(r),l=za(r),l.callback=null,Pa(i,l,r),i=r,e.current.lanes=i,hr(e,i),Gi(e),t[Jt]=e.current,Ud(t),new Hu(e)},al.version="19.3.1",al}var e0;function wM(){if(e0)return ah.exports;e0=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(n){console.error(n)}}return o(),ah.exports=CM(),ah.exports}var DM=wM();const UM=iS(DM),n0=o=>{let n;const a=new Set,s=(_,v)=>{const g=typeof _=="function"?_(n):_;if(!Object.is(g,n)){const x=n;n=v??(typeof g!="object"||g===null)?g:Object.assign({},n,g),a.forEach(M=>M(n,x))}},u=()=>n,h={setState:s,getState:u,getInitialState:()=>p,subscribe:_=>(a.add(_),()=>a.delete(_))},p=n=o(s,u,h);return h},NM=(o=>o?n0(o):n0),LM=o=>o;function OM(o,n=LM){const a=hc.useSyncExternalStore(o.subscribe,hc.useCallback(()=>n(o.getState()),[o,n]),()=>n(o.getInitialState()));return hc.useDebugValue(a),a}const zM=o=>{const n=NM(o),a=s=>OM(n,s);return Object.assign(a,n),a},PM=(o=>zM);function IM(o,n){let a;try{a=o()}catch{return}return{getItem:u=>{var f;const d=p=>p===null?null:JSON.parse(p,void 0),h=(f=a.getItem(u))!=null?f:null;return Cp(h)?h.then(d):d(h)},setItem:(u,f)=>a.setItem(u,JSON.stringify(f,void 0)),removeItem:u=>a.removeItem(u)}}const Cp=o=>typeof(o==null?void 0:o.then)=="function",BM=o=>({then(n){return n?wp(n)(o):this}}),wp=o=>n=>{try{const a=o(n);return Cp(a)?a:BM(a)}catch(a){return{then(s,u){return u?wp(u)(a):this}}}},FM=(o,n)=>(a,s,u)=>{let f={storage:IM(()=>window.localStorage),partialize:y=>y,version:0,merge:(y,S)=>({...S,...y}),...n},d=!1,h=0;const p=new Set,_=new Set;let v=f.storage;if(!v)return o((...y)=>{console.warn(`[zustand persist middleware] Unable to update item '${f.name}', the given storage is currently unavailable.`),a(...y)},s,u);const g=()=>{const y=f.partialize({...s()});return v.setItem(f.name,{state:y,version:f.version})},x=u.setState;u.setState=(...y)=>(x(...y),g());const M=o((...y)=>(a(...y),g()),s,u);u.getInitialState=()=>M;let b;const w=()=>{var y,S;if(!v)return;const P=++h;d=!1,p.forEach(D=>{var j;return D((j=s())!=null?j:M)});const z=((S=f.onRehydrateStorage)==null?void 0:S.call(f,(y=s())!=null?y:M))||void 0;return wp(v.getItem.bind(v))(f.name).then(D=>{if(D)if(typeof D.version=="number"&&D.version!==f.version){if(f.migrate){const j=f.migrate(D.state,D.version);return Cp(j)?j.then(G=>[!0,G]):[!0,j]}console.error("State loaded from storage couldn't be migrated since no migrate function was provided")}else return[!1,D.state];return[!1,void 0]}).then(D=>{var j;if(P!==h)return;const[G,O]=D;if(b=f.merge(O,(j=s())!=null?j:M),a(b,!0),G)return g()}).then(()=>{P===h&&(z==null||z(s(),void 0),b=s(),d=!0,_.forEach(D=>D(b)))}).then(()=>{},D=>{P===h&&(z==null||z(void 0,D))})};return u.persist={setOptions:y=>{f={...f,...y},y.storage&&(v=y.storage)},clearStorage:()=>{++h,v==null||v.removeItem(f.name)},getOptions:()=>f,rehydrate:()=>{try{return Promise.resolve(w())}catch(y){return Promise.reject(y)}},hasHydrated:()=>d,onHydrate:y=>(p.add(y),()=>{p.delete(y)}),onFinishHydration:y=>(_.add(y),()=>{_.delete(y)})},f.skipHydration||w(),b||M},HM=FM,GM={clicksPerClick:1,clicksPerSecond:0},Dp=[{id:"better-petting",name:"Better Petting Technique",description:"Get 2 cats per click",cost:50,level:1,effect:o=>({...o,clicksPerClick:2})},{id:"auto-petter",name:"Auto Petter",description:"Get 1 cat per second automatically",cost:100,level:1,effect:o=>({...o,clicksPerSecond:o.clicksPerSecond+1})},{id:"petting-glove",name:"Petting Glove",description:"Get 5 cats per click",cost:500,requires:"better-petting",level:1,effect:o=>({...o,clicksPerClick:5})},{id:"catnip",name:"Premium Catnip",description:"Double your current passive cat income per second",cost:1e3,requires:"auto-petter",level:1,effect:o=>({...o,clicksPerSecond:o.clicksPerSecond*2})},{id:"laser-pointer",name:"Laser Pointer",description:"Get 10 cats per click",cost:2e3,requires:"petting-glove",level:1,effect:o=>({...o,clicksPerClick:10})}],aS=new Map(Dp.map(o=>[o.id,o]));function Fh(o){const n=new Set(o);return Dp.reduce((a,s)=>n.has(s.id)?s.effect(a):a,GM)}const VM="/assets/sounds/click.m4a",XM=57.6;let Qs=null,pc=null,Yn=null,Up=!1;const kM=fetch(VM).then(o=>o.arrayBuffer());function rS(){!Qs||!pc||Yn||(Yn=Qs.createBufferSource(),Yn.buffer=pc,Yn.loop=!0,Yn.loopEnd=Math.min(XM,pc.duration),Yn.connect(Qs.destination),Yn.start())}function yc(){Qs||(Qs=new AudioContext,window.removeEventListener("pointerdown",yc),window.removeEventListener("keydown",yc),kM.then(o=>Qs.decodeAudioData(o)).then(o=>{pc=o,Up&&rS()}).catch(o=>console.warn("Could not load music:",o)))}window.addEventListener("pointerdown",yc);window.addEventListener("keydown",yc);function qM(){Up=!0,rS()}function YM(){Up=!1,Yn==null||Yn.stop(),Yn==null||Yn.disconnect(),Yn=null}const i0=new Audio("/assets/sounds/purr.mp3");function WM(){i0.currentTime=0,i0.play().catch(o=>console.warn("Could not play purr:",o))}const jM=2e3,sS=()=>({clicks:0,lifetimeClicks:0,firstClickTime:null,lastSaved:Date.now(),purchasedUpgradeIds:[]}),a0=()=>({...sS(),...Fh([]),isSpinning:!1}),Vu=o=>typeof o=="number"&&Number.isFinite(o)&&o>=0;function ZM(o){const n=sS();if(typeof o!="object"||o===null)return n;const a=o,s=Array.isArray(a.purchasedUpgradeIds)?a.purchasedUpgradeIds:[],u=[...new Set(s.filter(f=>typeof f=="string"&&aS.has(f)))];return{clicks:Vu(a.clicks)?a.clicks:n.clicks,lifetimeClicks:Vu(a.lifetimeClicks)?a.lifetimeClicks:n.lifetimeClicks,firstClickTime:Vu(a.firstClickTime)?a.firstClickTime:null,lastSaved:Vu(a.lastSaved)?Math.min(a.lastSaved,Date.now()):n.lastSaved,purchasedUpgradeIds:u}}let lh;const ki=PM()(HM((o,n)=>{const a=()=>{window.clearTimeout(lh),YM(),o({isSpinning:!1})},s=()=>{qM(),n().isSpinning||o({isSpinning:!0}),window.clearTimeout(lh),lh=window.setTimeout(a,jM)},u=f=>{const{lastSaved:d,clicksPerSecond:h}=n(),p=Math.max(0,f-d)/1e3*h;return o(_=>({clicks:_.clicks+p,lifetimeClicks:_.lifetimeClicks+p,lastSaved:f})),p};return{...a0(),incrementClicks:()=>{const f=Date.now();o(d=>({clicks:d.clicks+d.clicksPerClick,lifetimeClicks:d.lifetimeClicks+d.clicksPerClick,firstClickTime:d.firstClickTime??f})),s()},collectPassiveIncome:()=>n().clicksPerSecond<=0?0:(s(),u(Date.now())),purchaseUpgrade:f=>{const d=aS.get(f),h=n();if(!d||h.purchasedUpgradeIds.includes(f)||d.requires&&!h.purchasedUpgradeIds.includes(d.requires)||h.clicks<d.cost)return!1;u(Date.now());const p=[...n().purchasedUpgradeIds,f];return o(_=>({clicks:_.clicks-d.cost,purchasedUpgradeIds:p,...Fh(p)})),!0},resetGame:()=>{a(),o(a0())}}},{name:"cat-clicker-storage",version:1,partialize:o=>({clicks:o.clicks,lifetimeClicks:o.lifetimeClicks,firstClickTime:o.firstClickTime,lastSaved:o.lastSaved,purchasedUpgradeIds:o.purchasedUpgradeIds}),migrate:(o,n)=>{if(n===0&&typeof o=="object"&&o!==null){const a=o,s=Array.isArray(a.upgrades)?a.upgrades.filter(u=>typeof u=="object"&&u!==null&&u.purchased===!0).map(u=>u.id):[];return{...o,purchasedUpgradeIds:s}}return o},merge:(o,n)=>{const a=ZM(o);return{...n,...a,...Fh(a.purchasedUpgradeIds)}}})),KM=()=>{const{clicks:o,clicksPerClick:n,clicksPerSecond:a,firstClickTime:s,lifetimeClicks:u}=ki(),[f,d]=_a.useState(0);_a.useEffect(()=>{const p=()=>{if(s&&u>0){const v=(Date.now()-s)/1e3;v>=1?d(u/v):d(0)}};p();const _=setInterval(p,1e3);return()=>clearInterval(_)},[u,s]);const h=()=>{if(!s)return"00:00:00";const p=Math.floor((Date.now()-s)/1e3),_=Math.floor(p/3600),v=Math.floor(p%3600/60),g=p%60;return`${_.toString().padStart(2,"0")}:${v.toString().padStart(2,"0")}:${g.toString().padStart(2,"0")}`};return Zt.jsxs("header",{className:"mb-8",children:[Zt.jsx("h1",{className:"text-3xl font-bold text-center mb-6 text-purple-200",children:"OIIAIOOOOOIAI"}),Zt.jsxs("div",{className:"grid grid-cols-6 gap-4 max-w-4xl mx-auto",children:[Zt.jsxs("div",{className:"flex flex-col items-center",children:[Zt.jsx("span",{className:"text-purple-300 text-sm mb-1 h-8 flex items-center",children:"Cats"}),Zt.jsx("span",{className:"text-purple-100 text-xl font-bold",children:Math.floor(o)})]}),Zt.jsxs("div",{className:"flex flex-col items-center",children:[Zt.jsx("span",{className:"text-purple-300 text-sm mb-1 h-8 flex items-center",children:"Cats Per Click"}),Zt.jsx("span",{className:"text-purple-100 text-xl font-bold",children:n})]}),Zt.jsxs("div",{className:"flex flex-col items-center",children:[Zt.jsxs("span",{className:"text-purple-300 text-sm mb-1 h-8 flex items-center text-center",children:["Passive Cat",Zt.jsx("br",{}),"Income"]}),Zt.jsx("span",{className:"text-purple-100 text-xl font-bold",children:a})]}),Zt.jsxs("div",{className:"flex flex-col items-center",children:[Zt.jsx("span",{className:"text-purple-300 text-sm mb-1 h-8 flex items-center",children:"Lifetime Cats"}),Zt.jsx("span",{className:"text-purple-100 text-xl font-bold",children:Math.floor(u)})]}),Zt.jsxs("div",{className:"flex flex-col items-center",children:[Zt.jsx("span",{className:"text-purple-300 text-sm mb-1 h-8 flex items-center",children:"Cats/sec (avg)"}),Zt.jsx("span",{className:"text-purple-100 text-xl font-bold",children:f.toFixed(1)})]}),Zt.jsxs("div",{className:"flex flex-col items-center",children:[Zt.jsx("span",{className:"text-purple-300 text-sm mb-1 h-8 flex items-center",children:"Time Elapsed"}),Zt.jsx("span",{className:"text-purple-100 text-xl font-bold",children:h()})]})]})]})},QM=()=>{const o=ki(d=>d.incrementClicks),n=ki(d=>d.isSpinning),a=ki(d=>d.purchasedUpgradeIds.includes("petting-glove")),s=()=>{o()},f=n?a?"/assets/gifs/spin-loop.gif":"/assets/gifs/spin-loop-slow.gif":"/assets/gifs/cat.gif";return Zt.jsx("div",{className:"flex justify-center my-8",children:Zt.jsx("div",{className:`cursor-pointer transition-transform ${n?"scale-110":"hover:scale-105"}`,onClick:s,children:Zt.jsx("img",{src:f,alt:"Clickable Cat",className:`w-48 h-48 ${n?"drop-shadow-[0_0_15px_rgba(255,255,255,0.5)]":""}`})})})},JM=({upgrade:o,purchased:n})=>{const a=ki(d=>d.clicks>=o.cost),s=ki(d=>d.purchaseUpgrade),u=n||!a,f=()=>{u||s(o.id)&&WM()};return Zt.jsxs("div",{className:`p-4 rounded-lg transition-all duration-200 ${n?"bg-green-900/50 cursor-default":u?"bg-gray-800/50 opacity-75 cursor-not-allowed":"bg-purple-900/50 hover:bg-purple-800/50 cursor-pointer"} mb-2 border border-purple-500/30`,onClick:f,children:[Zt.jsxs("div",{className:"flex justify-between items-center",children:[Zt.jsxs("div",{children:[Zt.jsx("h3",{className:"text-lg font-bold text-purple-200",children:o.name}),Zt.jsxs("p",{className:"text-sm text-purple-300/75",children:["Level: ",o.level]})]}),Zt.jsx("div",{className:"text-right",children:Zt.jsx("p",{className:`text-lg font-semibold ${n?"text-green-400":u?"text-red-400":"text-green-400"}`,children:n?"Purchased":`${o.cost} cats`})})]}),Zt.jsx("p",{className:"text-sm text-purple-400/90 mt-1",children:o.description})]})},$M=()=>{const o=ki(s=>s.purchasedUpgradeIds),n=new Set(o),a=Dp.filter(s=>!s.requires||n.has(s.requires));return Zt.jsxs("div",{className:"bg-gray-900/80 rounded-lg p-6 backdrop-blur-sm",children:[Zt.jsx("h2",{className:"text-2xl font-bold mb-4 text-center text-pink-400",children:"Cat Premium Enhancements Shop"}),Zt.jsx("div",{className:"space-y-3",children:a.map(s=>Zt.jsx(JM,{upgrade:s,purchased:n.has(s.id)},s.id))})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Np="173",tE=0,r0=1,eE=2,oS=1,nE=2,ma=3,ur=0,Wn=1,ga=2,sr=0,Js=1,s0=2,o0=3,l0=4,iE=5,Vr=100,aE=101,rE=102,sE=103,oE=104,lE=200,uE=201,cE=202,fE=203,Hh=204,Gh=205,dE=206,hE=207,pE=208,mE=209,gE=210,_E=211,vE=212,SE=213,xE=214,Vh=0,Xh=1,kh=2,eo=3,qh=4,Yh=5,Wh=6,jh=7,lS=0,yE=1,ME=2,or=0,EE=1,TE=2,bE=3,AE=4,RE=5,CE=6,wE=7,uS=300,no=301,io=302,Zh=303,Kh=304,bc=306,Qh=1e3,kr=1001,Jh=1002,wi=1003,DE=1004,Xu=1005,Xi=1006,uh=1007,qr=1008,Ma=1009,cS=1010,fS=1011,dl=1012,Lp=1013,Yr=1014,va=1015,pl=1016,Op=1017,zp=1018,ao=1020,dS=35902,hS=1021,pS=1022,Ci=1023,mS=1024,gS=1025,$s=1026,ro=1027,_S=1028,Pp=1029,vS=1030,Ip=1031,Bp=1033,mc=33776,gc=33777,_c=33778,vc=33779,$h=35840,tp=35841,ep=35842,np=35843,ip=36196,ap=37492,rp=37496,sp=37808,op=37809,lp=37810,up=37811,cp=37812,fp=37813,dp=37814,hp=37815,pp=37816,mp=37817,gp=37818,_p=37819,vp=37820,Sp=37821,Sc=36492,xp=36494,yp=36495,SS=36283,Mp=36284,Ep=36285,Tp=36286,UE=3200,NE=3201,LE=0,OE=1,rr="",gi="srgb",so="srgb-linear",Mc="linear",Be="srgb",Os=7680,u0=519,zE=512,PE=513,IE=514,xS=515,BE=516,FE=517,HE=518,GE=519,c0=35044,f0="300 es",Sa=2e3,Ec=2001;class lo{addEventListener(n,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[n]===void 0&&(s[n]=[]),s[n].indexOf(a)===-1&&s[n].push(a)}hasEventListener(n,a){const s=this._listeners;return s===void 0?!1:s[n]!==void 0&&s[n].indexOf(a)!==-1}removeEventListener(n,a){const s=this._listeners;if(s===void 0)return;const u=s[n];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(n){const a=this._listeners;if(a===void 0)return;const s=a[n.type];if(s!==void 0){n.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,n);n.target=null}}}const Ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let d0=1234567;const cl=Math.PI/180,hl=180/Math.PI;function uo(){const o=Math.random()*4294967295|0,n=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Ln[o&255]+Ln[o>>8&255]+Ln[o>>16&255]+Ln[o>>24&255]+"-"+Ln[n&255]+Ln[n>>8&255]+"-"+Ln[n>>16&15|64]+Ln[n>>24&255]+"-"+Ln[a&63|128]+Ln[a>>8&255]+"-"+Ln[a>>16&255]+Ln[a>>24&255]+Ln[s&255]+Ln[s>>8&255]+Ln[s>>16&255]+Ln[s>>24&255]).toLowerCase()}function Me(o,n,a){return Math.max(n,Math.min(a,o))}function Fp(o,n){return(o%n+n)%n}function VE(o,n,a,s,u){return s+(o-n)*(u-s)/(a-n)}function XE(o,n,a){return o!==n?(a-o)/(n-o):0}function fl(o,n,a){return(1-a)*o+a*n}function kE(o,n,a,s){return fl(o,n,1-Math.exp(-a*s))}function qE(o,n=1){return n-Math.abs(Fp(o,n*2)-n)}function YE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*(3-2*o))}function WE(o,n,a){return o<=n?0:o>=a?1:(o=(o-n)/(a-n),o*o*o*(o*(o*6-15)+10))}function jE(o,n){return o+Math.floor(Math.random()*(n-o+1))}function ZE(o,n){return o+Math.random()*(n-o)}function KE(o){return o*(.5-Math.random())}function QE(o){o!==void 0&&(d0=o);let n=d0+=1831565813;return n=Math.imul(n^n>>>15,n|1),n^=n+Math.imul(n^n>>>7,n|61),((n^n>>>14)>>>0)/4294967296}function JE(o){return o*cl}function $E(o){return o*hl}function tT(o){return(o&o-1)===0&&o!==0}function eT(o){return Math.pow(2,Math.ceil(Math.log(o)/Math.LN2))}function nT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function iT(o,n,a,s,u){const f=Math.cos,d=Math.sin,h=f(a/2),p=d(a/2),_=f((n+s)/2),v=d((n+s)/2),g=f((n-s)/2),x=d((n-s)/2),M=f((s-n)/2),b=d((s-n)/2);switch(u){case"XYX":o.set(h*v,p*g,p*x,h*_);break;case"YZY":o.set(p*x,h*v,p*g,h*_);break;case"ZXZ":o.set(p*g,p*x,h*v,h*_);break;case"XZX":o.set(h*v,p*b,p*M,h*_);break;case"YXY":o.set(p*M,h*v,p*b,h*_);break;case"ZYZ":o.set(p*b,p*M,h*v,h*_);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+u)}}function js(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function Fn(o,n){switch(n.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}const ch={DEG2RAD:cl,RAD2DEG:hl,generateUUID:uo,clamp:Me,euclideanModulo:Fp,mapLinear:VE,inverseLerp:XE,lerp:fl,damp:kE,pingpong:qE,smoothstep:YE,smootherstep:WE,randInt:jE,randFloat:ZE,randFloatSpread:KE,seededRandom:QE,degToRad:JE,radToDeg:$E,isPowerOfTwo:tT,ceilPowerOfTwo:eT,floorPowerOfTwo:nT,setQuaternionFromProperEuler:iT,normalize:Fn,denormalize:js};class Ve{constructor(n=0,a=0){Ve.prototype.isVector2=!0,this.x=n,this.y=a}get width(){return this.x}set width(n){this.x=n}get height(){return this.y}set height(n){this.y=n}set(n,a){return this.x=n,this.y=a,this}setScalar(n){return this.x=n,this.y=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y)}copy(n){return this.x=n.x,this.y=n.y,this}add(n){return this.x+=n.x,this.y+=n.y,this}addScalar(n){return this.x+=n,this.y+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this}subScalar(n){return this.x-=n,this.y-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this}multiply(n){return this.x*=n.x,this.y*=n.y,this}multiplyScalar(n){return this.x*=n,this.y*=n,this}divide(n){return this.x/=n.x,this.y/=n.y,this}divideScalar(n){return this.multiplyScalar(1/n)}applyMatrix3(n){const a=this.x,s=this.y,u=n.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this}clamp(n,a){return this.x=Me(this.x,n.x,a.x),this.y=Me(this.y,n.y,a.y),this}clampScalar(n,a){return this.x=Me(this.x,n,a),this.y=Me(this.y,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(n){return this.x*n.x+this.y*n.y}cross(n){return this.x*n.y-this.y*n.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Me(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y;return a*a+s*s}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this}equals(n){return n.x===this.x&&n.y===this.y}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this}rotateAround(n,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-n.x,d=this.y-n.y;return this.x=f*s-d*u+n.x,this.y=f*u+d*s+n.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ce{constructor(n,a,s,u,f,d,h,p,_){ce.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,p,_)}set(n,a,s,u,f,d,h,p,_){const v=this.elements;return v[0]=n,v[1]=u,v[2]=h,v[3]=a,v[4]=f,v[5]=p,v[6]=s,v[7]=d,v[8]=_,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(n,a,s){return n.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(n){const a=n.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],p=s[6],_=s[1],v=s[4],g=s[7],x=s[2],M=s[5],b=s[8],w=u[0],y=u[3],S=u[6],P=u[1],z=u[4],D=u[7],j=u[2],G=u[5],O=u[8];return f[0]=d*w+h*P+p*j,f[3]=d*y+h*z+p*G,f[6]=d*S+h*D+p*O,f[1]=_*w+v*P+g*j,f[4]=_*y+v*z+g*G,f[7]=_*S+v*D+g*O,f[2]=x*w+M*P+b*j,f[5]=x*y+M*z+b*G,f[8]=x*S+M*D+b*O,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[3]*=n,a[6]*=n,a[1]*=n,a[4]*=n,a[7]*=n,a[2]*=n,a[5]*=n,a[8]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],p=n[6],_=n[7],v=n[8];return a*d*v-a*h*_-s*f*v+s*h*p+u*f*_-u*d*p}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],p=n[6],_=n[7],v=n[8],g=v*d-h*_,x=h*p-v*f,M=_*f-d*p,b=a*g+s*x+u*M;if(b===0)return this.set(0,0,0,0,0,0,0,0,0);const w=1/b;return n[0]=g*w,n[1]=(u*_-v*s)*w,n[2]=(h*s-u*d)*w,n[3]=x*w,n[4]=(v*a-u*p)*w,n[5]=(u*f-h*a)*w,n[6]=M*w,n[7]=(s*p-_*a)*w,n[8]=(d*a-s*f)*w,this}transpose(){let n;const a=this.elements;return n=a[1],a[1]=a[3],a[3]=n,n=a[2],a[2]=a[6],a[6]=n,n=a[5],a[5]=a[7],a[7]=n,this}getNormalMatrix(n){return this.setFromMatrix4(n).invert().transpose()}transposeIntoArray(n){const a=this.elements;return n[0]=a[0],n[1]=a[3],n[2]=a[6],n[3]=a[1],n[4]=a[4],n[5]=a[7],n[6]=a[2],n[7]=a[5],n[8]=a[8],this}setUvTransform(n,a,s,u,f,d,h){const p=Math.cos(f),_=Math.sin(f);return this.set(s*p,s*_,-s*(p*d+_*h)+d+n,-u*_,u*p,-u*(-_*d+p*h)+h+a,0,0,1),this}scale(n,a){return this.premultiply(fh.makeScale(n,a)),this}rotate(n){return this.premultiply(fh.makeRotation(-n)),this}translate(n,a){return this.premultiply(fh.makeTranslation(n,a)),this}makeTranslation(n,a){return n.isVector2?this.set(1,0,n.x,0,1,n.y,0,0,1):this.set(1,0,n,0,1,a,0,0,1),this}makeRotation(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(n,a){return this.set(n,0,0,0,a,0,0,0,1),this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<9;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n}clone(){return new this.constructor().fromArray(this.elements)}}const fh=new ce;function yS(o){for(let n=o.length-1;n>=0;--n)if(o[n]>=65535)return!0;return!1}function Tc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function aT(){const o=Tc("canvas");return o.style.display="block",o}const h0={};function Zs(o){o in h0||(h0[o]=!0,console.warn(o))}function rT(o,n,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(n,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}function sT(o){const n=o.elements;n[2]=.5*n[2]+.5*n[3],n[6]=.5*n[6]+.5*n[7],n[10]=.5*n[10]+.5*n[11],n[14]=.5*n[14]+.5*n[15]}function oT(o){const n=o.elements;n[11]===-1?(n[10]=-n[10]-1,n[14]=-n[14]):(n[10]=-n[10],n[14]=-n[14]+1)}const p0=new ce().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),m0=new ce().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lT(){const o={enabled:!0,workingColorSpace:so,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===Be&&(u.r=ya(u.r),u.g=ya(u.g),u.b=ya(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Be&&(u.r=to(u.r),u.g=to(u.g),u.b=to(u.b))),u},fromWorkingColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},toWorkingColorSpace:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===rr?Mc:this.spaces[u].transfer},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[f].toXYZ).multiply(this.spaces[d].fromXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},n=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[so]:{primaries:n,whitePoint:s,transfer:Mc,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:gi},outputColorSpaceConfig:{drawingBufferColorSpace:gi}},[gi]:{primaries:n,whitePoint:s,transfer:Be,toXYZ:p0,fromXYZ:m0,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:gi}}}),o}const we=lT();function ya(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function to(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let zs;class uT{static getDataURL(n){if(/^data:/i.test(n.src)||typeof HTMLCanvasElement>"u")return n.src;let a;if(n instanceof HTMLCanvasElement)a=n;else{zs===void 0&&(zs=Tc("canvas")),zs.width=n.width,zs.height=n.height;const s=zs.getContext("2d");n instanceof ImageData?s.putImageData(n,0,0):s.drawImage(n,0,0,n.width,n.height),a=zs}return a.toDataURL("image/png")}static sRGBToLinear(n){if(typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap){const a=Tc("canvas");a.width=n.width,a.height=n.height;const s=a.getContext("2d");s.drawImage(n,0,0,n.width,n.height);const u=s.getImageData(0,0,n.width,n.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=ya(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(n.data){const a=n.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(ya(a[s]/255)*255):a[s]=ya(a[s]);return{data:a,width:n.width,height:n.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),n}}let cT=0;class MS{constructor(n=null){this.isSource=!0,Object.defineProperty(this,"id",{value:cT++}),this.uuid=uo(),this.data=n,this.dataReady=!0,this.version=0}set needsUpdate(n){n===!0&&this.version++}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.images[this.uuid]!==void 0)return n.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(dh(u[d].image)):f.push(dh(u[d]))}else f=dh(u);s.url=f}return a||(n.images[this.uuid]=s),s}}function dh(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?uT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let fT=0;class jn extends lo{constructor(n=jn.DEFAULT_IMAGE,a=jn.DEFAULT_MAPPING,s=kr,u=kr,f=Xi,d=qr,h=Ci,p=Ma,_=jn.DEFAULT_ANISOTROPY,v=rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fT++}),this.uuid=uo(),this.name="",this.source=new MS(n),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=_,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(n=null){this.source.data=n}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(n){return this.name=n.name,this.source=n.source,this.mipmaps=n.mipmaps.slice(0),this.mapping=n.mapping,this.channel=n.channel,this.wrapS=n.wrapS,this.wrapT=n.wrapT,this.magFilter=n.magFilter,this.minFilter=n.minFilter,this.anisotropy=n.anisotropy,this.format=n.format,this.internalFormat=n.internalFormat,this.type=n.type,this.offset.copy(n.offset),this.repeat.copy(n.repeat),this.center.copy(n.center),this.rotation=n.rotation,this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrix.copy(n.matrix),this.generateMipmaps=n.generateMipmaps,this.premultiplyAlpha=n.premultiplyAlpha,this.flipY=n.flipY,this.unpackAlignment=n.unpackAlignment,this.colorSpace=n.colorSpace,this.renderTarget=n.renderTarget,this.isRenderTargetTexture=n.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(n.userData)),this.needsUpdate=!0,this}toJSON(n){const a=n===void 0||typeof n=="string";if(!a&&n.textures[this.uuid]!==void 0)return n.textures[this.uuid];const s={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(n).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(n.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(n){if(this.mapping!==uS)return n;if(n.applyMatrix3(this.matrix),n.x<0||n.x>1)switch(this.wrapS){case Qh:n.x=n.x-Math.floor(n.x);break;case kr:n.x=n.x<0?0:1;break;case Jh:Math.abs(Math.floor(n.x)%2)===1?n.x=Math.ceil(n.x)-n.x:n.x=n.x-Math.floor(n.x);break}if(n.y<0||n.y>1)switch(this.wrapT){case Qh:n.y=n.y-Math.floor(n.y);break;case kr:n.y=n.y<0?0:1;break;case Jh:Math.abs(Math.floor(n.y)%2)===1?n.y=Math.ceil(n.y)-n.y:n.y=n.y-Math.floor(n.y);break}return this.flipY&&(n.y=1-n.y),n}set needsUpdate(n){n===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(n){n===!0&&this.pmremVersion++}}jn.DEFAULT_IMAGE=null;jn.DEFAULT_MAPPING=uS;jn.DEFAULT_ANISOTROPY=1;class en{constructor(n=0,a=0,s=0,u=1){en.prototype.isVector4=!0,this.x=n,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(n){this.z=n}get height(){return this.w}set height(n){this.w=n}set(n,a,s,u){return this.x=n,this.y=a,this.z=s,this.w=u,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this.w=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setW(n){return this.w=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this.w=n.w!==void 0?n.w:1,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this.w+=n.w,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this.w+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this.w=n.w+a.w,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this.w+=n.w*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this.w-=n.w,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this.w-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this.w=n.w-a.w,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this.w*=n.w,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this.w*=n,this}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=this.w,d=n.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this.w/=n.w,this}divideScalar(n){return this.multiplyScalar(1/n)}setAxisAngleFromQuaternion(n){this.w=2*Math.acos(n.w);const a=Math.sqrt(1-n.w*n.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=n.x/a,this.y=n.y/a,this.z=n.z/a),this}setAxisAngleFromRotationMatrix(n){let a,s,u,f;const p=n.elements,_=p[0],v=p[4],g=p[8],x=p[1],M=p[5],b=p[9],w=p[2],y=p[6],S=p[10];if(Math.abs(v-x)<.01&&Math.abs(g-w)<.01&&Math.abs(b-y)<.01){if(Math.abs(v+x)<.1&&Math.abs(g+w)<.1&&Math.abs(b+y)<.1&&Math.abs(_+M+S-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const z=(_+1)/2,D=(M+1)/2,j=(S+1)/2,G=(v+x)/4,O=(g+w)/4,X=(b+y)/4;return z>D&&z>j?z<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(z),u=G/s,f=O/s):D>j?D<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(D),s=G/u,f=X/u):j<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(j),s=O/f,u=X/f),this.set(s,u,f,a),this}let P=Math.sqrt((y-b)*(y-b)+(g-w)*(g-w)+(x-v)*(x-v));return Math.abs(P)<.001&&(P=1),this.x=(y-b)/P,this.y=(g-w)/P,this.z=(x-v)/P,this.w=Math.acos((_+M+S-1)/2),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this.w=Math.min(this.w,n.w),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this.w=Math.max(this.w,n.w),this}clamp(n,a){return this.x=Me(this.x,n.x,a.x),this.y=Me(this.y,n.y,a.y),this.z=Me(this.z,n.z,a.z),this.w=Me(this.w,n.w,a.w),this}clampScalar(n,a){return this.x=Me(this.x,n,a),this.y=Me(this.y,n,a),this.z=Me(this.z,n,a),this.w=Me(this.w,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z+this.w*n.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this.w+=(n.w-this.w)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this.w=n.w+(a.w-n.w)*s,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z&&n.w===this.w}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this.w=n[a+3],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n[a+3]=this.w,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this.w=n.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class dT extends lo{constructor(n=1,a=1,s={}){super(),this.isRenderTarget=!0,this.width=n,this.height=a,this.depth=1,this.scissor=new en(0,0,n,a),this.scissorTest=!1,this.viewport=new en(0,0,n,a);const u={width:n,height:a,depth:1};s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},s);const f=new jn(u,s.mapping,s.wrapS,s.wrapT,s.magFilter,s.minFilter,s.format,s.type,s.anisotropy,s.colorSpace);f.flipY=!1,f.generateMipmaps=s.generateMipmaps,f.internalFormat=s.internalFormat,this.textures=[];const d=s.count;for(let h=0;h<d;h++)this.textures[h]=f.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples}get texture(){return this.textures[0]}set texture(n){this.textures[0]=n}set depthTexture(n){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),n!==null&&(n.renderTarget=this),this._depthTexture=n}get depthTexture(){return this._depthTexture}setSize(n,a,s=1){if(this.width!==n||this.height!==a||this.depth!==s){this.width=n,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=n,this.textures[u].image.height=a,this.textures[u].image.depth=s;this.dispose()}this.viewport.set(0,0,n,a),this.scissor.set(0,0,n,a)}clone(){return new this.constructor().copy(this)}copy(n){this.width=n.width,this.height=n.height,this.depth=n.depth,this.scissor.copy(n.scissor),this.scissorTest=n.scissorTest,this.viewport.copy(n.viewport),this.textures.length=0;for(let s=0,u=n.textures.length;s<u;s++)this.textures[s]=n.textures[s].clone(),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;const a=Object.assign({},n.texture.image);return this.texture.source=new MS(a),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,n.depthTexture!==null&&(this.depthTexture=n.depthTexture.clone()),this.samples=n.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wr extends dT{constructor(n=1,a=1,s={}){super(n,a,s),this.isWebGLRenderTarget=!0}}class ES extends jn{constructor(n=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=wi,this.minFilter=wi,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(n){this.layerUpdates.add(n)}clearLayerUpdates(){this.layerUpdates.clear()}}class hT extends jn{constructor(n=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:n,width:a,height:s,depth:u},this.magFilter=wi,this.minFilter=wi,this.wrapR=kr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class ml{constructor(n=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=n,this._y=a,this._z=s,this._w=u}static slerpFlat(n,a,s,u,f,d,h){let p=s[u+0],_=s[u+1],v=s[u+2],g=s[u+3];const x=f[d+0],M=f[d+1],b=f[d+2],w=f[d+3];if(h===0){n[a+0]=p,n[a+1]=_,n[a+2]=v,n[a+3]=g;return}if(h===1){n[a+0]=x,n[a+1]=M,n[a+2]=b,n[a+3]=w;return}if(g!==w||p!==x||_!==M||v!==b){let y=1-h;const S=p*x+_*M+v*b+g*w,P=S>=0?1:-1,z=1-S*S;if(z>Number.EPSILON){const j=Math.sqrt(z),G=Math.atan2(j,S*P);y=Math.sin(y*G)/j,h=Math.sin(h*G)/j}const D=h*P;if(p=p*y+x*D,_=_*y+M*D,v=v*y+b*D,g=g*y+w*D,y===1-h){const j=1/Math.sqrt(p*p+_*_+v*v+g*g);p*=j,_*=j,v*=j,g*=j}}n[a]=p,n[a+1]=_,n[a+2]=v,n[a+3]=g}static multiplyQuaternionsFlat(n,a,s,u,f,d){const h=s[u],p=s[u+1],_=s[u+2],v=s[u+3],g=f[d],x=f[d+1],M=f[d+2],b=f[d+3];return n[a]=h*b+v*g+p*M-_*x,n[a+1]=p*b+v*x+_*g-h*M,n[a+2]=_*b+v*M+h*x-p*g,n[a+3]=v*b-h*g-p*x-_*M,n}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get w(){return this._w}set w(n){this._w=n,this._onChangeCallback()}set(n,a,s,u){return this._x=n,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(n){return this._x=n.x,this._y=n.y,this._z=n.z,this._w=n.w,this._onChangeCallback(),this}setFromEuler(n,a=!0){const s=n._x,u=n._y,f=n._z,d=n._order,h=Math.cos,p=Math.sin,_=h(s/2),v=h(u/2),g=h(f/2),x=p(s/2),M=p(u/2),b=p(f/2);switch(d){case"XYZ":this._x=x*v*g+_*M*b,this._y=_*M*g-x*v*b,this._z=_*v*b+x*M*g,this._w=_*v*g-x*M*b;break;case"YXZ":this._x=x*v*g+_*M*b,this._y=_*M*g-x*v*b,this._z=_*v*b-x*M*g,this._w=_*v*g+x*M*b;break;case"ZXY":this._x=x*v*g-_*M*b,this._y=_*M*g+x*v*b,this._z=_*v*b+x*M*g,this._w=_*v*g-x*M*b;break;case"ZYX":this._x=x*v*g-_*M*b,this._y=_*M*g+x*v*b,this._z=_*v*b-x*M*g,this._w=_*v*g+x*M*b;break;case"YZX":this._x=x*v*g+_*M*b,this._y=_*M*g+x*v*b,this._z=_*v*b-x*M*g,this._w=_*v*g-x*M*b;break;case"XZY":this._x=x*v*g-_*M*b,this._y=_*M*g-x*v*b,this._z=_*v*b+x*M*g,this._w=_*v*g+x*M*b;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(n,a){const s=a/2,u=Math.sin(s);return this._x=n.x*u,this._y=n.y*u,this._z=n.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(n){const a=n.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],p=a[9],_=a[2],v=a[6],g=a[10],x=s+h+g;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(v-p)*M,this._y=(f-_)*M,this._z=(d-u)*M}else if(s>h&&s>g){const M=2*Math.sqrt(1+s-h-g);this._w=(v-p)/M,this._x=.25*M,this._y=(u+d)/M,this._z=(f+_)/M}else if(h>g){const M=2*Math.sqrt(1+h-s-g);this._w=(f-_)/M,this._x=(u+d)/M,this._y=.25*M,this._z=(p+v)/M}else{const M=2*Math.sqrt(1+g-s-h);this._w=(d-u)/M,this._x=(f+_)/M,this._y=(p+v)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(n,a){let s=n.dot(a)+1;return s<Number.EPSILON?(s=0,Math.abs(n.x)>Math.abs(n.z)?(this._x=-n.y,this._y=n.x,this._z=0,this._w=s):(this._x=0,this._y=-n.z,this._z=n.y,this._w=s)):(this._x=n.y*a.z-n.z*a.y,this._y=n.z*a.x-n.x*a.z,this._z=n.x*a.y-n.y*a.x,this._w=s),this.normalize()}angleTo(n){return 2*Math.acos(Math.abs(Me(this.dot(n),-1,1)))}rotateTowards(n,a){const s=this.angleTo(n);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(n,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(n){return this._x*n._x+this._y*n._y+this._z*n._z+this._w*n._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let n=this.length();return n===0?(this._x=0,this._y=0,this._z=0,this._w=1):(n=1/n,this._x=this._x*n,this._y=this._y*n,this._z=this._z*n,this._w=this._w*n),this._onChangeCallback(),this}multiply(n){return this.multiplyQuaternions(this,n)}premultiply(n){return this.multiplyQuaternions(n,this)}multiplyQuaternions(n,a){const s=n._x,u=n._y,f=n._z,d=n._w,h=a._x,p=a._y,_=a._z,v=a._w;return this._x=s*v+d*h+u*_-f*p,this._y=u*v+d*p+f*h-s*_,this._z=f*v+d*_+s*p-u*h,this._w=d*v-s*h-u*p-f*_,this._onChangeCallback(),this}slerp(n,a){if(a===0)return this;if(a===1)return this.copy(n);const s=this._x,u=this._y,f=this._z,d=this._w;let h=d*n._w+s*n._x+u*n._y+f*n._z;if(h<0?(this._w=-n._w,this._x=-n._x,this._y=-n._y,this._z=-n._z,h=-h):this.copy(n),h>=1)return this._w=d,this._x=s,this._y=u,this._z=f,this;const p=1-h*h;if(p<=Number.EPSILON){const M=1-a;return this._w=M*d+a*this._w,this._x=M*s+a*this._x,this._y=M*u+a*this._y,this._z=M*f+a*this._z,this.normalize(),this}const _=Math.sqrt(p),v=Math.atan2(_,h),g=Math.sin((1-a)*v)/_,x=Math.sin(a*v)/_;return this._w=d*g+this._w*x,this._x=s*g+this._x*x,this._y=u*g+this._y*x,this._z=f*g+this._z*x,this._onChangeCallback(),this}slerpQuaternions(n,a,s){return this.copy(n).slerp(a,s)}random(){const n=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(n),u*Math.cos(n),f*Math.sin(a),f*Math.cos(a))}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._w===this._w}fromArray(n,a=0){return this._x=n[a],this._y=n[a+1],this._z=n[a+2],this._w=n[a+3],this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._w,n}fromBufferAttribute(n,a){return this._x=n.getX(a),this._y=n.getY(a),this._z=n.getZ(a),this._w=n.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class rt{constructor(n=0,a=0,s=0){rt.prototype.isVector3=!0,this.x=n,this.y=a,this.z=s}set(n,a,s){return s===void 0&&(s=this.z),this.x=n,this.y=a,this.z=s,this}setScalar(n){return this.x=n,this.y=n,this.z=n,this}setX(n){return this.x=n,this}setY(n){return this.y=n,this}setZ(n){return this.z=n,this}setComponent(n,a){switch(n){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("index is out of range: "+n)}return this}getComponent(n){switch(n){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+n)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(n){return this.x=n.x,this.y=n.y,this.z=n.z,this}add(n){return this.x+=n.x,this.y+=n.y,this.z+=n.z,this}addScalar(n){return this.x+=n,this.y+=n,this.z+=n,this}addVectors(n,a){return this.x=n.x+a.x,this.y=n.y+a.y,this.z=n.z+a.z,this}addScaledVector(n,a){return this.x+=n.x*a,this.y+=n.y*a,this.z+=n.z*a,this}sub(n){return this.x-=n.x,this.y-=n.y,this.z-=n.z,this}subScalar(n){return this.x-=n,this.y-=n,this.z-=n,this}subVectors(n,a){return this.x=n.x-a.x,this.y=n.y-a.y,this.z=n.z-a.z,this}multiply(n){return this.x*=n.x,this.y*=n.y,this.z*=n.z,this}multiplyScalar(n){return this.x*=n,this.y*=n,this.z*=n,this}multiplyVectors(n,a){return this.x=n.x*a.x,this.y=n.y*a.y,this.z=n.z*a.z,this}applyEuler(n){return this.applyQuaternion(g0.setFromEuler(n))}applyAxisAngle(n,a){return this.applyQuaternion(g0.setFromAxisAngle(n,a))}applyMatrix3(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(n){return this.applyMatrix3(n).normalize()}applyMatrix4(n){const a=this.x,s=this.y,u=this.z,f=n.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(n){const a=this.x,s=this.y,u=this.z,f=n.x,d=n.y,h=n.z,p=n.w,_=2*(d*u-h*s),v=2*(h*a-f*u),g=2*(f*s-d*a);return this.x=a+p*_+d*g-h*v,this.y=s+p*v+h*_-f*g,this.z=u+p*g+f*v-d*_,this}project(n){return this.applyMatrix4(n.matrixWorldInverse).applyMatrix4(n.projectionMatrix)}unproject(n){return this.applyMatrix4(n.projectionMatrixInverse).applyMatrix4(n.matrixWorld)}transformDirection(n){const a=this.x,s=this.y,u=this.z,f=n.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(n){return this.x/=n.x,this.y/=n.y,this.z/=n.z,this}divideScalar(n){return this.multiplyScalar(1/n)}min(n){return this.x=Math.min(this.x,n.x),this.y=Math.min(this.y,n.y),this.z=Math.min(this.z,n.z),this}max(n){return this.x=Math.max(this.x,n.x),this.y=Math.max(this.y,n.y),this.z=Math.max(this.z,n.z),this}clamp(n,a){return this.x=Me(this.x,n.x,a.x),this.y=Me(this.y,n.y,a.y),this.z=Me(this.z,n.z,a.z),this}clampScalar(n,a){return this.x=Me(this.x,n,a),this.y=Me(this.y,n,a),this.z=Me(this.z,n,a),this}clampLength(n,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Me(s,n,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(n){return this.x*n.x+this.y*n.y+this.z*n.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(n){return this.normalize().multiplyScalar(n)}lerp(n,a){return this.x+=(n.x-this.x)*a,this.y+=(n.y-this.y)*a,this.z+=(n.z-this.z)*a,this}lerpVectors(n,a,s){return this.x=n.x+(a.x-n.x)*s,this.y=n.y+(a.y-n.y)*s,this.z=n.z+(a.z-n.z)*s,this}cross(n){return this.crossVectors(this,n)}crossVectors(n,a){const s=n.x,u=n.y,f=n.z,d=a.x,h=a.y,p=a.z;return this.x=u*p-f*h,this.y=f*d-s*p,this.z=s*h-u*d,this}projectOnVector(n){const a=n.lengthSq();if(a===0)return this.set(0,0,0);const s=n.dot(this)/a;return this.copy(n).multiplyScalar(s)}projectOnPlane(n){return hh.copy(this).projectOnVector(n),this.sub(hh)}reflect(n){return this.sub(hh.copy(n).multiplyScalar(2*this.dot(n)))}angleTo(n){const a=Math.sqrt(this.lengthSq()*n.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(n)/a;return Math.acos(Me(s,-1,1))}distanceTo(n){return Math.sqrt(this.distanceToSquared(n))}distanceToSquared(n){const a=this.x-n.x,s=this.y-n.y,u=this.z-n.z;return a*a+s*s+u*u}manhattanDistanceTo(n){return Math.abs(this.x-n.x)+Math.abs(this.y-n.y)+Math.abs(this.z-n.z)}setFromSpherical(n){return this.setFromSphericalCoords(n.radius,n.phi,n.theta)}setFromSphericalCoords(n,a,s){const u=Math.sin(a)*n;return this.x=u*Math.sin(s),this.y=Math.cos(a)*n,this.z=u*Math.cos(s),this}setFromCylindrical(n){return this.setFromCylindricalCoords(n.radius,n.theta,n.y)}setFromCylindricalCoords(n,a,s){return this.x=n*Math.sin(a),this.y=s,this.z=n*Math.cos(a),this}setFromMatrixPosition(n){const a=n.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(n){const a=this.setFromMatrixColumn(n,0).length(),s=this.setFromMatrixColumn(n,1).length(),u=this.setFromMatrixColumn(n,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(n,a){return this.fromArray(n.elements,a*4)}setFromMatrix3Column(n,a){return this.fromArray(n.elements,a*3)}setFromEuler(n){return this.x=n._x,this.y=n._y,this.z=n._z,this}setFromColor(n){return this.x=n.r,this.y=n.g,this.z=n.b,this}equals(n){return n.x===this.x&&n.y===this.y&&n.z===this.z}fromArray(n,a=0){return this.x=n[a],this.y=n[a+1],this.z=n[a+2],this}toArray(n=[],a=0){return n[a]=this.x,n[a+1]=this.y,n[a+2]=this.z,n}fromBufferAttribute(n,a){return this.x=n.getX(a),this.y=n.getY(a),this.z=n.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const n=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(n),this.y=a,this.z=s*Math.sin(n),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const hh=new rt,g0=new ml;class gl{constructor(n=new rt(1/0,1/0,1/0),a=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=n,this.max=a}set(n,a){return this.min.copy(n),this.max.copy(a),this}setFromArray(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a+=3)this.expandByPoint(Ti.fromArray(n,a));return this}setFromBufferAttribute(n){this.makeEmpty();for(let a=0,s=n.count;a<s;a++)this.expandByPoint(Ti.fromBufferAttribute(n,a));return this}setFromPoints(n){this.makeEmpty();for(let a=0,s=n.length;a<s;a++)this.expandByPoint(n[a]);return this}setFromCenterAndSize(n,a){const s=Ti.copy(a).multiplyScalar(.5);return this.min.copy(n).sub(s),this.max.copy(n).add(s),this}setFromObject(n,a=!1){return this.makeEmpty(),this.expandByObject(n,a)}clone(){return new this.constructor().copy(this)}copy(n){return this.min.copy(n.min),this.max.copy(n.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(n){return this.isEmpty()?n.set(0,0,0):n.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(n){return this.isEmpty()?n.set(0,0,0):n.subVectors(this.max,this.min)}expandByPoint(n){return this.min.min(n),this.max.max(n),this}expandByVector(n){return this.min.sub(n),this.max.add(n),this}expandByScalar(n){return this.min.addScalar(-n),this.max.addScalar(n),this}expandByObject(n,a=!1){n.updateWorldMatrix(!1,!1);const s=n.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&n.isInstancedMesh!==!0)for(let d=0,h=f.count;d<h;d++)n.isMesh===!0?n.getVertexPosition(d,Ti):Ti.fromBufferAttribute(f,d),Ti.applyMatrix4(n.matrixWorld),this.expandByPoint(Ti);else n.boundingBox!==void 0?(n.boundingBox===null&&n.computeBoundingBox(),ku.copy(n.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),ku.copy(s.boundingBox)),ku.applyMatrix4(n.matrixWorld),this.union(ku)}const u=n.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(n){return n.x>=this.min.x&&n.x<=this.max.x&&n.y>=this.min.y&&n.y<=this.max.y&&n.z>=this.min.z&&n.z<=this.max.z}containsBox(n){return this.min.x<=n.min.x&&n.max.x<=this.max.x&&this.min.y<=n.min.y&&n.max.y<=this.max.y&&this.min.z<=n.min.z&&n.max.z<=this.max.z}getParameter(n,a){return a.set((n.x-this.min.x)/(this.max.x-this.min.x),(n.y-this.min.y)/(this.max.y-this.min.y),(n.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(n){return n.max.x>=this.min.x&&n.min.x<=this.max.x&&n.max.y>=this.min.y&&n.min.y<=this.max.y&&n.max.z>=this.min.z&&n.min.z<=this.max.z}intersectsSphere(n){return this.clampPoint(n.center,Ti),Ti.distanceToSquared(n.center)<=n.radius*n.radius}intersectsPlane(n){let a,s;return n.normal.x>0?(a=n.normal.x*this.min.x,s=n.normal.x*this.max.x):(a=n.normal.x*this.max.x,s=n.normal.x*this.min.x),n.normal.y>0?(a+=n.normal.y*this.min.y,s+=n.normal.y*this.max.y):(a+=n.normal.y*this.max.y,s+=n.normal.y*this.min.y),n.normal.z>0?(a+=n.normal.z*this.min.z,s+=n.normal.z*this.max.z):(a+=n.normal.z*this.max.z,s+=n.normal.z*this.min.z),a<=-n.constant&&s>=-n.constant}intersectsTriangle(n){if(this.isEmpty())return!1;this.getCenter(rl),qu.subVectors(this.max,rl),Ps.subVectors(n.a,rl),Is.subVectors(n.b,rl),Bs.subVectors(n.c,rl),$a.subVectors(Is,Ps),tr.subVectors(Bs,Is),Or.subVectors(Ps,Bs);let a=[0,-$a.z,$a.y,0,-tr.z,tr.y,0,-Or.z,Or.y,$a.z,0,-$a.x,tr.z,0,-tr.x,Or.z,0,-Or.x,-$a.y,$a.x,0,-tr.y,tr.x,0,-Or.y,Or.x,0];return!ph(a,Ps,Is,Bs,qu)||(a=[1,0,0,0,1,0,0,0,1],!ph(a,Ps,Is,Bs,qu))?!1:(Yu.crossVectors($a,tr),a=[Yu.x,Yu.y,Yu.z],ph(a,Ps,Is,Bs,qu))}clampPoint(n,a){return a.copy(n).clamp(this.min,this.max)}distanceToPoint(n){return this.clampPoint(n,Ti).distanceTo(n)}getBoundingSphere(n){return this.isEmpty()?n.makeEmpty():(this.getCenter(n.center),n.radius=this.getSize(Ti).length()*.5),n}intersect(n){return this.min.max(n.min),this.max.min(n.max),this.isEmpty()&&this.makeEmpty(),this}union(n){return this.min.min(n.min),this.max.max(n.max),this}applyMatrix4(n){return this.isEmpty()?this:(ca[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(n),ca[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(n),ca[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(n),ca[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(n),ca[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(n),ca[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(n),ca[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(n),ca[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(n),this.setFromPoints(ca),this)}translate(n){return this.min.add(n),this.max.add(n),this}equals(n){return n.min.equals(this.min)&&n.max.equals(this.max)}}const ca=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Ti=new rt,ku=new gl,Ps=new rt,Is=new rt,Bs=new rt,$a=new rt,tr=new rt,Or=new rt,rl=new rt,qu=new rt,Yu=new rt,zr=new rt;function ph(o,n,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){zr.fromArray(o,f);const h=u.x*Math.abs(zr.x)+u.y*Math.abs(zr.y)+u.z*Math.abs(zr.z),p=n.dot(zr),_=a.dot(zr),v=s.dot(zr);if(Math.max(-Math.max(p,_,v),Math.min(p,_,v))>h)return!1}return!0}const pT=new gl,sl=new rt,mh=new rt;class Ac{constructor(n=new rt,a=-1){this.isSphere=!0,this.center=n,this.radius=a}set(n,a){return this.center.copy(n),this.radius=a,this}setFromPoints(n,a){const s=this.center;a!==void 0?s.copy(a):pT.setFromPoints(n).getCenter(s);let u=0;for(let f=0,d=n.length;f<d;f++)u=Math.max(u,s.distanceToSquared(n[f]));return this.radius=Math.sqrt(u),this}copy(n){return this.center.copy(n.center),this.radius=n.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(n){return n.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(n){return n.distanceTo(this.center)-this.radius}intersectsSphere(n){const a=this.radius+n.radius;return n.center.distanceToSquared(this.center)<=a*a}intersectsBox(n){return n.intersectsSphere(this)}intersectsPlane(n){return Math.abs(n.distanceToPoint(this.center))<=this.radius}clampPoint(n,a){const s=this.center.distanceToSquared(n);return a.copy(n),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(n){return this.isEmpty()?(n.makeEmpty(),n):(n.set(this.center,this.center),n.expandByScalar(this.radius),n)}applyMatrix4(n){return this.center.applyMatrix4(n),this.radius=this.radius*n.getMaxScaleOnAxis(),this}translate(n){return this.center.add(n),this}expandByPoint(n){if(this.isEmpty())return this.center.copy(n),this.radius=0,this;sl.subVectors(n,this.center);const a=sl.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(sl,u/s),this.radius+=u}return this}union(n){return n.isEmpty()?this:this.isEmpty()?(this.copy(n),this):(this.center.equals(n.center)===!0?this.radius=Math.max(this.radius,n.radius):(mh.subVectors(n.center,this.center).setLength(n.radius),this.expandByPoint(sl.copy(n.center).add(mh)),this.expandByPoint(sl.copy(n.center).sub(mh))),this)}equals(n){return n.center.equals(this.center)&&n.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fa=new rt,gh=new rt,Wu=new rt,er=new rt,_h=new rt,ju=new rt,vh=new rt;class TS{constructor(n=new rt,a=new rt(0,0,-1)){this.origin=n,this.direction=a}set(n,a){return this.origin.copy(n),this.direction.copy(a),this}copy(n){return this.origin.copy(n.origin),this.direction.copy(n.direction),this}at(n,a){return a.copy(this.origin).addScaledVector(this.direction,n)}lookAt(n){return this.direction.copy(n).sub(this.origin).normalize(),this}recast(n){return this.origin.copy(this.at(n,fa)),this}closestPointToPoint(n,a){a.subVectors(n,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(n){return Math.sqrt(this.distanceSqToPoint(n))}distanceSqToPoint(n){const a=fa.subVectors(n,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(n):(fa.copy(this.origin).addScaledVector(this.direction,a),fa.distanceToSquared(n))}distanceSqToSegment(n,a,s,u){gh.copy(n).add(a).multiplyScalar(.5),Wu.copy(a).sub(n).normalize(),er.copy(this.origin).sub(gh);const f=n.distanceTo(a)*.5,d=-this.direction.dot(Wu),h=er.dot(this.direction),p=-er.dot(Wu),_=er.lengthSq(),v=Math.abs(1-d*d);let g,x,M,b;if(v>0)if(g=d*p-h,x=d*h-p,b=f*v,g>=0)if(x>=-b)if(x<=b){const w=1/v;g*=w,x*=w,M=g*(g+d*x+2*h)+x*(d*g+x+2*p)+_}else x=f,g=Math.max(0,-(d*x+h)),M=-g*g+x*(x+2*p)+_;else x=-f,g=Math.max(0,-(d*x+h)),M=-g*g+x*(x+2*p)+_;else x<=-b?(g=Math.max(0,-(-d*f+h)),x=g>0?-f:Math.min(Math.max(-f,-p),f),M=-g*g+x*(x+2*p)+_):x<=b?(g=0,x=Math.min(Math.max(-f,-p),f),M=x*(x+2*p)+_):(g=Math.max(0,-(d*f+h)),x=g>0?f:Math.min(Math.max(-f,-p),f),M=-g*g+x*(x+2*p)+_);else x=d>0?-f:f,g=Math.max(0,-(d*x+h)),M=-g*g+x*(x+2*p)+_;return s&&s.copy(this.origin).addScaledVector(this.direction,g),u&&u.copy(gh).addScaledVector(Wu,x),M}intersectSphere(n,a){fa.subVectors(n.center,this.origin);const s=fa.dot(this.direction),u=fa.dot(fa)-s*s,f=n.radius*n.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,a):this.at(h,a)}intersectsSphere(n){return this.distanceSqToPoint(n.center)<=n.radius*n.radius}distanceToPlane(n){const a=n.normal.dot(this.direction);if(a===0)return n.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(n.normal)+n.constant)/a;return s>=0?s:null}intersectPlane(n,a){const s=this.distanceToPlane(n);return s===null?null:this.at(s,a)}intersectsPlane(n){const a=n.distanceToPoint(this.origin);return a===0||n.normal.dot(this.direction)*a<0}intersectBox(n,a){let s,u,f,d,h,p;const _=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,x=this.origin;return _>=0?(s=(n.min.x-x.x)*_,u=(n.max.x-x.x)*_):(s=(n.max.x-x.x)*_,u=(n.min.x-x.x)*_),v>=0?(f=(n.min.y-x.y)*v,d=(n.max.y-x.y)*v):(f=(n.max.y-x.y)*v,d=(n.min.y-x.y)*v),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),g>=0?(h=(n.min.z-x.z)*g,p=(n.max.z-x.z)*g):(h=(n.max.z-x.z)*g,p=(n.min.z-x.z)*g),s>p||h>u)||((h>s||s!==s)&&(s=h),(p<u||u!==u)&&(u=p),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(n){return this.intersectBox(n,fa)!==null}intersectTriangle(n,a,s,u,f){_h.subVectors(a,n),ju.subVectors(s,n),vh.crossVectors(_h,ju);let d=this.direction.dot(vh),h;if(d>0){if(u)return null;h=1}else if(d<0)h=-1,d=-d;else return null;er.subVectors(this.origin,n);const p=h*this.direction.dot(ju.crossVectors(er,ju));if(p<0)return null;const _=h*this.direction.dot(_h.cross(er));if(_<0||p+_>d)return null;const v=-h*er.dot(vh);return v<0?null:this.at(v/d,f)}applyMatrix4(n){return this.origin.applyMatrix4(n),this.direction.transformDirection(n),this}equals(n){return n.origin.equals(this.origin)&&n.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(n,a,s,u,f,d,h,p,_,v,g,x,M,b,w,y){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],n!==void 0&&this.set(n,a,s,u,f,d,h,p,_,v,g,x,M,b,w,y)}set(n,a,s,u,f,d,h,p,_,v,g,x,M,b,w,y){const S=this.elements;return S[0]=n,S[4]=a,S[8]=s,S[12]=u,S[1]=f,S[5]=d,S[9]=h,S[13]=p,S[2]=_,S[6]=v,S[10]=g,S[14]=x,S[3]=M,S[7]=b,S[11]=w,S[15]=y,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(n){const a=this.elements,s=n.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(n){const a=this.elements,s=n.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(n){const a=n.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(n,a,s){return n.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(n,a,s){return this.set(n.x,a.x,s.x,0,n.y,a.y,s.y,0,n.z,a.z,s.z,0,0,0,0,1),this}extractRotation(n){const a=this.elements,s=n.elements,u=1/Fs.setFromMatrixColumn(n,0).length(),f=1/Fs.setFromMatrixColumn(n,1).length(),d=1/Fs.setFromMatrixColumn(n,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(n){const a=this.elements,s=n.x,u=n.y,f=n.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(u),_=Math.sin(u),v=Math.cos(f),g=Math.sin(f);if(n.order==="XYZ"){const x=d*v,M=d*g,b=h*v,w=h*g;a[0]=p*v,a[4]=-p*g,a[8]=_,a[1]=M+b*_,a[5]=x-w*_,a[9]=-h*p,a[2]=w-x*_,a[6]=b+M*_,a[10]=d*p}else if(n.order==="YXZ"){const x=p*v,M=p*g,b=_*v,w=_*g;a[0]=x+w*h,a[4]=b*h-M,a[8]=d*_,a[1]=d*g,a[5]=d*v,a[9]=-h,a[2]=M*h-b,a[6]=w+x*h,a[10]=d*p}else if(n.order==="ZXY"){const x=p*v,M=p*g,b=_*v,w=_*g;a[0]=x-w*h,a[4]=-d*g,a[8]=b+M*h,a[1]=M+b*h,a[5]=d*v,a[9]=w-x*h,a[2]=-d*_,a[6]=h,a[10]=d*p}else if(n.order==="ZYX"){const x=d*v,M=d*g,b=h*v,w=h*g;a[0]=p*v,a[4]=b*_-M,a[8]=x*_+w,a[1]=p*g,a[5]=w*_+x,a[9]=M*_-b,a[2]=-_,a[6]=h*p,a[10]=d*p}else if(n.order==="YZX"){const x=d*p,M=d*_,b=h*p,w=h*_;a[0]=p*v,a[4]=w-x*g,a[8]=b*g+M,a[1]=g,a[5]=d*v,a[9]=-h*v,a[2]=-_*v,a[6]=M*g+b,a[10]=x-w*g}else if(n.order==="XZY"){const x=d*p,M=d*_,b=h*p,w=h*_;a[0]=p*v,a[4]=-g,a[8]=_*v,a[1]=x*g+w,a[5]=d*v,a[9]=M*g-b,a[2]=b*g-M,a[6]=h*v,a[10]=w*g+x}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(n){return this.compose(mT,n,gT)}lookAt(n,a,s){const u=this.elements;return ai.subVectors(n,a),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),nr.crossVectors(s,ai),nr.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),nr.crossVectors(s,ai)),nr.normalize(),Zu.crossVectors(ai,nr),u[0]=nr.x,u[4]=Zu.x,u[8]=ai.x,u[1]=nr.y,u[5]=Zu.y,u[9]=ai.y,u[2]=nr.z,u[6]=Zu.z,u[10]=ai.z,this}multiply(n){return this.multiplyMatrices(this,n)}premultiply(n){return this.multiplyMatrices(n,this)}multiplyMatrices(n,a){const s=n.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],p=s[8],_=s[12],v=s[1],g=s[5],x=s[9],M=s[13],b=s[2],w=s[6],y=s[10],S=s[14],P=s[3],z=s[7],D=s[11],j=s[15],G=u[0],O=u[4],X=u[8],U=u[12],C=u[1],F=u[5],ut=u[9],st=u[13],gt=u[2],dt=u[6],Y=u[10],it=u[14],Q=u[3],St=u[7],xt=u[11],Ht=u[15];return f[0]=d*G+h*C+p*gt+_*Q,f[4]=d*O+h*F+p*dt+_*St,f[8]=d*X+h*ut+p*Y+_*xt,f[12]=d*U+h*st+p*it+_*Ht,f[1]=v*G+g*C+x*gt+M*Q,f[5]=v*O+g*F+x*dt+M*St,f[9]=v*X+g*ut+x*Y+M*xt,f[13]=v*U+g*st+x*it+M*Ht,f[2]=b*G+w*C+y*gt+S*Q,f[6]=b*O+w*F+y*dt+S*St,f[10]=b*X+w*ut+y*Y+S*xt,f[14]=b*U+w*st+y*it+S*Ht,f[3]=P*G+z*C+D*gt+j*Q,f[7]=P*O+z*F+D*dt+j*St,f[11]=P*X+z*ut+D*Y+j*xt,f[15]=P*U+z*st+D*it+j*Ht,this}multiplyScalar(n){const a=this.elements;return a[0]*=n,a[4]*=n,a[8]*=n,a[12]*=n,a[1]*=n,a[5]*=n,a[9]*=n,a[13]*=n,a[2]*=n,a[6]*=n,a[10]*=n,a[14]*=n,a[3]*=n,a[7]*=n,a[11]*=n,a[15]*=n,this}determinant(){const n=this.elements,a=n[0],s=n[4],u=n[8],f=n[12],d=n[1],h=n[5],p=n[9],_=n[13],v=n[2],g=n[6],x=n[10],M=n[14],b=n[3],w=n[7],y=n[11],S=n[15];return b*(+f*p*g-u*_*g-f*h*x+s*_*x+u*h*M-s*p*M)+w*(+a*p*M-a*_*x+f*d*x-u*d*M+u*_*v-f*p*v)+y*(+a*_*g-a*h*M-f*d*g+s*d*M+f*h*v-s*_*v)+S*(-u*h*v-a*p*g+a*h*x+u*d*g-s*d*x+s*p*v)}transpose(){const n=this.elements;let a;return a=n[1],n[1]=n[4],n[4]=a,a=n[2],n[2]=n[8],n[8]=a,a=n[6],n[6]=n[9],n[9]=a,a=n[3],n[3]=n[12],n[12]=a,a=n[7],n[7]=n[13],n[13]=a,a=n[11],n[11]=n[14],n[14]=a,this}setPosition(n,a,s){const u=this.elements;return n.isVector3?(u[12]=n.x,u[13]=n.y,u[14]=n.z):(u[12]=n,u[13]=a,u[14]=s),this}invert(){const n=this.elements,a=n[0],s=n[1],u=n[2],f=n[3],d=n[4],h=n[5],p=n[6],_=n[7],v=n[8],g=n[9],x=n[10],M=n[11],b=n[12],w=n[13],y=n[14],S=n[15],P=g*y*_-w*x*_+w*p*M-h*y*M-g*p*S+h*x*S,z=b*x*_-v*y*_-b*p*M+d*y*M+v*p*S-d*x*S,D=v*w*_-b*g*_+b*h*M-d*w*M-v*h*S+d*g*S,j=b*g*p-v*w*p-b*h*x+d*w*x+v*h*y-d*g*y,G=a*P+s*z+u*D+f*j;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/G;return n[0]=P*O,n[1]=(w*x*f-g*y*f-w*u*M+s*y*M+g*u*S-s*x*S)*O,n[2]=(h*y*f-w*p*f+w*u*_-s*y*_-h*u*S+s*p*S)*O,n[3]=(g*p*f-h*x*f-g*u*_+s*x*_+h*u*M-s*p*M)*O,n[4]=z*O,n[5]=(v*y*f-b*x*f+b*u*M-a*y*M-v*u*S+a*x*S)*O,n[6]=(b*p*f-d*y*f-b*u*_+a*y*_+d*u*S-a*p*S)*O,n[7]=(d*x*f-v*p*f+v*u*_-a*x*_-d*u*M+a*p*M)*O,n[8]=D*O,n[9]=(b*g*f-v*w*f-b*s*M+a*w*M+v*s*S-a*g*S)*O,n[10]=(d*w*f-b*h*f+b*s*_-a*w*_-d*s*S+a*h*S)*O,n[11]=(v*h*f-d*g*f-v*s*_+a*g*_+d*s*M-a*h*M)*O,n[12]=j*O,n[13]=(v*w*u-b*g*u+b*s*x-a*w*x-v*s*y+a*g*y)*O,n[14]=(b*h*u-d*w*u-b*s*p+a*w*p+d*s*y-a*h*y)*O,n[15]=(d*g*u-v*h*u+v*s*p-a*g*p-d*s*x+a*h*x)*O,this}scale(n){const a=this.elements,s=n.x,u=n.y,f=n.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const n=this.elements,a=n[0]*n[0]+n[1]*n[1]+n[2]*n[2],s=n[4]*n[4]+n[5]*n[5]+n[6]*n[6],u=n[8]*n[8]+n[9]*n[9]+n[10]*n[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(n,a,s){return n.isVector3?this.set(1,0,0,n.x,0,1,0,n.y,0,0,1,n.z,0,0,0,1):this.set(1,0,0,n,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(n){const a=Math.cos(n),s=Math.sin(n);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(n){const a=Math.cos(n),s=Math.sin(n);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(n,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=n.x,h=n.y,p=n.z,_=f*d,v=f*h;return this.set(_*d+s,_*h-u*p,_*p+u*h,0,_*h+u*p,v*h+s,v*p-u*d,0,_*p-u*h,v*p+u*d,f*p*p+s,0,0,0,0,1),this}makeScale(n,a,s){return this.set(n,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(n,a,s,u,f,d){return this.set(1,s,f,0,n,1,d,0,a,u,1,0,0,0,0,1),this}compose(n,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,p=a._w,_=f+f,v=d+d,g=h+h,x=f*_,M=f*v,b=f*g,w=d*v,y=d*g,S=h*g,P=p*_,z=p*v,D=p*g,j=s.x,G=s.y,O=s.z;return u[0]=(1-(w+S))*j,u[1]=(M+D)*j,u[2]=(b-z)*j,u[3]=0,u[4]=(M-D)*G,u[5]=(1-(x+S))*G,u[6]=(y+P)*G,u[7]=0,u[8]=(b+z)*O,u[9]=(y-P)*O,u[10]=(1-(x+w))*O,u[11]=0,u[12]=n.x,u[13]=n.y,u[14]=n.z,u[15]=1,this}decompose(n,a,s){const u=this.elements;let f=Fs.set(u[0],u[1],u[2]).length();const d=Fs.set(u[4],u[5],u[6]).length(),h=Fs.set(u[8],u[9],u[10]).length();this.determinant()<0&&(f=-f),n.x=u[12],n.y=u[13],n.z=u[14],bi.copy(this);const _=1/f,v=1/d,g=1/h;return bi.elements[0]*=_,bi.elements[1]*=_,bi.elements[2]*=_,bi.elements[4]*=v,bi.elements[5]*=v,bi.elements[6]*=v,bi.elements[8]*=g,bi.elements[9]*=g,bi.elements[10]*=g,a.setFromRotationMatrix(bi),s.x=f,s.y=d,s.z=h,this}makePerspective(n,a,s,u,f,d,h=Sa){const p=this.elements,_=2*f/(a-n),v=2*f/(s-u),g=(a+n)/(a-n),x=(s+u)/(s-u);let M,b;if(h===Sa)M=-(d+f)/(d-f),b=-2*d*f/(d-f);else if(h===Ec)M=-d/(d-f),b=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return p[0]=_,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=x,p[13]=0,p[2]=0,p[6]=0,p[10]=M,p[14]=b,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(n,a,s,u,f,d,h=Sa){const p=this.elements,_=1/(a-n),v=1/(s-u),g=1/(d-f),x=(a+n)*_,M=(s+u)*v;let b,w;if(h===Sa)b=(d+f)*g,w=-2*g;else if(h===Ec)b=f*g,w=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return p[0]=2*_,p[4]=0,p[8]=0,p[12]=-x,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-M,p[2]=0,p[6]=0,p[10]=w,p[14]=-b,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(n){const a=this.elements,s=n.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(n,a=0){for(let s=0;s<16;s++)this.elements[s]=n[s+a];return this}toArray(n=[],a=0){const s=this.elements;return n[a]=s[0],n[a+1]=s[1],n[a+2]=s[2],n[a+3]=s[3],n[a+4]=s[4],n[a+5]=s[5],n[a+6]=s[6],n[a+7]=s[7],n[a+8]=s[8],n[a+9]=s[9],n[a+10]=s[10],n[a+11]=s[11],n[a+12]=s[12],n[a+13]=s[13],n[a+14]=s[14],n[a+15]=s[15],n}}const Fs=new rt,bi=new nn,mT=new rt(0,0,0),gT=new rt(1,1,1),nr=new rt,Zu=new rt,ai=new rt,_0=new nn,v0=new ml;class Ea{constructor(n=0,a=0,s=0,u=Ea.DEFAULT_ORDER){this.isEuler=!0,this._x=n,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(n){this._x=n,this._onChangeCallback()}get y(){return this._y}set y(n){this._y=n,this._onChangeCallback()}get z(){return this._z}set z(n){this._z=n,this._onChangeCallback()}get order(){return this._order}set order(n){this._order=n,this._onChangeCallback()}set(n,a,s,u=this._order){return this._x=n,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(n){return this._x=n._x,this._y=n._y,this._z=n._z,this._order=n._order,this._onChangeCallback(),this}setFromRotationMatrix(n,a=this._order,s=!0){const u=n.elements,f=u[0],d=u[4],h=u[8],p=u[1],_=u[5],v=u[9],g=u[2],x=u[6],M=u[10];switch(a){case"XYZ":this._y=Math.asin(Me(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-v,M),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(x,_),this._z=0);break;case"YXZ":this._x=Math.asin(-Me(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,_)):(this._y=Math.atan2(-g,f),this._z=0);break;case"ZXY":this._x=Math.asin(Me(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-g,M),this._z=Math.atan2(-d,_)):(this._y=0,this._z=Math.atan2(p,f));break;case"ZYX":this._y=Math.asin(-Me(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,f)):(this._x=0,this._z=Math.atan2(-d,_));break;case"YZX":this._z=Math.asin(Me(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,_),this._y=Math.atan2(-g,f)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-Me(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,_),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-v,M),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(n,a,s){return _0.makeRotationFromQuaternion(n),this.setFromRotationMatrix(_0,a,s)}setFromVector3(n,a=this._order){return this.set(n.x,n.y,n.z,a)}reorder(n){return v0.setFromEuler(this),this.setFromQuaternion(v0,n)}equals(n){return n._x===this._x&&n._y===this._y&&n._z===this._z&&n._order===this._order}fromArray(n){return this._x=n[0],this._y=n[1],this._z=n[2],n[3]!==void 0&&(this._order=n[3]),this._onChangeCallback(),this}toArray(n=[],a=0){return n[a]=this._x,n[a+1]=this._y,n[a+2]=this._z,n[a+3]=this._order,n}_onChange(n){return this._onChangeCallback=n,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ea.DEFAULT_ORDER="XYZ";class bS{constructor(){this.mask=1}set(n){this.mask=(1<<n|0)>>>0}enable(n){this.mask|=1<<n|0}enableAll(){this.mask=-1}toggle(n){this.mask^=1<<n|0}disable(n){this.mask&=~(1<<n|0)}disableAll(){this.mask=0}test(n){return(this.mask&n.mask)!==0}isEnabled(n){return(this.mask&(1<<n|0))!==0}}let _T=0;const S0=new rt,Hs=new ml,da=new nn,Ku=new rt,ol=new rt,vT=new rt,ST=new ml,x0=new rt(1,0,0),y0=new rt(0,1,0),M0=new rt(0,0,1),E0={type:"added"},xT={type:"removed"},Gs={type:"childadded",child:null},Sh={type:"childremoved",child:null};class Zn extends lo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_T++}),this.uuid=uo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Zn.DEFAULT_UP.clone();const n=new rt,a=new Ea,s=new ml,u=new rt(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:n},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new nn},normalMatrix:{value:new ce}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=Zn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(n){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(n),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(n){return this.quaternion.premultiply(n),this}setRotationFromAxisAngle(n,a){this.quaternion.setFromAxisAngle(n,a)}setRotationFromEuler(n){this.quaternion.setFromEuler(n,!0)}setRotationFromMatrix(n){this.quaternion.setFromRotationMatrix(n)}setRotationFromQuaternion(n){this.quaternion.copy(n)}rotateOnAxis(n,a){return Hs.setFromAxisAngle(n,a),this.quaternion.multiply(Hs),this}rotateOnWorldAxis(n,a){return Hs.setFromAxisAngle(n,a),this.quaternion.premultiply(Hs),this}rotateX(n){return this.rotateOnAxis(x0,n)}rotateY(n){return this.rotateOnAxis(y0,n)}rotateZ(n){return this.rotateOnAxis(M0,n)}translateOnAxis(n,a){return S0.copy(n).applyQuaternion(this.quaternion),this.position.add(S0.multiplyScalar(a)),this}translateX(n){return this.translateOnAxis(x0,n)}translateY(n){return this.translateOnAxis(y0,n)}translateZ(n){return this.translateOnAxis(M0,n)}localToWorld(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(this.matrixWorld)}worldToLocal(n){return this.updateWorldMatrix(!0,!1),n.applyMatrix4(da.copy(this.matrixWorld).invert())}lookAt(n,a,s){n.isVector3?Ku.copy(n):Ku.set(n,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?da.lookAt(ol,Ku,this.up):da.lookAt(Ku,ol,this.up),this.quaternion.setFromRotationMatrix(da),u&&(da.extractRotation(u.matrixWorld),Hs.setFromRotationMatrix(da),this.quaternion.premultiply(Hs.invert()))}add(n){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return n===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",n),this):(n&&n.isObject3D?(n.removeFromParent(),n.parent=this,this.children.push(n),n.dispatchEvent(E0),Gs.child=n,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",n),this)}remove(n){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(n);return a!==-1&&(n.parent=null,this.children.splice(a,1),n.dispatchEvent(xT),Sh.child=n,this.dispatchEvent(Sh),Sh.child=null),this}removeFromParent(){const n=this.parent;return n!==null&&n.remove(this),this}clear(){return this.remove(...this.children)}attach(n){return this.updateWorldMatrix(!0,!1),da.copy(this.matrixWorld).invert(),n.parent!==null&&(n.parent.updateWorldMatrix(!0,!1),da.multiply(n.parent.matrixWorld)),n.applyMatrix4(da),n.removeFromParent(),n.parent=this,this.children.push(n),n.updateWorldMatrix(!1,!0),n.dispatchEvent(E0),Gs.child=n,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(n){return this.getObjectByProperty("id",n)}getObjectByName(n){return this.getObjectByProperty("name",n)}getObjectByProperty(n,a){if(this[n]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(n,a);if(d!==void 0)return d}}getObjectsByProperty(n,a,s=[]){this[n]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(n,a,s);return s}getWorldPosition(n){return this.updateWorldMatrix(!0,!1),n.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,n,vT),n}getWorldScale(n){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,ST,n),n}getWorldDirection(n){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return n.set(a[8],a[9],a[10]).normalize()}raycast(){}traverse(n){n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(n)}traverseVisible(n){if(this.visible===!1)return;n(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(n)}traverseAncestors(n){const a=this.parent;a!==null&&(n(a),a.traverseAncestors(n))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(n){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(n)}updateWorldMatrix(n,a){const s=this.parent;if(n===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),a===!0){const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].updateWorldMatrix(!1,!0)}}toJSON(n){const a=n===void 0||typeof n=="string",s={};a&&(n={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,this.name!==""&&(u.name=this.name),this.castShadow===!0&&(u.castShadow=!0),this.receiveShadow===!0&&(u.receiveShadow=!0),this.visible===!1&&(u.visible=!1),this.frustumCulled===!1&&(u.frustumCulled=!1),this.renderOrder!==0&&(u.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(u.matrixAutoUpdate=!1),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.visibility=this._visibility,u.active=this._active,u.bounds=this._bounds.map(h=>({boxInitialized:h.boxInitialized,boxMin:h.box.min.toArray(),boxMax:h.box.max.toArray(),sphereInitialized:h.sphereInitialized,sphereRadius:h.sphere.radius,sphereCenter:h.sphere.center.toArray()})),u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.geometryCount=this._geometryCount,u.matricesTexture=this._matricesTexture.toJSON(n),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(n)),this.boundingSphere!==null&&(u.boundingSphere={center:u.boundingSphere.center.toArray(),radius:u.boundingSphere.radius}),this.boundingBox!==null&&(u.boundingBox={min:u.boundingBox.min.toArray(),max:u.boundingBox.max.toArray()}));function f(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(n)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(n).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(n).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(n.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let _=0,v=p.length;_<v;_++){const g=p[_];f(n.shapes,g)}else f(n.shapes,p)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(n.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,_=this.material.length;p<_;p++)h.push(f(n.materials,this.material[p]));u.material=h}else u.material=f(n.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(n).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];u.animations.push(f(n.animations,p))}}if(a){const h=d(n.geometries),p=d(n.materials),_=d(n.textures),v=d(n.images),g=d(n.shapes),x=d(n.skeletons),M=d(n.animations),b=d(n.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),_.length>0&&(s.textures=_),v.length>0&&(s.images=v),g.length>0&&(s.shapes=g),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),b.length>0&&(s.nodes=b)}return s.object=u,s;function d(h){const p=[];for(const _ in h){const v=h[_];delete v.metadata,p.push(v)}return p}}clone(n){return new this.constructor().copy(this,n)}copy(n,a=!0){if(this.name=n.name,this.up.copy(n.up),this.position.copy(n.position),this.rotation.order=n.rotation.order,this.quaternion.copy(n.quaternion),this.scale.copy(n.scale),this.matrix.copy(n.matrix),this.matrixWorld.copy(n.matrixWorld),this.matrixAutoUpdate=n.matrixAutoUpdate,this.matrixWorldAutoUpdate=n.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=n.matrixWorldNeedsUpdate,this.layers.mask=n.layers.mask,this.visible=n.visible,this.castShadow=n.castShadow,this.receiveShadow=n.receiveShadow,this.frustumCulled=n.frustumCulled,this.renderOrder=n.renderOrder,this.animations=n.animations.slice(),this.userData=JSON.parse(JSON.stringify(n.userData)),a===!0)for(let s=0;s<n.children.length;s++){const u=n.children[s];this.add(u.clone())}return this}}Zn.DEFAULT_UP=new rt(0,1,0);Zn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Zn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ai=new rt,ha=new rt,xh=new rt,pa=new rt,Vs=new rt,Xs=new rt,T0=new rt,yh=new rt,Mh=new rt,Eh=new rt,Th=new en,bh=new en,Ah=new en;class Ri{constructor(n=new rt,a=new rt,s=new rt){this.a=n,this.b=a,this.c=s}static getNormal(n,a,s,u){u.subVectors(s,a),Ai.subVectors(n,a),u.cross(Ai);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(n,a,s,u,f){Ai.subVectors(u,a),ha.subVectors(s,a),xh.subVectors(n,a);const d=Ai.dot(Ai),h=Ai.dot(ha),p=Ai.dot(xh),_=ha.dot(ha),v=ha.dot(xh),g=d*_-h*h;if(g===0)return f.set(0,0,0),null;const x=1/g,M=(_*p-h*v)*x,b=(d*v-h*p)*x;return f.set(1-M-b,b,M)}static containsPoint(n,a,s,u){return this.getBarycoord(n,a,s,u,pa)===null?!1:pa.x>=0&&pa.y>=0&&pa.x+pa.y<=1}static getInterpolation(n,a,s,u,f,d,h,p){return this.getBarycoord(n,a,s,u,pa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(f,pa.x),p.addScaledVector(d,pa.y),p.addScaledVector(h,pa.z),p)}static getInterpolatedAttribute(n,a,s,u,f,d){return Th.setScalar(0),bh.setScalar(0),Ah.setScalar(0),Th.fromBufferAttribute(n,a),bh.fromBufferAttribute(n,s),Ah.fromBufferAttribute(n,u),d.setScalar(0),d.addScaledVector(Th,f.x),d.addScaledVector(bh,f.y),d.addScaledVector(Ah,f.z),d}static isFrontFacing(n,a,s,u){return Ai.subVectors(s,a),ha.subVectors(n,a),Ai.cross(ha).dot(u)<0}set(n,a,s){return this.a.copy(n),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(n,a,s,u){return this.a.copy(n[a]),this.b.copy(n[s]),this.c.copy(n[u]),this}setFromAttributeAndIndices(n,a,s,u){return this.a.fromBufferAttribute(n,a),this.b.fromBufferAttribute(n,s),this.c.fromBufferAttribute(n,u),this}clone(){return new this.constructor().copy(this)}copy(n){return this.a.copy(n.a),this.b.copy(n.b),this.c.copy(n.c),this}getArea(){return Ai.subVectors(this.c,this.b),ha.subVectors(this.a,this.b),Ai.cross(ha).length()*.5}getMidpoint(n){return n.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(n){return Ri.getNormal(this.a,this.b,this.c,n)}getPlane(n){return n.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(n,a){return Ri.getBarycoord(n,this.a,this.b,this.c,a)}getInterpolation(n,a,s,u,f){return Ri.getInterpolation(n,this.a,this.b,this.c,a,s,u,f)}containsPoint(n){return Ri.containsPoint(n,this.a,this.b,this.c)}isFrontFacing(n){return Ri.isFrontFacing(this.a,this.b,this.c,n)}intersectsBox(n){return n.intersectsTriangle(this)}closestPointToPoint(n,a){const s=this.a,u=this.b,f=this.c;let d,h;Vs.subVectors(u,s),Xs.subVectors(f,s),yh.subVectors(n,s);const p=Vs.dot(yh),_=Xs.dot(yh);if(p<=0&&_<=0)return a.copy(s);Mh.subVectors(n,u);const v=Vs.dot(Mh),g=Xs.dot(Mh);if(v>=0&&g<=v)return a.copy(u);const x=p*g-v*_;if(x<=0&&p>=0&&v<=0)return d=p/(p-v),a.copy(s).addScaledVector(Vs,d);Eh.subVectors(n,f);const M=Vs.dot(Eh),b=Xs.dot(Eh);if(b>=0&&M<=b)return a.copy(f);const w=M*_-p*b;if(w<=0&&_>=0&&b<=0)return h=_/(_-b),a.copy(s).addScaledVector(Xs,h);const y=v*b-M*g;if(y<=0&&g-v>=0&&M-b>=0)return T0.subVectors(f,u),h=(g-v)/(g-v+(M-b)),a.copy(u).addScaledVector(T0,h);const S=1/(y+w+x);return d=w*S,h=x*S,a.copy(s).addScaledVector(Vs,d).addScaledVector(Xs,h)}equals(n){return n.a.equals(this.a)&&n.b.equals(this.b)&&n.c.equals(this.c)}}const AS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ir={h:0,s:0,l:0},Qu={h:0,s:0,l:0};function Rh(o,n,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(n-o)*6*a:a<1/2?n:a<2/3?o+(n-o)*6*(2/3-a):o}class ze{constructor(n,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(n,a,s)}set(n,a,s){if(a===void 0&&s===void 0){const u=n;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(n,a,s);return this}setScalar(n){return this.r=n,this.g=n,this.b=n,this}setHex(n,a=gi){return n=Math.floor(n),this.r=(n>>16&255)/255,this.g=(n>>8&255)/255,this.b=(n&255)/255,we.toWorkingColorSpace(this,a),this}setRGB(n,a,s,u=we.workingColorSpace){return this.r=n,this.g=a,this.b=s,we.toWorkingColorSpace(this,u),this}setHSL(n,a,s,u=we.workingColorSpace){if(n=Fp(n,1),a=Me(a,0,1),s=Me(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Rh(d,f,n+1/3),this.g=Rh(d,f,n),this.b=Rh(d,f,n-1/3)}return we.toWorkingColorSpace(this,u),this}setStyle(n,a=gi){function s(f){f!==void 0&&parseFloat(f)<1&&console.warn("THREE.Color: Alpha component of "+n+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(n)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseInt(f[1],10))/100,Math.min(100,parseInt(f[2],10))/100,Math.min(100,parseInt(f[3],10))/100,a);break;case"hsl":case"hsla":if(f=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:console.warn("THREE.Color: Unknown color model "+n)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(n)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);console.warn("THREE.Color: Invalid hex color "+n)}else if(n&&n.length>0)return this.setColorName(n,a);return this}setColorName(n,a=gi){const s=AS[n.toLowerCase()];return s!==void 0?this.setHex(s,a):console.warn("THREE.Color: Unknown color "+n),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(n){return this.r=n.r,this.g=n.g,this.b=n.b,this}copySRGBToLinear(n){return this.r=ya(n.r),this.g=ya(n.g),this.b=ya(n.b),this}copyLinearToSRGB(n){return this.r=to(n.r),this.g=to(n.g),this.b=to(n.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(n=gi){return we.fromWorkingColorSpace(On.copy(this),n),Math.round(Me(On.r*255,0,255))*65536+Math.round(Me(On.g*255,0,255))*256+Math.round(Me(On.b*255,0,255))}getHexString(n=gi){return("000000"+this.getHex(n).toString(16)).slice(-6)}getHSL(n,a=we.workingColorSpace){we.fromWorkingColorSpace(On.copy(this),a);const s=On.r,u=On.g,f=On.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let p,_;const v=(h+d)/2;if(h===d)p=0,_=0;else{const g=d-h;switch(_=v<=.5?g/(d+h):g/(2-d-h),d){case s:p=(u-f)/g+(u<f?6:0);break;case u:p=(f-s)/g+2;break;case f:p=(s-u)/g+4;break}p/=6}return n.h=p,n.s=_,n.l=v,n}getRGB(n,a=we.workingColorSpace){return we.fromWorkingColorSpace(On.copy(this),a),n.r=On.r,n.g=On.g,n.b=On.b,n}getStyle(n=gi){we.fromWorkingColorSpace(On.copy(this),n);const a=On.r,s=On.g,u=On.b;return n!==gi?`color(${n} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(n,a,s){return this.getHSL(ir),this.setHSL(ir.h+n,ir.s+a,ir.l+s)}add(n){return this.r+=n.r,this.g+=n.g,this.b+=n.b,this}addColors(n,a){return this.r=n.r+a.r,this.g=n.g+a.g,this.b=n.b+a.b,this}addScalar(n){return this.r+=n,this.g+=n,this.b+=n,this}sub(n){return this.r=Math.max(0,this.r-n.r),this.g=Math.max(0,this.g-n.g),this.b=Math.max(0,this.b-n.b),this}multiply(n){return this.r*=n.r,this.g*=n.g,this.b*=n.b,this}multiplyScalar(n){return this.r*=n,this.g*=n,this.b*=n,this}lerp(n,a){return this.r+=(n.r-this.r)*a,this.g+=(n.g-this.g)*a,this.b+=(n.b-this.b)*a,this}lerpColors(n,a,s){return this.r=n.r+(a.r-n.r)*s,this.g=n.g+(a.g-n.g)*s,this.b=n.b+(a.b-n.b)*s,this}lerpHSL(n,a){this.getHSL(ir),n.getHSL(Qu);const s=fl(ir.h,Qu.h,a),u=fl(ir.s,Qu.s,a),f=fl(ir.l,Qu.l,a);return this.setHSL(s,u,f),this}setFromVector3(n){return this.r=n.x,this.g=n.y,this.b=n.z,this}applyMatrix3(n){const a=this.r,s=this.g,u=this.b,f=n.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(n){return n.r===this.r&&n.g===this.g&&n.b===this.b}fromArray(n,a=0){return this.r=n[a],this.g=n[a+1],this.b=n[a+2],this}toArray(n=[],a=0){return n[a]=this.r,n[a+1]=this.g,n[a+2]=this.b,n}fromBufferAttribute(n,a){return this.r=n.getX(a),this.g=n.getY(a),this.b=n.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const On=new ze;ze.NAMES=AS;let yT=0;class _l extends lo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yT++}),this.uuid=uo(),this.name="",this.type="Material",this.blending=Js,this.side=ur,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hh,this.blendDst=Gh,this.blendEquation=Vr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ze(0,0,0),this.blendAlpha=0,this.depthFunc=eo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=u0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(n){this._alphaTest>0!=n>0&&this.version++,this._alphaTest=n}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(n){if(n!==void 0)for(const a in n){const s=n[a];if(s===void 0){console.warn(`THREE.Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){console.warn(`THREE.Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(n){const a=n===void 0||typeof n=="string";a&&(n={textures:{},images:{}});const s={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(n).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(n).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(n).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(n).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(n).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(n).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(n).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(n).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(n).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(n).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(n).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(n).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(n).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(n).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(n).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(n).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(n).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(n).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(n).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(n).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(n).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(n).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(n).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(n).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==Js&&(s.blending=this.blending),this.side!==ur&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Hh&&(s.blendSrc=this.blendSrc),this.blendDst!==Gh&&(s.blendDst=this.blendDst),this.blendEquation!==Vr&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==eo&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==u0&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Os&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Os&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Os&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const p=f[h];delete p.metadata,d.push(p)}return d}if(a){const f=u(n.textures),d=u(n.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}clone(){return new this.constructor().copy(this)}copy(n){this.name=n.name,this.blending=n.blending,this.side=n.side,this.vertexColors=n.vertexColors,this.opacity=n.opacity,this.transparent=n.transparent,this.blendSrc=n.blendSrc,this.blendDst=n.blendDst,this.blendEquation=n.blendEquation,this.blendSrcAlpha=n.blendSrcAlpha,this.blendDstAlpha=n.blendDstAlpha,this.blendEquationAlpha=n.blendEquationAlpha,this.blendColor.copy(n.blendColor),this.blendAlpha=n.blendAlpha,this.depthFunc=n.depthFunc,this.depthTest=n.depthTest,this.depthWrite=n.depthWrite,this.stencilWriteMask=n.stencilWriteMask,this.stencilFunc=n.stencilFunc,this.stencilRef=n.stencilRef,this.stencilFuncMask=n.stencilFuncMask,this.stencilFail=n.stencilFail,this.stencilZFail=n.stencilZFail,this.stencilZPass=n.stencilZPass,this.stencilWrite=n.stencilWrite;const a=n.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=n.clipIntersection,this.clipShadows=n.clipShadows,this.shadowSide=n.shadowSide,this.colorWrite=n.colorWrite,this.precision=n.precision,this.polygonOffset=n.polygonOffset,this.polygonOffsetFactor=n.polygonOffsetFactor,this.polygonOffsetUnits=n.polygonOffsetUnits,this.dithering=n.dithering,this.alphaTest=n.alphaTest,this.alphaHash=n.alphaHash,this.alphaToCoverage=n.alphaToCoverage,this.premultipliedAlpha=n.premultipliedAlpha,this.forceSinglePass=n.forceSinglePass,this.visible=n.visible,this.toneMapped=n.toneMapped,this.userData=JSON.parse(JSON.stringify(n.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(n){n===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class RS extends _l{constructor(n){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ze(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ea,this.combine=lS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.lightMap=n.lightMap,this.lightMapIntensity=n.lightMapIntensity,this.aoMap=n.aoMap,this.aoMapIntensity=n.aoMapIntensity,this.specularMap=n.specularMap,this.alphaMap=n.alphaMap,this.envMap=n.envMap,this.envMapRotation.copy(n.envMapRotation),this.combine=n.combine,this.reflectivity=n.reflectivity,this.refractionRatio=n.refractionRatio,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.wireframeLinecap=n.wireframeLinecap,this.wireframeLinejoin=n.wireframeLinejoin,this.fog=n.fog,this}}const un=new rt,Ju=new Ve;let MT=0;class qi{constructor(n,a,s=!1){if(Array.isArray(n))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:MT++}),this.name="",this.array=n,this.itemSize=a,this.count=n!==void 0?n.length/a:0,this.normalized=s,this.usage=c0,this.updateRanges=[],this.gpuType=va,this.version=0}onUploadCallback(){}set needsUpdate(n){n===!0&&this.version++}setUsage(n){return this.usage=n,this}addUpdateRange(n,a){this.updateRanges.push({start:n,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(n){return this.name=n.name,this.array=new n.array.constructor(n.array),this.itemSize=n.itemSize,this.count=n.count,this.normalized=n.normalized,this.usage=n.usage,this.gpuType=n.gpuType,this}copyAt(n,a,s){n*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[n+u]=a.array[s+u];return this}copyArray(n){return this.array.set(n),this}applyMatrix3(n){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Ju.fromBufferAttribute(this,a),Ju.applyMatrix3(n),this.setXY(a,Ju.x,Ju.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)un.fromBufferAttribute(this,a),un.applyMatrix3(n),this.setXYZ(a,un.x,un.y,un.z);return this}applyMatrix4(n){for(let a=0,s=this.count;a<s;a++)un.fromBufferAttribute(this,a),un.applyMatrix4(n),this.setXYZ(a,un.x,un.y,un.z);return this}applyNormalMatrix(n){for(let a=0,s=this.count;a<s;a++)un.fromBufferAttribute(this,a),un.applyNormalMatrix(n),this.setXYZ(a,un.x,un.y,un.z);return this}transformDirection(n){for(let a=0,s=this.count;a<s;a++)un.fromBufferAttribute(this,a),un.transformDirection(n),this.setXYZ(a,un.x,un.y,un.z);return this}set(n,a=0){return this.array.set(n,a),this}getComponent(n,a){let s=this.array[n*this.itemSize+a];return this.normalized&&(s=js(s,this.array)),s}setComponent(n,a,s){return this.normalized&&(s=Fn(s,this.array)),this.array[n*this.itemSize+a]=s,this}getX(n){let a=this.array[n*this.itemSize];return this.normalized&&(a=js(a,this.array)),a}setX(n,a){return this.normalized&&(a=Fn(a,this.array)),this.array[n*this.itemSize]=a,this}getY(n){let a=this.array[n*this.itemSize+1];return this.normalized&&(a=js(a,this.array)),a}setY(n,a){return this.normalized&&(a=Fn(a,this.array)),this.array[n*this.itemSize+1]=a,this}getZ(n){let a=this.array[n*this.itemSize+2];return this.normalized&&(a=js(a,this.array)),a}setZ(n,a){return this.normalized&&(a=Fn(a,this.array)),this.array[n*this.itemSize+2]=a,this}getW(n){let a=this.array[n*this.itemSize+3];return this.normalized&&(a=js(a,this.array)),a}setW(n,a){return this.normalized&&(a=Fn(a,this.array)),this.array[n*this.itemSize+3]=a,this}setXY(n,a,s){return n*=this.itemSize,this.normalized&&(a=Fn(a,this.array),s=Fn(s,this.array)),this.array[n+0]=a,this.array[n+1]=s,this}setXYZ(n,a,s,u){return n*=this.itemSize,this.normalized&&(a=Fn(a,this.array),s=Fn(s,this.array),u=Fn(u,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this}setXYZW(n,a,s,u,f){return n*=this.itemSize,this.normalized&&(a=Fn(a,this.array),s=Fn(s,this.array),u=Fn(u,this.array),f=Fn(f,this.array)),this.array[n+0]=a,this.array[n+1]=s,this.array[n+2]=u,this.array[n+3]=f,this}onUpload(n){return this.onUploadCallback=n,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const n={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(n.name=this.name),this.usage!==c0&&(n.usage=this.usage),n}}class CS extends qi{constructor(n,a,s){super(new Uint16Array(n),a,s)}}class wS extends qi{constructor(n,a,s){super(new Uint32Array(n),a,s)}}class lr extends qi{constructor(n,a,s){super(new Float32Array(n),a,s)}}let ET=0;const mi=new nn,Ch=new Zn,ks=new rt,ri=new gl,ll=new gl,yn=new rt;class Ta extends lo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ET++}),this.uuid=uo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(n){return Array.isArray(n)?this.index=new(yS(n)?wS:CS)(n,1):this.index=n,this}setIndirect(n){return this.indirect=n,this}getIndirect(){return this.indirect}getAttribute(n){return this.attributes[n]}setAttribute(n,a){return this.attributes[n]=a,this}deleteAttribute(n){return delete this.attributes[n],this}hasAttribute(n){return this.attributes[n]!==void 0}addGroup(n,a,s=0){this.groups.push({start:n,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(n,a){this.drawRange.start=n,this.drawRange.count=a}applyMatrix4(n){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(n),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new ce().getNormalMatrix(n);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(n),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(n){return mi.makeRotationFromQuaternion(n),this.applyMatrix4(mi),this}rotateX(n){return mi.makeRotationX(n),this.applyMatrix4(mi),this}rotateY(n){return mi.makeRotationY(n),this.applyMatrix4(mi),this}rotateZ(n){return mi.makeRotationZ(n),this.applyMatrix4(mi),this}translate(n,a,s){return mi.makeTranslation(n,a,s),this.applyMatrix4(mi),this}scale(n,a,s){return mi.makeScale(n,a,s),this.applyMatrix4(mi),this}lookAt(n){return Ch.lookAt(n),Ch.updateMatrix(),this.applyMatrix4(Ch.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(n){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=n.length;u<f;u++){const d=n[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new lr(s,3))}else{const s=Math.min(n.length,a.count);for(let u=0;u<s;u++){const f=n[u];a.setXYZ(u,f.x,f.y,f.z||0)}n.length>a.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gl);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(n!==void 0){if(this.boundingBox.setFromBufferAttribute(n),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ri.setFromBufferAttribute(f),this.morphTargetsRelative?(yn.addVectors(this.boundingBox.min,ri.min),this.boundingBox.expandByPoint(yn),yn.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(yn)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ac);const n=this.attributes.position,a=this.morphAttributes.position;if(n&&n.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(n){const s=this.boundingSphere.center;if(ri.setFromBufferAttribute(n),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];ll.setFromBufferAttribute(h),this.morphTargetsRelative?(yn.addVectors(ri.min,ll.min),ri.expandByPoint(yn),yn.addVectors(ri.max,ll.max),ri.expandByPoint(yn)):(ri.expandByPoint(ll.min),ri.expandByPoint(ll.max))}ri.getCenter(s);let u=0;for(let f=0,d=n.count;f<d;f++)yn.fromBufferAttribute(n,f),u=Math.max(u,s.distanceToSquared(yn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],p=this.morphTargetsRelative;for(let _=0,v=h.count;_<v;_++)yn.fromBufferAttribute(h,_),p&&(ks.fromBufferAttribute(n,_),yn.add(ks)),u=Math.max(u,s.distanceToSquared(yn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const n=this.index,a=this.attributes;if(n===null||a.position===void 0||a.normal===void 0||a.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qi(new Float32Array(4*s.count),4));const d=this.getAttribute("tangent"),h=[],p=[];for(let X=0;X<s.count;X++)h[X]=new rt,p[X]=new rt;const _=new rt,v=new rt,g=new rt,x=new Ve,M=new Ve,b=new Ve,w=new rt,y=new rt;function S(X,U,C){_.fromBufferAttribute(s,X),v.fromBufferAttribute(s,U),g.fromBufferAttribute(s,C),x.fromBufferAttribute(f,X),M.fromBufferAttribute(f,U),b.fromBufferAttribute(f,C),v.sub(_),g.sub(_),M.sub(x),b.sub(x);const F=1/(M.x*b.y-b.x*M.y);isFinite(F)&&(w.copy(v).multiplyScalar(b.y).addScaledVector(g,-M.y).multiplyScalar(F),y.copy(g).multiplyScalar(M.x).addScaledVector(v,-b.x).multiplyScalar(F),h[X].add(w),h[U].add(w),h[C].add(w),p[X].add(y),p[U].add(y),p[C].add(y))}let P=this.groups;P.length===0&&(P=[{start:0,count:n.count}]);for(let X=0,U=P.length;X<U;++X){const C=P[X],F=C.start,ut=C.count;for(let st=F,gt=F+ut;st<gt;st+=3)S(n.getX(st+0),n.getX(st+1),n.getX(st+2))}const z=new rt,D=new rt,j=new rt,G=new rt;function O(X){j.fromBufferAttribute(u,X),G.copy(j);const U=h[X];z.copy(U),z.sub(j.multiplyScalar(j.dot(U))).normalize(),D.crossVectors(G,U);const F=D.dot(p[X])<0?-1:1;d.setXYZW(X,z.x,z.y,z.z,F)}for(let X=0,U=P.length;X<U;++X){const C=P[X],F=C.start,ut=C.count;for(let st=F,gt=F+ut;st<gt;st+=3)O(n.getX(st+0)),O(n.getX(st+1)),O(n.getX(st+2))}}computeVertexNormals(){const n=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new qi(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const u=new rt,f=new rt,d=new rt,h=new rt,p=new rt,_=new rt,v=new rt,g=new rt;if(n)for(let x=0,M=n.count;x<M;x+=3){const b=n.getX(x+0),w=n.getX(x+1),y=n.getX(x+2);u.fromBufferAttribute(a,b),f.fromBufferAttribute(a,w),d.fromBufferAttribute(a,y),v.subVectors(d,f),g.subVectors(u,f),v.cross(g),h.fromBufferAttribute(s,b),p.fromBufferAttribute(s,w),_.fromBufferAttribute(s,y),h.add(v),p.add(v),_.add(v),s.setXYZ(b,h.x,h.y,h.z),s.setXYZ(w,p.x,p.y,p.z),s.setXYZ(y,_.x,_.y,_.z)}else for(let x=0,M=a.count;x<M;x+=3)u.fromBufferAttribute(a,x+0),f.fromBufferAttribute(a,x+1),d.fromBufferAttribute(a,x+2),v.subVectors(d,f),g.subVectors(u,f),v.cross(g),s.setXYZ(x+0,v.x,v.y,v.z),s.setXYZ(x+1,v.x,v.y,v.z),s.setXYZ(x+2,v.x,v.y,v.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const n=this.attributes.normal;for(let a=0,s=n.count;a<s;a++)yn.fromBufferAttribute(n,a),yn.normalize(),n.setXYZ(a,yn.x,yn.y,yn.z)}toNonIndexed(){function n(h,p){const _=h.array,v=h.itemSize,g=h.normalized,x=new _.constructor(p.length*v);let M=0,b=0;for(let w=0,y=p.length;w<y;w++){h.isInterleavedBufferAttribute?M=p[w]*h.data.stride+h.offset:M=p[w]*v;for(let S=0;S<v;S++)x[b++]=_[M++]}return new qi(x,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Ta,s=this.index.array,u=this.attributes;for(const h in u){const p=u[h],_=n(p,s);a.setAttribute(h,_)}const f=this.morphAttributes;for(const h in f){const p=[],_=f[h];for(let v=0,g=_.length;v<g;v++){const x=_[v],M=n(x,s);p.push(M)}a.morphAttributes[h]=p}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const _=d[h];a.addGroup(_.start,_.count,_.materialIndex)}return a}toJSON(){const n={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),Object.keys(this.userData).length>0&&(n.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const _ in p)p[_]!==void 0&&(n[_]=p[_]);return n}n.data={attributes:{}};const a=this.index;a!==null&&(n.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const p in s){const _=s[p];n.data.attributes[p]=_.toJSON(n.data)}const u={};let f=!1;for(const p in this.morphAttributes){const _=this.morphAttributes[p],v=[];for(let g=0,x=_.length;g<x;g++){const M=_[g];v.push(M.toJSON(n.data))}v.length>0&&(u[p]=v,f=!0)}f&&(n.data.morphAttributes=u,n.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(n.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(n.data.boundingSphere={center:h.center.toArray(),radius:h.radius}),n}clone(){return new this.constructor().copy(this)}copy(n){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=n.name;const s=n.index;s!==null&&this.setIndex(s.clone(a));const u=n.attributes;for(const _ in u){const v=u[_];this.setAttribute(_,v.clone(a))}const f=n.morphAttributes;for(const _ in f){const v=[],g=f[_];for(let x=0,M=g.length;x<M;x++)v.push(g[x].clone(a));this.morphAttributes[_]=v}this.morphTargetsRelative=n.morphTargetsRelative;const d=n.groups;for(let _=0,v=d.length;_<v;_++){const g=d[_];this.addGroup(g.start,g.count,g.materialIndex)}const h=n.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=n.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=n.drawRange.start,this.drawRange.count=n.drawRange.count,this.userData=n.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const b0=new nn,Pr=new TS,$u=new Ac,A0=new rt,tc=new rt,ec=new rt,nc=new rt,wh=new rt,ic=new rt,R0=new rt,ac=new rt;class xa extends Zn{constructor(n=new Ta,a=new RS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=n,this.material=a,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),n.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=n.morphTargetInfluences.slice()),n.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},n.morphTargetDictionary)),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(n,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,n);const h=this.morphTargetInfluences;if(f&&h){ic.set(0,0,0);for(let p=0,_=f.length;p<_;p++){const v=h[p],g=f[p];v!==0&&(wh.fromBufferAttribute(g,n),d?ic.addScaledVector(wh,v):ic.addScaledVector(wh.sub(a),v))}a.add(ic)}return a}raycast(n,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),$u.copy(s.boundingSphere),$u.applyMatrix4(f),Pr.copy(n.ray).recast(n.near),!($u.containsPoint(Pr.origin)===!1&&(Pr.intersectSphere($u,A0)===null||Pr.origin.distanceToSquared(A0)>(n.far-n.near)**2))&&(b0.copy(f).invert(),Pr.copy(n.ray).applyMatrix4(b0),!(s.boundingBox!==null&&Pr.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(n,a,Pr)))}_computeIntersections(n,a,s){let u;const f=this.geometry,d=this.material,h=f.index,p=f.attributes.position,_=f.attributes.uv,v=f.attributes.uv1,g=f.attributes.normal,x=f.groups,M=f.drawRange;if(h!==null)if(Array.isArray(d))for(let b=0,w=x.length;b<w;b++){const y=x[b],S=d[y.materialIndex],P=Math.max(y.start,M.start),z=Math.min(h.count,Math.min(y.start+y.count,M.start+M.count));for(let D=P,j=z;D<j;D+=3){const G=h.getX(D),O=h.getX(D+1),X=h.getX(D+2);u=rc(this,S,n,s,_,v,g,G,O,X),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),w=Math.min(h.count,M.start+M.count);for(let y=b,S=w;y<S;y+=3){const P=h.getX(y),z=h.getX(y+1),D=h.getX(y+2);u=rc(this,d,n,s,_,v,g,P,z,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}else if(p!==void 0)if(Array.isArray(d))for(let b=0,w=x.length;b<w;b++){const y=x[b],S=d[y.materialIndex],P=Math.max(y.start,M.start),z=Math.min(p.count,Math.min(y.start+y.count,M.start+M.count));for(let D=P,j=z;D<j;D+=3){const G=D,O=D+1,X=D+2;u=rc(this,S,n,s,_,v,g,G,O,X),u&&(u.faceIndex=Math.floor(D/3),u.face.materialIndex=y.materialIndex,a.push(u))}}else{const b=Math.max(0,M.start),w=Math.min(p.count,M.start+M.count);for(let y=b,S=w;y<S;y+=3){const P=y,z=y+1,D=y+2;u=rc(this,d,n,s,_,v,g,P,z,D),u&&(u.faceIndex=Math.floor(y/3),a.push(u))}}}}function TT(o,n,a,s,u,f,d,h){let p;if(n.side===Wn?p=s.intersectTriangle(d,f,u,!0,h):p=s.intersectTriangle(u,f,d,n.side===ur,h),p===null)return null;ac.copy(h),ac.applyMatrix4(o.matrixWorld);const _=a.ray.origin.distanceTo(ac);return _<a.near||_>a.far?null:{distance:_,point:ac.clone(),object:o}}function rc(o,n,a,s,u,f,d,h,p,_){o.getVertexPosition(h,tc),o.getVertexPosition(p,ec),o.getVertexPosition(_,nc);const v=TT(o,n,a,s,tc,ec,nc,R0);if(v){const g=new rt;Ri.getBarycoord(R0,tc,ec,nc,g),u&&(v.uv=Ri.getInterpolatedAttribute(u,h,p,_,g,new Ve)),f&&(v.uv1=Ri.getInterpolatedAttribute(f,h,p,_,g,new Ve)),d&&(v.normal=Ri.getInterpolatedAttribute(d,h,p,_,g,new rt),v.normal.dot(s.direction)>0&&v.normal.multiplyScalar(-1));const x={a:h,b:p,c:_,normal:new rt,materialIndex:0};Ri.getNormal(tc,ec,nc,x.normal),v.face=x,v.barycoord=g}return v}class vl extends Ta{constructor(n=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:n,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const p=[],_=[],v=[],g=[];let x=0,M=0;b("z","y","x",-1,-1,s,a,n,d,f,0),b("z","y","x",1,-1,s,a,-n,d,f,1),b("x","z","y",1,1,n,s,a,u,d,2),b("x","z","y",1,-1,n,s,-a,u,d,3),b("x","y","z",1,-1,n,a,s,u,f,4),b("x","y","z",-1,-1,n,a,-s,u,f,5),this.setIndex(p),this.setAttribute("position",new lr(_,3)),this.setAttribute("normal",new lr(v,3)),this.setAttribute("uv",new lr(g,2));function b(w,y,S,P,z,D,j,G,O,X,U){const C=D/O,F=j/X,ut=D/2,st=j/2,gt=G/2,dt=O+1,Y=X+1;let it=0,Q=0;const St=new rt;for(let xt=0;xt<Y;xt++){const Ht=xt*F-st;for(let ee=0;ee<dt;ee++){const Ee=ee*C-ut;St[w]=Ee*P,St[y]=Ht*z,St[S]=gt,_.push(St.x,St.y,St.z),St[w]=0,St[y]=0,St[S]=G>0?1:-1,v.push(St.x,St.y,St.z),g.push(ee/O),g.push(1-xt/X),it+=1}}for(let xt=0;xt<X;xt++)for(let Ht=0;Ht<O;Ht++){const ee=x+Ht+dt*xt,Ee=x+Ht+dt*(xt+1),R=x+(Ht+1)+dt*(xt+1),Z=x+(Ht+1)+dt*xt;p.push(ee,Ee,Z),p.push(Ee,R,Z),Q+=6}h.addGroup(M,Q,U),M+=Q,x+=it}}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new vl(n.width,n.height,n.depth,n.widthSegments,n.heightSegments,n.depthSegments)}}function oo(o){const n={};for(const a in o){n[a]={};for(const s in o[a]){const u=o[a][s];u&&(u.isColor||u.isMatrix3||u.isMatrix4||u.isVector2||u.isVector3||u.isVector4||u.isTexture||u.isQuaternion)?u.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),n[a][s]=null):n[a][s]=u.clone():Array.isArray(u)?n[a][s]=u.slice():n[a][s]=u}}return n}function Hn(o){const n={};for(let a=0;a<o.length;a++){const s=oo(o[a]);for(const u in s)n[u]=s[u]}return n}function bT(o){const n=[];for(let a=0;a<o.length;a++)n.push(o[a].clone());return n}function DS(o){const n=o.getRenderTarget();return n===null?o.outputColorSpace:n.isXRRenderTarget===!0?n.texture.colorSpace:we.workingColorSpace}const AT={clone:oo,merge:Hn};var RT=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,CT=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class cr extends _l{constructor(n){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RT,this.fragmentShader=CT,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,n!==void 0&&this.setValues(n)}copy(n){return super.copy(n),this.fragmentShader=n.fragmentShader,this.vertexShader=n.vertexShader,this.uniforms=oo(n.uniforms),this.uniformsGroups=bT(n.uniformsGroups),this.defines=Object.assign({},n.defines),this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this.fog=n.fog,this.lights=n.lights,this.clipping=n.clipping,this.extensions=Object.assign({},n.extensions),this.glslVersion=n.glslVersion,this}toJSON(n){const a=super.toJSON(n);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(n).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}}class US extends Zn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Sa}copy(n,a){return super.copy(n,a),this.matrixWorldInverse.copy(n.matrixWorldInverse),this.projectionMatrix.copy(n.projectionMatrix),this.projectionMatrixInverse.copy(n.projectionMatrixInverse),this.coordinateSystem=n.coordinateSystem,this}getWorldDirection(n){return super.getWorldDirection(n).negate()}updateMatrixWorld(n){super.updateMatrixWorld(n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(n,a){super.updateWorldMatrix(n,a),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ar=new rt,C0=new Ve,w0=new Ve;class _i extends US{constructor(n=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=n,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.fov=n.fov,this.zoom=n.zoom,this.near=n.near,this.far=n.far,this.focus=n.focus,this.aspect=n.aspect,this.view=n.view===null?null:Object.assign({},n.view),this.filmGauge=n.filmGauge,this.filmOffset=n.filmOffset,this}setFocalLength(n){const a=.5*this.getFilmHeight()/n;this.fov=hl*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const n=Math.tan(cl*.5*this.fov);return .5*this.getFilmHeight()/n}getEffectiveFOV(){return hl*2*Math.atan(Math.tan(cl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(n,a,s){ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(ar.x,ar.y).multiplyScalar(-n/ar.z),ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(ar.x,ar.y).multiplyScalar(-n/ar.z)}getViewSize(n,a){return this.getViewBounds(n,C0,w0),a.subVectors(w0,C0)}setViewOffset(n,a,s,u,f,d){this.aspect=n/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=this.near;let a=n*Math.tan(cl*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,_=d.fullHeight;f+=d.offsetX*u/p,a-=d.offsetY*s/_,u*=d.width/p,s*=d.height/_}const h=this.filmOffset;h!==0&&(f+=n*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,n,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}const qs=-90,Ys=1;class wT extends Zn{constructor(n,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new _i(qs,Ys,n,a);u.layers=this.layers,this.add(u);const f=new _i(qs,Ys,n,a);f.layers=this.layers,this.add(f);const d=new _i(qs,Ys,n,a);d.layers=this.layers,this.add(d);const h=new _i(qs,Ys,n,a);h.layers=this.layers,this.add(h);const p=new _i(qs,Ys,n,a);p.layers=this.layers,this.add(p);const _=new _i(qs,Ys,n,a);_.layers=this.layers,this.add(_)}updateCoordinateSystem(){const n=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,p]=a;for(const _ of a)this.remove(_);if(n===Sa)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(n===Ec)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+n);for(const _ of a)this.add(_),_.updateMatrixWorld()}update(n,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==n.coordinateSystem&&(this.coordinateSystem=n.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,p,_,v]=this.children,g=n.getRenderTarget(),x=n.getActiveCubeFace(),M=n.getActiveMipmapLevel(),b=n.xr.enabled;n.xr.enabled=!1;const w=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,n.setRenderTarget(s,0,u),n.render(a,f),n.setRenderTarget(s,1,u),n.render(a,d),n.setRenderTarget(s,2,u),n.render(a,h),n.setRenderTarget(s,3,u),n.render(a,p),n.setRenderTarget(s,4,u),n.render(a,_),s.texture.generateMipmaps=w,n.setRenderTarget(s,5,u),n.render(a,v),n.setRenderTarget(g,x,M),n.xr.enabled=b,s.texture.needsPMREMUpdate=!0}}class NS extends jn{constructor(n,a,s,u,f,d,h,p,_,v){n=n!==void 0?n:[],a=a!==void 0?a:no,super(n,a,s,u,f,d,h,p,_,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(n){this.image=n}}class DT extends Wr{constructor(n=1,a={}){super(n,n,a),this.isWebGLCubeRenderTarget=!0;const s={width:n,height:n,depth:1},u=[s,s,s,s,s,s];this.texture=new NS(u,a.mapping,a.wrapS,a.wrapT,a.magFilter,a.minFilter,a.format,a.type,a.anisotropy,a.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=a.generateMipmaps!==void 0?a.generateMipmaps:!1,this.texture.minFilter=a.minFilter!==void 0?a.minFilter:Xi}fromEquirectangularTexture(n,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},u=new vl(5,5,5),f=new cr({name:"CubemapFromEquirect",uniforms:oo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Wn,blending:sr});f.uniforms.tEquirect.value=a;const d=new xa(u,f),h=a.minFilter;return a.minFilter===qr&&(a.minFilter=Xi),new wT(1,10,this).update(n,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(n,a,s,u){const f=n.getRenderTarget();for(let d=0;d<6;d++)n.setRenderTarget(this,d),n.clear(a,s,u);n.setRenderTarget(f)}}class sc extends Zn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const UT={type:"move"};class Dh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new sc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new sc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new sc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt),this._grip}dispatchEvent(n){return this._targetRay!==null&&this._targetRay.dispatchEvent(n),this._grip!==null&&this._grip.dispatchEvent(n),this._hand!==null&&this._hand.dispatchEvent(n),this}connect(n){if(n&&n.hand){const a=this._hand;if(a)for(const s of n.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:n}),this}disconnect(n){return this.dispatchEvent({type:"disconnected",data:n}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(n,a,s){let u=null,f=null,d=null;const h=this._targetRay,p=this._grip,_=this._hand;if(n&&a.session.visibilityState!=="visible-blurred"){if(_&&n.hand){d=!0;for(const w of n.hand.values()){const y=a.getJointPose(w,s),S=this._getHandJoint(_,w);y!==null&&(S.matrix.fromArray(y.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=y.radius),S.visible=y!==null}const v=_.joints["index-finger-tip"],g=_.joints["thumb-tip"],x=v.position.distanceTo(g.position),M=.02,b=.005;_.inputState.pinching&&x>M+b?(_.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:n.handedness,target:this})):!_.inputState.pinching&&x<=M-b&&(_.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:n.handedness,target:this}))}else p!==null&&n.gripSpace&&(f=a.getPose(n.gripSpace,s),f!==null&&(p.matrix.fromArray(f.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,f.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(f.linearVelocity)):p.hasLinearVelocity=!1,f.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(f.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(u=a.getPose(n.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(UT)))}return h!==null&&(h.visible=u!==null),p!==null&&(p.visible=f!==null),_!==null&&(_.visible=d!==null),this}_getHandJoint(n,a){if(n.joints[a.jointName]===void 0){const s=new sc;s.matrixAutoUpdate=!1,s.visible=!1,n.joints[a.jointName]=s,n.add(s)}return n.joints[a.jointName]}}class NT extends Zn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ea,this.environmentIntensity=1,this.environmentRotation=new Ea,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(n,a){return super.copy(n,a),n.background!==null&&(this.background=n.background.clone()),n.environment!==null&&(this.environment=n.environment.clone()),n.fog!==null&&(this.fog=n.fog.clone()),this.backgroundBlurriness=n.backgroundBlurriness,this.backgroundIntensity=n.backgroundIntensity,this.backgroundRotation.copy(n.backgroundRotation),this.environmentIntensity=n.environmentIntensity,this.environmentRotation.copy(n.environmentRotation),n.overrideMaterial!==null&&(this.overrideMaterial=n.overrideMaterial.clone()),this.matrixAutoUpdate=n.matrixAutoUpdate,this}toJSON(n){const a=super.toJSON(n);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(a.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(a.object.backgroundIntensity=this.backgroundIntensity),a.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(a.object.environmentIntensity=this.environmentIntensity),a.object.environmentRotation=this.environmentRotation.toArray(),a}}const Uh=new rt,LT=new rt,OT=new ce;class Hr{constructor(n=new rt(1,0,0),a=0){this.isPlane=!0,this.normal=n,this.constant=a}set(n,a){return this.normal.copy(n),this.constant=a,this}setComponents(n,a,s,u){return this.normal.set(n,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(n,a){return this.normal.copy(n),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(n,a,s){const u=Uh.subVectors(s,a).cross(LT.subVectors(n,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,n),this}copy(n){return this.normal.copy(n.normal),this.constant=n.constant,this}normalize(){const n=1/this.normal.length();return this.normal.multiplyScalar(n),this.constant*=n,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(n){return this.normal.dot(n)+this.constant}distanceToSphere(n){return this.distanceToPoint(n.center)-n.radius}projectPoint(n,a){return a.copy(n).addScaledVector(this.normal,-this.distanceToPoint(n))}intersectLine(n,a){const s=n.delta(Uh),u=this.normal.dot(s);if(u===0)return this.distanceToPoint(n.start)===0?a.copy(n.start):null;const f=-(n.start.dot(this.normal)+this.constant)/u;return f<0||f>1?null:a.copy(n.start).addScaledVector(s,f)}intersectsLine(n){const a=this.distanceToPoint(n.start),s=this.distanceToPoint(n.end);return a<0&&s>0||s<0&&a>0}intersectsBox(n){return n.intersectsPlane(this)}intersectsSphere(n){return n.intersectsPlane(this)}coplanarPoint(n){return n.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(n,a){const s=a||OT.getNormalMatrix(n),u=this.coplanarPoint(Uh).applyMatrix4(n),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(n){return this.constant-=n.dot(this.normal),this}equals(n){return n.normal.equals(this.normal)&&n.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ir=new Ac,oc=new rt;class LS{constructor(n=new Hr,a=new Hr,s=new Hr,u=new Hr,f=new Hr,d=new Hr){this.planes=[n,a,s,u,f,d]}set(n,a,s,u,f,d){const h=this.planes;return h[0].copy(n),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(n){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(n.planes[s]);return this}setFromProjectionMatrix(n,a=Sa){const s=this.planes,u=n.elements,f=u[0],d=u[1],h=u[2],p=u[3],_=u[4],v=u[5],g=u[6],x=u[7],M=u[8],b=u[9],w=u[10],y=u[11],S=u[12],P=u[13],z=u[14],D=u[15];if(s[0].setComponents(p-f,x-_,y-M,D-S).normalize(),s[1].setComponents(p+f,x+_,y+M,D+S).normalize(),s[2].setComponents(p+d,x+v,y+b,D+P).normalize(),s[3].setComponents(p-d,x-v,y-b,D-P).normalize(),s[4].setComponents(p-h,x-g,y-w,D-z).normalize(),a===Sa)s[5].setComponents(p+h,x+g,y+w,D+z).normalize();else if(a===Ec)s[5].setComponents(h,g,w,z).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(n){if(n.boundingSphere!==void 0)n.boundingSphere===null&&n.computeBoundingSphere(),Ir.copy(n.boundingSphere).applyMatrix4(n.matrixWorld);else{const a=n.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Ir.copy(a.boundingSphere).applyMatrix4(n.matrixWorld)}return this.intersectsSphere(Ir)}intersectsSprite(n){return Ir.center.set(0,0,0),Ir.radius=.7071067811865476,Ir.applyMatrix4(n.matrixWorld),this.intersectsSphere(Ir)}intersectsSphere(n){const a=this.planes,s=n.center,u=-n.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(n){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(oc.x=u.normal.x>0?n.max.x:n.min.x,oc.y=u.normal.y>0?n.max.y:n.min.y,oc.z=u.normal.z>0?n.max.z:n.min.z,u.distanceToPoint(oc)<0)return!1}return!0}containsPoint(n){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(n)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class OS extends _l{constructor(n){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ze(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(n)}copy(n){return super.copy(n),this.color.copy(n.color),this.map=n.map,this.alphaMap=n.alphaMap,this.size=n.size,this.sizeAttenuation=n.sizeAttenuation,this.fog=n.fog,this}}const D0=new nn,bp=new TS,lc=new Ac,uc=new rt;class zT extends Zn{constructor(n=new Ta,a=new OS){super(),this.isPoints=!0,this.type="Points",this.geometry=n,this.material=a,this.updateMorphTargets()}copy(n,a){return super.copy(n,a),this.material=Array.isArray(n.material)?n.material.slice():n.material,this.geometry=n.geometry,this}raycast(n,a){const s=this.geometry,u=this.matrixWorld,f=n.params.Points.threshold,d=s.drawRange;if(s.boundingSphere===null&&s.computeBoundingSphere(),lc.copy(s.boundingSphere),lc.applyMatrix4(u),lc.radius+=f,n.ray.intersectsSphere(lc)===!1)return;D0.copy(u).invert(),bp.copy(n.ray).applyMatrix4(D0);const h=f/((this.scale.x+this.scale.y+this.scale.z)/3),p=h*h,_=s.index,g=s.attributes.position;if(_!==null){const x=Math.max(0,d.start),M=Math.min(_.count,d.start+d.count);for(let b=x,w=M;b<w;b++){const y=_.getX(b);uc.fromBufferAttribute(g,y),U0(uc,y,p,u,n,a,this)}}else{const x=Math.max(0,d.start),M=Math.min(g.count,d.start+d.count);for(let b=x,w=M;b<w;b++)uc.fromBufferAttribute(g,b),U0(uc,b,p,u,n,a,this)}}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}}function U0(o,n,a,s,u,f,d){const h=bp.distanceSqToPoint(o);if(h<a){const p=new rt;bp.closestPointToPoint(o,p),p.applyMatrix4(s);const _=u.ray.origin.distanceTo(p);if(_<u.near||_>u.far)return;f.push({distance:_,distanceToRay:Math.sqrt(h),point:p,index:n,face:null,faceIndex:null,barycoord:null,object:d})}}class zS extends jn{constructor(n,a,s,u,f,d,h,p,_,v=$s){if(v!==$s&&v!==ro)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");s===void 0&&v===$s&&(s=Yr),s===void 0&&v===ro&&(s=ao),super(null,u,f,d,h,p,v,s,_),this.isDepthTexture=!0,this.image={width:n,height:a},this.magFilter=h!==void 0?h:wi,this.minFilter=p!==void 0?p:wi,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(n){return super.copy(n),this.compareFunction=n.compareFunction,this}toJSON(n){const a=super.toJSON(n);return this.compareFunction!==null&&(a.compareFunction=this.compareFunction),a}}class Rc extends Ta{constructor(n=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:n,height:a,widthSegments:s,heightSegments:u};const f=n/2,d=a/2,h=Math.floor(s),p=Math.floor(u),_=h+1,v=p+1,g=n/h,x=a/p,M=[],b=[],w=[],y=[];for(let S=0;S<v;S++){const P=S*x-d;for(let z=0;z<_;z++){const D=z*g-f;b.push(D,-P,0),w.push(0,0,1),y.push(z/h),y.push(1-S/p)}}for(let S=0;S<p;S++)for(let P=0;P<h;P++){const z=P+_*S,D=P+_*(S+1),j=P+1+_*(S+1),G=P+1+_*S;M.push(z,D,G),M.push(D,j,G)}this.setIndex(M),this.setAttribute("position",new lr(b,3)),this.setAttribute("normal",new lr(w,3)),this.setAttribute("uv",new lr(y,2))}copy(n){return super.copy(n),this.parameters=Object.assign({},n.parameters),this}static fromJSON(n){return new Rc(n.width,n.height,n.widthSegments,n.heightSegments)}}class PT extends _l{constructor(n){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=UE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(n)}copy(n){return super.copy(n),this.depthPacking=n.depthPacking,this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this.wireframe=n.wireframe,this.wireframeLinewidth=n.wireframeLinewidth,this}}class IT extends _l{constructor(n){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(n)}copy(n){return super.copy(n),this.map=n.map,this.alphaMap=n.alphaMap,this.displacementMap=n.displacementMap,this.displacementScale=n.displacementScale,this.displacementBias=n.displacementBias,this}}class BT extends US{constructor(n=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=n,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(n,a){return super.copy(n,a),this.left=n.left,this.right=n.right,this.top=n.top,this.bottom=n.bottom,this.near=n.near,this.far=n.far,this.zoom=n.zoom,this.view=n.view===null?null:Object.assign({},n.view),this}setViewOffset(n,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=n,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const n=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-n,d=s+n,h=u+a,p=u-a;if(this.view!==null&&this.view.enabled){const _=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=_*this.view.offsetX,d=f+_*this.view.width,h-=v*this.view.offsetY,p=h-v*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(n){const a=super.toJSON(n);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}class FT extends _i{constructor(n=[]){super(),this.isArrayCamera=!0,this.cameras=n,this.index=0}}function N0(o,n,a,s){const u=HT(s);switch(a){case hS:return o*n;case mS:return o*n;case gS:return o*n*2;case _S:return o*n/u.components*u.byteLength;case Pp:return o*n/u.components*u.byteLength;case vS:return o*n*2/u.components*u.byteLength;case Ip:return o*n*2/u.components*u.byteLength;case pS:return o*n*3/u.components*u.byteLength;case Ci:return o*n*4/u.components*u.byteLength;case Bp:return o*n*4/u.components*u.byteLength;case mc:case gc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case _c:case vc:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case tp:case np:return Math.max(o,16)*Math.max(n,8)/4;case $h:case ep:return Math.max(o,8)*Math.max(n,8)/2;case ip:case ap:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*8;case rp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case sp:return Math.floor((o+3)/4)*Math.floor((n+3)/4)*16;case op:return Math.floor((o+4)/5)*Math.floor((n+3)/4)*16;case lp:return Math.floor((o+4)/5)*Math.floor((n+4)/5)*16;case up:return Math.floor((o+5)/6)*Math.floor((n+4)/5)*16;case cp:return Math.floor((o+5)/6)*Math.floor((n+5)/6)*16;case fp:return Math.floor((o+7)/8)*Math.floor((n+4)/5)*16;case dp:return Math.floor((o+7)/8)*Math.floor((n+5)/6)*16;case hp:return Math.floor((o+7)/8)*Math.floor((n+7)/8)*16;case pp:return Math.floor((o+9)/10)*Math.floor((n+4)/5)*16;case mp:return Math.floor((o+9)/10)*Math.floor((n+5)/6)*16;case gp:return Math.floor((o+9)/10)*Math.floor((n+7)/8)*16;case _p:return Math.floor((o+9)/10)*Math.floor((n+9)/10)*16;case vp:return Math.floor((o+11)/12)*Math.floor((n+9)/10)*16;case Sp:return Math.floor((o+11)/12)*Math.floor((n+11)/12)*16;case Sc:case xp:case yp:return Math.ceil(o/4)*Math.ceil(n/4)*16;case SS:case Mp:return Math.ceil(o/4)*Math.ceil(n/4)*8;case Ep:case Tp:return Math.ceil(o/4)*Math.ceil(n/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function HT(o){switch(o){case Ma:case cS:return{byteLength:1,components:1};case dl:case fS:case pl:return{byteLength:2,components:1};case Op:case zp:return{byteLength:2,components:4};case Yr:case Lp:case va:return{byteLength:4,components:1};case dS:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Np}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Np);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function PS(){let o=null,n=!1,a=null,s=null;function u(f,d){a(f,d),s=o.requestAnimationFrame(u)}return{start:function(){n!==!0&&a!==null&&(s=o.requestAnimationFrame(u),n=!0)},stop:function(){o.cancelAnimationFrame(s),n=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function GT(o){const n=new WeakMap;function a(h,p){const _=h.array,v=h.usage,g=_.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,_,v),h.onUploadCallback();let M;if(_ instanceof Float32Array)M=o.FLOAT;else if(_ instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(_ instanceof Int16Array)M=o.SHORT;else if(_ instanceof Uint32Array)M=o.UNSIGNED_INT;else if(_ instanceof Int32Array)M=o.INT;else if(_ instanceof Int8Array)M=o.BYTE;else if(_ instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(_ instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+_);return{buffer:x,type:M,bytesPerElement:_.BYTES_PER_ELEMENT,version:h.version,size:g}}function s(h,p,_){const v=p.array,g=p.updateRanges;if(o.bindBuffer(_,h),g.length===0)o.bufferSubData(_,0,v);else{g.sort((M,b)=>M.start-b.start);let x=0;for(let M=1;M<g.length;M++){const b=g[x],w=g[M];w.start<=b.start+b.count+1?b.count=Math.max(b.count,w.start+w.count-b.start):(++x,g[x]=w)}g.length=x+1;for(let M=0,b=g.length;M<b;M++){const w=g[M];o.bufferSubData(_,w.start*v.BYTES_PER_ELEMENT,v,w.start,w.count)}p.clearUpdateRanges()}p.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),n.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=n.get(h);p&&(o.deleteBuffer(p.buffer),n.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const v=n.get(h);(!v||v.version<h.version)&&n.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const _=n.get(h);if(_===void 0)n.set(h,a(h,p));else if(_.version<h.version){if(_.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(_.buffer,h,p),_.version=h.version}}return{get:u,remove:f,update:d}}var VT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,XT=`#ifdef USE_ALPHAHASH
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
#endif`,kT=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,qT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,YT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,WT=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,jT=`#ifdef USE_AOMAP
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
#endif`,ZT=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,KT=`#ifdef USE_BATCHING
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
#endif`,QT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,JT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$T=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,tb=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,eb=`#ifdef USE_IRIDESCENCE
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
#endif`,nb=`#ifdef USE_BUMPMAP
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
#endif`,ib=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,ab=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rb=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,sb=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ob=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,lb=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,ub=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,cb=`#if defined( USE_COLOR_ALPHA )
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
#endif`,fb=`#define PI 3.141592653589793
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
} // validated`,db=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,hb=`vec3 transformedNormal = objectNormal;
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
#endif`,pb=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,mb=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,gb=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,_b=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,vb="gl_FragColor = linearToOutputTexel( gl_FragColor );",Sb=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,xb=`#ifdef USE_ENVMAP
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
#endif`,yb=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Mb=`#ifdef USE_ENVMAP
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
#endif`,Eb=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Tb=`#ifdef USE_ENVMAP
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
#endif`,bb=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ab=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Cb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wb=`#ifdef USE_GRADIENTMAP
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
}`,Db=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ub=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lb=`uniform bool receiveShadow;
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
#endif`,Ob=`#ifdef USE_ENVMAP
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
#endif`,zb=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ib=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Bb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Fb=`PhysicalMaterial material;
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
#endif`,Hb=`struct PhysicalMaterial {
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
}`,Gb=`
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
#endif`,Vb=`#if defined( RE_IndirectDiffuse )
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
#endif`,Xb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kb=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Yb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Wb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Qb=`#if defined( USE_POINTS_UV )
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
#endif`,Jb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$b=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tA=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,eA=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nA=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,iA=`#ifdef USE_MORPHTARGETS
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
#endif`,aA=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,rA=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,sA=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,oA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,lA=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uA=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,cA=`#ifdef USE_NORMALMAP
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
#endif`,fA=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,dA=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,hA=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,pA=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mA=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,gA=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,_A=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vA=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,SA=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,xA=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,yA=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,MA=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,EA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,TA=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bA=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,AA=`float getShadowMask() {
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
}`,RA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,CA=`#ifdef USE_SKINNING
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
#endif`,wA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DA=`#ifdef USE_SKINNING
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
#endif`,UA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,LA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,OA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zA=`#ifdef USE_TRANSMISSION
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
#endif`,PA=`#ifdef USE_TRANSMISSION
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
#endif`,IA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,BA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,FA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,HA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const GA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,VA=`uniform sampler2D t2D;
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
}`,XA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kA=`#ifdef ENVMAP_TYPE_CUBE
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
}`,qA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,WA=`#include <common>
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
}`,jA=`#if DEPTH_PACKING == 3200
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
}`,ZA=`#define DISTANCE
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
}`,KA=`#define DISTANCE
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
}`,QA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,JA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$A=`uniform float scale;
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
}`,t1=`uniform vec3 diffuse;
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
}`,e1=`#include <common>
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
}`,n1=`uniform vec3 diffuse;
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
}`,i1=`#define LAMBERT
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
}`,a1=`#define LAMBERT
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
}`,r1=`#define MATCAP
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
}`,s1=`#define MATCAP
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
}`,o1=`#define NORMAL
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
}`,l1=`#define NORMAL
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
}`,u1=`#define PHONG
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
}`,c1=`#define PHONG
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
}`,f1=`#define STANDARD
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
}`,d1=`#define STANDARD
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
}`,h1=`#define TOON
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
}`,p1=`#define TOON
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
}`,m1=`uniform float size;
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
}`,g1=`uniform vec3 diffuse;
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
}`,_1=`#include <common>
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
}`,v1=`uniform vec3 color;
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
}`,S1=`uniform float rotation;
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
}`,x1=`uniform vec3 diffuse;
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
}`,fe={alphahash_fragment:VT,alphahash_pars_fragment:XT,alphamap_fragment:kT,alphamap_pars_fragment:qT,alphatest_fragment:YT,alphatest_pars_fragment:WT,aomap_fragment:jT,aomap_pars_fragment:ZT,batching_pars_vertex:KT,batching_vertex:QT,begin_vertex:JT,beginnormal_vertex:$T,bsdfs:tb,iridescence_fragment:eb,bumpmap_pars_fragment:nb,clipping_planes_fragment:ib,clipping_planes_pars_fragment:ab,clipping_planes_pars_vertex:rb,clipping_planes_vertex:sb,color_fragment:ob,color_pars_fragment:lb,color_pars_vertex:ub,color_vertex:cb,common:fb,cube_uv_reflection_fragment:db,defaultnormal_vertex:hb,displacementmap_pars_vertex:pb,displacementmap_vertex:mb,emissivemap_fragment:gb,emissivemap_pars_fragment:_b,colorspace_fragment:vb,colorspace_pars_fragment:Sb,envmap_fragment:xb,envmap_common_pars_fragment:yb,envmap_pars_fragment:Mb,envmap_pars_vertex:Eb,envmap_physical_pars_fragment:Ob,envmap_vertex:Tb,fog_vertex:bb,fog_pars_vertex:Ab,fog_fragment:Rb,fog_pars_fragment:Cb,gradientmap_pars_fragment:wb,lightmap_pars_fragment:Db,lights_lambert_fragment:Ub,lights_lambert_pars_fragment:Nb,lights_pars_begin:Lb,lights_toon_fragment:zb,lights_toon_pars_fragment:Pb,lights_phong_fragment:Ib,lights_phong_pars_fragment:Bb,lights_physical_fragment:Fb,lights_physical_pars_fragment:Hb,lights_fragment_begin:Gb,lights_fragment_maps:Vb,lights_fragment_end:Xb,logdepthbuf_fragment:kb,logdepthbuf_pars_fragment:qb,logdepthbuf_pars_vertex:Yb,logdepthbuf_vertex:Wb,map_fragment:jb,map_pars_fragment:Zb,map_particle_fragment:Kb,map_particle_pars_fragment:Qb,metalnessmap_fragment:Jb,metalnessmap_pars_fragment:$b,morphinstance_vertex:tA,morphcolor_vertex:eA,morphnormal_vertex:nA,morphtarget_pars_vertex:iA,morphtarget_vertex:aA,normal_fragment_begin:rA,normal_fragment_maps:sA,normal_pars_fragment:oA,normal_pars_vertex:lA,normal_vertex:uA,normalmap_pars_fragment:cA,clearcoat_normal_fragment_begin:fA,clearcoat_normal_fragment_maps:dA,clearcoat_pars_fragment:hA,iridescence_pars_fragment:pA,opaque_fragment:mA,packing:gA,premultiplied_alpha_fragment:_A,project_vertex:vA,dithering_fragment:SA,dithering_pars_fragment:xA,roughnessmap_fragment:yA,roughnessmap_pars_fragment:MA,shadowmap_pars_fragment:EA,shadowmap_pars_vertex:TA,shadowmap_vertex:bA,shadowmask_pars_fragment:AA,skinbase_vertex:RA,skinning_pars_vertex:CA,skinning_vertex:wA,skinnormal_vertex:DA,specularmap_fragment:UA,specularmap_pars_fragment:NA,tonemapping_fragment:LA,tonemapping_pars_fragment:OA,transmission_fragment:zA,transmission_pars_fragment:PA,uv_pars_fragment:IA,uv_pars_vertex:BA,uv_vertex:FA,worldpos_vertex:HA,background_vert:GA,background_frag:VA,backgroundCube_vert:XA,backgroundCube_frag:kA,cube_vert:qA,cube_frag:YA,depth_vert:WA,depth_frag:jA,distanceRGBA_vert:ZA,distanceRGBA_frag:KA,equirect_vert:QA,equirect_frag:JA,linedashed_vert:$A,linedashed_frag:t1,meshbasic_vert:e1,meshbasic_frag:n1,meshlambert_vert:i1,meshlambert_frag:a1,meshmatcap_vert:r1,meshmatcap_frag:s1,meshnormal_vert:o1,meshnormal_frag:l1,meshphong_vert:u1,meshphong_frag:c1,meshphysical_vert:f1,meshphysical_frag:d1,meshtoon_vert:h1,meshtoon_frag:p1,points_vert:m1,points_frag:g1,shadow_vert:_1,shadow_frag:v1,sprite_vert:S1,sprite_frag:x1},Ut={common:{diffuse:{value:new ze(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ze(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ze(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new ze(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},Vi={basic:{uniforms:Hn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.fog]),vertexShader:fe.meshbasic_vert,fragmentShader:fe.meshbasic_frag},lambert:{uniforms:Hn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ze(0)}}]),vertexShader:fe.meshlambert_vert,fragmentShader:fe.meshlambert_frag},phong:{uniforms:Hn([Ut.common,Ut.specularmap,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,Ut.lights,{emissive:{value:new ze(0)},specular:{value:new ze(1118481)},shininess:{value:30}}]),vertexShader:fe.meshphong_vert,fragmentShader:fe.meshphong_frag},standard:{uniforms:Hn([Ut.common,Ut.envmap,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.roughnessmap,Ut.metalnessmap,Ut.fog,Ut.lights,{emissive:{value:new ze(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag},toon:{uniforms:Hn([Ut.common,Ut.aomap,Ut.lightmap,Ut.emissivemap,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.gradientmap,Ut.fog,Ut.lights,{emissive:{value:new ze(0)}}]),vertexShader:fe.meshtoon_vert,fragmentShader:fe.meshtoon_frag},matcap:{uniforms:Hn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,Ut.fog,{matcap:{value:null}}]),vertexShader:fe.meshmatcap_vert,fragmentShader:fe.meshmatcap_frag},points:{uniforms:Hn([Ut.points,Ut.fog]),vertexShader:fe.points_vert,fragmentShader:fe.points_frag},dashed:{uniforms:Hn([Ut.common,Ut.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:fe.linedashed_vert,fragmentShader:fe.linedashed_frag},depth:{uniforms:Hn([Ut.common,Ut.displacementmap]),vertexShader:fe.depth_vert,fragmentShader:fe.depth_frag},normal:{uniforms:Hn([Ut.common,Ut.bumpmap,Ut.normalmap,Ut.displacementmap,{opacity:{value:1}}]),vertexShader:fe.meshnormal_vert,fragmentShader:fe.meshnormal_frag},sprite:{uniforms:Hn([Ut.sprite,Ut.fog]),vertexShader:fe.sprite_vert,fragmentShader:fe.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:fe.background_vert,fragmentShader:fe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:fe.backgroundCube_vert,fragmentShader:fe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:fe.cube_vert,fragmentShader:fe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:fe.equirect_vert,fragmentShader:fe.equirect_frag},distanceRGBA:{uniforms:Hn([Ut.common,Ut.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:fe.distanceRGBA_vert,fragmentShader:fe.distanceRGBA_frag},shadow:{uniforms:Hn([Ut.lights,Ut.fog,{color:{value:new ze(0)},opacity:{value:1}}]),vertexShader:fe.shadow_vert,fragmentShader:fe.shadow_frag}};Vi.physical={uniforms:Hn([Vi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new ze(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new ze(0)},specularColor:{value:new ze(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:fe.meshphysical_vert,fragmentShader:fe.meshphysical_frag};const cc={r:0,b:0,g:0},Br=new Ea,y1=new nn;function M1(o,n,a,s,u,f,d){const h=new ze(0);let p=f===!0?0:1,_,v,g=null,x=0,M=null;function b(z){let D=z.isScene===!0?z.background:null;return D&&D.isTexture&&(D=(z.backgroundBlurriness>0?a:n).get(D)),D}function w(z){let D=!1;const j=b(z);j===null?S(h,p):j&&j.isColor&&(S(j,1),D=!0);const G=o.xr.getEnvironmentBlendMode();G==="additive"?s.buffers.color.setClear(0,0,0,1,d):G==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,d),(o.autoClear||D)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function y(z,D){const j=b(D);j&&(j.isCubeTexture||j.mapping===bc)?(v===void 0&&(v=new xa(new vl(1,1,1),new cr({name:"BackgroundCubeMaterial",uniforms:oo(Vi.backgroundCube.uniforms),vertexShader:Vi.backgroundCube.vertexShader,fragmentShader:Vi.backgroundCube.fragmentShader,side:Wn,depthTest:!1,depthWrite:!1,fog:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(G,O,X){this.matrixWorld.copyPosition(X.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),u.update(v)),Br.copy(D.backgroundRotation),Br.x*=-1,Br.y*=-1,Br.z*=-1,j.isCubeTexture&&j.isRenderTargetTexture===!1&&(Br.y*=-1,Br.z*=-1),v.material.uniforms.envMap.value=j,v.material.uniforms.flipEnvMap.value=j.isCubeTexture&&j.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=D.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(y1.makeRotationFromEuler(Br)),v.material.toneMapped=we.getTransfer(j.colorSpace)!==Be,(g!==j||x!==j.version||M!==o.toneMapping)&&(v.material.needsUpdate=!0,g=j,x=j.version,M=o.toneMapping),v.layers.enableAll(),z.unshift(v,v.geometry,v.material,0,0,null)):j&&j.isTexture&&(_===void 0&&(_=new xa(new Rc(2,2),new cr({name:"BackgroundMaterial",uniforms:oo(Vi.background.uniforms),vertexShader:Vi.background.vertexShader,fragmentShader:Vi.background.fragmentShader,side:ur,depthTest:!1,depthWrite:!1,fog:!1})),_.geometry.deleteAttribute("normal"),Object.defineProperty(_.material,"map",{get:function(){return this.uniforms.t2D.value}}),u.update(_)),_.material.uniforms.t2D.value=j,_.material.uniforms.backgroundIntensity.value=D.backgroundIntensity,_.material.toneMapped=we.getTransfer(j.colorSpace)!==Be,j.matrixAutoUpdate===!0&&j.updateMatrix(),_.material.uniforms.uvTransform.value.copy(j.matrix),(g!==j||x!==j.version||M!==o.toneMapping)&&(_.material.needsUpdate=!0,g=j,x=j.version,M=o.toneMapping),_.layers.enableAll(),z.unshift(_,_.geometry,_.material,0,0,null))}function S(z,D){z.getRGB(cc,DS(o)),s.buffers.color.setClear(cc.r,cc.g,cc.b,D,d)}function P(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),_!==void 0&&(_.geometry.dispose(),_.material.dispose(),_=void 0)}return{getClearColor:function(){return h},setClearColor:function(z,D=1){h.set(z),p=D,S(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(z){p=z,S(h,p)},render:w,addToRenderList:y,dispose:P}}function E1(o,n){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=x(null);let f=u,d=!1;function h(C,F,ut,st,gt){let dt=!1;const Y=g(st,ut,F);f!==Y&&(f=Y,_(f.object)),dt=M(C,st,ut,gt),dt&&b(C,st,ut,gt),gt!==null&&n.update(gt,o.ELEMENT_ARRAY_BUFFER),(dt||d)&&(d=!1,D(C,F,ut,st),gt!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,n.get(gt).buffer))}function p(){return o.createVertexArray()}function _(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function g(C,F,ut){const st=ut.wireframe===!0;let gt=s[C.id];gt===void 0&&(gt={},s[C.id]=gt);let dt=gt[F.id];dt===void 0&&(dt={},gt[F.id]=dt);let Y=dt[st];return Y===void 0&&(Y=x(p()),dt[st]=Y),Y}function x(C){const F=[],ut=[],st=[];for(let gt=0;gt<a;gt++)F[gt]=0,ut[gt]=0,st[gt]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:ut,attributeDivisors:st,object:C,attributes:{},index:null}}function M(C,F,ut,st){const gt=f.attributes,dt=F.attributes;let Y=0;const it=ut.getAttributes();for(const Q in it)if(it[Q].location>=0){const xt=gt[Q];let Ht=dt[Q];if(Ht===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(Ht=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(Ht=C.instanceColor)),xt===void 0||xt.attribute!==Ht||Ht&&xt.data!==Ht.data)return!0;Y++}return f.attributesNum!==Y||f.index!==st}function b(C,F,ut,st){const gt={},dt=F.attributes;let Y=0;const it=ut.getAttributes();for(const Q in it)if(it[Q].location>=0){let xt=dt[Q];xt===void 0&&(Q==="instanceMatrix"&&C.instanceMatrix&&(xt=C.instanceMatrix),Q==="instanceColor"&&C.instanceColor&&(xt=C.instanceColor));const Ht={};Ht.attribute=xt,xt&&xt.data&&(Ht.data=xt.data),gt[Q]=Ht,Y++}f.attributes=gt,f.attributesNum=Y,f.index=st}function w(){const C=f.newAttributes;for(let F=0,ut=C.length;F<ut;F++)C[F]=0}function y(C){S(C,0)}function S(C,F){const ut=f.newAttributes,st=f.enabledAttributes,gt=f.attributeDivisors;ut[C]=1,st[C]===0&&(o.enableVertexAttribArray(C),st[C]=1),gt[C]!==F&&(o.vertexAttribDivisor(C,F),gt[C]=F)}function P(){const C=f.newAttributes,F=f.enabledAttributes;for(let ut=0,st=F.length;ut<st;ut++)F[ut]!==C[ut]&&(o.disableVertexAttribArray(ut),F[ut]=0)}function z(C,F,ut,st,gt,dt,Y){Y===!0?o.vertexAttribIPointer(C,F,ut,gt,dt):o.vertexAttribPointer(C,F,ut,st,gt,dt)}function D(C,F,ut,st){w();const gt=st.attributes,dt=ut.getAttributes(),Y=F.defaultAttributeValues;for(const it in dt){const Q=dt[it];if(Q.location>=0){let St=gt[it];if(St===void 0&&(it==="instanceMatrix"&&C.instanceMatrix&&(St=C.instanceMatrix),it==="instanceColor"&&C.instanceColor&&(St=C.instanceColor)),St!==void 0){const xt=St.normalized,Ht=St.itemSize,ee=n.get(St);if(ee===void 0)continue;const Ee=ee.buffer,R=ee.type,Z=ee.bytesPerElement,pt=R===o.INT||R===o.UNSIGNED_INT||St.gpuType===Lp;if(St.isInterleavedBufferAttribute){const lt=St.data,Tt=lt.stride,Vt=St.offset;if(lt.isInstancedInterleavedBuffer){for(let wt=0;wt<Q.locationSize;wt++)S(Q.location+wt,lt.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let wt=0;wt<Q.locationSize;wt++)y(Q.location+wt);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let wt=0;wt<Q.locationSize;wt++)z(Q.location+wt,Ht/Q.locationSize,R,xt,Tt*Z,(Vt+Ht/Q.locationSize*wt)*Z,pt)}else{if(St.isInstancedBufferAttribute){for(let lt=0;lt<Q.locationSize;lt++)S(Q.location+lt,St.meshPerAttribute);C.isInstancedMesh!==!0&&st._maxInstanceCount===void 0&&(st._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let lt=0;lt<Q.locationSize;lt++)y(Q.location+lt);o.bindBuffer(o.ARRAY_BUFFER,Ee);for(let lt=0;lt<Q.locationSize;lt++)z(Q.location+lt,Ht/Q.locationSize,R,xt,Ht*Z,Ht/Q.locationSize*lt*Z,pt)}}else if(Y!==void 0){const xt=Y[it];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(Q.location,xt);break;case 3:o.vertexAttrib3fv(Q.location,xt);break;case 4:o.vertexAttrib4fv(Q.location,xt);break;default:o.vertexAttrib1fv(Q.location,xt)}}}}P()}function j(){X();for(const C in s){const F=s[C];for(const ut in F){const st=F[ut];for(const gt in st)v(st[gt].object),delete st[gt];delete F[ut]}delete s[C]}}function G(C){if(s[C.id]===void 0)return;const F=s[C.id];for(const ut in F){const st=F[ut];for(const gt in st)v(st[gt].object),delete st[gt];delete F[ut]}delete s[C.id]}function O(C){for(const F in s){const ut=s[F];if(ut[C.id]===void 0)continue;const st=ut[C.id];for(const gt in st)v(st[gt].object),delete st[gt];delete ut[C.id]}}function X(){U(),d=!0,f!==u&&(f=u,_(f.object))}function U(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:X,resetDefaultState:U,dispose:j,releaseStatesOfGeometry:G,releaseStatesOfProgram:O,initAttributes:w,enableAttribute:y,disableUnusedAttributes:P}}function T1(o,n,a){let s;function u(_){s=_}function f(_,v){o.drawArrays(s,_,v),a.update(v,s,1)}function d(_,v,g){g!==0&&(o.drawArraysInstanced(s,_,v,g),a.update(v,s,g))}function h(_,v,g){if(g===0)return;n.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,_,0,v,0,g);let M=0;for(let b=0;b<g;b++)M+=v[b];a.update(M,s,1)}function p(_,v,g,x){if(g===0)return;const M=n.get("WEBGL_multi_draw");if(M===null)for(let b=0;b<_.length;b++)d(_[b],v[b],x[b]);else{M.multiDrawArraysInstancedWEBGL(s,_,0,v,0,x,0,g);let b=0;for(let w=0;w<g;w++)b+=v[w]*x[w];a.update(b,s,1)}}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function b1(o,n,a,s){let u;function f(){if(u!==void 0)return u;if(n.has("EXT_texture_filter_anisotropic")===!0){const O=n.get("EXT_texture_filter_anisotropic");u=o.getParameter(O.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(O){return!(O!==Ci&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(O){const X=O===pl&&(n.has("EXT_color_buffer_half_float")||n.has("EXT_color_buffer_float"));return!(O!==Ma&&s.convert(O)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&O!==va&&!X)}function p(O){if(O==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";O="mediump"}return O==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let _=a.precision!==void 0?a.precision:"highp";const v=p(_);v!==_&&(console.warn("THREE.WebGLRenderer:",_,"not supported, using",v,"instead."),_=v);const g=a.logarithmicDepthBuffer===!0,x=a.reverseDepthBuffer===!0&&n.has("EXT_clip_control"),M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),b=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),w=o.getParameter(o.MAX_TEXTURE_SIZE),y=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),S=o.getParameter(o.MAX_VERTEX_ATTRIBS),P=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),z=o.getParameter(o.MAX_VARYING_VECTORS),D=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),j=b>0,G=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:_,logarithmicDepthBuffer:g,reverseDepthBuffer:x,maxTextures:M,maxVertexTextures:b,maxTextureSize:w,maxCubemapSize:y,maxAttributes:S,maxVertexUniforms:P,maxVaryings:z,maxFragmentUniforms:D,vertexTextures:j,maxSamples:G}}function A1(o){const n=this;let a=null,s=0,u=!1,f=!1;const d=new Hr,h=new ce,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,x){const M=g.length!==0||x||s!==0||u;return u=x,s=g.length,M},this.beginShadows=function(){f=!0,v(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(g,x){a=v(g,x,0)},this.setState=function(g,x,M){const b=g.clippingPlanes,w=g.clipIntersection,y=g.clipShadows,S=o.get(g);if(!u||b===null||b.length===0||f&&!y)f?v(null):_();else{const P=f?0:s,z=P*4;let D=S.clippingState||null;p.value=D,D=v(b,x,z,M);for(let j=0;j!==z;++j)D[j]=a[j];S.clippingState=D,this.numIntersection=w?this.numPlanes:0,this.numPlanes+=P}};function _(){p.value!==a&&(p.value=a,p.needsUpdate=s>0),n.numPlanes=s,n.numIntersection=0}function v(g,x,M,b){const w=g!==null?g.length:0;let y=null;if(w!==0){if(y=p.value,b!==!0||y===null){const S=M+w*4,P=x.matrixWorldInverse;h.getNormalMatrix(P),(y===null||y.length<S)&&(y=new Float32Array(S));for(let z=0,D=M;z!==w;++z,D+=4)d.copy(g[z]).applyMatrix4(P,h),d.normal.toArray(y,D),y[D+3]=d.constant}p.value=y,p.needsUpdate=!0}return n.numPlanes=w,n.numIntersection=0,y}}function R1(o){let n=new WeakMap;function a(d,h){return h===Zh?d.mapping=no:h===Kh&&(d.mapping=io),d}function s(d){if(d&&d.isTexture){const h=d.mapping;if(h===Zh||h===Kh)if(n.has(d)){const p=n.get(d).texture;return a(p,d.mapping)}else{const p=d.image;if(p&&p.height>0){const _=new DT(p.height);return _.fromEquirectangularTexture(o,d),n.set(d,_),d.addEventListener("dispose",u),a(_.texture,d.mapping)}else return null}}return d}function u(d){const h=d.target;h.removeEventListener("dispose",u);const p=n.get(h);p!==void 0&&(n.delete(h),p.dispose())}function f(){n=new WeakMap}return{get:s,dispose:f}}const Ks=4,L0=[.125,.215,.35,.446,.526,.582],Xr=20,Nh=new BT,O0=new ze;let Lh=null,Oh=0,zh=0,Ph=!1;const Gr=(1+Math.sqrt(5))/2,Ws=1/Gr,z0=[new rt(-Gr,Ws,0),new rt(Gr,Ws,0),new rt(-Ws,0,Gr),new rt(Ws,0,Gr),new rt(0,Gr,-Ws),new rt(0,Gr,Ws),new rt(-1,1,-1),new rt(1,1,-1),new rt(-1,1,1),new rt(1,1,1)];class P0{constructor(n){this._renderer=n,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(n,a=0,s=.1,u=100){Lh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const f=this._allocateTargets();return f.depthBuffer=!0,this._sceneToCubeUV(n,s,u,f),a>0&&this._blur(f,0,0,a),this._applyPMREM(f),this._cleanup(f),f}fromEquirectangular(n,a=null){return this._fromTexture(n,a)}fromCubemap(n,a=null){return this._fromTexture(n,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=F0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=B0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(n){this._lodMax=Math.floor(Math.log2(n)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let n=0;n<this._lodPlanes.length;n++)this._lodPlanes[n].dispose()}_cleanup(n){this._renderer.setRenderTarget(Lh,Oh,zh),this._renderer.xr.enabled=Ph,n.scissorTest=!1,fc(n,0,0,n.width,n.height)}_fromTexture(n,a){n.mapping===no||n.mapping===io?this._setSize(n.image.length===0?16:n.image[0].width||n.image[0].image.width):this._setSize(n.image.width/4),Lh=this._renderer.getRenderTarget(),Oh=this._renderer.getActiveCubeFace(),zh=this._renderer.getActiveMipmapLevel(),Ph=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=a||this._allocateTargets();return this._textureToCubeUV(n,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const n=3*Math.max(this._cubeSize,112),a=4*this._cubeSize,s={magFilter:Xi,minFilter:Xi,generateMipmaps:!1,type:pl,format:Ci,colorSpace:so,depthBuffer:!1},u=I0(n,a,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==n||this._pingPongRenderTarget.height!==a){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=I0(n,a,s);const{_lodMax:f}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=C1(f)),this._blurMaterial=w1(f,n,a)}return u}_compileMaterial(n){const a=new xa(this._lodPlanes[0],n);this._renderer.compile(a,Nh)}_sceneToCubeUV(n,a,s,u){const h=new _i(90,1,a,s),p=[1,-1,1,1,1,1],_=[1,1,1,-1,-1,-1],v=this._renderer,g=v.autoClear,x=v.toneMapping;v.getClearColor(O0),v.toneMapping=or,v.autoClear=!1;const M=new RS({name:"PMREM.Background",side:Wn,depthWrite:!1,depthTest:!1}),b=new xa(new vl,M);let w=!1;const y=n.background;y?y.isColor&&(M.color.copy(y),n.background=null,w=!0):(M.color.copy(O0),w=!0);for(let S=0;S<6;S++){const P=S%3;P===0?(h.up.set(0,p[S],0),h.lookAt(_[S],0,0)):P===1?(h.up.set(0,0,p[S]),h.lookAt(0,_[S],0)):(h.up.set(0,p[S],0),h.lookAt(0,0,_[S]));const z=this._cubeSize;fc(u,P*z,S>2?z:0,z,z),v.setRenderTarget(u),w&&v.render(b,h),v.render(n,h)}b.geometry.dispose(),b.material.dispose(),v.toneMapping=x,v.autoClear=g,n.background=y}_textureToCubeUV(n,a){const s=this._renderer,u=n.mapping===no||n.mapping===io;u?(this._cubemapMaterial===null&&(this._cubemapMaterial=F0()),this._cubemapMaterial.uniforms.flipEnvMap.value=n.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=B0());const f=u?this._cubemapMaterial:this._equirectMaterial,d=new xa(this._lodPlanes[0],f),h=f.uniforms;h.envMap.value=n;const p=this._cubeSize;fc(a,0,0,3*p,2*p),s.setRenderTarget(a),s.render(d,Nh)}_applyPMREM(n){const a=this._renderer,s=a.autoClear;a.autoClear=!1;const u=this._lodPlanes.length;for(let f=1;f<u;f++){const d=Math.sqrt(this._sigmas[f]*this._sigmas[f]-this._sigmas[f-1]*this._sigmas[f-1]),h=z0[(u-f-1)%z0.length];this._blur(n,f-1,f,d,h)}a.autoClear=s}_blur(n,a,s,u,f){const d=this._pingPongRenderTarget;this._halfBlur(n,d,a,s,u,"latitudinal",f),this._halfBlur(d,n,s,s,u,"longitudinal",f)}_halfBlur(n,a,s,u,f,d,h){const p=this._renderer,_=this._blurMaterial;d!=="latitudinal"&&d!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new xa(this._lodPlanes[u],_),x=_.uniforms,M=this._sizeLods[s]-1,b=isFinite(f)?Math.PI/(2*M):2*Math.PI/(2*Xr-1),w=f/b,y=isFinite(f)?1+Math.floor(v*w):Xr;y>Xr&&console.warn(`sigmaRadians, ${f}, is too large and will clip, as it requested ${y} samples when the maximum is set to ${Xr}`);const S=[];let P=0;for(let O=0;O<Xr;++O){const X=O/w,U=Math.exp(-X*X/2);S.push(U),O===0?P+=U:O<y&&(P+=2*U)}for(let O=0;O<S.length;O++)S[O]=S[O]/P;x.envMap.value=n.texture,x.samples.value=y,x.weights.value=S,x.latitudinal.value=d==="latitudinal",h&&(x.poleAxis.value=h);const{_lodMax:z}=this;x.dTheta.value=b,x.mipInt.value=z-s;const D=this._sizeLods[u],j=3*D*(u>z-Ks?u-z+Ks:0),G=4*(this._cubeSize-D);fc(a,j,G,3*D,2*D),p.setRenderTarget(a),p.render(g,Nh)}}function C1(o){const n=[],a=[],s=[];let u=o;const f=o-Ks+1+L0.length;for(let d=0;d<f;d++){const h=Math.pow(2,u);a.push(h);let p=1/h;d>o-Ks?p=L0[d-o+Ks-1]:d===0&&(p=0),s.push(p);const _=1/(h-2),v=-_,g=1+_,x=[v,v,g,v,g,g,v,v,g,g,v,g],M=6,b=6,w=3,y=2,S=1,P=new Float32Array(w*b*M),z=new Float32Array(y*b*M),D=new Float32Array(S*b*M);for(let G=0;G<M;G++){const O=G%3*2/3-1,X=G>2?0:-1,U=[O,X,0,O+2/3,X,0,O+2/3,X+1,0,O,X,0,O+2/3,X+1,0,O,X+1,0];P.set(U,w*b*G),z.set(x,y*b*G);const C=[G,G,G,G,G,G];D.set(C,S*b*G)}const j=new Ta;j.setAttribute("position",new qi(P,w)),j.setAttribute("uv",new qi(z,y)),j.setAttribute("faceIndex",new qi(D,S)),n.push(j),u>Ks&&u--}return{lodPlanes:n,sizeLods:a,sigmas:s}}function I0(o,n,a){const s=new Wr(o,n,a);return s.texture.mapping=bc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function fc(o,n,a,s,u){o.viewport.set(n,a,s,u),o.scissor.set(n,a,s,u)}function w1(o,n,a){const s=new Float32Array(Xr),u=new rt(0,1,0);return new cr({name:"SphericalGaussianBlur",defines:{n:Xr,CUBEUV_TEXEL_WIDTH:1/n,CUBEUV_TEXEL_HEIGHT:1/a,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:u}},vertexShader:Hp(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function B0(){return new cr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hp(),fragmentShader:`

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
		`,blending:sr,depthTest:!1,depthWrite:!1})}function F0(){return new cr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hp(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:sr,depthTest:!1,depthWrite:!1})}function Hp(){return`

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
	`}function D1(o){let n=new WeakMap,a=null;function s(h){if(h&&h.isTexture){const p=h.mapping,_=p===Zh||p===Kh,v=p===no||p===io;if(_||v){let g=n.get(h);const x=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==x)return a===null&&(a=new P0(o)),g=_?a.fromEquirectangular(h,g):a.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),g.texture;if(g!==void 0)return g.texture;{const M=h.image;return _&&M&&M.height>0||v&&M&&u(M)?(a===null&&(a=new P0(o)),g=_?a.fromEquirectangular(h):a.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,n.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function u(h){let p=0;const _=6;for(let v=0;v<_;v++)h[v]!==void 0&&p++;return p===_}function f(h){const p=h.target;p.removeEventListener("dispose",f);const _=n.get(p);_!==void 0&&(n.delete(p),_.dispose())}function d(){n=new WeakMap,a!==null&&(a.dispose(),a=null)}return{get:s,dispose:d}}function U1(o){const n={};function a(s){if(n[s]!==void 0)return n[s];let u;switch(s){case"WEBGL_depth_texture":u=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":u=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":u=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":u=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:u=o.getExtension(s)}return n[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Zs("THREE.WebGLRenderer: "+s+" extension not supported."),u}}}function N1(o,n,a,s){const u={},f=new WeakMap;function d(g){const x=g.target;x.index!==null&&n.remove(x.index);for(const b in x.attributes)n.remove(x.attributes[b]);x.removeEventListener("dispose",d),delete u[x.id];const M=f.get(x);M&&(n.remove(M),f.delete(x)),s.releaseStatesOfGeometry(x),x.isInstancedBufferGeometry===!0&&delete x._maxInstanceCount,a.memory.geometries--}function h(g,x){return u[x.id]===!0||(x.addEventListener("dispose",d),u[x.id]=!0,a.memory.geometries++),x}function p(g){const x=g.attributes;for(const M in x)n.update(x[M],o.ARRAY_BUFFER)}function _(g){const x=[],M=g.index,b=g.attributes.position;let w=0;if(M!==null){const P=M.array;w=M.version;for(let z=0,D=P.length;z<D;z+=3){const j=P[z+0],G=P[z+1],O=P[z+2];x.push(j,G,G,O,O,j)}}else if(b!==void 0){const P=b.array;w=b.version;for(let z=0,D=P.length/3-1;z<D;z+=3){const j=z+0,G=z+1,O=z+2;x.push(j,G,G,O,O,j)}}else return;const y=new(yS(x)?wS:CS)(x,1);y.version=w;const S=f.get(g);S&&n.remove(S),f.set(g,y)}function v(g){const x=f.get(g);if(x){const M=g.index;M!==null&&x.version<M.version&&_(g)}else _(g);return f.get(g)}return{get:h,update:p,getWireframeAttribute:v}}function L1(o,n,a){let s;function u(x){s=x}let f,d;function h(x){f=x.type,d=x.bytesPerElement}function p(x,M){o.drawElements(s,M,f,x*d),a.update(M,s,1)}function _(x,M,b){b!==0&&(o.drawElementsInstanced(s,M,f,x*d,b),a.update(M,s,b))}function v(x,M,b){if(b===0)return;n.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,M,0,f,x,0,b);let y=0;for(let S=0;S<b;S++)y+=M[S];a.update(y,s,1)}function g(x,M,b,w){if(b===0)return;const y=n.get("WEBGL_multi_draw");if(y===null)for(let S=0;S<x.length;S++)_(x[S]/d,M[S],w[S]);else{y.multiDrawElementsInstancedWEBGL(s,M,0,f,x,0,w,0,b);let S=0;for(let P=0;P<b;P++)S+=M[P]*w[P];a.update(S,s,1)}}this.setMode=u,this.setIndex=h,this.render=p,this.renderInstances=_,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function O1(o){const n={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:n,render:a,programs:null,autoReset:!0,reset:u,update:s}}function z1(o,n,a){const s=new WeakMap,u=new en;function f(d,h,p){const _=d.morphTargetInfluences,v=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,g=v!==void 0?v.length:0;let x=s.get(h);if(x===void 0||x.count!==g){let C=function(){X.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var M=C;x!==void 0&&x.texture.dispose();const b=h.morphAttributes.position!==void 0,w=h.morphAttributes.normal!==void 0,y=h.morphAttributes.color!==void 0,S=h.morphAttributes.position||[],P=h.morphAttributes.normal||[],z=h.morphAttributes.color||[];let D=0;b===!0&&(D=1),w===!0&&(D=2),y===!0&&(D=3);let j=h.attributes.position.count*D,G=1;j>n.maxTextureSize&&(G=Math.ceil(j/n.maxTextureSize),j=n.maxTextureSize);const O=new Float32Array(j*G*4*g),X=new ES(O,j,G,g);X.type=va,X.needsUpdate=!0;const U=D*4;for(let F=0;F<g;F++){const ut=S[F],st=P[F],gt=z[F],dt=j*G*4*F;for(let Y=0;Y<ut.count;Y++){const it=Y*U;b===!0&&(u.fromBufferAttribute(ut,Y),O[dt+it+0]=u.x,O[dt+it+1]=u.y,O[dt+it+2]=u.z,O[dt+it+3]=0),w===!0&&(u.fromBufferAttribute(st,Y),O[dt+it+4]=u.x,O[dt+it+5]=u.y,O[dt+it+6]=u.z,O[dt+it+7]=0),y===!0&&(u.fromBufferAttribute(gt,Y),O[dt+it+8]=u.x,O[dt+it+9]=u.y,O[dt+it+10]=u.z,O[dt+it+11]=gt.itemSize===4?u.w:1)}}x={count:g,texture:X,size:new Ve(j,G)},s.set(h,x),h.addEventListener("dispose",C)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let b=0;for(let y=0;y<_.length;y++)b+=_[y];const w=h.morphTargetsRelative?1:1-b;p.getUniforms().setValue(o,"morphTargetBaseInfluence",w),p.getUniforms().setValue(o,"morphTargetInfluences",_)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,a),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:f}}function P1(o,n,a,s){let u=new WeakMap;function f(p){const _=s.render.frame,v=p.geometry,g=n.get(p,v);if(u.get(g)!==_&&(n.update(g),u.set(g,_)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),u.get(p)!==_&&(a.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&a.update(p.instanceColor,o.ARRAY_BUFFER),u.set(p,_))),p.isSkinnedMesh){const x=p.skeleton;u.get(x)!==_&&(x.update(),u.set(x,_))}return g}function d(){u=new WeakMap}function h(p){const _=p.target;_.removeEventListener("dispose",h),a.remove(_.instanceMatrix),_.instanceColor!==null&&a.remove(_.instanceColor)}return{update:f,dispose:d}}const IS=new jn,H0=new zS(1,1),BS=new ES,FS=new hT,HS=new NS,G0=[],V0=[],X0=new Float32Array(16),k0=new Float32Array(9),q0=new Float32Array(4);function co(o,n,a){const s=o[0];if(s<=0||s>0)return o;const u=n*a;let f=G0[u];if(f===void 0&&(f=new Float32Array(u),G0[u]=f),n!==0){s.toArray(f,0);for(let d=1,h=0;d!==n;++d)h+=a,o[d].toArray(f,h)}return f}function hn(o,n){if(o.length!==n.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==n[a])return!1;return!0}function pn(o,n){for(let a=0,s=n.length;a<s;a++)o[a]=n[a]}function Cc(o,n){let a=V0[n];a===void 0&&(a=new Int32Array(n),V0[n]=a);for(let s=0;s!==n;++s)a[s]=o.allocateTextureUnit();return a}function I1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1f(this.addr,n),a[0]=n)}function B1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2f(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(hn(a,n))return;o.uniform2fv(this.addr,n),pn(a,n)}}function F1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3f(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else if(n.r!==void 0)(a[0]!==n.r||a[1]!==n.g||a[2]!==n.b)&&(o.uniform3f(this.addr,n.r,n.g,n.b),a[0]=n.r,a[1]=n.g,a[2]=n.b);else{if(hn(a,n))return;o.uniform3fv(this.addr,n),pn(a,n)}}function H1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4f(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(hn(a,n))return;o.uniform4fv(this.addr,n),pn(a,n)}}function G1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(hn(a,n))return;o.uniformMatrix2fv(this.addr,!1,n),pn(a,n)}else{if(hn(a,s))return;q0.set(s),o.uniformMatrix2fv(this.addr,!1,q0),pn(a,s)}}function V1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(hn(a,n))return;o.uniformMatrix3fv(this.addr,!1,n),pn(a,n)}else{if(hn(a,s))return;k0.set(s),o.uniformMatrix3fv(this.addr,!1,k0),pn(a,s)}}function X1(o,n){const a=this.cache,s=n.elements;if(s===void 0){if(hn(a,n))return;o.uniformMatrix4fv(this.addr,!1,n),pn(a,n)}else{if(hn(a,s))return;X0.set(s),o.uniformMatrix4fv(this.addr,!1,X0),pn(a,s)}}function k1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1i(this.addr,n),a[0]=n)}function q1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2i(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(hn(a,n))return;o.uniform2iv(this.addr,n),pn(a,n)}}function Y1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3i(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(hn(a,n))return;o.uniform3iv(this.addr,n),pn(a,n)}}function W1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4i(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(hn(a,n))return;o.uniform4iv(this.addr,n),pn(a,n)}}function j1(o,n){const a=this.cache;a[0]!==n&&(o.uniform1ui(this.addr,n),a[0]=n)}function Z1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y)&&(o.uniform2ui(this.addr,n.x,n.y),a[0]=n.x,a[1]=n.y);else{if(hn(a,n))return;o.uniform2uiv(this.addr,n),pn(a,n)}}function K1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z)&&(o.uniform3ui(this.addr,n.x,n.y,n.z),a[0]=n.x,a[1]=n.y,a[2]=n.z);else{if(hn(a,n))return;o.uniform3uiv(this.addr,n),pn(a,n)}}function Q1(o,n){const a=this.cache;if(n.x!==void 0)(a[0]!==n.x||a[1]!==n.y||a[2]!==n.z||a[3]!==n.w)&&(o.uniform4ui(this.addr,n.x,n.y,n.z,n.w),a[0]=n.x,a[1]=n.y,a[2]=n.z,a[3]=n.w);else{if(hn(a,n))return;o.uniform4uiv(this.addr,n),pn(a,n)}}function J1(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?(H0.compareFunction=xS,f=H0):f=IS,a.setTexture2D(n||f,u)}function $1(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(n||FS,u)}function tR(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTextureCube(n||HS,u)}function eR(o,n,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(n||BS,u)}function nR(o){switch(o){case 5126:return I1;case 35664:return B1;case 35665:return F1;case 35666:return H1;case 35674:return G1;case 35675:return V1;case 35676:return X1;case 5124:case 35670:return k1;case 35667:case 35671:return q1;case 35668:case 35672:return Y1;case 35669:case 35673:return W1;case 5125:return j1;case 36294:return Z1;case 36295:return K1;case 36296:return Q1;case 35678:case 36198:case 36298:case 36306:case 35682:return J1;case 35679:case 36299:case 36307:return $1;case 35680:case 36300:case 36308:case 36293:return tR;case 36289:case 36303:case 36311:case 36292:return eR}}function iR(o,n){o.uniform1fv(this.addr,n)}function aR(o,n){const a=co(n,this.size,2);o.uniform2fv(this.addr,a)}function rR(o,n){const a=co(n,this.size,3);o.uniform3fv(this.addr,a)}function sR(o,n){const a=co(n,this.size,4);o.uniform4fv(this.addr,a)}function oR(o,n){const a=co(n,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function lR(o,n){const a=co(n,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function uR(o,n){const a=co(n,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function cR(o,n){o.uniform1iv(this.addr,n)}function fR(o,n){o.uniform2iv(this.addr,n)}function dR(o,n){o.uniform3iv(this.addr,n)}function hR(o,n){o.uniform4iv(this.addr,n)}function pR(o,n){o.uniform1uiv(this.addr,n)}function mR(o,n){o.uniform2uiv(this.addr,n)}function gR(o,n){o.uniform3uiv(this.addr,n)}function _R(o,n){o.uniform4uiv(this.addr,n)}function vR(o,n,a){const s=this.cache,u=n.length,f=Cc(a,u);hn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let d=0;d!==u;++d)a.setTexture2D(n[d]||IS,f[d])}function SR(o,n,a){const s=this.cache,u=n.length,f=Cc(a,u);hn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(n[d]||FS,f[d])}function xR(o,n,a){const s=this.cache,u=n.length,f=Cc(a,u);hn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let d=0;d!==u;++d)a.setTextureCube(n[d]||HS,f[d])}function yR(o,n,a){const s=this.cache,u=n.length,f=Cc(a,u);hn(s,f)||(o.uniform1iv(this.addr,f),pn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(n[d]||BS,f[d])}function MR(o){switch(o){case 5126:return iR;case 35664:return aR;case 35665:return rR;case 35666:return sR;case 35674:return oR;case 35675:return lR;case 35676:return uR;case 5124:case 35670:return cR;case 35667:case 35671:return fR;case 35668:case 35672:return dR;case 35669:case 35673:return hR;case 5125:return pR;case 36294:return mR;case 36295:return gR;case 36296:return _R;case 35678:case 36198:case 36298:case 36306:case 35682:return vR;case 35679:case 36299:case 36307:return SR;case 35680:case 36300:case 36308:case 36293:return xR;case 36289:case 36303:case 36311:case 36292:return yR}}class ER{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.setValue=nR(a.type)}}class TR{constructor(n,a,s){this.id=n,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=MR(a.type)}}class bR{constructor(n){this.id=n,this.seq=[],this.map={}}setValue(n,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(n,a[h.id],s)}}}const Ih=/(\w+)(\])?(\[|\.)?/g;function Y0(o,n){o.seq.push(n),o.map[n.id]=n}function AR(o,n,a){const s=o.name,u=s.length;for(Ih.lastIndex=0;;){const f=Ih.exec(s),d=Ih.lastIndex;let h=f[1];const p=f[2]==="]",_=f[3];if(p&&(h=h|0),_===void 0||_==="["&&d+2===u){Y0(a,_===void 0?new ER(h,o,n):new TR(h,o,n));break}else{let g=a.map[h];g===void 0&&(g=new bR(h),Y0(a,g)),a=g}}}class xc{constructor(n,a){this.seq=[],this.map={};const s=n.getProgramParameter(a,n.ACTIVE_UNIFORMS);for(let u=0;u<s;++u){const f=n.getActiveUniform(a,u),d=n.getUniformLocation(a,f.name);AR(f,d,this)}}setValue(n,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(n,s,u)}setOptional(n,a,s){const u=a[s];u!==void 0&&this.setValue(n,s,u)}static upload(n,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],p=s[h.id];p.needsUpdate!==!1&&h.setValue(n,p.value,u)}}static seqWithValue(n,a){const s=[];for(let u=0,f=n.length;u!==f;++u){const d=n[u];d.id in a&&s.push(d)}return s}}function W0(o,n,a){const s=o.createShader(n);return o.shaderSource(s,a),o.compileShader(s),s}const RR=37297;let CR=0;function wR(o,n){const a=o.split(`
`),s=[],u=Math.max(n-6,0),f=Math.min(n+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===n?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const j0=new ce;function DR(o){we._getMatrix(j0,we.workingColorSpace,o);const n=`mat3( ${j0.elements.map(a=>a.toFixed(4))} )`;switch(we.getTransfer(o)){case Mc:return[n,"LinearTransferOETF"];case Be:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[n,"LinearTransferOETF"]}}function Z0(o,n,a){const s=o.getShaderParameter(n,o.COMPILE_STATUS),u=o.getShaderInfoLog(n).trim();if(s&&u==="")return"";const f=/ERROR: 0:(\d+)/.exec(u);if(f){const d=parseInt(f[1]);return a.toUpperCase()+`

`+u+`

`+wR(o.getShaderSource(n),d)}else return u}function UR(o,n){const a=DR(n);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( value.rgb * ${a[0]}, value.a ) );`,"}"].join(`
`)}function NR(o,n){let a;switch(n){case EE:a="Linear";break;case TE:a="Reinhard";break;case bE:a="Cineon";break;case AE:a="ACESFilmic";break;case CE:a="AgX";break;case wE:a="Neutral";break;case RE:a="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",n),a="Linear"}return"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const dc=new rt;function LR(){we.getLuminanceCoefficients(dc);const o=dc.x.toFixed(4),n=dc.y.toFixed(4),a=dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${n}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OR(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ul).join(`
`)}function zR(o){const n=[];for(const a in o){const s=o[a];s!==!1&&n.push("#define "+a+" "+s)}return n.join(`
`)}function PR(o,n){const a={},s=o.getProgramParameter(n,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(n,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(n,d),locationSize:h}}return a}function ul(o){return o!==""}function K0(o,n){const a=n.numSpotLightShadows+n.numSpotLightMaps-n.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,n.numDirLights).replace(/NUM_SPOT_LIGHTS/g,n.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,n.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,n.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,n.numPointLights).replace(/NUM_HEMI_LIGHTS/g,n.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,n.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,n.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,n.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,n.numPointLightShadows)}function Q0(o,n){return o.replace(/NUM_CLIPPING_PLANES/g,n.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,n.numClippingPlanes-n.numClipIntersection)}const IR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ap(o){return o.replace(IR,FR)}const BR=new Map;function FR(o,n){let a=fe[n];if(a===void 0){const s=BR.get(n);if(s!==void 0)a=fe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',n,s);else throw new Error("Can not resolve #include <"+n+">")}return Ap(a)}const HR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function J0(o){return o.replace(HR,GR)}function GR(o,n,a,s){let u="";for(let f=parseInt(n);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function $0(o){let n=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?n+=`
#define HIGH_PRECISION`:o.precision==="mediump"?n+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(n+=`
#define LOW_PRECISION`),n}function VR(o){let n="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===oS?n="SHADOWMAP_TYPE_PCF":o.shadowMapType===nE?n="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===ma&&(n="SHADOWMAP_TYPE_VSM"),n}function XR(o){let n="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case no:case io:n="ENVMAP_TYPE_CUBE";break;case bc:n="ENVMAP_TYPE_CUBE_UV";break}return n}function kR(o){let n="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case io:n="ENVMAP_MODE_REFRACTION";break}return n}function qR(o){let n="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case lS:n="ENVMAP_BLENDING_MULTIPLY";break;case yE:n="ENVMAP_BLENDING_MIX";break;case ME:n="ENVMAP_BLENDING_ADD";break}return n}function YR(o){const n=o.envMapCubeUVHeight;if(n===null)return null;const a=Math.log2(n)-2,s=1/n;return{texelWidth:1/(3*Math.max(Math.pow(2,a),112)),texelHeight:s,maxMip:a}}function WR(o,n,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const p=VR(a),_=XR(a),v=kR(a),g=qR(a),x=YR(a),M=OR(a),b=zR(f),w=u.createProgram();let y,S,P=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(y=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(ul).join(`
`),y.length>0&&(y+=`
`),S=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b].filter(ul).join(`
`),S.length>0&&(S+=`
`)):(y=[$0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+v:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ul).join(`
`),S=[$0(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,b,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+_:"",a.envMap?"#define "+v:"",a.envMap?"#define "+g:"",x?"#define CUBEUV_TEXEL_WIDTH "+x.texelWidth:"",x?"#define CUBEUV_TEXEL_HEIGHT "+x.texelHeight:"",x?"#define CUBEUV_MAX_MIP "+x.maxMip+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor||a.batchingColor?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+p:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",a.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==or?"#define TONE_MAPPING":"",a.toneMapping!==or?fe.tonemapping_pars_fragment:"",a.toneMapping!==or?NR("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",fe.colorspace_pars_fragment,UR("linearToOutputTexel",a.outputColorSpace),LR(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(ul).join(`
`)),d=Ap(d),d=K0(d,a),d=Q0(d,a),h=Ap(h),h=K0(h,a),h=Q0(h,a),d=J0(d),h=J0(h),a.isRawShaderMaterial!==!0&&(P=`#version 300 es
`,y=[M,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,S=["#define varying in",a.glslVersion===f0?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===f0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const z=P+y+d,D=P+S+h,j=W0(u,u.VERTEX_SHADER,z),G=W0(u,u.FRAGMENT_SHADER,D);u.attachShader(w,j),u.attachShader(w,G),a.index0AttributeName!==void 0?u.bindAttribLocation(w,0,a.index0AttributeName):a.morphTargets===!0&&u.bindAttribLocation(w,0,"position"),u.linkProgram(w);function O(F){if(o.debug.checkShaderErrors){const ut=u.getProgramInfoLog(w).trim(),st=u.getShaderInfoLog(j).trim(),gt=u.getShaderInfoLog(G).trim();let dt=!0,Y=!0;if(u.getProgramParameter(w,u.LINK_STATUS)===!1)if(dt=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,w,j,G);else{const it=Z0(u,j,"vertex"),Q=Z0(u,G,"fragment");console.error("THREE.WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(w,u.VALIDATE_STATUS)+`

Material Name: `+F.name+`
Material Type: `+F.type+`

Program Info Log: `+ut+`
`+it+`
`+Q)}else ut!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ut):(st===""||gt==="")&&(Y=!1);Y&&(F.diagnostics={runnable:dt,programLog:ut,vertexShader:{log:st,prefix:y},fragmentShader:{log:gt,prefix:S}})}u.deleteShader(j),u.deleteShader(G),X=new xc(u,w),U=PR(u,w)}let X;this.getUniforms=function(){return X===void 0&&O(this),X};let U;this.getAttributes=function(){return U===void 0&&O(this),U};let C=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=u.getProgramParameter(w,RR)),C},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(w),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=CR++,this.cacheKey=n,this.usedTimes=1,this.program=w,this.vertexShader=j,this.fragmentShader=G,this}let jR=0;class ZR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(n){const a=n.vertexShader,s=n.fragmentShader,u=this._getShaderStage(a),f=this._getShaderStage(s),d=this._getShaderCacheForMaterial(n);return d.has(u)===!1&&(d.add(u),u.usedTimes++),d.has(f)===!1&&(d.add(f),f.usedTimes++),this}remove(n){const a=this.materialCache.get(n);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(n),this}getVertexShaderID(n){return this._getShaderStage(n.vertexShader).id}getFragmentShaderID(n){return this._getShaderStage(n.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(n){const a=this.materialCache;let s=a.get(n);return s===void 0&&(s=new Set,a.set(n,s)),s}_getShaderStage(n){const a=this.shaderCache;let s=a.get(n);return s===void 0&&(s=new KR(n),a.set(n,s)),s}}class KR{constructor(n){this.id=jR++,this.code=n,this.usedTimes=0}}function QR(o,n,a,s,u,f,d){const h=new bS,p=new ZR,_=new Set,v=[],g=u.logarithmicDepthBuffer,x=u.vertexTextures;let M=u.precision;const b={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function w(U){return _.add(U),U===0?"uv":`uv${U}`}function y(U,C,F,ut,st){const gt=ut.fog,dt=st.geometry,Y=U.isMeshStandardMaterial?ut.environment:null,it=(U.isMeshStandardMaterial?a:n).get(U.envMap||Y),Q=it&&it.mapping===bc?it.image.height:null,St=b[U.type];U.precision!==null&&(M=u.getMaxPrecision(U.precision),M!==U.precision&&console.warn("THREE.WebGLProgram.getParameters:",U.precision,"not supported, using",M,"instead."));const xt=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Ht=xt!==void 0?xt.length:0;let ee=0;dt.morphAttributes.position!==void 0&&(ee=1),dt.morphAttributes.normal!==void 0&&(ee=2),dt.morphAttributes.color!==void 0&&(ee=3);let Ee,R,Z,pt;if(St){const Te=Vi[St];Ee=Te.vertexShader,R=Te.fragmentShader}else Ee=U.vertexShader,R=U.fragmentShader,p.update(U),Z=p.getVertexShaderID(U),pt=p.getFragmentShaderID(U);const lt=o.getRenderTarget(),Tt=o.state.buffers.depth.getReversed(),Vt=st.isInstancedMesh===!0,wt=st.isBatchedMesh===!0,At=!!U.map,It=!!U.matcap,re=!!it,B=!!U.aoMap,cn=!!U.lightMap,ae=!!U.bumpMap,Kt=!!U.normalMap,Rt=!!U.displacementMap,ve=!!U.emissiveMap,kt=!!U.metalnessMap,N=!!U.roughnessMap,T=U.anisotropy>0,tt=U.clearcoat>0,mt=U.dispersion>0,vt=U.iridescence>0,ht=U.sheen>0,qt=U.transmission>0,Nt=T&&!!U.anisotropyMap,zt=tt&&!!U.clearcoatMap,pe=tt&&!!U.clearcoatNormalMap,Mt=tt&&!!U.clearcoatRoughnessMap,Gt=vt&&!!U.iridescenceMap,Qt=vt&&!!U.iridescenceThicknessMap,te=ht&&!!U.sheenColorMap,Ft=ht&&!!U.sheenRoughnessMap,he=!!U.specularMap,oe=!!U.specularColorMap,Pe=!!U.specularIntensityMap,H=qt&&!!U.transmissionMap,Lt=qt&&!!U.thicknessMap,ot=!!U.gradientMap,_t=!!U.alphaMap,Ot=U.alphaTest>0,Pt=!!U.alphaHash,se=!!U.extensions;let je=or;U.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(je=o.toneMapping);const mn={shaderID:St,shaderType:U.type,shaderName:U.name,vertexShader:Ee,fragmentShader:R,defines:U.defines,customVertexShaderID:Z,customFragmentShaderID:pt,isRawShaderMaterial:U.isRawShaderMaterial===!0,glslVersion:U.glslVersion,precision:M,batching:wt,batchingColor:wt&&st._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&st.instanceColor!==null,instancingMorph:Vt&&st.morphTexture!==null,supportsVertexTextures:x,outputColorSpace:lt===null?o.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:so,alphaToCoverage:!!U.alphaToCoverage,map:At,matcap:It,envMap:re,envMapMode:re&&it.mapping,envMapCubeUVHeight:Q,aoMap:B,lightMap:cn,bumpMap:ae,normalMap:Kt,displacementMap:x&&Rt,emissiveMap:ve,normalMapObjectSpace:Kt&&U.normalMapType===OE,normalMapTangentSpace:Kt&&U.normalMapType===LE,metalnessMap:kt,roughnessMap:N,anisotropy:T,anisotropyMap:Nt,clearcoat:tt,clearcoatMap:zt,clearcoatNormalMap:pe,clearcoatRoughnessMap:Mt,dispersion:mt,iridescence:vt,iridescenceMap:Gt,iridescenceThicknessMap:Qt,sheen:ht,sheenColorMap:te,sheenRoughnessMap:Ft,specularMap:he,specularColorMap:oe,specularIntensityMap:Pe,transmission:qt,transmissionMap:H,thicknessMap:Lt,gradientMap:ot,opaque:U.transparent===!1&&U.blending===Js&&U.alphaToCoverage===!1,alphaMap:_t,alphaTest:Ot,alphaHash:Pt,combine:U.combine,mapUv:At&&w(U.map.channel),aoMapUv:B&&w(U.aoMap.channel),lightMapUv:cn&&w(U.lightMap.channel),bumpMapUv:ae&&w(U.bumpMap.channel),normalMapUv:Kt&&w(U.normalMap.channel),displacementMapUv:Rt&&w(U.displacementMap.channel),emissiveMapUv:ve&&w(U.emissiveMap.channel),metalnessMapUv:kt&&w(U.metalnessMap.channel),roughnessMapUv:N&&w(U.roughnessMap.channel),anisotropyMapUv:Nt&&w(U.anisotropyMap.channel),clearcoatMapUv:zt&&w(U.clearcoatMap.channel),clearcoatNormalMapUv:pe&&w(U.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Mt&&w(U.clearcoatRoughnessMap.channel),iridescenceMapUv:Gt&&w(U.iridescenceMap.channel),iridescenceThicknessMapUv:Qt&&w(U.iridescenceThicknessMap.channel),sheenColorMapUv:te&&w(U.sheenColorMap.channel),sheenRoughnessMapUv:Ft&&w(U.sheenRoughnessMap.channel),specularMapUv:he&&w(U.specularMap.channel),specularColorMapUv:oe&&w(U.specularColorMap.channel),specularIntensityMapUv:Pe&&w(U.specularIntensityMap.channel),transmissionMapUv:H&&w(U.transmissionMap.channel),thicknessMapUv:Lt&&w(U.thicknessMap.channel),alphaMapUv:_t&&w(U.alphaMap.channel),vertexTangents:!!dt.attributes.tangent&&(Kt||T),vertexColors:U.vertexColors,vertexAlphas:U.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pointsUvs:st.isPoints===!0&&!!dt.attributes.uv&&(At||_t),fog:!!gt,useFog:U.fog===!0,fogExp2:!!gt&&gt.isFogExp2,flatShading:U.flatShading===!0,sizeAttenuation:U.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Tt,skinning:st.isSkinnedMesh===!0,morphTargets:dt.morphAttributes.position!==void 0,morphNormals:dt.morphAttributes.normal!==void 0,morphColors:dt.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:ee,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:d.numPlanes,numClipIntersection:d.numIntersection,dithering:U.dithering,shadowMapEnabled:o.shadowMap.enabled&&F.length>0,shadowMapType:o.shadowMap.type,toneMapping:je,decodeVideoTexture:At&&U.map.isVideoTexture===!0&&we.getTransfer(U.map.colorSpace)===Be,decodeVideoTextureEmissive:ve&&U.emissiveMap.isVideoTexture===!0&&we.getTransfer(U.emissiveMap.colorSpace)===Be,premultipliedAlpha:U.premultipliedAlpha,doubleSided:U.side===ga,flipSided:U.side===Wn,useDepthPacking:U.depthPacking>=0,depthPacking:U.depthPacking||0,index0AttributeName:U.index0AttributeName,extensionClipCullDistance:se&&U.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&U.extensions.multiDraw===!0||wt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:U.customProgramCacheKey()};return mn.vertexUv1s=_.has(1),mn.vertexUv2s=_.has(2),mn.vertexUv3s=_.has(3),_.clear(),mn}function S(U){const C=[];if(U.shaderID?C.push(U.shaderID):(C.push(U.customVertexShaderID),C.push(U.customFragmentShaderID)),U.defines!==void 0)for(const F in U.defines)C.push(F),C.push(U.defines[F]);return U.isRawShaderMaterial===!1&&(P(C,U),z(C,U),C.push(o.outputColorSpace)),C.push(U.customProgramCacheKey),C.join()}function P(U,C){U.push(C.precision),U.push(C.outputColorSpace),U.push(C.envMapMode),U.push(C.envMapCubeUVHeight),U.push(C.mapUv),U.push(C.alphaMapUv),U.push(C.lightMapUv),U.push(C.aoMapUv),U.push(C.bumpMapUv),U.push(C.normalMapUv),U.push(C.displacementMapUv),U.push(C.emissiveMapUv),U.push(C.metalnessMapUv),U.push(C.roughnessMapUv),U.push(C.anisotropyMapUv),U.push(C.clearcoatMapUv),U.push(C.clearcoatNormalMapUv),U.push(C.clearcoatRoughnessMapUv),U.push(C.iridescenceMapUv),U.push(C.iridescenceThicknessMapUv),U.push(C.sheenColorMapUv),U.push(C.sheenRoughnessMapUv),U.push(C.specularMapUv),U.push(C.specularColorMapUv),U.push(C.specularIntensityMapUv),U.push(C.transmissionMapUv),U.push(C.thicknessMapUv),U.push(C.combine),U.push(C.fogExp2),U.push(C.sizeAttenuation),U.push(C.morphTargetsCount),U.push(C.morphAttributeCount),U.push(C.numDirLights),U.push(C.numPointLights),U.push(C.numSpotLights),U.push(C.numSpotLightMaps),U.push(C.numHemiLights),U.push(C.numRectAreaLights),U.push(C.numDirLightShadows),U.push(C.numPointLightShadows),U.push(C.numSpotLightShadows),U.push(C.numSpotLightShadowsWithMaps),U.push(C.numLightProbes),U.push(C.shadowMapType),U.push(C.toneMapping),U.push(C.numClippingPlanes),U.push(C.numClipIntersection),U.push(C.depthPacking)}function z(U,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),U.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reverseDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),U.push(h.mask)}function D(U){const C=b[U.type];let F;if(C){const ut=Vi[C];F=AT.clone(ut.uniforms)}else F=U.uniforms;return F}function j(U,C){let F;for(let ut=0,st=v.length;ut<st;ut++){const gt=v[ut];if(gt.cacheKey===C){F=gt,++F.usedTimes;break}}return F===void 0&&(F=new WR(o,C,U,f),v.push(F)),F}function G(U){if(--U.usedTimes===0){const C=v.indexOf(U);v[C]=v[v.length-1],v.pop(),U.destroy()}}function O(U){p.remove(U)}function X(){p.dispose()}return{getParameters:y,getProgramCacheKey:S,getUniforms:D,acquireProgram:j,releaseProgram:G,releaseShaderCache:O,programs:v,dispose:X}}function JR(){let o=new WeakMap;function n(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,p){o.get(d)[h]=p}function f(){o=new WeakMap}return{has:n,get:a,remove:s,update:u,dispose:f}}function $R(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.material.id!==n.material.id?o.material.id-n.material.id:o.z!==n.z?o.z-n.z:o.id-n.id}function tS(o,n){return o.groupOrder!==n.groupOrder?o.groupOrder-n.groupOrder:o.renderOrder!==n.renderOrder?o.renderOrder-n.renderOrder:o.z!==n.z?n.z-o.z:o.id-n.id}function eS(){const o=[];let n=0;const a=[],s=[],u=[];function f(){n=0,a.length=0,s.length=0,u.length=0}function d(g,x,M,b,w,y){let S=o[n];return S===void 0?(S={id:g.id,object:g,geometry:x,material:M,groupOrder:b,renderOrder:g.renderOrder,z:w,group:y},o[n]=S):(S.id=g.id,S.object=g,S.geometry=x,S.material=M,S.groupOrder=b,S.renderOrder=g.renderOrder,S.z=w,S.group=y),n++,S}function h(g,x,M,b,w,y){const S=d(g,x,M,b,w,y);M.transmission>0?s.push(S):M.transparent===!0?u.push(S):a.push(S)}function p(g,x,M,b,w,y){const S=d(g,x,M,b,w,y);M.transmission>0?s.unshift(S):M.transparent===!0?u.unshift(S):a.unshift(S)}function _(g,x){a.length>1&&a.sort(g||$R),s.length>1&&s.sort(x||tS),u.length>1&&u.sort(x||tS)}function v(){for(let g=n,x=o.length;g<x;g++){const M=o[g];if(M.id===null)break;M.id=null,M.object=null,M.geometry=null,M.material=null,M.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:h,unshift:p,finish:v,sort:_}}function tC(){let o=new WeakMap;function n(s,u){const f=o.get(s);let d;return f===void 0?(d=new eS,o.set(s,[d])):u>=f.length?(d=new eS,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:n,dispose:a}}function eC(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={direction:new rt,color:new ze};break;case"SpotLight":a={position:new rt,direction:new rt,color:new ze,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new rt,color:new ze,distance:0,decay:0};break;case"HemisphereLight":a={direction:new rt,skyColor:new ze,groundColor:new ze};break;case"RectAreaLight":a={color:new ze,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return o[n.id]=a,a}}}function nC(){const o={};return{get:function(n){if(o[n.id]!==void 0)return o[n.id];let a;switch(n.type){case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[n.id]=a,a}}}let iC=0;function aC(o,n){return(n.castShadow?2:0)-(o.castShadow?2:0)+(n.map?1:0)-(o.map?1:0)}function rC(o){const n=new eC,a=nC(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let _=0;_<9;_++)s.probe.push(new rt);const u=new rt,f=new nn,d=new nn;function h(_){let v=0,g=0,x=0;for(let U=0;U<9;U++)s.probe[U].set(0,0,0);let M=0,b=0,w=0,y=0,S=0,P=0,z=0,D=0,j=0,G=0,O=0;_.sort(aC);for(let U=0,C=_.length;U<C;U++){const F=_[U],ut=F.color,st=F.intensity,gt=F.distance,dt=F.shadow&&F.shadow.map?F.shadow.map.texture:null;if(F.isAmbientLight)v+=ut.r*st,g+=ut.g*st,x+=ut.b*st;else if(F.isLightProbe){for(let Y=0;Y<9;Y++)s.probe[Y].addScaledVector(F.sh.coefficients[Y],st);O++}else if(F.isDirectionalLight){const Y=n.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const it=F.shadow,Q=a.get(F);Q.shadowIntensity=it.intensity,Q.shadowBias=it.bias,Q.shadowNormalBias=it.normalBias,Q.shadowRadius=it.radius,Q.shadowMapSize=it.mapSize,s.directionalShadow[M]=Q,s.directionalShadowMap[M]=dt,s.directionalShadowMatrix[M]=F.shadow.matrix,P++}s.directional[M]=Y,M++}else if(F.isSpotLight){const Y=n.get(F);Y.position.setFromMatrixPosition(F.matrixWorld),Y.color.copy(ut).multiplyScalar(st),Y.distance=gt,Y.coneCos=Math.cos(F.angle),Y.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),Y.decay=F.decay,s.spot[w]=Y;const it=F.shadow;if(F.map&&(s.spotLightMap[j]=F.map,j++,it.updateMatrices(F),F.castShadow&&G++),s.spotLightMatrix[w]=it.matrix,F.castShadow){const Q=a.get(F);Q.shadowIntensity=it.intensity,Q.shadowBias=it.bias,Q.shadowNormalBias=it.normalBias,Q.shadowRadius=it.radius,Q.shadowMapSize=it.mapSize,s.spotShadow[w]=Q,s.spotShadowMap[w]=dt,D++}w++}else if(F.isRectAreaLight){const Y=n.get(F);Y.color.copy(ut).multiplyScalar(st),Y.halfWidth.set(F.width*.5,0,0),Y.halfHeight.set(0,F.height*.5,0),s.rectArea[y]=Y,y++}else if(F.isPointLight){const Y=n.get(F);if(Y.color.copy(F.color).multiplyScalar(F.intensity),Y.distance=F.distance,Y.decay=F.decay,F.castShadow){const it=F.shadow,Q=a.get(F);Q.shadowIntensity=it.intensity,Q.shadowBias=it.bias,Q.shadowNormalBias=it.normalBias,Q.shadowRadius=it.radius,Q.shadowMapSize=it.mapSize,Q.shadowCameraNear=it.camera.near,Q.shadowCameraFar=it.camera.far,s.pointShadow[b]=Q,s.pointShadowMap[b]=dt,s.pointShadowMatrix[b]=F.shadow.matrix,z++}s.point[b]=Y,b++}else if(F.isHemisphereLight){const Y=n.get(F);Y.skyColor.copy(F.color).multiplyScalar(st),Y.groundColor.copy(F.groundColor).multiplyScalar(st),s.hemi[S]=Y,S++}}y>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Ut.LTC_FLOAT_1,s.rectAreaLTC2=Ut.LTC_FLOAT_2):(s.rectAreaLTC1=Ut.LTC_HALF_1,s.rectAreaLTC2=Ut.LTC_HALF_2)),s.ambient[0]=v,s.ambient[1]=g,s.ambient[2]=x;const X=s.hash;(X.directionalLength!==M||X.pointLength!==b||X.spotLength!==w||X.rectAreaLength!==y||X.hemiLength!==S||X.numDirectionalShadows!==P||X.numPointShadows!==z||X.numSpotShadows!==D||X.numSpotMaps!==j||X.numLightProbes!==O)&&(s.directional.length=M,s.spot.length=w,s.rectArea.length=y,s.point.length=b,s.hemi.length=S,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=z,s.pointShadowMap.length=z,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=z,s.spotLightMatrix.length=D+j-G,s.spotLightMap.length=j,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=O,X.directionalLength=M,X.pointLength=b,X.spotLength=w,X.rectAreaLength=y,X.hemiLength=S,X.numDirectionalShadows=P,X.numPointShadows=z,X.numSpotShadows=D,X.numSpotMaps=j,X.numLightProbes=O,s.version=iC++)}function p(_,v){let g=0,x=0,M=0,b=0,w=0;const y=v.matrixWorldInverse;for(let S=0,P=_.length;S<P;S++){const z=_[S];if(z.isDirectionalLight){const D=s.directional[g];D.direction.setFromMatrixPosition(z.matrixWorld),u.setFromMatrixPosition(z.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),g++}else if(z.isSpotLight){const D=s.spot[M];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(y),D.direction.setFromMatrixPosition(z.matrixWorld),u.setFromMatrixPosition(z.target.matrixWorld),D.direction.sub(u),D.direction.transformDirection(y),M++}else if(z.isRectAreaLight){const D=s.rectArea[b];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(y),d.identity(),f.copy(z.matrixWorld),f.premultiply(y),d.extractRotation(f),D.halfWidth.set(z.width*.5,0,0),D.halfHeight.set(0,z.height*.5,0),D.halfWidth.applyMatrix4(d),D.halfHeight.applyMatrix4(d),b++}else if(z.isPointLight){const D=s.point[x];D.position.setFromMatrixPosition(z.matrixWorld),D.position.applyMatrix4(y),x++}else if(z.isHemisphereLight){const D=s.hemi[w];D.direction.setFromMatrixPosition(z.matrixWorld),D.direction.transformDirection(y),w++}}}return{setup:h,setupView:p,state:s}}function nS(o){const n=new rC(o),a=[],s=[];function u(v){_.camera=v,a.length=0,s.length=0}function f(v){a.push(v)}function d(v){s.push(v)}function h(){n.setup(a)}function p(v){n.setupView(a,v)}const _={lightsArray:a,shadowsArray:s,camera:null,lights:n,transmissionRenderTarget:{}};return{init:u,state:_,setupLights:h,setupLightsView:p,pushLight:f,pushShadow:d}}function sC(o){let n=new WeakMap;function a(u,f=0){const d=n.get(u);let h;return d===void 0?(h=new nS(o),n.set(u,[h])):f>=d.length?(h=new nS(o),d.push(h)):h=d[f],h}function s(){n=new WeakMap}return{get:a,dispose:s}}const oC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lC=`uniform sampler2D shadow_pass;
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
}`;function uC(o,n,a){let s=new LS;const u=new Ve,f=new Ve,d=new en,h=new PT({depthPacking:NE}),p=new IT,_={},v=a.maxTextureSize,g={[ur]:Wn,[Wn]:ur,[ga]:ga},x=new cr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:oC,fragmentShader:lC}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const b=new Ta;b.setAttribute("position",new qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const w=new xa(b,x),y=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=oS;let S=this.type;this.render=function(G,O,X){if(y.enabled===!1||y.autoUpdate===!1&&y.needsUpdate===!1||G.length===0)return;const U=o.getRenderTarget(),C=o.getActiveCubeFace(),F=o.getActiveMipmapLevel(),ut=o.state;ut.setBlending(sr),ut.buffers.color.setClear(1,1,1,1),ut.buffers.depth.setTest(!0),ut.setScissorTest(!1);const st=S!==ma&&this.type===ma,gt=S===ma&&this.type!==ma;for(let dt=0,Y=G.length;dt<Y;dt++){const it=G[dt],Q=it.shadow;if(Q===void 0){console.warn("THREE.WebGLShadowMap:",it,"has no shadow.");continue}if(Q.autoUpdate===!1&&Q.needsUpdate===!1)continue;u.copy(Q.mapSize);const St=Q.getFrameExtents();if(u.multiply(St),f.copy(Q.mapSize),(u.x>v||u.y>v)&&(u.x>v&&(f.x=Math.floor(v/St.x),u.x=f.x*St.x,Q.mapSize.x=f.x),u.y>v&&(f.y=Math.floor(v/St.y),u.y=f.y*St.y,Q.mapSize.y=f.y)),Q.map===null||st===!0||gt===!0){const Ht=this.type!==ma?{minFilter:wi,magFilter:wi}:{};Q.map!==null&&Q.map.dispose(),Q.map=new Wr(u.x,u.y,Ht),Q.map.texture.name=it.name+".shadowMap",Q.camera.updateProjectionMatrix()}o.setRenderTarget(Q.map),o.clear();const xt=Q.getViewportCount();for(let Ht=0;Ht<xt;Ht++){const ee=Q.getViewport(Ht);d.set(f.x*ee.x,f.y*ee.y,f.x*ee.z,f.y*ee.w),ut.viewport(d),Q.updateMatrices(it,Ht),s=Q.getFrustum(),D(O,X,Q.camera,it,this.type)}Q.isPointLightShadow!==!0&&this.type===ma&&P(Q,X),Q.needsUpdate=!1}S=this.type,y.needsUpdate=!1,o.setRenderTarget(U,C,F)};function P(G,O){const X=n.update(w);x.defines.VSM_SAMPLES!==G.blurSamples&&(x.defines.VSM_SAMPLES=G.blurSamples,M.defines.VSM_SAMPLES=G.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),G.mapPass===null&&(G.mapPass=new Wr(u.x,u.y)),x.uniforms.shadow_pass.value=G.map.texture,x.uniforms.resolution.value=G.mapSize,x.uniforms.radius.value=G.radius,o.setRenderTarget(G.mapPass),o.clear(),o.renderBufferDirect(O,null,X,x,w,null),M.uniforms.shadow_pass.value=G.mapPass.texture,M.uniforms.resolution.value=G.mapSize,M.uniforms.radius.value=G.radius,o.setRenderTarget(G.map),o.clear(),o.renderBufferDirect(O,null,X,M,w,null)}function z(G,O,X,U){let C=null;const F=X.isPointLight===!0?G.customDistanceMaterial:G.customDepthMaterial;if(F!==void 0)C=F;else if(C=X.isPointLight===!0?p:h,o.localClippingEnabled&&O.clipShadows===!0&&Array.isArray(O.clippingPlanes)&&O.clippingPlanes.length!==0||O.displacementMap&&O.displacementScale!==0||O.alphaMap&&O.alphaTest>0||O.map&&O.alphaTest>0){const ut=C.uuid,st=O.uuid;let gt=_[ut];gt===void 0&&(gt={},_[ut]=gt);let dt=gt[st];dt===void 0&&(dt=C.clone(),gt[st]=dt,O.addEventListener("dispose",j)),C=dt}if(C.visible=O.visible,C.wireframe=O.wireframe,U===ma?C.side=O.shadowSide!==null?O.shadowSide:O.side:C.side=O.shadowSide!==null?O.shadowSide:g[O.side],C.alphaMap=O.alphaMap,C.alphaTest=O.alphaTest,C.map=O.map,C.clipShadows=O.clipShadows,C.clippingPlanes=O.clippingPlanes,C.clipIntersection=O.clipIntersection,C.displacementMap=O.displacementMap,C.displacementScale=O.displacementScale,C.displacementBias=O.displacementBias,C.wireframeLinewidth=O.wireframeLinewidth,C.linewidth=O.linewidth,X.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const ut=o.properties.get(C);ut.light=X}return C}function D(G,O,X,U,C){if(G.visible===!1)return;if(G.layers.test(O.layers)&&(G.isMesh||G.isLine||G.isPoints)&&(G.castShadow||G.receiveShadow&&C===ma)&&(!G.frustumCulled||s.intersectsObject(G))){G.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,G.matrixWorld);const st=n.update(G),gt=G.material;if(Array.isArray(gt)){const dt=st.groups;for(let Y=0,it=dt.length;Y<it;Y++){const Q=dt[Y],St=gt[Q.materialIndex];if(St&&St.visible){const xt=z(G,St,U,C);G.onBeforeShadow(o,G,O,X,st,xt,Q),o.renderBufferDirect(X,null,st,xt,G,Q),G.onAfterShadow(o,G,O,X,st,xt,Q)}}}else if(gt.visible){const dt=z(G,gt,U,C);G.onBeforeShadow(o,G,O,X,st,dt,null),o.renderBufferDirect(X,null,st,dt,G,null),G.onAfterShadow(o,G,O,X,st,dt,null)}}const ut=G.children;for(let st=0,gt=ut.length;st<gt;st++)D(ut[st],O,X,U,C)}function j(G){G.target.removeEventListener("dispose",j);for(const X in _){const U=_[X],C=G.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}const cC={[Vh]:Xh,[kh]:Wh,[qh]:jh,[eo]:Yh,[Xh]:Vh,[Wh]:kh,[jh]:qh,[Yh]:eo};function fC(o,n){function a(){let H=!1;const Lt=new en;let ot=null;const _t=new en(0,0,0,0);return{setMask:function(Ot){ot!==Ot&&!H&&(o.colorMask(Ot,Ot,Ot,Ot),ot=Ot)},setLocked:function(Ot){H=Ot},setClear:function(Ot,Pt,se,je,mn){mn===!0&&(Ot*=je,Pt*=je,se*=je),Lt.set(Ot,Pt,se,je),_t.equals(Lt)===!1&&(o.clearColor(Ot,Pt,se,je),_t.copy(Lt))},reset:function(){H=!1,ot=null,_t.set(-1,0,0,0)}}}function s(){let H=!1,Lt=!1,ot=null,_t=null,Ot=null;return{setReversed:function(Pt){if(Lt!==Pt){const se=n.get("EXT_clip_control");Lt?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const je=Ot;Ot=null,this.setClear(je)}Lt=Pt},getReversed:function(){return Lt},setTest:function(Pt){Pt?lt(o.DEPTH_TEST):Tt(o.DEPTH_TEST)},setMask:function(Pt){ot!==Pt&&!H&&(o.depthMask(Pt),ot=Pt)},setFunc:function(Pt){if(Lt&&(Pt=cC[Pt]),_t!==Pt){switch(Pt){case Vh:o.depthFunc(o.NEVER);break;case Xh:o.depthFunc(o.ALWAYS);break;case kh:o.depthFunc(o.LESS);break;case eo:o.depthFunc(o.LEQUAL);break;case qh:o.depthFunc(o.EQUAL);break;case Yh:o.depthFunc(o.GEQUAL);break;case Wh:o.depthFunc(o.GREATER);break;case jh:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}_t=Pt}},setLocked:function(Pt){H=Pt},setClear:function(Pt){Ot!==Pt&&(Lt&&(Pt=1-Pt),o.clearDepth(Pt),Ot=Pt)},reset:function(){H=!1,ot=null,_t=null,Ot=null,Lt=!1}}}function u(){let H=!1,Lt=null,ot=null,_t=null,Ot=null,Pt=null,se=null,je=null,mn=null;return{setTest:function(Te){H||(Te?lt(o.STENCIL_TEST):Tt(o.STENCIL_TEST))},setMask:function(Te){Lt!==Te&&!H&&(o.stencilMask(Te),Lt=Te)},setFunc:function(Te,Ye,gn){(ot!==Te||_t!==Ye||Ot!==gn)&&(o.stencilFunc(Te,Ye,gn),ot=Te,_t=Ye,Ot=gn)},setOp:function(Te,Ye,gn){(Pt!==Te||se!==Ye||je!==gn)&&(o.stencilOp(Te,Ye,gn),Pt=Te,se=Ye,je=gn)},setLocked:function(Te){H=Te},setClear:function(Te){mn!==Te&&(o.clearStencil(Te),mn=Te)},reset:function(){H=!1,Lt=null,ot=null,_t=null,Ot=null,Pt=null,se=null,je=null,mn=null}}}const f=new a,d=new s,h=new u,p=new WeakMap,_=new WeakMap;let v={},g={},x=new WeakMap,M=[],b=null,w=!1,y=null,S=null,P=null,z=null,D=null,j=null,G=null,O=new ze(0,0,0),X=0,U=!1,C=null,F=null,ut=null,st=null,gt=null;const dt=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,it=0;const Q=o.getParameter(o.VERSION);Q.indexOf("WebGL")!==-1?(it=parseFloat(/^WebGL (\d)/.exec(Q)[1]),Y=it>=1):Q.indexOf("OpenGL ES")!==-1&&(it=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),Y=it>=2);let St=null,xt={};const Ht=o.getParameter(o.SCISSOR_BOX),ee=o.getParameter(o.VIEWPORT),Ee=new en().fromArray(Ht),R=new en().fromArray(ee);function Z(H,Lt,ot,_t){const Ot=new Uint8Array(4),Pt=o.createTexture();o.bindTexture(H,Pt),o.texParameteri(H,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(H,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let se=0;se<ot;se++)H===o.TEXTURE_3D||H===o.TEXTURE_2D_ARRAY?o.texImage3D(Lt,0,o.RGBA,1,1,_t,0,o.RGBA,o.UNSIGNED_BYTE,Ot):o.texImage2D(Lt+se,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ot);return Pt}const pt={};pt[o.TEXTURE_2D]=Z(o.TEXTURE_2D,o.TEXTURE_2D,1),pt[o.TEXTURE_CUBE_MAP]=Z(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),pt[o.TEXTURE_2D_ARRAY]=Z(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),pt[o.TEXTURE_3D]=Z(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),lt(o.DEPTH_TEST),d.setFunc(eo),ae(!1),Kt(r0),lt(o.CULL_FACE),B(sr);function lt(H){v[H]!==!0&&(o.enable(H),v[H]=!0)}function Tt(H){v[H]!==!1&&(o.disable(H),v[H]=!1)}function Vt(H,Lt){return g[H]!==Lt?(o.bindFramebuffer(H,Lt),g[H]=Lt,H===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Lt),H===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Lt),!0):!1}function wt(H,Lt){let ot=M,_t=!1;if(H){ot=x.get(Lt),ot===void 0&&(ot=[],x.set(Lt,ot));const Ot=H.textures;if(ot.length!==Ot.length||ot[0]!==o.COLOR_ATTACHMENT0){for(let Pt=0,se=Ot.length;Pt<se;Pt++)ot[Pt]=o.COLOR_ATTACHMENT0+Pt;ot.length=Ot.length,_t=!0}}else ot[0]!==o.BACK&&(ot[0]=o.BACK,_t=!0);_t&&o.drawBuffers(ot)}function At(H){return b!==H?(o.useProgram(H),b=H,!0):!1}const It={[Vr]:o.FUNC_ADD,[aE]:o.FUNC_SUBTRACT,[rE]:o.FUNC_REVERSE_SUBTRACT};It[sE]=o.MIN,It[oE]=o.MAX;const re={[lE]:o.ZERO,[uE]:o.ONE,[cE]:o.SRC_COLOR,[Hh]:o.SRC_ALPHA,[gE]:o.SRC_ALPHA_SATURATE,[pE]:o.DST_COLOR,[dE]:o.DST_ALPHA,[fE]:o.ONE_MINUS_SRC_COLOR,[Gh]:o.ONE_MINUS_SRC_ALPHA,[mE]:o.ONE_MINUS_DST_COLOR,[hE]:o.ONE_MINUS_DST_ALPHA,[_E]:o.CONSTANT_COLOR,[vE]:o.ONE_MINUS_CONSTANT_COLOR,[SE]:o.CONSTANT_ALPHA,[xE]:o.ONE_MINUS_CONSTANT_ALPHA};function B(H,Lt,ot,_t,Ot,Pt,se,je,mn,Te){if(H===sr){w===!0&&(Tt(o.BLEND),w=!1);return}if(w===!1&&(lt(o.BLEND),w=!0),H!==iE){if(H!==y||Te!==U){if((S!==Vr||D!==Vr)&&(o.blendEquation(o.FUNC_ADD),S=Vr,D=Vr),Te)switch(H){case Js:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s0:o.blendFunc(o.ONE,o.ONE);break;case o0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case l0:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case Js:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case s0:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case o0:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case l0:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}P=null,z=null,j=null,G=null,O.set(0,0,0),X=0,y=H,U=Te}return}Ot=Ot||Lt,Pt=Pt||ot,se=se||_t,(Lt!==S||Ot!==D)&&(o.blendEquationSeparate(It[Lt],It[Ot]),S=Lt,D=Ot),(ot!==P||_t!==z||Pt!==j||se!==G)&&(o.blendFuncSeparate(re[ot],re[_t],re[Pt],re[se]),P=ot,z=_t,j=Pt,G=se),(je.equals(O)===!1||mn!==X)&&(o.blendColor(je.r,je.g,je.b,mn),O.copy(je),X=mn),y=H,U=!1}function cn(H,Lt){H.side===ga?Tt(o.CULL_FACE):lt(o.CULL_FACE);let ot=H.side===Wn;Lt&&(ot=!ot),ae(ot),H.blending===Js&&H.transparent===!1?B(sr):B(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),d.setFunc(H.depthFunc),d.setTest(H.depthTest),d.setMask(H.depthWrite),f.setMask(H.colorWrite);const _t=H.stencilWrite;h.setTest(_t),_t&&(h.setMask(H.stencilWriteMask),h.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),h.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),ve(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?lt(o.SAMPLE_ALPHA_TO_COVERAGE):Tt(o.SAMPLE_ALPHA_TO_COVERAGE)}function ae(H){C!==H&&(H?o.frontFace(o.CW):o.frontFace(o.CCW),C=H)}function Kt(H){H!==tE?(lt(o.CULL_FACE),H!==F&&(H===r0?o.cullFace(o.BACK):H===eE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Tt(o.CULL_FACE),F=H}function Rt(H){H!==ut&&(Y&&o.lineWidth(H),ut=H)}function ve(H,Lt,ot){H?(lt(o.POLYGON_OFFSET_FILL),(st!==Lt||gt!==ot)&&(o.polygonOffset(Lt,ot),st=Lt,gt=ot)):Tt(o.POLYGON_OFFSET_FILL)}function kt(H){H?lt(o.SCISSOR_TEST):Tt(o.SCISSOR_TEST)}function N(H){H===void 0&&(H=o.TEXTURE0+dt-1),St!==H&&(o.activeTexture(H),St=H)}function T(H,Lt,ot){ot===void 0&&(St===null?ot=o.TEXTURE0+dt-1:ot=St);let _t=xt[ot];_t===void 0&&(_t={type:void 0,texture:void 0},xt[ot]=_t),(_t.type!==H||_t.texture!==Lt)&&(St!==ot&&(o.activeTexture(ot),St=ot),o.bindTexture(H,Lt||pt[H]),_t.type=H,_t.texture=Lt)}function tt(){const H=xt[St];H!==void 0&&H.type!==void 0&&(o.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function mt(){try{o.compressedTexImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function vt(){try{o.compressedTexImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ht(){try{o.texSubImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function qt(){try{o.texSubImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Nt(){try{o.compressedTexSubImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function zt(){try{o.compressedTexSubImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function pe(){try{o.texStorage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Mt(){try{o.texStorage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Gt(){try{o.texImage2D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Qt(){try{o.texImage3D.apply(o,arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(H){Ee.equals(H)===!1&&(o.scissor(H.x,H.y,H.z,H.w),Ee.copy(H))}function Ft(H){R.equals(H)===!1&&(o.viewport(H.x,H.y,H.z,H.w),R.copy(H))}function he(H,Lt){let ot=_.get(Lt);ot===void 0&&(ot=new WeakMap,_.set(Lt,ot));let _t=ot.get(H);_t===void 0&&(_t=o.getUniformBlockIndex(Lt,H.name),ot.set(H,_t))}function oe(H,Lt){const _t=_.get(Lt).get(H);p.get(Lt)!==_t&&(o.uniformBlockBinding(Lt,_t,H.__bindingPointIndex),p.set(Lt,_t))}function Pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},St=null,xt={},g={},x=new WeakMap,M=[],b=null,w=!1,y=null,S=null,P=null,z=null,D=null,j=null,G=null,O=new ze(0,0,0),X=0,U=!1,C=null,F=null,ut=null,st=null,gt=null,Ee.set(0,0,o.canvas.width,o.canvas.height),R.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:lt,disable:Tt,bindFramebuffer:Vt,drawBuffers:wt,useProgram:At,setBlending:B,setMaterial:cn,setFlipSided:ae,setCullFace:Kt,setLineWidth:Rt,setPolygonOffset:ve,setScissorTest:kt,activeTexture:N,bindTexture:T,unbindTexture:tt,compressedTexImage2D:mt,compressedTexImage3D:vt,texImage2D:Gt,texImage3D:Qt,updateUBOMapping:he,uniformBlockBinding:oe,texStorage2D:pe,texStorage3D:Mt,texSubImage2D:ht,texSubImage3D:qt,compressedTexSubImage2D:Nt,compressedTexSubImage3D:zt,scissor:te,viewport:Ft,reset:Pe}}function dC(o,n,a,s,u,f,d){const h=n.has("WEBGL_multisampled_render_to_texture")?n.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),_=new Ve,v=new WeakMap;let g;const x=new WeakMap;let M=!1;try{M=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function b(N,T){return M?new OffscreenCanvas(N,T):Tc("canvas")}function w(N,T,tt){let mt=1;const vt=kt(N);if((vt.width>tt||vt.height>tt)&&(mt=tt/Math.max(vt.width,vt.height)),mt<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){const ht=Math.floor(mt*vt.width),qt=Math.floor(mt*vt.height);g===void 0&&(g=b(ht,qt));const Nt=T?b(ht,qt):g;return Nt.width=ht,Nt.height=qt,Nt.getContext("2d").drawImage(N,0,0,ht,qt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+ht+"x"+qt+")."),Nt}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),N;return N}function y(N){return N.generateMipmaps}function S(N){o.generateMipmap(N)}function P(N){return N.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?o.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function z(N,T,tt,mt,vt=!1){if(N!==null){if(o[N]!==void 0)return o[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let ht=T;if(T===o.RED&&(tt===o.FLOAT&&(ht=o.R32F),tt===o.HALF_FLOAT&&(ht=o.R16F),tt===o.UNSIGNED_BYTE&&(ht=o.R8)),T===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ht=o.R8UI),tt===o.UNSIGNED_SHORT&&(ht=o.R16UI),tt===o.UNSIGNED_INT&&(ht=o.R32UI),tt===o.BYTE&&(ht=o.R8I),tt===o.SHORT&&(ht=o.R16I),tt===o.INT&&(ht=o.R32I)),T===o.RG&&(tt===o.FLOAT&&(ht=o.RG32F),tt===o.HALF_FLOAT&&(ht=o.RG16F),tt===o.UNSIGNED_BYTE&&(ht=o.RG8)),T===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ht=o.RG8UI),tt===o.UNSIGNED_SHORT&&(ht=o.RG16UI),tt===o.UNSIGNED_INT&&(ht=o.RG32UI),tt===o.BYTE&&(ht=o.RG8I),tt===o.SHORT&&(ht=o.RG16I),tt===o.INT&&(ht=o.RG32I)),T===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),tt===o.UNSIGNED_INT&&(ht=o.RGB32UI),tt===o.BYTE&&(ht=o.RGB8I),tt===o.SHORT&&(ht=o.RGB16I),tt===o.INT&&(ht=o.RGB32I)),T===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),tt===o.UNSIGNED_INT&&(ht=o.RGBA32UI),tt===o.BYTE&&(ht=o.RGBA8I),tt===o.SHORT&&(ht=o.RGBA16I),tt===o.INT&&(ht=o.RGBA32I)),T===o.RGB&&tt===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),T===o.RGBA){const qt=vt?Mc:we.getTransfer(mt);tt===o.FLOAT&&(ht=o.RGBA32F),tt===o.HALF_FLOAT&&(ht=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(ht=qt===Be?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&n.get("EXT_color_buffer_float"),ht}function D(N,T){let tt;return N?T===null||T===Yr||T===ao?tt=o.DEPTH24_STENCIL8:T===va?tt=o.DEPTH32F_STENCIL8:T===dl&&(tt=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Yr||T===ao?tt=o.DEPTH_COMPONENT24:T===va?tt=o.DEPTH_COMPONENT32F:T===dl&&(tt=o.DEPTH_COMPONENT16),tt}function j(N,T){return y(N)===!0||N.isFramebufferTexture&&N.minFilter!==wi&&N.minFilter!==Xi?Math.log2(Math.max(T.width,T.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?T.mipmaps.length:1}function G(N){const T=N.target;T.removeEventListener("dispose",G),X(T),T.isVideoTexture&&v.delete(T)}function O(N){const T=N.target;T.removeEventListener("dispose",O),C(T)}function X(N){const T=s.get(N);if(T.__webglInit===void 0)return;const tt=N.source,mt=x.get(tt);if(mt){const vt=mt[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&U(N),Object.keys(mt).length===0&&x.delete(tt)}s.remove(N)}function U(N){const T=s.get(N);o.deleteTexture(T.__webglTexture);const tt=N.source,mt=x.get(tt);delete mt[T.__cacheKey],d.memory.textures--}function C(N){const T=s.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),s.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let mt=0;mt<6;mt++){if(Array.isArray(T.__webglFramebuffer[mt]))for(let vt=0;vt<T.__webglFramebuffer[mt].length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[mt][vt]);else o.deleteFramebuffer(T.__webglFramebuffer[mt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[mt])}else{if(Array.isArray(T.__webglFramebuffer))for(let mt=0;mt<T.__webglFramebuffer.length;mt++)o.deleteFramebuffer(T.__webglFramebuffer[mt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let mt=0;mt<T.__webglColorRenderbuffer.length;mt++)T.__webglColorRenderbuffer[mt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[mt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=N.textures;for(let mt=0,vt=tt.length;mt<vt;mt++){const ht=s.get(tt[mt]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),d.memory.textures--),s.remove(tt[mt])}s.remove(N)}let F=0;function ut(){F=0}function st(){const N=F;return N>=u.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+u.maxTextures),F+=1,N}function gt(N){const T=[];return T.push(N.wrapS),T.push(N.wrapT),T.push(N.wrapR||0),T.push(N.magFilter),T.push(N.minFilter),T.push(N.anisotropy),T.push(N.internalFormat),T.push(N.format),T.push(N.type),T.push(N.generateMipmaps),T.push(N.premultiplyAlpha),T.push(N.flipY),T.push(N.unpackAlignment),T.push(N.colorSpace),T.join()}function dt(N,T){const tt=s.get(N);if(N.isVideoTexture&&Rt(N),N.isRenderTargetTexture===!1&&N.version>0&&tt.__version!==N.version){const mt=N.image;if(mt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(mt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{R(tt,N,T);return}}a.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+T)}function Y(N,T){const tt=s.get(N);if(N.version>0&&tt.__version!==N.version){R(tt,N,T);return}a.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+T)}function it(N,T){const tt=s.get(N);if(N.version>0&&tt.__version!==N.version){R(tt,N,T);return}a.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+T)}function Q(N,T){const tt=s.get(N);if(N.version>0&&tt.__version!==N.version){Z(tt,N,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+T)}const St={[Qh]:o.REPEAT,[kr]:o.CLAMP_TO_EDGE,[Jh]:o.MIRRORED_REPEAT},xt={[wi]:o.NEAREST,[DE]:o.NEAREST_MIPMAP_NEAREST,[Xu]:o.NEAREST_MIPMAP_LINEAR,[Xi]:o.LINEAR,[uh]:o.LINEAR_MIPMAP_NEAREST,[qr]:o.LINEAR_MIPMAP_LINEAR},Ht={[zE]:o.NEVER,[GE]:o.ALWAYS,[PE]:o.LESS,[xS]:o.LEQUAL,[IE]:o.EQUAL,[HE]:o.GEQUAL,[BE]:o.GREATER,[FE]:o.NOTEQUAL};function ee(N,T){if(T.type===va&&n.has("OES_texture_float_linear")===!1&&(T.magFilter===Xi||T.magFilter===uh||T.magFilter===Xu||T.magFilter===qr||T.minFilter===Xi||T.minFilter===uh||T.minFilter===Xu||T.minFilter===qr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(N,o.TEXTURE_WRAP_S,St[T.wrapS]),o.texParameteri(N,o.TEXTURE_WRAP_T,St[T.wrapT]),(N===o.TEXTURE_3D||N===o.TEXTURE_2D_ARRAY)&&o.texParameteri(N,o.TEXTURE_WRAP_R,St[T.wrapR]),o.texParameteri(N,o.TEXTURE_MAG_FILTER,xt[T.magFilter]),o.texParameteri(N,o.TEXTURE_MIN_FILTER,xt[T.minFilter]),T.compareFunction&&(o.texParameteri(N,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(N,o.TEXTURE_COMPARE_FUNC,Ht[T.compareFunction])),n.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===wi||T.minFilter!==Xu&&T.minFilter!==qr||T.type===va&&n.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=n.get("EXT_texture_filter_anisotropic");o.texParameterf(N,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function Ee(N,T){let tt=!1;N.__webglInit===void 0&&(N.__webglInit=!0,T.addEventListener("dispose",G));const mt=T.source;let vt=x.get(mt);vt===void 0&&(vt={},x.set(mt,vt));const ht=gt(T);if(ht!==N.__cacheKey){vt[ht]===void 0&&(vt[ht]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),vt[ht].usedTimes++;const qt=vt[N.__cacheKey];qt!==void 0&&(vt[N.__cacheKey].usedTimes--,qt.usedTimes===0&&U(T)),N.__cacheKey=ht,N.__webglTexture=vt[ht].texture}return tt}function R(N,T,tt){let mt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(mt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(mt=o.TEXTURE_3D);const vt=Ee(N,T),ht=T.source;a.bindTexture(mt,N.__webglTexture,o.TEXTURE0+tt);const qt=s.get(ht);if(ht.version!==qt.__version||vt===!0){a.activeTexture(o.TEXTURE0+tt);const Nt=we.getPrimaries(we.workingColorSpace),zt=T.colorSpace===rr?null:we.getPrimaries(T.colorSpace),pe=T.colorSpace===rr||Nt===zt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,pe);let Mt=w(T.image,!1,u.maxTextureSize);Mt=ve(T,Mt);const Gt=f.convert(T.format,T.colorSpace),Qt=f.convert(T.type);let te=z(T.internalFormat,Gt,Qt,T.colorSpace,T.isVideoTexture);ee(mt,T);let Ft;const he=T.mipmaps,oe=T.isVideoTexture!==!0,Pe=qt.__version===void 0||vt===!0,H=ht.dataReady,Lt=j(T,Mt);if(T.isDepthTexture)te=D(T.format===ro,T.type),Pe&&(oe?a.texStorage2D(o.TEXTURE_2D,1,te,Mt.width,Mt.height):a.texImage2D(o.TEXTURE_2D,0,te,Mt.width,Mt.height,0,Gt,Qt,null));else if(T.isDataTexture)if(he.length>0){oe&&Pe&&a.texStorage2D(o.TEXTURE_2D,Lt,te,he[0].width,he[0].height);for(let ot=0,_t=he.length;ot<_t;ot++)Ft=he[ot],oe?H&&a.texSubImage2D(o.TEXTURE_2D,ot,0,0,Ft.width,Ft.height,Gt,Qt,Ft.data):a.texImage2D(o.TEXTURE_2D,ot,te,Ft.width,Ft.height,0,Gt,Qt,Ft.data);T.generateMipmaps=!1}else oe?(Pe&&a.texStorage2D(o.TEXTURE_2D,Lt,te,Mt.width,Mt.height),H&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Mt.width,Mt.height,Gt,Qt,Mt.data)):a.texImage2D(o.TEXTURE_2D,0,te,Mt.width,Mt.height,0,Gt,Qt,Mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){oe&&Pe&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,te,he[0].width,he[0].height,Mt.depth);for(let ot=0,_t=he.length;ot<_t;ot++)if(Ft=he[ot],T.format!==Ci)if(Gt!==null)if(oe){if(H)if(T.layerUpdates.size>0){const Ot=N0(Ft.width,Ft.height,T.format,T.type);for(const Pt of T.layerUpdates){const se=Ft.data.subarray(Pt*Ot/Ft.data.BYTES_PER_ELEMENT,(Pt+1)*Ot/Ft.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,Pt,Ft.width,Ft.height,1,Gt,se)}T.clearLayerUpdates()}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,0,Ft.width,Ft.height,Mt.depth,Gt,Ft.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,ot,te,Ft.width,Ft.height,Mt.depth,0,Ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?H&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,ot,0,0,0,Ft.width,Ft.height,Mt.depth,Gt,Qt,Ft.data):a.texImage3D(o.TEXTURE_2D_ARRAY,ot,te,Ft.width,Ft.height,Mt.depth,0,Gt,Qt,Ft.data)}else{oe&&Pe&&a.texStorage2D(o.TEXTURE_2D,Lt,te,he[0].width,he[0].height);for(let ot=0,_t=he.length;ot<_t;ot++)Ft=he[ot],T.format!==Ci?Gt!==null?oe?H&&a.compressedTexSubImage2D(o.TEXTURE_2D,ot,0,0,Ft.width,Ft.height,Gt,Ft.data):a.compressedTexImage2D(o.TEXTURE_2D,ot,te,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?H&&a.texSubImage2D(o.TEXTURE_2D,ot,0,0,Ft.width,Ft.height,Gt,Qt,Ft.data):a.texImage2D(o.TEXTURE_2D,ot,te,Ft.width,Ft.height,0,Gt,Qt,Ft.data)}else if(T.isDataArrayTexture)if(oe){if(Pe&&a.texStorage3D(o.TEXTURE_2D_ARRAY,Lt,te,Mt.width,Mt.height,Mt.depth),H)if(T.layerUpdates.size>0){const ot=N0(Mt.width,Mt.height,T.format,T.type);for(const _t of T.layerUpdates){const Ot=Mt.data.subarray(_t*ot/Mt.data.BYTES_PER_ELEMENT,(_t+1)*ot/Mt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,_t,Mt.width,Mt.height,1,Gt,Qt,Ot)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,Mt.width,Mt.height,Mt.depth,Gt,Qt,Mt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,te,Mt.width,Mt.height,Mt.depth,0,Gt,Qt,Mt.data);else if(T.isData3DTexture)oe?(Pe&&a.texStorage3D(o.TEXTURE_3D,Lt,te,Mt.width,Mt.height,Mt.depth),H&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,Mt.width,Mt.height,Mt.depth,Gt,Qt,Mt.data)):a.texImage3D(o.TEXTURE_3D,0,te,Mt.width,Mt.height,Mt.depth,0,Gt,Qt,Mt.data);else if(T.isFramebufferTexture){if(Pe)if(oe)a.texStorage2D(o.TEXTURE_2D,Lt,te,Mt.width,Mt.height);else{let ot=Mt.width,_t=Mt.height;for(let Ot=0;Ot<Lt;Ot++)a.texImage2D(o.TEXTURE_2D,Ot,te,ot,_t,0,Gt,Qt,null),ot>>=1,_t>>=1}}else if(he.length>0){if(oe&&Pe){const ot=kt(he[0]);a.texStorage2D(o.TEXTURE_2D,Lt,te,ot.width,ot.height)}for(let ot=0,_t=he.length;ot<_t;ot++)Ft=he[ot],oe?H&&a.texSubImage2D(o.TEXTURE_2D,ot,0,0,Gt,Qt,Ft):a.texImage2D(o.TEXTURE_2D,ot,te,Gt,Qt,Ft);T.generateMipmaps=!1}else if(oe){if(Pe){const ot=kt(Mt);a.texStorage2D(o.TEXTURE_2D,Lt,te,ot.width,ot.height)}H&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Gt,Qt,Mt)}else a.texImage2D(o.TEXTURE_2D,0,te,Gt,Qt,Mt);y(T)&&S(mt),qt.__version=ht.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function Z(N,T,tt){if(T.image.length!==6)return;const mt=Ee(N,T),vt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,N.__webglTexture,o.TEXTURE0+tt);const ht=s.get(vt);if(vt.version!==ht.__version||mt===!0){a.activeTexture(o.TEXTURE0+tt);const qt=we.getPrimaries(we.workingColorSpace),Nt=T.colorSpace===rr?null:we.getPrimaries(T.colorSpace),zt=T.colorSpace===rr||qt===Nt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);const pe=T.isCompressedTexture||T.image[0].isCompressedTexture,Mt=T.image[0]&&T.image[0].isDataTexture,Gt=[];for(let _t=0;_t<6;_t++)!pe&&!Mt?Gt[_t]=w(T.image[_t],!0,u.maxCubemapSize):Gt[_t]=Mt?T.image[_t].image:T.image[_t],Gt[_t]=ve(T,Gt[_t]);const Qt=Gt[0],te=f.convert(T.format,T.colorSpace),Ft=f.convert(T.type),he=z(T.internalFormat,te,Ft,T.colorSpace),oe=T.isVideoTexture!==!0,Pe=ht.__version===void 0||mt===!0,H=vt.dataReady;let Lt=j(T,Qt);ee(o.TEXTURE_CUBE_MAP,T);let ot;if(pe){oe&&Pe&&a.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,he,Qt.width,Qt.height);for(let _t=0;_t<6;_t++){ot=Gt[_t].mipmaps;for(let Ot=0;Ot<ot.length;Ot++){const Pt=ot[Ot];T.format!==Ci?te!==null?oe?H&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,Pt.width,Pt.height,te,Pt.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,he,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):oe?H&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,0,0,Pt.width,Pt.height,te,Ft,Pt.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot,he,Pt.width,Pt.height,0,te,Ft,Pt.data)}}}else{if(ot=T.mipmaps,oe&&Pe){ot.length>0&&Lt++;const _t=kt(Gt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,Lt,he,_t.width,_t.height)}for(let _t=0;_t<6;_t++)if(Mt){oe?H&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,Gt[_t].width,Gt[_t].height,te,Ft,Gt[_t].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,he,Gt[_t].width,Gt[_t].height,0,te,Ft,Gt[_t].data);for(let Ot=0;Ot<ot.length;Ot++){const se=ot[Ot].image[_t].image;oe?H&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,se.width,se.height,te,Ft,se.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,he,se.width,se.height,0,te,Ft,se.data)}}else{oe?H&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,0,0,te,Ft,Gt[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,0,he,te,Ft,Gt[_t]);for(let Ot=0;Ot<ot.length;Ot++){const Pt=ot[Ot];oe?H&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,0,0,te,Ft,Pt.image[_t]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+_t,Ot+1,he,te,Ft,Pt.image[_t])}}}y(T)&&S(o.TEXTURE_CUBE_MAP),ht.__version=vt.version,T.onUpdate&&T.onUpdate(T)}N.__version=T.version}function pt(N,T,tt,mt,vt,ht){const qt=f.convert(tt.format,tt.colorSpace),Nt=f.convert(tt.type),zt=z(tt.internalFormat,qt,Nt,tt.colorSpace),pe=s.get(T),Mt=s.get(tt);if(Mt.__renderTarget=T,!pe.__hasExternalTextures){const Gt=Math.max(1,T.width>>ht),Qt=Math.max(1,T.height>>ht);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?a.texImage3D(vt,ht,zt,Gt,Qt,T.depth,0,qt,Nt,null):a.texImage2D(vt,ht,zt,Gt,Qt,0,qt,Nt,null)}a.bindFramebuffer(o.FRAMEBUFFER,N),Kt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,mt,vt,Mt.__webglTexture,0,ae(T)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,mt,vt,Mt.__webglTexture,ht),a.bindFramebuffer(o.FRAMEBUFFER,null)}function lt(N,T,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,N),T.depthBuffer){const mt=T.depthTexture,vt=mt&&mt.isDepthTexture?mt.type:null,ht=D(T.stencilBuffer,vt),qt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Nt=ae(T);Kt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Nt,ht,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Nt,ht,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,ht,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,qt,o.RENDERBUFFER,N)}else{const mt=T.textures;for(let vt=0;vt<mt.length;vt++){const ht=mt[vt],qt=f.convert(ht.format,ht.colorSpace),Nt=f.convert(ht.type),zt=z(ht.internalFormat,qt,Nt,ht.colorSpace),pe=ae(T);tt&&Kt(T)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,pe,zt,T.width,T.height):Kt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,pe,zt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,zt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Tt(N,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(a.bindFramebuffer(o.FRAMEBUFFER,N),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const mt=s.get(T.depthTexture);mt.__renderTarget=T,(!mt.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),dt(T.depthTexture,0);const vt=mt.__webglTexture,ht=ae(T);if(T.depthTexture.format===$s)Kt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,vt,0);else if(T.depthTexture.format===ro)Kt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,vt,0);else throw new Error("Unknown depthTexture format")}function Vt(N){const T=s.get(N),tt=N.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==N.depthTexture){const mt=N.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),mt){const vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,mt.removeEventListener("dispose",vt)};mt.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=mt}if(N.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");Tt(T.__webglFramebuffer,N)}else if(tt){T.__webglDepthbuffer=[];for(let mt=0;mt<6;mt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[mt]),T.__webglDepthbuffer[mt]===void 0)T.__webglDepthbuffer[mt]=o.createRenderbuffer(),lt(T.__webglDepthbuffer[mt],N,!1);else{const vt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=T.__webglDepthbuffer[mt];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,ht)}}else if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),lt(T.__webglDepthbuffer,N,!1);else{const mt=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,vt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,vt),o.framebufferRenderbuffer(o.FRAMEBUFFER,mt,o.RENDERBUFFER,vt)}a.bindFramebuffer(o.FRAMEBUFFER,null)}function wt(N,T,tt){const mt=s.get(N);T!==void 0&&pt(mt.__webglFramebuffer,N,N.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&Vt(N)}function At(N){const T=N.texture,tt=s.get(N),mt=s.get(T);N.addEventListener("dispose",O);const vt=N.textures,ht=N.isWebGLCubeRenderTarget===!0,qt=vt.length>1;if(qt||(mt.__webglTexture===void 0&&(mt.__webglTexture=o.createTexture()),mt.__version=T.version,d.memory.textures++),ht){tt.__webglFramebuffer=[];for(let Nt=0;Nt<6;Nt++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[Nt]=[];for(let zt=0;zt<T.mipmaps.length;zt++)tt.__webglFramebuffer[Nt][zt]=o.createFramebuffer()}else tt.__webglFramebuffer[Nt]=o.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let Nt=0;Nt<T.mipmaps.length;Nt++)tt.__webglFramebuffer[Nt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(qt)for(let Nt=0,zt=vt.length;Nt<zt;Nt++){const pe=s.get(vt[Nt]);pe.__webglTexture===void 0&&(pe.__webglTexture=o.createTexture(),d.memory.textures++)}if(N.samples>0&&Kt(N)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let Nt=0;Nt<vt.length;Nt++){const zt=vt[Nt];tt.__webglColorRenderbuffer[Nt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[Nt]);const pe=f.convert(zt.format,zt.colorSpace),Mt=f.convert(zt.type),Gt=z(zt.internalFormat,pe,Mt,zt.colorSpace,N.isXRRenderTarget===!0),Qt=ae(N);o.renderbufferStorageMultisample(o.RENDERBUFFER,Qt,Gt,N.width,N.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Nt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[Nt])}o.bindRenderbuffer(o.RENDERBUFFER,null),N.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),lt(tt.__webglDepthRenderbuffer,N,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){a.bindTexture(o.TEXTURE_CUBE_MAP,mt.__webglTexture),ee(o.TEXTURE_CUBE_MAP,T);for(let Nt=0;Nt<6;Nt++)if(T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)pt(tt.__webglFramebuffer[Nt][zt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,zt);else pt(tt.__webglFramebuffer[Nt],N,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Nt,0);y(T)&&S(o.TEXTURE_CUBE_MAP),a.unbindTexture()}else if(qt){for(let Nt=0,zt=vt.length;Nt<zt;Nt++){const pe=vt[Nt],Mt=s.get(pe);a.bindTexture(o.TEXTURE_2D,Mt.__webglTexture),ee(o.TEXTURE_2D,pe),pt(tt.__webglFramebuffer,N,pe,o.COLOR_ATTACHMENT0+Nt,o.TEXTURE_2D,0),y(pe)&&S(o.TEXTURE_2D)}a.unbindTexture()}else{let Nt=o.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Nt=N.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(Nt,mt.__webglTexture),ee(Nt,T),T.mipmaps&&T.mipmaps.length>0)for(let zt=0;zt<T.mipmaps.length;zt++)pt(tt.__webglFramebuffer[zt],N,T,o.COLOR_ATTACHMENT0,Nt,zt);else pt(tt.__webglFramebuffer,N,T,o.COLOR_ATTACHMENT0,Nt,0);y(T)&&S(Nt),a.unbindTexture()}N.depthBuffer&&Vt(N)}function It(N){const T=N.textures;for(let tt=0,mt=T.length;tt<mt;tt++){const vt=T[tt];if(y(vt)){const ht=P(N),qt=s.get(vt).__webglTexture;a.bindTexture(ht,qt),S(ht),a.unbindTexture()}}}const re=[],B=[];function cn(N){if(N.samples>0){if(Kt(N)===!1){const T=N.textures,tt=N.width,mt=N.height;let vt=o.COLOR_BUFFER_BIT;const ht=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,qt=s.get(N),Nt=T.length>1;if(Nt)for(let zt=0;zt<T.length;zt++)a.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,qt.__webglMultisampledFramebuffer),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglFramebuffer);for(let zt=0;zt<T.length;zt++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),Nt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,qt.__webglColorRenderbuffer[zt]);const pe=s.get(T[zt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,pe,0)}o.blitFramebuffer(0,0,tt,mt,0,0,tt,mt,vt,o.NEAREST),p===!0&&(re.length=0,B.length=0,re.push(o.COLOR_ATTACHMENT0+zt),N.depthBuffer&&N.resolveDepthBuffer===!1&&(re.push(ht),B.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,B)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,re))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Nt)for(let zt=0;zt<T.length;zt++){a.bindFramebuffer(o.FRAMEBUFFER,qt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.RENDERBUFFER,qt.__webglColorRenderbuffer[zt]);const pe=s.get(T[zt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,qt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+zt,o.TEXTURE_2D,pe,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,qt.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&p){const T=N.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function ae(N){return Math.min(u.maxSamples,N.samples)}function Kt(N){const T=s.get(N);return N.samples>0&&n.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Rt(N){const T=d.render.frame;v.get(N)!==T&&(v.set(N,T),N.update())}function ve(N,T){const tt=N.colorSpace,mt=N.format,vt=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||tt!==so&&tt!==rr&&(we.getTransfer(tt)===Be?(mt!==Ci||vt!==Ma)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function kt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(_.width=N.naturalWidth||N.width,_.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(_.width=N.displayWidth,_.height=N.displayHeight):(_.width=N.width,_.height=N.height),_}this.allocateTextureUnit=st,this.resetTextureUnits=ut,this.setTexture2D=dt,this.setTexture2DArray=Y,this.setTexture3D=it,this.setTextureCube=Q,this.rebindTextures=wt,this.setupRenderTarget=At,this.updateRenderTargetMipmap=It,this.updateMultisampleRenderTarget=cn,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=pt,this.useMultisampledRTT=Kt}function hC(o,n){function a(s,u=rr){let f;const d=we.getTransfer(u);if(s===Ma)return o.UNSIGNED_BYTE;if(s===Op)return o.UNSIGNED_SHORT_4_4_4_4;if(s===zp)return o.UNSIGNED_SHORT_5_5_5_1;if(s===dS)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===cS)return o.BYTE;if(s===fS)return o.SHORT;if(s===dl)return o.UNSIGNED_SHORT;if(s===Lp)return o.INT;if(s===Yr)return o.UNSIGNED_INT;if(s===va)return o.FLOAT;if(s===pl)return o.HALF_FLOAT;if(s===hS)return o.ALPHA;if(s===pS)return o.RGB;if(s===Ci)return o.RGBA;if(s===mS)return o.LUMINANCE;if(s===gS)return o.LUMINANCE_ALPHA;if(s===$s)return o.DEPTH_COMPONENT;if(s===ro)return o.DEPTH_STENCIL;if(s===_S)return o.RED;if(s===Pp)return o.RED_INTEGER;if(s===vS)return o.RG;if(s===Ip)return o.RG_INTEGER;if(s===Bp)return o.RGBA_INTEGER;if(s===mc||s===gc||s===_c||s===vc)if(d===Be)if(f=n.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===mc)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===gc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===_c)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===vc)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=n.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===mc)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===gc)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===_c)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===vc)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===$h||s===tp||s===ep||s===np)if(f=n.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===$h)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===tp)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===ep)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===np)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===ip||s===ap||s===rp)if(f=n.get("WEBGL_compressed_texture_etc"),f!==null){if(s===ip||s===ap)return d===Be?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===rp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===sp||s===op||s===lp||s===up||s===cp||s===fp||s===dp||s===hp||s===pp||s===mp||s===gp||s===_p||s===vp||s===Sp)if(f=n.get("WEBGL_compressed_texture_astc"),f!==null){if(s===sp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===op)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===lp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===up)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===cp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===fp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===dp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===hp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===pp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===mp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===gp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===_p)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===vp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Sp)return d===Be?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Sc||s===xp||s===yp)if(f=n.get("EXT_texture_compression_bptc"),f!==null){if(s===Sc)return d===Be?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===xp)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===yp)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===SS||s===Mp||s===Ep||s===Tp)if(f=n.get("EXT_texture_compression_rgtc"),f!==null){if(s===Sc)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Mp)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Ep)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Tp)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===ao?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const pC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,mC=`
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

}`;class gC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(n,a,s){if(this.texture===null){const u=new jn,f=n.properties.get(u);f.__webglTexture=a.texture,(a.depthNear!==s.depthNear||a.depthFar!==s.depthFar)&&(this.depthNear=a.depthNear,this.depthFar=a.depthFar),this.texture=u}}getMesh(n){if(this.texture!==null&&this.mesh===null){const a=n.cameras[0].viewport,s=new cr({vertexShader:pC,fragmentShader:mC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new xa(new Rc(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _C extends lo{constructor(n,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",p=1,_=null,v=null,g=null,x=null,M=null,b=null;const w=new gC,y=a.getContextAttributes();let S=null,P=null;const z=[],D=[],j=new Ve;let G=null;const O=new _i;O.viewport=new en;const X=new _i;X.viewport=new en;const U=[O,X],C=new FT;let F=null,ut=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(R){let Z=z[R];return Z===void 0&&(Z=new Dh,z[R]=Z),Z.getTargetRaySpace()},this.getControllerGrip=function(R){let Z=z[R];return Z===void 0&&(Z=new Dh,z[R]=Z),Z.getGripSpace()},this.getHand=function(R){let Z=z[R];return Z===void 0&&(Z=new Dh,z[R]=Z),Z.getHandSpace()};function st(R){const Z=D.indexOf(R.inputSource);if(Z===-1)return;const pt=z[Z];pt!==void 0&&(pt.update(R.inputSource,R.frame,_||d),pt.dispatchEvent({type:R.type,data:R.inputSource}))}function gt(){u.removeEventListener("select",st),u.removeEventListener("selectstart",st),u.removeEventListener("selectend",st),u.removeEventListener("squeeze",st),u.removeEventListener("squeezestart",st),u.removeEventListener("squeezeend",st),u.removeEventListener("end",gt),u.removeEventListener("inputsourceschange",dt);for(let R=0;R<z.length;R++){const Z=D[R];Z!==null&&(D[R]=null,z[R].disconnect(Z))}F=null,ut=null,w.reset(),n.setRenderTarget(S),M=null,x=null,g=null,u=null,P=null,Ee.stop(),s.isPresenting=!1,n.setPixelRatio(G),n.setSize(j.width,j.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(R){f=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(R){h=R,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return _||d},this.setReferenceSpace=function(R){_=R},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return g},this.getFrame=function(){return b},this.getSession=function(){return u},this.setSession=async function(R){if(u=R,u!==null){if(S=n.getRenderTarget(),u.addEventListener("select",st),u.addEventListener("selectstart",st),u.addEventListener("selectend",st),u.addEventListener("squeeze",st),u.addEventListener("squeezestart",st),u.addEventListener("squeezeend",st),u.addEventListener("end",gt),u.addEventListener("inputsourceschange",dt),y.xrCompatible!==!0&&await a.makeXRCompatible(),G=n.getPixelRatio(),n.getSize(j),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,lt=null,Tt=null;y.depth&&(Tt=y.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,pt=y.stencil?ro:$s,lt=y.stencil?ao:Yr);const Vt={colorFormat:a.RGBA8,depthFormat:Tt,scaleFactor:f};g=new XRWebGLBinding(u,a),x=g.createProjectionLayer(Vt),u.updateRenderState({layers:[x]}),n.setPixelRatio(1),n.setSize(x.textureWidth,x.textureHeight,!1),P=new Wr(x.textureWidth,x.textureHeight,{format:Ci,type:Ma,depthTexture:new zS(x.textureWidth,x.textureHeight,lt,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:y.stencil,colorSpace:n.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1})}else{const pt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:f};M=new XRWebGLLayer(u,a,pt),u.updateRenderState({baseLayer:M}),n.setPixelRatio(1),n.setSize(M.framebufferWidth,M.framebufferHeight,!1),P=new Wr(M.framebufferWidth,M.framebufferHeight,{format:Ci,type:Ma,colorSpace:n.outputColorSpace,stencilBuffer:y.stencil})}P.isXRRenderTarget=!0,this.setFoveation(p),_=null,d=await u.requestReferenceSpace(h),Ee.setContext(u),Ee.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return w.getDepthTexture()};function dt(R){for(let Z=0;Z<R.removed.length;Z++){const pt=R.removed[Z],lt=D.indexOf(pt);lt>=0&&(D[lt]=null,z[lt].disconnect(pt))}for(let Z=0;Z<R.added.length;Z++){const pt=R.added[Z];let lt=D.indexOf(pt);if(lt===-1){for(let Vt=0;Vt<z.length;Vt++)if(Vt>=D.length){D.push(pt),lt=Vt;break}else if(D[Vt]===null){D[Vt]=pt,lt=Vt;break}if(lt===-1)break}const Tt=z[lt];Tt&&Tt.connect(pt)}}const Y=new rt,it=new rt;function Q(R,Z,pt){Y.setFromMatrixPosition(Z.matrixWorld),it.setFromMatrixPosition(pt.matrixWorld);const lt=Y.distanceTo(it),Tt=Z.projectionMatrix.elements,Vt=pt.projectionMatrix.elements,wt=Tt[14]/(Tt[10]-1),At=Tt[14]/(Tt[10]+1),It=(Tt[9]+1)/Tt[5],re=(Tt[9]-1)/Tt[5],B=(Tt[8]-1)/Tt[0],cn=(Vt[8]+1)/Vt[0],ae=wt*B,Kt=wt*cn,Rt=lt/(-B+cn),ve=Rt*-B;if(Z.matrixWorld.decompose(R.position,R.quaternion,R.scale),R.translateX(ve),R.translateZ(Rt),R.matrixWorld.compose(R.position,R.quaternion,R.scale),R.matrixWorldInverse.copy(R.matrixWorld).invert(),Tt[10]===-1)R.projectionMatrix.copy(Z.projectionMatrix),R.projectionMatrixInverse.copy(Z.projectionMatrixInverse);else{const kt=wt+Rt,N=At+Rt,T=ae-ve,tt=Kt+(lt-ve),mt=It*At/N*kt,vt=re*At/N*kt;R.projectionMatrix.makePerspective(T,tt,mt,vt,kt,N),R.projectionMatrixInverse.copy(R.projectionMatrix).invert()}}function St(R,Z){Z===null?R.matrixWorld.copy(R.matrix):R.matrixWorld.multiplyMatrices(Z.matrixWorld,R.matrix),R.matrixWorldInverse.copy(R.matrixWorld).invert()}this.updateCamera=function(R){if(u===null)return;let Z=R.near,pt=R.far;w.texture!==null&&(w.depthNear>0&&(Z=w.depthNear),w.depthFar>0&&(pt=w.depthFar)),C.near=X.near=O.near=Z,C.far=X.far=O.far=pt,(F!==C.near||ut!==C.far)&&(u.updateRenderState({depthNear:C.near,depthFar:C.far}),F=C.near,ut=C.far),O.layers.mask=R.layers.mask|2,X.layers.mask=R.layers.mask|4,C.layers.mask=O.layers.mask|X.layers.mask;const lt=R.parent,Tt=C.cameras;St(C,lt);for(let Vt=0;Vt<Tt.length;Vt++)St(Tt[Vt],lt);Tt.length===2?Q(C,O,X):C.projectionMatrix.copy(O.projectionMatrix),xt(R,C,lt)};function xt(R,Z,pt){pt===null?R.matrix.copy(Z.matrixWorld):(R.matrix.copy(pt.matrixWorld),R.matrix.invert(),R.matrix.multiply(Z.matrixWorld)),R.matrix.decompose(R.position,R.quaternion,R.scale),R.updateMatrixWorld(!0),R.projectionMatrix.copy(Z.projectionMatrix),R.projectionMatrixInverse.copy(Z.projectionMatrixInverse),R.isPerspectiveCamera&&(R.fov=hl*2*Math.atan(1/R.projectionMatrix.elements[5]),R.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(R){p=R,x!==null&&(x.fixedFoveation=R),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=R)},this.hasDepthSensing=function(){return w.texture!==null},this.getDepthSensingMesh=function(){return w.getMesh(C)};let Ht=null;function ee(R,Z){if(v=Z.getViewerPose(_||d),b=Z,v!==null){const pt=v.views;M!==null&&(n.setRenderTargetFramebuffer(P,M.framebuffer),n.setRenderTarget(P));let lt=!1;pt.length!==C.cameras.length&&(C.cameras.length=0,lt=!0);for(let wt=0;wt<pt.length;wt++){const At=pt[wt];let It=null;if(M!==null)It=M.getViewport(At);else{const B=g.getViewSubImage(x,At);It=B.viewport,wt===0&&(n.setRenderTargetTextures(P,B.colorTexture,x.ignoreDepthValues?void 0:B.depthStencilTexture),n.setRenderTarget(P))}let re=U[wt];re===void 0&&(re=new _i,re.layers.enable(wt),re.viewport=new en,U[wt]=re),re.matrix.fromArray(At.transform.matrix),re.matrix.decompose(re.position,re.quaternion,re.scale),re.projectionMatrix.fromArray(At.projectionMatrix),re.projectionMatrixInverse.copy(re.projectionMatrix).invert(),re.viewport.set(It.x,It.y,It.width,It.height),wt===0&&(C.matrix.copy(re.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),lt===!0&&C.cameras.push(re)}const Tt=u.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&g){const wt=g.getDepthInformation(pt[0]);wt&&wt.isValid&&wt.texture&&w.init(n,wt,u.renderState)}}for(let pt=0;pt<z.length;pt++){const lt=D[pt],Tt=z[pt];lt!==null&&Tt!==void 0&&Tt.update(lt,Z,_||d)}Ht&&Ht(R,Z),Z.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Z}),b=null}const Ee=new PS;Ee.setAnimationLoop(ee),this.setAnimationLoop=function(R){Ht=R},this.dispose=function(){}}}const Fr=new Ea,vC=new nn;function SC(o,n){function a(y,S){y.matrixAutoUpdate===!0&&y.updateMatrix(),S.value.copy(y.matrix)}function s(y,S){S.color.getRGB(y.fogColor.value,DS(o)),S.isFog?(y.fogNear.value=S.near,y.fogFar.value=S.far):S.isFogExp2&&(y.fogDensity.value=S.density)}function u(y,S,P,z,D){S.isMeshBasicMaterial||S.isMeshLambertMaterial?f(y,S):S.isMeshToonMaterial?(f(y,S),g(y,S)):S.isMeshPhongMaterial?(f(y,S),v(y,S)):S.isMeshStandardMaterial?(f(y,S),x(y,S),S.isMeshPhysicalMaterial&&M(y,S,D)):S.isMeshMatcapMaterial?(f(y,S),b(y,S)):S.isMeshDepthMaterial?f(y,S):S.isMeshDistanceMaterial?(f(y,S),w(y,S)):S.isMeshNormalMaterial?f(y,S):S.isLineBasicMaterial?(d(y,S),S.isLineDashedMaterial&&h(y,S)):S.isPointsMaterial?p(y,S,P,z):S.isSpriteMaterial?_(y,S):S.isShadowMaterial?(y.color.value.copy(S.color),y.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function f(y,S){y.opacity.value=S.opacity,S.color&&y.diffuse.value.copy(S.color),S.emissive&&y.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.bumpMap&&(y.bumpMap.value=S.bumpMap,a(S.bumpMap,y.bumpMapTransform),y.bumpScale.value=S.bumpScale,S.side===Wn&&(y.bumpScale.value*=-1)),S.normalMap&&(y.normalMap.value=S.normalMap,a(S.normalMap,y.normalMapTransform),y.normalScale.value.copy(S.normalScale),S.side===Wn&&y.normalScale.value.negate()),S.displacementMap&&(y.displacementMap.value=S.displacementMap,a(S.displacementMap,y.displacementMapTransform),y.displacementScale.value=S.displacementScale,y.displacementBias.value=S.displacementBias),S.emissiveMap&&(y.emissiveMap.value=S.emissiveMap,a(S.emissiveMap,y.emissiveMapTransform)),S.specularMap&&(y.specularMap.value=S.specularMap,a(S.specularMap,y.specularMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest);const P=n.get(S),z=P.envMap,D=P.envMapRotation;z&&(y.envMap.value=z,Fr.copy(D),Fr.x*=-1,Fr.y*=-1,Fr.z*=-1,z.isCubeTexture&&z.isRenderTargetTexture===!1&&(Fr.y*=-1,Fr.z*=-1),y.envMapRotation.value.setFromMatrix4(vC.makeRotationFromEuler(Fr)),y.flipEnvMap.value=z.isCubeTexture&&z.isRenderTargetTexture===!1?-1:1,y.reflectivity.value=S.reflectivity,y.ior.value=S.ior,y.refractionRatio.value=S.refractionRatio),S.lightMap&&(y.lightMap.value=S.lightMap,y.lightMapIntensity.value=S.lightMapIntensity,a(S.lightMap,y.lightMapTransform)),S.aoMap&&(y.aoMap.value=S.aoMap,y.aoMapIntensity.value=S.aoMapIntensity,a(S.aoMap,y.aoMapTransform))}function d(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform))}function h(y,S){y.dashSize.value=S.dashSize,y.totalSize.value=S.dashSize+S.gapSize,y.scale.value=S.scale}function p(y,S,P,z){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.size.value=S.size*P,y.scale.value=z*.5,S.map&&(y.map.value=S.map,a(S.map,y.uvTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function _(y,S){y.diffuse.value.copy(S.color),y.opacity.value=S.opacity,y.rotation.value=S.rotation,S.map&&(y.map.value=S.map,a(S.map,y.mapTransform)),S.alphaMap&&(y.alphaMap.value=S.alphaMap,a(S.alphaMap,y.alphaMapTransform)),S.alphaTest>0&&(y.alphaTest.value=S.alphaTest)}function v(y,S){y.specular.value.copy(S.specular),y.shininess.value=Math.max(S.shininess,1e-4)}function g(y,S){S.gradientMap&&(y.gradientMap.value=S.gradientMap)}function x(y,S){y.metalness.value=S.metalness,S.metalnessMap&&(y.metalnessMap.value=S.metalnessMap,a(S.metalnessMap,y.metalnessMapTransform)),y.roughness.value=S.roughness,S.roughnessMap&&(y.roughnessMap.value=S.roughnessMap,a(S.roughnessMap,y.roughnessMapTransform)),S.envMap&&(y.envMapIntensity.value=S.envMapIntensity)}function M(y,S,P){y.ior.value=S.ior,S.sheen>0&&(y.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),y.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(y.sheenColorMap.value=S.sheenColorMap,a(S.sheenColorMap,y.sheenColorMapTransform)),S.sheenRoughnessMap&&(y.sheenRoughnessMap.value=S.sheenRoughnessMap,a(S.sheenRoughnessMap,y.sheenRoughnessMapTransform))),S.clearcoat>0&&(y.clearcoat.value=S.clearcoat,y.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(y.clearcoatMap.value=S.clearcoatMap,a(S.clearcoatMap,y.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(y.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,a(S.clearcoatRoughnessMap,y.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(y.clearcoatNormalMap.value=S.clearcoatNormalMap,a(S.clearcoatNormalMap,y.clearcoatNormalMapTransform),y.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===Wn&&y.clearcoatNormalScale.value.negate())),S.dispersion>0&&(y.dispersion.value=S.dispersion),S.iridescence>0&&(y.iridescence.value=S.iridescence,y.iridescenceIOR.value=S.iridescenceIOR,y.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],y.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(y.iridescenceMap.value=S.iridescenceMap,a(S.iridescenceMap,y.iridescenceMapTransform)),S.iridescenceThicknessMap&&(y.iridescenceThicknessMap.value=S.iridescenceThicknessMap,a(S.iridescenceThicknessMap,y.iridescenceThicknessMapTransform))),S.transmission>0&&(y.transmission.value=S.transmission,y.transmissionSamplerMap.value=P.texture,y.transmissionSamplerSize.value.set(P.width,P.height),S.transmissionMap&&(y.transmissionMap.value=S.transmissionMap,a(S.transmissionMap,y.transmissionMapTransform)),y.thickness.value=S.thickness,S.thicknessMap&&(y.thicknessMap.value=S.thicknessMap,a(S.thicknessMap,y.thicknessMapTransform)),y.attenuationDistance.value=S.attenuationDistance,y.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(y.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(y.anisotropyMap.value=S.anisotropyMap,a(S.anisotropyMap,y.anisotropyMapTransform))),y.specularIntensity.value=S.specularIntensity,y.specularColor.value.copy(S.specularColor),S.specularColorMap&&(y.specularColorMap.value=S.specularColorMap,a(S.specularColorMap,y.specularColorMapTransform)),S.specularIntensityMap&&(y.specularIntensityMap.value=S.specularIntensityMap,a(S.specularIntensityMap,y.specularIntensityMapTransform))}function b(y,S){S.matcap&&(y.matcap.value=S.matcap)}function w(y,S){const P=n.get(S).light;y.referencePosition.value.setFromMatrixPosition(P.matrixWorld),y.nearDistance.value=P.shadow.camera.near,y.farDistance.value=P.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function xC(o,n,a,s){let u={},f={},d=[];const h=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(P,z){const D=z.program;s.uniformBlockBinding(P,D)}function _(P,z){let D=u[P.id];D===void 0&&(b(P),D=v(P),u[P.id]=D,P.addEventListener("dispose",y));const j=z.program;s.updateUBOMapping(P,j);const G=n.render.frame;f[P.id]!==G&&(x(P),f[P.id]=G)}function v(P){const z=g();P.__bindingPointIndex=z;const D=o.createBuffer(),j=P.__size,G=P.usage;return o.bindBuffer(o.UNIFORM_BUFFER,D),o.bufferData(o.UNIFORM_BUFFER,j,G),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,z,D),D}function g(){for(let P=0;P<h;P++)if(d.indexOf(P)===-1)return d.push(P),P;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function x(P){const z=u[P.id],D=P.uniforms,j=P.__cache;o.bindBuffer(o.UNIFORM_BUFFER,z);for(let G=0,O=D.length;G<O;G++){const X=Array.isArray(D[G])?D[G]:[D[G]];for(let U=0,C=X.length;U<C;U++){const F=X[U];if(M(F,G,U,j)===!0){const ut=F.__offset,st=Array.isArray(F.value)?F.value:[F.value];let gt=0;for(let dt=0;dt<st.length;dt++){const Y=st[dt],it=w(Y);typeof Y=="number"||typeof Y=="boolean"?(F.__data[0]=Y,o.bufferSubData(o.UNIFORM_BUFFER,ut+gt,F.__data)):Y.isMatrix3?(F.__data[0]=Y.elements[0],F.__data[1]=Y.elements[1],F.__data[2]=Y.elements[2],F.__data[3]=0,F.__data[4]=Y.elements[3],F.__data[5]=Y.elements[4],F.__data[6]=Y.elements[5],F.__data[7]=0,F.__data[8]=Y.elements[6],F.__data[9]=Y.elements[7],F.__data[10]=Y.elements[8],F.__data[11]=0):(Y.toArray(F.__data,gt),gt+=it.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,ut,F.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function M(P,z,D,j){const G=P.value,O=z+"_"+D;if(j[O]===void 0)return typeof G=="number"||typeof G=="boolean"?j[O]=G:j[O]=G.clone(),!0;{const X=j[O];if(typeof G=="number"||typeof G=="boolean"){if(X!==G)return j[O]=G,!0}else if(X.equals(G)===!1)return X.copy(G),!0}return!1}function b(P){const z=P.uniforms;let D=0;const j=16;for(let O=0,X=z.length;O<X;O++){const U=Array.isArray(z[O])?z[O]:[z[O]];for(let C=0,F=U.length;C<F;C++){const ut=U[C],st=Array.isArray(ut.value)?ut.value:[ut.value];for(let gt=0,dt=st.length;gt<dt;gt++){const Y=st[gt],it=w(Y),Q=D%j,St=Q%it.boundary,xt=Q+St;D+=St,xt!==0&&j-xt<it.storage&&(D+=j-xt),ut.__data=new Float32Array(it.storage/Float32Array.BYTES_PER_ELEMENT),ut.__offset=D,D+=it.storage}}}const G=D%j;return G>0&&(D+=j-G),P.__size=D,P.__cache={},this}function w(P){const z={boundary:0,storage:0};return typeof P=="number"||typeof P=="boolean"?(z.boundary=4,z.storage=4):P.isVector2?(z.boundary=8,z.storage=8):P.isVector3||P.isColor?(z.boundary=16,z.storage=12):P.isVector4?(z.boundary=16,z.storage=16):P.isMatrix3?(z.boundary=48,z.storage=48):P.isMatrix4?(z.boundary=64,z.storage=64):P.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",P),z}function y(P){const z=P.target;z.removeEventListener("dispose",y);const D=d.indexOf(z.__bindingPointIndex);d.splice(D,1),o.deleteBuffer(u[z.id]),delete u[z.id],delete f[z.id]}function S(){for(const P in u)o.deleteBuffer(u[P]);d=[],u={},f={}}return{bind:p,update:_,dispose:S}}class yC{constructor(n={}){const{canvas:a=aT(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:_=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:x=!1}=n;this.isWebGLRenderer=!0;let M;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");M=s.getContextAttributes().alpha}else M=d;const b=new Uint32Array(4),w=new Int32Array(4);let y=null,S=null;const P=[],z=[];this.domElement=a,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=gi,this.toneMapping=or,this.toneMappingExposure=1;const D=this;let j=!1,G=0,O=0,X=null,U=-1,C=null;const F=new en,ut=new en;let st=null;const gt=new ze(0);let dt=0,Y=a.width,it=a.height,Q=1,St=null,xt=null;const Ht=new en(0,0,Y,it),ee=new en(0,0,Y,it);let Ee=!1;const R=new LS;let Z=!1,pt=!1;this.transmissionResolutionScale=1;const lt=new nn,Tt=new nn,Vt=new rt,wt=new en,At={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let It=!1;function re(){return X===null?Q:1}let B=s;function cn(A,W){return a.getContext(A,W)}try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:_,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Np}`),a.addEventListener("webglcontextlost",_t,!1),a.addEventListener("webglcontextrestored",Ot,!1),a.addEventListener("webglcontextcreationerror",Pt,!1),B===null){const W="webgl2";if(B=cn(W,A),B===null)throw cn(W)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let ae,Kt,Rt,ve,kt,N,T,tt,mt,vt,ht,qt,Nt,zt,pe,Mt,Gt,Qt,te,Ft,he,oe,Pe,H;function Lt(){ae=new U1(B),ae.init(),oe=new hC(B,ae),Kt=new b1(B,ae,n,oe),Rt=new fC(B,ae),Kt.reverseDepthBuffer&&x&&Rt.buffers.depth.setReversed(!0),ve=new O1(B),kt=new JR,N=new dC(B,ae,Rt,kt,Kt,oe,ve),T=new R1(D),tt=new D1(D),mt=new GT(B),Pe=new E1(B,mt),vt=new N1(B,mt,ve,Pe),ht=new P1(B,vt,mt,ve),te=new z1(B,Kt,N),Mt=new A1(kt),qt=new QR(D,T,tt,ae,Kt,Pe,Mt),Nt=new SC(D,kt),zt=new tC,pe=new sC(ae),Qt=new M1(D,T,tt,Rt,ht,M,p),Gt=new uC(D,ht,Kt),H=new xC(B,ve,Kt,Rt),Ft=new T1(B,ae,ve),he=new L1(B,ae,ve),ve.programs=qt.programs,D.capabilities=Kt,D.extensions=ae,D.properties=kt,D.renderLists=zt,D.shadowMap=Gt,D.state=Rt,D.info=ve}Lt();const ot=new _C(D,B);this.xr=ot,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const A=ae.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=ae.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(A){A!==void 0&&(Q=A,this.setSize(Y,it,!1))},this.getSize=function(A){return A.set(Y,it)},this.setSize=function(A,W,nt=!0){if(ot.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,it=W,a.width=Math.floor(A*Q),a.height=Math.floor(W*Q),nt===!0&&(a.style.width=A+"px",a.style.height=W+"px"),this.setViewport(0,0,A,W)},this.getDrawingBufferSize=function(A){return A.set(Y*Q,it*Q).floor()},this.setDrawingBufferSize=function(A,W,nt){Y=A,it=W,Q=nt,a.width=Math.floor(A*nt),a.height=Math.floor(W*nt),this.setViewport(0,0,A,W)},this.getCurrentViewport=function(A){return A.copy(F)},this.getViewport=function(A){return A.copy(Ht)},this.setViewport=function(A,W,nt,at){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,W,nt,at),Rt.viewport(F.copy(Ht).multiplyScalar(Q).round())},this.getScissor=function(A){return A.copy(ee)},this.setScissor=function(A,W,nt,at){A.isVector4?ee.set(A.x,A.y,A.z,A.w):ee.set(A,W,nt,at),Rt.scissor(ut.copy(ee).multiplyScalar(Q).round())},this.getScissorTest=function(){return Ee},this.setScissorTest=function(A){Rt.setScissorTest(Ee=A)},this.setOpaqueSort=function(A){St=A},this.setTransparentSort=function(A){xt=A},this.getClearColor=function(A){return A.copy(Qt.getClearColor())},this.setClearColor=function(){Qt.setClearColor.apply(Qt,arguments)},this.getClearAlpha=function(){return Qt.getClearAlpha()},this.setClearAlpha=function(){Qt.setClearAlpha.apply(Qt,arguments)},this.clear=function(A=!0,W=!0,nt=!0){let at=0;if(A){let K=!1;if(X!==null){const yt=X.texture.format;K=yt===Bp||yt===Ip||yt===Pp}if(K){const yt=X.texture.type,bt=yt===Ma||yt===Yr||yt===dl||yt===ao||yt===Op||yt===zp,Et=Qt.getClearColor(),Dt=Qt.getClearAlpha(),Jt=Et.r,ne=Et.g,jt=Et.b;bt?(b[0]=Jt,b[1]=ne,b[2]=jt,b[3]=Dt,B.clearBufferuiv(B.COLOR,0,b)):(w[0]=Jt,w[1]=ne,w[2]=jt,w[3]=Dt,B.clearBufferiv(B.COLOR,0,w))}else at|=B.COLOR_BUFFER_BIT}W&&(at|=B.DEPTH_BUFFER_BIT),nt&&(at|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(at)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){a.removeEventListener("webglcontextlost",_t,!1),a.removeEventListener("webglcontextrestored",Ot,!1),a.removeEventListener("webglcontextcreationerror",Pt,!1),Qt.dispose(),zt.dispose(),pe.dispose(),kt.dispose(),T.dispose(),tt.dispose(),ht.dispose(),Pe.dispose(),H.dispose(),qt.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",Dn),ot.removeEventListener("sessionend",Sl),Yi.stop()};function _t(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),j=!0}function Ot(){console.log("THREE.WebGLRenderer: Context Restored."),j=!1;const A=ve.autoReset,W=Gt.enabled,nt=Gt.autoUpdate,at=Gt.needsUpdate,K=Gt.type;Lt(),ve.autoReset=A,Gt.enabled=W,Gt.autoUpdate=nt,Gt.needsUpdate=at,Gt.type=K}function Pt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function se(A){const W=A.target;W.removeEventListener("dispose",se),je(W)}function je(A){mn(A),kt.remove(A)}function mn(A){const W=kt.get(A).programs;W!==void 0&&(W.forEach(function(nt){qt.releaseProgram(nt)}),A.isShaderMaterial&&qt.releaseShaderCache(A))}this.renderBufferDirect=function(A,W,nt,at,K,yt){W===null&&(W=At);const bt=K.isMesh&&K.matrixWorld.determinant()<0,Et=wc(A,W,nt,at,K);Rt.setMaterial(at,bt);let Dt=nt.index,Jt=1;if(at.wireframe===!0){if(Dt=vt.getWireframeAttribute(nt),Dt===void 0)return;Jt=2}const ne=nt.drawRange,jt=nt.attributes.position;let be=ne.start*Jt,Re=(ne.start+ne.count)*Jt;yt!==null&&(be=Math.max(be,yt.start*Jt),Re=Math.min(Re,(yt.start+yt.count)*Jt)),Dt!==null?(be=Math.max(be,0),Re=Math.min(Re,Dt.count)):jt!=null&&(be=Math.max(be,0),Re=Math.min(Re,jt.count));const Xe=Re-be;if(Xe<0||Xe===1/0)return;Pe.setup(K,at,Et,nt,Dt);let Fe,me=Ft;if(Dt!==null&&(Fe=mt.get(Dt),me=he,me.setIndex(Fe)),K.isMesh)at.wireframe===!0?(Rt.setLineWidth(at.wireframeLinewidth*re()),me.setMode(B.LINES)):me.setMode(B.TRIANGLES);else if(K.isLine){let Yt=at.linewidth;Yt===void 0&&(Yt=1),Rt.setLineWidth(Yt*re()),K.isLineSegments?me.setMode(B.LINES):K.isLineLoop?me.setMode(B.LINE_LOOP):me.setMode(B.LINE_STRIP)}else K.isPoints?me.setMode(B.POINTS):K.isSprite&&me.setMode(B.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)me.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(ae.get("WEBGL_multi_draw"))me.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Yt=K._multiDrawStarts,Ze=K._multiDrawCounts,Se=K._multiDrawCount,_n=Dt?mt.get(Dt).bytesPerElement:1,We=kt.get(at).currentProgram.getUniforms();for(let Un=0;Un<Se;Un++)We.setValue(B,"_gl_DrawID",Un),me.render(Yt[Un]/_n,Ze[Un])}else if(K.isInstancedMesh)me.renderInstances(be,Xe,K.count);else if(nt.isInstancedBufferGeometry){const Yt=nt._maxInstanceCount!==void 0?nt._maxInstanceCount:1/0,Ze=Math.min(nt.instanceCount,Yt);me.renderInstances(be,Xe,Ze)}else me.render(be,Xe)};function Te(A,W,nt){A.transparent===!0&&A.side===ga&&A.forceSinglePass===!1?(A.side=Wn,A.needsUpdate=!0,ji(A,W,nt),A.side=ur,A.needsUpdate=!0,ji(A,W,nt),A.side=ga):ji(A,W,nt)}this.compile=function(A,W,nt=null){nt===null&&(nt=A),S=pe.get(nt),S.init(W),z.push(S),nt.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),A!==nt&&A.traverseVisible(function(K){K.isLight&&K.layers.test(W.layers)&&(S.pushLight(K),K.castShadow&&S.pushShadow(K))}),S.setupLights();const at=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const yt=K.material;if(yt)if(Array.isArray(yt))for(let bt=0;bt<yt.length;bt++){const Et=yt[bt];Te(Et,nt,K),at.add(Et)}else Te(yt,nt,K),at.add(yt)}),z.pop(),S=null,at},this.compileAsync=function(A,W,nt=null){const at=this.compile(A,W,nt);return new Promise(K=>{function yt(){if(at.forEach(function(bt){kt.get(bt).currentProgram.isReady()&&at.delete(bt)}),at.size===0){K(A);return}setTimeout(yt,10)}ae.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let Ye=null;function gn(A){Ye&&Ye(A)}function Dn(){Yi.stop()}function Sl(){Yi.start()}const Yi=new PS;Yi.setAnimationLoop(gn),typeof self<"u"&&Yi.setContext(self),this.setAnimationLoop=function(A){Ye=A,ot.setAnimationLoop(A),A===null?Yi.stop():Yi.start()},ot.addEventListener("sessionstart",Dn),ot.addEventListener("sessionend",Sl),this.render=function(A,W){if(W!==void 0&&W.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(j===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(W),W=ot.getCamera()),A.isScene===!0&&A.onBeforeRender(D,A,W,X),S=pe.get(A,z.length),S.init(W),z.push(S),Tt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),R.setFromProjectionMatrix(Tt),pt=this.localClippingEnabled,Z=Mt.init(this.clippingPlanes,pt),y=zt.get(A,P.length),y.init(),P.push(y),ot.enabled===!0&&ot.isPresenting===!0){const yt=D.xr.getDepthSensingMesh();yt!==null&&fo(yt,W,-1/0,D.sortObjects)}fo(A,W,0,D.sortObjects),y.finish(),D.sortObjects===!0&&y.sort(St,xt),It=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,It&&Qt.addToRenderList(y,A),this.info.render.frame++,Z===!0&&Mt.beginShadows();const nt=S.state.shadowsArray;Gt.render(nt,A,W),Z===!0&&Mt.endShadows(),this.info.autoReset===!0&&this.info.reset();const at=y.opaque,K=y.transmissive;if(S.setupLights(),W.isArrayCamera){const yt=W.cameras;if(K.length>0)for(let bt=0,Et=yt.length;bt<Et;bt++){const Dt=yt[bt];dr(at,K,A,Dt)}It&&Qt.render(A);for(let bt=0,Et=yt.length;bt<Et;bt++){const Dt=yt[bt];fr(y,A,Dt,Dt.viewport)}}else K.length>0&&dr(at,K,A,W),It&&Qt.render(A),fr(y,A,W);X!==null&&O===0&&(N.updateMultisampleRenderTarget(X),N.updateRenderTargetMipmap(X)),A.isScene===!0&&A.onAfterRender(D,A,W),Pe.resetDefaultState(),U=-1,C=null,z.pop(),z.length>0?(S=z[z.length-1],Z===!0&&Mt.setGlobalState(D.clippingPlanes,S.state.camera)):S=null,P.pop(),P.length>0?y=P[P.length-1]:y=null};function fo(A,W,nt,at){if(A.visible===!1)return;if(A.layers.test(W.layers)){if(A.isGroup)nt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(W);else if(A.isLight)S.pushLight(A),A.castShadow&&S.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||R.intersectsSprite(A)){at&&wt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Tt);const bt=ht.update(A),Et=A.material;Et.visible&&y.push(A,bt,Et,nt,wt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||R.intersectsObject(A))){const bt=ht.update(A),Et=A.material;if(at&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),wt.copy(A.boundingSphere.center)):(bt.boundingSphere===null&&bt.computeBoundingSphere(),wt.copy(bt.boundingSphere.center)),wt.applyMatrix4(A.matrixWorld).applyMatrix4(Tt)),Array.isArray(Et)){const Dt=bt.groups;for(let Jt=0,ne=Dt.length;Jt<ne;Jt++){const jt=Dt[Jt],be=Et[jt.materialIndex];be&&be.visible&&y.push(A,bt,be,nt,wt.z,jt)}}else Et.visible&&y.push(A,bt,Et,nt,wt.z,null)}}const yt=A.children;for(let bt=0,Et=yt.length;bt<Et;bt++)fo(yt[bt],W,nt,at)}function fr(A,W,nt,at){const K=A.opaque,yt=A.transmissive,bt=A.transparent;S.setupLightsView(nt),Z===!0&&Mt.setGlobalState(D.clippingPlanes,nt),at&&Rt.viewport(F.copy(at)),K.length>0&&Wi(K,W,nt),yt.length>0&&Wi(yt,W,nt),bt.length>0&&Wi(bt,W,nt),Rt.buffers.depth.setTest(!0),Rt.buffers.depth.setMask(!0),Rt.buffers.color.setMask(!0),Rt.setPolygonOffset(!1)}function dr(A,W,nt,at){if((nt.isScene===!0?nt.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[at.id]===void 0&&(S.state.transmissionRenderTarget[at.id]=new Wr(1,1,{generateMipmaps:!0,type:ae.has("EXT_color_buffer_half_float")||ae.has("EXT_color_buffer_float")?pl:Ma,minFilter:qr,samples:4,stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:we.workingColorSpace}));const yt=S.state.transmissionRenderTarget[at.id],bt=at.viewport||F;yt.setSize(bt.z*D.transmissionResolutionScale,bt.w*D.transmissionResolutionScale);const Et=D.getRenderTarget();D.setRenderTarget(yt),D.getClearColor(gt),dt=D.getClearAlpha(),dt<1&&D.setClearColor(16777215,.5),D.clear(),It&&Qt.render(nt);const Dt=D.toneMapping;D.toneMapping=or;const Jt=at.viewport;if(at.viewport!==void 0&&(at.viewport=void 0),S.setupLightsView(at),Z===!0&&Mt.setGlobalState(D.clippingPlanes,at),Wi(A,nt,at),N.updateMultisampleRenderTarget(yt),N.updateRenderTargetMipmap(yt),ae.has("WEBGL_multisampled_render_to_texture")===!1){let ne=!1;for(let jt=0,be=W.length;jt<be;jt++){const Re=W[jt],Xe=Re.object,Fe=Re.geometry,me=Re.material,Yt=Re.group;if(me.side===ga&&Xe.layers.test(at.layers)){const Ze=me.side;me.side=Wn,me.needsUpdate=!0,Di(Xe,nt,at,Fe,me,Yt),me.side=Ze,me.needsUpdate=!0,ne=!0}}ne===!0&&(N.updateMultisampleRenderTarget(yt),N.updateRenderTargetMipmap(yt))}D.setRenderTarget(Et),D.setClearColor(gt,dt),Jt!==void 0&&(at.viewport=Jt),D.toneMapping=Dt}function Wi(A,W,nt){const at=W.isScene===!0?W.overrideMaterial:null;for(let K=0,yt=A.length;K<yt;K++){const bt=A[K],Et=bt.object,Dt=bt.geometry,Jt=at===null?bt.material:at,ne=bt.group;Et.layers.test(nt.layers)&&Di(Et,W,nt,Dt,Jt,ne)}}function Di(A,W,nt,at,K,yt){A.onBeforeRender(D,W,nt,at,K,yt),A.modelViewMatrix.multiplyMatrices(nt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(D,W,nt,at,A,yt),K.transparent===!0&&K.side===ga&&K.forceSinglePass===!1?(K.side=Wn,K.needsUpdate=!0,D.renderBufferDirect(nt,W,at,K,A,yt),K.side=ur,K.needsUpdate=!0,D.renderBufferDirect(nt,W,at,K,A,yt),K.side=ga):D.renderBufferDirect(nt,W,at,K,A,yt),A.onAfterRender(D,W,nt,at,K,yt)}function ji(A,W,nt){W.isScene!==!0&&(W=At);const at=kt.get(A),K=S.state.lights,yt=S.state.shadowsArray,bt=K.state.version,Et=qt.getParameters(A,K.state,yt,W,nt),Dt=qt.getProgramCacheKey(Et);let Jt=at.programs;at.environment=A.isMeshStandardMaterial?W.environment:null,at.fog=W.fog,at.envMap=(A.isMeshStandardMaterial?tt:T).get(A.envMap||at.environment),at.envMapRotation=at.environment!==null&&A.envMap===null?W.environmentRotation:A.envMapRotation,Jt===void 0&&(A.addEventListener("dispose",se),Jt=new Map,at.programs=Jt);let ne=Jt.get(Dt);if(ne!==void 0){if(at.currentProgram===ne&&at.lightsStateVersion===bt)return ho(A,Et),ne}else Et.uniforms=qt.getUniforms(A),A.onBeforeCompile(Et,D),ne=qt.acquireProgram(Et,Dt),Jt.set(Dt,ne),at.uniforms=Et.uniforms;const jt=at.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(jt.clippingPlanes=Mt.uniform),ho(A,Et),at.needsLights=po(A),at.lightsStateVersion=bt,at.needsLights&&(jt.ambientLightColor.value=K.state.ambient,jt.lightProbe.value=K.state.probe,jt.directionalLights.value=K.state.directional,jt.directionalLightShadows.value=K.state.directionalShadow,jt.spotLights.value=K.state.spot,jt.spotLightShadows.value=K.state.spotShadow,jt.rectAreaLights.value=K.state.rectArea,jt.ltc_1.value=K.state.rectAreaLTC1,jt.ltc_2.value=K.state.rectAreaLTC2,jt.pointLights.value=K.state.point,jt.pointLightShadows.value=K.state.pointShadow,jt.hemisphereLights.value=K.state.hemi,jt.directionalShadowMap.value=K.state.directionalShadowMap,jt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,jt.spotShadowMap.value=K.state.spotShadowMap,jt.spotLightMatrix.value=K.state.spotLightMatrix,jt.spotLightMap.value=K.state.spotLightMap,jt.pointShadowMap.value=K.state.pointShadowMap,jt.pointShadowMatrix.value=K.state.pointShadowMatrix),at.currentProgram=ne,at.uniformsList=null,ne}function ba(A){if(A.uniformsList===null){const W=A.currentProgram.getUniforms();A.uniformsList=xc.seqWithValue(W.seq,A.uniforms)}return A.uniformsList}function ho(A,W){const nt=kt.get(A);nt.outputColorSpace=W.outputColorSpace,nt.batching=W.batching,nt.batchingColor=W.batchingColor,nt.instancing=W.instancing,nt.instancingColor=W.instancingColor,nt.instancingMorph=W.instancingMorph,nt.skinning=W.skinning,nt.morphTargets=W.morphTargets,nt.morphNormals=W.morphNormals,nt.morphColors=W.morphColors,nt.morphTargetsCount=W.morphTargetsCount,nt.numClippingPlanes=W.numClippingPlanes,nt.numIntersection=W.numClipIntersection,nt.vertexAlphas=W.vertexAlphas,nt.vertexTangents=W.vertexTangents,nt.toneMapping=W.toneMapping}function wc(A,W,nt,at,K){W.isScene!==!0&&(W=At),N.resetTextureUnits();const yt=W.fog,bt=at.isMeshStandardMaterial?W.environment:null,Et=X===null?D.outputColorSpace:X.isXRRenderTarget===!0?X.texture.colorSpace:so,Dt=(at.isMeshStandardMaterial?tt:T).get(at.envMap||bt),Jt=at.vertexColors===!0&&!!nt.attributes.color&&nt.attributes.color.itemSize===4,ne=!!nt.attributes.tangent&&(!!at.normalMap||at.anisotropy>0),jt=!!nt.morphAttributes.position,be=!!nt.morphAttributes.normal,Re=!!nt.morphAttributes.color;let Xe=or;at.toneMapped&&(X===null||X.isXRRenderTarget===!0)&&(Xe=D.toneMapping);const Fe=nt.morphAttributes.position||nt.morphAttributes.normal||nt.morphAttributes.color,me=Fe!==void 0?Fe.length:0,Yt=kt.get(at),Ze=S.state.lights;if(Z===!0&&(pt===!0||A!==C)){const Mn=A===C&&at.id===U;Mt.setState(at,A,Mn)}let Se=!1;at.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==Ze.state.version||Yt.outputColorSpace!==Et||K.isBatchedMesh&&Yt.batching===!1||!K.isBatchedMesh&&Yt.batching===!0||K.isBatchedMesh&&Yt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Yt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Yt.instancing===!1||!K.isInstancedMesh&&Yt.instancing===!0||K.isSkinnedMesh&&Yt.skinning===!1||!K.isSkinnedMesh&&Yt.skinning===!0||K.isInstancedMesh&&Yt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Yt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Yt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Yt.instancingMorph===!1&&K.morphTexture!==null||Yt.envMap!==Dt||at.fog===!0&&Yt.fog!==yt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==Mt.numPlanes||Yt.numIntersection!==Mt.numIntersection)||Yt.vertexAlphas!==Jt||Yt.vertexTangents!==ne||Yt.morphTargets!==jt||Yt.morphNormals!==be||Yt.morphColors!==Re||Yt.toneMapping!==Xe||Yt.morphTargetsCount!==me)&&(Se=!0):(Se=!0,Yt.__version=at.version);let _n=Yt.currentProgram;Se===!0&&(_n=ji(at,W,K));let We=!1,Un=!1,Aa=!1;const He=_n.getUniforms(),an=Yt.uniforms;if(Rt.useProgram(_n.program)&&(We=!0,Un=!0,Aa=!0),at.id!==U&&(U=at.id,Un=!0),We||C!==A){Rt.buffers.depth.getReversed()?(lt.copy(A.projectionMatrix),sT(lt),oT(lt),He.setValue(B,"projectionMatrix",lt)):He.setValue(B,"projectionMatrix",A.projectionMatrix),He.setValue(B,"viewMatrix",A.matrixWorldInverse);const En=He.map.cameraPosition;En!==void 0&&En.setValue(B,Vt.setFromMatrixPosition(A.matrixWorld)),Kt.logarithmicDepthBuffer&&He.setValue(B,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(at.isMeshPhongMaterial||at.isMeshToonMaterial||at.isMeshLambertMaterial||at.isMeshBasicMaterial||at.isMeshStandardMaterial||at.isShaderMaterial)&&He.setValue(B,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,Un=!0,Aa=!0)}if(K.isSkinnedMesh){He.setOptional(B,K,"bindMatrix"),He.setOptional(B,K,"bindMatrixInverse");const Mn=K.skeleton;Mn&&(Mn.boneTexture===null&&Mn.computeBoneTexture(),He.setValue(B,"boneTexture",Mn.boneTexture,N))}K.isBatchedMesh&&(He.setOptional(B,K,"batchingTexture"),He.setValue(B,"batchingTexture",K._matricesTexture,N),He.setOptional(B,K,"batchingIdTexture"),He.setValue(B,"batchingIdTexture",K._indirectTexture,N),He.setOptional(B,K,"batchingColorTexture"),K._colorsTexture!==null&&He.setValue(B,"batchingColorTexture",K._colorsTexture,N));const fn=nt.morphAttributes;if((fn.position!==void 0||fn.normal!==void 0||fn.color!==void 0)&&te.update(K,nt,_n),(Un||Yt.receiveShadow!==K.receiveShadow)&&(Yt.receiveShadow=K.receiveShadow,He.setValue(B,"receiveShadow",K.receiveShadow)),at.isMeshGouraudMaterial&&at.envMap!==null&&(an.envMap.value=Dt,an.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),at.isMeshStandardMaterial&&at.envMap===null&&W.environment!==null&&(an.envMapIntensity.value=W.environmentIntensity),Un&&(He.setValue(B,"toneMappingExposure",D.toneMappingExposure),Yt.needsLights&&xl(an,Aa),yt&&at.fog===!0&&Nt.refreshFogUniforms(an,yt),Nt.refreshMaterialUniforms(an,at,Q,it,S.state.transmissionRenderTarget[A.id]),xc.upload(B,ba(Yt),an,N)),at.isShaderMaterial&&at.uniformsNeedUpdate===!0&&(xc.upload(B,ba(Yt),an,N),at.uniformsNeedUpdate=!1),at.isSpriteMaterial&&He.setValue(B,"center",K.center),He.setValue(B,"modelViewMatrix",K.modelViewMatrix),He.setValue(B,"normalMatrix",K.normalMatrix),He.setValue(B,"modelMatrix",K.matrixWorld),at.isShaderMaterial||at.isRawShaderMaterial){const Mn=at.uniformsGroups;for(let En=0,jr=Mn.length;En<jr;En++){const Zi=Mn[En];H.update(Zi,_n),H.bind(Zi,_n)}}return _n}function xl(A,W){A.ambientLightColor.needsUpdate=W,A.lightProbe.needsUpdate=W,A.directionalLights.needsUpdate=W,A.directionalLightShadows.needsUpdate=W,A.pointLights.needsUpdate=W,A.pointLightShadows.needsUpdate=W,A.spotLights.needsUpdate=W,A.spotLightShadows.needsUpdate=W,A.rectAreaLights.needsUpdate=W,A.hemisphereLights.needsUpdate=W}function po(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return G},this.getActiveMipmapLevel=function(){return O},this.getRenderTarget=function(){return X},this.setRenderTargetTextures=function(A,W,nt){kt.get(A.texture).__webglTexture=W,kt.get(A.depthTexture).__webglTexture=nt;const at=kt.get(A);at.__hasExternalTextures=!0,at.__autoAllocateDepthBuffer=nt===void 0,at.__autoAllocateDepthBuffer||ae.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),at.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,W){const nt=kt.get(A);nt.__webglFramebuffer=W,nt.__useDefaultFramebuffer=W===void 0};const hr=B.createFramebuffer();this.setRenderTarget=function(A,W=0,nt=0){X=A,G=W,O=nt;let at=!0,K=null,yt=!1,bt=!1;if(A){const Dt=kt.get(A);if(Dt.__useDefaultFramebuffer!==void 0)Rt.bindFramebuffer(B.FRAMEBUFFER,null),at=!1;else if(Dt.__webglFramebuffer===void 0)N.setupRenderTarget(A);else if(Dt.__hasExternalTextures)N.rebindTextures(A,kt.get(A.texture).__webglTexture,kt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const jt=A.depthTexture;if(Dt.__boundDepthTexture!==jt){if(jt!==null&&kt.has(jt)&&(A.width!==jt.image.width||A.height!==jt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");N.setupDepthRenderbuffer(A)}}const Jt=A.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(bt=!0);const ne=kt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(ne[W])?K=ne[W][nt]:K=ne[W],yt=!0):A.samples>0&&N.useMultisampledRTT(A)===!1?K=kt.get(A).__webglMultisampledFramebuffer:Array.isArray(ne)?K=ne[nt]:K=ne,F.copy(A.viewport),ut.copy(A.scissor),st=A.scissorTest}else F.copy(Ht).multiplyScalar(Q).floor(),ut.copy(ee).multiplyScalar(Q).floor(),st=Ee;if(nt!==0&&(K=hr),Rt.bindFramebuffer(B.FRAMEBUFFER,K)&&at&&Rt.drawBuffers(A,K),Rt.viewport(F),Rt.scissor(ut),Rt.setScissorTest(st),yt){const Dt=kt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+W,Dt.__webglTexture,nt)}else if(bt){const Dt=kt.get(A.texture),Jt=W;B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,Dt.__webglTexture,nt,Jt)}else if(A!==null&&nt!==0){const Dt=kt.get(A.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Dt.__webglTexture,nt)}U=-1},this.readRenderTargetPixels=function(A,W,nt,at,K,yt,bt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Et=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){Rt.bindFramebuffer(B.FRAMEBUFFER,Et);try{const Dt=A.texture,Jt=Dt.format,ne=Dt.type;if(!Kt.textureFormatReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Kt.textureTypeReadable(ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=A.width-at&&nt>=0&&nt<=A.height-K&&B.readPixels(W,nt,at,K,oe.convert(Jt),oe.convert(ne),yt)}finally{const Dt=X!==null?kt.get(X).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(A,W,nt,at,K,yt,bt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Et=kt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&bt!==void 0&&(Et=Et[bt]),Et){const Dt=A.texture,Jt=Dt.format,ne=Dt.type;if(!Kt.textureFormatReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Kt.textureTypeReadable(ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(W>=0&&W<=A.width-at&&nt>=0&&nt<=A.height-K){Rt.bindFramebuffer(B.FRAMEBUFFER,Et);const jt=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.bufferData(B.PIXEL_PACK_BUFFER,yt.byteLength,B.STREAM_READ),B.readPixels(W,nt,at,K,oe.convert(Jt),oe.convert(ne),0);const be=X!==null?kt.get(X).__webglFramebuffer:null;Rt.bindFramebuffer(B.FRAMEBUFFER,be);const Re=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await rT(B,Re,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,jt),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,yt),B.deleteBuffer(jt),B.deleteSync(Re),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(A,W=null,nt=0){A.isTexture!==!0&&(Zs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),W=arguments[0]||null,A=arguments[1]);const at=Math.pow(2,-nt),K=Math.floor(A.image.width*at),yt=Math.floor(A.image.height*at),bt=W!==null?W.x:0,Et=W!==null?W.y:0;N.setTexture2D(A,0),B.copyTexSubImage2D(B.TEXTURE_2D,nt,0,0,bt,Et,K,yt),Rt.unbindTexture()};const Dc=B.createFramebuffer(),yl=B.createFramebuffer();this.copyTextureToTexture=function(A,W,nt=null,at=null,K=0,yt=null){A.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture function signature has changed."),at=arguments[0]||null,A=arguments[1],W=arguments[2],yt=arguments[3]||0,nt=null),yt===null&&(K!==0?(Zs("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),yt=K,K=0):yt=0);let bt,Et,Dt,Jt,ne,jt,be,Re,Xe;const Fe=A.isCompressedTexture?A.mipmaps[yt]:A.image;if(nt!==null)bt=nt.max.x-nt.min.x,Et=nt.max.y-nt.min.y,Dt=nt.isBox3?nt.max.z-nt.min.z:1,Jt=nt.min.x,ne=nt.min.y,jt=nt.isBox3?nt.min.z:0;else{const fn=Math.pow(2,-K);bt=Math.floor(Fe.width*fn),Et=Math.floor(Fe.height*fn),A.isDataArrayTexture?Dt=Fe.depth:A.isData3DTexture?Dt=Math.floor(Fe.depth*fn):Dt=1,Jt=0,ne=0,jt=0}at!==null?(be=at.x,Re=at.y,Xe=at.z):(be=0,Re=0,Xe=0);const me=oe.convert(W.format),Yt=oe.convert(W.type);let Ze;W.isData3DTexture?(N.setTexture3D(W,0),Ze=B.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(N.setTexture2DArray(W,0),Ze=B.TEXTURE_2D_ARRAY):(N.setTexture2D(W,0),Ze=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,W.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,W.unpackAlignment);const Se=B.getParameter(B.UNPACK_ROW_LENGTH),_n=B.getParameter(B.UNPACK_IMAGE_HEIGHT),We=B.getParameter(B.UNPACK_SKIP_PIXELS),Un=B.getParameter(B.UNPACK_SKIP_ROWS),Aa=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Fe.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Fe.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Jt),B.pixelStorei(B.UNPACK_SKIP_ROWS,ne),B.pixelStorei(B.UNPACK_SKIP_IMAGES,jt);const He=A.isDataArrayTexture||A.isData3DTexture,an=W.isDataArrayTexture||W.isData3DTexture;if(A.isDepthTexture){const fn=kt.get(A),Mn=kt.get(W),En=kt.get(fn.__renderTarget),jr=kt.get(Mn.__renderTarget);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,En.__webglFramebuffer),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,jr.__webglFramebuffer);for(let Zi=0;Zi<Dt;Zi++)He&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(A).__webglTexture,K,jt+Zi),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,kt.get(W).__webglTexture,yt,Xe+Zi)),B.blitFramebuffer(Jt,ne,bt,Et,be,Re,bt,Et,B.DEPTH_BUFFER_BIT,B.NEAREST);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||kt.has(A)){const fn=kt.get(A),Mn=kt.get(W);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,Dc),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,yl);for(let En=0;En<Dt;En++)He?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,fn.__webglTexture,K,jt+En):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,fn.__webglTexture,K),an?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Mn.__webglTexture,yt,Xe+En):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Mn.__webglTexture,yt),K!==0?B.blitFramebuffer(Jt,ne,bt,Et,be,Re,bt,Et,B.COLOR_BUFFER_BIT,B.NEAREST):an?B.copyTexSubImage3D(Ze,yt,be,Re,Xe+En,Jt,ne,bt,Et):B.copyTexSubImage2D(Ze,yt,be,Re,Jt,ne,bt,Et);Rt.bindFramebuffer(B.READ_FRAMEBUFFER,null),Rt.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else an?A.isDataTexture||A.isData3DTexture?B.texSubImage3D(Ze,yt,be,Re,Xe,bt,Et,Dt,me,Yt,Fe.data):W.isCompressedArrayTexture?B.compressedTexSubImage3D(Ze,yt,be,Re,Xe,bt,Et,Dt,me,Fe.data):B.texSubImage3D(Ze,yt,be,Re,Xe,bt,Et,Dt,me,Yt,Fe):A.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,yt,be,Re,bt,Et,me,Yt,Fe.data):A.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,yt,be,Re,Fe.width,Fe.height,me,Fe.data):B.texSubImage2D(B.TEXTURE_2D,yt,be,Re,bt,Et,me,Yt,Fe);B.pixelStorei(B.UNPACK_ROW_LENGTH,Se),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,_n),B.pixelStorei(B.UNPACK_SKIP_PIXELS,We),B.pixelStorei(B.UNPACK_SKIP_ROWS,Un),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Aa),yt===0&&W.generateMipmaps&&B.generateMipmap(Ze),Rt.unbindTexture()},this.copyTextureToTexture3D=function(A,W,nt=null,at=null,K=0){return A.isTexture!==!0&&(Zs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),nt=arguments[0]||null,at=arguments[1]||null,A=arguments[2],W=arguments[3],K=arguments[4]||0),Zs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,W,nt,at,K)},this.initRenderTarget=function(A){kt.get(A).__webglFramebuffer===void 0&&N.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?N.setTextureCube(A,0):A.isData3DTexture?N.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?N.setTexture2DArray(A,0):N.setTexture2D(A,0),Rt.unbindTexture()},this.resetState=function(){G=0,O=0,X=null,Rt.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(n){this._outputColorSpace=n;const a=this.getContext();a.drawingBufferColorspace=we._getDrawingBufferColorSpace(n),a.unpackColorSpace=we._getUnpackColorSpace()}}const Bh=1e-5,MC=.002,EC=2e3,TC=5e3,bC=()=>{const o=_a.useRef(null);return _a.useEffect(()=>{const n=o.current;if(!n)return;const a=new NT,s=new _i(75,window.innerWidth/window.innerHeight,.1,2e3);s.position.z=1e3;const u=new yC;u.setSize(window.innerWidth,window.innerHeight),n.appendChild(u.domElement);const f=[];for(let b=0;b<5e3;b++)f.push(ch.randFloatSpread(2e3),ch.randFloatSpread(2e3),ch.randFloatSpread(2e3));const d=new Ta;d.setAttribute("position",new lr(f,3));const h=new OS({size:3,color:16777215}),p=new zT(d,h);a.add(p);let _=null,v=null,g=0;const x=b=>{g=requestAnimationFrame(x),ki.getState().isSpinning&&(_=b);const w=_!==null&&b-_<=EC;let y=Bh;if(w){v??(v=b);const S=Math.min((b-v)/TC,1);y=Bh+(MC-Bh)*S}else v=null;p.rotation.y+=y,u.render(a,s)};g=requestAnimationFrame(x);const M=()=>{s.aspect=window.innerWidth/window.innerHeight,s.updateProjectionMatrix(),u.setSize(window.innerWidth,window.innerHeight)};return window.addEventListener("resize",M),()=>{cancelAnimationFrame(g),window.removeEventListener("resize",M),d.dispose(),h.dispose(),u.dispose(),n.removeChild(u.domElement)}},[]),Zt.jsx("div",{ref:o,style:{position:"fixed",top:0,left:0,width:"100%",height:"100%",zIndex:-1,background:"#000008"}})};function AC(){const o=ki(d=>d.collectPassiveIncome),n=ki(d=>d.resetGame),[a,s]=_a.useState(!1),[u,f]=_a.useState(0);return _a.useEffect(()=>{const d=o();d>=1&&(f(d),s(!0))},[o]),_a.useEffect(()=>{const d=setInterval(o,100);return()=>clearInterval(d)},[o]),Zt.jsxs(Zt.Fragment,{children:[Zt.jsx(bC,{}),Zt.jsxs("div",{className:"game-container",children:[Zt.jsx(KM,{}),Zt.jsx(QM,{}),Zt.jsx($M,{}),Zt.jsx("div",{className:"text-center mt-8",children:Zt.jsx("button",{onClick:n,className:"text-xs text-gray-400 hover:text-gray-600",children:"Reset Game"})}),a&&Zt.jsx("div",{className:"fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50",children:Zt.jsxs("div",{className:"bg-white text-gray-900 rounded-lg p-6 max-w-md",children:[Zt.jsx("h3",{className:"text-xl font-bold mb-2",children:"Welcome Back!"}),Zt.jsxs("p",{className:"mb-4",children:["While you were away, your cats generated ",Math.floor(u)," clicks for you!"]}),Zt.jsx("button",{className:"bg-pink-500 text-white px-4 py-2 rounded-lg w-full",onClick:()=>s(!1),children:"Collect"})]})})]})]})}UM.createRoot(document.getElementById("root")).render(Zt.jsx(hc.StrictMode,{children:Zt.jsx(AC,{})}));
