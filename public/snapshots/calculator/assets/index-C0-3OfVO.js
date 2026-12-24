(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))r(l);new MutationObserver(l=>{for(const c of l)if(c.type==="childList")for(const h of c.addedNodes)h.tagName==="LINK"&&h.rel==="modulepreload"&&r(h)}).observe(document,{childList:!0,subtree:!0});function i(l){const c={};return l.integrity&&(c.integrity=l.integrity),l.referrerPolicy&&(c.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?c.credentials="include":l.crossOrigin==="anonymous"?c.credentials="omit":c.credentials="same-origin",c}function r(l){if(l.ep)return;l.ep=!0;const c=i(l);fetch(l.href,c)}})();var md={exports:{}},gl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d_;function eE(){if(d_)return gl;d_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function i(r,l,c){var h=null;if(c!==void 0&&(h=""+c),l.key!==void 0&&(h=""+l.key),"key"in l){c={};for(var d in l)d!=="key"&&(c[d]=l[d])}else c=l;return l=c.ref,{$$typeof:o,type:r,key:h,ref:l!==void 0?l:null,props:c}}return gl.Fragment=e,gl.jsx=i,gl.jsxs=i,gl}var p_;function nE(){return p_||(p_=1,md.exports=eE()),md.exports}var tn=nE(),gd={exports:{}},de={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m_;function iE(){if(m_)return de;m_=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),c=Symbol.for("react.consumer"),h=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),v=Symbol.for("react.lazy"),g=Symbol.for("react.activity"),y=Symbol.for("react.view_transition"),S=Symbol.iterator;function T(w){return w===null||typeof w!="object"?null:(w=S&&w[S]||w["@@iterator"],typeof w=="function"?w:null)}var R={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},M=Object.assign,x={};function I(w,W,vt){this.props=w,this.context=W,this.refs=x,this.updater=vt||R}I.prototype.isReactComponent={},I.prototype.setState=function(w,W){if(typeof w!="object"&&typeof w!="function"&&w!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,w,W,"setState")},I.prototype.forceUpdate=function(w){this.updater.enqueueForceUpdate(this,w,"forceUpdate")};function O(){}O.prototype=I.prototype;function U(w,W,vt){this.props=w,this.context=W,this.refs=x,this.updater=vt||R}var $=U.prototype=new O;$.constructor=U,M($,I.prototype),$.isPureReactComponent=!0;var V=Array.isArray;function P(){}var H={H:null,A:null,T:null,S:null},L=Object.prototype.hasOwnProperty;function C(w,W,vt){var dt=vt.ref;return{$$typeof:o,type:w,key:W,ref:dt!==void 0?dt:null,props:vt}}function B(w,W){return C(w.type,W,w.props)}function _t(w){return typeof w=="object"&&w!==null&&w.$$typeof===o}function ft(w){var W={"=":"=0",":":"=2"};return"$"+w.replace(/[=:]/g,function(vt){return W[vt]})}var Et=/\/+/g;function ut(w,W){return typeof w=="object"&&w!==null&&w.key!=null?ft(""+w.key):W.toString(36)}function G(w){switch(w.status){case"fulfilled":return w.value;case"rejected":throw w.reason;default:switch(typeof w.status=="string"?w.then(P,P):(w.status="pending",w.then(function(W){w.status==="pending"&&(w.status="fulfilled",w.value=W)},function(W){w.status==="pending"&&(w.status="rejected",w.reason=W)})),w.status){case"fulfilled":return w.value;case"rejected":throw w.reason}}throw w}function st(w,W,vt,dt,Nt){var Zt=typeof w;(Zt==="undefined"||Zt==="boolean")&&(w=null);var Ot=!1;if(w===null)Ot=!0;else switch(Zt){case"bigint":case"string":case"number":Ot=!0;break;case"object":switch(w.$$typeof){case o:case e:Ot=!0;break;case v:return Ot=w._init,st(Ot(w._payload),W,vt,dt,Nt)}}if(Ot)return Nt=Nt(w),Ot=dt===""?"."+ut(w,0):dt,V(Nt)?(vt="",Ot!=null&&(vt=Ot.replace(Et,"$&/")+"/"),st(Nt,W,vt,"",function(oe){return oe})):Nt!=null&&(_t(Nt)&&(Nt=B(Nt,vt+(Nt.key==null||w&&w.key===Nt.key?"":(""+Nt.key).replace(Et,"$&/")+"/")+Ot)),W.push(Nt)),1;Ot=0;var wt=dt===""?".":dt+":";if(V(w))for(var Gt=0;Gt<w.length;Gt++)dt=w[Gt],Zt=wt+ut(dt,Gt),Ot+=st(dt,W,vt,Zt,Nt);else if(Gt=T(w),typeof Gt=="function")for(w=Gt.call(w),Gt=0;!(dt=w.next()).done;)dt=dt.value,Zt=wt+ut(dt,Gt++),Ot+=st(dt,W,vt,Zt,Nt);else if(Zt==="object"){if(typeof w.then=="function")return st(G(w),W,vt,dt,Nt);throw W=String(w),Error("Objects are not valid as a React child (found: "+(W==="[object Object]"?"object with keys {"+Object.keys(w).join(", ")+"}":W)+"). If you meant to render a collection of children, use an array instead.")}return Ot}function q(w,W,vt){if(w==null)return w;var dt=[],Nt=0;return st(w,dt,"","",function(Zt){return W.call(vt,Zt,Nt++)}),dt}function Mt(w){if(w._status===-1){var W=w._result,vt=W();vt.then(function(dt){(w._status===0||w._status===-1)&&(w._status=1,w._result=dt,vt.status===void 0&&(vt.status="fulfilled",vt.value=dt))},function(dt){(w._status===0||w._status===-1)&&(w._status=2,w._result=dt,vt.status===void 0&&(vt.status="rejected",vt.reason=dt))}),w._status===-1&&(w._status=0,w._result=vt)}if(w._status===1)return w._result.default;throw w._result}var bt=typeof reportError=="function"?reportError:function(w){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var W=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof w=="object"&&w!==null&&typeof w.message=="string"?String(w.message):String(w),error:w});if(!window.dispatchEvent(W))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",w);return}console.error(w)};function Ht(w){var W=H.T,vt={};vt.types=W!==null?W.types:null,H.T=vt;try{var dt=w(),Nt=H.S;Nt!==null&&Nt(vt,dt),typeof dt=="object"&&dt!==null&&typeof dt.then=="function"&&dt.then(P,bt)}catch(Zt){bt(Zt)}finally{W!==null&&vt.types!==null&&(W.types=vt.types),H.T=W}}function te(w){var W=H.T;if(W!==null){var vt=W.types;vt===null?W.types=[w]:vt.indexOf(w)===-1&&vt.push(w)}else Ht(te.bind(null,w))}var pe={map:q,forEach:function(w,W,vt){q(w,function(){W.apply(this,arguments)},vt)},count:function(w){var W=0;return q(w,function(){W++}),W},toArray:function(w){return q(w,function(W){return W})||[]},only:function(w){if(!_t(w))throw Error("React.Children.only expected to receive a single React element child.");return w}};return de.Activity=g,de.Children=pe,de.Component=I,de.Fragment=i,de.Profiler=l,de.PureComponent=U,de.StrictMode=r,de.Suspense=p,de.ViewTransition=y,de.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=H,de.__COMPILER_RUNTIME={__proto__:null,c:function(w){return H.H.useMemoCache(w)}},de.addTransitionType=te,de.cache=function(w){return function(){return w.apply(null,arguments)}},de.cacheSignal=function(){return null},de.cloneElement=function(w,W,vt){if(w==null)throw Error("The argument must be a React element, but you passed "+w+".");var dt=M({},w.props),Nt=w.key;if(W!=null)for(Zt in W.key!==void 0&&(Nt=""+W.key),W)!L.call(W,Zt)||Zt==="key"||Zt==="__self"||Zt==="__source"||Zt==="ref"&&W.ref===void 0||(dt[Zt]=W[Zt]);var Zt=arguments.length-2;if(Zt===1)dt.children=vt;else if(1<Zt){for(var Ot=Array(Zt),wt=0;wt<Zt;wt++)Ot[wt]=arguments[wt+2];dt.children=Ot}return C(w.type,Nt,dt)},de.createContext=function(w){return w={$$typeof:h,_currentValue:w,_currentValue2:w,_threadCount:0,Provider:null,Consumer:null},w.Provider=w,w.Consumer={$$typeof:c,_context:w},w},de.createElement=function(w,W,vt){var dt,Nt={},Zt=null;if(W!=null)for(dt in W.key!==void 0&&(Zt=""+W.key),W)L.call(W,dt)&&dt!=="key"&&dt!=="__self"&&dt!=="__source"&&(Nt[dt]=W[dt]);var Ot=arguments.length-2;if(Ot===1)Nt.children=vt;else if(1<Ot){for(var wt=Array(Ot),Gt=0;Gt<Ot;Gt++)wt[Gt]=arguments[Gt+2];Nt.children=wt}if(w&&w.defaultProps)for(dt in Ot=w.defaultProps,Ot)Nt[dt]===void 0&&(Nt[dt]=Ot[dt]);return C(w,Zt,Nt)},de.createRef=function(){return{current:null}},de.forwardRef=function(w){return{$$typeof:d,render:w}},de.isValidElement=_t,de.lazy=function(w){return{$$typeof:v,_payload:{_status:-1,_result:w},_init:Mt}},de.memo=function(w,W){return{$$typeof:m,type:w,compare:W===void 0?null:W}},de.startTransition=Ht,de.unstable_useCacheRefresh=function(){return H.H.useCacheRefresh()},de.use=function(w){return H.H.use(w)},de.useActionState=function(w,W,vt){return H.H.useActionState(w,W,vt)},de.useCallback=function(w,W){return H.H.useCallback(w,W)},de.useContext=function(w){return H.H.useContext(w)},de.useDebugValue=function(){},de.useDeferredValue=function(w,W){return H.H.useDeferredValue(w,W)},de.useEffect=function(w,W){return H.H.useEffect(w,W)},de.useEffectEvent=function(w){return H.H.useEffectEvent(w)},de.useId=function(){return H.H.useId()},de.useImperativeHandle=function(w,W,vt){return H.H.useImperativeHandle(w,W,vt)},de.useInsertionEffect=function(w,W){return H.H.useInsertionEffect(w,W)},de.useLayoutEffect=function(w,W){return H.H.useLayoutEffect(w,W)},de.useMemo=function(w,W){return H.H.useMemo(w,W)},de.useOptimistic=function(w,W){return H.H.useOptimistic(w,W)},de.useReducer=function(w,W,vt){return H.H.useReducer(w,W,vt)},de.useRef=function(w){return H.H.useRef(w)},de.useState=function(w){return H.H.useState(w)},de.useSyncExternalStore=function(w,W,vt){return H.H.useSyncExternalStore(w,W,vt)},de.useTransition=function(){return H.H.useTransition()},de.version="19.3.1",de}var g_;function Zp(){return g_||(g_=1,gd.exports=iE()),gd.exports}var fe=Zp(),vd={exports:{}},vl={},_d={exports:{}},yd={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var v_;function aE(){return v_||(v_=1,(function(o){function e(G,st){var q=G.length;G.push(st);t:for(;0<q;){var Mt=q-1>>>1,bt=G[Mt];if(0<l(bt,st))G[Mt]=st,G[q]=bt,q=Mt;else break t}}function i(G){return G.length===0?null:G[0]}function r(G){if(G.length===0)return null;var st=G[0],q=G.pop();if(q!==st){G[0]=q;t:for(var Mt=0,bt=G.length,Ht=bt>>>1;Mt<Ht;){var te=2*(Mt+1)-1,pe=G[te],w=te+1,W=G[w];if(0>l(pe,q))w<bt&&0>l(W,pe)?(G[Mt]=W,G[w]=q,Mt=w):(G[Mt]=pe,G[te]=q,Mt=te);else if(w<bt&&0>l(W,q))G[Mt]=W,G[w]=q,Mt=w;else break t}}return st}function l(G,st){var q=G.sortIndex-st.sortIndex;return q!==0?q:G.id-st.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var c=performance;o.unstable_now=function(){return c.now()}}else{var h=Date,d=h.now();o.unstable_now=function(){return h.now()-d}}var p=[],m=[],v=1,g=null,y=3,S=!1,T=!1,R=!1,M=!1,x=typeof setTimeout=="function"?setTimeout:null,I=typeof clearTimeout=="function"?clearTimeout:null,O=typeof setImmediate<"u"?setImmediate:null;function U(G){for(var st=i(m);st!==null;){if(st.callback===null)r(m);else if(st.startTime<=G)r(m),st.sortIndex=st.expirationTime,e(p,st);else break;st=i(m)}}function $(G){if(R=!1,U(G),!T)if(i(p)!==null)T=!0,V||(V=!0,_t());else{var st=i(m);st!==null&&ut($,st.startTime-G)}}var V=!1,P=-1,H=5,L=-1;function C(){return M?!0:!(o.unstable_now()-L<H)}function B(){if(M=!1,V){var G=o.unstable_now();L=G;var st=!0;try{t:{T=!1,R&&(R=!1,I(P),P=-1),S=!0;var q=y;try{e:{for(U(G),g=i(p);g!==null&&!(g.expirationTime>G&&C());){var Mt=g.callback;if(typeof Mt=="function"){g.callback=null,y=g.priorityLevel;var bt=Mt(g.expirationTime<=G);if(G=o.unstable_now(),typeof bt=="function"){g.callback=bt,U(G),st=!0;break e}g===i(p)&&r(p),U(G)}else r(p);g=i(p)}if(g!==null)st=!0;else{var Ht=i(m);Ht!==null&&ut($,Ht.startTime-G),st=!1}}break t}finally{g=null,y=q,S=!1}st=void 0}}finally{st?_t():V=!1}}}var _t;if(typeof O=="function")_t=function(){O(B)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,Et=ft.port2;ft.port1.onmessage=B,_t=function(){Et.postMessage(null)}}else _t=function(){x(B,0)};function ut(G,st){P=x(function(){G(o.unstable_now())},st)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(G){G.callback=null},o.unstable_forceFrameRate=function(G){0>G||125<G?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):H=0<G?Math.floor(1e3/G):5},o.unstable_getCurrentPriorityLevel=function(){return y},o.unstable_next=function(G){switch(y){case 1:case 2:case 3:var st=3;break;default:st=y}var q=y;y=st;try{return G()}finally{y=q}},o.unstable_requestPaint=function(){M=!0},o.unstable_runWithPriority=function(G,st){switch(G){case 1:case 2:case 3:case 4:case 5:break;default:G=3}var q=y;y=G;try{return st()}finally{y=q}},o.unstable_scheduleCallback=function(G,st,q){var Mt=o.unstable_now();switch(typeof q=="object"&&q!==null?(q=q.delay,q=typeof q=="number"&&0<q?Mt+q:Mt):q=Mt,G){case 1:var bt=-1;break;case 2:bt=250;break;case 5:bt=1073741823;break;case 4:bt=1e4;break;default:bt=5e3}return bt=q+bt,G={id:v++,callback:st,priorityLevel:G,startTime:q,expirationTime:bt,sortIndex:-1},q>Mt?(G.sortIndex=q,e(m,G),i(p)===null&&G===i(m)&&(R?(I(P),P=-1):R=!0,ut($,q-Mt))):(G.sortIndex=bt,e(p,G),T||S||(T=!0,V||(V=!0,_t()))),G},o.unstable_shouldYield=C,o.unstable_wrapCallback=function(G){var st=y;return function(){var q=y;y=st;try{return G.apply(this,arguments)}finally{y=q}}}})(yd)),yd}var __;function rE(){return __||(__=1,_d.exports=aE()),_d.exports}var xd={exports:{}},Bn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var y_;function sE(){if(y_)return Bn;y_=1;var o=Zp();function e(v){var g="https://react.dev/errors/"+v;if(1<arguments.length){g+="?args[]="+encodeURIComponent(arguments[1]);for(var y=2;y<arguments.length;y++)g+="&args[]="+encodeURIComponent(arguments[y])}return"Minified React error #"+v+"; visit "+g+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var r={d:{f:i,r:function(){throw Error(e(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),c=Symbol.for("react.recoverable"),h=Symbol.for("react.optimistic_key");function d(v,g,y){var S=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:S==null?null:S===h?h:""+S,children:v,containerInfo:g,implementation:y}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(v,g){if(v==="font")return"";if(typeof g=="string")return g==="use-credentials"?g:""}return Bn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=r,Bn.browser=function(v){return{$$typeof:c,_reason:v}},Bn.createPortal=function(v,g){var y=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!g||g.nodeType!==1&&g.nodeType!==9&&g.nodeType!==11)throw Error(e(299));return d(v,g,null,y)},Bn.flushSync=function(v){var g=p.T,y=r.p;try{if(p.T=null,r.p=2,v)return v()}finally{p.T=g,r.p=y,r.d.f()}},Bn.preconnect=function(v,g){typeof v=="string"&&(g?(g=g.crossOrigin,g=typeof g=="string"?g==="use-credentials"?g:"":void 0):g=null,r.d.C(v,g))},Bn.prefetchDNS=function(v){typeof v=="string"&&r.d.D(v)},Bn.preinit=function(v,g){if(typeof v=="string"&&g&&typeof g.as=="string"){var y=g.as,S=m(y,g.crossOrigin),T=typeof g.integrity=="string"?g.integrity:void 0,R=typeof g.fetchPriority=="string"?g.fetchPriority:void 0;y==="style"?r.d.S(v,typeof g.precedence=="string"?g.precedence:void 0,{crossOrigin:S,integrity:T,fetchPriority:R}):y==="script"&&r.d.X(v,{crossOrigin:S,integrity:T,fetchPriority:R,nonce:typeof g.nonce=="string"?g.nonce:void 0})}},Bn.preinitModule=function(v,g){if(typeof v=="string")if(typeof g=="object"&&g!==null){if(g.as==null||g.as==="script"){var y=m(g.as,g.crossOrigin);r.d.M(v,{crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}}else g==null&&r.d.M(v)},Bn.preload=function(v,g){if(typeof v=="string"&&typeof g=="object"&&g!==null&&typeof g.as=="string"){var y=g.as,S=m(y,g.crossOrigin);r.d.L(v,y,{crossOrigin:S,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,type:typeof g.type=="string"?g.type:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0,referrerPolicy:typeof g.referrerPolicy=="string"?g.referrerPolicy:void 0,imageSrcSet:typeof g.imageSrcSet=="string"?g.imageSrcSet:void 0,imageSizes:typeof g.imageSizes=="string"?g.imageSizes:void 0,media:typeof g.media=="string"?g.media:void 0})}},Bn.preloadModule=function(v,g){if(typeof v=="string")if(g){var y=m(g.as,g.crossOrigin);r.d.m(v,{as:typeof g.as=="string"&&g.as!=="script"?g.as:void 0,crossOrigin:y,integrity:typeof g.integrity=="string"?g.integrity:void 0,nonce:typeof g.nonce=="string"?g.nonce:void 0,fetchPriority:typeof g.fetchPriority=="string"?g.fetchPriority:void 0})}else r.d.m(v)},Bn.requestFormReset=function(v){r.d.r(v)},Bn.unstable_batchedUpdates=function(v,g){return v(g)},Bn.useFormState=function(v,g,y){return p.H.useFormState(v,g,y)},Bn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Bn.version="19.3.1",Bn}var x_;function oE(){if(x_)return xd.exports;x_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),xd.exports=sE(),xd.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var S_;function lE(){if(S_)return vl;S_=1;var o=rE(),e=Zp(),i=oE();function r(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function c(t){for(var n=t,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(t=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function h(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function d(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function p(t){if(c(t)!==t)throw Error(r(188))}function m(t){var n=t.alternate;if(!n){if(n=c(t),n===null)throw Error(r(188));return n!==t?null:t}for(var a=t,s=n;;){var u=a.return;if(u===null)break;var f=u.alternate;if(f===null){if(s=u.return,s!==null){a=s;continue}break}if(u.child===f.child){for(f=u.child;f;){if(f===a)return p(u),t;if(f===s)return p(u),n;f=f.sibling}throw Error(r(188))}if(a.return!==s.return)a=u,s=f;else{for(var _=!1,b=u.child;b;){if(b===a){_=!0,a=u,s=f;break}if(b===s){_=!0,s=u,a=f;break}b=b.sibling}if(!_){for(b=f.child;b;){if(b===a){_=!0,a=f,s=u;break}if(b===s){_=!0,s=f,a=u;break}b=b.sibling}if(!_)throw Error(r(189))}}if(a.alternate!==s)throw Error(r(190))}if(a.tag!==3)throw Error(r(188));return a.stateNode.current===a?t:n}function v(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=v(t),n!==null)return n;t=t.sibling}return null}function g(t,n,a,s,u,f){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&a(t,s,u,f)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&g(t.child,n,a,s,u,f))return!0;t=t.sibling}return!1}function y(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function S(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function T(t){var n=[null,null],a=y(t);return a===null||R(n,t,a.child,{foundSelf:!1}),n}function R(t,n,a,s){for(;a!==null;){if(a===n)s.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(s.foundSelf)return t[1]=a,!0;t[0]=a}else if((a.tag!==22||a.memoizedState===null)&&R(t,n,a.child,s))return!0;a=a.sibling}return!1}function M(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(r(559))}}var x=null,I=null;function O(t,n,a){return t===a?!0:t===n?(x=t,!0):!1}function U(t,n,a){return t===a?(I=t,!1):t===n?(I!==null&&(x=t),!0):!1}function $(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function V(t,n,a){for(var s=0,u=t;u;u=a(u))s++;u=0;for(var f=n;f;f=a(f))u++;for(;0<s-u;)t=a(t),s--;for(;0<u-s;)n=a(n),u--;for(;s--;){if(t===n||n!==null&&t===n.alternate)return t;t=a(t),n=a(n)}return null}var P=Object.assign,H=Symbol.for("react.element"),L=Symbol.for("react.transitional.element"),C=Symbol.for("react.portal"),B=Symbol.for("react.fragment"),_t=Symbol.for("react.strict_mode"),ft=Symbol.for("react.profiler"),Et=Symbol.for("react.consumer"),ut=Symbol.for("react.context"),G=Symbol.for("react.forward_ref"),st=Symbol.for("react.suspense"),q=Symbol.for("react.suspense_list"),Mt=Symbol.for("react.memo"),bt=Symbol.for("react.lazy"),Ht=Symbol.for("react.activity"),te=Symbol.for("react.legacy_hidden"),pe=Symbol.for("react.memo_cache_sentinel"),w=Symbol.for("react.view_transition"),W=Symbol.for("react.recoverable"),vt=Symbol.iterator;function dt(t){return t===null||typeof t!="object"?null:(t=vt&&t[vt]||t["@@iterator"],typeof t=="function"?t:null)}var Nt=Symbol.for("react.client.reference");function Zt(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===Nt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case B:return"Fragment";case ft:return"Profiler";case _t:return"StrictMode";case st:return"Suspense";case q:return"SuspenseList";case Ht:return"Activity";case w:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case C:return"Portal";case ut:return t.displayName||"Context";case Et:return(t._context.displayName||"Context")+".Consumer";case G:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case Mt:return n=t.displayName||null,n!==null?n:Zt(t.type)||"Memo";case bt:n=t._payload,t=t._init;try{return Zt(t(n))}catch{}}return null}var Ot=Array.isArray,wt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Gt=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,oe={pending:!1,data:null,method:null,action:null},N=[],At=-1;function J(t){return{current:t}}function ct(t){0>At||(t.current=N[At],N[At]=null,At--)}function et(t,n){At++,N[At]=t.current,t.current=n}var Ct=J(null),pt=J(null),D=J(null),E=J(null);function Z(t,n){switch(et(D,n),et(pt,t),et(Ct,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Mv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Mv(n),t=Ev(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}ct(Ct),et(Ct,t)}function it(){ct(Ct),ct(pt),ct(D)}function gt(t){var n=t.memoizedState;n!==null&&(Zs._currentValue=n.memoizedState,et(E,t)),n=Ct.current;var a=Ev(n,t.type);n!==a&&(et(pt,t),et(Ct,a))}function ht(t){pt.current===t&&(ct(Ct),ct(pt)),E.current===t&&(ct(E),Zs._currentValue=oe)}var Yt,Lt;function Pt(t){if(Yt===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Yt=n&&n[1]||"",Lt=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Yt+t+Lt}var se=!1;function yt(t,n){if(!t||se)return"";se=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var s={DetermineComponentFrameRoot:function(){try{if(n){var St=function(){throw Error()};if(Object.defineProperty(St.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(St,[])}catch(Bt){var Y=Bt}Reflect.construct(t,[],St)}else{try{St.call()}catch(Bt){Y=Bt}St=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),St=!0,new t}finally{St&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(Bt){Y=Bt}(St=t())&&typeof St.catch=="function"&&St.catch(function(){})}}catch(Bt){if(Bt&&Y&&typeof Bt.stack=="string")return[Bt.stack,Y.stack]}return[null,null]}};s.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(s.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(s.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=s.DetermineComponentFrameRoot(),_=f[0],b=f[1];if(_&&b){var z=_.split(`
`),Q=b.split(`
`);for(u=s=0;s<z.length&&!z[s].includes("DetermineComponentFrameRoot");)s++;for(;u<Q.length&&!Q[u].includes("DetermineComponentFrameRoot");)u++;if(s===z.length||u===Q.length)for(s=z.length-1,u=Q.length-1;1<=s&&0<=u&&z[s]!==Q[u];)u--;for(;1<=s&&0<=u;s--,u--)if(z[s]!==Q[u]){if(s!==1||u!==1)do if(s--,u--,0>u||z[s]!==Q[u]){var lt=`
`+z[s].replace(" at new "," at ");return t.displayName&&lt.includes("<anonymous>")&&(lt=lt.replace("<anonymous>",t.displayName)),lt}while(1<=s&&0<=u);break}}}finally{se=!1,Error.prepareStackTrace=a}return(a=t?t.displayName||t.name:"")?Pt(a):""}function Wt(t,n){switch(t.tag){case 26:case 27:case 5:return Pt(t.type);case 16:return Pt("Lazy");case 13:return t.child!==n&&n!==null?Pt("Suspense Fallback"):Pt("Suspense");case 19:return Pt("SuspenseList");case 0:case 15:return yt(t.type,!1);case 11:return yt(t.type.render,!1);case 1:return yt(t.type,!0);case 31:return Pt("Activity");case 30:return Pt("ViewTransition");default:return""}}function ae(t){try{var n="",a=null;do n+=Wt(t,a),a=t,t=t.return;while(t);return n}catch(s){return`
Error generating stack: `+s.message+`
`+s.stack}}var re=Object.prototype.hasOwnProperty,kt=o.unstable_scheduleCallback,ve=o.unstable_cancelCallback,ue=o.unstable_shouldYield,Pe=o.unstable_requestPaint,X=o.unstable_now,Vt=o.unstable_getCurrentPriorityLevel,mt=o.unstable_ImmediatePriority,Tt=o.unstable_UserBlockingPriority,It=o.unstable_NormalPriority,Ft=o.unstable_LowPriority,ce=o.unstable_IdlePriority,Ge=o.log,an=o.unstable_setDisableYieldValue,he=null,Be=null;function un(t){if(typeof Ge=="function"&&an(t),Be&&typeof Be.setStrictMode=="function")try{Be.setStrictMode(he,t)}catch{}}var Tn=Math.clz32?Math.clz32:Fa,Ar=Math.log,yi=Math.LN2;function Fa(t){return t>>>=0,t===0?32:31-(Ar(t)/yi|0)|0}var qi=256,Yi=262144,Cn=4194304;function ui(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function Hn(t,n,a){var s=t.pendingLanes;if(s===0)return 0;var u=0,f=t.suspendedLanes,_=t.pingedLanes;t=t.warmLanes;var b=s&134217727;return b!==0?(s=b&~f,s!==0?u=ui(s):(_&=b,_!==0?u=ui(_):a||(a=b&~t,a!==0&&(u=ui(a))))):(b=s&~f,b!==0?u=ui(b):_!==0?u=ui(_):a||(a=s&~t,a!==0&&(u=ui(a)))),u===0?0:n!==0&&n!==u&&(n&f)===0&&(f=u&-u,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:u}function Yn(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function ca(t,n){(n&8)!==0&&(n|=n&32);var a=t.entangledLanes;if(a!==0)for(t=t.entanglements,a&=n;0<a;){var s=31-Tn(a),u=1<<s;n|=t[s],a&=~u}return n}function fa(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ha(){var t=Cn;return Cn<<=1,(Cn&62914560)===0&&(Cn=4194304),t}function Ga(t){for(var n=[],a=0;31>a;a++)n.push(t);return n}function ee(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function be(t,n,a,s,u,f){var _=t.pendingLanes;t.pendingLanes=a,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=a,t.entangledLanes&=a,t.errorRecoveryDisabledLanes&=a,t.shellSuspendCounter=0;var b=t.entanglements,z=t.expirationTimes,Q=t.hiddenUpdates;for(a=_&~a;0<a;){var lt=31-Tn(a),St=1<<lt;b[lt]=0,z[lt]=-1;var Y=Q[lt];if(Y!==null)for(Q[lt]=null,lt=0;lt<Y.length;lt++){var at=Y[lt];at!==null&&(at.lane&=-536870913)}a&=~St}s!==0&&Ae(t,s,0),f!==0&&u===0&&t.tag!==0&&(t.suspendedLanes|=f&~(_&~n))}function Ae(t,n,a){t.pendingLanes|=n,t.suspendedLanes&=~n;var s=31-Tn(n);t.entangledLanes|=n,t.entanglements[s]=t.entanglements[s]|1073741824|a&261930}function A(t,n){var a=t.entangledLanes|=n;for(t=t.entanglements;a;){var s=31-Tn(a),u=1<<s;u&n|t[s]&n&&(t[s]|=n),a&=~u}}function k(t,n){var a=n&-n;return a=(a&42)!==0?1:rt(a),(a&(t.suspendedLanes|n))!==0?0:a}function rt(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function ot(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function K(){var t=Gt.p;return t!==0?t:(t=window.event,t===void 0?32:s_(t.type))}function Rt(t,n){var a=Gt.p;try{return Gt.p=t,n()}finally{Gt.p=a}}var Dt=Math.random().toString(36).slice(2),Ut="__reactFiber$"+Dt,zt="__reactProps$"+Dt,$t="__reactContainer$"+Dt,Qt="__reactEvents$"+Dt,ne="__reactListeners$"+Dt,Se="__reactHandles$"+Dt,De="__reactResources$"+Dt,Ye="__reactMarker$"+Dt,Ve="__reactLoad$"+Dt;function _e(t){delete t[Ut],delete t[zt],delete t[ne],delete t[Se]}function Jt(t){var n;if(n=t[Ut])return n;for(var a=t.parentNode;a;){if(n=a[$t]||a[Ut]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(t=Hv(t);t!==null;){if(a=t[Ut])return a;t=Hv(t)}return n}t=a,a=t.parentNode}return null}function Ke(t){if(t=t[Ut]||t[$t]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function Me(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(r(33))}function mn(t){var n=t[De];return n||(n=t[De]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function We(t){t[Ye]=!0}function rn(t){t[Ve]=void 0}var Ni=new Set,Fe={};function sn(t,n){cn(t,n),cn(t+"Capture",n)}function cn(t,n){for(Fe[t]=n,t=0;t<n.length;t++)Ni.add(n[t])}var vn=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),_n={},fn={};function $n(t){return re.call(fn,t)?!0:re.call(_n,t)?!1:vn.test(t)?fn[t]=!0:(_n[t]=!0,!1)}var Re=!1;function Gl(){var t=Re;return Re=!1,t}function cs(t,n,a){if($n(n))if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var s=n.toLowerCase().slice(0,5);if(s!=="data-"&&s!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,a)}}function fs(t,n,a){if(a===null)t.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,a)}}function xi(t,n,a,s){if(s===null)t.removeAttribute(a);else{switch(typeof s){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(a);return}t.setAttributeNS(n,a,s)}}function Gn(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Vl(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Wi(t,n,a){var s=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof s<"u"&&typeof s.get=="function"&&typeof s.set=="function"){var u=s.get,f=s.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return u.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(t,n,{enumerable:s.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function Ao(t){if(!t._valueTracker){var n=Vl(t)?"checked":"value";t._valueTracker=Wi(t,n,""+t[n])}}function Ro(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var a=n.getValue(),s="";return t&&(s=Vl(t)?t.checked?"true":"false":t.value),t=s,t!==a?(n.setValue(t),!0):!1}var qc=/[\n"\\]/g;function ti(t){return t.replace(qc,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Rr(t,n,a,s,u,f,_,b){t.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?t.type=_:t.removeAttribute("type"),n!=null?_==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Gn(n)):t.value!==""+Gn(n)&&(t.value=""+Gn(n)):_!=="submit"&&_!=="reset"||t.removeAttribute("value"),n!=null?_==="number"&&t.value==n?Yc(t,Gn(t.value)):Yc(t,Gn(n)):a!=null?Yc(t,Gn(a)):s!=null&&t.removeAttribute("value"),u==null&&f!=null&&(t.defaultChecked=!!f),u!=null&&(t.checked=u&&typeof u!="function"&&typeof u!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Gn(b):t.removeAttribute("name")}function fm(t,n,a,s,u,f,_,b){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(t.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){Ao(t);return}a=a!=null?""+Gn(a):"",n=n!=null?""+Gn(n):a,b||n===t.value||(t.value=n),t.defaultValue=n}s=s??u,s=typeof s!="function"&&typeof s!="symbol"&&!!s,t.checked=b?t.checked:!!s,t.defaultChecked=!!s,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(t.name=_),Ao(t)}function Yc(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function hs(t,n,a,s){if(t=t.options,n){n={};for(var u=0;u<a.length;u++)n["$"+a[u]]=!0;for(a=0;a<t.length;a++)u=n.hasOwnProperty("$"+t[a].value),t[a].selected!==u&&(t[a].selected=u),u&&s&&(t[a].defaultSelected=!0)}else{for(a=""+Gn(a),n=null,u=0;u<t.length;u++){if(t[u].value===a){t[u].selected=!0,s&&(t[u].defaultSelected=!0);return}n!==null||t[u].disabled||(n=t[u])}n!==null&&(n.selected=!0)}}function hm(t,n,a){if(n!=null&&(n=""+Gn(n),n!==t.value&&(t.value=n),a==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=a!=null?""+Gn(a):""}function dm(t,n,a,s){if(n==null){if(s!=null){if(a!=null)throw Error(r(92));if(Ot(s)){if(1<s.length)throw Error(r(93));s=s[0]}a=s}a==null&&(a=""),n=a}a=Gn(n),t.defaultValue=a,s=t.textContent,s===a&&s!==""&&s!==null&&(t.value=s),Ao(t)}function ds(t,n){if(n){var a=t.firstChild;if(a&&a===t.lastChild&&a.nodeType===3){a.nodeValue=n;return}}t.textContent=n}var Ex=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function pm(t,n,a){var s=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?s?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":s?t.setProperty(n,a):typeof a!="number"||a===0||Ex.has(n)?n==="float"?t.cssFloat=a:t[n]=(""+a).trim():t[n]=a+"px"}function mm(t,n,a){if(n!=null&&typeof n!="object")throw Error(r(62));if(t=t.style,a!=null){for(var s in a)!a.hasOwnProperty(s)||n!=null&&n.hasOwnProperty(s)||(s.indexOf("--")===0?t.setProperty(s,""):s==="float"?t.cssFloat="":t[s]="",Re=!0);for(var u in n)s=n[u],n.hasOwnProperty(u)&&a[u]!==s&&(pm(t,u,s),Re=!0)}else for(var f in n)n.hasOwnProperty(f)&&pm(t,f,n[f])}function Wc(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tx=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),bx=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Xl(t){return bx.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Zi(){}var Zc=null;function jc(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var ps=null,ms=null;function gm(t){var n=Ke(t);if(n&&(t=n.stateNode)){var a=t[zt]||null;t:switch(t=n.stateNode,n.type){case"input":if(Rr(t,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=t;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+ti(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var s=a[n];if(s!==t&&s.form===t.form){var u=s[zt]||null;if(!u)throw Error(r(90));Rr(s,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(n=0;n<a.length;n++)s=a[n],s.form===t.form&&Ro(s)}break t;case"textarea":hm(t,a.value,a.defaultValue);break t;case"select":n=a.value,n!=null&&hs(t,!!a.multiple,n,!1)}}}var Kc=!1;function vm(t,n,a){if(Kc)return t(n,a);Kc=!0;try{var s=t(n);return s}finally{if(Kc=!1,(ps!==null||ms!==null)&&(Xu(),ps&&(n=ps,t=ms,ms=ps=null,gm(n),t)))for(n=0;n<t.length;n++)gm(t[n])}}function Co(t,n){var a=t.stateNode;if(a===null)return null;var s=a[zt]||null;if(s===null)return null;a=s[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(s=!s.disabled)||(t=t.type,s=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!s;break t;default:t=!1}if(t)return null;if(a&&typeof a!="function")throw Error(r(231,n,typeof a));return a}var ha=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Qc=!1;if(ha)try{var wo={};Object.defineProperty(wo,"passive",{get:function(){Qc=!0}}),window.addEventListener("test",wo,wo),window.removeEventListener("test",wo,wo)}catch{Qc=!1}var Va=null,Jc=null,kl=null;function _m(){if(kl)return kl;var t,n=Jc,a=n.length,s,u="value"in Va?Va.value:Va.textContent,f=u.length;for(t=0;t<a&&n[t]===u[t];t++);var _=a-t;for(s=1;s<=_&&n[a-s]===u[f-s];s++);return kl=u.slice(t,1<s?1-s:void 0)}function ql(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function Yl(){return!0}function ym(){return!1}function Wn(t){function n(a,s,u,f,_){this._reactName=a,this._targetInst=u,this.type=s,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(a=t[b],this[b]=a?a(f):f[b]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Yl:ym,this.isPropagationStopped=ym,this}return P(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Yl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Yl)},persist:function(){},isPersistent:Yl}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Wl=Wn(Xa),Do=P({},Xa,{view:0,detail:0}),Ax=Wn(Do),$c,tf,Uo,Zl=P({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:nf,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Uo&&(Uo&&t.type==="mousemove"?($c=t.screenX-Uo.screenX,tf=t.screenY-Uo.screenY):tf=$c=0,Uo=t),$c)},movementY:function(t){return"movementY"in t?t.movementY:tf}}),xm=Wn(Zl),Rx=P({},Zl,{dataTransfer:0}),Cx=Wn(Rx),wx=P({},Do,{relatedTarget:0}),ef=Wn(wx),Dx=P({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),Ux=Wn(Dx),Nx=P({},Xa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Lx=Wn(Nx),Ox=P({},Xa,{data:0}),Sm=Wn(Ox),zx={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Px={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Ix={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Bx(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Ix[t])?!!n[t]:!1}function nf(){return Bx}var Fx=P({},Do,{key:function(t){if(t.key){var n=zx[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=ql(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Px[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:nf,charCode:function(t){return t.type==="keypress"?ql(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?ql(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Hx=Wn(Fx),Gx=P({},Zl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Mm=Wn(Gx),Vx=P({},Xa,{submitter:0}),Xx=Wn(Vx),kx=P({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:nf}),qx=Wn(kx),Yx=P({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),Wx=Wn(Yx),Zx=P({},Zl,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),jx=Wn(Zx),Kx=P({},Xa,{newState:0,oldState:0,source:0}),Qx=Wn(Kx),Jx=[9,13,27,32],af=ha&&"CompositionEvent"in window,No=null;ha&&"documentMode"in document&&(No=document.documentMode);var $x=ha&&"TextEvent"in window&&!No,Em=ha&&(!af||No&&8<No&&11>=No),Tm=" ",bm=!1;function Am(t,n){switch(t){case"keyup":return Jx.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Rm(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var gs=!1;function tS(t,n){switch(t){case"compositionend":return Rm(n);case"keypress":return n.which!==32?null:(bm=!0,Tm);case"textInput":return t=n.data,t===Tm&&bm?null:t;default:return null}}function eS(t,n){if(gs)return t==="compositionend"||!af&&Am(t,n)?(t=_m(),kl=Jc=Va=null,gs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Em&&n.locale!=="ko"?null:n.data;default:return null}}var nS={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Cm(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!nS[t.type]:n==="textarea"}function wm(t,n,a,s){ps?ms?ms.push(s):ms=[s]:ps=s,n=ju(n,"onChange"),0<n.length&&(a=new Wl("onChange","change",null,a,s),t.push({event:a,listeners:n}))}var Lo=null,Oo=null;function iS(t){gv(t,0)}function jl(t){var n=Me(t);if(Ro(n))return t}function Dm(t,n){if(t==="change")return n}var Um=!1;if(ha){var rf;if(ha){var sf="oninput"in document;if(!sf){var Nm=document.createElement("div");Nm.setAttribute("oninput","return;"),sf=typeof Nm.oninput=="function"}rf=sf}else rf=!1;Um=rf&&(!document.documentMode||9<document.documentMode)}function Lm(){Lo&&(Lo.detachEvent("onpropertychange",Om),Oo=Lo=null)}function Om(t){if(t.propertyName==="value"&&jl(Oo)){var n=[];wm(n,Oo,t,jc(t)),vm(iS,n)}}function aS(t,n,a){t==="focusin"?(Lm(),Lo=n,Oo=a,Lo.attachEvent("onpropertychange",Om)):t==="focusout"&&Lm()}function rS(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return jl(Oo)}function sS(t,n){if(t==="click")return jl(n)}function oS(t,n){if(t==="input"||t==="change")return jl(n)}function lS(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var ci=typeof Object.is=="function"?Object.is:lS;function zo(t,n){if(ci(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var a=Object.keys(t),s=Object.keys(n);if(a.length!==s.length)return!1;for(s=0;s<a.length;s++){var u=a[s];if(!re.call(n,u)||!ci(t[u],n[u]))return!1}return!0}function of(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function zm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pm(t,n){var a=zm(t);t=0;for(var s;a;){if(a.nodeType===3){if(s=t+a.textContent.length,t<=n&&s>=n)return{node:a,offset:n-t};t=s}t:{for(;a;){if(a.nextSibling){a=a.nextSibling;break t}a=a.parentNode}a=void 0}a=zm(a)}}function Im(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?Im(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function Bm(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=of(t.document);n instanceof t.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)t=n.contentWindow;else break;n=of(t.document)}return n}function lf(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var uS=ha&&"documentMode"in document&&11>=document.documentMode,vs=null,uf=null,Po=null,cf=!1;function Fm(t,n,a){var s=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;cf||vs==null||vs!==of(s)||(s=vs,"selectionStart"in s&&lf(s)?s={start:s.selectionStart,end:s.selectionEnd}:(s=(s.ownerDocument&&s.ownerDocument.defaultView||window).getSelection(),s={anchorNode:s.anchorNode,anchorOffset:s.anchorOffset,focusNode:s.focusNode,focusOffset:s.focusOffset}),Po&&zo(Po,s)||(Po=s,s=ju(uf,"onSelect"),0<s.length&&(n=new Wl("onSelect","select",null,n,a),t.push({event:n,listeners:s}),n.target=vs)))}function Cr(t,n){var a={};return a[t.toLowerCase()]=n.toLowerCase(),a["Webkit"+t]="webkit"+n,a["Moz"+t]="moz"+n,a}var _s={animationend:Cr("Animation","AnimationEnd"),animationiteration:Cr("Animation","AnimationIteration"),animationstart:Cr("Animation","AnimationStart"),transitionrun:Cr("Transition","TransitionRun"),transitionstart:Cr("Transition","TransitionStart"),transitioncancel:Cr("Transition","TransitionCancel"),transitionend:Cr("Transition","TransitionEnd")},ff={},Hm={};ha&&(Hm=document.createElement("div").style,"AnimationEvent"in window||(delete _s.animationend.animation,delete _s.animationiteration.animation,delete _s.animationstart.animation),"TransitionEvent"in window||delete _s.transitionend.transition);function wr(t){if(ff[t])return ff[t];if(!_s[t])return t;var n=_s[t],a;for(a in n)if(n.hasOwnProperty(a)&&a in Hm)return ff[t]=n[a];return t}var Gm=wr("animationend"),Vm=wr("animationiteration"),Xm=wr("animationstart"),cS=wr("transitionrun"),fS=wr("transitionstart"),hS=wr("transitioncancel"),km=wr("transitionend"),qm=new Map,hf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");hf.push("scrollEnd");function Li(t,n){qm.set(t,n),sn(n,[t])}var dS=0;function da(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Ii.identifierPrefix;var a=dS++;return t="_"+t+"t_"+a.toString(32)+"_",n.autoName=t}function Ym(t){if(t==null||typeof t=="string")return t;var n=null,a=Bs;if(a!==null)for(var s=0;s<a.length;s++){var u=t[a[s]];if(u!=null){if(u==="none")return"none";n=n==null?u:n+(" "+u)}}return n??t.default}function pa(t,n){return t=Ym(t),n=Ym(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Kl=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Si=[],ys=0,df=0;function Ql(){for(var t=ys,n=df=ys=0;n<t;){var a=Si[n];Si[n++]=null;var s=Si[n];Si[n++]=null;var u=Si[n];Si[n++]=null;var f=Si[n];if(Si[n++]=null,s!==null&&u!==null){var _=s.pending;_===null?u.next=u:(u.next=_.next,_.next=u),s.pending=u}f!==0&&Wm(a,u,f)}}function Jl(t,n,a,s){Si[ys++]=t,Si[ys++]=n,Si[ys++]=a,Si[ys++]=s,df|=s,t.lanes|=s,t=t.alternate,t!==null&&(t.lanes|=s)}function pf(t,n,a,s){return Jl(t,n,a,s),$l(t)}function Dr(t,n){return Jl(t,null,null,n),$l(t)}function Wm(t,n,a){t.lanes|=a;var s=t.alternate;s!==null&&(s.lanes|=a);for(var u=!1,f=t.return;f!==null;)f.childLanes|=a,s=f.alternate,s!==null&&(s.childLanes|=a),f.tag===22&&(t=f.stateNode,t===null||t._visibility&1||(u=!0)),t=f,f=f.return;return t.tag===3?(f=t.stateNode,u&&n!==null&&(u=31-Tn(a),t=f.hiddenUpdates,s=t[u],s===null?t[u]=[n]:s.push(n),n.lane=a|536870912),f):null}function $l(t){if(50<al)throw al=0,Vu=null,Error(r(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var xs={};function pS(t,n,a,s){this.tag=t,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=s,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ei(t,n,a,s){return new pS(t,n,a,s)}function mf(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ma(t,n){var a=t.alternate;return a===null?(a=ei(t.tag,n,t.key,t.mode),a.elementType=t.elementType,a.type=t.type,a.stateNode=t.stateNode,a.alternate=t,t.alternate=a):(a.pendingProps=n,a.type=t.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=t.flags&1206910976,a.childLanes=t.childLanes,a.lanes=t.lanes,a.child=t.child,a.memoizedProps=t.memoizedProps,a.memoizedState=t.memoizedState,a.updateQueue=t.updateQueue,n=t.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=t.sibling,a.index=t.index,a.ref=t.ref,a.refCleanup=t.refCleanup,a}function Zm(t,n){t.flags&=1206910978;var a=t.alternate;return a===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=a.childLanes,t.lanes=a.lanes,t.child=a.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=a.memoizedProps,t.memoizedState=a.memoizedState,t.updateQueue=a.updateQueue,t.type=a.type,n=a.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function tu(t,n,a,s,u,f){var _=0;if(s=t,typeof s=="function")mf(s)&&(_=1);else if(typeof s=="string")_=VM(t,a,Ct.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(s){case Ht:return t=ei(31,a,n,u),t.elementType=Ht,t.lanes=f,t;case B:return Ur(a.children,u,f,n);case _t:_=8,u|=24;break;case ft:return t=ei(12,a,n,u|2),t.elementType=ft,t.lanes=f,t;case st:return t=ei(13,a,n,u),t.elementType=st,t.lanes=f,t;case q:return t=ei(19,a,n,u),t.elementType=q,t.lanes=f,t;case te:case w:return t=u|32,t=ei(30,a,n,t),t.elementType=w,t.lanes=f,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof s=="object"&&s!==null)switch(s.$$typeof){case ut:_=10;break t;case Et:_=9;break t;case G:_=11;break t;case Mt:_=14;break t;case bt:_=16,s=null;break t}_=29,a=Error(r(130,t===null?"null":typeof t,"")),s=null}return n=ei(_,a,n,u),n.elementType=t,n.type=s,n.lanes=f,n}function Ur(t,n,a,s){return t=ei(7,t,s,n),t.lanes=a,t}function gf(t,n,a){return t=ei(6,t,null,n),t.lanes=a,t}function jm(t){var n=ei(18,null,null,0);return n.stateNode=t,n}function vf(t,n,a){return n=ei(4,t.children!==null?t.children:[],t.key,n),n.lanes=a,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var Km=new WeakMap;function Mi(t,n){if(typeof t=="object"&&t!==null){var a=Km.get(t);return a!==void 0?a:(n={value:t,source:n,stack:ae(n)},Km.set(t,n),n)}return{value:t,source:n,stack:ae(n)}}var Ss=[],Ms=0,eu=null,Io=0,Ei=[],Ti=0,ka=null,ji=1,Ki="";function ga(t,n){Ss[Ms++]=Io,Ss[Ms++]=eu,eu=t,Io=n}function Qm(t,n,a){Ei[Ti++]=ji,Ei[Ti++]=Ki,Ei[Ti++]=ka,ka=t;var s=ji;t=Ki;var u=32-Tn(s)-1;s&=~(1<<u),a+=1;var f=32-Tn(n)+u;if(30<f){var _=u-u%5;f=(s&(1<<_)-1).toString(32),s>>=_,u-=_,ji=1<<32-Tn(n)+u|a<<u|s,Ki=f+t}else ji=1<<f|a<<u|s,Ki=t}function nu(t){t.return!==null&&(ga(t,1),Qm(t,1,0))}function _f(t){for(;t===eu;)eu=Ss[--Ms],Ss[Ms]=null,Io=Ss[--Ms],Ss[Ms]=null;for(;t===ka;)ka=Ei[--Ti],Ei[Ti]=null,Ki=Ei[--Ti],Ei[Ti]=null,ji=Ei[--Ti],Ei[Ti]=null}function Jm(t,n){Ei[Ti++]=ji,Ei[Ti++]=Ki,Ei[Ti++]=ka,ji=n.id,Ki=n.overflow,ka=t}var wn=null,Je=null,Ee=!1,qa=null,bi=!1,yf=Error(r(519));function Ya(t){var n=Error(r(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Bo(Mi(n,t)),yf}function $m(t){var n=t.stateNode,a=t.type,s=t.memoizedProps;switch(n[Ut]=t,n[zt]=s,a){case"dialog":we("cancel",n),we("close",n);break;case"iframe":case"object":case"embed":we("load",n);break;case"video":case"audio":for(a=0;a<sl.length;a++)we(sl[a],n);break;case"source":we("error",n);break;case"img":case"image":case"link":we("error",n),we("load",n);break;case"details":we("toggle",n);break;case"input":we("invalid",n),fm(n,s.value,s.defaultValue,s.checked,s.defaultChecked,s.type,s.name,!0);break;case"select":we("invalid",n);break;case"textarea":we("invalid",n),dm(n,s.value,s.defaultValue,s.children)}a=s.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||s.suppressHydrationWarning===!0||xv(n.textContent,a)?(s.popover!=null&&(we("beforetoggle",n),we("toggle",n)),s.onScroll!=null&&we("scroll",n),s.onScrollEnd!=null&&we("scrollend",n),s.onClick!=null&&(n.onclick=Zi),n=!0):n=!1,n||Ya(t,!0)}function iu(t){for(wn=t.return;wn;)switch(wn.tag){case 5:case 31:case 13:bi=!1;return;case 27:case 3:bi=!0;return;default:wn=wn.return}}function Es(t){if(t!==wn)return!1;if(!Ee)return iu(t),Ee=!0,!1;var n=t.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=t.type,a=!(a!=="form"&&a!=="button")||jh(t.type,t.memoizedProps)),a=!a),a&&Je&&Ya(t),iu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Fv(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(317));Je=Fv(t)}else n===27?(n=Je,lr(t.type)?(t=ad,ad=null,Je=t):Je=n):Je=wn?Ri(t.stateNode.nextSibling):null;return!0}function Nr(){Je=wn=null,Ee=!1}function xf(){var t=qa;return t!==null&&(ai===null?ai=t:ai.push.apply(ai,t),qa=null),t}function Bo(t){qa===null?qa=[t]:qa.push(t)}var Sf=J(null),Lr=null,va=null;function Wa(t,n,a){et(Sf,n._currentValue),n._currentValue=a}function _a(t){t._currentValue=Sf.current,ct(Sf)}function au(t,n,a){for(;t!==null;){var s=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,s!==null&&(s.childLanes|=n)):s!==null&&(s.childLanes&n)!==n&&(s.childLanes|=n),t===a)break;t=t.return}}function Mf(t,n,a,s){var u=t.child;for(u!==null&&(u.return=t);u!==null;){var f=u.dependencies;if(f!==null){var _=u.child;f=f.firstContext;t:for(;f!==null;){var b=f;f=u;for(var z=0;z<n.length;z++)if(b.context===n[z]){f.lanes|=a,b=f.alternate,b!==null&&(b.lanes|=a),au(f.return,a,t),s||(_=null);break t}f=b.next}}else if(u.tag===18){if(_=u.return,_===null)throw Error(r(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),au(_,a,t),_=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=a,_=u.alternate,_!==null&&(_.lanes|=a),au(u.return,a,t),_=u.child,_=_!==null?_.sibling:null):_=u.child;if(_!==null)_.return=u;else for(_=u;_!==null;){if(_===t){_=null;break}if(u=_.sibling,u!==null){u.return=_.return,_=u;break}_=_.return}u=_}}function Or(t,n,a,s){t=null;for(var u=n,f=!1;u!==null;){if(!f){if((u.flags&524288)!==0)f=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var _=u.alternate;if(_===null)throw Error(r(387));if(_=_.memoizedProps,_!==null){var b=u.type;ci(u.pendingProps.value,_.value)||(t!==null?t.push(b):t=[b])}}else if(u===E.current){if(_=u.alternate,_===null)throw Error(r(387));_.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(t!==null?t.push(Zs):t=[Zs])}u=u.return}return t!==null&&Mf(n,t,a,s),n.flags|=262144,t!==null}function ru(t){for(t=t.firstContext;t!==null;){if(!ci(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function zr(t){Lr=t,va=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Ln(t){return tg(Lr,t)}function su(t,n){return Lr===null&&zr(t),tg(t,n)}function tg(t,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},va===null){if(t===null)throw Error(r(308));va=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else va=va.next=n;return a}var mS=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(a,s){t.push(s)}};this.abort=function(){n.aborted=!0,t.forEach(function(a){return a()})}},gS=o.unstable_scheduleCallback,vS=o.unstable_NormalPriority,yn={$$typeof:ut,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Ef(){return{controller:new mS,data:new Map,refCount:0}}function Fo(t){t.refCount--,t.refCount===0&&gS(vS,function(){t.controller.abort()})}function eg(t,n){if((t.pendingLanes&4194048)!==0){var a=t.transitionTypes;for(a===null&&(a=t.transitionTypes=[]),t=0;t<n.length;t++){var s=n[t];a.indexOf(s)===-1&&a.push(s)}}}var Ho=null;function _S(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Go=null,Tf=0,Pr=0,Ts=null;function yS(t,n){if(Go===null){var a=Go=[];Tf=0,Pr=Hh(),Ts={status:"pending",value:void 0,then:function(s){a.push(s)}}}return Tf++,n.then(ng,ng),n}function ng(){if(--Tf===0&&(Ho=null,Go!==null)){Ts!==null&&(Ts.status="fulfilled");var t=Go;Go=null,Pr=0,Ts=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function xS(t,n){var a=[],s={status:"pending",value:null,reason:null,then:function(u){a.push(u)}};return t.then(function(){s.status="fulfilled",s.value=n;for(var u=0;u<a.length;u++)(0,a[u])(n)},function(u){for(s.status="rejected",s.reason=u,u=0;u<a.length;u++)(0,a[u])(void 0)}),s}var ig=wt.S;wt.S=function(t,n){if(j0=X(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&yS(t,n),Ho!==null)for(var a=Vs;a!==null;)eg(a,Ho),a=a.next;if(a=t.types,a!==null){for(var s=Vs;s!==null;)eg(s,a),s=s.next;if(Pr!==0){s=Ho,s===null&&(s=Ho=[]);for(var u=0;u<a.length;u++){var f=a[u];s.indexOf(f)===-1&&s.push(f)}}}ig!==null&&ig(t,n)};var Ir=J(null);function bf(){var t=Ir.current;return t!==null?t:Qe.pooledCache}function ou(t,n){n===null?et(Ir,Ir.current):et(Ir,n.pool)}function ag(){var t=bf();return t===null?null:{parent:yn._currentValue,pool:t}}var bs=Error(r(460)),Af=Error(r(474)),lu=Error(r(542)),uu={then:function(){}};function rg(t){return t=t.status,t==="fulfilled"||t==="rejected"}function sg(t,n,a){switch(a=t[a],a===void 0?t.push(n):a!==n&&(n.then(Zi,Zi),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t===void 0&&!("reason"in n)?Error(r(600)):t;default:if(typeof n.status=="string")n.then(Zi,Zi);else{if(t=Qe,t!==null&&100<t.shellSuspendCounter)throw Error(r(482));t=n,t.status="pending",t.then(function(s){if(n.status==="pending"){var u=n;u.status="fulfilled",u.value=s}},function(s){if(n.status==="pending"){var u=n;u.status="rejected",u.reason=s}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,lg(t),t}throw Fr=n,bs}}function Br(t){try{var n=t._init;return n(t._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Fr=a,bs):a}}var Fr=null;function og(){if(Fr===null)throw Error(r(459));var t=Fr;return Fr=null,t}function lg(t){if(t===bs||t===lu)throw Error(r(483))}var As=null,Vo=0;function cu(t){var n=Vo;return Vo+=1,As===null&&(As=[]),sg(As,t,n)}function Za(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function fu(t,n){throw n.$$typeof===H?Error(r(525)):(t=Object.prototype.toString.call(n),Error(r(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function ug(t){function n(j,F){if(t){var nt=j.deletions;nt===null?(j.deletions=[F],j.flags|=16):nt.push(F)}}function a(j,F){if(!t)return null;for(;F!==null;)n(j,F),F=F.sibling;return null}function s(j){for(var F=new Map;j!==null;)j.key===null?F.set(j.index,j):F.set(j.key,j),j=j.sibling;return F}function u(j,F){return j=ma(j,F),j.index=0,j.sibling=null,j}function f(j,F,nt){return j.index=nt,t?(nt=j.alternate,nt!==null?(nt=nt.index,nt<F?(j.flags|=2,F):nt):(j.flags|=134217730,F)):(j.flags|=1048576,F)}function _(j){return t&&j.alternate===null&&(j.flags|=134217730),j}function b(j,F,nt,xt){return F===null||F.tag!==6?(F=gf(nt,j.mode,xt),F.return=j,F):(F=u(F,nt),F.return=j,F)}function z(j,F,nt,xt){var jt=nt.type;return jt===B?(j=lt(j,F,nt.props.children,xt,nt.key),Za(j,nt),j):F!==null&&(F.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===bt&&Br(jt)===F.type)?(F=u(F,nt.props),Za(F,nt),F.return=j,F):(F=tu(nt.type,nt.key,nt.props,null,j.mode,xt),Za(F,nt),F.return=j,F)}function Q(j,F,nt,xt){return F===null||F.tag!==4||F.stateNode.containerInfo!==nt.containerInfo||F.stateNode.implementation!==nt.implementation?(F=vf(nt,j.mode,xt),F.return=j,F):(F=u(F,nt.children||[]),F.return=j,F)}function lt(j,F,nt,xt,jt){return F===null||F.tag!==7?(F=Ur(nt,j.mode,xt,jt),F.return=j,F):(F=u(F,nt),F.return=j,F)}function St(j,F,nt){if(typeof F=="string"&&F!==""||typeof F=="number"||typeof F=="bigint")return F=gf(""+F,j.mode,nt),F.return=j,F;if(typeof F=="object"&&F!==null){switch(F.$$typeof){case L:return nt=tu(F.type,F.key,F.props,null,j.mode,nt),Za(nt,F),nt.return=j,nt;case C:return F=vf(F,j.mode,nt),F.return=j,F;case bt:return F=Br(F),St(j,F,nt)}if(Ot(F)||dt(F))return F=Ur(F,j.mode,nt,null),F.return=j,F;if(typeof F.then=="function")return St(j,cu(F),nt);if(F.$$typeof===ut)return St(j,su(j,F),nt);fu(j,F)}return null}function Y(j,F,nt,xt){var jt=F!==null?F.key:null;if(typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint")return jt!==null?null:b(j,F,""+nt,xt);if(typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case L:return nt.key===jt?z(j,F,nt,xt):null;case C:return nt.key===jt?Q(j,F,nt,xt):null;case bt:return nt=Br(nt),Y(j,F,nt,xt)}if(Ot(nt)||dt(nt))return jt!==null?null:lt(j,F,nt,xt,null);if(typeof nt.then=="function")return Y(j,F,cu(nt),xt);if(nt.$$typeof===ut)return Y(j,F,su(j,nt),xt);fu(j,nt)}return null}function at(j,F,nt,xt,jt){if(typeof xt=="string"&&xt!==""||typeof xt=="number"||typeof xt=="bigint")return j=j.get(nt)||null,b(F,j,""+xt,jt);if(typeof xt=="object"&&xt!==null){switch(xt.$$typeof){case L:return j=j.get(xt.key===null?nt:xt.key)||null,z(F,j,xt,jt);case C:return j=j.get(xt.key===null?nt:xt.key)||null,Q(F,j,xt,jt);case bt:return xt=Br(xt),at(j,F,nt,xt,jt)}if(Ot(xt)||dt(xt))return j=j.get(nt)||null,lt(F,j,xt,jt,null);if(typeof xt.then=="function")return at(j,F,nt,cu(xt),jt);if(xt.$$typeof===ut)return at(j,F,nt,su(F,xt),jt);fu(F,xt)}return null}function Bt(j,F,nt,xt){for(var jt=null,Ne=null,ie=F,le=F=0,Mn=null;ie!==null&&le<nt.length;le++){ie.index>le?(Mn=ie,ie=null):Mn=ie.sibling;var Oe=Y(j,ie,nt[le],xt);if(Oe===null){ie===null&&(ie=Mn);break}t&&ie&&Oe.alternate===null&&n(j,ie),F=f(Oe,F,le),Ne===null?jt=Oe:Ne.sibling=Oe,Ne=Oe,ie=Mn}if(le===nt.length)return a(j,ie),Ee&&ga(j,le),jt;if(ie===null){for(;le<nt.length;le++)ie=St(j,nt[le],xt),ie!==null&&(F=f(ie,F,le),Ne===null?jt=ie:Ne.sibling=ie,Ne=ie);return Ee&&ga(j,le),jt}for(ie=s(ie);le<nt.length;le++)Mn=at(ie,j,le,nt[le],xt),Mn!==null&&(t&&(Oe=Mn.alternate,Oe!==null&&ie.delete(Oe.key===null?le:Oe.key)),F=f(Mn,F,le),Ne===null?jt=Mn:Ne.sibling=Mn,Ne=Mn);return t&&ie.forEach(function(dr){return n(j,dr)}),Ee&&ga(j,le),jt}function Kt(j,F,nt,xt){if(nt==null)throw Error(r(151));for(var jt=null,Ne=null,ie=F,le=F=0,Mn=null,Oe=nt.next();ie!==null&&!Oe.done;le++,Oe=nt.next()){ie.index>le?(Mn=ie,ie=null):Mn=ie.sibling;var dr=Y(j,ie,Oe.value,xt);if(dr===null){ie===null&&(ie=Mn);break}t&&ie&&dr.alternate===null&&n(j,ie),F=f(dr,F,le),Ne===null?jt=dr:Ne.sibling=dr,Ne=dr,ie=Mn}if(Oe.done)return a(j,ie),Ee&&ga(j,le),jt;if(ie===null){for(;!Oe.done;le++,Oe=nt.next())Oe=St(j,Oe.value,xt),Oe!==null&&(F=f(Oe,F,le),Ne===null?jt=Oe:Ne.sibling=Oe,Ne=Oe);return Ee&&ga(j,le),jt}for(ie=s(ie);!Oe.done;le++,Oe=nt.next())Oe=at(ie,j,le,Oe.value,xt),Oe!==null&&(t&&(Mn=Oe.alternate,Mn!==null&&ie.delete(Mn.key===null?le:Mn.key)),F=f(Oe,F,le),Ne===null?jt=Oe:Ne.sibling=Oe,Ne=Oe);return t&&ie.forEach(function(tE){return n(j,tE)}),Ee&&ga(j,le),jt}function ge(j,F,nt,xt){if(typeof nt=="object"&&nt!==null&&nt.type===B&&nt.key===null&&nt.props.ref===void 0&&(nt=nt.props.children),typeof nt=="object"&&nt!==null){switch(nt.$$typeof){case L:t:{for(var jt=nt.key;F!==null;){if(F.key===jt){if(jt=nt.type,jt===B){if(F.tag===7){a(j,F.sibling),xt=u(F,nt.props.children),Za(xt,nt),xt.return=j,j=xt;break t}}else if(F.elementType===jt||typeof jt=="object"&&jt!==null&&jt.$$typeof===bt&&Br(jt)===F.type){a(j,F.sibling),xt=u(F,nt.props),Za(xt,nt),xt.return=j,j=xt;break t}a(j,F);break}else n(j,F);F=F.sibling}nt.type===B?(xt=Ur(nt.props.children,j.mode,xt,nt.key),Za(xt,nt),xt.return=j,j=xt):(xt=tu(nt.type,nt.key,nt.props,null,j.mode,xt),Za(xt,nt),xt.return=j,j=xt)}return _(j);case C:t:{for(jt=nt.key;F!==null;){if(F.key===jt)if(F.tag===4&&F.stateNode.containerInfo===nt.containerInfo&&F.stateNode.implementation===nt.implementation){a(j,F.sibling),xt=u(F,nt.children||[]),xt.return=j,j=xt;break t}else{a(j,F);break}else n(j,F);F=F.sibling}xt=vf(nt,j.mode,xt),xt.return=j,j=xt}return _(j);case bt:return nt=Br(nt),ge(j,F,nt,xt)}if(Ot(nt))return Bt(j,F,nt,xt);if(dt(nt)){if(jt=dt(nt),typeof jt!="function")throw Error(r(150));return nt=jt.call(nt),Kt(j,F,nt,xt)}if(typeof nt.then=="function")return ge(j,F,cu(nt),xt);if(nt.$$typeof===ut)return ge(j,F,su(j,nt),xt);fu(j,nt)}return typeof nt=="string"&&nt!==""||typeof nt=="number"||typeof nt=="bigint"?(nt=""+nt,F!==null&&F.tag===6?(a(j,F.sibling),xt=u(F,nt),xt.return=j,j=xt):(a(j,F),xt=gf(nt,j.mode,xt),xt.return=j,j=xt),_(j)):a(j,F)}return function(j,F,nt,xt){try{Vo=0;var jt=ge(j,F,nt,xt);return As=null,jt}catch(ie){if(ie===bs||ie===lu)throw ie;var Ne=ei(29,ie,null,j.mode);return Ne.lanes=xt,Ne.return=j,Ne}finally{}}}var Hr=ug(!0),cg=ug(!1),ja=!1;function Rf(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Cf(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function Ka(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function Qa(t,n,a){var s=t.updateQueue;if(s===null)return null;if(s=s.shared,(Ie&2)!==0){var u=s.pending;return u===null?n.next=n:(n.next=u.next,u.next=n),s.pending=n,n=$l(t),Wm(t,null,a),n}return Jl(t,s,n,a),$l(t)}function Xo(t,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,A(t,a)}}function wf(t,n){var a=t.updateQueue,s=t.alternate;if(s!==null&&(s=s.updateQueue,a===s)){var u=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?u=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?u=f=n:f=f.next=n}else u=f=n;a={baseState:s.baseState,firstBaseUpdate:u,lastBaseUpdate:f,shared:s.shared,callbacks:s.callbacks},t.updateQueue=a;return}t=a.lastBaseUpdate,t===null?a.firstBaseUpdate=n:t.next=n,a.lastBaseUpdate=n}var Df=!1;function ko(){if(Df){var t=Ts;if(t!==null)throw t}}function qo(t,n,a,s){Df=!1;var u=t.updateQueue;ja=!1;var f=u.firstBaseUpdate,_=u.lastBaseUpdate,b=u.shared.pending;if(b!==null){u.shared.pending=null;var z=b,Q=z.next;z.next=null,_===null?f=Q:_.next=Q,_=z;var lt=t.alternate;lt!==null&&(lt=lt.updateQueue,b=lt.lastBaseUpdate,b!==_&&(b===null?lt.firstBaseUpdate=Q:b.next=Q,lt.lastBaseUpdate=z))}if(f!==null){var St=u.baseState;_=0,lt=Q=z=null,b=f;do{var Y=b.lane&-536870913,at=Y!==b.lane;if(at?(Ue&Y)===Y:(s&Y)===Y){Y!==0&&Y===Pr&&(Df=!0),lt!==null&&(lt=lt.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var Bt=t,Kt=b;Y=n;var ge=a;switch(Kt.tag){case 1:if(Bt=Kt.payload,typeof Bt=="function"){St=Bt.call(ge,St,Y);break t}St=Bt;break t;case 3:Bt.flags=Bt.flags&-65537|128;case 0:if(Bt=Kt.payload,Y=typeof Bt=="function"?Bt.call(ge,St,Y):Bt,Y==null)break t;St=P({},St,Y);break t;case 2:ja=!0}}Y=b.callback,Y!==null&&(t.flags|=64,at&&(t.flags|=8192),at=u.callbacks,at===null?u.callbacks=[Y]:at.push(Y))}else at={lane:Y,tag:b.tag,payload:b.payload,callback:b.callback,next:null},lt===null?(Q=lt=at,z=St):lt=lt.next=at,_|=Y;if(b=b.next,b===null){if(b=u.shared.pending,b===null)break;at=b,b=at.next,at.next=null,u.lastBaseUpdate=at,u.shared.pending=null}}while(!0);lt===null&&(z=St),u.baseState=z,u.firstBaseUpdate=Q,u.lastBaseUpdate=lt,f===null&&(u.shared.lanes=0),ar|=_,t.lanes=_,t.memoizedState=St}}function fg(t,n){if(typeof t!="function")throw Error(r(191,t));t.call(n)}function hg(t,n){var a=t.callbacks;if(a!==null)for(t.callbacks=null,t=0;t<a.length;t++)fg(a[t],n)}var Ja=J(null),hu=J(0);function dg(t,n){t=Ea,et(hu,t),et(Ja,n),Ea=t|n.baseLanes}function Uf(){et(hu,Ea),et(Ja,Ja.current)}function Nf(){Ea=hu.current,ct(Ja),ct(hu)}var On=J(null),Vn=null;function $a(t){var n=t.alternate;et(zn,zn.current&1),et(On,t),Vn===null&&(n===null||Ja.current!==null||n.memoizedState!==null)&&(Vn=t)}function Lf(t){et(zn,zn.current),et(On,t),Vn===null&&(Vn=t)}function pg(t){t.tag===22?(et(zn,zn.current),et(On,t),Vn===null&&(Vn=t)):tr()}function tr(){et(zn,zn.current),et(On,On.current)}function fi(t){ct(On),Vn===t&&(Vn=null),ct(zn)}var zn=J(0);function Yo(t,n){et(On,On.current),et(zn,n)}function Of(t){ct(zn),ct(On),Vn===t&&(Vn=null)}function du(t){for(var n=t;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||nd(a)||id(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ya=0,me=null,Ze=null,xn=null,pu=!1,Rs=!1,Gr=!1,mu=0,Wo=0,Cs=null,SS=0;function hn(){throw Error(r(321))}function zf(t,n){if(n===null)return!1;for(var a=0;a<n.length&&a<t.length;a++)if(!ci(t[a],n[a]))return!1;return!0}function Pf(t,n,a,s,u,f){return ya=f,me=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,wt.H=t===null||t.memoizedState===null?Qg:Jg,Gr=!1,f=a(s,u),Gr=!1,Rs&&(f=gg(n,a,s,u)),mg(t),f}function mg(t){wt.H=Mu;var n=Ze!==null&&Ze.next!==null;if(ya=0,xn=Ze=me=null,pu=!1,Wo=0,Cs=null,n)throw Error(r(300));t===null||Sn||(t=t.dependencies,t!==null&&ru(t)&&(Sn=!0))}function gg(t,n,a,s){me=t;var u=0;do{if(Rs&&(Cs=null),Wo=0,Rs=!1,25<=u)throw Error(r(301));if(u+=1,xn=Ze=null,t.updateQueue!=null){var f=t.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}wt.H=wS,f=n(a,s)}while(Rs);return f}function MS(){var t=wt.H,n=t.useState()[0];return n=typeof n.then=="function"?Zo(n):n,t=t.useState()[0],(Ze!==null?Ze.memoizedState:null)!==t&&(me.flags|=1024),n}function If(){var t=mu!==0;return mu=0,t}function Bf(t,n,a){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~a}function Ff(t){if(pu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}pu=!1}ya=0,xn=Ze=me=null,Rs=!1,Wo=mu=0,Cs=null}function Zn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xn===null?me.memoizedState=xn=t:xn=xn.next=t,xn}function gn(){if(Ze===null){var t=me.alternate;t=t!==null?t.memoizedState:null}else t=Ze.next;var n=xn===null?me.memoizedState:xn.next;if(n!==null)xn=n,Ze=t;else{if(t===null)throw me.alternate===null?Error(r(467)):Error(r(310));Ze=t,t={memoizedState:Ze.memoizedState,baseState:Ze.baseState,baseQueue:Ze.baseQueue,queue:Ze.queue,next:null},xn===null?me.memoizedState=xn=t:xn=xn.next=t}return xn}function gu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(t){var n=Wo;return Wo+=1,Cs===null&&(Cs=[]),t=sg(Cs,t,n),n=me,(xn===null?n.memoizedState:xn.next)===null&&(n=n.alternate,wt.H=n===null||n.memoizedState===null?Qg:Jg),t}function vu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return Zo(t);if(t.$$typeof===W)return;if(t.$$typeof===ut)return Ln(t)}throw Error(r(438,String(t)))}function Hf(t){var n=null,a=me.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var s=me.alternate;s!==null&&(s=s.updateQueue,s!==null&&(s=s.memoCache,s!=null&&(n={data:s.data.map(function(u){return u.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=gu(),me.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(t),s=0;s<t;s++)a[s]=pe;return n.index++,a}function xa(t,n){return typeof n=="function"?n(t):n}function _u(t){var n=gn();return Gf(n,Ze,t)}function Gf(t,n,a){var s=t.queue;if(s===null)throw Error(r(311));s.lastRenderedReducer=a;var u=t.baseQueue,f=s.pending;if(f!==null){if(u!==null){var _=u.next;u.next=f.next,f.next=_}n.baseQueue=u=f,s.pending=null}if(f=t.baseState,u===null)t.memoizedState=f;else{n=u.next;var b=_=null,z=null,Q=n,lt=!1;do{var St=Q.lane&-536870913;if(St!==Q.lane?(Ue&St)===St:(ya&St)===St){var Y=Q.revertLane;if(Y===0)z!==null&&(z=z.next={lane:0,revertLane:0,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null}),St===Pr&&(lt=!0);else if((ya&Y)===Y){Q=Q.next,Y===Pr&&(lt=!0);continue}else St={lane:0,revertLane:Q.revertLane,gesture:null,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(b=z=St,_=f):z=z.next=St,me.lanes|=Y,ar|=Y;St=Q.action,Gr&&a(f,St),f=Q.hasEagerState?Q.eagerState:a(f,St)}else Y={lane:St,revertLane:Q.revertLane,gesture:Q.gesture,action:Q.action,hasEagerState:Q.hasEagerState,eagerState:Q.eagerState,next:null},z===null?(b=z=Y,_=f):z=z.next=Y,me.lanes|=St,ar|=St;Q=Q.next}while(Q!==null&&Q!==n);if(z===null?_=f:z.next=b,!ci(f,t.memoizedState)&&(Sn=!0,lt&&(a=Ts,a!==null)))throw a;t.memoizedState=f,t.baseState=_,t.baseQueue=z,s.lastRenderedState=f}return u===null&&(s.lanes=0),[t.memoizedState,s.dispatch]}function Vf(t){var n=gn(),a=n.queue;if(a===null)throw Error(r(311));a.lastRenderedReducer=t;var s=a.dispatch,u=a.pending,f=n.memoizedState;if(u!==null){a.pending=null;var _=u=u.next;do f=t(f,_.action),_=_.next;while(_!==u);ci(f,n.memoizedState)||(Sn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,s]}function vg(t,n,a){var s=me,u=gn(),f=Ee;if(f){if(a===void 0)throw Error(r(407));a=a()}else a=n();var _=!ci((Ze||u).memoizedState,a);if(_&&(u.memoizedState=a,Sn=!0),u=u.queue,qf(xg.bind(null,s,u,t),[t]),t=u.getSnapshot!==n||_||xn!==null&&(xn.memoizedState.tag&1)!==0,ws(t?9:8,{destroy:void 0},yg.bind(null,s,u,a,n),null),t){if(s.flags|=2048,Qe===null)throw Error(r(349));f||(ya&127)!==0||_g(s,n,a)}return a}function _g(t,n,a){t.flags|=16384,t={getSnapshot:n,value:a},n=me.updateQueue,n===null?(n=gu(),me.updateQueue=n,n.stores=[t]):(a=n.stores,a===null?n.stores=[t]:a.push(t))}function yg(t,n,a,s){n.value=a,n.getSnapshot=s,Sg(n)&&Mg(t)}function xg(t,n,a){return a(function(){Sg(n)&&Mg(t)})}function Sg(t){var n=t.getSnapshot;t=t.value;try{var a=n();return!ci(t,a)}catch{return!0}}function Mg(t){var n=Dr(t,2);n!==null&&ri(n,t,2)}function Xf(t){var n=Zn();if(typeof t=="function"){var a=t;if(t=a(),Gr){un(!0);try{a()}finally{un(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:t},n}function Eg(t,n,a,s){return t.baseState=a,Gf(t,Ze,typeof s=="function"?s:xa)}function ES(t,n,a,s,u){if(Su(t))throw Error(r(485));if(t=n.action,t!==null){var f={payload:u,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};wt.T!==null?a(!0):f.isTransition=!1,s(f),a=n.pending,a===null?(f.next=n.pending=f,Tg(n,f)):(f.next=a.next,n.pending=a.next=f)}}function Tg(t,n){var a=n.action,s=n.payload,u=t.state;if(n.isTransition){var f=wt.T,_={};_.types=f!==null?f.types:null,wt.T=_;try{var b=a(u,s),z=wt.S;z!==null&&z(_,b),bg(t,n,b)}catch(Q){kf(t,n,Q)}finally{f!==null&&_.types!==null&&(f.types=_.types),wt.T=f}}else try{f=a(u,s),bg(t,n,f)}catch(Q){kf(t,n,Q)}}function bg(t,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(s){Ag(t,n,s)},function(s){return kf(t,n,s)}):Ag(t,n,a)}function Ag(t,n,a){n.status="fulfilled",n.value=a,Rg(n),t.state=a,n=t.pending,n!==null&&(a=n.next,a===n?t.pending=null:(a=a.next,n.next=a,Tg(t,a)))}function kf(t,n,a){var s=t.pending;if(t.pending=null,s!==null){s=s.next;do n.status="rejected",n.reason=a,Rg(n),n=n.next;while(n!==s)}t.action=null}function Rg(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function Cg(t,n){return n}function wg(t,n){if(Ee){var a=Qe.formState;if(a!==null){t:{var s=me;if(Ee){if(Je){e:{for(var u=Je,f=bi;u.nodeType!==8;){if(!f){u=null;break e}if(u=Ri(u.nextSibling),u===null){u=null;break e}}f=u.data,u=f==="F!"||f==="F"?u:null}if(u){Je=Ri(u.nextSibling),s=u.data==="F!";break t}}Ya(s)}s=!1}s&&(n=a[0])}}return a=Zn(),a.memoizedState=a.baseState=n,s={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Cg,lastRenderedState:n},a.queue=s,a=Zg.bind(null,me,s),s.dispatch=a,s=Xf(!1),f=Kf.bind(null,me,!1,s.queue),s=Zn(),u={state:n,dispatch:null,action:t,pending:null},s.queue=u,a=ES.bind(null,me,u,f,a),u.dispatch=a,s.memoizedState=t,[n,a,!1]}function Dg(t){var n=gn();return Ug(n,Ze,t)}function Ug(t,n,a){if(n=Gf(t,n,Cg)[0],t=_u(xa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var s=Zo(n)}catch(_){throw _===bs?lu:_}else s=n;n=gn();var u=n.queue,f=u.dispatch;return a!==n.memoizedState&&(me.flags|=2048,ws(9,{destroy:void 0},TS.bind(null,u,a),null)),[s,f,t]}function TS(t,n){t.action=n}function Ng(t){var n=gn(),a=Ze;if(a!==null)return Ug(n,a,t);gn(),n=n.memoizedState,a=gn();var s=a.queue.dispatch;return a.memoizedState=t,[n,s,!1]}function ws(t,n,a,s){return t={tag:t,create:a,deps:s,inst:n,next:null},n=me.updateQueue,n===null&&(n=gu(),me.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=t.next=t:(s=a.next,a.next=t,t.next=s,n.lastEffect=t),t}function Lg(){return gn().memoizedState}function yu(t,n,a,s){var u=Zn();me.flags|=t,u.memoizedState=ws(1|n,{destroy:void 0},a,s===void 0?null:s)}function xu(t,n,a,s){var u=gn();s=s===void 0?null:s;var f=u.memoizedState.inst;Ze!==null&&s!==null&&zf(s,Ze.memoizedState.deps)?u.memoizedState=ws(n,f,a,s):(me.flags|=t,u.memoizedState=ws(1|n,f,a,s))}function Og(t,n){yu(8390656,8,t,n)}function qf(t,n){xu(2048,8,t,n)}function bS(t){me.flags|=4;var n=me.updateQueue;if(n===null)n=gu(),me.updateQueue=n,n.events=[t];else{var a=n.events;a===null?n.events=[t]:a.push(t)}}function zg(t){var n=gn().memoizedState;return bS({ref:n,nextImpl:t}),function(){if((Ie&2)!==0)throw Error(r(440));return n.impl.apply(void 0,arguments)}}function Pg(t,n){return xu(4,2,t,n)}function Ig(t,n){return xu(4,4,t,n)}function Bg(t,n){if(typeof n=="function"){t=t();var a=n(t);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function Fg(t,n,a){a=a!=null?a.concat([t]):null,xu(4,4,Bg.bind(null,n,t),a)}function Yf(){}function Hg(t,n){var a=gn();n=n===void 0?null:n;var s=a.memoizedState;return n!==null&&zf(n,s[1])?s[0]:(a.memoizedState=[t,n],t)}function Gg(t,n){var a=gn();n=n===void 0?null:n;var s=a.memoizedState;if(n!==null&&zf(n,s[1]))return s[0];if(s=t(),Gr){un(!0);try{t()}finally{un(!1)}}return a.memoizedState=[s,n],s}function Wf(t,n,a){return a===void 0||(ya&1073741824)!==0&&(Ue&261930)===0?t.memoizedState=n:(t.memoizedState=a,t=Q0(),me.lanes|=t,ar|=t,a)}function Vg(t,n,a,s){return ci(a,n)?a:Ja.current!==null?(t=Wf(t,a,s),ci(t,n)||(Sn=!0),t):(ya&106)===0||(ya&1073741824)!==0&&(Ue&261930)===0?(Sn=!0,t.memoizedState=a):(t=Q0(),me.lanes|=t,ar|=t,n)}function Xg(t,n,a,s,u){var f=Gt.p;Gt.p=f!==0&&8>f?f:8;var _=wt.T,b={};b.types=_!==null?_.types:null,wt.T=b,Kf(t,!1,n,a);try{var z=u(),Q=wt.S;if(Q!==null&&Q(b,z),z!==null&&typeof z=="object"&&typeof z.then=="function"){var lt=xS(z,s);jo(t,n,lt,mi(t))}else jo(t,n,s,mi(t))}catch(St){jo(t,n,{then:function(){},status:"rejected",reason:St},mi())}finally{Gt.p=f,_!==null&&b.types!==null&&(_.types=b.types),wt.T=_}}function AS(){}function Zf(t,n,a,s){if(t.tag!==5)throw Error(r(476));var u=kg(t).queue;Xg(t,u,n,oe,a===null?AS:function(){return qg(t),a(s)})}function kg(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:oe,baseState:oe,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:oe},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:xa,lastRenderedState:a},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function qg(t){var n=kg(t);n.next===null&&(n=t.alternate.memoizedState),jo(t,n.next.queue,{},mi())}function jf(){return Ln(Zs)}function Yg(){return gn().memoizedState}function Wg(){return gn().memoizedState}function RS(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var a=mi();t=Ka(a);var s=Qa(n,t,a);s!==null&&(ri(s,n,a),Xo(s,n,a)),n={cache:Ef()},t.payload=n;return}n=n.return}}function CS(t,n,a){var s=mi();a={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},Su(t)?jg(n,a):(a=pf(t,n,a,s),a!==null&&(ri(a,t,s),Kg(a,n,s)))}function Zg(t,n,a){var s=mi();jo(t,n,a,s)}function jo(t,n,a,s){var u={lane:s,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(Su(t))jg(n,u);else{var f=t.alternate;if(t.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,b=f(_,a);if(u.hasEagerState=!0,u.eagerState=b,ci(b,_))return Jl(t,n,u,0),Qe===null&&Ql(),!1}catch{}finally{}if(a=pf(t,n,u,s),a!==null)return ri(a,t,s),Kg(a,n,s),!0}return!1}function Kf(t,n,a,s){if(s={lane:2,revertLane:Hh(),gesture:null,action:s,hasEagerState:!1,eagerState:null,next:null},Su(t)){if(n)throw Error(r(479))}else n=pf(t,a,s,2),n!==null&&ri(n,t,2)}function Su(t){var n=t.alternate;return t===me||n!==null&&n===me}function jg(t,n){Rs=pu=!0;var a=t.pending;a===null?n.next=n:(n.next=a.next,a.next=n),t.pending=n}function Kg(t,n,a){if((a&4194048)!==0){var s=n.lanes;s&=t.pendingLanes,a|=s,n.lanes=a,A(t,a)}}var Mu={readContext:Ln,use:vu,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useLayoutEffect:hn,useInsertionEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useSyncExternalStore:hn,useId:hn,useHostTransitionStatus:hn,useFormState:hn,useActionState:hn,useOptimistic:hn,useMemoCache:hn,useCacheRefresh:hn,useEffectEvent:hn},Qg={readContext:Ln,use:vu,useCallback:function(t,n){return Zn().memoizedState=[t,n===void 0?null:n],t},useContext:Ln,useEffect:Og,useImperativeHandle:function(t,n,a){a=a!=null?a.concat([t]):null,yu(4194308,4,Bg.bind(null,n,t),a)},useLayoutEffect:function(t,n){return yu(4194308,4,t,n)},useInsertionEffect:function(t,n){yu(4,2,t,n)},useMemo:function(t,n){var a=Zn();n=n===void 0?null:n;var s=t();if(Gr){un(!0);try{t()}finally{un(!1)}}return a.memoizedState=[s,n],s},useReducer:function(t,n,a){var s=Zn();if(a!==void 0){var u=a(n);if(Gr){un(!0);try{a(n)}finally{un(!1)}}}else u=n;return s.memoizedState=s.baseState=u,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:u},s.queue=t,t=t.dispatch=CS.bind(null,me,t),[s.memoizedState,t]},useRef:function(t){var n=Zn();return t={current:t},n.memoizedState=t},useState:function(t){t=Xf(t);var n=t.queue,a=Zg.bind(null,me,n);return n.dispatch=a,[t.memoizedState,a]},useDebugValue:Yf,useDeferredValue:function(t,n){var a=Zn();return Wf(a,t,n)},useTransition:function(){var t=Xf(!1);return t=Xg.bind(null,me,t.queue,!0,!1),Zn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,a){var s=me,u=Zn();if(Ee){if(a===void 0)throw Error(r(407));a=a()}else{if(a=n(),Qe===null)throw Error(r(349));(Ue&127)!==0||_g(s,n,a)}u.memoizedState=a;var f={value:a,getSnapshot:n};return u.queue=f,Og(xg.bind(null,s,f,t),[t]),s.flags|=2048,ws(9,{destroy:void 0},yg.bind(null,s,f,a,n),null),a},useId:function(){var t=Zn(),n=Qe.identifierPrefix;if(Ee){var a=Ki,s=ji;a=(s&~(1<<32-Tn(s)-1)).toString(32)+a,n="_"+n+"R_"+a,a=mu++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=SS++,n="_"+n+"r_"+a.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:jf,useFormState:wg,useActionState:wg,useOptimistic:function(t){var n=Zn();n.memoizedState=n.baseState=t;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Kf.bind(null,me,!0,a),a.dispatch=n,[t,n]},useMemoCache:Hf,useCacheRefresh:function(){return Zn().memoizedState=RS.bind(null,me)},useEffectEvent:function(t){var n=Zn(),a={impl:t};return n.memoizedState=a,function(){if((Ie&2)!==0)throw Error(r(440));return a.impl.apply(void 0,arguments)}}},Jg={readContext:Ln,use:vu,useCallback:Hg,useContext:Ln,useEffect:qf,useImperativeHandle:Fg,useInsertionEffect:Pg,useLayoutEffect:Ig,useMemo:Gg,useReducer:_u,useRef:Lg,useState:function(){return _u(xa)},useDebugValue:Yf,useDeferredValue:function(t,n){var a=gn();return Vg(a,Ze.memoizedState,t,n)},useTransition:function(){var t=_u(xa)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:jf,useFormState:Dg,useActionState:Dg,useOptimistic:function(t,n){var a=gn();return Eg(a,Ze,t,n)},useMemoCache:Hf,useCacheRefresh:Wg,useEffectEvent:zg},wS={readContext:Ln,use:vu,useCallback:Hg,useContext:Ln,useEffect:qf,useImperativeHandle:Fg,useInsertionEffect:Pg,useLayoutEffect:Ig,useMemo:Gg,useReducer:Vf,useRef:Lg,useState:function(){return Vf(xa)},useDebugValue:Yf,useDeferredValue:function(t,n){var a=gn();return Ze===null?Wf(a,t,n):Vg(a,Ze.memoizedState,t,n)},useTransition:function(){var t=Vf(xa)[0],n=gn().memoizedState;return[typeof t=="boolean"?t:Zo(t),n]},useSyncExternalStore:vg,useId:Yg,useHostTransitionStatus:jf,useFormState:Ng,useActionState:Ng,useOptimistic:function(t,n){var a=gn();return Ze!==null?Eg(a,Ze,t,n):(a.baseState=t,[t,a.queue.dispatch])},useMemoCache:Hf,useCacheRefresh:Wg,useEffectEvent:zg};function Qf(t,n,a,s){n=t.memoizedState,a=a(s,n),a=a==null?n:P({},n,a),t.memoizedState=a,t.lanes===0&&(t.updateQueue.baseState=a)}var Jf={enqueueSetState:function(t,n,a){t=t._reactInternals;var s=mi(),u=Ka(s);u.payload=n,a!=null&&(u.callback=a),n=Qa(t,u,s),n!==null&&(ri(n,t,s),Xo(n,t,s))},enqueueReplaceState:function(t,n,a){t=t._reactInternals;var s=mi(),u=Ka(s);u.tag=1,u.payload=n,a!=null&&(u.callback=a),n=Qa(t,u,s),n!==null&&(ri(n,t,s),Xo(n,t,s))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var a=mi(),s=Ka(a);s.tag=2,n!=null&&(s.callback=n),n=Qa(t,s,a),n!==null&&(ri(n,t,a),Xo(n,t,a))}};function $g(t,n,a,s,u,f,_){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(s,f,_):n.prototype&&n.prototype.isPureReactComponent?!zo(a,s)||!zo(u,f):!0}function t0(t,n,a,s){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,s),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,s),n.state!==t&&Jf.enqueueReplaceState(n,n.state,null)}function Vr(t,n){var a=n;if("ref"in n){a={};for(var s in n)s!=="ref"&&(a[s]=n[s])}if(t=t.defaultProps){a===n&&(a=P({},a));for(var u in t)a[u]===void 0&&(a[u]=t[u])}return a}function e0(t){Kl(t)}function n0(t){console.error(t)}function i0(t){Kl(t)}function Eu(t,n){try{var a=t.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(s){setTimeout(function(){throw s})}}function a0(t,n,a){try{var s=t.onCaughtError;s(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function $f(t,n,a){return a=Ka(a),a.tag=3,a.payload={element:null},a.callback=function(){Eu(t,n)},a}function r0(t){return t=Ka(t),t.tag=3,t}function s0(t,n,a,s){var u=a.type.getDerivedStateFromError;if(typeof u=="function"){var f=s.value;t.payload=function(){return u(f)},t.callback=function(){a0(n,a,s)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(t.callback=function(){a0(n,a,s),typeof u!="function"&&(rr===null?rr=new Set([this]):rr.add(this));var b=s.stack;this.componentDidCatch(s.value,{componentStack:b!==null?b:""})})}function DS(t,n,a,s,u){if(a.flags|=32768,s!==null&&typeof s=="object"&&typeof s.then=="function"){if(n=a.alternate,n!==null&&Or(n,a,u,!0),a=On.current,a!==null){switch(a.tag){case 31:case 13:case 19:return Vn===null?ku():a.alternate===null&&dn===0&&(dn=3),a.flags&=-257,a.flags|=65536,a.lanes=u,s===uu?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([s]):n.add(s),Ih(t,s,u)),!1;case 22:return a.flags|=65536,s===uu?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([s])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([s]):a.add(s)),Ih(t,s,u)),!1}throw Error(r(435,a.tag))}return Ih(t,s,u),ku(),!1}if(Ee)return n=On.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=u,s!==yf&&(t=Error(r(422),{cause:s}),Bo(Mi(t,a)))):(s!==yf&&(n=Error(r(423),{cause:s}),Bo(Mi(n,a))),t=t.current.alternate,t.flags|=65536,u&=-u,t.lanes|=u,s=Mi(s,a),u=$f(t.stateNode,s,u),wf(t,u),dn!==4&&(dn=2)),!1;var f=Error(r(520),{cause:s});if(f=Mi(f,a),il===null?il=[f]:il.push(f),dn!==4&&(dn=2),n===null)return!0;s=Mi(s,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,t=u&-u,a.lanes|=t,t=$f(a.stateNode,s,t),wf(a,t),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(rr===null||!rr.has(f))))return a.flags|=65536,u&=-u,a.lanes|=u,u=r0(u),s0(u,t,a,s),wf(a,u),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var th=Error(r(461)),Sn=!1;function bn(t,n,a,s){n.child=t===null?cg(n,null,a,s):Hr(n,t.child,a,s)}function o0(t,n,a,s,u){a=a.render;var f=n.ref;if("ref"in s){var _={};for(var b in s)b!=="ref"&&(_[b]=s[b])}else _=s;return zr(n),s=Pf(t,n,a,_,f,u),b=If(),t!==null&&!Sn?(Bf(t,n,u),Sa(t,n,u)):(Ee&&b&&nu(n),n.flags|=1,bn(t,n,s,u),n.child)}function l0(t,n,a,s,u){if(t===null){var f=a.type;return typeof f=="function"&&!mf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,u0(t,n,f,s,u)):(t=tu(a.type,null,s,n,n.mode,u),t.ref=n.ref,t.return=n,n.child=t)}if(f=t.child,!lh(t,u)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:zo,a(_,s)&&t.ref===n.ref)return Sa(t,n,u)}return n.flags|=1,t=ma(f,s),t.ref=n.ref,t.return=n,n.child=t}function u0(t,n,a,s,u){if(t!==null){var f=t.memoizedProps;if(zo(f,s)&&t.ref===n.ref)if(Sn=!1,n.pendingProps=s=f,lh(t,u))(t.flags&131072)!==0&&(Sn=!0);else return n.lanes=t.lanes,Sa(t,n,u)}return eh(t,n,a,s,u)}function c0(t,n,a,s){var u=s.children,f=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),s.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,t!==null){for(s=n.child=t.child,u=0;s!==null;)u=u|s.lanes|s.childLanes,s=s.sibling;s=u&~f}else s=0,n.child=null;return f0(t,n,f,a,s)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&ou(n,f!==null?f.cachePool:null),f!==null?dg(n,f):Uf(),pg(n);else return s=n.lanes=536870912,f0(t,n,f!==null?f.baseLanes|a:a,a,s)}else f!==null?(ou(n,f.cachePool),dg(n,f),tr(),n.memoizedState=null):(t!==null&&ou(n,null),Uf(),tr());return bn(t,n,u,a),n.child}function Ko(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function f0(t,n,a,s,u){var f=bf();return f=f===null?null:{parent:yn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},t!==null&&ou(n,null),Uf(),pg(n),t!==null&&Or(t,n,s,!0),n.childLanes=u,null}function Tu(t,n){return n=bu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function h0(t,n,a){return Hr(n,t.child,null,a),t=Tu(n,n.pendingProps),t.flags|=2,fi(n),n.memoizedState=null,t}function US(t,n,a){var s=n.pendingProps,u=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(Ee){if(s.mode==="hidden")return t=Tu(n,s),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},Ko(null,t);if(Lf(n),(t=Je)?(t=Bv(t,bi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ka!==null?{id:ji,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=jm(t),a.return=n,n.child=a,wn=n,Je=null)):t=null,t===null)throw Ya(n);return n.lanes=536870912,null}return Tu(n,s)}var f=t.memoizedState;if(f!==null){var _=f.dehydrated;if(Lf(n),u)if(n.flags&256)n.flags&=-257,n=h0(t,n,a);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(r(558));else if(Sn||Or(t,n,a,!1),u=(a&t.childLanes)!==0,Sn||u){if(Ja.current===null){if(s=Qe,s!==null&&(_=k(s,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Dr(t,_),ri(s,t,_),th;ku()}n=h0(t,n,a)}else t=f.treeContext,Je=Ri(_.nextSibling),wn=n,Ee=!0,qa=null,bi=!1,t!==null&&Jm(n,t),n=Tu(n,s),n.flags|=134221824;return n}return t=ma(t.child,{mode:s.mode,children:s.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Ds(t,n){var a=n.ref;if(a===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(r(284));(t===null||t.ref!==a)&&(n.flags|=4194816)}}function eh(t,n,a,s,u){return zr(n),a=Pf(t,n,a,s,void 0,u),s=If(),t!==null&&!Sn?(Bf(t,n,u),Sa(t,n,u)):(Ee&&s&&nu(n),n.flags|=1,bn(t,n,a,u),n.child)}function d0(t,n,a,s,u,f){return zr(n),n.updateQueue=null,a=gg(n,s,a,u),mg(t),s=If(),t!==null&&!Sn?(Bf(t,n,f),Sa(t,n,f)):(Ee&&s&&nu(n),n.flags|=1,bn(t,n,a,f),n.child)}function p0(t,n,a,s,u){if(zr(n),n.stateNode===null){var f=xs,_=a.contextType;typeof _=="object"&&_!==null&&(f=Ln(_)),f=new a(s,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Jf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=s,f.state=n.memoizedState,f.refs={},Rf(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Ln(_):xs,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Qf(n,a,_,s),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Jf.enqueueReplaceState(f,f.state,null),qo(n,s,f,u),ko(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!0}else if(t===null){f=n.stateNode;var b=n.memoizedProps,z=Vr(a,b);f.props=z;var Q=f.context,lt=a.contextType;_=xs,typeof lt=="object"&&lt!==null&&(_=Ln(lt));var St=a.getDerivedStateFromProps;lt=typeof St=="function"||typeof f.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,lt||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(b||Q!==_)&&t0(n,f,s,_),ja=!1;var Y=n.memoizedState;f.state=Y,qo(n,s,f,u),ko(),Q=n.memoizedState,b||Y!==Q||ja?(typeof St=="function"&&(Qf(n,a,St,s),Q=n.memoizedState),(z=ja||$g(n,a,z,s,Y,Q,_))?(lt||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=s,n.memoizedState=Q),f.props=s,f.state=Q,f.context=_,s=z):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),s=!1)}else{f=n.stateNode,Cf(t,n),_=n.memoizedProps,lt=Vr(a,_),f.props=lt,St=n.pendingProps,Y=f.context,Q=a.contextType,z=xs,typeof Q=="object"&&Q!==null&&(z=Ln(Q)),b=a.getDerivedStateFromProps,(Q=typeof b=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==St||Y!==z)&&t0(n,f,s,z),ja=!1,Y=n.memoizedState,f.state=Y,qo(n,s,f,u),ko();var at=n.memoizedState;_!==St||Y!==at||ja||t!==null&&t.dependencies!==null&&ru(t.dependencies)?(typeof b=="function"&&(Qf(n,a,b,s),at=n.memoizedState),(lt=ja||$g(n,a,lt,s,Y,at,z)||t!==null&&t.dependencies!==null&&ru(t.dependencies))?(Q||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(s,at,z),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(s,at,z)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),n.memoizedProps=s,n.memoizedState=at),f.props=s,f.state=at,f.context=z,s=lt):(typeof f.componentDidUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===t.memoizedProps&&Y===t.memoizedState||(n.flags|=1024),s=!1)}return f=s,Ds(t,n),s=(n.flags&128)!==0,f||s?(f=n.stateNode,a=s&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,t!==null&&s?(n.child=Hr(n,t.child,null,u),n.child=Hr(n,null,a,u)):bn(t,n,a,u),n.memoizedState=f.state,t=n.child):t=Sa(t,n,u),t}function m0(t,n,a,s){return Nr(),n.flags|=256,bn(t,n,a,s),n.child}var nh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function ih(t){return{baseLanes:t,cachePool:ag()}}function ah(t,n,a){return t=t!==null?t.childLanes&~a:0,n&&(t|=pi),t}function g0(t,n,a){var s=n.pendingProps,u=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=t!==null&&t.memoizedState===null?!1:(zn.current&2)!==0),_&&(u=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,t===null){if(Ee){if(u?$a(n):tr(),(t=Je)?(t=Bv(t,bi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:ka!==null?{id:ji,overflow:Ki}:null,retryLane:536870912,hydrationErrors:null},a=jm(t),a.return=n,n.child=a,wn=n,Je=null)):t=null,t===null)throw Ya(n);return id(t)?n.lanes=32:n.lanes=536870912,null}return f=s.children,s=s.fallback,u?(tr(),u=n.mode,f=bu({mode:"hidden",children:f},u),s=Ur(s,u,a,null),f.return=n,s.return=n,f.sibling=s,n.child=f,s=n.child,s.memoizedState=ih(a),s.childLanes=ah(t,_,a),n.memoizedState=nh,Ko(null,s)):($a(n),rh(n,f))}var b=t.memoizedState;if(b!==null){var z=b.dehydrated;if(z!==null)return NS(t,n,f,_,s,z,b,a)}return u?(tr(),u=s.fallback,f=n.mode,b=t.child,z=b.sibling,s=ma(b,{mode:"hidden",children:s.children}),s.subtreeFlags=b.subtreeFlags&1206910976,z!==null?u=ma(z,u):(u=Ur(u,f,a,null),u.flags|=2),u.return=n,s.return=n,s.sibling=u,n.child=s,Ko(null,s),s=n.child,u=t.child.memoizedState,u===null?u=ih(a):(f=u.cachePool,f!==null?(b=yn._currentValue,f=f.parent!==b?{parent:b,pool:b}:f):f=ag(),u={baseLanes:u.baseLanes|a,cachePool:f}),s.memoizedState=u,s.childLanes=ah(t,_,a),n.memoizedState=nh,Ko(t.child,s)):($a(n),a=t.child,t=a.sibling,a=ma(a,{mode:"visible",children:s.children}),a.return=n,a.sibling=null,t!==null&&(_=n.deletions,_===null?(n.deletions=[t],n.flags|=16):_.push(t)),n.child=a,n.memoizedState=null,a)}function rh(t,n){return n=bu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function bu(t,n){return t=ei(22,t,null,n),t.lanes=0,t}function Au(t,n,a){return Hr(n,t.child,null,a),t=rh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function NS(t,n,a,s,u,f,_,b){if(a)return n.flags&256?($a(n),n.flags&=-257,Au(t,n,b)):n.memoizedState!==null?(tr(),n.child=t.child,n.flags|=128,null):(tr(),f=u.fallback,_=n.mode,u=bu({mode:"visible",children:u.children},_),f=Ur(f,_,b,null),f.flags|=2,u.return=n,f.return=n,u.sibling=f,n.child=u,Hr(n,t.child,null,b),u=n.child,u.memoizedState=ih(b),u.childLanes=ah(t,s,b),n.memoizedState=nh,Ko(null,u));if($a(n),id(f)){if(s=f.nextSibling&&f.nextSibling.dataset,s)var z=s.dgst;return s=z,s!==""&&(u=Error(r(419)),u.stack="",u.digest=s,Bo({value:u,source:null,stack:null})),Au(t,n,b)}if(Sn||Or(t,n,b,!1),s=(b&t.childLanes)!==0,Sn||s){if(Ja.current!==null)return Au(t,n,b);if(s=Qe,s!==null&&(u=k(s,b),u!==0&&u!==_.retryLane))throw _.retryLane=u,Dr(t,u),ri(s,t,u),th;return nd(f)||ku(),Au(t,n,b)}return nd(f)?(n.flags|=192,n.child=t.child,null):(t=_.treeContext,Je=Ri(f.nextSibling),wn=n,Ee=!0,qa=null,bi=!1,t!==null&&Jm(n,t),n=rh(n,u.children),n.flags|=134221824,n)}function v0(t,n,a){t.lanes|=n;var s=t.alternate;s!==null&&(s.lanes|=n),au(t.return,n,a)}function _0(t){for(var n=null;t!==null;){var a=t.alternate;a!==null&&du(a)===null&&(n=t),t=t.sibling}return n}function Ru(t,n,a,s,u,f){var _=t.memoizedState;_===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:s,tail:a,tailMode:u,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=s,_.tail=a,_.tailMode=u,_.treeForkCount=f)}function sh(t){var n=t.child;for(t.child=null;n!==null;){var a=n.sibling;n.sibling=t.child,t.child=n,n=a}}function oh(t,n,a){var s=n.pendingProps,u=s.revealOrder,f=s.tail;s=s.children;var _=zn.current;if(n.flags&128)return Yo(n,_),null;var b=(_&2)!==0;if(b?(_=_&1|2,n.flags|=128):_&=1,Yo(n,_),u==="backwards"&&t!==null?(sh(t),bn(t,n,s,a),sh(t)):bn(t,n,s,a),s=Ee?Io:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&v0(t,a,n);else if(t.tag===19)v0(t,a,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(u){case"backwards":a=_0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null,sh(n)),Ru(n,!0,u,null,f,s);break;case"unstable_legacy-backwards":for(a=null,u=n.child,n.child=null;u!==null;){if(t=u.alternate,t!==null&&du(t)===null){n.child=u;break}t=u.sibling,u.sibling=a,a=u,u=t}Ru(n,!0,a,null,f,s);break;case"together":Ru(n,!1,null,null,void 0,s);break;case"independent":n.memoizedState=null;break;default:a=_0(n.child),a===null?(u=n.child,n.child=null):(u=a.sibling,a.sibling=null),Ru(n,!1,u,a,f,s)}return n.child}function y0(t,n,a){var s=n.pendingProps;return Wa(n,n.type,s.value),bn(t,n,s.children,a),n.child}function Sa(t,n,a){if(t!==null&&(n.dependencies=t.dependencies),ar|=n.lanes,(a&n.childLanes)===0)if(t!==null){if(Or(t,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(r(153));if(n.child!==null){for(t=n.child,a=ma(t,t.pendingProps),n.child=a,a.return=n;t.sibling!==null;)t=t.sibling,a=a.sibling=ma(t,t.pendingProps),a.return=n;a.sibling=null}return n.child}function lh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&ru(t)))}function LS(t,n,a){switch(n.tag){case 3:Z(n,n.stateNode.containerInfo),Wa(n,yn,t.memoizedState.cache),Nr();break;case 27:case 5:gt(n);break;case 4:Z(n,n.stateNode.containerInfo);break;case 10:Wa(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Lf(n),null;break;case 13:var s=n.memoizedState;if(s!==null){if(s.dehydrated!==null)return $a(n),n.flags|=128,null;s=Or(t,n,a,!1);var u=n.child.childLanes;return s||(a&u)!==0?g0(t,n,a):($a(n),t=Sa(t,n,a),t!==null?t.sibling:null)}$a(n);break;case 19:if(n.flags&128)return oh(t,n,a);if(u=(t.flags&128)!==0,s=(a&n.childLanes)!==0,s||(Or(t,n,a,!1),s=(a&n.childLanes)!==0),u){if(s)return oh(t,n,a);n.flags|=128}if(u=n.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),Yo(n,zn.current),s)break;return null;case 22:return n.lanes=0,c0(t,n,a,n.pendingProps);case 24:Wa(n,yn,t.memoizedState.cache)}return Sa(t,n,a)}function x0(t,n,a){if(t!==null)if(t.memoizedProps!==n.pendingProps)Sn=!0;else{if(!lh(t,a)&&(n.flags&128)===0)return Sn=!1,LS(t,n,a);Sn=(t.flags&131072)!==0}else Sn=!1,Ee&&(n.flags&1048576)!==0&&Qm(n,Io,n.index);switch(n.lanes=0,n.tag){case 16:t:{var s=n.pendingProps;if(t=Br(n.elementType),n.type=t,typeof t=="function")mf(t)?(s=Vr(t,s),n.tag=1,n=p0(null,n,t,s,a)):(n.tag=0,n=eh(null,n,t,s,a));else{if(t!=null){var u=t.$$typeof;if(u===G){n.tag=11,n=o0(null,n,t,s,a);break t}else if(u===Mt){n.tag=14,n=l0(null,n,t,s,a);break t}else if(u===ut){n.tag=10,n.type=t,n=y0(null,n,a);break t}}throw n=Zt(t)||t,Error(r(306,n,""))}}return n;case 0:return eh(t,n,n.type,n.pendingProps,a);case 1:return s=n.type,u=Vr(s,n.pendingProps),p0(t,n,s,u,a);case 3:t:{if(Z(n,n.stateNode.containerInfo),t===null)throw Error(r(387));s=n.pendingProps;var f=n.memoizedState;u=f.element,Cf(t,n),qo(n,s,null,a);var _=n.memoizedState;if(s=_.cache,Wa(n,yn,s),s!==f.cache&&Mf(n,[yn],a,!0),ko(),s=_.element,f.isDehydrated)if(f={element:s,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=m0(t,n,s,a);break t}else if(s!==u){u=Mi(Error(r(424)),n),Bo(u),n=m0(t,n,s,a);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Je=Ri(t.firstChild),wn=n,Ee=!0,qa=null,bi=!0,a=cg(n,null,s,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Nr(),s===u){n=Sa(t,n,a);break t}bn(t,n,s,a)}n=n.child}return n;case 26:return Ds(t,n),t===null?(a=qv(n.type,null,n.pendingProps,null))?n.memoizedState=a:Ee||(n.stateNode=Tv(n.type,n.pendingProps,D.current,n)):n.memoizedState=qv(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return gt(n),t===null&&Ee&&(s=n.stateNode=Gv(n.type,n.pendingProps,D.current),wn=n,bi=!0,u=Je,lr(n.type)?(ad=u,Je=Ri(s.firstChild)):Je=u),bn(t,n,n.pendingProps.children,a),Ds(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&Ee&&((u=s=Je)&&(s=RM(s,n.type,n.pendingProps,bi),s!==null?(n.stateNode=s,wn=n,Je=Ri(s.firstChild),bi=!1,u=!0):u=!1),u||Ya(n)),gt(n),u=n.type,f=n.pendingProps,_=t!==null?t.memoizedProps:null,s=f.children,jh(u,f)?s=null:_!==null&&jh(u,_)&&(n.flags|=32),n.memoizedState!==null&&(u=Pf(t,n,MS,null,null,a),Zs._currentValue=u),Ds(t,n),bn(t,n,s,a),n.child;case 6:return t===null&&Ee&&((t=a=Je)&&(a=CM(a,n.pendingProps,bi),a!==null?(n.stateNode=a,wn=n,Je=null,t=!0):t=!1),t||Ya(n)),null;case 13:return g0(t,n,a);case 4:return Z(n,n.stateNode.containerInfo),s=n.pendingProps,t===null?n.child=Hr(n,null,s,a):bn(t,n,s,a),n.child;case 11:return o0(t,n,n.type,n.pendingProps,a);case 7:return s=n.pendingProps,Ds(t,n),bn(t,n,s,a),n.child;case 8:return bn(t,n,n.pendingProps.children,a),n.child;case 12:return bn(t,n,n.pendingProps.children,a),n.child;case 10:return y0(t,n,a);case 9:return u=n.type._context,s=n.pendingProps.children,zr(n),u=Ln(u),s=s(u),n.flags|=1,bn(t,n,s,a),n.child;case 14:return l0(t,n,n.type,n.pendingProps,a);case 15:return u0(t,n,n.type,n.pendingProps,a);case 19:return oh(t,n,a);case 31:return US(t,n,a);case 22:return c0(t,n,a,n.pendingProps);case 24:return zr(n),s=Ln(yn),t===null?(u=bf(),u===null&&(u=Qe,f=Ef(),u.pooledCache=f,f.refCount++,f!==null&&(u.pooledCacheLanes|=a),u=f),n.memoizedState={parent:s,cache:u},Rf(n),Wa(n,yn,u)):((t.lanes&a)!==0&&(Cf(t,n),qo(n,null,null,a),ko()),u=t.memoizedState,f=n.memoizedState,u.parent!==s?(u={parent:s,cache:s},n.memoizedState=u,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=u),Wa(n,yn,s)):(s=f.cache,Wa(n,yn,s),s!==u.cache&&Mf(n,[yn],a,!0))),bn(t,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),s=n.pendingProps,s.name!=null&&s.name!=="auto"?n.flags|=t===null?18882560:18874368:Ee&&nu(n),t!==null&&t.memoizedProps.name!==s.name?n.flags|=4194816:Ds(t,n),bn(t,n,s.children,a),n.child;case 29:throw n.pendingProps}throw Error(r(156,n.tag))}function Ma(t){t.flags|=4}function uh(t,n,a,s,u){var f;if((f=(t.mode&32)!==0)&&(f=a===null?jv(n,s):jv(n,s)&&(s.src!==a.src||s.srcSet!==a.srcSet)),f){if(t.flags|=16777216,(u&335544128)===u)if(t.stateNode.complete)t.flags|=8192;else if(ev())t.flags|=8192;else throw Fr=uu,Af}else t.flags&=-16777217}function S0(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!Kv(n))if(ev())t.flags|=8192;else throw Fr=uu,Af}function Cu(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ha():536870912,t.lanes|=n,zs|=n)}function Qo(t,n){if(!Ee)switch(t.tailMode){case"visible":break;case"collapsed":for(var a=t.tail,s=null;a!==null;)a.alternate!==null&&(s=a),a=a.sibling;s===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:s.sibling=null;break;default:for(n=t.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?t.tail=null:a.sibling=null}}function $e(t){var n=t.alternate!==null&&t.alternate.child===t.child,a=0,s=0;if(n)for(var u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags&1206910976,s|=u.flags&1206910976,u.return=t,u=u.sibling;else for(u=t.child;u!==null;)a|=u.lanes|u.childLanes,s|=u.subtreeFlags,s|=u.flags,u.return=t,u=u.sibling;return t.subtreeFlags|=s,t.childLanes=a,n}function OS(t,n,a){var s=n.pendingProps;switch(_f(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return $e(n),null;case 1:return $e(n),null;case 3:return a=n.stateNode,s=null,t!==null&&(s=t.memoizedState.cache),n.memoizedState.cache!==s&&(n.flags|=2048),_a(yn),it(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(t===null||t.child===null)&&(Es(n)?Ma(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,xf())),$e(n),null;case 26:var u=n.type,f=n.memoizedState;return t===null?(Ma(n),f!==null?($e(n),S0(n,f)):($e(n),uh(n,u,null,s,a))):f?f!==t.memoizedState?(Ma(n),$e(n),S0(n,f)):($e(n),n.flags&=-16777217):(t=t.memoizedProps,t!==s&&Ma(n),$e(n),uh(n,u,t,s,a)),null;case 27:if(ht(n),a=D.current,u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}t=Ct.current,Es(n)?$m(n):(t=Gv(u,s,a),n.stateNode=t,Ma(n))}return $e(n),n.subtreeFlags&=-33554433,null;case 5:if(ht(n),u=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(!s){if(n.stateNode===null)throw Error(r(166));return $e(n),n.subtreeFlags&=-33554433,null}if(f=Ct.current,Es(n))$m(n);else{var _=ll(D.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof s.is=="string"?_.createElement("select",{is:s.is}):_.createElement("select"),s.multiple?f.multiple=!0:s.size&&(f.size=s.size);break;default:f=typeof s.is=="string"?_.createElement(u,{is:s.is}):_.createElement(u)}}f[Ut]=n,f[zt]=s;t:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break t;for(;_.sibling===null;){if(_.return===null||_.return===n)break t;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;t:switch(In(f,u,s),u){case"button":case"input":case"select":case"textarea":s=!!s.autoFocus;break t;case"img":s=!0;break t;default:s=!1}s&&Ma(n)}}return $e(n),n.subtreeFlags&=-33554433,uh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,a),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==s&&Ma(n);else{if(typeof s!="string"&&n.stateNode===null)throw Error(r(166));if(t=D.current,Es(n)){if(t=n.stateNode,a=n.memoizedProps,s=null,u=wn,u!==null)switch(u.tag){case 27:case 5:s=u.memoizedProps}t[Ut]=n,t=!!(t.nodeValue===a||s!==null&&s.suppressHydrationWarning===!0||xv(t.nodeValue,a)),t||Ya(n,!0)}else t=ll(t).createTextNode(s),t[Ut]=n,n.stateNode=t}return $e(n),null;case 31:if(a=n.memoizedState,t===null||t.memoizedState!==null){if(s=Es(n),a!==null){if(t===null){if(!s)throw Error(r(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(r(557));t[Ut]=n}else Nr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),t=!1}else a=xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=a),t=!0;if(!t)return n.flags&256?(fi(n),n):(fi(n),null);if((n.flags&128)!==0)throw Error(r(558))}return $e(n),null;case 13:if(s=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(u=Es(n),s!==null&&s.dehydrated!==null){if(t===null){if(!u)throw Error(r(318));if(u=n.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(r(317));u[Ut]=n}else Nr(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;$e(n),u=!1}else u=xf(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=u),u=!0;if(!u)return n.flags&256?(fi(n),n):(fi(n),null)}return fi(n),(n.flags&128)!==0?(n.lanes=a,n):(a=s!==null,t=t!==null&&t.memoizedState!==null,a&&(s=n.child,u=null,s.alternate!==null&&s.alternate.memoizedState!==null&&s.alternate.memoizedState.cachePool!==null&&(u=s.alternate.memoizedState.cachePool.pool),f=null,s.memoizedState!==null&&s.memoizedState.cachePool!==null&&(f=s.memoizedState.cachePool.pool),f!==u&&(s.flags|=2048)),a!==t&&a&&(n.child.flags|=8192),Cu(n,n.updateQueue),$e(n),null);case 4:return it(),t===null&&kh(n.stateNode.containerInfo),n.flags|=67108864,$e(n),null;case 10:return _a(n.type),$e(n),null;case 19:if(Of(n),s=n.memoizedState,s===null)return $e(n),null;if(u=(n.flags&128)!==0,f=s.rendering,f===null)if(u)Qo(s,!1);else{if(dn!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(f=du(t),f!==null){for(n.flags|=128,Qo(s,!1),t=f.updateQueue,n.updateQueue=t,Cu(n,t),n.subtreeFlags=0,t=a,a=n.child;a!==null;)Zm(a,t),a=a.sibling;return Yo(n,zn.current&1|2),Ee&&ga(n,s.treeForkCount),n.child}t=t.sibling}s.tail!==null&&X()>Hu&&(n.flags|=128,u=!0,Qo(s,!1),n.lanes=4194304)}else{if(!u)if(t=du(f),t!==null){if(n.flags|=128,u=!0,t=t.updateQueue,n.updateQueue=t,Cu(n,t),Qo(s,!0),s.tail===null&&s.tailMode!=="collapsed"&&s.tailMode!=="visible"&&!f.alternate&&!Ee)return $e(n),null}else 2*X()-s.renderingStartTime>Hu&&a!==536870912&&(n.flags|=128,u=!0,Qo(s,!1),n.lanes=4194304);s.isBackwards?(f.sibling=n.child,n.child=f):(t=s.last,t!==null?t.sibling=f:n.child=f,s.last=f)}if(s.tail!==null){t=s.tail;t:{for(a=t;a!==null;){if(a.alternate!==null){a=!1;break t}a=a.sibling}a=!0}return s.rendering=t,s.tail=t.sibling,s.renderingStartTime=X(),t.sibling=null,f=zn.current,f=u?f&1|2:f&1,s.tailMode==="visible"||s.tailMode==="collapsed"||!a||Ee?Yo(n,f):(a=f,et(On,n),et(zn,a),Vn===null&&(Vn=n)),Ee&&ga(n,s.treeForkCount),t}return $e(n),null;case 22:case 23:return fi(n),Nf(),s=n.memoizedState!==null,t!==null?t.memoizedState!==null!==s&&(n.flags|=8192):s&&(n.flags|=8192),s?(a&536870912)!==0&&(n.flags&128)===0&&($e(n),n.subtreeFlags&6&&(n.flags|=8192)):$e(n),a=n.updateQueue,a!==null&&Cu(n,a.retryQueue),a=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),s=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(s=n.memoizedState.cachePool.pool),s!==a&&(n.flags|=2048),t!==null&&ct(Ir),null;case 24:return a=null,t!==null&&(a=t.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),_a(yn),$e(n),null;case 25:return null;case 30:return n.flags|=33554432,$e(n),null}throw Error(r(156,n.tag))}function zS(t,n){switch(_f(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return _a(yn),it(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return ht(n),null;case 31:if(n.memoizedState!==null){if(fi(n),n.alternate===null)throw Error(r(340));Nr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(fi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(r(340));Nr()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return Of(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return it(),null;case 10:return _a(n.type),null;case 22:case 23:return fi(n),Nf(),t!==null&&ct(Ir),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return _a(yn),null;case 25:return null;default:return null}}function M0(t,n){switch(_f(n),n.tag){case 3:_a(yn),it();break;case 26:case 27:case 5:ht(n);break;case 4:it();break;case 31:n.memoizedState!==null&&fi(n);break;case 13:fi(n);break;case 19:Of(n);break;case 10:_a(n.type);break;case 22:case 23:fi(n),Nf(),t!==null&&ct(Ir);break;case 24:_a(yn)}}function Jo(t,n){try{var a=n.updateQueue,s=a!==null?a.lastEffect:null;if(s!==null){var u=s.next;a=u;do{if((a.tag&t)===t){s=void 0;var f=a.create,_=a.inst;s=f(),_.destroy=s}a=a.next}while(a!==u)}}catch(b){ke(n,n.return,b)}}function er(t,n,a){try{var s=n.updateQueue,u=s!==null?s.lastEffect:null;if(u!==null){var f=u.next;s=f;do{if((s.tag&t)===t){var _=s.inst,b=_.destroy;if(b!==void 0){_.destroy=void 0,u=n;var z=a,Q=b;try{Q()}catch(lt){ke(u,z,lt)}}}s=s.next}while(s!==f)}}catch(lt){ke(n,n.return,lt)}}function E0(t){var n=t.updateQueue;if(n!==null){var a=t.stateNode;try{hg(n,a)}catch(s){ke(t,t.return,s)}}}function T0(t,n,a){a.props=Vr(t.type,t.memoizedProps),a.state=t.memoizedState;try{a.componentWillUnmount()}catch(s){ke(t,n,s)}}function Qi(t,n){try{var a=t.ref;if(a!==null){switch(t.tag){case 26:case 27:case 5:var s=t.stateNode;break;case 30:var u=t.stateNode,f=da(t.memoizedProps,u);(u.ref===null||u.ref.name!==f)&&(u.ref=Uv(f)),s=u.ref;break;case 7:if(t.stateNode===null){var _=new gi(t);g(t.child,!1,bM,_,void 0,void 0),t.stateNode=_}s=t.stateNode;break;default:s=t.stateNode}typeof a=="function"?t.refCleanup=a(s):a.current=s}}catch(b){ke(t,n,b)}}function Pn(t,n){var a=t.ref,s=t.refCleanup;if(a!==null)if(typeof s=="function")try{s()}catch(u){ke(t,n,u)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(u){ke(t,n,u)}else a.current=null}function wu(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var a=0;a<n.length;a++)Iv(t.stateNode,n[a])}function b0(t){for(var n=t.return;n!==null&&(fh(n)&&Iv(t.stateNode,n.stateNode),!ch(n));)n=n.return}function $o(t){for(var n=t.return;n!==null&&(fh(n)&&AM(t.stateNode,n.stateNode),!ch(n));)n=n.return}function ch(t){return t.tag===5||t.tag===3||t.tag===27}function fh(t){return t&&t.tag===7&&t.stateNode!==null}function hh(t){var n=t.type,a=t.memoizedProps,s=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&s.focus();break t;case"img":a.src?s.src=a.src:a.srcSet&&(s.srcset=a.srcSet)}}catch(u){ke(t,t.return,u)}}function dh(t,n,a){try{var s=t.stateNode;oM(s,t.type,a,n),s[zt]=n}catch(u){ke(t,t.return,u)}}function A0(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&lr(t.type)||t.tag===4}function ph(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||A0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&lr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function mh(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(u,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(u),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=Zi)),wu(t,s),Re=!0;else if(u!==4&&(u===27&&(wu(t,s),s=null,lr(t.type)&&(a=t.stateNode,n=null)),t=t.child,t!==null))for(mh(t,n,a,s),t=t.sibling;t!==null;)mh(t,n,a,s),t=t.sibling}function Du(t,n,a,s){var u=t.tag;if(u===5||u===6)u=t.stateNode,n?a.insertBefore(u,n):a.appendChild(u),wu(t,s),Re=!0;else if(u!==4&&(u===27&&(wu(t,s),s=null,lr(t.type)&&(a=t.stateNode)),t=t.child,t!==null))for(Du(t,n,a,s),t=t.sibling;t!==null;)Du(t,n,a,s),t=t.sibling}function R0(t){var n=t.stateNode,a=t.memoizedProps;try{for(var s=t.type,u=n.attributes;u.length;)n.removeAttributeNode(u[0]);In(n,s,a),n[Ut]=t,n[zt]=a}catch(f){ke(t,t.return,f)}}var Uu=!1,hi=null;function C0(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(Uu=!0)}var Ji=null;function w0(){var t=Ji;return Ji=null,t}var ni=0;function Us(t,n,a,s,u){return ni=0,D0(t.child,n,a,s,u)}function D0(t,n,a,s,u){for(var f=!1;t!==null;){if(t.tag===5){var _=t.stateNode;if(s!==null){var b=Jh(_);s.push(b),b.view&&(f=!0)}else f||Jh(_).view&&(f=!0);Uu=!0,wv(_,ni===0?n:n+"_"+ni,a),ni++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&u||D0(t.child,n,a,s,u)&&(f=!0));t=t.sibling}return f}function $i(t,n){for(;t!==null;)t.tag===5?Dv(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||$i(t.child,n)),t=t.sibling}function Nu(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(Nu(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(r(544));var a=n.name;n=pa(n.default,n.share),n!=="none"&&(Us(t,a,n,null,!1)||$i(t.child,!1))}t=t.sibling}}function gh(t,n){if(t.tag===30){var a=t.stateNode,s=t.memoizedProps,u=da(s,a),f=pa(s.default,a.paired?s.share:s.enter);f!=="none"?Us(t,u,f,null,!1)?(Nu(t),a.paired||n||Fs(t,s.onEnter)):$i(t.child,!1):Nu(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)gh(t,n),t=t.sibling;else Nu(t)}function vh(t){if(hi!==null&&hi.size!==0){var n=hi;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var a=t.memoizedProps,s=a.name;if(s!=null&&s!=="auto"){var u=n.get(s);if(u!==void 0){var f=pa(a.default,a.share);if(f!=="none"&&(Us(t,s,f,null,!1)?(f=t.stateNode,u.paired=f,f.paired=u,Fs(t,a.onShare)):$i(t.child,!1)),n.delete(s),n.size===0)break}}}vh(t)}t=t.sibling}}}function _h(t){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode),s=hi!==null?hi.get(a):void 0,u=pa(n.default,s!==void 0?n.share:n.exit);u!=="none"&&(Us(t,a,u,null,!1)?s!==void 0?(u=t.stateNode,s.paired=u,u.paired=s,hi.delete(a),Fs(t,n.onShare)):Fs(t,n.onExit):$i(t.child,!1)),hi!==null&&vh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)_h(t),t=t.sibling;else hi!==null&&vh(t)}function U0(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,a=da(n,t.stateNode);n=pa(n.default,n.update),t.flags&=-5,n!=="none"&&Us(t,a,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&U0(t);t=t.sibling}}function yh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,$i(t.child,!1))}yh(t)}t=t.sibling}}function Lu(t){if(t.tag===30)t.stateNode.paired=null,$i(t.child,!1),yh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Lu(t),t=t.sibling;else yh(t)}function N0(t){for(t=t.child;t!==null;)t.tag===30?$i(t.child,!1):(t.subtreeFlags&33554432)!==0&&N0(t),t=t.sibling}function xh(t,n,a,s,u,f,_){for(var b=!1;n!==null;){if(n.tag===5){var z=n.stateNode;if(f!==null&&ni<f.length){var Q=f[ni],lt=Jh(z);(Q.view||lt.view)&&(b=!0);var St;if(St=(t.flags&4)===0)if(lt.clip)St=!0;else{St=Q.rect;var Y=lt.rect;St=St.y!==Y.y||St.x!==Y.x||St.height!==Y.height||St.width!==Y.width}St&&(t.flags|=4),lt.abs?lt=!Q.abs:(Q=Q.rect,lt=lt.rect,lt=Q.height!==lt.height||Q.width!==lt.width),lt&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&wv(z,ni===0?a:a+"_"+ni,u),b&&(t.flags&4)!==0||(Ji===null&&(Ji=[]),Ji.push(z,ni===0?s:s+"_"+ni,n.memoizedProps)),ni++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?t.flags|=n.flags&32:xh(t,n.child,a,s,u,f,_)&&(b=!0));n=n.sibling}return b}function L0(t,n){for(t=t.child;t!==null;){if(t.tag===30){var a=t.memoizedProps,s=t.stateNode,u=da(a,s),f=pa(a.default,a.update),_;_=t.memoizedState,t.memoizedState=null,s=t;var b=t.child;ni=0,u=xh(s,b,u,u,f,_,!1),(t.flags&4)!==0&&u&&Fs(t,a.onUpdate)}else(t.subtreeFlags&33554432)!==0&&L0(t);t=t.sibling}}var Dn=!1,He=!1,ta=!1,Sh=!1,O0=typeof WeakSet=="function"?WeakSet:Set,Un=null,ea=!1,tl=!1,Ou=!1,Mh=!1;function PS(t,n,a){if(t=t.containerInfo,Wh=js,t=Bm(t),lf(t)){if("selectionStart"in t)var s={start:t.selectionStart,end:t.selectionEnd};else t:{s=(s=t.ownerDocument)&&s.defaultView||window;var u=s.getSelection&&s.getSelection();if(u&&u.rangeCount!==0){s=u.anchorNode;var f=u.anchorOffset,_=u.focusNode;u=u.focusOffset;try{s.nodeType,_.nodeType}catch{s=null;break t}var b=0,z=-1,Q=-1,lt=0,St=0,Y=t,at=null;e:for(;;){for(var Bt;Y!==s||f!==0&&Y.nodeType!==3||(z=b+f),Y!==_||u!==0&&Y.nodeType!==3||(Q=b+u),Y.nodeType===3&&(b+=Y.nodeValue.length),(Bt=Y.firstChild)!==null;)at=Y,Y=Bt;for(;;){if(Y===t)break e;if(at===s&&++lt===f&&(z=b),at===_&&++St===u&&(Q=b),(Bt=Y.nextSibling)!==null)break;Y=at,at=Y.parentNode}Y=Bt}s=z===-1||Q===-1?null:{start:z,end:Q}}else s=null}s=s||{start:0,end:0}}else s=null;for(Zh={focusedElem:t,selectionRange:s},js=!1,a=(a&335544064)===a,Un=n,n=a?9270:1024;Un!==null;){if(t=Un,a&&(s=t.deletions,s!==null))for(f=0;f<s.length;f++)a&&_h(s[f]);if(t.alternate===null&&(t.flags&2)!==0)a&&C0(t),zu(a);else{if(t.tag===22){if(s=t.alternate,t.memoizedState!==null){s!==null&&s.memoizedState===null&&a&&_h(s),zu(a);continue}else if(s!==null&&s.memoizedState!==null){a&&C0(t),zu(a);continue}}s=t.child,(t.subtreeFlags&n)!==0&&s!==null?(s.return=t,Un=s):(a&&U0(t),zu(a))}}hi=null}function zu(t){for(;Un!==null;){var n=Un,a=t,s=n.alternate,u=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&s!==null){a=void 0,u=s.memoizedProps,s=s.memoizedState;var f=n.stateNode;try{var _=Vr(n.type,u);a=f.getSnapshotBeforeUpdate(_,s),f.__reactInternalSnapshotBeforeUpdate=a}catch(b){ke(n,n.return,b)}}break;case 3:if((u&1024)!==0){if(s=n.stateNode.containerInfo,a=s.nodeType,a===9)ed(s);else if(a===1)switch(s.nodeName){case"HEAD":case"HTML":case"BODY":ed(s);break;default:s.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&s!==null&&(a=da(s.memoizedProps,s.stateNode),u=n.memoizedProps,u=pa(u.default,u.update),u!=="none"&&Us(s,a,u,s.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(r(163))}if(s=n.sibling,s!==null){s.return=n.return,Un=s;break}Un=n.return}}function z0(t,n,a){var s=a.flags;switch(a.tag){case 0:case 11:case 15:na(t,a),s&4&&Jo(5,a);break;case 1:if(na(t,a),s&4)if(t=a.stateNode,n===null)try{t.componentDidMount()}catch(_){ke(a,a.return,_)}else{var u=Vr(a.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(u,n,t.__reactInternalSnapshotBeforeUpdate)}catch(_){ke(a,a.return,_)}}s&64&&E0(a),s&512&&Qi(a,a.return);break;case 3:if(na(t,a),s&64&&(t=a.updateQueue,t!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{hg(t,n)}catch(_){ke(a,a.return,_)}}break;case 27:n===null&&s&4&&R0(a);case 26:case 5:na(t,a),n===null&&s&4&&hh(a),s&512&&Qi(a,a.return);break;case 12:na(t,a);break;case 31:na(t,a),s&4&&F0(t,a);break;case 13:na(t,a),s&4&&H0(t,a),s&64&&(t=a.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(a=ZS.bind(null,a),wM(t,a))));break;case 22:if(s=a.memoizedState!==null||Dn,!s){var f=n!==null&&n.memoizedState!==null||He;n=Dn,u=He,Dn=s,(He=f)&&!u?(s=2,(a.subtreeFlags&8772)!==0&&(s|=1),Pi(t,a,s)):na(t,a),Dn=n,He=u}break;case 30:na(t,a),s&512&&Qi(a,a.return);break;case 7:s&512&&Qi(a,a.return);default:na(t,a)}}function Eh(t,n){for(t=t.child;t!==null;)P0(t,n),t=t.sibling}function P0(t,n){switch(t.tag){case 5:case 26:try{var a=t.stateNode;if(n){var s=a.style;typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"}else{var u=t.stateNode,f=t.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;u.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(z){ke(t,t.return,z)}Th(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,Re=!0}catch(z){ke(t,t.return,z)}break;case 18:try{var b=t.stateNode;n?Cv(b,!0):Cv(t.stateNode,!1)}catch(z){ke(t,t.return,z)}break;case 22:case 23:t.memoizedState===null&&Eh(t,n);break;default:Eh(t,n)}}function Th(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var a=t,s=n;switch(a.tag){case 4:P0(a,s);break t;case 22:a.memoizedState===null&&Th(a,s);break t;default:Th(a,s)}}t=t.sibling}}function I0(t){var n=t.alternate;n!==null&&(t.alternate=null,I0(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&_e(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var en=null,ii=!1;function Oi(t,n,a){for(a=a.child;a!==null;)B0(t,n,a),a=a.sibling}function B0(t,n,a){if(Be&&typeof Be.onCommitFiberUnmount=="function")try{Be.onCommitFiberUnmount(he,a)}catch{}switch(a.tag){case 26:He||Pn(a,n),Oi(t,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!He&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:He||Pn(a,n),$o(a);var s=en,u=ii;lr(a.type)&&(en=a.stateNode,ii=!1),Oi(t,n,a),Vv(a.stateNode,a.type,a.memoizedProps),en=s,ii=u;break;case 5:He||Pn(a,n),$o(a);case 6:if(a.tag===6&&$o(a),s=en,u=ii,en=null,Oi(t,n,a),en=s,ii=u,en!==null)if(ii)try{(en.nodeType===9?en.body:en.nodeName==="HTML"?en.ownerDocument.body:en).removeChild(a.stateNode),Re=!0}catch(f){ke(a,n,f)}else try{en.removeChild(a.stateNode),Re=!0}catch(f){ke(a,n,f)}break;case 18:en!==null&&(ii?(t=en,Rv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.stateNode),Ks(t)):Rv(en,a.stateNode));break;case 4:s=en,u=ii,en=a.stateNode.containerInfo,ii=!0,Oi(t,n,a),en=s,ii=u;break;case 0:case 11:case 14:case 15:er(2,a,n),He||er(4,a,n),Oi(t,n,a);break;case 1:He||(Pn(a,n),s=a.stateNode,typeof s.componentWillUnmount=="function"&&T0(a,n,s)),Oi(t,n,a);break;case 21:Oi(t,n,a);break;case 22:He=(s=He)||a.memoizedState!==null,Oi(t,n,a),He=s;break;case 30:Pn(a,n),Oi(t,n,a);break;case 7:He||Pn(a,n),Oi(t,n,a);break;default:Oi(t,n,a)}}function F0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{Ks(t)}catch(a){ke(n,n.return,a)}}}function H0(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{Ks(t)}catch(a){ke(n,n.return,a)}}function IS(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new O0),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new O0),n;default:throw Error(r(435,t.tag))}}function Pu(t,n){var a=IS(t);n.forEach(function(s){if(!a.has(s)){a.add(s);var u=jS.bind(null,t,s);s.then(u,u)}})}function jn(t,n,a){var s=n.deletions;if(s!==null)for(var u=0;u<s.length;u++){var f=s[u],_=t,b=n,z=b;t:for(;z!==null;){switch(z.tag){case 27:if(lr(z.type)){en=z.stateNode,ii=!1;break t}break;case 5:en=z.stateNode,ii=!1;break t;case 3:case 4:en=z.stateNode.containerInfo,ii=!0;break t}z=z.return}if(en===null)throw Error(r(160));B0(_,b,f),en=null,ii=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)G0(n,t,a),n=n.sibling}var zi=null;function G0(t,n,a){var s=t.alternate,u=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(u&4&&(s=t.updateQueue,s=s!==null?s.events:null,s!==null))for(var f=0;f<s.length;f++){var _=s[f];_.ref.impl=_.nextImpl}jn(n,t,a),Kn(t),u&4&&(er(3,t,t.return),Jo(3,t),er(5,t,t.return));break;case 1:jn(n,t,a),Kn(t),u&512&&(He||s===null||Pn(s,s.return)),u&64&&Dn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(a=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=zi,jn(n,t,a),Kn(t),u&512&&(He||s===null||Pn(s,s.return)),u&4)if(u=s!==null?s.memoizedState:null,a=t.memoizedState,s===null)if(a===null)if(t.stateNode===null)if(Dn)t.stateNode=Tv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,a=t.memoizedProps,u=f.ownerDocument||f;e:switch(n){case"title":s=u.getElementsByTagName("title")[0],(!s||s[Ye]||s[Ut]||s.namespaceURI==="http://www.w3.org/2000/svg"||s.hasAttribute("itemprop"))&&(s=u.createElement(n),u.head.insertBefore(s,u.querySelector("head > title"))),In(s,n,a),s[Ut]=t,We(s),n=s;break t;case"link":if(f=Zv("link","href",u).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(s=f[_],s.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&s.getAttribute("rel")===(a.rel==null?null:a.rel)&&s.getAttribute("title")===(a.title==null?null:a.title)&&s.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break e}}s=u.createElement(n),In(s,n,a),u.head.appendChild(s);break;case"meta":if(f=Zv("meta","content",u).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(s=f[_],s.getAttribute("content")===(a.content==null?null:""+a.content)&&s.getAttribute("name")===(a.name==null?null:a.name)&&s.getAttribute("property")===(a.property==null?null:a.property)&&s.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&s.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break e}}s=u.createElement(n),In(s,n,a),u.head.appendChild(s);break;default:throw Error(r(468,n))}s[Ut]=t,We(s),n=s}t.stateNode=n}else Dn||ld(f,t.type,t.stateNode);else t.stateNode=Wv(f,a,t.memoizedProps);else u!==a?(u===null?(n=s.stateNode,n===null||He||n.parentNode.removeChild(n)):u.count--,a===null?Dn||ld(f,t.type,t.stateNode):Wv(f,a,t.memoizedProps)):a===null&&t.stateNode!==null&&dh(t,t.memoizedProps,s.memoizedProps);break;case 27:jn(n,t,a),Kn(t),u&512&&(He||s===null||Pn(s,s.return)),s!==null&&u&4&&dh(t,t.memoizedProps,s.memoizedProps);break;case 5:if(f=ta,ta=!1,jn(n,t,a),ta=f,Kn(t),u&512&&(He||s===null||Pn(s,s.return)),t.flags&32){n=t.stateNode;try{ds(n,""),Re=!0}catch(lt){ke(t,t.return,lt)}}u&4&&t.stateNode!=null&&(n=t.memoizedProps,dh(t,n,s!==null?s.memoizedProps:n)),u&1024&&(Sh=!0);break;case 6:if(jn(n,t,a),Kn(t),u&4){if(t.stateNode===null)throw Error(r(162));n=t.memoizedProps,a=t.stateNode;try{a.nodeValue=n,Re=!0}catch(lt){ke(t,t.return,lt)}}break;case 3:if(Re=!1,Qu=null,f=zi,zi=ul(n.containerInfo),jn(n,t,a),zi=f,Kn(t),u&4&&s!==null&&s.memoizedState.isDehydrated)try{Ks(n.containerInfo)}catch(lt){ke(t,t.return,lt)}Sh&&(Sh=!1,V0(t)),Re=!1;break;case 4:u=ta,ta=Dn,s=Gl(),f=zi,zi=ul(t.stateNode.containerInfo),jn(n,t,a),Kn(t),zi=f,Re&&tl&&(Ou=!0),Re=s,ta=u;break;case 12:jn(n,t,a),Kn(t);break;case 31:jn(n,t,a),Kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Pu(t,n)));break;case 13:jn(n,t,a),Kn(t),t.child.flags&8192&&t.memoizedState!==null!=(s!==null&&s.memoizedState!==null)&&(Fu=X()),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Pu(t,n)));break;case 22:f=t.memoizedState!==null,_=s!==null&&s.memoizedState!==null;var b=Dn,z=He,Q=ta;Dn=b||f,ta=Q||f,He=z||_,jn(n,t,a),He=z,ta=Q,Dn=b,Kn(t),u&8192&&(n=t.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||s===null||_||Dn||He||(n=_||He,a=Dn,s=He,Dn=f||Dn,He=n,nr(t,2),Dn=a,He=s),!f&&ta||Eh(t,f)),u&4&&(n=t.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Pu(t,a))));break;case 19:jn(n,t,a),Kn(t),u&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,Pu(t,n)));break;case 30:u&512&&(He||s===null||Pn(s,s.return)),u=Gl(),f=tl,_=(a&335544064)===a,b=t.memoizedProps,tl=_&&pa(b.default,b.update)!=="none",jn(n,t,a),Kn(t),_&&s!==null&&Re&&(t.flags|=4),tl=f,Re=u;break;case 21:break;case 7:u&512&&(He||s===null||Pn(s,s.return)),s&&s.stateNode!==null&&(s.stateNode._fragmentFiber=t);default:jn(n,t,a),Kn(t)}}function Kn(t){var n=t.flags;if(n&2){try{for(var a,s=t.return;s!==null;){if(A0(s)){a=s;break}s=s.return}s=null;for(var u=t.return;u!==null;){if(fh(u)){var f=u.stateNode;s===null?s=[f]:s.push(f)}if(ch(u))break;u=u.return}var _=s;if(a==null)throw Error(r(160));switch(a.tag){case 27:var b=a.stateNode,z=ph(t);Du(t,z,b,_);break;case 5:var Q=a.stateNode;a.flags&32&&(ds(Q,""),a.flags&=-33);var lt=ph(t);Du(t,lt,Q,_);break;case 3:case 4:var St=a.stateNode.containerInfo,Y=ph(t);mh(t,Y,St,_);break;default:throw Error(r(161))}}catch(at){ke(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function V0(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;V0(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,js=!0,n.reset(),js=!1),t=t.sibling}}function Ns(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)X0(n,t),n=n.sibling;else L0(n)}function X0(t,n){var a=t.alternate;if(a===null)gh(t,!1);else switch(t.tag){case 3:if(Mh=ea=!1,w0(),Ns(n,t),!ea&&!Ou){if(t=Ji,t!==null)for(var s=0;s<t.length;s+=3){a=t[s];var u=t[s+1];Dv(a,t[s+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Mh=!0}Ji=null;break;case 5:Ns(n,t);break;case 4:s=ea,ea=!1,Ns(n,t),ea&&(Ou=!0),ea=s;break;case 22:t.memoizedState===null&&(a.memoizedState!==null?gh(t,!1):Ns(n,t));break;case 30:s=ea,u=w0(),ea=!1,Ns(n,t),ea&&(t.flags|=4);var f=t.memoizedProps,_=t.stateNode;n=da(f,_),_=da(a.memoizedProps,_);var b=pa(f.default,f.update);b==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=t.child,ni=0,n=xh(t,a,n,_,b,f,!0),ni!==(f===null?0:f.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Fs(t,t.memoizedProps.onUpdate),Ji=u):u!==null&&(u.push.apply(u,Ji),Ji=u),ea=(t.flags&32)!==0?!0:s;break;default:Ns(n,t)}}function na(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)z0(t,n.alternate,n),n=n.sibling}function nr(t,n){for(t=t.child;t!==null;){var a=t,s=n;switch(a.tag){case 0:case 11:case 14:case 15:er(4,a,a.return),nr(a,s);break;case 1:Pn(a,a.return);var u=a.stateNode;typeof u.componentWillUnmount=="function"&&T0(a,a.return,u),nr(a,s);break;case 27:(s&2)!==0&&Vv(a.stateNode,a.type,a.memoizedProps);case 5:Pn(a,a.return),a.tag!==5&&a.tag!==27||$o(a),nr(a,s);break;case 6:$o(a);break;case 26:Pn(a,a.return),u=a.stateNode,a.memoizedState!==null||u===null||He||u.parentNode.removeChild(u),nr(a,s);break;case 22:a.memoizedState===null&&nr(a,s);break;case 30:Pn(a,a.return),nr(a,s);break;case 7:Pn(a,a.return);default:nr(a,s)}t=t.sibling}}function Pi(t,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var s=n.alternate,u=t,f=n,_=f.flags,b=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Pi(u,f,a),Jo(4,f);break;case 1:if(Pi(u,f,a),s=f,u=s.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(lt){ke(s,s.return,lt)}if(s=f,u=s.updateQueue,u!==null){var z=s.stateNode;try{var Q=u.shared.hiddenCallbacks;if(Q!==null)for(u.shared.hiddenCallbacks=null,u=0;u<Q.length;u++)fg(Q[u],z)}catch(lt){ke(s,s.return,lt)}}b&&_&64&&E0(f),Qi(f,f.return);break;case 27:(a&2)!==0&&R0(f);case 5:f.tag!==5&&f.tag!==27||b0(f),Pi(u,f,a),b&&s===null&&_&4&&hh(f),Qi(f,f.return);break;case 6:b0(f);break;case 26:z=f.stateNode,f.memoizedState!==null||z===null||Dn||ld(ul(z.ownerDocument),f.type,z),Pi(u,f,a),b&&s===null&&_&4&&hh(f),Qi(f,f.return);break;case 12:Pi(u,f,a);break;case 31:Pi(u,f,a),b&&_&4&&F0(u,f);break;case 13:Pi(u,f,a),b&&_&4&&H0(u,f);break;case 22:f.memoizedState===null&&Pi(u,f,a),Qi(f,f.return);break;case 30:Pi(u,f,a),Qi(f,f.return);break;case 7:Qi(f,f.return);default:Pi(u,f,a)}n=n.sibling}}function bh(t,n){var a=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(a=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==a&&(t!=null&&t.refCount++,a!=null&&Fo(a))}function Ah(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Fo(t))}function Ai(t,n,a,s){var u=(a&335544064)===a;if(n.subtreeFlags&(u?10262:10256))for(n=n.child;n!==null;)k0(t,n,a,s),n=n.sibling;else u&&N0(n)}function k0(t,n,a,s){var u=(a&335544064)===a;u&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Lu(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:Ai(t,n,a,s),f&2048&&Jo(9,n);break;case 1:Ai(t,n,a,s);break;case 3:Ai(t,n,a,s),u&&Mh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Fo(f)));break;case 12:if(f&2048){Ai(t,n,a,s),f=n.stateNode;try{var _=n.memoizedProps,b=_.id,z=_.onPostCommit;typeof z=="function"&&z(b,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch(Q){ke(n,n.return,Q)}}else Ai(t,n,a,s);break;case 31:Ai(t,n,a,s);break;case 13:Ai(t,n,a,s);break;case 23:break;case 22:_=n.stateNode,b=n.alternate,n.memoizedState!==null?(u&&b!==null&&b.memoizedState===null&&Lu(b),_._visibility&2?Ai(t,n,a,s):el(t,n)):(u&&b!==null&&b.memoizedState!==null&&Lu(n),_._visibility&2?Ai(t,n,a,s):(_._visibility|=2,Ls(t,n,a,s,(n.subtreeFlags&10256)!==0||!1))),f&2048&&bh(b,n);break;case 24:Ai(t,n,a,s),f&2048&&Ah(n.alternate,n);break;case 30:u&&(f=n.alternate,f!==null&&($i(f.child,!0),$i(n.child,!0))),Ai(t,n,a,s);break;default:Ai(t,n,a,s)}}function Ls(t,n,a,s,u){for(u=u&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=t,_=n,b=a,z=s,Q=_.flags;switch(_.tag){case 0:case 11:case 15:Ls(f,_,b,z,u),Jo(8,_);break;case 23:break;case 22:var lt=_.stateNode;_.memoizedState!==null?lt._visibility&2?Ls(f,_,b,z,u):el(f,_):(lt._visibility|=2,Ls(f,_,b,z,u)),u&&Q&2048&&bh(_.alternate,_);break;case 24:Ls(f,_,b,z,u),u&&Q&2048&&Ah(_.alternate,_);break;default:Ls(f,_,b,z,u)}n=n.sibling}}function el(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=t,s=n,u=s.flags;switch(s.tag){case 22:el(a,s),u&2048&&bh(s.alternate,s);break;case 24:el(a,s),u&2048&&Ah(s.alternate,s);break;default:el(a,s)}n=n.sibling}}var Xr=8192;function kr(t,n,a){if(t.subtreeFlags&Xr)for(t=t.child;t!==null;)q0(t,n,a),t=t.sibling}function q0(t,n,a){switch(t.tag){case 26:kr(t,n,a),t.flags&Xr&&(t.memoizedState!==null?XM(a,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&Jv(a,t)));break;case 5:kr(t,n,a),t.flags&Xr&&(t=t.stateNode,(n&335544128)===n&&Jv(a,t));break;case 3:case 4:var s=zi;zi=ul(t.stateNode.containerInfo),kr(t,n,a),zi=s;break;case 22:t.memoizedState===null&&(s=t.alternate,s!==null&&s.memoizedState!==null?(s=Xr,Xr=16777216,kr(t,n,a),Xr=s):kr(t,n,a));break;case 30:if((t.flags&Xr)!==0&&(s=t.memoizedProps.name,s!=null&&s!=="auto")){var u=t.stateNode;u.paired=null,hi===null&&(hi=new Map),hi.set(s,u)}kr(t,n,a);break;default:kr(t,n,a)}}function Y0(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function nl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Un=s,Z0(s,t)}Y0(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)W0(t),t=t.sibling}function W0(t){switch(t.tag){case 0:case 11:case 15:nl(t),t.flags&2048&&er(9,t,t.return);break;case 3:nl(t);break;case 12:nl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,Iu(t)):nl(t);break;default:nl(t)}}function Iu(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var s=n[a];Un=s,Z0(s,t)}Y0(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:er(8,n,n.return),Iu(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Iu(n));break;default:Iu(n)}t=t.sibling}}function Z0(t,n){for(;Un!==null;){var a=Un;switch(a.tag){case 0:case 11:case 15:er(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var s=a.memoizedState.cachePool.pool;s!=null&&s.refCount++}break;case 24:Fo(a.memoizedState.cache)}if(s=a.child,s!==null)s.return=a,Un=s;else t:for(a=t;Un!==null;){s=Un;var u=s.sibling,f=s.return;if(I0(s),s===a){Un=null;break t}if(u!==null){u.return=f,Un=u;break t}Un=f}}}var BS={getCacheForType:function(t){var n=Ln(yn),a=n.data.get(t);return a===void 0&&(a=t(),n.data.set(t,a)),a},cacheSignal:function(){return Ln(yn).controller.signal}},FS=typeof WeakMap=="function"?WeakMap:Map,Ie=0,Qe=null,Ce=null,Ue=0,Xe=0,di=null,ir=!1,Os=!1,Rh=!1,Ea=0,dn=0,ar=0,qr=0,Bu=0,pi=0,zs=0,il=null,ai=null,Ch=!1,Fu=0,j0=0,Hu=1/0,Gu=null,rr=null,on=0,Ii=null,Yr=null,ia=0,wh=0,Dh=null,K0=null,Ps=null,Is=null,Bs=null,al=0,Vu=null;function mi(){return(Ie&2)!==0&&Ue!==0?Ue&-Ue:wt.T!==null?Hh():K()}function Q0(){if(pi===0)if((Ue&536870912)===0||Ee){var t=Yi;Yi<<=1,(Yi&3932160)===0&&(Yi=262144),pi=t}else pi=536870912;return t=On.current,t!==null&&(t.flags|=32),pi}function Fs(t,n){if(n!=null){var a=t.stateNode,s=a.ref;s===null&&(s=a.ref=Uv(da(t.memoizedProps,a))),Is===null&&(Is=[]),Is.push(n.bind(null,s))}}function ri(t,n,a){(t===Qe&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)&&(Hs(t,0),sr(t,Ue,pi,!1)),ee(t,a),((Ie&2)===0||t!==Qe)&&(t===Qe&&((Ie&2)===0&&(qr|=a),dn===4&&sr(t,Ue,pi,!1)),aa(t))}function J0(t,n,a){if((Ie&6)!==0)throw Error(r(327));var s=!a&&(n&127)===0&&(n&t.expiredLanes)===0||Yn(t,n),u=s?VS(t,n):Nh(t,n,!0),f=s;do{if(u===0){Os&&!s&&sr(t,n,0,!1);break}else{if(a=t.current.alternate,f&&!HS(a)){u=Nh(t,n,!1),f=!1;continue}if(u===2){if(f=n,t.errorRecoveryDisabledLanes&f)var _=0;else _=t.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;t:{var b=t;u=il;var z=b.current.memoizedState.isDehydrated;if(z&&(Hs(b,_).flags|=256),_=Nh(b,_,!1),_!==2&&_!==6){if(Rh&&!z){b.errorRecoveryDisabledLanes|=f,qr|=f,u=4;break t}f=ai,ai=u,f!==null&&(ai===null?ai=f:ai.push.apply(ai,f))}u=_}if(f=!1,u!==2)continue}}if(u===1){Hs(t,0),sr(t,n,0,!0);break}t:{switch(s=t,f=u,f){case 0:case 1:throw Error(r(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:sr(s,n,pi,!ir);break t;case 2:ai=null;break;case 3:case 5:break;default:throw Error(r(329))}if((n&62914560)===n&&(u=Fu+300-X(),10<u)){if(sr(s,n,pi,!ir),Hn(s,0,!0)!==0)break t;ia=n,s.timeoutHandle=Qh($0.bind(null,s,a,ai,Gu,Ch,n,pi,qr,zs,ir,f,"Throttled",-0,0),u);break t}$0(s,a,ai,Gu,Ch,n,pi,qr,zs,ir,f,null,-0,0)}}break}while(!0);aa(t)}function $0(t,n,a,s,u,f,_,b,z,Q,lt,St,Y,at){t.timeoutHandle=-1;var Bt=n.subtreeFlags,Kt=(f&335544064)===f;if(St=null,(Kt||Bt&8192||(Bt&16785408)===16785408)&&(St={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Zi},hi=null,q0(n,f,St),Kt&&(Bt=St,Kt=t.containerInfo,Kt=(Kt.nodeType===9?Kt:Kt.ownerDocument).__reactViewTransition,Kt!=null&&(Bt.count++,Bt.waitingForViewTransition=!0,Bt=hl.bind(Bt),Kt.finished.then(Bt,Bt))),Bt=(f&62914560)===f?Fu-X():(f&4194048)===f?j0-X():0,Bt=kM(St,Bt),Bt!==null)){ia=f,t.cancelPendingCommit=Bt(ov.bind(null,t,n,f,a,s,u,_,b,z,Q,lt,St,null,Y,at)),sr(t,f,_,!Q);return}ov(t,n,f,a,s,u,_,b,z,Q,lt,St)}function HS(t){for(var n=t;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var s=0;s<a.length;s++){var u=a[s],f=u.getSnapshot;u=u.value;try{if(!ci(f(),u))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function sr(t,n,a,s){n=ca(t,n),n&=~Bu,n&=~qr,t.suspendedLanes|=n,t.pingedLanes&=~n,s&&(t.warmLanes|=n),s=t.expirationTimes;for(var u=n;0<u;){var f=31-Tn(u),_=1<<f;s[f]=-1,u&=~_}a!==0&&Ae(t,a,n)}function Xu(){return(Ie&6)===0?(rl(0),!1):!0}function Uh(){if(Ce!==null){if(Xe===0)var t=Ce.return;else t=Ce,va=Lr=null,Ff(t),As=null,Vo=0,t=Ce;for(;t!==null;)M0(t.alternate,t),t=t.return;Ce=null}}function Hs(t,n){var a=t.timeoutHandle;return a!==-1&&(t.timeoutHandle=-1,cM(a)),a=t.cancelPendingCommit,a!==null&&(t.cancelPendingCommit=null,a()),ia=0,Uh(),Qe=t,Ce=a=ma(t.current,null),Ue=n,Xe=0,di=null,ir=!1,Os=Yn(t,n),Rh=!1,zs=pi=Bu=qr=ar=dn=0,ai=il=null,Ch=!1,Ea=ca(t,n),Ql(),a}function tv(t,n){me=null,wt.H=Mu,n===bs||n===lu?(n=og(),Xe=3):n===Af?(n=og(),Xe=4):Xe=n===th?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,di=n,Ce===null&&(dn=1,Eu(t,Mi(n,t.current)))}function ev(){var t=On.current;return t===null?!0:(Ue&4194048)===Ue?Vn===null:(Ue&62914560)===Ue||(Ue&536870912)!==0?t===Vn:!1}function nv(){var t=wt.H;return wt.H=Mu,t===null?Mu:t}function iv(){var t=wt.A;return wt.A=BS,t}function ku(){dn=4,ir||(Ue&4194048)!==Ue&&On.current!==null||(Os=!0),(ar&134217727)===0&&(qr&134217727)===0||Qe===null||sr(Qe,Ue,pi,!1)}function Nh(t,n,a){var s=Ie;Ie|=2;var u=nv(),f=iv();(Qe!==t||Ue!==n)&&(Gu=null,Hs(t,n)),n=!1;var _=dn;t:do try{if(Xe!==0&&Ce!==null){var b=Ce,z=di;switch(Xe){case 8:Uh(),_=6;break t;case 3:case 2:case 9:case 6:On.current===null&&(n=!0);var Q=Xe;if(Xe=0,di=null,Gs(t,b,z,Q),a&&Os){_=0;break t}break;default:Q=Xe,Xe=0,di=null,Gs(t,b,z,Q)}}GS(),_=dn;break}catch(lt){tv(t,lt)}while(!0);return n&&t.shellSuspendCounter++,va=Lr=null,Ie=s,wt.H=u,wt.A=f,Ce===null&&(Qe=null,Ue=0,Ql()),_}function GS(){for(;Ce!==null;)av(Ce)}function VS(t,n){var a=Ie;Ie|=2;var s=nv(),u=iv();Qe!==t||Ue!==n?(Gu=null,Hu=X()+500,Hs(t,n)):Os=Yn(t,n);t:do try{if(Xe!==0&&Ce!==null){n=Ce;var f=di;e:switch(Xe){case 1:Xe=0,di=null,Gs(t,n,f,1);break;case 2:case 9:if(rg(f)){Xe=0,di=null,rv(n);break}n=function(){Xe!==2&&Xe!==9||Qe!==t||(Xe=7),aa(t)},f.then(n,n);break t;case 3:Xe=7;break t;case 4:Xe=5;break t;case 7:rg(f)?(Xe=0,di=null,rv(n)):(Xe=0,di=null,Gs(t,n,f,7));break;case 5:var _=null;switch(Ce.tag){case 26:_=Ce.memoizedState;case 5:case 27:var b=Ce;if(_?Kv(_):b.stateNode.complete){Xe=0,di=null;var z=b.sibling;if(z!==null)Ce=z;else{var Q=b.return;Q!==null?(Ce=Q,qu(Q)):Ce=null}break e}}Xe=0,di=null,Gs(t,n,f,5);break;case 6:Xe=0,di=null,Gs(t,n,f,6);break;case 8:Uh(),dn=6;break t;default:throw Error(r(462))}}XS();break}catch(lt){tv(t,lt)}while(!0);return va=Lr=null,wt.H=s,wt.A=u,Ie=a,Ce!==null?0:(Qe=null,Ue=0,Ql(),dn)}function XS(){for(;Ce!==null&&!ue();)av(Ce)}function av(t){var n=x0(t.alternate,t,Ea);t.memoizedProps=t.pendingProps,n===null?qu(t):Ce=n}function rv(t){var n=t,a=n.alternate;switch(n.tag){case 15:case 0:n=d0(a,n,n.pendingProps,n.type,void 0,Ue);break;case 11:n=d0(a,n,n.pendingProps,n.type.render,n.ref,Ue);break;case 5:Ff(n);var s=n;s===wn&&(Ee?(iu(s),s.tag===5&&s.stateNode!=null&&(Je=s.stateNode)):(iu(s),Ee=!0));default:M0(a,n),n=Ce=Zm(n,Ea),n=x0(a,n,Ea)}t.memoizedProps=t.pendingProps,n===null?qu(t):Ce=n}function Gs(t,n,a,s){va=Lr=null,Ff(n),As=null,Vo=0;var u=n.return;try{if(DS(t,u,n,a,Ue)){dn=1,Eu(t,Mi(a,t.current)),Ce=null;return}}catch(f){if(u!==null)throw Ce=u,f;dn=1,Eu(t,Mi(a,t.current)),Ce=null;return}n.flags&32768?(Ee||s===1?t=!0:Os||(Ue&536870912)!==0?t=!1:(ir=t=!0,(s===2||s===9||s===3||s===6)&&(s=On.current,s!==null&&s.tag===13&&(s.flags|=16384))),sv(n,t)):qu(n)}function qu(t){var n=t;do{if((n.flags&32768)!==0){sv(n,ir);return}t=n.return;var a=OS(n.alternate,n,Ea);if(a!==null){Ce=a;return}if(n=n.sibling,n!==null){Ce=n;return}Ce=n=t}while(n!==null);dn===0&&(dn=5)}function sv(t,n){do{var a=zS(t.alternate,t);if(a!==null){a.flags&=32767,Ce=a;return}if(a=t.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(t=t.sibling,t!==null)){Ce=t;return}Ce=t=a}while(t!==null);dn=6,Ce=null}function ov(t,n,a,s,u,f,_,b,z,Q,lt,St){t.cancelPendingCommit=null;do Yu();while(on!==0);if((Ie&6)!==0)throw Error(r(327));if(n!==null){if(n===t.current)throw Error(r(177));t===Qe&&(Ce=Qe=null,Ue=0),Yr=n,Ii=t,ia=a,Dh=u,K0=s,kS(t,n,a,_,b,z,St)}}function kS(t,n,a,s,u,f,_){var b=n.lanes|n.childLanes;if(wh=b,b|=df,be(t,a,b,s,u,f),Is=null,(a&335544064)===a?(Bs=_S(t),s=10262):(Bs=null,s=10256),(n.subtreeFlags&s)!==0||(n.flags&s)!==0?(t.callbackNode=null,t.callbackPriority=0,KS(It,function(){return Ph(),null})):(t.callbackNode=null,t.callbackPriority=0),Uu=!1,s=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||s){s=wt.T,wt.T=null,u=Gt.p,Gt.p=2,f=Ie,Ie|=4;try{PS(t,n,a)}finally{Ie=f,Gt.p=u,wt.T=s}}on=1,Uu?Ps=gM(_,t.containerInfo,Bs,Lh,Oh,YS,zh,Ph,qS):(Lh(),Oh(),zh())}function qS(t){if(on!==0){var n=Ii.onRecoverableError;n(t,{componentStack:null})}}function YS(){on===3&&(on=0,X0(Yr,Ii),on=4)}function Lh(){if(on===1){on=0;var t=Ii,n=Yr,a=ia,s=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||s){s=wt.T,wt.T=null;var u=Gt.p;Gt.p=2;var f=Ie;Ie|=4;try{tl=Ou=!1,G0(n,t,a),a=Zh;var _=Bm(t.containerInfo),b=a.focusedElem,z=a.selectionRange;if(_!==b&&b&&b.ownerDocument&&Im(b.ownerDocument.documentElement,b)){if(z!==null&&lf(b)){var Q=z.start,lt=z.end;if(lt===void 0&&(lt=Q),"selectionStart"in b)b.selectionStart=Q,b.selectionEnd=Math.min(lt,b.value.length);else{var St=b.ownerDocument||document,Y=St&&St.defaultView||window;if(Y.getSelection){var at=Y.getSelection(),Bt=b.textContent.length,Kt=Math.min(z.start,Bt),ge=z.end===void 0?Kt:Math.min(z.end,Bt);!at.extend&&Kt>ge&&(_=ge,ge=Kt,Kt=_);var j=Pm(b,Kt),F=Pm(b,ge);if(j&&F&&(at.rangeCount!==1||at.anchorNode!==j.node||at.anchorOffset!==j.offset||at.focusNode!==F.node||at.focusOffset!==F.offset)){var nt=St.createRange();nt.setStart(j.node,j.offset),at.removeAllRanges(),Kt>ge?(at.addRange(nt),at.extend(F.node,F.offset)):(nt.setEnd(F.node,F.offset),at.addRange(nt))}}}}for(St=[],at=b;at=at.parentNode;)at.nodeType===1&&St.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<St.length;b++){var xt=St[b];xt.element.scrollLeft=xt.left,xt.element.scrollTop=xt.top}}js=!!Wh,Zh=Wh=null}finally{Ie=f,Gt.p=u,wt.T=s}}t.current=n,on=2}}function Oh(){if(on===2){on=0;var t=Ii,n=Yr,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=wt.T,wt.T=null;var s=Gt.p;Gt.p=2;var u=Ie;Ie|=4;try{z0(t,n.alternate,n)}finally{Ie=u,Gt.p=s,wt.T=a}}on=3}}function zh(){if(on===4||on===3){on=0;var t=Ps;Ps=null,Pe();var n=Ii,a=Yr,s=ia,u=K0,f=(s&335544064)===s?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?on=5:(on=0,Yr=Ii=null,lv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(rr=null),ot(s),a=a.stateNode,Be&&typeof Be.onCommitFiberRoot=="function")try{Be.onCommitFiberRoot(he,a,void 0,(a.current.flags&128)===128)}catch{}if(u!==null){a=wt.T,f=Gt.p,Gt.p=2,wt.T=null;try{for(var _=n.onRecoverableError,b=0;b<u.length;b++){var z=u[b];_(z.value,{componentStack:z.stack})}}finally{wt.T=a,Gt.p=f}}if(u=Is,_=Bs,Bs=null,u!==null&&(Is=null,_===null&&(_=[]),t!==null))for(z=0;z<u.length;z++)a=(0,u[z])(_),a!==void 0&&t.finished.finally(a);(ia&3)!==0&&Yu(),aa(n),f=n.pendingLanes,(s&261930)!==0&&(f&42)!==0?n===Vu?al++:(al=0,Vu=n):(al=0,Vu=null),rl(0)}}function lv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Fo(n)))}function Yu(){return Ps!==null&&(Ps.skipTransition(),Ps=null),Lh(),Oh(),zh(),Ph()}function Ph(){if(on!==5)return!1;var t=Ii,n=wh;wh=0;var a=ot(ia),s=wt.T,u=Gt.p;try{Gt.p=32>a?32:a,wt.T=null,a=Dh,Dh=null;var f=Ii,_=ia;if(on=0,Yr=Ii=null,ia=0,(Ie&6)!==0)throw Error(r(331));var b=Ie;if(Ie|=4,W0(f.current),k0(f,f.current,_,a),Ie=b,rl(0,!1),Be&&typeof Be.onPostCommitFiberRoot=="function")try{Be.onPostCommitFiberRoot(he,f)}catch{}return!0}finally{Gt.p=u,wt.T=s,lv(t,n)}}function uv(t,n,a){n=Mi(a,n),n=$f(t.stateNode,n,2),t=Qa(t,n,2),t!==null&&(ee(t,2),aa(t))}function ke(t,n,a){if(t.tag===3)uv(t,t,a);else for(;n!==null;){if(n.tag===3){uv(n,t,a);break}else if(n.tag===1){var s=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof s.componentDidCatch=="function"&&(rr===null||!rr.has(s))){t=Mi(a,t),a=r0(2),s=Qa(n,a,2),s!==null&&(s0(a,s,n,t),ee(s,2),aa(s));break}}n=n.return}}function Ih(t,n,a){var s=t.pingCache;if(s===null){s=t.pingCache=new FS;var u=new Set;s.set(n,u)}else u=s.get(n),u===void 0&&(u=new Set,s.set(n,u));u.has(a)||(Rh=!0,u.add(a),t=WS.bind(null,t,n,a),n.then(t,t))}function WS(t,n,a){var s=t.pingCache;s!==null&&s.delete(n),t.pingedLanes|=t.suspendedLanes&a,t.warmLanes&=~a,Qe===t&&(Ue&a)===a&&((dn===4||dn===3&&(Ue&62914560)===Ue&&300>X()-Fu)&&(Ie&2)===0?Hs(t,0):Bu|=a,zs===Ue&&(zs=0)),aa(t)}function cv(t,n){n===0&&(n=Ha()),t=Dr(t,n),t!==null&&(ee(t,n),aa(t))}function ZS(t){var n=t.memoizedState,a=0;n!==null&&(a=n.retryLane),cv(t,a)}function jS(t,n){var a=0;switch(t.tag){case 31:case 13:var s=t.stateNode,u=t.memoizedState;u!==null&&(a=u.retryLane);break;case 19:s=t.stateNode;break;case 22:s=t.stateNode._retryCache;break;default:throw Error(r(314))}s!==null&&s.delete(n),cv(t,a)}function KS(t,n){return kt(t,n)}var Vs=null,Xs=null,Bh=!1,Wu=!1,Fh=!1,or=0;function aa(t){t!==Xs&&t.next===null&&(Xs===null?Vs=Xs=t:Xs=Xs.next=t),Wu=!0,Bh||(Bh=!0,JS())}function rl(t,n){if(!Fh&&Wu){Fh=!0;do for(var a=!1,s=Vs;s!==null;){if(t!==0){var u=s.pendingLanes;if(u===0)var f=0;else{var _=s.suspendedLanes,b=s.pingedLanes;f=(1<<31-Tn(42|t)+1)-1,f&=u&~(_&~b),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,pv(s,f))}else f=Ue,f=Hn(s,s===Qe?f:0,s.cancelPendingCommit!==null||s.timeoutHandle!==-1),(f&3)===0||Yn(s,f)||(a=!0,pv(s,f));s=s.next}while(a);Fh=!1}}function QS(){fv()}function fv(){Wu=Bh=!1;var t=0;or!==0&&uM()&&(t=or);for(var n=X(),a=null,s=Vs;s!==null;){var u=s.next,f=hv(s,n);f===0?(s.next=null,a===null?Vs=u:a.next=u,u===null&&(Xs=a)):(a=s,(t!==0||(f&3)!==0)&&(Wu=!0)),s=u}on!==0&&on!==5||rl(t),or!==0&&(or=0)}function hv(t,n){for(var a=t.suspendedLanes,s=t.pingedLanes,u=t.expirationTimes,f=t.pendingLanes&-62914561;0<f;){var _=31-Tn(f),b=1<<_,z=u[_];z===-1?((b&a)===0||(b&s)!==0)&&(u[_]=fa(b,n)):z<=n&&(t.expiredLanes|=b),f&=~b}if(n=Qe,a=Ue,a=Hn(t,t===n?a:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s=t.callbackNode,a===0||t===n&&(Xe===2||Xe===9)||t.cancelPendingCommit!==null)return s!==null&&s!==null&&ve(s),t.callbackNode=null,t.callbackPriority=0;if((a&3)===0||Yn(t,a)){if(n=a&-a,n===t.callbackPriority)return n;switch(s!==null&&ve(s),ot(a)){case 2:case 8:a=Tt;break;case 32:a=It;break;case 268435456:a=ce;break;default:a=It}return s=dv.bind(null,t),a=kt(a,s),t.callbackPriority=n,t.callbackNode=a,n}return s!==null&&s!==null&&ve(s),t.callbackPriority=2,t.callbackNode=null,2}function dv(t,n){if(on!==0&&on!==5)return t.callbackNode=null,t.callbackPriority=0,null;var a=t.callbackNode;if(Yu()&&t.callbackNode!==a)return null;var s=Ue;return s=Hn(t,t===Qe?s:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),s===0?null:(J0(t,s,n),hv(t,X()),t.callbackNode!=null&&t.callbackNode===a?dv.bind(null,t):null)}function pv(t,n){if(Yu())return null;J0(t,n,!0)}function JS(){fM(function(){(Ie&6)!==0?kt(mt,QS):fv()})}function Hh(){if(or===0){var t=Pr;t===0&&(t=qi,qi<<=1,(qi&261888)===0&&(qi=256)),or=t}return or}function mv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:Xl(t)}function $S(t,n,a,s,u){if(n==="submit"&&a&&a.stateNode===u){var f=mv((u[zt]||null).action),_=s.submitter;_&&(n=(n=_[zt]||null)?mv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var b=new Wl("action","action",null,s,u);t.push({event:b,listeners:[{instance:null,listener:function(){if(s.defaultPrevented){if(or!==0){var z=new FormData(u,_);Zf(a,{pending:!0,data:z,method:u.method,action:f},null,z)}}else typeof f=="function"&&(b.preventDefault(),z=new FormData(u,_),Zf(a,{pending:!0,data:z,method:u.method,action:f},f,z))},currentTarget:u}]})}}for(var Gh=0;Gh<hf.length;Gh++){var Vh=hf[Gh],tM=Vh.toLowerCase(),eM=Vh[0].toUpperCase()+Vh.slice(1);Li(tM,"on"+eM)}Li(Gm,"onAnimationEnd"),Li(Vm,"onAnimationIteration"),Li(Xm,"onAnimationStart"),Li("dblclick","onDoubleClick"),Li("focusin","onFocus"),Li("focusout","onBlur"),Li(cS,"onTransitionRun"),Li(fS,"onTransitionStart"),Li(hS,"onTransitionCancel"),Li(km,"onTransitionEnd"),cn("onMouseEnter",["mouseout","mouseover"]),cn("onMouseLeave",["mouseout","mouseover"]),cn("onPointerEnter",["pointerout","pointerover"]),cn("onPointerLeave",["pointerout","pointerover"]),sn("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),sn("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),sn("onBeforeInput",["compositionend","keypress","textInput","paste"]),sn("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),sn("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var sl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),nM=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(sl));function gv(t,n){n=(n&4)!==0;for(var a=0;a<t.length;a++){var s=t[a],u=s.event;s=s.listeners;t:{var f=void 0;if(n)for(var _=s.length-1;0<=_;_--){var b=s[_],z=b.instance,Q=b.currentTarget;if(b=b.listener,z!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Q;try{f(u)}catch(lt){Kl(lt)}u.currentTarget=null,f=z}else for(_=0;_<s.length;_++){if(b=s[_],z=b.instance,Q=b.currentTarget,b=b.listener,z!==f&&u.isPropagationStopped())break t;f=b,u.currentTarget=Q;try{f(u)}catch(lt){Kl(lt)}u.currentTarget=null,f=z}}}}function we(t,n){var a=n[Qt];a===void 0&&(a=n[Qt]=new Set);var s=t+"__bubble";a.has(s)||(vv(n,t,2,!1),a.add(s))}function Xh(t,n,a){var s=0;n&&(s|=4),vv(a,t,s,n)}var Zu="_reactListening"+Math.random().toString(36).slice(2);function kh(t){if(!t[Zu]){t[Zu]=!0,Ni.forEach(function(a){a!=="selectionchange"&&(nM.has(a)||Xh(a,!1,t),Xh(a,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Zu]||(n[Zu]=!0,Xh("selectionchange",!1,n))}}function vv(t,n,a,s){switch(s_(n)){case 2:var u=ZM;break;case 8:u=jM;break;default:u=cd}a=u.bind(null,n,a,t),u=void 0,!Qc||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(u=!0),s?u!==void 0?t.addEventListener(n,a,{capture:!0,passive:u}):t.addEventListener(n,a,!0):u!==void 0?t.addEventListener(n,a,{passive:u}):t.addEventListener(n,a,!1)}function qh(t,n,a,s,u){var f=s;if((n&1)===0&&(n&2)===0&&s!==null)t:for(;;){if(s===null)return;var _=s.tag;if(_===3||_===4){var b=s.stateNode.containerInfo;if(b===u)break;if(_===4)for(_=s.return;_!==null;){var z=_.tag;if((z===3||z===4)&&_.stateNode.containerInfo===u)return;_=_.return}for(;b!==null;){if(_=Jt(b),_===null)return;if(z=_.tag,z===5||z===6||z===26||z===27){s=f=_;continue t}b=b.parentNode}}s=s.return}vm(function(){var Q=f,lt=jc(a),St=[];t:{var Y=qm.get(t);if(Y!==void 0){var at=Wl,Bt=t;switch(t){case"keypress":if(ql(a)===0)break t;case"keydown":case"keyup":at=Hx;break;case"focusin":Bt="focus",at=ef;break;case"focusout":Bt="blur",at=ef;break;case"beforeblur":case"afterblur":at=ef;break;case"click":if(a.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=xm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Cx;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=qx;break;case Gm:case Vm:case Xm:at=Ux;break;case km:at=Wx;break;case"scroll":case"scrollend":at=Ax;break;case"wheel":at=jx;break;case"copy":case"cut":case"paste":at=Lx;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Mm;break;case"submit":at=Xx;break;case"toggle":case"beforetoggle":at=Qx}var Kt=(n&4)!==0,ge=!Kt&&(t==="scroll"||t==="scrollend"),j=Kt?Y!==null?Y+"Capture":null:Y;Kt=[];for(var F=Q,nt;F!==null;){var xt=F;if(nt=xt.stateNode,xt=xt.tag,xt!==5&&xt!==26&&xt!==27||nt===null||j===null||(xt=Co(F,j),xt!=null&&Kt.push(ol(F,xt,nt))),ge)break;F=F.return}0<Kt.length&&(Y=new at(Y,Bt,null,a,lt),St.push({event:Y,listeners:Kt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",Y=t==="mouseout"||t==="pointerout",at&&a!==Zc&&(Bt=a.relatedTarget||a.fromElement)&&(Jt(Bt)||Bt[$t]))break t;(Y||at)&&(Bt=lt.window===lt?lt:(at=lt.ownerDocument)?at.defaultView||at.parentWindow:window,Y?(at=a.relatedTarget||a.toElement,Y=Q,at=at?Jt(at):null,at!==null&&(ge=c(at),Kt=at.tag,at!==ge||Kt!==5&&Kt!==27&&Kt!==6)&&(at=null)):(Y=null,at=Q),Y!==at&&(Kt=xm,xt="onMouseLeave",j="onMouseEnter",F="mouse",(t==="pointerout"||t==="pointerover")&&(Kt=Mm,xt="onPointerLeave",j="onPointerEnter",F="pointer"),ge=Y==null?Bt:Me(Y),nt=at==null?Bt:Me(at),Bt=new Kt(xt,F+"leave",Y,a,lt),Bt.target=ge,Bt.relatedTarget=nt,xt=null,Jt(lt)===Q&&(Kt=new Kt(j,F+"enter",at,a,lt),Kt.target=nt,Kt.relatedTarget=ge,xt=Kt),ge=xt,Kt=Y&&at?V(Y,at,iM):null,Y!==null&&_v(St,Bt,Y,Kt,!1),at!==null&&ge!==null&&_v(St,ge,at,Kt,!0)))}t:{if(Y=Q?Me(Q):window,at=Y.nodeName&&Y.nodeName.toLowerCase(),at==="select"||at==="input"&&Y.type==="file")var jt=Dm;else if(Cm(Y))if(Um)jt=oS;else{jt=rS;var Ne=aS}else at=Y.nodeName,!at||at.toLowerCase()!=="input"||Y.type!=="checkbox"&&Y.type!=="radio"?Q&&Wc(Q.elementType)&&(jt=Dm):jt=sS;if(jt&&(jt=jt(t,Q))){wm(St,jt,a,lt);break t}Ne&&Ne(t,Y,Q)}switch(Ne=Q?Me(Q):window,t){case"focusin":(Cm(Ne)||Ne.contentEditable==="true")&&(vs=Ne,uf=Q,Po=null);break;case"focusout":Po=uf=vs=null;break;case"mousedown":cf=!0;break;case"contextmenu":case"mouseup":case"dragend":cf=!1,Fm(St,a,lt);break;case"selectionchange":if(uS)break;case"keydown":case"keyup":Fm(St,a,lt)}var ie;if(af)t:{switch(t){case"compositionstart":var le="onCompositionStart";break t;case"compositionend":le="onCompositionEnd";break t;case"compositionupdate":le="onCompositionUpdate";break t}le=void 0}else gs?Am(t,a)&&(le="onCompositionEnd"):t==="keydown"&&a.keyCode===229&&(le="onCompositionStart");le&&(Em&&a.locale!=="ko"&&(gs||le!=="onCompositionStart"?le==="onCompositionEnd"&&gs&&(ie=_m()):(Va=lt,Jc="value"in Va?Va.value:Va.textContent,gs=!0)),Ne=ju(Q,le),0<Ne.length&&(le=new Sm(le,t,null,a,lt),St.push({event:le,listeners:Ne}),ie?le.data=ie:(ie=Rm(a),ie!==null&&(le.data=ie)))),(ie=$x?tS(t,a):eS(t,a))&&(le=ju(Q,"onBeforeInput"),0<le.length&&(Ne=new Sm("onBeforeInput","beforeinput",null,a,lt),St.push({event:Ne,listeners:le}),Ne.data=ie)),$S(St,t,Q,a,lt)}gv(St,n)})}function ol(t,n,a){return{instance:t,listener:n,currentTarget:a}}function ju(t,n){for(var a=n+"Capture",s=[];t!==null;){var u=t,f=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||f===null||(u=Co(t,a),u!=null&&s.unshift(ol(t,u,f)),u=Co(t,n),u!=null&&s.push(ol(t,u,f))),t.tag===3)return s;t=t.return}return[]}function iM(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function _v(t,n,a,s,u){for(var f=n._reactName,_=[];a!==null&&a!==s;){var b=a,z=b.alternate,Q=b.stateNode;if(b=b.tag,z!==null&&z===s)break;b!==5&&b!==26&&b!==27||Q===null||(z=Q,u?(Q=Co(a,f),Q!=null&&_.unshift(ol(a,Q,z))):u||(Q=Co(a,f),Q!=null&&_.push(ol(a,Q,z)))),a=a.return}_.length!==0&&t.push({event:n,listeners:_})}var aM=/\r\n?/g,rM=/\u0000|\uFFFD/g;function yv(t){return(typeof t=="string"?t:""+t).replace(aM,`
`).replace(rM,"")}function xv(t,n){return n=yv(n),yv(t)===n}function qe(t,n,a,s,u,f){switch(a){case"children":if(typeof s=="string")n==="body"||n==="textarea"&&s===""||ds(t,s);else if(typeof s=="number"||typeof s=="bigint")n!=="body"&&ds(t,""+s);else return;break;case"className":fs(t,"class",s);break;case"tabIndex":fs(t,"tabindex",s);break;case"dir":case"role":case"viewBox":case"width":case"height":fs(t,a,s);break;case"style":mm(t,s,f);return;case"data":if(n!=="object"){fs(t,"data",s);break}case"src":case"href":if(s===""&&(n!=="a"||a!=="href")){t.removeAttribute(a);break}if(s==null||typeof s=="function"||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Xl(s),t.setAttribute(a,s);break;case"action":case"formAction":if(typeof s=="function"){t.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&qe(t,n,"name",u.name,u,null),qe(t,n,"formEncType",u.formEncType,u,null),qe(t,n,"formMethod",u.formMethod,u,null),qe(t,n,"formTarget",u.formTarget,u,null)):(qe(t,n,"encType",u.encType,u,null),qe(t,n,"method",u.method,u,null),qe(t,n,"target",u.target,u,null)));if(s==null||typeof s=="symbol"||typeof s=="boolean"){t.removeAttribute(a);break}s=Xl(s),t.setAttribute(a,s);break;case"onClick":s!=null&&(t.onclick=Zi);return;case"onScroll":s!=null&&we("scroll",t);return;case"onScrollEnd":s!=null&&we("scrollend",t);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"multiple":t.multiple=s&&typeof s!="function"&&typeof s!="symbol";break;case"muted":t.muted=s&&typeof s!="function"&&typeof s!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(s==null||typeof s=="function"||typeof s=="boolean"||typeof s=="symbol"){t.removeAttribute("xlink:href");break}a=Xl(s),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":s&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,""):t.removeAttribute(a);break;case"capture":case"download":s===!0?t.setAttribute(a,""):s!==!1&&s!=null&&typeof s!="function"&&typeof s!="symbol"?t.setAttribute(a,s):t.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":s!=null&&typeof s!="function"&&typeof s!="symbol"&&!isNaN(s)&&1<=s?t.setAttribute(a,s):t.removeAttribute(a);break;case"rowSpan":case"start":s==null||typeof s=="function"||typeof s=="symbol"||isNaN(s)?t.removeAttribute(a):t.setAttribute(a,s);break;case"popover":we("beforetoggle",t),we("toggle",t),cs(t,"popover",s);break;case"xlinkActuate":xi(t,"http://www.w3.org/1999/xlink","xlink:actuate",s);break;case"xlinkArcrole":xi(t,"http://www.w3.org/1999/xlink","xlink:arcrole",s);break;case"xlinkRole":xi(t,"http://www.w3.org/1999/xlink","xlink:role",s);break;case"xlinkShow":xi(t,"http://www.w3.org/1999/xlink","xlink:show",s);break;case"xlinkTitle":xi(t,"http://www.w3.org/1999/xlink","xlink:title",s);break;case"xlinkType":xi(t,"http://www.w3.org/1999/xlink","xlink:type",s);break;case"xmlBase":xi(t,"http://www.w3.org/XML/1998/namespace","xml:base",s);break;case"xmlLang":xi(t,"http://www.w3.org/XML/1998/namespace","xml:lang",s);break;case"xmlSpace":xi(t,"http://www.w3.org/XML/1998/namespace","xml:space",s);break;case"is":cs(t,"is",s);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Tx.get(a)||a,cs(t,a,s);else return}Re=!0}function Yh(t,n,a,s,u,f){switch(a){case"style":mm(t,s,f);return;case"dangerouslySetInnerHTML":if(s!=null){if(typeof s!="object"||!("__html"in s))throw Error(r(61));if(a=s.__html,a!=null){if(u.children!=null)throw Error(r(60));(f!=null?f.__html:void 0)!==a&&(t.innerHTML=a)}}break;case"children":if(typeof s=="string")ds(t,s);else if(typeof s=="number"||typeof s=="bigint")ds(t,""+s);else return;break;case"onScroll":s!=null&&we("scroll",t);return;case"onScrollEnd":s!=null&&we("scrollend",t);return;case"onClick":s!=null&&(t.onclick=Zi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fe.hasOwnProperty(a))t:{if(a[0]==="o"&&a[1]==="n"&&(u=a.endsWith("Capture"),f=a.slice(2,u?a.length-7:void 0),n=t[zt]||null,n=n!=null?n[a]:null,typeof n=="function"&&t.removeEventListener(f,n,u),typeof s=="function")){typeof n!="function"&&n!==null&&(a in t?t[a]=null:t.hasAttribute(a)&&t.removeAttribute(a)),t.addEventListener(f,s,u);break t}Re=!0,a in t?t[a]=s:s===!0?t.setAttribute(a,""):cs(t,a,s)}return}Re=!0}function In(t,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":we("error",t),we("load",t);var s=!1,u=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":s=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:qe(t,n,f,_,a,null)}}u&&qe(t,n,"srcSet",a.srcSet,a,null),s&&qe(t,n,"src",a.src,a,null);return;case"input":we("invalid",t);var b=f=_=u=null,z=null,Q=null;for(s in a)if(a.hasOwnProperty(s)){var lt=a[s];if(lt!=null)switch(s){case"name":u=lt;break;case"type":_=lt;break;case"checked":z=lt;break;case"defaultChecked":Q=lt;break;case"value":f=lt;break;case"defaultValue":b=lt;break;case"children":case"dangerouslySetInnerHTML":if(lt!=null)throw Error(r(137,n));break;default:qe(t,n,s,lt,a,null)}}fm(t,f,b,z,Q,_,u,!1);return;case"select":we("invalid",t),s=_=f=null;for(u in a)if(a.hasOwnProperty(u)&&(b=a[u],b!=null))switch(u){case"value":f=b;break;case"defaultValue":_=b;break;case"multiple":s=b;default:qe(t,n,u,b,a,null)}n=f,a=_,t.multiple=!!s,n!=null?hs(t,!!s,n,!1):a!=null&&hs(t,!!s,a,!0);return;case"textarea":we("invalid",t),f=u=s=null;for(_ in a)if(a.hasOwnProperty(_)&&(b=a[_],b!=null))switch(_){case"value":s=b;break;case"defaultValue":u=b;break;case"children":f=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(r(91));break;default:qe(t,n,_,b,a,null)}dm(t,s,u,f);return;case"option":for(z in a)if(a.hasOwnProperty(z)&&(s=a[z],s!=null))switch(z){case"selected":t.selected=s&&typeof s!="function"&&typeof s!="symbol";break;default:qe(t,n,z,s,a,null)}return;case"dialog":we("beforetoggle",t),we("toggle",t),we("cancel",t),we("close",t);break;case"iframe":case"object":we("load",t);break;case"video":case"audio":for(s=0;s<sl.length;s++)we(sl[s],t);break;case"image":we("error",t),we("load",t);break;case"details":we("toggle",t);break;case"embed":case"source":case"link":we("error",t),we("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(Q in a)if(a.hasOwnProperty(Q)&&(s=a[Q],s!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":throw Error(r(137,n));default:qe(t,n,Q,s,a,null)}return;default:if(Wc(n)){for(lt in a)a.hasOwnProperty(lt)&&(s=a[lt],s!==void 0&&Yh(t,n,lt,s,a,void 0));return}}for(b in a)a.hasOwnProperty(b)&&(s=a[b],s!=null&&qe(t,n,b,s,a,null))}var sM={};function oM(t,n,a,s){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,f=null,_=null,b=null,z=null,Q=null,lt=null;for(at in a){var St=a[at];if(a.hasOwnProperty(at)&&St!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":z=St;default:s.hasOwnProperty(at)||qe(t,n,at,null,s,St)}}for(var Y in s){var at=s[Y];if(St=a[Y],s.hasOwnProperty(Y)&&(at!=null||St!=null))switch(Y){case"type":at!==St&&(Re=!0),f=at;break;case"name":at!==St&&(Re=!0),u=at;break;case"checked":at!==St&&(Re=!0),Q=at;break;case"defaultChecked":at!==St&&(Re=!0),lt=at;break;case"value":at!==St&&(Re=!0),_=at;break;case"defaultValue":at!==St&&(Re=!0),b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(r(137,n));break;default:at!==St&&qe(t,n,Y,at,s,St)}}Rr(t,_,b,z,Q,lt,f,u);return;case"select":at=_=b=Y=null;for(f in a)if(z=a[f],a.hasOwnProperty(f)&&z!=null)switch(f){case"value":break;case"multiple":at=z;default:s.hasOwnProperty(f)||qe(t,n,f,null,s,z)}for(u in s)if(f=s[u],z=a[u],s.hasOwnProperty(u)&&(f!=null||z!=null))switch(u){case"value":f!==z&&(Re=!0),Y=f;break;case"defaultValue":f!==z&&(Re=!0),b=f;break;case"multiple":f!==z&&(Re=!0),_=f;default:f!==z&&qe(t,n,u,f,s,z)}n=b,a=_,s=at,Y!=null?hs(t,!!a,Y,!1):!!s!=!!a&&(n!=null?hs(t,!!a,n,!0):hs(t,!!a,a?[]:"",!1));return;case"textarea":at=Y=null;for(b in a)if(u=a[b],a.hasOwnProperty(b)&&u!=null&&!s.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:qe(t,n,b,null,s,u)}for(_ in s)if(u=s[_],f=a[_],s.hasOwnProperty(_)&&(u!=null||f!=null))switch(_){case"value":u!==f&&(Re=!0),Y=u;break;case"defaultValue":u!==f&&(Re=!0),at=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(r(91));break;default:u!==f&&qe(t,n,_,u,s,f)}hm(t,Y,at);return;case"option":for(var Bt in a)if(Y=a[Bt],a.hasOwnProperty(Bt)&&Y!=null&&!s.hasOwnProperty(Bt))switch(Bt){case"selected":t.selected=!1;break;default:qe(t,n,Bt,null,s,Y)}for(z in s)if(Y=s[z],at=a[z],s.hasOwnProperty(z)&&Y!==at&&(Y!=null||at!=null))switch(z){case"selected":Y!==at&&(Re=!0),t.selected=Y&&typeof Y!="function"&&typeof Y!="symbol";break;default:qe(t,n,z,Y,s,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Kt in a)Y=a[Kt],a.hasOwnProperty(Kt)&&Y!=null&&!s.hasOwnProperty(Kt)&&qe(t,n,Kt,null,s,Y);for(Q in s)if(Y=s[Q],at=a[Q],s.hasOwnProperty(Q)&&Y!==at&&(Y!=null||at!=null))switch(Q){case"children":case"dangerouslySetInnerHTML":if(Y!=null)throw Error(r(137,n));break;default:qe(t,n,Q,Y,s,at)}return;default:if(Wc(n)){for(var ge in a)Y=a[ge],a.hasOwnProperty(ge)&&Y!==void 0&&!s.hasOwnProperty(ge)&&Yh(t,n,ge,void 0,s,Y);for(lt in s)Y=s[lt],at=a[lt],!s.hasOwnProperty(lt)||Y===at||Y===void 0&&at===void 0||Yh(t,n,lt,Y,s,at);return}}for(var j in a)Y=a[j],a.hasOwnProperty(j)&&Y!=null&&!s.hasOwnProperty(j)&&qe(t,n,j,null,s,Y);for(St in s)Y=s[St],at=a[St],!s.hasOwnProperty(St)||Y===at||Y==null&&at==null||qe(t,n,St,Y,s,at)}function Sv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function lM(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,a=performance.getEntriesByType("resource"),s=0;s<a.length;s++){var u=a[s],f=u.transferSize,_=u.initiatorType,b=u.duration;if(f&&b&&Sv(_)){for(_=0,b=u.responseEnd,s+=1;s<a.length;s++){var z=a[s],Q=z.startTime;if(Q>b)break;var lt=z.transferSize,St=z.initiatorType;lt&&Sv(St)&&(z=z.responseEnd,_+=lt*(z<b?1:(b-Q)/(z-Q)))}if(--s,n+=8*(f+_)/(u.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Wh=null,Zh=null;function ll(t){return t.nodeType===9?t:t.ownerDocument}function Mv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Ev(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Tv(t,n,a,s){return a=ll(a).createElement(t),a[Ut]=s,a[zt]=n,In(a,t,n),We(a),a}function jh(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Kh=null;function uM(){var t=window.event;return t&&t.type==="popstate"?t===Kh?!1:(Kh=t,!0):(Kh=null,!1)}var Qh=typeof setTimeout=="function"?setTimeout:void 0,cM=typeof clearTimeout=="function"?clearTimeout:void 0,bv=typeof Promise=="function"?Promise:void 0,Av=typeof requestAnimationFrame=="function"?requestAnimationFrame:Qh,fM=typeof queueMicrotask=="function"?queueMicrotask:typeof bv<"u"?function(t){return bv.resolve(null).then(t).catch(hM)}:Qh;function hM(t){setTimeout(function(){throw t})}function lr(t){return t==="head"}function Rv(t,n){var a=n,s=0;do{var u=a.nextSibling;if(t.removeChild(a),u&&u.nodeType===8)if(a=u.data,a==="/$"||a==="/&"){if(s===0){t.removeChild(u),Ks(n);return}s--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")s++;else if(a==="html")rd(t.ownerDocument.documentElement);else if(a==="head"){a=t.ownerDocument.head,rd(a);for(var f=a.firstChild;f;){var _=f.nextSibling,b=f.nodeName;f[Ye]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&rd(t.ownerDocument.body);a=u}while(a);Ks(n)}function Cv(t,n){var a=t;t=0;do{var s=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),s&&s.nodeType===8)if(a=s.data,a==="/$"){if(t===0)break;t--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||t++;a=s}while(a)}function wv(t,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,a!=null&&(t.style.viewTransitionClass=a),a=getComputedStyle(t),a.display==="inline"){if(n=t.getClientRects(),n.length===1)var s=1;else for(var u=s=0;u<n.length;u++){var f=n[u];0<f.width&&0<f.height&&s++}s===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+a.paddingTop,t.marginBottom="-"+a.paddingBottom)}}function Dv(t,n){t=t.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(a=n.display,t.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?t.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function dM(t,n,a){return a=a.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=a.innerHeight&&t.left<=a.innerWidth}}function Jh(t){var n=t.getBoundingClientRect(),a=getComputedStyle(t);return dM(n,a,t)}function pM(t){return t.documentElement.clientHeight}function mM(t){this.addEventListener("load",t),this.addEventListener("error",t)}function gM(t,n,a,s,u,f,_,b,z){var Q=n.nodeType===9?n:n.ownerDocument;try{var lt=Q.startViewTransition({update:function(){var Y=Q.defaultView,at=Y.navigation&&Y.navigation.transition,Bt=Q.fonts.status;s();var Kt=[];if(Bt==="loaded"&&(pM(Q),Q.fonts.status==="loading"&&Kt.push(Q.fonts.ready)),Bt=Kt.length,t!==null)for(var ge=t.suspenseyImages,j=0,F=0;F<ge.length;F++){var nt=ge[F];if(!nt.complete){var xt=nt.getBoundingClientRect();if(0<xt.bottom&&0<xt.right&&xt.top<Y.innerHeight&&xt.left<Y.innerWidth){if(j+=Qv(nt),j>Ju){Kt.length=Bt;break}nt=new Promise(mM.bind(nt)),Kt.push(nt)}}}if(0<Kt.length)return Y=Promise.race([Promise.all(Kt),new Promise(function(jt){return setTimeout(jt,500)})]).then(u,u),(at?Promise.allSettled([at.finished,Y]):Y).then(f,f);if(u(),at)return at.finished.then(f,f);f()},types:a});Q.__reactViewTransition=lt;var St=[];return lt.ready.then(function(){for(var Y=Q.documentElement.getAnimations({subtree:!0}),at=0;at<Y.length;at++){var Bt=Y[at],Kt=Bt.effect,ge=Kt.pseudoElement;if(ge!=null&&ge.startsWith("::view-transition")){St.push(Bt),Bt=Kt.getKeyframes();for(var j=ge=void 0,F=!0,nt=0;nt<Bt.length;nt++){var xt=Bt[nt],jt=xt.width;if(ge===void 0)ge=jt;else if(ge!==jt){F=!1;break}if(jt=xt.height,j===void 0)j=jt;else if(j!==jt){F=!1;break}delete xt.width,delete xt.height,xt.transform==="none"&&delete xt.transform}F&&ge!==void 0&&j!==void 0&&(Kt.setKeyframes(Bt),F=getComputedStyle(Kt.target,Kt.pseudoElement),F.width!==ge||F.height!==j)&&(F=Bt[0],F.width=ge,F.height=j,F=Bt[Bt.length-1],F.width=ge,F.height=j,Kt.setKeyframes(Bt))}}_()},function(Y){Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null);try{if(typeof Y=="object"&&Y!==null)switch(Y.name){case"InvalidStateError":(Y.message==="View transition was skipped because document visibility state is hidden."||Y.message==="Skipping view transition because document visibility state has become hidden."||Y.message==="Skipping view transition because viewport size changed."||Y.message==="Transition was aborted because of invalid state")&&(Y=null)}Y!==null&&z(Y)}finally{s(),u(),_()}}),lt.finished.finally(function(){for(var Y=0;Y<St.length;Y++)St[Y].cancel();Q.__reactViewTransition===lt&&(Q.__reactViewTransition=null),b()}),lt}catch{return s(),u(),_(),null}}function Wr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Wr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:P({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Wr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,a=t.getAnimations({subtree:!0}),s=[],u=0;u<a.length;u++){var f=a[u].effect;f!==null&&f.target===t&&f.pseudoElement===n&&s.push(a[u])}return s},Wr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Uv(t){return{name:t,group:new Wr("group",t),imagePair:new Wr("image-pair",t),old:new Wr("old",t),new:new Wr("new",t)}}function gi(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}gi.prototype.addEventListener=function(t,n,a){var s=null,u=null;if(!(a!=null&&typeof a!="boolean"&&(s=a.signal||null,s!==null&&s.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(Lv(f,t,n,a)===-1){var _=this,b=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(b=function(z){_.removeEventListener(t,n,a),typeof n=="function"?n.call(this,z):n.handleEvent(z)}),s!==null&&(u=_.removeEventListener.bind(_,t,n,a),s.addEventListener("abort",u,{once:!0}),u=s.removeEventListener.bind(s,"abort",u)),s=ks(a),f.push({type:t,listener:n,optionsOrUseCapture:a,attachedListener:b,cleanup:u}),g(this._fragmentFiber.child,!1,vM,t,b,s)}this._eventListeners=f}};function vM(t,n,a,s){return M(t).addEventListener(n,a,s),!1}gi.prototype.removeEventListener=function(t,n,a){var s=this._eventListeners;if(s!==null&&(n=Lv(s,t,n,a),n!==-1)){var u=s[n];a=u.attachedListener;var f=u.cleanup;u=ks(u.optionsOrUseCapture),g(this._fragmentFiber.child,!1,_M,t,a,u),s.splice(n,1),f!==null&&f()}};function _M(t,n,a,s){return M(t).removeEventListener(n,a,s),!1}function ks(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function Nv(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function Lv(t,n,a,s){if(t.length===0)return-1;s=Nv(s);for(var u=0;u<t.length;u++){var f=t[u];if(f.type===n&&f.listener===a&&Nv(f.optionsOrUseCapture)===s)return u}return-1}gi.prototype.dispatchEvent=function(t){var n=y(this._fragmentFiber);if(n===null)return!0;n=M(n);var a=this._eventListeners;if(a!==null&&0<a.length||!t.bubbles){var s=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var u=0;u<a.length;u++){var f=a[u];s.addEventListener(f.type,f.attachedListener,ks(f.optionsOrUseCapture))}if(n.appendChild(s),t=s.dispatchEvent(t),a)for(u=0;u<a.length;u++)f=a[u],s.removeEventListener(f.type,f.attachedListener,ks(f.optionsOrUseCapture));return n.removeChild(s),t}return n.dispatchEvent(t)},gi.prototype.focus=function(t){g(this._fragmentFiber.child,!0,Ov,t,void 0,void 0)};function Ov(t,n){return t.tag===6?!1:(t=M(t),DM(t,n))}gi.prototype.focusLast=function(t){var n=[];g(this._fragmentFiber.child,!0,$h,n,void 0,void 0);for(var a=n.length-1;0<=a&&!Ov(n[a],t);a--);};function $h(t,n){return n.push(t),!1}gi.prototype.blur=function(){var t=y(this._fragmentFiber);t!==null&&(t=M(t),t=ll(t).activeElement,t!==null&&g(this._fragmentFiber.child,!1,yM,t,void 0,void 0))};function yM(t,n){return t.tag===6?!1:(t=M(t),t===n||t.contains(n)?(n.blur(),!0):!1)}gi.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),g(this._fragmentFiber.child,!1,xM,t,void 0,void 0)};function xM(t,n){return t.tag===6||(t=M(t),n.observe(t)),!1}gi.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),g(this._fragmentFiber.child,!1,SM,t,void 0,void 0);for(var a=n=0;a<Bi.length;a++){var s=Bi[a];s.fragmentInstance===this&&s.observer===t?t.unobserve(s.instance):Bi[n++]=s}Bi.length=n}};function SM(t,n){return t.tag===6||(t=M(t),n.unobserve(t)),!1}var Bi=[],td=!1;function MM(t,n,a){Bi.push({fragmentInstance:t,observer:n,instance:a}),td||(td=!0,UM(function(){td=!1;var s=Bi;Bi=[];for(var u=0;u<s.length;u++){var f=s[u];f.observer.unobserve(f.instance)}}))}gi.prototype.getClientRects=function(){var t=[];return g(this._fragmentFiber.child,!1,EM,t,void 0,void 0),t};function EM(t,n){if(t.tag===6){t=t.stateNode;var a=t.ownerDocument.createRange();a.selectNodeContents(t),n.push.apply(n,a.getClientRects())}else t=M(t),n.push.apply(n,t.getClientRects());return!1}gi.prototype.getRootNode=function(t){var n=y(this._fragmentFiber);return n===null?this:M(n).getRootNode(t)},gi.prototype.compareDocumentPosition=function(t){var n=y(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];g(this._fragmentFiber.child,!1,$h,a,void 0,void 0);var s=M(n);if(a.length===0){if(a=s,S(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var u=s=a.compareDocumentPosition(t);return a===t?u=Node.DOCUMENT_POSITION_CONTAINS:s&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?u=Node.DOCUMENT_POSITION_PRECEDING:(t=M(a).compareDocumentPosition(t),u=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=M(a[0]),u=M(a[a.length-1]);var f=S(this._fragmentFiber)?n.parentElement:s;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;s=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(t),b=u.compareDocumentPosition(t),z=_&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=s&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=s&&n===t||f&&u===t||z||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!s&&n===t||!f&&u===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||TM(n,this._fragmentFiber,a[0],a[a.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function TM(t,n,a,s,u){var f=Jt(u);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)t:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break t}f=f.return}a=!1}return a}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=u.ownerDocument,u===f||u===f.documentElement||u===f.body;t:{for(f=n,n=y(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break t}f=f.return}f=!1}return f}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=V(a,f,$),n===null?n=!1:(g(n,!0,O,f,a),f=x,x=null,n=f!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===s)&&(n=V(s,f,$),n===null?n=!1:(g(n,!0,U,f,s),f=x,I=x=null,n=f!==null)),n):!1}function zv(t,n){var a=t.ownerDocument.createRange();a.selectNodeContents(t),t=a.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}gi.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(r(566));var n=[];g(this._fragmentFiber.child,!1,$h,n,void 0,void 0);var a=t!==!1;if(n.length===0){var s=T(this._fragmentFiber);if(s=a?s[1]||s[0]||y(this._fragmentFiber):s[0]||s[1],s===null)return;if(s.tag===6){t=M(s),zv(t,a);return}if(s=M(s),s.nodeType!==9){if(s.nodeType===11){a="host"in s?s.host:null,a!==null&&a.scrollIntoView(t);return}s.scrollIntoView(t)}}for(s=a?n.length-1:0;s!==(a?-1:n.length);){var u=n[s];u.tag===6?(u=M(u),zv(u,a)):M(u).scrollIntoView(t),s+=a?-1:1}};function bM(t,n){return t=M(t),Pv(t,n),!1}function Pv(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function Iv(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.addEventListener(u.type,u.attachedListener,ks(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,b=0;b<Bi.length;b++){var z=Bi[b];(z.fragmentInstance!==n||z.observer!==f||z.instance!==t)&&(Bi[_++]=z)}Bi.length=_,f.observe(t)}),Pv(t,n))}function AM(t,n){var a=n._eventListeners;if(a!==null)for(var s=0;s<a.length;s++){var u=a[s];t.removeEventListener(u.type,u.attachedListener,ks(u.optionsOrUseCapture))}t.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?MM(n,f,t):f.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function ed(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":ed(a),_e(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}t.removeChild(a)}}function RM(t,n,a,s){for(;t.nodeType===1;){var u=a;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!s&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(s){if(!t[Ye])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(f=t.getAttribute("rel"),f==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(f!==u.rel||t.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||t.getAttribute("title")!==(u.title==null?null:u.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(f=t.getAttribute("src"),(f!==(u.src==null?null:u.src)||t.getAttribute("type")!==(u.type==null?null:u.type)||t.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&f&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var f=u.name==null?null:""+u.name;if(u.type==="hidden"&&t.getAttribute("name")===f)return t}else return t;if(t=Ri(t.nextSibling),t===null)break}return null}function CM(t,n,a){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!a||(t=Ri(t.nextSibling),t===null))return null;return t}function Bv(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=Ri(t.nextSibling),t===null))return null;return t}function nd(t){return t.data==="$?"||t.data==="$~"}function id(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function wM(t,n){var a=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||a.readyState!=="loading")n();else{var s=function(){n(),a.removeEventListener("DOMContentLoaded",s)};a.addEventListener("DOMContentLoaded",s),t._reactRetry=s}}function Ri(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var ad=null;function Fv(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="/$"||a==="/&"){if(n===0)return Ri(t.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}t=t.nextSibling}return null}function Hv(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var a=t.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return t;n--}else a!=="/$"&&a!=="/&"||n++}t=t.previousSibling}return null}function DM(t,n){function a(){s=!0}if(t.ownerDocument.activeElement===t)return!0;var s=!1;try{t.ownerDocument.addEventListener("focus",a,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",a,!0)}return s}function UM(t){Av(function(){Av(function(n){return t(n)})})}function Gv(t,n,a){switch(n=ll(a),t){case"html":if(t=n.documentElement,!t)throw Error(r(452));return t;case"head":if(t=n.head,!t)throw Error(r(453));return t;case"body":if(t=n.body,!t)throw Error(r(454));return t;default:throw Error(r(451))}}function Vv(t,n,a){for(var s in a){var u=a[s];a.hasOwnProperty(s)&&u!=null&&qe(t,n,s,null,sM,u)}a.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Zi&&(t.onclick=null),_e(t)}function rd(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);_e(t)}var Ci=new Map,Xv=new Set;function ul(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Ta=Gt.d;Gt.d={f:NM,r:LM,D:OM,C:zM,L:PM,m:IM,X:FM,S:BM,M:HM};function NM(){var t=Ta.f(),n=Xu();return t||n}function LM(t){var n=Ke(t);n!==null&&n.tag===5&&n.type==="form"?qg(n):Ta.r(t)}var qs=typeof document>"u"?null:document;function kv(t,n,a){var s=qs;if(s&&typeof n=="string"&&n){var u=ti(n);u='link[rel="'+t+'"][href="'+u+'"]',typeof a=="string"&&(u+='[crossorigin="'+a+'"]'),Xv.has(u)||(Xv.add(u),t={rel:t,crossOrigin:a,href:n},s.querySelector(u)===null&&(n=s.createElement("link"),In(n,"link",t),We(n),s.head.appendChild(n)))}}function OM(t){Ta.D(t),kv("dns-prefetch",t,null)}function zM(t,n){Ta.C(t,n),kv("preconnect",t,n)}function PM(t,n,a){Ta.L(t,n,a);var s=qs;if(s&&t&&n){var u='link[rel="preload"][as="'+ti(n)+'"]';n==="image"&&a&&a.imageSrcSet?(u+='[imagesrcset="'+ti(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(u+='[imagesizes="'+ti(a.imageSizes)+'"]')):u+='[href="'+ti(t)+'"]';var f=u;switch(n){case"style":f=Ys(t);break;case"script":f=Ws(t)}if(!(Ci.has(f)||(t=P({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:t,as:n},a),Ci.set(f,t),s.querySelector(u)!==null||n==="style"&&s.querySelector(cl(f))||n==="script"&&s.querySelector(fl(f))))){var _=s.createElement("link");In(_,"link",t),n==="style"&&(_[Ve]=!0,_.onload=_.onerror=function(){rn(_)}),We(_),s.head.appendChild(_)}}}function IM(t,n){Ta.m(t,n);var a=qs;if(a&&t){var s=n&&typeof n.as=="string"?n.as:"script",u='link[rel="modulepreload"][as="'+ti(s)+'"][href="'+ti(t)+'"]',f=u;switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=Ws(t)}if(!Ci.has(f)&&(t=P({rel:"modulepreload",href:t},n),Ci.set(f,t),a.querySelector(u)===null)){switch(s){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(fl(f)))return}s=a.createElement("link"),In(s,"link",t),We(s),a.head.appendChild(s)}}}function BM(t,n,a){Ta.S(t,n,a);var s=qs;if(s&&t){var u=mn(s).hoistableStyles,f=Ys(t);n=n||"default";var _=u.get(f);if(!_){var b={loading:0,preload:null};if(_=s.querySelector(cl(f)))b.loading=5;else{t=P({rel:"stylesheet",href:t,"data-precedence":n},a),(a=Ci.get(f))&&sd(t,a);var z=_=s.createElement("link");We(z),In(z,"link",t),z._p=new Promise(function(Q,lt){z.onload=Q,z.onerror=lt}),z.addEventListener("load",function(){b.loading|=1}),z.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Ku(_,n,s)}_={type:"stylesheet",instance:_,count:1,state:b},u.set(f,_)}}}function FM(t,n){Ta.X(t,n);var a=qs;if(a&&t){var s=mn(a).hoistableScripts,u=Ws(t),f=s.get(u);f||(f=a.querySelector(fl(u)),f||(t=P({src:t,async:!0},n),(n=Ci.get(u))&&od(t,n),f=a.createElement("script"),We(f),In(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function HM(t,n){Ta.M(t,n);var a=qs;if(a&&t){var s=mn(a).hoistableScripts,u=Ws(t),f=s.get(u);f||(f=a.querySelector(fl(u)),f||(t=P({src:t,async:!0,type:"module"},n),(n=Ci.get(u))&&od(t,n),f=a.createElement("script"),We(f),In(f,"link",t),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},s.set(u,f))}}function qv(t,n,a,s){var u=(u=D.current)?ul(u):null;if(!u)throw Error(r(446));switch(t){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Ys(a.href),n=mn(u).hoistableStyles,s=n.get(a),s||(s={type:"style",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){t=Ys(a.href);var f=mn(u).hoistableStyles,_=f.get(t);if(_||(u=u.ownerDocument||u,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(t,_),(f=u.querySelector(cl(t)))?f._p||(_.instance=f,_.state.loading=5):(f=Ci.get(t),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Ci.set(t,f)),GM(u,t,f,_.state))),n&&s===null)throw Error(r(528,""));return _}if(n&&s!==null)throw Error(r(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=Ws(a),n=mn(u).hoistableScripts,s=n.get(a),s||(s={type:"script",instance:null,count:0,state:null},n.set(a,s)),s):{type:"void",instance:null,count:0,state:null};default:throw Error(r(444,t))}}function Ys(t){return'href="'+ti(t)+'"'}function cl(t){return'link[rel="stylesheet"]['+t+"]"}function Yv(t){return P({},t,{"data-precedence":t.precedence,precedence:null})}function GM(t,n,a,s){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Ve]!==!0){s.loading=1;return}}else n=t.createElement("link"),n[Ve]=!0,n.onload=n.onerror=rn.bind(null,n),In(n,"link",a),We(n),t.head.appendChild(n);s.preload=n,n.addEventListener("load",function(){return s.loading|=1}),n.addEventListener("error",function(){return s.loading|=2})}function Ws(t){return'[src="'+ti(t)+'"]'}function fl(t){return"script[async]"+t}function Wv(t,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var s=t.querySelector('style[data-href~="'+ti(a.href)+'"]');if(s)return n.instance=s,We(s),s;var u=P({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return s=(t.ownerDocument||t).createElement("style"),We(s),In(s,"style",u),Ku(s,a.precedence,t),n.instance=s;case"stylesheet":u=Ys(a.href);var f=t.querySelector(cl(u));if(f)return n.state.loading|=4,n.instance=f,We(f),f;s=Yv(a),(u=Ci.get(u))&&sd(s,u),f=(t.ownerDocument||t).createElement("link"),We(f);var _=f;return _._p=new Promise(function(b,z){_.onload=b,_.onerror=z}),In(f,"link",s),n.state.loading|=4,Ku(f,a.precedence,t),n.instance=f;case"script":return f=Ws(a.src),(u=t.querySelector(fl(f)))?(n.instance=u,We(u),u):(s=a,(u=Ci.get(f))&&(s=P({},a),od(s,u)),t=t.ownerDocument||t,u=t.createElement("script"),We(u),In(u,"link",s),t.head.appendChild(u),n.instance=u);case"void":return null;default:throw Error(r(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(s=n.instance,n.state.loading|=4,Ku(s,a.precedence,t));return n.instance}function Ku(t,n,a){for(var s=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=s.length?s[s.length-1]:null,f=u,_=0;_<s.length;_++){var b=s[_];if(b.dataset.precedence===n)f=b;else if(f!==u)break}f?f.parentNode.insertBefore(t,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(t,n.firstChild))}function sd(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function od(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Qu=null;function Zv(t,n,a){if(Qu===null){var s=new Map,u=Qu=new Map;u.set(a,s)}else u=Qu,s=u.get(a),s||(s=new Map,u.set(a,s));if(s.has(t))return s;for(s.set(t,null),a=a.getElementsByTagName(t),u=0;u<a.length;u++){var f=a[u];if(!(f[Ye]||f[Ut]||t==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=t+_;var b=s.get(_);b?b.push(f):s.set(_,[f])}}return s}function ld(t,n,a){t=t.ownerDocument||t,t.head.insertBefore(a,n==="title"?t.querySelector("head > title"):null)}function VM(t,n,a){if(a===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function jv(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function Kv(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function Qv(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function Jv(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=Qv(n),t.suspenseyImages.push(n)),t=qM.bind(t),n.decode().then(t,t))}function XM(t,n,a,s){if(a.type==="stylesheet"&&(typeof s.media!="string"||matchMedia(s.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var u=Ys(s.href),f=n.querySelector(cl(u));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=hl.bind(t),n.then(t,t)),a.state.loading|=4,a.instance=f,We(f);return}f=n.ownerDocument||n,s=Yv(s),(u=Ci.get(u))&&sd(s,u),f=f.createElement("link"),We(f);var _=f;_._p=new Promise(function(b,z){_.onload=b,_.onerror=z}),In(f,"link",s),a.instance=f}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(t.count++,a=hl.bind(t),n.addEventListener("load",a),n.addEventListener("error",a))}}var Ju=0;function kM(t,n){return t.stylesheets&&t.count===0&&tc(t,t.stylesheets),0<t.count||0<t.imgCount?function(a){var s=setTimeout(function(){if(t.stylesheets&&tc(t,t.stylesheets),t.unsuspend){var f=t.unsuspend;t.unsuspend=null,f()}},6e4+n);0<t.imgBytes&&Ju===0&&(Ju=62500*lM());var u=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&tc(t,t.stylesheets),t.unsuspend)){var f=t.unsuspend;t.unsuspend=null,f()}},(t.imgBytes>Ju?50:800)+n);return t.unsuspend=a,function(){t.unsuspend=null,clearTimeout(s),clearTimeout(u)}}:null}function $v(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)tc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function hl(){this.count--,$v(this)}function qM(){this.imgCount--,$v(this)}var $u=null;function tc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,$u=new Map,n.forEach(YM,t),$u=null,hl.call(t))}function YM(t,n){if(!(n.state.loading&4)){var a=$u.get(t);if(a)var s=a.get(null);else{a=new Map,$u.set(t,a);for(var u=t.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<u.length;f++){var _=u[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),s=_)}s&&a.set(null,s)}u=n.instance,_=u.getAttribute("data-precedence"),f=a.get(_)||s,f===s&&a.set(null,u),a.set(_,u),this.count++,s=hl.bind(this),u.addEventListener("load",s),u.addEventListener("error",s),f?f.parentNode.insertBefore(u,f.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(u,t.firstChild)),n.state.loading|=4}}var Zs={$$typeof:ut,Provider:null,Consumer:null,_currentValue:oe,_currentValue2:oe,_threadCount:0};function WM(t,n,a,s,u,f,_,b,z){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Ga(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Ga(0),this.hiddenUpdates=Ga(null),this.identifierPrefix=s,this.onUncaughtError=u,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=z,this.transitionTypes=null,this.incompleteTransitions=new Map}function t_(t,n,a,s,u,f,_,b,z,Q,lt,St){return t=new WM(t,n,a,_,z,Q,lt,St,b),n=1,f===!0&&(n|=24),f=ei(3,null,null,n),t.current=f,f.stateNode=t,n=Ef(),n.refCount++,t.pooledCache=n,n.refCount++,f.memoizedState={element:s,isDehydrated:a,cache:n},Rf(f),t}function e_(t){return t?(t=xs,t):xs}function n_(t,n,a,s,u,f){u=e_(u),s.context===null?s.context=u:s.pendingContext=u,s=Ka(n),s.payload={element:a},f=f===void 0?null:f,f!==null&&(s.callback=f),a=Qa(t,s,n),a!==null&&(ri(a,t,n),Xo(a,t,n))}function i_(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var a=t.retryLane;t.retryLane=a!==0&&a<n?a:n}}function ud(t,n){i_(t,n),(t=t.alternate)&&i_(t,n)}function a_(t){if(t.tag===13||t.tag===31){var n=Dr(t,67108864);n!==null&&ri(n,t,67108864),ud(t,67108864)}}function r_(t){if(t.tag===13||t.tag===31){var n=mi();n=rt(n);var a=Dr(t,n);a!==null&&ri(a,t,n),ud(t,n)}}var js=!0;function ZM(t,n,a,s){var u=wt.T;wt.T=null;var f=Gt.p;try{Gt.p=2,cd(t,n,a,s)}finally{Gt.p=f,wt.T=u}}function jM(t,n,a,s){var u=wt.T;wt.T=null;var f=Gt.p;try{Gt.p=8,cd(t,n,a,s)}finally{Gt.p=f,wt.T=u}}function cd(t,n,a,s){if(js){var u=fd(s);if(u===null)qh(t,n,s,ec,a),o_(t,s);else if(QM(u,t,n,a,s))s.stopPropagation();else if(o_(t,s),n&4&&-1<KM.indexOf(t)){for(;u!==null;){var f=Ke(u);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=ui(f.pendingLanes);if(_!==0){var b=f;for(b.pendingLanes|=2,b.entangledLanes|=2;_;){var z=1<<31-Tn(_);b.entanglements[1]|=z,_&=~z}aa(f),(Ie&6)===0&&(Hu=X()+500,rl(0))}}break;case 31:case 13:b=Dr(f,2),b!==null&&ri(b,f,2),Xu(),ud(f,2)}if(f=fd(s),f===null&&qh(t,n,s,ec,a),f===u)break;u=f}u!==null&&s.stopPropagation()}else qh(t,n,s,null,a)}}function fd(t){return t=jc(t),hd(t)}var ec=null;function hd(t){if(ec=null,t=Jt(t),t!==null){var n=c(t);if(n===null)t=null;else{var a=n.tag;if(a===13){if(t=h(n),t!==null)return t;t=null}else if(a===31){if(t=d(n),t!==null)return t;t=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return ec=t,null}function s_(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(Vt()){case mt:return 2;case Tt:return 8;case It:case Ft:return 32;case ce:return 268435456;default:return 32}default:return 32}}var dd=!1,ur=null,cr=null,fr=null,dl=new Map,pl=new Map,hr=[],KM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function o_(t,n){switch(t){case"focusin":case"focusout":ur=null;break;case"dragenter":case"dragleave":cr=null;break;case"mouseover":case"mouseout":fr=null;break;case"pointerover":case"pointerout":dl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":pl.delete(n.pointerId)}}function ml(t,n,a,s,u,f){return t===null||t.nativeEvent!==f?(t={blockedOn:n,domEventName:a,eventSystemFlags:s,nativeEvent:f,targetContainers:[u]},n!==null&&(n=Ke(n),n!==null&&a_(n)),t):(t.eventSystemFlags|=s,n=t.targetContainers,u!==null&&n.indexOf(u)===-1&&n.push(u),t)}function QM(t,n,a,s,u){switch(n){case"focusin":return ur=ml(ur,t,n,a,s,u),!0;case"dragenter":return cr=ml(cr,t,n,a,s,u),!0;case"mouseover":return fr=ml(fr,t,n,a,s,u),!0;case"pointerover":var f=u.pointerId;return dl.set(f,ml(dl.get(f)||null,t,n,a,s,u)),!0;case"gotpointercapture":return f=u.pointerId,pl.set(f,ml(pl.get(f)||null,t,n,a,s,u)),!0}return!1}function l_(t){var n=Jt(t.target);if(n!==null){var a=c(n);if(a!==null){if(n=a.tag,n===13){if(n=h(a),n!==null){t.blockedOn=n,Rt(t.priority,function(){r_(a)});return}}else if(n===31){if(n=d(a),n!==null){t.blockedOn=n,Rt(t.priority,function(){r_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){t.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}t.blockedOn=null}function nc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var a=fd(t.nativeEvent);if(a===null){a=t.nativeEvent;var s=new a.constructor(a.type,a);Zc=s,a.target.dispatchEvent(s),Zc=null}else return n=Ke(a),n!==null&&a_(n),t.blockedOn=a,!1;n.shift()}return!0}function u_(t,n,a){nc(t)&&a.delete(n)}function JM(){dd=!1,ur!==null&&nc(ur)&&(ur=null),cr!==null&&nc(cr)&&(cr=null),fr!==null&&nc(fr)&&(fr=null),dl.forEach(u_),pl.forEach(u_)}function ic(t,n){t.blockedOn===n&&(t.blockedOn=null,dd||(dd=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,JM)))}var ac=null;function c_(t){ac!==t&&(ac=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){ac===t&&(ac=null);for(var n=0;n<t.length;n+=3){var a=t[n],s=t[n+1],u=t[n+2];if(typeof s!="function"){if(hd(s||a)===null)continue;break}var f=Ke(a);f!==null&&(t.splice(n,3),n-=3,Zf(f,{pending:!0,data:u,method:a.method,action:s},s,u))}}))}function Ks(t){function n(z){return ic(z,t)}ur!==null&&ic(ur,t),cr!==null&&ic(cr,t),fr!==null&&ic(fr,t),dl.forEach(n),pl.forEach(n);for(var a=0;a<hr.length;a++){var s=hr[a];s.blockedOn===t&&(s.blockedOn=null)}for(;0<hr.length&&(a=hr[0],a.blockedOn===null);)l_(a),a.blockedOn===null&&hr.shift();if(a=(t.ownerDocument||t).$$reactFormReplay,a!=null)for(s=0;s<a.length;s+=3){var u=a[s],f=a[s+1],_=u[zt]||null;if(typeof f=="function")_||c_(a);else if(_){var b=null;if(f&&f.hasAttribute("formAction")){if(u=f,_=f[zt]||null)b=_.formAction;else if(hd(u)!==null)continue}else b=_.action;typeof b=="function"?a[s+1]=b:(a.splice(s,3),s-=3),c_(a)}}}function f_(){function t(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return u=_})},focusReset:"manual",scroll:"manual"})}function n(){u!==null&&(u(),u=null),s||setTimeout(a,20)}function a(){if(!s&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var s=!1,u=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){s=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),u!==null&&(u(),u=null)}}}function pd(t){this._internalRoot=t}rc.prototype.render=pd.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(r(409));var a=n.current,s=mi();n_(a,s,t,n,null,null)},rc.prototype.unmount=pd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;n_(t.current,2,null,t,null,null),Xu(),n[$t]=null}};function rc(t){this._internalRoot=t}rc.prototype.unstable_scheduleHydration=function(t){if(t){var n=K();t={blockedOn:null,target:t,priority:n};for(var a=0;a<hr.length&&n!==0&&n<hr[a].priority;a++);hr.splice(a,0,t),a===0&&l_(t)}};var h_=e.version;if(h_!=="19.3.1")throw Error(r(527,h_,"19.3.1"));Gt.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(r(188)):(t=Object.keys(t).join(","),Error(r(268,t)));return t=m(n),t=t!==null?v(t):null,t=t===null?null:t.stateNode,t};var $M={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:wt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var sc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!sc.isDisabled&&sc.supportsFiber)try{he=sc.inject($M),Be=sc}catch{}}return vl.createRoot=function(t,n){if(!l(t))throw Error(r(299));var a=!1,s="",u=e0,f=n0,_=i0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onUncaughtError!==void 0&&(u=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=t_(t,1,!1,null,null,a,s,null,u,f,_,f_),t[$t]=n.current,kh(t),new pd(n)},vl.hydrateRoot=function(t,n,a){if(!l(t))throw Error(r(299));var s=!1,u="",f=e0,_=n0,b=i0,z=null;return a!=null&&(a.unstable_strictMode===!0&&(s=!0),a.identifierPrefix!==void 0&&(u=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(b=a.onRecoverableError),a.formState!==void 0&&(z=a.formState)),n=t_(t,1,!0,n,a??null,s,u,z,f,_,b,f_),n.context=e_(null),a=n.current,s=mi(),s=rt(s),u=Ka(s),u.callback=null,Qa(a,u,s),a=s,n.current.lanes=a,ee(n,a),aa(n),t[$t]=n.current,kh(t),new rc(n)},vl.version="19.3.1",vl}var M_;function uE(){if(M_)return vd.exports;M_=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),vd.exports=lE(),vd.exports}var cE=uE();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const jp="175",fE=0,E_=1,hE=2,Ny=1,Ly=2,Ua=3,Er=0,li=1,Na=2,Sr=0,po=1,T_=2,b_=3,A_=4,dE=5,ns=100,pE=101,mE=102,gE=103,vE=104,_E=200,yE=201,xE=202,SE=203,ip=204,ap=205,ME=206,EE=207,TE=208,bE=209,AE=210,RE=211,CE=212,wE=213,DE=214,rp=0,sp=1,op=2,go=3,lp=4,up=5,cp=6,fp=7,Oy=0,UE=1,NE=2,Mr=0,LE=1,OE=2,zE=3,zy=4,PE=5,IE=6,BE=7,Py=300,vo=301,_o=302,hp=303,dp=304,Xc=306,pp=1e3,as=1001,mp=1002,ki=1003,FE=1004,oc=1005,sa=1006,Sd=1007,rs=1008,Ba=1009,Iy=1010,By=1011,Dl=1012,Kp=1013,os=1014,La=1015,Il=1016,Qp=1017,Jp=1018,Ul=1020,Fy=35902,Hy=1021,Gy=1022,Xi=1023,Vy=1024,Xy=1025,Nl=1026,Ll=1027,ky=1028,$p=1029,qy=1030,tm=1031,em=1033,Nc=33776,Lc=33777,Oc=33778,zc=33779,gp=35840,vp=35841,_p=35842,yp=35843,xp=36196,Sp=37492,Mp=37496,Ep=37808,Tp=37809,bp=37810,Ap=37811,Rp=37812,Cp=37813,wp=37814,Dp=37815,Up=37816,Np=37817,Lp=37818,Op=37819,zp=37820,Pp=37821,Pc=36492,Ip=36494,Bp=36495,Yy=36283,Fp=36284,Hp=36285,Gp=36286,HE=3200,GE=3201,Wy=0,VE=1,xr="",oi="srgb",yo="srgb-linear",Fc="linear",je="srgb",Qs=7680,R_=519,XE=512,kE=513,qE=514,Zy=515,YE=516,WE=517,ZE=518,jE=519,C_=35044,w_="300 es",Oa=2e3,Hc=2001;class Mo{addEventListener(e,i){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(i)===-1&&r[e].push(i)}hasEventListener(e,i){const r=this._listeners;return r===void 0?!1:r[e]!==void 0&&r[e].indexOf(i)!==-1}removeEventListener(e,i){const r=this._listeners;if(r===void 0)return;const l=r[e];if(l!==void 0){const c=l.indexOf(i);c!==-1&&l.splice(c,1)}}dispatchEvent(e){const i=this._listeners;if(i===void 0)return;const r=i[e.type];if(r!==void 0){e.target=this;const l=r.slice(0);for(let c=0,h=l.length;c<h;c++)l[c].call(this,e);e.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Md=Math.PI/180,Vp=180/Math.PI;function Eo(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[e&255]+Xn[e>>8&255]+"-"+Xn[e>>16&15|64]+Xn[e>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[r&255]+Xn[r>>8&255]+Xn[r>>16&255]+Xn[r>>24&255]).toLowerCase()}function Te(o,e,i){return Math.max(e,Math.min(i,o))}function KE(o,e){return(o%e+e)%e}function Ed(o,e,i){return(1-i)*o+i*e}function _l(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return o/4294967295;case Uint16Array:return o/65535;case Uint8Array:return o/255;case Int32Array:return Math.max(o/2147483647,-1);case Int16Array:return Math.max(o/32767,-1);case Int8Array:return Math.max(o/127,-1);default:throw new Error("Invalid component type.")}}function si(o,e){switch(e.constructor){case Float32Array:return o;case Uint32Array:return Math.round(o*4294967295);case Uint16Array:return Math.round(o*65535);case Uint8Array:return Math.round(o*255);case Int32Array:return Math.round(o*2147483647);case Int16Array:return Math.round(o*32767);case Int8Array:return Math.round(o*127);default:throw new Error("Invalid component type.")}}class qt{constructor(e=0,i=0){qt.prototype.isVector2=!0,this.x=e,this.y=i}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,i){return this.x=e,this.y=i,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const i=this.x,r=this.y,l=e.elements;return this.x=l[0]*i+l[3]*r+l[6],this.y=l[1]*i+l[4]*r+l[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y;return i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this}rotateAround(e,i){const r=Math.cos(i),l=Math.sin(i),c=this.x-e.x,h=this.y-e.y;return this.x=c*r-h*l+e.x,this.y=c*l+h*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ye{constructor(e,i,r,l,c,h,d,p,m){ye.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,p,m)}set(e,i,r,l,c,h,d,p,m){const v=this.elements;return v[0]=e,v[1]=l,v[2]=d,v[3]=i,v[4]=c,v[5]=p,v[6]=r,v[7]=h,v[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],this}extractBasis(e,i,r){return e.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const i=e.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[3],p=r[6],m=r[1],v=r[4],g=r[7],y=r[2],S=r[5],T=r[8],R=l[0],M=l[3],x=l[6],I=l[1],O=l[4],U=l[7],$=l[2],V=l[5],P=l[8];return c[0]=h*R+d*I+p*$,c[3]=h*M+d*O+p*V,c[6]=h*x+d*U+p*P,c[1]=m*R+v*I+g*$,c[4]=m*M+v*O+g*V,c[7]=m*x+v*U+g*P,c[2]=y*R+S*I+T*$,c[5]=y*M+S*O+T*V,c[8]=y*x+S*U+T*P,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[3]*=e,i[6]*=e,i[1]*=e,i[4]*=e,i[7]*=e,i[2]*=e,i[5]*=e,i[8]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8];return i*h*v-i*d*m-r*c*v+r*d*p+l*c*m-l*h*p}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],g=v*h-d*m,y=d*p-v*c,S=m*c-h*p,T=i*g+r*y+l*S;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const R=1/T;return e[0]=g*R,e[1]=(l*m-v*r)*R,e[2]=(d*r-l*h)*R,e[3]=y*R,e[4]=(v*i-l*p)*R,e[5]=(l*c-d*i)*R,e[6]=S*R,e[7]=(r*p-m*i)*R,e[8]=(h*i-r*c)*R,this}transpose(){let e;const i=this.elements;return e=i[1],i[1]=i[3],i[3]=e,e=i[2],i[2]=i[6],i[6]=e,e=i[5],i[5]=i[7],i[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const i=this.elements;return e[0]=i[0],e[1]=i[3],e[2]=i[6],e[3]=i[1],e[4]=i[4],e[5]=i[7],e[6]=i[2],e[7]=i[5],e[8]=i[8],this}setUvTransform(e,i,r,l,c,h,d){const p=Math.cos(c),m=Math.sin(c);return this.set(r*p,r*m,-r*(p*h+m*d)+h+e,-l*m,l*p,-l*(-m*h+p*d)+d+i,0,0,1),this}scale(e,i){return this.premultiply(Td.makeScale(e,i)),this}rotate(e){return this.premultiply(Td.makeRotation(-e)),this}translate(e,i){return this.premultiply(Td.makeTranslation(e,i)),this}makeTranslation(e,i){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,i,0,0,1),this}makeRotation(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,r,i,0,0,0,1),this}makeScale(e,i){return this.set(e,0,0,0,i,0,0,0,1),this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<9;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<9;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Td=new ye;function jy(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Gc(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function QE(){const o=Gc("canvas");return o.style.display="block",o}const D_={};function Ic(o){o in D_||(D_[o]=!0,console.warn(o))}function JE(o,e,i){return new Promise(function(r,l){function c(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(c,i);break;default:r()}}setTimeout(c,i)})}function $E(o){const e=o.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function t1(o){const e=o.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const U_=new ye().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),N_=new ye().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function e1(){const o={enabled:!0,workingColorSpace:yo,spaces:{},convert:function(l,c,h){return this.enabled===!1||c===h||!c||!h||(this.spaces[c].transfer===je&&(l.r=Pa(l.r),l.g=Pa(l.g),l.b=Pa(l.b)),this.spaces[c].primaries!==this.spaces[h].primaries&&(l.applyMatrix3(this.spaces[c].toXYZ),l.applyMatrix3(this.spaces[h].fromXYZ)),this.spaces[h].transfer===je&&(l.r=mo(l.r),l.g=mo(l.g),l.b=mo(l.b))),l},fromWorkingColorSpace:function(l,c){return this.convert(l,this.workingColorSpace,c)},toWorkingColorSpace:function(l,c){return this.convert(l,c,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===xr?Fc:this.spaces[l].transfer},getLuminanceCoefficients:function(l,c=this.workingColorSpace){return l.fromArray(this.spaces[c].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,c,h){return l.copy(this.spaces[c].toXYZ).multiply(this.spaces[h].fromXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],r=[.3127,.329];return o.define({[yo]:{primaries:e,whitePoint:r,transfer:Fc,toXYZ:U_,fromXYZ:N_,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:oi},outputColorSpaceConfig:{drawingBufferColorSpace:oi}},[oi]:{primaries:e,whitePoint:r,transfer:je,toXYZ:U_,fromXYZ:N_,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:oi}}}),o}const ze=e1();function Pa(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function mo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Js;class n1{static getDataURL(e,i="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let r;if(e instanceof HTMLCanvasElement)r=e;else{Js===void 0&&(Js=Gc("canvas")),Js.width=e.width,Js.height=e.height;const l=Js.getContext("2d");e instanceof ImageData?l.putImageData(e,0,0):l.drawImage(e,0,0,e.width,e.height),r=Js}return r.toDataURL(i)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const i=Gc("canvas");i.width=e.width,i.height=e.height;const r=i.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const l=r.getImageData(0,0,e.width,e.height),c=l.data;for(let h=0;h<c.length;h++)c[h]=Pa(c[h]/255)*255;return r.putImageData(l,0,0),i}else if(e.data){const i=e.data.slice(0);for(let r=0;r<i.length;r++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[r]=Math.floor(Pa(i[r]/255)*255):i[r]=Pa(i[r]);return{data:i,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let i1=0;class nm{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Eo(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},l=this.data;if(l!==null){let c;if(Array.isArray(l)){c=[];for(let h=0,d=l.length;h<d;h++)l[h].isDataTexture?c.push(bd(l[h].image)):c.push(bd(l[h]))}else c=bd(l);r.url=c}return i||(e.images[this.uuid]=r),r}}function bd(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?n1.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let a1=0;class Jn extends Mo{constructor(e=Jn.DEFAULT_IMAGE,i=Jn.DEFAULT_MAPPING,r=as,l=as,c=sa,h=rs,d=Xi,p=Ba,m=Jn.DEFAULT_ANISOTROPY,v=xr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Eo(),this.name="",this.source=new nm(e),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=r,this.wrapT=l,this.magFilter=c,this.minFilter=h,this.anisotropy=m,this.format=d,this.internalFormat=null,this.type=p,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ye,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=v,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const i=e===void 0||typeof e=="string";if(!i&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),i||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Py)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pp:e.x=e.x-Math.floor(e.x);break;case as:e.x=e.x<0?0:1;break;case mp:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pp:e.y=e.y-Math.floor(e.y);break;case as:e.y=e.y<0?0:1;break;case mp:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Jn.DEFAULT_IMAGE=null;Jn.DEFAULT_MAPPING=Py;Jn.DEFAULT_ANISOTROPY=1;class pn{constructor(e=0,i=0,r=0,l=1){pn.prototype.isVector4=!0,this.x=e,this.y=i,this.z=r,this.w=l}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,i,r,l){return this.x=e,this.y=i,this.z=r,this.w=l,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this.w=e.w+i.w,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this.w+=e.w*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this.w=e.w-i.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=this.w,h=e.elements;return this.x=h[0]*i+h[4]*r+h[8]*l+h[12]*c,this.y=h[1]*i+h[5]*r+h[9]*l+h[13]*c,this.z=h[2]*i+h[6]*r+h[10]*l+h[14]*c,this.w=h[3]*i+h[7]*r+h[11]*l+h[15]*c,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const i=Math.sqrt(1-e.w*e.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/i,this.y=e.y/i,this.z=e.z/i),this}setAxisAngleFromRotationMatrix(e){let i,r,l,c;const p=e.elements,m=p[0],v=p[4],g=p[8],y=p[1],S=p[5],T=p[9],R=p[2],M=p[6],x=p[10];if(Math.abs(v-y)<.01&&Math.abs(g-R)<.01&&Math.abs(T-M)<.01){if(Math.abs(v+y)<.1&&Math.abs(g+R)<.1&&Math.abs(T+M)<.1&&Math.abs(m+S+x-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const O=(m+1)/2,U=(S+1)/2,$=(x+1)/2,V=(v+y)/4,P=(g+R)/4,H=(T+M)/4;return O>U&&O>$?O<.01?(r=0,l=.707106781,c=.707106781):(r=Math.sqrt(O),l=V/r,c=P/r):U>$?U<.01?(r=.707106781,l=0,c=.707106781):(l=Math.sqrt(U),r=V/l,c=H/l):$<.01?(r=.707106781,l=.707106781,c=0):(c=Math.sqrt($),r=P/c,l=H/c),this.set(r,l,c,i),this}let I=Math.sqrt((M-T)*(M-T)+(g-R)*(g-R)+(y-v)*(y-v));return Math.abs(I)<.001&&(I=1),this.x=(M-T)/I,this.y=(g-R)/I,this.z=(y-v)/I,this.w=Math.acos((m+S+x-1)/2),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this.w=Te(this.w,e.w,i.w),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this.w=Te(this.w,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this.w+=(e.w-this.w)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this.w=e.w+(i.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this.w=e[i+3],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e[i+3]=this.w,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this.w=e.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class r1 extends Mo{constructor(e=1,i=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=i,this.depth=1,this.scissor=new pn(0,0,e,i),this.scissorTest=!1,this.viewport=new pn(0,0,e,i);const l={width:e,height:i,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sa,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const c=new Jn(l,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);c.flipY=!1,c.generateMipmaps=r.generateMipmaps,c.internalFormat=r.internalFormat,this.textures=[];const h=r.count;for(let d=0;d<h;d++)this.textures[d]=c.clone(),this.textures[d].isRenderTargetTexture=!0,this.textures[d].renderTarget=this;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this._depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,i,r=1){if(this.width!==e||this.height!==i||this.depth!==r){this.width=e,this.height=i,this.depth=r;for(let l=0,c=this.textures.length;l<c;l++)this.textures[l].image.width=e,this.textures[l].image.height=i,this.textures[l].image.depth=r;this.dispose()}this.viewport.set(0,0,e,i),this.scissor.set(0,0,e,i)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++){this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},e.textures[i].image);this.textures[i].source=new nm(l)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ls extends r1{constructor(e=1,i=1,r={}){super(e,i,r),this.isWebGLRenderTarget=!0}}class Ky extends Jn{constructor(e=null,i=1,r=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=ki,this.minFilter=ki,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class s1 extends Jn{constructor(e=null,i=1,r=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:i,height:r,depth:l},this.magFilter=ki,this.minFilter=ki,this.wrapR=as,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class za{constructor(e=0,i=0,r=0,l=1){this.isQuaternion=!0,this._x=e,this._y=i,this._z=r,this._w=l}static slerpFlat(e,i,r,l,c,h,d){let p=r[l+0],m=r[l+1],v=r[l+2],g=r[l+3];const y=c[h+0],S=c[h+1],T=c[h+2],R=c[h+3];if(d===0){e[i+0]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g;return}if(d===1){e[i+0]=y,e[i+1]=S,e[i+2]=T,e[i+3]=R;return}if(g!==R||p!==y||m!==S||v!==T){let M=1-d;const x=p*y+m*S+v*T+g*R,I=x>=0?1:-1,O=1-x*x;if(O>Number.EPSILON){const $=Math.sqrt(O),V=Math.atan2($,x*I);M=Math.sin(M*V)/$,d=Math.sin(d*V)/$}const U=d*I;if(p=p*M+y*U,m=m*M+S*U,v=v*M+T*U,g=g*M+R*U,M===1-d){const $=1/Math.sqrt(p*p+m*m+v*v+g*g);p*=$,m*=$,v*=$,g*=$}}e[i]=p,e[i+1]=m,e[i+2]=v,e[i+3]=g}static multiplyQuaternionsFlat(e,i,r,l,c,h){const d=r[l],p=r[l+1],m=r[l+2],v=r[l+3],g=c[h],y=c[h+1],S=c[h+2],T=c[h+3];return e[i]=d*T+v*g+p*S-m*y,e[i+1]=p*T+v*y+m*g-d*S,e[i+2]=m*T+v*S+d*y-p*g,e[i+3]=v*T-d*g-p*y-m*S,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,i,r,l){return this._x=e,this._y=i,this._z=r,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,i=!0){const r=e._x,l=e._y,c=e._z,h=e._order,d=Math.cos,p=Math.sin,m=d(r/2),v=d(l/2),g=d(c/2),y=p(r/2),S=p(l/2),T=p(c/2);switch(h){case"XYZ":this._x=y*v*g+m*S*T,this._y=m*S*g-y*v*T,this._z=m*v*T+y*S*g,this._w=m*v*g-y*S*T;break;case"YXZ":this._x=y*v*g+m*S*T,this._y=m*S*g-y*v*T,this._z=m*v*T-y*S*g,this._w=m*v*g+y*S*T;break;case"ZXY":this._x=y*v*g-m*S*T,this._y=m*S*g+y*v*T,this._z=m*v*T+y*S*g,this._w=m*v*g-y*S*T;break;case"ZYX":this._x=y*v*g-m*S*T,this._y=m*S*g+y*v*T,this._z=m*v*T-y*S*g,this._w=m*v*g+y*S*T;break;case"YZX":this._x=y*v*g+m*S*T,this._y=m*S*g+y*v*T,this._z=m*v*T-y*S*g,this._w=m*v*g-y*S*T;break;case"XZY":this._x=y*v*g-m*S*T,this._y=m*S*g-y*v*T,this._z=m*v*T+y*S*g,this._w=m*v*g+y*S*T;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+h)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,i){const r=i/2,l=Math.sin(r);return this._x=e.x*l,this._y=e.y*l,this._z=e.z*l,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const i=e.elements,r=i[0],l=i[4],c=i[8],h=i[1],d=i[5],p=i[9],m=i[2],v=i[6],g=i[10],y=r+d+g;if(y>0){const S=.5/Math.sqrt(y+1);this._w=.25/S,this._x=(v-p)*S,this._y=(c-m)*S,this._z=(h-l)*S}else if(r>d&&r>g){const S=2*Math.sqrt(1+r-d-g);this._w=(v-p)/S,this._x=.25*S,this._y=(l+h)/S,this._z=(c+m)/S}else if(d>g){const S=2*Math.sqrt(1+d-r-g);this._w=(c-m)/S,this._x=(l+h)/S,this._y=.25*S,this._z=(p+v)/S}else{const S=2*Math.sqrt(1+g-r-d);this._w=(h-l)/S,this._x=(c+m)/S,this._y=(p+v)/S,this._z=.25*S}return this._onChangeCallback(),this}setFromUnitVectors(e,i){let r=e.dot(i)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*i.z-e.z*i.y,this._y=e.z*i.x-e.x*i.z,this._z=e.x*i.y-e.y*i.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Te(this.dot(e),-1,1)))}rotateTowards(e,i){const r=this.angleTo(e);if(r===0)return this;const l=Math.min(1,i/r);return this.slerp(e,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,i){const r=e._x,l=e._y,c=e._z,h=e._w,d=i._x,p=i._y,m=i._z,v=i._w;return this._x=r*v+h*d+l*m-c*p,this._y=l*v+h*p+c*d-r*m,this._z=c*v+h*m+r*p-l*d,this._w=h*v-r*d-l*p-c*m,this._onChangeCallback(),this}slerp(e,i){if(i===0)return this;if(i===1)return this.copy(e);const r=this._x,l=this._y,c=this._z,h=this._w;let d=h*e._w+r*e._x+l*e._y+c*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=h,this._x=r,this._y=l,this._z=c,this;const p=1-d*d;if(p<=Number.EPSILON){const S=1-i;return this._w=S*h+i*this._w,this._x=S*r+i*this._x,this._y=S*l+i*this._y,this._z=S*c+i*this._z,this.normalize(),this}const m=Math.sqrt(p),v=Math.atan2(m,d),g=Math.sin((1-i)*v)/m,y=Math.sin(i*v)/m;return this._w=h*g+this._w*y,this._x=r*g+this._x*y,this._y=l*g+this._y*y,this._z=c*g+this._z*y,this._onChangeCallback(),this}slerpQuaternions(e,i,r){return this.copy(e).slerp(i,r)}random(){const e=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),r=Math.random(),l=Math.sqrt(1-r),c=Math.sqrt(r);return this.set(l*Math.sin(e),l*Math.cos(e),c*Math.sin(i),c*Math.cos(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,i=0){return this._x=e[i],this._y=e[i+1],this._z=e[i+2],this._w=e[i+3],this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._w,e}fromBufferAttribute(e,i){return this._x=e.getX(i),this._y=e.getY(i),this._z=e.getZ(i),this._w=e.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class tt{constructor(e=0,i=0,r=0){tt.prototype.isVector3=!0,this.x=e,this.y=i,this.z=r}set(e,i,r){return r===void 0&&(r=this.z),this.x=e,this.y=i,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,i){switch(e){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,i){return this.x=e.x+i.x,this.y=e.y+i.y,this.z=e.z+i.z,this}addScaledVector(e,i){return this.x+=e.x*i,this.y+=e.y*i,this.z+=e.z*i,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,i){return this.x=e.x-i.x,this.y=e.y-i.y,this.z=e.z-i.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,i){return this.x=e.x*i.x,this.y=e.y*i.y,this.z=e.z*i.z,this}applyEuler(e){return this.applyQuaternion(L_.setFromEuler(e))}applyAxisAngle(e,i){return this.applyQuaternion(L_.setFromAxisAngle(e,i))}applyMatrix3(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[3]*r+c[6]*l,this.y=c[1]*i+c[4]*r+c[7]*l,this.z=c[2]*i+c[5]*r+c[8]*l,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const i=this.x,r=this.y,l=this.z,c=e.elements,h=1/(c[3]*i+c[7]*r+c[11]*l+c[15]);return this.x=(c[0]*i+c[4]*r+c[8]*l+c[12])*h,this.y=(c[1]*i+c[5]*r+c[9]*l+c[13])*h,this.z=(c[2]*i+c[6]*r+c[10]*l+c[14])*h,this}applyQuaternion(e){const i=this.x,r=this.y,l=this.z,c=e.x,h=e.y,d=e.z,p=e.w,m=2*(h*l-d*r),v=2*(d*i-c*l),g=2*(c*r-h*i);return this.x=i+p*m+h*g-d*v,this.y=r+p*v+d*m-c*g,this.z=l+p*g+c*v-h*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const i=this.x,r=this.y,l=this.z,c=e.elements;return this.x=c[0]*i+c[4]*r+c[8]*l,this.y=c[1]*i+c[5]*r+c[9]*l,this.z=c[2]*i+c[6]*r+c[10]*l,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,i){return this.x=Te(this.x,e.x,i.x),this.y=Te(this.y,e.y,i.y),this.z=Te(this.z,e.z,i.z),this}clampScalar(e,i){return this.x=Te(this.x,e,i),this.y=Te(this.y,e,i),this.z=Te(this.z,e,i),this}clampLength(e,i){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Te(r,e,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,i){return this.x+=(e.x-this.x)*i,this.y+=(e.y-this.y)*i,this.z+=(e.z-this.z)*i,this}lerpVectors(e,i,r){return this.x=e.x+(i.x-e.x)*r,this.y=e.y+(i.y-e.y)*r,this.z=e.z+(i.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,i){const r=e.x,l=e.y,c=e.z,h=i.x,d=i.y,p=i.z;return this.x=l*p-c*d,this.y=c*h-r*p,this.z=r*d-l*h,this}projectOnVector(e){const i=e.lengthSq();if(i===0)return this.set(0,0,0);const r=e.dot(this)/i;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Ad.copy(this).projectOnVector(e),this.sub(Ad)}reflect(e){return this.sub(Ad.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const i=Math.sqrt(this.lengthSq()*e.lengthSq());if(i===0)return Math.PI/2;const r=this.dot(e)/i;return Math.acos(Te(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const i=this.x-e.x,r=this.y-e.y,l=this.z-e.z;return i*i+r*r+l*l}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,i,r){const l=Math.sin(i)*e;return this.x=l*Math.sin(r),this.y=Math.cos(i)*e,this.z=l*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,i,r){return this.x=e*Math.sin(i),this.y=r,this.z=e*Math.cos(i),this}setFromMatrixPosition(e){const i=e.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(e){const i=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),l=this.setFromMatrixColumn(e,2).length();return this.x=i,this.y=r,this.z=l,this}setFromMatrixColumn(e,i){return this.fromArray(e.elements,i*4)}setFromMatrix3Column(e,i){return this.fromArray(e.elements,i*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,i=0){return this.x=e[i],this.y=e[i+1],this.z=e[i+2],this}toArray(e=[],i=0){return e[i]=this.x,e[i+1]=this.y,e[i+2]=this.z,e}fromBufferAttribute(e,i){return this.x=e.getX(i),this.y=e.getY(i),this.z=e.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,i=Math.random()*2-1,r=Math.sqrt(1-i*i);return this.x=r*Math.cos(e),this.y=i,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ad=new tt,L_=new za;class Bl{constructor(e=new tt(1/0,1/0,1/0),i=new tt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=i}set(e,i){return this.min.copy(e),this.max.copy(i),this}setFromArray(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i+=3)this.expandByPoint(Fi.fromArray(e,i));return this}setFromBufferAttribute(e){this.makeEmpty();for(let i=0,r=e.count;i<r;i++)this.expandByPoint(Fi.fromBufferAttribute(e,i));return this}setFromPoints(e){this.makeEmpty();for(let i=0,r=e.length;i<r;i++)this.expandByPoint(e[i]);return this}setFromCenterAndSize(e,i){const r=Fi.copy(i).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,i=!1){return this.makeEmpty(),this.expandByObject(e,i)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,i=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const c=r.getAttribute("position");if(i===!0&&c!==void 0&&e.isInstancedMesh!==!0)for(let h=0,d=c.count;h<d;h++)e.isMesh===!0?e.getVertexPosition(h,Fi):Fi.fromBufferAttribute(c,h),Fi.applyMatrix4(e.matrixWorld),this.expandByPoint(Fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),lc.copy(r.boundingBox)),lc.applyMatrix4(e.matrixWorld),this.union(lc)}const l=e.children;for(let c=0,h=l.length;c<h;c++)this.expandByObject(l[c],i);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,i){return i.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Fi),Fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let i,r;return e.normal.x>0?(i=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(i=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(i+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(i+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(i+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(i+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),i<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(yl),uc.subVectors(this.max,yl),$s.subVectors(e.a,yl),to.subVectors(e.b,yl),eo.subVectors(e.c,yl),pr.subVectors(to,$s),mr.subVectors(eo,to),Zr.subVectors($s,eo);let i=[0,-pr.z,pr.y,0,-mr.z,mr.y,0,-Zr.z,Zr.y,pr.z,0,-pr.x,mr.z,0,-mr.x,Zr.z,0,-Zr.x,-pr.y,pr.x,0,-mr.y,mr.x,0,-Zr.y,Zr.x,0];return!Rd(i,$s,to,eo,uc)||(i=[1,0,0,0,1,0,0,0,1],!Rd(i,$s,to,eo,uc))?!1:(cc.crossVectors(pr,mr),i=[cc.x,cc.y,cc.z],Rd(i,$s,to,eo,uc))}clampPoint(e,i){return i.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ba[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ba[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ba[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ba[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ba[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ba[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ba[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ba[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ba),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const ba=[new tt,new tt,new tt,new tt,new tt,new tt,new tt,new tt],Fi=new tt,lc=new Bl,$s=new tt,to=new tt,eo=new tt,pr=new tt,mr=new tt,Zr=new tt,yl=new tt,uc=new tt,cc=new tt,jr=new tt;function Rd(o,e,i,r,l){for(let c=0,h=o.length-3;c<=h;c+=3){jr.fromArray(o,c);const d=l.x*Math.abs(jr.x)+l.y*Math.abs(jr.y)+l.z*Math.abs(jr.z),p=e.dot(jr),m=i.dot(jr),v=r.dot(jr);if(Math.max(-Math.max(p,m,v),Math.min(p,m,v))>d)return!1}return!0}const o1=new Bl,xl=new tt,Cd=new tt;class im{constructor(e=new tt,i=-1){this.isSphere=!0,this.center=e,this.radius=i}set(e,i){return this.center.copy(e),this.radius=i,this}setFromPoints(e,i){const r=this.center;i!==void 0?r.copy(i):o1.setFromPoints(e).getCenter(r);let l=0;for(let c=0,h=e.length;c<h;c++)l=Math.max(l,r.distanceToSquared(e[c]));return this.radius=Math.sqrt(l),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const i=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=i*i}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,i){const r=this.center.distanceToSquared(e);return i.copy(e),r>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xl.subVectors(e,this.center);const i=xl.lengthSq();if(i>this.radius*this.radius){const r=Math.sqrt(i),l=(r-this.radius)*.5;this.center.addScaledVector(xl,l/r),this.radius+=l}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Cd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xl.copy(e.center).add(Cd)),this.expandByPoint(xl.copy(e.center).sub(Cd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Aa=new tt,wd=new tt,fc=new tt,gr=new tt,Dd=new tt,hc=new tt,Ud=new tt;class Qy{constructor(e=new tt,i=new tt(0,0,-1)){this.origin=e,this.direction=i}set(e,i){return this.origin.copy(e),this.direction.copy(i),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,i){return i.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Aa)),this}closestPointToPoint(e,i){i.subVectors(e,this.origin);const r=i.dot(this.direction);return r<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const i=Aa.subVectors(e,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(e):(Aa.copy(this.origin).addScaledVector(this.direction,i),Aa.distanceToSquared(e))}distanceSqToSegment(e,i,r,l){wd.copy(e).add(i).multiplyScalar(.5),fc.copy(i).sub(e).normalize(),gr.copy(this.origin).sub(wd);const c=e.distanceTo(i)*.5,h=-this.direction.dot(fc),d=gr.dot(this.direction),p=-gr.dot(fc),m=gr.lengthSq(),v=Math.abs(1-h*h);let g,y,S,T;if(v>0)if(g=h*p-d,y=h*d-p,T=c*v,g>=0)if(y>=-T)if(y<=T){const R=1/v;g*=R,y*=R,S=g*(g+h*y+2*d)+y*(h*g+y+2*p)+m}else y=c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;else y=-c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;else y<=-T?(g=Math.max(0,-(-h*c+d)),y=g>0?-c:Math.min(Math.max(-c,-p),c),S=-g*g+y*(y+2*p)+m):y<=T?(g=0,y=Math.min(Math.max(-c,-p),c),S=y*(y+2*p)+m):(g=Math.max(0,-(h*c+d)),y=g>0?c:Math.min(Math.max(-c,-p),c),S=-g*g+y*(y+2*p)+m);else y=h>0?-c:c,g=Math.max(0,-(h*y+d)),S=-g*g+y*(y+2*p)+m;return r&&r.copy(this.origin).addScaledVector(this.direction,g),l&&l.copy(wd).addScaledVector(fc,y),S}intersectSphere(e,i){Aa.subVectors(e.center,this.origin);const r=Aa.dot(this.direction),l=Aa.dot(Aa)-r*r,c=e.radius*e.radius;if(l>c)return null;const h=Math.sqrt(c-l),d=r-h,p=r+h;return p<0?null:d<0?this.at(p,i):this.at(d,i)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const i=e.normal.dot(this.direction);if(i===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/i;return r>=0?r:null}intersectPlane(e,i){const r=this.distanceToPlane(e);return r===null?null:this.at(r,i)}intersectsPlane(e){const i=e.distanceToPoint(this.origin);return i===0||e.normal.dot(this.direction)*i<0}intersectBox(e,i){let r,l,c,h,d,p;const m=1/this.direction.x,v=1/this.direction.y,g=1/this.direction.z,y=this.origin;return m>=0?(r=(e.min.x-y.x)*m,l=(e.max.x-y.x)*m):(r=(e.max.x-y.x)*m,l=(e.min.x-y.x)*m),v>=0?(c=(e.min.y-y.y)*v,h=(e.max.y-y.y)*v):(c=(e.max.y-y.y)*v,h=(e.min.y-y.y)*v),r>h||c>l||((c>r||isNaN(r))&&(r=c),(h<l||isNaN(l))&&(l=h),g>=0?(d=(e.min.z-y.z)*g,p=(e.max.z-y.z)*g):(d=(e.max.z-y.z)*g,p=(e.min.z-y.z)*g),r>p||d>l)||((d>r||r!==r)&&(r=d),(p<l||l!==l)&&(l=p),l<0)?null:this.at(r>=0?r:l,i)}intersectsBox(e){return this.intersectBox(e,Aa)!==null}intersectTriangle(e,i,r,l,c){Dd.subVectors(i,e),hc.subVectors(r,e),Ud.crossVectors(Dd,hc);let h=this.direction.dot(Ud),d;if(h>0){if(l)return null;d=1}else if(h<0)d=-1,h=-h;else return null;gr.subVectors(this.origin,e);const p=d*this.direction.dot(hc.crossVectors(gr,hc));if(p<0)return null;const m=d*this.direction.dot(Dd.cross(gr));if(m<0||p+m>h)return null;const v=-d*gr.dot(Ud);return v<0?null:this.at(v/h,c)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class nn{constructor(e,i,r,l,c,h,d,p,m,v,g,y,S,T,R,M){nn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,i,r,l,c,h,d,p,m,v,g,y,S,T,R,M)}set(e,i,r,l,c,h,d,p,m,v,g,y,S,T,R,M){const x=this.elements;return x[0]=e,x[4]=i,x[8]=r,x[12]=l,x[1]=c,x[5]=h,x[9]=d,x[13]=p,x[2]=m,x[6]=v,x[10]=g,x[14]=y,x[3]=S,x[7]=T,x[11]=R,x[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new nn().fromArray(this.elements)}copy(e){const i=this.elements,r=e.elements;return i[0]=r[0],i[1]=r[1],i[2]=r[2],i[3]=r[3],i[4]=r[4],i[5]=r[5],i[6]=r[6],i[7]=r[7],i[8]=r[8],i[9]=r[9],i[10]=r[10],i[11]=r[11],i[12]=r[12],i[13]=r[13],i[14]=r[14],i[15]=r[15],this}copyPosition(e){const i=this.elements,r=e.elements;return i[12]=r[12],i[13]=r[13],i[14]=r[14],this}setFromMatrix3(e){const i=e.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(e,i,r){return e.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,i,r){return this.set(e.x,i.x,r.x,0,e.y,i.y,r.y,0,e.z,i.z,r.z,0,0,0,0,1),this}extractRotation(e){const i=this.elements,r=e.elements,l=1/no.setFromMatrixColumn(e,0).length(),c=1/no.setFromMatrixColumn(e,1).length(),h=1/no.setFromMatrixColumn(e,2).length();return i[0]=r[0]*l,i[1]=r[1]*l,i[2]=r[2]*l,i[3]=0,i[4]=r[4]*c,i[5]=r[5]*c,i[6]=r[6]*c,i[7]=0,i[8]=r[8]*h,i[9]=r[9]*h,i[10]=r[10]*h,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(e){const i=this.elements,r=e.x,l=e.y,c=e.z,h=Math.cos(r),d=Math.sin(r),p=Math.cos(l),m=Math.sin(l),v=Math.cos(c),g=Math.sin(c);if(e.order==="XYZ"){const y=h*v,S=h*g,T=d*v,R=d*g;i[0]=p*v,i[4]=-p*g,i[8]=m,i[1]=S+T*m,i[5]=y-R*m,i[9]=-d*p,i[2]=R-y*m,i[6]=T+S*m,i[10]=h*p}else if(e.order==="YXZ"){const y=p*v,S=p*g,T=m*v,R=m*g;i[0]=y+R*d,i[4]=T*d-S,i[8]=h*m,i[1]=h*g,i[5]=h*v,i[9]=-d,i[2]=S*d-T,i[6]=R+y*d,i[10]=h*p}else if(e.order==="ZXY"){const y=p*v,S=p*g,T=m*v,R=m*g;i[0]=y-R*d,i[4]=-h*g,i[8]=T+S*d,i[1]=S+T*d,i[5]=h*v,i[9]=R-y*d,i[2]=-h*m,i[6]=d,i[10]=h*p}else if(e.order==="ZYX"){const y=h*v,S=h*g,T=d*v,R=d*g;i[0]=p*v,i[4]=T*m-S,i[8]=y*m+R,i[1]=p*g,i[5]=R*m+y,i[9]=S*m-T,i[2]=-m,i[6]=d*p,i[10]=h*p}else if(e.order==="YZX"){const y=h*p,S=h*m,T=d*p,R=d*m;i[0]=p*v,i[4]=R-y*g,i[8]=T*g+S,i[1]=g,i[5]=h*v,i[9]=-d*v,i[2]=-m*v,i[6]=S*g+T,i[10]=y-R*g}else if(e.order==="XZY"){const y=h*p,S=h*m,T=d*p,R=d*m;i[0]=p*v,i[4]=-g,i[8]=m*v,i[1]=y*g+R,i[5]=h*v,i[9]=S*g-T,i[2]=T*g-S,i[6]=d*v,i[10]=R*g+y}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(e){return this.compose(l1,e,u1)}lookAt(e,i,r){const l=this.elements;return vi.subVectors(e,i),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),vr.crossVectors(r,vi),vr.lengthSq()===0&&(Math.abs(r.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),vr.crossVectors(r,vi)),vr.normalize(),dc.crossVectors(vi,vr),l[0]=vr.x,l[4]=dc.x,l[8]=vi.x,l[1]=vr.y,l[5]=dc.y,l[9]=vi.y,l[2]=vr.z,l[6]=dc.z,l[10]=vi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,i){const r=e.elements,l=i.elements,c=this.elements,h=r[0],d=r[4],p=r[8],m=r[12],v=r[1],g=r[5],y=r[9],S=r[13],T=r[2],R=r[6],M=r[10],x=r[14],I=r[3],O=r[7],U=r[11],$=r[15],V=l[0],P=l[4],H=l[8],L=l[12],C=l[1],B=l[5],_t=l[9],ft=l[13],Et=l[2],ut=l[6],G=l[10],st=l[14],q=l[3],Mt=l[7],bt=l[11],Ht=l[15];return c[0]=h*V+d*C+p*Et+m*q,c[4]=h*P+d*B+p*ut+m*Mt,c[8]=h*H+d*_t+p*G+m*bt,c[12]=h*L+d*ft+p*st+m*Ht,c[1]=v*V+g*C+y*Et+S*q,c[5]=v*P+g*B+y*ut+S*Mt,c[9]=v*H+g*_t+y*G+S*bt,c[13]=v*L+g*ft+y*st+S*Ht,c[2]=T*V+R*C+M*Et+x*q,c[6]=T*P+R*B+M*ut+x*Mt,c[10]=T*H+R*_t+M*G+x*bt,c[14]=T*L+R*ft+M*st+x*Ht,c[3]=I*V+O*C+U*Et+$*q,c[7]=I*P+O*B+U*ut+$*Mt,c[11]=I*H+O*_t+U*G+$*bt,c[15]=I*L+O*ft+U*st+$*Ht,this}multiplyScalar(e){const i=this.elements;return i[0]*=e,i[4]*=e,i[8]*=e,i[12]*=e,i[1]*=e,i[5]*=e,i[9]*=e,i[13]*=e,i[2]*=e,i[6]*=e,i[10]*=e,i[14]*=e,i[3]*=e,i[7]*=e,i[11]*=e,i[15]*=e,this}determinant(){const e=this.elements,i=e[0],r=e[4],l=e[8],c=e[12],h=e[1],d=e[5],p=e[9],m=e[13],v=e[2],g=e[6],y=e[10],S=e[14],T=e[3],R=e[7],M=e[11],x=e[15];return T*(+c*p*g-l*m*g-c*d*y+r*m*y+l*d*S-r*p*S)+R*(+i*p*S-i*m*y+c*h*y-l*h*S+l*m*v-c*p*v)+M*(+i*m*g-i*d*S-c*h*g+r*h*S+c*d*v-r*m*v)+x*(-l*d*v-i*p*g+i*d*y+l*h*g-r*h*y+r*p*v)}transpose(){const e=this.elements;let i;return i=e[1],e[1]=e[4],e[4]=i,i=e[2],e[2]=e[8],e[8]=i,i=e[6],e[6]=e[9],e[9]=i,i=e[3],e[3]=e[12],e[12]=i,i=e[7],e[7]=e[13],e[13]=i,i=e[11],e[11]=e[14],e[14]=i,this}setPosition(e,i,r){const l=this.elements;return e.isVector3?(l[12]=e.x,l[13]=e.y,l[14]=e.z):(l[12]=e,l[13]=i,l[14]=r),this}invert(){const e=this.elements,i=e[0],r=e[1],l=e[2],c=e[3],h=e[4],d=e[5],p=e[6],m=e[7],v=e[8],g=e[9],y=e[10],S=e[11],T=e[12],R=e[13],M=e[14],x=e[15],I=g*M*m-R*y*m+R*p*S-d*M*S-g*p*x+d*y*x,O=T*y*m-v*M*m-T*p*S+h*M*S+v*p*x-h*y*x,U=v*R*m-T*g*m+T*d*S-h*R*S-v*d*x+h*g*x,$=T*g*p-v*R*p-T*d*y+h*R*y+v*d*M-h*g*M,V=i*I+r*O+l*U+c*$;if(V===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/V;return e[0]=I*P,e[1]=(R*y*c-g*M*c-R*l*S+r*M*S+g*l*x-r*y*x)*P,e[2]=(d*M*c-R*p*c+R*l*m-r*M*m-d*l*x+r*p*x)*P,e[3]=(g*p*c-d*y*c-g*l*m+r*y*m+d*l*S-r*p*S)*P,e[4]=O*P,e[5]=(v*M*c-T*y*c+T*l*S-i*M*S-v*l*x+i*y*x)*P,e[6]=(T*p*c-h*M*c-T*l*m+i*M*m+h*l*x-i*p*x)*P,e[7]=(h*y*c-v*p*c+v*l*m-i*y*m-h*l*S+i*p*S)*P,e[8]=U*P,e[9]=(T*g*c-v*R*c-T*r*S+i*R*S+v*r*x-i*g*x)*P,e[10]=(h*R*c-T*d*c+T*r*m-i*R*m-h*r*x+i*d*x)*P,e[11]=(v*d*c-h*g*c-v*r*m+i*g*m+h*r*S-i*d*S)*P,e[12]=$*P,e[13]=(v*R*l-T*g*l+T*r*y-i*R*y-v*r*M+i*g*M)*P,e[14]=(T*d*l-h*R*l-T*r*p+i*R*p+h*r*M-i*d*M)*P,e[15]=(h*g*l-v*d*l+v*r*p-i*g*p-h*r*y+i*d*y)*P,this}scale(e){const i=this.elements,r=e.x,l=e.y,c=e.z;return i[0]*=r,i[4]*=l,i[8]*=c,i[1]*=r,i[5]*=l,i[9]*=c,i[2]*=r,i[6]*=l,i[10]*=c,i[3]*=r,i[7]*=l,i[11]*=c,this}getMaxScaleOnAxis(){const e=this.elements,i=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],l=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(i,r,l))}makeTranslation(e,i,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,i,0,0,1,r,0,0,0,1),this}makeRotationX(e){const i=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,i,-r,0,0,r,i,0,0,0,0,1),this}makeRotationY(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,0,r,0,0,1,0,0,-r,0,i,0,0,0,0,1),this}makeRotationZ(e){const i=Math.cos(e),r=Math.sin(e);return this.set(i,-r,0,0,r,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,i){const r=Math.cos(i),l=Math.sin(i),c=1-r,h=e.x,d=e.y,p=e.z,m=c*h,v=c*d;return this.set(m*h+r,m*d-l*p,m*p+l*d,0,m*d+l*p,v*d+r,v*p-l*h,0,m*p-l*d,v*p+l*h,c*p*p+r,0,0,0,0,1),this}makeScale(e,i,r){return this.set(e,0,0,0,0,i,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,i,r,l,c,h){return this.set(1,r,c,0,e,1,h,0,i,l,1,0,0,0,0,1),this}compose(e,i,r){const l=this.elements,c=i._x,h=i._y,d=i._z,p=i._w,m=c+c,v=h+h,g=d+d,y=c*m,S=c*v,T=c*g,R=h*v,M=h*g,x=d*g,I=p*m,O=p*v,U=p*g,$=r.x,V=r.y,P=r.z;return l[0]=(1-(R+x))*$,l[1]=(S+U)*$,l[2]=(T-O)*$,l[3]=0,l[4]=(S-U)*V,l[5]=(1-(y+x))*V,l[6]=(M+I)*V,l[7]=0,l[8]=(T+O)*P,l[9]=(M-I)*P,l[10]=(1-(y+R))*P,l[11]=0,l[12]=e.x,l[13]=e.y,l[14]=e.z,l[15]=1,this}decompose(e,i,r){const l=this.elements;let c=no.set(l[0],l[1],l[2]).length();const h=no.set(l[4],l[5],l[6]).length(),d=no.set(l[8],l[9],l[10]).length();this.determinant()<0&&(c=-c),e.x=l[12],e.y=l[13],e.z=l[14],Hi.copy(this);const m=1/c,v=1/h,g=1/d;return Hi.elements[0]*=m,Hi.elements[1]*=m,Hi.elements[2]*=m,Hi.elements[4]*=v,Hi.elements[5]*=v,Hi.elements[6]*=v,Hi.elements[8]*=g,Hi.elements[9]*=g,Hi.elements[10]*=g,i.setFromRotationMatrix(Hi),r.x=c,r.y=h,r.z=d,this}makePerspective(e,i,r,l,c,h,d=Oa){const p=this.elements,m=2*c/(i-e),v=2*c/(r-l),g=(i+e)/(i-e),y=(r+l)/(r-l);let S,T;if(d===Oa)S=-(h+c)/(h-c),T=-2*h*c/(h-c);else if(d===Hc)S=-h/(h-c),T=-h*c/(h-c);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return p[0]=m,p[4]=0,p[8]=g,p[12]=0,p[1]=0,p[5]=v,p[9]=y,p[13]=0,p[2]=0,p[6]=0,p[10]=S,p[14]=T,p[3]=0,p[7]=0,p[11]=-1,p[15]=0,this}makeOrthographic(e,i,r,l,c,h,d=Oa){const p=this.elements,m=1/(i-e),v=1/(r-l),g=1/(h-c),y=(i+e)*m,S=(r+l)*v;let T,R;if(d===Oa)T=(h+c)*g,R=-2*g;else if(d===Hc)T=c*g,R=-1*g;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return p[0]=2*m,p[4]=0,p[8]=0,p[12]=-y,p[1]=0,p[5]=2*v,p[9]=0,p[13]=-S,p[2]=0,p[6]=0,p[10]=R,p[14]=-T,p[3]=0,p[7]=0,p[11]=0,p[15]=1,this}equals(e){const i=this.elements,r=e.elements;for(let l=0;l<16;l++)if(i[l]!==r[l])return!1;return!0}fromArray(e,i=0){for(let r=0;r<16;r++)this.elements[r]=e[r+i];return this}toArray(e=[],i=0){const r=this.elements;return e[i]=r[0],e[i+1]=r[1],e[i+2]=r[2],e[i+3]=r[3],e[i+4]=r[4],e[i+5]=r[5],e[i+6]=r[6],e[i+7]=r[7],e[i+8]=r[8],e[i+9]=r[9],e[i+10]=r[10],e[i+11]=r[11],e[i+12]=r[12],e[i+13]=r[13],e[i+14]=r[14],e[i+15]=r[15],e}}const no=new tt,Hi=new nn,l1=new tt(0,0,0),u1=new tt(1,1,1),vr=new tt,dc=new tt,vi=new tt,O_=new nn,z_=new za;class la{constructor(e=0,i=0,r=0,l=la.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=i,this._z=r,this._order=l}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,i,r,l=this._order){return this._x=e,this._y=i,this._z=r,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,i=this._order,r=!0){const l=e.elements,c=l[0],h=l[4],d=l[8],p=l[1],m=l[5],v=l[9],g=l[2],y=l[6],S=l[10];switch(i){case"XYZ":this._y=Math.asin(Te(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-v,S),this._z=Math.atan2(-h,c)):(this._x=Math.atan2(y,m),this._z=0);break;case"YXZ":this._x=Math.asin(-Te(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(d,S),this._z=Math.atan2(p,m)):(this._y=Math.atan2(-g,c),this._z=0);break;case"ZXY":this._x=Math.asin(Te(y,-1,1)),Math.abs(y)<.9999999?(this._y=Math.atan2(-g,S),this._z=Math.atan2(-h,m)):(this._y=0,this._z=Math.atan2(p,c));break;case"ZYX":this._y=Math.asin(-Te(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(y,S),this._z=Math.atan2(p,c)):(this._x=0,this._z=Math.atan2(-h,m));break;case"YZX":this._z=Math.asin(Te(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-v,m),this._y=Math.atan2(-g,c)):(this._x=0,this._y=Math.atan2(d,S));break;case"XZY":this._z=Math.asin(-Te(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(y,m),this._y=Math.atan2(d,c)):(this._x=Math.atan2(-v,S),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,i,r){return O_.makeRotationFromQuaternion(e),this.setFromRotationMatrix(O_,i,r)}setFromVector3(e,i=this._order){return this.set(e.x,e.y,e.z,i)}reorder(e){return z_.setFromEuler(this),this.setFromQuaternion(z_,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],i=0){return e[i]=this._x,e[i+1]=this._y,e[i+2]=this._z,e[i+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}la.DEFAULT_ORDER="XYZ";class am{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let c1=0;const P_=new tt,io=new za,Ra=new nn,pc=new tt,Sl=new tt,f1=new tt,h1=new za,I_=new tt(1,0,0),B_=new tt(0,1,0),F_=new tt(0,0,1),H_={type:"added"},d1={type:"removed"},ao={type:"childadded",child:null},Nd={type:"childremoved",child:null};class Fn extends Mo{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=Eo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Fn.DEFAULT_UP.clone();const e=new tt,i=new la,r=new za,l=new tt(1,1,1);function c(){r.setFromEuler(i,!1)}function h(){i.setFromQuaternion(r,void 0,!1)}i._onChange(c),r._onChange(h),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new nn},normalMatrix:{value:new ye}}),this.matrix=new nn,this.matrixWorld=new nn,this.matrixAutoUpdate=Fn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new am,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,i){this.quaternion.setFromAxisAngle(e,i)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,i){return io.setFromAxisAngle(e,i),this.quaternion.multiply(io),this}rotateOnWorldAxis(e,i){return io.setFromAxisAngle(e,i),this.quaternion.premultiply(io),this}rotateX(e){return this.rotateOnAxis(I_,e)}rotateY(e){return this.rotateOnAxis(B_,e)}rotateZ(e){return this.rotateOnAxis(F_,e)}translateOnAxis(e,i){return P_.copy(e).applyQuaternion(this.quaternion),this.position.add(P_.multiplyScalar(i)),this}translateX(e){return this.translateOnAxis(I_,e)}translateY(e){return this.translateOnAxis(B_,e)}translateZ(e){return this.translateOnAxis(F_,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ra.copy(this.matrixWorld).invert())}lookAt(e,i,r){e.isVector3?pc.copy(e):pc.set(e,i,r);const l=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ra.lookAt(Sl,pc,this.up):Ra.lookAt(pc,Sl,this.up),this.quaternion.setFromRotationMatrix(Ra),l&&(Ra.extractRotation(l.matrixWorld),io.setFromRotationMatrix(Ra),this.quaternion.premultiply(io.invert()))}add(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(H_),ao.child=e,this.dispatchEvent(ao),ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const i=this.children.indexOf(e);return i!==-1&&(e.parent=null,this.children.splice(i,1),e.dispatchEvent(d1),Nd.child=e,this.dispatchEvent(Nd),Nd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ra.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ra.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ra),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(H_),ao.child=e,this.dispatchEvent(ao),ao.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,i){if(this[e]===i)return this;for(let r=0,l=this.children.length;r<l;r++){const h=this.children[r].getObjectByProperty(e,i);if(h!==void 0)return h}}getObjectsByProperty(e,i,r=[]){this[e]===i&&r.push(this);const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].getObjectsByProperty(e,i,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,e,f1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,h1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return e.set(i[8],i[9],i[10]).normalize()}raycast(){}traverse(e){e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].traverseVisible(e)}traverseAncestors(e){const i=this.parent;i!==null&&(e(i),i.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const i=this.children;for(let r=0,l=i.length;r<l;r++)i[r].updateMatrixWorld(e)}updateWorldMatrix(e,i){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),i===!0){const l=this.children;for(let c=0,h=l.length;c<h;c++)l[c].updateWorldMatrix(!1,!0)}}toJSON(e){const i=e===void 0||typeof e=="string",r={};i&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,this.name!==""&&(l.name=this.name),this.castShadow===!0&&(l.castShadow=!0),this.receiveShadow===!0&&(l.receiveShadow=!0),this.visible===!1&&(l.visible=!1),this.frustumCulled===!1&&(l.frustumCulled=!1),this.renderOrder!==0&&(l.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(l.matrixAutoUpdate=!1),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.visibility=this._visibility,l.active=this._active,l.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.geometryCount=this._geometryCount,l.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(l.boundingSphere={center:l.boundingSphere.center.toArray(),radius:l.boundingSphere.radius}),this.boundingBox!==null&&(l.boundingBox={min:l.boundingBox.min.toArray(),max:l.boundingBox.max.toArray()}));function c(d,p){return d[p.uuid]===void 0&&(d[p.uuid]=p.toJSON(e)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=c(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const p=d.shapes;if(Array.isArray(p))for(let m=0,v=p.length;m<v;m++){const g=p[m];c(e.shapes,g)}else c(e.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(c(e.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let p=0,m=this.material.length;p<m;p++)d.push(c(e.materials,this.material[p]));l.material=d}else l.material=c(e.materials,this.material);if(this.children.length>0){l.children=[];for(let d=0;d<this.children.length;d++)l.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){l.animations=[];for(let d=0;d<this.animations.length;d++){const p=this.animations[d];l.animations.push(c(e.animations,p))}}if(i){const d=h(e.geometries),p=h(e.materials),m=h(e.textures),v=h(e.images),g=h(e.shapes),y=h(e.skeletons),S=h(e.animations),T=h(e.nodes);d.length>0&&(r.geometries=d),p.length>0&&(r.materials=p),m.length>0&&(r.textures=m),v.length>0&&(r.images=v),g.length>0&&(r.shapes=g),y.length>0&&(r.skeletons=y),S.length>0&&(r.animations=S),T.length>0&&(r.nodes=T)}return r.object=l,r;function h(d){const p=[];for(const m in d){const v=d[m];delete v.metadata,p.push(v)}return p}}clone(e){return new this.constructor().copy(this,e)}copy(e,i=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),i===!0)for(let r=0;r<e.children.length;r++){const l=e.children[r];this.add(l.clone())}return this}}Fn.DEFAULT_UP=new tt(0,1,0);Fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Gi=new tt,Ca=new tt,Ld=new tt,wa=new tt,ro=new tt,so=new tt,G_=new tt,Od=new tt,zd=new tt,Pd=new tt,Id=new pn,Bd=new pn,Fd=new pn;class Vi{constructor(e=new tt,i=new tt,r=new tt){this.a=e,this.b=i,this.c=r}static getNormal(e,i,r,l){l.subVectors(r,i),Gi.subVectors(e,i),l.cross(Gi);const c=l.lengthSq();return c>0?l.multiplyScalar(1/Math.sqrt(c)):l.set(0,0,0)}static getBarycoord(e,i,r,l,c){Gi.subVectors(l,i),Ca.subVectors(r,i),Ld.subVectors(e,i);const h=Gi.dot(Gi),d=Gi.dot(Ca),p=Gi.dot(Ld),m=Ca.dot(Ca),v=Ca.dot(Ld),g=h*m-d*d;if(g===0)return c.set(0,0,0),null;const y=1/g,S=(m*p-d*v)*y,T=(h*v-d*p)*y;return c.set(1-S-T,T,S)}static containsPoint(e,i,r,l){return this.getBarycoord(e,i,r,l,wa)===null?!1:wa.x>=0&&wa.y>=0&&wa.x+wa.y<=1}static getInterpolation(e,i,r,l,c,h,d,p){return this.getBarycoord(e,i,r,l,wa)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(c,wa.x),p.addScaledVector(h,wa.y),p.addScaledVector(d,wa.z),p)}static getInterpolatedAttribute(e,i,r,l,c,h){return Id.setScalar(0),Bd.setScalar(0),Fd.setScalar(0),Id.fromBufferAttribute(e,i),Bd.fromBufferAttribute(e,r),Fd.fromBufferAttribute(e,l),h.setScalar(0),h.addScaledVector(Id,c.x),h.addScaledVector(Bd,c.y),h.addScaledVector(Fd,c.z),h}static isFrontFacing(e,i,r,l){return Gi.subVectors(r,i),Ca.subVectors(e,i),Gi.cross(Ca).dot(l)<0}set(e,i,r){return this.a.copy(e),this.b.copy(i),this.c.copy(r),this}setFromPointsAndIndices(e,i,r,l){return this.a.copy(e[i]),this.b.copy(e[r]),this.c.copy(e[l]),this}setFromAttributeAndIndices(e,i,r,l){return this.a.fromBufferAttribute(e,i),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,l),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Gi.subVectors(this.c,this.b),Ca.subVectors(this.a,this.b),Gi.cross(Ca).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,i){return Vi.getBarycoord(e,this.a,this.b,this.c,i)}getInterpolation(e,i,r,l,c){return Vi.getInterpolation(e,this.a,this.b,this.c,i,r,l,c)}containsPoint(e){return Vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,i){const r=this.a,l=this.b,c=this.c;let h,d;ro.subVectors(l,r),so.subVectors(c,r),Od.subVectors(e,r);const p=ro.dot(Od),m=so.dot(Od);if(p<=0&&m<=0)return i.copy(r);zd.subVectors(e,l);const v=ro.dot(zd),g=so.dot(zd);if(v>=0&&g<=v)return i.copy(l);const y=p*g-v*m;if(y<=0&&p>=0&&v<=0)return h=p/(p-v),i.copy(r).addScaledVector(ro,h);Pd.subVectors(e,c);const S=ro.dot(Pd),T=so.dot(Pd);if(T>=0&&S<=T)return i.copy(c);const R=S*m-p*T;if(R<=0&&m>=0&&T<=0)return d=m/(m-T),i.copy(r).addScaledVector(so,d);const M=v*T-S*g;if(M<=0&&g-v>=0&&S-T>=0)return G_.subVectors(c,l),d=(g-v)/(g-v+(S-T)),i.copy(l).addScaledVector(G_,d);const x=1/(M+R+y);return h=R*x,d=y*x,i.copy(r).addScaledVector(ro,h).addScaledVector(so,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Jy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},_r={h:0,s:0,l:0},mc={h:0,s:0,l:0};function Hd(o,e,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(e-o)*6*i:i<1/2?e:i<2/3?o+(e-o)*6*(2/3-i):o}class Le{constructor(e,i,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,i,r)}set(e,i,r){if(i===void 0&&r===void 0){const l=e;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(e,i,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,i=oi){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ze.toWorkingColorSpace(this,i),this}setRGB(e,i,r,l=ze.workingColorSpace){return this.r=e,this.g=i,this.b=r,ze.toWorkingColorSpace(this,l),this}setHSL(e,i,r,l=ze.workingColorSpace){if(e=KE(e,1),i=Te(i,0,1),r=Te(r,0,1),i===0)this.r=this.g=this.b=r;else{const c=r<=.5?r*(1+i):r+i-r*i,h=2*r-c;this.r=Hd(h,c,e+1/3),this.g=Hd(h,c,e),this.b=Hd(h,c,e-1/3)}return ze.toWorkingColorSpace(this,l),this}setStyle(e,i=oi){function r(c){c!==void 0&&parseFloat(c)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(e)){let c;const h=l[1],d=l[2];switch(h){case"rgb":case"rgba":if(c=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(255,parseInt(c[1],10))/255,Math.min(255,parseInt(c[2],10))/255,Math.min(255,parseInt(c[3],10))/255,i);if(c=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setRGB(Math.min(100,parseInt(c[1],10))/100,Math.min(100,parseInt(c[2],10))/100,Math.min(100,parseInt(c[3],10))/100,i);break;case"hsl":case"hsla":if(c=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(c[4]),this.setHSL(parseFloat(c[1])/360,parseFloat(c[2])/100,parseFloat(c[3])/100,i);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(e)){const c=l[1],h=c.length;if(h===3)return this.setRGB(parseInt(c.charAt(0),16)/15,parseInt(c.charAt(1),16)/15,parseInt(c.charAt(2),16)/15,i);if(h===6)return this.setHex(parseInt(c,16),i);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,i);return this}setColorName(e,i=oi){const r=Jy[e.toLowerCase()];return r!==void 0?this.setHex(r,i):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Pa(e.r),this.g=Pa(e.g),this.b=Pa(e.b),this}copyLinearToSRGB(e){return this.r=mo(e.r),this.g=mo(e.g),this.b=mo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=oi){return ze.fromWorkingColorSpace(kn.copy(this),e),Math.round(Te(kn.r*255,0,255))*65536+Math.round(Te(kn.g*255,0,255))*256+Math.round(Te(kn.b*255,0,255))}getHexString(e=oi){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,i=ze.workingColorSpace){ze.fromWorkingColorSpace(kn.copy(this),i);const r=kn.r,l=kn.g,c=kn.b,h=Math.max(r,l,c),d=Math.min(r,l,c);let p,m;const v=(d+h)/2;if(d===h)p=0,m=0;else{const g=h-d;switch(m=v<=.5?g/(h+d):g/(2-h-d),h){case r:p=(l-c)/g+(l<c?6:0);break;case l:p=(c-r)/g+2;break;case c:p=(r-l)/g+4;break}p/=6}return e.h=p,e.s=m,e.l=v,e}getRGB(e,i=ze.workingColorSpace){return ze.fromWorkingColorSpace(kn.copy(this),i),e.r=kn.r,e.g=kn.g,e.b=kn.b,e}getStyle(e=oi){ze.fromWorkingColorSpace(kn.copy(this),e);const i=kn.r,r=kn.g,l=kn.b;return e!==oi?`color(${e} ${i.toFixed(3)} ${r.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(r*255)},${Math.round(l*255)})`}offsetHSL(e,i,r){return this.getHSL(_r),this.setHSL(_r.h+e,_r.s+i,_r.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,i){return this.r=e.r+i.r,this.g=e.g+i.g,this.b=e.b+i.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,i){return this.r+=(e.r-this.r)*i,this.g+=(e.g-this.g)*i,this.b+=(e.b-this.b)*i,this}lerpColors(e,i,r){return this.r=e.r+(i.r-e.r)*r,this.g=e.g+(i.g-e.g)*r,this.b=e.b+(i.b-e.b)*r,this}lerpHSL(e,i){this.getHSL(_r),e.getHSL(mc);const r=Ed(_r.h,mc.h,i),l=Ed(_r.s,mc.s,i),c=Ed(_r.l,mc.l,i);return this.setHSL(r,l,c),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const i=this.r,r=this.g,l=this.b,c=e.elements;return this.r=c[0]*i+c[3]*r+c[6]*l,this.g=c[1]*i+c[4]*r+c[7]*l,this.b=c[2]*i+c[5]*r+c[8]*l,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,i=0){return this.r=e[i],this.g=e[i+1],this.b=e[i+2],this}toArray(e=[],i=0){return e[i]=this.r,e[i+1]=this.g,e[i+2]=this.b,e}fromBufferAttribute(e,i){return this.r=e.getX(i),this.g=e.getY(i),this.b=e.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const kn=new Le;Le.NAMES=Jy;let p1=0;class Fl extends Mo{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:p1++}),this.uuid=Eo(),this.name="",this.type="Material",this.blending=po,this.side=Er,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ip,this.blendDst=ap,this.blendEquation=ns,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Le(0,0,0),this.blendAlpha=0,this.depthFunc=go,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=R_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qs,this.stencilZFail=Qs,this.stencilZPass=Qs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const i in e){const r=e[i];if(r===void 0){console.warn(`THREE.Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){console.warn(`THREE.Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(r):l&&l.isVector3&&r&&r.isVector3?l.copy(r):this[i]=r}}toJSON(e){const i=e===void 0||typeof e=="string";i&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==po&&(r.blending=this.blending),this.side!==Er&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==ip&&(r.blendSrc=this.blendSrc),this.blendDst!==ap&&(r.blendDst=this.blendDst),this.blendEquation!==ns&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==go&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==R_&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Qs&&(r.stencilFail=this.stencilFail),this.stencilZFail!==Qs&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==Qs&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function l(c){const h=[];for(const d in c){const p=c[d];delete p.metadata,h.push(p)}return h}if(i){const c=l(e.textures),h=l(e.images);c.length>0&&(r.textures=c),h.length>0&&(r.images=h)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const i=e.clippingPlanes;let r=null;if(i!==null){const l=i.length;r=new Array(l);for(let c=0;c!==l;++c)r[c]=i[c].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Vc extends Fl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.combine=Oy,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const En=new tt,gc=new qt;let m1=0;class oa{constructor(e,i,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:m1++}),this.name="",this.array=e,this.itemSize=i,this.count=e!==void 0?e.length/i:0,this.normalized=r,this.usage=C_,this.updateRanges=[],this.gpuType=La,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,i){this.updateRanges.push({start:e,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,i,r){e*=this.itemSize,r*=i.itemSize;for(let l=0,c=this.itemSize;l<c;l++)this.array[e+l]=i.array[r+l];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let i=0,r=this.count;i<r;i++)gc.fromBufferAttribute(this,i),gc.applyMatrix3(e),this.setXY(i,gc.x,gc.y);else if(this.itemSize===3)for(let i=0,r=this.count;i<r;i++)En.fromBufferAttribute(this,i),En.applyMatrix3(e),this.setXYZ(i,En.x,En.y,En.z);return this}applyMatrix4(e){for(let i=0,r=this.count;i<r;i++)En.fromBufferAttribute(this,i),En.applyMatrix4(e),this.setXYZ(i,En.x,En.y,En.z);return this}applyNormalMatrix(e){for(let i=0,r=this.count;i<r;i++)En.fromBufferAttribute(this,i),En.applyNormalMatrix(e),this.setXYZ(i,En.x,En.y,En.z);return this}transformDirection(e){for(let i=0,r=this.count;i<r;i++)En.fromBufferAttribute(this,i),En.transformDirection(e),this.setXYZ(i,En.x,En.y,En.z);return this}set(e,i=0){return this.array.set(e,i),this}getComponent(e,i){let r=this.array[e*this.itemSize+i];return this.normalized&&(r=_l(r,this.array)),r}setComponent(e,i,r){return this.normalized&&(r=si(r,this.array)),this.array[e*this.itemSize+i]=r,this}getX(e){let i=this.array[e*this.itemSize];return this.normalized&&(i=_l(i,this.array)),i}setX(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize]=i,this}getY(e){let i=this.array[e*this.itemSize+1];return this.normalized&&(i=_l(i,this.array)),i}setY(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+1]=i,this}getZ(e){let i=this.array[e*this.itemSize+2];return this.normalized&&(i=_l(i,this.array)),i}setZ(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+2]=i,this}getW(e){let i=this.array[e*this.itemSize+3];return this.normalized&&(i=_l(i,this.array)),i}setW(e,i){return this.normalized&&(i=si(i,this.array)),this.array[e*this.itemSize+3]=i,this}setXY(e,i,r){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array)),this.array[e+0]=i,this.array[e+1]=r,this}setXYZ(e,i,r,l){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array),l=si(l,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this}setXYZW(e,i,r,l,c){return e*=this.itemSize,this.normalized&&(i=si(i,this.array),r=si(r,this.array),l=si(l,this.array),c=si(c,this.array)),this.array[e+0]=i,this.array[e+1]=r,this.array[e+2]=l,this.array[e+3]=c,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==C_&&(e.usage=this.usage),e}}class $y extends oa{constructor(e,i,r){super(new Uint16Array(e),i,r)}}class tx extends oa{constructor(e,i,r){super(new Uint32Array(e),i,r)}}class Ia extends oa{constructor(e,i,r){super(new Float32Array(e),i,r)}}let g1=0;const wi=new nn,Gd=new Fn,oo=new tt,_i=new Bl,Ml=new Bl,Nn=new tt;class br extends Mo{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g1++}),this.uuid=Eo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(jy(e)?tx:$y)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,i){return this.attributes[e]=i,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,i,r=0){this.groups.push({start:e,count:i,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,i){this.drawRange.start=e,this.drawRange.count=i}applyMatrix4(e){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(e),i.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const c=new ye().getNormalMatrix(e);r.applyNormalMatrix(c),r.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(e),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return wi.makeRotationFromQuaternion(e),this.applyMatrix4(wi),this}rotateX(e){return wi.makeRotationX(e),this.applyMatrix4(wi),this}rotateY(e){return wi.makeRotationY(e),this.applyMatrix4(wi),this}rotateZ(e){return wi.makeRotationZ(e),this.applyMatrix4(wi),this}translate(e,i,r){return wi.makeTranslation(e,i,r),this.applyMatrix4(wi),this}scale(e,i,r){return wi.makeScale(e,i,r),this.applyMatrix4(wi),this}lookAt(e){return Gd.lookAt(e),Gd.updateMatrix(),this.applyMatrix4(Gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(e){const i=this.getAttribute("position");if(i===void 0){const r=[];for(let l=0,c=e.length;l<c;l++){const h=e[l];r.push(h.x,h.y,h.z||0)}this.setAttribute("position",new Ia(r,3))}else{const r=Math.min(e.length,i.count);for(let l=0;l<r;l++){const c=e[l];i.setXYZ(l,c.x,c.y,c.z||0)}e.length>i.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Bl);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new tt(-1/0,-1/0,-1/0),new tt(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),i)for(let r=0,l=i.length;r<l;r++){const c=i[r];_i.setFromBufferAttribute(c),this.morphTargetsRelative?(Nn.addVectors(this.boundingBox.min,_i.min),this.boundingBox.expandByPoint(Nn),Nn.addVectors(this.boundingBox.max,_i.max),this.boundingBox.expandByPoint(Nn)):(this.boundingBox.expandByPoint(_i.min),this.boundingBox.expandByPoint(_i.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new im);const e=this.attributes.position,i=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new tt,1/0);return}if(e){const r=this.boundingSphere.center;if(_i.setFromBufferAttribute(e),i)for(let c=0,h=i.length;c<h;c++){const d=i[c];Ml.setFromBufferAttribute(d),this.morphTargetsRelative?(Nn.addVectors(_i.min,Ml.min),_i.expandByPoint(Nn),Nn.addVectors(_i.max,Ml.max),_i.expandByPoint(Nn)):(_i.expandByPoint(Ml.min),_i.expandByPoint(Ml.max))}_i.getCenter(r);let l=0;for(let c=0,h=e.count;c<h;c++)Nn.fromBufferAttribute(e,c),l=Math.max(l,r.distanceToSquared(Nn));if(i)for(let c=0,h=i.length;c<h;c++){const d=i[c],p=this.morphTargetsRelative;for(let m=0,v=d.count;m<v;m++)Nn.fromBufferAttribute(d,m),p&&(oo.fromBufferAttribute(e,m),Nn.add(oo)),l=Math.max(l,r.distanceToSquared(Nn))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,i=this.attributes;if(e===null||i.position===void 0||i.normal===void 0||i.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=i.position,l=i.normal,c=i.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new oa(new Float32Array(4*r.count),4));const h=this.getAttribute("tangent"),d=[],p=[];for(let H=0;H<r.count;H++)d[H]=new tt,p[H]=new tt;const m=new tt,v=new tt,g=new tt,y=new qt,S=new qt,T=new qt,R=new tt,M=new tt;function x(H,L,C){m.fromBufferAttribute(r,H),v.fromBufferAttribute(r,L),g.fromBufferAttribute(r,C),y.fromBufferAttribute(c,H),S.fromBufferAttribute(c,L),T.fromBufferAttribute(c,C),v.sub(m),g.sub(m),S.sub(y),T.sub(y);const B=1/(S.x*T.y-T.x*S.y);isFinite(B)&&(R.copy(v).multiplyScalar(T.y).addScaledVector(g,-S.y).multiplyScalar(B),M.copy(g).multiplyScalar(S.x).addScaledVector(v,-T.x).multiplyScalar(B),d[H].add(R),d[L].add(R),d[C].add(R),p[H].add(M),p[L].add(M),p[C].add(M))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let H=0,L=I.length;H<L;++H){const C=I[H],B=C.start,_t=C.count;for(let ft=B,Et=B+_t;ft<Et;ft+=3)x(e.getX(ft+0),e.getX(ft+1),e.getX(ft+2))}const O=new tt,U=new tt,$=new tt,V=new tt;function P(H){$.fromBufferAttribute(l,H),V.copy($);const L=d[H];O.copy(L),O.sub($.multiplyScalar($.dot(L))).normalize(),U.crossVectors(V,L);const B=U.dot(p[H])<0?-1:1;h.setXYZW(H,O.x,O.y,O.z,B)}for(let H=0,L=I.length;H<L;++H){const C=I[H],B=C.start,_t=C.count;for(let ft=B,Et=B+_t;ft<Et;ft+=3)P(e.getX(ft+0)),P(e.getX(ft+1)),P(e.getX(ft+2))}}computeVertexNormals(){const e=this.index,i=this.getAttribute("position");if(i!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new oa(new Float32Array(i.count*3),3),this.setAttribute("normal",r);else for(let y=0,S=r.count;y<S;y++)r.setXYZ(y,0,0,0);const l=new tt,c=new tt,h=new tt,d=new tt,p=new tt,m=new tt,v=new tt,g=new tt;if(e)for(let y=0,S=e.count;y<S;y+=3){const T=e.getX(y+0),R=e.getX(y+1),M=e.getX(y+2);l.fromBufferAttribute(i,T),c.fromBufferAttribute(i,R),h.fromBufferAttribute(i,M),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,R),m.fromBufferAttribute(r,M),d.add(v),p.add(v),m.add(v),r.setXYZ(T,d.x,d.y,d.z),r.setXYZ(R,p.x,p.y,p.z),r.setXYZ(M,m.x,m.y,m.z)}else for(let y=0,S=i.count;y<S;y+=3)l.fromBufferAttribute(i,y+0),c.fromBufferAttribute(i,y+1),h.fromBufferAttribute(i,y+2),v.subVectors(h,c),g.subVectors(l,c),v.cross(g),r.setXYZ(y+0,v.x,v.y,v.z),r.setXYZ(y+1,v.x,v.y,v.z),r.setXYZ(y+2,v.x,v.y,v.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let i=0,r=e.count;i<r;i++)Nn.fromBufferAttribute(e,i),Nn.normalize(),e.setXYZ(i,Nn.x,Nn.y,Nn.z)}toNonIndexed(){function e(d,p){const m=d.array,v=d.itemSize,g=d.normalized,y=new m.constructor(p.length*v);let S=0,T=0;for(let R=0,M=p.length;R<M;R++){d.isInterleavedBufferAttribute?S=p[R]*d.data.stride+d.offset:S=p[R]*v;for(let x=0;x<v;x++)y[T++]=m[S++]}return new oa(y,v,g)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new br,r=this.index.array,l=this.attributes;for(const d in l){const p=l[d],m=e(p,r);i.setAttribute(d,m)}const c=this.morphAttributes;for(const d in c){const p=[],m=c[d];for(let v=0,g=m.length;v<g;v++){const y=m[v],S=e(y,r);p.push(S)}i.morphAttributes[d]=p}i.morphTargetsRelative=this.morphTargetsRelative;const h=this.groups;for(let d=0,p=h.length;d<p;d++){const m=h[d];i.addGroup(m.start,m.count,m.materialIndex)}return i}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const m in p)p[m]!==void 0&&(e[m]=p[m]);return e}e.data={attributes:{}};const i=this.index;i!==null&&(e.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const r=this.attributes;for(const p in r){const m=r[p];e.data.attributes[p]=m.toJSON(e.data)}const l={};let c=!1;for(const p in this.morphAttributes){const m=this.morphAttributes[p],v=[];for(let g=0,y=m.length;g<y;g++){const S=m[g];v.push(S.toJSON(e.data))}v.length>0&&(l[p]=v,c=!0)}c&&(e.data.morphAttributes=l,e.data.morphTargetsRelative=this.morphTargetsRelative);const h=this.groups;h.length>0&&(e.data.groups=JSON.parse(JSON.stringify(h)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone());const l=e.attributes;for(const m in l){const v=l[m];this.setAttribute(m,v.clone(i))}const c=e.morphAttributes;for(const m in c){const v=[],g=c[m];for(let y=0,S=g.length;y<S;y++)v.push(g[y].clone(i));this.morphAttributes[m]=v}this.morphTargetsRelative=e.morphTargetsRelative;const h=e.groups;for(let m=0,v=h.length;m<v;m++){const g=h[m];this.addGroup(g.start,g.count,g.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const p=e.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const V_=new nn,Kr=new Qy,vc=new im,X_=new tt,_c=new tt,yc=new tt,xc=new tt,Vd=new tt,Sc=new tt,k_=new tt,Mc=new tt;class qn extends Fn{constructor(e=new br,i=new Vc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,i){return super.copy(e,i),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,r=Object.keys(i);if(r.length>0){const l=i[r[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let c=0,h=l.length;c<h;c++){const d=l[c].name||String(c);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=c}}}}getVertexPosition(e,i){const r=this.geometry,l=r.attributes.position,c=r.morphAttributes.position,h=r.morphTargetsRelative;i.fromBufferAttribute(l,e);const d=this.morphTargetInfluences;if(c&&d){Sc.set(0,0,0);for(let p=0,m=c.length;p<m;p++){const v=d[p],g=c[p];v!==0&&(Vd.fromBufferAttribute(g,e),h?Sc.addScaledVector(Vd,v):Sc.addScaledVector(Vd.sub(i),v))}i.add(Sc)}return i}raycast(e,i){const r=this.geometry,l=this.material,c=this.matrixWorld;l!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),vc.copy(r.boundingSphere),vc.applyMatrix4(c),Kr.copy(e.ray).recast(e.near),!(vc.containsPoint(Kr.origin)===!1&&(Kr.intersectSphere(vc,X_)===null||Kr.origin.distanceToSquared(X_)>(e.far-e.near)**2))&&(V_.copy(c).invert(),Kr.copy(e.ray).applyMatrix4(V_),!(r.boundingBox!==null&&Kr.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,i,Kr)))}_computeIntersections(e,i,r){let l;const c=this.geometry,h=this.material,d=c.index,p=c.attributes.position,m=c.attributes.uv,v=c.attributes.uv1,g=c.attributes.normal,y=c.groups,S=c.drawRange;if(d!==null)if(Array.isArray(h))for(let T=0,R=y.length;T<R;T++){const M=y[T],x=h[M.materialIndex],I=Math.max(M.start,S.start),O=Math.min(d.count,Math.min(M.start+M.count,S.start+S.count));for(let U=I,$=O;U<$;U+=3){const V=d.getX(U),P=d.getX(U+1),H=d.getX(U+2);l=Ec(this,x,e,r,m,v,g,V,P,H),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,S.start),R=Math.min(d.count,S.start+S.count);for(let M=T,x=R;M<x;M+=3){const I=d.getX(M),O=d.getX(M+1),U=d.getX(M+2);l=Ec(this,h,e,r,m,v,g,I,O,U),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(h))for(let T=0,R=y.length;T<R;T++){const M=y[T],x=h[M.materialIndex],I=Math.max(M.start,S.start),O=Math.min(p.count,Math.min(M.start+M.count,S.start+S.count));for(let U=I,$=O;U<$;U+=3){const V=U,P=U+1,H=U+2;l=Ec(this,x,e,r,m,v,g,V,P,H),l&&(l.faceIndex=Math.floor(U/3),l.face.materialIndex=M.materialIndex,i.push(l))}}else{const T=Math.max(0,S.start),R=Math.min(p.count,S.start+S.count);for(let M=T,x=R;M<x;M+=3){const I=M,O=M+1,U=M+2;l=Ec(this,h,e,r,m,v,g,I,O,U),l&&(l.faceIndex=Math.floor(M/3),i.push(l))}}}}function v1(o,e,i,r,l,c,h,d){let p;if(e.side===li?p=r.intersectTriangle(h,c,l,!0,d):p=r.intersectTriangle(l,c,h,e.side===Er,d),p===null)return null;Mc.copy(d),Mc.applyMatrix4(o.matrixWorld);const m=i.ray.origin.distanceTo(Mc);return m<i.near||m>i.far?null:{distance:m,point:Mc.clone(),object:o}}function Ec(o,e,i,r,l,c,h,d,p,m){o.getVertexPosition(d,_c),o.getVertexPosition(p,yc),o.getVertexPosition(m,xc);const v=v1(o,e,i,r,_c,yc,xc,k_);if(v){const g=new tt;Vi.getBarycoord(k_,_c,yc,xc,g),l&&(v.uv=Vi.getInterpolatedAttribute(l,d,p,m,g,new qt)),c&&(v.uv1=Vi.getInterpolatedAttribute(c,d,p,m,g,new qt)),h&&(v.normal=Vi.getInterpolatedAttribute(h,d,p,m,g,new tt),v.normal.dot(r.direction)>0&&v.normal.multiplyScalar(-1));const y={a:d,b:p,c:m,normal:new tt,materialIndex:0};Vi.getNormal(_c,yc,xc,y.normal),v.face=y,v.barycoord=g}return v}class To extends br{constructor(e=1,i=1,r=1,l=1,c=1,h=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:i,depth:r,widthSegments:l,heightSegments:c,depthSegments:h};const d=this;l=Math.floor(l),c=Math.floor(c),h=Math.floor(h);const p=[],m=[],v=[],g=[];let y=0,S=0;T("z","y","x",-1,-1,r,i,e,h,c,0),T("z","y","x",1,-1,r,i,-e,h,c,1),T("x","z","y",1,1,e,r,i,l,h,2),T("x","z","y",1,-1,e,r,-i,l,h,3),T("x","y","z",1,-1,e,i,r,l,c,4),T("x","y","z",-1,-1,e,i,-r,l,c,5),this.setIndex(p),this.setAttribute("position",new Ia(m,3)),this.setAttribute("normal",new Ia(v,3)),this.setAttribute("uv",new Ia(g,2));function T(R,M,x,I,O,U,$,V,P,H,L){const C=U/P,B=$/H,_t=U/2,ft=$/2,Et=V/2,ut=P+1,G=H+1;let st=0,q=0;const Mt=new tt;for(let bt=0;bt<G;bt++){const Ht=bt*B-ft;for(let te=0;te<ut;te++){const pe=te*C-_t;Mt[R]=pe*I,Mt[M]=Ht*O,Mt[x]=Et,m.push(Mt.x,Mt.y,Mt.z),Mt[R]=0,Mt[M]=0,Mt[x]=V>0?1:-1,v.push(Mt.x,Mt.y,Mt.z),g.push(te/P),g.push(1-bt/H),st+=1}}for(let bt=0;bt<H;bt++)for(let Ht=0;Ht<P;Ht++){const te=y+Ht+ut*bt,pe=y+Ht+ut*(bt+1),w=y+(Ht+1)+ut*(bt+1),W=y+(Ht+1)+ut*bt;p.push(te,pe,W),p.push(pe,w,W),q+=6}d.addGroup(S,q,L),S+=q,y+=st}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new To(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function xo(o){const e={};for(const i in o){e[i]={};for(const r in o[i]){const l=o[i][r];l&&(l.isColor||l.isMatrix3||l.isMatrix4||l.isVector2||l.isVector3||l.isVector4||l.isTexture||l.isQuaternion)?l.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[i][r]=null):e[i][r]=l.clone():Array.isArray(l)?e[i][r]=l.slice():e[i][r]=l}}return e}function Qn(o){const e={};for(let i=0;i<o.length;i++){const r=xo(o[i]);for(const l in r)e[l]=r[l]}return e}function _1(o){const e=[];for(let i=0;i<o.length;i++)e.push(o[i].clone());return e}function ex(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ze.workingColorSpace}const y1={clone:xo,merge:Qn};var x1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,S1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Tr extends Fl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x1,this.fragmentShader=S1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=xo(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const i=super.toJSON(e);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const h=this.uniforms[l].value;h&&h.isTexture?i.uniforms[l]={type:"t",value:h.toJSON(e).uuid}:h&&h.isColor?i.uniforms[l]={type:"c",value:h.getHex()}:h&&h.isVector2?i.uniforms[l]={type:"v2",value:h.toArray()}:h&&h.isVector3?i.uniforms[l]={type:"v3",value:h.toArray()}:h&&h.isVector4?i.uniforms[l]={type:"v4",value:h.toArray()}:h&&h.isMatrix3?i.uniforms[l]={type:"m3",value:h.toArray()}:h&&h.isMatrix4?i.uniforms[l]={type:"m4",value:h.toArray()}:i.uniforms[l]={value:h}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const r={};for(const l in this.extensions)this.extensions[l]===!0&&(r[l]=!0);return Object.keys(r).length>0&&(i.extensions=r),i}}class nx extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new nn,this.projectionMatrix=new nn,this.projectionMatrixInverse=new nn,this.coordinateSystem=Oa}copy(e,i){return super.copy(e,i),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,i){super.updateWorldMatrix(e,i),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const yr=new tt,q_=new qt,Y_=new qt;class Ui extends nx{constructor(e=50,i=1,r=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const i=.5*this.getFilmHeight()/e;this.fov=Vp*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Md*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Vp*2*Math.atan(Math.tan(Md*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,i,r){yr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(yr.x,yr.y).multiplyScalar(-e/yr.z),yr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(yr.x,yr.y).multiplyScalar(-e/yr.z)}getViewSize(e,i){return this.getViewBounds(e,q_,Y_),i.subVectors(Y_,q_)}setViewOffset(e,i,r,l,c,h){this.aspect=e/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let i=e*Math.tan(Md*.5*this.fov)/this.zoom,r=2*i,l=this.aspect*r,c=-.5*l;const h=this.view;if(this.view!==null&&this.view.enabled){const p=h.fullWidth,m=h.fullHeight;c+=h.offsetX*l/p,i-=h.offsetY*r/m,l*=h.width/p,r*=h.height/m}const d=this.filmOffset;d!==0&&(c+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(c,c+l,i,i-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}const lo=-90,uo=1;class M1 extends Fn{constructor(e,i,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ui(lo,uo,e,i);l.layers=this.layers,this.add(l);const c=new Ui(lo,uo,e,i);c.layers=this.layers,this.add(c);const h=new Ui(lo,uo,e,i);h.layers=this.layers,this.add(h);const d=new Ui(lo,uo,e,i);d.layers=this.layers,this.add(d);const p=new Ui(lo,uo,e,i);p.layers=this.layers,this.add(p);const m=new Ui(lo,uo,e,i);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,i=this.children.concat(),[r,l,c,h,d,p]=i;for(const m of i)this.remove(m);if(e===Oa)r.up.set(0,1,0),r.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),c.up.set(0,0,-1),c.lookAt(0,1,0),h.up.set(0,0,1),h.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(e===Hc)r.up.set(0,-1,0),r.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),c.up.set(0,0,1),c.lookAt(0,1,0),h.up.set(0,0,-1),h.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of i)this.add(m),m.updateMatrixWorld()}update(e,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:l}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[c,h,d,p,m,v]=this.children,g=e.getRenderTarget(),y=e.getActiveCubeFace(),S=e.getActiveMipmapLevel(),T=e.xr.enabled;e.xr.enabled=!1;const R=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,l),e.render(i,c),e.setRenderTarget(r,1,l),e.render(i,h),e.setRenderTarget(r,2,l),e.render(i,d),e.setRenderTarget(r,3,l),e.render(i,p),e.setRenderTarget(r,4,l),e.render(i,m),r.texture.generateMipmaps=R,e.setRenderTarget(r,5,l),e.render(i,v),e.setRenderTarget(g,y,S),e.xr.enabled=T,r.texture.needsPMREMUpdate=!0}}class ix extends Jn{constructor(e=[],i=vo,r,l,c,h,d,p,m,v){super(e,i,r,l,c,h,d,p,m,v),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class E1 extends ls{constructor(e=1,i={}){super(e,e,i),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},l=[r,r,r,r,r,r];this.texture=new ix(l,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=i.generateMipmaps!==void 0?i.generateMipmaps:!1,this.texture.minFilter=i.minFilter!==void 0?i.minFilter:sa}fromEquirectangularTexture(e,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new To(5,5,5),c=new Tr({name:"CubemapFromEquirect",uniforms:xo(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:li,blending:Sr});c.uniforms.tEquirect.value=i;const h=new qn(l,c),d=i.minFilter;return i.minFilter===rs&&(i.minFilter=sa),new M1(1,10,this).update(e,h),i.minFilter=d,h.geometry.dispose(),h.material.dispose(),this}clear(e,i=!0,r=!0,l=!0){const c=e.getRenderTarget();for(let h=0;h<6;h++)e.setRenderTarget(this,h),e.clear(i,r,l);e.setRenderTarget(c)}}class fo extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const T1={type:"move"};class Xd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new fo,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new fo,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new tt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new tt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new fo,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new tt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new tt),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const i=this._hand;if(i)for(const r of e.hand.values())this._getHandJoint(i,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,i,r){let l=null,c=null,h=null;const d=this._targetRay,p=this._grip,m=this._hand;if(e&&i.session.visibilityState!=="visible-blurred"){if(m&&e.hand){h=!0;for(const R of e.hand.values()){const M=i.getJointPose(R,r),x=this._getHandJoint(m,R);M!==null&&(x.matrix.fromArray(M.transform.matrix),x.matrix.decompose(x.position,x.rotation,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=M.radius),x.visible=M!==null}const v=m.joints["index-finger-tip"],g=m.joints["thumb-tip"],y=v.position.distanceTo(g.position),S=.02,T=.005;m.inputState.pinching&&y>S+T?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&y<=S-T&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else p!==null&&e.gripSpace&&(c=i.getPose(e.gripSpace,r),c!==null&&(p.matrix.fromArray(c.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,c.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(c.linearVelocity)):p.hasLinearVelocity=!1,c.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(c.angularVelocity)):p.hasAngularVelocity=!1));d!==null&&(l=i.getPose(e.targetRaySpace,r),l===null&&c!==null&&(l=c),l!==null&&(d.matrix.fromArray(l.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,l.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(l.linearVelocity)):d.hasLinearVelocity=!1,l.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(l.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(T1)))}return d!==null&&(d.visible=l!==null),p!==null&&(p.visible=c!==null),m!==null&&(m.visible=h!==null),this}_getHandJoint(e,i){if(e.joints[i.jointName]===void 0){const r=new fo;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[i.jointName]=r,e.add(r)}return e.joints[i.jointName]}}class b1 extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new la,this.environmentIntensity=1,this.environmentRotation=new la,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,i){return super.copy(e,i),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const i=super.toJSON(e);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(i.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(i.object.backgroundIntensity=this.backgroundIntensity),i.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(i.object.environmentIntensity=this.environmentIntensity),i.object.environmentRotation=this.environmentRotation.toArray(),i}}const kd=new tt,A1=new tt,R1=new ye;class ts{constructor(e=new tt(1,0,0),i=0){this.isPlane=!0,this.normal=e,this.constant=i}set(e,i){return this.normal.copy(e),this.constant=i,this}setComponents(e,i,r,l){return this.normal.set(e,i,r),this.constant=l,this}setFromNormalAndCoplanarPoint(e,i){return this.normal.copy(e),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(e,i,r){const l=kd.subVectors(r,i).cross(A1.subVectors(e,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,i){return i.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,i){const r=e.delta(kd),l=this.normal.dot(r);if(l===0)return this.distanceToPoint(e.start)===0?i.copy(e.start):null;const c=-(e.start.dot(this.normal)+this.constant)/l;return c<0||c>1?null:i.copy(e.start).addScaledVector(r,c)}intersectsLine(e){const i=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return i<0&&r>0||r<0&&i>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,i){const r=i||R1.getNormalMatrix(e),l=this.coplanarPoint(kd).applyMatrix4(e),c=this.normal.applyMatrix3(r).normalize();return this.constant=-l.dot(c),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Qr=new im,Tc=new tt;class rm{constructor(e=new ts,i=new ts,r=new ts,l=new ts,c=new ts,h=new ts){this.planes=[e,i,r,l,c,h]}set(e,i,r,l,c,h){const d=this.planes;return d[0].copy(e),d[1].copy(i),d[2].copy(r),d[3].copy(l),d[4].copy(c),d[5].copy(h),this}copy(e){const i=this.planes;for(let r=0;r<6;r++)i[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,i=Oa){const r=this.planes,l=e.elements,c=l[0],h=l[1],d=l[2],p=l[3],m=l[4],v=l[5],g=l[6],y=l[7],S=l[8],T=l[9],R=l[10],M=l[11],x=l[12],I=l[13],O=l[14],U=l[15];if(r[0].setComponents(p-c,y-m,M-S,U-x).normalize(),r[1].setComponents(p+c,y+m,M+S,U+x).normalize(),r[2].setComponents(p+h,y+v,M+T,U+I).normalize(),r[3].setComponents(p-h,y-v,M-T,U-I).normalize(),r[4].setComponents(p-d,y-g,M-R,U-O).normalize(),i===Oa)r[5].setComponents(p+d,y+g,M+R,U+O).normalize();else if(i===Hc)r[5].setComponents(d,g,R,O).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const i=e.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Qr.copy(i.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qr)}intersectsSprite(e){return Qr.center.set(0,0,0),Qr.radius=.7071067811865476,Qr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qr)}intersectsSphere(e){const i=this.planes,r=e.center,l=-e.radius;for(let c=0;c<6;c++)if(i[c].distanceToPoint(r)<l)return!1;return!0}intersectsBox(e){const i=this.planes;for(let r=0;r<6;r++){const l=i[r];if(Tc.x=l.normal.x>0?e.max.x:e.min.x,Tc.y=l.normal.y>0?e.max.y:e.min.y,Tc.z=l.normal.z>0?e.max.z:e.min.z,l.distanceToPoint(Tc)<0)return!1}return!0}containsPoint(e){const i=this.planes;for(let r=0;r<6;r++)if(i[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class sm extends Jn{constructor(e,i,r,l,c,h,d,p,m){super(e,i,r,l,c,h,d,p,m),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ax extends Jn{constructor(e,i,r=os,l,c,h,d=ki,p=ki,m,v=Nl){if(v!==Nl&&v!==Ll)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,l,c,h,d,p,v,r,m),this.isDepthTexture=!0,this.image={width:e,height:i},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new nm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const i=super.toJSON(e);return this.compareFunction!==null&&(i.compareFunction=this.compareFunction),i}}class ua{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,i){const r=this.getUtoTmapping(e);return this.getPoint(r,i)}getPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return i}getSpacedPoints(e=5){const i=[];for(let r=0;r<=e;r++)i.push(this.getPointAt(r/e));return i}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const i=[];let r,l=this.getPoint(0),c=0;i.push(0);for(let h=1;h<=e;h++)r=this.getPoint(h/e),c+=r.distanceTo(l),i.push(c),l=r;return this.cacheArcLengths=i,i}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,i=null){const r=this.getLengths();let l=0;const c=r.length;let h;i?h=i:h=e*r[c-1];let d=0,p=c-1,m;for(;d<=p;)if(l=Math.floor(d+(p-d)/2),m=r[l]-h,m<0)d=l+1;else if(m>0)p=l-1;else{p=l;break}if(l=p,r[l]===h)return l/(c-1);const v=r[l],y=r[l+1]-v,S=(h-v)/y;return(l+S)/(c-1)}getTangent(e,i){let l=e-1e-4,c=e+1e-4;l<0&&(l=0),c>1&&(c=1);const h=this.getPoint(l),d=this.getPoint(c),p=i||(h.isVector2?new qt:new tt);return p.copy(d).sub(h).normalize(),p}getTangentAt(e,i){const r=this.getUtoTmapping(e);return this.getTangent(r,i)}computeFrenetFrames(e,i=!1){const r=new tt,l=[],c=[],h=[],d=new tt,p=new nn;for(let S=0;S<=e;S++){const T=S/e;l[S]=this.getTangentAt(T,new tt)}c[0]=new tt,h[0]=new tt;let m=Number.MAX_VALUE;const v=Math.abs(l[0].x),g=Math.abs(l[0].y),y=Math.abs(l[0].z);v<=m&&(m=v,r.set(1,0,0)),g<=m&&(m=g,r.set(0,1,0)),y<=m&&r.set(0,0,1),d.crossVectors(l[0],r).normalize(),c[0].crossVectors(l[0],d),h[0].crossVectors(l[0],c[0]);for(let S=1;S<=e;S++){if(c[S]=c[S-1].clone(),h[S]=h[S-1].clone(),d.crossVectors(l[S-1],l[S]),d.length()>Number.EPSILON){d.normalize();const T=Math.acos(Te(l[S-1].dot(l[S]),-1,1));c[S].applyMatrix4(p.makeRotationAxis(d,T))}h[S].crossVectors(l[S],c[S])}if(i===!0){let S=Math.acos(Te(c[0].dot(c[e]),-1,1));S/=e,l[0].dot(d.crossVectors(c[0],c[e]))>0&&(S=-S);for(let T=1;T<=e;T++)c[T].applyMatrix4(p.makeRotationAxis(l[T],S*T)),h[T].crossVectors(l[T],c[T])}return{tangents:l,normals:c,binormals:h}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){const e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}}class om extends ua{constructor(e=0,i=0,r=1,l=1,c=0,h=Math.PI*2,d=!1,p=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=i,this.xRadius=r,this.yRadius=l,this.aStartAngle=c,this.aEndAngle=h,this.aClockwise=d,this.aRotation=p}getPoint(e,i=new qt){const r=i,l=Math.PI*2;let c=this.aEndAngle-this.aStartAngle;const h=Math.abs(c)<Number.EPSILON;for(;c<0;)c+=l;for(;c>l;)c-=l;c<Number.EPSILON&&(h?c=0:c=l),this.aClockwise===!0&&!h&&(c===l?c=-l:c=c-l);const d=this.aStartAngle+e*c;let p=this.aX+this.xRadius*Math.cos(d),m=this.aY+this.yRadius*Math.sin(d);if(this.aRotation!==0){const v=Math.cos(this.aRotation),g=Math.sin(this.aRotation),y=p-this.aX,S=m-this.aY;p=y*v-S*g+this.aX,m=y*g+S*v+this.aY}return r.set(p,m)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class C1 extends om{constructor(e,i,r,l,c,h){super(e,i,r,r,l,c,h),this.isArcCurve=!0,this.type="ArcCurve"}}function lm(){let o=0,e=0,i=0,r=0;function l(c,h,d,p){o=c,e=d,i=-3*c+3*h-2*d-p,r=2*c-2*h+d+p}return{initCatmullRom:function(c,h,d,p,m){l(h,d,m*(d-c),m*(p-h))},initNonuniformCatmullRom:function(c,h,d,p,m,v,g){let y=(h-c)/m-(d-c)/(m+v)+(d-h)/v,S=(d-h)/v-(p-h)/(v+g)+(p-d)/g;y*=v,S*=v,l(h,d,y,S)},calc:function(c){const h=c*c,d=h*c;return o+e*c+i*h+r*d}}}const bc=new tt,qd=new lm,Yd=new lm,Wd=new lm;class w1 extends ua{constructor(e=[],i=!1,r="centripetal",l=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=i,this.curveType=r,this.tension=l}getPoint(e,i=new tt){const r=i,l=this.points,c=l.length,h=(c-(this.closed?0:1))*e;let d=Math.floor(h),p=h-d;this.closed?d+=d>0?0:(Math.floor(Math.abs(d)/c)+1)*c:p===0&&d===c-1&&(d=c-2,p=1);let m,v;this.closed||d>0?m=l[(d-1)%c]:(bc.subVectors(l[0],l[1]).add(l[0]),m=bc);const g=l[d%c],y=l[(d+1)%c];if(this.closed||d+2<c?v=l[(d+2)%c]:(bc.subVectors(l[c-1],l[c-2]).add(l[c-1]),v=bc),this.curveType==="centripetal"||this.curveType==="chordal"){const S=this.curveType==="chordal"?.5:.25;let T=Math.pow(m.distanceToSquared(g),S),R=Math.pow(g.distanceToSquared(y),S),M=Math.pow(y.distanceToSquared(v),S);R<1e-4&&(R=1),T<1e-4&&(T=R),M<1e-4&&(M=R),qd.initNonuniformCatmullRom(m.x,g.x,y.x,v.x,T,R,M),Yd.initNonuniformCatmullRom(m.y,g.y,y.y,v.y,T,R,M),Wd.initNonuniformCatmullRom(m.z,g.z,y.z,v.z,T,R,M)}else this.curveType==="catmullrom"&&(qd.initCatmullRom(m.x,g.x,y.x,v.x,this.tension),Yd.initCatmullRom(m.y,g.y,y.y,v.y,this.tension),Wd.initCatmullRom(m.z,g.z,y.z,v.z,this.tension));return r.set(qd.calc(p),Yd.calc(p),Wd.calc(p)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new tt().fromArray(l))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function W_(o,e,i,r,l){const c=(r-e)*.5,h=(l-i)*.5,d=o*o,p=o*d;return(2*i-2*r+c+h)*p+(-3*i+3*r-2*c-h)*d+c*o+i}function D1(o,e){const i=1-o;return i*i*e}function U1(o,e){return 2*(1-o)*o*e}function N1(o,e){return o*o*e}function Rl(o,e,i,r){return D1(o,e)+U1(o,i)+N1(o,r)}function L1(o,e){const i=1-o;return i*i*i*e}function O1(o,e){const i=1-o;return 3*i*i*o*e}function z1(o,e){return 3*(1-o)*o*o*e}function P1(o,e){return o*o*o*e}function Cl(o,e,i,r,l){return L1(o,e)+O1(o,i)+z1(o,r)+P1(o,l)}class rx extends ua{constructor(e=new qt,i=new qt,r=new qt,l=new qt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=i,this.v2=r,this.v3=l}getPoint(e,i=new qt){const r=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return r.set(Cl(e,l.x,c.x,h.x,d.x),Cl(e,l.y,c.y,h.y,d.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class I1 extends ua{constructor(e=new tt,i=new tt,r=new tt,l=new tt){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=i,this.v2=r,this.v3=l}getPoint(e,i=new tt){const r=i,l=this.v0,c=this.v1,h=this.v2,d=this.v3;return r.set(Cl(e,l.x,c.x,h.x,d.x),Cl(e,l.y,c.y,h.y,d.y),Cl(e,l.z,c.z,h.z,d.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class sx extends ua{constructor(e=new qt,i=new qt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=i}getPoint(e,i=new qt){const r=i;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new qt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class B1 extends ua{constructor(e=new tt,i=new tt){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=i}getPoint(e,i=new tt){const r=i;return e===1?r.copy(this.v2):(r.copy(this.v2).sub(this.v1),r.multiplyScalar(e).add(this.v1)),r}getPointAt(e,i){return this.getPoint(e,i)}getTangent(e,i=new tt){return i.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,i){return this.getTangent(e,i)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class ox extends ua{constructor(e=new qt,i=new qt,r=new qt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=i,this.v2=r}getPoint(e,i=new qt){const r=i,l=this.v0,c=this.v1,h=this.v2;return r.set(Rl(e,l.x,c.x,h.x),Rl(e,l.y,c.y,h.y)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class F1 extends ua{constructor(e=new tt,i=new tt,r=new tt){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=i,this.v2=r}getPoint(e,i=new tt){const r=i,l=this.v0,c=this.v1,h=this.v2;return r.set(Rl(e,l.x,c.x,h.x),Rl(e,l.y,c.y,h.y),Rl(e,l.z,c.z,h.z)),r}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class lx extends ua{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,i=new qt){const r=i,l=this.points,c=(l.length-1)*e,h=Math.floor(c),d=c-h,p=l[h===0?h:h-1],m=l[h],v=l[h>l.length-2?l.length-1:h+1],g=l[h>l.length-3?l.length-1:h+2];return r.set(W_(d,p.x,m.x,v.x,g.x),W_(d,p.y,m.y,v.y,g.y)),r}copy(e){super.copy(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let i=0,r=this.points.length;i<r;i++){const l=this.points[i];e.points.push(l.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let i=0,r=e.points.length;i<r;i++){const l=e.points[i];this.points.push(new qt().fromArray(l))}return this}}var Xp=Object.freeze({__proto__:null,ArcCurve:C1,CatmullRomCurve3:w1,CubicBezierCurve:rx,CubicBezierCurve3:I1,EllipseCurve:om,LineCurve:sx,LineCurve3:B1,QuadraticBezierCurve:ox,QuadraticBezierCurve3:F1,SplineCurve:lx});class H1 extends ua{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),i=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(i)){const r=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Xp[r](i,e))}return this}getPoint(e,i){const r=e*this.getLength(),l=this.getCurveLengths();let c=0;for(;c<l.length;){if(l[c]>=r){const h=l[c]-r,d=this.curves[c],p=d.getLength(),m=p===0?0:1-h/p;return d.getPointAt(m,i)}c++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let i=0;for(let r=0,l=this.curves.length;r<l;r++)i+=this.curves[r].getLength(),e.push(i);return this.cacheLengths=e,e}getSpacedPoints(e=40){const i=[];for(let r=0;r<=e;r++)i.push(this.getPoint(r/e));return this.autoClose&&i.push(i[0]),i}getPoints(e=12){const i=[];let r;for(let l=0,c=this.curves;l<c.length;l++){const h=c[l],d=h.isEllipseCurve?e*2:h.isLineCurve||h.isLineCurve3?1:h.isSplineCurve?e*h.points.length:e,p=h.getPoints(d);for(let m=0;m<p.length;m++){const v=p[m];r&&r.equals(v)||(i.push(v),r=v)}}return this.autoClose&&i.length>1&&!i[i.length-1].equals(i[0])&&i.push(i[0]),i}copy(e){super.copy(e),this.curves=[];for(let i=0,r=e.curves.length;i<r;i++){const l=e.curves[i];this.curves.push(l.clone())}return this.autoClose=e.autoClose,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let i=0,r=this.curves.length;i<r;i++){const l=this.curves[i];e.curves.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let i=0,r=e.curves.length;i<r;i++){const l=e.curves[i];this.curves.push(new Xp[l.type]().fromJSON(l))}return this}}class Z_ extends H1{constructor(e){super(),this.type="Path",this.currentPoint=new qt,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let i=1,r=e.length;i<r;i++)this.lineTo(e[i].x,e[i].y);return this}moveTo(e,i){return this.currentPoint.set(e,i),this}lineTo(e,i){const r=new sx(this.currentPoint.clone(),new qt(e,i));return this.curves.push(r),this.currentPoint.set(e,i),this}quadraticCurveTo(e,i,r,l){const c=new ox(this.currentPoint.clone(),new qt(e,i),new qt(r,l));return this.curves.push(c),this.currentPoint.set(r,l),this}bezierCurveTo(e,i,r,l,c,h){const d=new rx(this.currentPoint.clone(),new qt(e,i),new qt(r,l),new qt(c,h));return this.curves.push(d),this.currentPoint.set(c,h),this}splineThru(e){const i=[this.currentPoint.clone()].concat(e),r=new lx(i);return this.curves.push(r),this.currentPoint.copy(e[e.length-1]),this}arc(e,i,r,l,c,h){const d=this.currentPoint.x,p=this.currentPoint.y;return this.absarc(e+d,i+p,r,l,c,h),this}absarc(e,i,r,l,c,h){return this.absellipse(e,i,r,r,l,c,h),this}ellipse(e,i,r,l,c,h,d,p){const m=this.currentPoint.x,v=this.currentPoint.y;return this.absellipse(e+m,i+v,r,l,c,h,d,p),this}absellipse(e,i,r,l,c,h,d,p){const m=new om(e,i,r,l,c,h,d,p);if(this.curves.length>0){const g=m.getPoint(0);g.equals(this.currentPoint)||this.lineTo(g.x,g.y)}this.curves.push(m);const v=m.getPoint(1);return this.currentPoint.copy(v),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ux extends Z_{constructor(e){super(e),this.uuid=Eo(),this.type="Shape",this.holes=[]}getPointsHoles(e){const i=[];for(let r=0,l=this.holes.length;r<l;r++)i[r]=this.holes[r].getPoints(e);return i}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let i=0,r=e.holes.length;i<r;i++){const l=e.holes[i];this.holes.push(l.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let i=0,r=this.holes.length;i<r;i++){const l=this.holes[i];e.holes.push(l.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let i=0,r=e.holes.length;i<r;i++){const l=e.holes[i];this.holes.push(new Z_().fromJSON(l))}return this}}function G1(o,e,i=2){const r=e&&e.length,l=r?e[0]*i:o.length;let c=cx(o,0,l,i,!0);const h=[];if(!c||c.next===c.prev)return h;let d,p,m;if(r&&(c=Y1(o,e,c,i)),o.length>80*i){d=1/0,p=1/0;let v=-1/0,g=-1/0;for(let y=i;y<l;y+=i){const S=o[y],T=o[y+1];S<d&&(d=S),T<p&&(p=T),S>v&&(v=S),T>g&&(g=T)}m=Math.max(v-d,g-p),m=m!==0?32767/m:0}return Ol(c,h,i,d,p,m,0),h}function cx(o,e,i,r,l){let c;if(l===iT(o,e,i,r)>0)for(let h=e;h<i;h+=r)c=j_(h/r|0,o[h],o[h+1],c);else for(let h=i-r;h>=e;h-=r)c=j_(h/r|0,o[h],o[h+1],c);return c&&So(c,c.next)&&(Pl(c),c=c.next),c}function us(o,e){if(!o)return o;e||(e=o);let i=o,r;do if(r=!1,!i.steiner&&(So(i,i.next)||ln(i.prev,i,i.next)===0)){if(Pl(i),i=e=i.prev,i===i.next)break;r=!0}else i=i.next;while(r||i!==e);return e}function Ol(o,e,i,r,l,c,h){if(!o)return;!h&&c&&Q1(o,r,l,c);let d=o;for(;o.prev!==o.next;){const p=o.prev,m=o.next;if(c?X1(o,r,l,c):V1(o)){e.push(p.i,o.i,m.i),Pl(o),o=m.next,d=m.next;continue}if(o=m,o===d){h?h===1?(o=k1(us(o),e),Ol(o,e,i,r,l,c,2)):h===2&&q1(o,e,i,r,l,c):Ol(us(o),e,i,r,l,c,1);break}}}function V1(o){const e=o.prev,i=o,r=o.next;if(ln(e,i,r)>=0)return!1;const l=e.x,c=i.x,h=r.x,d=e.y,p=i.y,m=r.y,v=Math.min(l,c,h),g=Math.min(d,p,m),y=Math.max(l,c,h),S=Math.max(d,p,m);let T=r.next;for(;T!==e;){if(T.x>=v&&T.x<=y&&T.y>=g&&T.y<=S&&bl(l,d,c,p,h,m,T.x,T.y)&&ln(T.prev,T,T.next)>=0)return!1;T=T.next}return!0}function X1(o,e,i,r){const l=o.prev,c=o,h=o.next;if(ln(l,c,h)>=0)return!1;const d=l.x,p=c.x,m=h.x,v=l.y,g=c.y,y=h.y,S=Math.min(d,p,m),T=Math.min(v,g,y),R=Math.max(d,p,m),M=Math.max(v,g,y),x=kp(S,T,e,i,r),I=kp(R,M,e,i,r);let O=o.prevZ,U=o.nextZ;for(;O&&O.z>=x&&U&&U.z<=I;){if(O.x>=S&&O.x<=R&&O.y>=T&&O.y<=M&&O!==l&&O!==h&&bl(d,v,p,g,m,y,O.x,O.y)&&ln(O.prev,O,O.next)>=0||(O=O.prevZ,U.x>=S&&U.x<=R&&U.y>=T&&U.y<=M&&U!==l&&U!==h&&bl(d,v,p,g,m,y,U.x,U.y)&&ln(U.prev,U,U.next)>=0))return!1;U=U.nextZ}for(;O&&O.z>=x;){if(O.x>=S&&O.x<=R&&O.y>=T&&O.y<=M&&O!==l&&O!==h&&bl(d,v,p,g,m,y,O.x,O.y)&&ln(O.prev,O,O.next)>=0)return!1;O=O.prevZ}for(;U&&U.z<=I;){if(U.x>=S&&U.x<=R&&U.y>=T&&U.y<=M&&U!==l&&U!==h&&bl(d,v,p,g,m,y,U.x,U.y)&&ln(U.prev,U,U.next)>=0)return!1;U=U.nextZ}return!0}function k1(o,e){let i=o;do{const r=i.prev,l=i.next.next;!So(r,l)&&hx(r,i,i.next,l)&&zl(r,l)&&zl(l,r)&&(e.push(r.i,i.i,l.i),Pl(i),Pl(i.next),i=o=l),i=i.next}while(i!==o);return us(i)}function q1(o,e,i,r,l,c){let h=o;do{let d=h.next.next;for(;d!==h.prev;){if(h.i!==d.i&&tT(h,d)){let p=dx(h,d);h=us(h,h.next),p=us(p,p.next),Ol(h,e,i,r,l,c,0),Ol(p,e,i,r,l,c,0);return}d=d.next}h=h.next}while(h!==o)}function Y1(o,e,i,r){const l=[];for(let c=0,h=e.length;c<h;c++){const d=e[c]*r,p=c<h-1?e[c+1]*r:o.length,m=cx(o,d,p,r,!1);m===m.next&&(m.steiner=!0),l.push($1(m))}l.sort(W1);for(let c=0;c<l.length;c++)i=Z1(l[c],i);return i}function W1(o,e){let i=o.x-e.x;if(i===0&&(i=o.y-e.y,i===0)){const r=(o.next.y-o.y)/(o.next.x-o.x),l=(e.next.y-e.y)/(e.next.x-e.x);i=r-l}return i}function Z1(o,e){const i=j1(o,e);if(!i)return e;const r=dx(i,o);return us(r,r.next),us(i,i.next)}function j1(o,e){let i=e;const r=o.x,l=o.y;let c=-1/0,h;if(So(o,i))return i;do{if(So(o,i.next))return i.next;if(l<=i.y&&l>=i.next.y&&i.next.y!==i.y){const g=i.x+(l-i.y)*(i.next.x-i.x)/(i.next.y-i.y);if(g<=r&&g>c&&(c=g,h=i.x<i.next.x?i:i.next,g===r))return h}i=i.next}while(i!==e);if(!h)return null;const d=h,p=h.x,m=h.y;let v=1/0;i=h;do{if(r>=i.x&&i.x>=p&&r!==i.x&&fx(l<m?r:c,l,p,m,l<m?c:r,l,i.x,i.y)){const g=Math.abs(l-i.y)/(r-i.x);zl(i,o)&&(g<v||g===v&&(i.x>h.x||i.x===h.x&&K1(h,i)))&&(h=i,v=g)}i=i.next}while(i!==d);return h}function K1(o,e){return ln(o.prev,o,e.prev)<0&&ln(e.next,o,o.next)<0}function Q1(o,e,i,r){let l=o;do l.z===0&&(l.z=kp(l.x,l.y,e,i,r)),l.prevZ=l.prev,l.nextZ=l.next,l=l.next;while(l!==o);l.prevZ.nextZ=null,l.prevZ=null,J1(l)}function J1(o){let e,i=1;do{let r=o,l;o=null;let c=null;for(e=0;r;){e++;let h=r,d=0;for(let m=0;m<i&&(d++,h=h.nextZ,!!h);m++);let p=i;for(;d>0||p>0&&h;)d!==0&&(p===0||!h||r.z<=h.z)?(l=r,r=r.nextZ,d--):(l=h,h=h.nextZ,p--),c?c.nextZ=l:o=l,l.prevZ=c,c=l;r=h}c.nextZ=null,i*=2}while(e>1);return o}function kp(o,e,i,r,l){return o=(o-i)*l|0,e=(e-r)*l|0,o=(o|o<<8)&16711935,o=(o|o<<4)&252645135,o=(o|o<<2)&858993459,o=(o|o<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,o|e<<1}function $1(o){let e=o,i=o;do(e.x<i.x||e.x===i.x&&e.y<i.y)&&(i=e),e=e.next;while(e!==o);return i}function fx(o,e,i,r,l,c,h,d){return(l-h)*(e-d)>=(o-h)*(c-d)&&(o-h)*(r-d)>=(i-h)*(e-d)&&(i-h)*(c-d)>=(l-h)*(r-d)}function bl(o,e,i,r,l,c,h,d){return!(o===h&&e===d)&&fx(o,e,i,r,l,c,h,d)}function tT(o,e){return o.next.i!==e.i&&o.prev.i!==e.i&&!eT(o,e)&&(zl(o,e)&&zl(e,o)&&nT(o,e)&&(ln(o.prev,o,e.prev)||ln(o,e.prev,e))||So(o,e)&&ln(o.prev,o,o.next)>0&&ln(e.prev,e,e.next)>0)}function ln(o,e,i){return(e.y-o.y)*(i.x-e.x)-(e.x-o.x)*(i.y-e.y)}function So(o,e){return o.x===e.x&&o.y===e.y}function hx(o,e,i,r){const l=Rc(ln(o,e,i)),c=Rc(ln(o,e,r)),h=Rc(ln(i,r,o)),d=Rc(ln(i,r,e));return!!(l!==c&&h!==d||l===0&&Ac(o,i,e)||c===0&&Ac(o,r,e)||h===0&&Ac(i,o,r)||d===0&&Ac(i,e,r))}function Ac(o,e,i){return e.x<=Math.max(o.x,i.x)&&e.x>=Math.min(o.x,i.x)&&e.y<=Math.max(o.y,i.y)&&e.y>=Math.min(o.y,i.y)}function Rc(o){return o>0?1:o<0?-1:0}function eT(o,e){let i=o;do{if(i.i!==o.i&&i.next.i!==o.i&&i.i!==e.i&&i.next.i!==e.i&&hx(i,i.next,o,e))return!0;i=i.next}while(i!==o);return!1}function zl(o,e){return ln(o.prev,o,o.next)<0?ln(o,e,o.next)>=0&&ln(o,o.prev,e)>=0:ln(o,e,o.prev)<0||ln(o,o.next,e)<0}function nT(o,e){let i=o,r=!1;const l=(o.x+e.x)/2,c=(o.y+e.y)/2;do i.y>c!=i.next.y>c&&i.next.y!==i.y&&l<(i.next.x-i.x)*(c-i.y)/(i.next.y-i.y)+i.x&&(r=!r),i=i.next;while(i!==o);return r}function dx(o,e){const i=qp(o.i,o.x,o.y),r=qp(e.i,e.x,e.y),l=o.next,c=e.prev;return o.next=e,e.prev=o,i.next=l,l.prev=i,r.next=i,i.prev=r,c.next=r,r.prev=c,r}function j_(o,e,i,r){const l=qp(o,e,i);return r?(l.next=r.next,l.prev=r,r.next.prev=l,r.next=l):(l.prev=l,l.next=l),l}function Pl(o){o.next.prev=o.prev,o.prev.next=o.next,o.prevZ&&(o.prevZ.nextZ=o.nextZ),o.nextZ&&(o.nextZ.prevZ=o.prevZ)}function qp(o,e,i){return{i:o,x:e,y:i,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function iT(o,e,i,r){let l=0;for(let c=e,h=i-r;c<i;c+=r)l+=(o[h]-o[c])*(o[c+1]+o[h+1]),h=c;return l}class aT{static triangulate(e,i,r=2){return G1(e,i,r)}}class wl{static area(e){const i=e.length;let r=0;for(let l=i-1,c=0;c<i;l=c++)r+=e[l].x*e[c].y-e[c].x*e[l].y;return r*.5}static isClockWise(e){return wl.area(e)<0}static triangulateShape(e,i){const r=[],l=[],c=[];K_(e),Q_(r,e);let h=e.length;i.forEach(K_);for(let p=0;p<i.length;p++)l.push(h),h+=i[p].length,Q_(r,i[p]);const d=aT.triangulate(r,l);for(let p=0;p<d.length;p+=3)c.push(d.slice(p,p+3));return c}}function K_(o){const e=o.length;e>2&&o[e-1].equals(o[0])&&o.pop()}function Q_(o,e){for(let i=0;i<e.length;i++)o.push(e[i].x),o.push(e[i].y)}class um extends br{constructor(e=new ux([new qt(.5,.5),new qt(-.5,.5),new qt(-.5,-.5),new qt(.5,-.5)]),i={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:i},e=Array.isArray(e)?e:[e];const r=this,l=[],c=[];for(let d=0,p=e.length;d<p;d++){const m=e[d];h(m)}this.setAttribute("position",new Ia(l,3)),this.setAttribute("uv",new Ia(c,2)),this.computeVertexNormals();function h(d){const p=[],m=i.curveSegments!==void 0?i.curveSegments:12,v=i.steps!==void 0?i.steps:1,g=i.depth!==void 0?i.depth:1;let y=i.bevelEnabled!==void 0?i.bevelEnabled:!0,S=i.bevelThickness!==void 0?i.bevelThickness:.2,T=i.bevelSize!==void 0?i.bevelSize:S-.1,R=i.bevelOffset!==void 0?i.bevelOffset:0,M=i.bevelSegments!==void 0?i.bevelSegments:3;const x=i.extrudePath,I=i.UVGenerator!==void 0?i.UVGenerator:rT;let O,U=!1,$,V,P,H;x&&(O=x.getSpacedPoints(v),U=!0,y=!1,$=x.computeFrenetFrames(v,!1),V=new tt,P=new tt,H=new tt),y||(M=0,S=0,T=0,R=0);const L=d.extractPoints(m);let C=L.shape;const B=L.holes;if(!wl.isClockWise(C)){C=C.reverse();for(let J=0,ct=B.length;J<ct;J++){const et=B[J];wl.isClockWise(et)&&(B[J]=et.reverse())}}function ft(J){const et=10000000000000001e-36;let Ct=J[0];for(let pt=1;pt<=J.length;pt++){const D=pt%J.length,E=J[D],Z=E.x-Ct.x,it=E.y-Ct.y,gt=Z*Z+it*it,ht=Math.max(Math.abs(E.x),Math.abs(E.y),Math.abs(Ct.x),Math.abs(Ct.y)),Yt=et*ht*ht;if(gt<=Yt){J.splice(D,1),pt--;continue}Ct=E}}ft(C),B.forEach(ft);const Et=B.length,ut=C;for(let J=0;J<Et;J++){const ct=B[J];C=C.concat(ct)}function G(J,ct,et){return ct||console.error("THREE.ExtrudeGeometry: vec does not exist"),J.clone().addScaledVector(ct,et)}const st=C.length;function q(J,ct,et){let Ct,pt,D;const E=J.x-ct.x,Z=J.y-ct.y,it=et.x-J.x,gt=et.y-J.y,ht=E*E+Z*Z,Yt=E*gt-Z*it;if(Math.abs(Yt)>Number.EPSILON){const Lt=Math.sqrt(ht),Pt=Math.sqrt(it*it+gt*gt),se=ct.x-Z/Lt,yt=ct.y+E/Lt,Wt=et.x-gt/Pt,ae=et.y+it/Pt,re=((Wt-se)*gt-(ae-yt)*it)/(E*gt-Z*it);Ct=se+E*re-J.x,pt=yt+Z*re-J.y;const kt=Ct*Ct+pt*pt;if(kt<=2)return new qt(Ct,pt);D=Math.sqrt(kt/2)}else{let Lt=!1;E>Number.EPSILON?it>Number.EPSILON&&(Lt=!0):E<-Number.EPSILON?it<-Number.EPSILON&&(Lt=!0):Math.sign(Z)===Math.sign(gt)&&(Lt=!0),Lt?(Ct=-Z,pt=E,D=Math.sqrt(ht)):(Ct=E,pt=Z,D=Math.sqrt(ht/2))}return new qt(Ct/D,pt/D)}const Mt=[];for(let J=0,ct=ut.length,et=ct-1,Ct=J+1;J<ct;J++,et++,Ct++)et===ct&&(et=0),Ct===ct&&(Ct=0),Mt[J]=q(ut[J],ut[et],ut[Ct]);const bt=[];let Ht,te=Mt.concat();for(let J=0,ct=Et;J<ct;J++){const et=B[J];Ht=[];for(let Ct=0,pt=et.length,D=pt-1,E=Ct+1;Ct<pt;Ct++,D++,E++)D===pt&&(D=0),E===pt&&(E=0),Ht[Ct]=q(et[Ct],et[D],et[E]);bt.push(Ht),te=te.concat(Ht)}const pe=[],w=[];for(let J=0;J<M;J++){const ct=J/M,et=S*Math.cos(ct*Math.PI/2),Ct=T*Math.sin(ct*Math.PI/2)+R;for(let pt=0,D=ut.length;pt<D;pt++){const E=G(ut[pt],Mt[pt],Ct);wt(E.x,E.y,-et),ct==0&&pe.push(E)}for(let pt=0,D=Et;pt<D;pt++){const E=B[pt];Ht=bt[pt];const Z=[];for(let it=0,gt=E.length;it<gt;it++){const ht=G(E[it],Ht[it],Ct);wt(ht.x,ht.y,-et),ct==0&&Z.push(ht)}ct==0&&w.push(Z)}}const W=wl.triangulateShape(pe,w),vt=W.length,dt=T+R;for(let J=0;J<st;J++){const ct=y?G(C[J],te[J],dt):C[J];U?(P.copy($.normals[0]).multiplyScalar(ct.x),V.copy($.binormals[0]).multiplyScalar(ct.y),H.copy(O[0]).add(P).add(V),wt(H.x,H.y,H.z)):wt(ct.x,ct.y,0)}for(let J=1;J<=v;J++)for(let ct=0;ct<st;ct++){const et=y?G(C[ct],te[ct],dt):C[ct];U?(P.copy($.normals[J]).multiplyScalar(et.x),V.copy($.binormals[J]).multiplyScalar(et.y),H.copy(O[J]).add(P).add(V),wt(H.x,H.y,H.z)):wt(et.x,et.y,g/v*J)}for(let J=M-1;J>=0;J--){const ct=J/M,et=S*Math.cos(ct*Math.PI/2),Ct=T*Math.sin(ct*Math.PI/2)+R;for(let pt=0,D=ut.length;pt<D;pt++){const E=G(ut[pt],Mt[pt],Ct);wt(E.x,E.y,g+et)}for(let pt=0,D=B.length;pt<D;pt++){const E=B[pt];Ht=bt[pt];for(let Z=0,it=E.length;Z<it;Z++){const gt=G(E[Z],Ht[Z],Ct);U?wt(gt.x,gt.y+O[v-1].y,O[v-1].x+et):wt(gt.x,gt.y,g+et)}}}Nt(),Zt();function Nt(){const J=l.length/3;if(y){let ct=0,et=st*ct;for(let Ct=0;Ct<vt;Ct++){const pt=W[Ct];Gt(pt[2]+et,pt[1]+et,pt[0]+et)}ct=v+M*2,et=st*ct;for(let Ct=0;Ct<vt;Ct++){const pt=W[Ct];Gt(pt[0]+et,pt[1]+et,pt[2]+et)}}else{for(let ct=0;ct<vt;ct++){const et=W[ct];Gt(et[2],et[1],et[0])}for(let ct=0;ct<vt;ct++){const et=W[ct];Gt(et[0]+st*v,et[1]+st*v,et[2]+st*v)}}r.addGroup(J,l.length/3-J,0)}function Zt(){const J=l.length/3;let ct=0;Ot(ut,ct),ct+=ut.length;for(let et=0,Ct=B.length;et<Ct;et++){const pt=B[et];Ot(pt,ct),ct+=pt.length}r.addGroup(J,l.length/3-J,1)}function Ot(J,ct){let et=J.length;for(;--et>=0;){const Ct=et;let pt=et-1;pt<0&&(pt=J.length-1);for(let D=0,E=v+M*2;D<E;D++){const Z=st*D,it=st*(D+1),gt=ct+Ct+Z,ht=ct+pt+Z,Yt=ct+pt+it,Lt=ct+Ct+it;oe(gt,ht,Yt,Lt)}}}function wt(J,ct,et){p.push(J),p.push(ct),p.push(et)}function Gt(J,ct,et){N(J),N(ct),N(et);const Ct=l.length/3,pt=I.generateTopUV(r,l,Ct-3,Ct-2,Ct-1);At(pt[0]),At(pt[1]),At(pt[2])}function oe(J,ct,et,Ct){N(J),N(ct),N(Ct),N(ct),N(et),N(Ct);const pt=l.length/3,D=I.generateSideWallUV(r,l,pt-6,pt-3,pt-2,pt-1);At(D[0]),At(D[1]),At(D[3]),At(D[1]),At(D[2]),At(D[3])}function N(J){l.push(p[J*3+0]),l.push(p[J*3+1]),l.push(p[J*3+2])}function At(J){c.push(J.x),c.push(J.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),i=this.parameters.shapes,r=this.parameters.options;return sT(i,r,e)}static fromJSON(e,i){const r=[];for(let c=0,h=e.shapes.length;c<h;c++){const d=i[e.shapes[c]];r.push(d)}const l=e.options.extrudePath;return l!==void 0&&(e.options.extrudePath=new Xp[l.type]().fromJSON(l)),new um(r,e.options)}}const rT={generateTopUV:function(o,e,i,r,l){const c=e[i*3],h=e[i*3+1],d=e[r*3],p=e[r*3+1],m=e[l*3],v=e[l*3+1];return[new qt(c,h),new qt(d,p),new qt(m,v)]},generateSideWallUV:function(o,e,i,r,l,c){const h=e[i*3],d=e[i*3+1],p=e[i*3+2],m=e[r*3],v=e[r*3+1],g=e[r*3+2],y=e[l*3],S=e[l*3+1],T=e[l*3+2],R=e[c*3],M=e[c*3+1],x=e[c*3+2];return Math.abs(d-v)<Math.abs(h-m)?[new qt(h,1-p),new qt(m,1-g),new qt(y,1-T),new qt(R,1-x)]:[new qt(d,1-p),new qt(v,1-g),new qt(S,1-T),new qt(M,1-x)]}};function sT(o,e,i){if(i.shapes=[],Array.isArray(o))for(let r=0,l=o.length;r<l;r++){const c=o[r];i.shapes.push(c.uuid)}else i.shapes.push(o.uuid);return i.options=Object.assign({},e),e.extrudePath!==void 0&&(i.options.extrudePath=e.extrudePath.toJSON()),i}class ss extends br{constructor(e=1,i=1,r=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:i,widthSegments:r,heightSegments:l};const c=e/2,h=i/2,d=Math.floor(r),p=Math.floor(l),m=d+1,v=p+1,g=e/d,y=i/p,S=[],T=[],R=[],M=[];for(let x=0;x<v;x++){const I=x*y-h;for(let O=0;O<m;O++){const U=O*g-c;T.push(U,-I,0),R.push(0,0,1),M.push(O/d),M.push(1-x/p)}}for(let x=0;x<p;x++)for(let I=0;I<d;I++){const O=I+m*x,U=I+m*(x+1),$=I+1+m*(x+1),V=I+1+m*x;S.push(O,U,V),S.push(U,$,V)}this.setIndex(S),this.setAttribute("position",new Ia(T,3)),this.setAttribute("normal",new Ia(R,3)),this.setAttribute("uv",new Ia(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.width,e.height,e.widthSegments,e.heightSegments)}}class px extends Fl{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Wy,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new la,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class El extends px{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new qt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Te(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Le(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Le(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Le(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class oT extends Fl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=HE,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class lT extends Fl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class mx extends Fn{constructor(e,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Le(e),this.intensity=i}dispose(){}copy(e,i){return super.copy(e,i),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const i=super.toJSON(e);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,this.groundColor!==void 0&&(i.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(i.object.distance=this.distance),this.angle!==void 0&&(i.object.angle=this.angle),this.decay!==void 0&&(i.object.decay=this.decay),this.penumbra!==void 0&&(i.object.penumbra=this.penumbra),this.shadow!==void 0&&(i.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(i.object.target=this.target.uuid),i}}class uT extends mx{constructor(e,i,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Le(i)}copy(e,i){return super.copy(e,i),this.groundColor.copy(e.groundColor),this}}const Zd=new nn,J_=new tt,$_=new tt;class cT{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new nn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rm,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new pn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const i=this.camera,r=this.matrix;J_.setFromMatrixPosition(e.matrixWorld),i.position.copy(J_),$_.setFromMatrixPosition(e.target.matrixWorld),i.lookAt($_),i.updateMatrixWorld(),Zd.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zd),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(Zd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class gx extends nx{constructor(e=-1,i=1,r=1,l=-1,c=.1,h=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=i,this.top=r,this.bottom=l,this.near=c,this.far=h,this.updateProjectionMatrix()}copy(e,i){return super.copy(e,i),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,i,r,l,c,h){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=i,this.view.offsetX=r,this.view.offsetY=l,this.view.width=c,this.view.height=h,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let c=r-e,h=r+e,d=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,v=(this.top-this.bottom)/this.view.fullHeight/this.zoom;c+=m*this.view.offsetX,h=c+m*this.view.width,d-=v*this.view.offsetY,p=d-v*this.view.height}this.projectionMatrix.makeOrthographic(c,h,d,p,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const i=super.toJSON(e);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class fT extends cT{constructor(){super(new gx(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class jd extends mx{constructor(e,i){super(e,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Fn.DEFAULT_UP),this.updateMatrix(),this.target=new Fn,this.shadow=new fT}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class hT extends Ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e,this.index=0}}const ty=new nn;class dT{constructor(e,i,r=0,l=1/0){this.ray=new Qy(e,i),this.near=r,this.far=l,this.camera=null,this.layers=new am,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,i){this.ray.set(e,i)}setFromCamera(e,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(i.near+i.far)/(i.near-i.far)).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):console.error("THREE.Raycaster: Unsupported camera type: "+i.type)}setFromXRController(e){return ty.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(ty),this}intersectObject(e,i=!0,r=[]){return Yp(e,this,r,i),r.sort(ey),r}intersectObjects(e,i=!0,r=[]){for(let l=0,c=e.length;l<c;l++)Yp(e[l],this,r,i);return r.sort(ey),r}}function ey(o,e){return o.distance-e.distance}function Yp(o,e,i,r){let l=!0;if(o.layers.test(e.layers)&&o.raycast(e,i)===!1&&(l=!1),l===!0&&r===!0){const c=o.children;for(let h=0,d=c.length;h<d;h++)Yp(c[h],e,i,!0)}}function ny(o,e,i,r){const l=pT(r);switch(i){case Hy:return o*e;case Vy:return o*e;case Xy:return o*e*2;case ky:return o*e/l.components*l.byteLength;case $p:return o*e/l.components*l.byteLength;case qy:return o*e*2/l.components*l.byteLength;case tm:return o*e*2/l.components*l.byteLength;case Gy:return o*e*3/l.components*l.byteLength;case Xi:return o*e*4/l.components*l.byteLength;case em:return o*e*4/l.components*l.byteLength;case Nc:case Lc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Oc:case zc:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case vp:case yp:return Math.max(o,16)*Math.max(e,8)/4;case gp:case _p:return Math.max(o,8)*Math.max(e,8)/2;case xp:case Sp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Mp:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Ep:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case Tp:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case bp:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Ap:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case Rp:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Cp:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case wp:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case Dp:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Up:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case Np:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Lp:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Op:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case zp:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case Pp:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Pc:case Ip:case Bp:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Yy:case Fp:return Math.ceil(o/4)*Math.ceil(e/4)*8;case Hp:case Gp:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function pT(o){switch(o){case Ba:case Iy:return{byteLength:1,components:1};case Dl:case By:case Il:return{byteLength:2,components:1};case Qp:case Jp:return{byteLength:2,components:4};case os:case Kp:case La:return{byteLength:4,components:1};case Fy:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jp}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jp);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function vx(){let o=null,e=!1,i=null,r=null;function l(c,h){i(c,h),r=o.requestAnimationFrame(l)}return{start:function(){e!==!0&&i!==null&&(r=o.requestAnimationFrame(l),e=!0)},stop:function(){o.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(c){i=c},setContext:function(c){o=c}}}function mT(o){const e=new WeakMap;function i(d,p){const m=d.array,v=d.usage,g=m.byteLength,y=o.createBuffer();o.bindBuffer(p,y),o.bufferData(p,m,v),d.onUploadCallback();let S;if(m instanceof Float32Array)S=o.FLOAT;else if(m instanceof Uint16Array)d.isFloat16BufferAttribute?S=o.HALF_FLOAT:S=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)S=o.SHORT;else if(m instanceof Uint32Array)S=o.UNSIGNED_INT;else if(m instanceof Int32Array)S=o.INT;else if(m instanceof Int8Array)S=o.BYTE;else if(m instanceof Uint8Array)S=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)S=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:y,type:S,bytesPerElement:m.BYTES_PER_ELEMENT,version:d.version,size:g}}function r(d,p,m){const v=p.array,g=p.updateRanges;if(o.bindBuffer(m,d),g.length===0)o.bufferSubData(m,0,v);else{g.sort((S,T)=>S.start-T.start);let y=0;for(let S=1;S<g.length;S++){const T=g[y],R=g[S];R.start<=T.start+T.count+1?T.count=Math.max(T.count,R.start+R.count-T.start):(++y,g[y]=R)}g.length=y+1;for(let S=0,T=g.length;S<T;S++){const R=g[S];o.bufferSubData(m,R.start*v.BYTES_PER_ELEMENT,v,R.start,R.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function c(d){d.isInterleavedBufferAttribute&&(d=d.data);const p=e.get(d);p&&(o.deleteBuffer(p.buffer),e.delete(d))}function h(d,p){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const v=e.get(d);(!v||v.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const m=e.get(d);if(m===void 0)e.set(d,i(d,p));else if(m.version<d.version){if(m.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(m.buffer,d,p),m.version=d.version}}return{get:l,remove:c,update:h}}var gT=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vT=`#ifdef USE_ALPHAHASH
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
#endif`,_T=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yT=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xT=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ST=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,MT=`#ifdef USE_AOMAP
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
#endif`,ET=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TT=`#ifdef USE_BATCHING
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
#endif`,bT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,wT=`#ifdef USE_IRIDESCENCE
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
#endif`,DT=`#ifdef USE_BUMPMAP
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
#endif`,UT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,NT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,zT=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,PT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,IT=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,BT=`#if defined( USE_COLOR_ALPHA )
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
#endif`,FT=`#define PI 3.141592653589793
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
} // validated`,HT=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,GT=`vec3 transformedNormal = objectNormal;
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
#endif`,VT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,XT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,kT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,YT="gl_FragColor = linearToOutputTexel( gl_FragColor );",WT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ZT=`#ifdef USE_ENVMAP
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
#endif`,jT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,KT=`#ifdef USE_ENVMAP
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
#endif`,QT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JT=`#ifdef USE_ENVMAP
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
#endif`,$T=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,tb=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eb=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,nb=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ib=`#ifdef USE_GRADIENTMAP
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
}`,ab=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rb=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ob=`uniform bool receiveShadow;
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
#endif`,lb=`#ifdef USE_ENVMAP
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
#endif`,ub=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fb=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hb=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,db=`PhysicalMaterial material;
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
#endif`,pb=`struct PhysicalMaterial {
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
}`,mb=`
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
#endif`,gb=`#if defined( RE_IndirectDiffuse )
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
#endif`,vb=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_b=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yb=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xb=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Sb=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Mb=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Eb=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Tb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bb=`#if defined( USE_POINTS_UV )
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
#endif`,Ab=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rb=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wb=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Db=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ub=`#ifdef USE_MORPHTARGETS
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
#endif`,Nb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Lb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ob=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,zb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ib=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bb=`#ifdef USE_NORMALMAP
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
#endif`,Fb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Gb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Vb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,jb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Qb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Jb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$b=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,tA=`float getShadowMask() {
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
}`,eA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nA=`#ifdef USE_SKINNING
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
#endif`,iA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,aA=`#ifdef USE_SKINNING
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
#endif`,rA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,uA=`#ifdef USE_TRANSMISSION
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
#endif`,cA=`#ifdef USE_TRANSMISSION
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
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gA=`uniform sampler2D t2D;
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
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_A=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SA=`#include <common>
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
}`,MA=`#if DEPTH_PACKING == 3200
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
}`,EA=`#define DISTANCE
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
}`,TA=`#define DISTANCE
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
}`,bA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,RA=`uniform float scale;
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
}`,CA=`uniform vec3 diffuse;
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
}`,wA=`#include <common>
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
}`,DA=`uniform vec3 diffuse;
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
}`,UA=`#define LAMBERT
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
}`,NA=`#define LAMBERT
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
}`,LA=`#define MATCAP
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
}`,OA=`#define MATCAP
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
}`,zA=`#define NORMAL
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
}`,PA=`#define NORMAL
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
}`,IA=`#define PHONG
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
}`,BA=`#define PHONG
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
}`,FA=`#define STANDARD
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
}`,HA=`#define STANDARD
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
}`,GA=`#define TOON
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
}`,VA=`#define TOON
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
}`,XA=`uniform float size;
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
}`,kA=`uniform vec3 diffuse;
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
}`,qA=`#include <common>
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
}`,YA=`uniform vec3 color;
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
}`,WA=`uniform float rotation;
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
}`,ZA=`uniform vec3 diffuse;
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
}`,xe={alphahash_fragment:gT,alphahash_pars_fragment:vT,alphamap_fragment:_T,alphamap_pars_fragment:yT,alphatest_fragment:xT,alphatest_pars_fragment:ST,aomap_fragment:MT,aomap_pars_fragment:ET,batching_pars_vertex:TT,batching_vertex:bT,begin_vertex:AT,beginnormal_vertex:RT,bsdfs:CT,iridescence_fragment:wT,bumpmap_pars_fragment:DT,clipping_planes_fragment:UT,clipping_planes_pars_fragment:NT,clipping_planes_pars_vertex:LT,clipping_planes_vertex:OT,color_fragment:zT,color_pars_fragment:PT,color_pars_vertex:IT,color_vertex:BT,common:FT,cube_uv_reflection_fragment:HT,defaultnormal_vertex:GT,displacementmap_pars_vertex:VT,displacementmap_vertex:XT,emissivemap_fragment:kT,emissivemap_pars_fragment:qT,colorspace_fragment:YT,colorspace_pars_fragment:WT,envmap_fragment:ZT,envmap_common_pars_fragment:jT,envmap_pars_fragment:KT,envmap_pars_vertex:QT,envmap_physical_pars_fragment:lb,envmap_vertex:JT,fog_vertex:$T,fog_pars_vertex:tb,fog_fragment:eb,fog_pars_fragment:nb,gradientmap_pars_fragment:ib,lightmap_pars_fragment:ab,lights_lambert_fragment:rb,lights_lambert_pars_fragment:sb,lights_pars_begin:ob,lights_toon_fragment:ub,lights_toon_pars_fragment:cb,lights_phong_fragment:fb,lights_phong_pars_fragment:hb,lights_physical_fragment:db,lights_physical_pars_fragment:pb,lights_fragment_begin:mb,lights_fragment_maps:gb,lights_fragment_end:vb,logdepthbuf_fragment:_b,logdepthbuf_pars_fragment:yb,logdepthbuf_pars_vertex:xb,logdepthbuf_vertex:Sb,map_fragment:Mb,map_pars_fragment:Eb,map_particle_fragment:Tb,map_particle_pars_fragment:bb,metalnessmap_fragment:Ab,metalnessmap_pars_fragment:Rb,morphinstance_vertex:Cb,morphcolor_vertex:wb,morphnormal_vertex:Db,morphtarget_pars_vertex:Ub,morphtarget_vertex:Nb,normal_fragment_begin:Lb,normal_fragment_maps:Ob,normal_pars_fragment:zb,normal_pars_vertex:Pb,normal_vertex:Ib,normalmap_pars_fragment:Bb,clearcoat_normal_fragment_begin:Fb,clearcoat_normal_fragment_maps:Hb,clearcoat_pars_fragment:Gb,iridescence_pars_fragment:Vb,opaque_fragment:Xb,packing:kb,premultiplied_alpha_fragment:qb,project_vertex:Yb,dithering_fragment:Wb,dithering_pars_fragment:Zb,roughnessmap_fragment:jb,roughnessmap_pars_fragment:Kb,shadowmap_pars_fragment:Qb,shadowmap_pars_vertex:Jb,shadowmap_vertex:$b,shadowmask_pars_fragment:tA,skinbase_vertex:eA,skinning_pars_vertex:nA,skinning_vertex:iA,skinnormal_vertex:aA,specularmap_fragment:rA,specularmap_pars_fragment:sA,tonemapping_fragment:oA,tonemapping_pars_fragment:lA,transmission_fragment:uA,transmission_pars_fragment:cA,uv_pars_fragment:fA,uv_pars_vertex:hA,uv_vertex:dA,worldpos_vertex:pA,background_vert:mA,background_frag:gA,backgroundCube_vert:vA,backgroundCube_frag:_A,cube_vert:yA,cube_frag:xA,depth_vert:SA,depth_frag:MA,distanceRGBA_vert:EA,distanceRGBA_frag:TA,equirect_vert:bA,equirect_frag:AA,linedashed_vert:RA,linedashed_frag:CA,meshbasic_vert:wA,meshbasic_frag:DA,meshlambert_vert:UA,meshlambert_frag:NA,meshmatcap_vert:LA,meshmatcap_frag:OA,meshnormal_vert:zA,meshnormal_frag:PA,meshphong_vert:IA,meshphong_frag:BA,meshphysical_vert:FA,meshphysical_frag:HA,meshtoon_vert:GA,meshtoon_frag:VA,points_vert:XA,points_frag:kA,shadow_vert:qA,shadow_frag:YA,sprite_vert:WA,sprite_frag:ZA},Xt={common:{diffuse:{value:new Le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ye}},envmap:{envMap:{value:null},envMapRotation:{value:new ye},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ye}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ye}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ye},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ye},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ye},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ye}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ye}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ye}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Le(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0},uvTransform:{value:new ye}},sprite:{diffuse:{value:new Le(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ye},alphaMap:{value:null},alphaMapTransform:{value:new ye},alphaTest:{value:0}}},ra={basic:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.fog]),vertexShader:xe.meshbasic_vert,fragmentShader:xe.meshbasic_frag},lambert:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Le(0)}}]),vertexShader:xe.meshlambert_vert,fragmentShader:xe.meshlambert_frag},phong:{uniforms:Qn([Xt.common,Xt.specularmap,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,Xt.lights,{emissive:{value:new Le(0)},specular:{value:new Le(1118481)},shininess:{value:30}}]),vertexShader:xe.meshphong_vert,fragmentShader:xe.meshphong_frag},standard:{uniforms:Qn([Xt.common,Xt.envmap,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.roughnessmap,Xt.metalnessmap,Xt.fog,Xt.lights,{emissive:{value:new Le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag},toon:{uniforms:Qn([Xt.common,Xt.aomap,Xt.lightmap,Xt.emissivemap,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.gradientmap,Xt.fog,Xt.lights,{emissive:{value:new Le(0)}}]),vertexShader:xe.meshtoon_vert,fragmentShader:xe.meshtoon_frag},matcap:{uniforms:Qn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,Xt.fog,{matcap:{value:null}}]),vertexShader:xe.meshmatcap_vert,fragmentShader:xe.meshmatcap_frag},points:{uniforms:Qn([Xt.points,Xt.fog]),vertexShader:xe.points_vert,fragmentShader:xe.points_frag},dashed:{uniforms:Qn([Xt.common,Xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xe.linedashed_vert,fragmentShader:xe.linedashed_frag},depth:{uniforms:Qn([Xt.common,Xt.displacementmap]),vertexShader:xe.depth_vert,fragmentShader:xe.depth_frag},normal:{uniforms:Qn([Xt.common,Xt.bumpmap,Xt.normalmap,Xt.displacementmap,{opacity:{value:1}}]),vertexShader:xe.meshnormal_vert,fragmentShader:xe.meshnormal_frag},sprite:{uniforms:Qn([Xt.sprite,Xt.fog]),vertexShader:xe.sprite_vert,fragmentShader:xe.sprite_frag},background:{uniforms:{uvTransform:{value:new ye},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xe.background_vert,fragmentShader:xe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ye}},vertexShader:xe.backgroundCube_vert,fragmentShader:xe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xe.cube_vert,fragmentShader:xe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xe.equirect_vert,fragmentShader:xe.equirect_frag},distanceRGBA:{uniforms:Qn([Xt.common,Xt.displacementmap,{referencePosition:{value:new tt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xe.distanceRGBA_vert,fragmentShader:xe.distanceRGBA_frag},shadow:{uniforms:Qn([Xt.lights,Xt.fog,{color:{value:new Le(0)},opacity:{value:1}}]),vertexShader:xe.shadow_vert,fragmentShader:xe.shadow_frag}};ra.physical={uniforms:Qn([ra.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ye},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ye},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ye},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ye},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ye},sheen:{value:0},sheenColor:{value:new Le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ye},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ye},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ye},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ye},attenuationDistance:{value:0},attenuationColor:{value:new Le(0)},specularColor:{value:new Le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ye},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ye},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ye}}]),vertexShader:xe.meshphysical_vert,fragmentShader:xe.meshphysical_frag};const Cc={r:0,b:0,g:0},Jr=new la,jA=new nn;function KA(o,e,i,r,l,c,h){const d=new Le(0);let p=c===!0?0:1,m,v,g=null,y=0,S=null;function T(O){let U=O.isScene===!0?O.background:null;return U&&U.isTexture&&(U=(O.backgroundBlurriness>0?i:e).get(U)),U}function R(O){let U=!1;const $=T(O);$===null?x(d,p):$&&$.isColor&&(x($,1),U=!0);const V=o.xr.getEnvironmentBlendMode();V==="additive"?r.buffers.color.setClear(0,0,0,1,h):V==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,h),(o.autoClear||U)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function M(O,U){const $=T(U);$&&($.isCubeTexture||$.mapping===Xc)?(v===void 0&&(v=new qn(new To(1,1,1),new Tr({name:"BackgroundCubeMaterial",uniforms:xo(ra.backgroundCube.uniforms),vertexShader:ra.backgroundCube.vertexShader,fragmentShader:ra.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),v.geometry.deleteAttribute("normal"),v.geometry.deleteAttribute("uv"),v.onBeforeRender=function(V,P,H){this.matrixWorld.copyPosition(H.matrixWorld)},Object.defineProperty(v.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),l.update(v)),Jr.copy(U.backgroundRotation),Jr.x*=-1,Jr.y*=-1,Jr.z*=-1,$.isCubeTexture&&$.isRenderTargetTexture===!1&&(Jr.y*=-1,Jr.z*=-1),v.material.uniforms.envMap.value=$,v.material.uniforms.flipEnvMap.value=$.isCubeTexture&&$.isRenderTargetTexture===!1?-1:1,v.material.uniforms.backgroundBlurriness.value=U.backgroundBlurriness,v.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,v.material.uniforms.backgroundRotation.value.setFromMatrix4(jA.makeRotationFromEuler(Jr)),v.material.toneMapped=ze.getTransfer($.colorSpace)!==je,(g!==$||y!==$.version||S!==o.toneMapping)&&(v.material.needsUpdate=!0,g=$,y=$.version,S=o.toneMapping),v.layers.enableAll(),O.unshift(v,v.geometry,v.material,0,0,null)):$&&$.isTexture&&(m===void 0&&(m=new qn(new ss(2,2),new Tr({name:"BackgroundMaterial",uniforms:xo(ra.background.uniforms),vertexShader:ra.background.vertexShader,fragmentShader:ra.background.fragmentShader,side:Er,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),Object.defineProperty(m.material,"map",{get:function(){return this.uniforms.t2D.value}}),l.update(m)),m.material.uniforms.t2D.value=$,m.material.uniforms.backgroundIntensity.value=U.backgroundIntensity,m.material.toneMapped=ze.getTransfer($.colorSpace)!==je,$.matrixAutoUpdate===!0&&$.updateMatrix(),m.material.uniforms.uvTransform.value.copy($.matrix),(g!==$||y!==$.version||S!==o.toneMapping)&&(m.material.needsUpdate=!0,g=$,y=$.version,S=o.toneMapping),m.layers.enableAll(),O.unshift(m,m.geometry,m.material,0,0,null))}function x(O,U){O.getRGB(Cc,ex(o)),r.buffers.color.setClear(Cc.r,Cc.g,Cc.b,U,h)}function I(){v!==void 0&&(v.geometry.dispose(),v.material.dispose(),v=void 0),m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0)}return{getClearColor:function(){return d},setClearColor:function(O,U=1){d.set(O),p=U,x(d,p)},getClearAlpha:function(){return p},setClearAlpha:function(O){p=O,x(d,p)},render:R,addToRenderList:M,dispose:I}}function QA(o,e){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),r={},l=y(null);let c=l,h=!1;function d(C,B,_t,ft,Et){let ut=!1;const G=g(ft,_t,B);c!==G&&(c=G,m(c.object)),ut=S(C,ft,_t,Et),ut&&T(C,ft,_t,Et),Et!==null&&e.update(Et,o.ELEMENT_ARRAY_BUFFER),(ut||h)&&(h=!1,U(C,B,_t,ft),Et!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(Et).buffer))}function p(){return o.createVertexArray()}function m(C){return o.bindVertexArray(C)}function v(C){return o.deleteVertexArray(C)}function g(C,B,_t){const ft=_t.wireframe===!0;let Et=r[C.id];Et===void 0&&(Et={},r[C.id]=Et);let ut=Et[B.id];ut===void 0&&(ut={},Et[B.id]=ut);let G=ut[ft];return G===void 0&&(G=y(p()),ut[ft]=G),G}function y(C){const B=[],_t=[],ft=[];for(let Et=0;Et<i;Et++)B[Et]=0,_t[Et]=0,ft[Et]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:B,enabledAttributes:_t,attributeDivisors:ft,object:C,attributes:{},index:null}}function S(C,B,_t,ft){const Et=c.attributes,ut=B.attributes;let G=0;const st=_t.getAttributes();for(const q in st)if(st[q].location>=0){const bt=Et[q];let Ht=ut[q];if(Ht===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(Ht=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(Ht=C.instanceColor)),bt===void 0||bt.attribute!==Ht||Ht&&bt.data!==Ht.data)return!0;G++}return c.attributesNum!==G||c.index!==ft}function T(C,B,_t,ft){const Et={},ut=B.attributes;let G=0;const st=_t.getAttributes();for(const q in st)if(st[q].location>=0){let bt=ut[q];bt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(bt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(bt=C.instanceColor));const Ht={};Ht.attribute=bt,bt&&bt.data&&(Ht.data=bt.data),Et[q]=Ht,G++}c.attributes=Et,c.attributesNum=G,c.index=ft}function R(){const C=c.newAttributes;for(let B=0,_t=C.length;B<_t;B++)C[B]=0}function M(C){x(C,0)}function x(C,B){const _t=c.newAttributes,ft=c.enabledAttributes,Et=c.attributeDivisors;_t[C]=1,ft[C]===0&&(o.enableVertexAttribArray(C),ft[C]=1),Et[C]!==B&&(o.vertexAttribDivisor(C,B),Et[C]=B)}function I(){const C=c.newAttributes,B=c.enabledAttributes;for(let _t=0,ft=B.length;_t<ft;_t++)B[_t]!==C[_t]&&(o.disableVertexAttribArray(_t),B[_t]=0)}function O(C,B,_t,ft,Et,ut,G){G===!0?o.vertexAttribIPointer(C,B,_t,Et,ut):o.vertexAttribPointer(C,B,_t,ft,Et,ut)}function U(C,B,_t,ft){R();const Et=ft.attributes,ut=_t.getAttributes(),G=B.defaultAttributeValues;for(const st in ut){const q=ut[st];if(q.location>=0){let Mt=Et[st];if(Mt===void 0&&(st==="instanceMatrix"&&C.instanceMatrix&&(Mt=C.instanceMatrix),st==="instanceColor"&&C.instanceColor&&(Mt=C.instanceColor)),Mt!==void 0){const bt=Mt.normalized,Ht=Mt.itemSize,te=e.get(Mt);if(te===void 0)continue;const pe=te.buffer,w=te.type,W=te.bytesPerElement,vt=w===o.INT||w===o.UNSIGNED_INT||Mt.gpuType===Kp;if(Mt.isInterleavedBufferAttribute){const dt=Mt.data,Nt=dt.stride,Zt=Mt.offset;if(dt.isInstancedInterleavedBuffer){for(let Ot=0;Ot<q.locationSize;Ot++)x(q.location+Ot,dt.meshPerAttribute);C.isInstancedMesh!==!0&&ft._maxInstanceCount===void 0&&(ft._maxInstanceCount=dt.meshPerAttribute*dt.count)}else for(let Ot=0;Ot<q.locationSize;Ot++)M(q.location+Ot);o.bindBuffer(o.ARRAY_BUFFER,pe);for(let Ot=0;Ot<q.locationSize;Ot++)O(q.location+Ot,Ht/q.locationSize,w,bt,Nt*W,(Zt+Ht/q.locationSize*Ot)*W,vt)}else{if(Mt.isInstancedBufferAttribute){for(let dt=0;dt<q.locationSize;dt++)x(q.location+dt,Mt.meshPerAttribute);C.isInstancedMesh!==!0&&ft._maxInstanceCount===void 0&&(ft._maxInstanceCount=Mt.meshPerAttribute*Mt.count)}else for(let dt=0;dt<q.locationSize;dt++)M(q.location+dt);o.bindBuffer(o.ARRAY_BUFFER,pe);for(let dt=0;dt<q.locationSize;dt++)O(q.location+dt,Ht/q.locationSize,w,bt,Ht*W,Ht/q.locationSize*dt*W,vt)}}else if(G!==void 0){const bt=G[st];if(bt!==void 0)switch(bt.length){case 2:o.vertexAttrib2fv(q.location,bt);break;case 3:o.vertexAttrib3fv(q.location,bt);break;case 4:o.vertexAttrib4fv(q.location,bt);break;default:o.vertexAttrib1fv(q.location,bt)}}}}I()}function $(){H();for(const C in r){const B=r[C];for(const _t in B){const ft=B[_t];for(const Et in ft)v(ft[Et].object),delete ft[Et];delete B[_t]}delete r[C]}}function V(C){if(r[C.id]===void 0)return;const B=r[C.id];for(const _t in B){const ft=B[_t];for(const Et in ft)v(ft[Et].object),delete ft[Et];delete B[_t]}delete r[C.id]}function P(C){for(const B in r){const _t=r[B];if(_t[C.id]===void 0)continue;const ft=_t[C.id];for(const Et in ft)v(ft[Et].object),delete ft[Et];delete _t[C.id]}}function H(){L(),h=!0,c!==l&&(c=l,m(c.object))}function L(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:H,resetDefaultState:L,dispose:$,releaseStatesOfGeometry:V,releaseStatesOfProgram:P,initAttributes:R,enableAttribute:M,disableUnusedAttributes:I}}function JA(o,e,i){let r;function l(m){r=m}function c(m,v){o.drawArrays(r,m,v),i.update(v,r,1)}function h(m,v,g){g!==0&&(o.drawArraysInstanced(r,m,v,g),i.update(v,r,g))}function d(m,v,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,m,0,v,0,g);let S=0;for(let T=0;T<g;T++)S+=v[T];i.update(S,r,1)}function p(m,v,g,y){if(g===0)return;const S=e.get("WEBGL_multi_draw");if(S===null)for(let T=0;T<m.length;T++)h(m[T],v[T],y[T]);else{S.multiDrawArraysInstancedWEBGL(r,m,0,v,0,y,0,g);let T=0;for(let R=0;R<g;R++)T+=v[R]*y[R];i.update(T,r,1)}}this.setMode=l,this.render=c,this.renderInstances=h,this.renderMultiDraw=d,this.renderMultiDrawInstances=p}function $A(o,e,i,r){let l;function c(){if(l!==void 0)return l;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");l=o.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function h(P){return!(P!==Xi&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const H=P===Il&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ba&&r.convert(P)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==La&&!H)}function p(P){if(P==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=i.precision!==void 0?i.precision:"highp";const v=p(m);v!==m&&(console.warn("THREE.WebGLRenderer:",m,"not supported, using",v,"instead."),m=v);const g=i.logarithmicDepthBuffer===!0,y=i.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),S=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_TEXTURE_SIZE),M=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),I=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),O=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),$=T>0,V=o.getParameter(o.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:c,getMaxPrecision:p,textureFormatReadable:h,textureTypeReadable:d,precision:m,logarithmicDepthBuffer:g,reverseDepthBuffer:y,maxTextures:S,maxVertexTextures:T,maxTextureSize:R,maxCubemapSize:M,maxAttributes:x,maxVertexUniforms:I,maxVaryings:O,maxFragmentUniforms:U,vertexTextures:$,maxSamples:V}}function tR(o){const e=this;let i=null,r=0,l=!1,c=!1;const h=new ts,d=new ye,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(g,y){const S=g.length!==0||y||r!==0||l;return l=y,r=g.length,S},this.beginShadows=function(){c=!0,v(null)},this.endShadows=function(){c=!1},this.setGlobalState=function(g,y){i=v(g,y,0)},this.setState=function(g,y,S){const T=g.clippingPlanes,R=g.clipIntersection,M=g.clipShadows,x=o.get(g);if(!l||T===null||T.length===0||c&&!M)c?v(null):m();else{const I=c?0:r,O=I*4;let U=x.clippingState||null;p.value=U,U=v(T,y,O,S);for(let $=0;$!==O;++$)U[$]=i[$];x.clippingState=U,this.numIntersection=R?this.numPlanes:0,this.numPlanes+=I}};function m(){p.value!==i&&(p.value=i,p.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function v(g,y,S,T){const R=g!==null?g.length:0;let M=null;if(R!==0){if(M=p.value,T!==!0||M===null){const x=S+R*4,I=y.matrixWorldInverse;d.getNormalMatrix(I),(M===null||M.length<x)&&(M=new Float32Array(x));for(let O=0,U=S;O!==R;++O,U+=4)h.copy(g[O]).applyMatrix4(I,d),h.normal.toArray(M,U),M[U+3]=h.constant}p.value=M,p.needsUpdate=!0}return e.numPlanes=R,e.numIntersection=0,M}}function eR(o){let e=new WeakMap;function i(h,d){return d===hp?h.mapping=vo:d===dp&&(h.mapping=_o),h}function r(h){if(h&&h.isTexture){const d=h.mapping;if(d===hp||d===dp)if(e.has(h)){const p=e.get(h).texture;return i(p,h.mapping)}else{const p=h.image;if(p&&p.height>0){const m=new E1(p.height);return m.fromEquirectangularTexture(o,h),e.set(h,m),h.addEventListener("dispose",l),i(m.texture,h.mapping)}else return null}}return h}function l(h){const d=h.target;d.removeEventListener("dispose",l);const p=e.get(d);p!==void 0&&(e.delete(d),p.dispose())}function c(){e=new WeakMap}return{get:r,dispose:c}}const ho=4,iy=[.125,.215,.35,.446,.526,.582],is=20,Kd=new gx,ay=new Le;let Qd=null,Jd=0,$d=0,tp=!1;const es=(1+Math.sqrt(5))/2,co=1/es,ry=[new tt(-es,co,0),new tt(es,co,0),new tt(-co,0,es),new tt(co,0,es),new tt(0,es,-co),new tt(0,es,co),new tt(-1,1,-1),new tt(1,1,-1),new tt(-1,1,1),new tt(1,1,1)],nR=new tt;class sy{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,i=0,r=.1,l=100,c={}){const{size:h=256,position:d=nR}=c;Qd=this._renderer.getRenderTarget(),Jd=this._renderer.getActiveCubeFace(),$d=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(h);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(e,r,l,p,d),i>0&&this._blur(p,0,0,i),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(e,i=null){return this._fromTexture(e,i)}fromCubemap(e,i=null){return this._fromTexture(e,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=uy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ly(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Qd,Jd,$d),this._renderer.xr.enabled=tp,e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,i){e.mapping===vo||e.mapping===_o?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Qd=this._renderer.getRenderTarget(),Jd=this._renderer.getActiveCubeFace(),$d=this._renderer.getActiveMipmapLevel(),tp=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=i||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),i=4*this._cubeSize,r={magFilter:sa,minFilter:sa,generateMipmaps:!1,type:Il,format:Xi,colorSpace:yo,depthBuffer:!1},l=oy(e,i,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==i){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oy(e,i,r);const{_lodMax:c}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iR(c)),this._blurMaterial=aR(c,e,i)}return l}_compileMaterial(e){const i=new qn(this._lodPlanes[0],e);this._renderer.compile(i,Kd)}_sceneToCubeUV(e,i,r,l,c){const p=new Ui(90,1,i,r),m=[1,-1,1,1,1,1],v=[1,1,1,-1,-1,-1],g=this._renderer,y=g.autoClear,S=g.toneMapping;g.getClearColor(ay),g.toneMapping=Mr,g.autoClear=!1;const T=new Vc({name:"PMREM.Background",side:li,depthWrite:!1,depthTest:!1}),R=new qn(new To,T);let M=!1;const x=e.background;x?x.isColor&&(T.color.copy(x),e.background=null,M=!0):(T.color.copy(ay),M=!0);for(let I=0;I<6;I++){const O=I%3;O===0?(p.up.set(0,m[I],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x+v[I],c.y,c.z)):O===1?(p.up.set(0,0,m[I]),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y+v[I],c.z)):(p.up.set(0,m[I],0),p.position.set(c.x,c.y,c.z),p.lookAt(c.x,c.y,c.z+v[I]));const U=this._cubeSize;wc(l,O*U,I>2?U:0,U,U),g.setRenderTarget(l),M&&g.render(R,p),g.render(e,p)}R.geometry.dispose(),R.material.dispose(),g.toneMapping=S,g.autoClear=y,e.background=x}_textureToCubeUV(e,i){const r=this._renderer,l=e.mapping===vo||e.mapping===_o;l?(this._cubemapMaterial===null&&(this._cubemapMaterial=uy()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ly());const c=l?this._cubemapMaterial:this._equirectMaterial,h=new qn(this._lodPlanes[0],c),d=c.uniforms;d.envMap.value=e;const p=this._cubeSize;wc(i,0,0,3*p,2*p),r.setRenderTarget(i),r.render(h,Kd)}_applyPMREM(e){const i=this._renderer,r=i.autoClear;i.autoClear=!1;const l=this._lodPlanes.length;for(let c=1;c<l;c++){const h=Math.sqrt(this._sigmas[c]*this._sigmas[c]-this._sigmas[c-1]*this._sigmas[c-1]),d=ry[(l-c-1)%ry.length];this._blur(e,c-1,c,h,d)}i.autoClear=r}_blur(e,i,r,l,c){const h=this._pingPongRenderTarget;this._halfBlur(e,h,i,r,l,"latitudinal",c),this._halfBlur(h,e,r,r,l,"longitudinal",c)}_halfBlur(e,i,r,l,c,h,d){const p=this._renderer,m=this._blurMaterial;h!=="latitudinal"&&h!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const v=3,g=new qn(this._lodPlanes[l],m),y=m.uniforms,S=this._sizeLods[r]-1,T=isFinite(c)?Math.PI/(2*S):2*Math.PI/(2*is-1),R=c/T,M=isFinite(c)?1+Math.floor(v*R):is;M>is&&console.warn(`sigmaRadians, ${c}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${is}`);const x=[];let I=0;for(let P=0;P<is;++P){const H=P/R,L=Math.exp(-H*H/2);x.push(L),P===0?I+=L:P<M&&(I+=2*L)}for(let P=0;P<x.length;P++)x[P]=x[P]/I;y.envMap.value=e.texture,y.samples.value=M,y.weights.value=x,y.latitudinal.value=h==="latitudinal",d&&(y.poleAxis.value=d);const{_lodMax:O}=this;y.dTheta.value=T,y.mipInt.value=O-r;const U=this._sizeLods[l],$=3*U*(l>O-ho?l-O+ho:0),V=4*(this._cubeSize-U);wc(i,$,V,3*U,2*U),p.setRenderTarget(i),p.render(g,Kd)}}function iR(o){const e=[],i=[],r=[];let l=o;const c=o-ho+1+iy.length;for(let h=0;h<c;h++){const d=Math.pow(2,l);i.push(d);let p=1/d;h>o-ho?p=iy[h-o+ho-1]:h===0&&(p=0),r.push(p);const m=1/(d-2),v=-m,g=1+m,y=[v,v,g,v,g,g,v,v,g,g,v,g],S=6,T=6,R=3,M=2,x=1,I=new Float32Array(R*T*S),O=new Float32Array(M*T*S),U=new Float32Array(x*T*S);for(let V=0;V<S;V++){const P=V%3*2/3-1,H=V>2?0:-1,L=[P,H,0,P+2/3,H,0,P+2/3,H+1,0,P,H,0,P+2/3,H+1,0,P,H+1,0];I.set(L,R*T*V),O.set(y,M*T*V);const C=[V,V,V,V,V,V];U.set(C,x*T*V)}const $=new br;$.setAttribute("position",new oa(I,R)),$.setAttribute("uv",new oa(O,M)),$.setAttribute("faceIndex",new oa(U,x)),e.push($),l>ho&&l--}return{lodPlanes:e,sizeLods:i,sigmas:r}}function oy(o,e,i){const r=new ls(o,e,i);return r.texture.mapping=Xc,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function wc(o,e,i,r,l){o.viewport.set(e,i,r,l),o.scissor.set(e,i,r,l)}function aR(o,e,i){const r=new Float32Array(is),l=new tt(0,1,0);return new Tr({name:"SphericalGaussianBlur",defines:{n:is,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/i,CUBEUV_MAX_MIP:`${o}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:l}},vertexShader:cm(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function ly(){return new Tr({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:cm(),fragmentShader:`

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
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function uy(){return new Tr({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:cm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Sr,depthTest:!1,depthWrite:!1})}function cm(){return`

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
	`}function rR(o){let e=new WeakMap,i=null;function r(d){if(d&&d.isTexture){const p=d.mapping,m=p===hp||p===dp,v=p===vo||p===_o;if(m||v){let g=e.get(d);const y=g!==void 0?g.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==y)return i===null&&(i=new sy(o)),g=m?i.fromEquirectangular(d,g):i.fromCubemap(d,g),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),g.texture;if(g!==void 0)return g.texture;{const S=d.image;return m&&S&&S.height>0||v&&S&&l(S)?(i===null&&(i=new sy(o)),g=m?i.fromEquirectangular(d):i.fromCubemap(d),g.texture.pmremVersion=d.pmremVersion,e.set(d,g),d.addEventListener("dispose",c),g.texture):null}}}return d}function l(d){let p=0;const m=6;for(let v=0;v<m;v++)d[v]!==void 0&&p++;return p===m}function c(d){const p=d.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function h(){e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function sR(o){const e={};function i(r){if(e[r]!==void 0)return e[r];let l;switch(r){case"WEBGL_depth_texture":l=o.getExtension("WEBGL_depth_texture")||o.getExtension("MOZ_WEBGL_depth_texture")||o.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":l=o.getExtension("EXT_texture_filter_anisotropic")||o.getExtension("MOZ_EXT_texture_filter_anisotropic")||o.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":l=o.getExtension("WEBGL_compressed_texture_s3tc")||o.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":l=o.getExtension("WEBGL_compressed_texture_pvrtc")||o.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:l=o.getExtension(r)}return e[r]=l,l}return{has:function(r){return i(r)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(r){const l=i(r);return l===null&&Ic("THREE.WebGLRenderer: "+r+" extension not supported."),l}}}function oR(o,e,i,r){const l={},c=new WeakMap;function h(g){const y=g.target;y.index!==null&&e.remove(y.index);for(const T in y.attributes)e.remove(y.attributes[T]);y.removeEventListener("dispose",h),delete l[y.id];const S=c.get(y);S&&(e.remove(S),c.delete(y)),r.releaseStatesOfGeometry(y),y.isInstancedBufferGeometry===!0&&delete y._maxInstanceCount,i.memory.geometries--}function d(g,y){return l[y.id]===!0||(y.addEventListener("dispose",h),l[y.id]=!0,i.memory.geometries++),y}function p(g){const y=g.attributes;for(const S in y)e.update(y[S],o.ARRAY_BUFFER)}function m(g){const y=[],S=g.index,T=g.attributes.position;let R=0;if(S!==null){const I=S.array;R=S.version;for(let O=0,U=I.length;O<U;O+=3){const $=I[O+0],V=I[O+1],P=I[O+2];y.push($,V,V,P,P,$)}}else if(T!==void 0){const I=T.array;R=T.version;for(let O=0,U=I.length/3-1;O<U;O+=3){const $=O+0,V=O+1,P=O+2;y.push($,V,V,P,P,$)}}else return;const M=new(jy(y)?tx:$y)(y,1);M.version=R;const x=c.get(g);x&&e.remove(x),c.set(g,M)}function v(g){const y=c.get(g);if(y){const S=g.index;S!==null&&y.version<S.version&&m(g)}else m(g);return c.get(g)}return{get:d,update:p,getWireframeAttribute:v}}function lR(o,e,i){let r;function l(y){r=y}let c,h;function d(y){c=y.type,h=y.bytesPerElement}function p(y,S){o.drawElements(r,S,c,y*h),i.update(S,r,1)}function m(y,S,T){T!==0&&(o.drawElementsInstanced(r,S,c,y*h,T),i.update(S,r,T))}function v(y,S,T){if(T===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,S,0,c,y,0,T);let M=0;for(let x=0;x<T;x++)M+=S[x];i.update(M,r,1)}function g(y,S,T,R){if(T===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let x=0;x<y.length;x++)m(y[x]/h,S[x],R[x]);else{M.multiDrawElementsInstancedWEBGL(r,S,0,c,y,0,R,0,T);let x=0;for(let I=0;I<T;I++)x+=S[I]*R[I];i.update(x,r,1)}}this.setMode=l,this.setIndex=d,this.render=p,this.renderInstances=m,this.renderMultiDraw=v,this.renderMultiDrawInstances=g}function uR(o){const e={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function r(c,h,d){switch(i.calls++,h){case o.TRIANGLES:i.triangles+=d*(c/3);break;case o.LINES:i.lines+=d*(c/2);break;case o.LINE_STRIP:i.lines+=d*(c-1);break;case o.LINE_LOOP:i.lines+=d*c;break;case o.POINTS:i.points+=d*c;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",h);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:e,render:i,programs:null,autoReset:!0,reset:l,update:r}}function cR(o,e,i){const r=new WeakMap,l=new pn;function c(h,d,p){const m=h.morphTargetInfluences,v=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,g=v!==void 0?v.length:0;let y=r.get(d);if(y===void 0||y.count!==g){let C=function(){H.dispose(),r.delete(d),d.removeEventListener("dispose",C)};var S=C;y!==void 0&&y.texture.dispose();const T=d.morphAttributes.position!==void 0,R=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,x=d.morphAttributes.position||[],I=d.morphAttributes.normal||[],O=d.morphAttributes.color||[];let U=0;T===!0&&(U=1),R===!0&&(U=2),M===!0&&(U=3);let $=d.attributes.position.count*U,V=1;$>e.maxTextureSize&&(V=Math.ceil($/e.maxTextureSize),$=e.maxTextureSize);const P=new Float32Array($*V*4*g),H=new Ky(P,$,V,g);H.type=La,H.needsUpdate=!0;const L=U*4;for(let B=0;B<g;B++){const _t=x[B],ft=I[B],Et=O[B],ut=$*V*4*B;for(let G=0;G<_t.count;G++){const st=G*L;T===!0&&(l.fromBufferAttribute(_t,G),P[ut+st+0]=l.x,P[ut+st+1]=l.y,P[ut+st+2]=l.z,P[ut+st+3]=0),R===!0&&(l.fromBufferAttribute(ft,G),P[ut+st+4]=l.x,P[ut+st+5]=l.y,P[ut+st+6]=l.z,P[ut+st+7]=0),M===!0&&(l.fromBufferAttribute(Et,G),P[ut+st+8]=l.x,P[ut+st+9]=l.y,P[ut+st+10]=l.z,P[ut+st+11]=Et.itemSize===4?l.w:1)}}y={count:g,texture:H,size:new qt($,V)},r.set(d,y),d.addEventListener("dispose",C)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",h.morphTexture,i);else{let T=0;for(let M=0;M<m.length;M++)T+=m[M];const R=d.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",R),p.getUniforms().setValue(o,"morphTargetInfluences",m)}p.getUniforms().setValue(o,"morphTargetsTexture",y.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",y.size)}return{update:c}}function fR(o,e,i,r){let l=new WeakMap;function c(p){const m=r.render.frame,v=p.geometry,g=e.get(p,v);if(l.get(g)!==m&&(e.update(g),l.set(g,m)),p.isInstancedMesh&&(p.hasEventListener("dispose",d)===!1&&p.addEventListener("dispose",d),l.get(p)!==m&&(i.update(p.instanceMatrix,o.ARRAY_BUFFER),p.instanceColor!==null&&i.update(p.instanceColor,o.ARRAY_BUFFER),l.set(p,m))),p.isSkinnedMesh){const y=p.skeleton;l.get(y)!==m&&(y.update(),l.set(y,m))}return g}function h(){l=new WeakMap}function d(p){const m=p.target;m.removeEventListener("dispose",d),i.remove(m.instanceMatrix),m.instanceColor!==null&&i.remove(m.instanceColor)}return{update:c,dispose:h}}const _x=new Jn,cy=new ax(1,1),yx=new Ky,xx=new s1,Sx=new ix,fy=[],hy=[],dy=new Float32Array(16),py=new Float32Array(9),my=new Float32Array(4);function bo(o,e,i){const r=o[0];if(r<=0||r>0)return o;const l=e*i;let c=fy[l];if(c===void 0&&(c=new Float32Array(l),fy[l]=c),e!==0){r.toArray(c,0);for(let h=1,d=0;h!==e;++h)d+=i,o[h].toArray(c,d)}return c}function An(o,e){if(o.length!==e.length)return!1;for(let i=0,r=o.length;i<r;i++)if(o[i]!==e[i])return!1;return!0}function Rn(o,e){for(let i=0,r=e.length;i<r;i++)o[i]=e[i]}function kc(o,e){let i=hy[e];i===void 0&&(i=new Int32Array(e),hy[e]=i);for(let r=0;r!==e;++r)i[r]=o.allocateTextureUnit();return i}function hR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1f(this.addr,e),i[0]=e)}function dR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2fv(this.addr,e),Rn(i,e)}}function pR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else if(e.r!==void 0)(i[0]!==e.r||i[1]!==e.g||i[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),i[0]=e.r,i[1]=e.g,i[2]=e.b);else{if(An(i,e))return;o.uniform3fv(this.addr,e),Rn(i,e)}}function mR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4fv(this.addr,e),Rn(i,e)}}function gR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix2fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;my.set(r),o.uniformMatrix2fv(this.addr,!1,my),Rn(i,r)}}function vR(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix3fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;py.set(r),o.uniformMatrix3fv(this.addr,!1,py),Rn(i,r)}}function _R(o,e){const i=this.cache,r=e.elements;if(r===void 0){if(An(i,e))return;o.uniformMatrix4fv(this.addr,!1,e),Rn(i,e)}else{if(An(i,r))return;dy.set(r),o.uniformMatrix4fv(this.addr,!1,dy),Rn(i,r)}}function yR(o,e){const i=this.cache;i[0]!==e&&(o.uniform1i(this.addr,e),i[0]=e)}function xR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2iv(this.addr,e),Rn(i,e)}}function SR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3iv(this.addr,e),Rn(i,e)}}function MR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4iv(this.addr,e),Rn(i,e)}}function ER(o,e){const i=this.cache;i[0]!==e&&(o.uniform1ui(this.addr,e),i[0]=e)}function TR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),i[0]=e.x,i[1]=e.y);else{if(An(i,e))return;o.uniform2uiv(this.addr,e),Rn(i,e)}}function bR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),i[0]=e.x,i[1]=e.y,i[2]=e.z);else{if(An(i,e))return;o.uniform3uiv(this.addr,e),Rn(i,e)}}function AR(o,e){const i=this.cache;if(e.x!==void 0)(i[0]!==e.x||i[1]!==e.y||i[2]!==e.z||i[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),i[0]=e.x,i[1]=e.y,i[2]=e.z,i[3]=e.w);else{if(An(i,e))return;o.uniform4uiv(this.addr,e),Rn(i,e)}}function RR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l);let c;this.type===o.SAMPLER_2D_SHADOW?(cy.compareFunction=Zy,c=cy):c=_x,i.setTexture2D(e||c,l)}function CR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture3D(e||xx,l)}function wR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTextureCube(e||Sx,l)}function DR(o,e,i){const r=this.cache,l=i.allocateTextureUnit();r[0]!==l&&(o.uniform1i(this.addr,l),r[0]=l),i.setTexture2DArray(e||yx,l)}function UR(o){switch(o){case 5126:return hR;case 35664:return dR;case 35665:return pR;case 35666:return mR;case 35674:return gR;case 35675:return vR;case 35676:return _R;case 5124:case 35670:return yR;case 35667:case 35671:return xR;case 35668:case 35672:return SR;case 35669:case 35673:return MR;case 5125:return ER;case 36294:return TR;case 36295:return bR;case 36296:return AR;case 35678:case 36198:case 36298:case 36306:case 35682:return RR;case 35679:case 36299:case 36307:return CR;case 35680:case 36300:case 36308:case 36293:return wR;case 36289:case 36303:case 36311:case 36292:return DR}}function NR(o,e){o.uniform1fv(this.addr,e)}function LR(o,e){const i=bo(e,this.size,2);o.uniform2fv(this.addr,i)}function OR(o,e){const i=bo(e,this.size,3);o.uniform3fv(this.addr,i)}function zR(o,e){const i=bo(e,this.size,4);o.uniform4fv(this.addr,i)}function PR(o,e){const i=bo(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function IR(o,e){const i=bo(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function BR(o,e){const i=bo(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function FR(o,e){o.uniform1iv(this.addr,e)}function HR(o,e){o.uniform2iv(this.addr,e)}function GR(o,e){o.uniform3iv(this.addr,e)}function VR(o,e){o.uniform4iv(this.addr,e)}function XR(o,e){o.uniform1uiv(this.addr,e)}function kR(o,e){o.uniform2uiv(this.addr,e)}function qR(o,e){o.uniform3uiv(this.addr,e)}function YR(o,e){o.uniform4uiv(this.addr,e)}function WR(o,e,i){const r=this.cache,l=e.length,c=kc(i,l);An(r,c)||(o.uniform1iv(this.addr,c),Rn(r,c));for(let h=0;h!==l;++h)i.setTexture2D(e[h]||_x,c[h])}function ZR(o,e,i){const r=this.cache,l=e.length,c=kc(i,l);An(r,c)||(o.uniform1iv(this.addr,c),Rn(r,c));for(let h=0;h!==l;++h)i.setTexture3D(e[h]||xx,c[h])}function jR(o,e,i){const r=this.cache,l=e.length,c=kc(i,l);An(r,c)||(o.uniform1iv(this.addr,c),Rn(r,c));for(let h=0;h!==l;++h)i.setTextureCube(e[h]||Sx,c[h])}function KR(o,e,i){const r=this.cache,l=e.length,c=kc(i,l);An(r,c)||(o.uniform1iv(this.addr,c),Rn(r,c));for(let h=0;h!==l;++h)i.setTexture2DArray(e[h]||yx,c[h])}function QR(o){switch(o){case 5126:return NR;case 35664:return LR;case 35665:return OR;case 35666:return zR;case 35674:return PR;case 35675:return IR;case 35676:return BR;case 5124:case 35670:return FR;case 35667:case 35671:return HR;case 35668:case 35672:return GR;case 35669:case 35673:return VR;case 5125:return XR;case 36294:return kR;case 36295:return qR;case 36296:return YR;case 35678:case 36198:case 36298:case 36306:case 35682:return WR;case 35679:case 36299:case 36307:return ZR;case 35680:case 36300:case 36308:case 36293:return jR;case 36289:case 36303:case 36311:case 36292:return KR}}class JR{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.setValue=UR(i.type)}}class $R{constructor(e,i,r){this.id=e,this.addr=r,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=QR(i.type)}}class tC{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,i,r){const l=this.seq;for(let c=0,h=l.length;c!==h;++c){const d=l[c];d.setValue(e,i[d.id],r)}}}const ep=/(\w+)(\])?(\[|\.)?/g;function gy(o,e){o.seq.push(e),o.map[e.id]=e}function eC(o,e,i){const r=o.name,l=r.length;for(ep.lastIndex=0;;){const c=ep.exec(r),h=ep.lastIndex;let d=c[1];const p=c[2]==="]",m=c[3];if(p&&(d=d|0),m===void 0||m==="["&&h+2===l){gy(i,m===void 0?new JR(d,o,e):new $R(d,o,e));break}else{let g=i.map[d];g===void 0&&(g=new tC(d),gy(i,g)),i=g}}}class Bc{constructor(e,i){this.seq=[],this.map={};const r=e.getProgramParameter(i,e.ACTIVE_UNIFORMS);for(let l=0;l<r;++l){const c=e.getActiveUniform(i,l),h=e.getUniformLocation(i,c.name);eC(c,h,this)}}setValue(e,i,r,l){const c=this.map[i];c!==void 0&&c.setValue(e,r,l)}setOptional(e,i,r){const l=i[r];l!==void 0&&this.setValue(e,r,l)}static upload(e,i,r,l){for(let c=0,h=i.length;c!==h;++c){const d=i[c],p=r[d.id];p.needsUpdate!==!1&&d.setValue(e,p.value,l)}}static seqWithValue(e,i){const r=[];for(let l=0,c=e.length;l!==c;++l){const h=e[l];h.id in i&&r.push(h)}return r}}function vy(o,e,i){const r=o.createShader(e);return o.shaderSource(r,i),o.compileShader(r),r}const nC=37297;let iC=0;function aC(o,e){const i=o.split(`
`),r=[],l=Math.max(e-6,0),c=Math.min(e+6,i.length);for(let h=l;h<c;h++){const d=h+1;r.push(`${d===e?">":" "} ${d}: ${i[h]}`)}return r.join(`
`)}const _y=new ye;function rC(o){ze._getMatrix(_y,ze.workingColorSpace,o);const e=`mat3( ${_y.elements.map(i=>i.toFixed(4))} )`;switch(ze.getTransfer(o)){case Fc:return[e,"LinearTransferOETF"];case je:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function yy(o,e,i){const r=o.getShaderParameter(e,o.COMPILE_STATUS),l=o.getShaderInfoLog(e).trim();if(r&&l==="")return"";const c=/ERROR: 0:(\d+)/.exec(l);if(c){const h=parseInt(c[1]);return i.toUpperCase()+`

`+l+`

`+aC(o.getShaderSource(e),h)}else return l}function sC(o,e){const i=rC(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( value.rgb * ${i[0]}, value.a ) );`,"}"].join(`
`)}function oC(o,e){let i;switch(e){case LE:i="Linear";break;case OE:i="Reinhard";break;case zE:i="Cineon";break;case zy:i="ACESFilmic";break;case IE:i="AgX";break;case BE:i="Neutral";break;case PE:i="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),i="Linear"}return"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Dc=new tt;function lC(){ze.getLuminanceCoefficients(Dc);const o=Dc.x.toFixed(4),e=Dc.y.toFixed(4),i=Dc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function uC(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Al).join(`
`)}function cC(o){const e=[];for(const i in o){const r=o[i];r!==!1&&e.push("#define "+i+" "+r)}return e.join(`
`)}function fC(o,e){const i={},r=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let l=0;l<r;l++){const c=o.getActiveAttrib(e,l),h=c.name;let d=1;c.type===o.FLOAT_MAT2&&(d=2),c.type===o.FLOAT_MAT3&&(d=3),c.type===o.FLOAT_MAT4&&(d=4),i[h]={type:c.type,location:o.getAttribLocation(e,h),locationSize:d}}return i}function Al(o){return o!==""}function xy(o,e){const i=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sy(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const hC=/^[ \t]*#include +<([\w\d./]+)>/gm;function Wp(o){return o.replace(hC,pC)}const dC=new Map;function pC(o,e){let i=xe[e];if(i===void 0){const r=dC.get(e);if(r!==void 0)i=xe[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return Wp(i)}const mC=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function My(o){return o.replace(mC,gC)}function gC(o,e,i,r){let l="";for(let c=parseInt(e);c<parseInt(i);c++)l+=r.replace(/\[\s*i\s*\]/g,"[ "+c+" ]").replace(/UNROLLED_LOOP_INDEX/g,c);return l}function Ey(o){let e=`precision ${o.precision} float;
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
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function vC(o){let e="SHADOWMAP_TYPE_BASIC";return o.shadowMapType===Ny?e="SHADOWMAP_TYPE_PCF":o.shadowMapType===Ly?e="SHADOWMAP_TYPE_PCF_SOFT":o.shadowMapType===Ua&&(e="SHADOWMAP_TYPE_VSM"),e}function _C(o){let e="ENVMAP_TYPE_CUBE";if(o.envMap)switch(o.envMapMode){case vo:case _o:e="ENVMAP_TYPE_CUBE";break;case Xc:e="ENVMAP_TYPE_CUBE_UV";break}return e}function yC(o){let e="ENVMAP_MODE_REFLECTION";if(o.envMap)switch(o.envMapMode){case _o:e="ENVMAP_MODE_REFRACTION";break}return e}function xC(o){let e="ENVMAP_BLENDING_NONE";if(o.envMap)switch(o.combine){case Oy:e="ENVMAP_BLENDING_MULTIPLY";break;case UE:e="ENVMAP_BLENDING_MIX";break;case NE:e="ENVMAP_BLENDING_ADD";break}return e}function SC(o){const e=o.envMapCubeUVHeight;if(e===null)return null;const i=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,i),112)),texelHeight:r,maxMip:i}}function MC(o,e,i,r){const l=o.getContext(),c=i.defines;let h=i.vertexShader,d=i.fragmentShader;const p=vC(i),m=_C(i),v=yC(i),g=xC(i),y=SC(i),S=uC(i),T=cC(c),R=l.createProgram();let M,x,I=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(M=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Al).join(`
`),M.length>0&&(M+=`
`),x=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T].filter(Al).join(`
`),x.length>0&&(x+=`
`)):(M=[Ey(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+v:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Al).join(`
`),x=[Ey(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,T,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+m:"",i.envMap?"#define "+v:"",i.envMap?"#define "+g:"",y?"#define CUBEUV_TEXEL_WIDTH "+y.texelWidth:"",y?"#define CUBEUV_TEXEL_HEIGHT "+y.texelHeight:"",y?"#define CUBEUV_MAX_MIP "+y.maxMip+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor||i.batchingColor?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",i.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Mr?"#define TONE_MAPPING":"",i.toneMapping!==Mr?xe.tonemapping_pars_fragment:"",i.toneMapping!==Mr?oC("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",xe.colorspace_pars_fragment,sC("linearToOutputTexel",i.outputColorSpace),lC(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Al).join(`
`)),h=Wp(h),h=xy(h,i),h=Sy(h,i),d=Wp(d),d=xy(d,i),d=Sy(d,i),h=My(h),d=My(d),i.isRawShaderMaterial!==!0&&(I=`#version 300 es
`,M=[S,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,x=["#define varying in",i.glslVersion===w_?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===w_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+x);const O=I+M+h,U=I+x+d,$=vy(l,l.VERTEX_SHADER,O),V=vy(l,l.FRAGMENT_SHADER,U);l.attachShader(R,$),l.attachShader(R,V),i.index0AttributeName!==void 0?l.bindAttribLocation(R,0,i.index0AttributeName):i.morphTargets===!0&&l.bindAttribLocation(R,0,"position"),l.linkProgram(R);function P(B){if(o.debug.checkShaderErrors){const _t=l.getProgramInfoLog(R).trim(),ft=l.getShaderInfoLog($).trim(),Et=l.getShaderInfoLog(V).trim();let ut=!0,G=!0;if(l.getProgramParameter(R,l.LINK_STATUS)===!1)if(ut=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,R,$,V);else{const st=yy(l,$,"vertex"),q=yy(l,V,"fragment");console.error("THREE.WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(R,l.VALIDATE_STATUS)+`

Material Name: `+B.name+`
Material Type: `+B.type+`

Program Info Log: `+_t+`
`+st+`
`+q)}else _t!==""?console.warn("THREE.WebGLProgram: Program Info Log:",_t):(ft===""||Et==="")&&(G=!1);G&&(B.diagnostics={runnable:ut,programLog:_t,vertexShader:{log:ft,prefix:M},fragmentShader:{log:Et,prefix:x}})}l.deleteShader($),l.deleteShader(V),H=new Bc(l,R),L=fC(l,R)}let H;this.getUniforms=function(){return H===void 0&&P(this),H};let L;this.getAttributes=function(){return L===void 0&&P(this),L};let C=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=l.getProgramParameter(R,nC)),C},this.destroy=function(){r.releaseStatesOfProgram(this),l.deleteProgram(R),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=iC++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=$,this.fragmentShader=V,this}let EC=0;class TC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const i=e.vertexShader,r=e.fragmentShader,l=this._getShaderStage(i),c=this._getShaderStage(r),h=this._getShaderCacheForMaterial(e);return h.has(l)===!1&&(h.add(l),l.usedTimes++),h.has(c)===!1&&(h.add(c),c.usedTimes++),this}remove(e){const i=this.materialCache.get(e);for(const r of i)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const i=this.materialCache;let r=i.get(e);return r===void 0&&(r=new Set,i.set(e,r)),r}_getShaderStage(e){const i=this.shaderCache;let r=i.get(e);return r===void 0&&(r=new bC(e),i.set(e,r)),r}}class bC{constructor(e){this.id=EC++,this.code=e,this.usedTimes=0}}function AC(o,e,i,r,l,c,h){const d=new am,p=new TC,m=new Set,v=[],g=l.logarithmicDepthBuffer,y=l.vertexTextures;let S=l.precision;const T={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function R(L){return m.add(L),L===0?"uv":`uv${L}`}function M(L,C,B,_t,ft){const Et=_t.fog,ut=ft.geometry,G=L.isMeshStandardMaterial?_t.environment:null,st=(L.isMeshStandardMaterial?i:e).get(L.envMap||G),q=st&&st.mapping===Xc?st.image.height:null,Mt=T[L.type];L.precision!==null&&(S=l.getMaxPrecision(L.precision),S!==L.precision&&console.warn("THREE.WebGLProgram.getParameters:",L.precision,"not supported, using",S,"instead."));const bt=ut.morphAttributes.position||ut.morphAttributes.normal||ut.morphAttributes.color,Ht=bt!==void 0?bt.length:0;let te=0;ut.morphAttributes.position!==void 0&&(te=1),ut.morphAttributes.normal!==void 0&&(te=2),ut.morphAttributes.color!==void 0&&(te=3);let pe,w,W,vt;if(Mt){const he=ra[Mt];pe=he.vertexShader,w=he.fragmentShader}else pe=L.vertexShader,w=L.fragmentShader,p.update(L),W=p.getVertexShaderID(L),vt=p.getFragmentShaderID(L);const dt=o.getRenderTarget(),Nt=o.state.buffers.depth.getReversed(),Zt=ft.isInstancedMesh===!0,Ot=ft.isBatchedMesh===!0,wt=!!L.map,Gt=!!L.matcap,oe=!!st,N=!!L.aoMap,At=!!L.lightMap,J=!!L.bumpMap,ct=!!L.normalMap,et=!!L.displacementMap,Ct=!!L.emissiveMap,pt=!!L.metalnessMap,D=!!L.roughnessMap,E=L.anisotropy>0,Z=L.clearcoat>0,it=L.dispersion>0,gt=L.iridescence>0,ht=L.sheen>0,Yt=L.transmission>0,Lt=E&&!!L.anisotropyMap,Pt=Z&&!!L.clearcoatMap,se=Z&&!!L.clearcoatNormalMap,yt=Z&&!!L.clearcoatRoughnessMap,Wt=gt&&!!L.iridescenceMap,ae=gt&&!!L.iridescenceThicknessMap,re=ht&&!!L.sheenColorMap,kt=ht&&!!L.sheenRoughnessMap,ve=!!L.specularMap,ue=!!L.specularColorMap,Pe=!!L.specularIntensityMap,X=Yt&&!!L.transmissionMap,Vt=Yt&&!!L.thicknessMap,mt=!!L.gradientMap,Tt=!!L.alphaMap,It=L.alphaTest>0,Ft=!!L.alphaHash,ce=!!L.extensions;let Ge=Mr;L.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Ge=o.toneMapping);const an={shaderID:Mt,shaderType:L.type,shaderName:L.name,vertexShader:pe,fragmentShader:w,defines:L.defines,customVertexShaderID:W,customFragmentShaderID:vt,isRawShaderMaterial:L.isRawShaderMaterial===!0,glslVersion:L.glslVersion,precision:S,batching:Ot,batchingColor:Ot&&ft._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&ft.instanceColor!==null,instancingMorph:Zt&&ft.morphTexture!==null,supportsVertexTextures:y,outputColorSpace:dt===null?o.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:yo,alphaToCoverage:!!L.alphaToCoverage,map:wt,matcap:Gt,envMap:oe,envMapMode:oe&&st.mapping,envMapCubeUVHeight:q,aoMap:N,lightMap:At,bumpMap:J,normalMap:ct,displacementMap:y&&et,emissiveMap:Ct,normalMapObjectSpace:ct&&L.normalMapType===VE,normalMapTangentSpace:ct&&L.normalMapType===Wy,metalnessMap:pt,roughnessMap:D,anisotropy:E,anisotropyMap:Lt,clearcoat:Z,clearcoatMap:Pt,clearcoatNormalMap:se,clearcoatRoughnessMap:yt,dispersion:it,iridescence:gt,iridescenceMap:Wt,iridescenceThicknessMap:ae,sheen:ht,sheenColorMap:re,sheenRoughnessMap:kt,specularMap:ve,specularColorMap:ue,specularIntensityMap:Pe,transmission:Yt,transmissionMap:X,thicknessMap:Vt,gradientMap:mt,opaque:L.transparent===!1&&L.blending===po&&L.alphaToCoverage===!1,alphaMap:Tt,alphaTest:It,alphaHash:Ft,combine:L.combine,mapUv:wt&&R(L.map.channel),aoMapUv:N&&R(L.aoMap.channel),lightMapUv:At&&R(L.lightMap.channel),bumpMapUv:J&&R(L.bumpMap.channel),normalMapUv:ct&&R(L.normalMap.channel),displacementMapUv:et&&R(L.displacementMap.channel),emissiveMapUv:Ct&&R(L.emissiveMap.channel),metalnessMapUv:pt&&R(L.metalnessMap.channel),roughnessMapUv:D&&R(L.roughnessMap.channel),anisotropyMapUv:Lt&&R(L.anisotropyMap.channel),clearcoatMapUv:Pt&&R(L.clearcoatMap.channel),clearcoatNormalMapUv:se&&R(L.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&R(L.clearcoatRoughnessMap.channel),iridescenceMapUv:Wt&&R(L.iridescenceMap.channel),iridescenceThicknessMapUv:ae&&R(L.iridescenceThicknessMap.channel),sheenColorMapUv:re&&R(L.sheenColorMap.channel),sheenRoughnessMapUv:kt&&R(L.sheenRoughnessMap.channel),specularMapUv:ve&&R(L.specularMap.channel),specularColorMapUv:ue&&R(L.specularColorMap.channel),specularIntensityMapUv:Pe&&R(L.specularIntensityMap.channel),transmissionMapUv:X&&R(L.transmissionMap.channel),thicknessMapUv:Vt&&R(L.thicknessMap.channel),alphaMapUv:Tt&&R(L.alphaMap.channel),vertexTangents:!!ut.attributes.tangent&&(ct||E),vertexColors:L.vertexColors,vertexAlphas:L.vertexColors===!0&&!!ut.attributes.color&&ut.attributes.color.itemSize===4,pointsUvs:ft.isPoints===!0&&!!ut.attributes.uv&&(wt||Tt),fog:!!Et,useFog:L.fog===!0,fogExp2:!!Et&&Et.isFogExp2,flatShading:L.flatShading===!0,sizeAttenuation:L.sizeAttenuation===!0,logarithmicDepthBuffer:g,reverseDepthBuffer:Nt,skinning:ft.isSkinnedMesh===!0,morphTargets:ut.morphAttributes.position!==void 0,morphNormals:ut.morphAttributes.normal!==void 0,morphColors:ut.morphAttributes.color!==void 0,morphTargetsCount:Ht,morphTextureStride:te,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:h.numPlanes,numClipIntersection:h.numIntersection,dithering:L.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:Ge,decodeVideoTexture:wt&&L.map.isVideoTexture===!0&&ze.getTransfer(L.map.colorSpace)===je,decodeVideoTextureEmissive:Ct&&L.emissiveMap.isVideoTexture===!0&&ze.getTransfer(L.emissiveMap.colorSpace)===je,premultipliedAlpha:L.premultipliedAlpha,doubleSided:L.side===Na,flipSided:L.side===li,useDepthPacking:L.depthPacking>=0,depthPacking:L.depthPacking||0,index0AttributeName:L.index0AttributeName,extensionClipCullDistance:ce&&L.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ce&&L.extensions.multiDraw===!0||Ot)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:L.customProgramCacheKey()};return an.vertexUv1s=m.has(1),an.vertexUv2s=m.has(2),an.vertexUv3s=m.has(3),m.clear(),an}function x(L){const C=[];if(L.shaderID?C.push(L.shaderID):(C.push(L.customVertexShaderID),C.push(L.customFragmentShaderID)),L.defines!==void 0)for(const B in L.defines)C.push(B),C.push(L.defines[B]);return L.isRawShaderMaterial===!1&&(I(C,L),O(C,L),C.push(o.outputColorSpace)),C.push(L.customProgramCacheKey),C.join()}function I(L,C){L.push(C.precision),L.push(C.outputColorSpace),L.push(C.envMapMode),L.push(C.envMapCubeUVHeight),L.push(C.mapUv),L.push(C.alphaMapUv),L.push(C.lightMapUv),L.push(C.aoMapUv),L.push(C.bumpMapUv),L.push(C.normalMapUv),L.push(C.displacementMapUv),L.push(C.emissiveMapUv),L.push(C.metalnessMapUv),L.push(C.roughnessMapUv),L.push(C.anisotropyMapUv),L.push(C.clearcoatMapUv),L.push(C.clearcoatNormalMapUv),L.push(C.clearcoatRoughnessMapUv),L.push(C.iridescenceMapUv),L.push(C.iridescenceThicknessMapUv),L.push(C.sheenColorMapUv),L.push(C.sheenRoughnessMapUv),L.push(C.specularMapUv),L.push(C.specularColorMapUv),L.push(C.specularIntensityMapUv),L.push(C.transmissionMapUv),L.push(C.thicknessMapUv),L.push(C.combine),L.push(C.fogExp2),L.push(C.sizeAttenuation),L.push(C.morphTargetsCount),L.push(C.morphAttributeCount),L.push(C.numDirLights),L.push(C.numPointLights),L.push(C.numSpotLights),L.push(C.numSpotLightMaps),L.push(C.numHemiLights),L.push(C.numRectAreaLights),L.push(C.numDirLightShadows),L.push(C.numPointLightShadows),L.push(C.numSpotLightShadows),L.push(C.numSpotLightShadowsWithMaps),L.push(C.numLightProbes),L.push(C.shadowMapType),L.push(C.toneMapping),L.push(C.numClippingPlanes),L.push(C.numClipIntersection),L.push(C.depthPacking)}function O(L,C){d.disableAll(),C.supportsVertexTextures&&d.enable(0),C.instancing&&d.enable(1),C.instancingColor&&d.enable(2),C.instancingMorph&&d.enable(3),C.matcap&&d.enable(4),C.envMap&&d.enable(5),C.normalMapObjectSpace&&d.enable(6),C.normalMapTangentSpace&&d.enable(7),C.clearcoat&&d.enable(8),C.iridescence&&d.enable(9),C.alphaTest&&d.enable(10),C.vertexColors&&d.enable(11),C.vertexAlphas&&d.enable(12),C.vertexUv1s&&d.enable(13),C.vertexUv2s&&d.enable(14),C.vertexUv3s&&d.enable(15),C.vertexTangents&&d.enable(16),C.anisotropy&&d.enable(17),C.alphaHash&&d.enable(18),C.batching&&d.enable(19),C.dispersion&&d.enable(20),C.batchingColor&&d.enable(21),L.push(d.mask),d.disableAll(),C.fog&&d.enable(0),C.useFog&&d.enable(1),C.flatShading&&d.enable(2),C.logarithmicDepthBuffer&&d.enable(3),C.reverseDepthBuffer&&d.enable(4),C.skinning&&d.enable(5),C.morphTargets&&d.enable(6),C.morphNormals&&d.enable(7),C.morphColors&&d.enable(8),C.premultipliedAlpha&&d.enable(9),C.shadowMapEnabled&&d.enable(10),C.doubleSided&&d.enable(11),C.flipSided&&d.enable(12),C.useDepthPacking&&d.enable(13),C.dithering&&d.enable(14),C.transmission&&d.enable(15),C.sheen&&d.enable(16),C.opaque&&d.enable(17),C.pointsUvs&&d.enable(18),C.decodeVideoTexture&&d.enable(19),C.decodeVideoTextureEmissive&&d.enable(20),C.alphaToCoverage&&d.enable(21),L.push(d.mask)}function U(L){const C=T[L.type];let B;if(C){const _t=ra[C];B=y1.clone(_t.uniforms)}else B=L.uniforms;return B}function $(L,C){let B;for(let _t=0,ft=v.length;_t<ft;_t++){const Et=v[_t];if(Et.cacheKey===C){B=Et,++B.usedTimes;break}}return B===void 0&&(B=new MC(o,C,L,c),v.push(B)),B}function V(L){if(--L.usedTimes===0){const C=v.indexOf(L);v[C]=v[v.length-1],v.pop(),L.destroy()}}function P(L){p.remove(L)}function H(){p.dispose()}return{getParameters:M,getProgramCacheKey:x,getUniforms:U,acquireProgram:$,releaseProgram:V,releaseShaderCache:P,programs:v,dispose:H}}function RC(){let o=new WeakMap;function e(h){return o.has(h)}function i(h){let d=o.get(h);return d===void 0&&(d={},o.set(h,d)),d}function r(h){o.delete(h)}function l(h,d,p){o.get(h)[d]=p}function c(){o=new WeakMap}return{has:e,get:i,remove:r,update:l,dispose:c}}function CC(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.z!==e.z?o.z-e.z:o.id-e.id}function Ty(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function by(){const o=[];let e=0;const i=[],r=[],l=[];function c(){e=0,i.length=0,r.length=0,l.length=0}function h(g,y,S,T,R,M){let x=o[e];return x===void 0?(x={id:g.id,object:g,geometry:y,material:S,groupOrder:T,renderOrder:g.renderOrder,z:R,group:M},o[e]=x):(x.id=g.id,x.object=g,x.geometry=y,x.material=S,x.groupOrder=T,x.renderOrder=g.renderOrder,x.z=R,x.group=M),e++,x}function d(g,y,S,T,R,M){const x=h(g,y,S,T,R,M);S.transmission>0?r.push(x):S.transparent===!0?l.push(x):i.push(x)}function p(g,y,S,T,R,M){const x=h(g,y,S,T,R,M);S.transmission>0?r.unshift(x):S.transparent===!0?l.unshift(x):i.unshift(x)}function m(g,y){i.length>1&&i.sort(g||CC),r.length>1&&r.sort(y||Ty),l.length>1&&l.sort(y||Ty)}function v(){for(let g=e,y=o.length;g<y;g++){const S=o[g];if(S.id===null)break;S.id=null,S.object=null,S.geometry=null,S.material=null,S.group=null}}return{opaque:i,transmissive:r,transparent:l,init:c,push:d,unshift:p,finish:v,sort:m}}function wC(){let o=new WeakMap;function e(r,l){const c=o.get(r);let h;return c===void 0?(h=new by,o.set(r,[h])):l>=c.length?(h=new by,c.push(h)):h=c[l],h}function i(){o=new WeakMap}return{get:e,dispose:i}}function DC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={direction:new tt,color:new Le};break;case"SpotLight":i={position:new tt,direction:new tt,color:new Le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new tt,color:new Le,distance:0,decay:0};break;case"HemisphereLight":i={direction:new tt,skyColor:new Le,groundColor:new Le};break;case"RectAreaLight":i={color:new Le,position:new tt,halfWidth:new tt,halfHeight:new tt};break}return o[e.id]=i,i}}}function UC(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let i;switch(e.type){case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=i,i}}}let NC=0;function LC(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function OC(o){const e=new DC,i=UC(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)r.probe.push(new tt);const l=new tt,c=new nn,h=new nn;function d(m){let v=0,g=0,y=0;for(let L=0;L<9;L++)r.probe[L].set(0,0,0);let S=0,T=0,R=0,M=0,x=0,I=0,O=0,U=0,$=0,V=0,P=0;m.sort(LC);for(let L=0,C=m.length;L<C;L++){const B=m[L],_t=B.color,ft=B.intensity,Et=B.distance,ut=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)v+=_t.r*ft,g+=_t.g*ft,y+=_t.b*ft;else if(B.isLightProbe){for(let G=0;G<9;G++)r.probe[G].addScaledVector(B.sh.coefficients[G],ft);P++}else if(B.isDirectionalLight){const G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),B.castShadow){const st=B.shadow,q=i.get(B);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,r.directionalShadow[S]=q,r.directionalShadowMap[S]=ut,r.directionalShadowMatrix[S]=B.shadow.matrix,I++}r.directional[S]=G,S++}else if(B.isSpotLight){const G=e.get(B);G.position.setFromMatrixPosition(B.matrixWorld),G.color.copy(_t).multiplyScalar(ft),G.distance=Et,G.coneCos=Math.cos(B.angle),G.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),G.decay=B.decay,r.spot[R]=G;const st=B.shadow;if(B.map&&(r.spotLightMap[$]=B.map,$++,st.updateMatrices(B),B.castShadow&&V++),r.spotLightMatrix[R]=st.matrix,B.castShadow){const q=i.get(B);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,r.spotShadow[R]=q,r.spotShadowMap[R]=ut,U++}R++}else if(B.isRectAreaLight){const G=e.get(B);G.color.copy(_t).multiplyScalar(ft),G.halfWidth.set(B.width*.5,0,0),G.halfHeight.set(0,B.height*.5,0),r.rectArea[M]=G,M++}else if(B.isPointLight){const G=e.get(B);if(G.color.copy(B.color).multiplyScalar(B.intensity),G.distance=B.distance,G.decay=B.decay,B.castShadow){const st=B.shadow,q=i.get(B);q.shadowIntensity=st.intensity,q.shadowBias=st.bias,q.shadowNormalBias=st.normalBias,q.shadowRadius=st.radius,q.shadowMapSize=st.mapSize,q.shadowCameraNear=st.camera.near,q.shadowCameraFar=st.camera.far,r.pointShadow[T]=q,r.pointShadowMap[T]=ut,r.pointShadowMatrix[T]=B.shadow.matrix,O++}r.point[T]=G,T++}else if(B.isHemisphereLight){const G=e.get(B);G.skyColor.copy(B.color).multiplyScalar(ft),G.groundColor.copy(B.groundColor).multiplyScalar(ft),r.hemi[x]=G,x++}}M>0&&(o.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Xt.LTC_FLOAT_1,r.rectAreaLTC2=Xt.LTC_FLOAT_2):(r.rectAreaLTC1=Xt.LTC_HALF_1,r.rectAreaLTC2=Xt.LTC_HALF_2)),r.ambient[0]=v,r.ambient[1]=g,r.ambient[2]=y;const H=r.hash;(H.directionalLength!==S||H.pointLength!==T||H.spotLength!==R||H.rectAreaLength!==M||H.hemiLength!==x||H.numDirectionalShadows!==I||H.numPointShadows!==O||H.numSpotShadows!==U||H.numSpotMaps!==$||H.numLightProbes!==P)&&(r.directional.length=S,r.spot.length=R,r.rectArea.length=M,r.point.length=T,r.hemi.length=x,r.directionalShadow.length=I,r.directionalShadowMap.length=I,r.pointShadow.length=O,r.pointShadowMap.length=O,r.spotShadow.length=U,r.spotShadowMap.length=U,r.directionalShadowMatrix.length=I,r.pointShadowMatrix.length=O,r.spotLightMatrix.length=U+$-V,r.spotLightMap.length=$,r.numSpotLightShadowsWithMaps=V,r.numLightProbes=P,H.directionalLength=S,H.pointLength=T,H.spotLength=R,H.rectAreaLength=M,H.hemiLength=x,H.numDirectionalShadows=I,H.numPointShadows=O,H.numSpotShadows=U,H.numSpotMaps=$,H.numLightProbes=P,r.version=NC++)}function p(m,v){let g=0,y=0,S=0,T=0,R=0;const M=v.matrixWorldInverse;for(let x=0,I=m.length;x<I;x++){const O=m[x];if(O.isDirectionalLight){const U=r.directional[g];U.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(M),g++}else if(O.isSpotLight){const U=r.spot[S];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(M),U.direction.setFromMatrixPosition(O.matrixWorld),l.setFromMatrixPosition(O.target.matrixWorld),U.direction.sub(l),U.direction.transformDirection(M),S++}else if(O.isRectAreaLight){const U=r.rectArea[T];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(M),h.identity(),c.copy(O.matrixWorld),c.premultiply(M),h.extractRotation(c),U.halfWidth.set(O.width*.5,0,0),U.halfHeight.set(0,O.height*.5,0),U.halfWidth.applyMatrix4(h),U.halfHeight.applyMatrix4(h),T++}else if(O.isPointLight){const U=r.point[y];U.position.setFromMatrixPosition(O.matrixWorld),U.position.applyMatrix4(M),y++}else if(O.isHemisphereLight){const U=r.hemi[R];U.direction.setFromMatrixPosition(O.matrixWorld),U.direction.transformDirection(M),R++}}}return{setup:d,setupView:p,state:r}}function Ay(o){const e=new OC(o),i=[],r=[];function l(v){m.camera=v,i.length=0,r.length=0}function c(v){i.push(v)}function h(v){r.push(v)}function d(){e.setup(i)}function p(v){e.setupView(i,v)}const m={lightsArray:i,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:l,state:m,setupLights:d,setupLightsView:p,pushLight:c,pushShadow:h}}function zC(o){let e=new WeakMap;function i(l,c=0){const h=e.get(l);let d;return h===void 0?(d=new Ay(o),e.set(l,[d])):c>=h.length?(d=new Ay(o),h.push(d)):d=h[c],d}function r(){e=new WeakMap}return{get:i,dispose:r}}const PC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,IC=`uniform sampler2D shadow_pass;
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
}`;function BC(o,e,i){let r=new rm;const l=new qt,c=new qt,h=new pn,d=new oT({depthPacking:GE}),p=new lT,m={},v=i.maxTextureSize,g={[Er]:li,[li]:Er,[Na]:Na},y=new Tr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:PC,fragmentShader:IC}),S=y.clone();S.defines.HORIZONTAL_PASS=1;const T=new br;T.setAttribute("position",new oa(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const R=new qn(T,y),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ny;let x=this.type;this.render=function(V,P,H){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||V.length===0)return;const L=o.getRenderTarget(),C=o.getActiveCubeFace(),B=o.getActiveMipmapLevel(),_t=o.state;_t.setBlending(Sr),_t.buffers.color.setClear(1,1,1,1),_t.buffers.depth.setTest(!0),_t.setScissorTest(!1);const ft=x!==Ua&&this.type===Ua,Et=x===Ua&&this.type!==Ua;for(let ut=0,G=V.length;ut<G;ut++){const st=V[ut],q=st.shadow;if(q===void 0){console.warn("THREE.WebGLShadowMap:",st,"has no shadow.");continue}if(q.autoUpdate===!1&&q.needsUpdate===!1)continue;l.copy(q.mapSize);const Mt=q.getFrameExtents();if(l.multiply(Mt),c.copy(q.mapSize),(l.x>v||l.y>v)&&(l.x>v&&(c.x=Math.floor(v/Mt.x),l.x=c.x*Mt.x,q.mapSize.x=c.x),l.y>v&&(c.y=Math.floor(v/Mt.y),l.y=c.y*Mt.y,q.mapSize.y=c.y)),q.map===null||ft===!0||Et===!0){const Ht=this.type!==Ua?{minFilter:ki,magFilter:ki}:{};q.map!==null&&q.map.dispose(),q.map=new ls(l.x,l.y,Ht),q.map.texture.name=st.name+".shadowMap",q.camera.updateProjectionMatrix()}o.setRenderTarget(q.map),o.clear();const bt=q.getViewportCount();for(let Ht=0;Ht<bt;Ht++){const te=q.getViewport(Ht);h.set(c.x*te.x,c.y*te.y,c.x*te.z,c.y*te.w),_t.viewport(h),q.updateMatrices(st,Ht),r=q.getFrustum(),U(P,H,q.camera,st,this.type)}q.isPointLightShadow!==!0&&this.type===Ua&&I(q,H),q.needsUpdate=!1}x=this.type,M.needsUpdate=!1,o.setRenderTarget(L,C,B)};function I(V,P){const H=e.update(R);y.defines.VSM_SAMPLES!==V.blurSamples&&(y.defines.VSM_SAMPLES=V.blurSamples,S.defines.VSM_SAMPLES=V.blurSamples,y.needsUpdate=!0,S.needsUpdate=!0),V.mapPass===null&&(V.mapPass=new ls(l.x,l.y)),y.uniforms.shadow_pass.value=V.map.texture,y.uniforms.resolution.value=V.mapSize,y.uniforms.radius.value=V.radius,o.setRenderTarget(V.mapPass),o.clear(),o.renderBufferDirect(P,null,H,y,R,null),S.uniforms.shadow_pass.value=V.mapPass.texture,S.uniforms.resolution.value=V.mapSize,S.uniforms.radius.value=V.radius,o.setRenderTarget(V.map),o.clear(),o.renderBufferDirect(P,null,H,S,R,null)}function O(V,P,H,L){let C=null;const B=H.isPointLight===!0?V.customDistanceMaterial:V.customDepthMaterial;if(B!==void 0)C=B;else if(C=H.isPointLight===!0?p:d,o.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const _t=C.uuid,ft=P.uuid;let Et=m[_t];Et===void 0&&(Et={},m[_t]=Et);let ut=Et[ft];ut===void 0&&(ut=C.clone(),Et[ft]=ut,P.addEventListener("dispose",$)),C=ut}if(C.visible=P.visible,C.wireframe=P.wireframe,L===Ua?C.side=P.shadowSide!==null?P.shadowSide:P.side:C.side=P.shadowSide!==null?P.shadowSide:g[P.side],C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,H.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const _t=o.properties.get(C);_t.light=H}return C}function U(V,P,H,L,C){if(V.visible===!1)return;if(V.layers.test(P.layers)&&(V.isMesh||V.isLine||V.isPoints)&&(V.castShadow||V.receiveShadow&&C===Ua)&&(!V.frustumCulled||r.intersectsObject(V))){V.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,V.matrixWorld);const ft=e.update(V),Et=V.material;if(Array.isArray(Et)){const ut=ft.groups;for(let G=0,st=ut.length;G<st;G++){const q=ut[G],Mt=Et[q.materialIndex];if(Mt&&Mt.visible){const bt=O(V,Mt,L,C);V.onBeforeShadow(o,V,P,H,ft,bt,q),o.renderBufferDirect(H,null,ft,bt,V,q),V.onAfterShadow(o,V,P,H,ft,bt,q)}}}else if(Et.visible){const ut=O(V,Et,L,C);V.onBeforeShadow(o,V,P,H,ft,ut,null),o.renderBufferDirect(H,null,ft,ut,V,null),V.onAfterShadow(o,V,P,H,ft,ut,null)}}const _t=V.children;for(let ft=0,Et=_t.length;ft<Et;ft++)U(_t[ft],P,H,L,C)}function $(V){V.target.removeEventListener("dispose",$);for(const H in m){const L=m[H],C=V.target.uuid;C in L&&(L[C].dispose(),delete L[C])}}}const FC={[rp]:sp,[op]:cp,[lp]:fp,[go]:up,[sp]:rp,[cp]:op,[fp]:lp,[up]:go};function HC(o,e){function i(){let X=!1;const Vt=new pn;let mt=null;const Tt=new pn(0,0,0,0);return{setMask:function(It){mt!==It&&!X&&(o.colorMask(It,It,It,It),mt=It)},setLocked:function(It){X=It},setClear:function(It,Ft,ce,Ge,an){an===!0&&(It*=Ge,Ft*=Ge,ce*=Ge),Vt.set(It,Ft,ce,Ge),Tt.equals(Vt)===!1&&(o.clearColor(It,Ft,ce,Ge),Tt.copy(Vt))},reset:function(){X=!1,mt=null,Tt.set(-1,0,0,0)}}}function r(){let X=!1,Vt=!1,mt=null,Tt=null,It=null;return{setReversed:function(Ft){if(Vt!==Ft){const ce=e.get("EXT_clip_control");Ft?ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.ZERO_TO_ONE_EXT):ce.clipControlEXT(ce.LOWER_LEFT_EXT,ce.NEGATIVE_ONE_TO_ONE_EXT),Vt=Ft;const Ge=It;It=null,this.setClear(Ge)}},getReversed:function(){return Vt},setTest:function(Ft){Ft?dt(o.DEPTH_TEST):Nt(o.DEPTH_TEST)},setMask:function(Ft){mt!==Ft&&!X&&(o.depthMask(Ft),mt=Ft)},setFunc:function(Ft){if(Vt&&(Ft=FC[Ft]),Tt!==Ft){switch(Ft){case rp:o.depthFunc(o.NEVER);break;case sp:o.depthFunc(o.ALWAYS);break;case op:o.depthFunc(o.LESS);break;case go:o.depthFunc(o.LEQUAL);break;case lp:o.depthFunc(o.EQUAL);break;case up:o.depthFunc(o.GEQUAL);break;case cp:o.depthFunc(o.GREATER);break;case fp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Tt=Ft}},setLocked:function(Ft){X=Ft},setClear:function(Ft){It!==Ft&&(Vt&&(Ft=1-Ft),o.clearDepth(Ft),It=Ft)},reset:function(){X=!1,mt=null,Tt=null,It=null,Vt=!1}}}function l(){let X=!1,Vt=null,mt=null,Tt=null,It=null,Ft=null,ce=null,Ge=null,an=null;return{setTest:function(he){X||(he?dt(o.STENCIL_TEST):Nt(o.STENCIL_TEST))},setMask:function(he){Vt!==he&&!X&&(o.stencilMask(he),Vt=he)},setFunc:function(he,Be,un){(mt!==he||Tt!==Be||It!==un)&&(o.stencilFunc(he,Be,un),mt=he,Tt=Be,It=un)},setOp:function(he,Be,un){(Ft!==he||ce!==Be||Ge!==un)&&(o.stencilOp(he,Be,un),Ft=he,ce=Be,Ge=un)},setLocked:function(he){X=he},setClear:function(he){an!==he&&(o.clearStencil(he),an=he)},reset:function(){X=!1,Vt=null,mt=null,Tt=null,It=null,Ft=null,ce=null,Ge=null,an=null}}}const c=new i,h=new r,d=new l,p=new WeakMap,m=new WeakMap;let v={},g={},y=new WeakMap,S=[],T=null,R=!1,M=null,x=null,I=null,O=null,U=null,$=null,V=null,P=new Le(0,0,0),H=0,L=!1,C=null,B=null,_t=null,ft=null,Et=null;const ut=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,st=0;const q=o.getParameter(o.VERSION);q.indexOf("WebGL")!==-1?(st=parseFloat(/^WebGL (\d)/.exec(q)[1]),G=st>=1):q.indexOf("OpenGL ES")!==-1&&(st=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),G=st>=2);let Mt=null,bt={};const Ht=o.getParameter(o.SCISSOR_BOX),te=o.getParameter(o.VIEWPORT),pe=new pn().fromArray(Ht),w=new pn().fromArray(te);function W(X,Vt,mt,Tt){const It=new Uint8Array(4),Ft=o.createTexture();o.bindTexture(X,Ft),o.texParameteri(X,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(X,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let ce=0;ce<mt;ce++)X===o.TEXTURE_3D||X===o.TEXTURE_2D_ARRAY?o.texImage3D(Vt,0,o.RGBA,1,1,Tt,0,o.RGBA,o.UNSIGNED_BYTE,It):o.texImage2D(Vt+ce,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,It);return Ft}const vt={};vt[o.TEXTURE_2D]=W(o.TEXTURE_2D,o.TEXTURE_2D,1),vt[o.TEXTURE_CUBE_MAP]=W(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[o.TEXTURE_2D_ARRAY]=W(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),vt[o.TEXTURE_3D]=W(o.TEXTURE_3D,o.TEXTURE_3D,1,1),c.setClear(0,0,0,1),h.setClear(1),d.setClear(0),dt(o.DEPTH_TEST),h.setFunc(go),J(!1),ct(E_),dt(o.CULL_FACE),N(Sr);function dt(X){v[X]!==!0&&(o.enable(X),v[X]=!0)}function Nt(X){v[X]!==!1&&(o.disable(X),v[X]=!1)}function Zt(X,Vt){return g[X]!==Vt?(o.bindFramebuffer(X,Vt),g[X]=Vt,X===o.DRAW_FRAMEBUFFER&&(g[o.FRAMEBUFFER]=Vt),X===o.FRAMEBUFFER&&(g[o.DRAW_FRAMEBUFFER]=Vt),!0):!1}function Ot(X,Vt){let mt=S,Tt=!1;if(X){mt=y.get(Vt),mt===void 0&&(mt=[],y.set(Vt,mt));const It=X.textures;if(mt.length!==It.length||mt[0]!==o.COLOR_ATTACHMENT0){for(let Ft=0,ce=It.length;Ft<ce;Ft++)mt[Ft]=o.COLOR_ATTACHMENT0+Ft;mt.length=It.length,Tt=!0}}else mt[0]!==o.BACK&&(mt[0]=o.BACK,Tt=!0);Tt&&o.drawBuffers(mt)}function wt(X){return T!==X?(o.useProgram(X),T=X,!0):!1}const Gt={[ns]:o.FUNC_ADD,[pE]:o.FUNC_SUBTRACT,[mE]:o.FUNC_REVERSE_SUBTRACT};Gt[gE]=o.MIN,Gt[vE]=o.MAX;const oe={[_E]:o.ZERO,[yE]:o.ONE,[xE]:o.SRC_COLOR,[ip]:o.SRC_ALPHA,[AE]:o.SRC_ALPHA_SATURATE,[TE]:o.DST_COLOR,[ME]:o.DST_ALPHA,[SE]:o.ONE_MINUS_SRC_COLOR,[ap]:o.ONE_MINUS_SRC_ALPHA,[bE]:o.ONE_MINUS_DST_COLOR,[EE]:o.ONE_MINUS_DST_ALPHA,[RE]:o.CONSTANT_COLOR,[CE]:o.ONE_MINUS_CONSTANT_COLOR,[wE]:o.CONSTANT_ALPHA,[DE]:o.ONE_MINUS_CONSTANT_ALPHA};function N(X,Vt,mt,Tt,It,Ft,ce,Ge,an,he){if(X===Sr){R===!0&&(Nt(o.BLEND),R=!1);return}if(R===!1&&(dt(o.BLEND),R=!0),X!==dE){if(X!==M||he!==L){if((x!==ns||U!==ns)&&(o.blendEquation(o.FUNC_ADD),x=ns,U=ns),he)switch(X){case po:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case T_:o.blendFunc(o.ONE,o.ONE);break;case b_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case A_:o.blendFuncSeparate(o.ZERO,o.SRC_COLOR,o.ZERO,o.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case po:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case T_:o.blendFunc(o.SRC_ALPHA,o.ONE);break;case b_:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case A_:o.blendFunc(o.ZERO,o.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}I=null,O=null,$=null,V=null,P.set(0,0,0),H=0,M=X,L=he}return}It=It||Vt,Ft=Ft||mt,ce=ce||Tt,(Vt!==x||It!==U)&&(o.blendEquationSeparate(Gt[Vt],Gt[It]),x=Vt,U=It),(mt!==I||Tt!==O||Ft!==$||ce!==V)&&(o.blendFuncSeparate(oe[mt],oe[Tt],oe[Ft],oe[ce]),I=mt,O=Tt,$=Ft,V=ce),(Ge.equals(P)===!1||an!==H)&&(o.blendColor(Ge.r,Ge.g,Ge.b,an),P.copy(Ge),H=an),M=X,L=!1}function At(X,Vt){X.side===Na?Nt(o.CULL_FACE):dt(o.CULL_FACE);let mt=X.side===li;Vt&&(mt=!mt),J(mt),X.blending===po&&X.transparent===!1?N(Sr):N(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),h.setFunc(X.depthFunc),h.setTest(X.depthTest),h.setMask(X.depthWrite),c.setMask(X.colorWrite);const Tt=X.stencilWrite;d.setTest(Tt),Tt&&(d.setMask(X.stencilWriteMask),d.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),d.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Ct(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?dt(o.SAMPLE_ALPHA_TO_COVERAGE):Nt(o.SAMPLE_ALPHA_TO_COVERAGE)}function J(X){C!==X&&(X?o.frontFace(o.CW):o.frontFace(o.CCW),C=X)}function ct(X){X!==fE?(dt(o.CULL_FACE),X!==B&&(X===E_?o.cullFace(o.BACK):X===hE?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Nt(o.CULL_FACE),B=X}function et(X){X!==_t&&(G&&o.lineWidth(X),_t=X)}function Ct(X,Vt,mt){X?(dt(o.POLYGON_OFFSET_FILL),(ft!==Vt||Et!==mt)&&(o.polygonOffset(Vt,mt),ft=Vt,Et=mt)):Nt(o.POLYGON_OFFSET_FILL)}function pt(X){X?dt(o.SCISSOR_TEST):Nt(o.SCISSOR_TEST)}function D(X){X===void 0&&(X=o.TEXTURE0+ut-1),Mt!==X&&(o.activeTexture(X),Mt=X)}function E(X,Vt,mt){mt===void 0&&(Mt===null?mt=o.TEXTURE0+ut-1:mt=Mt);let Tt=bt[mt];Tt===void 0&&(Tt={type:void 0,texture:void 0},bt[mt]=Tt),(Tt.type!==X||Tt.texture!==Vt)&&(Mt!==mt&&(o.activeTexture(mt),Mt=mt),o.bindTexture(X,Vt||vt[X]),Tt.type=X,Tt.texture=Vt)}function Z(){const X=bt[Mt];X!==void 0&&X.type!==void 0&&(o.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function it(){try{o.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{o.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ht(){try{o.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{o.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Lt(){try{o.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Pt(){try{o.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function se(){try{o.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function yt(){try{o.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Wt(){try{o.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ae(){try{o.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function re(X){pe.equals(X)===!1&&(o.scissor(X.x,X.y,X.z,X.w),pe.copy(X))}function kt(X){w.equals(X)===!1&&(o.viewport(X.x,X.y,X.z,X.w),w.copy(X))}function ve(X,Vt){let mt=m.get(Vt);mt===void 0&&(mt=new WeakMap,m.set(Vt,mt));let Tt=mt.get(X);Tt===void 0&&(Tt=o.getUniformBlockIndex(Vt,X.name),mt.set(X,Tt))}function ue(X,Vt){const Tt=m.get(Vt).get(X);p.get(Vt)!==Tt&&(o.uniformBlockBinding(Vt,Tt,X.__bindingPointIndex),p.set(Vt,Tt))}function Pe(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),h.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),v={},Mt=null,bt={},g={},y=new WeakMap,S=[],T=null,R=!1,M=null,x=null,I=null,O=null,U=null,$=null,V=null,P=new Le(0,0,0),H=0,L=!1,C=null,B=null,_t=null,ft=null,Et=null,pe.set(0,0,o.canvas.width,o.canvas.height),w.set(0,0,o.canvas.width,o.canvas.height),c.reset(),h.reset(),d.reset()}return{buffers:{color:c,depth:h,stencil:d},enable:dt,disable:Nt,bindFramebuffer:Zt,drawBuffers:Ot,useProgram:wt,setBlending:N,setMaterial:At,setFlipSided:J,setCullFace:ct,setLineWidth:et,setPolygonOffset:Ct,setScissorTest:pt,activeTexture:D,bindTexture:E,unbindTexture:Z,compressedTexImage2D:it,compressedTexImage3D:gt,texImage2D:Wt,texImage3D:ae,updateUBOMapping:ve,uniformBlockBinding:ue,texStorage2D:se,texStorage3D:yt,texSubImage2D:ht,texSubImage3D:Yt,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Pt,scissor:re,viewport:kt,reset:Pe}}function GC(o,e,i,r,l,c,h){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new qt,v=new WeakMap;let g;const y=new WeakMap;let S=!1;try{S=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function T(D,E){return S?new OffscreenCanvas(D,E):Gc("canvas")}function R(D,E,Z){let it=1;const gt=pt(D);if((gt.width>Z||gt.height>Z)&&(it=Z/Math.max(gt.width,gt.height)),it<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const ht=Math.floor(it*gt.width),Yt=Math.floor(it*gt.height);g===void 0&&(g=T(ht,Yt));const Lt=E?T(ht,Yt):g;return Lt.width=ht,Lt.height=Yt,Lt.getContext("2d").drawImage(D,0,0,ht,Yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+ht+"x"+Yt+")."),Lt}else return"data"in D&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),D;return D}function M(D){return D.generateMipmaps}function x(D){o.generateMipmap(D)}function I(D){return D.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?o.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(D,E,Z,it,gt=!1){if(D!==null){if(o[D]!==void 0)return o[D];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let ht=E;if(E===o.RED&&(Z===o.FLOAT&&(ht=o.R32F),Z===o.HALF_FLOAT&&(ht=o.R16F),Z===o.UNSIGNED_BYTE&&(ht=o.R8)),E===o.RED_INTEGER&&(Z===o.UNSIGNED_BYTE&&(ht=o.R8UI),Z===o.UNSIGNED_SHORT&&(ht=o.R16UI),Z===o.UNSIGNED_INT&&(ht=o.R32UI),Z===o.BYTE&&(ht=o.R8I),Z===o.SHORT&&(ht=o.R16I),Z===o.INT&&(ht=o.R32I)),E===o.RG&&(Z===o.FLOAT&&(ht=o.RG32F),Z===o.HALF_FLOAT&&(ht=o.RG16F),Z===o.UNSIGNED_BYTE&&(ht=o.RG8)),E===o.RG_INTEGER&&(Z===o.UNSIGNED_BYTE&&(ht=o.RG8UI),Z===o.UNSIGNED_SHORT&&(ht=o.RG16UI),Z===o.UNSIGNED_INT&&(ht=o.RG32UI),Z===o.BYTE&&(ht=o.RG8I),Z===o.SHORT&&(ht=o.RG16I),Z===o.INT&&(ht=o.RG32I)),E===o.RGB_INTEGER&&(Z===o.UNSIGNED_BYTE&&(ht=o.RGB8UI),Z===o.UNSIGNED_SHORT&&(ht=o.RGB16UI),Z===o.UNSIGNED_INT&&(ht=o.RGB32UI),Z===o.BYTE&&(ht=o.RGB8I),Z===o.SHORT&&(ht=o.RGB16I),Z===o.INT&&(ht=o.RGB32I)),E===o.RGBA_INTEGER&&(Z===o.UNSIGNED_BYTE&&(ht=o.RGBA8UI),Z===o.UNSIGNED_SHORT&&(ht=o.RGBA16UI),Z===o.UNSIGNED_INT&&(ht=o.RGBA32UI),Z===o.BYTE&&(ht=o.RGBA8I),Z===o.SHORT&&(ht=o.RGBA16I),Z===o.INT&&(ht=o.RGBA32I)),E===o.RGB&&Z===o.UNSIGNED_INT_5_9_9_9_REV&&(ht=o.RGB9_E5),E===o.RGBA){const Yt=gt?Fc:ze.getTransfer(it);Z===o.FLOAT&&(ht=o.RGBA32F),Z===o.HALF_FLOAT&&(ht=o.RGBA16F),Z===o.UNSIGNED_BYTE&&(ht=Yt===je?o.SRGB8_ALPHA8:o.RGBA8),Z===o.UNSIGNED_SHORT_4_4_4_4&&(ht=o.RGBA4),Z===o.UNSIGNED_SHORT_5_5_5_1&&(ht=o.RGB5_A1)}return(ht===o.R16F||ht===o.R32F||ht===o.RG16F||ht===o.RG32F||ht===o.RGBA16F||ht===o.RGBA32F)&&e.get("EXT_color_buffer_float"),ht}function U(D,E){let Z;return D?E===null||E===os||E===Ul?Z=o.DEPTH24_STENCIL8:E===La?Z=o.DEPTH32F_STENCIL8:E===Dl&&(Z=o.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===os||E===Ul?Z=o.DEPTH_COMPONENT24:E===La?Z=o.DEPTH_COMPONENT32F:E===Dl&&(Z=o.DEPTH_COMPONENT16),Z}function $(D,E){return M(D)===!0||D.isFramebufferTexture&&D.minFilter!==ki&&D.minFilter!==sa?Math.log2(Math.max(E.width,E.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?E.mipmaps.length:1}function V(D){const E=D.target;E.removeEventListener("dispose",V),H(E),E.isVideoTexture&&v.delete(E)}function P(D){const E=D.target;E.removeEventListener("dispose",P),C(E)}function H(D){const E=r.get(D);if(E.__webglInit===void 0)return;const Z=D.source,it=y.get(Z);if(it){const gt=it[E.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&L(D),Object.keys(it).length===0&&y.delete(Z)}r.remove(D)}function L(D){const E=r.get(D);o.deleteTexture(E.__webglTexture);const Z=D.source,it=y.get(Z);delete it[E.__cacheKey],h.memory.textures--}function C(D){const E=r.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),r.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let it=0;it<6;it++){if(Array.isArray(E.__webglFramebuffer[it]))for(let gt=0;gt<E.__webglFramebuffer[it].length;gt++)o.deleteFramebuffer(E.__webglFramebuffer[it][gt]);else o.deleteFramebuffer(E.__webglFramebuffer[it]);E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer[it])}else{if(Array.isArray(E.__webglFramebuffer))for(let it=0;it<E.__webglFramebuffer.length;it++)o.deleteFramebuffer(E.__webglFramebuffer[it]);else o.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&o.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&o.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let it=0;it<E.__webglColorRenderbuffer.length;it++)E.__webglColorRenderbuffer[it]&&o.deleteRenderbuffer(E.__webglColorRenderbuffer[it]);E.__webglDepthRenderbuffer&&o.deleteRenderbuffer(E.__webglDepthRenderbuffer)}const Z=D.textures;for(let it=0,gt=Z.length;it<gt;it++){const ht=r.get(Z[it]);ht.__webglTexture&&(o.deleteTexture(ht.__webglTexture),h.memory.textures--),r.remove(Z[it])}r.remove(D)}let B=0;function _t(){B=0}function ft(){const D=B;return D>=l.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+D+" texture units while this GPU supports only "+l.maxTextures),B+=1,D}function Et(D){const E=[];return E.push(D.wrapS),E.push(D.wrapT),E.push(D.wrapR||0),E.push(D.magFilter),E.push(D.minFilter),E.push(D.anisotropy),E.push(D.internalFormat),E.push(D.format),E.push(D.type),E.push(D.generateMipmaps),E.push(D.premultiplyAlpha),E.push(D.flipY),E.push(D.unpackAlignment),E.push(D.colorSpace),E.join()}function ut(D,E){const Z=r.get(D);if(D.isVideoTexture&&et(D),D.isRenderTargetTexture===!1&&D.version>0&&Z.__version!==D.version){const it=D.image;if(it===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{w(Z,D,E);return}}i.bindTexture(o.TEXTURE_2D,Z.__webglTexture,o.TEXTURE0+E)}function G(D,E){const Z=r.get(D);if(D.version>0&&Z.__version!==D.version){w(Z,D,E);return}i.bindTexture(o.TEXTURE_2D_ARRAY,Z.__webglTexture,o.TEXTURE0+E)}function st(D,E){const Z=r.get(D);if(D.version>0&&Z.__version!==D.version){w(Z,D,E);return}i.bindTexture(o.TEXTURE_3D,Z.__webglTexture,o.TEXTURE0+E)}function q(D,E){const Z=r.get(D);if(D.version>0&&Z.__version!==D.version){W(Z,D,E);return}i.bindTexture(o.TEXTURE_CUBE_MAP,Z.__webglTexture,o.TEXTURE0+E)}const Mt={[pp]:o.REPEAT,[as]:o.CLAMP_TO_EDGE,[mp]:o.MIRRORED_REPEAT},bt={[ki]:o.NEAREST,[FE]:o.NEAREST_MIPMAP_NEAREST,[oc]:o.NEAREST_MIPMAP_LINEAR,[sa]:o.LINEAR,[Sd]:o.LINEAR_MIPMAP_NEAREST,[rs]:o.LINEAR_MIPMAP_LINEAR},Ht={[XE]:o.NEVER,[jE]:o.ALWAYS,[kE]:o.LESS,[Zy]:o.LEQUAL,[qE]:o.EQUAL,[ZE]:o.GEQUAL,[YE]:o.GREATER,[WE]:o.NOTEQUAL};function te(D,E){if(E.type===La&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===sa||E.magFilter===Sd||E.magFilter===oc||E.magFilter===rs||E.minFilter===sa||E.minFilter===Sd||E.minFilter===oc||E.minFilter===rs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(D,o.TEXTURE_WRAP_S,Mt[E.wrapS]),o.texParameteri(D,o.TEXTURE_WRAP_T,Mt[E.wrapT]),(D===o.TEXTURE_3D||D===o.TEXTURE_2D_ARRAY)&&o.texParameteri(D,o.TEXTURE_WRAP_R,Mt[E.wrapR]),o.texParameteri(D,o.TEXTURE_MAG_FILTER,bt[E.magFilter]),o.texParameteri(D,o.TEXTURE_MIN_FILTER,bt[E.minFilter]),E.compareFunction&&(o.texParameteri(D,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(D,o.TEXTURE_COMPARE_FUNC,Ht[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===ki||E.minFilter!==oc&&E.minFilter!==rs||E.type===La&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||r.get(E).__currentAnisotropy){const Z=e.get("EXT_texture_filter_anisotropic");o.texParameterf(D,Z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,l.getMaxAnisotropy())),r.get(E).__currentAnisotropy=E.anisotropy}}}function pe(D,E){let Z=!1;D.__webglInit===void 0&&(D.__webglInit=!0,E.addEventListener("dispose",V));const it=E.source;let gt=y.get(it);gt===void 0&&(gt={},y.set(it,gt));const ht=Et(E);if(ht!==D.__cacheKey){gt[ht]===void 0&&(gt[ht]={texture:o.createTexture(),usedTimes:0},h.memory.textures++,Z=!0),gt[ht].usedTimes++;const Yt=gt[D.__cacheKey];Yt!==void 0&&(gt[D.__cacheKey].usedTimes--,Yt.usedTimes===0&&L(E)),D.__cacheKey=ht,D.__webglTexture=gt[ht].texture}return Z}function w(D,E,Z){let it=o.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(it=o.TEXTURE_2D_ARRAY),E.isData3DTexture&&(it=o.TEXTURE_3D);const gt=pe(D,E),ht=E.source;i.bindTexture(it,D.__webglTexture,o.TEXTURE0+Z);const Yt=r.get(ht);if(ht.version!==Yt.__version||gt===!0){i.activeTexture(o.TEXTURE0+Z);const Lt=ze.getPrimaries(ze.workingColorSpace),Pt=E.colorSpace===xr?null:ze.getPrimaries(E.colorSpace),se=E.colorSpace===xr||Lt===Pt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);let yt=R(E.image,!1,l.maxTextureSize);yt=Ct(E,yt);const Wt=c.convert(E.format,E.colorSpace),ae=c.convert(E.type);let re=O(E.internalFormat,Wt,ae,E.colorSpace,E.isVideoTexture);te(it,E);let kt;const ve=E.mipmaps,ue=E.isVideoTexture!==!0,Pe=Yt.__version===void 0||gt===!0,X=ht.dataReady,Vt=$(E,yt);if(E.isDepthTexture)re=U(E.format===Ll,E.type),Pe&&(ue?i.texStorage2D(o.TEXTURE_2D,1,re,yt.width,yt.height):i.texImage2D(o.TEXTURE_2D,0,re,yt.width,yt.height,0,Wt,ae,null));else if(E.isDataTexture)if(ve.length>0){ue&&Pe&&i.texStorage2D(o.TEXTURE_2D,Vt,re,ve[0].width,ve[0].height);for(let mt=0,Tt=ve.length;mt<Tt;mt++)kt=ve[mt],ue?X&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,Wt,ae,kt.data):i.texImage2D(o.TEXTURE_2D,mt,re,kt.width,kt.height,0,Wt,ae,kt.data);E.generateMipmaps=!1}else ue?(Pe&&i.texStorage2D(o.TEXTURE_2D,Vt,re,yt.width,yt.height),X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,yt.width,yt.height,Wt,ae,yt.data)):i.texImage2D(o.TEXTURE_2D,0,re,yt.width,yt.height,0,Wt,ae,yt.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){ue&&Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,re,ve[0].width,ve[0].height,yt.depth);for(let mt=0,Tt=ve.length;mt<Tt;mt++)if(kt=ve[mt],E.format!==Xi)if(Wt!==null)if(ue){if(X)if(E.layerUpdates.size>0){const It=ny(kt.width,kt.height,E.format,E.type);for(const Ft of E.layerUpdates){const ce=kt.data.subarray(Ft*It/kt.data.BYTES_PER_ELEMENT,(Ft+1)*It/kt.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,Ft,kt.width,kt.height,1,Wt,ce)}E.clearLayerUpdates()}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,kt.width,kt.height,yt.depth,Wt,kt.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,mt,re,kt.width,kt.height,yt.depth,0,kt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ue?X&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,mt,0,0,0,kt.width,kt.height,yt.depth,Wt,ae,kt.data):i.texImage3D(o.TEXTURE_2D_ARRAY,mt,re,kt.width,kt.height,yt.depth,0,Wt,ae,kt.data)}else{ue&&Pe&&i.texStorage2D(o.TEXTURE_2D,Vt,re,ve[0].width,ve[0].height);for(let mt=0,Tt=ve.length;mt<Tt;mt++)kt=ve[mt],E.format!==Xi?Wt!==null?ue?X&&i.compressedTexSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,Wt,kt.data):i.compressedTexImage2D(o.TEXTURE_2D,mt,re,kt.width,kt.height,0,kt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ue?X&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,kt.width,kt.height,Wt,ae,kt.data):i.texImage2D(o.TEXTURE_2D,mt,re,kt.width,kt.height,0,Wt,ae,kt.data)}else if(E.isDataArrayTexture)if(ue){if(Pe&&i.texStorage3D(o.TEXTURE_2D_ARRAY,Vt,re,yt.width,yt.height,yt.depth),X)if(E.layerUpdates.size>0){const mt=ny(yt.width,yt.height,E.format,E.type);for(const Tt of E.layerUpdates){const It=yt.data.subarray(Tt*mt/yt.data.BYTES_PER_ELEMENT,(Tt+1)*mt/yt.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,Tt,yt.width,yt.height,1,Wt,ae,It)}E.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,yt.width,yt.height,yt.depth,Wt,ae,yt.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,re,yt.width,yt.height,yt.depth,0,Wt,ae,yt.data);else if(E.isData3DTexture)ue?(Pe&&i.texStorage3D(o.TEXTURE_3D,Vt,re,yt.width,yt.height,yt.depth),X&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,yt.width,yt.height,yt.depth,Wt,ae,yt.data)):i.texImage3D(o.TEXTURE_3D,0,re,yt.width,yt.height,yt.depth,0,Wt,ae,yt.data);else if(E.isFramebufferTexture){if(Pe)if(ue)i.texStorage2D(o.TEXTURE_2D,Vt,re,yt.width,yt.height);else{let mt=yt.width,Tt=yt.height;for(let It=0;It<Vt;It++)i.texImage2D(o.TEXTURE_2D,It,re,mt,Tt,0,Wt,ae,null),mt>>=1,Tt>>=1}}else if(ve.length>0){if(ue&&Pe){const mt=pt(ve[0]);i.texStorage2D(o.TEXTURE_2D,Vt,re,mt.width,mt.height)}for(let mt=0,Tt=ve.length;mt<Tt;mt++)kt=ve[mt],ue?X&&i.texSubImage2D(o.TEXTURE_2D,mt,0,0,Wt,ae,kt):i.texImage2D(o.TEXTURE_2D,mt,re,Wt,ae,kt);E.generateMipmaps=!1}else if(ue){if(Pe){const mt=pt(yt);i.texStorage2D(o.TEXTURE_2D,Vt,re,mt.width,mt.height)}X&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Wt,ae,yt)}else i.texImage2D(o.TEXTURE_2D,0,re,Wt,ae,yt);M(E)&&x(it),Yt.__version=ht.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function W(D,E,Z){if(E.image.length!==6)return;const it=pe(D,E),gt=E.source;i.bindTexture(o.TEXTURE_CUBE_MAP,D.__webglTexture,o.TEXTURE0+Z);const ht=r.get(gt);if(gt.version!==ht.__version||it===!0){i.activeTexture(o.TEXTURE0+Z);const Yt=ze.getPrimaries(ze.workingColorSpace),Lt=E.colorSpace===xr?null:ze.getPrimaries(E.colorSpace),Pt=E.colorSpace===xr||Yt===Lt?o.NONE:o.BROWSER_DEFAULT_WEBGL;o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,E.flipY),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),o.pixelStorei(o.UNPACK_ALIGNMENT,E.unpackAlignment),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,Pt);const se=E.isCompressedTexture||E.image[0].isCompressedTexture,yt=E.image[0]&&E.image[0].isDataTexture,Wt=[];for(let Tt=0;Tt<6;Tt++)!se&&!yt?Wt[Tt]=R(E.image[Tt],!0,l.maxCubemapSize):Wt[Tt]=yt?E.image[Tt].image:E.image[Tt],Wt[Tt]=Ct(E,Wt[Tt]);const ae=Wt[0],re=c.convert(E.format,E.colorSpace),kt=c.convert(E.type),ve=O(E.internalFormat,re,kt,E.colorSpace),ue=E.isVideoTexture!==!0,Pe=ht.__version===void 0||it===!0,X=gt.dataReady;let Vt=$(E,ae);te(o.TEXTURE_CUBE_MAP,E);let mt;if(se){ue&&Pe&&i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,ve,ae.width,ae.height);for(let Tt=0;Tt<6;Tt++){mt=Wt[Tt].mipmaps;for(let It=0;It<mt.length;It++){const Ft=mt[It];E.format!==Xi?re!==null?ue?X&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,0,0,Ft.width,Ft.height,re,Ft.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,ve,Ft.width,Ft.height,0,Ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,0,0,Ft.width,Ft.height,re,kt,Ft.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It,ve,Ft.width,Ft.height,0,re,kt,Ft.data)}}}else{if(mt=E.mipmaps,ue&&Pe){mt.length>0&&Vt++;const Tt=pt(Wt[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,Vt,ve,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(yt){ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,Wt[Tt].width,Wt[Tt].height,re,kt,Wt[Tt].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ve,Wt[Tt].width,Wt[Tt].height,0,re,kt,Wt[Tt].data);for(let It=0;It<mt.length;It++){const ce=mt[It].image[Tt].image;ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,0,0,ce.width,ce.height,re,kt,ce.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,ve,ce.width,ce.height,0,re,kt,ce.data)}}else{ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,re,kt,Wt[Tt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,ve,re,kt,Wt[Tt]);for(let It=0;It<mt.length;It++){const Ft=mt[It];ue?X&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,0,0,re,kt,Ft.image[Tt]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,It+1,ve,re,kt,Ft.image[Tt])}}}M(E)&&x(o.TEXTURE_CUBE_MAP),ht.__version=gt.version,E.onUpdate&&E.onUpdate(E)}D.__version=E.version}function vt(D,E,Z,it,gt,ht){const Yt=c.convert(Z.format,Z.colorSpace),Lt=c.convert(Z.type),Pt=O(Z.internalFormat,Yt,Lt,Z.colorSpace),se=r.get(E),yt=r.get(Z);if(yt.__renderTarget=E,!se.__hasExternalTextures){const Wt=Math.max(1,E.width>>ht),ae=Math.max(1,E.height>>ht);gt===o.TEXTURE_3D||gt===o.TEXTURE_2D_ARRAY?i.texImage3D(gt,ht,Pt,Wt,ae,E.depth,0,Yt,Lt,null):i.texImage2D(gt,ht,Pt,Wt,ae,0,Yt,Lt,null)}i.bindFramebuffer(o.FRAMEBUFFER,D),ct(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,it,gt,yt.__webglTexture,0,J(E)):(gt===o.TEXTURE_2D||gt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,it,gt,yt.__webglTexture,ht),i.bindFramebuffer(o.FRAMEBUFFER,null)}function dt(D,E,Z){if(o.bindRenderbuffer(o.RENDERBUFFER,D),E.depthBuffer){const it=E.depthTexture,gt=it&&it.isDepthTexture?it.type:null,ht=U(E.stencilBuffer,gt),Yt=E.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=J(E);ct(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Lt,ht,E.width,E.height):Z?o.renderbufferStorageMultisample(o.RENDERBUFFER,Lt,ht,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,ht,E.width,E.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Yt,o.RENDERBUFFER,D)}else{const it=E.textures;for(let gt=0;gt<it.length;gt++){const ht=it[gt],Yt=c.convert(ht.format,ht.colorSpace),Lt=c.convert(ht.type),Pt=O(ht.internalFormat,Yt,Lt,ht.colorSpace),se=J(E);Z&&ct(E)===!1?o.renderbufferStorageMultisample(o.RENDERBUFFER,se,Pt,E.width,E.height):ct(E)?d.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,se,Pt,E.width,E.height):o.renderbufferStorage(o.RENDERBUFFER,Pt,E.width,E.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Nt(D,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(i.bindFramebuffer(o.FRAMEBUFFER,D),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const it=r.get(E.depthTexture);it.__renderTarget=E,(!it.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),ut(E.depthTexture,0);const gt=it.__webglTexture,ht=J(E);if(E.depthTexture.format===Nl)ct(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,gt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_ATTACHMENT,o.TEXTURE_2D,gt,0);else if(E.depthTexture.format===Ll)ct(E)?d.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,gt,0,ht):o.framebufferTexture2D(o.FRAMEBUFFER,o.DEPTH_STENCIL_ATTACHMENT,o.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function Zt(D){const E=r.get(D),Z=D.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==D.depthTexture){const it=D.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),it){const gt=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,it.removeEventListener("dispose",gt)};it.addEventListener("dispose",gt),E.__depthDisposeCallback=gt}E.__boundDepthTexture=it}if(D.depthTexture&&!E.__autoAllocateDepthBuffer){if(Z)throw new Error("target.depthTexture not supported in Cube render targets");Nt(E.__webglFramebuffer,D)}else if(Z){E.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer[it]),E.__webglDepthbuffer[it]===void 0)E.__webglDepthbuffer[it]=o.createRenderbuffer(),dt(E.__webglDepthbuffer[it],D,!1);else{const gt=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,ht=E.__webglDepthbuffer[it];o.bindRenderbuffer(o.RENDERBUFFER,ht),o.framebufferRenderbuffer(o.FRAMEBUFFER,gt,o.RENDERBUFFER,ht)}}else if(i.bindFramebuffer(o.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=o.createRenderbuffer(),dt(E.__webglDepthbuffer,D,!1);else{const it=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,gt=E.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,gt),o.framebufferRenderbuffer(o.FRAMEBUFFER,it,o.RENDERBUFFER,gt)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function Ot(D,E,Z){const it=r.get(D);E!==void 0&&vt(it.__webglFramebuffer,D,D.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),Z!==void 0&&Zt(D)}function wt(D){const E=D.texture,Z=r.get(D),it=r.get(E);D.addEventListener("dispose",P);const gt=D.textures,ht=D.isWebGLCubeRenderTarget===!0,Yt=gt.length>1;if(Yt||(it.__webglTexture===void 0&&(it.__webglTexture=o.createTexture()),it.__version=E.version,h.memory.textures++),ht){Z.__webglFramebuffer=[];for(let Lt=0;Lt<6;Lt++)if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer[Lt]=[];for(let Pt=0;Pt<E.mipmaps.length;Pt++)Z.__webglFramebuffer[Lt][Pt]=o.createFramebuffer()}else Z.__webglFramebuffer[Lt]=o.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){Z.__webglFramebuffer=[];for(let Lt=0;Lt<E.mipmaps.length;Lt++)Z.__webglFramebuffer[Lt]=o.createFramebuffer()}else Z.__webglFramebuffer=o.createFramebuffer();if(Yt)for(let Lt=0,Pt=gt.length;Lt<Pt;Lt++){const se=r.get(gt[Lt]);se.__webglTexture===void 0&&(se.__webglTexture=o.createTexture(),h.memory.textures++)}if(D.samples>0&&ct(D)===!1){Z.__webglMultisampledFramebuffer=o.createFramebuffer(),Z.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,Z.__webglMultisampledFramebuffer);for(let Lt=0;Lt<gt.length;Lt++){const Pt=gt[Lt];Z.__webglColorRenderbuffer[Lt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,Z.__webglColorRenderbuffer[Lt]);const se=c.convert(Pt.format,Pt.colorSpace),yt=c.convert(Pt.type),Wt=O(Pt.internalFormat,se,yt,Pt.colorSpace,D.isXRRenderTarget===!0),ae=J(D);o.renderbufferStorageMultisample(o.RENDERBUFFER,ae,Wt,D.width,D.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Lt,o.RENDERBUFFER,Z.__webglColorRenderbuffer[Lt])}o.bindRenderbuffer(o.RENDERBUFFER,null),D.depthBuffer&&(Z.__webglDepthRenderbuffer=o.createRenderbuffer(),dt(Z.__webglDepthRenderbuffer,D,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(ht){i.bindTexture(o.TEXTURE_CUBE_MAP,it.__webglTexture),te(o.TEXTURE_CUBE_MAP,E);for(let Lt=0;Lt<6;Lt++)if(E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)vt(Z.__webglFramebuffer[Lt][Pt],D,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,Pt);else vt(Z.__webglFramebuffer[Lt],D,E,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+Lt,0);M(E)&&x(o.TEXTURE_CUBE_MAP),i.unbindTexture()}else if(Yt){for(let Lt=0,Pt=gt.length;Lt<Pt;Lt++){const se=gt[Lt],yt=r.get(se);i.bindTexture(o.TEXTURE_2D,yt.__webglTexture),te(o.TEXTURE_2D,se),vt(Z.__webglFramebuffer,D,se,o.COLOR_ATTACHMENT0+Lt,o.TEXTURE_2D,0),M(se)&&x(o.TEXTURE_2D)}i.unbindTexture()}else{let Lt=o.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(Lt=D.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(Lt,it.__webglTexture),te(Lt,E),E.mipmaps&&E.mipmaps.length>0)for(let Pt=0;Pt<E.mipmaps.length;Pt++)vt(Z.__webglFramebuffer[Pt],D,E,o.COLOR_ATTACHMENT0,Lt,Pt);else vt(Z.__webglFramebuffer,D,E,o.COLOR_ATTACHMENT0,Lt,0);M(E)&&x(Lt),i.unbindTexture()}D.depthBuffer&&Zt(D)}function Gt(D){const E=D.textures;for(let Z=0,it=E.length;Z<it;Z++){const gt=E[Z];if(M(gt)){const ht=I(D),Yt=r.get(gt).__webglTexture;i.bindTexture(ht,Yt),x(ht),i.unbindTexture()}}}const oe=[],N=[];function At(D){if(D.samples>0){if(ct(D)===!1){const E=D.textures,Z=D.width,it=D.height;let gt=o.COLOR_BUFFER_BIT;const ht=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Yt=r.get(D),Lt=E.length>1;if(Lt)for(let Pt=0;Pt<E.length;Pt++)i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglFramebuffer);for(let Pt=0;Pt<E.length;Pt++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(gt|=o.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(gt|=o.STENCIL_BUFFER_BIT)),Lt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Pt]);const se=r.get(E[Pt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,se,0)}o.blitFramebuffer(0,0,Z,it,0,0,Z,it,gt,o.NEAREST),p===!0&&(oe.length=0,N.length=0,oe.push(o.COLOR_ATTACHMENT0+Pt),D.depthBuffer&&D.resolveDepthBuffer===!1&&(oe.push(ht),N.push(ht),o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,N)),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,oe))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),Lt)for(let Pt=0;Pt<E.length;Pt++){i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.RENDERBUFFER,Yt.__webglColorRenderbuffer[Pt]);const se=r.get(E[Pt]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Yt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Pt,o.TEXTURE_2D,se,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Yt.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.resolveDepthBuffer===!1&&p){const E=D.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[E])}}}function J(D){return Math.min(l.maxSamples,D.samples)}function ct(D){const E=r.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function et(D){const E=h.render.frame;v.get(D)!==E&&(v.set(D,E),D.update())}function Ct(D,E){const Z=D.colorSpace,it=D.format,gt=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||Z!==yo&&Z!==xr&&(ze.getTransfer(Z)===je?(it!==Xi||gt!==Ba)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Z)),E}function pt(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(m.width=D.naturalWidth||D.width,m.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(m.width=D.displayWidth,m.height=D.displayHeight):(m.width=D.width,m.height=D.height),m}this.allocateTextureUnit=ft,this.resetTextureUnits=_t,this.setTexture2D=ut,this.setTexture2DArray=G,this.setTexture3D=st,this.setTextureCube=q,this.rebindTextures=Ot,this.setupRenderTarget=wt,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=At,this.setupDepthRenderbuffer=Zt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ct}function VC(o,e){function i(r,l=xr){let c;const h=ze.getTransfer(l);if(r===Ba)return o.UNSIGNED_BYTE;if(r===Qp)return o.UNSIGNED_SHORT_4_4_4_4;if(r===Jp)return o.UNSIGNED_SHORT_5_5_5_1;if(r===Fy)return o.UNSIGNED_INT_5_9_9_9_REV;if(r===Iy)return o.BYTE;if(r===By)return o.SHORT;if(r===Dl)return o.UNSIGNED_SHORT;if(r===Kp)return o.INT;if(r===os)return o.UNSIGNED_INT;if(r===La)return o.FLOAT;if(r===Il)return o.HALF_FLOAT;if(r===Hy)return o.ALPHA;if(r===Gy)return o.RGB;if(r===Xi)return o.RGBA;if(r===Vy)return o.LUMINANCE;if(r===Xy)return o.LUMINANCE_ALPHA;if(r===Nl)return o.DEPTH_COMPONENT;if(r===Ll)return o.DEPTH_STENCIL;if(r===ky)return o.RED;if(r===$p)return o.RED_INTEGER;if(r===qy)return o.RG;if(r===tm)return o.RG_INTEGER;if(r===em)return o.RGBA_INTEGER;if(r===Nc||r===Lc||r===Oc||r===zc)if(h===je)if(c=e.get("WEBGL_compressed_texture_s3tc_srgb"),c!==null){if(r===Nc)return c.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Lc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Oc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===zc)return c.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(c=e.get("WEBGL_compressed_texture_s3tc"),c!==null){if(r===Nc)return c.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Lc)return c.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Oc)return c.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===zc)return c.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===gp||r===vp||r===_p||r===yp)if(c=e.get("WEBGL_compressed_texture_pvrtc"),c!==null){if(r===gp)return c.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===vp)return c.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===_p)return c.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===yp)return c.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===xp||r===Sp||r===Mp)if(c=e.get("WEBGL_compressed_texture_etc"),c!==null){if(r===xp||r===Sp)return h===je?c.COMPRESSED_SRGB8_ETC2:c.COMPRESSED_RGB8_ETC2;if(r===Mp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:c.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ep||r===Tp||r===bp||r===Ap||r===Rp||r===Cp||r===wp||r===Dp||r===Up||r===Np||r===Lp||r===Op||r===zp||r===Pp)if(c=e.get("WEBGL_compressed_texture_astc"),c!==null){if(r===Ep)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:c.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Tp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:c.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===bp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:c.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ap)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:c.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Rp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:c.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Cp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:c.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===wp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:c.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Dp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:c.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Up)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:c.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Np)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:c.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Lp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:c.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Op)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:c.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:c.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Pp)return h===je?c.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:c.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Pc||r===Ip||r===Bp)if(c=e.get("EXT_texture_compression_bptc"),c!==null){if(r===Pc)return h===je?c.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:c.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ip)return c.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bp)return c.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Yy||r===Fp||r===Hp||r===Gp)if(c=e.get("EXT_texture_compression_rgtc"),c!==null){if(r===Pc)return c.COMPRESSED_RED_RGTC1_EXT;if(r===Fp)return c.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Hp)return c.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Gp)return c.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ul?o.UNSIGNED_INT_24_8:o[r]!==void 0?o[r]:null}return{convert:i}}const XC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kC=`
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

}`;class qC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,i,r){if(this.texture===null){const l=new Jn,c=e.properties.get(l);c.__webglTexture=i.texture,(i.depthNear!==r.depthNear||i.depthFar!==r.depthFar)&&(this.depthNear=i.depthNear,this.depthFar=i.depthFar),this.texture=l}}getMesh(e){if(this.texture!==null&&this.mesh===null){const i=e.cameras[0].viewport,r=new Tr({vertexShader:XC,fragmentShader:kC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new qn(new ss(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class YC extends Mo{constructor(e,i){super();const r=this;let l=null,c=1,h=null,d="local-floor",p=1,m=null,v=null,g=null,y=null,S=null,T=null;const R=new qC,M=i.getContextAttributes();let x=null,I=null;const O=[],U=[],$=new qt;let V=null;const P=new Ui;P.viewport=new pn;const H=new Ui;H.viewport=new pn;const L=[P,H],C=new hT;let B=null,_t=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(w){let W=O[w];return W===void 0&&(W=new Xd,O[w]=W),W.getTargetRaySpace()},this.getControllerGrip=function(w){let W=O[w];return W===void 0&&(W=new Xd,O[w]=W),W.getGripSpace()},this.getHand=function(w){let W=O[w];return W===void 0&&(W=new Xd,O[w]=W),W.getHandSpace()};function ft(w){const W=U.indexOf(w.inputSource);if(W===-1)return;const vt=O[W];vt!==void 0&&(vt.update(w.inputSource,w.frame,m||h),vt.dispatchEvent({type:w.type,data:w.inputSource}))}function Et(){l.removeEventListener("select",ft),l.removeEventListener("selectstart",ft),l.removeEventListener("selectend",ft),l.removeEventListener("squeeze",ft),l.removeEventListener("squeezestart",ft),l.removeEventListener("squeezeend",ft),l.removeEventListener("end",Et),l.removeEventListener("inputsourceschange",ut);for(let w=0;w<O.length;w++){const W=U[w];W!==null&&(U[w]=null,O[w].disconnect(W))}B=null,_t=null,R.reset(),e.setRenderTarget(x),S=null,y=null,g=null,l=null,I=null,pe.stop(),r.isPresenting=!1,e.setPixelRatio(V),e.setSize($.width,$.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(w){c=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(w){d=w,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||h},this.setReferenceSpace=function(w){m=w},this.getBaseLayer=function(){return y!==null?y:S},this.getBinding=function(){return g},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(w){if(l=w,l!==null){if(x=e.getRenderTarget(),l.addEventListener("select",ft),l.addEventListener("selectstart",ft),l.addEventListener("selectend",ft),l.addEventListener("squeeze",ft),l.addEventListener("squeezestart",ft),l.addEventListener("squeezeend",ft),l.addEventListener("end",Et),l.addEventListener("inputsourceschange",ut),M.xrCompatible!==!0&&await i.makeXRCompatible(),V=e.getPixelRatio(),e.getSize($),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let vt=null,dt=null,Nt=null;M.depth&&(Nt=M.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,vt=M.stencil?Ll:Nl,dt=M.stencil?Ul:os);const Zt={colorFormat:i.RGBA8,depthFormat:Nt,scaleFactor:c};g=new XRWebGLBinding(l,i),y=g.createProjectionLayer(Zt),l.updateRenderState({layers:[y]}),e.setPixelRatio(1),e.setSize(y.textureWidth,y.textureHeight,!1),I=new ls(y.textureWidth,y.textureHeight,{format:Xi,type:Ba,depthTexture:new ax(y.textureWidth,y.textureHeight,dt,void 0,void 0,void 0,void 0,void 0,void 0,vt),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1})}else{const vt={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:c};S=new XRWebGLLayer(l,i,vt),l.updateRenderState({baseLayer:S}),e.setPixelRatio(1),e.setSize(S.framebufferWidth,S.framebufferHeight,!1),I=new ls(S.framebufferWidth,S.framebufferHeight,{format:Xi,type:Ba,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:S.ignoreDepthValues===!1,resolveStencilBuffer:S.ignoreDepthValues===!1})}I.isXRRenderTarget=!0,this.setFoveation(p),m=null,h=await l.requestReferenceSpace(d),pe.setContext(l),pe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return R.getDepthTexture()};function ut(w){for(let W=0;W<w.removed.length;W++){const vt=w.removed[W],dt=U.indexOf(vt);dt>=0&&(U[dt]=null,O[dt].disconnect(vt))}for(let W=0;W<w.added.length;W++){const vt=w.added[W];let dt=U.indexOf(vt);if(dt===-1){for(let Zt=0;Zt<O.length;Zt++)if(Zt>=U.length){U.push(vt),dt=Zt;break}else if(U[Zt]===null){U[Zt]=vt,dt=Zt;break}if(dt===-1)break}const Nt=O[dt];Nt&&Nt.connect(vt)}}const G=new tt,st=new tt;function q(w,W,vt){G.setFromMatrixPosition(W.matrixWorld),st.setFromMatrixPosition(vt.matrixWorld);const dt=G.distanceTo(st),Nt=W.projectionMatrix.elements,Zt=vt.projectionMatrix.elements,Ot=Nt[14]/(Nt[10]-1),wt=Nt[14]/(Nt[10]+1),Gt=(Nt[9]+1)/Nt[5],oe=(Nt[9]-1)/Nt[5],N=(Nt[8]-1)/Nt[0],At=(Zt[8]+1)/Zt[0],J=Ot*N,ct=Ot*At,et=dt/(-N+At),Ct=et*-N;if(W.matrixWorld.decompose(w.position,w.quaternion,w.scale),w.translateX(Ct),w.translateZ(et),w.matrixWorld.compose(w.position,w.quaternion,w.scale),w.matrixWorldInverse.copy(w.matrixWorld).invert(),Nt[10]===-1)w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse);else{const pt=Ot+et,D=wt+et,E=J-Ct,Z=ct+(dt-Ct),it=Gt*wt/D*pt,gt=oe*wt/D*pt;w.projectionMatrix.makePerspective(E,Z,it,gt,pt,D),w.projectionMatrixInverse.copy(w.projectionMatrix).invert()}}function Mt(w,W){W===null?w.matrixWorld.copy(w.matrix):w.matrixWorld.multiplyMatrices(W.matrixWorld,w.matrix),w.matrixWorldInverse.copy(w.matrixWorld).invert()}this.updateCamera=function(w){if(l===null)return;let W=w.near,vt=w.far;R.texture!==null&&(R.depthNear>0&&(W=R.depthNear),R.depthFar>0&&(vt=R.depthFar)),C.near=H.near=P.near=W,C.far=H.far=P.far=vt,(B!==C.near||_t!==C.far)&&(l.updateRenderState({depthNear:C.near,depthFar:C.far}),B=C.near,_t=C.far),P.layers.mask=w.layers.mask|2,H.layers.mask=w.layers.mask|4,C.layers.mask=P.layers.mask|H.layers.mask;const dt=w.parent,Nt=C.cameras;Mt(C,dt);for(let Zt=0;Zt<Nt.length;Zt++)Mt(Nt[Zt],dt);Nt.length===2?q(C,P,H):C.projectionMatrix.copy(P.projectionMatrix),bt(w,C,dt)};function bt(w,W,vt){vt===null?w.matrix.copy(W.matrixWorld):(w.matrix.copy(vt.matrixWorld),w.matrix.invert(),w.matrix.multiply(W.matrixWorld)),w.matrix.decompose(w.position,w.quaternion,w.scale),w.updateMatrixWorld(!0),w.projectionMatrix.copy(W.projectionMatrix),w.projectionMatrixInverse.copy(W.projectionMatrixInverse),w.isPerspectiveCamera&&(w.fov=Vp*2*Math.atan(1/w.projectionMatrix.elements[5]),w.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(y===null&&S===null))return p},this.setFoveation=function(w){p=w,y!==null&&(y.fixedFoveation=w),S!==null&&S.fixedFoveation!==void 0&&(S.fixedFoveation=w)},this.hasDepthSensing=function(){return R.texture!==null},this.getDepthSensingMesh=function(){return R.getMesh(C)};let Ht=null;function te(w,W){if(v=W.getViewerPose(m||h),T=W,v!==null){const vt=v.views;S!==null&&(e.setRenderTargetFramebuffer(I,S.framebuffer),e.setRenderTarget(I));let dt=!1;vt.length!==C.cameras.length&&(C.cameras.length=0,dt=!0);for(let Ot=0;Ot<vt.length;Ot++){const wt=vt[Ot];let Gt=null;if(S!==null)Gt=S.getViewport(wt);else{const N=g.getViewSubImage(y,wt);Gt=N.viewport,Ot===0&&(e.setRenderTargetTextures(I,N.colorTexture,N.depthStencilTexture),e.setRenderTarget(I))}let oe=L[Ot];oe===void 0&&(oe=new Ui,oe.layers.enable(Ot),oe.viewport=new pn,L[Ot]=oe),oe.matrix.fromArray(wt.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(wt.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),Ot===0&&(C.matrix.copy(oe.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),dt===!0&&C.cameras.push(oe)}const Nt=l.enabledFeatures;if(Nt&&Nt.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&g){const Ot=g.getDepthInformation(vt[0]);Ot&&Ot.isValid&&Ot.texture&&R.init(e,Ot,l.renderState)}}for(let vt=0;vt<O.length;vt++){const dt=U[vt],Nt=O[vt];dt!==null&&Nt!==void 0&&Nt.update(dt,W,m||h)}Ht&&Ht(w,W),W.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:W}),T=null}const pe=new vx;pe.setAnimationLoop(te),this.setAnimationLoop=function(w){Ht=w},this.dispose=function(){}}}const $r=new la,WC=new nn;function ZC(o,e){function i(M,x){M.matrixAutoUpdate===!0&&M.updateMatrix(),x.value.copy(M.matrix)}function r(M,x){x.color.getRGB(M.fogColor.value,ex(o)),x.isFog?(M.fogNear.value=x.near,M.fogFar.value=x.far):x.isFogExp2&&(M.fogDensity.value=x.density)}function l(M,x,I,O,U){x.isMeshBasicMaterial||x.isMeshLambertMaterial?c(M,x):x.isMeshToonMaterial?(c(M,x),g(M,x)):x.isMeshPhongMaterial?(c(M,x),v(M,x)):x.isMeshStandardMaterial?(c(M,x),y(M,x),x.isMeshPhysicalMaterial&&S(M,x,U)):x.isMeshMatcapMaterial?(c(M,x),T(M,x)):x.isMeshDepthMaterial?c(M,x):x.isMeshDistanceMaterial?(c(M,x),R(M,x)):x.isMeshNormalMaterial?c(M,x):x.isLineBasicMaterial?(h(M,x),x.isLineDashedMaterial&&d(M,x)):x.isPointsMaterial?p(M,x,I,O):x.isSpriteMaterial?m(M,x):x.isShadowMaterial?(M.color.value.copy(x.color),M.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function c(M,x){M.opacity.value=x.opacity,x.color&&M.diffuse.value.copy(x.color),x.emissive&&M.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.bumpMap&&(M.bumpMap.value=x.bumpMap,i(x.bumpMap,M.bumpMapTransform),M.bumpScale.value=x.bumpScale,x.side===li&&(M.bumpScale.value*=-1)),x.normalMap&&(M.normalMap.value=x.normalMap,i(x.normalMap,M.normalMapTransform),M.normalScale.value.copy(x.normalScale),x.side===li&&M.normalScale.value.negate()),x.displacementMap&&(M.displacementMap.value=x.displacementMap,i(x.displacementMap,M.displacementMapTransform),M.displacementScale.value=x.displacementScale,M.displacementBias.value=x.displacementBias),x.emissiveMap&&(M.emissiveMap.value=x.emissiveMap,i(x.emissiveMap,M.emissiveMapTransform)),x.specularMap&&(M.specularMap.value=x.specularMap,i(x.specularMap,M.specularMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest);const I=e.get(x),O=I.envMap,U=I.envMapRotation;O&&(M.envMap.value=O,$r.copy(U),$r.x*=-1,$r.y*=-1,$r.z*=-1,O.isCubeTexture&&O.isRenderTargetTexture===!1&&($r.y*=-1,$r.z*=-1),M.envMapRotation.value.setFromMatrix4(WC.makeRotationFromEuler($r)),M.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=x.reflectivity,M.ior.value=x.ior,M.refractionRatio.value=x.refractionRatio),x.lightMap&&(M.lightMap.value=x.lightMap,M.lightMapIntensity.value=x.lightMapIntensity,i(x.lightMap,M.lightMapTransform)),x.aoMap&&(M.aoMap.value=x.aoMap,M.aoMapIntensity.value=x.aoMapIntensity,i(x.aoMap,M.aoMapTransform))}function h(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform))}function d(M,x){M.dashSize.value=x.dashSize,M.totalSize.value=x.dashSize+x.gapSize,M.scale.value=x.scale}function p(M,x,I,O){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.size.value=x.size*I,M.scale.value=O*.5,x.map&&(M.map.value=x.map,i(x.map,M.uvTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function m(M,x){M.diffuse.value.copy(x.color),M.opacity.value=x.opacity,M.rotation.value=x.rotation,x.map&&(M.map.value=x.map,i(x.map,M.mapTransform)),x.alphaMap&&(M.alphaMap.value=x.alphaMap,i(x.alphaMap,M.alphaMapTransform)),x.alphaTest>0&&(M.alphaTest.value=x.alphaTest)}function v(M,x){M.specular.value.copy(x.specular),M.shininess.value=Math.max(x.shininess,1e-4)}function g(M,x){x.gradientMap&&(M.gradientMap.value=x.gradientMap)}function y(M,x){M.metalness.value=x.metalness,x.metalnessMap&&(M.metalnessMap.value=x.metalnessMap,i(x.metalnessMap,M.metalnessMapTransform)),M.roughness.value=x.roughness,x.roughnessMap&&(M.roughnessMap.value=x.roughnessMap,i(x.roughnessMap,M.roughnessMapTransform)),x.envMap&&(M.envMapIntensity.value=x.envMapIntensity)}function S(M,x,I){M.ior.value=x.ior,x.sheen>0&&(M.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),M.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(M.sheenColorMap.value=x.sheenColorMap,i(x.sheenColorMap,M.sheenColorMapTransform)),x.sheenRoughnessMap&&(M.sheenRoughnessMap.value=x.sheenRoughnessMap,i(x.sheenRoughnessMap,M.sheenRoughnessMapTransform))),x.clearcoat>0&&(M.clearcoat.value=x.clearcoat,M.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(M.clearcoatMap.value=x.clearcoatMap,i(x.clearcoatMap,M.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,i(x.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(M.clearcoatNormalMap.value=x.clearcoatNormalMap,i(x.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===li&&M.clearcoatNormalScale.value.negate())),x.dispersion>0&&(M.dispersion.value=x.dispersion),x.iridescence>0&&(M.iridescence.value=x.iridescence,M.iridescenceIOR.value=x.iridescenceIOR,M.iridescenceThicknessMinimum.value=x.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=x.iridescenceThicknessRange[1],x.iridescenceMap&&(M.iridescenceMap.value=x.iridescenceMap,i(x.iridescenceMap,M.iridescenceMapTransform)),x.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=x.iridescenceThicknessMap,i(x.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),x.transmission>0&&(M.transmission.value=x.transmission,M.transmissionSamplerMap.value=I.texture,M.transmissionSamplerSize.value.set(I.width,I.height),x.transmissionMap&&(M.transmissionMap.value=x.transmissionMap,i(x.transmissionMap,M.transmissionMapTransform)),M.thickness.value=x.thickness,x.thicknessMap&&(M.thicknessMap.value=x.thicknessMap,i(x.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=x.attenuationDistance,M.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(M.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(M.anisotropyMap.value=x.anisotropyMap,i(x.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=x.specularIntensity,M.specularColor.value.copy(x.specularColor),x.specularColorMap&&(M.specularColorMap.value=x.specularColorMap,i(x.specularColorMap,M.specularColorMapTransform)),x.specularIntensityMap&&(M.specularIntensityMap.value=x.specularIntensityMap,i(x.specularIntensityMap,M.specularIntensityMapTransform))}function T(M,x){x.matcap&&(M.matcap.value=x.matcap)}function R(M,x){const I=e.get(x).light;M.referencePosition.value.setFromMatrixPosition(I.matrixWorld),M.nearDistance.value=I.shadow.camera.near,M.farDistance.value=I.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:l}}function jC(o,e,i,r){let l={},c={},h=[];const d=o.getParameter(o.MAX_UNIFORM_BUFFER_BINDINGS);function p(I,O){const U=O.program;r.uniformBlockBinding(I,U)}function m(I,O){let U=l[I.id];U===void 0&&(T(I),U=v(I),l[I.id]=U,I.addEventListener("dispose",M));const $=O.program;r.updateUBOMapping(I,$);const V=e.render.frame;c[I.id]!==V&&(y(I),c[I.id]=V)}function v(I){const O=g();I.__bindingPointIndex=O;const U=o.createBuffer(),$=I.__size,V=I.usage;return o.bindBuffer(o.UNIFORM_BUFFER,U),o.bufferData(o.UNIFORM_BUFFER,$,V),o.bindBuffer(o.UNIFORM_BUFFER,null),o.bindBufferBase(o.UNIFORM_BUFFER,O,U),U}function g(){for(let I=0;I<d;I++)if(h.indexOf(I)===-1)return h.push(I),I;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function y(I){const O=l[I.id],U=I.uniforms,$=I.__cache;o.bindBuffer(o.UNIFORM_BUFFER,O);for(let V=0,P=U.length;V<P;V++){const H=Array.isArray(U[V])?U[V]:[U[V]];for(let L=0,C=H.length;L<C;L++){const B=H[L];if(S(B,V,L,$)===!0){const _t=B.__offset,ft=Array.isArray(B.value)?B.value:[B.value];let Et=0;for(let ut=0;ut<ft.length;ut++){const G=ft[ut],st=R(G);typeof G=="number"||typeof G=="boolean"?(B.__data[0]=G,o.bufferSubData(o.UNIFORM_BUFFER,_t+Et,B.__data)):G.isMatrix3?(B.__data[0]=G.elements[0],B.__data[1]=G.elements[1],B.__data[2]=G.elements[2],B.__data[3]=0,B.__data[4]=G.elements[3],B.__data[5]=G.elements[4],B.__data[6]=G.elements[5],B.__data[7]=0,B.__data[8]=G.elements[6],B.__data[9]=G.elements[7],B.__data[10]=G.elements[8],B.__data[11]=0):(G.toArray(B.__data,Et),Et+=st.storage/Float32Array.BYTES_PER_ELEMENT)}o.bufferSubData(o.UNIFORM_BUFFER,_t,B.__data)}}}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(I,O,U,$){const V=I.value,P=O+"_"+U;if($[P]===void 0)return typeof V=="number"||typeof V=="boolean"?$[P]=V:$[P]=V.clone(),!0;{const H=$[P];if(typeof V=="number"||typeof V=="boolean"){if(H!==V)return $[P]=V,!0}else if(H.equals(V)===!1)return H.copy(V),!0}return!1}function T(I){const O=I.uniforms;let U=0;const $=16;for(let P=0,H=O.length;P<H;P++){const L=Array.isArray(O[P])?O[P]:[O[P]];for(let C=0,B=L.length;C<B;C++){const _t=L[C],ft=Array.isArray(_t.value)?_t.value:[_t.value];for(let Et=0,ut=ft.length;Et<ut;Et++){const G=ft[Et],st=R(G),q=U%$,Mt=q%st.boundary,bt=q+Mt;U+=Mt,bt!==0&&$-bt<st.storage&&(U+=$-bt),_t.__data=new Float32Array(st.storage/Float32Array.BYTES_PER_ELEMENT),_t.__offset=U,U+=st.storage}}}const V=U%$;return V>0&&(U+=$-V),I.__size=U,I.__cache={},this}function R(I){const O={boundary:0,storage:0};return typeof I=="number"||typeof I=="boolean"?(O.boundary=4,O.storage=4):I.isVector2?(O.boundary=8,O.storage=8):I.isVector3||I.isColor?(O.boundary=16,O.storage=12):I.isVector4?(O.boundary=16,O.storage=16):I.isMatrix3?(O.boundary=48,O.storage=48):I.isMatrix4?(O.boundary=64,O.storage=64):I.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",I),O}function M(I){const O=I.target;O.removeEventListener("dispose",M);const U=h.indexOf(O.__bindingPointIndex);h.splice(U,1),o.deleteBuffer(l[O.id]),delete l[O.id],delete c[O.id]}function x(){for(const I in l)o.deleteBuffer(l[I]);h=[],l={},c={}}return{bind:p,update:m,dispose:x}}class KC{constructor(e={}){const{canvas:i=QE(),context:r=null,depth:l=!0,stencil:c=!1,alpha:h=!1,antialias:d=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:m=!1,powerPreference:v="default",failIfMajorPerformanceCaveat:g=!1,reverseDepthBuffer:y=!1}=e;this.isWebGLRenderer=!0;let S;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");S=r.getContextAttributes().alpha}else S=h;const T=new Uint32Array(4),R=new Int32Array(4);let M=null,x=null;const I=[],O=[];this.domElement=i,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const U=this;let $=!1;this._outputColorSpace=oi;let V=0,P=0,H=null,L=-1,C=null;const B=new pn,_t=new pn;let ft=null;const Et=new Le(0);let ut=0,G=i.width,st=i.height,q=1,Mt=null,bt=null;const Ht=new pn(0,0,G,st),te=new pn(0,0,G,st);let pe=!1;const w=new rm;let W=!1,vt=!1;const dt=new nn,Nt=new nn,Zt=new tt,Ot=new pn,wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Gt=!1;function oe(){return H===null?q:1}let N=r;function At(A,k){return i.getContext(A,k)}try{const A={alpha:!0,depth:l,stencil:c,antialias:d,premultipliedAlpha:p,preserveDrawingBuffer:m,powerPreference:v,failIfMajorPerformanceCaveat:g};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${jp}`),i.addEventListener("webglcontextlost",Tt,!1),i.addEventListener("webglcontextrestored",It,!1),i.addEventListener("webglcontextcreationerror",Ft,!1),N===null){const k="webgl2";if(N=At(k,A),N===null)throw At(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let J,ct,et,Ct,pt,D,E,Z,it,gt,ht,Yt,Lt,Pt,se,yt,Wt,ae,re,kt,ve,ue,Pe,X;function Vt(){J=new sR(N),J.init(),ue=new VC(N,J),ct=new $A(N,J,e,ue),et=new HC(N,J),ct.reverseDepthBuffer&&y&&et.buffers.depth.setReversed(!0),Ct=new uR(N),pt=new RC,D=new GC(N,J,et,pt,ct,ue,Ct),E=new eR(U),Z=new rR(U),it=new mT(N),Pe=new QA(N,it),gt=new oR(N,it,Ct,Pe),ht=new fR(N,gt,it,Ct),re=new cR(N,ct,D),yt=new tR(pt),Yt=new AC(U,E,Z,J,ct,Pe,yt),Lt=new ZC(U,pt),Pt=new wC,se=new zC(J),ae=new KA(U,E,Z,et,ht,S,p),Wt=new BC(U,ht,ct),X=new jC(N,Ct,ct,et),kt=new JA(N,J,Ct),ve=new lR(N,J,Ct),Ct.programs=Yt.programs,U.capabilities=ct,U.extensions=J,U.properties=pt,U.renderLists=Pt,U.shadowMap=Wt,U.state=et,U.info=Ct}Vt();const mt=new YC(U,N);this.xr=mt,this.getContext=function(){return N},this.getContextAttributes=function(){return N.getContextAttributes()},this.forceContextLoss=function(){const A=J.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=J.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(A){A!==void 0&&(q=A,this.setSize(G,st,!1))},this.getSize=function(A){return A.set(G,st)},this.setSize=function(A,k,rt=!0){if(mt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=A,st=k,i.width=Math.floor(A*q),i.height=Math.floor(k*q),rt===!0&&(i.style.width=A+"px",i.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(G*q,st*q).floor()},this.setDrawingBufferSize=function(A,k,rt){G=A,st=k,q=rt,i.width=Math.floor(A*rt),i.height=Math.floor(k*rt),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(B)},this.getViewport=function(A){return A.copy(Ht)},this.setViewport=function(A,k,rt,ot){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,k,rt,ot),et.viewport(B.copy(Ht).multiplyScalar(q).round())},this.getScissor=function(A){return A.copy(te)},this.setScissor=function(A,k,rt,ot){A.isVector4?te.set(A.x,A.y,A.z,A.w):te.set(A,k,rt,ot),et.scissor(_t.copy(te).multiplyScalar(q).round())},this.getScissorTest=function(){return pe},this.setScissorTest=function(A){et.setScissorTest(pe=A)},this.setOpaqueSort=function(A){Mt=A},this.setTransparentSort=function(A){bt=A},this.getClearColor=function(A){return A.copy(ae.getClearColor())},this.setClearColor=function(){ae.setClearColor(...arguments)},this.getClearAlpha=function(){return ae.getClearAlpha()},this.setClearAlpha=function(){ae.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,rt=!0){let ot=0;if(A){let K=!1;if(H!==null){const Rt=H.texture.format;K=Rt===em||Rt===tm||Rt===$p}if(K){const Rt=H.texture.type,Dt=Rt===Ba||Rt===os||Rt===Dl||Rt===Ul||Rt===Qp||Rt===Jp,Ut=ae.getClearColor(),zt=ae.getClearAlpha(),$t=Ut.r,Qt=Ut.g,ne=Ut.b;Dt?(T[0]=$t,T[1]=Qt,T[2]=ne,T[3]=zt,N.clearBufferuiv(N.COLOR,0,T)):(R[0]=$t,R[1]=Qt,R[2]=ne,R[3]=zt,N.clearBufferiv(N.COLOR,0,R))}else ot|=N.COLOR_BUFFER_BIT}k&&(ot|=N.DEPTH_BUFFER_BIT),rt&&(ot|=N.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),N.clear(ot)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){i.removeEventListener("webglcontextlost",Tt,!1),i.removeEventListener("webglcontextrestored",It,!1),i.removeEventListener("webglcontextcreationerror",Ft,!1),ae.dispose(),Pt.dispose(),se.dispose(),pt.dispose(),E.dispose(),Z.dispose(),ht.dispose(),Pe.dispose(),X.dispose(),Yt.dispose(),mt.dispose(),mt.removeEventListener("sessionstart",Tn),mt.removeEventListener("sessionend",Ar),yi.stop()};function Tt(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),$=!0}function It(){console.log("THREE.WebGLRenderer: Context Restored."),$=!1;const A=Ct.autoReset,k=Wt.enabled,rt=Wt.autoUpdate,ot=Wt.needsUpdate,K=Wt.type;Vt(),Ct.autoReset=A,Wt.enabled=k,Wt.autoUpdate=rt,Wt.needsUpdate=ot,Wt.type=K}function Ft(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ce(A){const k=A.target;k.removeEventListener("dispose",ce),Ge(k)}function Ge(A){an(A),pt.remove(A)}function an(A){const k=pt.get(A).programs;k!==void 0&&(k.forEach(function(rt){Yt.releaseProgram(rt)}),A.isShaderMaterial&&Yt.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,rt,ot,K,Rt){k===null&&(k=wt);const Dt=K.isMesh&&K.matrixWorld.determinant()<0,Ut=fa(A,k,rt,ot,K);et.setMaterial(ot,Dt);let zt=rt.index,$t=1;if(ot.wireframe===!0){if(zt=gt.getWireframeAttribute(rt),zt===void 0)return;$t=2}const Qt=rt.drawRange,ne=rt.attributes.position;let Se=Qt.start*$t,De=(Qt.start+Qt.count)*$t;Rt!==null&&(Se=Math.max(Se,Rt.start*$t),De=Math.min(De,(Rt.start+Rt.count)*$t)),zt!==null?(Se=Math.max(Se,0),De=Math.min(De,zt.count)):ne!=null&&(Se=Math.max(Se,0),De=Math.min(De,ne.count));const Ye=De-Se;if(Ye<0||Ye===1/0)return;Pe.setup(K,ot,Ut,rt,zt);let Ve,_e=kt;if(zt!==null&&(Ve=it.get(zt),_e=ve,_e.setIndex(Ve)),K.isMesh)ot.wireframe===!0?(et.setLineWidth(ot.wireframeLinewidth*oe()),_e.setMode(N.LINES)):_e.setMode(N.TRIANGLES);else if(K.isLine){let Jt=ot.linewidth;Jt===void 0&&(Jt=1),et.setLineWidth(Jt*oe()),K.isLineSegments?_e.setMode(N.LINES):K.isLineLoop?_e.setMode(N.LINE_LOOP):_e.setMode(N.LINE_STRIP)}else K.isPoints?_e.setMode(N.POINTS):K.isSprite&&_e.setMode(N.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)Ic("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),_e.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))_e.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Jt=K._multiDrawStarts,Ke=K._multiDrawCounts,Me=K._multiDrawCount,mn=zt?it.get(zt).bytesPerElement:1,We=pt.get(ot).currentProgram.getUniforms();for(let rn=0;rn<Me;rn++)We.setValue(N,"_gl_DrawID",rn),_e.render(Jt[rn]/mn,Ke[rn])}else if(K.isInstancedMesh)_e.renderInstances(Se,Ye,K.count);else if(rt.isInstancedBufferGeometry){const Jt=rt._maxInstanceCount!==void 0?rt._maxInstanceCount:1/0,Ke=Math.min(rt.instanceCount,Jt);_e.renderInstances(Se,Ye,Ke)}else _e.render(Se,Ye)};function he(A,k,rt){A.transparent===!0&&A.side===Na&&A.forceSinglePass===!1?(A.side=li,A.needsUpdate=!0,Hn(A,k,rt),A.side=Er,A.needsUpdate=!0,Hn(A,k,rt),A.side=Na):Hn(A,k,rt)}this.compile=function(A,k,rt=null){rt===null&&(rt=A),x=se.get(rt),x.init(k),O.push(x),rt.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),A!==rt&&A.traverseVisible(function(K){K.isLight&&K.layers.test(k.layers)&&(x.pushLight(K),K.castShadow&&x.pushShadow(K))}),x.setupLights();const ot=new Set;return A.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Rt=K.material;if(Rt)if(Array.isArray(Rt))for(let Dt=0;Dt<Rt.length;Dt++){const Ut=Rt[Dt];he(Ut,rt,K),ot.add(Ut)}else he(Rt,rt,K),ot.add(Rt)}),x=O.pop(),ot},this.compileAsync=function(A,k,rt=null){const ot=this.compile(A,k,rt);return new Promise(K=>{function Rt(){if(ot.forEach(function(Dt){pt.get(Dt).currentProgram.isReady()&&ot.delete(Dt)}),ot.size===0){K(A);return}setTimeout(Rt,10)}J.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Be=null;function un(A){Be&&Be(A)}function Tn(){yi.stop()}function Ar(){yi.start()}const yi=new vx;yi.setAnimationLoop(un),typeof self<"u"&&yi.setContext(self),this.setAnimationLoop=function(A){Be=A,mt.setAnimationLoop(A),A===null?yi.stop():yi.start()},mt.addEventListener("sessionstart",Tn),mt.addEventListener("sessionend",Ar),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if($===!0)return;if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),mt.enabled===!0&&mt.isPresenting===!0&&(mt.cameraAutoUpdate===!0&&mt.updateCamera(k),k=mt.getCamera()),A.isScene===!0&&A.onBeforeRender(U,A,k,H),x=se.get(A,O.length),x.init(k),O.push(x),Nt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),w.setFromProjectionMatrix(Nt),vt=this.localClippingEnabled,W=yt.init(this.clippingPlanes,vt),M=Pt.get(A,I.length),M.init(),I.push(M),mt.enabled===!0&&mt.isPresenting===!0){const Rt=U.xr.getDepthSensingMesh();Rt!==null&&Fa(Rt,k,-1/0,U.sortObjects)}Fa(A,k,0,U.sortObjects),M.finish(),U.sortObjects===!0&&M.sort(Mt,bt),Gt=mt.enabled===!1||mt.isPresenting===!1||mt.hasDepthSensing()===!1,Gt&&ae.addToRenderList(M,A),this.info.render.frame++,W===!0&&yt.beginShadows();const rt=x.state.shadowsArray;Wt.render(rt,A,k),W===!0&&yt.endShadows(),this.info.autoReset===!0&&this.info.reset();const ot=M.opaque,K=M.transmissive;if(x.setupLights(),k.isArrayCamera){const Rt=k.cameras;if(K.length>0)for(let Dt=0,Ut=Rt.length;Dt<Ut;Dt++){const zt=Rt[Dt];Yi(ot,K,A,zt)}Gt&&ae.render(A);for(let Dt=0,Ut=Rt.length;Dt<Ut;Dt++){const zt=Rt[Dt];qi(M,A,zt,zt.viewport)}}else K.length>0&&Yi(ot,K,A,k),Gt&&ae.render(A),qi(M,A,k);H!==null&&P===0&&(D.updateMultisampleRenderTarget(H),D.updateRenderTargetMipmap(H)),A.isScene===!0&&A.onAfterRender(U,A,k),Pe.resetDefaultState(),L=-1,C=null,O.pop(),O.length>0?(x=O[O.length-1],W===!0&&yt.setGlobalState(U.clippingPlanes,x.state.camera)):x=null,I.pop(),I.length>0?M=I[I.length-1]:M=null};function Fa(A,k,rt,ot){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)rt=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)x.pushLight(A),A.castShadow&&x.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||w.intersectsSprite(A)){ot&&Ot.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Nt);const Dt=ht.update(A),Ut=A.material;Ut.visible&&M.push(A,Dt,Ut,rt,Ot.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||w.intersectsObject(A))){const Dt=ht.update(A),Ut=A.material;if(ot&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Ot.copy(A.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Ot.copy(Dt.boundingSphere.center)),Ot.applyMatrix4(A.matrixWorld).applyMatrix4(Nt)),Array.isArray(Ut)){const zt=Dt.groups;for(let $t=0,Qt=zt.length;$t<Qt;$t++){const ne=zt[$t],Se=Ut[ne.materialIndex];Se&&Se.visible&&M.push(A,Dt,Se,rt,Ot.z,ne)}}else Ut.visible&&M.push(A,Dt,Ut,rt,Ot.z,null)}}const Rt=A.children;for(let Dt=0,Ut=Rt.length;Dt<Ut;Dt++)Fa(Rt[Dt],k,rt,ot)}function qi(A,k,rt,ot){const K=A.opaque,Rt=A.transmissive,Dt=A.transparent;x.setupLightsView(rt),W===!0&&yt.setGlobalState(U.clippingPlanes,rt),ot&&et.viewport(B.copy(ot)),K.length>0&&Cn(K,k,rt),Rt.length>0&&Cn(Rt,k,rt),Dt.length>0&&Cn(Dt,k,rt),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Yi(A,k,rt,ot){if((rt.isScene===!0?rt.overrideMaterial:null)!==null)return;x.state.transmissionRenderTarget[ot.id]===void 0&&(x.state.transmissionRenderTarget[ot.id]=new ls(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Il:Ba,minFilter:rs,samples:4,stencilBuffer:c,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ze.workingColorSpace}));const Rt=x.state.transmissionRenderTarget[ot.id],Dt=ot.viewport||B;Rt.setSize(Dt.z*U.transmissionResolutionScale,Dt.w*U.transmissionResolutionScale);const Ut=U.getRenderTarget();U.setRenderTarget(Rt),U.getClearColor(Et),ut=U.getClearAlpha(),ut<1&&U.setClearColor(16777215,.5),U.clear(),Gt&&ae.render(rt);const zt=U.toneMapping;U.toneMapping=Mr;const $t=ot.viewport;if(ot.viewport!==void 0&&(ot.viewport=void 0),x.setupLightsView(ot),W===!0&&yt.setGlobalState(U.clippingPlanes,ot),Cn(A,rt,ot),D.updateMultisampleRenderTarget(Rt),D.updateRenderTargetMipmap(Rt),J.has("WEBGL_multisampled_render_to_texture")===!1){let Qt=!1;for(let ne=0,Se=k.length;ne<Se;ne++){const De=k[ne],Ye=De.object,Ve=De.geometry,_e=De.material,Jt=De.group;if(_e.side===Na&&Ye.layers.test(ot.layers)){const Ke=_e.side;_e.side=li,_e.needsUpdate=!0,ui(Ye,rt,ot,Ve,_e,Jt),_e.side=Ke,_e.needsUpdate=!0,Qt=!0}}Qt===!0&&(D.updateMultisampleRenderTarget(Rt),D.updateRenderTargetMipmap(Rt))}U.setRenderTarget(Ut),U.setClearColor(Et,ut),$t!==void 0&&(ot.viewport=$t),U.toneMapping=zt}function Cn(A,k,rt){const ot=k.isScene===!0?k.overrideMaterial:null;for(let K=0,Rt=A.length;K<Rt;K++){const Dt=A[K],Ut=Dt.object,zt=Dt.geometry,$t=Dt.group;let Qt=Dt.material;Qt.allowOverride===!0&&ot!==null&&(Qt=ot),Ut.layers.test(rt.layers)&&ui(Ut,k,rt,zt,Qt,$t)}}function ui(A,k,rt,ot,K,Rt){A.onBeforeRender(U,k,rt,ot,K,Rt),A.modelViewMatrix.multiplyMatrices(rt.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),K.onBeforeRender(U,k,rt,ot,A,Rt),K.transparent===!0&&K.side===Na&&K.forceSinglePass===!1?(K.side=li,K.needsUpdate=!0,U.renderBufferDirect(rt,k,ot,K,A,Rt),K.side=Er,K.needsUpdate=!0,U.renderBufferDirect(rt,k,ot,K,A,Rt),K.side=Na):U.renderBufferDirect(rt,k,ot,K,A,Rt),A.onAfterRender(U,k,rt,ot,K,Rt)}function Hn(A,k,rt){k.isScene!==!0&&(k=wt);const ot=pt.get(A),K=x.state.lights,Rt=x.state.shadowsArray,Dt=K.state.version,Ut=Yt.getParameters(A,K.state,Rt,k,rt),zt=Yt.getProgramCacheKey(Ut);let $t=ot.programs;ot.environment=A.isMeshStandardMaterial?k.environment:null,ot.fog=k.fog,ot.envMap=(A.isMeshStandardMaterial?Z:E).get(A.envMap||ot.environment),ot.envMapRotation=ot.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,$t===void 0&&(A.addEventListener("dispose",ce),$t=new Map,ot.programs=$t);let Qt=$t.get(zt);if(Qt!==void 0){if(ot.currentProgram===Qt&&ot.lightsStateVersion===Dt)return ca(A,Ut),Qt}else Ut.uniforms=Yt.getUniforms(A),A.onBeforeCompile(Ut,U),Qt=Yt.acquireProgram(Ut,zt),$t.set(zt,Qt),ot.uniforms=Ut.uniforms;const ne=ot.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(ne.clippingPlanes=yt.uniform),ca(A,Ut),ot.needsLights=Ga(A),ot.lightsStateVersion=Dt,ot.needsLights&&(ne.ambientLightColor.value=K.state.ambient,ne.lightProbe.value=K.state.probe,ne.directionalLights.value=K.state.directional,ne.directionalLightShadows.value=K.state.directionalShadow,ne.spotLights.value=K.state.spot,ne.spotLightShadows.value=K.state.spotShadow,ne.rectAreaLights.value=K.state.rectArea,ne.ltc_1.value=K.state.rectAreaLTC1,ne.ltc_2.value=K.state.rectAreaLTC2,ne.pointLights.value=K.state.point,ne.pointLightShadows.value=K.state.pointShadow,ne.hemisphereLights.value=K.state.hemi,ne.directionalShadowMap.value=K.state.directionalShadowMap,ne.directionalShadowMatrix.value=K.state.directionalShadowMatrix,ne.spotShadowMap.value=K.state.spotShadowMap,ne.spotLightMatrix.value=K.state.spotLightMatrix,ne.spotLightMap.value=K.state.spotLightMap,ne.pointShadowMap.value=K.state.pointShadowMap,ne.pointShadowMatrix.value=K.state.pointShadowMatrix),ot.currentProgram=Qt,ot.uniformsList=null,Qt}function Yn(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=Bc.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function ca(A,k){const rt=pt.get(A);rt.outputColorSpace=k.outputColorSpace,rt.batching=k.batching,rt.batchingColor=k.batchingColor,rt.instancing=k.instancing,rt.instancingColor=k.instancingColor,rt.instancingMorph=k.instancingMorph,rt.skinning=k.skinning,rt.morphTargets=k.morphTargets,rt.morphNormals=k.morphNormals,rt.morphColors=k.morphColors,rt.morphTargetsCount=k.morphTargetsCount,rt.numClippingPlanes=k.numClippingPlanes,rt.numIntersection=k.numClipIntersection,rt.vertexAlphas=k.vertexAlphas,rt.vertexTangents=k.vertexTangents,rt.toneMapping=k.toneMapping}function fa(A,k,rt,ot,K){k.isScene!==!0&&(k=wt),D.resetTextureUnits();const Rt=k.fog,Dt=ot.isMeshStandardMaterial?k.environment:null,Ut=H===null?U.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:yo,zt=(ot.isMeshStandardMaterial?Z:E).get(ot.envMap||Dt),$t=ot.vertexColors===!0&&!!rt.attributes.color&&rt.attributes.color.itemSize===4,Qt=!!rt.attributes.tangent&&(!!ot.normalMap||ot.anisotropy>0),ne=!!rt.morphAttributes.position,Se=!!rt.morphAttributes.normal,De=!!rt.morphAttributes.color;let Ye=Mr;ot.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ye=U.toneMapping);const Ve=rt.morphAttributes.position||rt.morphAttributes.normal||rt.morphAttributes.color,_e=Ve!==void 0?Ve.length:0,Jt=pt.get(ot),Ke=x.state.lights;if(W===!0&&(vt===!0||A!==C)){const vn=A===C&&ot.id===L;yt.setState(ot,A,vn)}let Me=!1;ot.version===Jt.__version?(Jt.needsLights&&Jt.lightsStateVersion!==Ke.state.version||Jt.outputColorSpace!==Ut||K.isBatchedMesh&&Jt.batching===!1||!K.isBatchedMesh&&Jt.batching===!0||K.isBatchedMesh&&Jt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Jt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Jt.instancing===!1||!K.isInstancedMesh&&Jt.instancing===!0||K.isSkinnedMesh&&Jt.skinning===!1||!K.isSkinnedMesh&&Jt.skinning===!0||K.isInstancedMesh&&Jt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Jt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Jt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Jt.instancingMorph===!1&&K.morphTexture!==null||Jt.envMap!==zt||ot.fog===!0&&Jt.fog!==Rt||Jt.numClippingPlanes!==void 0&&(Jt.numClippingPlanes!==yt.numPlanes||Jt.numIntersection!==yt.numIntersection)||Jt.vertexAlphas!==$t||Jt.vertexTangents!==Qt||Jt.morphTargets!==ne||Jt.morphNormals!==Se||Jt.morphColors!==De||Jt.toneMapping!==Ye||Jt.morphTargetsCount!==_e)&&(Me=!0):(Me=!0,Jt.__version=ot.version);let mn=Jt.currentProgram;Me===!0&&(mn=Hn(ot,k,K));let We=!1,rn=!1,Ni=!1;const Fe=mn.getUniforms(),sn=Jt.uniforms;if(et.useProgram(mn.program)&&(We=!0,rn=!0,Ni=!0),ot.id!==L&&(L=ot.id,rn=!0),We||C!==A){et.buffers.depth.getReversed()?(dt.copy(A.projectionMatrix),$E(dt),t1(dt),Fe.setValue(N,"projectionMatrix",dt)):Fe.setValue(N,"projectionMatrix",A.projectionMatrix),Fe.setValue(N,"viewMatrix",A.matrixWorldInverse);const _n=Fe.map.cameraPosition;_n!==void 0&&_n.setValue(N,Zt.setFromMatrixPosition(A.matrixWorld)),ct.logarithmicDepthBuffer&&Fe.setValue(N,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(ot.isMeshPhongMaterial||ot.isMeshToonMaterial||ot.isMeshLambertMaterial||ot.isMeshBasicMaterial||ot.isMeshStandardMaterial||ot.isShaderMaterial)&&Fe.setValue(N,"isOrthographic",A.isOrthographicCamera===!0),C!==A&&(C=A,rn=!0,Ni=!0)}if(K.isSkinnedMesh){Fe.setOptional(N,K,"bindMatrix"),Fe.setOptional(N,K,"bindMatrixInverse");const vn=K.skeleton;vn&&(vn.boneTexture===null&&vn.computeBoneTexture(),Fe.setValue(N,"boneTexture",vn.boneTexture,D))}K.isBatchedMesh&&(Fe.setOptional(N,K,"batchingTexture"),Fe.setValue(N,"batchingTexture",K._matricesTexture,D),Fe.setOptional(N,K,"batchingIdTexture"),Fe.setValue(N,"batchingIdTexture",K._indirectTexture,D),Fe.setOptional(N,K,"batchingColorTexture"),K._colorsTexture!==null&&Fe.setValue(N,"batchingColorTexture",K._colorsTexture,D));const cn=rt.morphAttributes;if((cn.position!==void 0||cn.normal!==void 0||cn.color!==void 0)&&re.update(K,rt,mn),(rn||Jt.receiveShadow!==K.receiveShadow)&&(Jt.receiveShadow=K.receiveShadow,Fe.setValue(N,"receiveShadow",K.receiveShadow)),ot.isMeshGouraudMaterial&&ot.envMap!==null&&(sn.envMap.value=zt,sn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),ot.isMeshStandardMaterial&&ot.envMap===null&&k.environment!==null&&(sn.envMapIntensity.value=k.environmentIntensity),rn&&(Fe.setValue(N,"toneMappingExposure",U.toneMappingExposure),Jt.needsLights&&Ha(sn,Ni),Rt&&ot.fog===!0&&Lt.refreshFogUniforms(sn,Rt),Lt.refreshMaterialUniforms(sn,ot,q,st,x.state.transmissionRenderTarget[A.id]),Bc.upload(N,Yn(Jt),sn,D)),ot.isShaderMaterial&&ot.uniformsNeedUpdate===!0&&(Bc.upload(N,Yn(Jt),sn,D),ot.uniformsNeedUpdate=!1),ot.isSpriteMaterial&&Fe.setValue(N,"center",K.center),Fe.setValue(N,"modelViewMatrix",K.modelViewMatrix),Fe.setValue(N,"normalMatrix",K.normalMatrix),Fe.setValue(N,"modelMatrix",K.matrixWorld),ot.isShaderMaterial||ot.isRawShaderMaterial){const vn=ot.uniformsGroups;for(let _n=0,fn=vn.length;_n<fn;_n++){const $n=vn[_n];X.update($n,mn),X.bind($n,mn)}}return mn}function Ha(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Ga(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return V},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return H},this.setRenderTargetTextures=function(A,k,rt){const ot=pt.get(A);ot.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,ot.__autoAllocateDepthBuffer===!1&&(ot.__useRenderToTexture=!1),pt.get(A.texture).__webglTexture=k,pt.get(A.depthTexture).__webglTexture=ot.__autoAllocateDepthBuffer?void 0:rt,ot.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){const rt=pt.get(A);rt.__webglFramebuffer=k,rt.__useDefaultFramebuffer=k===void 0};const ee=N.createFramebuffer();this.setRenderTarget=function(A,k=0,rt=0){H=A,V=k,P=rt;let ot=!0,K=null,Rt=!1,Dt=!1;if(A){const zt=pt.get(A);if(zt.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(N.FRAMEBUFFER,null),ot=!1;else if(zt.__webglFramebuffer===void 0)D.setupRenderTarget(A);else if(zt.__hasExternalTextures)D.rebindTextures(A,pt.get(A.texture).__webglTexture,pt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ne=A.depthTexture;if(zt.__boundDepthTexture!==ne){if(ne!==null&&pt.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");D.setupDepthRenderbuffer(A)}}const $t=A.texture;($t.isData3DTexture||$t.isDataArrayTexture||$t.isCompressedArrayTexture)&&(Dt=!0);const Qt=pt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Qt[k])?K=Qt[k][rt]:K=Qt[k],Rt=!0):A.samples>0&&D.useMultisampledRTT(A)===!1?K=pt.get(A).__webglMultisampledFramebuffer:Array.isArray(Qt)?K=Qt[rt]:K=Qt,B.copy(A.viewport),_t.copy(A.scissor),ft=A.scissorTest}else B.copy(Ht).multiplyScalar(q).floor(),_t.copy(te).multiplyScalar(q).floor(),ft=pe;if(rt!==0&&(K=ee),et.bindFramebuffer(N.FRAMEBUFFER,K)&&ot&&et.drawBuffers(A,K),et.viewport(B),et.scissor(_t),et.setScissorTest(ft),Rt){const zt=pt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_CUBE_MAP_POSITIVE_X+k,zt.__webglTexture,rt)}else if(Dt){const zt=pt.get(A.texture),$t=k;N.framebufferTextureLayer(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,zt.__webglTexture,rt,$t)}else if(A!==null&&rt!==0){const zt=pt.get(A.texture);N.framebufferTexture2D(N.FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,zt.__webglTexture,rt)}L=-1},this.readRenderTargetPixels=function(A,k,rt,ot,K,Rt,Dt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ut=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut){et.bindFramebuffer(N.FRAMEBUFFER,Ut);try{const zt=A.texture,$t=zt.format,Qt=zt.type;if(!ct.textureFormatReadable($t)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ct.textureTypeReadable(Qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-ot&&rt>=0&&rt<=A.height-K&&N.readPixels(k,rt,ot,K,ue.convert($t),ue.convert(Qt),Rt)}finally{const zt=H!==null?pt.get(H).__webglFramebuffer:null;et.bindFramebuffer(N.FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(A,k,rt,ot,K,Rt,Dt){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ut=pt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Dt!==void 0&&(Ut=Ut[Dt]),Ut)if(k>=0&&k<=A.width-ot&&rt>=0&&rt<=A.height-K){et.bindFramebuffer(N.FRAMEBUFFER,Ut);const zt=A.texture,$t=zt.format,Qt=zt.type;if(!ct.textureFormatReadable($t))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ct.textureTypeReadable(Qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ne=N.createBuffer();N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.bufferData(N.PIXEL_PACK_BUFFER,Rt.byteLength,N.STREAM_READ),N.readPixels(k,rt,ot,K,ue.convert($t),ue.convert(Qt),0);const Se=H!==null?pt.get(H).__webglFramebuffer:null;et.bindFramebuffer(N.FRAMEBUFFER,Se);const De=N.fenceSync(N.SYNC_GPU_COMMANDS_COMPLETE,0);return N.flush(),await JE(N,De,4),N.bindBuffer(N.PIXEL_PACK_BUFFER,ne),N.getBufferSubData(N.PIXEL_PACK_BUFFER,0,Rt),N.deleteBuffer(ne),N.deleteSync(De),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,rt=0){const ot=Math.pow(2,-rt),K=Math.floor(A.image.width*ot),Rt=Math.floor(A.image.height*ot),Dt=k!==null?k.x:0,Ut=k!==null?k.y:0;D.setTexture2D(A,0),N.copyTexSubImage2D(N.TEXTURE_2D,rt,0,0,Dt,Ut,K,Rt),et.unbindTexture()};const be=N.createFramebuffer(),Ae=N.createFramebuffer();this.copyTextureToTexture=function(A,k,rt=null,ot=null,K=0,Rt=null){Rt===null&&(K!==0?(Ic("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Rt=K,K=0):Rt=0);let Dt,Ut,zt,$t,Qt,ne,Se,De,Ye;const Ve=A.isCompressedTexture?A.mipmaps[Rt]:A.image;if(rt!==null)Dt=rt.max.x-rt.min.x,Ut=rt.max.y-rt.min.y,zt=rt.isBox3?rt.max.z-rt.min.z:1,$t=rt.min.x,Qt=rt.min.y,ne=rt.isBox3?rt.min.z:0;else{const cn=Math.pow(2,-K);Dt=Math.floor(Ve.width*cn),Ut=Math.floor(Ve.height*cn),A.isDataArrayTexture?zt=Ve.depth:A.isData3DTexture?zt=Math.floor(Ve.depth*cn):zt=1,$t=0,Qt=0,ne=0}ot!==null?(Se=ot.x,De=ot.y,Ye=ot.z):(Se=0,De=0,Ye=0);const _e=ue.convert(k.format),Jt=ue.convert(k.type);let Ke;k.isData3DTexture?(D.setTexture3D(k,0),Ke=N.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(D.setTexture2DArray(k,0),Ke=N.TEXTURE_2D_ARRAY):(D.setTexture2D(k,0),Ke=N.TEXTURE_2D),N.pixelStorei(N.UNPACK_FLIP_Y_WEBGL,k.flipY),N.pixelStorei(N.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),N.pixelStorei(N.UNPACK_ALIGNMENT,k.unpackAlignment);const Me=N.getParameter(N.UNPACK_ROW_LENGTH),mn=N.getParameter(N.UNPACK_IMAGE_HEIGHT),We=N.getParameter(N.UNPACK_SKIP_PIXELS),rn=N.getParameter(N.UNPACK_SKIP_ROWS),Ni=N.getParameter(N.UNPACK_SKIP_IMAGES);N.pixelStorei(N.UNPACK_ROW_LENGTH,Ve.width),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,Ve.height),N.pixelStorei(N.UNPACK_SKIP_PIXELS,$t),N.pixelStorei(N.UNPACK_SKIP_ROWS,Qt),N.pixelStorei(N.UNPACK_SKIP_IMAGES,ne);const Fe=A.isDataArrayTexture||A.isData3DTexture,sn=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const cn=pt.get(A),vn=pt.get(k),_n=pt.get(cn.__renderTarget),fn=pt.get(vn.__renderTarget);et.bindFramebuffer(N.READ_FRAMEBUFFER,_n.__webglFramebuffer),et.bindFramebuffer(N.DRAW_FRAMEBUFFER,fn.__webglFramebuffer);for(let $n=0;$n<zt;$n++)Fe&&(N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pt.get(A).__webglTexture,K,ne+$n),N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,pt.get(k).__webglTexture,Rt,Ye+$n)),N.blitFramebuffer($t,Qt,Dt,Ut,Se,De,Dt,Ut,N.DEPTH_BUFFER_BIT,N.NEAREST);et.bindFramebuffer(N.READ_FRAMEBUFFER,null),et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else if(K!==0||A.isRenderTargetTexture||pt.has(A)){const cn=pt.get(A),vn=pt.get(k);et.bindFramebuffer(N.READ_FRAMEBUFFER,be),et.bindFramebuffer(N.DRAW_FRAMEBUFFER,Ae);for(let _n=0;_n<zt;_n++)Fe?N.framebufferTextureLayer(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,cn.__webglTexture,K,ne+_n):N.framebufferTexture2D(N.READ_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,cn.__webglTexture,K),sn?N.framebufferTextureLayer(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,vn.__webglTexture,Rt,Ye+_n):N.framebufferTexture2D(N.DRAW_FRAMEBUFFER,N.COLOR_ATTACHMENT0,N.TEXTURE_2D,vn.__webglTexture,Rt),K!==0?N.blitFramebuffer($t,Qt,Dt,Ut,Se,De,Dt,Ut,N.COLOR_BUFFER_BIT,N.NEAREST):sn?N.copyTexSubImage3D(Ke,Rt,Se,De,Ye+_n,$t,Qt,Dt,Ut):N.copyTexSubImage2D(Ke,Rt,Se,De,$t,Qt,Dt,Ut);et.bindFramebuffer(N.READ_FRAMEBUFFER,null),et.bindFramebuffer(N.DRAW_FRAMEBUFFER,null)}else sn?A.isDataTexture||A.isData3DTexture?N.texSubImage3D(Ke,Rt,Se,De,Ye,Dt,Ut,zt,_e,Jt,Ve.data):k.isCompressedArrayTexture?N.compressedTexSubImage3D(Ke,Rt,Se,De,Ye,Dt,Ut,zt,_e,Ve.data):N.texSubImage3D(Ke,Rt,Se,De,Ye,Dt,Ut,zt,_e,Jt,Ve):A.isDataTexture?N.texSubImage2D(N.TEXTURE_2D,Rt,Se,De,Dt,Ut,_e,Jt,Ve.data):A.isCompressedTexture?N.compressedTexSubImage2D(N.TEXTURE_2D,Rt,Se,De,Ve.width,Ve.height,_e,Ve.data):N.texSubImage2D(N.TEXTURE_2D,Rt,Se,De,Dt,Ut,_e,Jt,Ve);N.pixelStorei(N.UNPACK_ROW_LENGTH,Me),N.pixelStorei(N.UNPACK_IMAGE_HEIGHT,mn),N.pixelStorei(N.UNPACK_SKIP_PIXELS,We),N.pixelStorei(N.UNPACK_SKIP_ROWS,rn),N.pixelStorei(N.UNPACK_SKIP_IMAGES,Ni),Rt===0&&k.generateMipmaps&&N.generateMipmap(Ke),et.unbindTexture()},this.copyTextureToTexture3D=function(A,k,rt=null,ot=null,K=0){return Ic('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(A,k,rt,ot,K)},this.initRenderTarget=function(A){pt.get(A).__webglFramebuffer===void 0&&D.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?D.setTextureCube(A,0):A.isData3DTexture?D.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?D.setTexture2DArray(A,0):D.setTexture2D(A,0),et.unbindTexture()},this.resetState=function(){V=0,P=0,H=null,et.reset(),Pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Oa}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const i=this.getContext();i.drawingBufferColorSpace=ze._getDrawingBufferColorSpace(e),i.unpackColorSpace=ze._getUnpackColorSpace()}}const Tl=new tt;function Di(o,e,i,r,l,c){const h=2*Math.PI*l/4,d=Math.max(c-2*l,0),p=Math.PI/4;Tl.copy(e),Tl[r]=0,Tl.normalize();const m=.5*h/(h+d),v=1-Tl.angleTo(o)/p;return Math.sign(Tl[i])===1?v*m:d/(h+d)+m+m*(1-v)}class Ry extends To{constructor(e=1,i=1,r=1,l=2,c=.1){if(l=l*2+1,c=Math.min(e/2,i/2,r/2,c),super(1,1,1,l,l,l),l===1)return;const h=this.toNonIndexed();this.index=null,this.attributes.position=h.attributes.position,this.attributes.normal=h.attributes.normal,this.attributes.uv=h.attributes.uv;const d=new tt,p=new tt,m=new tt(e,i,r).divideScalar(2).subScalar(c),v=this.attributes.position.array,g=this.attributes.normal.array,y=this.attributes.uv.array,S=v.length/6,T=new tt,R=.5/l;for(let M=0,x=0;M<v.length;M+=3,x+=2)switch(d.fromArray(v,M),p.copy(d),p.x-=Math.sign(p.x)*R,p.y-=Math.sign(p.y)*R,p.z-=Math.sign(p.z)*R,p.normalize(),v[M+0]=m.x*Math.sign(d.x)+p.x*c,v[M+1]=m.y*Math.sign(d.y)+p.y*c,v[M+2]=m.z*Math.sign(d.z)+p.z*c,g[M+0]=p.x,g[M+1]=p.y,g[M+2]=p.z,Math.floor(M/S)){case 0:T.set(1,0,0),y[x+0]=Di(T,p,"z","y",c,r),y[x+1]=1-Di(T,p,"y","z",c,i);break;case 1:T.set(-1,0,0),y[x+0]=1-Di(T,p,"z","y",c,r),y[x+1]=1-Di(T,p,"y","z",c,i);break;case 2:T.set(0,1,0),y[x+0]=1-Di(T,p,"x","z",c,e),y[x+1]=Di(T,p,"z","x",c,r);break;case 3:T.set(0,-1,0),y[x+0]=1-Di(T,p,"x","z",c,e),y[x+1]=1-Di(T,p,"z","x",c,r);break;case 4:T.set(0,0,1),y[x+0]=1-Di(T,p,"x","y",c,e),y[x+1]=1-Di(T,p,"y","x",c,i);break;case 5:T.set(0,0,-1),y[x+0]=Di(T,p,"x","y",c,e),y[x+1]=1-Di(T,p,"y","x",c,i);break}}}/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const QC=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),JC=o=>o.replace(/^([A-Z])|[\s-_]+(\w)/g,(e,i,r)=>r?r.toUpperCase():i.toLowerCase()),Cy=o=>{const e=JC(o);return e.charAt(0).toUpperCase()+e.slice(1)},Mx=(...o)=>o.filter((e,i,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===i).join(" ").trim(),$C=o=>{for(const e in o)if(e.startsWith("aria-")||e==="role"||e==="title")return!0};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var t2={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const e2=fe.forwardRef(({color:o="currentColor",size:e=24,strokeWidth:i=2,absoluteStrokeWidth:r,className:l="",children:c,iconNode:h,...d},p)=>fe.createElement("svg",{ref:p,...t2,width:e,height:e,stroke:o,strokeWidth:r?Number(i)*24/Number(e):i,className:Mx("lucide",l),...!c&&!$C(d)&&{"aria-hidden":"true"},...d},[...h.map(([m,v])=>fe.createElement(m,v)),...Array.isArray(c)?c:[c]]));/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hl=(o,e)=>{const i=fe.forwardRef(({className:r,...l},c)=>fe.createElement(e2,{ref:c,iconNode:e,className:Mx(`lucide-${QC(Cy(o))}`,`lucide-${o}`,r),...l}));return i.displayName=Cy(o),i};/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const n2=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],i2=Hl("arrow-left",n2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const a2=[["path",{d:"M5 3v16h16",key:"1mqmf9"}],["path",{d:"m5 19 6-6",key:"jh6hbb"}],["path",{d:"m2 6 3-3 3 3",key:"tkyvxa"}],["path",{d:"m18 16 3 3-3 3",key:"1d4glt"}]],r2=Hl("move-3d",a2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const s2=[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]],o2=Hl("rotate-ccw",s2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const l2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]],u2=Hl("volume-2",l2);/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const c2=[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["line",{x1:"22",x2:"16",y1:"9",y2:"15",key:"1ewh16"}],["line",{x1:"16",x2:"22",y1:"9",y2:"15",key:"5ykzw1"}]],f2=Hl("volume-x",c2),h2={pitch:0,yaw:0,roll:0},d2=new tt(0,1,0),p2=new tt(1,0,0),m2=new tt(0,0,1);function np(o){const e=Math.PI*2;return((o+Math.PI)%e+e)%e-Math.PI}function Da(o){const e=Math.PI*2;return Math.round(o/e)*e}function Uc(o,e,i,r,l,c,h=16){const d=.5882352941176471;for(let p=0;p<=h;p++){const m=l+(c-l)*p/h,v=Math.cos(m),g=Math.sin(m),y=e+Math.sign(v)*Math.pow(Math.abs(v),d)*r,S=i+Math.sign(g)*Math.pow(Math.abs(g),d)*r;o.lineTo(y,S)}}function wy(o,e,i,r,l=0,c=!1){const h=Math.max(.01,o/2-l),d=Math.max(.01,i/2-l),p=c?r*1.45:r,m=Math.min(p,h,d),v=Math.max(.01,e-l*2),g=new ux;g.moveTo(-h+m,-d),g.lineTo(h-m,-d),c?(Uc(g,h-m,-d+m,m,-Math.PI/2,0),g.lineTo(h,d-m),Uc(g,h-m,d-m,m,0,Math.PI/2),g.lineTo(-h+m,d),Uc(g,-h+m,d-m,m,Math.PI/2,Math.PI),g.lineTo(-h,-d+m),Uc(g,-h+m,-d+m,m,Math.PI,Math.PI*1.5)):(g.absarc(h-m,-d+m,m,-Math.PI/2,0,!1),g.lineTo(h,d-m),g.absarc(h-m,d-m,m,0,Math.PI/2,!1),g.lineTo(-h+m,d),g.absarc(-h+m,d-m,m,Math.PI/2,Math.PI,!1),g.lineTo(-h,-d+m),g.absarc(-h+m,-d+m,m,Math.PI,Math.PI*1.5,!1));const y=new um(g,{depth:v,bevelEnabled:!0,bevelThickness:l,bevelSize:l,bevelSegments:l>0?4:1,curveSegments:24});return y.rotateX(-Math.PI/2),y.center(),y}const Dy={0:[1,1,1,1,1,1,0],1:[0,1,1,0,0,0,0],2:[1,1,0,1,1,0,1],3:[1,1,1,1,0,0,1],4:[0,1,1,0,0,1,1],5:[1,0,1,1,0,1,1],6:[1,0,1,1,1,1,1],7:[1,1,1,0,0,0,0],8:[1,1,1,1,1,1,1],9:[1,1,1,1,0,1,1],"-":[0,0,0,0,0,0,1],E:[1,0,0,1,1,1,1],r:[0,0,0,0,1,0,1],o:[0,0,1,1,1,0,1]," ":[0,0,0,0,0,0,0]};function g2(o,e,i,r,l,c,h){const d=Dy[e]||Dy[" "],p=Math.max(4,l*.16),m=p*.35,v=(T,R)=>{o.save(),o.beginPath(),o.moveTo(T[0][0],T[0][1]);for(let M=1;M<T.length;M++)o.lineTo(T[M][0],T[M][1]);o.closePath(),R?(o.fillStyle="#FFFFFF",o.shadowColor="rgba(225, 240, 255, 0.85)",o.shadowBlur=14):(o.fillStyle="rgba(255, 255, 255, 0.045)",o.shadowBlur=0),o.fill(),o.restore()},g=r+c/2,y=i+l,S=r+c;v([[i+m,r],[y-m,r],[y-m-p*.7,r+p],[i+m+p*.7,r+p]],d[0]),v([[y,r+m],[y,g-m],[y-p,g-m-p*.5],[y-p,r+m+p*.7]],d[1]),v([[y,g+m],[y,S-m],[y-p,S-m-p*.7],[y-p,g+m+p*.5]],d[2]),v([[i+m+p*.7,S-p],[y-m-p*.7,S-p],[y-m,S],[i+m,S]],d[3]),v([[i,g+m],[i+p,g+m+p*.5],[i+p,S-m-p*.7],[i,S-m]],d[4]),v([[i,r+m],[i+p,r+m+p*.7],[i+p,g-m-p*.5],[i,g-m]],d[5]),v([[i+m+p*.4,g],[i+m+p*.9,g-p*.5],[y-m-p*.9,g-p*.5],[y-m-p*.4,g],[y-m-p*.9,g+p*.5],[i+m+p*.9,g+p*.5]],d[6]),h&&(o.save(),o.fillStyle="#FFFFFF",o.shadowColor="rgba(225, 240, 255, 0.9)",o.shadowBlur=10,o.beginPath(),o.arc(y+p*.65,S-p*.45,p*.45,0,Math.PI*2),o.fill(),o.restore())}function Uy(o,e,i,r){const l=o.getContext("2d"),c=o.width,h=o.height,d=l.createLinearGradient(0,0,0,h);d.addColorStop(0,"#07080A"),d.addColorStop(1,"#111317"),l.fillStyle=d,l.fillRect(0,0,c,h);const p=l.createLinearGradient(0,0,c*.6,h);p.addColorStop(0,"rgba(255,255,255,0.08)"),p.addColorStop(.45,"rgba(255,255,255,0.015)"),p.addColorStop(.46,"rgba(255,255,255,0)"),l.fillStyle=p,l.fillRect(0,0,c,h),(r||i)&&(l.save(),l.font='600 32px "Plus Jakarta Sans", system-ui, sans-serif',l.fillStyle="rgba(203, 213, 225, 0.72)",l.textBaseline="top",l.fillText(r||"",44,34),i&&(l.fillStyle="rgba(248, 250, 252, 0.9)",l.textAlign="right",l.fillText(i,c-44,34)),l.restore());const m=[],v=String(e).slice(0,9);for(let x=0;x<v.length;x++){const I=v[x];I==="."?m.length>0?m[m.length-1].dot=!0:m.push({char:"0",dot:!0}):m.push({char:I,dot:!1})}const g=78,y=148,S=22,T=m.length*g+Math.max(0,m.length-1)*S;let R=c-52-T;const M=h-y-40;for(let x=0;x<m.length;x++)g2(l,m[x].char,R+x*(g+S),M,g,y,m[x].dot)}function v2(o,e="#F3F4F6",i=150){const r=document.createElement("canvas");r.width=256,r.height=256;const l=r.getContext("2d");l.clearRect(0,0,256,256);const c=Math.min(206,Math.round(i*1.32));l.font=`600 ${c}px "Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, sans-serif`,l.textAlign="center",l.textBaseline="middle",l.fillStyle=e,l.fillText(o,128,132);const h=new sm(r);return h.colorSpace=oi,h.anisotropy=4,h}function _2(){const o=document.createElement("canvas");o.width=512,o.height=512;const e=o.getContext("2d"),i=e.createRadialGradient(256,256,40,256,256,245);return i.addColorStop(0,"rgba(0, 0, 0, 0.34)"),i.addColorStop(.55,"rgba(0, 0, 0, 0.14)"),i.addColorStop(1,"rgba(0, 0, 0, 0)"),e.fillStyle=i,e.fillRect(0,0,512,512),new sm(o)}const y2=[{id:"sin",label:"sin",type:"action",gx:0,gy:0,cols:1,rows:1,fontSize:82},{id:"cos",label:"cos",type:"action",gx:1,gy:0,cols:1,rows:1,fontSize:82},{id:"tan",label:"tan",type:"action",gx:2,gy:0,cols:1,rows:1,fontSize:82},{id:"AC",label:"AC",type:"action",gx:3,gy:0,cols:1,rows:1,fontSize:92},{id:"⌫",label:"⌫",type:"action",gx:4,gy:0,cols:1,rows:1,fontSize:100},{id:"log",label:"log",type:"action",gx:0,gy:1,cols:1,rows:1,fontSize:82},{id:"ln",label:"ln",type:"action",gx:1,gy:1,cols:1,rows:1,fontSize:88},{id:"√",label:"√",type:"action",gx:2,gy:1,cols:1,rows:1,fontSize:115},{id:"x²",label:"x²",type:"action",gx:3,gy:1,cols:1,rows:1,fontSize:92},{id:"÷",label:"÷",type:"op",gx:4,gy:1,cols:1,rows:1,fontSize:135},{id:"π",label:"π",type:"action",gx:0,gy:2,cols:1,rows:1,fontSize:115},{id:"7",label:"7",type:"digit",gx:1,gy:2,cols:1,rows:1,fontSize:124},{id:"8",label:"8",type:"digit",gx:2,gy:2,cols:1,rows:1,fontSize:124},{id:"9",label:"9",type:"digit",gx:3,gy:2,cols:1,rows:1,fontSize:124},{id:"×",label:"×",type:"op",gx:4,gy:2,cols:1,rows:1,fontSize:135},{id:"xʸ",label:"xʸ",type:"op_sci",gx:0,gy:3,cols:1,rows:1,fontSize:92},{id:"4",label:"4",type:"digit",gx:1,gy:3,cols:1,rows:1,fontSize:124},{id:"5",label:"5",type:"digit",gx:2,gy:3,cols:1,rows:1,fontSize:124},{id:"6",label:"6",type:"digit",gx:3,gy:3,cols:1,rows:1,fontSize:124},{id:"−",label:"−",type:"op",gx:4,gy:3,cols:1,rows:1,fontSize:135},{id:"%",label:"%",type:"action",gx:0,gy:4,cols:1,rows:1,fontSize:105},{id:"1",label:"1",type:"digit",gx:1,gy:4,cols:1,rows:1,fontSize:124},{id:"2",label:"2",type:"digit",gx:2,gy:4,cols:1,rows:1,fontSize:124},{id:"3",label:"3",type:"digit",gx:3,gy:4,cols:1,rows:1,fontSize:124},{id:"+",label:"+",type:"op",gx:4,gy:4,cols:1,rows:1,fontSize:135},{id:"±",label:"±",type:"action",gx:0,gy:5,cols:1,rows:1,fontSize:112},{id:"0",label:"0",type:"digit",gx:1,gy:5,cols:2,rows:1,fontSize:124},{id:".",label:".",type:"dot",gx:3,gy:5,cols:1,rows:1,fontSize:140},{id:"=",label:"=",type:"equals",gx:4,gy:5,cols:1,rows:1,fontSize:135}],x2=[{id:"AC",label:"AC",type:"action",gx:0,gy:0,cols:1,rows:1,fontSize:96},{id:"⌫",label:"⌫",type:"action",gx:1,gy:0,cols:1,rows:1,fontSize:105},{id:"÷",label:"÷",type:"op",gx:2,gy:0,cols:1,rows:1,fontSize:140},{id:"×",label:"×",type:"op",gx:3,gy:0,cols:1,rows:1,fontSize:140},{id:"7",label:"7",type:"digit",gx:0,gy:1,cols:1,rows:1,fontSize:130},{id:"8",label:"8",type:"digit",gx:1,gy:1,cols:1,rows:1,fontSize:130},{id:"9",label:"9",type:"digit",gx:2,gy:1,cols:1,rows:1,fontSize:130},{id:"−",label:"−",type:"op",gx:3,gy:1,cols:1,rows:1,fontSize:140},{id:"4",label:"4",type:"digit",gx:0,gy:2,cols:1,rows:1,fontSize:130},{id:"5",label:"5",type:"digit",gx:1,gy:2,cols:1,rows:1,fontSize:130},{id:"6",label:"6",type:"digit",gx:2,gy:2,cols:1,rows:1,fontSize:130},{id:"+",label:"+",type:"op",gx:3,gy:2,cols:1,rows:1,fontSize:140},{id:"1",label:"1",type:"digit",gx:0,gy:3,cols:1,rows:1,fontSize:130},{id:"2",label:"2",type:"digit",gx:1,gy:3,cols:1,rows:1,fontSize:130},{id:"3",label:"3",type:"digit",gx:2,gy:3,cols:1,rows:1,fontSize:130},{id:"=",label:"=",type:"equals",gx:3,gy:3,cols:1,rows:2,fontSize:155},{id:"0",label:"0",type:"digit",gx:0,gy:4,cols:2,rows:1,fontSize:130},{id:".",label:".",type:"dot",gx:2,gy:4,cols:1,rows:1,fontSize:150}];function S2({onBackHome:o}){const[e,i]=fe.useState("0"),[r,l]=fe.useState(null),[c,h]=fe.useState(null),[d,p]=fe.useState(!0),[m,v]=fe.useState(""),[g,y]=fe.useState(!0),[S,T]=fe.useState("full"),[R,M]=fe.useState(()=>{var N,At,J,ct;try{const et=(J=(At=(N=window.parent)==null?void 0:N.document)==null?void 0:At.documentElement)==null?void 0:J.getAttribute("data-theme");if(et==="dark"||et==="light")return et==="dark"}catch{}return((ct=window.matchMedia)==null?void 0:ct.call(window,"(prefers-color-scheme: dark)").matches)||!1});fe.useEffect(()=>{var pt,D,E,Z;const N=new URLSearchParams(window.location.search).get("embed")==="1",At=it=>{M(it),document.documentElement.setAttribute("data-theme",it?"dark":"light"),document.body.style.backgroundColor=it?N?"#1C1C1C":"#121212":"#FAFAFA"},J=()=>{var it,gt,ht;try{const Yt=(ht=(gt=(it=window.parent)==null?void 0:it.document)==null?void 0:gt.documentElement)==null?void 0:ht.getAttribute("data-theme");if(Yt==="dark"||Yt==="light")return At(Yt==="dark"),!0}catch{}return!1};J()||At(((pt=window.matchMedia)==null?void 0:pt.call(window,"(prefers-color-scheme: dark)").matches)||!1);const ct=it=>{(it==null?void 0:it.detail)==="dark"||(it==null?void 0:it.detail)==="light"?At(it.detail==="dark"):J()};try{(D=window.parent)==null||D.addEventListener("themechange",ct)}catch{}const et=(E=window.matchMedia)==null?void 0:E.call(window,"(prefers-color-scheme: dark)"),Ct=()=>{J()||At(et.matches)};return(Z=et==null?void 0:et.addEventListener)==null||Z.call(et,"change",Ct),()=>{var it,gt;try{(it=window.parent)==null||it.removeEventListener("themechange",ct)}catch{}(gt=et==null?void 0:et.removeEventListener)==null||gt.call(et,"change",Ct)}},[]);const x=fe.useRef(null),I=fe.useRef(null),O=fe.useRef(null),U=fe.useRef(null),$=fe.useRef({}),V=fe.useRef({}),P=fe.useRef(null),H=fe.useRef(null),L=fe.useRef(!1),C=fe.useRef(null),[B,_t]=fe.useState({x:1,width:0,ready:!1}),[ft,Et]=fe.useState(!1);fe.useLayoutEffect(()=>{const N=()=>{const J=S==="full"?P.current:H.current;J&&_t({x:J.offsetLeft,width:J.offsetWidth,ready:!0})};N(),window.addEventListener("resize",N);let At;return L.current?(Et(!0),At=window.setTimeout(()=>Et(!1),380)):L.current=!0,()=>{window.removeEventListener("resize",N),At&&window.clearTimeout(At)}},[S]);const ut=fe.useRef({...h2}),G=fe.useRef({active:!1,moved:!1,lastX:0,lastY:0}),st=fe.useRef(null),q=fe.useCallback((N="digit")=>{if(g)try{if(!I.current){const pt=window.AudioContext||window.webkitAudioContext;if(!pt)return;I.current=new pt}const At=I.current;At.state==="suspended"&&At.resume();const J=At.currentTime,ct=At.createOscillator(),et=At.createGain(),Ct=N==="equals"?500:N==="op"?410:330;ct.type="triangle",ct.frequency.setValueAtTime(Ct,J),ct.frequency.exponentialRampToValueAtTime(90,J+.038),et.gain.setValueAtTime(.14,J),et.gain.exponentialRampToValueAtTime(.001,J+.042),ct.connect(et),et.connect(At.destination),ct.start(J),ct.stop(J+.045)}catch{}},[g]),Mt=fe.useCallback(N=>{V.current[N]=performance.now()+140},[]),bt=N=>{if(!Number.isFinite(N))return"Error";const At=Math.round(N*1e8)/1e8,J=String(At);return J.length>9?Number(At.toPrecision(7)).toString().slice(0,9):J},Ht=(N,At,J)=>{switch(J){case"+":return N+At;case"−":return N-At;case"×":return N*At;case"÷":return At===0?1/0:N/At;case"^":return Math.pow(N,At);default:return At}},te=fe.useCallback(N=>{if(Mt(N),q("digit"),e==="Error"){i(N),p(!1),v("");return}if(d)i(N),p(!1);else{if(e.replace(".","").replace("-","").length>=8)return;i(e==="0"?N:e+N)}},[e,d,Mt,q]),pe=fe.useCallback(()=>{if(Mt("."),q("digit"),d){i("0."),p(!1);return}e.includes(".")||i(e+".")},[e,d,Mt,q]),w=fe.useCallback(()=>{Mt("AC"),q("op"),i("0"),l(null),h(null),p(!0),v("")},[Mt,q]),W=fe.useCallback(()=>{Mt("⌫"),q("digit"),!(d||e==="Error")&&(e.length<=1||e.length===2&&e.startsWith("-")?i("0"):i(e.slice(0,-1)))},[e,d,Mt,q]),vt=fe.useCallback(N=>{Mt(N),q("op");const At=parseFloat(e);if(Number.isNaN(At)){w();return}if(r===null)l(At),v(`${bt(At)} ${N}`);else if(c&&!d){const J=Ht(r,At,c),ct=bt(J);i(ct),l(J===1/0?null:J),v(`${ct} ${N}`)}else v(`${bt(r)} ${N}`);h(N),p(!0)},[e,r,c,d,Mt,q,w]),dt=fe.useCallback(()=>{Mt("="),q("equals");const N=parseFloat(e);if(c&&r!==null&&!Number.isNaN(N)){const At=Ht(r,N,c),J=bt(At);v(`${bt(r)} ${c} ${bt(N)} =`),i(J),l(null),h(null),p(!0)}},[e,c,r,Mt,q]),Nt=fe.useCallback(N=>{if(Mt(N),q("op"),N==="π"){const et=bt(Math.PI);i(et),p(!1);return}const At=parseFloat(e);if(Number.isNaN(At))return;let J=At;N==="sin"?J=Math.sin(At*Math.PI/180):N==="cos"?J=Math.cos(At*Math.PI/180):N==="tan"?J=Math.abs(At%180)===90?1/0:Math.tan(At*Math.PI/180):N==="log"?J=At<=0?1/0:Math.log10(At):N==="ln"?J=At<=0?1/0:Math.log(At):N==="√"?J=At<0?1/0:Math.sqrt(At):N==="x²"?J=At*At:N==="%"?J=At/100:N==="±"&&(J=-At);const ct=bt(J);v(`${N}(${bt(At)})`),i(ct),p(!0)},[e,Mt,q]),Zt=fe.useCallback(N=>{/^[0-9]$/.test(N)?te(N):N==="."?pe():N==="AC"?w():N==="⌫"?W():N==="="?dt():["+","−","×","÷"].includes(N)?vt(N):N==="xʸ"?vt("^"):["sin","cos","tan","log","ln","√","x²","π","%","±"].includes(N)&&Nt(N)},[te,pe,w,W,dt,vt,Nt]),Ot=fe.useRef(Zt);fe.useEffect(()=>{Ot.current=Zt},[Zt]),fe.useEffect(()=>{O.current&&U.current&&(Uy(O.current,e,c,m),U.current.needsUpdate=!0)},[e,c,m]),fe.useEffect(()=>{const N=At=>{if(At.metaKey||At.ctrlKey||At.altKey)return;const J=At.key;/^[0-9]$/.test(J)?(At.preventDefault(),te(J)):J==="."?(At.preventDefault(),pe()):J==="+"?(At.preventDefault(),vt("+")):J==="-"?(At.preventDefault(),vt("−")):J==="*"?(At.preventDefault(),vt("×")):J==="/"?(At.preventDefault(),vt("÷")):J==="Enter"||J==="="?(At.preventDefault(),dt()):J==="Backspace"?(At.preventDefault(),W()):(J==="Escape"||J.toLowerCase()==="c")&&(At.preventDefault(),w())};return window.addEventListener("keydown",N),()=>window.removeEventListener("keydown",N)},[te,pe,vt,dt,W,w]),fe.useEffect(()=>{const N=x.current;if(!N)return;const At=N.clientWidth||560,J=N.clientHeight||480,ct=new b1,et=typeof window<"u"&&new URLSearchParams(window.location.search).get("embed")==="1",Ct=et?26:24,pt=ee=>ee<1?Math.min(38,Ct/Math.sqrt(ee)):Ct,D=new Ui(pt(At/J),At/J,.1,50);D.position.set(0,7.2,9.4),D.lookAt(0,-.2,0);const E=new KC({antialias:!0,alpha:!0,powerPreference:"high-performance"});E.setSize(At,J),E.setPixelRatio(Math.min(window.devicePixelRatio,et?1.5:2)),E.shadowMap.enabled=!0,E.shadowMap.type=Ly,E.toneMapping=zy,E.toneMappingExposure=1.08,N.appendChild(E.domElement);const Z=new uT(16777215,13358561,1.35);ct.add(Z);const it=new jd(16777215,2.1);it.position.set(-3.2,6.5,4.2),it.castShadow=!0,it.shadow.mapSize.set(2048,2048),it.shadow.camera.near=1,it.shadow.camera.far=16,it.shadow.camera.left=-3.2,it.shadow.camera.right=3.2,it.shadow.camera.top=3.2,it.shadow.camera.bottom=-3.2,it.shadow.bias=-5e-4,it.shadow.radius=4,ct.add(it);const gt=new jd(14870768,1.25);gt.position.set(4,3.2,-3.5),ct.add(gt);const ht=new jd(16317180,.65);ht.position.set(2.5,1.8,4.5),ct.add(ht);const Yt=new ss(4.4,4),Lt=new Vc({map:_2(),transparent:!0,depthWrite:!1}),Pt=new qn(Yt,Lt);Pt.rotation.x=-Math.PI/2,Pt.position.y=-.34,ct.add(Pt);const se=new fo,yt={sx:1,sy:1,sz:1,vx:0,vy:0,vz:0,py:0,vpy:0},Wt=new za,ae=new za,re=new za,kt=new za,ve=()=>{const{yaw:ee,pitch:be,roll:Ae}=ut.current;ae.setFromAxisAngle(d2,ee),re.setFromAxisAngle(p2,be),kt.setFromAxisAngle(m2,Ae),Wt.copy(ae).multiply(re).multiply(kt)};ve(),se.quaternion.copy(Wt),ct.add(se);const ue=.56,Pe=new El({color:2369066,roughness:.44,metalness:.06,clearcoat:.14,clearcoatRoughness:.4}),X=new px({color:1052948,roughness:.72,metalness:.05}),Vt=new El({color:3355963,roughness:.42,metalness:.06,clearcoat:.14,clearcoatRoughness:.35}),mt=new El({color:5658718,roughness:.4,metalness:.05,clearcoat:.14,clearcoatRoughness:.35}),Tt=new El({color:14244630,roughness:.36,metalness:.04,clearcoat:.16,clearcoatRoughness:.3}),It=document.createElement("canvas");It.width=1024,It.height=384,O.current=It,Uy(It,e,c,m);const Ft=new sm(It);Ft.colorSpace=oi,Ft.anisotropy=8,U.current=Ft;const ce=ee=>{const be=new fo,Ae=ee?3.58:3.06,A=ee?3.68:3.45,k=wy(Ae,ue,A,.16,.025,!0),rt=new qn(k,Pe);rt.castShadow=!0,rt.receiveShadow=!0,be.add(rt);const ot=Ae-.26,K=.94,Rt=new Ry(ot,.26,K,4,.05),Dt=new qn(Rt,Pe);Dt.position.set(0,ue*.42,-A/2+K/2+.14),Dt.rotation.x=.2,Dt.castShadow=!0,Dt.receiveShadow=!0,be.add(Dt);const Ut=new ss(ot-.14,K-.14),zt=new El({map:Ft,emissiveMap:Ft,emissive:new Le(16777215),emissiveIntensity:.42,roughness:.12,metalness:.05,clearcoat:.9,clearcoatRoughness:.1}),$t=new qn(Ut,zt);$t.rotation.x=-Math.PI/2,$t.position.set(0,.132,.01),Dt.add($t);const Qt=-A/2+K+.22,ne=A/2-.16,Se=Ae-.28,De=ne-Qt,Ye=(Qt+ne)/2,Ve=new Ry(Se,.12,De,3,.04),_e=new qn(Ve,X);_e.position.set(0,ue/2-.04,Ye),_e.receiveShadow=!0,be.add(_e);const Jt=ee?y2:x2,Ke=ee?5:4,Me=ee?6:5,mn=.08,We=.08,rn=ee?.08:.095,Ni=(Se-mn*2-rn*(Ke-1))/Ke,Fe=(De-We*2-rn*(Me-1))/Me,sn=.12,cn=ue/2+.02,vn=[],_n={};return Jt.forEach(fn=>{const $n=fn.cols*Ni+(fn.cols-1)*rn,Re=fn.rows*Fe+(fn.rows-1)*rn,Gl=-Se/2+mn+fn.gx*(Ni+rn)+$n/2,cs=Qt+We+fn.gy*(Fe+rn)+Re/2,fs=wy($n,sn,Re,Math.min($n,Re)*.495,.014),xi=fn.type==="action"||fn.type==="op_sci",Gn=fn.type==="op"||fn.type==="equals",Vl=Gn?Tt:xi?mt:Vt,Wi=new qn(fs,Vl.clone());Wi.position.set(Gl,cn,cs),Wi.castShadow=!0,Wi.receiveShadow=!0,Wi.userData={keyId:fn.id,baseY:cn,gy:fn.gy,isAction:xi,spawnAt:0,springScale:1,springVel:0};const Ao=v2(fn.label,Gn?"#FFFFFF":"#F3F4F6",fn.fontSize),Ro=Math.min($n,Re)*.72,qc=new ss(Ro,Ro),ti=new Vc({map:Ao,transparent:!0,depthWrite:!1}),Rr=new qn(qc,ti);Rr.rotation.x=-Math.PI/2,Rr.position.y=sn/2+.003,Wi.add(Rr),be.add(Wi),vn.push(Wi),_n[fn.id]=Wi}),se.add(be),{group:be,interactiveMeshes:vn,keyMeshes:_n,halfW:Ae*.5,halfH:ue*.5+.15,halfD:A*.5}},Ge=ce(!1),an=ce(!0);let he=S==="scientific"?an:Ge;Ge.group.visible=S!=="scientific",an.group.visible=S==="scientific",$.current=he.keyMeshes,C.current=ee=>{const be=ee==="scientific"?an:Ge;if(be===he)return;he=be,Ge.group.visible=ee!=="scientific",an.group.visible=ee==="scientific",$.current=he.keyMeshes,st.current=null,yt.sx=.84,yt.sy=1.14,yt.sz=.84,yt.vx=0,yt.vy=0,yt.vz=0,yt.py=-.14,yt.vpy=0;const Ae=performance.now();for(const A of he.interactiveMeshes)A.scale.setScalar(.58),A.userData.springScale=.58,A.userData.springVel=0,A.userData.spawnAt=Ae+A.userData.gy*36};const Be=new dT,un=new qt,Tn=(ee,be)=>{const Ae=E.domElement.getBoundingClientRect();un.x=(ee-Ae.left)/Ae.width*2-1,un.y=-((be-Ae.top)/Ae.height)*2+1,Be.setFromCamera(un,D);const A=Be.intersectObjects(he.interactiveMeshes,!1);return A.length>0?A[0].object:null},Ar=ee=>{G.current={active:!0,moved:!1,lastX:ee.clientX,lastY:ee.clientY}},yi=ee=>{if(G.current.active){const Ae=ee.clientX-G.current.lastX,A=ee.clientY-G.current.lastY;if((Math.abs(Ae)>3||Math.abs(A)>3)&&(G.current.moved=!0),ee.shiftKey||(ee.buttons&2)!==0)ut.current.roll+=Ae*.008;else{const k=Math.cos(ut.current.pitch)>=0?1:-1;ut.current.yaw+=Ae*.008*k,ut.current.pitch+=A*.008}G.current.lastX=ee.clientX,G.current.lastY=ee.clientY;return}const be=Tn(ee.clientX,ee.clientY);st.current=be?be.userData.keyId:null,be||et&&Be.intersectObjects(se.children,!0).length===0?E.domElement.style.cursor="pointer":E.domElement.style.cursor="grab"},Fa=ee=>{var Ae;if(!G.current.active)return;const be=G.current.moved;if(G.current.active=!1,be){const{yaw:A,pitch:k,roll:rt}=ut.current;Math.abs(np(A))<.12&&Math.abs(np(k))<.12&&Math.abs(np(rt))<.15&&(ut.current.yaw=Da(A),ut.current.pitch=Da(k),ut.current.roll=Da(rt))}else if(ee.button===0){const A=Tn(ee.clientX,ee.clientY);A?Ot.current(A.userData.keyId):et&&Be.intersectObjects(se.children,!0).length===0&&((Ae=window.parent)==null||Ae.postMessage({type:"open-snapshot-preview"},"*"))}},qi=()=>{ut.current.yaw=Da(ut.current.yaw),ut.current.pitch=Da(ut.current.pitch),ut.current.roll=Da(ut.current.roll)},Yi=ee=>ee.preventDefault(),Cn=E.domElement;Cn.addEventListener("pointerdown",Ar),Cn.addEventListener("dblclick",qi),Cn.addEventListener("contextmenu",Yi),window.addEventListener("pointermove",yi),window.addEventListener("pointerup",Fa);const ui=()=>{if(!N)return;const ee=N.clientWidth||560,be=N.clientHeight||480,Ae=ee/be;D.aspect=Ae,D.fov=pt(Ae),D.updateProjectionMatrix(),E.setSize(ee,be)};window.addEventListener("resize",ui);let Hn=0,Yn=!0,ca=performance.now();const fa=(ee,be,Ae,A,k,rt)=>{const ot=(be+(Ae-ee)*A*rt)*Math.exp(-k*rt);return[ee+ot*rt,ot]},Ha=()=>{if(!Yn){Hn=0;return}Hn=requestAnimationFrame(Ha);const ee=performance.now(),be=Math.min((ee-ca)/1e3,.033);ca=ee,ve(),se.quaternion.slerp(Wt,.14),Math.abs(1-yt.sx)>5e-4||Math.abs(yt.vx)>5e-4||Math.abs(1-yt.sy)>5e-4||Math.abs(yt.vy)>5e-4||Math.abs(yt.py)>5e-4||Math.abs(yt.vpy)>5e-4?([yt.sx,yt.vx]=fa(yt.sx,yt.vx,1,170,9.5,be),[yt.sy,yt.vy]=fa(yt.sy,yt.vy,1,170,9.5,be),[yt.sz,yt.vz]=fa(yt.sz,yt.vz,1,170,9.5,be),[yt.py,yt.vpy]=fa(yt.py,yt.vpy,0,170,9.5,be),se.scale.set(yt.sx,yt.sy,yt.sz),se.position.y=yt.py):(se.scale.set(1,1,1),se.position.y=0),se.updateMatrix();const Ae=se.matrix.elements,A=Math.abs(Ae[1])*he.halfW+Math.abs(Ae[5])*he.halfH+Math.abs(Ae[9])*he.halfD;Pt.position.y=-A-.06;for(const k of he.interactiveMeshes){const{keyId:rt,baseY:ot,isAction:K,spawnAt:Rt}=k.userData;if(Rt&&ee>=Rt){const Qt=k.userData;Math.abs(1-Qt.springScale)>5e-4||Math.abs(Qt.springVel)>5e-4?([Qt.springScale,Qt.springVel]=fa(Qt.springScale,Qt.springVel,1,210,10.5,be),k.scale.setScalar(Qt.springScale)):(k.scale.setScalar(1),Qt.spawnAt=0)}const Dt=(V.current[rt]||0)>ee,Ut=st.current===rt,zt=Dt?ot-.045:Ut?ot+.008:ot;k.position.y+=(zt-k.position.y)*.35;const $t=Ut?.06:0;k.material.emissive.setHex(K?4937059:16777215),k.material.emissiveIntensity+=($t-k.material.emissiveIntensity)*.2}E.render(ct,D)};Ha();const Ga=ee=>{var be;if(((be=ee.data)==null?void 0:be.type)==="set-active"){const Ae=!!ee.data.active;Ae&&!Yn?(Yn=!0,ca=performance.now(),Ha()):!Ae&&Yn&&(Yn=!1,Hn&&(cancelAnimationFrame(Hn),Hn=0))}};return window.addEventListener("message",Ga),()=>{Yn=!1,C.current=null,window.removeEventListener("message",Ga),cancelAnimationFrame(Hn),Cn.removeEventListener("pointerdown",Ar),Cn.removeEventListener("dblclick",qi),Cn.removeEventListener("contextmenu",Yi),window.removeEventListener("pointermove",yi),window.removeEventListener("pointerup",Fa),window.removeEventListener("resize",ui),E.dispose(),Cn.parentNode===N&&N.removeChild(Cn)}},[]),fe.useEffect(()=>{var N;(N=C.current)==null||N.call(C,S)},[S]);const wt=()=>{ut.current={yaw:Da(ut.current.yaw),pitch:Da(ut.current.pitch),roll:Da(ut.current.roll)}},Gt=()=>{q("op"),i("0"),l(null),h(null),p(!0),v("")},oe=typeof window<"u"&&new URLSearchParams(window.location.search).get("embed")==="1";return tn.jsxs("div",{className:`h-screen w-full overflow-hidden flex flex-col ${R?`${oe?"bg-[#1C1C1C]":"bg-[#121212]"} text-[#E6E6E6]`:"bg-[#FAFAFA] text-[#18191C]"}`,children:[tn.jsxs("header",{className:oe?"pt-3 pb-1 flex items-center justify-center":"mx-4 sm:mx-[50px] pt-4 sm:pt-6 pb-1 sm:pb-2 flex items-center justify-center sm:grid sm:grid-cols-[1fr_auto_1fr] gap-3",children:[!oe&&tn.jsxs("div",{className:"hidden sm:flex items-center gap-3 justify-self-start",children:[o&&tn.jsxs("button",{type:"button",onClick:o,className:`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium shadow-xs ring-1 transition cursor-pointer ${R?"bg-[#1C1C1C] text-zinc-200 ring-white/10 hover:bg-[#262626]":"bg-white text-zinc-600 ring-zinc-200/80 hover:text-zinc-900 hover:bg-zinc-50"}`,children:[tn.jsx(i2,{className:"w-3.5 h-3.5"}),"Back to site"]}),tn.jsx("span",{className:"text-xs font-semibold uppercase tracking-[0.14em] text-zinc-400",children:"True 3D Calculator"})]}),tn.jsxs("div",{className:`order-3 sm:order-none mx-auto sm:mx-0 relative inline-flex rounded-[8px] squircle-8 p-[1px] ring-1 justify-self-center ${R?"bg-[#262626] ring-white/10":"bg-[#EFEFF2] ring-black/5"}`,children:[B.ready&&tn.jsx("span",{"aria-hidden":"true",className:`liquid-segment-thumb pointer-events-none absolute top-[1px] bottom-[1px] left-0 rounded-[6px] squircle-6 ${ft?"is-morphing":""}`,style:{width:`${B.width}px`,transform:`translateX(${B.x}px)`}}),tn.jsx("button",{ref:P,type:"button",onClick:()=>T("full"),className:`relative z-10 rounded-[6px] squircle-6 px-4 py-1.5 text-xs font-semibold transition-colors duration-200 active:scale-[0.97] cursor-pointer ${S==="full"?R?"text-white":"text-zinc-900":R?"text-zinc-400 hover:text-zinc-200":"text-zinc-500 hover:text-zinc-800"}`,children:"Full Keypad"}),tn.jsx("button",{ref:H,type:"button",onClick:()=>T("scientific"),className:`relative z-10 rounded-[6px] squircle-6 px-4 py-1.5 text-xs font-semibold transition-colors duration-200 active:scale-[0.97] cursor-pointer ${S==="scientific"?R?"text-white":"text-zinc-900":R?"text-zinc-400 hover:text-zinc-200":"text-zinc-500 hover:text-zinc-800"}`,children:"Scientific"})]}),!oe&&tn.jsxs("div",{className:"hidden sm:flex items-center gap-2 justify-self-end",children:[tn.jsxs("button",{type:"button",onClick:wt,className:`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium ring-1 transition cursor-pointer ${R?"bg-[#1C1C1C] text-zinc-200 ring-white/10 hover:bg-[#262626]":"bg-white text-zinc-700 ring-zinc-200 hover:bg-zinc-50"}`,title:"Reset 3D camera angle",children:[tn.jsx(r2,{className:"w-3.5 h-3.5"}),"Reset Angle"]}),tn.jsx("button",{type:"button",onClick:()=>y(N=>!N),className:`inline-flex items-center justify-center rounded-full p-2 ring-1 transition cursor-pointer ${R?"bg-[#1C1C1C] text-zinc-200 ring-white/10 hover:bg-[#262626]":"bg-white text-zinc-700 ring-zinc-200 hover:bg-zinc-50"}`,"aria-label":g?"Mute key clicks":"Enable key clicks",title:g?"Sound on":"Sound muted",children:g?tn.jsx(u2,{className:"w-4 h-4"}):tn.jsx(f2,{className:"w-4 h-4 text-zinc-400"})}),tn.jsx("button",{type:"button",onClick:Gt,className:`inline-flex items-center justify-center rounded-full p-2 ring-1 transition cursor-pointer ${R?"bg-[#1C1C1C] text-zinc-200 ring-white/10 hover:bg-[#262626]":"bg-white text-zinc-700 ring-zinc-200 hover:bg-zinc-50"}`,"aria-label":"Reset display to 0",title:"Reset to 0",children:tn.jsx(o2,{className:"w-4 h-4"})})]})]}),tn.jsx("main",{className:`flex-1 flex flex-col items-center ${oe?"px-0 pt-0 pb-0":"px-0 sm:px-4 pt-1 sm:pt-2 pb-1 sm:pb-2"}`,children:tn.jsx("div",{className:"flex-1 flex flex-col items-center justify-center w-full",children:tn.jsx("div",{className:"relative w-full flex-1 min-h-0",children:tn.jsx("div",{ref:x,className:`liquid-calculator-stage absolute inset-0 select-none touch-none ${ft?"is-transitioning":""}`,"aria-label":`3D Calculator display ${e}`})})})})]})}function M2(){return tn.jsx(S2,{})}cE.createRoot(document.getElementById("root")).render(tn.jsx(fe.StrictMode,{children:tn.jsx(M2,{})}));
